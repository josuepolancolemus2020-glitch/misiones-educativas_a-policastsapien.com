/* ============================================================
   M.E.T.A.S · Afianza · pieza «puzzle doble»
   ------------------------------------------------------------
   Dos cuadros: uno con las piezas revueltas y otro vacío. Se toca una
   pieza y después el lugar del otro cuadro donde va. No se arrastra
   nada. Si el lugar no es, la pieza no se pierde ni se bloquea: se
   lee por qué y se prueba otro lugar.

   Datos: items { imagen, filas, columnas, piezas:[{id, etiqueta}] },
   respuestas.posiciones { id: [fila, columna] } y porque { id }.
   Cuenta un acierto por pieza puesta a la primera.
   ============================================================ */
(function () {
  'use strict';
  var T = {
    revuelto: 'Cuadro revuelto',
    destino: 'Cuadro para armar',
    angosto: 'En esta pantalla, el cuadro revuelto queda arriba y el cuadro para armar, abajo.',
    primero: 'Primero toque una pieza del cuadro revuelto. Después toque su lugar.',
    pieza: 'Pieza',
    lugar: 'Lugar vacío, fila {f}, columna {c}',
    puesta: 'Pieza puesta'
  };

  MetasAfianza.registrar('puzzle-doble', {
    icono: '🧩', textos: T,
    validar: function (act, exigir) {
      var P = MetasAfianza.util.datosPuzzle(act, exigir);
      P.piezas.forEach(function (p) { exigir(typeof act.porque[p.id] === 'string' && act.porque[p.id], 'puzzle-doble: la pieza ' + p.id + ' no tiene su porqué'); });
      return P.piezas.length;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, P = ctx.datosPuzzle(act, function (c, m) { if (!c) throw new Error(m); });
      var url = ctx.ruta(P.imagen), elegida = null, puestas = 0;
      var orden = ctx.desordenar(P.piezas.length);

      zona.appendChild(h('p', { 'class': 'af-solo-angosto af-ayuda' }, T.angosto));
      var marco = h('div', { 'class': 'af-doble' });
      function cuadro(rotulo) {
        var caja = h('div', { 'class': 'af-cuadro' });
        caja.appendChild(h('p', { 'class': 'af-rotulo' }, rotulo));
        var g = h('div', { 'class': 'af-tablero', role: 'group', 'aria-label': rotulo });
        g.style.gridTemplateColumns = 'repeat(' + P.columnas + ',1fr)';
        g.style.aspectRatio = P.columnas + ' / ' + P.filas;
        caja.appendChild(g); marco.appendChild(caja);
        return g;
      }
      var gA = cuadro(T.revuelto), gB = cuadro(T.destino);
      zona.appendChild(marco);

      var botones = {};
      orden.forEach(function (i) {
        var p = P.piezas[i];
        var b = h('button', { type: 'button', 'class': 'af-pieza', 'aria-pressed': 'false', 'aria-label': T.pieza + ': ' + p.etiqueta });
        ctx.celda(b, url, P.filas, P.columnas, p.f, p.c);
        b.appendChild(h('span', { 'class': 'af-pieza-t' }, p.etiqueta));
        b.addEventListener('click', function () {
          if (b.disabled) return;
          elegida = elegida === p ? null : p;
          P.piezas.forEach(function (q) { botones[q.id].setAttribute('aria-pressed', String(q === elegida)); });
          ctx.sonar('click');
        });
        botones[p.id] = b; gA.appendChild(b);
      });

      for (var k = 0; k < P.filas * P.columnas; k++) (function (lugar) {
        var f = Math.floor(lugar / P.columnas), c = lugar % P.columnas;
        var s = h('button', { type: 'button', 'class': 'af-hueco-pieza', 'aria-label': T.lugar.replace('{f}', f + 1).replace('{c}', c + 1) });
        s.addEventListener('click', function () {
          if (s.disabled) return;
          if (!elegida) { ctx.decir(T.primero); return; }
          var p = elegida;
          if (p.lugar !== lugar) {
            ctx.fallo(p.id); ctx.sonar('no');
            ctx.decir({ ok: false, texto: act.porque[p.id] });
            return;
          }
          ctx.acierto(p.id); ctx.sonar('ok');
          /* La pieza pasa al otro cuadro y su sitio de antes queda vacío,
             con la misma forma, para que el cuadro revuelto no se mueva. */
          ctx.celda(s, url, P.filas, P.columnas, p.f, p.c);
          s.className = 'af-pieza af-puesta'; s.disabled = true;
          s.setAttribute('aria-label', T.puesta + ': ' + p.etiqueta);
          s.appendChild(h('span', { 'class': 'af-pieza-t' }, p.etiqueta));
          s.appendChild(h('span', { 'class': 'af-sello', 'aria-hidden': 'true' }, '✓'));
          var b = botones[p.id];
          b.disabled = true; b.className = 'af-pieza af-ida'; b.style.backgroundImage = 'none';
          b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-hidden', 'true');
          elegida = null; puestas++;
          ctx.decir({ ok: true, texto: act.porque[p.id] });
          if (puestas === P.piezas.length) ctx.terminar();
        });
        gB.appendChild(s);
      })(k);

      ctx.siFallaImagen(url, function () { zona.classList.add('af-sin-imagen'); zona.insertBefore(h('p', { 'class': 'af-ayuda' }, ctx.T.sinImagen), zona.firstChild); });
    }
  });
})();
