/* ============================================================
   M.E.T.A.S · Afianza · pieza «asociación compleja»
   ------------------------------------------------------------
   Varios elementos de un lado (los orígenes) y pocos del otro (los
   destinos): a un destino le pueden tocar varios orígenes. Se toca un
   origen y después su destino.

   En el teléfono, la lista de orígenes es larga y los destinos quedan
   lejos del dedo. Por eso, al tocar un origen, los destinos aparecen
   también JUSTO DEBAJO de él: los dos toques caben en la misma
   pantalla, sin subir ni bajar. El panel de arriba, con los destinos y
   lo que ya se les asignó, también se puede tocar.

   Datos: items { destinos:[], origenes:[] }, respuestas.asignacion
   (para cada origen, el índice de su destino) y porque[i] por origen.
   Cuenta un acierto por origen asignado a la primera.
   ============================================================ */
(function () {
  'use strict';
  var T = {
    destinos: 'Destinos, con lo que ya tienen asignado',
    origenes: 'Elementos por asignar',
    elija: 'Toque a quién le corresponde:',
    primero: 'Primero toque uno de los elementos de la lista.',
    vacio: 'Todavía sin nada asignado'
  };

  MetasAfianza.registrar('asociacion-compleja', {
    icono: '🗂️', textos: T,
    validar: function (act, exigir) {
      var it = act.items, as = act.respuestas.asignacion;
      exigir(Array.isArray(it.destinos) && it.destinos.length > 1 && Array.isArray(it.origenes) && it.origenes.length >= it.destinos.length, 'asociacion-compleja: faltan destinos u orígenes');
      exigir(Array.isArray(as) && as.length === it.origenes.length && as.every(function (d) { return Number.isInteger(d) && d >= 0 && d < it.destinos.length; }), 'asociacion-compleja: la asignación no cuadra');
      exigir(it.destinos.every(function (_, d) { return as.indexOf(d) >= 0; }), 'asociacion-compleja: hay un destino al que no le toca nada');
      exigir(Array.isArray(act.porque) && act.porque.length === it.origenes.length && act.porque.every(function (x) { return typeof x === 'string' && x; }), 'asociacion-compleja: falta el porqué de algún origen');
      return it.origenes.length;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, it = act.items, as = act.respuestas.asignacion;
      var elegido = -1, faltan = it.origenes.length;

      var panel = h('div', { 'class': 'af-destinos', role: 'group', 'aria-label': T.destinos });
      var cajas = it.destinos.map(function (d, k) {
        var caja = h('div', { 'class': 'af-destino' });
        var b = h('button', { type: 'button', 'class': 'af-destino-b' }, d);
        var ul = h('ul', { 'class': 'af-asignados' });
        ul.appendChild(h('li', { 'class': 'af-vacio' }, T.vacio));
        caja.appendChild(b); caja.appendChild(ul);
        b.addEventListener('click', function () { asignar(k); });
        panel.appendChild(caja);
        return ul;
      });
      zona.appendChild(panel);

      var lista = h('div', { 'class': 'af-origenes', role: 'group', 'aria-label': T.origenes });
      zona.appendChild(lista);
      /* El selector que aparece debajo del origen elegido. Es uno solo y
         se muda de sitio. */
      var selector = h('div', { 'class': 'af-selector', role: 'group', 'aria-label': T.elija });
      selector.appendChild(h('p', { 'class': 'af-selector-t' }, T.elija));
      it.destinos.forEach(function (d, k) {
        var b = h('button', { type: 'button', 'class': 'af-opcion' }, d);
        b.addEventListener('click', function () { asignar(k); });
        selector.appendChild(b);
      });

      var bO = [];
      ctx.desordenar(it.origenes.length).forEach(function (i) {
        var fila = h('div', { 'class': 'af-origen' });
        var b = h('button', { type: 'button', 'class': 'af-ficha', 'aria-pressed': 'false', 'aria-expanded': 'false' }, it.origenes[i]);
        b.addEventListener('click', function () { elegir(i); });
        fila.appendChild(b); lista.appendChild(fila);
        bO[i] = b;
      });

      function elegir(i) {
        elegido = elegido === i ? -1 : i;
        ctx.sonar('click');
        bO.forEach(function (b, k) { if (b) { b.setAttribute('aria-pressed', String(k === elegido)); b.setAttribute('aria-expanded', String(k === elegido)); } });
        if (selector.parentNode) selector.parentNode.removeChild(selector);
        if (elegido >= 0) bO[elegido].parentNode.appendChild(selector);
      }
      function asignar(k) {
        if (elegido < 0) { ctx.decir(T.primero); return; }
        var i = elegido;
        if (as[i] !== k) {
          ctx.fallo('o' + i); ctx.sonar('no');
          ctx.decir({ ok: false, texto: act.porque[i] });
          return;
        }
        ctx.acierto('o' + i); ctx.sonar('ok');
        var ul = cajas[k], vacio = ul.querySelector('.af-vacio');
        if (vacio) ul.removeChild(vacio);
        ul.appendChild(h('li', {}, '✓ ' + it.origenes[i]));
        if (selector.parentNode) selector.parentNode.removeChild(selector);
        var fila = bO[i].parentNode;
        fila.parentNode.removeChild(fila);
        bO[i] = null; elegido = -1; faltan--;
        ctx.decir({ ok: true, texto: act.porque[i] });
        if (!faltan) ctx.terminar();
      }
    }
  });
})();
