/* ============================================================
   El Sistema Nervioso · «Manda el mensaje» (Widgets)
   ------------------------------------------------------------
   Los datos de la tarjeta que reemplaza a «Ordena». El motor está en
   js/motor-interactivo.js; aquí solo va lo de esta misión.

   · Los pasos de cada ruta NO se copian: se leen de routeSets
     (js/sistema-nervioso.js), la misma lista que usaba Ordena. Si un
     día se cambia un paso, cambia en las dos tarjetas a la vez.
   · routeSets, buildRoute, renderRoute, routeMove, checkRoute y
     nextRoute se quedan donde están, sin borrar: la tarjeta Ordena
     sigue en la página, escondida, y vuelve sola si el motor no carga
     o si los dibujos de aquí dejan de cuadrar con routeSets (un paso
     de más o de menos). Mientras el motor funcione, checkRoute y
     nextRoute no se llaman.
   · Las pistas no dicen lo que pregunta el examen.
   · La misión no es bilingüe (no tiene -en.js ni carga metas-i18n.js):
     los nombres de las partes y las pistas van solo en español. Los
     textos fijos del motor sí tienen su inglés en metas-i18n.js.
   ============================================================ */
(function () {
  'use strict';

  var PISTAS = [
    'El mensaje empieza donde el cuerpo nota algo.',
    'Antes de todo, algo pasa fuera del cuerpo.',
    'La señal todavía viaja dentro de la neurona.'
  ];

  /* Piezas que se repiten: el cuerpo de una neurona y el músculo,
     dibujado como un haz de fibras y no como un brazo. El dibujo no
     lleva letras: los nombres los pone el motor desde routeSets. */
  function soma(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="#7c3aed" stroke="#4c1d95" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="5" fill="#4c1d95"/><circle cx="' + (x - 3) + '" cy="' + (y - 3) + '" r="2" fill="#a78bfa"/>'; }
  function dendritas(d) { return '<path d="' + d + '" stroke="#16a34a" stroke-width="3" stroke-linecap="round" fill="none"/>'; }
  function musculo(x, y) {
    var s = '<g fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"><rect x="' + (x - 58) + '" y="' + (y - 10) + '" width="10" height="20" rx="4"/><rect x="' + (x + 48) + '" y="' + (y - 10) + '" width="10" height="20" rx="4"/></g><g stroke="#991b1b" stroke-width="2">';
    [-18, -5, 8].forEach(function (dy, i) { s += '<rect x="' + (x - 48) + '" y="' + (y + dy) + '" width="96" height="12" rx="6" fill="' + (i % 2 ? '#dc2626' : '#ef4444') + '"/>'; });
    s += '</g><path d="';
    for (var k = -34; k <= 34; k += 17) s += 'M' + (x + k) + ' ' + (y - 16) + 'v8M' + (x + k + 8) + ' ' + (y - 3) + 'v8M' + (x + k) + ' ' + (y + 10) + 'v8';
    return s + '" stroke="#fecaca" stroke-width="1.5"/>';
  }
  function piel(x, y) { var d = 'M' + x + ' ' + (y + 4); for (var i = 0; i < 8; i++) d += 'q7 -5 14 0'; return '<rect class="mi-piel" x="' + x + '" y="' + y + '" width="118" height="22" rx="9"/><path class="mi-piel-borde" d="' + d + '"/>'; }
  function receptor(x, y) { return '<path d="M' + x + ' ' + (y + 4) + 'l-12 12M' + x + ' ' + (y + 4) + 'v16M' + x + ' ' + (y + 4) + 'l12 12" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round" fill="none"/><circle cx="' + x + '" cy="' + y + '" r="8" fill="#2563eb" stroke="#fff" stroke-width="2.5"/>'; }
  /* Terminales del axón, rosados, abiertos hacia (ux,uy). */
  function terminal(x, y, ux, uy) {
    var px = -uy, py = ux, d = '', c = '';
    [[9, 7], [11, 0], [9, -7]].forEach(function (e) { var X = x + ux * e[0] + px * e[1], Y = y + uy * e[0] + py * e[1]; d += 'M' + x + ' ' + y + 'L' + X.toFixed(1) + ' ' + Y.toFixed(1); c += '<circle cx="' + X.toFixed(1) + '" cy="' + Y.toFixed(1) + '" r="3.2"/>'; });
    return '<path d="' + d + '" stroke="#ec4899" stroke-width="3" stroke-linecap="round"/><g fill="#ec4899">' + c + '</g>';
  }
  var ENCEFALO = '<ellipse cx="205" cy="64" rx="15" ry="9" fill="#c4b5fd" stroke="#7c3aed" stroke-width="2.5"/><ellipse cx="180" cy="40" rx="44" ry="30" fill="#e9d5ff" stroke="#7c3aed" stroke-width="3"/>' +
    '<path d="M180 12v20M146 32q8-10 16 0t16 0t16 0t16 0M142 46q9-9 19 0t19 0t19 0t19 0M152 60q7-6 14 0t14 0t14 0" stroke="#a78bfa" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  var AXON = 'stroke="#f97316" fill="none" stroke-linecap="round"';

  /* Un dibujo por ruta, en el orden de routeSets. `est` dice, para cada
     paso, dónde está la parte (p), el tamaño de su brillo (r), dónde va
     su nombre (b) y cuánto ancho tiene el nombre (w). */
  var DIBUJOS = [
    /* 1 · Ruta del impulso: de la piel al encéfalo y la médula, y de ahí al músculo. */
    {
      alto: 330,
      arte: piel(6, 246) +
        '<g data-est="0">' + receptor(56, 242) + '</g>' +
        '<path data-tramo="0" d="M56 232C60 214 76 202 94 197" stroke="#16a34a" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<g data-est="1">' + dendritas('M100 182l-6-12M112 182l4-12') + soma(106, 194) + terminal(164, 158, .9, -.4) + '</g>' +
        '<path data-tramo="1" d="M118 189C136 178 150 164 164 158" stroke-width="6" ' + AXON + '/>' +
        '<g data-est="2">' + ENCEFALO + '<rect x="173" y="70" width="14" height="126" rx="7" fill="#c4b5fd" stroke="#7c3aed" stroke-width="2.5"/><g fill="#7c3aed"><circle cx="180" cy="92" r="2.5"/><circle cx="180" cy="112" r="2.5"/><circle cx="180" cy="132" r="2.5"/></g><circle cx="180" cy="162" r="7" fill="#7c3aed" stroke="#4c1d95" stroke-width="2"/></g>' +
        '<path data-tramo="2" d="M187 166C200 174 210 180 219 186" stroke-width="5" ' + AXON + '/>' +
        '<g data-est="3">' + dendritas('M226 178l-4-12M238 179l6-10M245 193l12-1') + soma(232, 190) + terminal(259, 236, .1, 1) + '</g>' +
        '<path data-tramo="3" d="M238 202C250 212 258 224 259 236" stroke-width="6" ' + AXON + '/>' +
        '<g data-est="4">' + musculo(262, 262) + '</g>',
      tramos: [{}, { mielina: true }, {}, { mielina: true }],
      est: [{ p: [56, 246], r: 28, b: [14, 292], w: 110 }, { p: [106, 194], r: 30, b: [14, 124], w: 100 }, { p: [180, 110], r: 66, b: [232, 30], w: 110 },
        { p: [232, 190], r: 30, b: [250, 128], w: 92 }, { p: [262, 262], r: 58, b: [214, 300], w: 120 }]
    },
    /* 2 · Arco reflejo: la llama, la piel, la médula vista en corte y el músculo.
       No hay encéfalo ni persona: no repite la animación del atajo
       (js/animacion-atajo.js). */
    {
      alto: 330,
      arte: '<g data-est="0"><g class="mi-llama"><path d="M25 282C3 272 6 246 20 232C20 246 28 246 28 232C44 248 47 272 25 282Z" fill="#f97316"/><path d="M25 279C15 271 18 259 25 251C32 259 35 271 25 279Z" fill="#fed7aa"/></g></g>' +
        piel(58, 250) +
        '<path data-tramo="0" d="M46 252C54 240 62 244 70 246S84 250 90 246" stroke="#f97316" stroke-width="3.5" stroke-dasharray="5 4" fill="none" stroke-linecap="round"/>' +
        '<g data-est="1">' + receptor(92, 246) + '</g>' +
        '<path data-tramo="1" d="M92 236C96 206 104 178 114 160" stroke="#16a34a" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<g data-est="2">' + soma(122, 148) + terminal(160, 114, .8, -.6) + '</g>' +
        '<path data-tramo="2" d="M133 140C142 130 150 122 160 114" stroke-width="5" ' + AXON + '/>' +
        '<g data-est="3"><ellipse cx="190" cy="104" rx="50" ry="42" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/><path d="M190 82c-8-12-28-16-32-4c-3 10 9 18 20 22c-11 4-23 12-20 22c4 12 24 8 32-4c8 12 28 16 32 4c3-10-9-18-20-22c11-4 23-12 20-22c-4-12-24-8-32 4z" fill="#a78bfa" stroke="#7c3aed" stroke-width="2"/><circle cx="190" cy="104" r="4" fill="#4c1d95"/></g>' +
        '<path data-tramo="3" d="M204 124C216 140 228 152 240 162" stroke-width="5" ' + AXON + '/>' +
        '<g data-est="4">' + dendritas('M244 158l-6-10M258 160l6-10') + soma(250, 170) + terminal(271, 236, 0, 1) + '</g>' +
        '<path data-tramo="4" d="M256 182C265 200 271 218 271 236" stroke-width="6" ' + AXON + '/>' +
        '<g data-est="5">' + musculo(272, 262) + '</g>',
      tramos: [{ tipo: 'onda' }, {}, { mielina: true }, {}, { mielina: true }],
      est: [{ p: [25, 258], r: 36, b: [14, 196], w: 110 }, { p: [92, 248], r: 28, b: [66, 298], w: 110 }, { p: [122, 148], r: 28, b: [14, 100], w: 96 },
        { p: [190, 104], r: 64, b: [130, 32], w: 130 }, { p: [250, 170], r: 30, b: [262, 124], w: 92 }, { p: [272, 262], r: 58, b: [214, 300], w: 120 }]
    },
    /* 3 · Transmisión sináptica: el final del axón, el botón, el espacio y la
       neurona que recibe, vistos de cerca. */
    {
      alto: 310, guias: true,
      arte: '<g data-est="0"><path d="M0 165C30 160 70 170 120 165" stroke="#fdba74" stroke-width="16" fill="none" stroke-linecap="round"/></g>' +
        '<path data-tramo="0" d="M0 165C30 160 70 170 120 165" stroke-width="6" ' + AXON + '/>' +
        '<g data-est="1"><ellipse cx="156" cy="165" rx="38" ry="46" fill="#fbcfe8" stroke="#ec4899" stroke-width="4"/></g>' +
        '<g data-est="2"><g fill="#fff" stroke="#db2777" stroke-width="2"><circle cx="146" cy="140" r="8"/><circle cx="168" cy="134" r="8"/><circle cx="140" cy="164" r="8"/><circle cx="162" cy="158" r="8"/><circle cx="150" cy="188" r="8"/><circle cx="174" cy="182" r="8"/></g><g fill="#ec4899"><circle cx="146" cy="140" r="2.5"/><circle cx="168" cy="134" r="2.5"/><circle cx="140" cy="164" r="2.5"/><circle cx="162" cy="158" r="2.5"/><circle cx="150" cy="188" r="2.5"/><circle cx="174" cy="182" r="2.5"/></g><path d="M194 151a9 9 0 0 0 0 18" fill="none" stroke="#db2777" stroke-width="2.5"/></g>' +
        '<path data-tramo="1" d="M124 165Q160 146 192 160" stroke="#ec4899" stroke-width="3" stroke-dasharray="4 4" fill="none" stroke-linecap="round"/>' +
        '<g data-est="3"><rect x="198" y="118" width="38" height="94" rx="10" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 5"/><g fill="#ec4899" opacity=".6"><circle cx="210" cy="148" r="3"/><circle cx="224" cy="172" r="3"/><circle cx="212" cy="192" r="3"/></g></g>' +
        '<path data-tramo="2" d="M196 160L216 165" stroke="none" fill="none"/>' +
        '<path data-tramo="3" d="M216 165L242 165" stroke="none" fill="none"/>' +
        '<g data-est="4"><circle cx="376" cy="165" r="48" fill="#7c3aed" stroke="#4c1d95" stroke-width="3"/><path d="M332 146C300 138 268 112 244 116C236 146 236 184 244 214C268 218 300 192 332 184Z" fill="#bbf7d0" stroke="#16a34a" stroke-width="3"/>' +
        dendritas('M300 132l8-16M314 140l14-10M300 198l8 16M314 190l14 10') + '<path d="M254 134h-8v10h8M254 152h-8v10h8M254 170h-8v10h8M254 188h-8v10h8" fill="none" stroke="#15803d" stroke-width="3" stroke-linecap="round"/></g>',
      tramos: [{ mielina: true }, { tipo: 'onda' }, { tipo: 'moleculas' }, { tipo: 'moleculas' }],
      est: [{ p: [60, 166], r: 36, b: [14, 26], w: 140 }, { p: [156, 165], r: 56, b: [14, 262], w: 96 }, { p: [166, 165], r: 40, b: [196, 26], w: 140 },
        { p: [217, 165], r: 36, b: [128, 262], w: 92 }, { p: [270, 165], r: 56, b: [240, 262], w: 102 }]
    }
  ];

  function datos() {
    if (typeof routeSets === 'undefined' || !Array.isArray(routeSets) || routeSets.length !== DIBUJOS.length) throw new Error('routeSets no cuadra con los dibujos');
    return {
      seccion: 's-widgets',
      /* Lo mismo que pagaba checkRoute, con la misma llave: 4 por ruta. */
      puntos: 4,
      logro: 'widgets_master',
      prefijoClave: 'route_',
      rutas: routeSets.map(function (r, i) {
        return { titulo: r.label, pasos: r.steps.slice(), pistaInicio: PISTAS[i], dibujo: DIBUJOS[i] };
      })
    };
  }

  function arrancar() {
    var nueva = document.getElementById('mensajeCard'), ordena = document.getElementById('ordenaCard');
    if (!nueva || !ordena) return;
    function respaldo(e) {
      /* Ordena se queda a la vista, como antes. */
      nueva.hidden = true;
      nueva.innerHTML = '';
      ordena.hidden = false;
      if (window.console) console.warn('[Manda el mensaje] se queda Ordena:', e && e.message);
    }
    try {
      if (!window.MetasInteractivo) throw new Error('el motor no cargó');
      window.MetasInteractivo.montar(nueva, datos(), { alFallar: respaldo });
      nueva.hidden = false;
      ordena.hidden = true;
    } catch (e) { respaldo(e); }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar);
  else arrancar();
})();
