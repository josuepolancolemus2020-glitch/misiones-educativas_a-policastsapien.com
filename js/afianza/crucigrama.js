/* ============================================================
   M.E.T.A.S · Afianza · pieza «crucigrama»
   ------------------------------------------------------------
   Se toca una casilla (o una pista de la lista) y se escribe. La
   pista de la palabra activa se ve arriba, siempre. Al llenar una
   palabra se comprueba sola: si está bien, queda fija con su ✓; si
   no, se lee el porqué y las letras se pueden cambiar.

   Se escribe SIN tildes: lo que se teclea se pasa a mayúscula y sin
   tilde, así que «é» entra como E.

   Cada pista de la lista es un botón de 44 px que lleva a su palabra:
   las casillas son chicas (diez por fila no caben a 44 px en un
   teléfono), y con las pistas nadie depende de atinarle a una.

   Datos: items { filas, columnas, cuadricula:[filas con «.» en las
   casillas negras], palabras:[{ numero, direccion: horizontal o
   vertical, fila, columna, palabra, pista }] } y porque { PALABRA }.
   Cuenta un acierto por palabra que queda bien la primera vez que se
   llena.
   ============================================================ */
(function () {
  'use strict';
  var T = {
    cuadricula: 'Crucigrama',
    activa: 'Toque una casilla o una pista para empezar.',
    horizontal: 'Horizontal', vertical: 'Vertical',
    horizontales: 'Horizontales', verticales: 'Verticales',
    casilla: 'Casilla, fila {f}, columna {c}',
    resuelta: 'resuelta'
  };

  function celdasDe(w) {
    var r = [], i;
    for (i = 0; i < w.palabra.length; i++) r.push(w.direccion === 'vertical' ? [w.fila + i, w.columna] : [w.fila, w.columna + i]);
    return r;
  }
  /* Toda corrida de dos o más letras seguidas, en filas y en columnas.
     Un crucigrama coherente no tiene ninguna que no sea una palabra suya. */
  function corridas(cuadricula) {
    var filas = cuadricula.length, cols = cuadricula[0].length, r = [], f, c, s, ini;
    function cerrar(dir, f0, c0) { if (s.length > 1) r.push({ direccion: dir, fila: f0, columna: c0, palabra: s }); s = ''; }
    for (f = 0; f < filas; f++) { s = ''; ini = 0; for (c = 0; c <= cols; c++) { var x = c < cols ? cuadricula[f].charAt(c) : '.'; if (x !== '.') { if (!s) ini = c; s += x; } else cerrar('horizontal', f, ini); } }
    for (c = 0; c < cols; c++) { s = ''; ini = 0; for (f = 0; f <= filas; f++) { var y = f < filas ? cuadricula[f].charAt(c) : '.'; if (y !== '.') { if (!s) ini = f; s += y; } else cerrar('vertical', ini, c); } }
    return r;
  }

  MetasAfianza.registrar('crucigrama', {
    icono: '✏️', textos: T, corridas: corridas, celdasDe: celdasDe,
    validar: function (act, exigir) {
      var it = act.items;
      exigir(Number.isInteger(it.filas) && Number.isInteger(it.columnas) && Array.isArray(it.cuadricula) && it.cuadricula.length === it.filas && it.cuadricula.every(function (f) { return typeof f === 'string' && f.length === it.columnas && /^[A-ZÑ.]+$/.test(f); }), 'crucigrama: la cuadrícula no mide lo que dice');
      exigir(Array.isArray(it.palabras) && it.palabras.length, 'crucigrama: faltan las palabras');
      it.palabras.forEach(function (w) {
        exigir(Number.isInteger(w.numero) && (w.direccion === 'horizontal' || w.direccion === 'vertical') && typeof w.palabra === 'string' && /^[A-ZÑ]{2,}$/.test(w.palabra) && typeof w.pista === 'string' && w.pista, 'crucigrama: «' + w.palabra + '» está mal escrita');
        exigir(typeof act.porque[w.palabra] === 'string' && act.porque[w.palabra], 'crucigrama: «' + w.palabra + '» no tiene su porqué');
        exigir(celdasDe(w).every(function (c, i) { return c[0] < it.filas && c[1] < it.columnas && it.cuadricula[c[0]].charAt(c[1]) === w.palabra.charAt(i); }), 'crucigrama: «' + w.palabra + '» no está en la cuadrícula donde dice');
      });
      var cs = corridas(it.cuadricula);
      exigir(cs.length === it.palabras.length && cs.every(function (r) {
        return it.palabras.some(function (w) { return w.palabra === r.palabra && w.direccion === r.direccion && w.fila === r.fila && w.columna === r.columna; });
      }), 'crucigrama: hay una corrida de letras que no es ninguna de sus palabras');
      return it.palabras.length;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, it = act.items, Tol = ctx.tolerancia;
      var activa = null, casillas = {}, botones = {}, resueltas = {}, cuantas = 0;
      function k(f, c) { return f + ',' + c; }

      var arriba = h('p', { 'class': 'af-pista-activa', 'aria-live': 'polite' }, T.activa);
      zona.appendChild(arriba);

      var g = h('div', { 'class': 'af-cruci', role: 'group', 'aria-label': T.cuadricula });
      g.style.gridTemplateColumns = 'repeat(' + it.columnas + ',1fr)';
      var numeros = {};
      it.palabras.forEach(function (w) { numeros[k(w.fila, w.columna)] = w.numero; });
      for (var f = 0; f < it.filas; f++) for (var c = 0; c < it.columnas; c++) (function (f, c) {
        if (it.cuadricula[f].charAt(c) === '.') { g.appendChild(h('span', { 'class': 'af-negra', 'aria-hidden': 'true' })); return; }
        var caja = h('span', { 'class': 'af-casilla' });
        var inp = h('input', { type: 'text', 'class': 'af-casilla-e', maxlength: '2', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', inputmode: 'text', 'aria-label': T.casilla.replace('{f}', f + 1).replace('{c}', c + 1) });
        if (numeros[k(f, c)]) caja.appendChild(h('span', { 'class': 'af-casilla-n', 'aria-hidden': 'true' }, String(numeros[k(f, c)])));
        caja.appendChild(inp);
        casillas[k(f, c)] = { inp: inp, caja: caja, f: f, c: c, fija: false };
        inp.addEventListener('focus', function () { alEnfocar(f, c); });
        inp.addEventListener('input', function () { alEscribir(f, c); });
        inp.addEventListener('keydown', function (e) { alTeclear(e, f, c); });
        g.appendChild(caja);
      })(f, c);
      zona.appendChild(g);

      var listas = h('div', { 'class': 'af-cruci-pistas' });
      [['horizontal', T.horizontales], ['vertical', T.verticales]].forEach(function (d) {
        var suyas = it.palabras.filter(function (w) { return w.direccion === d[0]; });
        if (!suyas.length) return;
        var caja = h('div', { 'class': 'af-cruci-col', role: 'group', 'aria-label': d[1] });
        caja.appendChild(h('p', { 'class': 'af-rotulo' }, d[1]));
        suyas.forEach(function (w) {
          var b = h('button', { type: 'button', 'class': 'af-ficha af-pista-b', 'aria-pressed': 'false' });
          b.appendChild(h('strong', {}, w.numero + '. '));
          b.appendChild(document.createTextNode(w.pista));
          b.addEventListener('click', function () { activar(w, true); });
          botones[w.palabra] = b; caja.appendChild(b);
        });
        listas.appendChild(caja);
      });
      zona.appendChild(listas);

      function palabrasEn(f, c) { return it.palabras.filter(function (w) { return celdasDe(w).some(function (x) { return x[0] === f && x[1] === c; }); }); }
      function llena(w) { return celdasDe(w).every(function (x) { return casillas[k(x[0], x[1])].inp.value; }); }
      function escrita(w) { return celdasDe(w).map(function (x) { return casillas[k(x[0], x[1])].inp.value; }).join(''); }

      function activar(w, llevar) {
        activa = w;
        arriba.textContent = '';
        arriba.appendChild(h('strong', {}, w.numero + ' · ' + (w.direccion === 'vertical' ? T.vertical : T.horizontal) + ': '));
        arriba.appendChild(document.createTextNode(w.pista));
        var suyas = {};
        celdasDe(w).forEach(function (x) { suyas[k(x[0], x[1])] = 1; });
        for (var q in casillas) casillas[q].caja.classList.toggle('af-casilla-activa', !!suyas[q]);
        it.palabras.forEach(function (x) { botones[x.palabra].setAttribute('aria-pressed', String(x === w)); });
        if (!llevar) return;
        /* Desde la lista de pistas se va a la primera casilla vacía. */
        var cs = celdasDe(w), a = cs.filter(function (x) { var q = casillas[k(x[0], x[1])]; return !q.fija && !q.inp.value; })[0] || cs.filter(function (x) { return !casillas[k(x[0], x[1])].fija; })[0] || cs[0];
        var destino = casillas[k(a[0], a[1])].inp;
        try { destino.focus({ preventScroll: true }); destino.scrollIntoView({ behavior: ctx.quieto() ? 'auto' : 'smooth', block: 'center' }); } catch (e) { }
      }
      function alEnfocar(f, c) {
        /* Al entrar en una casilla se selecciona su letra: lo que se
           teclee la reemplaza, esté el cursor donde esté. */
        var q0 = casillas[k(f, c)];
        if (!q0.fija && q0.inp.value) try { q0.inp.select(); } catch (e) { }
        var ps = palabrasEn(f, c);
        if (activa && ps.indexOf(activa) >= 0) return;
        /* En un cruce se prefiere la palabra que todavía no está resuelta. */
        activar(ps.filter(function (w) { return !resueltas[w.palabra]; })[0] || ps[0], false);
      }
      function mover(f, c, paso) {
        if (!activa) return;
        var cs = celdasDe(activa), i = cs.findIndex(function (x) { return x[0] === f && x[1] === c; });
        for (i += paso; i >= 0 && i < cs.length; i += paso) {
          var q = casillas[k(cs[i][0], cs[i][1])];
          if (!q.fija) { q.inp.focus(); return; }
        }
      }
      function alEscribir(f, c) {
        var q = casillas[k(f, c)];
        if (q.fija) return;
        /* Se queda la última letra tecleada, en mayúscula y sin tilde. */
        var letra = Tol ? Tol.norm(q.inp.value).replace(/[^a-zñ]/g, '') : q.inp.value.toLowerCase().replace(/[^a-zñ]/g, '');
        letra = letra ? letra.charAt(letra.length - 1).toUpperCase() : '';
        q.inp.value = letra;
        palabrasEn(f, c).forEach(function (w) { celdasDe(w).forEach(function (x) { casillas[k(x[0], x[1])].caja.classList.remove('af-casilla-mal'); }); });
        if (!letra) return;
        revisar(f, c);
        if (!casillas[k(f, c)].fija || (activa && !resueltas[activa.palabra])) mover(f, c, 1);
      }
      function alTeclear(e, f, c) {
        var d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
        if (d) {
          var nf = f + d[0], nc = c + d[1];
          while (nf >= 0 && nc >= 0 && nf < it.filas && nc < it.columnas) {
            if (casillas[k(nf, nc)]) { e.preventDefault(); casillas[k(nf, nc)].inp.focus(); return; }
            nf += d[0]; nc += d[1];
          }
          return;
        }
        if (e.key === 'Backspace' && !casillas[k(f, c)].inp.value) { e.preventDefault(); mover(f, c, -1); }
      }
      function revisar(f, c) {
        var lineas = [];
        palabrasEn(f, c).forEach(function (w) {
          if (resueltas[w.palabra] || !llena(w)) return;
          if (escrita(w) === w.palabra) {
            resueltas[w.palabra] = true; cuantas++;
            celdasDe(w).forEach(function (x) { var q = casillas[k(x[0], x[1])]; q.fija = true; q.inp.readOnly = true; q.caja.classList.add('af-casilla-ok'); });
            var b = botones[w.palabra];
            b.classList.add('af-unida'); b.insertBefore(h('span', { 'class': 'af-sello-fila' }, '✓ '), b.firstChild);
            b.appendChild(h('span', { 'class': 'af-oculto' }, ' (' + T.resuelta + ')'));
            ctx.acierto(w.palabra);
            lineas.push({ ok: true, titulo: w.palabra, texto: act.porque[w.palabra] });
          } else if (w === activa) {
            /* Solo se avisa de la palabra que se está escribiendo: la que
               cruza puede estar a medio cambiar. */
            ctx.fallo(w.palabra);
            celdasDe(w).forEach(function (x) { var q = casillas[k(x[0], x[1])]; if (!q.fija) q.caja.classList.add('af-casilla-mal'); });
            lineas.push({ ok: false, texto: act.porque[w.palabra] });
          }
        });
        if (!lineas.length) return;
        ctx.sonar(lineas.some(function (l) { return l.ok; }) ? 'ok' : 'no');
        ctx.decir(lineas);
        if (cuantas === it.palabras.length) ctx.terminar();
      }
    }
  });
})();
