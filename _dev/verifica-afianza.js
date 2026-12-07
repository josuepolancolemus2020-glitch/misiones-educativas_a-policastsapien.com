#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · «Afianza lo aprendido»: el motor y los datos, leídos
   ------------------------------------------------------------
   «Afianza lo aprendido» es la sección final de las misiones del
   Concurso de Directiva Docente: 16 actividades de asimilación hechas
   con el contenido de la misión. El motor vive en js/afianza/ (un
   núcleo, una pieza por tipo y la tolerancia a faltas) y cada misión
   trae solo sus datos. La primera que la estrena es D01.

   Esta sonda no abre el navegador: carga el motor y los datos en una
   caja y los lee. Lo que solo se ve tocando (que se resuelva con el
   dedo, que quepa en 360 px, que el porqué quede a la vista) lo mira
   verifica-afianza-navegador.

   1. EL MOTOR: los 16 tipos, cada uno con su pieza en su archivo; el
      núcleo no sabe nada de D01 ni de leyes; con datos que no cuadran
      se lanza un error y no se pinta nada.
   2. LOS DATOS DE D01: una actividad por tipo, en dos tandas de ocho,
      cada ítem con su porqué, cada actividad con su tema.
   3. ⚠️ CADA PORQUÉ LLEVA SU NORMA, y los artículos que se citan son
      de los que D01 ya usa (los que lista su pestaña Recursos). Lo
      pendiente de fuente oficial solo sale en la pantalla de
      información, marcado como no afirmado.
   4. ⚠️ SIN NOTA. Los textos fijos del motor no llevan cifras,
      porcentajes ni palabras que califiquen; los datos no felicitan ni
      regañan. Tampoco hay rayas largas, ni marcas de grado, ni tuteo.
   5. LA SOPA Y EL CRUCIGRAMA SON COHERENTES: cada palabra en su sitio,
      cada palabra de la sopa una sola vez, y en el crucigrama toda
      corrida de dos letras o más es una palabra de la lista.
   6. ⚠️ EL PUZZLE DE AGUJERO SIEMPRE TIENE SOLUCIÓN: se mezcla con
      movimientos legales. Se prueba con cientos de mezclas.
   7. LOS PUNTOS Y EL GUARDADO: llaves de XP únicas y distintas de las
      que ya usa D01, anotadas antes de pagar; una sola llave de
      guardado con {ok, total, hecha}; el resumen por tema suma bien.
   8. LA TOLERANCIA A FALTAS: las pruebas del encargo («ponderasion»
      vale, «sueldos» no, «veinte» y «20» valen, «21» no…).
   9. SE TOCA Y SE LEE: nada de arrastre en el motor, sin CSS externo,
      con foco visible, modo oscuro y movimiento reducido.
  10. LA SECCIÓN ESTÁ EN D01 Y SOLO AHÍ: su pestaña, su sitio al final,
      sus guiones en orden; ninguna otra misión del concurso la carga
      todavía y el motor compartido no sabe de ella.

   Al final se ensaya: se rompe cada regla a propósito sobre una copia
   en memoria y se comprueba que sale roja.

   Uso: node _dev/verifica-afianza.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const RAIZ = path.resolve(__dirname, '..');
const MOTOR = 'js/afianza';
const HOJA = 'css/afianza.css';
const TIPOS = ['puzzle-doble', 'puzzle-intercambio', 'puzzle-agujero', 'asociacion-simple', 'asociacion-compleja', 'memoria',
  'completar-texto', 'rellenar-huecos', 'identificar-elementos', 'ordenar-elementos', 'respuesta-escrita', 'sopa-letras',
  'crucigrama', 'exploracion', 'identificacion', 'pantalla-informacion'];
/* Las dos que solo se completan: se miran, no se aciertan. */
const SOLO_SE_COMPLETAN = ['exploracion', 'pantalla-informacion'];

/* Las misiones que ya estrenaron la sección. Las demás del concurso se
   pasan después, una por una: al pasar una, se anota aquí. */
const CON_AFIANZA = ['directiva-d01-concurso'];
const CARPETA = 'misiones/directiva-d01-concurso';
const PAGINA = CARPETA + '/d01-concurso.html';
const LLAVE = 'afianza_d01_v1';
/* Los motores que comparten todas las misiones: esta sección no los toca. */
const COMPARTIDOS = ['js/motor-mision.js', 'js/motor-interactivo.js'];
const TEMAS = ['juntas', 'clases', 'partes', 'adjudicacion'];

/* ⚠️ AVISADOS, NO CORREGIDOS. Los datos de D01 se copiaron tal cual, y el
   encargo pide no arreglar por cuenta propia lo que no cuadre, sino
   avisarlo. Aquí va lo avisado, con su razón, para que la sonda lo diga
   en cada corrida en vez de callarlo. Esta lista solo baja: si el dato
   se arregla, la sonda pide quitar su línea. */
const AVISADOS = {
  'Estatuto, art. 17': 'lo cita el porqué de CONCURSO en el crucigrama. El artículo dice eso en el PDF, pero D01 no lo usa en ninguna otra parte y su pestaña Recursos no lo lista.'
};

/* Las dos rayas que no se escriben en lo que se lee. Van por su número
   para que este archivo tampoco las lleve. */
const RAYAS = new RegExp('[' + String.fromCharCode(8212) + String.fromCharCode(8211) + ']');
/* Formas que solo existen hablando de tú, y órdenes de tú al empezar una
   instrucción. Las misiones que estrenan la sección son del maestro. */
const TUTEO = /\b(tú|tu|tus|ti|te|contigo|tienes|puedes|debes|quieres|sabes|haz|has|eres|estás|vas|elige|pulsa|ganaste|lograste|obtuviste|fíjate)\b/i;
const TUTEO_ORDEN = /(^|[.:»!?] )(Toca|Escribe|Elige|Marca|Ordena|Completa|Busca|Arma|Lee|Mira|Prueba|Intenta|Sigue|Vuelve|Recarga|Encuentra|Forma|Responde) /;
/* Palabras que califican. En los textos fijos del motor no puede ir
   ninguna; en los datos sí se habla de «puntaje» y de «calificación»,
   porque es lo que dice la norma del concurso, así que ahí solo se
   buscan las que felicitan o regañan a quien estudia. */
const CALIFICA = /(^|[^a-záéíóúñ])(notas?|calificaci[oó]n|calificad[oa]|puntajes?|punteo|puntos?|aciertos?|acert[oó]|correct[oa]s?|incorrect[oa]s?|aprobad[oa]|reprobad[oa]|excelente|sobresaliente|insuficiente|deficiente|muy bien|perfecto|bravo|felicidades|felicitaciones)(?![a-záéíóúñ])/i;
const ELOGIO = /(^|[^a-záéíóúñ])(excelente|sobresaliente|insuficiente|deficiente|muy bien|muy mal|bravo|genial|felicidades|felicitaciones|incorrect[oa]s?|respuesta correcta|acert[oó]|fall[oó]|su nota|su puntaje|su calificaci[oó]n)(?![a-záéíóúñ])/i;
const GRADO = /\d\s?[º°]|\b(primer|segundo|tercer|cuarto|quinto|sexto|séptimo|octavo|noveno) grado\b/i;

/* ── herramientas ────────────────────────────────────────────── */
const lee = rel => fs.readFileSync(path.join(RAIZ, rel), 'utf8');
const sinEtiquetas = s => String(s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const sinComentariosHtml = s => s.replace(/<!--[\s\S]*?-->/g, '');
const sinComentariosJs = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
const sinComentariosCss = s => s.replace(/\/\*[\s\S]*?\*\//g, '');
const rango = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

/* Todas las cadenas de un dato, con la ruta de cada una. */
function cadenas(v, ruta, saco) {
  saco = saco || [];
  if (typeof v === 'string') saco.push({ ruta: ruta || '', txt: v });
  else if (Array.isArray(v)) v.forEach((x, i) => cadenas(x, ruta + '[' + i + ']', saco));
  else if (v && typeof v === 'object') Object.keys(v).forEach(k => cadenas(v[k], ruta + '.' + k, saco));
  return saco;
}

/* El trozo de página de un elemento con id, hasta que cierra su etiqueta. */
function bloque(html, id, etiqueta) {
  const abre = new RegExp('<' + etiqueta + '\\b[^>]*\\bid="' + id + '"[^>]*>', 'i').exec(html);
  if (!abre) return null;
  const re = new RegExp('<(/?)' + etiqueta + '\\b[^>]*>', 'gi');
  re.lastIndex = abre.index + abre[0].length;
  let hondo = 1, m;
  while ((m = re.exec(html))) {
    hondo += m[1] ? -1 : 1;
    if (!hondo) return html.slice(abre.index, m.index + m[0].length);
  }
  return null;
}

/* Los números de artículo de un tramo: «77, 78 y 89», «71 a 89», «76
   numeral 2, y 77». Un numeral no es un artículo y no se cuenta. */
function numeros(tramo) {
  const out = [];
  tramo.replace(/,? numeral(?:es)? \d+(?: y \d+)*/g, '').split(/, y |, | y /).forEach(t => {
    const r = /^(\d+) a (\d+)$/.exec(t.trim()), u = /^(\d+)$/.exec(t.trim());
    if (r) rango(+r[1], +r[2]).forEach(n => out.push(n));
    else if (u) out.push(+u[1]);
  });
  return out;
}
/* Las citas con su norma: «Reglamento, arts. 91 y 92; Estatuto, art. 23». */
function citas(texto) {
  const out = [], re = /(Reglamento|Estatuto), arts?\. (\d+(?:(?: numeral(?:es)? \d+(?: y \d+)*)?(?:, y |, | y | a )\d+)*)/g;
  let m;
  while ((m = re.exec(String(texto)))) numeros(m[2]).forEach(n => out.push({ norma: m[1], n }));
  return out;
}
/* Los artículos que se nombran sin decir la norma (en la etiqueta de una
   pieza, «75 % art. 78», o en la nota de dónde salió cada dato). */
function sueltos(texto) {
  const out = [], re = /(Reglamento|Estatuto)?,? ?\barts?\. (\d+(?:(?:, y |, | y | a )\d+)*)/g;
  let m;
  while ((m = re.exec(String(texto)))) if (!m[1]) numeros(m[2]).forEach(n => out.push(n));
  return out;
}
/* Los artículos que la pestaña Recursos de la misión dice que usa. */
function declarados(pagina) {
  const de = (id, norma) => {
    const ul = bloque(pagina, id, 'ul') || '', set = new Set();
    (ul.match(/<strong>Arts?\.[^<]*<\/strong>/g) || []).forEach(s => citas(norma + ', ' + sinEtiquetas(s).replace(/^A/, 'a').replace(/:$/, '')).forEach(c => set.add(c.n)));
    return set;
  };
  return { Reglamento: de('normas-reglamento', 'Reglamento'), Estatuto: de('normas-estatuto', 'Estatuto') };
}

/* Los ítems de una actividad que deben traer su porqué. Va escrito aquí
   aparte, y no se le pregunta a la pieza: si la pieza se olvida de uno,
   se nota. */
function itemsDe(act) {
  const it = act.items || {}, hue = t => (String(t).match(/\{\d+\}/g) || []).map(m => m.slice(1, -1));
  switch (act.tipo) {
    case 'puzzle-doble': case 'puzzle-intercambio': return (it.piezas || []).map(p => String(p.id));
    case 'puzzle-agujero': return rango(1, it.columnas || 0).map(c => 'col' + c);
    case 'asociacion-simple': return (it.izquierda || []).map((_, i) => String(i));
    case 'asociacion-compleja': return (it.origenes || []).map((_, i) => String(i));
    case 'memoria': return (it.pares || []).map((_, i) => String(i));
    case 'exploracion': return (it.puntos || []).map(p => p.id);
    case 'identificacion': return (it.tarjetas || []).map(t => t.id);
    case 'completar-texto': case 'rellenar-huecos': return hue(it.texto);
    case 'identificar-elementos': return (it.texto || []).filter(x => x && typeof x === 'object').map(x => x.t);
    case 'ordenar-elementos': case 'respuesta-escrita': return (Array.isArray(it) ? it : []).map((_, i) => String(i));
    case 'sopa-letras': case 'crucigrama': return (it.palabras || []).map(p => p.palabra);
    case 'pantalla-informacion': return ['general'];
    default: return [];
  }
}
/* Donde tiene que estar la norma de un ítem: en su porqué o, en las dos
   de solo mirar, en la fuente de su tarjeta. */
const porquesDe = (act, id) => { const p = (act.porque || {})[id]; return Array.isArray(p) ? p : [p]; };
function normaDe(act, id) {
  let t = porquesDe(act, id).join(' ');
  if (act.tipo === 'exploracion') t += ' ' + (((act.items.puntos || []).find(p => p.id === id) || {}).fuente || '');
  if (act.tipo === 'pantalla-informacion') t += ' ' + (act.items.bloques || []).map(b => b.fuente).join(' ');
  return t;
}
/* Lo que se lee en la pantalla de una actividad. La nota de dónde salió
   cada dato (`fuente` de la actividad) y las notas de las respuestas son
   para quien mantiene la misión: no se pintan. */
function visibles(act) {
  const v = cadenas({ titulo: act.titulo, enunciado: act.enunciado, cierre: act.cierre, items: act.items, porque: act.porque }, act.tipo);
  return v.filter(c => !/\.(imagen|mezcla|k|direccion)$/.test(c.ruta));
}

/* ── la sopa: cada palabra, las veces que aparece en las ocho direcciones ── */
function vecesEnSopa(filas, palabra) {
  const n = filas.length, dirs = [[0, 1], [1, 0], [1, 1], [1, -1], [0, -1], [-1, 0], [-1, -1], [-1, 1]];
  let veces = 0;
  for (let f = 0; f < n; f++) for (let c = 0; c < n; c++) for (const [df, dc] of dirs) {
    let k = 0;
    while (k < palabra.length) { const ff = f + df * k, cc = c + dc * k; if (ff < 0 || cc < 0 || ff >= n || cc >= n || filas[ff][cc] !== palabra[k]) break; k++; }
    if (k === palabra.length) veces++;
  }
  return veces;
}
/* ── el crucigrama: todas las corridas de dos letras o más ── */
function corridas(filas) {
  const out = [], alto = filas.length, ancho = alto ? filas[0].length : 0, letra = (f, c) => f >= 0 && c >= 0 && f < alto && c < ancho && filas[f][c] !== '.';
  for (let f = 0; f < alto; f++) for (let c = 0; c < ancho; c++) {
    if (!letra(f, c)) continue;
    if (!letra(f, c - 1) && letra(f, c + 1)) { let w = '', k = c; while (letra(f, k)) w += filas[f][k++]; out.push('horizontal|' + f + '|' + c + '|' + w); }
    if (!letra(f - 1, c) && letra(f + 1, c)) { let w = '', k = f; while (letra(k, c)) w += filas[k++][c]; out.push('vertical|' + f + '|' + c + '|' + w); }
  }
  return out;
}
/* ── el puzzle de agujero: todos los cuadros a los que se llega deslizando ── */
function alcanzables(filas, columnas, hueco, vecinas) {
  const n = filas * columnas, meta = rango(0, n - 1).map(l => l === hueco ? -1 : l);
  const vistos = new Set([meta.join(',')]), cola = [meta];
  while (cola.length) {
    const e = cola.shift(), h = e.indexOf(-1);
    for (const v of vecinas(h, filas, columnas)) { const s = e.slice(); s[h] = s[v]; s[v] = -1; const k = s.join(','); if (!vistos.has(k)) { vistos.add(k); cola.push(s); } }
  }
  return { vistos, meta: meta.join(',') };
}
/* Un azar que se repite: la sonda tiene que dar lo mismo cada vez. */
function azarFijo(semilla) {
  let s = semilla >>> 0;
  /* Se toman los bits altos: los bajos de esta cuenta se repiten enseguida. */
  return n => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return (s >>> 16) % n; };
}

/* ── el motor y los datos, en una caja ───────────────────────── */
function montaMotor(a) {
  const errores = [], piezas = {}, guardado = {};
  const caja = {
    console, crypto: require('crypto').webcrypto,
    localStorage: { getItem: k => Object.prototype.hasOwnProperty.call(guardado, k) ? guardado[k] : null, setItem: (k, v) => { guardado[k] = String(v); } },
    document: { addEventListener() {}, querySelector: () => null, getElementById: () => null },
    matchMedia: () => ({ matches: false })
  };
  caja.window = caja;
  vm.createContext(caja);
  const corre = (nombre, src) => { try { vm.runInContext(src, caja, { filename: nombre }); } catch (e) { errores.push(nombre + ': ' + e.message); } };
  if (a.motor['tolerancia.js']) corre('tolerancia.js', a.motor['tolerancia.js']);
  if (a.motor['nucleo.js']) corre('nucleo.js', a.motor['nucleo.js']);
  /* Se apunta qué registra cada archivo, sin cambiar lo que hace el núcleo. */
  let archivo = '';
  if (caja.MetasAfianza) {
    const registrar = caja.MetasAfianza.registrar;
    caja.MetasAfianza.registrar = (tipo, pieza) => { piezas[tipo] = { pieza, archivo }; return registrar(tipo, pieza); };
  }
  Object.keys(a.motor).filter(f => f !== 'tolerancia.js' && f !== 'nucleo.js').sort().forEach(f => { archivo = f; corre(f, a.motor[f]); });
  corre('afianza-datos.js', a.datos);
  return { caja, piezas, errores, guardado, M: caja.MetasAfianza, Tol: caja.MetasAfianzaTolerancia, acts: Array.isArray(caja.AFIANZA_D01) ? caja.AFIANZA_D01 : [], meta: caja.AFIANZA_D01_META || {} };
}

/* ══════════════════════════════════════════════════════════════
   La revisión. Recibe los textos (los de verdad, o una copia rota en el
   ensayo) y devuelve la lista de lo que comprobó, con su resultado.
   ══════════════════════════════════════════════════════════════ */
function revisa(a) {
  const filas = [];
  const ok = (bien, txt, extra) => filas.push({ bien: !!bien, txt, extra });
  const titulo = t => filas.push({ titulo: t });

  const K = montaMotor(a), M = K.M, acts = K.acts, meta = K.meta;
  const de = t => acts.find(x => x.tipo === t);
  const codigo = {};
  Object.keys(a.motor).forEach(f => { codigo[f] = sinComentariosJs(a.motor[f]); });
  const todoElMotor = Object.keys(codigo).map(f => codigo[f]).join('\n');
  const pagina = sinComentariosHtml(a.pagina);
  const propio = sinComentariosJs(a.propio);

  /* ── 1 · el motor ──────────────────────────────────────────── */
  titulo('1 · El motor reutilizable: un núcleo y una pieza por tipo');
  const esperados = ['nucleo.js', 'tolerancia.js'].concat(TIPOS.map(t => t + '.js')).sort();
  ok(Object.keys(a.motor).sort().join() === esperados.join(), 'js/afianza/ trae el núcleo, la tolerancia y un archivo por cada uno de los 16 tipos', Object.keys(a.motor).filter(f => esperados.indexOf(f) < 0).concat(esperados.filter(f => !a.motor[f])));
  ok(!K.errores.length && M && typeof M.registrar === 'function' && typeof M.montar === 'function', 'el motor carga sin errores y ofrece MetasAfianza.registrar y MetasAfianza.montar', K.errores);
  const malRegistradas = TIPOS.filter(t => !K.piezas[t] || K.piezas[t].archivo !== t + '.js' || typeof K.piezas[t].pieza.montar !== 'function' || typeof K.piezas[t].pieza.validar !== 'function');
  ok(!malRegistradas.length && Object.keys(K.piezas).length === TIPOS.length && M && M.tipos().length === TIPOS.length, 'cada tipo tiene su pieza registrada, y cada pieza está en el archivo de su nombre', malRegistradas);
  const sabe = Object.keys(codigo).filter(f => /d01|directiva|reglamento|estatuto|concurso|marta|pinares|afianza_d/i.test(codigo[f]));
  ok(!sabe.length, 'el motor no sabe nada de D01 ni de leyes: todo eso llega en los datos', sabe);
  /* Con datos que no cuadran: error, y ni una sola cosa pintada. */
  const noLanza = [];
  let pintadas = 0;
  const lienzo = { closest: () => null, appendChild() { pintadas++; }, insertBefore() { pintadas++; }, set innerHTML(v) { pintadas++; }, set textContent(v) { pintadas++; } };
  acts.forEach(act => {
    const rota = JSON.parse(JSON.stringify(act)); rota.porque = {};
    let lanzo = false;
    try { M.montar(lienzo, rota, {}); } catch (e) { lanzo = !/createElement|document|is not a function/.test(e.message); }
    if (!lanzo) noLanza.push(act.tipo);
  });
  ok(M && acts.length && !noLanza.length && !pintadas, 'con datos que no cuadran, montar lanza un error y no pinta nada', noLanza.length ? noLanza : pintadas);

  /* ── 2 · los datos de D01 ──────────────────────────────────── */
  titulo('2 · Los datos de D01: 16 actividades en dos tandas');
  const tiposDatos = acts.map(x => x.tipo);
  ok(acts.length === 16 && TIPOS.every(t => tiposDatos.filter(x => x === t).length === 1), 'hay una actividad de cada uno de los 16 tipos, sin repetir', tiposDatos);
  const noCuadran = [];
  acts.forEach(act => { try { M.validar(act); } catch (e) { noCuadran.push(e.message); } });
  ok(M && acts.length && !noCuadran.length, 'los datos de cada actividad cuadran con lo que pide su pieza', noCuadran);
  const tandas = meta.tandas || [];
  const enTandas = [].concat.apply([], tandas.map(t => t.tipos || []));
  ok(tandas.length === 2 && tandas.every(t => (t.tipos || []).length === 8 && t.titulo && t.apertura) && enTandas.slice().sort().join() === TIPOS.slice().sort().join()
    && acts.every(x => tandas[x.tanda - 1] && tandas[x.tanda - 1].tipos.indexOf(x.tipo) >= 0), 'van en dos tandas de ocho, cada actividad en la suya', tandas.map(t => (t.tipos || []).length));
  const sinPorque = [];
  acts.forEach(act => { const ids = itemsDe(act); if (!ids.length) sinPorque.push(act.tipo + ': sin ítems'); ids.forEach(id => { if (!porquesDe(act, id).every(p => typeof p === 'string' && p.trim().length >= 12)) sinPorque.push(act.tipo + ' · ' + id); }); });
  ok(acts.length && !sinPorque.length, 'cada ítem trae su porqué', sinPorque);
  const sinTema = acts.filter(x => TEMAS.indexOf(x.tema) < 0).map(x => x.tipo);
  ok(acts.length && !sinTema.length && TEMAS.every(t => acts.some(x => x.tema === t)), 'cada actividad es de uno de los cuatro temas de la misión, y los cuatro tienen actividades', sinTema);
  const malCuenta = acts.filter(x => (SOLO_SE_COMPLETAN.indexOf(x.tipo) >= 0) !== (x.cuenta === false) || (x.cuenta ? !(x.aciertos_max > 0) : x.aciertos_max !== 0)).map(x => x.tipo);
  ok(acts.length && !malCuenta.length, 'cuentan todas menos las dos que solo se miran (la exploración y la pantalla de información)', malCuenta);
  const per = meta.personaje || {};
  ok(/Marta/.test(per.nombre || '') && /Los Pinares/.test(per.presentacion || '') && /inventad/.test(per.aviso || ''), 'el personaje es la profesora Marta, del centro «Los Pinares», y se dice que son inventados');
  const dibujos = acts.map(x => x.items && x.items.imagen).filter(Boolean).concat(per.retrato ? [per.retrato] : []);
  const sinDibujo = dibujos.filter(d => !a.svg[d.replace(/^img\//, '')]);
  ok(dibujos.length >= 5 && !sinDibujo.length, 'los dibujos que piden los datos están en la carpeta de la misión', sinDibujo);

  /* ── 3 · normas y artículos ────────────────────────────────── */
  titulo('3 · Cada porqué con su norma, y solo artículos que D01 ya usa');
  const sinNorma = [];
  acts.forEach(act => itemsDe(act).forEach(id => {
    /* En una secuencia cada paso trae el suyo, y cada uno dice su norma. */
    const trozos = act.tipo === 'ordenar-elementos' ? porquesDe(act, id) : [normaDe(act, id)];
    if (!trozos.every(t => /Reglamento|Estatuto/.test(t) && (!/\bart/.test(t) || citas(t).length))) sinNorma.push(act.tipo + ' · ' + id);
  }));
  ok(acts.length && !sinNorma.length, 'cada porqué dice su norma, y donde afirma algo de un artículo lo cita entero («Reglamento, art. 89»)', sinNorma);
  const usa = declarados(pagina), fuera = new Set();
  const todas = cadenas(acts, '').concat(Object.keys(a.svg).filter(n => /puzzle/.test(n)).map(n => ({ ruta: n, txt: sinEtiquetas(a.svg[n]) })));
  let citadas = 0;
  todas.forEach(c => {
    citas(c.txt).forEach(x => { citadas++; if (!usa[x.norma].has(x.n)) fuera.add(x.norma + ', art. ' + x.n); });
    sueltos(c.txt).forEach(n => { citadas++; if (!usa.Reglamento.has(n) && !usa.Estatuto.has(n)) fuera.add('art. ' + n); });
  });
  const nuevos = [...fuera].filter(x => !AVISADOS[x]), yaNo = Object.keys(AVISADOS).filter(x => !fuera.has(x));
  ok(usa.Reglamento.size > 20 && citadas > 40 && !nuevos.length, 'todos los artículos que citan las actividades y sus dibujos están entre los que la pestaña Recursos dice que usa D01' + (fuera.size - nuevos.length ? ' (menos ' + (fuera.size - nuevos.length) + ' ya avisado, abajo)' : ''), nuevos);
  ok(!yaNo.length, 'la lista de lo avisado y sin corregir solo trae lo que sigue pendiente', yaNo);
  Object.keys(AVISADOS).filter(x => fuera.has(x)).forEach(x => filas.push({ aviso: x + ': ' + AVISADOS[x] }));
  /* Lo que no tiene fuente oficial: solo en la pantalla de información. */
  const PENDIENTE = /2027|lector electr[oó]nico|temario/i;
  const info = de('pantalla-informacion'), bloques = info && info.items ? info.items.bloques || [] : [];
  const afirmado = [];
  acts.forEach(act => visibles(act).forEach(c => { if (PENDIENTE.test(c.txt)) afirmado.push(c.ruta); }));
  const pendientes = bloques.filter(b => b.pendiente === true);
  const soloAhi = afirmado.every(r => { const m = /^pantalla-informacion\.items\.bloques\[(\d+)\]/.exec(r); return m && bloques[+m[1]] && bloques[+m[1]].pendiente === true; });
  ok(pendientes.length >= 1 && afirmado.length >= 1 && soloAhi && pendientes.every(b => /^Pendiente de fuente oficial$/.test(b.fuente) && !citas(b.fuente).length),
    'lo pendiente de fuente oficial (el temario y la fecha de 2027, el lector electrónico) solo sale en la pantalla de información, en un bloque marcado como pendiente', afirmado);
  ok(/noAfirmado: 'No afirmado'/.test(codigo['pantalla-informacion.js'] || '') && /pendiente/.test(codigo['pantalla-informacion.js'] || '') && /T\.noAfirmado/.test(codigo['pantalla-informacion.js'] || ''), 'y la pieza le pone a ese bloque el sello «No afirmado»');

  /* ── 4 · sin nota, sin rayas, de usted ─────────────────────── */
  titulo('4 · Sin nota, sin rayas largas, sin grados y de usted');
  /* Los textos fijos: los del núcleo y los de cada pieza. El aviso de XP
     es el de toda la misión (sale fuera de la actividad), y no entra. */
  const fijos = [];
  if (M) Object.keys(M.textos || {}).forEach(k => { if (k !== 'xp') fijos.push({ ruta: 'núcleo.' + k, txt: String(M.textos[k]) }); });
  Object.keys(K.piezas).forEach(t => cadenas(K.piezas[t].pieza.textos || {}, t).forEach(c => fijos.push(c)));
  const conNota = fijos.filter(c => /\d|%/.test(c.txt) || CALIFICA.test(c.txt)).map(c => c.ruta + ': «' + c.txt + '»');
  ok(fijos.length > 60 && TIPOS.every(t => K.piezas[t] && K.piezas[t].pieza.textos) && !conNota.length, 'los textos fijos del motor no llevan cifras, porcentajes ni palabras que califiquen', conNota.length ? conNota : fijos.length);
  /* El núcleo sí nombra el tope en sus mensajes de error; lo que él pinta
     lo mira, tocando, verifica-afianza-navegador. */
  const cuentaEnPantalla = Object.keys(codigo).filter(f => f !== 'nucleo.js').filter(f => /aciertos_max\s*\+\s*['"]|['"]\s*\+\s*(?:act\.)?aciertos_max|st\.resueltos\)\.length\s*\+\s*['"]/.test(codigo[f]));
  ok(!cuentaEnPantalla.length, 'y ninguna pieza escribe en la pantalla cuántos ítems salieron', cuentaEnPantalla);
  const vis = [].concat.apply([], acts.map(visibles)).concat(cadenas({ tandas: tandas, nombre: per.nombre, presentacion: per.presentacion, aviso: per.aviso }, 'meta'));
  const elogios = vis.filter(c => ELOGIO.test(c.txt)).map(c => c.ruta);
  ok(vis.length > 200 && !elogios.length, 'los textos de las actividades no felicitan ni regañan: explican', elogios);
  const conRaya = cadenas([acts, meta], '').concat(fijos).filter(c => RAYAS.test(c.txt)).map(c => c.ruta);
  const rayaEnDibujo = Object.keys(a.svg).filter(n => RAYAS.test(a.svg[n]));
  ok(!conRaya.length && !rayaEnDibujo.length, 'ni una raya larga ni una semirraya, en los datos, en el motor ni en los dibujos', conRaya.concat(rayaEnDibujo));
  const conGrado = vis.concat(fijos).filter(c => GRADO.test(c.txt)).map(c => c.ruta);
  ok(!conGrado.length, 'sin marcas de grado', conGrado);
  /* Las órdenes de tú se escriben igual que una tercera persona («vuelve a
     la lista»), y la norma está llena de ellas: solo se buscan en los
     textos del motor, que son instrucciones. */
  const deTu = vis.concat(fijos).filter(c => TUTEO.test(c.txt)).concat(fijos.filter(c => TUTEO_ORDEN.test(c.txt))).map(c => c.ruta + ': «' + c.txt.slice(0, 50) + '»');
  ok(!deTu.length, 'se habla de usted, en el motor y en los datos', deTu);

  /* ── 5 · sopa y crucigrama ─────────────────────────────────── */
  titulo('5 · La sopa de letras y el crucigrama son coherentes');
  const sopa = de('sopa-letras'), S = sopa && sopa.items ? sopa.items : {}, cuad = S.cuadricula || [], pos = sopa && sopa.respuestas ? sopa.respuestas.posiciones || {} : {};
  ok(cuad.length === S.tamano && cuad.length > 0 && cuad.every(f => typeof f === 'string' && f.length === S.tamano && /^[A-Z]+$/.test(f)), 'la sopa es un cuadro de letras mayúsculas sin tildes, del tamaño que dice', S.tamano);
  const malSitio = [], repetidas = [];
  (S.palabras || []).forEach(p => {
    const w = p.palabra, d = pos[w];
    if (!d) { malSitio.push(w + ': sin posición'); return; }
    const df = Math.sign(d.fin[0] - d.inicio[0]), dc = Math.sign(d.fin[1] - d.inicio[1]);
    const largo = Math.max(Math.abs(d.fin[0] - d.inicio[0]), Math.abs(d.fin[1] - d.inicio[1])) + 1;
    let leida = '';
    for (let k = 0; k < largo; k++) leida += (cuad[d.inicio[0] + df * k] || '')[d.inicio[1] + dc * k] || '?';
    /* Solo hacia la derecha, hacia abajo o en diagonal abajo-derecha. */
    const derecha = df === 0 && dc === 1, abajo = df === 1 && dc === 0, diagonal = df === 1 && dc === 1 && d.fin[0] - d.inicio[0] === d.fin[1] - d.inicio[1];
    if (leida !== w || !(derecha || abajo || diagonal)) malSitio.push(w + ': se lee «' + leida + '»');
    const veces = vecesEnSopa(cuad, w);
    if (veces !== 1) repetidas.push(w + ': ' + veces + ' veces');
  });
  ok((S.palabras || []).length >= 6 && !malSitio.length, 'cada palabra de la sopa está donde dicen las respuestas, hacia la derecha, hacia abajo o en diagonal', malSitio);
  ok((S.palabras || []).length >= 6 && !repetidas.length, 'y cada palabra aparece una sola vez en toda la cuadrícula, se lea hacia donde se lea', repetidas);
  const cru = de('crucigrama'), C = cru && cru.items ? cru.items : {}, cc = C.cuadricula || [];
  ok(cc.length === C.filas && cc.length > 0 && cc.every(f => typeof f === 'string' && f.length === C.columnas && /^[A-Z.]+$/.test(f)), 'el crucigrama es un cuadro de letras sin tildes y casillas vacías, del tamaño que dice');
  const declaradas = (C.palabras || []).map(p => p.direccion + '|' + p.fila + '|' + p.columna + '|' + p.palabra);
  const halladas = corridas(cc);
  const sobran = halladas.filter(x => declaradas.indexOf(x) < 0), faltan = declaradas.filter(x => halladas.indexOf(x) < 0);
  ok(declaradas.length >= 6 && !faltan.length, 'cada palabra del crucigrama está en su sitio, con las letras de la cuadrícula', faltan);
  ok(halladas.length >= 6 && !sobran.length, 'y toda corrida de dos letras o más es una palabra de la lista: no quedan letras pegadas que no dicen nada', sobran);
  const nums = (C.palabras || []).map(p => p.numero), sinPista = (S.palabras || []).concat(C.palabras || []).filter(p => typeof p.pista !== 'string' || p.pista.length < 8 || new RegExp(p.palabra, 'i').test(p.pista)).map(p => p.palabra);
  ok(new Set(nums).size === nums.length && nums.length > 0 && !sinPista.length, 'cada palabra lleva su número y su pista, y la pista no dice la palabra', sinPista);

  /* ── 6 · el puzzle de agujero ──────────────────────────────── */
  titulo('6 · El puzzle de agujero siempre tiene solución');
  const ag = de('puzzle-agujero'), pz = K.piezas['puzzle-agujero'] ? K.piezas['puzzle-agujero'].pieza : {};
  const I = ag && ag.items ? ag.items : {};
  const hueco = Array.isArray(I.hueco) ? I.hueco[0] * I.columnas + I.hueco[1] : -1;
  const oculta = (I.piezas || []).filter(p => p.oculta), dondeOculta = oculta.length === 1 && ag.respuestas.posiciones[oculta[0].id];
  ok(I.filas === 2 && I.columnas === 3 && dondeOculta && dondeOculta[0] === I.hueco[0] && dondeOculta[1] === I.hueco[1], 'es de 2 por 3 y el hueco es el sitio de la pieza que se retira');
  let sinSolucion = [], armados = 0, distintos = new Set(), mezclas = 0;
  if (typeof pz.mezclar === 'function' && typeof pz.vecinas === 'function' && hueco >= 0) {
    const A = alcanzables(I.filas, I.columnas, hueco, pz.vecinas);
    for (let s = 1; s <= 400; s++) {
      let e;
      try { e = pz.mezclar(I.filas, I.columnas, hueco, azarFijo(s * 7919)); } catch (err) { sinSolucion.push('semilla ' + s + ': ' + err.message); continue; }
      const k = Array.from(e).join(',');
      mezclas++; distintos.add(k);
      if (!A.vistos.has(k)) sinSolucion.push(k);
      if (k === A.meta) armados++;
    }
  }
  ok(mezclas === 400 && !sinSolucion.length, 'en 400 mezclas, todas se pueden armar deslizando', sinSolucion.slice(0, 3));
  ok(mezclas === 400 && !armados && distintos.size > 40, 'ninguna sale ya armada y no sale siempre la misma', { armados, distintas: distintos.size });
  ok(/mezclar\(P\.filas, P\.columnas, hueco, ctx\.azar\)/.test(codigo['puzzle-agujero.js'] || '') && !/barajar|desordenar/.test(codigo['puzzle-agujero.js'] || ''), 'la pieza usa esa mezcla de movimientos legales y nunca un reparto al azar');
  ok(/verModelo: '[^']*Ver el modelo'/.test(codigo['puzzle-agujero.js'] || ''), 'y trae su botón «Ver el modelo»');

  /* ── 7 · los puntos y el guardado ──────────────────────────── */
  titulo('7 · Los puntos se pagan una vez y el avance se guarda en una sola llave');
  const claves = acts.map(x => x.xp_clave);
  const yaUsadas = claves.filter(c => /^(route|neuron|neuro|enfer|crit|form|lab|diag)_/.test(c) || a.contenido.indexOf(c) >= 0 || propio.indexOf(c) >= 0 || Object.keys(a.compartidos).some(f => a.compartidos[f].indexOf(c) >= 0));
  ok(claves.length === 16 && new Set(claves).size === 16 && claves.every(c => /^afianza_d01_[a-z_]+$/.test(c)) && !yaUsadas.length, 'las 16 llaves de XP son únicas, propias de la sección, y ninguna es de las que ya usa D01', yaUsadas);
  const nucleo = codigo['nucleo.js'] || '', iAnota = nucleo.indexOf('w.add(act.xp_clave)'), iPaga = nucleo.indexOf("llamar('pts'");
  ok(iAnota > 0 && iPaga > iAnota && /!\(w && w\.has\(act\.xp_clave\)\)/.test(nucleo), 'la llave se anota antes de llamar a pts(), y con la llave ya anotada no se vuelve a pagar');
  const guardan = (todoElMotor.match(/localStorage\.setItem\(/g) || []).length;
  ok(guardan === 1 && /localStorage\.setItem\(llave, JSON\.stringify\(o\)\)/.test(nucleo) && /o\[tipo\] = \{ ok: Math\.min\(total, Math\.max\(antes, ok\)\), total: total, hecha: true \};/.test(nucleo),
    'el motor guarda en una sola llave, la que le da la misión, y de cada actividad solo {ok, total, hecha} con el mejor intento', guardan);
  ok(new RegExp("DD_LLAVE_AFIANZA\\s*=\\s*'" + LLAVE + "'").test(propio) && /llave:\s*DD_LLAVE_AFIANZA/.test(propio), 'D01 guarda en ' + LLAVE);
  /* El resumen por tema, con un avance de mentira: es lo que suma el panel. */
  let resumen = null;
  if (M && acts.length === 16) {
    const g = {};
    acts.forEach((x, i) => { if (i % 2 === 0) g[x.tipo] = { ok: Math.max(0, x.aciertos_max - (i % 4 === 0 ? 1 : 0)), total: x.aciertos_max, hecha: true }; });
    K.guardado[LLAVE] = JSON.stringify(g);
    try { resumen = M.resumenPorTema(acts, LLAVE); } catch (e) { resumen = null; }
    var bienSumado = !!resumen && TEMAS.every(t => {
      const suyas = acts.filter(x => x.tema === t), hechas = suyas.filter(x => g[x.tipo]), r = resumen[t];
      return r && r.actividades === suyas.length && r.hechas === hechas.length && r.pendientes.length === suyas.length - hechas.length
        && r.ok === hechas.filter(x => x.cuenta).reduce((s, x) => s + g[x.tipo].ok, 0) && r.total === hechas.filter(x => x.cuenta).reduce((s, x) => s + x.aciertos_max, 0)
        && r.flojas.length === hechas.filter(x => x.cuenta && g[x.tipo].ok < x.aciertos_max).length;
    });
  }
  ok(bienSumado, 'el resumen por tema suma lo acertado a la primera de las actividades hechas, y dice cuáles faltan y cuáles conviene repetir', resumen);
  ok(/MetasAfianza\.resumenPorTema\(/.test(propio) && /Tema para repasar primero/.test(propio) && /ddAfianzaPorTema\(\)/.test(propio), 'y el panel de «qué falta para el 100 %» de D01 lo usa para decir qué tema repasar');
  const pestanas = (pagina.match(/<button class="nav-t[^>]*data-s="[^"]+"/g) || []).map(s => /data-s="([^"]+)"/.exec(s)[1]);
  const total = /const TOTAL_SECTIONS=(\d+);/.exec(a.contenido);
  ok(total && +total[1] === pestanas.filter(s => s !== 's-recursos').length && pestanas.indexOf('s-afianza') >= 0, 'el total de secciones de D01 cuenta la nueva: son todas las pestañas menos Recursos', total && total[1]);

  /* ── 8 · la tolerancia a faltas ────────────────────────────── */
  titulo('8 · La tolerancia a faltas de la respuesta escrita y de los huecos');
  const Tol = K.Tol || {}, escrita = de('respuesta-escrita'), preguntas = escrita && Array.isArray(escrita.items) ? escrita.items : [];
  const p0 = preguntas[0] || {}, p1 = preguntas[1] || {}, p2 = preguntas[2] || {};
  const prueba = (f, casos) => { try { return casos.filter(c => f(c) !== c[c.length - 1]).map(c => JSON.stringify(c)); } catch (e) { return ['reventó: ' + e.message]; } };
  const mNorm = prueba(c => Tol.norm(c[0]), [['  Ponderación  DE Méritos. ', 'ponderacion de meritos'], ['¿Veinte días?', 'veinte dias'], ['Güiro', 'guiro']]);
  ok(typeof Tol.norm === 'function' && !mNorm.length, 'se normaliza: minúsculas, sin tildes ni diéresis, sin signos y con los espacios recogidos', mNorm);
  const mDist = prueba(c => Tol.dist(c[0], c[1]), [['ponderacion', 'ponderasion', 1], ['departamental', 'departamenal', 1], ['lsita', 'lista', 1], ['tres', 'tres', 0], ['junta', 'jnuat', 2]])
    .concat(prueba(c => Tol.maxD(c[0]), [['20', 0], ['tres', 1], ['dos', 0], ['lectivo', 1], ['escritos', 2], ['ponderacion', 2]]));
  ok(typeof Tol.dist === 'function' && !mDist.length, 'la distancia cuenta 1 por letra cambiada, quitada o cruzada con su vecina, y se perdona 0, 1 o 2 según el largo de la palabra', mDist);
  const mVale = prueba(c => Tol.vale(c[0], c[1]), [
    ['ponderasion', p0, true], ['Tabla de Ponderación de Méritos', p0, true], ['sueldos', p0, false], ['tabla', p0, false],
    ['director departamenal', p1, true], ['El Director Departamental de Educación', p1, true], ['junta departamental', p1, false], ['el director', p1, false], ['la junta y el director departamental', p1, false],
    ['veinte', p2, true], ['20', p2, true], ['20 días hábiles', p2, true], ['21', p2, false], ['200', p2, false], ['', p2, false]]);
  ok(typeof Tol.vale === 'function' && preguntas.length === 4 && !mVale.length, 'las pruebas del encargo: «ponderasion» vale y «sueldos» no; «director departamenal» vale y «junta departamental» no; «veinte» y «20» valen y «21» no', mVale);
  const huecos = (de('rellenar-huecos') || { respuestas: {} }).respuestas.huecos || {};
  const mHueco = prueba(c => Tol.valeHueco(c[0], c[1]), [['lectibo', huecos['5'], true], ['Lectivo.', huecos['5'], true], ['electivo', huecos['5'], true], ['escolar', huecos['5'], false],
    ['tres', huecos['2'], true], ['3', huecos['2'], true], ['4', huecos['2'], false], ['trece', huecos['2'], false], ['por escrito', huecos['1'], true], ['', huecos['1'], false]]);
  ok(typeof Tol.valeHueco === 'function' && !mHueco.length, 'un hueco perdona una falta en la palabra, pero no otra palabra ni otro número', mHueco);
  ok(preguntas.filter(p => p.abierta).length === 1 && /autoevalua|Dije lo mismo/.test(codigo['respuesta-escrita.js'] || '') && /Tol\.vale\(/.test(codigo['respuesta-escrita.js'] || '') && /Tol\.valeHueco\(/.test(codigo['rellenar-huecos.js'] || ''),
    'las dos piezas que se escriben usan esa tolerancia, y la pregunta abierta la valora quien la responde, contra el modelo');

  /* ── 9 · se toca y se lee ──────────────────────────────────── */
  titulo('9 · Se resuelve tocando, sin CSS de fuera, con foco, oscuro y movimiento reducido');
  const arrastre = Object.keys(codigo).filter(f => /draggable|dragstart|dragover|ondrop|'drop'|pointermove|touchmove|mousemove/.test(codigo[f]));
  ok(!arrastre.length, 'en el motor no hay arrastre: todo responde al toque (y al teclado)', arrastre);
  const sinToque = TIPOS.filter(t => !/addEventListener\('click'/.test(codigo[t + '.js'] || ''));
  ok(!sinToque.length, 'cada pieza atiende el toque en sus botones', sinToque);
  ok(!/Math\.random/.test(todoElMotor) && /crypto\.getRandomValues/.test(nucleo), 'el azar sale de crypto, no de Math.random');
  ok(/'aria-live': 'polite'/.test(nucleo) && /role: 'status'/.test(nucleo), 'el porqué va en una región viva: quien oye la pantalla lo escucha');
  const hoja = sinComentariosCss(a.hoja);
  ok(!/@import|url\(\s*['"]?(https?:)?\/\//.test(hoja) && !/https?:\/\//.test(hoja), 'css/afianza.css no trae nada de fuera');
  ok(/:focus-visible\s*\{[^}]*outline:\s*3px solid/.test(hoja), 'el foco se ve');
  ok(/\[data-theme="dark"\]/.test(hoja) && /@media \(prefers-color-scheme: dark\)/.test(hoja), 'tiene modo oscuro, con el interruptor de la misión y con el del aparato');
  ok(/@media \(prefers-reduced-motion: reduce\)/.test(hoja), 'respeta «movimiento reducido»');
  ok(/min-height:\s*44px/.test(hoja) && /@media print\s*\{\s*\.af-raiz\s*\{\s*display:\s*none/.test(hoja), 'los botones nacen con 44 px de alto y la sección no sale en la hoja impresa');
  const sinRaiz = hoja.replace(/@media[^{]*\{/g, '').split('}').map(r => r.split('{')[0].trim()).filter(Boolean).filter(sel => /^[.#a-z\[]/i.test(sel) && sel.split(',').some(s => !/\.af-|^\s*(from|to|\d+%)\s*$/.test(s)));
  ok(!sinRaiz.length, 'y sus reglas solo tocan lo de la sección: ninguna se escapa al resto de la misión', sinRaiz.slice(0, 4));
  const malDibujo = [];
  Object.keys(a.svg).forEach(n => {
    const s = a.svg[n];
    if (/<script|href="https?:|url\(\s*['"]?https?:|<image/.test(s)) malDibujo.push(n + ': trae algo de fuera');
    (s.match(/font-size="[\d.]+"/g) || []).forEach(m => { if (parseFloat(m.slice(11)) < 11) malDibujo.push(n + ': letra de ' + m.slice(11, -1) + ' px'); });
    if (/puzzle/.test(n)) {
      if (!/viewBox="0 0 360 240"/.test(s)) malDibujo.push(n + ': no mide 360 por 240');
      const celdas = (s.match(/<rect [^>]*width="114" height="114" rx="14"[^>]*stroke-width="3"/g) || []).length;
      if (celdas !== 6) malDibujo.push(n + ': ' + celdas + ' celdas de 114 por 114');
    }
  });
  ok(Object.keys(a.svg).filter(n => /puzzle/.test(n)).length === 3 && /viewBox="0 0 360 300"/.test(a.svg['d01-despacho.svg'] || '') && !malDibujo.length, 'los dibujos son propios: tres puzzles de 360 por 240 con seis celdas, el despacho de 360 por 300, y ninguna letra de menos de 11 px', malDibujo);

  /* ── 10 · en D01, al final, y solo ahí ─────────────────────── */
  titulo('10 · La sección está al final de D01 y en ninguna otra misión');
  const guiones = (pagina.match(/<script src="[^"]+"/g) || []).map(s => s.slice(13, -1));
  const enOrden = ['../../js/motor-mision.js', 'js/contenido.js', '../../js/afianza/tolerancia.js', '../../js/afianza/nucleo.js'].concat(TIPOS.map(t => '../../js/afianza/' + t + '.js'), ['js/afianza-datos.js', 'js/d01-concurso-propio.js']);
  const lugares = enOrden.map(g => guiones.findIndex(s => s.split('?')[0] === g));
  const piezasTrasNucleo = TIPOS.every(t => { const i = guiones.findIndex(s => s.split('?')[0] === '../../js/afianza/' + t + '.js'); return i > lugares[3] && i < lugares[lugares.length - 2]; });
  ok(lugares.every(i => i >= 0) && lugares[0] < lugares[1] && lugares[1] < lugares[2] && lugares[2] < lugares[3] && piezasTrasNucleo && lugares[lugares.length - 2] < lugares[lugares.length - 1],
    'D01 carga la tolerancia, el núcleo, las 16 piezas, sus datos y su guion propio, en ese orden', enOrden.filter((g, i) => lugares[i] < 0));
  const sinSello = guiones.filter(s => /afianza/.test(s) && !/\?v=\d+$/.test(s));
  ok(/<link rel="stylesheet" href="\.\.\/\.\.\/css\/afianza\.css\?v=\d+">/.test(pagina) && !sinSello.length, 'y su hoja de estilos, todo con su sello de versión', sinSello);
  const iEval = pagina.indexOf('id="s-evaluacion"'), iAf = pagina.indexOf('id="s-afianza"'), iRec = pagina.indexOf('id="s-recursos"');
  const seccion = iAf > 0 && iRec > iAf ? pagina.slice(iAf, iRec) : '';
  ok(iEval > 0 && iAf > iEval && iRec > iAf && pestanas.indexOf('s-afianza') === pestanas.indexOf('s-evaluacion') + 1 && /id="afianzaD01"/.test(seccion) && /Afianza lo aprendido/.test(seccion),
    'la sección «Afianza lo aprendido» va después de Evaluación, con su pestaña, y es la última de estudio');
  const evaluacion = iEval > 0 && iAf > iEval ? pagina.slice(iEval, iAf) : '';
  ok(/onclick="go\('s-afianza'\)"/.test(evaluacion.slice(evaluacion.lastIndexOf('next-sec-btn'))) && /onclick="openDiploma\(\)"/.test(seccion), 'la flecha del final de Evaluación lleva a ella, y la suya abre la constancia');
  ok(/MetasAfianza\.montarSeccion\(/.test(propio) && /window\.AFIANZA_D01\b/.test(propio) && /seccion:\s*'s-afianza'/.test(propio) && /Esta sección no cargó/.test(propio), 'el guion de D01 la monta con sus datos, y si algo no carga lo dice en vez de dejar un hueco');
  const cargan = Object.keys(a.misiones).filter(m => /js\/afianza\/|css\/afianza\.css|afianza-datos/.test(a.misiones[m])).sort();
  ok(Object.keys(a.misiones).length > 60 && cargan.join() === CON_AFIANZA.slice().sort().join(), 'ninguna otra misión carga la sección: las demás del concurso se pasan después, una por una', cargan);
  const metido = Object.keys(a.compartidos).filter(f => /afianza/i.test(a.compartidos[f]));
  ok(Object.keys(a.compartidos).length === COMPARTIDOS.length && !metido.length, 'el motor compartido (motor-mision y motor-interactivo) no sabe de la sección', metido);
  /* Y en la rama: un cambio que toca la sección no toca además el motor
     compartido ni otra misión del concurso. Solo se puede mirar con git y
     con la rama main a mano; si no, se dice. */
  const T = a.tocados, deLaSeccion = f => /^js\/afianza\/|^css\/afianza\.css$|\/afianza-datos\.js$/.test(f);
  const ajenos = T.lista.filter(f => COMPARTIDOS.indexOf(f) >= 0 || (/^misiones\/directiva-[^/]+\//.test(f) && CON_AFIANZA.indexOf(f.split('/')[1]) < 0) || /^fichas\/ficha-directiva-(?!d01-)/.test(f));
  ok(!(T.lista.some(deLaSeccion) && ajenos.length), 'el cambio que trae la sección no toca el motor compartido ni otra misión del concurso' + (T.pudo ? '' : ' (sin la rama main a mano no se pudo comparar)'), ajenos);

  return filas;
}

/* ── lo que hay de verdad en el repositorio ──────────────────── */
function tocadosEnGit() {
  const git = (...args) => execFileSync('git', args, { cwd: RAIZ, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  try {
    const base = git('merge-base', 'origin/main', 'HEAD');
    const lista = git('diff', '--name-only', base).split('\n').concat(git('ls-files', '--others', '--exclude-standard').split('\n')).filter(Boolean);
    return { pudo: true, lista };
  } catch (e) { return { pudo: false, lista: [] }; }
}
function deVerdad() {
  const motor = {}, svg = {}, misiones = {}, compartidos = {};
  fs.readdirSync(path.join(RAIZ, MOTOR)).filter(f => /\.js$/.test(f)).forEach(f => { motor[f] = lee(MOTOR + '/' + f); });
  const img = path.join(RAIZ, CARPETA, 'img');
  if (fs.existsSync(img)) fs.readdirSync(img).filter(f => /\.svg$/.test(f)).forEach(f => { svg[f] = lee(CARPETA + '/img/' + f); });
  /* De cada misión, sus páginas: es ahí donde se carga (o no) la sección. */
  fs.readdirSync(path.join(RAIZ, 'misiones')).forEach(m => {
    const dir = path.join(RAIZ, 'misiones', m);
    if (!fs.statSync(dir).isDirectory()) return;
    misiones[m] = fs.readdirSync(dir).filter(f => /\.html$/.test(f)).map(f => lee('misiones/' + m + '/' + f)).join('\n') + (fs.existsSync(path.join(dir, 'js', 'afianza-datos.js')) ? '\nafianza-datos' : '');
  });
  COMPARTIDOS.forEach(f => { compartidos[f] = lee(f); });
  return { motor, svg, misiones, compartidos, hoja: lee(HOJA), datos: lee(CARPETA + '/js/afianza-datos.js'), pagina: lee(PAGINA), contenido: lee(CARPETA + '/js/contenido.js'), propio: lee(CARPETA + '/js/d01-concurso-propio.js'), tocados: tocadosEnGit() };
}
const copia = a => JSON.parse(JSON.stringify(a));

/* ══════════════════════════════════════════════════════════════
   El ensayo: cada regla, rota a propósito.
   ══════════════════════════════════════════════════════════════ */
function cambia(txt, de, a) {
  if (typeof de === 'string' ? !txt.includes(de) : !de.test(txt)) throw new Error('el ensayo no encontró qué romper: ' + de);
  return txt.replace(de, a);
}
/* Rompe los datos ya cargados: se añade al final del archivo de datos un
   trozo que los cambia, como si se hubieran escrito mal. */
const enDatos = (a, js) => { a.datos += '\n;(function(A, M){ var de = function(t){ return A.filter(function(x){ return x.tipo === t; })[0]; };\n' + js + '\n})(window.AFIANZA_D01, window.AFIANZA_D01_META);'; };
const RAYA = String.fromCharCode(8212);

const ENSAYOS = [
  ['se borra el archivo de una pieza', /un archivo por cada uno de los 16 tipos/, a => { delete a.motor['memoria.js']; }],
  ['una pieza se registra con el nombre de otra', /cada tipo tiene su pieza registrada/, a => { a.motor['memoria.js'] = cambia(a.motor['memoria.js'], "MetasAfianza.registrar('memoria'", "MetasAfianza.registrar('identificacion'"); }],
  ['una pieza tiene un error de sintaxis', /carga sin errores/, a => { a.motor['crucigrama.js'] += '\n}'; }],
  ['el núcleo aprende una ley', /no sabe nada de D01 ni de leyes/, a => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], "si: 'Así es.'", "si: 'Así es, dice el Reglamento.'"); }],
  ['una pieza deja de comprobar sus datos', /lanza un error y no pinta nada/, a => { a.motor['memoria.js'] = cambia(a.motor['memoria.js'], /validar: function \(act, exigir\) \{/, 'validar: function (act, exigir) { return 6;'); }],
  ['falta la actividad de un tipo', /una actividad de cada uno de los 16 tipos/, a => { enDatos(a, "A.splice(A.indexOf(de('memoria')), 1);"); }],
  ['una actividad declara más aciertos de los que tiene', /cuadran con lo que pide su pieza/, a => { enDatos(a, "de('memoria').aciertos_max = 7;"); }],
  ['una tanda se queda con siete', /dos tandas de ocho/, a => { enDatos(a, 'M.tandas[1].tipos.pop();'); }],
  ['un ítem pierde su porqué', /cada ítem trae su porqué/, a => { enDatos(a, "delete de('sopa-letras').porque.DESIERTO;"); }],
  ['una actividad se queda sin tema', /uno de los cuatro temas/, a => { enDatos(a, "de('memoria').tema = 'repaso';"); }],
  ['la exploración empieza a contar', /las dos que solo se miran/, a => { enDatos(a, "de('exploracion').cuenta = true; de('exploracion').aciertos_max = 6;"); }],
  ['se calla que el personaje es inventado', /se dice que son inventados/, a => { enDatos(a, "M.personaje.aviso = 'La directora Marta.';"); }],
  ['falta el dibujo de un puzzle', /los dibujos que piden los datos/, a => { delete a.svg['d01-puzzle-juntas.svg']; }],
  ['un porqué afirma sin decir la norma', /cada porqué dice su norma/, a => { enDatos(a, "de('memoria').porque[0] = 'Porque así se hace siempre en los concursos.';"); }],
  ['un porqué cita un artículo a medias', /lo cita entero/, a => { enDatos(a, "de('memoria').porque[0] = 'Lo dice el Reglamento en su art. 73, claramente.';"); }],
  ['se cita un artículo que D01 no usa', /dice que usa D01/, a => { enDatos(a, "de('memoria').porque[0] = 'Así lo manda la norma. (Reglamento, art. 140)';"); }],
  ['la etiqueta de una pieza nombra un artículo que D01 no usa', /dice que usa D01/, a => { enDatos(a, "de('puzzle-agujero').items.piezas[3].etiqueta = '75 % art. 178';"); }],
  ['el temario de 2027 se afirma en otra actividad', /solo sale en la pantalla de información/, a => { enDatos(a, "de('memoria').cierre = 'Con esto ya domina el temario del concurso.';"); }],
  ['el bloque pendiente pasa por dato firme', /solo sale en la pantalla de información/, a => { enDatos(a, "de('pantalla-informacion').items.bloques[2].pendiente = false;"); }],
  ['la pieza deja de sellar lo no afirmado', /el sello «No afirmado»/, a => { a.motor['pantalla-informacion.js'] = cambia(a.motor['pantalla-informacion.js'], /T\.noAfirmado/g, "''"); }],
  ['el núcleo dice cuántas van', /no llevan cifras, porcentajes ni palabras que califiquen/, a => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], "hecha: 'Hecha'", "hecha: 'Hecha: 6 de 6'"); }],
  ['una pieza celebra con «Excelente»', /no llevan cifras, porcentajes ni palabras que califiquen/, a => { a.motor['memoria.js'] = cambia(a.motor['memoria.js'], "noPareja: 'No son pareja.'", "noPareja: 'No son pareja.', bien: 'Excelente.'"); }],
  ['una pieza escribe el conteo en la pantalla', /escribe en la pantalla cuántos ítems/, a => { a.motor['memoria.js'] += "\nfunction afResumen(act) { return 'Lleva ' + act.aciertos_max + ' parejas'; }"; }],
  ['un cierre felicita con nota', /no felicitan ni regañan/, a => { enDatos(a, "de('memoria').cierre = '¡Excelente! Encontró todas.';"); }],
  ['se cuela una raya larga en un porqué', /ni una raya larga/, a => { enDatos(a, "de('memoria').porque[1] += ' " + RAYA + " y nada más.';"); }],
  ['un enunciado nombra un grado', /sin marcas de grado/, a => { enDatos(a, "de('memoria').enunciado += ' Como en 6º.';"); }],
  ['un texto del motor habla de tú', /se habla de usted/, a => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], "otraVez: 'Puede probar otra vez.'", "otraVez: 'Puedes probar otra vez.'"); }],
  ['una letra de la sopa se cambia', /está donde dicen las respuestas/, a => { enDatos(a, "var c = de('sopa-letras').items.cuadricula; c[8] = c[8].replace('DESIERTO', 'DESIERTA');"); }],
  ['una palabra de la sopa va al revés', /está donde dicen las respuestas/, a => { enDatos(a, "var c = de('sopa-letras').items.cuadricula; c[4] = c[4].replace('ESTATUTO', 'OTUTATSE'); var p = de('sopa-letras').respuestas.posiciones.ESTATUTO; var t = p.inicio; p.inicio = p.fin; p.fin = t;"); }],
  ['una palabra de la sopa sale dos veces', /una sola vez en toda la cuadrícula/, a => { enDatos(a, "var c = de('sopa-letras').items.cuadricula; c[6] = 'DESIERTO' + c[6].slice(8);"); }],
  ['una palabra del crucigrama no cuadra con la cuadrícula', /cada palabra del crucigrama está en su sitio/, a => { enDatos(a, "de('crucigrama').items.palabras[2].palabra = 'MARZO';"); }],
  ['en el crucigrama quedan dos letras pegadas que no son palabra', /toda corrida de dos letras o más/, a => { enDatos(a, "var c = de('crucigrama').items.cuadricula; c[9] = c[9].slice(0, 9) + 'S'; c[8] = c[8].slice(0, 9) + 'E';"); }],
  ['una pista dice la palabra', /la pista no dice la palabra/, a => { enDatos(a, "de('crucigrama').items.palabras[2].pista = 'El mes de enero.';"); }],
  ['el hueco no es el de la pieza que se retira', /el hueco es el sitio de la pieza que se retira/, a => { enDatos(a, "de('puzzle-agujero').items.hueco = [0, 0];"); }],
  ['el puzzle de agujero se reparte al azar', /todas se pueden armar deslizando/, a => { a.motor['puzzle-agujero.js'] = cambia(a.motor['puzzle-agujero.js'], 'return en;\n  }', 'var t = en[0]; en[0] = en[1]; en[1] = t; if (en[0] === -1 || en[1] === -1) { t = en[3]; en[3] = en[4]; en[4] = t; }\n    return en;\n  }'); }],
  ['la mezcla no mueve nada', /ninguna sale ya armada/, a => { a.motor['puzzle-agujero.js'] = cambia(a.motor['puzzle-agujero.js'], 'for (i = 0; i < pasos || resuelto(); i++) {', 'for (i = 0; i < 0; i++) {'); }],
  ['la pieza deja de usar la mezcla legal', /nunca un reparto al azar/, a => { a.motor['puzzle-agujero.js'] = cambia(a.motor['puzzle-agujero.js'], 'var en = mezclar(P.filas, P.columnas, hueco, ctx.azar);', 'var en = ctx.desordenar(n).map(function (x) { return x === hueco ? -1 : x; });'); }],
  ['dos actividades comparten la llave de XP', /llaves de XP son únicas/, a => { enDatos(a, "de('memoria').xp_clave = de('crucigrama').xp_clave;"); }],
  ['una llave de XP es de las del motor de la misión', /ninguna es de las que ya usa D01/, a => { enDatos(a, "de('memoria').xp_clave = 'route_0';"); }],
  ['la llave se anota después de pagar', /se anota antes de llamar a pts/, a => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], 'if (w) w.add(act.xp_clave);', '').replace("llamar('pts', [puntos]);", "llamar('pts', [puntos]); if (w) w.add(act.xp_clave);"); }],
  ['una pieza guarda por su cuenta', /guarda en una sola llave/, a => { a.motor['memoria.js'] += "\nfunction afApunta(n) { localStorage.setItem('afianza_memoria', n); }"; }],
  ['se guarda el último intento en vez del mejor', /con el mejor intento/, a => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], 'ok: Math.min(total, Math.max(antes, ok))', 'ok: Math.min(total, ok)'); }],
  ['D01 guarda en otra llave', /D01 guarda en afianza_d01_v1/, a => { a.propio = cambia(a.propio, "'afianza_d01_v1'", "'METAS_ADMIN_V1'"); }],
  ['el resumen cuenta las actividades sin hacer', /el resumen por tema suma/, a => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], 'if (!d || !d.hecha) { t.pendientes.push(a.titulo); return; }', 'if (!d || !d.hecha) { t.pendientes.push(a.titulo); t.total += a.aciertos_max; return; }'); }],
  ['el panel deja de usar el resumen', /para decir qué tema repasar/, a => { a.propio = cambia(a.propio, /MetasAfianza\.resumenPorTema\(/g, 'MetasAfianza.leer('); }],
  ['el total de secciones se queda en el de antes', /cuenta la nueva/, a => { a.contenido = cambia(a.contenido, /const TOTAL_SECTIONS=\d+;/, 'const TOTAL_SECTIONS=14;'); }],
  ['la tolerancia perdona de más', /las pruebas del encargo/, a => { a.motor['tolerancia.js'] = cambia(a.motor['tolerancia.js'], /function maxD\(w\) \{ return [^}]*\}/, 'function maxD(w) { return 3; }'); }],
  ['la tolerancia deja de perdonar', /las pruebas del encargo/, a => { a.motor['tolerancia.js'] = cambia(a.motor['tolerancia.js'], /function maxD\(w\) \{ return [^}]*\}/, 'function maxD(w) { return 0; }'); }],
  ['se dejan de mirar las palabras que se rechazan', /las pruebas del encargo/, a => { a.motor['tolerancia.js'] = cambia(a.motor['tolerancia.js'], "if ((it.rechaza || []).some(function (w) { return hay(t, norm(w)); })) return false;", ''); }],
  ['las tildes dejan de quitarse', /se normaliza/, a => { a.motor['tolerancia.js'] = cambia(a.motor['tolerancia.js'], /\.normalize\('NFD'\)/, ''); }],
  ['una transposición cuenta dos', /cruzada con su vecina/, a => { a.motor['tolerancia.js'] = cambia(a.motor['tolerancia.js'], /function dist\(a, b\) \{/, "function dist(a, b) { if (a === 'lsita') return 2;"); }],
  ['un hueco acepta otro número', /no otra palabra ni otro número/, a => { a.motor['tolerancia.js'] = cambia(a.motor['tolerancia.js'], /function valeHueco\(resp, aceptadas\) \{/, 'function valeHueco(resp, aceptadas) { if (/^\\d+$/.test(String(resp))) return true;'); }],
  ['la pregunta abierta se corrige sola', /la valora quien la responde/, a => { enDatos(a, "de('respuesta-escrita').items[3].abierta = false; de('respuesta-escrita').items[3].claves = [['no']];"); }],
  ['una pieza se pone a escuchar el arrastre', /no hay arrastre/, a => { a.motor['puzzle-doble.js'] += "\ndocument.addEventListener('dragstart', function () {});"; }],
  ['una pieza deja de atender el toque', /atiende el toque/, a => { a.motor['sopa-letras.js'] = cambia(a.motor['sopa-letras.js'], /addEventListener\('click'/g, "addEventListener('pointerup'"); }],
  ['se baraja con Math.random', /el azar sale de crypto/, a => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], 'return a[0] % n;', 'return Math.floor(Math.random() * n);'); }],
  ['el porqué deja de anunciarse', /región viva/, a => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], "role: 'status', 'aria-live': 'polite', ", ''); }],
  ['la hoja trae una letra de fuera', /no trae nada de fuera/, a => { a.hoja = "@import url('https://fonts.googleapis.com/css2?family=Nunito');\n" + a.hoja; }],
  ['se quita el foco visible', /el foco se ve/, a => { a.hoja = cambia(a.hoja, /outline:\s*3px solid var\(--af-foco\)/, 'outline: none'); }],
  ['se quita el modo oscuro', /tiene modo oscuro/, a => { a.hoja = cambia(a.hoja, /\[data-theme="dark"\]/g, '[data-theme="noche"]'); }],
  ['se quita el movimiento reducido', /movimiento reducido/, a => { a.hoja = cambia(a.hoja, '@media (prefers-reduced-motion: reduce)', '@media (min-width: 9999px)'); }],
  ['una regla de la hoja se escapa a toda la misión', /ninguna se escapa/, a => { a.hoja += '\nbutton { min-height: 60px; }'; }],
  ['un dibujo trae letra de 9 px', /ninguna letra de menos de 11 px/, a => { a.svg['d01-puzzle-camino.svg'] = cambia(a.svg['d01-puzzle-camino.svg'], 'font-size="12"', 'font-size="9"'); }],
  ['un puzzle pierde una celda', /seis celdas/, a => { a.svg['d01-puzzle-juntas.svg'] = cambia(a.svg['d01-puzzle-juntas.svg'], 'width="114" height="114" rx="14"', 'width="110" height="110" rx="14"'); }],
  ['los datos se cargan antes que el motor', /en ese orden/, a => { const s = /<script src="js\/afianza-datos\.js\?v=\d+"><\/script>\n?/.exec(a.pagina); a.pagina = cambia(a.pagina, s[0], '').replace(/(<script src="js\/contenido\.js\?v=\d+"><\/script>)/, s[0] + '$1'); }],
  ['D01 no carga una pieza', /en ese orden/, a => { a.pagina = cambia(a.pagina, /<script src="\.\.\/\.\.\/js\/afianza\/crucigrama\.js\?v=\d+"><\/script>/, ''); }],
  ['la hoja de estilos va sin sello', /con su sello de versión/, a => { a.pagina = cambia(a.pagina, /css\/afianza\.css\?v=\d+/, 'css/afianza.css'); }],
  ['la sección se pone antes de Evaluación', /después de Evaluación/, a => { a.pagina = cambia(a.pagina, 'id="s-evaluacion"', 'id="s-x"').replace('id="s-afianza"', 'id="s-evaluacion"').replace('id="s-x"', 'id="s-afianza"'); }],
  ['la flecha de Evaluación se la salta', /lleva a ella/, a => { a.pagina = cambia(a.pagina, /onclick="go\('s-afianza'\)">\s*<span class="nsb-icon">/, m => m.replace("go('s-afianza')", 'openDiploma()')); }],
  ['el guion de D01 no avisa si no carga', /lo dice en vez de dejar un hueco/, a => { a.propio = cambia(a.propio, /Esta sección no cargó/g, ''); }],
  ['otra misión del concurso carga la sección sin anotarse', /ninguna otra misión carga la sección/, a => { a.misiones['directiva-d03-estatuto'] += '<script src="../../js/afianza/nucleo.js"></script>'; }],
  ['el motor compartido aprende de la sección', /no sabe de la sección/, a => { a.compartidos['js/motor-mision.js'] += '\nif (window.MetasAfianza) MetasAfianza.montarSeccion();'; }],
  ['el cambio toca además el motor compartido', /no toca el motor compartido/, a => { a.tocados = { pudo: true, lista: ['js/afianza/nucleo.js', 'js/motor-mision.js'] }; }],
  ['el cambio toca además otra misión del concurso', /ni otra misión del concurso/, a => { a.tocados = { pudo: true, lista: ['css/afianza.css', 'misiones/directiva-d03-estatuto/js/contenido.js'] }; }]
];

/* ── a correr ────────────────────────────────────────────────── */
const real = deVerdad();
const filas = revisa(real);
let fallos = 0;
console.log('\n════════ AFIANZA LO APRENDIDO · el motor y los datos de D01 ════════');
filas.forEach(f => {
  if (f.titulo) { console.log('\n── ' + f.titulo + ' ──'); return; }
  if (f.aviso) { console.log('  ⚠ avisado y sin corregir · ' + f.aviso); return; }
  if (!f.bien) fallos++;
  const extra = f.extra !== undefined && (!f.bien || typeof f.extra === 'number') ? '  → ' + JSON.stringify(f.extra) : '';
  console.log((f.bien ? '  ✓ ' : '  ✘ ') + f.txt + extra);
});

console.log('\n── Ensayo: cada regla, rota a propósito ──');
let ciegos = 0;
ENSAYOS.forEach(([que, debe, rompe]) => {
  let rojas;
  try {
    const c = copia(real);
    rompe(c);
    rojas = revisa(c).filter(f => f.txt && !f.bien);
  } catch (e) {
    ciegos++; console.log('  ✘ ' + que + '  → ' + e.message); return;
  }
  const vio = rojas.some(f => debe.test(f.txt));
  if (!vio) ciegos++;
  console.log((vio ? '  ✓ ' : '  ✘ ') + 'se pone roja si ' + que + (vio ? '' : '  → salieron rojas: ' + JSON.stringify(rojas.map(f => f.txt))));
});

if (fallos || ciegos) {
  console.log('\n❌ ' + (fallos ? fallos + ' fallo(s) en la sección' : '') + (fallos && ciegos ? ' y ' : '') + (ciegos ? ciegos + ' regla(s) que no se ponen rojas cuando deben' : '') + '.\n');
  process.exit(1);
}
console.log('\n✅ TODO EN VERDE: los 16 tipos tienen su pieza, cada ítem su porqué y su norma, no hay nota ni rayas, la sopa y el crucigrama cuadran, el puzzle de agujero siempre se arma y la sección está solo en D01.\n');
