/* ============================================================
   M.E.T.A.S · Afianza · pieza «puzzle de agujero»
   ------------------------------------------------------------
   Un cuadro con un hueco: se toca una pieza vecina del hueco y la
   pieza se desliza a él. Se arma tocando, nunca arrastrando.

   ⚠️ Se mezcla con MOVIMIENTOS LEGALES desde el cuadro resuelto, no
   repartiendo las piezas al azar: la mitad de los repartos al azar de
   un puzzle deslizante no tienen solución, y quien estudia no puede
   saber que le tocó uno de esos. Lo que sale de `mezclar` siempre se
   puede deshacer. Lo comprueba _dev/verifica-afianza.js.

   Datos: los de un puzzle, más items.hueco [fila, columna] y la pieza
   que se retira marcada con `oculta`. El porqué va por columna
   (col1, col2…): se dice cuando la columna queda armada.

   Cuenta UN acierto: armarlo sin abrir «Ver el modelo». El modelo es
   la pista; quien lo arma sin mirarlo es que sabe qué va con qué.
   ============================================================ */
(function () {
  'use strict';
  var T = {
    tablero: 'Piezas del puzzle. Toque una vecina del hueco para deslizarla.',
    pieza: 'Pieza',
    hueco: 'Hueco',
    lejos: 'Esa pieza no está junto al hueco. Toque una vecina del hueco.',
    verModelo: '👁 Ver el modelo',
    ocultarModelo: '👁 Ocultar el modelo',
    modelo: 'Modelo armado'
  };

  /* Las celdas vecinas de una celda, en un cuadro de filas por columnas. */
  function vecinas(lugar, filas, columnas) {
    var f = Math.floor(lugar / columnas), c = lugar % columnas, v = [];
    if (f > 0) v.push(lugar - columnas);
    if (f < filas - 1) v.push(lugar + columnas);
    if (c > 0) v.push(lugar - 1);
    if (c < columnas - 1) v.push(lugar + 1);
    return v;
  }
  /* Desde el cuadro resuelto, `pasos` deslizamientos sin deshacer el
     anterior. `en[lugar]` es el lugar correcto de la pieza que está ahí
     y -1 es el hueco. Se repite hasta que no quede resuelto. */
  function mezclar(filas, columnas, hueco, azar, pasos) {
    var n = filas * columnas, en = [], h = hueco, antes = -1, i, v, sig;
    for (i = 0; i < n; i++) en.push(i === hueco ? -1 : i);
    pasos = pasos || 40 + azar(20);
    function resuelto() { return en.every(function (x, l) { return x === -1 ? l === hueco : x === l; }); }
    for (i = 0; i < pasos || resuelto(); i++) {
      v = vecinas(h, filas, columnas).filter(function (x) { return x !== antes; });
      sig = v[azar(v.length)];
      en[h] = en[sig]; en[sig] = -1; antes = h; h = sig;
      if (i > pasos + 200) break;
    }
    return en;
  }

  MetasAfianza.registrar('puzzle-agujero', {
    icono: '🔳', textos: T, mezclar: mezclar, vecinas: vecinas,
    validar: function (act, exigir) {
      var P = MetasAfianza.util.datosPuzzle(act, exigir), hu = act.items.hueco;
      exigir(P.piezas.length >= 4, 'puzzle-agujero: hacen falta al menos cuatro celdas');
      exigir(Array.isArray(hu) && hu.length === 2, 'puzzle-agujero: falta el hueco');
      var ocultas = P.piezas.filter(function (p) { return p.oculta; });
      exigir(ocultas.length === 1 && ocultas[0].f === hu[0] && ocultas[0].c === hu[1], 'puzzle-agujero: la pieza oculta no es la del hueco');
      for (var c = 1; c <= P.columnas; c++) exigir(typeof act.porque['col' + c] === 'string' && act.porque['col' + c], 'puzzle-agujero: la columna ' + c + ' no tiene su porqué');
      return 1;
    },
    montar: function (zona, act, ctx) {
      var h = ctx.h, P = ctx.datosPuzzle(act, function (c, m) { if (!c) throw new Error(m); });
      var url = ctx.ruta(P.imagen), n = P.piezas.length;
      var hueco = act.items.hueco[0] * P.columnas + act.items.hueco[1];
      var porLugar = []; P.piezas.forEach(function (p) { porLugar[p.lugar] = p; });
      var en = mezclar(P.filas, P.columnas, hueco, ctx.azar);
      var armadas = {}, resuelto = false;

      var g = h('div', { 'class': 'af-tablero af-tablero-solo', role: 'group', 'aria-label': T.tablero });
      g.style.gridTemplateColumns = 'repeat(' + P.columnas + ',1fr)';
      g.style.aspectRatio = P.columnas + ' / ' + P.filas;
      zona.appendChild(g);
      var celdas = [];
      for (var k = 0; k < n; k++) (function (lugar) {
        var b = h('button', { type: 'button', 'class': 'af-pieza' });
        b.addEventListener('click', function () { tocar(lugar); });
        celdas.push(b); g.appendChild(b);
      })(k);

      var fila = h('div', { 'class': 'af-botones' });
      var bModelo = h('button', { type: 'button', 'class': 'af-btn af-btn-sec', 'aria-expanded': 'false' }, T.verModelo);
      fila.appendChild(bModelo); zona.appendChild(fila);
      var modelo = h('div', { 'class': 'af-modelo', hidden: '' });
      modelo.appendChild(h('p', { 'class': 'af-rotulo' }, T.modelo));
      modelo.appendChild(h('img', { src: url, alt: T.modelo + ': ' + P.piezas.map(function (p) { return p.etiqueta; }).join('; '), width: '360', height: String(Math.round(360 * P.filas / P.columnas)) }));
      zona.appendChild(modelo);
      bModelo.addEventListener('click', function () {
        var abrir = modelo.hidden;
        modelo.hidden = !abrir;
        bModelo.setAttribute('aria-expanded', String(abrir));
        bModelo.textContent = abrir ? T.ocultarModelo : T.verModelo;
        if (abrir) ctx.fallo('puzzle');
      });

      function pintar() {
        celdas.forEach(function (b, lugar) {
          var x = en[lugar];
          ctx.vaciar(b);
          if (x === -1) {
            b.className = 'af-pieza af-agujero'; b.style.backgroundImage = 'none';
            b.setAttribute('aria-label', T.hueco); b.setAttribute('aria-disabled', 'true');
            return;
          }
          var p = porLugar[x];
          b.className = 'af-pieza' + (resuelto ? ' af-puesta' : '');
          b.removeAttribute('aria-disabled');
          ctx.celda(b, url, P.filas, P.columnas, p.f, p.c);
          b.setAttribute('aria-label', T.pieza + ': ' + p.etiqueta);
          b.appendChild(h('span', { 'class': 'af-pieza-t' }, p.etiqueta));
        });
      }
      function columnaArmada(c) {
        for (var f = 0; f < P.filas; f++) { var l = f * P.columnas + c, x = en[l]; if (x === -1 ? l !== hueco : x !== l) return false; }
        return true;
      }

      function tocar(lugar) {
        if (resuelto || en[lugar] === -1) return;
        var dondeHueco = en.indexOf(-1);
        if (vecinas(dondeHueco, P.filas, P.columnas).indexOf(lugar) < 0) { ctx.decir(T.lejos); return; }
        en[dondeHueco] = en[lugar]; en[lugar] = -1;
        ctx.sonar('click');
        var lineas = [];
        for (var c = 0; c < P.columnas; c++) if (columnaArmada(c) && !armadas[c]) { armadas[c] = true; lineas.push({ ok: true, texto: act.porque['col' + (c + 1)] }); }
        resuelto = en.every(function (x, l) { return x === -1 ? l === hueco : x === l; });
        if (resuelto) {
          /* Al armarlo se devuelve la pieza que hacía de hueco y se dicen
             los porqués de todas las columnas, juntos. */
          en[hueco] = hueco;
          lineas = [];
          for (c = 0; c < P.columnas; c++) lineas.push({ ok: true, texto: act.porque['col' + (c + 1)] });
          ctx.acierto('puzzle'); ctx.sonar('ok');
        }
        pintar();
        /* Un deslizamiento sin novedad no borra lo último que se dijo: el
           porqué de una columna se lee mientras se sigue armando. */
        if (lineas.length) ctx.decir(lineas);
        if (resuelto) ctx.terminar();
      }

      pintar();
      ctx.siFallaImagen(url, function () { zona.classList.add('af-sin-imagen'); zona.insertBefore(h('p', { 'class': 'af-ayuda' }, ctx.T.sinImagen), zona.firstChild); });
    }
  });
})();
