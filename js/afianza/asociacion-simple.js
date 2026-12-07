/* ============================================================
   M.E.T.A.S · Afianza · pieza «asociación simple»
   ------------------------------------------------------------
   Dos columnas con la misma cantidad de elementos: se toca uno de
   cada lado, en el orden que se quiera. Si son pareja, quedan unidos
   con una línea y con la misma letra (la línea sola no bastaría: hay
   quien no distingue el trazo, y en pantallas angostas es corta). Si
   no lo son, se lee el porqué del elemento de la izquierda y se
   vuelve a probar.

   Datos: items { izquierda:[], derecha:[] }, respuestas.pares
   [[i, j]…] y porque[i] por cada elemento de la izquierda.
   Cuenta un acierto por pareja hecha a la primera.

   La primera columna puede llevar dibujos: items.imagenes_izquierda,
   del mismo largo que `izquierda`, con la ruta a un .svg (o null) por
   elemento. El dibujo va dentro del botón, antes del texto y con alt
   vacío: el texto sigue ahí y es él quien nombra el elemento. Si el
   dibujo no carga, queda el texto. Sin ese campo, todo se pinta igual
   que siempre.
   ============================================================ */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var T = {
    izquierda: 'Primera columna',
    derecha: 'Segunda columna',
    unida: 'unida, pareja'
  };
  var LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  MetasAfianza.registrar('asociacion-simple', {
    icono: '🔗', textos: T,
    validar: function (act, exigir) {
      var it = act.items, pares = act.respuestas.pares, n;
      exigir(Array.isArray(it.izquierda) && Array.isArray(it.derecha) && it.izquierda.length === it.derecha.length && it.izquierda.length > 1, 'asociacion-simple: las dos columnas no miden lo mismo');
      n = it.izquierda.length;
      exigir(Array.isArray(pares) && pares.length === n, 'asociacion-simple: faltan parejas');
      var a = {}, b = {};
      pares.forEach(function (p) {
        exigir(Array.isArray(p) && p[0] >= 0 && p[0] < n && p[1] >= 0 && p[1] < n && !a[p[0]] && !b[p[1]], 'asociacion-simple: una pareja se repite o no existe');
        a[p[0]] = 1; b[p[1]] = 1;
      });
      var im = it.imagenes_izquierda;
      exigir(im == null || (Array.isArray(im) && im.length === n && im.every(function (x) { return x == null || (typeof x === 'string' && /\.svg$/.test(x)); })), 'asociacion-simple: los dibujos de la primera columna no son uno por elemento, o alguno no es un .svg');
      exigir(Array.isArray(act.porque) && act.porque.length === n && act.porque.every(function (x) { return typeof x === 'string' && x; }), 'asociacion-simple: falta el porqué de algún elemento');
      return n;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, it = act.items, n = it.izquierda.length;
      var parejaDe = []; act.respuestas.pares.forEach(function (p) { parejaDe[p[0]] = p[1]; });
      var sel = { izq: -1, der: -1 }, unidas = [], hechas = 0;

      var caja = h('div', { 'class': 'af-asoc' });
      var lienzo = document.createElementNS(NS, 'svg');
      lienzo.setAttribute('class', 'af-lineas'); lienzo.setAttribute('aria-hidden', 'true');
      var colI = h('div', { 'class': 'af-col', role: 'group', 'aria-label': T.izquierda });
      var colD = h('div', { 'class': 'af-col', role: 'group', 'aria-label': T.derecha });
      caja.appendChild(colI); caja.appendChild(colD); caja.appendChild(lienzo);
      zona.appendChild(caja);

      var bI = [], bD = [];
      function boton(texto, lado, i, dibujo) {
        var b = h('button', { type: 'button', 'class': 'af-ficha' + (dibujo ? ' af-ficha-con-dibujo' : ''), 'aria-pressed': 'false' });
        if (dibujo) {
          var im = h('img', { 'class': 'af-ficha-dibujo', src: ctx.ruta(dibujo), alt: '', width: '44', height: '44' });
          /* Sin el dibujo queda el texto; el botón cambia de alto y las
             líneas ya unidas se vuelven a medir. */
          im.onerror = function () { if (im.parentNode) im.parentNode.removeChild(im); b.classList.remove('af-ficha-con-dibujo'); trazar(); };
          b.appendChild(im);
        }
        b.appendChild(h('span', { 'class': 'af-ficha-t' }, texto));
        b.addEventListener('click', function () { tocar(lado, i); });
        return b;
      }
      var dibujos = it.imagenes_izquierda || [];
      it.izquierda.forEach(function (t, i) { bI[i] = boton(t, 'izq', i, dibujos[i]); colI.appendChild(bI[i]); });
      /* La segunda columna se revuelve: en el orden de los datos, la
         posición acabaría diciendo la respuesta de una visita a otra. */
      ctx.desordenar(n).forEach(function (j) { bD[j] = boton(it.derecha[j], 'der', j); colD.appendChild(bD[j]); });

      function marcar() {
        bI.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === sel.izq)); });
        bD.forEach(function (b, j) { b.setAttribute('aria-pressed', String(j === sel.der)); });
      }
      function trazar() {
        var r = caja.getBoundingClientRect();
        while (lienzo.firstChild) lienzo.removeChild(lienzo.firstChild);
        lienzo.setAttribute('viewBox', '0 0 ' + r.width + ' ' + r.height);
        unidas.forEach(function (u) {
          var a = bI[u[0]].getBoundingClientRect(), b = bD[u[1]].getBoundingClientRect();
          var l = document.createElementNS(NS, 'line');
          l.setAttribute('x1', a.right - r.left); l.setAttribute('y1', a.top + a.height / 2 - r.top);
          l.setAttribute('x2', b.left - r.left); l.setAttribute('y2', b.top + b.height / 2 - r.top);
          lienzo.appendChild(l);
        });
      }
      function unir(i, j) {
        var letra = LETRAS.charAt(hechas % LETRAS.length);
        [bI[i], bD[j]].forEach(function (b) {
          b.classList.add('af-unida'); b.setAttribute('aria-disabled', 'true'); b.setAttribute('aria-pressed', 'false');
          b.insertBefore(h('span', { 'class': 'af-sello-fila' }, '✓ ' + letra), b.firstChild);
          b.setAttribute('aria-label', b.querySelector('.af-ficha-t').textContent + ' (' + T.unida + ' ' + letra + ')');
        });
        unidas.push([i, j]); hechas++;
        trazar();
      }
      function tocar(lado, k) {
        var b = lado === 'izq' ? bI[k] : bD[k];
        if (b.classList.contains('af-unida')) return;
        sel[lado] = sel[lado] === k ? -1 : k;
        ctx.sonar('click');
        if (sel.izq < 0 || sel.der < 0) { marcar(); return; }
        var i = sel.izq, j = sel.der;
        sel.izq = -1; sel.der = -1; marcar();
        if (parejaDe[i] === j) {
          ctx.acierto('i' + i); ctx.sonar('ok');
          unir(i, j);
          ctx.decir({ ok: true, texto: act.porque[i] });
          if (hechas === n) ctx.terminar();
        } else {
          ctx.fallo('i' + i); ctx.sonar('no');
          ctx.decir({ ok: false, texto: act.porque[i] });
        }
      }

      /* Las líneas se vuelven a medir si la pantalla gira o cambia. */
      if (typeof ResizeObserver !== 'undefined') new ResizeObserver(trazar).observe(caja);
      else window.addEventListener('resize', trazar);
    }
  });
})();
