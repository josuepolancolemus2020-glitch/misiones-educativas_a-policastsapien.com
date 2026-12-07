/* ============================================================
   M.E.T.A.S · Afianza · pieza «rellenar huecos»
   ------------------------------------------------------------
   Un párrafo con huecos que se escriben con el teclado. Se comprueba
   con «Comprobar» o con Intro dentro del hueco. Tiene tolerancia a
   faltas (js/afianza/tolerancia.js): quien sabe la palabra no la
   pierde por una tilde o por dos letras cambiadas. El hueco fallado no
   se bloquea: se lee el porqué y se vuelve a escribir.

   Datos: items.texto con {1}, {2}…, respuestas.huecos { n: [formas
   aceptadas] } y porque { n }.
   Cuenta un acierto por hueco escrito bien a la primera.
   ============================================================ */
(function () {
  'use strict';
  var T = {
    hueco: 'Hueco para escribir',
    comprobar: 'Comprobar',
    vacio: 'Escriba una palabra en algún hueco y toque «Comprobar».'
  };

  function partes(texto) { return String(texto).split(/(\{\d+\})/).filter(function (x) { return x !== ''; }); }
  function numeros(texto) { return (String(texto).match(/\{\d+\}/g) || []).map(function (m) { return m.slice(1, -1); }); }

  MetasAfianza.registrar('rellenar-huecos', {
    icono: '⌨️', textos: T,
    validar: function (act, exigir) {
      var res = act.respuestas.huecos, ns = numeros(act.items.texto);
      exigir(window.MetasAfianzaTolerancia, 'rellenar-huecos: no cargó js/afianza/tolerancia.js');
      exigir(ns.length > 0 && res && ns.length === Object.keys(res).length, 'rellenar-huecos: los huecos del texto no son los de las respuestas');
      exigir(ns.every(function (n) { return Array.isArray(res[n]) && res[n].length && res[n].every(function (a) { return typeof a === 'string' && a; }) && typeof act.porque[n] === 'string' && act.porque[n]; }), 'rellenar-huecos: un hueco no tiene sus formas aceptadas o su porqué');
      return ns.length;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, Tol = ctx.tolerancia, res = act.respuestas.huecos;
      var orden = numeros(act.items.texto), campos = {}, faltan = orden.length;

      var p = h('p', { 'class': 'af-texto' });
      partes(act.items.texto).forEach(function (x) {
        var m = /^\{(\d+)\}$/.exec(x);
        if (!m) { p.appendChild(document.createTextNode(x)); return; }
        var n = m[1], caja = h('span', { 'class': 'af-campo' });
        var inp = h('input', { type: 'text', 'class': 'af-entrada', 'aria-label': T.hueco, autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', size: '9', enterkeyhint: 'done' });
        var marca = h('span', { 'class': 'af-campo-marca', 'aria-hidden': 'true' });
        inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); comprobar([n]); } });
        /* Al volver a escribir se quita la ✗: ya no habla de lo escrito. */
        inp.addEventListener('input', function () { if (!inp.readOnly) { caja.classList.remove('af-campo-no'); marca.textContent = ''; } });
        caja.appendChild(inp); caja.appendChild(marca);
        campos[n] = { inp: inp, caja: caja, marca: marca, ok: false };
        p.appendChild(caja);
      });
      zona.appendChild(p);
      var fila = h('div', { 'class': 'af-botones' });
      var boton = h('button', { type: 'button', 'class': 'af-btn' }, T.comprobar);
      boton.addEventListener('click', function () { comprobar(orden); });
      fila.appendChild(boton); zona.appendChild(fila);

      function comprobar(cuales) {
        var lineas = [];
        cuales.forEach(function (n) {
          var c = campos[n], dicho = c.inp.value;
          if (c.ok || !Tol.norm(dicho)) return;
          if (Tol.valeHueco(dicho, res[n])) {
            c.ok = true; faltan--;
            ctx.acierto(n);
            /* Se deja bien escrita: lo que queda a la vista es la palabra
               de la norma, no la falta que se perdonó. */
            c.inp.value = Tol.masParecida(dicho, res[n]) || dicho;
            c.inp.readOnly = true; c.caja.className = 'af-campo af-campo-ok'; c.marca.textContent = '✓';
            lineas.push({ ok: true, texto: act.porque[n] });
          } else {
            ctx.fallo(n);
            c.caja.className = 'af-campo af-campo-no'; c.marca.textContent = '✗';
            lineas.push({ ok: false, texto: act.porque[n] });
          }
        });
        if (!lineas.length) { ctx.decir(T.vacio); return; }
        ctx.sonar(lineas.every(function (l) { return l.ok; }) ? 'ok' : 'no');
        ctx.decir(lineas);
        if (!faltan) { boton.disabled = true; ctx.terminar(); }
      }
    }
  });
})();
