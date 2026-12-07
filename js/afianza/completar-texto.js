/* ============================================================
   M.E.T.A.S · Afianza · pieza «completar texto»
   ------------------------------------------------------------
   Un párrafo con huecos y un banco de palabras, con palabras de
   sobra. Se toca el hueco y después la palabra del banco. Siempre hay
   un hueco señalado (el primero que falta), así que también sirve
   tocar solo la palabra. Si la palabra no es, el hueco sigue vacío y
   la palabra sigue en el banco: se lee el porqué y se prueba otra.

   Datos: items { texto con {1}, {2}…, banco:[] }, respuestas.huecos
   { n: palabra } y porque { n }.
   Cuenta un acierto por hueco llenado a la primera.
   ============================================================ */
(function () {
  'use strict';
  var T = {
    banco: 'Banco de palabras',
    hueco: 'Hueco vacío',
    lleno: 'Hueco con la palabra',
    raya: '_____'
  };

  function partes(texto) { return String(texto).split(/(\{\d+\})/).filter(function (x) { return x !== ''; }); }
  function numeros(texto) { return (String(texto).match(/\{\d+\}/g) || []).map(function (m) { return m.slice(1, -1); }); }

  MetasAfianza.registrar('completar-texto', {
    icono: '📝', textos: T,
    validar: function (act, exigir) {
      var it = act.items, res = act.respuestas.huecos, ns = numeros(it.texto);
      exigir(ns.length > 0 && Array.isArray(it.banco) && it.banco.length > ns.length, 'completar-texto: faltan huecos o el banco no trae palabras de sobra');
      exigir(res && ns.every(function (n) { return typeof res[n] === 'string' && it.banco.indexOf(res[n]) >= 0 && typeof act.porque[n] === 'string' && act.porque[n]; }), 'completar-texto: un hueco no tiene su palabra en el banco o su porqué');
      exigir(ns.length === Object.keys(res).length && ns.every(function (n, i) { return ns.indexOf(n) === i; }), 'completar-texto: los huecos del texto no son los de las respuestas');
      return ns.length;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, it = act.items, res = act.respuestas.huecos;
      var huecos = {}, orden = numeros(it.texto), activo = orden[0], faltan = orden.length;

      var p = h('p', { 'class': 'af-texto' });
      partes(it.texto).forEach(function (x) {
        var m = /^\{(\d+)\}$/.exec(x);
        if (!m) { p.appendChild(document.createTextNode(x)); return; }
        var n = m[1], b = h('button', { type: 'button', 'class': 'af-hueco', 'aria-pressed': 'false', 'aria-label': T.hueco }, T.raya);
        b.addEventListener('click', function () { if (!b.disabled) { activo = n; marcar(); ctx.sonar('click'); } });
        huecos[n] = b; p.appendChild(b);
      });
      zona.appendChild(p);

      var banco = h('div', { 'class': 'af-banco', role: 'group', 'aria-label': T.banco });
      ctx.barajar(it.banco).forEach(function (w) {
        var b = h('button', { type: 'button', 'class': 'af-palabra' }, w);
        b.addEventListener('click', function () { poner(w, b); });
        banco.appendChild(b);
      });
      zona.appendChild(banco);

      function marcar() { orden.forEach(function (n) { huecos[n].setAttribute('aria-pressed', String(n === activo)); }); }
      function poner(w, boton) {
        if (activo == null) return;
        var n = activo;
        if (res[n] !== w) {
          ctx.fallo(n); ctx.sonar('no');
          ctx.decir({ ok: false, texto: act.porque[n] });
          return;
        }
        ctx.acierto(n); ctx.sonar('ok');
        var b = huecos[n];
        b.textContent = '✓ ' + w; b.disabled = true; b.className = 'af-hueco af-hueco-ok';
        b.setAttribute('aria-label', T.lleno + ' ' + w);
        boton.parentNode.removeChild(boton);
        faltan--;
        /* Se señala el siguiente hueco que falte, en el orden del texto. */
        activo = null;
        for (var i = 0; i < orden.length; i++) if (!huecos[orden[i]].disabled) { activo = orden[i]; break; }
        marcar();
        ctx.decir({ ok: true, texto: act.porque[n] });
        if (!faltan) ctx.terminar();
      }
      marcar();
    }
  });
})();
