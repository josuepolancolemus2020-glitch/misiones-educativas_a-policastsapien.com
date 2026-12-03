#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Directiva Docente D08 «PEC, PCC, POA y planificación
   estratégica»: lo que es solo suyo
   ------------------------------------------------------------
   Lo que toda misión cumple ya lo miran otras sondas, y a esta la
   cubren como a las demás: el examen sin pistas y la práctica de la
   ficha sin pistas (verifica-examen-sin-pistas), las 50 formas
   (verifica-conceptual-banco-grande), que la práctica no copie el
   examen (verifica-ficha-no-copia-examen) y el candado de las páginas
   del maestro (verifica-solo-docente).

   Aquí va lo que esas no pueden saber, porque es de esta misión:

   1. ⚠️ NO ES DEL ALUMNO. Es la segunda misión del Concurso de
      Directiva Docente y solo la ve el maestro registrado: vive en el
      área «directiva» de las Misiones del maestro, junto a D01, lleva
      el candado y NO está en el catálogo del alumno, ni en ninguna
      ruta, ni en el índice público de fichas, ni en ninguna página que
      el alumno abra.
   2. ⚠️ TODA AFIRMACIÓN LEGAL LLEVA SU NORMA Y SU ARTÍCULO, y ese
      artículo es de los que se leyeron en el PDF. Son cuatro
      reglamentos. La lista de los artículos leídos está aquí abajo
      (`LEIDOS`); la pestaña Recursos le dice al docente cuáles usa la
      misión. Un artículo que se cite en una pregunta, en la guía o en
      la ficha y no esté en las dos listas es un artículo que nadie
      comprobó. Y ninguna cita va suelta («art. 98») sin su reglamento.
   3. CADA ARTÍCULO, CON SUS PALABRAS. «Plan Anual de Trabajo»
      (Reglamento General, art. 97) no se iguala al POA, y «Plan
      Educativo de Centro» (Reglamento de Centros, art. 65) no se cambia
      por «Proyecto».
   4. LO QUE NO ESTÁ EN `_dev/leyes/` NO SE AFIRMA. FODA, misión y
      visión solo se nombran para decir que la norma no los trae, y
      nunca son la respuesta correcta de nada; no se cita ningún
      artículo de la Ley Fundamental de Educación (su PDF es una imagen
      sin texto); no se inventa ningún plazo; 2027 solo aparece para
      decir que no hay temario; y nada de eso se pregunta.
   5. EL DIAGNÓSTICO DE ENTRADA: cuarenta preguntas mixtas, diez por
      tema, que no son las del examen, con la correcta repartida.
   6. EL LABORATORIO ES UN CASO GUIADO: armar el PEC de un centro
      inventado, decisión por decisión. Una situación, «¿qué hace
      usted?», una sola decisión correcta, la razón de cada opción y su
      norma.
   7. AL CALIFICAR SE DICE QUÉ FALTA PARA EL 100 %: cada pregunta del
      examen lleva su tema, su norma y dónde se estudia, y ese sitio
      existe en la guía. El panel no nombra ningún listón de aprobado,
      porque estos reglamentos no traen ninguno.
   8. EL CAMINO DEL PEC tiene sus diez pasos, cada uno con su artículo.
   9. SE HABLA DE USTED Y SIN GUIONES LARGOS, en la pantalla y en la
      hoja.
  10. LA FICHA es del maestro: candado, QR, las fuentes pendientes, el
      taller y la tabla del camino al 100 %.

   Al final se ensaya: se rompe cada regla a propósito sobre una copia
   en memoria y se comprueba que sale roja. Una sonda que no se pone
   roja cuando debe no vigila nada.

   Uso: node _dev/verifica-directiva-d08.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const CARPETA = 'misiones/directiva-d08-pec-poa-pcc';
const PAGINA = CARPETA + '/d08-pec-poa-pcc.html';
const FICHA = 'fichas/ficha-directiva-d08-pec-poa-pcc.html';
const QR = 'img/qr-mision-directiva-d08-pec-poa-pcc.png';
const CATALOGO_MAESTRO = 'js/tools/formacion-docente.js';

/* Los cuatro reglamentos de donde sale todo, con el nombre corto con que
   la misión los cita, su PDF y la lista de Recursos que los declara. */
const NORMAS = {
  'Reglamento de Gestión': { pdf: '_dev/leyes/reglamento-gestion-educacion-acuerdo-1370-se-2014.pdf', lista: 'normas-gestion', acuerdo: '1370-SE-2014', minimo: 20 },
  'Reglamento General': { pdf: '_dev/leyes/reglamento-general-lfe-acuerdo-1358-se-2014.pdf', lista: 'normas-general', acuerdo: '1358-SE-2014', minimo: 12 },
  'Reglamento de Centros': { pdf: '_dev/leyes/reglamento-centros-educativos-acuerdo-1361-se-2014.pdf', lista: 'normas-centros', acuerdo: '1361-SE-2014', minimo: 4 },
  'Reglamento de Financiamiento': { pdf: '_dev/leyes/reglamento-financiamiento-educacion-publica-acuerdo-1369-se-2014.pdf', lista: 'normas-financiamiento', acuerdo: '1369-SE-2014', minimo: 5 }
};
const NOMBRES = Object.keys(NORMAS);
const NOMBRES_RE = NOMBRES.join('|');

/* Los artículos que se leyeron en el PDF para escribir esta misión. No es
   una lista de «los que existen»: es la de los que alguien abrió y leyó.
   Para citar uno nuevo hay que leerlo primero y anotarlo aquí. */
const rango = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const LEIDOS = {
  'Reglamento de Gestión': new Set(rango(1, 4).concat(rango(6, 16), [19, 21, 22, 23, 25, 26, 35, 39, 40, 41])),
  'Reglamento General': new Set([49, 54, 93, 94, 97, 98, 100, 102, 111, 114, 140, 145, 147, 148]),
  'Reglamento de Centros': new Set([61, 65, 72, 75]),
  'Reglamento de Financiamiento': new Set([6, 16, 21].concat(rango(24, 28)))
};

const TEMAS = ['herramientas', 'pec', 'planes', 'gestion'];
const BANCOS_VIEJOS = ['evalTFBank', 'evalMCBank', 'evalCPBank', 'evalPRBank'];
const BANCOS_NUEVOS = BANCOS_VIEJOS.map(b => b + 'Nuevo');
/* Los seis bancos de la prueba de Pensamiento Crítico que pidió el encargo. */
const BANCOS_CRITICOS = { caso: 'critCaseBank', error: 'critErrorBank', 'decisión': 'critDecisionBank', 'comparación': 'critCompareBank', causa: 'critCauseBank', efecto: 'critEffectBank' };

/* Las páginas y los datos que abre el alumno o la familia: en ninguno
   puede asomar esta misión. Además se miran todos los `js/data/*.js`. */
const PUBLICOS = ['index.html', 'mision.html', 'evaluaciones.html', 'registro.html', 'consulta-nube.html', 'padres.html', 'salida.html', 'buzon.html', 'fichas/index.html', 'sw.js'];

/* Formas que solo existen hablando de tú. No se buscan los imperativos que
   se escriben igual que una tercera persona («sigue», «vuelve», «toca»),
   porque la norma está llena de ellas. */
const TUTEO = /\b(tú|tu|tus|ti|te|contigo|tienes|puedes|debes|quieres|sabes|haz|has|eres|estás|vas|elige|pulsa|ganaste|lograste|obtuviste|fíjate)\b/i;
/* Estas tres sí se confunden con una tercera persona («usted escribe en su
   ficha»), así que solo cuentan con mayúscula: al empezar una instrucción. */
const TUTEO_ORDEN = /\b(Completa (?:la|las|los|el)|Escribe (?:en|tu|la|el)|Rellena (?:el|la))\b/;

/* Lo que la norma no trae. Se busca por la palabra que no se confunde con
   nada: «misión» y «visión» solas están en el nombre de la plataforma. */
const NO_ESTA = /FODA|misión y visión|árbol de problemas/i;
/* Decir que algo no está: con una de estas se puede nombrar. */
const NIEGA = /no (lo |los )?(nombra|menciona|trae)|no est[áa]n?\b|no dice|ningun[oa] de los|pendiente|ni se pregunta/i;
/* Igualar el plan de cada año del artículo 97 con el POA, que ningún
   artículo iguala. */
const IGUALA = /Plan Anual de Trabajo \(POA\)|POA \(Plan Anual de Trabajo\)|Plan Anual de Trabajo,? (o|es decir|o sea|que es),? (el )?(POA|Plan Operativo Anual)|(POA|Plan Operativo Anual),? (o|es decir|o sea|que es),? (el )?Plan Anual de Trabajo/i;

/* ── herramientas ────────────────────────────────────────────── */
const lee = rel => fs.readFileSync(path.join(RAIZ, rel), 'utf8');
const existe = rel => fs.existsSync(path.join(RAIZ, rel));

/* Sin tildes, sin signos y en minúscula. La ñ se queda. */
function llano(s) {
  return String(s).toLowerCase()
    .replace(/ñ/g, '\u0001').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\u0001/g, 'ñ')
    .replace(/[^a-z0-9ñ]+/g, ' ').trim();
}
const sinEtiquetas = s => String(s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const sinComentariosHtml = s => s.replace(/<!--[\s\S]*?-->/g, '');
const sinGuiones = s => s.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
const sinComentariosJs = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

/* El trozo de página de un elemento con id, hasta que cierra su misma
   etiqueta: contando aperturas y cierres, que una tarjeta lleva otras dentro. */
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

/* contenido.js y el catálogo son declaraciones sueltas (`const`), que en una
   caja de vm no quedan a la vista; se pasan a `var` para poder leerlas. */
function carga(src) {
  const caja = vm.createContext({ window: {}, document: { getElementById: () => null, querySelector: () => null, addEventListener() {} } });
  vm.runInContext(src.replace(/^(const|let) /gm, 'var '), caja);
  return caja;
}

/* Todas las cadenas de un dato. */
function cadenas(v, saco) {
  saco = saco || [];
  if (typeof v === 'string') saco.push(v);
  else if (Array.isArray(v)) v.forEach(x => cadenas(x, saco));
  else if (v && typeof v === 'object') Object.keys(v).forEach(k => cadenas(v[k], saco));
  return saco;
}

/* Las citas de un texto: «Reglamento General, arts. 97 y 98; Reglamento de
   Centros, art. 65» da [{norma:'Reglamento General',n:97}, …]. «a» es un
   tramo; «literal a» no es un artículo y no se cuenta. */
function citas(texto) {
  const out = [];
  const re = new RegExp('(' + NOMBRES_RE + '), arts?\\.\\s*(\\d+(?:(?:, | y | a )\\d+)*)', 'g');
  let m;
  while ((m = re.exec(String(texto)))) {
    m[2].split(/, | y /).forEach(t => {
      const r = /^(\d+) a (\d+)$/.exec(t);
      if (r) rango(+r[1], +r[2]).forEach(n => out.push({ norma: m[1], n }));
      else out.push({ norma: m[1], n: +t });
    });
  }
  return out;
}
/* ¿El texto de un campo `norma` es SOLO citas bien escritas? */
const UNA_CITA = new RegExp('^(' + NOMBRES_RE + '), arts?\\. \\d+(?:(?:, | y | a )\\d+)*(?:, literal [a-m])?$');
const normaBienEscrita = s => typeof s === 'string' && s.split('; ').every(p => UNA_CITA.test(p));
/* Las citas sueltas: «art. 98» sin su reglamento delante. «El artículo 98»
   con todas sus letras es prosa y no cuenta; «art. 65 del reglamento de…»
   es la manera de las pautas de comparación, que van en minúscula. */
function sueltas(texto) {
  const out = [];
  const re = /\barts?\.\s*\d+/g;
  let m;
  while ((m = re.exec(texto))) {
    const antes = texto.slice(Math.max(0, m.index - 40), m.index);
    const despues = texto.slice(m.index, m.index + 60);
    if (new RegExp('(' + NOMBRES_RE + '), $').test(antes)) continue;
    if (/^arts?\.\s*\d+(?: y \d+)? del reglamento\b/.test(despues)) continue;
    out.push(texto.slice(Math.max(0, m.index - 30), m.index + 12));
  }
  return out;
}

/* Los artículos que la pestaña Recursos dice que usa la misión. */
function declarados(pagina) {
  const out = {};
  NOMBRES.forEach(norma => {
    const ul = bloque(pagina, NORMAS[norma].lista, 'ul') || '';
    const set = new Set();
    (ul.match(/<strong>Arts?\.[^<]*<\/strong>/g) || []).forEach(s => citas(norma + ', ' + sinEtiquetas(s).replace(/^A/, 'a').replace(/:$/, '')).forEach(c => set.add(c.n)));
    out[norma] = set;
  });
  return out;
}

/* Los títulos de las tarjetas de la guía, llanos y sin su emoji. */
function titulosGuia(pagina) {
  const i = pagina.indexOf('id="s-aprende"'), j = pagina.indexOf('id="s-estructura"');
  const guia = i < 0 || j < 0 ? '' : pagina.slice(i, j);
  return (guia.match(/<h2[^>]*>[\s\S]*?<\/h2>/g) || []).map(h => llano(sinEtiquetas(h)));
}
const sitio = s => llano(String(s || '').replace(/^Guía \(Aprende\):\s*/, ''));

/* Lo que cada actividad da por bueno: la opción correcta, la frase
   verdadera, la palabra que completa, las dos mitades de un pareado. Ahí
   no puede estar nada de lo que la norma no trae. */
function afirmadas(C) {
  const out = [];
  const pon = (de, s) => { if (s) out.push({ de, s: String(s) }); };
  ['evalTFBank', 'evalTFBankNuevo'].forEach(b => (C[b] || []).forEach(it => { if (it.a === true) pon(b, it.q); }));
  ['evalMCBank', 'evalMCBankNuevo'].forEach(b => (C[b] || []).forEach(it => pon(b, (it.o || [])[it.a])));
  ['evalCPBank', 'evalCPBankNuevo'].forEach(b => (C[b] || []).forEach(it => pon(b, it.a)));
  ['evalPRBank', 'evalPRBankNuevo'].forEach(b => (C[b] || []).forEach(it => pon(b, it.term + ' ' + it.def)));
  (C.diagnosticoBanco || []).forEach(d => pon('diagnóstico', d.tipo === 'sel' ? (d.o || [])[d.a] : d.tipo === 'vf' ? (d.a === true ? d.q : '') : d.a));
  (C.qzData || []).forEach(q => pon('quiz', (q.o || [])[q.c]));
  (C.cmpData || []).forEach(q => pon('completa', (q.opts || [])[q.c]));
  (C.completeTaskDB || []).forEach(q => pon('tarea de completar', q.ans));
  (C.describeData || []).forEach(q => pon('describe', q.ans));
  (C.emparejaData || []).forEach(q => pon('empareja', q.resp));
  (C.situacionData || []).forEach(q => pon('situación', q.resp));
  (C.ordenaData || []).forEach(q => (q.steps || []).forEach(s => pon('ordena', s)));
  (((C.laboratorioDirector || {}).casos) || []).forEach(c => (c.opciones || []).forEach(o => { if (o.ok === true) pon('laboratorio', o.t); }));
  return out;
}

/* ══════════════════════════════════════════════════════════════
   La revisión. Recibe los textos (los de verdad, o una copia rota en el
   ensayo) y devuelve la lista de lo que comprobó, con su resultado.
   ══════════════════════════════════════════════════════════════ */
function revisa(a) {
  const filas = [];
  const ok = (bien, txt, extra) => filas.push({ bien: !!bien, txt, extra });
  const titulo = t => filas.push({ titulo: t });

  const pagina = sinComentariosHtml(a.pagina);
  const vista = sinGuiones(pagina);
  const textoPagina = sinEtiquetas(vista);
  const ficha = sinGuiones(sinComentariosHtml(a.ficha));
  const textoFicha = sinEtiquetas(ficha);
  const C = carga(a.contenido);
  const propio = sinComentariosJs(a.propio);
  const examen = BANCOS_VIEJOS.concat(BANCOS_NUEVOS).reduce((s, b) => s.concat((C[b] || []).map(it => Object.assign({ banco: b }, it))), []);
  const diag = C.diagnosticoBanco || [];
  const lab = (C.laboratorioDirector || {}).casos || [];
  const criticos = Object.keys(BANCOS_CRITICOS).map(k => ({ k, banco: C[BANCOS_CRITICOS[k]] || [] }));
  const datos = cadenas(Object.keys(C).filter(k => !/^(window|document)$/.test(k)).map(k => C[k]));
  const textoDatos = datos.join(' \n ');

  /* ── 1 · no es del alumno ──────────────────────────────────── */
  titulo('1 · Solo para el maestro registrado');
  const cat = carga(a.catalogo);
  const enCatalogo = (cat.MISSIONS || []).filter(m => /directiva/i.test(String(m.url) + ' ' + String(m.title)));
  ok((cat.MISSIONS || []).length > 50 && !enCatalogo.length, 'no está en el catálogo del alumno (js/data/misiones.js)', enCatalogo.map(m => m.title));
  ok(cat.RUTAS && !/directiva/i.test(JSON.stringify(cat.RUTAS)), 'ni en la Ruta de la Palabra ni en ninguna otra ruta');
  const asoma = Object.keys(a.publicos).filter(k => /directiva-d08|directiva_d08/.test(a.publicos[k]));
  ok(Object.keys(a.publicos).length >= PUBLICOS.length && !asoma.length, 'ninguna página ni dato que abre el alumno o la familia la nombra', asoma);
  const M = carga(a.maestro.replace(/document\.addEventListener\([\s\S]*$/, ''));
  const areas = (M.MF_AREAS || []).filter(x => x.k === 'directiva');
  ok(areas.length === 1 && areas[0].titulo === 'Concurso de Directiva Docente', 'las Misiones del maestro tienen un área «directiva» que se llama «Concurso de Directiva Docente»', areas.map(x => x.titulo));
  const suyas = [].concat(...(M.MF_AREAS || []).map(x => x.temas.filter(t => t.url === PAGINA).map(() => x.k)));
  ok(suyas.join() === 'directiva', 'la misión se abre desde esa área y solo desde ella', suyas);
  const temasArea = (areas[0] || {}).temas || [];
  const temaD08 = temasArea.find(t => t.url === PAGINA) || {};
  ok(/^D08 · /.test(temaD08.t || ''), 'y allí se llama «D08 · …»', temaD08.t);
  ok(temasArea.findIndex(t => /^D01 · /.test(t.t || '')) >= 0 && temasArea.findIndex(t => /^D01 · /.test(t.t || '')) < temasArea.indexOf(temaD08), 'va junto a D01, después de ella');
  const primerGuion = /<script\b[^>]*>/.exec(pagina) || [''];
  ok(/src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"/.test(primerGuion[0]) && pagina.indexOf(primerGuion[0]) < pagina.indexOf('</head>') && !/\b(defer|async)\b/.test(primerGuion[0]),
    'la página lleva el candado, el primero de sus guiones y en el <head>', primerGuion[0]);
  ok(/<meta name="robots" content="noindex">/.test(pagina), 'y pide a los buscadores que no la listen');
  ok(!/<script[^>]*metas-registro/.test(pagina), 'no carga el registro de avance del alumno');
  ok(!/wa\.me|api\.whatsapp|whatsapp:\/\//i.test(pagina), 'ni trae botón para compartirla por WhatsApp');
  ok(/href="\.\.\/\.\.\/index\.html"/.test(pagina), 'y se vuelve a la portada, que es donde están las Misiones del maestro');

  /* ── 2 · la norma y el artículo ────────────────────────────── */
  titulo('2 · Toda afirmación legal lleva su norma y su artículo');
  ok(NOMBRES.every(n => a.hayPdf[n]), 'los cuatro PDF están en _dev/leyes/', a.hayPdf);
  const dec = declarados(pagina);
  const tamanos = NOMBRES.map(n => dec[n].size);
  ok(NOMBRES.every(n => dec[n].size >= NORMAS[n].minimo), 'Recursos lista los artículos que usa la misión, reglamento por reglamento', tamanos);
  const sinLeer = [].concat(...NOMBRES.map(n => [...dec[n]].filter(x => !LEIDOS[n].has(x)).map(x => n + ' ' + x)));
  ok(!sinLeer.length, 'y todos son de los que se leyeron en el PDF', sinLeer);
  const recursosNormas = sinEtiquetas(bloque(pagina, 'docente-referencia', 'div') || '');
  ok(NOMBRES.every(n => recursosNormas.includes(NORMAS[n].acuerdo)) && /33,533/.test(recursosNormas), 'y dice el acuerdo de cada reglamento y La Gaceta en que salieron');

  const conNorma = examen.concat(diag.map(it => Object.assign({ banco: 'diagnóstico' }, it)), lab.map(it => Object.assign({ banco: 'laboratorio' }, it)));
  const sinNorma = conNorma.filter(it => !normaBienEscrita(it.norma)).map(it => it.banco + ' ' + (it.k || it.q || it.term));
  ok(conNorma.length >= 128 && !sinNorma.length, 'cada pregunta del examen, del diagnóstico y del laboratorio dice su norma y su artículo (' + conNorma.length + ')', sinNorma.slice(0, 6));

  const fuera = (texto, donde) => citas(texto).filter(c => !dec[c.norma].has(c.n) || !LEIDOS[c.norma].has(c.n)).map(c => donde + ': ' + c.norma + ', art. ' + c.n);
  const citasDatos = cadenas([examen, diag, lab, C.temasDirectiva, C.fcData, C.qzData, C.situacionData, C.emparejaData, C.ordenaData, C.identifyTaskDB, C.classifyTaskDB, C.explainQuestions, criticos, C.critDecisionGuide, C.critCaseGuides, C.TEXTOS]);
  const malDatos = [...new Set([].concat(...citasDatos.map(s => fuera(s, 'contenido'))))];
  ok(citas(citasDatos.join(' ')).length >= 180 && !malDatos.length, 'ningún dato cita un artículo que no esté en esa lista', malDatos.slice(0, 6));
  /* Las erratas describen cómo está impreso el texto, y por eso pueden
     nombrar un artículo que la misión no usa: se miran aparte, contra lo
     leído y nada más. */
  const erratasHtml = bloque(pagina, 'docente-erratas', 'ul') || '';
  const textoSinErratas = sinEtiquetas(vista.replace(erratasHtml, ''));
  const malPagina = [...new Set(fuera(textoSinErratas, 'página'))];
  ok(citas(textoSinErratas).length >= 70 && !malPagina.length, 'ni la guía ni el camino', malPagina.slice(0, 6));
  const erratasSinLeer = citas(sinEtiquetas(erratasHtml)).filter(c => !LEIDOS[c.norma].has(c.n)).map(c => c.norma + ' ' + c.n);
  ok(!erratasSinLeer.length, 'las erratas hablan solo de artículos leídos', erratasSinLeer);
  const malFicha = [...new Set(fuera(textoFicha, 'ficha'))];
  ok(citas(textoFicha).length >= 45 && !malFicha.length, 'ni la ficha', malFicha.slice(0, 6));
  const citasSueltas = sueltas(textoPagina).map(s => 'página: «' + s + '»').concat(sueltas(textoFicha).map(s => 'ficha: «' + s + '»'), sueltas(textoDatos).map(s => 'contenido: «' + s + '»'));
  ok(!citasSueltas.length, 'ninguna cita va suelta: cada «art.» lleva delante su reglamento', citasSueltas.slice(0, 5));

  /* Cada tarjeta de la guía que enseña la norma trae al menos una cita. */
  const iA = pagina.indexOf('id="s-aprende"'), jA = pagina.indexOf('id="s-estructura"');
  const guia = pagina.slice(iA, jA);
  const tarjetas = guia.split(/<h2[^>]*>/).slice(1).map(t => ({ titulo: sinEtiquetas(t.split('</h2>')[0]), cuerpo: t }));
  const sinCita = tarjetas.filter(t => !/¿Y el PEC de este centro|Lo que no está en la norma/.test(t.titulo) && !citas(sinEtiquetas(t.cuerpo)).length).map(t => t.titulo);
  ok(tarjetas.length >= 13 && !sinCita.length, 'cada tarjeta de la guía trae al menos un artículo (' + tarjetas.length + ' tarjetas)', sinCita);
  const tarjetasFc = (C.fcData || []).filter(f => !citas(sinEtiquetas(f.a)).length).map(f => f.w);
  ok((C.fcData || []).length >= 12 && !tarjetasFc.length, 'y cada tarjeta de voltear, el suyo', tarjetasFc);

  /* ── 3 · cada artículo, con sus palabras ───────────────────── */
  titulo('3 · Cada artículo, con sus palabras');
  const iguala = [['página', textoPagina], ['contenido', textoDatos], ['ficha', textoFicha]].filter(([, t]) => IGUALA.test(t)).map(([k]) => k);
  ok(!iguala.length, '«Plan Anual de Trabajo» no se iguala al POA: ningún artículo lo hace', iguala);
  const plan97 = (C.evalCPBank || []).find(it => it.k === 'cp-plan-anual-trabajo') || {};
  ok(plan97.a === 'Trabajo' && plan97.norma === 'Reglamento General, art. 97' && /Plan Anual de ___/.test(plan97.q || ''), 'el examen pregunta el nombre del artículo 97 como está escrito');
  /* Antes de cada cita del artículo 65: si se nombra entero el «Proyecto
     Educativo de Centro», tiene que estar también el «Plan», que es lo que
     ese artículo escribe. */
  const cambiado = (texto, donde) => {
    const out = []; const re = /Reglamento de Centros, art\. 65/g; let m;
    while ((m = re.exec(texto))) {
      const antes = texto.slice(Math.max(0, m.index - 240), m.index);
      if (/Proyecto Educativo de Centro/.test(antes) && !/Plan Educativo de Centro|«Plan»/.test(antes)) out.push(donde + ': «' + antes.slice(-90) + '»');
    }
    return out;
  };
  const proyecto65 = cambiado(textoPagina, 'página').concat(...datos.map(s => cambiado(s, 'contenido')), cambiado(textoFicha, 'ficha'));
  ok(!proyecto65.length, 'al artículo 65 no se le cambia «Plan Educativo de Centro» por «Proyecto»', proyecto65.slice(0, 3));
  ok(/«Plan Educativo de Centro»/.test(textoPagina) && /«Plan Anual de Trabajo»/.test(textoPagina) && /«Plan Educativo de Centro»/.test(textoFicha) && /«Plan Anual de Trabajo»/.test(textoFicha),
    'la guía y la ficha avisan de las dos maneras de nombrar');

  /* ── 4 · lo que no es norma ────────────────────────────────── */
  titulo('4 · Lo que no está en _dev/leyes/ no se afirma');
  const pend = bloque(pagina, 'docente-pendientes', 'ul') || '';
  const textoPend = sinEtiquetas(pend);
  const nPend = (pend.match(/<li\b/g) || []).length;
  ok(nPend >= 7 && /Guía para la Elaboración del PEC/.test(textoPend) && /FODA/.test(textoPend) && /Guía Paso a Paso/.test(textoPend) && /Instructivo de Planificación y Presupuesto/.test(textoPend) && /fechas y los plazos/.test(textoPend) && /Ley Fundamental de Educación/.test(textoPend) && /Reformas posteriores/i.test(textoPend) && /temario/.test(textoPend),
    'Recursos trae la lista de fuentes pendientes: la guía del PEC, las partes internas, las guías y el instructivo, los plazos, la Ley, las reformas y el temario', nPend);
  const erratas = sinEtiquetas(erratasHtml);
  ok(/art\. 97/.test(erratas) && /art\. 61/.test(erratas) && /no se enseña ni se pregunta/.test(erratas), 'y las erratas del texto, con el acuerdo de la guía que no se enseña');
  /* Cada vez que la pantalla o la hoja nombran lo que la norma no trae, es
     para decir que no lo trae. Se mira la frase entera. */
  const frases = t => t.split(/(?<=[.!?])\s+/);
  /* De la ficha se miran las hojas de estudio. En «Póngase a prueba» el FODA
     es una opción de una pregunta que pide, justamente, lo que NO está. */
  const estudioFicha = textoFicha.split('Póngase a prueba')[0];
  const afirmaNoEsta = [['página', textoPagina], ['ficha', estudioFicha]].reduce((s, [k, t]) => s.concat(frases(t).filter(f => NO_ESTA.test(f) && !NIEGA.test(f)).map(f => k + ': «' + f.slice(0, 110) + '»')), []);
  ok(NO_ESTA.test(textoPagina) && NO_ESTA.test(textoFicha) && !afirmaNoEsta.length, 'FODA, misión y visión solo se nombran para decir que la norma no los trae', afirmaNoEsta.slice(0, 3));
  const buenas = afirmadas(C).filter(x => NO_ESTA.test(x.s) || /\bindicadores\b/i.test(x.s)).map(x => x.de + ': ' + x.s.slice(0, 60));
  const columnas = [].concat(...(C.retoPairs || []).concat(C.classGroups || []).map(g => (g.words || []).filter(w => NO_ESTA.test(w.w) && !['nop', 'pen'].includes(w.t)).map(w => w.w)));
  ok(afirmadas(C).length >= 150 && !buenas.length && !columnas.length, 'y nunca son la respuesta correcta de una pregunta ni de una actividad', buenas.concat(columnas).slice(0, 4));
  const tarjetasFoda = (C.fcData || []).concat(C.explainQuestions || []).map(x => sinEtiquetas(x.a || x.ans || '')).reduce((s, t) => s.concat(frases(t).filter(f => NO_ESTA.test(f) && !NIEGA.test(f))), []);
  ok(!tarjetasFoda.length, 'ni una tarjeta ni una pauta los dan por parte del PEC', tarjetasFoda.slice(0, 2));
  const leyCitada = [['página', textoPagina], ['contenido', textoDatos], ['ficha', textoFicha]].filter(([, t]) => /(Ley Fundamental de Educación|Ley Fundamental|\bLFE)(,| en su| en el)? art/i.test(t)).map(([k]) => k);
  ok(!leyCitada.length, 'no se cita ningún artículo de la Ley Fundamental de Educación: su PDF es una imagen sin texto', leyCitada);
  const plazos = [['página', textoPagina], ['contenido', textoDatos], ['ficha', textoFicha]].filter(([, t]) => /\b\d+ días\b|días hábiles|\bantes del \d+ de [a-z]+/i.test(t)).map(([k]) => k);
  ok(!plazos.length, 'no se inventa ningún plazo ni fecha de entrega: los reglamentos no los fijan', plazos);
  const anios = t => { const out = []; const re = /2027/g; let m; while ((m = re.exec(t))) out.push(t.slice(Math.max(0, m.index - 150), m.index + 150)); return out; };
  const sinAviso = anios(textoPagina).concat(anios(textoFicha)).filter(f => !/no hay|no est[áa]|no se inventa|pendiente|convocatoria/i.test(f));
  ok(anios(textoPagina).length >= 2 && !sinAviso.length, '2027 solo aparece para decir que no hay temario oficial', sinAviso.map(f => f.slice(90, 220)));
  const preguntadas = cadenas([examen, diag, lab, criticos, C.qzData, C.fcData, C.identifyTaskDB, C.classifyTaskDB, C.completeTaskDB]).filter(s => /2027|temario|Decreto 262/i.test(s));
  ok(!preguntadas.length, 'y nada de eso se pregunta', preguntadas.slice(0, 3));

  /* ── 5 · el diagnóstico ────────────────────────────────────── */
  titulo('5 · El diagnóstico de entrada');
  ok(diag.length === 40, 'son 40 preguntas', diag.length);
  ok(new Set(diag.map(d => d.k)).size === diag.length && diag.every(d => /^dg-[a-z]-\d\d$/.test(d.k || '')), 'cada una con su clave, sin repetir');
  const temas = C.temasDirectiva || [];
  ok(temas.map(t => t.id).join() === TEMAS.join(), 'los temas son los cuatro de la misión', temas.map(t => t.id));
  const porTema = TEMAS.map(t => diag.filter(d => d.tema === t).length);
  ok(porTema.every(n => n === 10), 'diez por tema', porTema);
  const tipos = TEMAS.map(t => new Set(diag.filter(d => d.tema === t).map(d => d.tipo)).size);
  ok(tipos.every(n => n === 3) && diag.every(d => ['vf', 'sel', 'comp'].includes(d.tipo)), 'mixtas: cada tema trae verdadero o falso, selección y completar', tipos);
  const sel = diag.filter(d => d.tipo === 'sel'), vf = diag.filter(d => d.tipo === 'vf'), comp = diag.filter(d => d.tipo === 'comp');
  const letras = [0, 1, 2, 3].map(l => sel.filter(d => d.a === l).length);
  ok(sel.length >= 10 && sel.every(d => Array.isArray(d.o) && d.o.length === 4 && Number.isInteger(d.a) && d.a >= 0 && d.a < 4) && letras.every(n => n <= sel.length * 0.4),
    'en la selección, cuatro opciones y la correcta repartida (ninguna letra pasa del 40 %)', letras);
  const verdaderas = vf.filter(d => d.a === true).length;
  ok(vf.length >= 8 && vf.every(d => typeof d.a === 'boolean') && verdaderas >= vf.length * 0.3 && verdaderas <= vf.length * 0.7, 'en el verdadero o falso, ni casi todo verdadero ni casi todo falso', [verdaderas, vf.length]);
  ok(comp.length >= 4 && comp.every(d => (d.q.match(/_{3,}/g) || []).length === 1 && Array.isArray(d.acc) && d.acc.map(llano).includes(llano(d.a))), 'cada completar tiene un solo hueco y acepta su propia respuesta');
  const delExamen = new Set(examen.map(e => llano(e.q || e.term)));
  const copiadas = diag.filter(d => delExamen.has(llano(d.q))).map(d => d.k);
  ok(!copiadas.length, 'ninguna es una pregunta del examen', copiadas);
  const h2s = titulosGuia(pagina);
  const hay = s => { const t = sitio(s); return !!t && h2s.some(h => h.includes(t)); };
  const temaSinSitio = temas.filter(t => !/^Guía \(Aprende\): /.test(t.seccion || '') || !hay(t.seccion)).map(t => t.id);
  ok(!temaSinSitio.length && temas.every(t => normaBienEscrita(t.normas)), 'cada tema manda a una tarjeta de la guía que existe y dice sus artículos', temaSinSitio);
  ok(['diagResumen', 'diagOut', 'diagCalificar', 'diagReiniciar', 'diagResultado'].every(id => new RegExp('id="' + id + '"').test(pagina)) && /id="s-diagnostico"/.test(pagina) && /data-s="s-diagnostico"/.test(pagina),
    'la página tiene su pestaña, su hoja de preguntas, sus dos botones y el sitio del resultado');
  ok(/function ddCalificaDiagnostico\(/.test(propio) && /temasDirectiva/.test(propio) && /ddBotonEstudiar\(/.test(propio), 'y el guion califica por tema y ofrece ir a estudiar lo que falta');

  /* ── 6 · el laboratorio ────────────────────────────────────── */
  titulo('6 · El laboratorio: arme el PEC de un centro');
  const L = C.laboratorioDirector || {};
  ok(/PEC/.test(L.titulo || '') && /inventado/.test(L.intro || '') && /no tiene PEC/.test(L.intro || ''), 'es un caso guiado: un centro inventado que no tiene PEC', L.titulo);
  ok(lab.length >= 8 && new Set(lab.map(c => c.k)).size === lab.length, 'ocho decisiones o más, cada una con su clave', lab.length);
  const malCaso = lab.filter(c => !(c.titulo && c.situacion && c.situacion.length >= 80 && /usted/i.test(c.situacion + ' ' + c.pregunta) && /^¿Qué (hace|le dice|decide|responde|le responde|le conviene)/.test(c.pregunta || '') && TEMAS.includes(c.tema))).map(c => c.k);
  ok(!malCaso.length, 'cada caso cuenta una situación y pregunta qué hace usted: no pide un dato de memoria', malCaso);
  const malOpc = lab.filter(c => !(Array.isArray(c.opciones) && c.opciones.length >= 3 && c.opciones.filter(o => o.ok === true).length === 1 && c.opciones.every(o => o.t && o.porque && o.porque.length >= 30))).map(c => c.k);
  ok(!malOpc.length, 'tres decisiones o más, una sola correcta, y cada una con su razón', malOpc);
  const lugares = [0, 1, 2, 3].map(l => lab.filter(c => (c.opciones || []).findIndex(o => o.ok) === l).length);
  ok(lugares.every(n => n <= Math.ceil(lab.length * 0.5)), 'la decisión correcta no cae siempre en el mismo lugar', lugares);
  const temasLab = new Set(lab.map(c => c.tema));
  ok(TEMAS.every(t => temasLab.has(t)), 'hay casos de los cuatro temas', [...temasLab]);
  /* El PEC del laboratorio se arma solo con lo que la norma nombra: están
     los cinco aspectos del artículo 98, y lo demás se manda a la guía. */
  const textoLab = cadenas(lab).join(' ');
  const cinco = ['principios y fines', 'recursos docentes y didácticos', 'estrategia pedagógica', 'reglamento para docentes y estudiantes', 'sistema de gestión'].filter(x => !textoLab.includes(x));
  ok(!cinco.length && /guía/.test(textoLab), 'el PEC se arma con los cinco aspectos que la norma nombra, y lo demás se manda a la guía', cinco);
  ok(/id="s-lab"/.test(pagina) && /id="labDirector"/.test(pagina) && /function ddPintaLab\(/.test(propio) && /MotorMisiones\.registrarLaboratorio\(/.test(propio), 'la página tiene su sitio y el guion lo registra en el motor');
  ok(!/\.innerHTML\s*=|insertAdjacentHTML|document\.write/.test(propio) && !/Math\.random/.test(propio), 'el guion no pinta nada como HTML ni echa suertes');

  /* ── 7 · qué falta para el 100 % ───────────────────────────── */
  titulo('7 · Al calificar, qué falta para el 100 %');
  ok(BANCOS_VIEJOS.every(b => (C[b] || []).length === 10) && BANCOS_NUEVOS.every(b => (C[b] || []).length === 10) && C.EVAL_FORMAS === 30, 'el examen trae sus 80 preguntas: las de las formas 1 a 30 y las del banco grande');
  const sinTema = examen.filter(e => !e.k || !TEMAS.includes(e.tema)).map(e => e.banco + ' ' + (e.k || e.q || e.term));
  ok(!sinTema.length, 'cada pregunta del examen dice de qué tema es', sinTema.slice(0, 5));
  const porTemaExamen = TEMAS.map(t => examen.filter(e => e.tema === t).length);
  ok(porTemaExamen.every(n => n >= 12), 'y los cuatro temas tienen su parte del examen', porTemaExamen);
  const viejas = examen.filter(e => BANCOS_VIEJOS.includes(e.banco)), nuevas = examen.filter(e => BANCOS_NUEVOS.includes(e.banco));
  const sinSitio = viejas.filter(e => !hay(e.estudia)).concat(nuevas.filter(e => !hay(e.fuente))).map(e => e.k + ' → ' + (e.estudia || e.fuente));
  ok(viejas.length === 40 && nuevas.length === 40 && !sinSitio.length, 'y dónde se estudia, que es una tarjeta de la guía que existe', sinSitio.slice(0, 5));
  ok(/id="faltaPanel"[^>]*\bhidden\b/.test(pagina) && /id="faltaCritPanel"[^>]*\bhidden\b/.test(pagina), 'la página guarda sitio para los dos paneles, y nacen escondidos');
  ok(/despues\('gradeEval',\s*ddPintaFalta\)/.test(propio) && /despues\('calcCritTotal',\s*ddPintaFaltaCritica\)/.test(propio), 'el guion los pinta al calificar la evaluación y la prueba crítica');
  const falta = (/function ddPintaFalta\(\)\{[\s\S]*?\n\}/.exec(propio) || [''])[0];
  ok(/100/.test(falta) && /\.norma/.test(falta) && /estudia\s*\|\|[^;]*fuente/.test(falta), 'y el panel habla del 100 % y dice la norma y dónde estudiar cada fallo');
  ok(!/75/.test(propio) && !/Reglamento, arts?\./.test(propio), 'sin nombrar un listón de aprobado que estos reglamentos no traen');
  const flacos = criticos.filter(c => c.banco.length < 3).map(c => c.k);
  ok(!flacos.length && /id="evalCritOut"/.test(pagina), 'la prueba de Pensamiento Crítico va aparte, con sus seis bancos: caso, error, decisión, comparación, causa y efecto', flacos);

  /* ── 8 · el camino ─────────────────────────────────────────── */
  titulo('8 · El camino del PEC');
  const camino = bloque(pagina, 'camino-pec', 'ol') || '';
  const pasos = camino.split(/<li\b/).slice(1);
  ok(pasos.length === 10, 'son diez pasos, del centro a la rendición de cuentas', pasos.length);
  const pasoSinNorma = pasos.map((p, i) => ({ i: i + 1, c: citas(sinEtiquetas((/<span class="norma"[^>]*>[\s\S]*?<\/span>/.exec(p) || [''])[0])) })).filter(p => !p.c.length).map(p => p.i);
  ok(pasos.length > 0 && !pasoSinNorma.length, 'cada paso lleva su artículo', pasoSinNorma);
  const orden = ['convocar', 'cinco aspectos', 'revisar', 'aprobacion', 'seguimiento', 'rendir cuentas'].map(p => llano(sinEtiquetas(camino)).indexOf(p));
  ok(orden.every((x, i) => x >= 0 && (i === 0 || x > orden[i - 1])), 'y van en orden: convocar, escribir, revisar, aprobar, dar seguimiento y rendir cuentas', orden);
  const tarjetaCamino = sinEtiquetas(pagina.slice(pagina.indexOf('id="s-estructura"'), pagina.indexOf('id="camino-pec"')));
  ok(/El orden es nuestro/.test(tarjetaCamino) && /fuente pendiente/.test(tarjetaCamino), 'y avisa que el orden es nuestro: la norma no trae un procedimiento por pasos');

  /* ── 9 · el lenguaje ───────────────────────────────────────── */
  titulo('9 · De usted y sin guiones largos');
  const textos = { 'página': textoPagina, contenido: textoDatos, guion: propio, ficha: textoFicha };
  const conGuion = Object.keys(textos).filter(k => /[—–]/.test(textos[k]));
  ok(!conGuion.length, 'ni un guion largo en la página, los datos, el guion ni la ficha', conGuion);
  const guionSoloTextos = (propio.match(/'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/g) || []).join(' \n ');
  const tuteos = [['página', textoPagina], ['contenido', textoDatos], ['guion', guionSoloTextos], ['ficha', textoFicha]]
    .map(([k, t]) => { const m = TUTEO.exec(t) || TUTEO_ORDEN.exec(t); return m ? k + ': «' + t.slice(Math.max(0, m.index - 25), m.index + 30).replace(/\s+/g, ' ') + '»' : null; }).filter(Boolean);
  ok(!tuteos.length, 'a quien estudia se le habla de usted', tuteos);
  ok(/\busted\b/i.test(textoPagina) && /\busted\b/i.test(textoFicha), 'y la palabra «usted» está en la pantalla y en la hoja');
  ok(!/\b(\d{1,2}|primer|segundo|tercer|cuarto|quinto|sexto|séptimo|octavo|noveno)[.ºo]*\s*grado\b/i.test(textoPagina + ' ' + textoFicha), 'ni la pantalla ni la hoja llevan una marca de grado');

  /* ── 10 · la ficha ─────────────────────────────────────────── */
  titulo('10 · La ficha del maestro');
  const T = (C.TEXTOS || {}).titulo;
  ok(T && pagina.includes('<title>Misión ' + T + ' |') && textoFicha.includes('Misión ' + T), 'la página, el contenido y la ficha llaman igual a la misión', T);
  const recursos = bloque(pagina, 's-recursos', 'div') || bloque(pagina, 's-recursos', 'section') || '';
  ok(recursos.includes('../../' + FICHA), 'la misión enlaza su ficha desde Recursos');
  ok(recursos.includes('../directiva-d01-concurso/d01-concurso.html'), 'y la misión D01, que es la que explica el concurso');
  ok(/qr-mision-directiva-d08-pec-poa-pcc\.png/.test(ficha) && a.hayQr, 'la ficha trae el QR de la misión, y el QR existe');
  const guionFicha = /<script\b[^>]*>/.exec(sinComentariosHtml(a.ficha)) || [''];
  ok(/src="\.\.\/js\/solo-docente\.js\?v=\d+"/.test(guionFicha[0]), 'y lleva el candado: sin cuenta no se abre', guionFicha[0]);
  ok(!/N\.º-Lista|Hoja del Docente|Juega la misión/.test(textoFicha) && /Abra la misión en su teléfono/.test(textoFicha), 'no pide número de lista ni habla de «la hoja del docente»: es de quien estudia');
  ok(/Fuentes pendientes/.test(textoFicha) && NOMBRES.every(n => textoFicha.includes(NORMAS[n].acuerdo)), 'dice sus cuatro reglamentos y sus fuentes pendientes');
  const renglones = (ficha.match(/<div class="renglones">/g) || []).length;
  ok(renglones >= 1 && /Taller: empiece el PEC de su centro/.test(textoFicha) && /Mi camino al 100 %/.test(textoFicha), 'trae el taller para empezar el PEC y la tabla del camino al 100 %');
  ok(/id="tarea-pec"/.test(pagina) && /id="tarea-instrumentos"/.test(pagina), 'y la pestaña Tareas trae las dos tareas largas: la lista de cotejo del PEC y los ocho instrumentos');

  return filas;
}

/* ── leer lo de verdad ───────────────────────────────────────── */
function deVerdad() {
  const publicos = {};
  PUBLICOS.filter(existe).forEach(p => { publicos[p] = lee(p); });
  fs.readdirSync(path.join(RAIZ, 'js/data')).filter(f => f.endsWith('.js')).forEach(f => { publicos['js/data/' + f] = lee('js/data/' + f); });
  const hayPdf = {};
  NOMBRES.forEach(n => { hayPdf[n] = existe(NORMAS[n].pdf); });
  return {
    pagina: lee(PAGINA),
    contenido: lee(CARPETA + '/js/contenido.js'),
    propio: lee(CARPETA + '/js/d08-pec-poa-pcc-propio.js'),
    ficha: lee(FICHA),
    catalogo: lee('js/data/misiones.js'),
    maestro: lee(CATALOGO_MAESTRO),
    publicos,
    hayPdf,
    hayQr: existe(QR)
  };
}

/* ── el ensayo: cada regla, rota a propósito ─────────────────── */
function copia(a) {
  const c = Object.assign({}, a);
  c.publicos = Object.assign({}, a.publicos);
  c.hayPdf = Object.assign({}, a.hayPdf);
  return c;
}
/* Cambia un trozo y avisa si el trozo no estaba: un ensayo que no rompe nada
   sale «verde» y parece que la regla no vigila, cuando lo que falló fue el
   ensayo. */
function cambia(txt, de, a) {
  if (typeof de === 'string' ? !txt.includes(de) : !de.test(txt)) throw new Error('el ensayo no encontró qué romper: ' + de);
  return txt.replace(de, a);
}
const TF_OBLIGATORIO = "k:'tf-pec-obligatorio',tema:'pec',norma:'Reglamento General, art. 98'";
const ENSAYOS = [
  ['la misión entra al catálogo del alumno', /no está en el catálogo del alumno/, a => { a.catalogo = cambia(a.catalogo, 'const MISSIONS = [', "const MISSIONS = [\n  { id: 9999, title: 'PEC, PCC, POA y planificación estratégica', url: 'misiones/directiva-d08-pec-poa-pcc/d08-pec-poa-pcc.html' },"); }],
  ['una ruta la toma como etapa', /ni en ninguna otra ruta/, a => { a.catalogo = cambia(a.catalogo, /const RUTAS = (\{|\[)/, m => m + (m.endsWith('{') ? " directiva: { nombre: 'Directiva' }," : " { id: 'directiva' },")); }],
  ['la portada la enlaza a la vista del alumno', /que abre el alumno o la familia/, a => { a.publicos['index.html'] += '<a href="misiones/directiva-d08-pec-poa-pcc/d08-pec-poa-pcc.html">D08</a>'; }],
  ['el índice público de fichas lista su ficha', /que abre el alumno o la familia/, a => { a.publicos['fichas/index.html'] += '<a href="ficha-directiva-d08-pec-poa-pcc.html">D08</a>'; }],
  ['el service worker la guarda para todos', /que abre el alumno o la familia/, a => { a.publicos['sw.js'] += "\n// 'misiones/directiva-d08-pec-poa-pcc/d08-pec-poa-pcc.html'"; }],
  ['el área cambia de nombre', /área «directiva»/, a => { a.maestro = cambia(a.maestro, "titulo: 'Concurso de Directiva Docente'", "titulo: 'Concursos'"); }],
  ['la misión se cuelga también de otra área', /solo desde ella/, a => { a.maestro = cambia(a.maestro, "url: 'misiones/docente-estatuto-derechos/estatuto-derechos.html'", "url: 'misiones/directiva-d08-pec-poa-pcc/d08-pec-poa-pcc.html'"); }],
  ['el tema pierde su número', /se llama «D08/, a => { a.maestro = cambia(a.maestro, "t: 'D08 · PEC", "t: 'PEC"); }],
  ['la página pierde el candado', /lleva el candado, el primero/, a => { a.pagina = cambia(a.pagina, /<script src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }],
  ['el candado se deja para después', /lleva el candado, el primero/, a => { a.pagina = cambia(a.pagina, /<script src="(\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+)">/, '<script defer src="$1">'); }],
  ['la página deja que la listen los buscadores', /no la listen/, a => { a.pagina = cambia(a.pagina, '<meta name="robots" content="noindex">', ''); }],
  ['la página carga el registro del alumno', /registro de avance del alumno/, a => { a.pagina = cambia(a.pagina, '</body>', '<script src="../../js/metas-registro.js?v=1"></script></body>'); }],
  ['se le pone un botón de WhatsApp', /WhatsApp/, a => { a.pagina = cambia(a.pagina, '</main>', '<a href="https://wa.me/?text=mision">Compartir</a></main>'); }],
  ['falta el PDF del Reglamento de Gestión', /los cuatro PDF/, a => { a.hayPdf['Reglamento de Gestión'] = false; }],
  ['falta el PDF del Reglamento de Financiamiento', /los cuatro PDF/, a => { a.hayPdf['Reglamento de Financiamiento'] = false; }],
  ['Recursos se queda sin la lista del Reglamento de Centros', /Recursos lista los artículos/, a => { a.pagina = cambia(a.pagina, 'id="normas-centros"', 'id="otra-lista"'); }],
  ['Recursos declara un artículo que nadie leyó', /de los que se leyeron/, a => { a.pagina = cambia(a.pagina, '<strong>Arts. 100 y 102:</strong>', '<strong>Arts. 100 a 105:</strong>'); }],
  ['Recursos calla el acuerdo de un reglamento', /el acuerdo de cada reglamento/, a => { a.pagina = cambia(a.pagina, /Acuerdo Ejecutivo 1361-SE-2014/g, 'Acuerdo Ejecutivo'); }],
  ['una pregunta del examen se queda sin norma', /dice su norma y su artículo/, a => { a.contenido = cambia(a.contenido, TF_OBLIGATORIO, "k:'tf-pec-obligatorio',tema:'pec',norma:''"); }],
  ['una pregunta del examen cita «art. 98» sin su reglamento', /dice su norma y su artículo/, a => { a.contenido = cambia(a.contenido, TF_OBLIGATORIO, "k:'tf-pec-obligatorio',tema:'pec',norma:'art. 98'"); }],
  ['una pregunta del diagnóstico cita «el reglamento» sin artículo', /dice su norma y su artículo/, a => { a.contenido = cambia(a.contenido, /(k:'dg-h-02'[^\n]*?norma:')Reglamento de Gestión, art\. 26'/, "$1el Reglamento'"); }],
  ['un caso del laboratorio se queda sin norma', /dice su norma y su artículo/, a => { a.contenido = cambia(a.contenido, "],norma:'Reglamento General, art. 49'}", "],norma:'la norma'}"); }],
  ['una pregunta cita un artículo que nadie leyó', /ningún dato cita un artículo/, a => { a.contenido = cambia(a.contenido, TF_OBLIGATORIO, "k:'tf-pec-obligatorio',tema:'pec',norma:'Reglamento General, art. 150'"); }],
  ['una pregunta cita un artículo leído que Recursos no lista', /ningún dato cita un artículo/, a => { a.contenido = cambia(a.contenido, TF_OBLIGATORIO, "k:'tf-pec-obligatorio',tema:'pec',norma:'Reglamento de Financiamiento, art. 24'"); }],
  ['la guía cita un artículo que no está en la lista', /ni la guía ni el camino/, a => { a.pagina = cambia(a.pagina, '(Reglamento General, art. 98)', '(Reglamento General, art. 198)'); }],
  ['las erratas hablan de un artículo que nadie leyó', /erratas hablan solo/, a => { a.pagina = cambia(a.pagina, '<strong>Reglamento de Gestión, art. 16:</strong>', '<strong>Reglamento de Gestión, art. 36:</strong>'); }],
  ['la ficha cita un artículo que no está en la lista', /^ni la ficha/, a => { a.ficha = cambia(a.ficha, '(Reglamento General, art. 98)', '(Reglamento General, art. 198)'); }],
  ['la guía deja una cita suelta, sin reglamento', /ninguna cita va suelta/, a => { a.pagina = cambia(a.pagina, '(Reglamento General, art. 98)', '(art. 98)'); }],
  ['la ficha deja una cita suelta, sin reglamento', /ninguna cita va suelta/, a => { a.ficha = cambia(a.ficha, '(Reglamento de Centros, art. 72)', '(art. 72)'); }],
  ['una tarjeta de la guía afirma sin citar', /al menos un artículo/, a => { a.pagina = cambia(a.pagina, /(<h2>[^<]*Quién elabora el PEC<\/h2>[\s\S]*?)(<h2>)/, (m, x, y) => x.replace(new RegExp('(' + NOMBRES_RE + '), art', 'g'), '$1 art') + y); }],
  ['una tarjeta de voltear se queda sin artículo', /cada tarjeta de voltear/, a => { a.contenido = cambia(a.contenido, '<em>Reglamento General, art. 49.</em>', ''); }],
  ['se iguala el Plan Anual de Trabajo con el POA', /no se iguala al POA/, a => { a.contenido = cambia(a.contenido, 'Así llama al plan de cada año la lista', 'Plan Anual de Trabajo (POA). Así llama al plan de cada año la lista'); }],
  ['la ficha dice «el Plan Anual de Trabajo, o POA»', /no se iguala al POA/, a => { a.ficha = cambia(a.ficha, 'dice «Plan Anual de Trabajo» y no escribe «POA»', 'dice Plan Anual de Trabajo, o POA'); }],
  ['el examen pregunta el artículo 97 con la sigla', /como está escrito/, a => { a.contenido = cambia(a.contenido, "a:'Trabajo',acc:['trabajo'],k:'cp-plan-anual-trabajo'", "a:'Operativo',acc:['operativo'],k:'cp-plan-anual-trabajo'"); }],
  ['al artículo 65 se le cambia «Plan» por «Proyecto»', /no se le cambia «Plan Educativo/, a => { a.pagina = cambia(a.pagina, 'La Dirección Docente elabora el Plan Educativo de Centro con la participación de la Comunidad Educativa, que participa', 'La Dirección Docente elabora el Proyecto Educativo de Centro con la participación de la Comunidad Educativa, que participa'); }],
  ['un dato cambia «Plan» por «Proyecto» en el artículo 65', /no se le cambia «Plan Educativo/, a => { a.contenido = cambia(a.contenido, 'elabora el Plan Educativo de Centro con la participación de la Comunidad Educativa y le da seguimiento a su ejecución (Reglamento de Centros, art. 65)', 'elabora el Proyecto Educativo de Centro con la participación de la Comunidad Educativa y le da seguimiento a su ejecución (Reglamento de Centros, art. 65)'); }],
  ['la guía deja de avisar de las dos maneras de nombrar', /dos maneras de nombrar/, a => { a.pagina = cambia(a.pagina, /«Plan Anual de Trabajo»/g, 'el plan de cada año'); }],
  ['se borra la lista de fuentes pendientes', /lista de fuentes pendientes/, a => { a.pagina = cambia(a.pagina, 'id="docente-pendientes"', 'id="pendientes"'); }],
  ['la lista de pendientes olvida la guía del PEC', /lista de fuentes pendientes/, a => { a.pagina = cambia(a.pagina, '<strong>La Guía para la Elaboración del PEC</strong>', '<strong>Un documento</strong>'); }],
  ['se borran las erratas', /las erratas del texto/, a => { a.pagina = cambia(a.pagina, 'id="docente-erratas"', 'id="erratas"'); }],
  ['la guía da el FODA por parte del PEC', /solo se nombran para decir/, a => { a.pagina = cambia(a.pagina, '<h2>📘 Qué es el PEC y qué debe especificar</h2>', '<h2>📘 Qué es el PEC y qué debe especificar</h2><p>Todo PEC lleva su análisis FODA, su misión y su visión.</p>'); }],
  ['la ficha da el FODA por parte del PEC', /solo se nombran para decir/, a => { a.ficha = cambia(a.ficha, 'No menciona FODA, misión, visión ni indicadores.', 'Lleva FODA, misión, visión e indicadores.'); }],
  ['el examen da el FODA por respuesta correcta', /nunca son la respuesta correcta/, a => { a.contenido = cambia(a.contenido, "'d) El menú de la merienda'],a:0,k:'mc-que-especifica'", "'d) El menú de la merienda'],a:1,k:'mc-que-especifica'"); }],
  ['el reto pone el FODA entre lo que nombra el artículo 98', /nunca son la respuesta correcta/, a => { a.contenido = cambia(a.contenido, "{w:'Análisis FODA',t:'nop'}", "{w:'Análisis FODA',t:'sip'}"); }],
  ['el laboratorio premia poner FODA, misión y visión', /nunca son la respuesta correcta/, a => { a.contenido = cambia(a.contenido, "{t:'Que lleva FODA, misión y visión, porque así lo manda el Reglamento General.',ok:false", "{t:'Que lleva FODA, misión y visión, porque así lo manda el Reglamento General.',ok:true"); }],
  ['una tarjeta de voltear mete los indicadores en el PEC', /ni una tarjeta ni una pauta/, a => { a.contenido = cambia(a.contenido, '📘 Entre otros aspectos: <strong>principios y fines</strong>', '📘 El PEC lleva misión y visión. Además: <strong>principios y fines</strong>'); }],
  ['se cita un artículo de la Ley Fundamental de Educación', /ningún artículo de la Ley Fundamental/, a => { a.pagina = cambia(a.pagina, '<h2>📘 Qué es el PEC y qué debe especificar</h2>', '<h2>📘 Qué es el PEC y qué debe especificar</h2><p>Lo manda la Ley Fundamental de Educación, art. 48.</p>'); }],
  ['se inventa un plazo de entrega', /ningún plazo ni fecha/, a => { a.pagina = cambia(a.pagina, '<h2>📅 El POA y el plan de cada año</h2>', '<h2>📅 El POA y el plan de cada año</h2><p>El plan se entrega en 30 días hábiles.</p>'); }],
  ['se anuncia una fecha para 2027', /2027 solo aparece/, a => { a.pagina = cambia(a.pagina, '<h2>📅 El POA y el plan de cada año</h2>', '<h2>📅 El POA y el plan de cada año</h2><p>El examen de 2027 trae veinte preguntas de planificación y dura tres horas, según se sabe ya desde hace varias semanas en todos los centros del país y en las oficinas departamentales de los dieciocho departamentos.</p>'); }],
  ['se pregunta por el temario', /nada de eso se pregunta/, a => { a.contenido = cambia(a.contenido, "{q:'El centro educativo es la primera y principal instancia de gestión.'", "{q:'El temario del concurso trae doce temas.'"); }],
  ['al diagnóstico se le quita una pregunta', /son 40 preguntas|diez por tema/, a => { a.contenido = cambia(a.contenido, /\n  \{k:'dg-h-02'[^\n]*\n/, '\n'); }],
  ['dos preguntas del diagnóstico comparten clave', /cada una con su clave/, a => { a.contenido = cambia(a.contenido, "{k:'dg-h-02'", "{k:'dg-h-01'"); }],
  ['una pregunta del diagnóstico cambia de tema', /diez por tema/, a => { a.contenido = cambia(a.contenido, "{k:'dg-h-02',tema:'herramientas'", "{k:'dg-h-02',tema:'pec'"); }],
  ['un tema del diagnóstico se queda sin completar', /mixtas/, a => { a.contenido = cambia(a.contenido, /(k:'dg-h-\d\d',tema:'herramientas',tipo:)'comp'/g, "$1'otro'"); }],
  ['la correcta del diagnóstico cae casi siempre en la «a»', /la correcta repartida/, a => { a.contenido = cambia(a.contenido, /(k:'dg-[a-z]-\d\d',tema:'\w+',tipo:'sel',[^\n]*?\],a:)[123]/g, '$10'); }],
  ['el verdadero o falso del diagnóstico sale todo verdadero', /ni casi todo verdadero/, a => { a.contenido = cambia(a.contenido, /(k:'dg-[a-z]-\d\d',tema:'\w+',tipo:'vf',[^\n]*?,a:)false/g, '$1true'); }],
  ['un completar del diagnóstico no acepta su respuesta', /acepta su propia respuesta/, a => { a.contenido = cambia(a.contenido, "a:'evaluable',acc:['evaluable']", "a:'evaluable',acc:['medible']"); }],
  ['el diagnóstico copia una pregunta del examen', /ninguna es una pregunta del examen/, a => { a.contenido = cambia(a.contenido, "q:'Cada establecimiento educativo debe elaborar y poner en práctica un PEC.'", "q:'El centro educativo es la primera y principal instancia de gestión.'"); }],
  ['un tema manda a una tarjeta que la guía no tiene', /cada tema manda a una tarjeta/, a => { a.contenido = cambia(a.contenido, "seccion:'Guía (Aprende): El POA y el plan de cada año'", "seccion:'Guía (Aprende): Los planes'"); }],
  ['la página pierde el sitio del resultado del diagnóstico', /el sitio del resultado/, a => { a.pagina = cambia(a.pagina, 'id="diagResultado"', 'id="otro"'); }],
  ['el guion deja de ofrecer dónde estudiar', /califica por tema/, a => { a.propio = cambia(a.propio, /ddBotonEstudiar\(/g, 'ddOtro('); }],
  ['el laboratorio deja de ser el caso de un centro inventado', /caso guiado/, a => { a.contenido = cambia(a.contenido, 'un centro inventado que no tiene PEC', 'un centro de la capital'); }],
  ['al laboratorio le quedan dos casos', /ocho decisiones o más/, a => { a.contenido = cambia(a.contenido, /(const laboratorioDirector=\{[\s\S]*?casos:\[)([\s\S]*)(\]\s*\};?\s*)$/, (m, x, y, z) => x + y.split(/\n    \{k:'lab-/).slice(0, 3).join("\n    {k:'lab-").replace(/,\s*$/, '') + z); }],
  ['un caso pregunta un dato de memoria', /no pide un dato de memoria/, a => { a.contenido = cambia(a.contenido, "pregunta:'¿Qué hace usted?'", "pregunta:'¿Qué artículo lo dice?'"); }],
  ['un caso tiene dos decisiones correctas', /una sola correcta/, a => { a.contenido = cambia(a.contenido, "{t:'Acepto: lo importante es tener el documento.',ok:false", "{t:'Acepto: lo importante es tener el documento.',ok:true"); }],
  ['una decisión se queda sin su razón', /cada una con su razón/, a => { a.contenido = cambia(a.contenido, "porque:'Ningún artículo dice que el PEC llegue hecho de fuera: cada establecimiento debe elaborar el suyo.'", "porque:''"); }],
  ['el laboratorio olvida uno de los cinco aspectos', /cinco aspectos que la norma nombra/, a => { a.contenido = cambia(a.contenido, 'la estrategia pedagógica, el reglamento para docentes y estudiantes y el sistema de gestión. Lo demás estaría', 'la estrategia pedagógica y el reglamento para docentes y estudiantes. Lo demás estaría'); }],
  ['la página pierde el sitio del laboratorio', /el guion lo registra/, a => { a.pagina = cambia(a.pagina, 'id="labDirector"', 'id="otro"'); }],
  ['el guion pinta como HTML', /no pinta nada como HTML/, a => { a.propio += '\nfunction ddMal(x){document.getElementById("labDirector").innerHTML = x;}'; }],
  ['el guion echa suertes', /ni echa suertes/, a => { a.propio += '\nfunction ddAzar(){return Math.random();}'; }],
  ['el examen pierde una pregunta', /sus 80 preguntas/, a => { a.contenido = cambia(a.contenido, /\n  \{q:'El centro educativo es la primera y principal instancia de gestión\.'[^\n]*\n/, '\n'); }],
  ['una pregunta del examen se queda sin tema', /de qué tema es/, a => { a.contenido = cambia(a.contenido, "k:'tf-pec-obligatorio',tema:'pec'", "k:'tf-pec-obligatorio',tema:'otro'"); }],
  ['una pregunta vieja manda a una tarjeta que no existe', /dónde se estudia/, a => { a.contenido = cambia(a.contenido, "estudia:'Guía (Aprende): Quién elabora el PEC'", "estudia:'Guía (Aprende): Los autores'"); }],
  ['una pregunta nueva manda a una tarjeta que no existe', /dónde se estudia/, a => { a.contenido = cambia(a.contenido, /fuente:'Guía \(Aprende\): [^']+'/, "fuente:'Guía (Aprende): Otra tarjeta'"); }],
  ['el panel de «qué falta» nace a la vista', /nacen escondidos/, a => { a.pagina = cambia(a.pagina, /(id="faltaPanel"[^>]*?)\s+hidden/, '$1'); }],
  ['el guion deja de pintar el panel al calificar', /los pinta al calificar/, a => { a.propio = cambia(a.propio, "despues('gradeEval',ddPintaFalta)", "despues('otra',ddPintaFalta)"); }],
  ['el panel deja de hablar del 100 %', /habla del 100 %/, a => { a.propio = cambia(a.propio, /(function ddPintaFalta\(\)\{[\s\S]*?\n\})/, m => m.replace(/100/g, 'cien')); }],
  ['el panel nombra el listón de otra norma', /listón de aprobado/, a => { a.propio = cambia(a.propio, "'Sacó '+nota+' de 100. La meta aquí es 100:", "'Sacó '+nota+' de 100. Pasa el 75 % que pide la norma. La meta aquí es 100:"); }],
  ['la prueba crítica pierde el banco de efectos', /seis bancos/, a => { a.contenido = cambia(a.contenido, 'const critEffectBank=[', 'const critEffectBank=[];const critOtro=['); }],
  ['al camino se le cae un paso', /son diez pasos/, a => { a.pagina = cambia(a.pagina, /(id="camino-pec"[\s\S]*?)<li\b[\s\S]*?<\/li>/, '$1'); }],
  ['un paso del camino se queda sin artículo', /cada paso lleva su artículo/, a => { a.pagina = cambia(a.pagina, /(id="camino-pec"[\s\S]*?)<span class="norma">[^<]*<\/span>/, '$1'); }],
  ['el camino se presenta como procedimiento oficial', /el orden es nuestro/, a => { a.pagina = cambia(a.pagina, 'El orden es nuestro, para estudiar:', 'Este es el procedimiento oficial:'); }],
  ['se cuela un guion largo en la guía', /ni un guion largo/, a => { a.pagina = cambia(a.pagina, '<h2>✍️ Quién elabora el PEC</h2>', '<h2>✍️ Quién elabora el PEC</h2><p>La dirección elabora — con la comunidad — el plan.</p>'); }],
  ['se cuela un guion largo en un dato', /ni un guion largo/, a => { a.contenido = cambia(a.contenido, "{q:'El centro educativo es la primera y principal instancia de gestión.'", "{q:'El centro educativo es la primera – y principal – instancia de gestión.'"); }],
  ['la guía le habla de tú', /se le habla de usted/, a => { a.pagina = cambia(a.pagina, '<h2>✍️ Quién elabora el PEC</h2>', '<h2>✍️ Quién elabora el PEC</h2><p>Si tienes dudas, revisa tu plan.</p>'); }],
  ['un aviso del guion le habla de tú', /se le habla de usted/, a => { a.propio += "\nconst ddAvisoMal='Te falta contestar una pregunta.';"; }],
  ['la ficha le habla de tú', /se le habla de usted/, a => { a.ficha = cambia(a.ficha, 'I. Complete los espacios', 'I. Completa los espacios'); }],
  ['la pantalla lleva una marca de grado', /marca de grado/, a => { a.pagina = cambia(a.pagina, '<h2>✍️ Quién elabora el PEC</h2>', '<h2>✍️ Quién elabora el PEC</h2><p>Misión para 9.º grado.</p>'); }],
  ['la ficha llama distinto a la misión', /llaman igual a la misión/, a => { a.ficha = cambia(a.ficha, /Misión PEC, PCC, POA y planificación estratégica/g, 'Misión PEC'); }],
  ['la misión deja de enlazar su ficha', /enlaza su ficha/, a => { a.pagina = cambia(a.pagina, /\.\.\/\.\.\/fichas\/ficha-directiva-d08-pec-poa-pcc\.html/g, '../../fichas/index.html'); }],
  ['la misión deja de enlazar a D01', /la misión D01/, a => { a.pagina = cambia(a.pagina, /\.\.\/directiva-d01-concurso\/d01-concurso\.html/g, '../../index.html'); }],
  ['falta el QR', /el QR existe/, a => { a.hayQr = false; }],
  ['la ficha pierde el candado', /sin cuenta no se abre/, a => { a.ficha = cambia(a.ficha, /<script src="\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }],
  ['la ficha se arma como la de un alumno', /no pide número de lista/, a => { a.ficha = cambia(a.ficha, '<span>Fecha:</span>', '<span>N.º-Lista:</span>'); }],
  ['la ficha calla sus fuentes pendientes', /sus fuentes pendientes/, a => { a.ficha = cambia(a.ficha, /Fuentes pendientes/g, 'Notas'); }],
  ['la ficha calla uno de sus reglamentos', /sus cuatro reglamentos/, a => { a.ficha = cambia(a.ficha, /1369-SE-2014/g, ''); }],
  ['la ficha pierde el taller del PEC', /taller para empezar el PEC/, a => { a.ficha = cambia(a.ficha, 'Taller: empiece el PEC de su centro', 'Notas'); }],
  ['se quita la tarea de la lista de cotejo', /las dos tareas largas/, a => { a.pagina = cambia(a.pagina, 'id="tarea-pec"', 'id="tarea-otra"'); }]
];

/* ── a correr ────────────────────────────────────────────────── */
const real = deVerdad();
const filas = revisa(real);
let fallos = 0;
console.log('\n════════ DIRECTIVA DOCENTE · D08 · PEC, PCC, POA Y PLANIFICACIÓN ESTRATÉGICA ════════');
filas.forEach(f => {
  if (f.titulo) { console.log('\n── ' + f.titulo + ' ──'); return; }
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
  console.log('\n❌ ' + (fallos ? fallos + ' fallo(s) en la misión' : '') + (fallos && ciegos ? ' y ' : '') + (ciegos ? ciegos + ' regla(s) que no se ponen rojas cuando deben' : '') + '.\n');
  process.exit(1);
}
console.log('\n✅ TODO EN VERDE: la misión es solo del maestro, cada dato lleva su norma y su artículo con las palabras de ese artículo, lo pendiente se dice pendiente, y el diagnóstico, el laboratorio y el panel del 100 % cumplen lo pedido.\n');
