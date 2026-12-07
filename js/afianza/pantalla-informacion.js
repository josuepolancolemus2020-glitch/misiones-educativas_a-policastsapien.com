/* ============================================================
   M.E.T.A.S · Afianza · pieza «pantalla de información»
   ------------------------------------------------------------
   Una pantalla para leer: bloques cortos, cada uno con su fuente, y
   un botón «Entendido». No pregunta nada y no cuenta.

   El bloque marcado como `pendiente` lleva a la vista la etiqueta
   «No afirmado»: es lo que la misión todavía no puede acreditar con
   una fuente, y no se debe leer como un dato.

   Datos: items { titulo, bloques:[{ icono, titulo, texto, fuente,
   pendiente }] } y porque.general.
   ============================================================ */
(function () {
  'use strict';
  var T = {
    entendido: 'Entendido',
    noAfirmado: 'No afirmado',
    fuente: 'Fuente'
  };

  MetasAfianza.registrar('pantalla-informacion', {
    icono: '💡', textos: T,
    validar: function (act, exigir) {
      var it = act.items;
      exigir(typeof it.titulo === 'string' && it.titulo && Array.isArray(it.bloques) && it.bloques.length, 'pantalla-informacion: falta el título o los bloques');
      exigir(it.bloques.every(function (b) { return b && typeof b.titulo === 'string' && b.titulo && typeof b.texto === 'string' && b.texto && typeof b.fuente === 'string' && b.fuente; }), 'pantalla-informacion: un bloque no trae título, texto o fuente');
      exigir(typeof act.porque.general === 'string' && act.porque.general, 'pantalla-informacion: falta el porqué general');
      return 0;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, it = act.items;
      zona.appendChild(h('h4', { 'class': 'af-info-titulo' }, it.titulo));
      it.bloques.forEach(function (b) {
        var caja = h('section', { 'class': 'af-info' + (b.pendiente ? ' af-info-pendiente' : '') });
        var cab = h('h5', { 'class': 'af-info-t' });
        if (b.icono) cab.appendChild(h('span', { 'aria-hidden': 'true' }, b.icono + ' '));
        cab.appendChild(document.createTextNode(b.titulo));
        caja.appendChild(cab);
        if (b.pendiente) caja.appendChild(h('p', { 'class': 'af-info-sello' }, T.noAfirmado));
        caja.appendChild(h('p', { 'class': 'af-info-x' }, b.texto));
        caja.appendChild(h('p', { 'class': 'af-info-f' }, (b.pendiente ? '' : T.fuente + ': ') + b.fuente));
        zona.appendChild(caja);
      });
      var pie = h('div', { 'class': 'af-botones' });
      var boton = h('button', { type: 'button', 'class': 'af-btn' }, T.entendido);
      boton.addEventListener('click', function () {
        boton.disabled = true;
        ctx.decir({ ok: null, marca: '💡', texto: act.porque.general });
        ctx.terminar();
      });
      pie.appendChild(boton); zona.appendChild(pie);
    }
  });
})();
