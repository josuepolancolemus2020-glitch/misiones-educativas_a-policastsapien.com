/* ============================================================
   M.E.T.A.S · Afianza · pieza «memoria»
   ------------------------------------------------------------
   Doce tarjetas boca abajo, en tres columnas por cuatro filas. Se
   voltean de dos en dos; la pareja que coincide se queda a la vista.

   Las dos que no coinciden NO se voltean solas con un reloj: se quedan
   a la vista hasta el siguiente toque. Lo que se acaba de fallar se
   lee, no se persigue.

   Qué es «a la primera» en una memoria: voltear una tarjeta nueva no
   es fallar, es mirar. Solo cuenta como fallo de una pareja cuando ya
   se había visto dónde estaba su compañera y aun así se eligió otra.

   Datos: items.pares [{a, b}] (seis) y porque[i] por pareja.

   Una tarjeta puede llevar dibujo: la pareja trae entonces `ia` (el de
   la tarjeta «a») o `ib` (el de la «b»), la ruta a un .svg. El dibujo
   solo se ve con la tarjeta boca arriba, encima del texto, y va con
   alt vacío: el texto sigue ahí y es él quien nombra la tarjeta. Si
   el dibujo no carga, la tarjeta queda con su texto, como las demás.
   Sin `ia` ni `ib`, todo se pinta igual que siempre.
   ============================================================ */
(function () {
  'use strict';
  var T = {
    tablero: 'Tarjetas de memoria',
    abajo: 'Tarjeta boca abajo',
    noPareja: 'No son pareja.',
    pareja: 'pareja encontrada'
  };
  var COLUMNAS = 3, FILAS = 4;
  function esDibujo(x) { return x == null || (typeof x === 'string' && /\.svg$/.test(x)); }

  MetasAfianza.registrar('memoria', {
    icono: '🃏', textos: T, columnas: COLUMNAS, filas: FILAS,
    validar: function (act, exigir) {
      var pares = act.items.pares;
      exigir(Array.isArray(pares) && pares.length * 2 === COLUMNAS * FILAS, 'memoria: tienen que ser ' + (COLUMNAS * FILAS / 2) + ' parejas');
      exigir(pares.every(function (p) { return p && typeof p.a === 'string' && p.a && typeof p.b === 'string' && p.b; }), 'memoria: una pareja está incompleta');
      exigir(pares.every(function (p) { return esDibujo(p.ia) && esDibujo(p.ib); }), 'memoria: el dibujo de una tarjeta no es un .svg');
      exigir(Array.isArray(act.porque) && act.porque.length === pares.length && act.porque.every(function (x) { return typeof x === 'string' && x; }), 'memoria: falta el porqué de alguna pareja');
      return pares.length;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, pares = act.items.pares, cartas = [];
      pares.forEach(function (p, i) { cartas.push({ par: i, texto: p.a, lado: 'a', dibujo: p.ia || null }); cartas.push({ par: i, texto: p.b, lado: 'b', dibujo: p.ib || null }); });
      cartas = ctx.barajar(cartas);
      var arriba = [], vistas = {}, halladas = 0, pendientes = null;

      var g = h('div', { 'class': 'af-memoria', role: 'group', 'aria-label': T.tablero });
      g.style.gridTemplateColumns = 'repeat(' + COLUMNAS + ',1fr)';
      zona.appendChild(g);
      cartas.forEach(function (c, k) {
        c.k = k;
        c.b = h('button', { type: 'button', 'class': 'af-carta', 'aria-label': T.abajo });
        c.b.appendChild(h('span', { 'class': 'af-carta-t', 'aria-hidden': 'true' }, '?'));
        c.b.addEventListener('click', function () { tocar(c); });
        g.appendChild(c.b);
        /* El dibujo se pide ya, sin ponerlo en la tarjeta: así está listo
           cuando se voltee. Si no llega, se olvida y queda el texto. */
        if (c.dibujo) {
          c.im = h('img', { 'class': 'af-carta-dibujo', src: ctx.ruta(c.dibujo), alt: '', width: '48', height: '48' });
          c.im.onerror = function () { if (c.im && c.im.parentNode) c.im.parentNode.removeChild(c.im); c.im = null; };
        }
      });

      function mostrar(c, si) {
        var t = c.b.querySelector('.af-carta-t');
        c.b.classList.toggle('af-carta-arriba', si);
        /* Boca arriba, el dibujo va encima del texto; boca abajo, fuera. */
        if (c.im) { if (si) c.b.insertBefore(c.im, t); else if (c.im.parentNode) c.im.parentNode.removeChild(c.im); }
        t.textContent = si ? c.texto : '?';
        if (si) { t.removeAttribute('aria-hidden'); c.b.setAttribute('aria-label', c.texto); }
        else { t.setAttribute('aria-hidden', 'true'); c.b.setAttribute('aria-label', T.abajo); }
      }
      function companeraVista(c) { return cartas.some(function (o) { return o.par === c.par && o !== c && vistas[o.k]; }); }

      function tocar(c) {
        if (c.hallada) return;
        /* Las dos que no coincidieron se voltean ahora, con este toque. */
        if (pendientes) {
          var eran = pendientes; pendientes = null;
          eran.forEach(function (o) { mostrar(o, false); });
          if (eran.indexOf(c) >= 0) { arriba = []; return; }
        }
        if (arriba.indexOf(c) >= 0) return;
        ctx.sonar('flip');
        var sabia = arriba.length === 1 && companeraVista(arriba[0]);
        mostrar(c, true); arriba.push(c);
        if (arriba.length < 2) { vistas[c.k] = true; return; }
        var a = arriba[0], b = arriba[1];
        arriba = [];
        if (a.par === b.par) {
          vistas[b.k] = true;
          [a, b].forEach(function (o) {
            o.hallada = true; o.b.classList.add('af-carta-ok'); o.b.setAttribute('aria-disabled', 'true');
            o.b.setAttribute('aria-label', o.texto + ' (' + T.pareja + ')');
            o.b.appendChild(h('span', { 'class': 'af-sello', 'aria-hidden': 'true' }, '✓'));
          });
          halladas++;
          ctx.acierto('p' + a.par); ctx.sonar('ok');
          ctx.decir({ ok: true, texto: act.porque[a.par] });
          if (halladas === pares.length) ctx.terminar();
        } else {
          if (sabia) ctx.fallo('p' + a.par);
          vistas[b.k] = true;
          pendientes = [a, b];
          ctx.sonar('no');
          ctx.decir({ ok: false, previo: T.noPareja, titulo: a.texto, texto: act.porque[a.par] });
        }
      }
    }
  });
})();
