#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Los widgets ilustrados de La Célula, bien puestos
   ------------------------------------------------------------
   «Arma la célula» (reemplaza a Empareja) y «¿Animal o vegetal?»
   (reemplaza a «¿En qué célula se encuentra?») viven en
   misiones/2y3ciclo-la-celula/js/interactivo.js, junto a los dibujos
   de «Sigue el camino» (esa la revisa verifica-motor-interactivo.js).

   Lo que no se ve en pantalla hasta que un alumno pierde algo:

   · los puntos: las llaves son las de las tarjetas viejas ('neuro_',
     'enfer_'), pagan 3 y se anotan en xpTracker ANTES de pts();
   · el respaldo: las viejas siguen en la página con sus ids y sus
     botones, las nuevas empiezan escondidas, y un organelo o una
     estructura sin dibujo hace volver la vieja;
   · los datos: cada par de neuroPairs tiene su lugar en la célula y
     cada ítem de enfermedadData su dibujo, y su respuesta está entre
     sus opciones.

   Y lo de siempre: nada de fuera, sin Math.random, sin arrastrar,
   textos con inglés en metas-i18n.js y de doce palabras o menos.

     node _dev/verifica-widgets-la-celula.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const DIR = 'misiones/2y3ciclo-la-celula';
const leer = r => fs.readFileSync(path.join(RAIZ, r), 'utf8');

let fallos = 0;
const ok = (nombre, cond, detalle) => {
  console.log((cond ? '  ✔ ' : '  ✘ ') + nombre + (cond || detalle === undefined ? '' : ' → ' + JSON.stringify(detalle)));
  if (!cond) fallos++;
};

const JS = leer(DIR + '/js/interactivo.js');
const HTML = leer(DIR + '/la-celula.html');
const CONTENIDO = leer(DIR + '/js/contenido.js');

console.log('\n🧩 El archivo');
ok('no pide nada de fuera (ni http ni @import)', !/https?:\/\/(?!www\.w3\.org\/2000\/svg)/.test(JS) && !/@import/.test(JS));
ok('no usa Math.random', !/Math\.random/.test(JS));
ok('nunca arrastrar ni user-scalable', !/user-scalable|dragstart|draggable/.test(JS));
const pagar = (JS.match(/function pagar\(clave, n\) \{[\s\S]*?\n  \}/) || [''])[0];
ok('pagar() anota la llave en xpTracker ANTES de pts() y solo si no estaba',
  /if \(!w \|\| w\.has\(clave\)\) return false;/.test(pagar) && pagar.indexOf('w.add(clave)') > -1 && pagar.indexOf('w.add(clave)') < pagar.indexOf("llamar('pts'"));
ok('«Arma la célula» paga 3 con la llave de Empareja (neuro_ + índice), solo al primer intento', /var paga = !st\.fallo\[i\] && pagar\('neuro_' \+ i, 3\);/.test(JS));
ok('«¿Animal o vegetal?» paga 3 con la llave de «¿En qué célula?» (enfer_ + índice), solo al primer intento', /var paga = !st\.fallo && pagar\('enfer_' \+ st\.i, 3\);/.test(JS));
ok('las respuestas miden 44 px o más', /\.wc-opciones button\{min-height:52px/.test(JS));
ok('respeta «reducir movimiento»', /prefers-reduced-motion/.test(JS));
ok('los lugares de la célula se tocan y también se eligen con teclado', /role', 'button'/.test(JS) && /tabindex', '0'/.test(JS) && /e\.key === 'Enter' \|\| e\.key === ' '/.test(JS));

console.log('\n📄 La página');
ok('«Arma la célula» y «¿Animal o vegetal?» empiezan escondidas y vacías',
  /<div class="(?!card)[^"]*" id="armaCard" hidden><\/div>/.test(HTML) && /<div class="(?!card)[^"]*" id="dondeCard" hidden><\/div>/.test(HTML));
ok('y sin la clase card hasta montarse (si faltan datos, la pestaña se esconde igual)',
  !/class="card[^"]*" id="(camino|arma|donde)Card"/.test(HTML) && /nueva\.classList\.add\('card'\)/.test(JS));
ok('Empareja sigue en la página como respaldo, con sus ids y su botón',
  /id="emparejaCard"/.test(HTML) && /id="neuroTrans"/.test(HTML) && /id="neuroOpts"/.test(HTML) && /id="fbNeuro"/.test(HTML) && /onclick="resetNeuro\(\)"/.test(HTML));
ok('«¿En qué célula se encuentra?» sigue como respaldo, con sus ids y su botón',
  /id="situacionCard"/.test(HTML) && /id="enferDisease"/.test(HTML) && /id="enferOpts"/.test(HTML) && /id="fbEnfer"/.test(HTML) && /onclick="resetEnfer\(\)"/.test(HTML));
ok('Identifica el Organelo no se toca', /id="neuronDesc"/.test(HTML) && /onclick="nextNeuron\(\)"/.test(HTML));
const iCont = HTML.indexOf('<script src="js/contenido.js?v='), iDatos = HTML.indexOf('<script src="js/interactivo.js?v=');
ok('carga interactivo.js después de contenido.js', iCont > -1 && iDatos > iCont);
ok('SAVE_KEY sigue siendo la_celula_v1', /const SAVE_KEY\s*=\s*'la_celula_v1'/.test(CONTENIDO));

/* Se corre de verdad: contenido.js y luego interactivo.js en un mismo
   contexto, sin página (ninguna tarjeta se encuentra y nada se monta). */
function cargar(extra) {
  const ctx = vm.createContext({ console: { warn() { } }, document: { readyState: 'complete', getElementById: () => null } });
  ctx.window = ctx;
  vm.runInContext(CONTENIDO, ctx);
  if (extra) vm.runInContext(extra, ctx);
  vm.runInContext(JS, ctx);
  return ctx;
}
const C = cargar();
const W = C.CelulaWidgets;
ok('interactivo.js se carga sin página y publica CelulaWidgets', !!W);

console.log('\n🔬 Los datos contra los dibujos');
const pares = vm.runInContext('neuroPairs', C), items = vm.runInContext('enfermedadData', C);
let e1 = null; try { W.validarArma(pares); } catch (e) { e1 = e.message; }
ok('cada organelo de neuroPairs tiene su lugar en la célula', !e1, e1);
let e2 = null; try { W.validarDonde(items); } catch (e) { e2 = e.message; }
ok('cada estructura de enfermedadData tiene su dibujo y su respuesta entre sus opciones', !e2, e2);
let e3 = null; try { W.validarArma(pares.concat([{ trans: 'Lisosoma', func: 'Digiere', opts: [] }])); } catch (e) { e3 = e.message; }
ok('un organelo nuevo sin lugar hace volver Empareja', !!e3);
let e4 = null; try { W.validarDonde(items.concat([{ disease: 'Flagelo', characteristic: 'x', opts: ['x'] }])); } catch (e) { e4 = e.message; }
ok('una estructura nueva sin dibujo hace volver la tarjeta vieja', !!e4);
let e5 = null; try { W.validarDonde([Object.assign({}, items[0], { characteristic: 'otra cosa' })]); } catch (e) { e5 = e.message; }
ok('una respuesta que no está entre las opciones hace volver la tarjeta vieja', !!e5);
const N = cargar(`const emparejaData = neuroPairs.map(d => ({ term: d.trans, resp: d.func, opts: d.opts }));`);
let e6 = null; try { N.CelulaWidgets.validarArma(vm.runInContext('emparejaData', N)); } catch (e) { e6 = e.message; }
ok('también lee los datos con sus nombres nuevos (term, resp)', !e6, e6);
ok('la 4ª ruta, «La fábrica de proteínas», va al final de routeSets (route_3)', vm.runInContext('routeSets.length === 4 && routeSets[3].label', C) === 'La fábrica de proteínas');

console.log('\n🔤 Los textos');
const I18N = leer('js/metas-i18n.js');
const fijos = [];
const T = W.textos;
Object.keys(T.fijos).forEach(k => [].concat(T.fijos[k]).forEach(t => fijos.push(t)));
Object.keys(T.camino).forEach(k => [].concat(T.camino[k]).forEach(t => fijos.push(t)));
const sueltos = fijos.filter(t => !/\{\w\}/.test(t)).filter(t => !I18N.includes("'" + t + "':") && !I18N.includes("'✗ " + t + "':") && !I18N.includes("'" + t + " +4 XP':"));
ok('cada texto fijo tiene su inglés en metas-i18n.js', !sueltos.length, sueltos);
const pistasSinIngles = T.pistas.filter(t => !I18N.includes("'✗ " + t + "':"));
ok('y cada pista de inicio de «Sigue el camino» también', !pistasSinIngles.length, pistasSinIngles);
const largos = fijos.concat(T.pistas).filter(t => t.split(/\s+/).filter(Boolean).length > 12);
ok('ningún texto pasa de doce palabras', !largos.length, largos);
ok('sin guiones largos en lo que se lee', !fijos.concat(T.pistas).some(t => /—/.test(t)));

console.log(fallos ? `\n✘ ${fallos} fallo(s).\n` : '\n✅ Los widgets de La Célula, bien puestos.\n');
process.exit(fallos ? 1 : 0);
