/* ============================================================
   M.E.T.A.S · Afianza · pieza «exploración»
   ------------------------------------------------------------
   Un dibujo con puntos para tocar. Cada punto abre su tarjeta: qué
   dice y de dónde sale. Se termina al haberlos visto todos. Aquí no
   hay nada que acertar: es para mirar, así que no cuenta.

   Debajo del dibujo va la lista de los mismos puntos, con su nombre:
   sirve de segunda puerta a cada tarjeta y enseña cuáles faltan.

   Datos: items { imagen, ancho, alto, puntos:[{ id, etiqueta, x, y,
   texto, fuente }] } (x, y en las medidas del dibujo) y porque { id }.
   ============================================================ */
(function () {
  'use strict';
  var T = {
    dibujo: 'Dibujo para explorar. Lugares:',
    lista: 'Lugares del dibujo',
    visto: 'visto',
    sinVer: 'sin ver'
  };

  MetasAfianza.registrar('exploracion', {
    icono: '🧭', textos: T,
    validar: function (act, exigir) {
      var it = act.items;
      exigir(typeof it.imagen === 'string' && it.imagen && it.ancho > 0 && it.alto > 0 && Array.isArray(it.puntos) && it.puntos.length, 'exploracion: falta el dibujo o los puntos');
      it.puntos.forEach(function (p, i) {
        exigir(typeof p.id === 'string' && p.id && typeof p.etiqueta === 'string' && p.etiqueta && typeof p.texto === 'string' && p.texto && typeof p.fuente === 'string' && p.fuente, 'exploracion: el punto ' + (i + 1) + ' está incompleto');
        exigir(p.x >= 0 && p.x <= it.ancho && p.y >= 0 && p.y <= it.alto, 'exploracion: el punto «' + p.id + '» cae fuera del dibujo');
        exigir(typeof act.porque[p.id] === 'string' && act.porque[p.id], 'exploracion: el punto «' + p.id + '» no tiene su porqué');
        exigir(it.puntos.findIndex(function (q) { return q.id === p.id; }) === i, 'exploracion: el punto «' + p.id + '» está dos veces');
      });
      return 0;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, it = act.items, vistos = {}, cuantos = 0, enDibujo = {}, enLista = {};

      var marco = h('div', { 'class': 'af-explora' });
      marco.style.aspectRatio = it.ancho + ' / ' + it.alto;
      marco.appendChild(h('img', { src: ctx.ruta(it.imagen), alt: T.dibujo + ' ' + it.puntos.map(function (p) { return p.etiqueta; }).join(', ') + '.', width: String(it.ancho), height: String(it.alto) }));
      var lista = h('div', { 'class': 'af-banco', role: 'group', 'aria-label': T.lista });
      it.puntos.forEach(function (p) {
        var b = h('button', { type: 'button', 'class': 'af-punto', 'aria-label': p.etiqueta + ' (' + T.sinVer + ')' });
        b.style.left = (p.x * 100 / it.ancho) + '%'; b.style.top = (p.y * 100 / it.alto) + '%';
        b.appendChild(h('span', { 'aria-hidden': 'true' }, '?'));
        b.addEventListener('click', function () { ver(p); });
        enDibujo[p.id] = b; marco.appendChild(b);
        var l = h('button', { type: 'button', 'class': 'af-palabra' }, p.etiqueta);
        l.addEventListener('click', function () { ver(p); });
        enLista[p.id] = l; lista.appendChild(l);
      });
      zona.appendChild(marco); zona.appendChild(lista);

      function ver(p) {
        ctx.sonar('click');
        ctx.decir([
          { ok: null, marca: '📌', titulo: p.etiqueta, texto: act.porque[p.id] },
          { ok: null, texto: p.texto, fuente: p.fuente }
        ]);
        if (vistos[p.id]) return;
        vistos[p.id] = true; cuantos++;
        enDibujo[p.id].classList.add('af-punto-visto');
        enDibujo[p.id].firstChild.textContent = '✓';
        enDibujo[p.id].setAttribute('aria-label', p.etiqueta + ' (' + T.visto + ')');
        enLista[p.id].classList.add('af-palabra-vista');
        enLista[p.id].textContent = '✓ ' + p.etiqueta;
        if (cuantos === it.puntos.length) ctx.terminar();
      }
    }
  });
})();
