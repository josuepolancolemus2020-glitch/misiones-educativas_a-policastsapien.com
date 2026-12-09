#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Las citas de las misiones no llevan número de página
   ------------------------------------------------------------
   Decisión de Josué (diciembre de 2026): el número de página de una
   ley o de un reglamento no se cita, porque cambia entre la edición
   impresa y la digital. Una cita que se lee queda como norma y
   artículo, con el numeral o el inciso si ya los trae:
   «(Ley Fundamental de Educación, art. 7, numeral 3)», «(Reglamento,
   art. 65)», «Acuerdo 0158-SE-2025, TERCERO, B, numeral 2».

   La excepción es la pestaña Recursos de cada misión (el bloque
   `s-recursos`): ahí se quedan las páginas y los rangos de páginas,
   porque sirven para ubicar el tramo en el PDF de `_dev/leyes/` y las
   sondas de cada misión las usan para saber qué artículos se leyeron.

   Esta sonda mira el texto que se ve de las misiones de la tabla de
   abajo, sin la pestaña Recursos y sin los comentarios del código:
   la página de la misión, sus datos (contenido.js, afianza-datos.js,
   ficha.js y el guion propio), los dibujos de img/ y la ficha armada
   de fichas/. Se pone roja con el archivo y el trozo si encuentra:
     · «pág.» o «págs.» seguido de un número;
     · «página N» u «hoja N» como lugar de una cita (la «Hoja 2 de 4»
       de una ficha impresa es la hoja del papel y no cuenta);
     · «impresa» o «impresas» junto a un número de página;
     · «del PDF» después de una cita o de una página;
     · «página ___» u «hoja ___»: una pregunta que pide la página.
   Y comprueba que cada pestaña Recursos siga trayendo sus páginas, para
   que nadie las borre sin querer al limpiar lo demás.

   D01 y D08 van en la tabla como control: nunca citaron páginas.

   Al final se ensaya: se cuela una página en cada clase de archivo y
   se comprueba que sale roja; se pone una página dentro de Recursos y
   se comprueba que NO salta.

   Uso: node _dev/verifica-citas-sin-pagina.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..');

/* Las misiones que citan leyes, reglamentos, el CNB o un programa, y las
   dos de control. `recursos` es cuántas páginas («pág. N» o «págs. N…»)
   trae hoy su pestaña Recursos: puede subir, no bajar.
   `excepciones` son trozos exactos que nombran una hoja y no son una
   cita: las hojas de la propia ficha («Sin mirar la hoja 2…»). Las
   preguntas cuyo dato era la página (D04, D09 y D13) ya piden el
   artículo, el numeral, el inciso o el apartado, y salieron de esta
   lista. La lista solo baja: si un trozo ya no está en la misión, la
   sonda pide quitarlo de aquí. */
const MISIONES = [
  { carpeta: 'directiva-d03-estatuto', pagina: 'd03-estatuto.html', recursos: 63 },
  { carpeta: 'directiva-d04-ley-fundamental', pagina: 'd04-ley-fundamental.html', recursos: 30,
    excepciones: ['Sin mirar las hojas 2 y 3'] },
  { carpeta: 'directiva-d09-funciones-archivo', pagina: 'd09-funciones-archivo.html', recursos: 21,
    excepciones: ['Sin mirar la hoja 2'] },
  { carpeta: 'directiva-d13-cnb', pagina: 'd13-cnb.html', recursos: 36,
    excepciones: ['Sin mirar las hojas 2 a 5'] },
  { carpeta: 'directiva-d14-evaluacion-0158', pagina: 'd14-evaluacion-0158.html', recursos: 16 },
  { carpeta: 'directiva-pec-guia-2008', pagina: 'pec-guia-2008.html', recursos: 20 },
  { carpeta: 'media-publicidad-propaganda', pagina: 'publicidad-propaganda.html', recursos: 20, ficha: 'fichas/ficha-publicidad-propaganda.html',
    excepciones: ['idea, boceto, prueba y mejora (hoja 6)', 'La hoja 6 es de trabajo', '(con su página impresa y su hoja del PDF)'] },
  { carpeta: 'directiva-d01-concurso', pagina: 'd01-concurso.html', recursos: 0 },
  { carpeta: 'directiva-d08-pec-poa-pcc', pagina: 'd08-pec-poa-pcc.html', recursos: 0 }
];

const NUM = '\\d+(?:(?:, | y | a )\\d+)*';
/* Lo que no puede quedar fuera de Recursos. Cada regla con su nombre,
   para que el fallo diga qué encontró. */
const REGLAS = [
  ['«pág.» con número', /(?<![\p{L}])p[áa]gs?\.\s*\d/giu],
  ['«página N» como lugar de una cita', new RegExp('(?<![\\p{L}])p[áa]ginas?\\s+(?:impresas?\\s+)?' + NUM + '(?!\\s+de\\s+\\d)', 'giu')],
  ['«hoja N» como lugar de una cita', new RegExp('(?<![\\p{L}])hojas?\\s+' + NUM + '(?!\\s+de\\s+\\d)', 'giu')],
  ['«impresa» junto a una página', /\d+\s+impresas?(?![\p{L}])/giu],
  ['«del PDF» después de una cita', /(?:\d|[)\]]|(?<![\p{L}])(?:p[áa]ginas?|hojas?))\s*del PDF/giu],
  /* Una pregunta cuyo dato es la página: «está en la página ___ del PDF»,
     «en la página impresa ___». El espacio para escribir no es un número,
     y por eso las reglas de arriba no lo veían. */
  ['«página ___» como dato de una pregunta', /(?<![\p{L}])(?:p[áa]ginas?|hojas?)\s+(?:impresas?\s+)?_{2,}/giu]
];

/* ── lo visible de cada archivo ─────────────────────────────── */

/* Los comentarios de un guion, sin confundir un «//» dentro de una cadena
   (una dirección web) con un comentario. */
function sinComentariosJs(src) {
  let out = '', i = 0;
  const n = src.length;
  while (i < n) {
    const c = src[i], d = src[i + 1];
    if (c === "'" || c === '"' || c === '`') {
      let j = i + 1;
      while (j < n && src[j] !== c) { if (src[j] === '\\') j++; j++; }
      out += src.slice(i, j + 1); i = j + 1; continue;
    }
    if (c === '/' && d === '*') { const j = src.indexOf('*/', i + 2); i = j < 0 ? n : j + 2; out += ' '; continue; }
    if (c === '/' && d === '/') { const j = src.indexOf('\n', i); i = j < 0 ? n : j; continue; }
    out += c; i++;
  }
  return out;
}
const sinComentariosHtml = s => s.replace(/<!--[\s\S]*?-->/g, ' ');
/* El pie de cada hoja de una ficha armada («Página 3», «Hoja 2 de 4») numera
   el papel que sale de la fotocopiadora: no es el lugar de una cita. Se
   quita solo cuando va SOLO en su elemento. */
const sinPieDeHoja = s => s.replace(/>\s*(?:P[áa]gina|Hoja) \d+(?: de \d+)?\s*</g, '><');

/* El bloque de Recursos: desde su <div class="sec" id="s-recursos"> hasta
   que cierra ese mismo div, contando aperturas y cierres. */
function partePorRecursos(html) {
  const abre = /<div\b[^>]*\bid="s-recursos"[^>]*>/.exec(html);
  if (!abre) return { fuera: html, recursos: '' };
  const re = /<(\/?)div\b[^>]*>/gi;
  re.lastIndex = abre.index + abre[0].length;
  let hondo = 1, m;
  while ((m = re.exec(html))) {
    hondo += m[1] ? -1 : 1;
    if (!hondo) {
      const fin = m.index + m[0].length;
      return { fuera: html.slice(0, abre.index) + html.slice(fin), recursos: html.slice(abre.index, fin) };
    }
  }
  return { fuera: html.slice(0, abre.index), recursos: html.slice(abre.index) };
}

/* Los archivos de una misión, ya leídos: { 'ruta': texto }. */
function leeMision(m) {
  const dir = 'misiones/' + m.carpeta;
  const lee = rel => fs.readFileSync(path.join(RAIZ, rel), 'utf8');
  const hay = rel => fs.existsSync(path.join(RAIZ, rel));
  const a = { pagina: lee(dir + '/' + m.pagina), datos: {}, dibujos: {}, ficha: null };
  const js = path.join(RAIZ, dir, 'js');
  for (const f of fs.readdirSync(js).sort()) if (f.endsWith('.js')) a.datos[dir + '/js/' + f] = lee(dir + '/js/' + f);
  if (hay(dir + '/img')) for (const f of fs.readdirSync(path.join(RAIZ, dir, 'img')).sort()) if (f.endsWith('.svg')) a.dibujos[dir + '/img/' + f] = lee(dir + '/img/' + f);
  const ficha = m.ficha || 'fichas/ficha-' + m.carpeta + '.html';
  if (hay(ficha)) a.ficha = [ficha, lee(ficha)];
  return a;
}

/* ── la revisión ────────────────────────────────────────────── */

function busca(texto, donde, fallos, excepciones) {
  const perdonados = [];
  for (const e of excepciones || []) {
    for (let i = texto.indexOf(e); i >= 0; i = texto.indexOf(e, i + 1)) perdonados.push([i, i + e.length]);
  }
  for (const [nombre, re] of REGLAS) {
    re.lastIndex = 0;
    let x;
    while ((x = re.exec(texto))) {
      if (perdonados.some(([i, j]) => x.index >= i && x.index < j)) continue;
      const trozo = texto.slice(Math.max(0, x.index - 50), x.index + x[0].length + 20).replace(/\s+/g, ' ').trim();
      fallos.push(donde + ': ' + nombre + ': «…' + trozo + '…»');
    }
  }
}

const cuentaPaginas = t => (t.match(/(?<![\p{L}])p[áa]gs?\.\s*\d/giu) || []).length;

function revisa(m, a) {
  const fallos = [];
  const dir = 'misiones/' + m.carpeta;
  const ex = m.excepciones || [];
  const { fuera, recursos } = partePorRecursos(sinComentariosHtml(a.pagina));
  busca(fuera, dir + '/' + m.pagina + ' (fuera de Recursos)', fallos, ex);
  for (const f of Object.keys(a.datos)) busca(sinComentariosJs(a.datos[f]), f, fallos, ex);
  for (const f of Object.keys(a.dibujos)) busca(sinComentariosHtml(a.dibujos[f]), f, fallos, ex);
  if (a.ficha) busca(sinPieDeHoja(sinComentariosHtml(a.ficha[1])), a.ficha[0], fallos, ex);
  const todo = [a.pagina].concat(Object.values(a.datos), Object.values(a.dibujos), a.ficha ? [a.ficha[1]] : []).join('\n');
  ex.filter(e => !todo.includes(e)).forEach(e => fallos.push(dir + ': la excepción «' + e + '» ya no está en la misión: quítela de la lista'));
  const enRecursos = cuentaPaginas(recursos);
  const recursosMal = m.recursos && (!recursos || enRecursos < m.recursos)
    ? dir + '/' + m.pagina + ': la pestaña Recursos trae ' + enRecursos + ' páginas y debe traer al menos ' + m.recursos
    : '';
  return { fallos, recursosMal, enRecursos };
}

/* ── la corrida de verdad ───────────────────────────────────── */

let rojos = 0;
const ok = (cond, msg, detalle) => {
  console.log((cond ? '  ✔ ' : '  ✘ ') + msg);
  if (!cond) {
    rojos++;
    [].concat(detalle || []).slice(0, 12).forEach(d => console.log('      · ' + d));
    if ([].concat(detalle || []).length > 12) console.log('      · … y ' + ([].concat(detalle).length - 12) + ' más');
  }
};

console.log('\n════ LAS CITAS NO LLEVAN NÚMERO DE PÁGINA (salvo en Recursos) ════\n');
const leidas = {};
for (const m of MISIONES) {
  const a = leidas[m.carpeta] = leeMision(m);
  const r = revisa(m, a);
  ok(!r.fallos.length, m.carpeta + ': ninguna cita visible fuera de Recursos lleva página' +
    (r.fallos.length ? ' (' + r.fallos.length + ' encontradas)' : ''), r.fallos);
  if (m.recursos) ok(!r.recursosMal, '  y su pestaña Recursos conserva sus páginas (' + r.enRecursos + ')', r.recursosMal);
}

/* ── ensayos: cada regla rota a propósito ───────────────────── */
console.log('\n── Ensayos ──');
const copia = a => JSON.parse(JSON.stringify(a));
const cambia = (texto, de, a, que) => {
  const r = texto.replace(de, a);
  if (r === texto) throw new Error('el ensayo «' + que + '» no encontró dónde cambiar');
  return r;
};
const D03 = MISIONES[0], D04 = MISIONES[1], D09 = MISIONES[2], D13 = MISIONES[3], PUB = MISIONES[6];
/* Cambia una pregunta de contenido.js (o un renglón de ficha.js) por el
   texto que tenía antes de diciembre de 2026, cuando su dato era la página. */
const vuelve = (m, archivo, nuevo, viejo) => a => {
  const f = 'misiones/' + m.carpeta + '/js/' + archivo;
  a.datos[f] = cambia(a.datos[f], nuevo, viejo, nuevo);
};
const ENSAYOS = [
  ['una tarjeta de Aprende de D03 vuelve a citar «pág. 5»', D03, true,
    a => { a.pagina = cambia(a.pagina, /(<p class="fuente-guia">[^<]*?)(\.<\/p>)/, '$1, pág. 5$2', 'tarjeta'); }],
  ['un porqué de Afianza de D03 dice «en la página 10 del PDF, columna izquierda»', D03, true,
    a => { const f = 'misiones/' + D03.carpeta + '/js/afianza-datos.js'; a.datos[f] = cambia(a.datos[f], /("porque":\{"[^"]+":")/, '$1Está en la página 10 del PDF, columna izquierda. ', 'porqué'); }],
  ['un porqué de Afianza de D03 vuelve a citar «(Ley, art. 7, pág. 5)»', D03, true,
    a => { const f = 'misiones/' + D03.carpeta + '/js/afianza-datos.js'; a.datos[f] = cambia(a.datos[f], /("porque":\{"[^"]+":")/, '$1(Ley, art. 7, pág. 5) ', 'porqué con cita'); }],
  ['una pregunta de contenido.js de D03 vuelve a citar «pág. 5»', D03, true,
    a => { const f = 'misiones/' + D03.carpeta + '/js/contenido.js'; a.datos[f] = cambia(a.datos[f], /norma:'/, "norma:'Ley, art. 7, pág. 5; ", 'contenido'); }],
  ['el bloque de la ficha (ficha.js) de D03 vuelve a citar «págs. 4 y 5»', D03, true,
    a => { const f = 'misiones/' + D03.carpeta + '/js/ficha.js'; a.datos[f] = cambia(a.datos[f], /<span class="norma">\(/, '<span class="norma">(Ley, art. 9, págs. 4 y 5; ', 'ficha.js'); }],
  ['un dibujo de D03 vuelve a poner el renglón «pág. 5»', D03, true,
    a => { const f = Object.keys(a.dibujos).find(k => /puzzle/.test(k)); a.dibujos[f] = cambia(a.dibujos[f], '</svg>', '<text x="10" y="10">pág. 5</text></svg>', 'dibujo'); }],
  ['la ficha armada de D03 vuelve a citar «pág. 5»', D03, true,
    a => { a.ficha[1] = cambia(a.ficha[1], /<span class="norma">\(/, '<span class="norma">(Ley, art. 7, pág. 5; ', 'ficha armada'); }],
  ['una cita del CNB en D13 vuelve a decir «pág. 13 impresa, hoja 14 del PDF»', D13, true,
    a => { const f = 'misiones/' + D13.carpeta + '/js/contenido.js'; a.datos[f] = cambia(a.datos[f], /norma:'/, "norma:'CNB, 2.1, pág. 13 impresa, hoja 14 del PDF; ", 'cnb'); }],
  ['una tabla de D13 vuelve a llevar una celda «hoja 15»', D13, true,
    a => { a.pagina = cambia(a.pagina, /(<td>CNB, [^<]*?)(<\/td>)/, '$1 (hoja 15)$2', 'celda'); }],
  ['un dato de D13 cita solo «13 impresa»', D13, true,
    a => { const f = 'misiones/' + D13.carpeta + '/js/contenido.js'; a.datos[f] = cambia(a.datos[f], /norma:'/, "norma:'CNB, 2.1, la 13 impresa; ", 'impresa'); }],
  ['un dato de D13 dice «en la página impresa 17», con la palabra entre medio', D13, true,
    a => { const f = 'misiones/' + D13.carpeta + '/js/contenido.js'; a.datos[f] = cambia(a.datos[f], /norma:'/, "norma:'CNB, 2.5, en la página impresa 17; ", 'pagina-impresa'); }],
  ['una cita de Publicidad vuelve a decir «hoja 8 del PDF»', PUB, true,
    a => { a.pagina = cambia(a.pagina, /(Programa oficial de Español: «Publicidad y propaganda»)/, '$1, hoja 8 del PDF', 'publicidad'); }],
  ['una excepción de D04 no tapa otra hoja escrita igual', D04, true,
    a => { const f = 'misiones/' + D04.carpeta + '/js/ficha.js'; a.datos[f] = cambia(a.datos[f], 'Sin mirar las hojas 2 y 3', 'Sin mirar las hojas 2 y 3. Repase la hoja 4', 'excepción'); }],
  // Las preguntas que pedían una página vuelven a su texto viejo: rojo.
  ['D04 vuelve a preguntar «el artículo 7 del Reglamento de Centros está en la página ___ del PDF»', D04, true,
    vuelve(D04, 'contenido.js', "q:'La clasificación «por su ubicación» es el numeral ___ del artículo 7 del Reglamento de Centros.'", "q:'El artículo 7 del Reglamento de Centros está en la página ___ del PDF.'")],
  ['D04 vuelve a preguntar «los artículos 44 y 45 de la Ley están en la página ___ del PDF»', D04, true,
    vuelve(D04, 'contenido.js', /q:'El artículo ___ de la Ley nombra la participación[^']*'/, "q:'Los artículos 44 y 45 de la Ley están en la página ___ del PDF.'")],
  ['D04 vuelve a preguntar «el artículo 16 de la Ley está en la página ___ del PDF»', D04, true,
    vuelve(D04, 'contenido.js', "q:'El año lectivo se regula en el artículo ___ de la Ley.'", "q:'El artículo 16 de la Ley está en la página ___ del PDF.'")],
  ['D04 vuelve a parear «Página 2 de la Ley»', D04, true,
    vuelve(D04, 'contenido.js', "{term:'Artículo 7 de la Ley',def:'Dice que la educación en los establecimientos oficiales es gratuita'", "{term:'Página 2 de la Ley',def:'Allí está el artículo de la gratuidad'")],
  ['D09 vuelve a preguntar «el artículo 65 está en la página ___ del PDF»', D09, true,
    vuelve(D09, 'contenido.js', /q:'El artículo 65 suma sus funciones[^']*'/, "q:'El artículo 65 está en la página ___ del PDF.'")],
  ['D09 vuelve a afirmar «el artículo 65 está en la página 8 del PDF, en la columna derecha»', D09, true,
    vuelve(D09, 'contenido.js', "{q:'El artículo 65 pertenece al Título III del reglamento.'", "{q:'El artículo 65 está en la página 8 del PDF, en la columna derecha.'")],
  ['la ficha de D09 vuelve a decir «la columna izquierda de la página 9 del PDF»', D09, true,
    vuelve(D09, 'ficha.js', "{ q: 'El artículo 65 forma parte del Título IV del reglamento.'", "{ q: 'El artículo 65 está en la columna izquierda de la página 9 del PDF.'")],
  ['la ficha de D09 vuelve a preguntar el pie «A. ___» de «la hoja del PDF»', D09, true,
    vuelve(D09, 'ficha.js', /\{ q: 'Para leer el reglamento en el diario oficial[^']*'/, "{ q: 'La hoja del PDF donde están los artículos 64 y 65 lleva impreso al pie «A. ___».'")],
  ['D13 vuelve a preguntar «la página impresa 13 es la hoja ___»', D13, true,
    vuelve(D13, 'contenido.js', "{q:'El CNB completo tiene ___ capítulos.'", "{q:'En este PDF, la página impresa 13 es la hoja ___.'")],
  ['D13 vuelve a preguntar «los doce principios están en la página impresa ___»', D13, true,
    vuelve(D13, 'contenido.js', "q:'Los doce principios del CNB están en el apartado 2.___.'", "q:'Los doce principios, definidos uno por uno, están en la página impresa ___.'")],
  ['D13 vuelve a decir «En la página impresa 34, la Educación Técnica…»', D13, true,
    vuelve(D13, 'contenido.js', "{q:'En el esquema de las áreas de Educación Básica (CNB, 5.1), la Educación Técnica", "{q:'En la página impresa 34, la Educación Técnica")],
  ['la pestaña Recursos de D03 pierde sus páginas', D03, true,
    a => { const { recursos } = partePorRecursos(a.pagina); a.pagina = a.pagina.replace(recursos, recursos.replace(/, págs?\. \d+(?:(?:, | y | a )\d+)*/g, '')); }],
  // Los que tienen que quedar en verde: la excepción funciona.
  ['una línea nueva con «págs. 7 y 8» dentro de Recursos de D03 NO salta', D03, false,
    a => { a.pagina = cambia(a.pagina, 'id="paginas-ley">', 'id="paginas-ley"><li><strong>Ley, art. 26, págs. 7 y 8:</strong> otra línea.</li>', 'recursos'); }],
  ['un comentario de código con «pág. 5» NO salta', D03, false,
    a => { const f = 'misiones/' + D03.carpeta + '/js/contenido.js'; a.datos[f] = '/* «Ley, art. 7, pág. 5» */\n// Reglamento, art. 65, pág. 17\n' + a.datos[f]; }],
  ['la «Hoja 2 de 4» de la ficha impresa NO salta', D03, false,
    a => { a.ficha[1] = a.ficha[1].replace('</body>', '<p>Hoja 2 de 4</p></body>'); }]
];
for (const [que, m, debeSalir, rompe] of ENSAYOS) {
  const a = copia(leidas[m.carpeta]);
  let r;
  try { rompe(a); r = revisa(m, a); } catch (e) { ok(false, 'ensayo: ' + que, e.message); continue; }
  const base = revisa(m, leidas[m.carpeta]);
  const salto = r.fallos.length > base.fallos.length || (!!r.recursosMal && !base.recursosMal);
  ok(salto === debeSalir, 'ensayo: ' + que + (debeSalir ? ' → rojo' : ' → verde'));
}

console.log(rojos ? '\n❌ ' + rojos + ' en rojo.\n' : '\n✅ Todo en verde.\n');
process.exit(rojos ? 1 : 0);
