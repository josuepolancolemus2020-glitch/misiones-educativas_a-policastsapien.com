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

   Las tablas de las fichas tampoco llevan una columna «Pág.»: el número
   no va pegado a «pág.» sino en la celda de abajo, y por eso las reglas
   de arriba no lo veían. En D14 y en el PEC (diciembre de 2026) esa
   columna se quitó o pasó a decir el punto o el paso: cada tabla se
   compara con lo decidido, en el bloque `js/ficha.js` y en la ficha
   armada. Y en D09 la sección Aprende no nombra el pie de La Gaceta
   («A. 1xx»): ese pie solo se nombra en Recursos.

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
    excepciones: ['Sin mirar la hoja 2'], aprendeSinPie: true },
  { carpeta: 'directiva-d13-cnb', pagina: 'd13-cnb.html', recursos: 36,
    excepciones: ['Sin mirar las hojas 2 a 5'] },
  { carpeta: 'directiva-d14-evaluacion-0158', pagina: 'd14-evaluacion-0158.html', recursos: 16, tablas: [
    { ancla: 'Qué se aprueba, para qué niveles y centros', cab: ['Punto', 'De qué trata'], col: 0, valores: ['PRIMERO', 'SEGUNDO', 'TERCERO', 'CUARTO', 'QUINTO', 'SEXTO', 'SÉPTIMO'] },
    /* Los considerandos: una sola columna «CONSIDERANDO (n)», sin «N.º» al
       lado y sin el «(n)» suelto. */
    { ancla: 'Artículo 157 de la Constitución de la República', cab: ['', 'Qué cita', 'Qué dice el acuerdo de esa norma'], col: 0,
      valores: ['CONSIDERANDO (1)', 'CONSIDERANDO (2)', 'CONSIDERANDO (3)', 'CONSIDERANDO (4)', 'CONSIDERANDO (5)'], considerandos: true },
    { ancla: 'Indaga acerca de los conocimientos previos', cab: ['Función', 'Cuándo', 'Para qué', 'Punto'], col: 3, valores: ['SEGUNDO', 'SEGUNDO', 'SEGUNDO'] },
    { ancla: 'emite en el mes de marzo el instructivo', cab: ['Punto', 'Lo que dispone'], col: 0, valores: ['QUINTO, numeral 1', 'QUINTO, numeral 2', 'SEXTO', 'SÉPTIMO'] }
  ] },
  { carpeta: 'directiva-pec-guia-2008', pagina: 'pec-guia-2008.html', recursos: 20, tablas: [
    { ancla: '«el árbol que es el centro educativo»', cab: ['', 'Lo que se hace en plenaria y en equipos', 'Paso'], col: 2, valores: ['Paso 2', 'Paso 2', 'Paso 2', 'Paso 2', 'Paso 2', 'Paso 2'] },
    { ancla: 'Permite que cada miembro tenga claro lo que se espera de él', cab: ['Instrumento', 'Para qué sirve, según la guía', 'Paso'], col: 2, valores: ['Paso 5', 'Paso 5', 'Paso 5'] },
    { ancla: 'Concreta las señas de identidad del centro', cab: ['Proyecto', 'Lo que dice la guía', 'Paso'], col: 2, valores: ['Paso 6', 'Paso 6', 'Paso 6'] }
  ] },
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

/* ── las tablas de las fichas ───────────────────────────────── */

/* Las cadenas entre comillas simples de un trozo de guion. */
const cadenasJs = t => [...t.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(x => x[1].replace(/\\(.)/g, '$1'));
const llanoHtml = t => t.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
/* Un encabezado de columna que dice la página: «Pág.», «Págs.», «Página». */
const CAB_PAGINA = /^\s*p[áa]g(?:s?\.?|inas?)\s*$/i;

/* Las tablas del bloque ficha.js: { cab, filas } por cada `tabla: { cab: [...] ... filas: [...] }`. */
function tablasBloque(src) {
  const out = [];
  const re = /cab:\s*\[([^\]]*)\]/g;
  let m;
  while ((m = re.exec(src))) {
    const fin = src.indexOf('] } }', m.index);
    const cuerpo = src.slice(m.index + m[0].length, fin < 0 ? undefined : fin);
    const filas = [...cuerpo.matchAll(/^\s*\[(.*)\],?\s*$/gm)].map(x => cadenasJs(x[1]));
    out.push({ cab: cadenasJs(m[1]), filas, texto: cuerpo });
  }
  return out;
}
/* Las tablas de la ficha armada: la fila de <th> es el encabezado. */
function tablasArmada(html) {
  return [...html.matchAll(/<table\b[\s\S]*?<\/table>/g)].map(t => {
    const filas = [...t[0].matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map(x => ({
      th: /<th\b/.test(x[1]), celdas: [...x[1].matchAll(/<t([hd])\b[^>]*>([\s\S]*?)<\/t\1>/g)].map(c => llanoHtml(c[2]))
    }));
    const cab = filas.find(f => f.th);
    return { cab: cab ? cab.celdas : [], filas: filas.filter(f => !f.th).map(f => f.celdas), texto: llanoHtml(t[0]) };
  });
}
/* Las tablas de una ficha, en el bloque y en la armada, contra lo decidido. */
function revisaTablas(m, a, fallos) {
  const bloqueF = 'misiones/' + m.carpeta + '/js/ficha.js';
  const fuentes = [];
  if (a.datos[bloqueF]) fuentes.push([bloqueF, tablasBloque(sinComentariosJs(a.datos[bloqueF]))]);
  if (a.ficha) fuentes.push([a.ficha[0], tablasArmada(sinComentariosHtml(a.ficha[1]))]);
  for (const [donde, tablas] of fuentes) {
    tablas.forEach(t => {
      const pag = t.cab.filter(c => CAB_PAGINA.test(c));
      if (pag.length) fallos.push(donde + ': una tabla tiene la columna «' + pag[0] + '» (' + t.cab.join(' | ') + ')');
    });
    for (const e of m.tablas || []) {
      const t = tablas.find(x => x.filas.some(f => f.some(c => c.includes(e.ancla))));
      const que = donde + ': la tabla de «' + e.ancla.slice(0, 40) + '»';
      if (!t) { fallos.push(que + ' no está'); continue; }
      if (t.cab.join(' | ') !== e.cab.join(' | ')) fallos.push(que + ' tiene el encabezado ' + JSON.stringify(t.cab) + ' y debe tener ' + JSON.stringify(e.cab));
      if (t.filas.length !== e.valores.length || t.filas.some(f => f.length !== e.cab.length)) fallos.push(que + ' no tiene ' + e.valores.length + ' filas de ' + e.cab.length + ' celdas');
      const malas = t.filas.map((f, i) => f[e.col] === e.valores[i] ? '' : '«' + f[e.col] + '» en vez de «' + e.valores[i] + '»').filter(Boolean);
      if (malas.length) fallos.push(que + ': ' + malas.join(', '));
      if (e.considerandos) {
        const sueltos = [].concat(...t.filas).filter(c => /^\(\d\)$/.test(c));
        if (sueltos.length || t.cab.some(c => /^N\.\s*º$/.test(c))) fallos.push(que + ': vuelve la columna «N.º» o el «(n)» suelto al lado de «CONSIDERANDO (n)»');
      }
    }
  }
}
/* D09: la sección Aprende no nombra el pie impreso de La Gaceta. */
function revisaPieAprende(m, a, fallos) {
  const p = sinComentariosHtml(a.pagina), i = p.indexOf('id="s-aprende"'), j = p.indexOf('id="s-estructura"');
  if (i < 0 || j < i) { fallos.push(m.carpeta + ': no se encontró la sección Aprende'); return; }
  const aprende = llanoHtml(p.slice(i, j));
  if (!/La fuente: el Reglamento de Centros Educativos/.test(aprende)) fallos.push(m.carpeta + ': no se encontró la tarjeta «La fuente»');
  (aprende.match(/A\. 1\d\d/g) || []).forEach(x => fallos.push(m.carpeta + ': la sección Aprende nombra el pie impreso «' + x + '»'));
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
  revisaTablas(m, a, fallos);
  if (m.aprendeSinPie) revisaPieAprende(m, a, fallos);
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
const D03 = MISIONES[0], D04 = MISIONES[1], D09 = MISIONES[2], D13 = MISIONES[3], D14 = MISIONES[4], PEC = MISIONES[5], PUB = MISIONES[6];
/* Le devuelve a una tabla de la ficha la columna «Pág.» con los números que
   tenía antes de diciembre de 2026, en el bloque ficha.js o en la armada.
   `quita` es la columna que la reemplazó («Punto», «Paso»), si la hay. */
const conPag = (m, ancla, numeros, donde, quita) => a => {
  if (donde === 'bloque') {
    const f = 'misiones/' + m.carpeta + '/js/ficha.js';
    const src = a.datos[f], k = src.indexOf(ancla), c = src.lastIndexOf('cab: [', k), fin = src.indexOf('] } }', k);
    if (k < 0 || c < 0 || fin < 0) throw new Error('el ensayo no encontró la tabla de «' + ancla + '»');
    let i = 0;
    let trozo = src.slice(c, fin).replace(/cab: \[([^\]]*)\]/, (x, cab) => 'cab: [' + (quita ? cab.replace(/, '[^']*'$/, '') : cab) + ", 'Pág.']")
      .replace(/^(\s*\[.*?)\](,?)$/gm, (x, fila, coma) => (quita ? fila.replace(/, '[^']*'$/, '') : fila) + ", '" + numeros[i++] + "']" + coma);
    if (i !== numeros.length) throw new Error('el ensayo no encontró las ' + numeros.length + ' filas de «' + ancla + '»');
    a.datos[f] = src.slice(0, c) + trozo + src.slice(fin);
  } else {
    const html = a.ficha[1], k = html.indexOf(ancla), c = html.lastIndexOf('<table', k), fin = html.indexOf('</table>', k);
    if (k < 0 || c < 0 || fin < 0) throw new Error('el ensayo no encontró la tabla de «' + ancla + '»');
    let i = 0;
    const trozo = html.slice(c, fin)
      .replace(/(<tr><th>[\s\S]*?)(?:<th>[^<]*<\/th>)?(<\/tr>)/, (x, ini, cierra) => (quita ? x.replace(/<th>[^<]*<\/th><\/tr>$/, '') : ini) + '<th>Pág.</th>' + cierra)
      .replace(/(<tr><td[\s\S]*?)(<\/tr>)/g, (x, ini, cierra) => (quita ? ini.replace(/<td[^>]*>[^<]*<\/td>$/, '') : ini) + '<td>' + numeros[i++] + '</td>' + cierra);
    if (i !== numeros.length) throw new Error('el ensayo no encontró las ' + numeros.length + ' filas de «' + ancla + '»');
    a.ficha[1] = html.slice(0, c) + trozo + html.slice(fin);
  }
};
const TABLAS_PAG = [
  [D14, 'la tabla «El acuerdo de un vistazo» de D14', 'Qué se aprueba, para qué niveles y centros', ['2', '2 y 3', '3 a 7', '7', '7 y 8', '8', '8']],
  [D14, 'la tabla de los considerandos de D14', 'Artículo 157 de la Constitución de la República', ['1', '1', '1 y 2', '2', '2']],
  [D14, 'la tabla de las tres funciones de D14', 'Indaga acerca de los conocimientos previos', ['2', '2 y 3', '3'], true],
  [D14, 'la tabla de las disposiciones finales de D14', 'emite en el mes de marzo el instructivo', ['7', '8', '8', '8']],
  [PEC, 'la tabla del paso 2 del PEC', '«el árbol que es el centro educativo»', ['17', '18', '18', '19', '19', '20 y 21'], true],
  [PEC, 'la tabla del paso 5 del PEC', 'Permite que cada miembro tenga claro lo que se espera de él', ['31 y 32', '33', '34'], true],
  [PEC, 'la tabla del paso 6 del PEC', 'Concreta las señas de identidad del centro', ['38', '45', '48 y 49'], true]
];
/* Le devuelve a la tabla de los considerandos la columna «N.º» con «(1)» a
   «(5)», al lado de la de «CONSIDERANDO (n)». */
const conNumero = donde => a => {
  const ancla = 'Artículo 157 de la Constitución de la República';
  if (donde === 'bloque') {
    const f = 'misiones/' + D14.carpeta + '/js/ficha.js';
    let s = cambia(a.datos[f], "cab: ['', 'Qué cita', 'Qué dice el acuerdo de esa norma']", "cab: ['N.º', '', 'Qué cita', 'Qué dice el acuerdo de esa norma']", 'N.º');
    for (let n = 1; n <= 5; n++) s = cambia(s, "['CONSIDERANDO (" + n + ")',", "['(" + n + ")', 'CONSIDERANDO (" + n + ")',", 'fila ' + n);
    a.datos[f] = s;
  } else {
    let s = cambia(a.ficha[1], '<tr><th></th><th>Qué cita</th>', '<tr><th>N.º</th><th></th><th>Qué cita</th>', 'N.º');
    for (let n = 1; n <= 5; n++) s = cambia(s, /(<tr>)(<td[^>]*>CONSIDERANDO \((\d)\)<\/td>)/, (x, tr, td, k) => tr + '<td>(' + k + ')</td>' + td.replace('CONSIDERANDO', 'CONSIDERANDO\u200b'), 'fila ' + n);
    a.ficha[1] = s.replace(/CONSIDERANDO\u200b/g, 'CONSIDERANDO');
    if (!a.ficha[1].includes(ancla)) throw new Error('el ensayo perdió la tabla');
  }
};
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
  // Las tablas de las fichas de D14 y del PEC vuelven a su columna «Pág.»: rojo.
  ...[].concat(...TABLAS_PAG.map(([m, nombre, ancla, numeros, quita]) => ['bloque', 'armada'].map(donde =>
    [nombre + ' vuelve a tener la columna «Pág.» con sus números (' + (donde === 'bloque' ? 'ficha.js' : 'ficha armada') + ')', m, true, conPag(m, ancla, numeros, donde, quita)]))),
  ['la tabla de los considerandos de D14 vuelve a tener la columna «N.º» con «(1)» a «(5)» al lado de «CONSIDERANDO (n)» (ficha.js)', D14, true, conNumero('bloque')],
  ['la tabla de los considerandos de D14 vuelve a tener la columna «N.º» con «(1)» a «(5)» al lado de «CONSIDERANDO (n)» (ficha armada)', D14, true, conNumero('armada')],
  ['la tabla de los considerandos de D14 vuelve a tener la columna «Pág.» al final, con «CONSIDERANDO (n)» (ficha.js)', D14, true,
    conPag(D14, 'Artículo 157 de la Constitución de la República', ['1', '1', '1 y 2', '2', '2'], 'bloque')],
  // D09: la tarjeta «La fuente» de Aprende vuelve a nombrar el pie impreso: rojo.
  ['«Cuánto mide» de D09 vuelve a decir «el pie impreso va de A. 174 a A. 182»', D09, true,
    a => { a.pagina = cambia(a.pagina, 'El PDF que guarda la plataforma tiene 9 páginas.</div>', 'El PDF que guarda la plataforma tiene 9 páginas; el pie impreso va de A. 174 a A. 182.</div>', 'cuánto mide'); }],
  ['el artículo 76 de D09 vuelve a decir «la del pie A. 182»', D09, true,
    a => { a.pagina = cambia(a.pagina, 'Las firmas están en la última hoja.', 'Las firmas están en la última hoja, la del pie A. 182.', 'artículo 76'); }],
  ['la pestaña Recursos de D03 pierde sus páginas', D03, true,
    a => { const { recursos } = partePorRecursos(a.pagina); a.pagina = a.pagina.replace(recursos, recursos.replace(/, págs?\. \d+(?:(?:, | y | a )\d+)*/g, '')); }],
  // Los que tienen que quedar en verde: la excepción funciona.
  ['una línea nueva con «págs. 7 y 8» dentro de Recursos de D03 NO salta', D03, false,
    a => { a.pagina = cambia(a.pagina, 'id="paginas-ley">', 'id="paginas-ley"><li><strong>Ley, art. 26, págs. 7 y 8:</strong> otra línea.</li>', 'recursos'); }],
  ['un comentario de código con «pág. 5» NO salta', D03, false,
    a => { const f = 'misiones/' + D03.carpeta + '/js/contenido.js'; a.datos[f] = '/* «Ley, art. 7, pág. 5» */\n// Reglamento, art. 65, pág. 17\n' + a.datos[f]; }],
  ['la «Hoja 2 de 4» de la ficha impresa NO salta', D03, false,
    a => { a.ficha[1] = a.ficha[1].replace('</body>', '<p>Hoja 2 de 4</p></body>'); }],
  ['el pie A. 181 de la pestaña Recursos de D09 NO salta', D09, false,
    a => { if (!/A\. 181/.test(partePorRecursos(a.pagina).recursos)) throw new Error('Recursos de D09 ya no nombra el A. 181'); }]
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
