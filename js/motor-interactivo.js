/* ============================================================
   M.E.T.A.S · Motor interactivo «Manda el mensaje»
   ------------------------------------------------------------
   Reemplaza a la tarjeta «Ordena» de Widgets. En vez de ordenar
   una lista con flechas, el alumno ve un dibujo de la ruta y elige,
   en una fila de botones revueltos, la parte que sigue. Cada acierto
   enciende el tramo, un pulso viaja hasta la parte nueva y la parte
   se ilumina. Boceto aprobado por Josué: PR #85.

   Genérico: no sabe de neuronas. Cada misión le da sus rutas (los
   pasos de routeSets u ordenaData) y un dibujo SVG por ruta con sus
   partes marcadas (data-est="0", "1"…) y sus caminos entre partes
   (data-tramo="0", "1"…). Lo demás lo pone él: apagar y encender,
   la mielina, el pulso, los nombres y los botones.

   Ajustes. Abajo van dos filas de botones: el nervio (sin o con
   mielina) y la velocidad. Una misión sin nervios (La Célula) pide
   solo las que le sirven con datos.ajustes, p. ej. ['velocidad'].
   Sin datos.ajustes salen las dos, como siempre en Sistema Nervioso.

   Funciona igual en las misiones con su propia copia de las funciones
   y en las que usan js/motor-mision.js: solo toca fin, pts,
   unlockAchievement y sfx por su nombre global, y solo si existen.

   ⚠️ Los puntos. Cada ruta paga una vez, con la MISMA llave que usaba
   checkRoute en xpTracker.wgt ('route_' + número). estrella-ganada.js
   guarda xpTracker justo después de cada pts(), así que la llave se
   anota ANTES de llamar a pts(): quien ya ganó una ruta con Ordena no
   la cobra otra vez, y recargar no la vuelve a pagar.

   Si los datos no cuadran, montar() lanza un error y no pinta nada:
   la misión deja la tarjeta Ordena como estaba.
   ============================================================ */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg', ANCHO = 360, LH = 17, MUESTRAS = 80;
  var VEL = { lento: 1.7, normal: 1, rapido: .55 };
  var DUR = { sin: 1900, con: 650, onda: 800, moleculas: 950 };
  var VAINA = 16, NODO = 6;
  var cuenta = 0;

  /* Los textos fijos del motor. La misión puede cambiar cualquiera en
     datos.textos; el inglés de todos está en js/metas-i18n.js. */
  var TEXTOS = {
    titulo: '⚡ Manda el mensaje',
    ayudaAria: 'Ayuda',
    vozAria: 'Leer en voz alta',
    chipsAria: 'Partes para elegir',
    ayuda: [
      'Mira el dibujo. Elige abajo la parte que sigue.',
      'Si aciertas, esa parte se enciende.',
      'El pulso viaja hasta la parte nueva.',
      'Si fallas, no pierdes nada. Prueba otra vez.',
      'Prueba sin mielina y con mielina. ¿Qué cambia?',
      'Con teclado: Tab para moverte y Enter para elegir.'
    ],
    rutaDe: 'Ruta {n} de {t}',
    primera: '¿Dónde empieza el mensaje? Elige abajo.',
    sigue: '¡Bien! ¿Qué parte sigue?',
    falta1: '¡Bien! ¿Cuál es la última?',
    pistaSigue: 'No es esa. Mira hacia dónde va el camino.',
    entregado: '¡Mensaje entregado!',
    xpGanado: '+{n} XP',
    mira: 'Mira el viaje del mensaje.',
    siguiente: 'Siguiente ruta ▶',
    verOtraVez: '↻ Ver el viaje otra vez',
    nervio: 'Nervio',
    sinMielina: 'Sin mielina',
    conMielina: 'Con mielina',
    velocidad: 'Velocidad',
    lento: 'Lento', normal: 'Normal', rapido: 'Rápido'
  };

  /* La hoja va dentro del motor para que sea UN archivo en la caché sin
     señal. Usa las variables de la misión, con un valor de respaldo por si
     alguna no las declara. Solo se anima transform y opacity. */
  var CSS =
    '.mi-cab{display:flex;align-items:center;justify-content:space-between;gap:8px}' +
    '.mi-cab h2{margin:0}' +
    '.mi-herr{display:flex;gap:6px;flex-shrink:0}' +
    '.mi-ico{width:44px;height:44px;border-radius:50%;border:2px solid var(--border,#ddd5ff);background:var(--card,#fff);color:var(--dark,#1b2838);font-size:20px;line-height:1;cursor:pointer;padding:0}' +
    '.mi-ico[aria-pressed="true"],.mi-ico[aria-expanded="true"]{border-color:var(--pri,#6c5ce7);background:var(--pri-gl,rgba(108,92,231,.12))}' +
    '.mi-ayuda{margin:10px 0 0;padding:10px 12px 10px 28px;border-radius:12px;background:var(--pri-gl,rgba(108,92,231,.12));font-size:.95rem}' +
    '.mi-ruta{margin:8px 0 0;font-size:.85rem;color:var(--gray,#636e72);font-weight:700}' +
    '.mi-paso{margin:2px 0 0;font-size:1.1rem;font-weight:800;min-height:1.5em;outline-offset:2px}' +
    '.mi-pista{margin:0;font-size:.95rem;min-height:1.45em}' +
    '.mi-lienzo{margin:6px 0 4px;border:1px solid var(--border,#ddd5ff);border-radius:14px;padding:2px;background:linear-gradient(var(--bg,#f3f0ff),var(--card,#fff))}' +
    '.mi-svg{display:block;width:100%;max-width:560px;height:auto;margin:0 auto}' +
    '.mi-svg text{font-family:Nunito,system-ui,sans-serif;font-weight:800;font-size:15px;fill:var(--dark,#1b2838);paint-order:stroke;stroke:var(--bg,#f3f0ff);stroke-width:4px;stroke-linejoin:round}' +
    '.mi-piel{fill:var(--border,#ddd5ff)}' +
    '.mi-piel-borde{fill:none;stroke:var(--gray,#636e72);stroke-width:2;opacity:.6}' +
    '.mi-parte{opacity:.42;transition:opacity .45s}.mi-parte.on{opacity:1}' +
    '.mi-via{opacity:.38}.mi-luz{fill:none}' +
    '.mi-luz-halo{fill:none;stroke:#a29bfe!important;stroke-width:15px!important;opacity:.4}' +
    '.mi-vaina{fill:#f8fafc;stroke:#64748b;stroke-width:1.5;opacity:0;transition:opacity .3s}' +
    '.mi-con-mielina .mi-vaina{opacity:1}' +
    '.mi-pulso,.mi-mol{opacity:0;pointer-events:none}' +
    '.mi-mol{fill:#ec4899;stroke:#fff;stroke-width:1.2}' +
    '.mi-halo{opacity:0;transform-box:fill-box;transform-origin:center}.mi-halo.on{opacity:.65}' +
    '.mi-halo.brilla{animation:mi-brilla .9s ease-out}' +
    '@keyframes mi-brilla{0%{opacity:1;transform:scale(.55)}100%{opacity:.65;transform:scale(1)}}' +
    '.mi-ins{fill:var(--card,#fff);stroke:var(--gray,#636e72);stroke-width:2;stroke-dasharray:4 3}' +
    '.mi-et.on .mi-ins{fill:var(--pri,#6c5ce7);stroke:var(--pri,#6c5ce7);stroke-dasharray:none}' +
    '.mi-svg .mi-ins-t{text-anchor:middle;fill:var(--gray,#636e72)}' +
    '.mi-svg .mi-et.on .mi-ins-t{fill:#fff;stroke:none}' +
    '.mi-nombre{opacity:0;transition:opacity .45s}.mi-et.on .mi-nombre{opacity:1}' +
    '.mi-guia{stroke:var(--gray,#636e72);stroke-width:1.5;stroke-dasharray:3 4;opacity:.75}' +
    '.mi-llama{animation:mi-llama .5s infinite alternate;transform-box:fill-box;transform-origin:50% 100%}' +
    '@keyframes mi-llama{to{transform:scaleY(1.1) scaleX(.94)}}' +
    '.mi-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}' +
    '.mi-chip{min-height:44px;padding:8px 14px;border-radius:999px;border:2px solid var(--pri,#6c5ce7);background:var(--card,#fff);color:var(--dark,#1b2838);font:inherit;font-weight:700;font-size:.95rem;line-height:1.25;text-align:left;cursor:pointer}' +
    '.mi-chip.ok{border-color:var(--jade,#00b894);background:var(--jade-gl,rgba(0,184,148,.12));cursor:default}' +
    '.mi-chip.tiembla{animation:mi-tiembla .32s ease}' +
    '@keyframes mi-tiembla{25%{transform:translateX(-5px)}50%{transform:translateX(5px)}75%{transform:translateX(-3px)}}' +
    '.mi-fin{margin-top:10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}.mi-fin[hidden]{display:none}' +
    '.mi-btn{min-height:48px;padding:0 18px;border-radius:14px;border:0;background:var(--pri,#6c5ce7);color:#fff;font:inherit;font-weight:800;font-size:1rem;cursor:pointer}' +
    '.mi-btn-sec{background:transparent;color:var(--dark,#1b2838);border:2px solid var(--border,#ddd5ff)}' +
    '.mi-ajustes{margin-top:14px;display:flex;flex-wrap:wrap;gap:12px 18px}' +
    '.mi-ajustes span{display:block;font-size:.85rem;color:var(--gray,#636e72);font-weight:700;margin-bottom:3px}' +
    '.mi-seg{display:flex;flex-wrap:wrap;border:2px solid var(--pri,#6c5ce7);border-radius:14px;overflow:hidden;width:max-content;max-width:100%}' +
    '.mi-seg button{min-height:44px;min-width:44px;padding:0 14px;border:0;background:var(--card,#fff);color:var(--dark,#1b2838);font:inherit;font-weight:700;font-size:.95rem;cursor:pointer}' +
    '.mi-seg button+button{border-left:2px solid var(--pri,#6c5ce7)}' +
    '.mi-seg button[aria-pressed="true"]{background:var(--pri,#6c5ce7);color:#fff}' +
    '.mi-seg button[aria-pressed="true"]::before{content:"✓ "}' +
    '@media (prefers-reduced-motion:reduce){.mi-parte,.mi-nombre,.mi-vaina{transition:none}.mi-llama,.mi-halo.brilla,.mi-chip.tiembla{animation:none}}';

  function ponerCSS() {
    if (document.getElementById('motor-interactivo-css')) return;
    var s = document.createElement('style');
    s.id = 'motor-interactivo-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function el(tag, at, padre) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (padre) padre.appendChild(e); return e; }
  function h(tag, at, txt) { var e = document.createElement(tag); for (var k in at) e.setAttribute(k, at[k]); if (txt != null) e.textContent = txt; return e; }
  function quieto() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  /* El azar de barajar sale de crypto, como pide CLAUDE.md para los ids. */
  function azar(n) { try { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; } catch (e) { return Date.now() % n; } }
  function barajar(n) {
    var o = [], i, j, t; for (i = 0; i < n; i++) o.push(i);
    /* Si los botones salen en el orden correcto, regalan la respuesta. */
    do { for (i = n - 1; i > 0; i--) { j = azar(i + 1); t = o[i]; o[i] = o[j]; o[j] = t; } }
    while (n > 2 && o.every(function (v, k) { return v === k; }));
    return o;
  }
  /* El salto de un nodo de mielina al siguiente: quieto, salta, quieto. */
  function salto(f) { var x = Math.min(1, Math.max(0, (f - .45) * 4.5)); return x * x * (3 - 2 * x); }

  function validar(D) {
    if (!D || !Array.isArray(D.rutas) || !D.rutas.length) throw new Error('sin rutas');
    D.rutas.forEach(function (R, i) {
      if (!R || !Array.isArray(R.pasos) || R.pasos.length < 2) throw new Error('ruta ' + i + ' sin pasos');
      var A = R.dibujo;
      if (!A || typeof A.arte !== 'string' || !Array.isArray(A.est) || A.est.length !== R.pasos.length) throw new Error('ruta ' + i + ': el dibujo no cuadra con los pasos');
      for (var k = 0; k < R.pasos.length; k++) {
        if (A.arte.indexOf('data-est="' + k + '"') < 0) throw new Error('ruta ' + i + ': falta la parte ' + k);
        if (k < R.pasos.length - 1 && A.arte.indexOf('data-tramo="' + k + '"') < 0) throw new Error('ruta ' + i + ': falta el tramo ' + k);
      }
    });
    if (!document.createElementNS || !window.SVGPathElement || !SVGPathElement.prototype.getTotalLength) throw new Error('sin SVG');
  }

  /* Oculta (display:none) no se puede medir el largo de los nombres ni
     de los caminos: se dibuja la primera vez que la tarjeta se ve. */
  function cuandoSeVea(raiz, fn) {
    if (raiz.getClientRects().length || typeof IntersectionObserver === 'undefined') { fn(); return; }
    var io = new IntersectionObserver(function (e) {
      if (e.some(function (x) { return x.isIntersecting; })) { io.disconnect(); fn(); }
    });
    io.observe(raiz);
  }

  function montar(raiz, D, op) {
    validar(D);
    op = op || {};
    ponerCSS();
    var T = {}, k;
    for (k in TEXTOS) T[k] = TEXTOS[k];
    if (D.textos) for (k in D.textos) T[k] = D.textos[k];
    var uid = 'mi' + (++cuenta);
    var st = { ruta: 0, paso: 0, ocupado: null, repaso: false, mielina: false, vel: 'normal', voz: false, yaPago: {}, primera: true };
    var vozEs = null, partes = [], tramos = [], etqs = [], capa = {};

    raiz.innerHTML = '';
    var cab = h('div', { 'class': 'mi-cab' });
    cab.appendChild(h('h2', {}, T.titulo));
    var herr = h('div', { 'class': 'mi-herr' });
    var bVoz = h('button', { type: 'button', 'class': 'mi-ico', 'aria-pressed': 'false', 'aria-label': T.vozAria, title: T.vozAria, hidden: '' }, '🔇');
    var bAyu = h('button', { type: 'button', 'class': 'mi-ico', 'aria-expanded': 'false', 'aria-controls': uid + 'a', 'aria-label': T.ayudaAria, title: T.ayudaAria }, 'ⓘ');
    herr.appendChild(bVoz); herr.appendChild(bAyu); cab.appendChild(herr); raiz.appendChild(cab);
    var ayu = h('ul', { 'class': 'mi-ayuda', id: uid + 'a', hidden: '' });
    T.ayuda.forEach(function (t) { ayu.appendChild(h('li', {}, t)); });
    raiz.appendChild(ayu);
    var pRuta = h('p', { 'class': 'mi-ruta' });
    var pPaso = h('p', { 'class': 'mi-paso', 'aria-live': 'polite', tabindex: '-1' });
    raiz.appendChild(pRuta); raiz.appendChild(pPaso);
    var lienzo = h('div', { 'class': 'mi-lienzo' });
    var svg = el('svg', { 'class': 'mi-svg', role: 'img' }); lienzo.appendChild(svg); raiz.appendChild(lienzo);
    var pPista = h('p', { 'class': 'mi-pista', 'aria-live': 'polite' }); raiz.appendChild(pPista);
    var chips = h('div', { 'class': 'mi-chips', role: 'group', 'aria-label': T.chipsAria }); raiz.appendChild(chips);
    var fin = h('div', { 'class': 'mi-fin', hidden: '' });
    var bSig = h('button', { type: 'button', 'class': 'mi-btn' }, T.siguiente);
    var bVer = h('button', { type: 'button', 'class': 'mi-btn mi-btn-sec' }, T.verOtraVez);
    fin.appendChild(bSig); fin.appendChild(bVer); raiz.appendChild(fin);

    var aj = h('div', { 'class': 'mi-ajustes' });
    function grupo(rotulo, opciones, clave) {
      var w = h('div'), s = h('div', { 'class': 'mi-seg', role: 'group', 'aria-label': rotulo });
      w.appendChild(h('span', { 'aria-hidden': 'true' }, rotulo));
      opciones.forEach(function (o) {
        var b = h('button', { type: 'button', 'aria-pressed': String(st[clave] === o[0]) }, o[1]);
        b.addEventListener('click', function () {
          st[clave] = o[0];
          [].forEach.call(s.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          svg.classList.toggle('mi-con-mielina', st.mielina);
        });
        s.appendChild(b);
      });
      w.appendChild(s); aj.appendChild(w);
    }
    var AJ = Array.isArray(D.ajustes) ? D.ajustes : ['mielina', 'velocidad'];
    if (AJ.indexOf('mielina') > -1) grupo(T.nervio, [[false, T.sinMielina], [true, T.conMielina]], 'mielina');
    if (AJ.indexOf('velocidad') > -1) grupo(T.velocidad, [['lento', T.lento], ['normal', T.normal], ['rapido', T.rapido]], 'vel');
    if (aj.children.length) raiz.appendChild(aj);

    bAyu.addEventListener('click', function () { var a = ayu.hidden; ayu.hidden = !a; bAyu.setAttribute('aria-expanded', String(a)); });

    /* ── Voz: apagada de entrada. Sin voz en español, el botón no aparece. ── */
    function buscarVoz() {
      var vs = []; try { vs = speechSynthesis.getVoices() || []; } catch (e) { }
      var pref = [/^es[-_]HN/i, /^es[-_]419/i, /^es[-_](MX|US|GT|SV|NI|CR|PA|CO)/i, /^es/i];
      vozEs = null;
      for (var p = 0; p < pref.length && !vozEs; p++) for (var i = 0; i < vs.length; i++) if (vs[i] && pref[p].test(vs[i].lang || '')) { vozEs = vs[i]; break; }
      bVoz.hidden = !vozEs; if (!vozEs) ponerVoz(false);
    }
    function ponerVoz(on) {
      st.voz = on; bVoz.setAttribute('aria-pressed', String(on)); bVoz.textContent = on ? '🔊' : '🔇';
      if (!on) try { speechSynthesis.cancel(); } catch (e) { }
    }
    function decir(t) {
      if (!st.voz || !vozEs || !t) return;
      try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.voice = vozEs; u.lang = vozEs.lang; u.rate = .95; speechSynthesis.speak(u); } catch (e) { }
    }
    if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
      buscarVoz();
      try { speechSynthesis.addEventListener('voiceschanged', buscarVoz); } catch (e) { }
      bVoz.addEventListener('click', function () { ponerVoz(!st.voz); if (st.voz) decir(pPaso.textContent); });
    }
    function decirPaso(t) { pPaso.textContent = t; decir(t); }
    function decirPista(t) { pPista.textContent = t ? '✗ ' + t : ''; if (t) decir(t); }

    /* ── Puente con la misión ── */
    function llamar(n, args) {
      if (op.alLlamar) return op.alLlamar(n, args);
      if (typeof window[n] === 'function') try { window[n].apply(null, args); } catch (e) { }
    }
    function tracker() {
      if (op.alLlamar) return null;
      try { if (typeof xpTracker !== 'undefined' && xpTracker && xpTracker.wgt instanceof Set) return xpTracker.wgt; } catch (e) { }
      return null;
    }
    function entregada() {
      var clave = D.prefijoClave + st.ruta, w = tracker();
      var pagaAhora = !(w ? w.has(clave) : st.yaPago[clave]);
      if (op.alAnotar) op.alAnotar(st.ruta, pagaAhora, st.primera);
      llamar('sfx', ['fan']);
      if (pagaAhora) {
        if (w) w.add(clave);
        st.yaPago[clave] = 1;
        llamar('pts', [D.puntos]);
      }
      if (st.primera) { llamar('fin', [D.seccion]); llamar('unlockAchievement', [D.logro]); st.primera = false; }
      return pagaAhora;
    }

    /* ── Dibujo ── */
    function medir(t) { var m = el('text', {}, capa.etq); m.textContent = t; var w = 0; try { w = m.getComputedTextLength(); } catch (e) { } capa.etq.removeChild(m); return w || t.length * 8.3; }
    function partir(t, max) {
      var ls = [], cur = '';
      t.split(' ').forEach(function (p) { var n = cur ? cur + ' ' + p : p; if (!cur || medir(n) <= max) cur = n; else { ls.push(cur); cur = p; } });
      if (cur) ls.push(cur); return ls;
    }

    /* La mielina se arma sola a lo largo del camino: vainas blancas con
       nodos entre ellas. Los nodos son donde cae el pulso al saltar. */
    function vainas(base, len) {
      var paso = VAINA + NODO, m = Math.max(1, Math.floor((len - NODO) / paso)), ini = (len - m * paso + NODO) / 2, saltos = [0];
      for (var k = 0; k < m; k++) {
        var c = ini + k * paso + VAINA / 2, P = base.getPointAtLength(c), P2 = base.getPointAtLength(Math.min(len, c + 1));
        var ang = Math.atan2(P2.y - P.y, P2.x - P.x) * 180 / Math.PI;
        el('rect', { 'class': 'mi-vaina', x: -VAINA / 2, y: -6.5, width: VAINA, height: 13, rx: 6, transform: 'translate(' + P.x.toFixed(1) + ' ' + P.y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')' }, capa.vainas);
        if (k) saltos.push((ini + k * paso - NODO / 2) / len);
      }
      saltos.push(1); return saltos;
    }

    function dibujar() {
      parar();
      var R = D.rutas[st.ruta], A = R.dibujo, n = R.pasos.length;
      st.paso = 0; st.repaso = false; fin.hidden = true;
      svg.setAttribute('viewBox', '0 0 ' + ANCHO + ' ' + A.alto);
      svg.setAttribute('aria-label', R.titulo);
      svg.innerHTML = '<defs><radialGradient id="' + uid + 'g"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#e0e7ff"/><stop offset=".7" stop-color="#a29bfe" stop-opacity=".85"/><stop offset="1" stop-color="#6c5ce7" stop-opacity="0"/></radialGradient>' +
        '<radialGradient id="' + uid + 'h"><stop offset="0" stop-color="#00b894" stop-opacity=".6"/><stop offset="1" stop-color="#00b894" stop-opacity="0"/></radialGradient></defs>' +
        '<g class="g-guias"></g><g class="g-halos"></g><g class="g-arte">' + A.arte + '</g><g class="g-luces"></g><g class="g-vainas"></g>' +
        '<g class="mi-pulso"><circle r="18" fill="url(#' + uid + 'g)"/><circle r="4.5" fill="#fff"/></g><g class="g-moles"></g><g class="g-etq" aria-hidden="true"></g>';
      ['guias', 'halos', 'luces', 'vainas', 'moles', 'etq'].forEach(function (k) { capa[k] = svg.querySelector('.g-' + k); });
      capa.pulso = svg.querySelector('.mi-pulso');
      partes = []; tramos = []; etqs = [];
      for (var i = 0; i < n; i++) {
        var p = svg.querySelector('[data-est="' + i + '"]'); if (p) p.classList.add('mi-parte'); partes.push(p);
      }
      for (var t = 0; t < n - 1; t++) {
        var base = svg.querySelector('[data-tramo="' + t + '"]'), cfg = A.tramos[t] || {};
        if (!base) { tramos.push(null); continue; }
        base.classList.add('mi-via');
        var g = el('g', {}, capa.luces); g.style.opacity = '0';
        if (cfg.tipo !== 'moleculas') { var halo = base.cloneNode(); halo.removeAttribute('data-tramo'); halo.setAttribute('class', 'mi-luz-halo'); g.appendChild(halo); }
        var luz = base.cloneNode(); luz.removeAttribute('data-tramo'); luz.setAttribute('class', 'mi-luz'); g.appendChild(luz);
        var len = base.getTotalLength(), pts = [];
        for (var s = 0; s <= MUESTRAS; s++) { var P = base.getPointAtLength(len * s / MUESTRAS); pts.push([P.x, P.y]); }
        tramos.push({ g: g, pts: pts, tipo: cfg.tipo || 'nervio', saltos: cfg.mielina ? vainas(base, len) : null });
      }
      R.pasos.forEach(function (nombre, i) {
        var E = A.est[i], b = E.b;
        var hal = el('circle', { 'class': 'mi-halo', cx: E.p[0], cy: E.p[1], r: E.r || 26, fill: 'url(#' + uid + 'h)' }, capa.halos);
        if (A.guias) el('line', { 'class': 'mi-guia', x1: b[0], y1: b[1], x2: E.p[0], y2: E.p[1] }, capa.guias);
        var g = el('g', { 'class': 'mi-et' }, capa.etq);
        el('circle', { 'class': 'mi-ins', cx: b[0], cy: b[1], r: 12 }, g);
        var ins = el('text', { 'class': 'mi-ins-t', x: b[0], y: b[1] + 5 }, g); ins.textContent = '?';
        var tx = el('text', { 'class': 'mi-nombre' }, g);
        partir(nombre, E.w).forEach(function (l, j) { var s = el('tspan', { x: b[0] + 18, y: b[1] + 5 + j * LH }, tx); s.textContent = l; });
        etqs.push({ g: g, ins: ins, halo: hal });
      });
      chips.innerHTML = '';
      barajar(n).forEach(function (pi) {
        var c = h('button', { type: 'button', 'class': 'mi-chip' }, R.pasos[pi]);
        c.addEventListener('click', function () { elegir(pi, c); });
        chips.appendChild(c);
      });
      pRuta.textContent = T.rutaDe.replace('{n}', st.ruta + 1).replace('{t}', D.rutas.length) + ' · ' + R.titulo;
      decirPista(''); decirPaso(T.primera);
    }

    function encenderParte(i, on) {
      if (partes[i]) partes[i].classList.toggle('on', on);
      var hl = etqs[i].halo; hl.classList.toggle('on', on);
      if (on) { hl.classList.remove('brilla'); void hl.getBoundingClientRect(); hl.classList.add('brilla'); }
    }
    function nombrar(i) { var e = etqs[i]; e.g.classList.add('on'); e.ins.textContent = String(i + 1); }
    function punto(t, s) { var f = s * MUESTRAS, k = Math.min(MUESTRAS - 1, Math.floor(f)), r = f - k, a = t.pts[k], b = t.pts[k + 1]; return [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r]; }
    function mover(e, P, o) { e.style.transform = 'translate(' + P[0].toFixed(1) + 'px,' + P[1].toFixed(1) + 'px)'; e.style.opacity = String(o); }

    function correr(ti, listo) {
      parar();
      var t = tramos[ti]; if (!t) { listo(); return; }
      var dur = (t.tipo === 'nervio' ? (st.mielina && t.saltos ? DUR.con : DUR.sin) : DUR[t.tipo]) * VEL[st.vel];
      if (quieto()) { t.g.style.transition = 'none'; t.g.style.opacity = '1'; listo(); return; }
      t.g.style.transition = 'opacity ' + dur + 'ms linear'; void t.g.getBoundingClientRect(); t.g.style.opacity = '1';
      var t0 = null, raf = 0, moles = [];
      if (t.tipo === 'moleculas') for (var k = 0; k < 6; k++) moles.push({ c: el('circle', { 'class': 'mi-mol', r: 3.6 }, capa.moles), dy: (k - 2.5) * 11, d: k * .07 });
      function cuadro(ts) {
        if (t0 === null) t0 = ts; var p = Math.min(1, (ts - t0) / dur);
        if (moles.length) moles.forEach(function (m) {
          var f = Math.min(1, Math.max(0, (p - m.d) / .62)), P = punto(t, f);
          mover(m.c, [P[0], P[1] + m.dy * Math.sin(f * Math.PI)], f > 0 && f < 1 ? 1 : 0);
        });
        else {
          var s = p;
          if (st.mielina && t.saltos && t.tipo === 'nervio') { var H = t.saltos.length - 1, x = p * H, j = Math.floor(x); s = j >= H ? 1 : t.saltos[j] + (t.saltos[j + 1] - t.saltos[j]) * salto(x - j); }
          mover(capa.pulso, punto(t, s), 1);
        }
        if (p < 1) raf = requestAnimationFrame(cuadro); else terminar();
      }
      function terminar() {
        cancelAnimationFrame(raf); capa.pulso.style.opacity = '0'; moles.forEach(function (m) { m.c.remove(); });
        st.ocupado = null; t.g.style.transition = 'none'; t.g.style.opacity = '1'; listo();
      }
      st.ocupado = terminar; raf = requestAnimationFrame(cuadro);
    }
    function parar() { if (st.ocupado) st.ocupado(); }

    function elegir(pi, c) {
      if (st.repaso || !fin.hidden || c.classList.contains('ok')) return;
      parar();
      if (!fin.hidden) return;
      var R = D.rutas[st.ruta], n = R.pasos.length;
      if (pi !== st.paso) {
        c.classList.remove('tiembla'); void c.offsetWidth; c.classList.add('tiembla');
        setTimeout(function () { c.classList.remove('tiembla'); }, 360);
        llamar('sfx', ['no']);
        decirPista(st.paso === 0 ? R.pistaInicio : T.pistaSigue); return;
      }
      decirPista(''); llamar('sfx', ['ok']);
      c.classList.add('ok'); c.setAttribute('aria-disabled', 'true'); c.textContent = '✓ ' + (pi + 1) + ' · ' + R.pasos[pi];
      var i = st.paso++, ultimo = st.paso === n;
      nombrar(i);
      function llegar() {
        encenderParte(i, true);
        if (ultimo) terminarRuta(); else decirPaso(st.paso === n - 1 ? T.falta1 : T.sigue);
      }
      if (i === 0) llegar(); else correr(i - 1, llegar);
    }
    function terminarRuta() {
      var pago = !st.repaso && entregada();
      decirPaso(T.entregado + (pago ? ' ' + T.xpGanado.replace('{n}', D.puntos) : ''));
      fin.hidden = false; st.repaso = false; bSig.focus();
    }
    function verOtraVez() {
      var n = D.rutas[st.ruta].pasos.length;
      st.repaso = true; fin.hidden = true;
      tramos.forEach(function (t) { if (t) { t.g.style.transition = 'none'; t.g.style.opacity = '0'; } });
      for (var i = 0; i < n; i++) encenderParte(i, false);
      decirPaso(T.mira); encenderParte(0, true);
      (function uno(i) {
        if (i >= n) { terminarRuta(); return; }
        correr(i - 1, function () { encenderParte(i, true); uno(i + 1); });
      })(1);
    }
    bSig.addEventListener('click', function () { st.ruta = (st.ruta + 1) % D.rutas.length; dibujar(); pPaso.focus(); });
    bVer.addEventListener('click', verOtraVez);

    /* El primer dibujo llega después de montar(): si revienta ahí, la
       misión tiene que enterarse igual para volver a su respaldo. */
    cuandoSeVea(raiz, function () {
      try { dibujar(); }
      catch (e) { if (op.alFallar) op.alFallar(e); else throw e; }
    });
    return { estado: function () { return st; } };
  }

  /* ponerCSS va afuera para que las tarjetas hermanas de una misión
     (La Célula: «Arma la célula») usen las mismas piezas de pantalla
     aunque la tarjeta de rutas no se haya montado. */
  window.MetasInteractivo = { montar: montar, validar: validar, textos: TEXTOS, ponerCSS: ponerCSS };
})();
