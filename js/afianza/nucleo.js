/* ============================================================
   M.E.T.A.S · Afianza lo aprendido · el núcleo
   ------------------------------------------------------------
   «Afianza lo aprendido» es la sección final de asimilación de una
   misión: actividades cortas del tipo JClic (puzzles, asociaciones,
   memoria, textos con huecos, sopa, crucigrama…) hechas con el
   contenido de la misión. Aquí está lo que todas tienen en común; cada
   tipo de actividad es una PIEZA en su propio archivo de esta carpeta
   y se apunta con MetasAfianza.registrar(tipo, pieza).

   El núcleo no sabe nada de ninguna misión ni de ninguna ley. Recibe
   los datos de la misión (misiones/<carpeta>/js/afianza-datos.js) y
   pone: la tarjeta del personaje, el enunciado, la zona de la pieza,
   la retroalimentación con el porqué, el conteo, el guardado, el XP,
   las tandas y la barra de avance.

   ► Lo que se cuenta y lo que NO se enseña. Cada actividad cuenta un
     acierto por ítem resuelto a la primera. Ese número no sale nunca
     en la pantalla de la actividad: ni cifra, ni porcentaje, ni una
     palabra que califique. Quien estudia ve el porqué de cada ítem
     (acierte o falle) y una barra que se llena al terminar
     actividades. El conteo se guarda para que la misión, en su propio
     panel, diga qué tema conviene repasar (resumenPorTema).

   ► Fallar no cierra nada. La pieza o el campo no se bloquea: se
     puede reintentar. Lo único que cambia es que ese ítem ya no cuenta
     como resuelto a la primera. Una actividad queda «hecha» al
     terminarla, aunque se hayan fallado ítems.

   ► El guardado. UNA llave propia de localStorage por misión, la que
     diga la misión en `llave`, con esta forma y nada más:
       { tipo: { ok, total, hecha } }
     Sin nombres, sin datos de alumnos ni de pagos. Al repetir una
     actividad se queda el mejor intento: lo ganado no se quita.

   ► Los puntos. Cada actividad paga UNA vez, con su `xp_clave`.
     js/estrella-ganada.js guarda xpTracker justo después de cada
     pts(), así que la llave se anota ANTES de llamar a pts(), igual
     que en js/motor-interactivo.js: recargar no vuelve a pagar.

   ► Si los datos no cuadran, montar() lanza un error y no pinta nada.
     Una actividad a medias engaña más que una que no está.

   Solo toca fin, pts, sfx, showToast y xpTracker por su nombre global,
   y solo si existen: sirve en las misiones del motor compartido y en
   las que traen su propia copia de esas funciones.
   ============================================================ */
(function () {
  'use strict';

  var PIEZAS = {};
  var cuenta = 0;

  /* Los textos fijos del núcleo. Se habla de usted: las misiones que
     estrenan esta sección son del maestro. La misión puede cambiar
     cualquiera en opciones.textos. Ninguno lleva cifras ni palabras que
     califiquen: lo vigila _dev/verifica-afianza.js. */
  var TEXTOS = {
    si: 'Así es.',
    no: 'No es así.',
    otraVez: 'Puede probar otra vez.',
    siguiente: 'Siguiente actividad ▶',
    otraTanda: 'Pasar a la tanda siguiente ▶',
    volver: '◀ Volver a la lista',
    hecha: 'Hecha',
    repasar: 'Esta actividad ya la terminó. Puede repetirla para repasar.',
    avance: 'Avance de la sección',
    terminada: 'terminada',
    pendiente: 'pendiente',
    lista: 'Actividades de esta tanda',
    tandas: 'Tandas de la sección',
    finTanda: 'Con esta terminó las actividades de la tanda.',
    finSeccion: 'Terminó todas las actividades de la sección.',
    sinImagen: 'El dibujo no cargó. Las piezas se muestran con su texto.',
    xp: '⭐ +{n} XP'
  };

  /* ── utilidades que comparten las piezas ───────────────────── */
  function h(tag, at, txt) {
    var e = document.createElement(tag), k;
    for (k in at) if (at[k] != null) e.setAttribute(k, at[k]);
    if (txt != null) e.textContent = txt;
    return e;
  }
  function vaciar(el) { while (el && el.firstChild) el.removeChild(el.firstChild); }
  function quieto() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  /* El azar sale de crypto, como pide CLAUDE.md. */
  function azar(n) { try { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; } catch (e) { return Date.now() % n; } }
  function barajar(lista) {
    var o = lista.slice(), i, j, t;
    for (i = o.length - 1; i > 0; i--) { j = azar(i + 1); t = o[i]; o[i] = o[j]; o[j] = t; }
    return o;
  }
  /* Un orden de 0 a n-1 que no es el correcto: si lo revuelto sale
     ordenado, regala la respuesta. Con `sinFijos`, además, ninguna
     posición queda en su sitio (hace falta en los puzzles, donde cada
     pieza tiene que moverse). */
  function desordenar(n, sinFijos) {
    var base = [], o, i, vueltas = 0;
    for (i = 0; i < n; i++) base.push(i);
    if (n < 2) return base;
    do { o = barajar(base); vueltas++; }
    while (vueltas < 200 && (sinFijos ? o.some(function (v, k) { return v === k; }) : o.every(function (v, k) { return v === k; })));
    return o;
  }
  /* Una celda de una imagen cortada en filas y columnas iguales: la
     imagen entera va de fondo, agrandada, y se corre hasta su celda. */
  function celda(el, url, filas, columnas, f, c) {
    el.style.backgroundImage = 'url("' + url + '")';
    el.style.backgroundSize = (columnas * 100) + '% ' + (filas * 100) + '%';
    el.style.backgroundPosition = (columnas > 1 ? c * 100 / (columnas - 1) : 0) + '% ' + (filas > 1 ? f * 100 / (filas - 1) : 0) + '%';
  }
  /* Sin el dibujo, un puzzle son cuadros en blanco. Si no carga (sin
     señal y sin caché), se avisa a la pieza para que enseñe el texto. */
  function siFallaImagen(url, hacer) {
    var im = new Image();
    im.onerror = function () { hacer(); };
    im.src = url;
  }

  /* Los tres puzzles leen el mismo dibujo cortado: una imagen, filas y
     columnas, y cada pieza con el lugar que le toca. Aquí se comprueba
     una sola vez que cuadra (cada celda tiene su pieza y ninguna se
     repite) y se devuelve ya ordenado. */
  function datosPuzzle(act, exigir) {
    var it = act.items, pos = act.respuestas.posiciones, vistas = {}, piezas;
    exigir(typeof it.imagen === 'string' && /\.svg$/.test(it.imagen), act.tipo + ': falta la imagen');
    exigir(Number.isInteger(it.filas) && Number.isInteger(it.columnas) && it.filas > 0 && it.columnas > 0, act.tipo + ': filas o columnas mal escritas');
    exigir(Array.isArray(it.piezas) && it.piezas.length === it.filas * it.columnas && pos, act.tipo + ': las piezas no llenan el cuadro');
    piezas = it.piezas.map(function (p) {
      var d = pos[p.id];
      exigir(typeof p.etiqueta === 'string' && p.etiqueta && Array.isArray(d) && d.length === 2, act.tipo + ': la pieza ' + p.id + ' no tiene etiqueta o lugar');
      exigir(d[0] >= 0 && d[0] < it.filas && d[1] >= 0 && d[1] < it.columnas && !vistas[d[0] + ',' + d[1]], act.tipo + ': el lugar de la pieza ' + p.id + ' está fuera o repetido');
      vistas[d[0] + ',' + d[1]] = 1;
      return { id: String(p.id), etiqueta: p.etiqueta, f: d[0], c: d[1], lugar: d[0] * it.columnas + d[1], oculta: !!p.oculta };
    });
    return { imagen: it.imagen, filas: it.filas, columnas: it.columnas, piezas: piezas };
  }

  /* ── guardado ──────────────────────────────────────────────── */
  function leer(llave) {
    if (!llave) return {};
    try { var o = JSON.parse(localStorage.getItem(llave)); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; }
    catch (e) { return {}; }
  }
  function anotar(llave, tipo, ok, total) {
    var o = leer(llave), antes = o[tipo] && o[tipo].hecha ? Number(o[tipo].ok) || 0 : 0;
    o[tipo] = { ok: Math.min(total, Math.max(antes, ok)), total: total, hecha: true };
    if (llave) try { localStorage.setItem(llave, JSON.stringify(o)); } catch (e) { /* sin espacio o en privado: la actividad sigue */ }
    return o;
  }
  /* Lo que la misión necesita para su panel: por cada tema, cuántos
     ítems salieron a la primera en las actividades ya hechas y cuáles
     faltan por hacer. Aquí no se pinta nada. */
  function resumenPorTema(actividades, llave) {
    var g = leer(llave), r = {};
    (actividades || []).forEach(function (a) {
      var t = r[a.tema] || (r[a.tema] = { ok: 0, total: 0, hechas: 0, actividades: 0, pendientes: [], flojas: [] });
      var d = g[a.tipo];
      t.actividades++;
      if (!d || !d.hecha) { t.pendientes.push(a.titulo); return; }
      t.hechas++;
      if (!a.cuenta) return;
      var ok = Math.min(Number(d.ok) || 0, a.aciertos_max);
      t.ok += ok; t.total += a.aciertos_max;
      if (ok < a.aciertos_max) t.flojas.push(a.titulo);
    });
    return r;
  }

  /* ── registro y validación ─────────────────────────────────── */
  function registrar(tipo, pieza) {
    if (!tipo || !pieza || typeof pieza.montar !== 'function' || typeof pieza.validar !== 'function') throw new Error('afianza: pieza mal registrada: ' + tipo);
    PIEZAS[tipo] = pieza;
  }
  function exigir(cond, mensaje) { if (!cond) throw new Error('afianza: ' + mensaje); }
  function texto(x) { return typeof x === 'string' && x.trim().length > 0; }

  function validar(act) {
    exigir(act && texto(act.tipo), 'actividad sin tipo');
    var p = PIEZAS[act.tipo];
    exigir(p, 'no hay pieza registrada para «' + act.tipo + '»');
    exigir(texto(act.titulo) && texto(act.enunciado) && texto(act.cierre), act.tipo + ': falta el título, el enunciado o el cierre');
    exigir(texto(act.xp_clave), act.tipo + ': falta su xp_clave');
    exigir(texto(act.tema), act.tipo + ': falta su tema');
    exigir(act.items && act.respuestas && act.porque, act.tipo + ': faltan items, respuestas o porque');
    exigir(typeof act.cuenta === 'boolean' && Number.isInteger(act.aciertos_max) && act.aciertos_max >= 0, act.tipo + ': cuenta o aciertos_max mal escritos');
    exigir(act.cuenta ? act.aciertos_max > 0 : act.aciertos_max === 0, act.tipo + ': aciertos_max no cuadra con cuenta');
    /* La pieza dice cuántos ítems contables tienen sus datos; tiene que
       ser lo mismo que declara la actividad. */
    var contables = p.validar(act, exigir);
    exigir(!act.cuenta || contables === act.aciertos_max, act.tipo + ': los datos traen ' + contables + ' ítems contables y aciertos_max dice ' + act.aciertos_max);
  }

  /* ── el personaje ──────────────────────────────────────────── */
  function retrato(personaje, base) {
    var caja = h('span', { 'class': 'af-retrato', 'aria-hidden': 'true' });
    if (personaje && personaje.retrato) {
      var im = h('img', { src: (base || '') + personaje.retrato, alt: '', width: '48', height: '48' });
      /* Sin la imagen queda la inicial: nunca un cuadro roto. */
      im.onerror = function () { caja.removeChild(im); caja.textContent = inicial(personaje); };
      caja.appendChild(im);
    } else caja.textContent = inicial(personaje);
    return caja;
  }
  function inicial(personaje) {
    var n = personaje && personaje.nombre ? String(personaje.nombre).trim().split(/\s+/).pop() : '';
    return n ? n.charAt(0).toUpperCase() : '💬';
  }
  function globo(personaje, base, dicho, clase) {
    var fila = h('div', { 'class': 'af-globo ' + (clase || '') });
    if (personaje) fila.appendChild(retrato(personaje, base));
    fila.appendChild(h('p', { 'class': 'af-dicho' }, dicho));
    return fila;
  }

  function textosDe(op) {
    var T = {}, k;
    for (k in TEXTOS) T[k] = TEXTOS[k];
    if (op && op.textos) for (k in op.textos) T[k] = op.textos[k];
    return T;
  }

  /* ============================================================
     Una actividad
     ============================================================ */
  function montar(contenedor, act, op) {
    op = op || {};
    validar(act);
    var pieza = PIEZAS[act.tipo], T = textosDe(op), uid = 'af' + (++cuenta);
    var tope = act.cuenta ? act.aciertos_max : 0;
    var st = { resueltos: {}, fallados: {}, terminada: false, pago: false };

    /* css/afianza.css cuelga todo de .af-raiz. Dentro de una sección ya
       la pone montarSeccion; una actividad suelta se la pone a sí misma. */
    var suelta = !(contenedor.closest && contenedor.closest('.af-raiz'));
    var raiz = h('article', { 'class': 'af-act' + (suelta ? ' af-raiz' : ''), 'data-tipo': act.tipo, 'aria-labelledby': uid + 't' });
    raiz.appendChild(h('h3', { 'class': 'af-titulo', id: uid + 't', tabindex: '-1' }, (pieza.icono ? pieza.icono + ' ' : '') + act.titulo));
    raiz.appendChild(globo(op.personaje, op.base, act.enunciado, 'af-enunciado'));
    var zona = h('div', { 'class': 'af-zona af-z-' + act.tipo });
    /* El porqué va en una región viva: quien oye la pantalla lo escucha
       sin tener que ir a buscarlo. Se queda pegado abajo mientras se
       juega, para que no haya que bajar a leerlo. */
    var porque = h('div', { 'class': 'af-porque', role: 'status', 'aria-live': 'polite', hidden: '' });
    var cierre = h('div', { 'class': 'af-cierre', hidden: '' });
    raiz.appendChild(zona); raiz.appendChild(porque); raiz.appendChild(cierre);

    /* ── puente con la misión ── */
    function llamar(n, args) {
      if (op.alLlamar) return op.alLlamar(n, args);
      if (typeof window[n] === 'function') try { return window[n].apply(null, args); } catch (e) { }
    }
    function tracker() {
      if (op.alLlamar) return op.tracker || null;
      try { if (typeof xpTracker !== 'undefined' && xpTracker && xpTracker.wgt instanceof Set) return xpTracker.wgt; } catch (e) { }
      return null;
    }

    function primeras() {
      var n = 0, k;
      for (k in st.resueltos) if (!st.fallados[k]) n++;
      return Math.min(n, tope);
    }

    /* Una o varias líneas de retroalimentación. Cada una dice con su
       marca y con sus palabras si fue acierto, y después el porqué. */
    function decir(lineas) {
      lineas = [].concat(lineas || []).filter(Boolean);
      vaciar(porque);
      lineas.forEach(function (l) {
        if (typeof l === 'string') l = { ok: null, texto: l };
        var p = h('p', { 'class': 'af-linea ' + (l.ok === true ? 'af-si' : l.ok === false ? 'af-no' : 'af-nota') });
        var marca = l.ok === true ? '✓' : l.ok === false ? '✗' : (l.marca || '');
        if (marca) p.appendChild(h('span', { 'class': 'af-marca' }, marca + ' '));
        var previo = l.previo != null ? l.previo : (l.ok === true ? T.si : l.ok === false ? T.no : '');
        if (previo) p.appendChild(h('strong', {}, previo + ' '));
        if (l.titulo) p.appendChild(h('strong', {}, l.titulo + ': '));
        p.appendChild(document.createTextNode(l.texto || ''));
        if (l.fuente) p.appendChild(h('span', { 'class': 'af-fuente' }, ' (' + l.fuente + ')'));
        if (l.ok === false && l.reintento !== false) p.appendChild(h('span', { 'class': 'af-otra' }, ' ' + T.otraVez));
        porque.appendChild(p);
      });
      porque.hidden = !lineas.length;
    }

    function terminar() {
      if (st.terminada) return;
      st.terminada = true;
      var ok = primeras();
      var antes = leer(op.llave)[act.tipo];
      anotar(op.llave, act.tipo, ok, tope);
      /* La llave se anota ANTES de pts(): estrella-ganada.js guarda
         xpTracker justo después de cada pts(). */
      var w = tracker(), puntos = op.puntos > 0 ? op.puntos : 0;
      var pagaAhora = puntos > 0 && !(w && w.has(act.xp_clave)) && !(antes && antes.hecha);
      if (w) w.add(act.xp_clave);
      llamar('sfx', ['fan']);
      if (pagaAhora) { st.pago = true; llamar('pts', [puntos]); llamar('showToast', [T.xp.replace('{n}', puntos)]); }

      vaciar(cierre);
      cierre.appendChild(globo(op.personaje, op.base, act.cierre, 'af-despedida'));
      var botones = h('div', { 'class': 'af-botones' });
      var extra = op.alTerminar ? op.alTerminar({ tipo: act.tipo, ok: ok, total: tope, pago: pagaAhora }) : null;
      if (extra && extra.aviso) cierre.appendChild(h('p', { 'class': 'af-linea af-si' }, '✓ ' + extra.aviso));
      (extra && extra.acciones || []).forEach(function (a, i) {
        var b = h('button', { type: 'button', 'class': 'af-btn' + (i ? ' af-btn-sec' : '') }, a.texto);
        b.addEventListener('click', a.accion);
        botones.appendChild(b);
      });
      if (botones.firstChild) cierre.appendChild(botones);
      cierre.hidden = false;
      raiz.classList.add('af-terminada');
      var primero = botones.querySelector('button');
      if (primero && op.enfocar !== false) try { primero.focus({ preventScroll: true }); } catch (e) { }
      if (cierre.scrollIntoView) try { cierre.scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth', block: 'nearest' }); } catch (e) { }
    }

    var ctx = {
      act: act, T: T, zona: zona, raiz: raiz,
      h: h, vaciar: vaciar, azar: azar, barajar: barajar, desordenar: desordenar, celda: celda, quieto: quieto,
      siFallaImagen: siFallaImagen, datosPuzzle: datosPuzzle,
      ruta: function (r) { return (op.base || '') + r; },
      tolerancia: window.MetasAfianzaTolerancia || null,
      decir: decir,
      sonar: function (cual) { llamar('sfx', [cual]); },
      /* El ítem quedó resuelto. Devuelve si fue a la primera. */
      acierto: function (id) { st.resueltos[id] = true; return !st.fallados[id]; },
      /* El ítem se falló (o se pidió pista): ya no cuenta a la primera. */
      fallo: function (id) { if (!st.resueltos[id]) st.fallados[id] = true; },
      terminar: terminar
    };

    vaciar(contenedor);
    contenedor.appendChild(raiz);
    try { pieza.montar(zona, act, ctx); }
    catch (e) { vaciar(contenedor); throw e; }
    return {
      raiz: raiz,
      estado: function () { return { ok: primeras(), total: tope, terminada: st.terminada, pago: st.pago }; }
    };
  }

  /* ============================================================
     La sección entera: el personaje, la barra de avance, las tandas
     y la lista de actividades de cada tanda.
     ============================================================ */
  function montarSeccion(contenedor, actividades, meta, op) {
    op = op || {};
    exigir(Array.isArray(actividades) && actividades.length, 'la sección no trae actividades');
    exigir(meta && Array.isArray(meta.tandas) && meta.tandas.length, 'la sección no trae tandas');
    var porTipo = {}, claves = {};
    actividades.forEach(function (a) {
      validar(a);
      exigir(!porTipo[a.tipo], 'el tipo «' + a.tipo + '» está dos veces');
      exigir(!claves[a.xp_clave], 'la llave de XP «' + a.xp_clave + '» está dos veces');
      porTipo[a.tipo] = a; claves[a.xp_clave] = 1;
    });
    var enTanda = {};
    meta.tandas.forEach(function (t, i) {
      exigir(texto(t.titulo) && Array.isArray(t.tipos) && t.tipos.length, 'la tanda ' + (i + 1) + ' no trae título o tipos');
      t.tipos.forEach(function (tp) {
        exigir(porTipo[tp], 'la tanda ' + (i + 1) + ' nombra «' + tp + '», que no está entre las actividades');
        exigir(!(tp in enTanda), '«' + tp + '» está en dos tandas');
        enTanda[tp] = i;
      });
    });
    actividades.forEach(function (a) { exigir(a.tipo in enTanda, '«' + a.tipo + '» no está en ninguna tanda'); });

    var T = textosDe(op), personaje = meta.personaje || null, uid = 'afs' + (++cuenta);
    var st = { tanda: 0, abierta: null };

    function hechas() { var g = leer(op.llave), r = {}; actividades.forEach(function (a) { if (g[a.tipo] && g[a.tipo].hecha) r[a.tipo] = 1; }); return r; }
    function todas(lista, h2) { return lista.every(function (tp) { return h2[tp]; }); }
    /* Se abre en la primera tanda que tenga algo pendiente. */
    (function () { var h0 = hechas(); for (var i = 0; i < meta.tandas.length; i++) if (!todas(meta.tandas[i].tipos, h0)) { st.tanda = i; return; } })();

    var raiz = h('div', { 'class': 'af-raiz' });
    if (personaje) {
      var tarjeta = h('div', { 'class': 'af-personaje' });
      tarjeta.appendChild(retrato(personaje, op.base));
      var quien = h('div', { 'class': 'af-quien' });
      quien.appendChild(h('p', { 'class': 'af-nombre' }, personaje.nombre.charAt(0).toUpperCase() + personaje.nombre.slice(1)));
      if (personaje.presentacion) quien.appendChild(h('p', { 'class': 'af-presenta' }, personaje.presentacion));
      if (personaje.aviso) quien.appendChild(h('p', { 'class': 'af-aviso' }, personaje.aviso));
      tarjeta.appendChild(quien);
      raiz.appendChild(tarjeta);
    }

    /* La barra: un tramo por actividad, en el orden de las tandas. El
       tramo terminado se llena Y lleva su ✓; no hay cifras. */
    var orden = [];
    meta.tandas.forEach(function (t) { t.tipos.forEach(function (tp) { orden.push(tp); }); });
    var avance = h('div', { 'class': 'af-avance' });
    avance.appendChild(h('p', { 'class': 'af-avance-t', id: uid + 'a' }, T.avance));
    var barra = h('ol', { 'class': 'af-barra', 'aria-labelledby': uid + 'a' });
    var tramos = {};
    orden.forEach(function (tp) { tramos[tp] = h('li', { 'class': 'af-tramo' }); barra.appendChild(tramos[tp]); });
    avance.appendChild(barra);
    raiz.appendChild(avance);

    var pestanas = h('div', { 'class': 'af-tandas', role: 'group', 'aria-label': T.tandas });
    var botonesTanda = meta.tandas.map(function (t, i) {
      var b = h('button', { type: 'button', 'class': 'af-tanda', 'aria-pressed': 'false' }, t.titulo);
      b.addEventListener('click', function () { st.tanda = i; st.abierta = null; pintar(); });
      pestanas.appendChild(b);
      return b;
    });
    raiz.appendChild(pestanas);
    var cuerpo = h('div', { 'class': 'af-cuerpo' });
    raiz.appendChild(cuerpo);

    function pintarAvance() {
      var h2 = hechas();
      orden.forEach(function (tp) {
        var li = tramos[tp], si = !!h2[tp];
        li.className = 'af-tramo' + (si ? ' af-tramo-si' : '');
        li.textContent = si ? '✓' : '';
        li.setAttribute('aria-label', porTipo[tp].titulo + ': ' + (si ? T.terminada : T.pendiente));
      });
      botonesTanda.forEach(function (b, i) {
        var completa = todas(meta.tandas[i].tipos, h2);
        b.setAttribute('aria-pressed', String(i === st.tanda));
        b.textContent = (completa ? '✓ ' : '') + meta.tandas[i].titulo;
      });
      return h2;
    }

    function pintarLista() {
      var t = meta.tandas[st.tanda], h2 = hechas();
      vaciar(cuerpo);
      if (t.apertura) cuerpo.appendChild(globo(personaje, op.base, t.apertura, 'af-apertura'));
      var lista = h('ul', { 'class': 'af-lista', 'aria-label': T.lista });
      t.tipos.forEach(function (tp) {
        var a = porTipo[tp], li = h('li'), b = h('button', { type: 'button', 'class': 'af-item' + (h2[tp] ? ' af-item-si' : ''), 'data-tipo': tp });
        b.appendChild(h('span', { 'class': 'af-item-ico', 'aria-hidden': 'true' }, PIEZAS[tp].icono || '▶'));
        b.appendChild(h('span', { 'class': 'af-item-t' }, a.titulo));
        if (h2[tp]) b.appendChild(h('span', { 'class': 'af-item-e' }, '✓ ' + T.hecha));
        b.addEventListener('click', function () { abrir(tp); });
        li.appendChild(b); lista.appendChild(li);
      });
      cuerpo.appendChild(lista);
    }

    function alTope() {
      if (op.enfocar === false || !raiz.scrollIntoView) return;
      try { raiz.scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth', block: 'start' }); } catch (e) { }
    }

    function abrir(tp) {
      var a = porTipo[tp], t = meta.tandas[enTanda[tp]], yaHecha = !!hechas()[tp];
      st.tanda = enTanda[tp]; st.abierta = tp;
      pintarAvance();
      vaciar(cuerpo);
      var volver = h('button', { type: 'button', 'class': 'af-btn af-btn-sec af-volver' }, T.volver);
      volver.addEventListener('click', function () { st.abierta = null; pintar(); alTope(); });
      cuerpo.appendChild(volver);
      if (yaHecha) cuerpo.appendChild(h('p', { 'class': 'af-repaso' }, T.repasar));
      var caja = h('div', { 'class': 'af-caja' });
      cuerpo.appendChild(caja);
      var opciones = {};
      for (var k in op) opciones[k] = op[k];
      opciones.personaje = personaje;
      opciones.alTerminar = function (res) {
        var antes = yaHecha, h2 = pintarAvance();
        var i = t.tipos.indexOf(tp), acciones = [], aviso = '';
        if (i < t.tipos.length - 1) acciones.push({ texto: T.siguiente, accion: function () { abrir(t.tipos[i + 1]); alTope(); } });
        else if (enTanda[tp] < meta.tandas.length - 1) {
          acciones.push({ texto: T.otraTanda, accion: function () { st.tanda = enTanda[tp] + 1; st.abierta = null; pintar(); alTope(); } });
        }
        acciones.push({ texto: T.volver, accion: function () { st.abierta = null; pintar(); alTope(); } });
        var completa = todas(orden, h2);
        if (completa) aviso = T.finSeccion;
        else if (todas(t.tipos, h2)) aviso = T.finTanda;
        /* La estrella de la sección se gana al terminar la última. */
        if (completa && !antes && op.seccion) {
          if (op.alLlamar) op.alLlamar('fin', [op.seccion]);
          else if (typeof window.fin === 'function') try { window.fin(op.seccion); } catch (e) { }
        }
        if (op.alTerminar) op.alTerminar(res);
        return { acciones: acciones, aviso: aviso };
      };
      montar(caja, a, opciones);
      var titulo = caja.querySelector('.af-titulo');
      if (titulo && op.enfocar !== false) try { titulo.focus({ preventScroll: true }); } catch (e) { }
    }

    /* Si la misión tiene una barra pegada arriba, dice cuánto mide en
       opciones.tope (un número o una función): así lo que la sección
       pega o lleva arriba no queda escondido debajo de ella. */
    function medirTope() {
      var t = 0;
      try { t = typeof op.tope === 'function' ? op.tope() : op.tope; } catch (e) { t = 0; }
      raiz.style.setProperty('--af-tope', (Number(t) > 0 ? Math.round(Number(t)) : 0) + 'px');
    }
    function pintar() { medirTope(); pintarAvance(); if (st.abierta) abrir(st.abierta); else pintarLista(); }

    vaciar(contenedor);
    contenedor.appendChild(raiz);
    try { pintar(); }
    catch (e) { vaciar(contenedor); throw e; }
    return {
      abrir: abrir,
      estado: function () { return { tanda: st.tanda, abierta: st.abierta, hechas: Object.keys(hechas()) }; }
    };
  }

  window.MetasAfianza = {
    registrar: registrar, montar: montar, montarSeccion: montarSeccion, validar: validar,
    leer: leer, resumenPorTema: resumenPorTema,
    tipos: function () { return Object.keys(PIEZAS); },
    textos: TEXTOS,
    util: { h: h, vaciar: vaciar, azar: azar, barajar: barajar, desordenar: desordenar, celda: celda, quieto: quieto, datosPuzzle: datosPuzzle }
  };
})();
