/* ============================================================
   Animación de «Conversar en lengua estándar» (Ruta de la Palabra)
   ------------------------------------------------------------
   La historia: Brayan entró a la dirección y dijo «Profe, deme el papel
   ese». El director no supo de qué papel le hablaba. Al día siguiente
   volvió con otras palabras y en cinco minutos tenía su constancia.

   Lo que se dibuja: arriba, lo que sirve «para hablar en confianza», con
   Brayan; abajo, su cuaderno. Lo que dijo se parte en tres pedazos, cada
   uno con lo que oyó el director a su lado. Pedazo por pedazo, el alumno
   lo ayuda a pasarlo a lengua estándar: el pedazo se recorta y SUBE a la
   confianza, y en su renglón queda dicho como lo pide la dirección. Al
   final se marca lo que el alumno cambia para pedir otra cosa, y lo dice
   en voz alta.

   ⚠️ Por qué los pedazos suben y no se tachan: la misión enseña que
   ningún nivel de la lengua es «el malo», que se elige según con quién se
   habla. Tachar «Profe» sería decir que está mal dicho. Arriba, los tres
   recortes vuelven a decir la frase entera: con quien ya sabe cuál papel
   es, sirve.

   ⚠️ LAS DOS FRASES SON LAS DE LA HISTORIA, letra por letra: la tarjeta
   con que abre la misión (data-situacion) es el original, y la sonda
   `_dev/verifica-escena-n1.js` compara lo de aquí con lo de allá. Si un
   día se corrige una palabra en la tarjeta, se corrige también aquí, o la
   sonda se pone roja.

   ⚠️ Lo que NO se dice, y a propósito: ninguna palabra que la prueba pida
   completar o emparejar (los nombres de los niveles, de las señales del
   cuerpo o de la voz, de las cualidades de quien habla, ni siquiera el de
   la fórmula con que se llega: por eso el director echa de menos «los
   buenos días»). La escena enseña a hacerlo, no le pone nombre: los
   nombres están en las tarjetas de más abajo. La sonda saca la lista de
   los bancos del examen, así que una pregunta nueva también cuenta.

   ⚠️ El ancho de cada pedazo se sabe ANTES de que llegue la letra: sale de
   la tabla de avances de la Fredoka y se le impone al texto (textLength).
   Así cada recorte cae justo en su sitio, con la letra del sistema o con
   la nuestra, y la sonda puede medirlo.

   No hay audio. «Escucharlo» es oírlo con los oídos del director, y
   «Practicarlo» es decirlo el alumno en voz alta: una voz de máquina no
   sale igual en dos teléfonos, sin señal a veces no sale, y lo que se
   practica aquí es la voz propia.
   ============================================================ */
(function () {
  'use strict';
  if (!window.AnimacionMision || !document.getElementById('amPeticion')) return;

  var ANCHO = 320, ALTO = 226;

  /* ── el texto: medido con la Fredoka 600 ───────────────────────
     Avance de cada letra por cada 100 px, medido en el navegador con la
     letra de la misión. Sin la letra cargada, el texto se estira o se
     encoge hasta este ancho; con ella, casi no se nota el ajuste. */
  var AV = {
    a: 56.3, b: 56.3, c: 50.5, d: 56.5, e: 53.7, f: 40.5, g: 55.2, h: 55.4, i: 24.2, j: 23.6, k: 50.4, l: 30.1, m: 80.3,
    n: 56.3, o: 55.9, p: 55.2, q: 55.1, r: 42.3, s: 45.8, t: 41.1, u: 56, v: 56.4, w: 74.6, x: 52.3, y: 55.9, z: 54,
    A: 70.9, B: 61.9, C: 64.3, D: 66.7, E: 61, F: 61.9, G: 71.5, H: 66.2, I: 23.2, J: 53.6, K: 59.5, L: 56.5, M: 81.4,
    N: 68.3, O: 72.5, P: 59.7, Q: 79.2, R: 61.1, S: 54.6, T: 64.8, U: 68.8, V: 72.7, W: 95.3, X: 69.1, Y: 63.8, Z: 59,
    'á': 56.3, 'é': 53.7, 'í': 22.5, 'ó': 55.9, 'ú': 56, 'ü': 56, 'ñ': 56.3, 'Á': 70.9, 'É': 61, 'Í': 23.2, 'Ó': 72.5,
    'Ú': 68.8, 'Ñ': 68.3, ' ': 24.1, ',': 22.4, '.': 21.7, ';': 21.8, ':': 22.5, '…': 73.9, '¡': 24.3, '!': 24.2,
    '¿': 47.5, '?': 48.1
  };
  var TAM = 11.5;
  function ancho(t) {
    var s = 0;
    for (var i = 0; i < t.length; i++) s += AV[t.charAt(i)] != null ? AV[t.charAt(i)] : 55;
    return Math.round(s * TAM) / 100;
  }
  var ESPACIO = ancho(' ');

  /* ── las dos frases de la historia ─────────────────────────────
     DICHO: lo que Brayan dijo el primer día, en sus tres pedazos, y lo
     que el director oyó en cada uno. ESTANDAR: lo que dijo el segundo
     día, un renglón por parte. Los tres primeros renglones ocupan el
     sitio de un pedazo; el cuarto es lo que la primera vez ni dijo.
     `cola` es el signo que cierra el renglón: va aparte porque las frases
     de abajo citan las palabras sin él. */
  var DICHO = [
    { t: 'Profe,', oyo: '¿y los buenos días?' },
    { t: 'deme', oyo: '¿es una orden?' },
    { t: 'el papel ese.', oyo: '¿cuál papel?' }
  ];
  var ESTANDAR = [
    { t: 'Buenos días, director', cola: '.' },
    { t: '¿Sería tan amable de darme', cola: '' },
    { t: 'una constancia de estudios', cola: '?', tuyo: 'lo que pides' },
    { t: 'La necesito para una beca', cola: '.', tuyo: 'para qué' }
  ];
  var PALABRAS_DICHAS = DICHO.reduce(function (s, p) { return s + p.t.split(' ').length; }, 0);
  var TUYAS = ESTANDAR.filter(function (e) { return !!e.tuyo; }).length;

  /* ── el dibujo ─────────────────────────────────────────────── */
  var BANDA = { x: 6, y: 6, ancho: 308, alto: 78 };
  var PAPEL = { x: 6, y: 92, ancho: 308, alto: 128 };
  var MARGEN = 30, X0 = 38;
  /* el margen del recorte alrededor de su texto, y el aire entre dos
     recortes ya subidos */
  var PAD = 2.5, AIRE = 7;
  var FILAS = [130, 153, 176, 199];
  /* donde caen los recortes en la confianza: en un renglón, en el orden
     en que se dijeron, para que arriba se vuelva a leer la frase */
  var ARRIBA = { x: 62, y: 58 };
  var XNOTA = PAPEL.x + PAPEL.ancho - 8;
  var BRAYAN = { x: 26, y: 44 };

  var T1 = { baja: 150, paso: 250, corte: 800, mal: 1000, nota: 1150 };
  var T2 = { sube: 150, nota: 250, queda: 750, mal: 1250, bien: 1500 };
  var T5 = { queda: 250, bien: 900 };
  var T6 = { hueco: 250, paso: 300, nota: 500, voz: 1200 };

  var P = { piezas: [], filas: [] };

  function texto(A, padre, x, y, clase, tam, ancla, contenido, ajustar) {
    var n = A.el('text', { x: x, y: y, 'class': clase, 'font-size': tam, 'text-anchor': ancla || 'start' }, padre);
    n.textContent = contenido || '';
    if (ajustar && contenido.length > 1) {
      n.setAttribute('textLength', ancho(contenido));
      n.setAttribute('lengthAdjust', 'spacing');
    }
    return n;
  }

  /* Brayan, con la camisa blanca del uniforme y la boca abierta: habla.
     Las tres rayas de la voz solo salen cuando lo dice en voz alta. */
  function brayan(A, padre) {
    var g = A.el('g', { 'data-brayan': '' }, padre);
    var x = BRAYAN.x, y = BRAYAN.y;
    A.el('path', { d: 'M' + (x - 9) + ' ' + (y + 13) + ' L' + (x - 13) + ' ' + (y + 28), 'class': 'cv-brazo' }, g);
    A.el('path', { d: 'M' + (x + 9) + ' ' + (y + 13) + ' L' + (x + 13) + ' ' + (y + 28), 'class': 'cv-brazo' }, g);
    A.el('rect', { x: x - 10, y: y + 9, width: 20, height: BANDA.y + BANDA.alto - y - 11, rx: 4, 'class': 'cv-camisa' }, g);
    A.el('path', { d: 'M' + (x - 4) + ' ' + (y + 9.5) + ' L' + x + ' ' + (y + 14) + ' L' + (x + 4) + ' ' + (y + 9.5), 'class': 'cv-cuello' }, g);
    A.el('circle', { cx: x, cy: y, r: 8.5, 'class': 'cv-piel', 'data-cabeza': '' }, g);
    A.el('path', { d: 'M' + (x - 8.5) + ' ' + (y - 1) + ' Q' + (x - 8.5) + ' ' + (y - 10.5) + ' ' + x + ' ' + (y - 10) +
      ' Q' + (x + 8.5) + ' ' + (y - 10.5) + ' ' + (x + 8.5) + ' ' + (y - 1) + ' Q' + x + ' ' + (y - 5) + ' ' + (x - 8.5) + ' ' + (y - 1) + ' Z', 'class': 'cv-pelo' }, g);
    A.el('circle', { cx: x - 3, cy: y - 0.5, r: 1.1, 'class': 'cv-ojo' }, g);
    A.el('circle', { cx: x + 3, cy: y - 0.5, r: 1.1, 'class': 'cv-ojo' }, g);
    A.el('ellipse', { cx: x, cy: y + 4, rx: 1.8, ry: 2.2, 'class': 'cv-boca' }, g);
    /* la voz: tres arcos que se abren desde la boca */
    P.voz = A.el('g', { 'data-voz': '' }, g);
    [3, 6, 9].forEach(function (r) {
      var vx = x + 10, vy = y + 4;
      A.el('path', { d: 'M' + (vx + r * 0.7) + ' ' + (vy - r) + ' Q' + (vx + r * 1.5) + ' ' + vy + ' ' + (vx + r * 0.7) + ' ' + (vy + r), 'class': 'cv-voz' }, P.voz);
    });
    return g;
  }

  /* La marca en el margen: ✗ con dos rayas, ✓ con una */
  function marcas(A, padre, y) {
    var cx = 18, cy = y - 4;
    var mal = A.el('path', { d: 'M' + (cx - 4) + ' ' + (cy - 4) + ' L' + (cx + 4) + ' ' + (cy + 4) + ' M' + (cx + 4) + ' ' + (cy - 4) + ' L' + (cx - 4) + ' ' + (cy + 4),
      'class': 'cv-mal', 'data-marca': 'mal' }, padre);
    var bien = A.el('path', { d: 'M' + (cx - 5) + ' ' + cy + ' L' + (cx - 1.5) + ' ' + (cy + 4) + ' L' + (cx + 5) + ' ' + (cy - 5),
      'class': 'cv-bien', 'data-marca': 'bien' }, padre);
    return { mal: mal, bien: bien };
  }

  function construir(svg, A) {
    A.el('rect', { x: 0, y: 0, width: ANCHO, height: ALTO, 'class': 'am-fondo' }, svg);

    /* ── la confianza ── */
    A.el('rect', { x: BANDA.x, y: BANDA.y, width: BANDA.ancho, height: BANDA.alto, rx: 10, 'class': 'cv-banda', 'data-banda': '' }, svg);
    texto(A, svg, 52, 21, 'am-rotulo', 10, 'start', '🤝 Para hablar en confianza').setAttribute('data-rotulo', 'confianza');
    brayan(A, svg);

    /* ── el cuaderno ── */
    A.el('rect', { x: PAPEL.x, y: PAPEL.y, width: PAPEL.ancho, height: PAPEL.alto, rx: 4, 'class': 'cv-papel', 'data-papel': '' }, svg);
    FILAS.forEach(function (y) { A.el('path', { d: 'M' + (PAPEL.x + 4) + ' ' + (y + 4) + ' L' + (PAPEL.x + PAPEL.ancho - 4) + ' ' + (y + 4), 'class': 'cv-renglon' }, svg); });
    A.el('path', { d: 'M' + MARGEN + ' ' + (PAPEL.y + 2) + ' L' + MARGEN + ' ' + (PAPEL.y + PAPEL.alto - 2), 'class': 'cv-margen' }, svg);
    texto(A, svg, PAPEL.x + PAPEL.ancho - 6, PAPEL.y + 14, 'cv-nota', 9.5, 'end', 'cuaderno de Brayan').setAttribute('data-rotulo', 'papel');

    /* ── cada renglón: su marca, cómo queda en lengua estándar, lo que oyó
       el director y, en los dos últimos, la marca de «esto lo cambias tú» ── */
    ESTANDAR.forEach(function (e, k) {
      var y = FILAS[k];
      var fila = A.el('g', { 'data-fila': k }, svg);
      var m = marcas(A, fila, y);
      var queda = A.el('g', { 'data-estandar': k }, fila);
      var w = ancho(e.t + e.cola);
      texto(A, queda, X0, y, 'cv-letra', TAM, 'start', e.t + e.cola, true).setAttribute('data-pieza', 'estandar');
      var f = { fila: fila, mal: m.mal, bien: m.bien, queda: queda };
      if (DICHO[k]) {
        f.nota = texto(A, fila, XNOTA, y, 'cv-nota', 9.5, 'end', DICHO[k].oyo);
        f.nota.setAttribute('data-oyo', k);
      }
      if (e.tuyo) {
        /* Rodea el renglón entero, con su signo: partida antes del «?», la
           raya lo pisaba. Y acaba ANTES del renglón del cuaderno (y + 4),
           como los recortes. */
        f.hueco = A.el('rect', { x: X0 - PAD, y: y - 11, width: w + 2 * PAD, height: 14, rx: 3, 'class': 'cv-hueco', 'data-hueco': k }, fila);
        f.tuyo = texto(A, fila, XNOTA, y, 'cv-nota', 9.5, 'end', e.tuyo);
        f.tuyo.setAttribute('data-tuyo', k);
      }
      P.filas.push(f);
    });

    /* ── lo que dijo: tres recortes de papel. Nacen cada uno en su renglón;
       al principio van seguidos en el primero, como una sola frase, y al
       final suben a la confianza. Van al final del dibujo para pasar por
       encima de todo mientras viajan. ── */
    var xSeguido = X0, xArriba = ARRIBA.x;
    DICHO.forEach(function (p, k) {
      var y = FILAS[k], w = ancho(p.t);
      var vuela = A.el('g', { 'data-recorte': k }, svg);
      A.el('rect', { x: X0 - PAD, y: y - 11, width: w + 2 * PAD, height: 14, rx: 3, 'class': 'cv-recorte' }, vuela);
      var borde = A.el('rect', { x: X0 - PAD, y: y - 11, width: w + 2 * PAD, height: 14, rx: 3, 'class': 'cv-corte', 'data-corte': '' }, vuela);
      texto(A, vuela, X0, y, 'cv-letra', TAM, 'start', p.t, true).setAttribute('data-pieza', 'dicho');
      P.piezas.push({
        vuela: vuela, borde: borde,
        seguido: [xSeguido - X0, FILAS[0] - y],
        sube: [xArriba + PAD - X0, ARRIBA.y - y]
      });
      xSeguido += w + ESPACIO;
      xArriba += w + 2 * PAD + AIRE;
    });
  }

  /* ── los estados ───────────────────────────────────────────── */
  function deGolpe(A, piezas, hazlo) {
    piezas.forEach(function (p) { p.classList.add('am-quieto'); });
    hazlo();
    A.asentar();
    piezas.forEach(function (p) { p.classList.remove('am-quieto'); });
  }
  function todo() {
    var l = [P.voz];
    P.piezas.forEach(function (p) { l.push(p.vuela, p.borde); });
    P.filas.forEach(function (f) { l.push(f.mal, f.bien, f.queda); if (f.nota) l.push(f.nota); if (f.hueco) l.push(f.hueco, f.tuyo); });
    return l;
  }

  /* El estado al TERMINAR cada paso: si la frase ya está partida en sus
     pedazos, cuántos renglones quedaron en lengua estándar, y si ya se
     marca lo que el alumno cambia para practicar. */
  var ESTADOS = [
    { partido: false, hechos: 0, practica: false },
    { partido: true, hechos: 0, practica: false },
    { partido: true, hechos: 1, practica: false },
    { partido: true, hechos: 2, practica: false },
    { partido: true, hechos: 3, practica: false },
    { partido: true, hechos: 4, practica: false },
    { partido: true, hechos: 4, practica: true }
  ];

  function ponPieza(A, k, donde, d) {
    var p = P.piezas[k];
    var a = donde === 'arriba' ? p.sube : donde === 'seguido' ? p.seguido : [0, 0];
    A.mover(p.vuela, a[0], a[1], 0, 1, d);
  }
  function base(A, s) {
    deGolpe(A, todo(), function () {
      P.piezas.forEach(function (p, k) {
        ponPieza(A, k, k < s.hechos ? 'arriba' : s.partido ? 'renglon' : 'seguido', 0);
        A.ver(p.borde, s.partido, 0);
      });
      P.filas.forEach(function (f, k) {
        var pendiente = k < DICHO.length && k >= s.hechos && (s.partido || k === 0);
        A.ver(f.mal, pendiente, 0);
        A.ver(f.bien, k < s.hechos, 0);
        A.ver(f.queda, k < s.hechos, 0);
        if (f.nota) A.ver(f.nota, s.partido && k >= s.hechos, 0);
        if (f.hueco) { A.ver(f.hueco, s.practica, 0); A.ver(f.tuyo, s.practica, 0); }
      });
      A.ver(P.voz, s.practica, 0);
    });
  }

  function pintar(n, antes, A) {
    /* Los pasos que cuentan algo se cuentan cada vez que se ENTRA en ellos,
       también volviendo con «Atrás»; el 0 se pinta siempre. */
    if (n >= 1 && n === antes) return;
    if (n === 0) { base(A, ESTADOS[0]); return; }
    if (n === 1) {
      /* la frase se parte: cada pedazo baja a su renglón, y a su lado sale
         lo que oyó el director */
      base(A, ESTADOS[0]);
      P.piezas.forEach(function (p, k) {
        var d = k * T1.paso, f = P.filas[k];
        ponPieza(A, k, 'renglon', T1.baja + d);
        A.ver(p.borde, true, T1.corte + d);
        A.ver(f.mal, true, T1.mal + d);
        A.ver(f.nota, true, T1.nota + d);
      });
      return;
    }
    if (n >= 2 && n <= 4) {
      /* el pedazo k sube a la confianza y su renglón queda en lengua estándar */
      var k = n - 2, f = P.filas[k];
      base(A, ESTADOS[n - 1]);
      ponPieza(A, k, 'arriba', T2.sube);
      A.ver(f.nota, false, T2.nota);
      A.ver(f.queda, true, T2.queda);
      A.ver(f.mal, false, T2.mal);
      A.ver(f.bien, true, T2.bien);
      return;
    }
    if (n === 5) {
      /* lo que la primera vez ni dijo: no reemplaza nada, se añade */
      var u = P.filas[ESTANDAR.length - 1];
      base(A, ESTADOS[4]);
      A.ver(u.queda, true, T5.queda);
      A.ver(u.bien, true, T5.bien);
      return;
    }
    base(A, ESTADOS[5]);
    var i = 0;
    P.filas.forEach(function (fl) {
      if (!fl.hueco) return;
      A.ver(fl.hueco, true, T6.hueco + i * T6.paso);
      A.ver(fl.tuyo, true, T6.nota + i * T6.paso);
      i++;
    });
    A.ver(P.voz, true, T6.voz);
  }

  var D0 = DICHO[0].t.replace(/[,.]/g, ''), D1 = DICHO[1].t, D2 = DICHO[2].t.replace(/[,.]/g, '');
  var MAYUS = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); };
  var FRASES = [
    'Así lo dijo Brayan en la dirección, y después lo apuntó en su cuaderno. El director no supo qué papel quería. Antes de tocar, piensa: ¿en qué tropezó?',
    'Así lo oyó el director: nadie lo saludó, «' + D1 + '» le sonó a orden y no supo cuál papel. Son tres tropiezos en una sola frase.',
    '«' + D0 + '» no está mal dicho: se queda arriba, para hablar en confianza. En la dirección hacen falta los buenos días, y al director se le llama por su cargo.',
    '«' + MAYUS(D1) + '» también sube. Con «' + ESTANDAR[1].t + '…?», Brayan pide lo mismo y ya no suena a orden.',
    '«' + MAYUS(D2) + '» solo lo entiende quien ya sabe cuál es. «' + MAYUS(ESTANDAR[2].t) + '» lo entiende cualquiera, en la dirección y en todo el país.',
    'Faltaba algo que la primera vez ni dijo: para qué la necesita. Así queda en lengua estándar: saluda, pide con amabilidad, nombra lo que necesita y dice para qué.',
    'Lee el cuaderno en voz alta, despacio. Ahora cambia lo marcado y pide otra cosa que necesites. Lo de arriba sigue siendo tuyo: es para la confianza.'
  ];
  var BOTONES = ['👂 Escucharlo', '👋 Saludar', '🙏 Pedirlo bien', '📄 Decir cuál papel', '🎯 Decir para qué', '🗣️ Practicarlo', '↺ Empezar otra vez'];
  var MARCADOR = [
    [String(PALABRAS_DICHAS), 'palabras dijo Brayan, y se quedó sin su papel'],
    [String(DICHO.length), 'tropiezos oyó el director en una sola frase'],
    [String(DICHO.length - 1), 'tropiezos quedan en el cuaderno'],
    [String(DICHO.length - 2), 'tropiezo queda en el cuaderno'],
    [String(DICHO.length - 3), 'tropiezos: ya se entiende qué pide'],
    [String(ESTANDAR.length), 'partes tiene ahora su petición'],
    [String(TUYAS), 'partes cambias tú: qué pides y para qué']
  ];

  AnimacionMision.montar('#amPeticion', {
    vista: [ANCHO, ALTO],
    describe: 'Arriba, lo que sirve para hablar en confianza, con Brayan; abajo, su cuaderno. Lo que dijo en la dirección se parte en tres pedazos. Cada pedazo se recorta y sube a la confianza, y en su renglón queda cómo se dice en lengua estándar. Al final se marca lo que tú cambias para pedir otra cosa.',
    pasos: ESTADOS.length,
    construir: construir,
    pintar: pintar,
    texto: function (n) { return FRASES[n]; },
    boton: function (n) { return BOTONES[n]; },
    atajo: function () { return null; },
    marcador: function (n) { return { cifra: MARCADOR[n][0], palabras: MARCADOR[n][1] }; }
  });
})();
