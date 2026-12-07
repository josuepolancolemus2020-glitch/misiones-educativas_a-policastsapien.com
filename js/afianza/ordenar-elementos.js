/* ============================================================
   M.E.T.A.S · Afianza · pieza «ordenar elementos»
   ------------------------------------------------------------
   Varias piezas revueltas (las palabras de una frase, los pasos de
   una secuencia) que se ordenan tocándolas EN EL ORDEN en que van: la
   primera, luego la segunda… Cada pieza acertada sube a la fila ya
   ordenada. Si se toca una que todavía no va, no pasa nada con ella:
   se lee el porqué y se toca otra.

   Puede traer varios conjuntos; se hacen uno tras otro.

   Datos: items [{ consigna, piezas:[…en el orden correcto] }],
   respuestas.orden (el orden de cada conjunto) y porque[i]: una
   cadena para todo el conjunto, o una lista con el porqué de cada paso.
   Cuenta un acierto por conjunto ordenado sin tocar una pieza a
   destiempo.

   No usa js/motor-interactivo.js («Manda el mensaje»): ese motor pide
   un dibujo de la ruta por conjunto y trae siempre sus controles de
   nervio y velocidad. Aquí no hay dibujo que recorrer.
   ============================================================ */
(function () {
  'use strict';
  var T = {
    ordenadas: 'Lo que ya está en orden',
    revueltas: 'Piezas por ordenar',
    vacio: 'Toque abajo la pieza que va primero.',
    seguir: 'Seguir ▶'
  };

  MetasAfianza.registrar('ordenar-elementos', {
    icono: '🔢', textos: T,
    validar: function (act, exigir) {
      var it = act.items, orden = act.respuestas.orden;
      exigir(Array.isArray(it) && it.length && Array.isArray(orden) && orden.length === it.length && Array.isArray(act.porque) && act.porque.length === it.length, 'ordenar-elementos: los conjuntos, el orden y los porqués no miden lo mismo');
      it.forEach(function (c, i) {
        exigir(typeof c.consigna === 'string' && c.consigna && Array.isArray(c.piezas) && c.piezas.length > 1, 'ordenar-elementos: el conjunto ' + (i + 1) + ' no trae consigna o piezas');
        exigir(c.piezas.every(function (p, k) { return typeof p === 'string' && p && c.piezas.indexOf(p) === k; }), 'ordenar-elementos: el conjunto ' + (i + 1) + ' tiene una pieza vacía o repetida');
        /* Las piezas van escritas ya en su orden: `orden` solo lo confirma. */
        exigir(Array.isArray(orden[i]) && orden[i].length === c.piezas.length && orden[i].every(function (v, k) { return v === k; }), 'ordenar-elementos: el orden del conjunto ' + (i + 1) + ' no es el de sus piezas');
        var pq = act.porque[i];
        exigir(typeof pq === 'string' ? !!pq : Array.isArray(pq) && pq.length === c.piezas.length && pq.every(function (x) { return typeof x === 'string' && x; }), 'ordenar-elementos: el porqué del conjunto ' + (i + 1) + ' no cuadra');
      });
      return it.length;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, it = act.items, cual = 0;

      function pintar() {
        var c = it[cual], pq = act.porque[cual], paso = 0;
        ctx.vaciar(zona);
        zona.appendChild(h('p', { 'class': 'af-consigna', tabindex: '-1' }, c.consigna));
        var fila = h('ol', { 'class': 'af-orden', 'aria-label': T.ordenadas });
        var vacio = h('li', { 'class': 'af-vacio' }, T.vacio);
        fila.appendChild(vacio);
        zona.appendChild(fila);
        var banco = h('div', { 'class': 'af-banco', role: 'group', 'aria-label': T.revueltas });
        zona.appendChild(banco);
        var pie = h('div', { 'class': 'af-botones' });
        zona.appendChild(pie);

        ctx.desordenar(c.piezas.length).forEach(function (k) {
          var b = h('button', { type: 'button', 'class': 'af-palabra' }, c.piezas[k]);
          b.addEventListener('click', function () {
            if (k !== paso) {
              ctx.fallo('s' + cual); ctx.sonar('no');
              ctx.decir({ ok: false, texto: typeof pq === 'string' ? pq : pq[paso] });
              return;
            }
            if (vacio.parentNode) fila.removeChild(vacio);
            fila.appendChild(h('li', { 'class': 'af-orden-ok' }, '✓ ' + c.piezas[k]));
            banco.removeChild(b);
            paso++;
            ctx.sonar('ok');
            if (paso < c.piezas.length) {
              /* En una secuencia, cada paso tiene su porqué y se dice al
                 acertarlo. En una frase, el porqué es uno y va al final. */
              if (typeof pq !== 'string') ctx.decir({ ok: true, texto: pq[k] });
              return;
            }
            ctx.acierto('s' + cual);
            ctx.decir({ ok: true, texto: typeof pq === 'string' ? pq : pq[k] });
            if (cual === it.length - 1) { ctx.terminar(); return; }
            var seguir = h('button', { type: 'button', 'class': 'af-btn' }, T.seguir);
            seguir.addEventListener('click', function () {
              cual++; pintar(); ctx.decir([]);
              var t = zona.querySelector('.af-consigna');
              if (t) try { t.focus({ preventScroll: true }); t.scrollIntoView({ behavior: ctx.quieto() ? 'auto' : 'smooth', block: 'center' }); } catch (e) { }
            });
            pie.appendChild(seguir);
            try { seguir.focus({ preventScroll: true }); } catch (e) { }
          });
          banco.appendChild(b);
        });
      }
      pintar();
    }
  });
})();
