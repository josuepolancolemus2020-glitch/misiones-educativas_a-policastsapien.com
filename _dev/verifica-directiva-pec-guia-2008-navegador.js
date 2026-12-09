#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Directiva Docente «Cómo se elabora el PEC, según la
   Guía metodológica de 2008», abierta y tocada
   ------------------------------------------------------------
   verifica-directiva-pec-guia-2008 lee los archivos. Esta abre la
   misión en un teléfono de 360 px y la recorre con el dedo, porque lo
   que más se rompe de un laboratorio no se ve leyendo: un botón que no
   responde, un aviso que solo cambia de color, un panel que no aparece.

   1. ABRE SIN TROPIEZOS, y solo con cuenta: sin ella, la misión y su
      ficha se tapan y dicen dónde entrar.
   2. SE LLEGA DESDE «MISIONES DEL MAESTRO», por el área «Concurso de
      Directiva», junto a D01 y D08, y el alumno no la encuentra en la
      portada.
   3. ⚠️ EL LABORATORIO SE RESUELVE ENTERO, CASO POR CASO: es recorrer
      los 7 pasos de la guía en un centro inventado, y lo dice. Con la
      decisión equivocada sale un ✗ que dice por qué y NO regala ni la
      decisión correcta ni la cita; con la correcta, un ✓ con su razón
      y su parte de la guía. El botón dice si está marcado (aria-pressed), la tira
      de casos lleva la cuenta y la estrella llega con el último.
   4. ⚠️ EL DIAGNÓSTICO DICE POR TEMA QUÉ FALTA. Sin contestar nada no
      regala la estrella y lo dice; contestado con tres fallos de un
      mismo tema, ese tema los lista con su parte de la guía y manda a la tarjeta
      de Aprende; los otros salen completos. Acepta la respuesta sin
      tilde. Al volver, recuerda el último resultado.
   5. ⚠️ AL CALIFICAR SE DICE QUÉ FALTA PARA EL 100 %. Con 90 dice que
      faltan 10 puntos, y lista cada fallo con su número, su parte de
      la guía y dónde se estudia; con 70, que faltan 30; con 100, que no
      falta nada. No nombra ningún listón de aprobado: la guía no trae
      ninguno. Una forma nueva borra el panel. Vale igual para una forma
      del banco grande.
   6. LA PRUEBA DE PENSAMIENTO CRÍTICO dice qué secciones no llegaron a
      20 y cuántos puntos faltan.
   7. SE TOCA Y CABE: todo lo que se toca mide 44 px o más y nada se
      sale a lo ancho, en el teléfono ni en una tableta. Nada se dice
      solo con color.
   8. LA FICHA ABRE con sus hojas y su QR pintado, y Recursos lleva a
      ella. Ni la misión ni la ficha ofrecen la guía para descargar: su
      aviso pide permiso escrito de sus autores.
   9. «AFIANZA LO APRENDIDO» TIENE SU PESTAÑA, entre «Evaluación» y
      «Constancia», y al tocarla abre su sección ya montada: la tarjeta
      de Marta, las dos tandas y las ocho actividades de la primera. La
      Constancia sigue abriendo, desde la barra y desde el botón con
      que termina la sección. Lo de dentro de cada actividad lo recorre
      verifica-afianza-navegador-mixta-2.

   AL FINAL SE ENSAYA, Y EN EL NAVEGADOR DE VERDAD: se intercepta un
   archivo de la misión, se le rompe una regla y se vuelve a recorrer la
   parte que la vigila. Si esa parte no se pone roja, la sonda falla.

   Uso:  node _dev/servidor-estatico.js   (en otra terminal)
         node _dev/verifica-directiva-pec-guia-2008-navegador.js
   ============================================================ */
'use strict';

const { abrir, SIN_SW } = require('./lib-navegador');

const BASE = process.env.METAS_BASE || process.env.BASE || 'http://localhost:8123';
const RUTA_MISION = '/misiones/directiva-pec-guia-2008/pec-guia-2008.html';
const URL_MISION = BASE + RUTA_MISION;
const URL_FICHA = BASE + '/fichas/ficha-directiva-pec-guia-2008.html';
const TITULO = 'Cómo se elabora el PEC, según la Guía metodológica de 2008';
/* La única fuente, como la cita la misión: con su parte (el paso, la
   Introducción, el Glosario…). La página impresa queda en Recursos: si una
   cita la vuelve a traer, no pasa. */
const NORMA = /Guía del PEC \(2008\), (paso [1-7](?:; paso [1-7])?|Introducción|Presentación|Glosario|Anexo)(?!\d)(?![^;\n]*págs?\. \d)/;
const NORMA_AL_EMPEZAR = new RegExp('^' + NORMA.source);
/* Cómo dice la pantalla dónde se estudia: el dato guarda «Guía (Aprende):
   <tarjeta>» (así lo exigen las sondas de todas las misiones) y la pantalla
   lo llama «la sección Aprende», para que «la guía» sea siempre la de 2008. */
const dondeSeLee = d => String(d || '').replace('Guía (Aprende): ', 'la sección Aprende, tarjeta «') + '»';
const TELEFONO = { ...SIN_SW, viewport: { width: 360, height: 760 }, hasTouch: true };
const TABLETA = { ...SIN_SW, viewport: { width: 768, height: 1024 }, hasTouch: true };

/* Una corrida junta sus filas; el ensayo las lee para saber qué se puso rojo. */
function libreta() {
  const filas = [];
  const ok = (bien, txt, extra) => filas.push({ bien: !!bien, txt, extra });
  return { filas, ok };
}
function vigila(page, errores, de) {
  page.on('pageerror', e => errores.push((de || '') + 'error de guion: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && r.url().indexOf(BASE) === 0) errores.push((de || '') + r.status() + ' ' + r.url().slice(BASE.length)); });
}
const quitaAviso = page => page.evaluate(() => { const a = document.getElementById('metasIdModal'); if (a) a.remove(); });

async function abreMision(contexto, errores) {
  const page = await contexto.newPage();
  if (errores) vigila(page, errores);
  await page.goto(URL_MISION, { waitUntil: 'load' });
  await page.waitForFunction(() => typeof go === 'function' && typeof laboratorioDirector === 'object' && document.querySelectorAll('#labDirector .dd-op').length > 0);
  await quitaAviso(page);
  return page;
}
const estrella = (page, id) => page.evaluate(s => { const b = document.querySelector('[data-s="' + s + '"]'); return !!b && b.classList.contains('done'); }, id);
const ve = async (page, id) => { await page.evaluate(s => go(s), id); await page.waitForSelector('#' + id + '.active'); await quitaAviso(page); };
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

/* ── 1 · abre, y solo con cuenta ─────────────────────────────── */
async function parteAbre(nav, L) {
  const errores = [];
  const contexto = await nav.newContext(TELEFONO);
  const page = await abreMision(contexto, errores);
  L.ok((await page.title()).includes(TITULO) && await page.evaluate(t => TEXTOS.titulo === t, TITULO), 'la página es la de la misión');
  L.ok(await page.evaluate(() => !document.getElementById('solo-docente-aviso') && document.querySelector('main').offsetHeight > 0), 'con cuenta de maestro se ve entera');
  L.ok(!errores.length, 'abre sin errores de guion ni archivos que no lleguen', errores.slice(0, 5));
  await contexto.close();
}
async function parteCandado(nav, L) {
  const sin = await nav.sinMaestro(TELEFONO);
  for (const [nombre, url, cuerpo] of [['la misión', URL_MISION, '#main-content'], ['la ficha', URL_FICHA, '.doc']]) {
    const p = await sin.newPage();
    await p.goto(url, { waitUntil: 'load' });
    const e = await p.evaluate(sel => {
      const aviso = document.getElementById('solo-docente-aviso'), c = document.querySelector(sel), a = aviso && aviso.querySelector('a');
      return { aviso: !!aviso && aviso.offsetHeight > 0, tapada: !c || c.offsetHeight === 0, texto: aviso ? aviso.innerText : '', boton: a ? a.offsetHeight : 0 };
    }, cuerpo);
    L.ok(e.aviso && e.tapada && /maestro/i.test(e.texto) && e.boton >= 44, 'sin cuenta, ' + nombre + ' se tapa y dice dónde entrar', e);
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
  const area = await p.evaluate(() => {
    const a = document.querySelector('#mf-content a.mf-tema-btn[href*="directiva-pec-guia-2008"]');
    const chip = document.querySelector('#mf-content [data-mfarea="directiva"]');
    return { titulo: (document.querySelector('#mf-content .mf-area-t') || {}).innerText, href: a ? a.getAttribute('href') : '', alto: a ? a.offsetHeight : 0, chip: chip ? chip.offsetHeight : 0,
      temas: [...document.querySelectorAll('#mf-content .mf-tema-listo .mf-tema-t')].map(t => t.innerText),
      tema: a && a.closest('.mf-tema-listo') ? (a.closest('.mf-tema-listo').querySelector('.mf-tema-t') || {}).innerText : '', ancho: document.documentElement.scrollWidth <= innerWidth + 1 };
  });
  L.ok(area.titulo === 'Concurso de Directiva Docente' && (area.tema || '').trim() === TITULO, 'en «Misiones del maestro» está el área «Concurso de Directiva Docente» con esta misión, por su título entero', area);
  const lugar = re => area.temas.findIndex(t => re.test(t));
  L.ok(lugar(/^D01 · /) >= 0 && lugar(/^D08 · /) > lugar(/^D01 · /) && area.temas.findIndex(t => t.trim() === TITULO) > lugar(/^D08 · /), 'y va junto a D01 y D08, después de ellas', area.temas);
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
    enlaces: document.querySelectorAll('a[href*="pec-guia-2008"]').length,
    texto: /Directiva Docente/.test(document.body.innerText)
  }));
  L.ok(alumno.catalogo === 0 && !alumno.rutas && alumno.enlaces === 0 && !alumno.texto, 'sin cuenta, la portada no la tiene en el catálogo, ni en una ruta, ni enlazada, ni nombrada', alumno);
  await sin.close();
}

/* ── 3 · el laboratorio ──────────────────────────────────────── */
async function parteLab(page, L) {
  await ve(page, 's-lab');
  const casos = await page.evaluate(() => laboratorioDirector.casos.map(c => ({ k: c.k, titulo: c.titulo, norma: c.norma, ops: c.opciones.map(o => ({ t: o.t, ok: o.ok, porque: o.porque })) })));
  const N = casos.length;
  L.ok(N >= 8 && await page.locator('#labDirector .dd-chip').count() === N, 'el laboratorio pinta un botón por cada caso', N);
  const cabezaLab = await page.locator('#s-lab').innerText();
  L.ok(/construya el PEC en 7 pasos/i.test(cabezaLab) && /Río de Letras/.test(cabezaLab) && /inventado: no existe/.test(cabezaLab), 'y dice que es un caso guiado: recorrer los 7 pasos en un centro inventado');
  const mal = [];
  let estrellaAntes = false;
  for (let i = 0; i < N; i++) {
    const c = casos[i];
    await page.locator('#labDirector .dd-chip').nth(i).tap();
    const pintado = await page.locator('#labDirector').innerText();
    if (!pintado.includes('Caso ' + (i + 1) + ' de ' + N) || !pintado.includes(c.titulo)) mal.push((i + 1) + ': no pinta el caso');
    const iMal = c.ops.findIndex(o => !o.ok), iBien = c.ops.findIndex(o => o.ok);
    await page.locator('#labDirector .dd-op').nth(iMal).tap();
    const fallo = await page.evaluate(() => ({ txt: document.querySelector('#labDirector .dd-res').innerText, marcados: [...document.querySelectorAll('#labDirector .dd-op')].map(b => b.getAttribute('aria-pressed')) }));
    if (!/^✗/.test(fallo.txt.trim())) mal.push((i + 1) + ': el fallo no lleva su ✗');
    if (!fallo.txt.includes(c.ops[iMal].porque)) mal.push((i + 1) + ': el fallo no dice por qué');
    if (fallo.txt.includes(c.ops[iBien].t) || fallo.txt.includes(c.norma)) mal.push((i + 1) + ': el fallo regala la decisión correcta o su cita');
    if (fallo.marcados.filter(x => x === 'true').length !== 1 || fallo.marcados[iMal] !== 'true') mal.push((i + 1) + ': el botón no dice que está marcado');
    if (i === N - 1) estrellaAntes = await estrella(page, 's-lab');
    await page.locator('#labDirector .dd-op').nth(iBien).tap();
    const acierto = await page.evaluate(n => ({ txt: document.querySelector('#labDirector .dd-res').innerText, chip: document.querySelectorAll('#labDirector .dd-chip')[n].innerText,
      nombre: document.querySelectorAll('#labDirector .dd-chip')[n].getAttribute('aria-label') }), i);
    if (!/^✓/.test(acierto.txt.trim()) || !acierto.txt.includes(c.ops[iBien].porque) || !acierto.txt.includes(c.norma)) mal.push((i + 1) + ': el acierto no trae ✓, razón y parte de la guía');
    if (!/^✓/.test(acierto.chip.trim()) || !/resuelto/.test(acierto.nombre)) mal.push((i + 1) + ': la tira no anota el caso resuelto');
  }
  L.ok(!mal.length, 'los ' + N + ' casos se resuelven: el fallo lleva ✗ y su razón y no regala nada; el acierto lleva ✓, razón y parte de la guía', mal.slice(0, 5));
  const fin = await page.locator('#labDirector .dd-res').innerText();
  L.ok(!estrellaAntes && fin.includes('Resolvió los ' + N + ' casos') && await estrella(page, 's-lab'), 'la estrella del laboratorio llega al resolver el último caso, no antes', [estrellaAntes, fin.slice(-80)]);
  const pequenos = await chicos(page, '#s-lab button');
  L.ok(!pequenos.length, 'todo lo que se toca en el laboratorio mide 44 px o más', pequenos.slice(0, 4));
  const anchoLab = await fuera(page, '#s-lab');
  L.ok(!anchoLab.length, 'y el laboratorio no se sale a lo ancho del teléfono', anchoLab);
}

/* ── 4 · el diagnóstico ──────────────────────────────────────── */
async function parteDiag(page, L) {
  await ve(page, 's-diagnostico');
  const banco = await page.evaluate(() => ({ items: diagnosticoBanco, temas: temasDirectiva.map(t => ({ id: t.id, nombre: t.nombre })),
    orden: [...document.querySelectorAll('#diagOut .dg-item')].map(f => f.dataset.k) }));
  const temaDe = k => banco.items.find(q => q.k === k).tema;
  L.ok(banco.orden.length === 40 && new Set(banco.orden.slice(0, 4).map(temaDe)).size === 4, 'pinta sus 40 preguntas, salteadas por tema', banco.orden.length);

  await page.locator('#diagCalificar').tap();
  const vacio = await page.evaluate(() => ({ res: document.getElementById('diagResultado').innerText, temas: [...document.querySelectorAll('#diagResultado .dg-tema')].map(d => d.innerText),
    botones: document.querySelectorAll('#diagResultado .dg-tema .dd-estudiar').length, fb: [...document.querySelectorAll('#diagOut .dg-fb')].map(f => f.innerText.trim()) }));
  L.ok(/0 de 40/.test(vacio.res) && /sin contestar/i.test(vacio.res) && !(await estrella(page, 's-diagnostico')), 'calificado en blanco dice 0 de 40, que quedaron sin contestar, y no regala la estrella', vacio.res.slice(0, 120));
  L.ok(vacio.temas.length === 4 && vacio.temas.every(t => /0 de 10/.test(t)) && vacio.botones === 4, 'y da el resultado tema por tema, cada uno con su botón para ir a estudiarlo', vacio.temas.map(t => t.slice(0, 40)));
  L.ok(vacio.fb.length === 40 && vacio.fb.every(t => /^✗/.test(t) && /Respuesta:/.test(t) && NORMA.test(t)), 'cada pregunta lleva su ✗, la respuesta y su parte de la guía: nada se dice solo con color', vacio.fb.filter(t => !/^✗/.test(t)).slice(0, 2));

  await page.locator('#diagReiniciar').tap();
  L.ok(await page.evaluate(() => [...document.querySelectorAll('#diagOut .dg-fb')].every(f => !f.innerText.trim()) && !document.getElementById('diagResultado').innerText.trim()), '«empezar de nuevo» lo deja limpio');

  /* Se contesta todo bien, menos tres del tema «rumbo»: una de cada tipo
     que tenga. Y un completar se escribe en mayúsculas y sin tilde. */
  const dePartes = banco.items.filter(q => q.tema === 'rumbo');
  /* El completar que se falla no es el de la tilde: ese se guarda para
     probar que «ESTRATEGICA» vale. */
  const conTilde = q => q.tipo === 'comp' && /[áéíóú]/i.test(q.a);
  const fallar = new Set(['sel', 'vf', 'comp'].map(t => (dePartes.find(q => q.tipo === t && !conTilde(q)) || {}).k).filter(Boolean));
  let sinTilde = '';
  for (const k of banco.orden) {
    const q = banco.items.find(x => x.k === k), falla = fallar.has(k);
    if (q.tipo === 'comp') {
      let v = falla ? 'no sé' : q.a;
      if (!falla && !sinTilde && /[áéíóú]/i.test(q.a)) { v = q.a.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase(); sinTilde = k; }
      await page.locator('#dg-in-' + k).fill(v);
    } else {
      const bien = q.tipo === 'vf' ? (q.a ? 0 : 1) : q.a;
      const cual = falla ? (bien + 1) % (q.tipo === 'vf' ? 2 : 4) : bien;
      await page.locator('.dg-item[data-k="' + k + '"] .dg-op').nth(cual).tap();
    }
  }
  await page.locator('#diagCalificar').tap();
  const r = await page.evaluate(() => {
    const t = id => { const d = document.querySelector('#diagResultado .dg-tema[data-tema="' + id + '"]'); return d ? { txt: d.innerText, faltas: [...d.querySelectorAll('.dg-faltas li')].map(li => li.innerText), boton: !!d.querySelector('.dd-estudiar') } : null; };
    return { res: document.getElementById('diagResultado').innerText, partes: t('rumbo'), otros: ['base', 'diag', 'oper'].map(t) };
  });
  L.ok(/37 de 40/.test(r.res) && /La meta aquí es 100/.test(r.res) && /Le faltan 3 preguntas para el 100 %/.test(r.res) && !/75/.test(r.res), 'con tres fallos dice 37 de 40 y que le faltan 3 para el 100 %, sin nombrar un listón de aprobado', r.res.slice(0, 160));
  L.ok(r.partes && /7 de 10/.test(r.partes.txt) && r.partes.faltas.length === 3 && r.partes.faltas.every(f => NORMA_AL_EMPEZAR.test(f)) && r.partes.boton && /la sección Aprende, tarjeta «Paso 3: la visión»/.test(r.partes.txt) && /Partes de la guía de 2008: paso 3; paso 4\./.test(r.partes.txt) && !/págs?\. \d/.test(r.partes.txt),
    'el tema que falló lista por tema sus tres faltas, cada una con su parte de la guía, y dice en qué tarjeta de Aprende se estudia y qué partes de la guía abarca, sin página', r.partes);
  L.ok(r.otros.every(o => o && /10 de 10/.test(o.txt) && /✓/.test(o.txt) && /Tema completo/.test(o.txt) && !o.boton), 'y los otros tres temas salen completos, con su ✓');
  L.ok(!!sinTilde && await page.evaluate(k => /^✓/.test(document.getElementById('dg-fb-' + k).innerText.trim()), sinTilde), 'una respuesta escrita en mayúsculas y sin tilde vale', sinTilde);
  L.ok(await estrella(page, 's-diagnostico'), 'contestadas las 40, la estrella del diagnóstico se gana aunque no sean todas correctas');
  L.ok(!/undefined|NaN|\[object/.test(r.res) && !/[—–]/.test(r.res), 'el resultado no trae nada a medio pintar ni guiones largos');
  const pequenos = await chicos(page, '#s-diagnostico button, #s-diagnostico .dg-op, #s-diagnostico .dg-entrada');
  L.ok(!pequenos.length, 'todo lo que se toca en el diagnóstico mide 44 px o más', pequenos.slice(0, 4));
  const anchoDiag = await fuera(page, '#s-diagnostico');
  L.ok(!anchoDiag.length, 'y no se sale a lo ancho del teléfono', anchoDiag);

  await page.locator('#diagResultado .dg-tema[data-tema="rumbo"] .dd-estudiar').tap();
  await page.waitForSelector('#s-aprende.active');
  L.ok(true, '«Ir a estudiarlo» lleva a la sección Aprende');
}
async function parteDiagVuelve(page, L) {
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => typeof go === 'function' && document.querySelectorAll('#diagOut .dg-item').length === 40);
  await quitaAviso(page);
  const resumen = await page.locator('#diagResumen').innerText();
  L.ok(/Su último diagnóstico/.test(resumen) && /37 de 40/.test(resumen) && /7 de 10/.test(resumen), 'al volver, el diagnóstico recuerda el último resultado, tema por tema', resumen.slice(0, 120));
}

/* ── 5 · qué falta para el 100 % ─────────────────────────────── */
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
  L.ok(!/75/.test(p.txt) && !/list[óo]n/i.test(p.txt), 'y no nombra ningún listón de aprobado: la guía no trae ninguno', p.txt.slice(0, 160));
  const bienListados = dos.fallos.every(f => p.filas.some(x => x.txt.includes('Pregunta ' + f.n + '.') && NORMA_AL_EMPEZAR.test(f.norma) && x.txt.includes('Lo dice: ' + f.norma) && x.txt.includes('Se estudia en: ' + dondeSeLee(f.donde)) && x.tema === f.tema && x.boton && /^✗/.test(x.txt.trim())));
  L.ok(p.filas.length === 2 && p.temas === 4 && bienListados, 'y lista cada fallo en su tema, con su número, su ✗, su parte de la guía, dónde se estudia y un botón para ir', p.filas.map(x => x.txt.slice(0, 90)));

  await contesta(page, 5, [['cp', 0], ['cp', 1], ['tf', 0], ['mc', 0], ['pr', 0], ['pr', 1]]);
  await calificar.tap();
  p = await panel(page);
  L.ok(/Sacó 70 de 100/.test(p.txt) && /le faltan 30 puntos/.test(p.txt) && /6 respuestas/.test(p.txt) && p.filas.length === 6 && /✗/.test(p.txt.split('\n').slice(0, 4).join(' ')),
    'con 70 dice que faltan 30 puntos, con su ✗, y lista los seis fallos', p.txt.slice(0, 200));

  await contesta(page, 7, []);
  await calificar.tap();
  p = await panel(page);
  L.ok(/100 de 100/.test(p.txt) && /no le falta nada/.test(p.txt) && p.filas.length === 0, 'con 100 dice que no falta nada y propone otra forma', p.txt.slice(0, 160));

  const nueva = await contesta(page, 8, []);
  L.ok(nueva.oculto, 'al generar otra forma el panel se borra: ya no habla de lo que hay en pantalla');

  const grande = await contesta(page, 41, [['cp', 3], ['pr', 4]]);
  await calificar.tap();
  p = await panel(page);
  const bienGrande = grande.fallos.every(f => /^Guía \(Aprende\): /.test(f.donde || '') && p.filas.some(x => x.txt.includes('Pregunta ' + f.n + '.') && x.txt.includes(f.norma) && x.txt.includes(dondeSeLee(f.donde))));
  L.ok(grande.forma === 41 && /Sacó 90 de 100/.test(p.txt) && p.filas.length === 2 && bienGrande, 'en una forma del banco grande (la 41) también dice la parte de la guía y la tarjeta de cada fallo', p.filas.map(x => x.txt.slice(0, 90)));
  L.ok(!/undefined|NaN|\[object/.test(p.txt) && !/[—–]/.test(p.txt), 'el panel no trae nada a medio pintar ni guiones largos');

  const pequenos = await chicos(page, '#faltaPanel button');
  const anchoPanel = await fuera(page, '#faltaPanel');
  L.ok(!pequenos.length && !anchoPanel.length, 'sus botones miden 44 px o más y no se sale a lo ancho', pequenos.slice(0, 3).concat(anchoPanel));
  /* La tarjeta se anota antes de tocar: al cambiar de pestaña el panel deja de pintarse. */
  const tarjeta = ((p.filas[0].txt.match(/la sección Aprende, tarjeta «([^»]+)»/) || [])[1] || '').trim();
  await page.locator('#faltaPanel .falta-fila .dd-estudiar').first().tap();
  await page.waitForSelector('#s-aprende.active');
  const llego = !!tarjeta && await page.evaluate(x => [...document.querySelectorAll('#s-aprende .card h2')].some(h => h.textContent.indexOf(x) >= 0), tarjeta);
  L.ok(llego, '«Ir a estudiarlo» lleva a la sección Aprende, y la tarjeta que nombra existe', tarjeta);
}

/* ── 6 · pensamiento crítico ─────────────────────────────────── */
async function parteCrit(page, L) {
  await ve(page, 's-evaluacion');
  await page.locator('#evalModeBtnCrit').tap();
  await page.waitForFunction(() => document.querySelectorAll('#evalCritOut .crit-score-input').length === 5);
  L.ok(await page.evaluate(() => document.getElementById('faltaCritPanel').hidden), 'la prueba de Pensamiento Crítico va aparte, con sus cinco secciones, y su panel nace escondido');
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
}

/* ── 7 · cabe ────────────────────────────────────────────────── */
async function parteAncho(nav, L, medidas) {
  for (const [nombre, m] of medidas) {
    const contexto = await nav.newContext(m);
    const page = await abreMision(contexto);
    const anchas = [];
    for (const id of await page.evaluate(() => [...document.querySelectorAll('.sec')].map(s => s.id))) {
      await page.evaluate(s => go(s), id);
      await page.waitForTimeout(60);
      const mal = await fuera(page, '#' + id);
      if (mal.length) anchas.push(id + ': ' + mal.slice(0, 3).join(', '));
    }
    L.ok(!anchas.length, 'ninguna pestaña se sale a lo ancho ' + nombre, anchas);
    await contexto.close();
  }
}

/* ── 8 · la ficha ────────────────────────────────────────────── */
async function parteFicha(nav, L) {
  const errores = [];
  const contexto = await nav.newContext(TELEFONO);
  const page = await abreMision(contexto, errores);
  await ve(page, 's-recursos');
  /* `offsetHeight` y no el rectángulo: la pestaña entra con una animación
     que la encoge un instante. */
  const enlace = await page.evaluate(() => { const a = document.querySelector('#s-recursos a[href*="ficha-directiva-pec-guia-2008"]'); return a ? { href: a.href, alto: a.offsetHeight } : null; });
  L.ok(enlace && enlace.href === URL_FICHA && enlace.alto >= 44, 'Recursos enlaza la ficha de la misión, con un botón que se puede tocar', enlace);
  const rec = await page.locator('#s-recursos').innerText();
  L.ok(/Subsecretaría Técnico Pedagógica/.test(rec) && /Partes y páginas de la guía/.test(rec) && /Detalles del impreso/.test(rec) && /Fuentes pendientes/.test(rec), 'y trae a la vista la fuente entera, sus partes con sus páginas, los detalles del impreso y las fuentes pendientes');
  /* La guía se cita y no se reparte: ni un enlace a un PDF ni a la carpeta
     de fuentes, en la misión entera (no solo en Recursos). */
  const descargas = sel => [...document.querySelectorAll(sel)].map(e => e.getAttribute('href') || '').filter(h => /\.pdf(\?|#|$)|_dev\/|guia-metodologica/i.test(h));
  const bajaMision = await page.evaluate('(' + descargas + ')("a[href]")');
  L.ok(/permiso por escrito de sus autores/.test(rec) && !bajaMision.length, 'copia el aviso de reproducción de la guía y no la ofrece para descargar', bajaMision);
  const ficha = await contexto.newPage();
  vigila(ficha, errores, 'ficha, ');
  await ficha.goto(URL_FICHA, { waitUntil: 'load' });
  const f = await ficha.evaluate(() => {
    const qr = document.querySelector('img[src*="qr-mision-directiva-pec-guia-2008"]');
    return { baja: [...document.querySelectorAll('a[href]')].map(e => e.getAttribute('href')).filter(h => /\.pdf(\?|#|$)|_dev\/|guia-metodologica/i.test(h)), hojas: document.querySelectorAll('.pagina').length, qr: qr ? qr.naturalWidth : 0, txt: document.body.innerText, renglones: document.querySelectorAll('.renglones > div').length };
  });
  L.ok(f.hojas === 11, 'la ficha abre con sus once hojas', f.hojas);
  L.ok(!f.baja.length && /Una sola fuente/.test(f.txt), 'dice su fuente y tampoco la ofrece para descargar', f.baja);
  L.ok(f.qr > 0, 'su QR se pinta', f.qr);
  L.ok(f.renglones >= 6 && /Pauta de Respuestas/.test(f.txt) && /Mi camino al 100 %/.test(f.txt) && /conteste primero y compare después/.test(f.txt), 'trae los renglones del taller del PEC, el camino al 100 % y una pauta para corregirse solo', f.renglones);
  L.ok(!errores.length, 'ni la misión ni la ficha dieron errores de guion ni archivos que no llegaran', errores.slice(0, 5));
  await contexto.close();
}

/* ── 9 · la pestaña de Afianza y la Constancia ───────────────── */
async function parteAfianza(page, L) {
  /* Con el dedo, como el maestro: la pestaña de la barra, no go(). */
  await page.locator('.nav .nav-t[data-s="s-afianza"]').tap({ timeout: 5000 });
  await page.waitForSelector('#s-afianza.active', { timeout: 3000 }).catch(() => {});
  await quitaAviso(page);
  const af = await page.evaluate(() => {
    const s = document.getElementById('s-afianza'), b = document.querySelector('.nav .nav-t[data-s="s-afianza"]');
    const barra = [...document.querySelectorAll('.nav .nav-t')].map(x => x.dataset.s || (x.getAttribute('aria-haspopup') === 'dialog' ? 'constancia' : '?'));
    const n = barra.indexOf('s-evaluacion');
    return { abierta: !!s && s.classList.contains('active') && document.querySelectorAll('.sec.active').length === 1, dicha: b ? b.getAttribute('aria-selected') : null, alto: b ? b.offsetHeight : 0, orden: barra.slice(n, n + 4),
      personaje: ((s && s.querySelector('.af-personaje')) || {}).innerText || '', retrato: ((s && s.querySelector('.af-personaje img')) || {}).naturalWidth || 0,
      tandas: s ? s.querySelectorAll('.af-tanda').length : 0, actividades: s ? s.querySelectorAll('.af-item').length : 0, constancia: !!(s && s.querySelector(':scope > .next-sec-btn[onclick="openDiploma()"]')),
      noCargo: /Esta sección no cargó/.test(s ? s.innerText : ''), ancho: document.documentElement.scrollWidth <= innerWidth + 1, secciones: typeof TOTAL_SECTIONS === 'number' ? TOTAL_SECTIONS : null };
  });
  L.ok(af.abierta && af.dicha === 'true' && af.alto >= 44 && af.orden.join() === 's-evaluacion,s-afianza,constancia,s-recursos', 'la pestaña «Afianza» va entre «Evaluación» y «Constancia», mide 44 px o más y abre su sección', af.orden.concat([af.alto]));
  L.ok(af.abierta && !af.noCargo && /profesora Marta/.test(af.personaje) && /inventados/.test(af.personaje) && af.retrato > 0 && af.tandas === 2 && af.actividades === 8 && af.constancia && af.ancho && af.secciones === 15,
    '«Afianza lo aprendido» abre montada: la tarjeta de Marta (que dice que es inventada) con su retrato, las dos tandas, las ocho actividades de la primera y, al final, el botón de la Constancia; la misión cuenta quince secciones', { ...af, personaje: af.personaje.slice(0, 60) });
  const boton = page.locator('#s-afianza > .next-sec-btn');
  if (await boton.count()) await boton.tap({ timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(300);
  const desdeAfianza = await page.evaluate(() => { const o = document.getElementById('diplomaOverlay'); const abierta = o.classList.contains('open') && o.offsetHeight > 0; closeDiploma(); return abierta; });
  L.ok(desdeAfianza, 'y el botón con que termina «Afianza lo aprendido» abre la Constancia');
  await page.locator('.nav .nav-t[aria-haspopup="dialog"]').tap({ timeout: 5000 });
  await page.waitForTimeout(300);
  const dip = await page.evaluate(() => { const o = document.getElementById('diplomaOverlay'); return { abierta: o.classList.contains('open') && o.offsetHeight > 0, txt: o.innerText, botones: [...o.querySelectorAll('button')].map(b => b.offsetHeight), ancho: document.documentElement.scrollWidth <= innerWidth + 1 }; });
  L.ok(dip.abierta && /CONSTANCIA DE LOGRO/.test(dip.txt) && dip.txt.includes(TITULO) && dip.botones.every(h => h >= 44) && dip.ancho, 'la Constancia sigue abriendo desde la barra, nombra la misión y sus botones se pueden tocar', { ...dip, txt: dip.txt.slice(0, 60) });
  await page.evaluate(() => closeDiploma());
}

/* ══════════════════════════════════════════════════════════════
   El ensayo. Cada uno intercepta un archivo de la misión, le rompe una
   regla y vuelve a correr la parte que la vigila, en un navegador limpio.
   ══════════════════════════════════════════════════════════════ */
function cambia(txt, de, a) {
  if (typeof de === 'string' ? !txt.includes(de) : !de.test(txt)) throw new Error('el ensayo no encontró qué romper: ' + de);
  return txt.replace(de, a);
}
const PROPIO = '/js/pec-guia-2008-propio.js', DATOS = '/misiones/directiva-pec-guia-2008/js/contenido.js', CSS = '/css/pec-guia-2008.css';
const conPagina = parte => async (nav, L) => { const c = await nav.newContext(TELEFONO); const p = await abreMision(c); await parte(p, L); };
const ENSAYOS = [
  ['un fallo del laboratorio regala la cita', /los \d+ casos se resuelven/, PROPIO, t => cambia(t, "op.porque+' Pruebe con otra opción.'", "op.porque+' Lea '+caso.norma+'.'"), conPagina(parteLab)],
  ['el fallo del laboratorio solo cambia de color', /los \d+ casos se resuelven/, PROPIO, t => cambia(t, "ddAviso('lt-no','✗','No es lo que propone la guía. '", "ddAviso('lt-no','','No es lo que propone la guía. '"), conPagina(parteLab)],
  ['un botón del laboratorio deja de decir que está marcado', /los \d+ casos se resuelven/, PROPIO, t => cambia(t, "b.setAttribute('aria-pressed','true');", ''), conPagina(parteLab)],
  ['un caso se queda sin decisión correcta', /los \d+ casos se resuelven|estrella del laboratorio/, DATOS, t => cambia(t, /(k:'lab-motivar'[\s\S]*?),ok:true/, '$1,ok:false'), async (nav, L) => { try { await conPagina(parteLab)(nav, L); } catch (e) { L.ok(false, 'los 13 casos se resuelven (la corrida no pudo seguir)'); } }],
  ['el laboratorio deja de decir que su centro es inventado', /centro inventado/, RUTA_MISION, t => cambia(t, 'Ese centro es inventado:', 'Ese centro queda cerca:'), conPagina(parteLab)],
  ['la estrella del laboratorio se da con el primer caso', /estrella del laboratorio/, PROPIO, t => cambia(t, "ddResueltos[caso.k]=true;", "ddResueltos[caso.k]=true;fin('s-lab');"), conPagina(parteLab)],
  ['las decisiones del laboratorio se achican a 28 px', /laboratorio mide 44 px/, CSS, t => t + '\n.dd-op{min-height:28px !important;padding:2px 6px !important;font-size:11px !important;line-height:1 !important}', conPagina(parteLab)],
  ['la situación del laboratorio se sale de la pantalla', /laboratorio no se sale a lo ancho/, CSS, t => t + '\n.dd-situacion{white-space:nowrap !important}', conPagina(parteLab)],
  ['el diagnóstico regala la estrella sin contestar', /no regala la estrella/, PROPIO, t => cambia(t, "if(vacias===0)fin('s-diagnostico');", "fin('s-diagnostico');"), conPagina(parteDiag)],
  ['el diagnóstico deja de dar el resultado por tema', /tema por tema/, PROPIO, t => cambia(t, 'res.appendChild(caja);', ''), async (nav, L) => { try { await conPagina(parteDiag)(nav, L); } catch (e) { L.ok(false, 'y da el resultado tema por tema (la corrida no pudo seguir)'); } }],
  ['el diagnóstico marca el fallo solo con color', /nada se dice solo con color/, PROPIO, t => cambia(t, "fb.appendChild(ddAviso('lt-no','✗',", "fb.appendChild(ddAviso('lt-no','',"), conPagina(parteDiag)],
  ['el diagnóstico calla la parte de la guía de lo que falta', /lista por tema sus tres faltas/, PROPIO, t => cambia(t, "ul.appendChild(ddNodo('li','',q.norma+': '+q.q", "ul.appendChild(ddNodo('li','',q.q"), conPagina(parteDiag)],
  ['el diagnóstico exige la tilde', /sin tilde vale/, PROPIO, t => cambia(t, /function ddLlano\(s\)\{return String\(s\|\|''\)\.normalize\('NFD'\)\.replace\([^)]*\)\.toLowerCase\(\)/, "function ddLlano(s){return String(s||'')"), conPagina(parteDiag)],
  ['las opciones del diagnóstico se achican', /diagnóstico mide 44 px/, CSS, t => t + '\n.dg-op{min-height:20px !important;padding:0 !important;line-height:1 !important;font-size:11px !important}', conPagina(parteDiag)],
  ['los botones del diagnóstico vuelven a la caja del examen, que los achica', /diagnóstico mide 44 px/, RUTA_MISION, t => cambia(t, '<div class="dg-acciones">', '<div class="eval-controls">'), conPagina(parteDiag)],
  ['el diagnóstico deja de guardar el último resultado', /recuerda el último resultado/, PROPIO, t => cambia(t, 'ddGuardaDiagnostico(aciertos,orden.length,porTema);', ''), async (nav, L) => { const c = await nav.newContext(TELEFONO); const p = await abreMision(c); await parteDiag(p, libreta()); await parteDiagVuelve(p, L); }],
  ['el panel de «qué falta» no aparece al calificar', /aparece el panel/, PROPIO, t => cambia(t, "despues('gradeEval',ddPintaFalta);", ''), conPagina(parteEval)],
  ['el panel calla cuántos puntos faltan', /faltan 10 puntos/, PROPIO, t => cambia(t, "le faltan '+(100-nota)+' puntos, que son '", "revise: '"), conPagina(parteEval)],
  ['el panel calla la parte de la guía de cada fallo', /lista cada fallo en su tema/, PROPIO, t => cambia(t, "'Lo dice: '+f.it.norma+'. Se estudia en: '", "'Se estudia en: '"), conPagina(parteEval)],
  ['el panel nombra un listón de 75 %', /ningún listón de aprobado/, PROPIO, t => cambia(t, "'Sacó '+nota+' de 100. La meta aquí es 100:", "'Sacó '+nota+' de 100. Pasa el 75 %. La meta aquí es 100:"), conPagina(parteEval)],
  ['el diagnóstico nombra un listón de 75 %', /sin nombrar un listón/, PROPIO, t => cambia(t, "'La meta aquí es 100. Le faltan '", "'Pasa el 75 % que se pide. La meta aquí es 100. Le faltan '"), conPagina(parteDiag)],
  ['el diagnóstico manda a estudiar sin decir la tarjeta', /en qué tarjeta de Aprende/, PROPIO, t => cambia(t, "'Está en '+t.seccion.replace('Guía (Aprende): ','la sección Aprende, tarjeta «')+'». Partes de la guía de 2008: '+t.normas+'.'", "'Repase el tema.'"), conPagina(parteDiag)],
  ['una pregunta del diagnóstico vuelve a dar la página', /cada pregunta lleva su ✗, la respuesta/, DATOS, t => cambia(t, "a:1,norma:'Guía del PEC (2008), paso 1'},", "a:1,norma:'Guía del PEC (2008), paso 1, pág. 15'},"), conPagina(parteDiag)],
  ['el diagnóstico vuelve a decir páginas en las partes de la guía', /lista por tema sus tres faltas/, DATOS, t => cambia(t, "normas:'paso 3; paso 4'", "normas:'paso 3, págs. 23 a 26; paso 4, págs. 27 a 29'"), conPagina(parteDiag)],
  ['el fallo de la evaluación solo cambia de color', /con su ✗/, PROPIO, t => cambia(t, "panel.appendChild(ddAviso('lt-no','✗',\n    'Sacó '", "panel.appendChild(ddAviso('lt-no','',\n    'Sacó '"), conPagina(parteEval)],
  ['el panel se queda en pantalla con otra forma', /el panel se borra/, PROPIO, t => cambia(t, "despues('genEval',()=>oculta('faltaPanel'));", ''), conPagina(parteEval)],
  ['la prueba crítica no dice qué falta', /qué dos secciones no llegaron/, PROPIO, t => cambia(t, "despues('calcCritTotal',ddPintaFaltaCritica);", ''), conPagina(parteCrit)],
  ['la página pierde el candado', /sin cuenta, la misión se tapa/, RUTA_MISION, t => cambia(t, /<script src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''), parteCandado],
  ['la ficha pierde el candado', /sin cuenta, la ficha se tapa/, '/fichas/ficha-directiva-pec-guia-2008.html', t => cambia(t, /<script src="\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''), parteCandado],
  ['el botón de «Abrir la misión» vuelve a medir 35 px', /su botón abre la misión/, '/css/app.css', t => cambia(t, 'display: inline-flex; align-items: center; min-height: 44px; box-sizing: border-box;', 'display: inline-block;'), partePortada],
  ['las fichas de Aprende vuelven a dos columnas en el teléfono', /se sale a lo ancho en el teléfono/, CSS, t => cambia(t, '@media (max-width:420px){.type-grid{grid-template-columns:1fr;}}', ''), (nav, L) => parteAncho(nav, L, [['en el teléfono', TELEFONO]])],
  ['un párrafo de Aprende se sale de la pantalla', /se sale a lo ancho en el teléfono/, CSS, t => t + '\n#s-aprende .card p{white-space:nowrap !important}', (nav, L) => parteAncho(nav, L, [['en el teléfono', TELEFONO]])],
  ['Recursos ofrece la guía para descargar', /no la ofrece para descargar/, RUTA_MISION, t => cambia(t, 'id="docente-pendientes">', 'id="docente-pendientes"><li><a href="../../_dev/leyes/guia-metodologica-pec-2008.pdf">Descargar la guía</a></li>'), parteFicha],
  ['Recursos calla el aviso de reproducción', /aviso de reproducción/, RUTA_MISION, t => cambia(t, 'con el permiso por escrito de sus autores', 'libremente'), parteFicha],
  ['la ficha ofrece la guía para descargar', /tampoco la ofrece para descargar/, '/fichas/ficha-directiva-pec-guia-2008.html', t => cambia(t, '</body>', '<a href="../_dev/leyes/guia-metodologica-pec-2008.pdf">La guía</a></body>'), parteFicha],
  ['la pestaña de Afianza deja de abrir', /la pestaña «Afianza» va entre «Evaluación» y «Constancia»/, RUTA_MISION, t => cambia(t, 'data-s="s-afianza" onclick="go(\'s-afianza\')"', 'data-s="s-afianza" onclick=""'), conPagina(parteAfianza)],
  ['la pestaña de Afianza se va detrás de la Constancia', /la pestaña «Afianza» va entre «Evaluación» y «Constancia»/, RUTA_MISION, t => { const b = /  <button class="nav-t"[^\n]*data-s="s-afianza"[^\n]*\n/.exec(t); if (!b) throw new Error('el ensayo no encontró qué romper: la pestaña'); return cambia(t.replace(b[0], ''), /(  <button class="nav-t"[^\n]*data-s="s-recursos"[^\n]*\n)/, b[0] + '$1'); }, conPagina(parteAfianza)],
  ['los datos de Afianza no llegan y la sección queda sin montar', /«Afianza lo aprendido» abre montada/, RUTA_MISION, t => cambia(t, /<script src="js\/afianza-datos\.js\?v=\d+"><\/script>\n/, ''), conPagina(parteAfianza)],
  ['el guion propio monta la sección en la caja de D13', /«Afianza lo aprendido» abre montada/, PROPIO, t => cambia(t, "getElementById('afianzaPEC')", "getElementById('afianzaD13')"), conPagina(parteAfianza)],
  ['el retrato de Marta no llega', /«Afianza lo aprendido» abre montada/, '/img/pec-marta.svg', () => 'esto no es un dibujo', conPagina(parteAfianza)],
  ['el botón del final de Afianza deja de abrir la Constancia', /«Afianza lo aprendido» abre montada|abre la Constancia$/, RUTA_MISION, t => { const i = t.indexOf('<div id="afianzaPEC"></div>'); if (i < 0) throw new Error('el ensayo no encontró qué romper: la caja'); return t.slice(0, i) + cambia(t.slice(i), 'onclick="openDiploma()"', 'onclick="go(\'s-recursos\')"'); }, conPagina(parteAfianza)],
  ['el botón de la Constancia de la barra deja de abrirla', /la Constancia sigue abriendo desde la barra/, RUTA_MISION, t => cambia(t, '<button class="nav-t" role="button" onclick="openDiploma()"', '<button class="nav-t" role="button" onclick=""'), conPagina(parteAfianza)]
];

/* ── a correr ────────────────────────────────────────────────── */
(async () => {
  const nav = await abrir();
  const L = libreta();
  const paso = async (titulo, hacer) => {
    const desde = L.filas.length;
    console.log('\n── ' + titulo + ' ──');
    try { await hacer(); } catch (e) { L.ok(false, 'esta parte no pudo terminar', String(e && e.message || e).split('\n')[0]); }
    L.filas.slice(desde).forEach(f => console.log((f.bien ? '  ✓ ' : '  ✘ ') + f.txt + (f.extra !== undefined && (!f.bien || typeof f.extra === 'number') ? '  → ' + JSON.stringify(f.extra) : '')));
  };

  console.log('\n════════ DIRECTIVA DOCENTE · CÓMO SE ELABORA EL PEC, SEGÚN LA GUÍA METODOLÓGICA DE 2008 · navegador ════════');
  await paso('1 · Abre, y solo con cuenta', async () => { await parteAbre(nav, L); await parteCandado(nav, L); });
  await paso('2 · Se llega desde las Misiones del maestro', () => partePortada(nav, L));
  const errores = [];
  const contexto = await nav.newContext(TELEFONO);
  const page = await abreMision(contexto, errores);
  await paso('3 · El laboratorio: construya el PEC en 7 pasos', () => parteLab(page, L));
  await paso('4 · El diagnóstico de entrada', async () => { await parteDiag(page, L); await parteDiagVuelve(page, L); });
  await paso('5 · Al calificar, qué falta para el 100 %', () => parteEval(page, L));
  await paso('6 · Pensamiento crítico', () => parteCrit(page, L));
  await paso('7 · Cabe en el teléfono y en la tableta', () => parteAncho(nav, L, [['en el teléfono', TELEFONO], ['en la tableta', TABLETA]]));
  await paso('8 · La ficha', () => parteFicha(nav, L));
  await paso('9 · La pestaña de «Afianza lo aprendido» y la Constancia', () => parteAfianza(page, L));
  L.ok(!errores.length, 'en todo el recorrido no hubo errores de guion ni archivos que no llegaran', errores.slice(0, 6));
  console.log((errores.length ? '  ✘ ' : '  ✓ ') + 'en todo el recorrido no hubo errores de guion ni archivos que no llegaran' + (errores.length ? '  → ' + JSON.stringify(errores.slice(0, 6)) : ''));
  await contexto.close();
  const fallos = L.filas.filter(f => !f.bien).length;

  console.log('\n── Ensayo: cada regla, rota de verdad en el navegador ──');
  let ciegos = 0;
  for (const [que, debe, archivo, rompe, parte] of ENSAYOS) {
    const E = libreta();
    let nota = '';
    /* El navegador del ensayo sirve el archivo roto a quien lo pida. */
    const roto = Object.create(nav);
    const arma = hacer => async o => {
      const c = await hacer(o);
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
    const abiertos = nav.contexts().length;
    try { await parte(roto, E); } catch (e) { nota = nota || 'la corrida reventó: ' + String(e && e.message || e).split('\n')[0]; }
    for (const c of nav.contexts().slice(abiertos)) await c.close().catch(() => {});
    const rojas = E.filas.filter(f => !f.bien);
    const vio = !/no encontró qué romper/.test(nota) && rojas.some(f => debe.test(f.txt));
    if (!vio) ciegos++;
    console.log((vio ? '  ✓ ' : '  ✘ ') + 'se pone roja si ' + que + (vio ? '' : '  → ' + (nota || 'salieron rojas: ' + JSON.stringify(rojas.map(f => f.txt)))));
  }

  await nav.close();
  if (fallos || ciegos) {
    console.log('\n❌ ' + (fallos ? fallos + ' fallo(s) en la misión' : '') + (fallos && ciegos ? ' y ' : '') + (ciegos ? ciegos + ' regla(s) que no se ponen rojas cuando deben' : '') + '.\n');
    process.exit(1);
  }
  console.log('\n✅ TODO EN VERDE: la misión solo abre con cuenta, el laboratorio y el diagnóstico se resuelven con el dedo, al calificar se dice qué falta para el 100 %, la guía se cita sin ofrecerse para descargar, y la pestaña de «Afianza lo aprendido» abre su sección sin estorbar a la Constancia.\n');
})().catch(e => { console.error('\n✘ La sonda reventó: ' + (e && e.stack || e)); process.exit(1); });
