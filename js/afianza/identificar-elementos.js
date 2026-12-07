/* ============================================================
   M.E.T.A.S · Afianza · pieza «identificar elementos»
   ------------------------------------------------------------
   Un párrafo con frases que se pueden tocar. En cada ronda hay una
   consigna («toque los plazos»): se tocan las frases que se crea y se
   pulsa «Listo». Lo acertado queda marcado; lo que no era se desmarca
   y se lee por qué; si falta alguna, se dice que falta, sin decir
   cuál, y se sigue en la misma ronda.

   Qué cuenta a la primera: la frase buscada que se marcó en un
   «Listo» sin ninguna frase equivocada al lado. Marcarlo todo para
   que algo caiga no cuenta.

   Datos: items.texto (cadenas y { t: frase, k: clase }), items.rondas
   [{ consigna, objetivo: clase }], respuestas.ronda1, ronda2… (las
   frases de cada ronda) y porque { frase } de TODA frase tocable.
   ============================================================ */
(function () {
  'use strict';
  var T = {
    listo: 'Listo',
    nada: 'Toque al menos una frase y después «Listo».',
    falta: 'Todavía falta al menos una frase por marcar.',
    frases: 'Texto con frases para tocar'
  };

  function frases(texto) { return texto.filter(function (x) { return x && typeof x === 'object'; }); }

  MetasAfianza.registrar('identificar-elementos', {
    icono: '🔎', textos: T,
    validar: function (act, exigir) {
      var it = act.items, total = 0;
      exigir(Array.isArray(it.texto) && Array.isArray(it.rondas) && it.rondas.length, 'identificar-elementos: falta el texto o las rondas');
      var fs = frases(it.texto);
      exigir(fs.length && fs.every(function (f) { return typeof f.t === 'string' && f.t && typeof f.k === 'string' && typeof act.porque[f.t] === 'string' && act.porque[f.t]; }), 'identificar-elementos: una frase no tiene clase o porqué');
      exigir(fs.every(function (f, i) { return fs.findIndex(function (g) { return g.t === f.t; }) === i; }), 'identificar-elementos: una frase está dos veces');
      it.rondas.forEach(function (r, i) {
        var buscadas = fs.filter(function (f) { return f.k === r.objetivo; }).map(function (f) { return f.t; });
        var dichas = act.respuestas['ronda' + (i + 1)];
        exigir(typeof r.consigna === 'string' && r.consigna && buscadas.length, 'identificar-elementos: la ronda ' + (i + 1) + ' no tiene consigna o frases');
        exigir(Array.isArray(dichas) && dichas.length === buscadas.length && buscadas.every(function (t) { return dichas.indexOf(t) >= 0; }), 'identificar-elementos: las respuestas de la ronda ' + (i + 1) + ' no son las del texto');
        total += buscadas.length;
      });
      return total;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, it = act.items, ronda = 0, botones = [];

      var consigna = h('p', { 'class': 'af-consigna', 'aria-live': 'polite', tabindex: '-1' });
      zona.appendChild(consigna);
      var p = h('p', { 'class': 'af-texto af-texto-frases', role: 'group', 'aria-label': T.frases });
      it.texto.forEach(function (x) {
        if (typeof x === 'string') { p.appendChild(document.createTextNode(x)); return; }
        var b = h('button', { type: 'button', 'class': 'af-frase', 'aria-pressed': 'false' }, x.t);
        b.addEventListener('click', function () {
          if (b.getAttribute('aria-disabled') === 'true') return;
          b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
          ctx.sonar('click');
        });
        botones.push({ b: b, f: x });
        p.appendChild(b);
      });
      zona.appendChild(p);
      var fila = h('div', { 'class': 'af-botones' });
      var listo = h('button', { type: 'button', 'class': 'af-btn' }, T.listo);
      listo.addEventListener('click', revisar);
      fila.appendChild(listo); zona.appendChild(fila);

      function empezar() {
        consigna.textContent = it.rondas[ronda].consigna;
        botones.forEach(function (x) {
          x.b.className = 'af-frase'; x.b.textContent = x.f.t;
          x.b.setAttribute('aria-pressed', 'false'); x.b.removeAttribute('aria-disabled');
          x.hallada = false;
        });
      }
      function revisar() {
        var objetivo = it.rondas[ronda].objetivo, id = function (x) { return 'r' + ronda + ':' + x.f.t; };
        var marcadas = botones.filter(function (x) { return !x.hallada && x.b.getAttribute('aria-pressed') === 'true'; });
        if (!marcadas.length) { ctx.decir(T.nada); return; }
        var malas = marcadas.filter(function (x) { return x.f.k !== objetivo; }), lineas = [];
        marcadas.forEach(function (x) {
          if (x.f.k === objetivo) {
            if (malas.length) ctx.fallo(id(x));
            ctx.acierto(id(x));
            x.hallada = true;
            x.b.className = 'af-frase af-frase-ok'; x.b.textContent = '✓ ' + x.f.t;
            x.b.setAttribute('aria-disabled', 'true'); x.b.setAttribute('aria-pressed', 'false');
            lineas.push({ ok: true, titulo: x.f.t, texto: act.porque[x.f.t] });
          } else {
            x.b.setAttribute('aria-pressed', 'false');
            lineas.push({ ok: false, titulo: x.f.t, texto: act.porque[x.f.t] });
          }
        });
        var quedan = botones.filter(function (x) { return x.f.k === objetivo && !x.hallada; });
        quedan.forEach(function (x) { ctx.fallo(id(x)); });
        if (quedan.length) lineas.push({ ok: null, marca: '👉', texto: T.falta });
        ctx.sonar(malas.length || quedan.length ? 'no' : 'ok');
        ctx.decir(lineas);
        if (quedan.length) return;
        if (ronda < it.rondas.length - 1) {
          ronda++; empezar();
          /* La consigna nueva puede haber quedado fuera de la pantalla. */
          try { consigna.focus({ preventScroll: true }); consigna.scrollIntoView({ behavior: ctx.quieto() ? 'auto' : 'smooth', block: 'center' }); } catch (e) { }
        } else { listo.disabled = true; ctx.terminar(); }
      }
      empezar();
    }
  });
})();
