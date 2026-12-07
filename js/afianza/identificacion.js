/* ============================================================
   M.E.T.A.S · Afianza · pieza «identificación»
   ------------------------------------------------------------
   Un panel de tarjetas y varias consignas, una por una («toque las
   que piden tal cosa»). Cada toque se responde al momento: la tarjeta
   que sí era queda marcada; la que no, dice por qué no. La consigna
   termina al encontrar todas las suyas, y entonces llega la siguiente
   con el panel limpio.

   Datos: items { tarjetas:[{ id, texto }], consignas:[{ texto,
   objetivo:[ids] }] }, respuestas.por_consigna y porque { id }.
   Cuenta un acierto por consigna resuelta sin tocar una tarjeta que no
   era.

   El panel puede llevar arriba un dibujo de la escena: items.escena
   { imagen, ancho, alto, alt }, con la ruta a un .svg, sus medidas y
   el texto que lo describe. Las letras del dibujo son los `id` de las
   tarjetas, que esta pieza ya enseña en cada una: el dibujo acompaña,
   no sustituye. Si no carga, se dice y se sigue con las tarjetas. Sin
   ese campo, todo se pinta igual que siempre.
   ============================================================ */
(function () {
  'use strict';
  var T = {
    panel: 'Tarjetas',
    marcada: 'marcada',
    sinEscena: 'El dibujo no cargó. Las tarjetas de abajo dicen lo mismo, cada una con su letra.'
  };

  MetasAfianza.registrar('identificacion', {
    icono: '🎯', textos: T,
    validar: function (act, exigir) {
      var it = act.items, res = act.respuestas.por_consigna, ids = {};
      exigir(Array.isArray(it.tarjetas) && it.tarjetas.length > 1 && Array.isArray(it.consignas) && it.consignas.length, 'identificacion: faltan tarjetas o consignas');
      it.tarjetas.forEach(function (t) {
        exigir(typeof t.id === 'string' && t.id && !ids[t.id] && typeof t.texto === 'string' && t.texto && typeof act.porque[t.id] === 'string' && act.porque[t.id], 'identificacion: una tarjeta está repetida, incompleta o sin porqué');
        ids[t.id] = 1;
      });
      var es = it.escena;
      exigir(es == null || (typeof es === 'object' && typeof es.imagen === 'string' && /\.svg$/.test(es.imagen) && es.ancho > 0 && es.alto > 0 && typeof es.alt === 'string' && es.alt.trim().length > 0), 'identificacion: la escena no trae un .svg, sus medidas o su texto');
      exigir(Array.isArray(res) && res.length === it.consignas.length, 'identificacion: las respuestas no son una por consigna');
      it.consignas.forEach(function (c, i) {
        exigir(typeof c.texto === 'string' && c.texto && Array.isArray(c.objetivo) && c.objetivo.length && c.objetivo.every(function (id) { return ids[id]; }), 'identificacion: la consigna ' + (i + 1) + ' nombra una tarjeta que no existe');
        exigir(JSON.stringify(c.objetivo.slice().sort()) === JSON.stringify((res[i] || []).slice().sort()), 'identificacion: la respuesta de la consigna ' + (i + 1) + ' no es su objetivo');
      });
      return it.consignas.length;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, it = act.items, cual = 0, halladas = {}, botones = {};

      if (it.escena) {
        /* Al ancho de la caja, sin pasar del ancho del dibujo. */
        var escena = h('div', { 'class': 'af-escena' });
        escena.style.maxWidth = it.escena.ancho + 'px';
        var dibujo = h('img', { src: ctx.ruta(it.escena.imagen), alt: it.escena.alt, width: String(it.escena.ancho), height: String(it.escena.alto) });
        dibujo.onerror = function () { ctx.vaciar(escena); escena.style.maxWidth = ''; escena.appendChild(h('p', { 'class': 'af-ayuda' }, T.sinEscena)); };
        escena.appendChild(dibujo);
        zona.appendChild(escena);
      }
      var consigna = h('p', { 'class': 'af-consigna', 'aria-live': 'polite', tabindex: '-1' });
      zona.appendChild(consigna);
      var panel = h('div', { 'class': 'af-panel', role: 'group', 'aria-label': T.panel });
      it.tarjetas.forEach(function (t) {
        var b = h('button', { type: 'button', 'class': 'af-tarjeta' });
        b.appendChild(h('span', { 'class': 'af-tarjeta-id', 'aria-hidden': 'true' }, t.id));
        b.appendChild(h('span', { 'class': 'af-tarjeta-t' }, t.texto));
        b.addEventListener('click', function () { tocar(t, b); });
        botones[t.id] = b; panel.appendChild(b);
      });
      zona.appendChild(panel);

      function empezar() {
        consigna.textContent = it.consignas[cual].texto;
        halladas = {};
        it.tarjetas.forEach(function (t) {
          var b = botones[t.id], s = b.querySelector('.af-sello-fila');
          if (s) b.removeChild(s);
          b.className = 'af-tarjeta'; b.removeAttribute('aria-disabled'); b.removeAttribute('aria-label');
        });
      }
      function tocar(t, b) {
        if (halladas[t.id]) return;
        var obj = it.consignas[cual].objetivo;
        if (obj.indexOf(t.id) < 0) {
          ctx.fallo('c' + cual); ctx.sonar('no');
          ctx.decir({ ok: false, texto: act.porque[t.id] });
          return;
        }
        halladas[t.id] = true;
        b.className = 'af-tarjeta af-tarjeta-ok'; b.setAttribute('aria-disabled', 'true');
        b.setAttribute('aria-label', t.texto + ' (' + T.marcada + ')');
        b.insertBefore(h('span', { 'class': 'af-sello-fila', 'aria-hidden': 'true' }, '✓'), b.firstChild);
        ctx.sonar('ok');
        ctx.decir({ ok: true, texto: act.porque[t.id] });
        if (!obj.every(function (id) { return halladas[id]; })) return;
        ctx.acierto('c' + cual);
        if (cual === it.consignas.length - 1) { ctx.terminar(); return; }
        cual++; empezar();
        /* La consigna nueva queda arriba del panel, quizá fuera de la
           pantalla: se trae a la vista. */
        try { consigna.focus({ preventScroll: true }); consigna.scrollIntoView({ behavior: ctx.quieto() ? 'auto' : 'smooth', block: 'center' }); } catch (e) { }
      }
      empezar();
    }
  });
})();
