/* ============================================================
   La Célula · Widgets ilustrados
   ------------------------------------------------------------
   Tres tarjetas nuevas en Widgets, aprobadas en el boceto
   (_dev/boceto-widgets-la-celula.html):

   · «Sigue el camino» reemplaza a Ordena. Usa el motor compartido
     (js/motor-interactivo.js); aquí solo van los dibujos. Los pasos
     se LEEN de routeSets (js/contenido.js), no se copian. Paga lo
     mismo que checkRoute: 4 XP con la llave 'route_' + número.
   · «Arma la célula» reemplaza a Empareja (neuroPairs). Tocas un
     organelo y luego el lugar de su función. 3 XP con 'neuro_' + i.
   · «¿Animal o vegetal?» reemplaza a «¿En qué célula se encuentra?»
     (enfermedadData). 3 XP con 'enfer_' + i.

   Las dos últimas no caben en el motor de rutas (no hay camino que
   seguir): son un hermano pequeño con las mismas piezas de pantalla
   (mi-cab, mi-chip, mi-btn) y las mismas reglas.

   ⚠️ Los puntos. Cada llave es LA MISMA que usaba la tarjeta vieja y
   se anota en xpTracker.wgt ANTES de pts(): estrella-ganada.js guarda
   xpTracker justo después de cada pts(), así que quien ya ganó un
   ítem con la tarjeta vieja no lo cobra otra vez, y recargar tampoco.
   Como en Empareja y en «¿En qué célula?», solo paga el acierto al
   primer intento; si fallas, en la siguiente vuelta lo puedes ganar.

   Respaldo. Las tarjetas viejas siguen en la página, escondidas. Cada
   tarjeta nueva se monta sola y por su cuenta: si el motor no carga, si
   falta xpTracker o si los datos cambian sin su dibujo (un paso o un
   organelo de más), esa tarjeta se esconde y vuelve la vieja.

   La misión no carga metas-i18n.js; los textos fijos de aquí tienen su
   inglés allí igual, para el día que la misión sea bilingüe.
   ============================================================ */
(function () {
  'use strict';

  /* Los datos de la misión con su nombre de hoy o con el nuevo
     (verifica-motor-arranque.js prueba los dos). */
  function lista(v) { return Array.isArray(v) ? v : null; }
  function rutasDatos() { return lista(typeof ordenaData !== 'undefined' ? ordenaData : typeof routeSets !== 'undefined' ? routeSets : null); }
  function paresDatos() { return lista(typeof emparejaData !== 'undefined' ? emparejaData : typeof neuroPairs !== 'undefined' ? neuroPairs : null); }
  function itemsDatos() { return lista(typeof situacionData !== 'undefined' ? situacionData : typeof enfermedadData !== 'undefined' ? enfermedadData : null); }
  function term(d) { return d.term != null ? d.term : d.trans != null ? d.trans : d.disease; }
  function resp(d) { return d.resp != null ? d.resp : d.func != null ? d.func : d.characteristic; }

  /* ════════════════ Piezas de dibujo (las mismas formas de las láminas) ════════════════ */
  /* Mitocondria: frijol acostado, con crestas. Nunca una salchicha parada. */
  function mito(x, y, s, rot) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + (s || 1) + ')">' +
      '<path d="M-14 -1C-14 -8 -7 -10 -2 -7C2 -5 4 -5 7 -7C11 -9 15 -5 15 0C15 7 8 10 0 10C-8 10 -14 6 -14 -1Z" fill="#fdba8c" stroke="#c2410c" stroke-width="1.4"/>' +
      '<path d="M-9 2l3 -5l3 5l3 -5l3 5l3 -5l3 5" fill="none" stroke="#c2410c" stroke-width="1.2" stroke-linejoin="round"/></g>';
  }
  function cloro(x, y, s, rot) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ') scale(' + (s || 1) + ')">' +
      '<ellipse rx="14" ry="8" fill="#4ade80" stroke="#166534" stroke-width="1.4"/>' +
      '<path d="M-6 -4.5v9M-2 -5v10M2 -5v10M6 -4.5v9" stroke="#166534" stroke-width="1.6"/></g>';
  }
  function nucleo(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#c4b5fd" stroke="#5b21b6" stroke-width="1.6"/>' +
      '<path d="M' + (x - r * .55) + ' ' + y + 'c' + (r * .15) + ' ' + (-r * .4) + ' ' + (r * .5) + ' ' + (-r * .3) + ' ' + (r * .45) + ' ' + (r * .05) + 'c' + (-r * .05) + ' ' + (r * .35) + ' ' + (r * .3) + ' ' + (r * .45) + ' ' + (r * .45) + ' ' + (r * .1) + 'c' + (r * .15) + ' ' + (-r * .35) + ' ' + (r * .5) + ' ' + (-r * .25) + ' ' + (r * .45) + ' ' + (r * .15) + '" fill="none" stroke="#5b21b6" stroke-width="1.8" stroke-linecap="round"/>';
  }
  function ribos(lista, r) {
    return '<g fill="#1e3a5f">' + lista.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (r || 2.2) + '"/>'; }).join('') + '</g>';
  }
  function centriolo(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')" fill="#fde68a" stroke="#a16207" stroke-width="1.2">' +
      '<rect x="-9" y="-3.5" width="14" height="7" rx="2"/><rect x="2" y="-10" width="7" height="14" rx="2"/>' +
      '<path d="M-5 -3.5v7M-1 -3.5v7M2 -6h7M2 -2h7" stroke="#a16207" fill="none" stroke-width=".9"/></g>';
  }
  function celulaVegetal(x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#d6b77a" stroke="#7c5a2a" stroke-width="1.6"/>' +
      '<rect x="' + (x + 7) + '" y="' + (y + 7) + '" width="' + (w - 14) + '" height="' + (h - 14) + '" rx="4" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.8"/>';
  }
  /* Contorno de la célula animal: irregular, nunca dos lóbulos iguales
     (como en la lámina de la misión). */
  function contornoAnimal(x, y, s) {
    var d = 'M78 56C98 52 122 60 134 78C146 96 140 112 144 130C148 152 132 176 108 184C88 192 72 186 56 190C36 194 20 176 20 154C20 136 28 126 24 108C20 86 34 64 54 60C62 58 70 57 78 56Z';
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="' + d + '" fill="#ccfbf1" stroke="#0f766e" stroke-width="' + (2.4 / s) + '"/>';
  }

  /* ════════════════ «Sigue el camino»: un dibujo por ruta ════════════════
     En el orden de routeSets. Como en Sistema Nervioso, `est` dice para
     cada paso dónde está la parte (p), el tamaño de su brillo (r), dónde
     va su nombre (b) y cuánto ancho tiene el nombre (w). El dibujo no
     lleva letras: los nombres los pone el motor desde routeSets. */
  var CAMINO = '#0f766e';
  function flecha(d, w) { return '<path d="' + d + '" stroke="' + CAMINO + '" stroke-width="' + (w || 4) + '" fill="none" stroke-linecap="round" stroke-dasharray="1 9"/>'; }

  /* La planta entera y su parte de arriba se dibujan con las mismas hojas. */
  function hojaPar(x, y, l) {
    return '<path d="M' + x + ' ' + y + 'q' + (-l * .5) + ' ' + (-l * .45) + ' ' + (-l) + ' ' + (-l * .1) + 'q' + (l * .5) + ' ' + (l * .4) + ' ' + l + ' ' + (l * .1) + 'Z" fill="#4ade80" stroke="#166534" stroke-width="1.6"/>' +
      '<path d="M' + x + ' ' + y + 'q' + (l * .5) + ' ' + (-l * .45) + ' ' + l + ' ' + (-l * .1) + 'q' + (-l * .5) + ' ' + (l * .4) + ' ' + (-l) + ' ' + (l * .1) + 'Z" fill="#4ade80" stroke="#166534" stroke-width="1.6"/>';
  }
  function tejido(x0, y0) {
    var s = '';
    for (var f = 0; f < 3; f++) for (var c = 0; c < 4; c++)
      s += '<rect x="' + (x0 + c * 15) + '" y="' + (y0 + f * 12) + '" width="15" height="12" rx="2" fill="#bbf7d0" stroke="#7c5a2a" stroke-width="1.4"/><circle cx="' + (x0 + c * 15 + 5) + '" cy="' + (y0 + f * 12 + 6) + '" r="2.2" fill="#8b5cf6"/>';
    return s;
  }

  var DIBUJOS = [
    /* 1 · Niveles de organización, con una planta: de una célula a la planta entera. */
    {
      alto: 340,
      arte:
        '<g data-est="0"><rect x="26" y="281" width="30" height="22" rx="3" fill="#ccfbf1" stroke="#7c5a2a" stroke-width="2"/><circle cx="35" cy="292" r="4" fill="#8b5cf6"/>' + cloro(48, 288, .35) + '</g>' +
        flecha('M60 284C72 278 84 272 96 266').replace('<path ', '<path data-tramo="0" ') +
        '<g data-est="1">' + tejido(100, 234) + '</g>' +
        flecha('M160 236C164 220 168 204 172 192').replace('<path ', '<path data-tramo="1" ') +
        '<g data-est="2"><path d="M168 184C182 152 214 140 236 146C228 170 200 190 168 184Z" fill="#4ade80" stroke="#166534" stroke-width="2"/><path d="M170 182C190 170 210 158 234 147M190 171l-2 -12M206 162l-1 -12M200 166l10 4M216 157l10 3" stroke="#166534" stroke-width="1.4" fill="none"/></g>' +
        flecha('M232 138C240 126 248 114 256 106').replace('<path ', '<path data-tramo="2" ') +
        '<g data-est="3"><path d="M272 150V62" stroke="#166534" stroke-width="4" stroke-linecap="round"/>' + hojaPar(272, 132, 26) + hojaPar(272, 104, 22) + hojaPar(272, 78, 17) + '</g>' +
        flecha('M246 72C206 52 160 60 124 86').replace('<path ', '<path data-tramo="3" ') +
        '<g data-est="4"><path d="M14 176H128" stroke="#a16207" stroke-width="3" stroke-linecap="round"/>' +
          '<path d="M70 176l-14 18M70 176l2 20M70 176l16 16M60 186l-10 2M80 186l8 6" stroke="#a16207" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
          '<path d="M70 176V46" stroke="#166534" stroke-width="4" stroke-linecap="round"/>' + hojaPar(70, 152, 30) + hojaPar(70, 118, 26) + hojaPar(70, 86, 20) +
          '<g fill="#f9a8d4" stroke="#be185d" stroke-width="1.4"><circle cx="70" cy="34" r="7"/><circle cx="80" cy="40" r="7"/><circle cx="60" cy="40" r="7"/><circle cx="76" cy="50" r="7"/><circle cx="64" cy="50" r="7"/></g><circle cx="70" cy="43" r="5" fill="#facc15" stroke="#a16207"/></g>',
      tramos: [{}, {}, {}, {}],
      est: [{ p: [41, 292], r: 26, b: [16, 326], w: 90 }, { p: [130, 252], r: 38, b: [168, 288], w: 90 }, { p: [202, 166], r: 40, b: [214, 206], w: 110 },
        { p: [272, 104], r: 54, b: [196, 22], w: 120 }, { p: [70, 110], r: 72, b: [14, 214], w: 100 }]
    },
    /* 2 · La fotosíntesis: el sol, lo que entra a la hoja, el cloroplasto,
       el alimento y el oxígeno que sale. */
    {
      alto: 340,
      arte:
        '<path d="M58 190C96 118 214 92 318 150C250 240 128 262 58 190Z" fill="#dcfce7" stroke="#166534" stroke-width="2.5"/><path d="M58 190C150 176 230 166 318 150" stroke="#86efac" stroke-width="3" fill="none"/>' +
        '<g data-est="0"><circle cx="44" cy="46" r="20" fill="#facc15" stroke="#ca8a04" stroke-width="2"/><path d="M44 14v-8M44 78v8M12 46h-8M76 46h8M21 23l-6 -6M67 69l6 6M21 69l-6 6M67 23l6 -6" stroke="#ca8a04" stroke-width="3" stroke-linecap="round"/></g>' +
        '<path data-tramo="0" d="M60 64C70 90 66 120 50 150" stroke="#ca8a04" stroke-width="3" stroke-dasharray="6 5" fill="none" stroke-linecap="round"/>' +
        '<g data-est="1"><path d="M30 168c-6 9 -9 14 -9 18a9 9 0 0 0 18 0c0 -4 -3 -9 -9 -18z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/>' +
          '<g fill="#e2e8f0" stroke="#475569" stroke-width="1.4"><circle cx="34" cy="214" r="9"/><circle cx="54" cy="224" r="7"/></g><text x="26" y="218" style="font-size:9px;stroke-width:0">CO₂</text></g>' +
        '<path data-tramo="1" d="M62 204C96 204 120 196 150 190" stroke="#166534" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="1 8"/>' +
        '<g data-est="2">' + cloro(186, 180, 2.6) + '</g>' +
        '<path data-tramo="2" d="M226 192C262 206 288 224 298 242" stroke="#166534" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="1 8"/>' +
        '<g data-est="3"><path d="M292 254l14 -8l14 8v16l-14 8l-14 -8z" fill="#fde68a" stroke="#a16207" stroke-width="2"/><path d="M300 262h12" stroke="#a16207" stroke-width="2"/></g>' +
        '<path data-tramo="3" d="M232 170C290 160 322 140 314 116" stroke="#166534" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="1 8"/>' +
        '<g data-est="4"><g fill="#e0f2fe" stroke="#0369a1" stroke-width="1.6"><circle cx="318" cy="98" r="11"/><circle cx="334" cy="74" r="8"/><circle cx="322" cy="54" r="6"/></g><text x="310" y="102" style="font-size:10px;stroke-width:0">O₂</text></g>',
      tramos: [{ tipo: 'onda' }, { tipo: 'moleculas' }, { tipo: 'moleculas' }, { tipo: 'moleculas' }],
      est: [{ p: [44, 46], r: 40, b: [92, 22], w: 150 }, { p: [38, 200], r: 36, b: [14, 262], w: 92 }, { p: [186, 180], r: 46, b: [118, 238], w: 150 },
        { p: [306, 262], r: 30, b: [176, 300], w: 140 }, { p: [324, 78], r: 40, b: [200, 64], w: 90 }]
    },
    /* 3 · La mitosis: cinco células en fila, de arriba abajo. */
    {
      alto: 470,
      arte: (function () {
        var Y = [50, 142, 234, 326, 418], s = '', i;
        function cel(x, y, rx, ry) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (rx || 32) + '" ry="' + (ry || 30) + '" fill="#ccfbf1" stroke="#0f766e" stroke-width="2.2"/>'; }
        function cromo(x, y, rot, c) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ')" stroke="' + (c || '#7c3aed') + '" stroke-width="3.2" stroke-linecap="round"><path d="M-4 -7L4 7M4 -7L-4 7"/></g>'; }
        function huso(x1, x2, y) { return '<path d="M' + x1 + ' ' + y + 'Q' + ((x1 + x2) / 2) + ' ' + (y - 24) + ' ' + x2 + ' ' + y + 'M' + x1 + ' ' + y + 'Q' + ((x1 + x2) / 2) + ' ' + (y + 24) + ' ' + x2 + ' ' + y + 'M' + x1 + ' ' + y + 'H' + x2 + '" stroke="#94a3b8" stroke-width="1.2" fill="none"/>'; }
        s += '<g data-est="0">' + cel(64, Y[0]) + nucleo(64, Y[0], 15) + '</g>';
        s += '<g data-est="1">' + cel(84, Y[1]) + '<circle cx="84" cy="' + Y[1] + '" r="17" fill="none" stroke="#5b21b6" stroke-width="1.4" stroke-dasharray="4 4"/>' + cromo(76, Y[1] - 6, 20) + cromo(92, Y[1] - 2, -30) + cromo(82, Y[1] + 9, 70) + '</g>';
        s += '<g data-est="2">' + cel(64, Y[2]) + huso(38, 90, Y[2]) + cromo(64, Y[2] - 14) + cromo(64, Y[2]) + cromo(64, Y[2] + 14) + '</g>';
        s += '<g data-est="3">' + cel(84, Y[3], 40, 27) + huso(48, 120, Y[3]) + '<g stroke="#7c3aed" stroke-width="3.2" stroke-linecap="round" fill="none"><path d="M70 ' + (Y[3] - 14) + 'l-8 4l8 4M70 ' + (Y[3] - 2) + 'l-8 4l8 4M98 ' + (Y[3] - 14) + 'l8 4l-8 4M98 ' + (Y[3] - 2) + 'l8 4l-8 4"/></g></g>';
        s += '<g data-est="4"><path d="M64 ' + (Y[4] - 26) + 'C40 ' + (Y[4] - 28) + ' 24 ' + (Y[4] - 14) + ' 24 ' + Y[4] + 'C24 ' + (Y[4] + 14) + ' 40 ' + (Y[4] + 28) + ' 64 ' + (Y[4] + 26) + 'C88 ' + (Y[4] + 28) + ' 104 ' + (Y[4] + 14) + ' 104 ' + Y[4] + 'C104 ' + (Y[4] - 14) + ' 88 ' + (Y[4] - 28) + ' 64 ' + (Y[4] - 26) + 'Z" fill="#ccfbf1" stroke="#0f766e" stroke-width="2.2"/><path d="M64 ' + (Y[4] - 26) + 'V' + (Y[4] + 26) + '" stroke="#0f766e" stroke-width="2.2"/>' + nucleo(44, Y[4], 10) + nucleo(84, Y[4], 10) + '</g>';
        for (i = 0; i < 4; i++) s += flecha('M' + (i % 2 ? 80 : 68) + ' ' + (Y[i] + 34) + 'C' + (i % 2 ? 80 : 68) + ' ' + (Y[i] + 50) + ' ' + (i % 2 ? 68 : 80) + ' ' + (Y[i] + 42) + ' ' + (i % 2 ? 68 : 80) + ' ' + (Y[i + 1] - 34)).replace('<path ', '<path data-tramo="' + i + '" ');
        return s;
      })(),
      tramos: [{}, {}, {}, {}],
      est: [{ p: [64, 50], r: 40, b: [136, 40], w: 206 }, { p: [84, 142], r: 40, b: [136, 132], w: 206 }, { p: [64, 234], r: 40, b: [136, 224], w: 206 },
        { p: [84, 326], r: 46, b: [146, 316], w: 196 }, { p: [64, 418], r: 46, b: [136, 408], w: 206 }]
    },
    /* 4 · La fábrica de proteínas, dentro de una célula: del núcleo a la membrana. */
    {
      alto: 350, guias: true,
      arte:
        '<g data-est="4"><path d="M330 20C352 60 352 260 330 300" stroke="#0f766e" stroke-width="7" fill="none"/><path d="M330 20C352 60 352 260 330 300" stroke="#ccfbf1" stroke-width="2" fill="none"/>' +
          '<path d="M336 156a10 10 0 0 1 14 -8" stroke="#0f766e" stroke-width="3" fill="none"/><circle cx="352" cy="160" r="5" fill="#f472b6" stroke="#be185d"/></g>' +
        '<g data-est="0"><path d="M0 70C56 70 92 110 92 160C92 210 56 250 0 250Z" fill="#c4b5fd" stroke="#5b21b6" stroke-width="2.5"/>' +
          '<path d="M12 130c8 -12 20 -6 18 4c-2 10 10 14 16 4c6 -10 18 -4 14 8c-4 10 -16 10 -14 20c2 8 14 8 18 0" fill="none" stroke="#5b21b6" stroke-width="2" stroke-linecap="round"/>' +
          '<g fill="#ecfeff"><circle cx="86" cy="132" r="3"/><circle cx="91" cy="160" r="3"/><circle cx="86" cy="188" r="3"/></g></g>' +
        '<path data-tramo="0" d="M92 160C104 150 112 142 124 140" stroke="#7c3aed" stroke-width="2.5" fill="none" stroke-dasharray="3 4"/>' +
        '<g data-est="1">' + ribos([[128, 140], [136, 132], [134, 148]], 3.4) + '</g>' +
        '<path data-tramo="1" d="M134 140C140 150 140 162 146 170" stroke="#be185d" stroke-width="2.5" fill="none" stroke-dasharray="1 6" stroke-linecap="round"/>' +
        '<g data-est="2"><path d="M112 96C150 92 156 110 128 116C112 120 116 130 150 128C176 126 170 146 140 148C112 150 116 168 152 166C184 164 178 188 140 192C114 196 118 214 160 210" fill="none" stroke="#0891b2" stroke-width="7" stroke-linecap="round"/>' +
          ribos([[118, 92], [132, 90], [146, 92], [152, 104], [160, 126], [168, 134], [126, 150], [160, 162], [174, 176], [130, 196]], 2) + '</g>' +
        '<path data-tramo="2" d="M162 210C186 214 200 196 214 180" stroke="#be185d" stroke-width="2.5" fill="none" stroke-dasharray="1 6" stroke-linecap="round"/>' +
        '<g data-est="3"><g fill="none" stroke="#d97706" stroke-linecap="round"><path d="M220 120C244 132 244 188 220 200" stroke-width="7"/><path d="M234 116C258 130 258 190 234 204" stroke-width="7"/><path d="M248 114C272 130 272 190 248 206" stroke-width="7"/></g>' +
          '<g fill="#fde68a" stroke="#d97706" stroke-width="1.4"><circle cx="276" cy="118" r="5"/><circle cx="280" cy="200" r="5"/></g></g>' +
        '<path data-tramo="3" d="M276 160C292 160 308 160 330 160" stroke="#be185d" stroke-width="2.5" fill="none" stroke-dasharray="1 6" stroke-linecap="round"/>' +
        mito(196, 268, 1, 0),
      tramos: [{ tipo: 'moleculas' }, { tipo: 'moleculas' }, { tipo: 'moleculas' }, { tipo: 'moleculas' }],
      est: [{ p: [46, 160], r: 54, b: [14, 304], w: 120 }, { p: [132, 140], r: 22, b: [96, 30], w: 110 }, { p: [146, 152], r: 50, b: [176, 304], w: 150 },
        { p: [244, 160], r: 48, b: [214, 242], w: 120 }, { p: [338, 160], r: 30, b: [236, 30], w: 76 }]
    }
  ];

  /* Lo que dice «Sigue el camino». Una pista por ruta, en el orden de
     routeSets; ninguna dice lo que pregunta el examen. */
  var PISTAS = [
    'Empieza por la pieza más chiquita del dibujo.',
    'Mira hacia arriba: ¿qué llega primero a la hoja?',
    'Busca la célula que todavía se ve tranquila.',
    'Empieza donde está guardada la receta.'
  ];
  var TEXTOS_CAMINO = {
    titulo: '🧭 Sigue el camino',
    ayuda: [
      'Mira el dibujo. Elige abajo el paso que sigue.',
      'Si aciertas, ese paso se enciende.',
      'Si fallas, no pierdes nada. Prueba otra vez.',
      'Con teclado: Tab para moverte y Enter para elegir.'
    ],
    rutaDe: 'Camino {n} de {t}',
    primera: '¿Por dónde empieza? Elige abajo.',
    sigue: '¡Bien! ¿Qué paso sigue?',
    falta1: '¡Bien! ¿Cuál es el último?',
    pistaSigue: 'No es ese. Sigue los puntos del camino.',
    entregado: '¡Camino completo!',
    mira: 'Mira el camino otra vez.',
    siguiente: 'Siguiente camino ▶',
    verOtraVez: '↻ Ver el camino otra vez'
  };

  function datosCamino() {
    var rs = rutasDatos();
    if (!rs || rs.length !== DIBUJOS.length) throw new Error('routeSets no cuadra con los dibujos');
    return {
      seccion: 's-widgets',
      /* Lo mismo que pagaba checkRoute, con la misma llave: 4 por ruta. */
      puntos: 4,
      logro: 'widgets_master',
      prefijoClave: 'route_',
      /* En La Célula no hay nervio: sin «Sin mielina / Con mielina». */
      ajustes: ['velocidad'],
      textos: TEXTOS_CAMINO,
      rutas: rs.map(function (r, i) {
        return { titulo: r.label, pasos: r.steps.slice(), pistaInicio: PISTAS[i], dibujo: DIBUJOS[i] };
      })
    };
  }

  /* ════════════════ El hermano pequeño del motor ════════════════ */
  var NS = 'http://www.w3.org/2000/svg';
  var cuenta = 0;
  /* La hoja va dentro del archivo, como en el motor: un archivo en la
     caché sin señal. Reutiliza las piezas del motor (mi-cab, mi-chip,
     mi-btn…), que ya están puestas porque «Sigue el camino» se monta
     antes; si el motor no cargó, estas tarjetas no se montan. */
  var CSS =
    '.wc-lienzo{margin:6px 0 4px;border:1px solid var(--border,#ddd5ff);border-radius:14px;padding:2px;background:linear-gradient(var(--bg,#f3f0ff),var(--card,#fff))}' +
    '.wc-svg{display:block;width:100%;max-width:560px;height:auto;margin:0 auto}' +
    '.wc-svg text{font-family:Nunito,system-ui,sans-serif;font-weight:800;fill:var(--dark,#1b2838);paint-order:stroke;stroke:var(--card,#fff);stroke-width:4px;stroke-linejoin:round}' +
    '.wc-paso{margin:2px 0 0;font-size:1.1rem;font-weight:800;min-height:1.5em}' +
    '.wc-pista{margin:0;font-size:.95rem;min-height:1.45em}' +
    '.wc-prog{margin:8px 0 0;font-size:.85rem;color:var(--gray,#636e72);font-weight:700}' +
    '.wc-lugar{cursor:pointer;outline:none}' +
    '.wc-hueco{fill:#fff;fill-opacity:.6;stroke:var(--gray,#636e72);stroke-width:2;stroke-dasharray:5 4}' +
    '.wc-elige .wc-lugar:not(.ok) .wc-hueco{stroke:var(--pri,#6c5ce7);stroke-width:3;animation:wc-late 1.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}' +
    '@keyframes wc-late{50%{transform:scale(1.08)}}' +
    '.wc-lugar:focus-visible .wc-hueco,.wc-lugar:focus-visible .wc-marco{stroke:var(--pri,#6c5ce7);stroke-width:3.5;stroke-dasharray:none}' +
    '.wc-marco{fill:transparent;stroke:transparent;stroke-width:2}' +
    '.wc-lugar:hover .wc-marco{stroke:var(--border,#ddd5ff)}' +
    '.wc-svg .wc-func{font-size:13px}' +
    '.wc-lugar.ok .wc-hueco{opacity:0}' +
    '.wc-org{opacity:0;transition:opacity .45s}.wc-lugar.ok .wc-org{opacity:1}' +
    '.wc-svg .wc-nom{font-size:13px;fill:var(--jade,#00b894);opacity:0}.wc-lugar.ok .wc-nom{opacity:1}' +
    '.wc-lugar.tiembla,.wc-opciones button.tiembla{animation:mi-tiembla .32s ease}' +
    '.mi-chip[aria-pressed="true"]{background:var(--pri,#6c5ce7);color:#fff}.mi-chip[aria-pressed="true"]::before{content:"✓ "}' +
    '.wc-nombre{margin:4px 0 0;font-family:Fredoka,Nunito,sans-serif;font-size:1.4rem;text-align:center}' +
    '.wc-opciones{display:grid;grid-template-columns:1fr 1fr;border:2px solid var(--pri,#6c5ce7);border-radius:14px;overflow:hidden;margin-top:6px}' +
    '.wc-opciones button{min-height:52px;padding:8px 10px;border:0;background:var(--card,#fff);color:var(--dark,#1b2838);font:inherit;font-weight:700;font-size:.92rem;line-height:1.25;cursor:pointer}' +
    '.wc-opciones button:nth-child(odd){border-right:2px solid var(--pri,#6c5ce7)}' +
    '.wc-opciones button:nth-child(n+3){border-top:2px solid var(--pri,#6c5ce7)}' +
    '.wc-opciones button.mal{text-decoration:line-through;opacity:.55;cursor:default}.wc-opciones button.mal::before{content:"✗ "}' +
    '.wc-opciones button.bien{background:var(--jade-gl,rgba(0,184,148,.12))}.wc-opciones button.bien::before{content:"✓ "}' +
    '.wc-aro{fill:none;stroke:var(--jade,#00b894);stroke-width:3;opacity:0}.wc-ver .wc-aro{opacity:1}' +
    '.wc-svg .wc-veredicto{font-size:14px;opacity:0}.wc-ver .wc-veredicto{opacity:1}' +
    '.wc-svg .wc-veredicto.si{fill:var(--jade,#00b894)}.wc-svg .wc-veredicto.no{fill:var(--gray,#636e72)}' +
    '@media (max-width:380px){.wc-opciones{grid-template-columns:1fr}.wc-opciones button:nth-child(odd){border-right:0}.wc-opciones button+button{border-top:2px solid var(--pri,#6c5ce7)}}' +
    '@media (prefers-reduced-motion:reduce){.wc-elige .wc-lugar .wc-hueco,.wc-lugar.tiembla,.wc-opciones button.tiembla{animation:none}.wc-org{transition:none}}';

  function ponerCSS() {
    if (window.MetasInteractivo && window.MetasInteractivo.ponerCSS) window.MetasInteractivo.ponerCSS();
    if (document.getElementById('celula-widgets-css')) return;
    var s = document.createElement('style'); s.id = 'celula-widgets-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }
  function h(tag, at, txt) { var e = document.createElement(tag); for (var k in at) e.setAttribute(k, at[k]); if (txt != null) e.textContent = txt; return e; }
  /* El azar de barajar sale de crypto, como pide CLAUDE.md para los ids. */
  function azar(n) { try { var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; } catch (e) { return Date.now() % n; } }
  function barajar(arr) {
    var o = arr.slice(), i, j, t;
    /* Si salen en el orden de los datos, la primera respuesta queda a la vista. */
    do { for (i = o.length - 1; i > 0; i--) { j = azar(i + 1); t = o[i]; o[i] = o[j]; o[j] = t; } }
    while (o.length > 2 && o.every(function (v, k) { return v === arr[k]; }));
    return o;
  }
  function tiembla(e) { e.classList.remove('tiembla'); void e.getBoundingClientRect(); e.classList.add('tiembla'); setTimeout(function () { e.classList.remove('tiembla'); }, 360); }
  function llamar(n, args) { if (typeof window[n] === 'function') try { window[n].apply(null, args); } catch (e) { } }
  /* xpTracker es un `let` de la misión: no cuelga de window. */
  function tracker() {
    try { if (typeof xpTracker !== 'undefined' && xpTracker && xpTracker.wgt instanceof Set) return xpTracker.wgt; } catch (e) { }
    return null;
  }
  /* Anota la llave ANTES de pts(): ver el aviso de arriba. */
  function pagar(clave, n) {
    var w = tracker(); if (!w || w.has(clave)) return false;
    w.add(clave); llamar('pts', [n]); return true;
  }
  /* Oculta (display:none) no se puede medir el texto: se pinta la
     primera vez que la tarjeta se ve, como en el motor. */
  function cuandoSeVea(raiz, fn) {
    if (raiz.getClientRects().length || typeof IntersectionObserver === 'undefined') { fn(); return; }
    /* Con un margen enorme, «se ve» quiere decir «la pestaña está
       abierta», no «está en pantalla»: así quien llega con el lector de
       pantalla o con Tab encuentra la tarjeta ya pintada. */
    var io = new IntersectionObserver(function (e) {
      if (e.some(function (x) { return x.isIntersecting; })) { io.disconnect(); fn(); }
    }, { rootMargin: '100000px' });
    io.observe(raiz);
  }
  function cabecera(raiz, titulo, ayuda) {
    var uid = 'wc' + (++cuenta) + 'a';
    var cab = h('div', { 'class': 'mi-cab' }); cab.appendChild(h('h2', {}, titulo));
    var herr = h('div', { 'class': 'mi-herr' });
    var b = h('button', { type: 'button', 'class': 'mi-ico', 'aria-expanded': 'false', 'aria-controls': uid, 'aria-label': T.ayudaAria, title: T.ayudaAria }, 'ⓘ');
    herr.appendChild(b); cab.appendChild(herr); raiz.appendChild(cab);
    var ul = h('ul', { 'class': 'mi-ayuda', id: uid, hidden: '' });
    ayuda.forEach(function (t) { ul.appendChild(h('li', {}, t)); });
    raiz.appendChild(ul);
    b.addEventListener('click', function () { var a = ul.hidden; ul.hidden = !a; b.setAttribute('aria-expanded', String(a)); });
  }
  /* Parte un texto en renglones que quepan en `max` px, midiendo en el SVG. */
  function renglones(svg, t, max, cls) {
    var m = document.createElementNS(NS, 'text'); m.setAttribute('class', cls || ''); svg.appendChild(m);
    function ancho(s) { m.textContent = s; var w = 0; try { w = m.getComputedTextLength(); } catch (e) { } return w || s.length * 7.4; }
    var ls = [], cur = '';
    t.split(' ').forEach(function (p) { var n = cur ? cur + ' ' + p : p; if (!cur || ancho(n) <= max) cur = n; else { ls.push(cur); cur = p; } });
    if (cur) ls.push(cur); svg.removeChild(m); return ls;
  }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  /* Los textos fijos de las dos tarjetas. Los que llevan {x} se
     completan con el nombre del organelo. */
  var T = {
    ayudaAria: 'Ayuda',
    armaTitulo: '🧩 Arma la célula',
    armaAyuda: [
      'Elige abajo un organelo.',
      'Luego toca el lugar de su función.',
      'Si fallas, no pierdes nada. Prueba otra vez.',
      'Con teclado: Tab para moverte y Enter para elegir.'
    ],
    armaCelula: 'Célula vegetal con cinco lugares vacíos',
    armaChips: 'Organelos para colocar',
    armaLugar: 'Lugar para lo que {x}',
    armaCuenta: '{n} de {t} en su lugar',
    armaElige: 'Elige un organelo abajo.',
    armaDonde: '¿Dónde va {x}? Toca su lugar.',
    armaPrimero: 'Primero elige un organelo abajo.',
    armaOtro: 'Ese lugar es para otro. Lee la función.',
    armaBien: '¡Bien! Elige otro.',
    armaBienXP: '¡Bien! +3 XP. Elige otro.',
    armaLista: '¡Célula completa!',
    armaOtraVez: '↻ Armar otra vez',
    dondeTitulo: '🔍 ¿Animal o vegetal?',
    dondeAyuda: [
      'Mira la estructura en la lupa.',
      'Busca en las dos células si la tienen.',
      'Elige la respuesta abajo.',
      'Si fallas, no pierdes nada. Prueba otra vez.'
    ],
    dondeDibujo: 'Lupa con {x}. Abajo, una célula animal y una vegetal.',
    dondeRespuestas: 'Respuestas',
    dondePregunta: '¿Dónde se encuentra?',
    dondeNo: 'No es esa. Busca la lupa en las dos células.',
    dondeBien: '¡Correcto!',
    dondeBienXP: '¡Correcto! +3 XP',
    dondeSiguiente: 'Siguiente ▶',
    dondeOtraVez: '↻ Empezar otra vez',
    animal: 'Animal', vegetal: 'Vegetal',
    laTiene: '✓ La tiene', noLaTiene: '✗ No la tiene',
    deTotal: '{n} de {t}'
  };
  function f(t, o) { return t.replace(/\{(\w)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }

  /* ════════════════ «Arma la célula» ════════════════
     El nombre de cada par (trans) va en un chip y su función (func) junto
     a su lugar en la célula. Aquí solo va DÓNDE se dibuja cada organelo:
     un organelo de neuroPairs sin lugar aquí deja la tarjeta Empareja. */
  var ORGANELO = {
    'Núcleo': { p: [146, 92], dibujo: nucleo(146, 92, 22), lado: 'izq', ly: 46 },
    'Vacuola': { p: [180, 168], dibujo: '<rect x="152" y="132" width="56" height="74" rx="18" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.6"/>', lado: 'izq', ly: 150 },
    'Ribosoma': { p: [136, 238], dibujo: ribos([[126, 232], [136, 240], [146, 233], [133, 250], [145, 248]], 3), lado: 'izq', ly: 246 },
    'Cloroplasto': { p: [218, 82], dibujo: cloro(218, 82, 1.4, -15), lado: 'der', ly: 60 },
    'Mitocondria': { p: [218, 244], dibujo: mito(218, 244, 1.15, -8), lado: 'der', ly: 222 }
  };

  function validarArma(pares) {
    if (!pares || !pares.length) throw new Error('sin neuroPairs');
    var vistos = {};
    pares.forEach(function (d) {
      var t = term(d);
      if (!ORGANELO[t]) throw new Error('sin lugar para ' + t);
      if (vistos[t]) throw new Error(t + ' repetido');
      if (!resp(d)) throw new Error(t + ' sin función');
      vistos[t] = 1;
    });
  }

  function montarArma(raiz, pares) {
    validarArma(pares);
    if (!tracker()) throw new Error('sin xpTracker');
    ponerCSS();
    raiz.innerHTML = '';
    cabecera(raiz, T.armaTitulo, T.armaAyuda);
    var pProg = h('p', { 'class': 'wc-prog' });
    var pPaso = h('p', { 'class': 'wc-paso', 'aria-live': 'polite' });
    raiz.appendChild(pProg); raiz.appendChild(pPaso);
    var lienzo = h('div', { 'class': 'wc-lienzo' });
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'wc-svg'); svg.setAttribute('viewBox', '0 0 360 300');
    svg.setAttribute('role', 'group'); svg.setAttribute('aria-label', T.armaCelula);
    lienzo.appendChild(svg); raiz.appendChild(lienzo);
    var pPista = h('p', { 'class': 'wc-pista', 'aria-live': 'polite' }); raiz.appendChild(pPista);
    var chips = h('div', { 'class': 'mi-chips', role: 'group', 'aria-label': T.armaChips }); raiz.appendChild(chips);
    var fin = h('div', { 'class': 'mi-fin', hidden: '' });
    var bOtra = h('button', { type: 'button', 'class': 'mi-btn mi-btn-sec' }, T.armaOtraVez);
    fin.appendChild(bOtra); raiz.appendChild(fin);

    var st = { elegido: null, fallo: {}, puestos: 0 };

    function dibujar() {
      st = { elegido: null, fallo: {}, puestos: 0 };
      svg.classList.remove('wc-elige');
      /* Unos ribosomas sueltos de fondo: que no sea una caja vacía. */
      svg.innerHTML = celulaVegetal(100, 24, 152, 252) + ribos([[118, 60], [236, 132], [122, 190], [206, 112], [236, 186]], 1.8);
      pares.forEach(function (d, i) {
        var O = ORGANELO[term(d)], izq = O.lado === 'izq';
        var g = document.createElementNS(NS, 'g');
        g.setAttribute('class', 'wc-lugar'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
        g.setAttribute('data-i', String(i));
        g.setAttribute('aria-label', f(T.armaLugar, { x: resp(d).toLowerCase() }));
        var tx = izq ? 4 : 262, ls = renglones(svg, resp(d), izq ? 86 : 94, 'wc-func');
        var alto = ls.length * 15 + 8, ax = izq ? 90 : 260;
        /* El marco hace de blanco de toque: texto y hueco juntos. */
        var s = '<rect class="wc-marco" rx="10" x="' + (tx - 2) + '" y="' + (O.ly - 16) + '" width="' + (izq ? 92 : 98) + '" height="' + (alto + 18) + '"/>';
        s += '<line x1="' + ax + '" y1="' + (O.ly + 6) + '" x2="' + O.p[0] + '" y2="' + O.p[1] + '" stroke="var(--gray,#636e72)" stroke-width="1.2" stroke-dasharray="3 3"/>';
        s += '<text class="wc-func">' + ls.map(function (l, j) { return '<tspan x="' + tx + '" y="' + (O.ly + j * 15) + '">' + esc(l) + '</tspan>'; }).join('') + '</text>';
        s += '<text class="wc-nom" x="' + tx + '" y="' + (O.ly + ls.length * 15 + 2) + '">✓ ' + esc(term(d)) + '</text>';
        s += '<circle class="wc-hueco" cx="' + O.p[0] + '" cy="' + O.p[1] + '" r="24"/>';
        s += '<g class="wc-org">' + O.dibujo + '</g>';
        g.innerHTML = s;
        svg.appendChild(g);
        function tocar() { poner(i, g); }
        g.addEventListener('click', tocar);
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tocar(); } });
      });
      chips.innerHTML = '';
      barajar(pares.map(function (_, i) { return i; })).forEach(function (i) {
        var c = h('button', { type: 'button', 'class': 'mi-chip', 'aria-pressed': 'false', 'data-i': String(i) }, term(pares[i]));
        c.addEventListener('click', function () { elegir(i, c); });
        chips.appendChild(c);
      });
      fin.hidden = true;
      pProg.textContent = f(T.armaCuenta, { n: 0, t: pares.length });
      pPaso.textContent = T.armaElige;
      pPista.textContent = '';
    }

    function elegir(i, c) {
      if (c.classList.contains('ok')) return;
      st.elegido = st.elegido === i ? null : i;
      [].forEach.call(chips.children, function (x) { x.setAttribute('aria-pressed', String(x === c && st.elegido === i)); });
      svg.classList.toggle('wc-elige', st.elegido !== null);
      pPista.textContent = '';
      pPaso.textContent = st.elegido === null ? T.armaElige : f(T.armaDonde, { x: term(pares[i]).toLowerCase() });
      llamar('sfx', ['click']);
    }

    function poner(lugar, g) {
      if (g.classList.contains('ok')) return;
      if (st.elegido === null) { pPista.textContent = '✗ ' + T.armaPrimero; return; }
      var i = st.elegido, c = chips.querySelector('[data-i="' + i + '"]');
      if (lugar !== i) {
        st.fallo[i] = 1; tiembla(g); llamar('sfx', ['no']);
        pPista.textContent = '✗ ' + T.armaOtro;
        return;
      }
      g.classList.add('ok'); g.setAttribute('aria-label', term(pares[i]) + ': ' + resp(pares[i]).toLowerCase());
      c.classList.add('ok'); c.setAttribute('aria-pressed', 'false'); c.setAttribute('aria-disabled', 'true'); c.textContent = '✓ ' + term(pares[i]);
      st.elegido = null; st.puestos++; svg.classList.remove('wc-elige');
      var paga = !st.fallo[i] && pagar('neuro_' + i, 3);
      llamar('sfx', ['ok']);
      pPista.textContent = '';
      pProg.textContent = f(T.armaCuenta, { n: st.puestos, t: pares.length });
      if (st.puestos === pares.length) {
        pPaso.textContent = T.armaLista; fin.hidden = false; bOtra.focus();
      } else pPaso.textContent = paga ? T.armaBienXP : T.armaBien;
    }
    bOtra.addEventListener('click', function () { llamar('sfx', ['click']); dibujar(); });
    return dibujar;
  }

  /* ════════════════ «¿Animal o vegetal?» ════════════════
     El nombre de cada ítem (disease) va en la lupa y sus opciones (opts)
     en los botones. Aquí solo va DÓNDE está cada estructura en el
     dibujo: un ítem sin dibujo aquí deja la tarjeta vieja. */
  var DONDE = {
    'Cloroplasto': { ani: false, veg: true, lupa: cloro(0, 0, 2.6, -15) },
    'Pared celular': { ani: false, veg: true, lupa: '<rect x="-38" y="-26" width="76" height="52" rx="6" fill="#d6b77a" stroke="#7c5a2a" stroke-width="2"/><rect x="-30" y="-18" width="60" height="36" rx="3" fill="#ccfbf1" stroke="#0f766e" stroke-width="2"/>' },
    'Mitocondria': { ani: true, veg: true, lupa: mito(0, 0, 2.3, 0) },
    'Centriolos': { ani: true, veg: false, lupa: centriolo(0, 0, 2.6) },
    'Núcleo definido': { ani: true, veg: true, lupa: nucleo(0, 0, 26) },
    'Vacuola central grande': { ani: false, veg: true, lupa: '<rect x="-30" y="-24" width="60" height="48" rx="14" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>' }
  };
  /* Dónde poner el aro en cada célula, por estructura. */
  var AROS = {
    'Cloroplasto': { veg: [[222, 140, 14], [330, 210, 14]] },
    'Pared celular': { veg: [[272, 120, 66]] },
    'Mitocondria': { ani: [[124, 160, 18]], veg: [[300, 244, 16]] },
    'Centriolos': { ani: [[44, 222, 16]] },
    'Núcleo definido': { ani: [[84, 188, 24]], veg: [[226, 244, 18]] },
    'Vacuola central grande': { veg: [[272, 182, 42]] }
  };

  function celulasAV() {
    var s = '<line x1="180" y1="110" x2="180" y2="292" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4 4"/>';
    s += '<g class="wc-cel">' + contornoAnimal(-14, 50, 1.2) + nucleo(84, 188, 20) + mito(124, 160, .9, -20) + mito(76, 254, .9, 12) +
      '<circle cx="44" cy="166" r="6" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.4"/><circle cx="134" cy="232" r="5" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.4"/>' +
      centriolo(44, 222, .9) + ribos([[106, 222], [114, 232], [98, 240], [62, 150], [130, 200]], 2) + '</g>';
    s += '<g class="wc-cel">' + celulaVegetal(204, 112, 136, 176) +
      '<rect x="234" y="142" width="76" height="80" rx="18" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.6"/>' +
      cloro(222, 140, .8, 80) + cloro(330, 210, .8, 80) + cloro(256, 128, .8, 0) + cloro(322, 150, .8, 90) +
      nucleo(226, 244, 14) + mito(300, 244, .8, 0) + ribos([[264, 266], [276, 258], [326, 272], [250, 236]], 2) + '</g>';
    s += '<text x="90" y="104" text-anchor="middle" style="font-size:14px">Animal</text><text x="272" y="104" text-anchor="middle" style="font-size:14px">Vegetal</text>';
    return s;
  }

  function validarDonde(items) {
    if (!items || !items.length) throw new Error('sin enfermedadData');
    items.forEach(function (d) {
      var t = term(d);
      if (!DONDE[t] || !AROS[t]) throw new Error('sin dibujo para ' + t);
      if (!Array.isArray(d.opts) || d.opts.indexOf(resp(d)) < 0) throw new Error(t + ': la respuesta no está en sus opciones');
    });
  }

  function montarDonde(raiz, items) {
    validarDonde(items);
    if (!tracker()) throw new Error('sin xpTracker');
    ponerCSS();
    raiz.innerHTML = '';
    cabecera(raiz, T.dondeTitulo, T.dondeAyuda);
    var pProg = h('p', { 'class': 'wc-prog' }); raiz.appendChild(pProg);
    var pNom = h('p', { 'class': 'wc-nombre' }); raiz.appendChild(pNom);
    var lienzo = h('div', { 'class': 'wc-lienzo' });
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'wc-svg'); svg.setAttribute('viewBox', '0 0 360 310'); svg.setAttribute('role', 'img');
    lienzo.appendChild(svg); raiz.appendChild(lienzo);
    var pPaso = h('p', { 'class': 'wc-paso', 'aria-live': 'polite', style: 'text-align:center' }); raiz.appendChild(pPaso);
    var ops = h('div', { 'class': 'wc-opciones', role: 'group', 'aria-label': T.dondeRespuestas }); raiz.appendChild(ops);
    var pPista = h('p', { 'class': 'wc-pista', 'aria-live': 'polite' }); raiz.appendChild(pPista);
    var fin = h('div', { 'class': 'mi-fin', hidden: '' });
    var bSig = h('button', { type: 'button', 'class': 'mi-btn' }, T.dondeSiguiente);
    fin.appendChild(bSig); raiz.appendChild(fin);
    var st = { i: 0, fallo: false, listo: false };

    function pintar() {
      var d = items[st.i], t = term(d), W = DONDE[t], A = AROS[t];
      st.fallo = false; st.listo = false;
      svg.classList.remove('wc-ver');
      var s = '<circle cx="180" cy="50" r="44" fill="var(--card,#fff)" stroke="var(--gray,#636e72)" stroke-width="3"/><path d="M211 81l18 18" stroke="var(--gray,#636e72)" stroke-width="8" stroke-linecap="round"/>' +
        '<g transform="translate(180 50)">' + W.lupa + '</g>' + celulasAV();
      ['ani', 'veg'].forEach(function (k) {
        (A[k] || []).forEach(function (a) { s += '<circle class="wc-aro" cx="' + a[0] + '" cy="' + a[1] + '" r="' + a[2] + '"/>'; });
        var x = k === 'ani' ? 90 : 272;
        s += '<text class="wc-veredicto ' + (W[k] ? 'si' : 'no') + '" x="' + x + '" y="304" text-anchor="middle">' + (W[k] ? T.laTiene : T.noLaTiene) + '</text>';
      });
      svg.innerHTML = s;
      svg.setAttribute('aria-label', f(T.dondeDibujo, { x: t.toLowerCase() }));
      pProg.textContent = f(T.deTotal, { n: st.i + 1, t: items.length });
      pNom.textContent = t;
      pPaso.textContent = T.dondePregunta;
      pPista.textContent = '';
      ops.innerHTML = '';
      barajar(d.opts).forEach(function (o) {
        var b = h('button', { type: 'button' }, o);
        b.addEventListener('click', function () { responder(o, b); });
        ops.appendChild(b);
      });
      fin.hidden = true;
    }
    function responder(o, b) {
      if (st.listo || b.classList.contains('mal')) return;
      var d = items[st.i];
      if (o !== resp(d)) {
        st.fallo = true; b.classList.add('mal'); b.setAttribute('aria-disabled', 'true'); tiembla(b); llamar('sfx', ['no']);
        pPista.textContent = '✗ ' + T.dondeNo;
        return;
      }
      st.listo = true; b.classList.add('bien');
      svg.classList.add('wc-ver');
      var paga = !st.fallo && pagar('enfer_' + st.i, 3);
      llamar('sfx', ['ok']);
      pPista.textContent = '';
      /* Al acertar, la respuesta se lee también con palabras: ✓/✗ de cada célula. */
      svg.setAttribute('aria-label', f(T.dondeDibujo, { x: term(d).toLowerCase() }) + ' ' + T.animal + ': ' + (DONDE[term(d)].ani ? T.laTiene : T.noLaTiene) + '. ' + T.vegetal + ': ' + (DONDE[term(d)].veg ? T.laTiene : T.noLaTiene) + '.');
      pPaso.textContent = paga ? T.dondeBienXP : T.dondeBien;
      bSig.textContent = st.i === items.length - 1 ? T.dondeOtraVez : T.dondeSiguiente;
      fin.hidden = false; bSig.focus();
    }
    bSig.addEventListener('click', function () { llamar('sfx', ['click']); st.i = (st.i + 1) % items.length; pintar(); });
    return pintar;
  }

  /* ════════════════ Arranque: cada tarjeta por su cuenta ════════════════ */
  function cambiar(idNueva, idVieja, montar) {
    var nueva = document.getElementById(idNueva), vieja = document.getElementById(idVieja);
    if (!nueva || !vieja) return;
    function respaldo(e) {
      /* La vieja se queda a la vista, como antes. */
      nueva.hidden = true;
      nueva.innerHTML = '';
      nueva.classList.remove('card');
      vieja.hidden = false;
      if (window.console) console.warn('[La Célula] se queda la tarjeta vieja (' + idVieja + '):', e && e.message);
    }
    try {
      if (!window.MetasInteractivo) throw new Error('el motor no cargó');
      montar(nueva, respaldo);
      /* Recién ahora es tarjeta: ver el comentario en la-celula.html. */
      nueva.classList.add('card');
      nueva.hidden = false;
      vieja.hidden = true;
    } catch (e) { respaldo(e); }
  }
  /* El primer dibujo de las tarjetas hermanas llega cuando se ven: si
     revienta ahí, vuelve la vieja igual. */
  function alVerse(raiz, pintar, respaldo) {
    cuandoSeVea(raiz, function () { try { pintar(); } catch (e) { respaldo(e); } });
  }

  function arrancar() {
    cambiar('caminoCard', 'ordenaCard', function (raiz, respaldo) {
      window.MetasInteractivo.montar(raiz, datosCamino(), { alFallar: respaldo });
    });
    cambiar('armaCard', 'emparejaCard', function (raiz, respaldo) {
      alVerse(raiz, montarArma(raiz, paresDatos()), respaldo);
    });
    cambiar('dondeCard', 'situacionCard', function (raiz, respaldo) {
      alVerse(raiz, montarDonde(raiz, itemsDatos()), respaldo);
    });
  }

  /* Para las sondas: los textos fijos y las validaciones, sin montar nada. */
  window.CelulaWidgets = {
    textos: { camino: TEXTOS_CAMINO, pistas: PISTAS, fijos: T },
    datosCamino: datosCamino, validarArma: validarArma, validarDonde: validarDonde,
    lugares: Object.keys(ORGANELO), estructuras: Object.keys(DONDE)
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
  else arrancar();
})();
