#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Directiva Docente D04 «Ley Fundamental de Educación,
   su Reglamento General y el Reglamento de Centros Educativos»,
   abierta y tocada
   ------------------------------------------------------------
   verifica-directiva-d04 lee los archivos. Esta abre la misión en un
   teléfono de 360 px y la recorre con el dedo, porque lo que más se
   rompe de una misión no se ve leyendo: una pestaña que no abre, un
   botón que no responde, un aviso que solo cambia de color, una tabla
   que se sale de la pantalla, un panel que no aparece.

   1. ABRE SIN TROPIEZOS, y solo con cuenta: sin ella, la misión y su
      ficha se tapan y dicen dónde entrar. Con ella, ni un error de
      guion, ni de consola, ni un archivo que no llegue.
   2. SE LLEGA DESDE «MISIONES DEL MAESTRO», por el área «Concurso de
      Directiva Docente», después de D01, de D08, de la Guía del PEC de
      2008, de D14, de D03 y de D09, y el alumno no la encuentra en la
      portada.
   3. LAS DIECISÉIS PESTAÑAS ABREN CON EL DEDO, y cada actividad se pinta
      con lo de esta misión: las tarjetas, el quiz, clasifica,
      identifica, completar, los widgets, el reto, la sopa y las tareas.
      Clasifica y la sopa se resuelven tocando, sin arrastrar.
   4. ⚠️ EL LABORATORIO SE RESUELVE ENTERO, CASO POR CASO: es aplicar las
      tres normas en un centro inventado, y lo dice; cada caso se
      resuelve con un artículo. Con cada decisión equivocada sale un ✗
      que dice por qué y NO regala ni la decisión correcta ni el
      artículo; con la correcta, un ✓ con su razón, su norma, su
      artículo.
   5. ⚠️ EL DIAGNÓSTICO DICE POR TEMA QUÉ FALTA. Sin contestar nada no
      regala la estrella y dice cuántas quedaron; con todo bien da 40 de
      40; con tres fallos de un mismo tema, ese tema los lista con su
      artículo y manda a la tarjeta de Aprende. Acepta la respuesta en
      mayúsculas. Al volver, recuerda el último resultado.
   6. ⚠️ LA EVALUACIÓN: se elige la forma con el dedo, hay 50, cada una
      trae 20 preguntas (5 por sección) y cada pregunta dice su norma
      y su artículo. AL CALIFICAR SE DICE QUÉ FALTA PARA EL
      100 %, sin nombrar un listón de aprobado, e «Ir a estudiarlo»
      lleva a la tarjeta de Aprende.
   7. LA PRUEBA DE PENSAMIENTO CRÍTICO va aparte y dice qué secciones no
      llegaron a 20.
   8. SE TOCA Y CABE: lo que se toca mide 44 px o más y nada se sale a
      lo ancho; las tablas se deslizan dentro de su caja, y la que no
      cabe lo avisa con palabras (la que cabe, no). La sopa cabe.
   9. ⚠️ LO QUE SE LEE: ni guiones largos, ni tuteo, ni restos de D09,
      tampoco en lo que pinta el motor compartido, que habla de tú y esta
      misión corrige al vuelo: el quiz dice «Seleccione una respuesta.»,
      los grupos de formas se leen «1 a 10», la prueba crítica dice
      «Corrija el error» y las dos hojas impresas salen de usted.
      El artículo 7 del Reglamento de Centros se lee completo, con su
      coma y con «Fronterizos» y «Especialidades» sin punto y coma. La
      Ley escribe «La Dirección del centro educativo»: NINGUNA oración
      de Aprende, de las tablas ni de Recursos habla de «el director» si
      no es entre comillas. La gratuidad se lee con sus dos frases, el
      artículo 16 con «omitan», el consejo con sus tres formas, y al
      Consejo de Maestros no se le inventa una organización. No se usa
      ningún manual del SACE.
  10. RECURSOS Y LA FICHA: Recursos enlaza la ficha y trae las tres
      fuentes con sus páginas, los detalles del impreso y las fuentes
      pendientes; la ficha abre con sus hojas y su QR. Ni la misión ni
      la ficha enlazan la carpeta de fuentes, que no se publica.

   Lo que es de la ficha se cuenta aparte al final: una ficha que
   todavía no se ha armado no debe confundirse con una misión rota.

   AL FINAL SE ENSAYA, Y EN EL NAVEGADOR DE VERDAD: se intercepta un
   archivo de la misión, se le rompe una regla y se vuelve a recorrer la
   parte que la vigila. Si esa parte no se pone roja, la sonda falla.

   Uso:  node _dev/servidor-estatico.js   (en otra terminal)
         node _dev/verifica-directiva-d04-navegador.js
   ============================================================ */
'use strict';

const { abrir, SIN_SW } = require('./lib-navegador');

const BASE = process.env.METAS_BASE || process.env.BASE || 'http://localhost:8123';
const SLUG = 'directiva-d04-ley-fundamental';
const RUTA_MISION = '/misiones/' + SLUG + '/d04-ley-fundamental.html';
const URL_MISION = BASE + RUTA_MISION;
const RUTA_FICHA = '/fichas/ficha-' + SLUG + '.html';
const URL_FICHA = BASE + RUTA_FICHA;
const TITULO = 'Ley Fundamental de Educación, su Reglamento General y el Reglamento de Centros Educativos';
/* El título de la misión D09, que esta misión enlaza: lleva la palabra
   «director» y no es una afirmación de esta. */
const TITULO_D09 = 'Funciones y competencias del director; documentación y archivo escolar';
const TITULO_AREA = 'D04 · ' + TITULO;

/* Cómo cita la misión: primero la norma («Ley», «Reglamento General» o
   «Reglamento de Centros»), después lo que cita (un artículo con su inciso
   o su numeral, o el encabezado). Las fuentes son tres y el mismo número
   de artículo dice cosas distintas en cada una: por eso la norma va
   siempre. Una pregunta puede llevar varias citas, separadas por punto y
   coma. La página queda en Recursos: si una cita la vuelve a traer, no
   pasa. */
const LISTA = '\\d+(?:(?:, | y | a )\\d+)*';
const INCISOS = '[a-i]\\)(?:(?:, | y | a )[a-i]\\))*';
const PIEZA = '(?:encabezado|arts?\\. ' + LISTA + '(?:, incisos? ' + INCISOS + '|, numeral(?:es)? ' + LISTA + ')?)';
const UNA_CITA = '(?:Ley|Reglamento General|Reglamento de Centros), ' + PIEZA + '(?:(?:, y | y |, )' + PIEZA + ')*(?!\\d)(?![^;]*págs?\\. \\d)';
const UNA_NORMA = UNA_CITA + '(?:; ' + UNA_CITA + ')*';
const NORMA = new RegExp(UNA_NORMA);
const NORMA_AL_EMPEZAR = new RegExp('^' + UNA_NORMA);
/* Cómo dice la pantalla dónde se estudia: el dato guarda «Guía (Aprende):
   <tarjeta>» (así lo exigen las sondas de todas las misiones) y la pantalla
   lo llama «la sección Aprende», que es el nombre de la pestaña. */
const dondeSeLee = d => String(d || '').replace('Guía (Aprende): ', 'la sección Aprende, tarjeta «') + '»';
const tarjetaDe = d => String(d || '').replace(/^Guía \(Aprende\):\s*/, '');
const TELEFONO = { ...SIN_SW, viewport: { width: 360, height: 760 }, hasTouch: true };
const TABLETA = { ...SIN_SW, viewport: { width: 768, height: 1024 }, hasTouch: true };

/* El tuteo, con la misma vara que la sonda rápida de D04: a quien se
   prepara para dirigir se le habla de usted. */
const TUTEO = /(?<![\p{L}\p{N}])(tú|tu|tus|ti|te|contigo|tienes|puedes|debes|quieres|sabes|haz|has|eres|estás|vas|elige|pulsa|ganaste|lograste|obtuviste|fíjate)(?![\p{L}\p{N}])/iu;
const TUTEO_ORDEN = /\b(Completa (?:la|las|los|el)|Escribe (?:en|tu|la|el)|Rellena (?:el|la))\b/;
/* El motor compartido se escribió para el alumno y le habla de tú. Esta
   misión corrige esas frases al vuelo (js/d04-ley-fundamental-propio.js,
   «DE USTED»), así que aquí se buscan tal como el motor las escribe: son
   órdenes («Selecciona», «Revisa», «Busca:») que la lista de arriba no ve
   porque en otra frase serían un verbo en tercera persona. */
const TUTEO_MOTOR = /\b(Busca:|Selecciona una|Revisa (?:la|bien|el|las)|Elige (?:la|y)|Copia (?:y|las)|Genera una|Activa las|intenta de nuevo|anota tu|corrígelos|Sigue (?:practicando|completando)|Encontraste|Vas bien|Repasa y|responde (?:en|cada)|presiona|Corrige el error|Escribe (?:el efecto|la causa)|[Pp]rimero toca|(?<!se )usa la hoja)/;
const tutea = t => TUTEO.test(t) || TUTEO_ORDEN.test(t) || TUTEO_MOTOR.test(t);
/* Lo que D09 decía y aquí no pinta nada: la misión nació copiando su
   página, y un resto suyo en pantalla sería enseñar otro tema. */
const RESTO_AJENO = /Río de Letras|Cerro Azul|Escalaf[óo]n|destituci|permuta|Valle de Luz|libros de registro|Sistema Nacional de Información Educativa|trece incisos|Plan Educativo de Centro/i;
/* «director», fuera del título de la misión D09 y fuera de unas comillas: ahí
   ya no se cita lo que el impreso NO dice, se afirma. Los Directores y las
   Direcciones Departamental, Municipal y Distrital no cuentan. */
const DIRECTOR = /(?<![\p{L}])director(?:a|es|as)?(?![\p{L}])/iu;
const OTRAS_DIRECCIONES = /Direc(?:tor|tora|tores|ción|ciones) (?:Departamental|Municipal|Distrital)(?:es)?/g;
const SIGLA_AJENA = /(?<![\p{L}])(?:SACE|SIEE|USINIEH|SIPLIE)(?![\p{L}])/;
/* Lo que el impreso dice, copiado de la imagen de la página. */
const COMA_DEL_7 = 'Los Centros educativos, se clasifican:';
const PROHIBE = 'Queda prohibida cualquier exigencia de contribuciones económicas o en especie por parte de los docentes o autoridades educativas.';
const NO_EXCLUYE = 'La condición de centro oficial no excluye las aportaciones financieras provenientes de las municipalidades, padres de familia, instituciones y comunidad educativa en general.';
const OMITAN = 'omitan cumplir con esta disposición incurren, en responsabilidad administrativa y civil';
/* La frase de Aprende a la que los ensayos le cuelgan lo que no debe estar. */
const FRASE = 'La misión no añade ni quita esos signos.';
/* Los datos que la misión pinta. Se leen todos, no solo lo que hay en
   pantalla al abrir: un caso o una tarjeta que sale en el tercer toque
   también es pantalla. */
const DATOS_DE_LA_MISION = ['TEXTOS', 'ACHIEVEMENTS', 'lvls', 'fcData', 'qzData', 'classGroups', 'idData', 'cmpData', 'ordenaData', 'describeData', 'emparejaData', 'situacionData', 'retoPairs',
  'identifyTaskDB', 'classifyTaskDB', 'completeTaskDB', 'explainQuestions', 'evalTFBank', 'evalMCBank', 'evalCPBank', 'evalPRBank', 'evalTFBankNuevo', 'evalMCBankNuevo', 'evalCPBankNuevo', 'evalPRBankNuevo',
  'critTextos', 'critCaseBank', 'critCaseQuestions', 'critCaseGuides', 'critErrorBank', 'critDecisionBank', 'critDecisionGuide', 'critCompareBank', 'critCauseBank', 'critEffectBank',
  'temasDirectiva', 'diagnosticoBanco', 'laboratorioDirector'];
const PESTANAS = ['s-diagnostico', 's-aprende', 's-estructura', 's-lab', 's-flash', 's-quiz', 's-clasifica', 's-identifica', 's-completa', 's-widgets', 's-reto', 's-sopa', 's-tareas', 's-evaluacion', 's-afianza', 's-recursos'];

/* Una corrida junta sus filas; el ensayo las lee para saber qué se puso
   rojo. `deFicha` marca lo que depende de la ficha imprimible, que se
   cuenta aparte. */
function libreta() {
  const filas = [];
  const ok = (bien, txt, extra, deFicha) => filas.push({ bien: !!bien, txt, extra, deFicha: !!deFicha });
  return { filas, ok };
}
/* Tres maneras de tropezar: un guion que revienta, un archivo que no
   llega y un error escrito en la consola. El icono de la pestaña
   (favicon.ico) no es de la misión y el servidor de pruebas no lo tiene. */
function vigila(page, errores, de) {
  page.on('pageerror', e => errores.push((de || '') + 'error de guion: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && r.url().indexOf(BASE) === 0 && !/favicon\.ico$/.test(r.url())) errores.push((de || '') + r.status() + ' ' + r.url().slice(BASE.length)); });
  page.on('console', m => { if (m.type() === 'error' && !/favicon\.ico/.test((m.location() || {}).url || '') && !/Failed to load resource/.test(m.text())) errores.push((de || '') + 'consola: ' + m.text().slice(0, 120)); });
}
const quitaAviso = page => page.evaluate(() => { const a = document.getElementById('metasIdModal'); if (a) a.remove(); });

async function abreMision(contexto, errores) {
  const page = await contexto.newPage();
  if (errores) vigila(page, errores);
  await page.goto(URL_MISION, { waitUntil: 'load' });
  await page.waitForFunction(() => typeof go === 'function' && typeof laboratorioDirector === 'object' && document.querySelectorAll('#labDirector .dd-op').length > 0, null, { timeout: 15000 });
  await quitaAviso(page);
  return page;
}
const estrella = (page, id) => page.evaluate(s => { const b = document.querySelector('[data-s="' + s + '"]'); return !!b && b.classList.contains('done'); }, id);
const ve = async (page, id) => { await page.evaluate(s => go(s), id); await page.waitForSelector('#' + id + '.active'); await quitaAviso(page); };
/* Un toque que no espera medio minuto si el botón no está: en un ensayo
   el botón puede haber desaparecido a propósito. */
const toca = (loc) => loc.tap({ timeout: 5000 });
/* Lo que se toca y mide menos de 44 px, dentro de un trozo de la página. */
const chicos = (page, sel) => page.evaluate(s => [...document.querySelectorAll(s)].filter(e => e.offsetParent !== null && !e.disabled)
  .filter(e => e.offsetHeight < 44).map(e => (e.className || e.tagName) + ' ' + e.offsetHeight + 'px «' + (e.innerText || e.value || '').slice(0, 24) + '»'), sel);

/* Lo que se sale a lo ancho. No basta el ancho del documento: el cuerpo
   recorta lo que sobra (overflow-x:hidden) y entonces el texto se pierde sin
   que aparezca barra. Se mira cada caja: la que pasa del borde derecho y la
   que recorta su propio contenido. Lo que va dentro de una caja con barra
   propia (una tabla ancha que se desliza) no cuenta. */
const fuera = (page, sel) => page.evaluate(s => {
  const conBarra = e => { for (let p = e; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
  const mal = [];
  if (document.documentElement.scrollWidth > innerWidth + 1) mal.push('documento ' + document.documentElement.scrollWidth);
  for (const raiz of document.querySelectorAll(s)) for (const e of raiz.querySelectorAll('*')) {
    if (!e.offsetParent || conBarra(e)) continue;
    const r = e.getBoundingClientRect(), nombre = e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : '');
    if (r.width && r.right > innerWidth + 1) mal.push(nombre + ' llega a ' + Math.round(r.right));
    else if (e.clientWidth && e.scrollWidth > e.clientWidth + 1 && /hidden|clip/.test(getComputedStyle(e).overflowX)) mal.push(nombre + ' recorta ' + (e.scrollWidth - e.clientWidth) + ' px');
  }
  return mal.slice(0, 6);
}, sel);

/* «Ir a estudiarlo» no cumple con abrir la pestaña Aprende, que mide
   decenas de pantallas: tiene que dejar a quien estudia EN la tarjeta. El
   guion le pone el foco al título de la tarjeta y lo trae a la vista; eso
   es lo que se espera aquí. */
async function llegoA(page, titulo) {
  if (!titulo) return false;
  try {
    await page.waitForFunction(t => {
      const h = document.activeElement;
      if (!h || h.tagName !== 'H2' || h.textContent.indexOf(t) < 0 || !h.closest('#s-aprende.active')) return false;
      const r = h.getBoundingClientRect();
      return r.top > -10 && r.top < innerHeight;
    }, titulo, { timeout: 5000 });
    return true;
  } catch (_) { return false; }
}

/* ── 1 · abre, y solo con cuenta ─────────────────────────────── */
async function parteAbre(nav, L) {
  const errores = [];
  const contexto = await nav.newContext(TELEFONO);
  const page = await abreMision(contexto, errores);
  await page.waitForTimeout(500); // lo que carga tarde también cuenta
  L.ok((await page.title()).includes(TITULO) && await page.evaluate(t => TEXTOS.titulo === t, TITULO), 'la página es la de la misión');
  L.ok(await page.evaluate(() => !document.getElementById('solo-docente-aviso') && document.querySelector('main').offsetHeight > 0), 'con cuenta de maestro se ve entera');
  const cabeza = await page.evaluate(() => ({
    robots: (document.querySelector('meta[name="robots"]') || {}).content || '', vista: (document.querySelector('meta[name="viewport"]') || {}).content || '',
    registro: [...document.scripts].some(s => /metas-registro/.test(s.src)), candadoPrimero: /solo-docente\.js/.test((document.head.querySelector('script[src]') || {}).src || ''),
    insignia: (document.querySelector('.badge') || {}).innerText || ''
  }));
  L.ok(/noindex/.test(cabeza.robots) && !cabeza.registro && cabeza.candadoPrimero, 'no se ofrece a los buscadores, no carga el registro del alumno y el candado es el primer guion de la cabecera', cabeza);
  L.ok(!/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\D|$)/.test(cabeza.vista), 'se puede ampliar con los dedos', cabeza.vista);
  L.ok(/Misiones del maestro · Concurso de Directiva Docente · D04/.test(cabeza.insignia), 'la insignia dice que es una Misión del maestro, del concurso, y que es D04', cabeza.insignia);
  L.ok(!errores.length, 'abre sin errores de guion ni de consola, y sin archivos que no lleguen', errores.slice(0, 5));
  await contexto.close();
}
async function parteCandado(nav, L) {
  const sin = await nav.sinMaestro(TELEFONO);
  for (const [nombre, url, cuerpo, deFicha] of [['la misión', URL_MISION, '#main-content', false], ['la ficha', URL_FICHA, '.doc', true]]) {
    const p = await sin.newPage();
    await p.goto(url, { waitUntil: 'load' });
    const e = await p.evaluate(sel => {
      const aviso = document.getElementById('solo-docente-aviso'), c = document.querySelector(sel), a = aviso && aviso.querySelector('a');
      return { aviso: !!aviso && aviso.offsetHeight > 0, tapada: !c || c.offsetHeight === 0, texto: aviso ? aviso.innerText.slice(0, 120) : '', boton: a ? a.offsetHeight : 0 };
    }, cuerpo);
    L.ok(e.aviso && e.tapada && /maestro/i.test(e.texto) && e.boton >= 44, 'sin cuenta, ' + nombre + ' se tapa y dice dónde entrar', e, deFicha);
    await p.close();
  }
  await sin.close();
}

/* ── 2 · se llega desde las Misiones del maestro ─────────────── */
async function partePortada(nav, L) {
  const con = await nav.sinMaestro(TELEFONO);
  await con.addInitScript(() => { try { localStorage.setItem('METAS_DOCENTE_V1', JSON.stringify({ codigo: 'SONDA' })); } catch (_) {} });
  const p = await con.newPage();
  await p.goto(BASE + '/index.html', { waitUntil: 'load' });
  await p.waitForFunction(() => typeof mfAbrir === 'function' && typeof MF_AREAS === 'object');
  await p.evaluate(() => { mfAbrir(); });
  await p.waitForSelector('#mf-content [data-mfarea="directiva"]');
  await p.evaluate(() => document.querySelector('#mf-content [data-mfarea="directiva"]').click());
  const area = await p.evaluate(slug => {
    const a = document.querySelector('#mf-content a.mf-tema-btn[href*="' + slug + '"]');
    const chip = document.querySelector('#mf-content [data-mfarea="directiva"]');
    return { titulo: (document.querySelector('#mf-content .mf-area-t') || {}).innerText, href: a ? a.getAttribute('href') : '', alto: a ? a.offsetHeight : 0, chip: chip ? chip.offsetHeight : 0,
      temas: [...document.querySelectorAll('#mf-content .mf-tema-listo .mf-tema-t')].map(t => t.innerText),
      tema: a && a.closest('.mf-tema-listo') ? (a.closest('.mf-tema-listo').querySelector('.mf-tema-t') || {}).innerText : '', ancho: document.documentElement.scrollWidth <= innerWidth + 1 };
  }, SLUG);
  L.ok(area.titulo === 'Concurso de Directiva Docente' && (area.tema || '').trim() === TITULO_AREA, 'en «Misiones del maestro» está el área «Concurso de Directiva Docente» con esta misión, por su título entero', area);
  const lugar = re => area.temas.findIndex(t => re.test(t));
  const aqui = area.temas.findIndex(t => t.trim() === TITULO_AREA);
  L.ok(lugar(/^D01 · /) >= 0 && lugar(/^D08 · /) > lugar(/^D01 · /) && lugar(/Guía metodológica de 2008/) > lugar(/^D08 · /) && lugar(/^D14 · /) > lugar(/Guía metodológica de 2008/) && lugar(/^D03 · /) > lugar(/^D14 · /) && lugar(/^D09 · /) > lugar(/^D03 · /) && aqui > lugar(/^D09 · /),
    'y va después de D01, de D08, de la misión de la Guía del PEC de 2008, de D14, de D03 y de D09', area.temas);
  L.ok(area.href === RUTA_MISION.slice(1) && area.alto >= 44 && area.chip >= 44 && area.ancho, 'su botón abre la misión, se puede tocar y el área no se sale a lo ancho', area);
  await con.close();

  const sin = await nav.sinMaestro(TELEFONO);
  const q = await sin.newPage();
  await q.goto(BASE + '/index.html', { waitUntil: 'load' });
  await q.waitForFunction(() => typeof MISSIONS === 'object' && typeof mfAbrir === 'function');
  await q.evaluate(() => { try { mfAbrir(); } catch (_) {} });
  const alumno = await q.evaluate(() => ({
    catalogo: MISSIONS.filter(m => /directiva/i.test(m.url + ' ' + m.title)).length,
    rutas: typeof RUTAS !== 'undefined' && /directiva/i.test(JSON.stringify(RUTAS)),
    enlaces: document.querySelectorAll('a[href*="d04-ley-fundamental"]').length,
    texto: /Directiva Docente/.test(document.body.innerText)
  }));
  L.ok(alumno.catalogo === 0 && !alumno.rutas && alumno.enlaces === 0 && !alumno.texto, 'sin cuenta, la portada no la tiene en el catálogo, ni en una ruta, ni enlazada, ni nombrada', alumno);
  await sin.close();
}

/* ── 3 · las pestañas y sus actividades ──────────────────────── */
async function partePestanas(page, L) {
  const hay = await page.evaluate(() => [...document.querySelectorAll('.nav .nav-t[data-s]')].map(b => ({ s: b.dataset.s, alto: b.offsetHeight })));
  L.ok(PESTANAS.every(s => hay.some(h => h.s === s)) && hay.length === PESTANAS.length && await page.evaluate(() => document.querySelectorAll('.sec').length) === PESTANAS.length,
    'la barra trae las ' + PESTANAS.length + ' pestañas de la misión, una por sección', hay.map(h => h.s));
  const mal = [];
  for (const s of PESTANAS) {
    try {
      await toca(page.locator('.nav .nav-t[data-s="' + s + '"]'));
      await page.waitForSelector('#' + s + '.active', { timeout: 3000 });
    } catch (_) { mal.push(s + ': no abre al tocar su pestaña'); continue; }
    const e = await page.evaluate(id => { const sec = document.getElementById(id), b = document.querySelector('.nav .nav-t[data-s="' + id + '"]');
      return { activas: document.querySelectorAll('.sec.active').length, alto: sec.offsetHeight, letras: sec.innerText.trim().length, dicha: b.getAttribute('aria-selected') }; }, s);
    if (e.activas !== 1 || !e.alto || e.letras < 80) mal.push(s + ': abre vacía o junto con otra');
    if (e.dicha !== 'true') mal.push(s + ': su pestaña no dice que está abierta');
  }
  L.ok(!mal.length, 'las ' + PESTANAS.length + ' pestañas abren con el dedo, de una en una, y la barra dice cuál está abierta', mal);
  const bajas = hay.filter(h => h.alto < 44).map(h => h.s + ' ' + h.alto + 'px');
  L.ok(!bajas.length, 'cada pestaña de la barra mide 44 px o más', bajas);
  /* La pestaña nueva: «Afianza lo aprendido» va entre Evaluación y la
     Constancia, abre su sección ya montada (la tarjeta de Marta, las dos
     tandas, la primera con sus ocho actividades) y termina en el botón de
     la Constancia. Lo que pasa dentro de cada actividad lo recorre
     verifica-afianza-navegador, con D04 en su tabla. */
  await toca(page.locator('.nav .nav-t[data-s="s-afianza"]'));
  await page.waitForSelector('#s-afianza.active', { timeout: 3000 }).catch(() => {});
  const af = await page.evaluate(() => {
    const s = document.getElementById('s-afianza'), barra = [...document.querySelectorAll('.nav .nav-t')].map(b => b.dataset.s || (b.getAttribute('aria-haspopup') === 'dialog' ? 'constancia' : '?'));
    const n = barra.indexOf('s-evaluacion');
    return { abierta: !!s && s.classList.contains('active'), orden: barra.slice(n, n + 4), personaje: ((s && s.querySelector('.af-personaje')) || {}).innerText || '', retrato: ((s && s.querySelector('.af-personaje img')) || {}).naturalWidth || 0,
      tandas: s ? s.querySelectorAll('.af-tanda').length : 0, actividades: s ? s.querySelectorAll('.af-item').length : 0, constancia: !!(s && s.querySelector(':scope > .next-sec-btn[onclick="openDiploma()"]')),
      noCargo: /Esta sección no cargó/.test(s ? s.innerText : ''), ancho: document.documentElement.scrollWidth <= innerWidth + 1, secciones: typeof TOTAL_SECTIONS === 'number' ? TOTAL_SECTIONS : null };
  });
  L.ok(af.abierta && af.orden.join() === 's-evaluacion,s-afianza,constancia,s-recursos', 'la pestaña «Afianza» va entre «Evaluación» y «Constancia», y abre su sección', af.orden);
  L.ok(af.abierta && !af.noCargo && /profesora Marta/.test(af.personaje) && /inventados/.test(af.personaje) && af.retrato > 0 && af.tandas === 2 && af.actividades === 8 && af.constancia && af.ancho && af.secciones === 15,
    '«Afianza lo aprendido» abre montada: la tarjeta de Marta (que dice que es inventada) con su retrato, las dos tandas, las ocho actividades de la primera y, al final, el botón de la Constancia; la misión cuenta quince secciones', { ...af, personaje: af.personaje.slice(0, 60) });
  await toca(page.locator('#s-afianza > .next-sec-btn'));
  await page.waitForTimeout(300);
  const desdeAfianza = await page.evaluate(() => { const o = document.getElementById('diplomaOverlay'); const abierta = o.classList.contains('open') && o.offsetHeight > 0; closeDiploma(); return abierta; });
  L.ok(desdeAfianza, 'y el botón con que termina «Afianza lo aprendido» abre la Constancia');
  await toca(page.locator('.nav .nav-t[aria-haspopup="dialog"]'));
  await page.waitForTimeout(300);
  const dip = await page.evaluate(() => { const o = document.getElementById('diplomaOverlay'); return { abierta: o.classList.contains('open') && o.offsetHeight > 0, txt: o.innerText, botones: [...o.querySelectorAll('button')].map(b => b.offsetHeight), ancho: document.documentElement.scrollWidth <= innerWidth + 1 }; });
  L.ok(dip.abierta && /CONSTANCIA DE LOGRO/.test(dip.txt) && dip.txt.includes(TITULO) && dip.botones.every(h => h >= 44) && dip.ancho, 'la Constancia abre, nombra la misión y sus botones se pueden tocar', { ...dip, txt: dip.txt.slice(0, 60) });
  await page.evaluate(() => closeDiploma());
}

async function parteActividades(page, L) {
  /* Las tarjetas: la que se ve es la primera de los datos, el contador se
     cuenta (no se escribe) y «Siguiente» pasa a la segunda. */
  await ve(page, 's-flash');
  const fc0 = await page.evaluate(() => ({ w: document.getElementById('fcW').innerText.trim(), a: document.getElementById('fcA').innerText.trim().length, ctr: document.getElementById('fcCtr').innerText.replace(/\s+/g, ' ').trim(), n: fcData.length, w0: fcData[0].w, w1: fcData[1].w }));
  let fc1 = '';
  try { await toca(page.locator('#s-flash button', { hasText: 'Siguiente' })); fc1 = await page.evaluate(() => document.getElementById('fcW').innerText.trim()); } catch (_) {}
  L.ok(fc0.w === fc0.w0 && fc0.a > 40 && fc0.ctr === '1 / ' + fc0.n && fc0.n >= 18 && fc1 === fc0.w1, 'las tarjetas se pintan con las de esta misión, el contador cuenta las que hay y «Siguiente» pasa de tarjeta', { ...fc0, sigue: fc1 });

  await ve(page, 's-quiz');
  const qz = await page.evaluate(() => ({ q: document.getElementById('qzQ').innerText.trim(), ops: document.querySelectorAll('#qzOpts > *').length, prog: document.getElementById('qzProg').innerText, n: qzData.length, es: qzData.some(x => x.q === document.getElementById('qzQ').innerText.trim()) }));
  L.ok(qz.es && qz.ops === 4 && qz.prog.includes('de ' + qz.n), 'el quiz pinta una pregunta de esta misión con sus cuatro opciones y cuenta las que son', qz);

  /* Clasifica se hace tocando: primero la frase, después la columna. */
  await ve(page, 's-clasifica');
  const cl = await page.evaluate(() => { const frases = [...document.querySelectorAll('#clsBank > *')].map(e => e.innerText.trim());
    const g = classGroups.find(x => frases.length && frases.every(f => x.words.some(w => w.w === f)));
    return { frases: frases.length, grupo: !!g, cabezas: !!g && document.getElementById('col-left-head').innerText.trim() === g.headA && document.getElementById('col-right-head').innerText.trim() === g.headB, arrastre: document.querySelectorAll('#s-clasifica [draggable="true"]').length }; });
  let movida = false;
  try { await toca(page.locator('#clsBank > *').first()); await toca(page.locator('#col-left')); movida = await page.evaluate(() => document.getElementById('items-left').children.length === 1); } catch (_) {}
  L.ok(cl.grupo && cl.cabezas && cl.frases >= 8 && movida && cl.arrastre === 0, 'clasifica pinta un grupo de esta misión y se resuelve tocando la frase y después la columna, sin arrastrar', { ...cl, movida });

  await ve(page, 's-identifica');
  const id = await page.evaluate(() => ({ prog: document.getElementById('idProg').innerText, n: idData.length, palabras: document.querySelectorAll('#idSent > *').length, es: idData.some(x => x.s.length === document.querySelectorAll('#idSent > *').length && x.s.join('') === document.getElementById('idSent').innerText.replace(/\s+/g, '')) }));
  await ve(page, 's-completa');
  const cm = await page.evaluate(() => ({ prog: document.getElementById('cmpProg').innerText, n: cmpData.length, frase: document.getElementById('cmpSent').innerText.trim(), ops: [...document.querySelectorAll('#cmpOpts > *')].map(e => e.innerText.trim()),
    es: cmpData.some(x => { const o = [...document.querySelectorAll('#cmpOpts > *')].map(e => e.innerText.trim()); return o.length === x.opts.length && o.every(t => x.opts.includes(t)); }) }));
  L.ok(id.es && id.prog.includes('de ' + id.n) && cm.es && cm.prog.includes('de ' + cm.n) && /_{2,}/.test(cm.frase), 'identifica y completar pintan una oración de esta misión y cuentan las que son', { id, cm });

  await ve(page, 's-widgets');
  const wd = await page.evaluate(() => { const t = i => (document.getElementById(i) || {}).innerText || '';
    const pasos = [...document.querySelectorAll('#routeList > *')].map(e => e.innerText);
    return { orden: ordenaData.some(o => o.steps.length === pasos.length && o.steps.every(s => pasos.some(p => p.includes(s)))), describe: describeData.length, dProg: t('describeProg'), dOps: document.querySelectorAll('#describeOpts > *').length,
      empareja: emparejaData.length, eProg: t('emparejaProg'), eOps: document.querySelectorAll('#emparejaOpts > *').length, situacion: situacionData.length, sProg: t('situacionProg'), sOps: document.querySelectorAll('#situacionOpts > *').length,
      cargando: /Cargando/.test(t('s-widgets')) }; });
  L.ok(wd.orden && wd.dProg.includes('de ' + wd.describe) && wd.dOps >= 3 && wd.eProg.includes('de ' + wd.empareja) && wd.eOps >= 3 && wd.sProg.includes('de ' + wd.situacion) && wd.sOps >= 3 && !wd.cargando,
    'los cuatro widgets se pintan con lo de esta misión (ordenar, describir, emparejar y resolver una situación) y ninguno se queda en «Cargando»', wd);

  await ve(page, 's-reto');
  const rt = await page.evaluate(() => { const b = [...document.querySelectorAll('#s-reto .reto-btns button')].map(x => x.innerText.trim()); return { botones: b, es: retoPairs.some(p => p.btnA === b[0] && p.btnB === b[1]), altos: [...document.querySelectorAll('#s-reto .reto-btns button')].map(x => x.offsetHeight) }; });
  L.ok(rt.es && rt.altos.every(h => h >= 44), 'el reto ofrece una pareja de esta misión, en botones que se pueden tocar', rt);

  /* La sopa: se pinta entera, cabe, y una palabra se marca tocando su
     primera letra y la última, que es como se hace sin arrastrar. */
  await ve(page, 's-sopa');
  await page.waitForFunction(() => document.getElementById('sopaGrid').children.length > 0, null, { timeout: 5000 }).catch(() => {});
  const sopa = await page.evaluate(() => { const lado = Math.round(Math.sqrt(document.getElementById('sopaGrid').children.length));
    const s = sopaSets.find(x => x.size === lado) || sopaSets[0], pal = [...document.querySelectorAll('#sopaWords > *')].map(e => e.innerText.trim());
    return { celdas: document.getElementById('sopaGrid').children.length, lado: s.size, palabras: pal.length === s.words.length && s.words.every(w => pal.includes(w.w)), primera: s.words[0].w, de: s.words[0].cells[0], a: s.words[0].cells[s.words[0].cells.length - 1] }; });
  let hallada = false;
  try {
    await toca(page.locator('#sopaGrid .sopa-cell[data-row="' + sopa.de[0] + '"][data-col="' + sopa.de[1] + '"]'));
    await toca(page.locator('#sopaGrid .sopa-cell[data-row="' + sopa.a[0] + '"][data-col="' + sopa.a[1] + '"]'));
    hallada = await page.evaluate(w => [...document.querySelectorAll('#sopaWords .found')].some(e => e.innerText.trim() === w), sopa.primera);
  } catch (_) {}
  L.ok(sopa.celdas === sopa.lado * sopa.lado && sopa.palabras && hallada, 'la sopa se pinta con las palabras de esta misión y una palabra se marca tocando su primera letra y la última', { ...sopa, hallada });
  const cabeSopa = async () => (await fuera(page, '#s-sopa')).concat(await page.evaluate(() => { const r = document.getElementById('sopaGrid').getBoundingClientRect(); return r.left < -1 || r.right > innerWidth + 1 ? ['la rejilla va de ' + Math.round(r.left) + ' a ' + Math.round(r.right)] : []; }));
  const sopa1 = await cabeSopa();
  await toca(page.locator('#s-sopa button', { hasText: 'Variar sopa' }));
  await page.waitForTimeout(200);
  const celdas2 = await page.evaluate(() => document.getElementById('sopaGrid').children.length);
  const sopa2 = await cabeSopa();
  L.ok(!sopa1.length && !sopa2.length && celdas2 !== sopa.celdas && Math.sqrt(celdas2) % 1 === 0, 'las dos sopas (la de ' + sopa.lado + ' y la grande) caben en el teléfono', sopa1.concat(sopa2).concat([celdas2]));

  await ve(page, 's-tareas');
  await toca(page.locator('#s-tareas button', { hasText: 'Generar' }));
  const tg = await page.evaluate(() => ({ letras: document.getElementById('tgOut').innerText.trim().length, propias: !!document.getElementById('tarea-hoja-clasificacion') && !!document.getElementById('tarea-mi-centro') }));
  L.ok(tg.letras > 200 && tg.propias, 'las tareas se generan y están las dos tareas propias de la misión (la hoja de la clasificación y la mirada a su centro)', tg);
}

/* ── 4 · el laboratorio ──────────────────────────────────────── */
async function parteLab(page, L) {
  await ve(page, 's-lab');
  const casos = await page.evaluate(() => laboratorioDirector.casos.map(c => ({ k: c.k, titulo: c.titulo, norma: c.norma, ops: c.opciones.map(o => ({ t: o.t, ok: o.ok, porque: o.porque })) })));
  const N = casos.length;
  L.ok(N >= 12 && await page.locator('#labDirector .dd-chip').count() === N, 'el laboratorio pinta un botón por cada caso', N);
  const cabezaLab = await page.locator('#s-lab').innerText();
  L.ok(/aplique las tres normas en su centro/i.test(cabezaLab) && /Cerro de Tinta/.test(cabezaLab) && /inventado: no existe/.test(cabezaLab), 'y dice que es aplicar las tres normas en un centro inventado');
  L.ok(/Cada caso se resuelve con un artículo de la Ley, del Reglamento General o del Reglamento de Centros/.test(cabezaLab) && /Cuando la norma no resuelve algo \(por ejemplo, cómo se integra el Consejo de Maestros\), la respuesta correcta lo dice así/.test(cabezaLab),
    'y avisa que cada caso se resuelve con un artículo de una de las tres normas, y que cuando la norma no resuelve algo, la respuesta correcta lo dice');
  const mal = [];
  let estrellaAntes = false;
  for (let i = 0; i < N; i++) {
    const c = casos[i];
    await page.locator('#labDirector .dd-chip').nth(i).tap();
    const pintado = await page.locator('#labDirector').innerText();
    if (!pintado.includes('Caso ' + (i + 1) + ' de ' + N) || !pintado.includes(c.titulo)) mal.push((i + 1) + ': no pinta el caso');
    const iBien = c.ops.findIndex(o => o.ok);
    if (c.ops.filter(o => o.ok).length !== 1) mal.push((i + 1) + ': no tiene una sola decisión correcta');
    if (!NORMA_AL_EMPEZAR.test(c.norma)) mal.push((i + 1) + ': su cita no dice norma y artículo, sin página');
    /* Se prueban TODAS las equivocadas, no la primera: cada una tiene su
       propia razón, y una sola que regale el artículo ya enseña a adivinar. */
    for (let j = 0; j < c.ops.length; j++) {
      if (c.ops[j].ok) continue;
      await page.locator('#labDirector .dd-op').nth(j).tap();
      const fallo = await page.evaluate(n => ({ txt: document.querySelector('#labDirector .dd-res').innerText, marcados: [...document.querySelectorAll('#labDirector .dd-op')].map(b => b.getAttribute('aria-pressed')), chip: document.querySelectorAll('#labDirector .dd-chip')[n].innerText }), i);
      if (!/^✗/.test(fallo.txt.trim())) mal.push((i + 1) + ': el fallo no lleva su ✗');
      if (!fallo.txt.includes(c.ops[j].porque) || !/Pruebe con otra opción/.test(fallo.txt)) mal.push((i + 1) + ': el fallo no dice por qué ni deja probar otra vez');
      if (fallo.txt.includes(c.ops[iBien].t) || fallo.txt.includes(c.norma)) mal.push((i + 1) + ': el fallo regala la decisión correcta o su artículo');
      if (fallo.marcados.filter(x => x === 'true').length !== 1 || fallo.marcados[j] !== 'true') mal.push((i + 1) + ': el botón no dice que está marcado');
      if (/✓/.test(fallo.chip)) mal.push((i + 1) + ': un fallo da el caso por resuelto');
    }
    if (i === N - 1) estrellaAntes = await estrella(page, 's-lab');
    await page.locator('#labDirector .dd-op').nth(iBien).tap();
    const acierto = await page.evaluate(n => ({ txt: document.querySelector('#labDirector .dd-res').innerText, chip: document.querySelectorAll('#labDirector .dd-chip')[n].innerText,
      nombre: document.querySelectorAll('#labDirector .dd-chip')[n].getAttribute('aria-label') }), i);
    if (!/^✓/.test(acierto.txt.trim()) || !acierto.txt.includes(c.ops[iBien].porque) || !acierto.txt.includes(c.norma)) mal.push((i + 1) + ': el acierto no trae ✓, razón y artículo');
    if (!/^✓/.test(acierto.chip.trim()) || !/resuelto/.test(acierto.nombre)) mal.push((i + 1) + ': la tira no anota el caso resuelto');
  }
  L.ok(!mal.length, 'los ' + N + ' casos se resuelven: cada fallo lleva ✗ y su razón y no regala nada; el acierto lleva ✓, razón, norma y artículo', [...new Set(mal)].slice(0, 5));
  const fin = await page.locator('#labDirector .dd-res').innerText();
  L.ok(!estrellaAntes && fin.includes('Resolvió los ' + N + ' casos') && await estrella(page, 's-lab'), 'la estrella del laboratorio llega al resolver el último caso, no antes', [estrellaAntes, fin.slice(-80)]);
  const pequenos = await chicos(page, '#s-lab button');
  L.ok(!pequenos.length, 'todo lo que se toca en el laboratorio mide 44 px o más', pequenos.slice(0, 4));
  const anchoLab = await fuera(page, '#s-lab');
  L.ok(!anchoLab.length && await page.evaluate(() => document.querySelectorAll('#s-lab [draggable="true"]').length === 0), 'y el laboratorio no se sale a lo ancho del teléfono ni pide arrastrar nada', anchoLab);
}

/* ── 5 · el diagnóstico ──────────────────────────────────────── */
async function contestaDiag(page, banco, fallar) {
  let sinTilde = '';
  for (const k of banco.orden) {
    const q = banco.items.find(x => x.k === k), falla = fallar.has(k);
    if (q.tipo === 'comp') {
      let v = falla ? 'no sé' : q.a;
      /* Una vez se escribe en mayúsculas (y sin tilde, si la lleva): «CIVIL»
         por «civil». Ninguna respuesta de completar de esta misión lleva
         tilde, así que lo que se prueba es la mayúscula. */
      if (!falla && !sinTilde && /[a-záéíóúñ]/i.test(q.a)) { v = q.a.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase(); sinTilde = k; }
      await page.locator('#dg-in-' + k).fill(v);
    } else {
      const bien = q.tipo === 'vf' ? (q.a ? 0 : 1) : q.a;
      const cual = falla ? (bien + 1) % (q.tipo === 'vf' ? 2 : 4) : bien;
      await page.locator('.dg-item[data-k="' + k + '"] .dg-op').nth(cual).tap();
    }
  }
  return sinTilde;
}
async function parteDiag(page, L) {
  await ve(page, 's-diagnostico');
  const banco = await page.evaluate(() => ({ items: diagnosticoBanco, temas: temasDirectiva.map(t => ({ id: t.id, nombre: t.nombre, seccion: t.seccion, normas: t.normas })),
    orden: [...document.querySelectorAll('#diagOut .dg-item')].map(f => f.dataset.k) }));
  const temaDe = k => banco.items.find(q => q.k === k).tema;
  L.ok(banco.orden.length === 40 && new Set(banco.orden).size === 40 && new Set(banco.orden.slice(0, 4).map(temaDe)).size === 4 && banco.temas.every(t => banco.items.filter(q => q.tema === t.id).length === 10),
    'pinta sus 40 preguntas, diez por tema y salteadas por tema', banco.orden.length);

  await page.locator('#diagCalificar').tap();
  const vacio = await page.evaluate(() => ({ res: document.getElementById('diagResultado').innerText, temas: [...document.querySelectorAll('#diagResultado .dg-tema')].map(d => d.innerText),
    botones: document.querySelectorAll('#diagResultado .dg-tema .dd-estudiar').length, fb: [...document.querySelectorAll('#diagOut .dg-fb')].map(f => f.innerText.trim()) }));
  L.ok(/0 de 40/.test(vacio.res) && /Dejó 40 sin contestar/.test(vacio.res) && /Le faltan 40 preguntas para el 100 %/.test(vacio.res) && !(await estrella(page, 's-diagnostico')), 'calificado en blanco dice 0 de 40, cuántas quedaron sin contestar y cuántas faltan, y no regala la estrella', vacio.res.slice(0, 160));
  L.ok(vacio.temas.length === 4 && vacio.temas.every(t => /0 de 10/.test(t)) && vacio.botones === 4 && banco.temas.every((t, i) => vacio.temas[i].includes(dondeSeLee(t.seccion)) && vacio.temas[i].includes('En el impreso: ' + t.normas)),
    'y da el resultado tema por tema, cada uno con dónde se estudia y su botón para ir', vacio.temas.map(t => t.slice(0, 40)));
  L.ok(vacio.fb.length === 40 && vacio.fb.every(t => /^✗/.test(t) && /Respuesta:/.test(t) && NORMA.test(t)), 'cada pregunta lleva su ✗, la respuesta y su norma con su artículo: nada se dice solo con color', vacio.fb.filter(t => !/^✗/.test(t) || !NORMA.test(t)).slice(0, 2));

  await page.locator('#diagReiniciar').tap();
  L.ok(await page.evaluate(() => [...document.querySelectorAll('#diagOut .dg-fb')].every(f => !f.innerText.trim()) && !document.getElementById('diagResultado').innerText.trim()), '«empezar de nuevo» lo deja limpio');

  /* Todo bien: 40 de 40. Es la única manera de saber que el diagnóstico
     califica con la respuesta que guarda cada pregunta. */
  await contestaDiag(page, banco, new Set());
  await page.locator('#diagCalificar').tap();
  const todo = await page.evaluate(() => ({ res: document.getElementById('diagResultado').innerText, temas: [...document.querySelectorAll('#diagResultado .dg-tema')].map(d => d.innerText), botones: document.querySelectorAll('#diagResultado .dd-estudiar').length,
    fb: [...document.querySelectorAll('#diagOut .dg-fb')].filter(f => !/^✓/.test(f.innerText.trim())).length }));
  L.ok(/40 de 40 \(100 %\)/.test(todo.res) && /No le falta ninguna/.test(todo.res) && todo.temas.length === 4 && todo.temas.every(t => /10 de 10/.test(t) && /✓/.test(t)) && todo.botones === 0 && todo.fb === 0,
    'contestado todo bien da 40 de 40, con su ✓ en cada pregunta y en cada tema', todo.res.slice(0, 120));
  await page.locator('#diagReiniciar').tap();

  /* Ahora todo bien menos tres del tema de la gratuidad y los días: una de
     cada tipo. */
  const TEMA = 'grat';
  const delTema = banco.items.filter(q => q.tema === TEMA), tema = banco.temas.find(t => t.id === TEMA);
  const fallar = new Set(['sel', 'vf', 'comp'].map(t => (delTema.find(q => q.tipo === t) || {}).k).filter(Boolean));
  const sinTilde = await contestaDiag(page, banco, fallar);
  await page.locator('#diagCalificar').tap();
  const r = await page.evaluate(([falla, otros]) => {
    const t = id => { const d = document.querySelector('#diagResultado .dg-tema[data-tema="' + id + '"]'); return d ? { txt: d.innerText, faltas: [...d.querySelectorAll('.dg-faltas li')].map(li => li.innerText), boton: !!d.querySelector('.dd-estudiar') } : null; };
    return { res: document.getElementById('diagResultado').innerText, partes: t(falla), otros: otros.map(t) };
  }, [TEMA, banco.temas.filter(t => t.id !== TEMA).map(t => t.id)]);
  L.ok(/37 de 40/.test(r.res) && /La meta aquí es 100/.test(r.res) && /Le faltan 3 preguntas para el 100 %/.test(r.res) && !/75/.test(r.res) && !/aprob|reprob|list[óo]n/i.test(r.res), 'con tres fallos dice 37 de 40 y que le faltan 3 para el 100 %, sin nombrar un listón de aprobado', r.res.slice(0, 160));
  L.ok(fallar.size === 3 && r.partes && /7 de 10/.test(r.partes.txt) && r.partes.faltas.length === 3 && r.partes.faltas.every(f => NORMA_AL_EMPEZAR.test(f)) && r.partes.boton && r.partes.txt.includes(dondeSeLee(tema.seccion)) && r.partes.txt.includes('En el impreso: ' + tema.normas),
    'el tema que falló lista por tema sus tres faltas, cada una con su artículo, y dice en qué tarjeta de Aprende se estudia y qué artículos abarca', r.partes);
  L.ok(r.otros.every(o => o && /10 de 10/.test(o.txt) && /✓/.test(o.txt) && /Tema completo/.test(o.txt) && !o.boton), 'y los otros tres temas salen completos, con su ✓');
  L.ok(!!sinTilde && await page.evaluate(k => /^✓/.test(document.getElementById('dg-fb-' + k).innerText.trim()), sinTilde), 'una respuesta escrita en mayúsculas vale', sinTilde);
  L.ok(await estrella(page, 's-diagnostico'), 'contestadas las 40, la estrella del diagnóstico se gana aunque no sean todas correctas');
  const todoElTexto = r.res + '\n' + await page.locator('#diagOut').innerText();
  L.ok(!/undefined|NaN|\[object/.test(todoElTexto) && !/[—–]/.test(todoElTexto) && !tutea(todoElTexto), 'el diagnóstico calificado no trae nada a medio pintar, ni guiones largos, ni tuteo');
  const pequenos = await chicos(page, '#s-diagnostico button, #s-diagnostico .dg-op, #s-diagnostico .dg-entrada');
  L.ok(!pequenos.length, 'todo lo que se toca en el diagnóstico mide 44 px o más', pequenos.slice(0, 4));
  const anchoDiag = await fuera(page, '#s-diagnostico');
  L.ok(!anchoDiag.length, 'y no se sale a lo ancho del teléfono', anchoDiag);

  await page.locator('#diagResultado .dg-tema[data-tema="' + TEMA + '"] .dd-estudiar').tap();
  await page.waitForSelector('#s-aprende.active');
  L.ok(await llegoA(page, tarjetaDe(tema.seccion)), '«Ir a estudiarlo» lleva a la tarjeta de Aprende de ese tema, no solo a la pestaña', tarjetaDe(tema.seccion));
}
async function parteDiagVuelve(page, L) {
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => typeof go === 'function' && document.querySelectorAll('#diagOut .dg-item').length === 40);
  await quitaAviso(page);
  const resumen = await page.locator('#diagResumen').innerText();
  L.ok(/Su último diagnóstico/.test(resumen) && /37 de 40/.test(resumen) && /7 de 10/.test(resumen), 'al volver, el diagnóstico recuerda el último resultado, tema por tema', resumen.slice(0, 120));
}

/* ── 6 · la evaluación y qué falta para el 100 % ─────────────── */
/* Genera la forma `n`, la contesta bien salvo las preguntas de `mal`
   (pares [sección, índice]) y devuelve lo que se sabe de esas preguntas. */
async function contesta(page, n, mal) {
  return page.evaluate(([forma, fallar]) => {
    evalFormNum = forma; genEval();
    const d = window._evalPrintData, falla = (s, i) => fallar.some(f => f[0] === s && f[1] === i);
    d.cp.forEach((it, i) => { document.querySelector('[data-cp="' + i + '"]').value = falla('cp', i) ? 'zzz' : it.a; });
    d.tf.forEach((it, i) => { document.querySelector('input[name="tf' + i + '"][value="' + (falla('tf', i) ? !it.a : it.a) + '"]').checked = true; });
    d.mc.forEach((it, i) => { document.querySelector('input[name="mc' + i + '"][value="' + (falla('mc', i) ? (it.a + 1) % 4 : it.a) + '"]').checked = true; });
    d.pr.terms.forEach((it, i) => {
      const j = d.pr.shuffledDefs.findIndex(df => df.def === it.def);
      document.querySelector('[data-pr="' + i + '"]').value = d.pr.letters[falla('pr', i) ? (j + 1) % d.pr.letters.length : j];
    });
    const base = { cp: 1, tf: 6, mc: 11, pr: 16 };
    return { forma: window._currentEvalForm, oculto: document.getElementById('faltaPanel').hidden,
      fallos: fallar.map(f => { const it = f[0] === 'pr' ? d.pr.terms[f[1]] : d[f[0]][f[1]]; return { n: base[f[0]] + f[1], tema: it.tema, norma: it.norma, donde: it.estudia || it.fuente }; }) };
  }, [n, mal]);
}
const panel = page => page.evaluate(() => {
  const p = document.getElementById('faltaPanel');
  return { oculto: p.hidden, txt: p.innerText, filas: [...p.querySelectorAll('.falta-fila')].map(f => ({ txt: f.innerText, tema: f.closest('.dg-tema').dataset.tema, boton: !!f.querySelector('.dd-estudiar') })),
    temas: p.querySelectorAll('.dg-tema').length, auto: document.getElementById('evalAutoResult').innerText };
});
async function parteFormas(page, L) {
  await ve(page, 's-evaluacion');
  /* La forma se elige con el dedo: primero el grupo de diez, después el
     número. El selector es del motor compartido; aquí se comprueba que
     esta misión le da 50 formas y que la elegida es la que sale. */
  const antes = await page.evaluate(() => ({ total: typeof evalFormasTotal === 'function' ? evalFormasTotal() : 0, grupos: document.querySelectorAll('#evalConceptWrap .metas-grupo').length, dice: /50 formas/.test(document.querySelector('#evalConceptWrap .eval-desc').innerText) }));
  let elegida = {};
  try {
    await toca(page.locator('#evalConceptWrap .metas-grupo[data-grupo="4"]'));
    await toca(page.locator('#evalFormaSel .metas-forma[data-forma="44"]'));
    elegida = await page.evaluate(() => ({ forma: window._currentEvalForm, titulo: document.getElementById('eval-screen-title').textContent,
      cp: document.querySelectorAll('#evalOut [data-cp]').length, tf: new Set([...document.querySelectorAll('#evalOut input[name^="tf"]')].map(x => x.name)).size,
      mc: new Set([...document.querySelectorAll('#evalOut input[name^="mc"]')].map(x => x.name)).size, pr: document.querySelectorAll('#evalOut [data-pr]').length }));
  } catch (_) {}
  L.ok(antes.total === 50 && antes.grupos === 5 && antes.dice, 'la evaluación tiene 50 formas, en cinco grupos de diez, y lo dice', antes);
  L.ok(elegida.forma === 44 && /Forma 44/.test(elegida.titulo || ''), 'la forma se elige con el dedo: tocada la 44, sale la 44', elegida);
  L.ok(elegida.cp === 5 && elegida.tf === 5 && elegida.mc === 5 && elegida.pr === 5, 'la forma trae 20 preguntas, 5 por sección', elegida);

  /* Las 50, una por una: cada una con sus 20 preguntas distintas, y cada
     pregunta con su tema, con su norma, su artículo (sin página) y
     con una tarjeta de Aprende que existe. */
  const repaso = await page.evaluate(([patron, total]) => {
    const re = new RegExp('^' + patron), titulos = [...document.querySelectorAll('#s-aprende .card h2')].map(h => h.textContent), temas = temasDirectiva.map(t => t.id), mal = [], firmas = new Set(), anchas = [];
    const tarjeta = document.querySelector('#evalConceptWrap .card');
    const nuevos = new Set([].concat(evalTFBankNuevo, evalMCBankNuevo, evalCPBankNuevo, evalPRBankNuevo).map(i => i.k));
    let conNuevas = 0;
    for (let f = 1; f <= total; f++) {
      evalFormNum = f; genEval();
      const d = window._evalPrintData, items = [].concat(d.cp, d.tf, d.mc, d.pr.terms);
      if (d.cp.length !== 5 || d.tf.length !== 5 || d.mc.length !== 5 || d.pr.terms.length !== 5) mal.push('forma ' + f + ': no trae 5 por sección');
      if (new Set(items.map(i => i.k)).size !== items.length) mal.push('forma ' + f + ': repite una pregunta');
      if (f > 30 && items.some(i => nuevos.has(i.k))) conNuevas++;
      firmas.add(items.map(i => i.k).join('|'));
      /* La tarjeta recorta lo que le sobra: si el examen es más ancho que
         ella, la columna de las definiciones se queda sin su final. */
      const sobra = Math.max(tarjeta.scrollWidth - tarjeta.clientWidth, Math.round([...document.querySelectorAll('#evalOut *')].reduce((m, e) => Math.max(m, e.getBoundingClientRect().right), 0)) - innerWidth);
      if (sobra > 1) anchas.push(f + ' (' + sobra + ' px)');
      items.forEach(it => {
        const donde = String(it.estudia || it.fuente || ''), tarjeta = donde.replace(/^Guía \(Aprende\):\s*/, '');
        if (!re.test(it.norma || '')) mal.push('forma ' + f + ', ' + it.k + ': sin norma y artículo («' + (it.norma || '') + '»)');
        if (!/^Guía \(Aprende\): /.test(donde) || !titulos.some(t => t.indexOf(tarjeta) >= 0)) mal.push('forma ' + f + ', ' + it.k + ': manda a una tarjeta que no existe («' + donde + '»)');
        if (temas.indexOf(it.tema) < 0) mal.push('forma ' + f + ', ' + it.k + ': sin tema');
      });
    }
    temasDirectiva.forEach(t => { const tarjeta = t.seccion.replace(/^Guía \(Aprende\):\s*/, ''); if (!titulos.some(x => x.indexOf(tarjeta) >= 0)) mal.push('tema ' + t.id + ': su tarjeta no existe'); });
    return { mal: [...new Set(mal)].slice(0, 5), distintas: firmas.size, conNuevas, anchas };
  }, [UNA_NORMA, 50]);
  L.ok(!repaso.mal.length, 'cada pregunta de las 50 formas dice su tema, su norma con su artículo y una tarjeta de Aprende que existe', repaso.mal);
  L.ok(repaso.distintas === 50 && repaso.conNuevas === 20, 'las 50 formas son distintas entre sí, y de la 31 a la 50 traen preguntas del banco grande', { distintas: repaso.distintas, conNuevas: repaso.conNuevas });
  L.ok(!repaso.anchas.length, 'las 50 formas caben en el teléfono: ni los pareados ni ninguna otra sección se salen de su tarjeta', repaso.anchas.length + ' de 50 se salen: forma ' + repaso.anchas.slice(0, 6).join(', forma '));
  const pequenos = await chicos(page, '#s-evaluacion .eval-controls button, #s-evaluacion .eval-mode-btn, #evalOut .eval-cp-input, #evalOut .eval-match-select');
  L.ok(!pequenos.length, 'los botones de la evaluación, sus casillas de completar y sus listas de pareados miden 44 px o más', pequenos.slice(0, 3));
}
async function parteEval(page, L) {
  await ve(page, 's-evaluacion');
  const calificar = page.locator('#s-evaluacion button[onclick="gradeEval()"]');

  const dos = await contesta(page, 3, [['tf', 1], ['mc', 2]]);
  L.ok(dos.forma === 3 && dos.oculto, 'antes de calificar, el panel de «qué falta» no se ve');
  await calificar.tap();
  let p = await panel(page);
  L.ok(!p.oculto && /90\/100/.test(p.auto) && /Qué le falta para el 100 %/.test(p.txt), 'al calificar aparece el panel «Qué le falta para el 100 %»', p.txt.slice(0, 80));
  L.ok(/Sacó 90 de 100/.test(p.txt) && /La meta aquí es 100/.test(p.txt) && /le faltan 10 puntos/.test(p.txt) && /2 respuestas/.test(p.txt),
    'con 90 dice que la meta es 100 y que faltan 10 puntos: no se queda en la nota', p.txt.slice(0, 220));
  L.ok(!/75/.test(p.txt) && !/list[óo]n|aprob|reprob/i.test(p.txt), 'y no nombra ningún listón de aprobado', p.txt.slice(0, 160));
  const bienListados = dos.fallos.every(f => p.filas.some(x => x.txt.includes('Pregunta ' + f.n + '.') && NORMA_AL_EMPEZAR.test(f.norma) && x.txt.includes('Lo dice: ' + f.norma) && x.txt.includes('Se estudia en: ' + dondeSeLee(f.donde)) && x.tema === f.tema && x.boton && /^✗/.test(x.txt.trim())));
  L.ok(p.filas.length === 2 && p.temas === 4 && bienListados, 'y lista cada fallo en su tema, con su número, su ✗, su norma con su artículo, dónde se estudia y un botón para ir', p.filas.map(x => x.txt.slice(0, 90)));

  await contesta(page, 5, [['cp', 0], ['cp', 1], ['tf', 0], ['mc', 0], ['pr', 0], ['pr', 1]]);
  await calificar.tap();
  p = await panel(page);
  L.ok(/Sacó 70 de 100/.test(p.txt) && /le faltan 30 puntos/.test(p.txt) && /6 respuestas/.test(p.txt) && p.filas.length === 6 && /✗/.test(p.txt.split('\n').slice(0, 4).join(' ')),
    'con 70 dice que faltan 30 puntos, con su ✗, y lista los seis fallos', p.txt.slice(0, 200));

  await contesta(page, 7, []);
  await calificar.tap();
  p = await panel(page);
  L.ok(/100 de 100/.test(p.txt) && /no le falta nada/.test(p.txt) && /✓/.test(p.txt) && p.filas.length === 0, 'con 100 dice que no falta nada, con su ✓, y propone otra forma', p.txt.slice(0, 160));

  const nueva = await contesta(page, 8, []);
  L.ok(nueva.oculto, 'al generar otra forma el panel se borra: ya no habla de lo que hay en pantalla');

  const grande = await contesta(page, 41, [['cp', 3], ['pr', 4]]);
  await calificar.tap();
  p = await panel(page);
  const bienGrande = grande.fallos.every(f => /^Guía \(Aprende\): /.test(f.donde || '') && p.filas.some(x => x.txt.includes('Pregunta ' + f.n + '.') && x.txt.includes(f.norma) && x.txt.includes(dondeSeLee(f.donde))));
  L.ok(grande.forma === 41 && /Sacó 90 de 100/.test(p.txt) && p.filas.length === 2 && bienGrande, 'en una forma del banco grande (la 41) también dice el artículo y la tarjeta de cada fallo', p.filas.map(x => x.txt.slice(0, 90)));
  L.ok(!/undefined|NaN|\[object/.test(p.txt) && !/[—–]/.test(p.txt) && !tutea(p.txt), 'el panel no trae nada a medio pintar, ni guiones largos, ni tuteo');

  const pequenos = await chicos(page, '#faltaPanel button');
  const anchoPanel = await fuera(page, '#faltaPanel');
  L.ok(!pequenos.length && !anchoPanel.length, 'sus botones miden 44 px o más y no se sale a lo ancho', pequenos.slice(0, 3).concat(anchoPanel));
  /* La tarjeta se anota antes de tocar: al cambiar de pestaña el panel deja de pintarse. */
  const tarjeta = ((p.filas[0].txt.match(/la sección Aprende, tarjeta «([^»]+)»/) || [])[1] || '').trim();
  await page.locator('#faltaPanel .falta-fila .dd-estudiar').first().tap();
  await page.waitForSelector('#s-aprende.active');
  L.ok(await llegoA(page, tarjeta), '«Ir a estudiarlo» lleva a la tarjeta de Aprende que nombra el fallo, no solo a la pestaña', tarjeta);
}

/* ── 7 · pensamiento crítico ─────────────────────────────────── */
async function parteCrit(page, L) {
  await ve(page, 's-evaluacion');
  await page.locator('#evalModeBtnCrit').tap();
  await page.waitForFunction(() => document.querySelectorAll('#evalCritOut .crit-score-input').length === 5);
  L.ok(await page.evaluate(() => document.getElementById('faltaCritPanel').hidden && document.getElementById('evalConceptWrap').offsetHeight === 0), 'la prueba de Pensamiento Crítico va aparte, con sus cinco secciones, y su panel nace escondido');
  /* Los casos tienen que ser los de los bancos de esta misión, y las
     instrucciones, que escribe el motor compartido de tú («anota tu
     puntaje (0–20)»), tienen que llegar a la pantalla ya de usted. */
  const prueba = await page.evaluate(() => { const t = document.getElementById('evalCritOut').innerText, llano = x => String(x).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60), tt = t.replace(/\s+/g, ' ');
    return { letras: t.length, caso: critCaseBank.some(c => tt.includes(llano(c.txt))), error: critErrorBank.some(c => tt.includes(llano(c.txt))), medio: /undefined|NaN|\[object/.test(t), txt: t }; });
  L.ok(prueba.letras > 600 && prueba.caso && prueba.error && !prueba.medio && !RESTO_AJENO.test(prueba.txt), 'la prueba se pinta entera, con un caso y un error de los bancos de esta misión', { letras: prueba.letras, caso: prueba.caso, error: prueba.error });
  const deTu = prueba.txt.split('\n').filter(l => tutea(l) || /[—–]/.test(l)).map(l => l.trim().slice(0, 90));
  L.ok(!deTu.length, 'y sus instrucciones van de usted y sin guiones largos, aunque el motor las escriba de tú', deTu.slice(0, 3));
  const anota = async notas => {
    await page.evaluate(v => document.querySelectorAll('#evalCritOut .crit-score-input').forEach((c, i) => { c.value = v[i]; }), notas);
    await page.locator('#s-evaluacion button[onclick="calcCritTotal()"]').tap();
    return page.evaluate(() => { const p = document.getElementById('faltaCritPanel'); return { oculto: p.hidden, txt: p.innerText, faltas: [...p.querySelectorAll('.dg-faltas li')].map(li => li.innerText) }; });
  };
  let c = await anota([20, 20, 10, 20, 15]);
  L.ok(!c.oculto && /Se anotó 85 de 100/.test(c.txt) && /Le faltan 15 puntos para el 100/.test(c.txt) && c.faltas.length === 2 && /^III\./.test(c.faltas[0]) && /Le faltan 10 de 20/.test(c.faltas[0]) && /^V\./.test(c.faltas[1]) && /Le faltan 5 de 20/.test(c.faltas[1]),
    'con 85 dice que faltan 15 puntos y qué dos secciones no llegaron a 20', c.txt.slice(0, 200));
  c = await anota([20, 20, 20, 20, 20]);
  L.ok(/Se anotó 100 de 100/.test(c.txt) && c.faltas.length === 0, 'con 100 no lista ninguna');
  await page.evaluate(() => genEvalCrit());
  L.ok(await page.evaluate(() => document.getElementById('faltaCritPanel').hidden), 'y una prueba nueva borra el panel');
  const ancho = await fuera(page, '#evalCritWrap');
  L.ok(!ancho.length, 'la prueba crítica cabe en el teléfono', ancho);
}

/* ── 8 · cabe y se toca ──────────────────────────────────────── */
async function parteAncho(nav, L, medidas) {
  for (const [nombre, m] of medidas) {
    const contexto = await nav.newContext(m);
    const page = await abreMision(contexto);
    const anchas = [], bajos = [];
    for (const id of await page.evaluate(() => [...document.querySelectorAll('.sec')].map(s => s.id))) {
      await page.evaluate(s => go(s), id);
      await page.waitForTimeout(60);
      const mal = await fuera(page, '#' + id);
      if (mal.length) anchas.push(id + ': ' + mal.slice(0, 3).join(', '));
      /* Lo que se toca en cada pestaña, tal como abre. Quedan fuera las
         letras de la sopa (27 px: son cien en una pantalla de 360) y el
         selector de formas, que pinta el motor compartido. */
      const b = await page.evaluate(s => [...document.querySelectorAll('#' + s + ' button, #' + s + ' a, #' + s + ' select, #' + s + ' summary, #' + s + ' [role="button"]')]
        .filter(e => e.offsetParent !== null && !e.disabled && !e.closest('.metas-formas') && !e.classList.contains('sopa-cell') && e.offsetHeight < 44)
        .filter(e => !(e.tagName === 'A' && getComputedStyle(e).display === 'inline'))
        .map(e => (e.className || e.tagName) + ' ' + e.offsetHeight + 'px «' + (e.innerText || '').slice(0, 20) + '»'), id);
      if (b.length) bajos.push(id + ': ' + b.slice(0, 3).join(', '));
    }
    L.ok(!anchas.length, 'ninguna pestaña se sale a lo ancho ' + nombre, anchas);
    L.ok(!bajos.length, 'los botones de cada pestaña miden 44 px o más ' + nombre, bajos.slice(0, 4));
    /* La tabla ancha se desliza en su caja, y eso esconde las últimas
       columnas. Se exige el aviso con palabras en la que no cabe y que no
       salga en la que sí cabe (un aviso de más enseña a no leerlo). */
    const avisos = [];
    const tablas = await page.evaluate(() => [...document.querySelectorAll('table.tabla-guia')].map(t => t.id));
    for (const id of tablas) {
      await page.evaluate(i => { const t = document.getElementById(i); go(t.closest('.sec').id); t.scrollIntoView({ block: 'center' }); }, id);
      await page.waitForTimeout(150);
      const [sobra, avisa, teclado, desliza] = await page.evaluate(i => {
        const c = document.getElementById(i).parentElement, a = c.previousElementSibling;
        return [c.scrollWidth - c.clientWidth, !!(a && a.classList.contains('tabla-aviso') && a.offsetHeight && /deslice/i.test(a.textContent)), c.tabIndex === 0, /auto|scroll/.test(getComputedStyle(c).overflowX)];
      }, id);
      if (!desliza) avisos.push(id + ' no va en una caja que se deslice');
      if (sobra > 8 && !avisa) avisos.push(id + ' esconde ' + sobra + ' px y no avisa');
      if (sobra > 8 && !teclado) avisos.push(id + ' no se alcanza con el teclado');
      if (sobra <= 8 && avisa) avisos.push(id + ' cabe y aun así avisa');
    }
    L.ok(tablas.length >= 4 && tablas.every(Boolean) && !avisos.length, 'las ' + tablas.length + ' tablas se deslizan dentro de su caja: la que no cabe avisa que sigue hacia la derecha, y la que cabe no, ' + nombre, avisos);
    await contexto.close();
  }
}

/* ── 9 · lo que se lee ───────────────────────────────────────── */
/* Todo lo que la misión dice: cada pestaña con sus actividades ya
   movidas (un examen generado y calificado, una prueba crítica, una tarea,
   un «Verificar» sin haber elegido nada: ahí es donde el motor compartido
   suelta sus avisos), lo que va fuera de las pestañas (cabecera, barra,
   constancia, pie), lo que dicen los rótulos que no se ven (aria-label,
   placeholder, title) y cada cadena de los datos. Los enlaces a las otras
   misiones del concurso se apartan para buscar restos de D09, porque uno
   de ellos ES D09. */
const leeTodo = page => page.evaluate(async nombres => {
  const prueba = f => { try { if (typeof window[f] === 'function') window[f](); } catch (_) {} };
  go('s-evaluacion');
  ['genEval', 'gradeEval', 'genEvalCrit', 'calcCritTotal', 'genTask', 'checkQz', 'checkCmp', 'checkClass', 'checkRoute'].forEach(prueba);
  await new Promise(r => setTimeout(r, 400)); // la capa «de usted» corrige en cuanto el motor pinta
  const rotulos = raiz => [...raiz.querySelectorAll('[placeholder],[aria-label],[title]')].map(e => ['placeholder', 'aria-label', 'title'].map(a => e.getAttribute(a) || '').join(' ').trim()).join('\n');
  const secciones = {};
  for (const s of document.querySelectorAll('.sec')) { go(s.id); secciones[s.id] = s.innerText + '\n' + rotulos(s); }
  /* La prueba crítica comparte pestaña con la evaluación y no se ven a la vez. */
  prueba('evalSwitchMode');
  try { evalSwitchMode('crit'); secciones['s-evaluacion (crítica)'] = document.getElementById('s-evaluacion').innerText; evalSwitchMode('concept'); } catch (_) {}
  const afuera = [...document.body.children].filter(e => !e.matches('main, script, style, #metasIdModal')).map(e => (e.innerText || '') + '\n' + rotulos(e)).join('\n');
  const otras = [...document.querySelectorAll('#s-recursos a[href^="../directiva-"]')].map(a => (a.closest('p') || a).innerText);
  const datos = [], faltan = [];
  const anda = v => { if (typeof v === 'string') datos.push(v.replace(/<[^>]+>/g, ' ')); else if (Array.isArray(v)) v.forEach(anda); else if (v && typeof v === 'object') Object.keys(v).forEach(k => anda(v[k])); };
  nombres.forEach(n => { try { anda(eval(n)); } catch (e) { faltan.push(n); } });
  return { secciones, afuera, otras, datos, faltan };
}, DATOS_DE_LA_MISION);
/* La hoja que se manda a imprimir se escribe en una ventana aparte: se
   abre de verdad y se lee lo que quedó escrito en ella. */
async function leeHoja(page, funcion) {
  try {
    const [hoja] = await Promise.all([page.waitForEvent('popup', { timeout: 6000 }), page.evaluate(f => { window[f](); }, funcion)]);
    await hoja.waitForLoadState('load', { timeout: 6000 }).catch(() => {});
    const txt = await hoja.evaluate(() => document.body.innerText);
    await hoja.close();
    return txt;
  } catch (_) { return ''; }
}
/* De un texto a sus oraciones. Los puntos de «art.» y «pág.» no cierran
   oración, ni el de «Artículo 65.» con que el impreso abre cada artículo. */
const oraciones = t => String(t).replace(/\b(arts?|págs?|No|núm|Sra?)\./g, '$1·').replace(/(Artículo \d{1,2})\./g, '$1·').split(/\n|(?<=[.!?»:;])\s+(?=[A-ZÁÉÍÓÚÑ¿¡«(])/).map(s => s.trim()).filter(Boolean);

async function parteTexto(page, L) {
  const t = await leeTodo(page);
  const trozos = Object.entries(t.secciones).concat([['fuera de las pestañas', t.afuera], ['los datos', t.datos.join('\n')]]);
  const busca = (re, quita) => { const mal = []; for (const [k, txt] of trozos) for (const linea of (quita ? quita(k, txt) : txt).split('\n')) { const m = re.exec(linea); if (m) mal.push(k + ': «' + linea.slice(Math.max(0, m.index - 30), m.index + 40).trim() + '»'); } return mal; };
  L.ok(!t.faltan.length && t.datos.length > 1500, 'la misión trae todos sus bancos de datos', t.faltan.concat([t.datos.length]));
  const guiones = busca(/[—–]/);
  L.ok(!guiones.length, 'en lo que se lee no hay guiones largos', guiones.slice(0, 4));
  const tuteo = busca(TUTEO).concat(busca(TUTEO_ORDEN)).concat(busca(TUTEO_MOTOR));
  L.ok(!tuteo.length, 'a quien estudia se le habla de usted: no hay tuteo, ni en lo que escribe la misión ni en lo que pinta el motor', tuteo.slice(0, 4));
  const restos = busca(RESTO_AJENO, (k, txt) => t.otras.reduce((a, o) => a.split(o).join(''), txt));
  L.ok(!restos.length && t.otras.length === 6, 'no quedan textos de D09: ni «Río de Letras», ni los libros de registro, ni el Sistema Nacional de Información Educativa (salvo el enlace que lleva a esa misión)', restos.slice(0, 4));
  const medio = busca(/undefined|NaN|\[object|Cargando\.\.\./);
  L.ok(!medio.length, 'nada se queda a medio pintar', medio.slice(0, 4));

  /* El artículo 7 del Reglamento de Centros, como está impreso. */
  const siete = await page.evaluate(() => ({ lista: [...document.querySelectorAll('#siete-clasificaciones li')].map(li => li.innerText.replace(/\s+/g, ' ').trim()),
    cabeza: (document.getElementById('articulo-7') || {}).innerText || '', aviso: (document.getElementById('coma-del-7') || {}).innerText || '',
    filas: [...document.querySelectorAll('#tabla-articulo-7 tbody tr')].map(tr => tr.cells[0].innerText.replace(/\s+/g, ' ').trim()) }));
  L.ok(siete.lista.length === 7 && /^«Por su Administración en:» a\) Oficiales; y, b\) No gubernamentales\.$/.test(siete.lista[0]) && / e\) Fronterizos$/.test(siete.lista[1]) && /con una o más Especialidades$/.test(siete.lista[3]) && / e\) Jornada doble\.$/.test(siete.lista[4]) && /c\) En Casa; d\) Virtual; y, e\) Mixta\.$/.test(siete.lista[6]) &&
    siete.cabeza.includes('«' + COMA_DEL_7 + '»') && /La misión no añade ni quita esos signos\./.test(siete.aviso),
    'el artículo 7 se lee completo y como está impreso: con su coma, sus siete clasificaciones y «Fronterizos» y «Especialidades» sin punto y coma', siete.lista.map(x => x.slice(-24)));
  L.ok(siete.filas.length === 7, 'y la tabla del artículo 7 trae sus siete numerales', siete.filas);

  /* A quién le habla la Ley. Se miran las pestañas que enseñan (las que
     juegan escriben «el director» como respuesta equivocada, que es justo
     lo que se quiere que se aprenda a descartar). */
  const ensenan = trozos.filter(([k]) => /^(s-aprende|s-estructura|s-recursos|fuera de las pestañas)$/.test(k));
  L.ok(ensenan.length === 4 && /Dice «La Dirección del centro educativo»\. No dice «el director»\./.test(t.secciones['s-aprende']) && /La Ley no escribe «el director»\. Escribe «La Dirección del centro educativo»\./.test(t.secciones['s-aprende']),
    'la sección Aprende avisa que la Ley no dice «el director»: dice «La Dirección del centro educativo»');
  const sinCitas = o => o.split(TITULO_D09).join(' ').replace(/«[^«»]*»/g, '«»').replace(OTRAS_DIRECCIONES, ' ');
  const afirman = [];
  for (const [k, txt] of ensenan) for (const o of oraciones(txt)) if (DIRECTOR.test(sinCitas(o))) afirman.push(k + ': «' + o.slice(0, 150) + '»');
  L.ok(!afirman.length, 'ninguna oración de Aprende, de las tablas ni de Recursos habla de «el director» si no es entre comillas', afirman.slice(0, 3));

  /* Los manuales del SACE son de otra misión. */
  const siglas = busca(SIGLA_AJENA);
  L.ok(!siglas.length, 'la misión no se apoya en ningún manual del SACE ni nombra una plataforma, ni en pantalla ni en los datos', siglas.slice(0, 3));

  /* La gratuidad, los días, el consejo y el Consejo de Maestros. */
  const g = await page.evaluate(() => { const t = i => ((document.getElementById(i) || {}).innerText || '').replace(/\s+/g, ' '); return { gratuidad: t('la-gratuidad'), dias: t('doscientos-dias'), omitan: t('omitan'), nombres: t('tres-nombres-del-consejo'), maestros: t('sin-organizacion'), proyecto: t('proyecto-institucional') }; });
  L.ok(g.gratuidad.includes(PROHIBE) && g.gratuidad.includes(NO_EXCLUYE) && /Una frase no borra la otra\./.test(g.gratuidad), 'las dos frases de la gratuidad se leen como están impresas, y la tarjeta dice que una no borra la otra');
  L.ok(g.dias.includes('al menos, doscientos (200) días de clase') && g.dias.includes(OMITAN) && /La Ley dice «omitan», con «o»/.test(g.omitan) && /No dice «emitan»\./.test(g.omitan), 'el artículo 16 se lee con «al menos, doscientos (200) días» y la pantalla avisa de «omitan», con «o»');
  L.ok(/«Consejo Escolar de Desarrollo»\. No añade «del Centro Educativo»\./.test(g.nombres) && /«Consejos de Desarrollo del Centro Educativo»\. No lleva «Escolar»\./.test(g.nombres) && /«Proyecto Educativo Institucional»/.test(g.proyecto) && /esta misión tampoco lo afirma/.test(g.proyecto),
    'cada forma del consejo se lee con su artículo, y el inciso c) del 140 dice «Proyecto Educativo Institucional»');
  L.ok(/quiénes integran el Consejo de Maestros, quién lo preside, cada cuánto se reúne ni qué funciones tiene/.test(g.maestros) && /sería inventada/.test(g.maestros), 'la pantalla no le inventa una organización al Consejo de Maestros, y lo dice');
}

/* ── 9b · de usted también lo que escribe el motor ───────────── */
/* El motor compartido se escribió para el alumno y le habla de tú; no se
   toca, porque es de todas las misiones. Esta misión corrige sus frases en
   cuanto aparecen (la capa «DE USTED» de js/d04-ley-fundamental-propio.js).
   Aquí
   se provoca cada frase y se lee lo que de verdad queda en la pantalla y
   en el papel. La capa corrige un instante DESPUÉS de que el motor pinta:
   por eso se espera antes de leer. */
async function parteDeUsted(page, L) {
  const pausa = () => page.waitForTimeout(350);
  const lee = sel => page.evaluate(q => { const e = document.querySelector(q); return e.innerText + '\n' + [...e.querySelectorAll('[placeholder],[aria-label],[title]')].map(x => ['placeholder', 'aria-label', 'title'].map(a => x.getAttribute(a) || '').join(' ').trim()).join('\n'); }, sel);
  const feos = t => t.split('\n').filter(l => tutea(l) || /[—–]/.test(l)).map(l => l.trim().slice(0, 90));

  /* El quiz: «Verificar» sin haber elegido nada. */
  await ve(page, 's-quiz');
  await page.evaluate(() => { if (typeof resetQz === 'function') resetQz(); });
  await toca(page.locator('#s-quiz button', { hasText: 'Verificar' }));
  await pausa();
  const quiz = (await page.locator('#fbQz').innerText()).trim();
  L.ok(quiz === 'Seleccione una respuesta.', 'en el quiz, verificar sin elegir dice «Seleccione una respuesta.»', quiz);

  /* El selector de formas: su rótulo y sus cinco grupos, antes y después
     de tocar un grupo (al tocar, el motor los vuelve a pintar con su raya). */
  await ve(page, 's-evaluacion');
  await page.evaluate(() => evalSwitchMode('concept'));
  const selector = () => page.evaluate(() => [...document.querySelectorAll('#s-evaluacion .metas-formas')].map(f => ({ rotulo: (f.querySelector('.metas-formas-tit') || {}).textContent, grupos: [...f.querySelectorAll('.metas-grupo')].map(b => b.textContent.trim()).join('|') })));
  await pausa();
  const antes = await selector();
  await toca(page.locator('#evalConceptWrap .metas-grupo[data-grupo="2"]'));
  await pausa();
  const despues = await selector();
  const GRUPOS = '1 a 10|11 a 20|21 a 30|31 a 40|41 a 50';
  L.ok(antes.length === 2 && antes.concat(despues).every(g => g.grupos === GRUPOS), 'los grupos del selector de formas se leen «1 a 10»… «41 a 50», también después de tocar uno', antes.concat(despues).map(g => g.grupos));
  L.ok(antes.concat(despues).every(g => g.rotulo === 'Elija la forma'), 'y su rótulo dice «Elija la forma»', antes.map(g => g.rotulo));
  const anchoSel = await fuera(page, '#evalConceptWrap .metas-formas');
  L.ok(!anchoSel.length && await page.evaluate(() => [...document.querySelectorAll('#evalConceptWrap .metas-grupo')].every(b => b.scrollWidth <= b.clientWidth + 1)), 'con «1 a 10» los grupos siguen cabiendo en el teléfono', anchoSel);

  /* Las dos pruebas, generadas y calificadas. */
  await contesta(page, 9, [['tf', 0], ['mc', 1]]);
  await page.locator('#s-evaluacion button[onclick="gradeEval()"]').tap();
  await pausa();
  const conceptual = await lee('#s-evaluacion');
  await page.locator('#evalModeBtnCrit').tap();
  await page.waitForFunction(() => document.querySelectorAll('#evalCritOut .crit-score-input').length === 5);
  await page.evaluate(() => { genEvalCrit(); document.querySelectorAll('#evalCritOut .crit-score-input').forEach(c => { c.value = 10; }); });
  await page.locator('#s-evaluacion button[onclick="calcCritTotal()"]').tap();
  await pausa();
  const critica = await lee('#s-evaluacion');
  /* Solo la prueba, sin el panel de «qué falta»: ese panel lo escribe esta
     misión y ya dice «Corrija»; lo que se mira aquí es lo que pinta el motor. */
  const soloPrueba = await page.locator('#evalCritOut').innerText() + '\n' + await page.locator('#evalCritTotalResult').innerText();
  const aviso = await page.evaluate(() => (document.querySelector('.toast') || {}).textContent || '');
  const renglones = await page.evaluate(() => [...new Set([...document.querySelectorAll('#s-evaluacion [placeholder]')].map(e => e.getAttribute('placeholder')))]);
  const mal = feos(conceptual).concat(feos(critica));
  L.ok(conceptual.length > 1500 && critica.length > 1500 && !mal.length, 'tras generar y calificar las dos pruebas, en la evaluación no queda tuteo ni guion largo', mal.slice(0, 4));
  L.ok(/II\. Corrija el error/.test(soloPrueba) && !/Corrige el error/.test(soloPrueba) && /Identifique dos errores y corríjalos con sus propias palabras:/.test(soloPrueba) && /Compare siempre sus respuestas con la Pauta/.test(soloPrueba), 'la prueba crítica dice «II. Corrija el error», «Identifique dos errores y corríjalos con sus propias palabras:» y «Compare siempre sus respuestas con la Pauta»');
  L.ok(renglones.includes('Escriba el efecto...') && renglones.includes('Escriba la causa...') && !renglones.some(r => /^Escribe /.test(r)), 'los renglones para escribir dicen «Escriba el efecto...» y «Escriba la causa...»', renglones);
  L.ok(/50\/100/.test(aviso) && /¡Siga practicando!/.test(aviso) && !/Sigue/.test(aviso), 'el aviso emergente de la prueba crítica dice «¡Siga practicando!»', aviso);

  /* Y en el papel: las dos hojas, como salen a la impresora. */
  await page.evaluate(() => evalSwitchMode('concept'));
  const hojaEval = await leeHoja(page, 'printEval'), hojaCrit = await leeHoja(page, 'printEvalCrit');
  const malHoja = [];
  if (hojaEval.length < 800 || hojaCrit.length < 800) malHoja.push('una hoja no se escribió');
  if (!/1 a 5 \(Completar\)/.test(hojaEval)) malHoja.push('la evaluación no dice «1 a 5 (Completar)»');
  if (!/II\. Corrija el error/.test(hojaCrit) || !/Identifique dos errores y corríjalos con sus propias palabras:/.test(hojaCrit)) malHoja.push('la prueba crítica no dice «II. Corrija el error» ni «Identifique dos errores y corríjalos con sus propias palabras:»');
  for (const [nombre, h] of [['la evaluación', hojaEval], ['la prueba crítica', hojaCrit]]) {
    const l = h.split('\n').find(x => /corrígelos|(?<![\p{L}])tus?(?![\p{L}])|(?<!se )usa la hoja|[—–]/u.test(x) || tutea(x) || RESTO_AJENO.test(x));
    if (l) malHoja.push(nombre + ': «' + l.trim().slice(0, 90) + '»');
  }
  L.ok(!malHoja.length, 'las dos hojas que se mandan a imprimir (la evaluación y la prueba crítica) también van de usted: sin «corrígelos», sin «tus», sin «usa la hoja» y sin guiones largos', malHoja);
}

/* ── 10 · Recursos y la ficha ────────────────────────────────── */
async function parteFicha(nav, L) {
  const errores = [], erroresFicha = [];
  const contexto = await nav.newContext(TELEFONO);
  const page = await abreMision(contexto, errores);
  await ve(page, 's-recursos');
  /* `offsetHeight` y no el rectángulo: la pestaña entra con una animación
     que la encoge un instante. */
  const enlace = await page.evaluate(slug => { const a = document.querySelector('#s-recursos a[href*="ficha-' + slug + '"]'); return a ? { href: a.href, alto: a.offsetHeight } : null; }, SLUG);
  L.ok(enlace && enlace.href === URL_FICHA && enlace.alto >= 44, 'Recursos enlaza la ficha de la misión, con un botón que se puede tocar', enlace);
  const rec = await page.locator('#s-recursos').innerText();
  L.ok(/sale de tres fuentes/.test(rec) && /Decreto No\. 262-2011/.test(rec) && /Acuerdo Ejecutivo No\. 1358-SE-2014/.test(rec) && /Acuerdo Ejecutivo No\. 1361-SE-2014/.test(rec) && /32,754/.test(rec) && /33,533/.test(rec) && /Artículos y páginas de la Ley/.test(rec) && /Artículos y páginas del Reglamento General/.test(rec) && /Artículos y páginas del Reglamento de Centros/.test(rec) && /Detalles del impreso/.test(rec) && /Fuentes pendientes/.test(rec),
    'y trae a la vista las tres fuentes, sus artículos con sus páginas, los detalles del impreso y las fuentes pendientes');
  const listas = await page.evaluate(() => ['paginas-ley', 'paginas-reglamento-general', 'paginas-reglamento-centros', 'docente-erratas', 'docente-pendientes'].map(i => { const u = document.getElementById(i); return u ? [...u.querySelectorAll('li')].map(li => li.innerText) : []; }));
  L.ok(listas[0].length >= 5 && listas[0].every(x => /^Ley, /.test(x)) && listas[1].length >= 4 && listas[1].every(x => /^Reglamento General, /.test(x)) && listas[2].length >= 6 && listas[2].every(x => /^Reglamento de Centros, /.test(x)),
    'cada renglón de páginas empieza con su norma: «Ley», «Reglamento General» o «Reglamento de Centros»', listas.slice(0, 3).map(l => l.length));
  L.ok(listas[3].some(x => /imprime «Los Centros educativos, se clasifican:», con coma/.test(x)) && listas[3].some(x => /imprime «Proyecto Educativo Institucional»/.test(x)) && listas[3].some(x => /Dice «omitan», con «o»/.test(x)),
    'los detalles del impreso anotan la coma del artículo 7, «Proyecto Educativo Institucional» y «omitan»', listas[3].length);
  L.ok(listas[4].length >= 6 && listas[4].some(x => /Reglamento de Participación de la Comunidad Educativa/.test(x)) && listas[4].some(x => /^El Reglamento de los Educandos/.test(x)) && listas[4].some(x => /La organización del Consejo de Maestros/.test(x)),
    'y entre las fuentes pendientes están el Reglamento de Participación de la Comunidad Educativa, el Reglamento de los Educandos y la organización del Consejo de Maestros', listas[4].length);
  const otras = await page.evaluate(() => [...document.querySelectorAll('#s-recursos a[href^="../directiva-"]')].map(a => a.getAttribute('href')));
  L.ok(['d01-concurso', 'd08-pec-poa-pcc', 'pec-guia-2008', 'd14-evaluacion-0158', 'd03-estatuto', 'd09-funciones-archivo'].every(x => otras.some(h => h.includes(x))) && await page.evaluate(() => !!document.querySelector('#s-recursos a[href="../docente-ley-fundamental-aula/ley-fundamental-aula.html"]')),
    'y enlaza las otras seis misiones del concurso y «La Ley Fundamental de Educación en el aula»', otras);
  /* La carpeta de fuentes no se publica: ni un enlace a un PDF ni a `_dev/`,
     en la misión entera (no solo en Recursos). */
  const descargas = sel => [...document.querySelectorAll(sel)].map(e => e.getAttribute('href') || '').filter(h => /\.pdf(\?|#|$)|_dev\//i.test(h));
  const bajaMision = await page.evaluate('(' + descargas + ')("a[href]")');
  L.ok(!bajaMision.length, 'la misión cita las normas y no enlaza la carpeta de fuentes', bajaMision);
  L.ok(!errores.length, 'la misión no dio errores de guion ni archivos que no llegaran al abrir Recursos', errores.slice(0, 5));

  /* De aquí en adelante, la ficha. */
  const ficha = await contexto.newPage();
  vigila(ficha, erroresFicha, 'ficha, ');
  const respuesta = await ficha.goto(URL_FICHA, { waitUntil: 'load' });
  if (!respuesta || respuesta.status() >= 400) {
    L.ok(false, 'la ficha abre con sus hojas (todavía no existe: ' + RUTA_FICHA + ')', respuesta ? respuesta.status() : 'sin respuesta', true);
    await contexto.close();
    return;
  }
  const f = await ficha.evaluate(slug => {
    const qr = document.querySelector('img[src*="qr-mision-' + slug + '"]');
    return { baja: [...document.querySelectorAll('a[href]')].map(e => e.getAttribute('href')).filter(h => /\.pdf(\?|#|$)|_dev\//i.test(h)), hojas: document.querySelectorAll('.pagina').length, qr: qr ? qr.naturalWidth : 0, txt: document.body.innerText };
  }, SLUG);
  L.ok(f.hojas >= 4 && f.txt.includes(TITULO), 'la ficha abre con sus hojas y lleva el título de la misión', f.hojas, true);
  L.ok(!f.baja.length && /Decreto No\. 262-2011/.test(f.txt) && /Acuerdo Ejecutivo No\. 1358-SE-2014/.test(f.txt) && /Acuerdo Ejecutivo No\. 1361-SE-2014/.test(f.txt) && /33,533/.test(f.txt), 'dice sus tres fuentes y tampoco enlaza la carpeta de fuentes', f.baja, true);
  L.ok(f.qr > 0, 'su QR se pinta', f.qr, true);
  L.ok(/Pauta de Respuestas/.test(f.txt) && /conteste primero y compare después/.test(f.txt), 'trae una pauta para corregirse solo', undefined, true);
  L.ok(!/[—–]/.test(f.txt) && !RESTO_AJENO.test(f.txt), 'no trae guiones largos ni restos de D09', undefined, true);
  L.ok(f.txt.replace(/\s+/g, ' ').includes('La Dirección del centro educativo') && /No dice «el director»\./.test(f.txt) && f.txt.replace(/\s+/g, ' ').includes(COMA_DEL_7) && f.txt.replace(/\s+/g, ' ').includes(OMITAN) && !SIGLA_AJENA.test(f.txt),
    'y en la ficha la Ley también escribe «La Dirección del centro educativo», el artículo 7 va con su coma, el 16 con «omitan» y no se nombra ninguna plataforma', undefined, true);
  L.ok(!erroresFicha.length, 'la ficha no dio errores de guion ni archivos que no llegaran', erroresFicha.slice(0, 5), true);
  await contexto.close();
}

/* ══════════════════════════════════════════════════════════════
   El ensayo. Cada uno intercepta un archivo de la misión, le rompe una
   regla y vuelve a correr la parte que la vigila, en un navegador limpio.
   ══════════════════════════════════════════════════════════════ */
function cambia(txt, de, a) {
  if (typeof de === 'string' ? !txt.includes(de) : !de.test(txt)) throw new Error('el ensayo no encontró qué romper: ' + de);
  return txt.replace(de, a);
}
const PROPIO = '/js/d04-ley-fundamental-propio.js', DATOS = '/misiones/' + SLUG + '/js/contenido.js', CSS = '/css/d04-ley-fundamental.css', FICHA = RUTA_FICHA, PORTADA = '/js/tools/formacion-docente.js';
const conPagina = parte => async (nav, L) => { const c = await nav.newContext(TELEFONO); const p = await abreMision(c); await parte(p, L); };
/* Cuando lo roto no deja terminar la corrida, eso también es ponerse rojo:
   se anota una fila con el texto que el ensayo espera. */
const aunqueReviente = (parte, fila) => async (nav, L) => { try { await parte(nav, L); } catch (e) { L.ok(false, fila + ' (la corrida no pudo seguir)'); } };
const soloTelefono = (nav, L) => parteAncho(nav, L, [['en el teléfono', TELEFONO]]);
const ENSAYOS = [
  /* abre */
  ['la página pide un archivo que no existe', /abre sin errores de guion/, RUTA_MISION, t => cambia(t, '</body>', '<script src="js/no-existe.js"></script></body>'), parteAbre],
  ['un guion de la página revienta', /abre sin errores de guion/, RUTA_MISION, t => cambia(t, '</body>', '<script>estoNoExiste();</script></body>'), parteAbre],
  ['la página se ofrece a los buscadores', /no se ofrece a los buscadores/, RUTA_MISION, t => cambia(t, '<meta name="robots" content="noindex">', ''), parteAbre],
  ['la página carga el registro del alumno', /no carga el registro del alumno/, RUTA_MISION, t => cambia(t, '</body>', '<script src="../../js/metas-registro.js"></script></body>'), parteAbre],
  ['la página prohíbe ampliar con los dedos', /se puede ampliar con los dedos/, RUTA_MISION, t => cambia(t, 'content="width=device-width, initial-scale=1.0"', 'content="width=device-width, initial-scale=1.0, user-scalable=no"'), parteAbre],
  ['la página pierde el candado', /sin cuenta, la misión se tapa/, RUTA_MISION, t => cambia(t, /<script src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''), parteCandado],
  ['la ficha pierde el candado', /sin cuenta, la ficha se tapa/, FICHA, t => cambia(t, /<script src="\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''), parteCandado, true],
  /* portada */
  ['el botón de «Abrir la misión» vuelve a medir 35 px', /su botón abre la misión/, '/css/app.css', t => cambia(t, 'display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box;', 'display: inline-block;'), partePortada],
  ['el área le cambia el título a la misión', /por su título entero/, PORTADA, t => cambia(t, "t: '" + TITULO_AREA + "'", "t: 'D04 · Ley Fundamental'"), partePortada],
  ['la misión se adelanta a D09 en el área', /después de D01, de D08/, PORTADA, t => { const m = /\{ t: 'D04 · [\s\S]*?d04-ley-fundamental\.html' \},?/.exec(t); if (!m) throw new Error('el ensayo no encontró qué romper: el tema D04'); return cambia(t.replace(m[0], ''), "{ t: 'D09 · ", m[0].replace(/,?$/, ',') + "\n      { t: 'D09 · "); }, partePortada],
  /* pestañas y actividades */
  ['la pestaña de la sopa deja de abrir', /pestañas abren con el dedo/, RUTA_MISION, t => cambia(t, 'data-s="s-sopa" onclick="go(\'s-sopa\')"', 'data-s="s-sopa" onclick=""'), conPagina(partePestanas)],
  ['la pestaña de Afianza deja de abrir', /la pestaña «Afianza» va entre «Evaluación» y «Constancia», y abre su sección/, RUTA_MISION, t => cambia(t, 'data-s="s-afianza" onclick="go(\'s-afianza\')"', 'data-s="s-afianza" onclick=""'), conPagina(partePestanas)],
  ['la pestaña de Afianza se va detrás de la Constancia', /la pestaña «Afianza» va entre «Evaluación» y «Constancia», y abre su sección/, RUTA_MISION, t => { const b = /  <button class="nav-t"[^\n]*data-s="s-afianza"[^\n]*\n/.exec(t); if (!b) throw new Error('el ensayo no encontró qué romper: la pestaña'); return cambia(t.replace(b[0], ''), /(  <button class="nav-t"[^\n]*data-s="s-recursos"[^\n]*\n)/, b[0] + '$1'); }, conPagina(partePestanas)],
  ['los datos de Afianza no llegan y la sección queda sin montar', /«Afianza lo aprendido» abre montada/, RUTA_MISION, t => cambia(t, /  <script src="js\/afianza-datos\.js\?v=\d+"><\/script>\n/, ''), conPagina(partePestanas)],
  ['el retrato de Marta no llega', /«Afianza lo aprendido» abre montada/, '/img/d04-marta.svg', () => 'esto no es un dibujo', conPagina(partePestanas)],
  ['el botón del final de Afianza deja de abrir la Constancia', /«Afianza lo aprendido» abre montada|abre la Constancia$/, RUTA_MISION, t => { const i = t.indexOf('<div id="afianzaD04"></div>'); if (i < 0) throw new Error('el ensayo no encontró qué romper: la caja'); return t.slice(0, i) + cambia(t.slice(i), 'onclick="openDiploma()"', 'onclick="go(\'s-recursos\')"'); }, conPagina(partePestanas)],
  ['el total de secciones se queda en catorce', /la misión cuenta quince secciones/, DATOS, t => cambia(t, 'const TOTAL_SECTIONS=15;', 'const TOTAL_SECTIONS=14;'), conPagina(partePestanas)],
  ['una pestaña de la barra se achica', /cada pestaña de la barra mide 44 px/, CSS, t => t + '\n.nav .nav-t{min-height:30px !important;height:30px !important;padding:0 6px !important;font-size:10px !important}', conPagina(partePestanas)],
  ['«Siguiente» deja de pasar de tarjeta', /«Siguiente» pasa de tarjeta/, RUTA_MISION, t => cambia(t, 'onclick="nextFC()"', 'onclick=""'), conPagina(parteActividades)],
  ['las letras de la sopa dejan de responder al dedo', /se marca tocando su primera letra/, CSS, t => t + '\n#sopaGrid{pointer-events:none !important}', conPagina(parteActividades)],
  ['las letras de la sopa crecen y la sopa se sale de la pantalla', /caben en el teléfono/, CSS, t => t + '\n.sopa-cell{min-width:44px !important}', conPagina(parteActividades)],
  /* laboratorio */
  ['un fallo del laboratorio regala el artículo', /los \d+ casos se resuelven/, PROPIO, t => cambia(t, "op.porque+' Pruebe con otra opción.'", "op.porque+' Pruebe con otra opción. Lea '+caso.norma+'.'"), conPagina(parteLab)],
  ['el fallo del laboratorio solo cambia de color', /los \d+ casos se resuelven/, PROPIO, t => cambia(t, "ddAviso('lt-no','✗','Eso no sale de estas normas. '", "ddAviso('lt-no','','Eso no sale de estas normas. '"), conPagina(parteLab)],
  ['un botón del laboratorio deja de decir que está marcado', /los \d+ casos se resuelven/, PROPIO, t => cambia(t, "b.setAttribute('aria-pressed','true');", ''), conPagina(parteLab)],
  ['el acierto del laboratorio calla la norma y el artículo', /los \d+ casos se resuelven/, PROPIO, t => cambia(t, "res.appendChild(ddNodo('p','dd-norma','📜 '+caso.norma));", ''), conPagina(parteLab)],
  ['un caso se queda sin decisión correcta', /los \d+ casos se resuelven|estrella del laboratorio/, DATOS, t => cambia(t, /(k:'lab-cobro'[\s\S]*?),ok:true/, '$1,ok:false'), aunqueReviente(conPagina(parteLab), 'los 19 casos se resuelven')],
  ['el laboratorio deja de decir que su centro es inventado', /centro inventado/, RUTA_MISION, t => cambia(t, 'Ese centro es inventado:', 'Ese centro queda cerca:'), conPagina(parteLab)],
  ['el laboratorio deja de decir que cada caso se resuelve con un artículo', /se resuelve con un artículo de una de las tres normas/, RUTA_MISION, t => cambia(t, 'Cada caso se resuelve con <strong>un artículo</strong>', 'Cada caso se resuelve con <strong>lo que usted prefiera</strong>'), conPagina(parteLab)],
  ['la estrella del laboratorio se da con el primer caso', /estrella del laboratorio/, PROPIO, t => cambia(t, "ddResueltos[caso.k]=true;", "ddResueltos[caso.k]=true;fin('s-lab');"), conPagina(parteLab)],
  ['las decisiones del laboratorio se achican a 28 px', /laboratorio mide 44 px/, CSS, t => t + '\n.dd-op{min-height:28px !important;padding:2px 6px !important;font-size:11px !important;line-height:1 !important}', conPagina(parteLab)],
  ['la situación del laboratorio se sale de la pantalla', /laboratorio no se sale a lo ancho/, CSS, t => t + '\n.dd-situacion{white-space:nowrap !important}', conPagina(parteLab)],
  /* diagnóstico */
  ['el diagnóstico regala la estrella sin contestar', /no regala la estrella/, PROPIO, t => cambia(t, "if(vacias===0)fin('s-diagnostico');", "fin('s-diagnostico');"), conPagina(parteDiag)],
  ['el diagnóstico calla cuántas quedaron sin contestar', /cuántas quedaron sin contestar/, PROPIO, t => cambia(t, "if(vacias>0)res.appendChild(", "if(false)res.appendChild("), conPagina(parteDiag)],
  ['el diagnóstico deja de dar el resultado por tema', /tema por tema/, PROPIO, t => cambia(t, 'res.appendChild(caja);', ''), aunqueReviente(conPagina(parteDiag), 'y da el resultado tema por tema')],
  ['el diagnóstico marca el fallo solo con color', /nada se dice solo con color/, PROPIO, t => cambia(t, "fb.appendChild(ddAviso('lt-no','✗',", "fb.appendChild(ddAviso('lt-no','',"), conPagina(parteDiag)],
  ['el diagnóstico califica mal la selección', /da 40 de 40/, PROPIO, t => cambia(t, "return{vacia:false,ok:Number(marcado.value)===q.a};", "return{vacia:false,ok:Number(marcado.value)===q.a+1};"), conPagina(parteDiag)],
  ['el diagnóstico calla el artículo de lo que falta', /lista por tema sus tres faltas/, PROPIO, t => cambia(t, "ul.appendChild(ddNodo('li','',q.norma+': '+q.q", "ul.appendChild(ddNodo('li','',q.q"), conPagina(parteDiag)],
  ['el diagnóstico exige mayúsculas y tildes exactas', /escrita en mayúsculas vale/, PROPIO, t => cambia(t, /function ddLlano\(s\)\{return String\(s\|\|''\)\.normalize\('NFD'\)\.replace\([^)]*\)\.toLowerCase\(\)/, "function ddLlano(s){return String(s||'')"), conPagina(parteDiag)],
  ['las opciones del diagnóstico se achican', /diagnóstico mide 44 px/, CSS, t => t + '\n.dg-op{min-height:20px !important;padding:0 !important;line-height:1 !important;font-size:11px !important}', conPagina(parteDiag)],
  ['los botones del diagnóstico vuelven a la caja del examen, que los achica', /diagnóstico mide 44 px/, RUTA_MISION, t => cambia(t, '<div class="dg-acciones">', '<div class="eval-controls">'), conPagina(parteDiag)],
  ['el diagnóstico nombra un listón de 75 %', /sin nombrar un listón/, PROPIO, t => cambia(t, "'La meta aquí es 100. Le faltan '", "'Pasa el 75 % que se pide. La meta aquí es 100. Le faltan '"), conPagina(parteDiag)],
  ['el diagnóstico manda a estudiar sin decir la tarjeta', /en qué tarjeta de Aprende/, PROPIO, t => cambia(t, "'Está en '+t.seccion.replace('Guía (Aprende): ','la sección Aprende, tarjeta «')+'». En el impreso: '+t.normas+'.'", "'Repase el tema.'"), conPagina(parteDiag)],
  ['«Ir a estudiarlo» se queda arriba de Aprende y no lleva a la tarjeta', /lleva a la tarjeta de Aprende de ese tema/, PROPIO, t => cambia(t, "const h=[...document.querySelectorAll('#s-aprende .card h2')].find(x=>titulo&&x.textContent.indexOf(titulo)>=0);", 'const h=null;'), conPagina(parteDiag)],
  ['el diagnóstico deja de guardar el último resultado', /recuerda el último resultado/, PROPIO, t => cambia(t, 'ddGuardaDiagnostico(aciertos,orden.length,porTema);', ''), async (nav, L) => { const c = await nav.newContext(TELEFONO); const p = await abreMision(c); await parteDiag(p, libreta()); await parteDiagVuelve(p, L); }],
  /* evaluación */
  ['el banco grande se pierde y quedan 30 formas', /tiene 50 formas/, DATOS, t => cambia(t, /const (eval(?:TF|MC|CP|PR)Bank)Nuevo=/g, 'const $1NuevoPerdido='), aunqueReviente(conPagina(parteFormas), 'la evaluación tiene 50 formas')],
  ['la página deja de decir que hay 50 formas', /tiene 50 formas/, RUTA_MISION, t => cambia(t, 'Hay <strong>50 formas</strong> distintas.', 'Hay varias formas distintas.'), conPagina(parteFormas)],
  ['los pareados del examen dejan de partir sus renglones', /las 50 formas caben en el teléfono/, CSS, t => t + '\n.eval-match-item{white-space:nowrap !important}', conPagina(parteFormas)],
  ['una pregunta del examen pierde su artículo', /cada pregunta de las 50 formas/, DATOS, t => cambia(t, "k:'mc-componente-cual',tema:'sist',norma:'Ley, art. 15',estudia:", "k:'mc-componente-cual',tema:'sist',norma:'',estudia:"), conPagina(parteFormas)],
  ['una pregunta cita el artículo sin decir de qué norma es', /cada pregunta de las 50 formas/, DATOS, t => cambia(t, "k:'mc-72-asociacion',tema:'gob',norma:'Reglamento de Centros, art. 72',estudia:", "k:'mc-72-asociacion',tema:'gob',norma:'art. 72',estudia:"), conPagina(parteFormas)],
  ['una pregunta manda a una tarjeta de Aprende que no existe', /cada pregunta de las 50 formas/, DATOS, t => cambia(t, "k:'tf-omitan',tema:'grat',norma:'Ley, art. 16',estudia:'Guía (Aprende): Los doscientos días'", "k:'tf-omitan',tema:'grat',norma:'Ley, art. 16',estudia:'Guía (Aprende): Los días'"), conPagina(parteFormas)],
  ['una pregunta del examen vuelve a dar la página', /cada pregunta de las 50 formas/, DATOS, t => cambia(t, "k:'mc-72-asociacion',tema:'gob',norma:'Reglamento de Centros, art. 72',estudia:", "k:'mc-72-asociacion',tema:'gob',norma:'Reglamento de Centros, art. 72, pág. 9',estudia:"), conPagina(parteFormas)],
  ['el panel de «qué falta» no aparece al calificar', /aparece el panel/, PROPIO, t => cambia(t, "despues('gradeEval',ddPintaFalta);", ''), conPagina(parteEval)],
  ['el panel calla cuántos puntos faltan', /faltan 10 puntos/, PROPIO, t => cambia(t, "le faltan '+(100-nota)+' puntos, que son '", "revise: '"), conPagina(parteEval)],
  ['el panel calla el artículo de cada fallo', /lista cada fallo en su tema/, PROPIO, t => cambia(t, "'Lo dice: '+f.it.norma+'. Se estudia en: '", "'Se estudia en: '"), conPagina(parteEval)],
  ['el panel nombra un listón de 75 %', /ningún listón de aprobado/, PROPIO, t => cambia(t, "'Sacó '+nota+' de 100. La meta aquí es 100:", "'Sacó '+nota+' de 100. Pasa el 75 %. La meta aquí es 100:"), conPagina(parteEval)],
  ['el fallo de la evaluación solo cambia de color', /con su ✗/, PROPIO, t => cambia(t, "panel.appendChild(ddAviso('lt-no','✗',\n    'Sacó '", "panel.appendChild(ddAviso('lt-no','',\n    'Sacó '"), conPagina(parteEval)],
  ['el panel se queda en pantalla con otra forma', /el panel se borra/, PROPIO, t => cambia(t, "despues('genEval',()=>oculta('faltaPanel'));", ''), conPagina(parteEval)],
  ['el botón del panel deja de llevar a la tarjeta del fallo', /lleva a la tarjeta de Aprende que nombra el fallo/, PROPIO, t => cambia(t, "const h=[...document.querySelectorAll('#s-aprende .card h2')].find(x=>titulo&&x.textContent.indexOf(titulo)>=0);", 'const h=null;'), conPagina(parteEval)],
  ['la prueba crítica no dice qué falta', /qué dos secciones no llegaron/, PROPIO, t => cambia(t, "despues('calcCritTotal',ddPintaFaltaCritica);", ''), conPagina(parteCrit)],
  /* cabe y se toca */
  ['un párrafo de Aprende se sale de la pantalla', /se sale a lo ancho en el teléfono/, CSS, t => t + '\n#s-aprende .card p{white-space:nowrap !important}', soloTelefono],
  ['los botones de las actividades se achican', /los botones de cada pestaña miden 44 px/, CSS, t => t + '\n.btn{min-height:30px !important;height:30px !important;padding:0 8px !important;font-size:11px !important;line-height:1 !important}', soloTelefono],
  ['la tabla del artículo 7 deja de deslizarse dentro de su caja', /se sale a lo ancho en el teléfono|se deslizan dentro de su caja/, RUTA_MISION, t => cambia(t, /<div style="overflow-x:auto;">(\s*<table class="tabla-guia" id="tabla-articulo-7">)/, '<div>$1'), soloTelefono],
  ['la tabla ancha deja de avisar que sigue hacia la derecha', /avisa que sigue hacia la derecha/, PROPIO, t => cambia(t, "if(sobra&&!tiene)caja.parentNode.insertBefore(ddNodo('p','tabla-aviso',AVISO),caja);", ''), soloTelefono],
  ['el aviso de deslizar sale también en la tabla que cabe', /avisa que sigue hacia la derecha/, PROPIO, t => cambia(t, 'const sobra=caja.scrollWidth>caja.clientWidth+8;', 'const sobra=true;'), soloTelefono],
  /* lo que se lee */
  ['un párrafo de Aprende trae un guion largo', /no hay guiones largos/, RUTA_MISION, t => cambia(t, 'La misión no añade ni quita esos signos.', 'La misión no añade — ni quita — esos signos.'), conPagina(parteTexto)],
  ['un caso del laboratorio trae un guion largo', /no hay guiones largos/, DATOS, t => cambia(t, 'En la matrícula, una docente pide a cada familia cien lempiras', 'En la matrícula – una docente – pide a cada familia cien lempiras'), conPagina(parteTexto)],
  ['una tarjeta de Aprende tutea', /no hay tuteo/, RUTA_MISION, t => cambia(t, 'Hay que conocer las dos,', 'Tienes que conocer las dos,'), conPagina(parteTexto)],
  ['una pregunta del diagnóstico tutea', /no hay tuteo/, DATOS, t => cambia(t, "q:'¿Cuántos componentes conforman el Sistema Nacional de Educación?'", "q:'¿Sabes cuántos componentes conforman el Sistema Nacional de Educación?'"), conPagina(parteTexto)],
  ['la capa que pasa a usted las frases del motor se apaga', /no hay tuteo/, PROPIO, t => cambia(t, 'if(s!==v)n.nodeValue=s;', ''), conPagina(parteTexto)],
  ['las instrucciones de la prueba crítica vuelven a tutear', /sus instrucciones van de usted/, PROPIO, t => cambia(t, 'if(s!==v)n.nodeValue=s;', ''), conPagina(parteCrit)],
  /* de usted, lo del motor */
  ['la lista de frases de usted se vacía y el quiz vuelve a decir «Selecciona»', /verificar sin elegir dice «Seleccione una respuesta\.»/, PROPIO, t => cambia(t, '/* DE_TU:FIN */', '/* DE_TU:FIN */\nDD_DE_TU_A_USTED.length=0;'), conPagina(parteDeUsted)],
  ['la lista de frases de usted se vacía y las pruebas vuelven a tutear', /en la evaluación no queda tuteo ni guion largo/, PROPIO, t => cambia(t, '/* DE_TU:FIN */', '/* DE_TU:FIN */\nDD_DE_TU_A_USTED.length=0;'), conPagina(parteDeUsted)],
  ['la prueba crítica vuelve a decir «Corrige el error»', /dice «II\. Corrija el error»/, PROPIO, t => cambia(t, "['II. Corrige el error','II. Corrija el error'],", ''), conPagina(parteDeUsted)],
  ['los grupos del selector vuelven a llevar raya', /se leen «1 a 10»/, PROPIO, t => cambia(t, /if\(\/\^\\d\+[^/]+\\d\+\$\/\.test\(s\)\)s=s\.replace\([^)]*\);/, ''), conPagina(parteDeUsted)],
  ['el rótulo del selector vuelve a decir «Elige la forma»', /su rótulo dice «Elija la forma»/, PROPIO, t => cambia(t, "['Elige la forma','Elija la forma'],", ''), conPagina(parteDeUsted)],
  ['los renglones para escribir dejan de corregirse', /«Escriba el efecto\.\.\.» y «Escriba la causa\.\.\.»/, PROPIO, t => cambia(t, 'if(v){const s=ddAUsted(v);if(s!==v)el.setAttribute(a,s);}', ''), conPagina(parteDeUsted)],
  ['el aviso emergente vuelve a decir «¡Sigue practicando!»', /aviso emergente de la prueba crítica/, PROPIO, t => cambia(t, "['¡Sigue practicando!','¡Siga practicando!'],", ''), conPagina(parteDeUsted)],
  ['la hoja impresa deja de pasar por la capa de usted', /las dos hojas que se mandan a imprimir/, PROPIO, t => cambia(t, 'w.document.write=function(html){return escribe.call(w.document,ddAUsted(String(html)));};', ''), conPagina(parteDeUsted)],
  ['el laboratorio se queda con el centro de D09', /no quedan textos de D09/, DATOS, t => cambia(t, /Cerro de Tinta/g, 'Río de Letras'), conPagina(parteTexto)],
  ['Aprende se queda con los libros de registro de D09', /no quedan textos de D09/, RUTA_MISION, t => cambia(t, FRASE, FRASE + ' Así se llevan los libros de registro.'), conPagina(parteTexto)],
  ['a «Fronterizos» se le pone su punto y coma en pantalla', /el artículo 7 se lee completo y como está impreso/, RUTA_MISION, t => cambia(t, 'e) Fronterizos</li>', 'e) Fronterizos;</li>'), conPagina(parteTexto)],
  ['el artículo 7 sale en pantalla sin su coma', /el artículo 7 se lee completo y como está impreso/, RUTA_MISION, t => cambia(t, /(id="articulo-7"[\s\S]*?)«Los Centros educativos, se clasifican:»/, '$1«Los Centros educativos se clasifican:»'), conPagina(parteTexto)],
  ['la lista del artículo 7 pierde una clasificación', /el artículo 7 se lee completo y como está impreso/, RUTA_MISION, t => cambia(t, /<li>(?:<[^>]+>)*«Por los educandos que atiende en:»[\s\S]*?<\/li>\s*/, ''), conPagina(parteTexto)],
  ['la tabla del artículo 7 pierde un numeral', /la tabla del artículo 7 trae sus siete numerales/, RUTA_MISION, t => cambia(t, /(id="tabla-articulo-7"[\s\S]*?)<tr><td>[\s\S]*?<\/tr>/, '$1'), conPagina(parteTexto)],
  ['Aprende deja de avisar que la Ley no dice «el director»', /avisa que la Ley no dice «el director»/, RUTA_MISION, t => cambia(t, '<strong>Dice «La Dirección del centro educativo». No dice «el director».</strong>', '<strong>Le habla a quien dirige.</strong>'), conPagina(parteTexto)],
  ['una tarjeta de Aprende le da el presupuesto a «el director»', /habla de «el director» si no es entre comillas/, RUTA_MISION, t => cambia(t, FRASE, FRASE + ' El director elabora el presupuesto.'), conPagina(parteTexto)],
  ['Recursos le da el informe a «la directora»', /habla de «el director» si no es entre comillas/, RUTA_MISION, t => cambia(t, 'No se inventa.</li>', 'No se inventa. La directora manda el informe.</li>'), conPagina(parteTexto)],
  ['un dato se apoya en el SACE', /ningún manual del SACE/, DATOS, t => cambia(t, "{w:'Las tres normas de esta misión',a:'", "{w:'Las tres normas de esta misión',a:'Eso se hace en el SACE. "), conPagina(parteTexto)],
  ['Aprende manda a subir el informe al SACE', /ningún manual del SACE/, RUTA_MISION, t => cambia(t, FRASE, FRASE + ' Eso se sube al SACE.'), conPagina(parteTexto)],
  ['al artículo 7 de la Ley se le quita «o en especie»', /las dos frases de la gratuidad se leen como están impresas/, RUTA_MISION, t => cambia(t, /(id="la-gratuidad"[\s\S]*?)contribuciones económicas o en especie por parte/, '$1contribuciones económicas por parte'), conPagina(parteTexto)],
  ['al artículo 8 se le cambia el «no excluye»', /las dos frases de la gratuidad se leen como están impresas/, RUTA_MISION, t => cambia(t, /(id="la-gratuidad"[\s\S]*?)La condición de centro oficial no excluye las aportaciones financieras/, '$1La condición de centro oficial permite las aportaciones financieras'), conPagina(parteTexto)],
  ['en el artículo 16 se copia «emitan»', /avisa de «omitan», con «o»/, RUTA_MISION, t => cambia(t, /(id="doscientos-dias"[\s\S]*?)omitan cumplir/, '$1emitan cumplir'), conPagina(parteTexto)],
  ['la pantalla deja de avisar de la «o» de «omitan»', /avisa de «omitan», con «o»/, RUTA_MISION, t => cambia(t, 'No dice «emitan».', ''), conPagina(parteTexto)],
  ['el aviso de las formas del consejo calla que la Ley no dice «Escolar»', /cada forma del consejo se lee con su artículo/, RUTA_MISION, t => cambia(t, 'No lleva «Escolar».', ''), conPagina(parteTexto)],
  ['la pantalla afirma que los dos proyectos son lo mismo', /cada forma del consejo se lee con su artículo/, RUTA_MISION, t => cambia(t, 'esta misión tampoco lo afirma', 'son lo mismo'), conPagina(parteTexto)],
  ['la pantalla deja de decir que la organización del Consejo de Maestros sería inventada', /no le inventa una organización al Consejo de Maestros/, RUTA_MISION, t => cambia(t, 'sería inventada', 'se verá después'), conPagina(parteTexto)],
  /* Recursos y la ficha */
  ['Recursos deja de enlazar la ficha', /Recursos enlaza la ficha/, RUTA_MISION, t => cambia(t, 'href="../../fichas/ficha-' + SLUG + '.html"', 'href="../../fichas/"'), parteFicha],
  ['Recursos enlaza el PDF de la carpeta de fuentes', /no enlaza la carpeta de fuentes/, RUTA_MISION, t => cambia(t, 'id="docente-pendientes">', 'id="docente-pendientes"><li><a href="../../_dev/leyes/ley-fundamental-educacion-decreto-262-2011.pdf">Descargar la Ley</a></li>'), parteFicha],
  ['Recursos deja de listar las fuentes pendientes', /las fuentes pendientes/, RUTA_MISION, t => cambia(t, '>Fuentes pendientes<', '>Otros datos<'), parteFicha],
  ['un renglón de páginas calla de qué norma es', /cada renglón de páginas empieza con su norma/, RUTA_MISION, t => cambia(t, '<li><strong>Ley, arts. 44 y 45, pág. 10:</strong>', '<li><strong>Arts. 44 y 45, pág. 10:</strong>'), parteFicha],
  ['los detalles del impreso callan la coma del artículo 7', /anotan la coma del artículo 7/, RUTA_MISION, t => cambia(t, /(id="docente-erratas"[\s\S]*?), con coma\./, '$1.'), parteFicha],
  ['las fuentes pendientes callan el Reglamento de los Educandos', /el Reglamento de los Educandos y la organización/, RUTA_MISION, t => cambia(t, /(id="docente-pendientes"[\s\S]*?)El Reglamento de los Educandos/, '$1Otro reglamento'), parteFicha],
  ['la ficha enlaza el PDF de la carpeta de fuentes', /tampoco enlaza la carpeta de fuentes/, FICHA, t => cambia(t, '</body>', '<a href="../_dev/leyes/ley-fundamental-educacion-decreto-262-2011.pdf">La Ley</a></body>'), parteFicha, true],
  ['el QR de la ficha apunta a una imagen que no existe', /su QR se pinta/, FICHA, t => cambia(t, 'qr-mision-' + SLUG + '.png', 'qr-mision-' + SLUG + '-x.png'), aunqueReviente(parteFicha, 'su QR se pinta'), true],
  ['la ficha manda a subir el informe al SACE', /en la ficha la Ley también escribe/, FICHA, t => cambia(t, '</body>', '<p>El informe se sube al SACE.</p></body>'), parteFicha, true],
  ['la ficha pierde su aviso de «el director»', /en la ficha la Ley también escribe/, FICHA, t => cambia(t, 'No dice «el director».', 'Le habla a quien dirige.'), parteFicha, true]
];

/* ── a correr ────────────────────────────────────────────────── */
(async () => {
  const nav = await abrir();
  const L = libreta();
  const pinta = f => console.log((f.bien ? '  ✓ ' : '  ✘ ') + f.txt + (f.extra !== undefined && (!f.bien || typeof f.extra === 'number') ? '  → ' + JSON.stringify(f.extra) : ''));
  const paso = async (titulo, hacer) => {
    const desde = L.filas.length;
    console.log('\n── ' + titulo + ' ──');
    try { await hacer(); } catch (e) { L.ok(false, 'esta parte no pudo terminar', String(e && e.message || e).split('\n')[0]); }
    L.filas.slice(desde).forEach(pinta);
  };

  /* ¿Ya está armada la ficha? Si no, lo suyo se cuenta aparte. */
  const hayFicha = await (async () => { const c = await nav.sinMaestro(TELEFONO); const r = await c.request.get(URL_FICHA).catch(() => null); await c.close(); return !!r && r.status() < 400; })();

  console.log('\n════════ DIRECTIVA DOCENTE · D04 · LEY FUNDAMENTAL DE EDUCACIÓN, SU REGLAMENTO GENERAL Y EL REGLAMENTO DE CENTROS EDUCATIVOS · navegador ════════');
  if (!hayFicha) console.log('\n  ⚠️ La ficha (' + RUTA_FICHA + ') todavía no existe: lo que depende de ella saldrá en rojo y se cuenta aparte.');
  await paso('1 · Abre, y solo con cuenta', async () => { await parteAbre(nav, L); await parteCandado(nav, L); });
  await paso('2 · Se llega desde las Misiones del maestro', () => partePortada(nav, L));
  const errores = [];
  const contexto = await nav.newContext(TELEFONO);
  const page = await abreMision(contexto, errores);
  await paso('3 · Las pestañas y sus actividades', async () => { await partePestanas(page, L); await parteActividades(page, L); });
  await paso('4 · El laboratorio: aplique las tres normas en su centro', () => parteLab(page, L));
  await paso('5 · El diagnóstico de entrada', async () => { await parteDiag(page, L); await parteDiagVuelve(page, L); });
  await paso('6 · La evaluación: 50 formas y, al calificar, qué falta para el 100 %', async () => { await parteFormas(page, L); await parteEval(page, L); });
  await paso('7 · Pensamiento crítico', () => parteCrit(page, L));
  await paso('8 · Cabe en el teléfono y en la tableta', () => parteAncho(nav, L, [['en el teléfono', TELEFONO], ['en la tableta', TABLETA]]));
  await paso('9 · Lo que se lee: usted, las palabras del impreso, el artículo 7, la gratuidad y los doscientos días', () => parteTexto(page, L));
  await paso('9b · De usted también lo que escribe el motor compartido', () => parteDeUsted(page, L));
  await paso('10 · Recursos y la ficha', () => parteFicha(nav, L));
  L.ok(!errores.length, 'en todo el recorrido no hubo errores de guion ni de consola, ni archivos que no llegaran', errores.slice(0, 6));
  pinta(L.filas[L.filas.length - 1]);
  await contexto.close();
  const rojas = L.filas.filter(f => !f.bien);
  const fallos = rojas.filter(f => !f.deFicha).length, fallosFicha = rojas.filter(f => f.deFicha).length;

  console.log('\n── Ensayo: cada regla, rota de verdad en el navegador ──');
  let ciegos = 0, ciegosFicha = 0;
  /* Cada ensayo abre su propia página con un archivo roto y no comparte
     nada con los demás, así que van de tres en tres. Uno tras otro eran
     siete minutos, y la tarea de navegador del CI ya rozaba su tope de una
     hora. El resultado se pinta en el orden de la lista, no en el que
     terminan. */
  const DE_A = 3;
  async function ensaya([que, debe, archivo, rompe, parte, deFicha]) {
    if (deFicha && !hayFicha) return { que, espera: true };
    const E = libreta();
    let nota = '';
    const suyos = [];
    /* El navegador del ensayo sirve el archivo roto a quien lo pida. */
    const roto = Object.create(nav);
    const arma = hacer => async o => {
      const c = await hacer(o);
      suyos.push(c);
      await c.route(u => u.pathname.endsWith(archivo), async ruta => {
        const r = await ruta.fetch();
        let cuerpo = await r.text();
        try { cuerpo = rompe(cuerpo); } catch (e) { nota = e.message; }
        await ruta.fulfill({ response: r, body: cuerpo });
      });
      return c;
    };
    roto.newContext = arma(nav.newContext.bind(nav));
    roto.sinMaestro = arma(nav.sinMaestro.bind(nav));
    try { await parte(roto, E); } catch (e) { nota = nota || 'la corrida reventó: ' + String(e && e.message || e).split('\n')[0]; }
    for (const c of suyos) await c.close().catch(() => {});
    const rojasE = E.filas.filter(f => !f.bien);
    const vio = !/no encontró qué romper/.test(nota) && rojasE.some(f => debe.test(f.txt));
    return { que, vio, nota, rojasE };
  }
  const salidas = new Array(ENSAYOS.length);
  let turno = 0;
  await Promise.all(Array.from({ length: DE_A }, async () => {
    while (turno < ENSAYOS.length) { const i = turno++; salidas[i] = await ensaya(ENSAYOS[i]); }
  }));
  for (const s of salidas) {
    if (s.espera) { ciegosFicha++; console.log('  ⏸ no se puede ensayar sin la ficha: ' + s.que); continue; }
    if (!s.vio) ciegos++;
    console.log((s.vio ? '  ✓ ' : '  ✘ ') + 'se pone roja si ' + s.que + (s.vio ? '' : '  → ' + (s.nota || 'salieron rojas: ' + JSON.stringify(s.rojasE.map(f => f.txt)))));
  }

  await nav.close();
  if (fallos || ciegos || fallosFicha || ciegosFicha) {
    const partes = [];
    if (fallos) partes.push(fallos + ' fallo(s) en la misión');
    if (ciegos) partes.push(ciegos + ' regla(s) que no se ponen rojas cuando deben');
    if (fallosFicha) partes.push(fallosFicha + ' fallo(s) de la ficha' + (hayFicha ? '' : ', que todavía no existe'));
    if (ciegosFicha) partes.push(ciegosFicha + ' ensayo(s) que esperan a la ficha');
    console.log('\n❌ ' + partes.join('; ') + '.\n');
    process.exit(1);
  }
  console.log('\n✅ TODO EN VERDE: la misión solo abre con cuenta, sus dieciséis pestañas abren y caben en el teléfono, el laboratorio y el diagnóstico se resuelven con el dedo, al calificar se dice qué falta para el 100 %, el artículo 7 se lee completo y con su coma, la Ley escribe «La Dirección del centro educativo» y no «el director», la gratuidad lleva sus dos frases, el artículo 16 dice «omitan» y al Consejo de Maestros no se le inventa una organización.\n');
})().catch(e => { console.error('\n✘ La sonda reventó: ' + (e && e.stack || e)); process.exit(1); });
