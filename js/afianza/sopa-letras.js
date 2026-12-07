/* ============================================================
   M.E.T.A.S · Afianza · pieza «sopa de letras»
   ------------------------------------------------------------
   Una cuadrícula de letras y una lista de pistas. La palabra se marca
   tocando su primera letra y después la última (o al revés): no hace
   falta deslizar el dedo. Las palabras van hacia la derecha, hacia
   abajo o en diagonal hacia abajo a la derecha, nunca al revés.

   La lista enseña la PISTA de cada palabra, no la palabra: hay que
   saber cuál es para buscarla. Quien se atasca puede pedir que se le
   señale dónde empieza una; esa palabra ya no cuenta a la primera.

   Con el teclado la cuadrícula es UNA sola parada: se entra con Tab y
   se camina con las flechas, para no pasar por más de cien letras.

   ⚠️ Las letras no llegan a los 44 px de toque: doce por fila en un
   teléfono de 360 px no caben. Se hacen todo lo grandes que da el
   ancho (la cuadrícula ocupa la tarjeta entera), como la sopa que las
   misiones ya tienen. Es la única excepción de la sección, junto con
   las casillas del crucigrama.

   Datos: items { tamano, cuadricula:[filas], palabras:[{ palabra,
   pista }] }, respuestas.posiciones { PALABRA: { inicio:[f, c],
   fin:[f, c] } } y porque { PALABRA }.
   Cuenta un acierto por palabra encontrada sin pedir que se señale.
   ============================================================ */
(function () {
  'use strict';
  var T = {
    cuadricula: 'Sopa de letras. Con el teclado: flechas para moverse e Intro para marcar.',
    pistas: 'Pistas de las palabras',
    fila: 'fila', columna: 'columna',
    senalar: '🔦 Señalar dónde empieza una palabra',
    empieza: 'La letra señalada es donde empieza la palabra de esta pista:',
    ninguna: 'Entre esas dos letras no hay ninguna palabra de la lista.',
    torcida: 'Esas dos letras no están en una misma línea. Toque la primera letra y después la última.',
    hallada: 'encontrada'
  };

  /* Las celdas de una palabra, de inicio a fin. Vacío si no van en línea
     hacia la derecha, hacia abajo o en diagonal abajo a la derecha. */
  function recorrido(a, b) {
    var df = b[0] - a[0], dc = b[1] - a[1], largo = Math.max(df, dc), paso, celdas = [], i;
    if (df < 0 || dc < 0 || !(df === 0 || dc === 0 || df === dc) || largo < 1) return [];
    paso = [df ? 1 : 0, dc ? 1 : 0];
    for (i = 0; i <= largo; i++) celdas.push([a[0] + paso[0] * i, a[1] + paso[1] * i]);
    return celdas;
  }
  function leerPalabra(cuadricula, celdas) { return celdas.map(function (c) { return cuadricula[c[0]].charAt(c[1]); }).join(''); }

  MetasAfianza.registrar('sopa-letras', {
    icono: '🔠', textos: T, recorrido: recorrido,
    validar: function (act, exigir) {
      var it = act.items, n = it.tamano, pos = act.respuestas.posiciones;
      exigir(Number.isInteger(n) && n > 1 && Array.isArray(it.cuadricula) && it.cuadricula.length === n && it.cuadricula.every(function (f) { return typeof f === 'string' && f.length === n && /^[A-ZÑ]+$/.test(f); }), 'sopa-letras: la cuadrícula no es de ' + n + ' por ' + n + ' letras mayúsculas');
      exigir(Array.isArray(it.palabras) && it.palabras.length && pos, 'sopa-letras: faltan las palabras o sus posiciones');
      it.palabras.forEach(function (w) {
        var p = pos[w.palabra];
        exigir(typeof w.palabra === 'string' && typeof w.pista === 'string' && w.pista && typeof act.porque[w.palabra] === 'string' && act.porque[w.palabra], 'sopa-letras: «' + w.palabra + '» no trae pista o porqué');
        exigir(p && Array.isArray(p.inicio) && Array.isArray(p.fin), 'sopa-letras: «' + w.palabra + '» no trae posición');
        var celdas = recorrido(p.inicio, p.fin);
        exigir(celdas.length === w.palabra.length && celdas.every(function (c) { return c[0] < n && c[1] < n; }) && leerPalabra(it.cuadricula, celdas) === w.palabra, 'sopa-letras: «' + w.palabra + '» no está donde dicen las respuestas');
      });
      return it.palabras.length;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, it = act.items, n = it.tamano, pos = act.respuestas.posiciones;
      var inicio = null, foco = [0, 0], halladas = {}, cuantas = 0, celdas = [];

      var lista = h('ul', { 'class': 'af-pistas', 'aria-label': T.pistas });
      var filas = {};
      it.palabras.forEach(function (w) {
        var li = h('li', { 'class': 'af-pista' }, w.pista);
        filas[w.palabra] = li; lista.appendChild(li);
      });

      var g = h('div', { 'class': 'af-sopa', role: 'grid', 'aria-label': T.cuadricula });
      g.style.gridTemplateColumns = 'repeat(' + n + ',1fr)';
      for (var f = 0; f < n; f++) {
        celdas.push([]);
        for (var c = 0; c < n; c++) (function (f, c) {
          var letra = it.cuadricula[f].charAt(c);
          var b = h('button', { type: 'button', 'class': 'af-letra', tabindex: f || c ? '-1' : '0', 'aria-pressed': 'false', 'aria-label': letra + ', ' + T.fila + ' ' + (f + 1) + ', ' + T.columna + ' ' + (c + 1) }, letra);
          b.addEventListener('click', function () { tocar(f, c); });
          b.addEventListener('focus', function () { foco = [f, c]; });
          celdas[f].push(b); g.appendChild(b);
        })(f, c);
      }
      g.addEventListener('keydown', function (e) {
        var d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
        if (!d) return;
        e.preventDefault();
        var nf = Math.max(0, Math.min(n - 1, foco[0] + d[0])), nc = Math.max(0, Math.min(n - 1, foco[1] + d[1]));
        celdas[foco[0]][foco[1]].setAttribute('tabindex', '-1');
        celdas[nf][nc].setAttribute('tabindex', '0');
        celdas[nf][nc].focus();
      });
      zona.appendChild(g);
      zona.appendChild(lista);

      var pie = h('div', { 'class': 'af-botones' });
      var bPista = h('button', { type: 'button', 'class': 'af-btn af-btn-sec' }, T.senalar);
      bPista.addEventListener('click', function () {
        var w = it.palabras.filter(function (x) { return !halladas[x.palabra]; })[0];
        if (!w) return;
        var p = pos[w.palabra].inicio;
        ctx.fallo(w.palabra);
        celdas[p[0]][p[1]].classList.add('af-letra-pista');
        ctx.decir({ ok: null, marca: '🔦', texto: T.empieza + ' ' + w.pista });
      });
      pie.appendChild(bPista); zona.appendChild(pie);

      function soltar() { if (inicio) celdas[inicio[0]][inicio[1]].setAttribute('aria-pressed', 'false'); inicio = null; }

      function tocar(f, c) {
        if (!inicio) { inicio = [f, c]; celdas[f][c].setAttribute('aria-pressed', 'true'); ctx.sonar('click'); return; }
        if (inicio[0] === f && inicio[1] === c) { soltar(); return; }
        var a = inicio, b = [f, c];
        /* Vale tocar primero el final y después el principio. */
        var camino = recorrido(a, b);
        if (!camino.length) camino = recorrido(b, a);
        soltar();
        if (!camino.length) { ctx.sonar('no'); ctx.decir({ ok: false, previo: '', texto: T.torcida, reintento: false }); return; }
        var ini = camino[0], fin = camino[camino.length - 1];
        var w = it.palabras.filter(function (x) {
          var p = pos[x.palabra];
          return !halladas[x.palabra] && p.inicio[0] === ini[0] && p.inicio[1] === ini[1] && p.fin[0] === fin[0] && p.fin[1] === fin[1];
        })[0];
        if (!w) { ctx.sonar('no'); ctx.decir({ ok: false, previo: '', texto: T.ninguna }); return; }
        halladas[w.palabra] = true; cuantas++;
        camino.forEach(function (x) { var el = celdas[x[0]][x[1]]; el.classList.add('af-letra-ok'); el.classList.remove('af-letra-pista'); });
        var li = filas[w.palabra];
        li.className = 'af-pista af-pista-ok';
        li.textContent = '';
        li.appendChild(h('strong', {}, '✓ ' + w.palabra + ': '));
        li.appendChild(document.createTextNode(w.pista));
        li.appendChild(h('span', { 'class': 'af-oculto' }, ' (' + T.hallada + ')'));
        ctx.acierto(w.palabra); ctx.sonar('ok');
        ctx.decir({ ok: true, titulo: w.palabra, texto: act.porque[w.palabra] });
        if (cuantas === it.palabras.length) { bPista.disabled = true; ctx.terminar(); }
      }
    }
  });
})();
