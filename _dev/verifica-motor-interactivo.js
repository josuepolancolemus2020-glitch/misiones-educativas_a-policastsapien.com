#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · «Manda el mensaje» bien puesto
   ------------------------------------------------------------
   La tarjeta que reemplaza a Ordena en Widgets (js/motor-interactivo.js)
   tiene tres cosas que, si se rompen, no se ven en pantalla hasta que
   un alumno pierde algo:

   · los puntos: la llave de la ruta se anota en xpTracker ANTES de
     llamar a pts(), porque estrella-ganada.js guarda xpTracker justo
     después de pts(); al revés, recargar volvería a pagar la ruta;
   · el respaldo: la tarjeta Ordena sigue en la página, la nueva
     empieza escondida y la misión carga el motor DESPUÉS de su propio
     archivo (lee routeSets) y con el mismo sello que sus datos;
   · los datos: cada dibujo tiene una parte por paso de routeSets y un
     camino entre cada dos. Si alguien agrega un paso sin dibujarlo, la
     misión vuelve sola a Ordena; esta sonda lo avisa antes.

   Y lo de siempre: el motor va en la caché sin señal, no pide nada de
   fuera, sus textos tienen inglés en metas-i18n.js y ninguno pasa de
   doce palabras.

     node _dev/verifica-motor-interactivo.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const leer = r => fs.readFileSync(path.join(RAIZ, r), 'utf8');

/* Las misiones que ya usan el motor. Al pasar otra, se añade aquí.
   `propio` es el archivo donde vive routeSets (en las de plantilla es
   contenido.js); `nueva` y `vieja` son los ids de la tarjeta del motor y
   de su respaldo Ordena. `ajustes` es lo que la misión le pide al motor
   (sin él, las dos filas: mielina y velocidad). */
const MISIONES = [
  { html: 'misiones/2y3ciclo-sistema-nervioso/sistema-nervioso.html', propio: 'js/sistema-nervioso.js', datos: 'js/interactivo.js', nueva: 'mensajeCard', vieja: 'ordenaCard', ajustes: undefined },
  { html: 'misiones/2y3ciclo-la-celula/la-celula.html', propio: 'js/contenido.js', datos: 'js/interactivo.js', nueva: 'caminoCard', vieja: 'ordenaCard', ajustes: ['velocidad'] }
];

let fallos = 0;
const ok = (nombre, cond, detalle) => {
  console.log((cond ? '  ✔ ' : '  ✘ ') + nombre + (cond || detalle === undefined ? '' : ' → ' + JSON.stringify(detalle)));
  if (!cond) fallos++;
};

const MOTOR = leer('js/motor-interactivo.js');

console.log('\n⚡ El motor');
const entregada = (MOTOR.match(/function entregada\(\)\s*\{[\s\S]*?\n    \}/) || [''])[0];
ok('existe entregada()', !!entregada);
const iAnota = entregada.indexOf('w.add(clave)'), iPaga = entregada.indexOf("llamar('pts'");
ok('anota la llave de la ruta en xpTracker ANTES de pts()', iAnota > -1 && iPaga > -1 && iAnota < iPaga, { iAnota, iPaga });
ok('solo paga si la llave no estaba', /var pagaAhora = !\(w \? w\.has\(clave\)/.test(entregada));
ok('no pide nada de fuera (ni http ni @import)', !/https?:\/\/(?!www\.w3\.org\/2000\/svg)/.test(MOTOR) && !/@import/.test(MOTOR));
ok('no usa Math.random', !/Math\.random/.test(MOTOR));
ok('nunca user-scalable ni arrastrar', !/user-scalable|dragstart|draggable/.test(MOTOR));
ok('los botones de elegir miden 44 px o más', /\.mi-chip\{min-height:44px/.test(MOTOR) && /\.mi-ico\{width:44px;height:44px/.test(MOTOR) && /\.mi-seg button\{min-height:44px/.test(MOTOR));
ok('respeta «reducir movimiento»', /prefers-reduced-motion/.test(MOTOR));
ok('los ajustes son opcionales y, sin datos.ajustes, salen los dos de siempre', /Array\.isArray\(D\.ajustes\) \? D\.ajustes : \['mielina', 'velocidad'\]/.test(MOTOR));

/* Los textos fijos del motor, sacados de verdad del archivo. */
const ctx = { window: {}, document: {}, crypto: {} };
vm.runInNewContext(MOTOR, ctx);
const TX = ctx.window.MetasInteractivo && ctx.window.MetasInteractivo.textos;
ok('el motor se carga y publica MetasInteractivo', !!TX);
const I18N = leer('js/metas-i18n.js');
const sueltos = [];
Object.keys(TX || {}).forEach(k => [].concat(TX[k]).forEach(t => {
  if (/\{[nt]\}/.test(t)) return;
  const enI18n = I18N.includes("'" + t + "':") || I18N.includes("'✗ " + t + "':");
  if (!enI18n) sueltos.push(t);
}));
ok('cada texto fijo tiene su inglés en metas-i18n.js', !sueltos.length, sueltos);
const largos = [];
Object.keys(TX || {}).forEach(k => [].concat(TX[k]).forEach(t => { if (t.split(/\s+/).filter(Boolean).length > 12) largos.push(t); }));
ok('ningún texto pasa de doce palabras', !largos.length, largos);

console.log('\n📦 Sin señal');
const SW = leer('sw.js');
const estaticos = (SW.match(/const STATIC_ASSETS = \[([\s\S]*?)\n\];/) || ['', ''])[1];
ok('el motor está en STATIC_ASSETS de sw.js', estaticos.includes("'./js/motor-interactivo.js'"));

MISIONES.forEach(M => {
  console.log('\n🧩 ' + M.html);
  const html = leer(M.html);
  const dir = path.dirname(M.html);
  const tagMotor = html.match(/<script src="\.\.\/\.\.\/js\/motor-interactivo\.js\?v=(\d+)"><\/script>/);
  const tagDatos = html.match(new RegExp('<script src="' + M.datos.replace(/\./g, '\\.') + '\\?v=(\\d+)"><\\/script>'));
  const tagPropio = html.indexOf('<script src="' + M.propio);
  ok('carga el motor y sus datos', !!tagMotor && !!tagDatos);
  ok('los carga DESPUÉS de su propio archivo', !!tagMotor && tagPropio > -1 && html.indexOf(tagMotor[0]) > tagPropio && html.indexOf(tagDatos[0]) > html.indexOf(tagMotor[0]));
  ok('motor y datos con el mismo sello', !!tagMotor && !!tagDatos && tagMotor[1] === tagDatos[1], [tagMotor && tagMotor[1], tagDatos && tagDatos[1]]);
  /* En La Célula la nueva no lleva la clase card hasta montarse. */
  ok('la tarjeta nueva empieza escondida', new RegExp('<div class="[^"]*" id="' + M.nueva + '" hidden><\\/div>').test(html));
  ok('Ordena sigue en la página como respaldo', html.includes('id="' + M.vieja + '"') && /id="routeList"/.test(html) && /onclick="checkRoute\(\)"/.test(html));

  /* Los pasos de routeSets contra los dibujos. Se corre el archivo de la
     misión hasta routeSets y el de datos con un montar() de mentira que
     valida con la validación del motor. */
  const propio = leer(path.join(dir, M.propio));
  const rs = propio.match(/const routeSets=(\[[\s\S]*?\n\]);/);
  ok('la misión tiene routeSets', !!rs);
  if (!rs) return;
  const routeSets = vm.runInNewContext('(' + rs[1] + ')');
  /* La Célula le pone la clase card a la tarjeta al montarla. */
  function clases() { const c = new Set(); return { add: x => c.add(x), remove: x => c.delete(x), contains: x => c.has(x) }; }
  let recibido = null, error = null;
  const tarjeta = { hidden: true, innerHTML: '', classList: clases() }, ordena = { hidden: false };
  /* validar() pide SVG de verdad: se le da uno de mentira con lo justo. */
  function Ruta() { }
  Ruta.prototype.getTotalLength = () => 0;
  const motorReal = vm.runInNewContext(MOTOR + ';window.MetasInteractivo', {
    window: { SVGPathElement: Ruta }, SVGPathElement: Ruta, crypto: {},
    document: { createElementNS: () => ({}) }
  });
  const ctxDatos = {
    routeSets, console: { warn: (...a) => { error = a.join(' '); } },
    document: { readyState: 'complete', getElementById: id => id === M.nueva ? tarjeta : id === M.vieja ? ordena : null },
    window: { MetasInteractivo: { montar: (raiz, D) => { motorReal.validar(D); recibido = D; } } }
  };
  vm.runInNewContext(leer(path.join(dir, M.datos)), ctxDatos);
  ok('los dibujos cuadran con routeSets (una parte por paso y un camino entre cada dos)', !!recibido && !error, error);
  ok('con datos buenos, la nueva se ve y Ordena se esconde', tarjeta.hidden === false && ordena.hidden === true);
  if (recibido) {
    ok('pide al motor los ajustes que le sirven', JSON.stringify(recibido.ajustes) === JSON.stringify(M.ajustes), recibido.ajustes);
    ok('paga 4 por ruta en s-widgets con la llave de checkRoute', recibido.puntos === 4 && recibido.seccion === 's-widgets' && recibido.prefijoClave === 'route_' && recibido.logro === 'widgets_master');
    ok('los pasos son los de routeSets, sin copiar', JSON.stringify(recibido.rutas.map(r => r.pasos)) === JSON.stringify(routeSets.map(r => r.steps)));
    const pistas = recibido.rutas.map(r => r.pistaInicio || '');
    ok('cada ruta tiene su pista de inicio de doce palabras o menos', pistas.every(p => p && p.split(/\s+/).length <= 12), pistas);
  }

  /* Y el respaldo: con un paso de más en routeSets, Ordena vuelve. */
  const t2 = { hidden: true, innerHTML: '', classList: clases() }, o2 = { hidden: true };
  const rsMal = JSON.parse(JSON.stringify(routeSets)); rsMal[0].steps.push('Paso nuevo sin dibujo');
  vm.runInNewContext(leer(path.join(dir, M.datos)), Object.assign({}, ctxDatos, {
    routeSets: rsMal, console: { warn: () => { } },
    document: { readyState: 'complete', getElementById: id => id === M.nueva ? t2 : id === M.vieja ? o2 : null }
  }));
  ok('si routeSets cambia sin dibujo, Ordena vuelve sola', t2.hidden === true && o2.hidden === false);
  const t3 = { hidden: true, innerHTML: '', classList: clases() }, o3 = { hidden: true };
  vm.runInNewContext(leer(path.join(dir, M.datos)), {
    routeSets, console: { warn: () => { } }, window: {},
    document: { readyState: 'complete', getElementById: id => id === M.nueva ? t3 : id === M.vieja ? o3 : null }
  });
  ok('si el motor no cargó, Ordena vuelve sola', t3.hidden === true && o3.hidden === false);
});

console.log(fallos ? `\n✘ ${fallos} fallo(s).\n` : '\n✅ «Manda el mensaje» bien puesto.\n');
process.exit(fallos ? 1 : 0);
