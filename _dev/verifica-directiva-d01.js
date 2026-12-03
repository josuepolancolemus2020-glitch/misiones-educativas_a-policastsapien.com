#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Directiva Docente D01 «El concurso»: lo que es solo suyo
   ------------------------------------------------------------
   Lo que toda misión cumple ya lo miran otras sondas, y a esta la
   cubren como a las demás: el examen sin pistas y la práctica de la
   ficha sin pistas (verifica-examen-sin-pistas), las 50 formas
   (verifica-conceptual-banco-grande), que la práctica no copie el
   examen (verifica-ficha-no-copia-examen) y el candado de las páginas
   del maestro (verifica-solo-docente).

   Aquí va lo que esas no pueden saber, porque es de esta misión:

   1. ⚠️ NO ES DEL ALUMNO. Es la primera misión del Concurso de
      Directiva Docente y solo la ve el maestro registrado: vive en el
      área «directiva» de las Misiones del maestro, lleva el candado y
      NO está en el catálogo del alumno, ni en ninguna ruta, ni en el
      índice público de fichas, ni en ninguna página que el alumno abra.
   2. ⚠️ TODA AFIRMACIÓN LEGAL LLEVA SU NORMA Y SU ARTÍCULO, y ese
      artículo es de los que se leyeron en el PDF. La lista de los
      artículos leídos está aquí abajo (`LEIDOS`); la pestaña Recursos
      le dice al docente cuáles usa la misión. Un artículo que se cite
      en una pregunta, en la guía o en la ficha y no esté en las dos
      listas es un artículo que nadie comprobó.
   3. LO QUE NO ESTÁ EN `_dev/leyes/` NO SE AFIRMA. El Acuerdo
      0707-SE-2022 solo se nombra como fuente pendiente mientras la
      misión lo cuente entre sus pendientes (el PDF ya entró, pero falta
      leerlo para esta misión); el lector electrónico se dice «dato de prensa»; 2027 solo
      aparece para decir que no hay fecha ni temario; y nada de eso se
      pregunta.
   4. EL DIAGNÓSTICO DE ENTRADA: cuarenta preguntas mixtas, diez por
      tema, que no son las del examen, con la correcta repartida. Dice
      por tema qué falta, así que cada tema manda a una tarjeta de la
      guía que existe.
   5. EL LABORATORIO ES DE CASOS DE DIRECTOR, no de memoria: una
      situación, «¿qué hace usted?», una sola decisión correcta, la
      razón de cada opción y su norma.
   6. AL CALIFICAR SE DICE QUÉ FALTA PARA EL 100 %, no solo si se pasó
      el 75 %: cada pregunta del examen lleva su tema, su norma y dónde
      se estudia, y ese sitio existe en la guía.
   7. EL CAMINO DEL CONCURSO tiene sus diez pasos, cada uno con su
      artículo.
   8. SE HABLA DE USTED Y SIN GUIONES LARGOS, en la pantalla y en la
      hoja.
   9. LA FICHA es del maestro: candado, QR, las fuentes pendientes y los
      dos talleres.

   Al final se ensaya: se rompe cada regla a propósito sobre una copia
   en memoria y se comprueba que sale roja. Una sonda que no se pone
   roja cuando debe no vigila nada.

   Uso: node _dev/verifica-directiva-d01.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const CARPETA = 'misiones/directiva-d01-concurso';
const PAGINA = CARPETA + '/d01-concurso.html';
const FICHA = 'fichas/ficha-directiva-d01-concurso.html';
const QR = 'img/qr-mision-directiva-d01-concurso.png';
const CATALOGO_MAESTRO = 'js/tools/formacion-docente.js';

/* Los dos PDF de donde sale todo. */
const PDF = {
  Reglamento: '_dev/leyes/reglamento-estatuto-docente-acuerdo-0760-se-99.pdf',
  Estatuto: '_dev/leyes/estatuto-docente-decreto-136-97.pdf'
};

/* Los artículos que se leyeron en el PDF para escribir esta misión. No es
   una lista de «los que existen»: es la de los que alguien abrió y leyó.
   Para citar uno nuevo hay que leerlo primero y anotarlo aquí. */
const rango = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const LEIDOS = {
  Reglamento: new Set([2, 6, 60, 61, 62, 63].concat(rango(66, 93), [102, 103, 215, 216])),
  Estatuto: new Set(rango(16, 24).concat(rango(64, 67)))
};

const TEMAS = ['juntas', 'clases', 'partes', 'adjudicacion'];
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

/* Las citas de un texto: «Reglamento, arts. 91 a 93; Estatuto, art. 23»
   da [{norma:'Reglamento',n:91}, …, {norma:'Estatuto',n:23}]. «a» es un
   tramo; «numeral 22» no es un artículo y no se cuenta. */
function citas(texto) {
  const out = [];
  const re = /(Reglamento|Estatuto), arts?\.\s*(\d+(?:(?:, | y | a )\d+)*)/g;
  let m;
  while ((m = re.exec(String(texto)))) {
    const trozos = m[2].split(/, | y /);
    trozos.forEach(t => {
      const r = /^(\d+) a (\d+)$/.exec(t);
      if (r) rango(+r[1], +r[2]).forEach(n => out.push({ norma: m[1], n }));
      else out.push({ norma: m[1], n: +t });
    });
  }
  return out;
}
/* ¿El texto de un campo `norma` es SOLO citas bien escritas? */
const normaBienEscrita = s => typeof s === 'string' && s.split('; ').every(p => /^(Reglamento|Estatuto), arts?\. \d+(?:(?:, | y | a )\d+)*(?:, numeral \d+)?$/.test(p));

/* Los artículos que la pestaña Recursos dice que usa la misión. */
function declarados(pagina) {
  const de = (id, norma) => {
    const ul = bloque(pagina, id, 'ul') || '';
    const set = new Set();
    (ul.match(/<strong>Arts?\.[^<]*<\/strong>/g) || []).forEach(s => citas(norma + ', ' + sinEtiquetas(s).replace(/^A/, 'a').replace(/:$/, '')).forEach(c => set.add(c.n)));
    return set;
  };
  return { Reglamento: de('normas-reglamento', 'Reglamento'), Estatuto: de('normas-estatuto', 'Estatuto') };
}

/* Los títulos de las tarjetas de la guía, llanos y sin su emoji. */
function titulosGuia(pagina) {
  const i = pagina.indexOf('id="s-aprende"'), j = pagina.indexOf('id="s-estructura"');
  const guia = i < 0 || j < 0 ? '' : pagina.slice(i, j);
  return (guia.match(/<h2[^>]*>[\s\S]*?<\/h2>/g) || []).map(h => llano(sinEtiquetas(h)));
}
const sitio = s => llano(String(s || '').replace(/^Guía \(Aprende\):\s*/, ''));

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

  /* ── 1 · no es del alumno ──────────────────────────────────── */
  titulo('1 · Solo para el maestro registrado');
  const cat = carga(a.catalogo);
  const enCatalogo = (cat.MISSIONS || []).filter(m => /directiva/i.test(String(m.url) + ' ' + String(m.title)));
  ok((cat.MISSIONS || []).length > 50 && !enCatalogo.length, 'no está en el catálogo del alumno (js/data/misiones.js)', enCatalogo.map(m => m.title));
  ok(cat.RUTAS && !/directiva/i.test(JSON.stringify(cat.RUTAS)), 'ni en la Ruta de la Palabra ni en ninguna otra ruta');
  const asoma = Object.keys(a.publicos).filter(k => /directiva-d01|directiva_d01/.test(a.publicos[k]));
  ok(Object.keys(a.publicos).length >= PUBLICOS.length && !asoma.length, 'ninguna página ni dato que abre el alumno o la familia la nombra', asoma);
  const M = carga(a.maestro.replace(/document\.addEventListener\([\s\S]*$/, ''));
  const areas = (M.MF_AREAS || []).filter(x => x.k === 'directiva');
  ok(areas.length === 1 && areas[0].titulo === 'Concurso de Directiva Docente', 'las Misiones del maestro tienen un área «directiva» que se llama «Concurso de Directiva Docente»', areas.map(x => x.titulo));
  const suyas = [].concat(...(M.MF_AREAS || []).map(x => x.temas.filter(t => t.url === PAGINA).map(() => x.k)));
  ok(suyas.join() === 'directiva', 'la misión se abre desde esa área y solo desde ella', suyas);
  const temaD01 = ((areas[0] || {}).temas || []).find(t => t.url === PAGINA) || {};
  ok(/^D01 · /.test(temaD01.t || ''), 'y allí se llama «D01 · …»', temaD01.t);
  const primerGuion = /<script\b[^>]*>/.exec(pagina) || [''];
  ok(/src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"/.test(primerGuion[0]) && pagina.indexOf(primerGuion[0]) < pagina.indexOf('</head>') && !/\b(defer|async)\b/.test(primerGuion[0]),
    'la página lleva el candado, el primero de sus guiones y en el <head>', primerGuion[0]);
  ok(/<meta name="robots" content="noindex">/.test(pagina), 'y pide a los buscadores que no la listen');
  ok(!/metas-registro\.js/.test(pagina.replace(/<!--[\s\S]*?-->/g, '')) && !/<script[^>]*metas-registro/.test(a.pagina), 'no carga el registro de avance del alumno');
  ok(!/wa\.me|api\.whatsapp|whatsapp:\/\//i.test(pagina), 'ni trae botón para compartirla por WhatsApp');
  ok(/href="\.\.\/\.\.\/index\.html"/.test(pagina), 'y se vuelve a la portada, que es donde están las Misiones del maestro');

  /* ── 2 · la norma y el artículo ────────────────────────────── */
  titulo('2 · Toda afirmación legal lleva su norma y su artículo');
  ok(a.hayPdf.Reglamento && a.hayPdf.Estatuto, 'los dos PDF están en _dev/leyes/', a.hayPdf);
  const dec = declarados(pagina);
  ok(dec.Reglamento.size >= 30 && dec.Estatuto.size >= 8, 'Recursos lista los artículos que usa la misión (' + dec.Reglamento.size + ' del Reglamento y ' + dec.Estatuto.size + ' del Estatuto)');
  const sinLeer = [].concat(...['Reglamento', 'Estatuto'].map(n => [...dec[n]].filter(x => !LEIDOS[n].has(x)).map(x => n + ' ' + x)));
  ok(!sinLeer.length, 'y todos son de los que se leyeron en el PDF', sinLeer);

  const conNorma = examen.concat(diag.map(it => Object.assign({ banco: 'diagnóstico' }, it)), lab.map(it => Object.assign({ banco: 'laboratorio' }, it)));
  const sinNorma = conNorma.filter(it => !normaBienEscrita(it.norma)).map(it => it.banco + ' ' + (it.k || it.q || it.term));
  ok(conNorma.length >= 128 && !sinNorma.length, 'cada pregunta del examen, del diagnóstico y del laboratorio dice su norma y su artículo (' + conNorma.length + ')', sinNorma.slice(0, 6));

  const fuera = (texto, donde) => citas(texto).filter(c => !dec[c.norma].has(c.n) || !LEIDOS[c.norma].has(c.n)).map(c => donde + ': ' + c.norma + ', art. ' + c.n);
  const citasDatos = cadenas([examen, diag, lab, C.temasDirectiva, C.fcData, C.qzData, C.situacionData, C.explainQuestions, criticos]);
  const malDatos = [...new Set([].concat(...citasDatos.map(s => fuera(s, 'contenido'))))];
  ok(citas(citasDatos.join(' ')).length >= 150 && !malDatos.length, 'ningún dato cita un artículo que no esté en esa lista', malDatos.slice(0, 6));
  const malPagina = [...new Set(fuera(textoPagina.replace(/Estatuto, art\. 17: dice/, ''), 'página'))];
  ok(citas(textoPagina).length >= 60 && !malPagina.length, 'ni la guía ni el camino', malPagina.slice(0, 6));
  const malFicha = [...new Set(fuera(textoFicha, 'ficha'))];
  ok(citas(textoFicha).length >= 50 && !malFicha.length, 'ni la ficha', malFicha.slice(0, 6));

  /* Cada tarjeta de la guía que enseña la norma trae al menos una cita. */
  const iA = pagina.indexOf('id="s-aprende"'), jA = pagina.indexOf('id="s-estructura"');
  const guia = pagina.slice(iA, jA);
  const tarjetas = guia.split(/<h2[^>]*>/).slice(1).map(t => ({ titulo: sinEtiquetas(t.split('</h2>')[0]), cuerpo: t }));
  const sinCita = tarjetas.filter(t => !/¿Y cómo es ese concurso|Lo que no está en la norma/.test(t.titulo) && !citas(sinEtiquetas(t.cuerpo)).length).map(t => t.titulo);
  ok(tarjetas.length >= 11 && !sinCita.length, 'cada tarjeta de la guía trae al menos un artículo (' + tarjetas.length + ' tarjetas)', sinCita);

  /* ── 3 · lo que no es norma ────────────────────────────────── */
  titulo('3 · Lo que no está en _dev/leyes/ no se afirma');
  const pend = bloque(pagina, 'docente-pendientes', 'ul') || '';
  const textoPend = sinEtiquetas(pend);
  const nPend = (pend.match(/<li\b/g) || []).length;
  ok(nPend >= 6 && /0707-SE-2022/.test(textoPend) && /Tabla de Ponderación de Méritos/.test(textoPend) && /Manuales de selección/i.test(textoPend) && /temario/.test(textoPend) && /lector electrónico/.test(textoPend) && /Reformas posteriores/i.test(textoPend),
    'Recursos trae la lista de fuentes pendientes: el Acuerdo 0707, la tabla de méritos, los manuales, la convocatoria y el temario, el lector y las reformas', nPend);
  const erratas = sinEtiquetas(bloque(pagina, 'docente-erratas', 'ul') || '');
  ok(/art\. 92/.test(erratas) && /no se enseña ni se pregunta/.test(erratas) && /art\. 78/.test(erratas), 'y las erratas del texto, con el plazo del artículo 92 que no se enseña');
  /* El PDF entró a _dev/leyes/ en diciembre de 2026, pero nadie lo ha leído
     todavía para esta misión, que lo sigue contando entre sus pendientes. Tener
     el archivo no es haberlo leído: la regla se retira el día que la misión lo
     saque de esa lista (y lo cite con su artículo), no antes. */
  if (a.hay0707 && !/0707-SE-2022/.test(textoPend)) {
    ok(true, 'el PDF del Acuerdo 0707-SE-2022 ya está en _dev/leyes/ y la misión dejó de contarlo como pendiente: puede citarlo');
  } else {
    /* Fuera de la lista de pendientes y de la tarjeta «Lo que no está en la
       norma», ni la pantalla ni los datos lo nombran. */
    const noNorma = bloque(pagina, 'no-esta-en-la-norma', 'div') || '';
    const resto = sinEtiquetas(vista.replace(pend, '').replace(noNorma, ''));
    const enDatos = cadenas([examen, diag, lab, criticos, C.fcData, C.qzData, C.temasDirectiva]).filter(s => /0707/.test(s));
    ok(!/0707/.test(resto) && !enDatos.length && !/0707/.test(propio), 'el Acuerdo 0707-SE-2022 no se cita: solo se nombra como fuente pendiente', enDatos.slice(0, 3));
    const frases0707 = textoFicha.split(/[.·]/).filter(f => /0707/.test(f));
    ok(frases0707.length >= 1 && frases0707.every(f => /todavía no tenemos|pendiente/.test(f)), 'y la ficha lo nombra solo para decir que todavía no lo tenemos', frases0707);
  }
  const lector = t => { const out = []; const re = /lector electrónico/g; let m; while ((m = re.exec(t))) out.push(t.slice(Math.max(0, m.index - 160), m.index + 180)); return out; };
  const lectores = lector(textoPagina).concat(lector(textoFicha));
  ok(lectores.length >= 3 && lectores.every(f => /dato de prensa/.test(f)), 'el lector electrónico se dice siempre «dato de prensa»', lectores.filter(f => !/dato de prensa/.test(f)).map(f => f.slice(100, 260)));
  const anios = t => { const out = []; const re = /2027/g; let m; while ((m = re.exec(t))) out.push(t.slice(Math.max(0, m.index - 150), m.index + 150)); return out; };
  const sinAviso = anios(textoPagina).concat(anios(textoFicha)).filter(f => !/no hay|no está|no se inventa|pendiente|en blanco|convocatoria/i.test(f));
  ok(anios(textoPagina).length >= 2 && !sinAviso.length, '2027 solo aparece para decir que no hay fecha ni temario oficial', sinAviso.map(f => f.slice(90, 220)));
  ok(/No hay temario oficial/i.test(textoPagina) && /no hay temario oficial/i.test(textoFicha), 'la guía y la ficha dicen que no hay temario oficial');
  const preguntadas = cadenas([examen, diag, lab, criticos, C.qzData, C.fcData, C.identifyTaskDB, C.classifyTaskDB, C.completeTaskDB, C.explainQuestions])
    /* La única que puede nombrarlo es la tarea que pide, justamente, listar lo
       que la norma no dice y dónde buscarlo. */
    .filter(s => /2027|lector electr|temario|0707/i.test(s) && !/no está en la norma|no en la prensa/.test(s));
  ok(!preguntadas.length, 'y nada de eso se pregunta', preguntadas.slice(0, 3));
  ok(/Tabla de Ponderación de Méritos/.test(textoPagina) && !/\b\d+ puntos? por (cada )?(t[ií]tulo|maestr[ií]a|a[ñn]o|m[eé]rito)/i.test(textoPagina + ' ' + textoFicha), 'la tabla de méritos se nombra, pero no se le inventa ningún puntaje');

  /* ── 4 · el diagnóstico ────────────────────────────────────── */
  titulo('4 · El diagnóstico de entrada');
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

  /* ── 5 · el laboratorio ────────────────────────────────────── */
  titulo('5 · El laboratorio: casos de director');
  ok(lab.length >= 8 && new Set(lab.map(c => c.k)).size === lab.length, 'ocho casos o más, cada uno con su clave', lab.length);
  const malCaso = lab.filter(c => !(c.titulo && c.situacion && c.situacion.length >= 80 && /usted/i.test(c.situacion + ' ' + c.pregunta) && /^¿Qué (hace|le dice|decide|responde|le conviene)/.test(c.pregunta || '') && TEMAS.includes(c.tema))).map(c => c.k);
  ok(!malCaso.length, 'cada caso cuenta una situación y pregunta qué hace usted: no pide un dato de memoria', malCaso);
  const malOpc = lab.filter(c => !(Array.isArray(c.opciones) && c.opciones.length >= 3 && c.opciones.filter(o => o.ok === true).length === 1 && c.opciones.every(o => o.t && o.porque && o.porque.length >= 30))).map(c => c.k);
  ok(!malOpc.length, 'tres decisiones o más, una sola correcta, y cada una con su razón', malOpc);
  const lugares = [0, 1, 2, 3].map(l => lab.filter(c => (c.opciones || []).findIndex(o => o.ok) === l).length);
  ok(lugares.every(n => n <= Math.ceil(lab.length * 0.5)), 'la decisión correcta no cae siempre en el mismo lugar', lugares);
  const temasLab = new Set(lab.map(c => c.tema));
  ok(TEMAS.every(t => temasLab.has(t)), 'hay casos de los cuatro temas', [...temasLab]);
  ok(/id="s-lab"/.test(pagina) && /id="labDirector"/.test(pagina) && /function ddPintaLab\(/.test(propio) && /MotorMisiones\.registrarLaboratorio\(/.test(propio), 'la página tiene su sitio y el guion lo registra en el motor');
  ok(!/\.innerHTML\s*=|insertAdjacentHTML|document\.write/.test(propio) && !/Math\.random/.test(propio), 'el guion no pinta nada como HTML ni echa suertes');

  /* ── 6 · qué falta para el 100 % ───────────────────────────── */
  titulo('6 · Al calificar, qué falta para el 100 %');
  ok(BANCOS_VIEJOS.every(b => (C[b] || []).length === 10) && BANCOS_NUEVOS.every(b => (C[b] || []).length === 10) && C.EVAL_FORMAS === 30, 'el examen trae sus 80 preguntas: las de las formas 1 a 30 y las del banco grande');
  const sinTema = examen.filter(e => !e.k || !TEMAS.includes(e.tema)).map(e => e.banco + ' ' + (e.k || e.q || e.term));
  ok(!sinTema.length, 'cada pregunta del examen dice de qué tema es', sinTema.slice(0, 5));
  const viejas = examen.filter(e => BANCOS_VIEJOS.includes(e.banco)), nuevas = examen.filter(e => BANCOS_NUEVOS.includes(e.banco));
  const sinSitio = viejas.filter(e => !hay(e.estudia)).concat(nuevas.filter(e => !hay(e.fuente))).map(e => e.k + ' → ' + (e.estudia || e.fuente));
  ok(viejas.length === 40 && nuevas.length === 40 && !sinSitio.length, 'y dónde se estudia, que es una tarjeta de la guía que existe', sinSitio.slice(0, 5));
  ok(/id="faltaPanel"[^>]*\bhidden\b/.test(pagina) && /id="faltaCritPanel"[^>]*\bhidden\b/.test(pagina), 'la página guarda sitio para los dos paneles, y nacen escondidos');
  ok(/despues\('gradeEval',\s*ddPintaFalta\)/.test(propio) && /despues\('calcCritTotal',\s*ddPintaFaltaCritica\)/.test(propio), 'el guion los pinta al calificar la evaluación y la prueba crítica');
  const falta = (/function ddPintaFalta\(\)\{[\s\S]*?\n\}/.exec(propio) || [''])[0];
  ok(/100/.test(falta) && /75/.test(falta) && /\.norma/.test(falta) && /estudia\s*\|\|[^;]*fuente/.test(falta), 'y el panel habla del 100 %, lo separa del 75 % y dice la norma y dónde estudiar cada fallo');
  const flacos = criticos.filter(c => c.banco.length < 3).map(c => c.k);
  ok(!flacos.length && /id="evalCritOut"/.test(pagina), 'la prueba de Pensamiento Crítico va aparte, con sus seis bancos: caso, error, decisión, comparación, causa y efecto', flacos);

  /* ── 7 · el camino ─────────────────────────────────────────── */
  titulo('7 · El camino del concurso');
  const camino = bloque(pagina, 'camino-concurso', 'ol') || '';
  const pasos = camino.split(/<li\b/).slice(1);
  ok(pasos.length === 10, 'son diez pasos, de las plazas a la adjudicación', pasos.length);
  const pasoSinNorma = pasos.map((p, i) => ({ i: i + 1, c: citas(sinEtiquetas((/<span class="norma"[^>]*>[\s\S]*?<\/span>/.exec(p) || [''])[0])) })).filter(p => !p.c.length).map(p => p.i);
  ok(pasos.length > 0 && !pasoSinNorma.length, 'cada paso lleva su artículo', pasoSinNorma);
  const orden = ['plazas', 'aviso', 'inscripci', 'pruebas', 'resultados', 'adjudicaci'].map(p => llano(sinEtiquetas(camino)).indexOf(p));
  ok(orden.every((x, i) => x >= 0 && (i === 0 || x > orden[i - 1])), 'y van en orden: plazas, aviso, inscripción, pruebas, resultados y adjudicación', orden);

  /* ── 8 · el lenguaje ───────────────────────────────────────── */
  titulo('8 · De usted y sin guiones largos');
  const datos = cadenas(Object.keys(C).filter(k => !/^(window|document)$/.test(k)).map(k => C[k]));
  const textos = { 'página': textoPagina, contenido: datos.join(' \n '), guion: propio, ficha: textoFicha };
  const conGuion = Object.keys(textos).filter(k => /[—–]/.test(textos[k]));
  ok(!conGuion.length, 'ni un guion largo en la página, los datos, el guion ni la ficha', conGuion);
  const guionSoloTextos = (propio.match(/'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/g) || []).join(' \n ');
  const tuteos = [['página', textoPagina], ['contenido', datos.join(' \n ')], ['guion', guionSoloTextos], ['ficha', textoFicha]]
    .map(([k, t]) => { const m = TUTEO.exec(t) || TUTEO_ORDEN.exec(t); return m ? k + ': «' + t.slice(Math.max(0, m.index - 25), m.index + 30).replace(/\s+/g, ' ') + '»' : null; }).filter(Boolean);
  ok(!tuteos.length, 'a quien estudia se le habla de usted', tuteos);
  ok(/\busted\b/i.test(textoPagina) && /\busted\b/i.test(textoFicha), 'y la palabra «usted» está en la pantalla y en la hoja');

  /* ── 9 · la ficha ──────────────────────────────────────────── */
  titulo('9 · La ficha del maestro');
  const T = (C.TEXTOS || {}).titulo;
  ok(T && new RegExp('<title>Misión ' + T + ' \\|').test(pagina) && new RegExp('Misión ' + T).test(textoFicha), 'la página, el contenido y la ficha llaman igual a la misión', T);
  const recursos = bloque(pagina, 's-recursos', 'div') || bloque(pagina, 's-recursos', 'section') || '';
  ok(recursos.includes('../../' + FICHA), 'la misión enlaza su ficha desde Recursos');
  ok(/qr-mision-directiva-d01-concurso\.png/.test(ficha) && a.hayQr, 'la ficha trae el QR de la misión, y el QR existe');
  const guionFicha = /<script\b[^>]*>/.exec(sinComentariosHtml(a.ficha)) || [''];
  ok(/src="\.\.\/js\/solo-docente\.js\?v=\d+"/.test(guionFicha[0]), 'y lleva el candado: sin cuenta no se abre', guionFicha[0]);
  ok(!/N\.º-Lista|Hoja del Docente|Juega la misión/.test(textoFicha) && /Abra la misión en su teléfono/.test(textoFicha), 'no pide número de lista ni habla de «la hoja del docente»: es de quien estudia');
  ok(/Fuentes pendientes/.test(textoFicha) && /Tabla de Ponderación de Méritos/.test(textoFicha) && /Acuerdo Ejecutivo 0760-SE-99/.test(textoFicha) && /Decreto 136-97/.test(textoFicha), 'dice sus dos normas y sus fuentes pendientes');
  const renglones = (ficha.match(/<div class="renglones">/g) || []).length;
  ok(renglones >= 1 && /Taller: mi expediente para el concurso/.test(textoFicha) && /Taller: mi calendario del concurso/.test(textoFicha) && /Mi camino al 100 %/.test(textoFicha), 'trae el taller del expediente, el del calendario y la tabla del camino al 100 %');
  ok(/id="tarea-expediente"/.test(pagina) && /id="tarea-calendario"/.test(pagina), 'que son las dos tareas de la pestaña Tareas');

  return filas;
}

/* ── leer lo de verdad ───────────────────────────────────────── */
function deVerdad() {
  const publicos = {};
  PUBLICOS.filter(existe).forEach(p => { publicos[p] = lee(p); });
  fs.readdirSync(path.join(RAIZ, 'js/data')).filter(f => f.endsWith('.js')).forEach(f => { publicos['js/data/' + f] = lee('js/data/' + f); });
  return {
    pagina: lee(PAGINA),
    contenido: lee(CARPETA + '/js/contenido.js'),
    propio: lee(CARPETA + '/js/d01-concurso-propio.js'),
    ficha: lee(FICHA),
    catalogo: lee('js/data/misiones.js'),
    maestro: lee(CATALOGO_MAESTRO),
    publicos,
    hayPdf: { Reglamento: existe(PDF.Reglamento), Estatuto: existe(PDF.Estatuto) },
    hay0707: fs.readdirSync(path.join(RAIZ, '_dev/leyes')).some(f => /0707/.test(f)),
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
const ENSAYOS = [
  ['la misión entra al catálogo del alumno', /no está en el catálogo del alumno/, a => { a.catalogo = cambia(a.catalogo, 'const MISSIONS = [', "const MISSIONS = [\n  { id: 9999, title: 'El concurso de Directiva Docente', url: 'misiones/directiva-d01-concurso/d01-concurso.html' },"); }],
  ['una ruta la toma como etapa', /ni en ninguna otra ruta/, a => { a.catalogo = cambia(a.catalogo, /const RUTAS = (\{|\[)/, m => m + (m.endsWith('{') ? " directiva: { nombre: 'Directiva' }," : " { id: 'directiva' },")); }],
  ['la portada la enlaza a la vista del alumno', /que abre el alumno o la familia/, a => { a.publicos['index.html'] += '<a href="misiones/directiva-d01-concurso/d01-concurso.html">D01</a>'; }],
  ['el índice público de fichas lista su ficha', /que abre el alumno o la familia/, a => { a.publicos['fichas/index.html'] += '<a href="ficha-directiva-d01-concurso.html">D01</a>'; }],
  ['el área cambia de nombre', /área «directiva»/, a => { a.maestro = cambia(a.maestro, "titulo: 'Concurso de Directiva Docente'", "titulo: 'Concursos'"); }],
  ['la misión se cuelga también de otra área', /solo desde ella/, a => { a.maestro = cambia(a.maestro, "url: 'misiones/docente-estatuto-derechos/estatuto-derechos.html'", "url: 'misiones/directiva-d01-concurso/d01-concurso.html'"); }],
  ['el tema pierde su número', /se llama «D01/, a => { a.maestro = cambia(a.maestro, "t: 'D01 · Cómo es", "t: 'Cómo es"); }],
  ['la página pierde el candado', /lleva el candado, el primero/, a => { a.pagina = cambia(a.pagina, /<script src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }],
  ['el candado se deja para después', /lleva el candado, el primero/, a => { a.pagina = cambia(a.pagina, /<script src="(\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+)">/, '<script defer src="$1">'); }],
  ['la página deja que la listen los buscadores', /no la listen/, a => { a.pagina = cambia(a.pagina, '<meta name="robots" content="noindex">', ''); }],
  ['la página carga el registro del alumno', /registro de avance del alumno/, a => { a.pagina = cambia(a.pagina, '</body>', '<script src="../../js/metas-registro.js?v=1"></script></body>'); }],
  ['se le pone un botón de WhatsApp', /WhatsApp/, a => { a.pagina = cambia(a.pagina, '</main>', '<a href="https://wa.me/?text=mision">Compartir</a></main>'); }],
  ['falta el PDF del Reglamento', /los dos PDF/, a => { a.hayPdf.Reglamento = false; }],
  ['Recursos se queda sin la lista del Estatuto', /Recursos lista los artículos/, a => { a.pagina = cambia(a.pagina, 'id="normas-estatuto"', 'id="otra-lista"'); }],
  ['Recursos declara un artículo que nadie leyó', /de los que se leyeron/, a => { a.pagina = cambia(a.pagina, '<strong>Arts. 102 y 103:</strong>', '<strong>Arts. 102 a 105:</strong>'); }],
  ['una pregunta del examen se queda sin norma', /dice su norma y su artículo/, a => { a.contenido = cambia(a.contenido, "k:'tf-ad-honorem',tema:'clases',norma:'Reglamento, art. 60'", "k:'tf-ad-honorem',tema:'clases',norma:''"); }],
  ['una pregunta del diagnóstico cita «la ley» sin artículo', /dice su norma y su artículo/, a => { a.contenido = cambia(a.contenido, /(k:'dg-j-02'[^\n]*?norma:')Reglamento, art\. 66'/, "$1el Reglamento'"); }],
  ['un caso del laboratorio se queda sin norma', /dice su norma y su artículo/, a => { a.contenido = cambia(a.contenido, "norma:'Reglamento, arts. 60, 66 y 88'", "norma:'la ley'"); }],
  ['una pregunta cita un artículo que nadie leyó', /ningún dato cita un artículo/, a => { a.contenido = cambia(a.contenido, "k:'tf-ad-honorem',tema:'clases',norma:'Reglamento, art. 60'", "k:'tf-ad-honorem',tema:'clases',norma:'Reglamento, art. 150'"); }],
  ['una pregunta cita un artículo leído que Recursos no lista', /ningún dato cita un artículo/, a => { a.contenido = cambia(a.contenido, "k:'tf-ad-honorem',tema:'clases',norma:'Reglamento, art. 60'", "k:'tf-ad-honorem',tema:'clases',norma:'Reglamento, art. 216'"); }],
  ['la guía cita un artículo que no está en la lista', /ni la guía ni el camino/, a => { a.pagina = cambia(a.pagina, '(Reglamento, art. 67)', '(Reglamento, art. 167)'); }],
  ['la ficha cita un artículo que no está en la lista', /^ni la ficha/, a => { a.ficha = cambia(a.ficha, '(Reglamento, art. 67)', '(Reglamento, art. 167)'); }],
  ['una tarjeta de la guía afirma sin citar', /al menos un artículo/, a => { a.pagina = cambia(a.pagina, /(<h2>[^<]*Después de ganar<\/h2>[\s\S]*?)(<h2>)/, (m, x, y) => x.replace(/(Reglamento|Estatuto), art/g, '$1 art') + y); }],
  ['se borra la lista de fuentes pendientes', /lista de fuentes pendientes/, a => { a.pagina = cambia(a.pagina, 'id="docente-pendientes"', 'id="pendientes"'); }],
  ['la lista de pendientes olvida la tabla de méritos', /lista de fuentes pendientes/, a => { a.pagina = cambia(a.pagina, '<strong>Tabla de Ponderación de Méritos</strong> (Reglamento, art. 81)', '<strong>La tabla</strong> (Reglamento, art. 81)'); }],
  ['se borran las erratas', /las erratas del texto/, a => { a.pagina = cambia(a.pagina, 'id="docente-erratas"', 'id="erratas"'); }],
  ['la guía cita el Acuerdo 0707 como fuente', /no se cita: solo se nombra/, a => { a.pagina = cambia(a.pagina, '<h2>👥 Quién hace el concurso</h2>', '<h2>👥 Quién hace el concurso</h2><p>Según el Acuerdo 0707-SE-2022, las juntas se integran así.</p>'); }],
  ['una pregunta cita el Acuerdo 0707', /no se cita: solo se nombra|nada de eso se pregunta/, a => { a.contenido = cambia(a.contenido, "{q:'Las pruebas de conocimiento de un concurso pueden ser estandarizadas.'", "{q:'Según el Acuerdo 0707-SE-2022, las pruebas de conocimiento de un concurso pueden ser estandarizadas.'"); }],
  ['la ficha da el Acuerdo 0707 por bueno', /todavía no lo tenemos/, a => { a.ficha = cambia(a.ficha, 'que todavía no tenemos', 'que rige hoy'); }],
  ['el lector electrónico se afirma como hecho', /dato de prensa/, a => { a.pagina = cambia(a.pagina, 'que en el concurso se use un lector electrónico es un dato de prensa, no de una norma', 'en el concurso se usa un lector electrónico'); }],
  ['se anuncia una fecha para 2027', /2027 solo aparece/, a => { a.pagina = cambia(a.pagina, '<h2>📅 Dos clases de concurso</h2>', '<h2>📅 Dos clases de concurso</h2><p>El examen de 2027 será el 23 de enero y dura tres horas, según se sabe ya desde hace varias semanas en todos los centros del país y en las departamentales.</p>'); }],
  ['la guía deja de decir que no hay temario oficial', /no hay temario oficial/, a => { a.pagina = cambia(a.pagina, /No hay temario oficial/g, 'El temario'); }],
  ['se pregunta por el temario', /nada de eso se pregunta/, a => { a.contenido = cambia(a.contenido, "{q:'Las pruebas de conocimiento de un concurso pueden ser estandarizadas.'", "{q:'El temario del concurso trae doce temas.'"); }],
  ['se le inventa un puntaje a la tabla de méritos', /no se le inventa ningún puntaje/, a => { a.pagina = cambia(a.pagina, '<h2>🧩 Qué comprende el concurso</h2>', '<h2>🧩 Qué comprende el concurso</h2><p>La tabla da 5 puntos por cada título.</p>'); }],
  ['al diagnóstico se le quita una pregunta', /son 40 preguntas|diez por tema/, a => { a.contenido = cambia(a.contenido, /\n  \{k:'dg-j-02'[^\n]*\n/, '\n'); }],
  ['dos preguntas del diagnóstico comparten clave', /cada una con su clave/, a => { a.contenido = cambia(a.contenido, "{k:'dg-j-02'", "{k:'dg-j-01'"); }],
  ['una pregunta del diagnóstico cambia de tema', /diez por tema/, a => { a.contenido = cambia(a.contenido, "{k:'dg-j-02',tema:'juntas'", "{k:'dg-j-02',tema:'clases'"); }],
  ['un tema del diagnóstico se queda sin completar', /mixtas/, a => { a.contenido = cambia(a.contenido, /(k:'dg-j-\d\d',tema:'juntas',tipo:)'comp'/g, "$1'otro'"); }],
  ['la correcta del diagnóstico cae casi siempre en la «a»', /la correcta repartida/, a => { a.contenido = cambia(a.contenido, /(k:'dg-[a-z]-\d\d',tema:'\w+',tipo:'sel',[^\n]*?\],a:)[123]/g, '$10'); }],
  ['el verdadero o falso del diagnóstico sale todo verdadero', /ni casi todo verdadero/, a => { a.contenido = cambia(a.contenido, /(k:'dg-[a-z]-\d\d',tema:'\w+',tipo:'vf',[^\n]*?,a:)false/g, '$1true'); }],
  ['un completar del diagnóstico no acepta su respuesta', /acepta su propia respuesta/, a => { a.contenido = cambia(a.contenido, "a:'Selección',acc:['selección','seleccion']", "a:'Selección',acc:['elección']"); }],
  ['el diagnóstico copia una pregunta del examen', /ninguna es una pregunta del examen/, a => { a.contenido = cambia(a.contenido, "q:'El reclutamiento docente se realiza mediante concursos.'", "q:'Las pruebas de conocimiento de un concurso pueden ser estandarizadas.'"); }],
  ['un tema manda a una tarjeta que la guía no tiene', /cada tema manda a una tarjeta/, a => { a.contenido = cambia(a.contenido, "seccion:'Guía (Aprende): La adjudicación'", "seccion:'Guía (Aprende): Cómo se reparte'"); }],
  ['la página pierde el sitio del resultado del diagnóstico', /el sitio del resultado/, a => { a.pagina = cambia(a.pagina, 'id="diagResultado"', 'id="otro"'); }],
  ['el guion deja de ofrecer dónde estudiar', /califica por tema/, a => { a.propio = cambia(a.propio, /ddBotonEstudiar\(/g, 'ddOtro('); }],
  ['al laboratorio le quedan dos casos', /ocho casos o más/, a => { a.contenido = cambia(a.contenido, /(const laboratorioDirector=\{[\s\S]*?casos:\[)([\s\S]*)(\]\s*\};?\s*)$/, (m, x, y, z) => x + y.split(/\n    \{k:'lab-/).slice(0, 3).join("\n    {k:'lab-").replace(/,\s*$/, '') + z); }],
  ['un caso pregunta un dato de memoria', /no pide un dato de memoria/, a => { a.contenido = cambia(a.contenido, "pregunta:'¿Qué hace usted?'", "pregunta:'¿Qué artículo lo dice?'"); }],
  ['un caso tiene dos decisiones correctas', /una sola correcta/, a => { a.contenido = cambia(a.contenido, "{t:'Pido el nombramiento por el tiempo que llevo en el cargo.',ok:false", "{t:'Pido el nombramiento por el tiempo que llevo en el cargo.',ok:true"); }],
  ['una decisión se queda sin su razón', /cada una con su razón/, a => { a.contenido = cambia(a.contenido, "porque:'El puesto se obtiene por concurso. Los dos años le dan experiencia, pero no el derecho al nombramiento.'", "porque:''"); }],
  ['la página pierde el sitio del laboratorio', /el guion lo registra/, a => { a.pagina = cambia(a.pagina, 'id="labDirector"', 'id="otro"'); }],
  ['el guion pinta como HTML', /no pinta nada como HTML/, a => { a.propio += '\nfunction ddMal(x){document.getElementById("labDirector").innerHTML = x;}'; }],
  ['el guion echa suertes', /ni echa suertes/, a => { a.propio += '\nfunction ddAzar(){return Math.random();}'; }],
  ['el examen pierde una pregunta', /sus 80 preguntas/, a => { a.contenido = cambia(a.contenido, /\n  \{q:'Un docente dirigió un centro tres años[^\n]*\n/, '\n'); }],
  ['una pregunta del examen se queda sin tema', /de qué tema es/, a => { a.contenido = cambia(a.contenido, "k:'tf-ad-honorem',tema:'clases'", "k:'tf-ad-honorem',tema:'otro'"); }],
  ['una pregunta vieja manda a una tarjeta que no existe', /dónde se estudia/, a => { a.contenido = cambia(a.contenido, "estudia:'Guía (Aprende): Los resultados'", "estudia:'Guía (Aprende): Las notas'"); }],
  ['una pregunta nueva manda a una tarjeta que no existe', /dónde se estudia/, a => { a.contenido = cambia(a.contenido, /fuente:'Guía \(Aprende\): [^']+'/, "fuente:'Guía (Aprende): Otra tarjeta'"); }],
  ['el panel de «qué falta» nace a la vista', /nacen escondidos/, a => { a.pagina = cambia(a.pagina, /(id="faltaPanel"[^>]*?)\s+hidden/, '$1'); }],
  ['el guion deja de pintar el panel al calificar', /los pinta al calificar/, a => { a.propio = cambia(a.propio, "despues('gradeEval',ddPintaFalta)", "despues('otra',ddPintaFalta)"); }],
  ['el panel solo dice si se pasó el 75 %', /habla del 100 %/, a => { a.propio = cambia(a.propio, /(function ddPintaFalta\(\)\{[\s\S]*?\n\})/, m => m.replace(/100/g, 'cien')); }],
  ['la prueba crítica pierde el banco de efectos', /seis bancos/, a => { a.contenido = cambia(a.contenido, 'const critEffectBank=[', 'const critEffectBank=[];const critOtro=['); }],
  ['al camino se le cae un paso', /son diez pasos/, a => { a.pagina = cambia(a.pagina, /(id="camino-concurso"[\s\S]*?)<li\b[\s\S]*?<\/li>/, '$1'); }],
  ['un paso del camino se queda sin artículo', /cada paso lleva su artículo/, a => { a.pagina = cambia(a.pagina, /(id="camino-concurso"[\s\S]*?)<span class="norma">[^<]*<\/span>/, '$1'); }],
  ['se cuela un guion largo en la guía', /ni un guion largo/, a => { a.pagina = cambia(a.pagina, '<h2>📢 Los resultados</h2>', '<h2>📢 Los resultados</h2><p>La junta publica — y pronto — los resultados.</p>'); }],
  ['se cuela un guion largo en un dato', /ni un guion largo/, a => { a.contenido = cambia(a.contenido, "{q:'Las pruebas de conocimiento de un concurso pueden ser estandarizadas.'", "{q:'Las pruebas de conocimiento – todas – pueden ser estandarizadas.'"); }],
  ['la guía le habla de tú', /se le habla de usted/, a => { a.pagina = cambia(a.pagina, '<h2>📢 Los resultados</h2>', '<h2>📢 Los resultados</h2><p>Si tienes dudas, revisa tu nota.</p>'); }],
  ['un aviso del guion le habla de tú', /se le habla de usted/, a => { a.propio += "\nconst ddAvisoMal='Te falta contestar una pregunta.';"; }],
  ['la ficha le habla de tú', /se le habla de usted/, a => { a.ficha = cambia(a.ficha, 'I. Complete los espacios', 'I. Completa los espacios'); }],
  ['la ficha llama distinto a la misión', /llaman igual a la misión/, a => { a.ficha = cambia(a.ficha, /Misión El concurso de Directiva Docente/g, 'Misión El concurso'); }],
  ['la misión deja de enlazar su ficha', /enlaza su ficha/, a => { a.pagina = cambia(a.pagina, /\.\.\/\.\.\/fichas\/ficha-directiva-d01-concurso\.html/g, '../../fichas/index.html'); }],
  ['falta el QR', /el QR existe/, a => { a.hayQr = false; }],
  ['la ficha pierde el candado', /sin cuenta no se abre/, a => { a.ficha = cambia(a.ficha, /<script src="\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }],
  ['la ficha se arma como la de un alumno', /no pide número de lista/, a => { a.ficha = cambia(a.ficha, '<span>Fecha:</span>', '<span>N.º-Lista:</span>'); }],
  ['la ficha calla sus fuentes pendientes', /sus fuentes pendientes/, a => { a.ficha = cambia(a.ficha, /Fuentes pendientes/g, 'Notas'); }],
  ['la ficha pierde el taller del calendario', /taller del expediente/, a => { a.ficha = cambia(a.ficha, 'Taller: mi calendario del concurso', 'Fechas'); }],
  ['se quita la tarea del expediente', /las dos tareas/, a => { a.pagina = cambia(a.pagina, 'id="tarea-expediente"', 'id="tarea-otra"'); }]
];

/* ── a correr ────────────────────────────────────────────────── */
const real = deVerdad();
const filas = revisa(real);
let fallos = 0;
console.log('\n════════ DIRECTIVA DOCENTE · D01 · EL CONCURSO ════════');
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
console.log('\n✅ TODO EN VERDE: la misión es solo del maestro, cada dato lleva su norma y su artículo, lo pendiente se dice pendiente, y el diagnóstico, el laboratorio y el panel del 100 % cumplen lo pedido.\n');
