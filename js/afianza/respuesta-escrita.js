/* ============================================================
   M.E.T.A.S · Afianza · pieza «respuesta escrita»
   ------------------------------------------------------------
   Preguntas que se contestan escribiendo, una a la vez. La respuesta
   corta se comprueba con tolerancia (js/afianza/tolerancia.js): vale
   si trae las palabras clave, aunque venga con una falta o dentro de
   una frase. La pregunta ABIERTA no la corrige el aparato: se escribe,
   se compara con la respuesta modelo y la persona dice si coincidió.
   La abierta no cuenta, porque nadie más que ella puede saberlo.

   Datos: items [{ pregunta, modelo, claves:[[…]], rechaza:[…] }] o
   { pregunta, modelo, abierta:true }, y porque[i] por pregunta.
   Cuenta un acierto por pregunta corta contestada bien a la primera.
   ============================================================ */
(function () {
  'use strict';
  var T = {
    suRespuesta: 'Su respuesta',
    comprobar: 'Comprobar',
    comparar: 'Comparar con la respuesta modelo',
    vacio: 'Escriba su respuesta antes de comprobar.',
    modelo: 'Respuesta modelo',
    coincide: 'Dije lo mismo',
    falto: 'Me faltó algo',
    repase: 'Vuelva a leer la respuesta modelo antes de seguir.',
    seguir: 'Seguir ▶'
  };

  MetasAfianza.registrar('respuesta-escrita', {
    icono: '✍️', textos: T,
    validar: function (act, exigir) {
      var it = act.items, n = 0;
      exigir(window.MetasAfianzaTolerancia, 'respuesta-escrita: no cargó js/afianza/tolerancia.js');
      exigir(Array.isArray(it) && it.length && Array.isArray(act.porque) && act.porque.length === it.length, 'respuesta-escrita: las preguntas y los porqués no miden lo mismo');
      it.forEach(function (q, i) {
        exigir(typeof q.pregunta === 'string' && q.pregunta && typeof q.modelo === 'string' && q.modelo && typeof act.porque[i] === 'string' && act.porque[i], 'respuesta-escrita: la pregunta ' + (i + 1) + ' está incompleta');
        if (q.abierta) return;
        exigir(Array.isArray(q.claves) && q.claves.length && q.claves.every(function (l) { return Array.isArray(l) && l.length && l.every(function (w) { return typeof w === 'string' && w; }); }), 'respuesta-escrita: la pregunta ' + (i + 1) + ' no trae claves');
        /* La respuesta modelo tiene que valer con sus propias claves. */
        exigir(window.MetasAfianzaTolerancia.vale(q.modelo, q), 'respuesta-escrita: el modelo de la pregunta ' + (i + 1) + ' no pasa sus propias claves');
        n++;
      });
      return n;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, Tol = ctx.tolerancia, it = act.items, cual = 0;

      function pintar() {
        var q = it[cual], id = 'afre' + cual + '-' + ctx.azar(100000), resuelta = false;
        ctx.vaciar(zona);
        zona.appendChild(h('label', { 'class': 'af-consigna', 'for': id }, q.pregunta));
        var campo = q.abierta
          ? h('textarea', { id: id, 'class': 'af-entrada af-entrada-larga', rows: '3', 'aria-describedby': id + 'd' })
          : h('input', { id: id, type: 'text', 'class': 'af-entrada af-entrada-ancha', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', enterkeyhint: 'done', 'aria-describedby': id + 'd' });
        zona.appendChild(campo);
        zona.appendChild(h('span', { id: id + 'd', 'class': 'af-oculto' }, T.suRespuesta));
        var pie = h('div', { 'class': 'af-botones' });
        var boton = h('button', { type: 'button', 'class': 'af-btn' }, q.abierta ? T.comparar : T.comprobar);
        pie.appendChild(boton); zona.appendChild(pie);
        var caja = h('div', { 'class': 'af-modelo-escrito', hidden: '' });
        zona.appendChild(caja);

        function seguir() {
          if (cual === it.length - 1) { ctx.terminar(); return; }
          var b = h('button', { type: 'button', 'class': 'af-btn' }, T.seguir);
          b.addEventListener('click', function () {
            cual++; pintar(); ctx.decir([]);
            var c = zona.querySelector('.af-entrada');
            if (c) try { c.focus({ preventScroll: true }); zona.scrollIntoView({ behavior: ctx.quieto() ? 'auto' : 'smooth', block: 'nearest' }); } catch (e) { }
          });
          pie.appendChild(b);
          try { b.focus({ preventScroll: true }); } catch (e) { }
        }
        function modelo() {
          ctx.vaciar(caja);
          caja.appendChild(h('strong', {}, T.modelo + ': '));
          caja.appendChild(document.createTextNode(q.modelo));
          caja.hidden = false;
        }
        function comprobar() {
          if (resuelta) return;
          if (!Tol.norm(campo.value)) { ctx.decir(T.vacio); return; }
          if (q.abierta) {
            /* Abierta: se enseña el modelo y la persona se compara. */
            resuelta = true; campo.readOnly = true; boton.disabled = true;
            modelo();
            ctx.decir({ ok: null, marca: '📖', texto: act.porque[cual] });
            var si = h('button', { type: 'button', 'class': 'af-btn' }, T.coincide);
            var no = h('button', { type: 'button', 'class': 'af-btn af-btn-sec' }, T.falto);
            function cerrar(falto) {
              si.disabled = true; no.disabled = true;
              if (falto) ctx.decir([{ ok: null, marca: '📖', texto: act.porque[cual] }, { ok: null, marca: '👉', texto: T.repase }]);
              seguir();
            }
            si.addEventListener('click', function () { cerrar(false); });
            no.addEventListener('click', function () { cerrar(true); });
            pie.appendChild(si); pie.appendChild(no);
            return;
          }
          if (Tol.vale(campo.value, q)) {
            resuelta = true; campo.readOnly = true; boton.disabled = true;
            campo.classList.add('af-entrada-ok');
            ctx.acierto('q' + cual); ctx.sonar('ok');
            modelo();
            ctx.decir({ ok: true, texto: act.porque[cual] });
            seguir();
          } else {
            ctx.fallo('q' + cual); ctx.sonar('no');
            ctx.decir({ ok: false, texto: act.porque[cual] });
          }
        }
        boton.addEventListener('click', comprobar);
        if (!q.abierta) campo.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); comprobar(); } });
      }
      pintar();
    }
  });
})();
