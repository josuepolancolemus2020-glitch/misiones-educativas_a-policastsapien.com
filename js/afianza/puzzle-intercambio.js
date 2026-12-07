/* ============================================================
   M.E.T.A.S · Afianza · pieza «puzzle de intercambio»
   ------------------------------------------------------------
   Un solo cuadro con todas las piezas fuera de su sitio. Se tocan dos
   piezas y cambian de lugar. La que se toca PRIMERO es la que se está
   colocando: si cae en su sitio, cuenta; si no, se lee por qué y se
   sigue. Una pieza que ya está en su sitio se queda ahí, con su ✓.

   Datos: los mismos del puzzle doble. Cuenta un acierto por pieza que
   llega a su sitio sin haber caído antes en uno equivocado.
   ============================================================ */
(function () {
  'use strict';
  var T = {
    tablero: 'Piezas para cambiar de lugar',
    pieza: 'Pieza',
    enSuLugar: 'en su lugar',
    yaEsta: 'Esa pieza ya está en su lugar. Toque otra.'
  };

  MetasAfianza.registrar('puzzle-intercambio', {
    icono: '🔄', textos: T,
    validar: function (act, exigir) {
      var P = MetasAfianza.util.datosPuzzle(act, exigir);
      P.piezas.forEach(function (p) { exigir(typeof act.porque[p.id] === 'string' && act.porque[p.id], 'puzzle-intercambio: la pieza ' + p.id + ' no tiene su porqué'); });
      return P.piezas.length;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, P = ctx.datosPuzzle(act, function (c, m) { if (!c) throw new Error(m); });
      var url = ctx.ruta(P.imagen), n = P.piezas.length, elegida = -1;
      /* en[lugar] = índice de la pieza que está ahí. Ninguna empieza en
         su sitio: cada pieza tiene que moverse. */
      var porLugar = []; P.piezas.forEach(function (p, i) { porLugar[p.lugar] = i; });
      var en = ctx.desordenar(n, true).map(function (k) { return porLugar[k]; });

      var g = h('div', { 'class': 'af-tablero af-tablero-solo', role: 'group', 'aria-label': T.tablero });
      g.style.gridTemplateColumns = 'repeat(' + P.columnas + ',1fr)';
      g.style.aspectRatio = P.columnas + ' / ' + P.filas;
      zona.appendChild(g);
      var celdas = [];
      for (var k = 0; k < n; k++) (function (lugar) {
        var b = h('button', { type: 'button', 'class': 'af-pieza' });
        b.addEventListener('click', function () { tocar(lugar); });
        celdas.push(b); g.appendChild(b);
      })(k);

      function bien(lugar) { return P.piezas[en[lugar]].lugar === lugar; }
      function pintar() {
        celdas.forEach(function (b, lugar) {
          var p = P.piezas[en[lugar]], ok = bien(lugar);
          ctx.vaciar(b);
          ctx.celda(b, url, P.filas, P.columnas, p.f, p.c);
          b.className = 'af-pieza' + (ok ? ' af-puesta' : '');
          b.setAttribute('aria-pressed', String(lugar === elegida));
          b.setAttribute('aria-label', T.pieza + ': ' + p.etiqueta + (ok ? ', ' + T.enSuLugar : ''));
          if (ok) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled');
          b.appendChild(h('span', { 'class': 'af-pieza-t' }, p.etiqueta));
          if (ok) b.appendChild(h('span', { 'class': 'af-sello', 'aria-hidden': 'true' }, '✓'));
        });
      }

      function tocar(lugar) {
        if (bien(lugar)) { ctx.decir(T.yaEsta); return; }
        if (elegida < 0 || elegida === lugar) { elegida = elegida === lugar ? -1 : lugar; ctx.sonar('click'); pintar(); return; }
        var a = en[elegida], b = en[lugar], lineas = [];
        en[elegida] = b; en[lugar] = a;
        var pa = P.piezas[a], pb = P.piezas[b];
        if (pa.lugar === lugar) { ctx.acierto(pa.id); lineas.push({ ok: true, texto: act.porque[pa.id] }); }
        else { ctx.fallo(pa.id); lineas.push({ ok: false, texto: act.porque[pa.id] }); }
        /* La otra pieza solo se nombra si, de paso, cayó en su sitio. */
        if (pb.lugar === elegida) { ctx.acierto(pb.id); lineas.push({ ok: true, texto: act.porque[pb.id] }); }
        ctx.sonar(lineas[0].ok ? 'ok' : 'no');
        elegida = -1;
        pintar();
        ctx.decir(lineas);
        if (en.every(function (_, l) { return bien(l); })) ctx.terminar();
      }

      pintar();
      ctx.siFallaImagen(url, function () { zona.classList.add('af-sin-imagen'); zona.insertBefore(h('p', { 'class': 'af-ayuda' }, ctx.T.sinImagen), zona.firstChild); });
    }
  });
})();
