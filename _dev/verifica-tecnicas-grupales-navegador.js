#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · «Técnicas grupales y entrevista», abierta y tocada
   ------------------------------------------------------------
   verifica-tecnicas-grupales lee los archivos. Esta abre la misión en
   un teléfono de 360 px y la recorre con el dedo, porque lo que más
   se rompe de un laboratorio no se ve leyendo: un botón que no
   responde, un aviso que solo cambia de color, una caja que se sale
   de la pantalla.

   1. ABRE SIN TROPIEZOS: ningún error de guion, ningún archivo propio
      que no llegue.
   2. ⚠️ «¿QUÉ TÉCNICA ES?» SE RESUELVE ENTERO, SITUACIÓN POR SITUACIÓN.
      Con la técnica equivocada sale un ✗ que dice en qué fijarse y NO
      regala la respuesta; con la correcta, un ✓ con su porqué. El
      botón dice si está marcado (aria-pressed) y la cuenta sube.
   3. ⚠️ «ORDENA LA ENTREVISTA» SE ORDENA TOCANDO, SIN ARRASTRAR. Llega
      revuelta y «Comprobar» lo dice; con las flechas se deja en orden
      y sale el ✓ con la etapa de cada acción. Y el caso que engaña:
      dos acciones de la misma etapa cambiadas de lugar siguen valiendo,
      porque lo que se evalúa es el orden de las etapas.
   4. «¿ABIERTA O CERRADA?»: las diez preguntas, con ✓ o ✗ y su porqué.
      Y lo que el taller responde coincide con lo que dice el revisor
      de la guía de una pregunta que empieza igual (la misma cuenta que
      la sonda de archivos hace por su lado).
   5. ⚠️ «TU GUÍA»: EL REVISOR LEE Y NO CALIFICA. Cuenta las preguntas,
      dice cuántas suelen ser abiertas, avisa del signo que falta, dice
      que eso no es una nota, y lo que el alumno escribe se pinta como
      texto: una etiqueta escrita en una pregunta no se vuelve HTML.
   6. «TU PLAN» SE ARMA COMO DEBATE Y COMO MESA REDONDA: cada uno pide
      lo suyo (dos equipos, o participantes), no se arma con menos de
      tres normas y la hoja sale con sus pasos.
   7. SE TOCA: todo lo que se toca en el laboratorio mide 44 px o más,
      nada se sale a lo ancho, ni en el teléfono ni en una tableta.
   8. ⚠️ NINGÚN GRADO A LA VISTA, YA PINTADO. Se recorren todas las
      pestañas, se generan exámenes (viejos y del banco grande), las
      tareas, y en lo que el alumno ve no sale «10.º», «Bachillerato»,
      «BCH» ni «Media». Las tarjetas del docente, en Recursos, sí.
   9. LA FICHA ABRE, trae su QR pintado, sus renglones y tampoco dice
      grado; el enlace de Recursos lleva a ella. Y al recargar la
      misión, lo que el alumno escribió no está: no se guardó.

   Esta sonda no trae ensayo en memoria, porque lo que mira es la página
   viva. Se probó el 3 de diciembre de 2026 rompiendo los archivos de
   verdad, y cada rotura la puso roja: el fallo que regala la respuesta,
   un orden único exigido dentro de la misma etapa, la hoja de la guía
   pintada como HTML, el renglón de una casilla bajado a 24 px, un grado
   en un título de la guía y un plan que se arma sin normas.

   Uso:  node _dev/servidor-estatico.js   (en otra terminal)
         node _dev/verifica-tecnicas-grupales-navegador.js
   ============================================================ */
'use strict';

const { abrir, SIN_SW } = require('./lib-navegador');

const BASE = process.env.METAS_BASE || process.env.BASE || 'http://localhost:8123';
const URL_MISION = BASE + '/misiones/media-tecnicas-grupales/tecnicas-grupales.html';
const URL_FICHA = BASE + '/fichas/ficha-tecnicas-grupales.html';

let fallos = 0;
const ok = (bien, txt, extra) => {
  if (!bien) fallos++;
  console.log((bien ? '  ✓ ' : '  ✘ ') + txt + (extra !== undefined && (!bien || typeof extra === 'number') ? '  → ' + JSON.stringify(extra) : ''));
};

/* Las mismas marcas que busca verifica-sin-marcas-de-grado-espanol-iii en
   los archivos, aquí sobre el texto ya pintado. Se repiten y no se comparten
   porque aquella es una sonda, no una biblioteca; si allá se agrega una
   marca, se agrega aquí. */
const MARCAS = [
  /\b(7|8|9|10|11)\s?\.?\s?[º°]/, /\b(7mo|8vo|9no|10mo|11mo)\b/i,
  /\b(s[eé]ptimo|octavo|noveno|d[eé]cimo|und[eé]cimo|onceavo|duod[eé]cimo)\b/i,
  /\bgrados? (7|8|9|10|11)\b/i,
  /\bPara Media\b|\b(Educaci[oó]n|Nivel|Ciclo) Media\b|\bMedia\b/,
  /\bBCH\b|\bBTP\b|\bbachiller(ato)?\b/i
];
const marcaEn = txt => { for (const re of MARCAS) { const m = re.exec(txt); if (m) return txt.slice(Math.max(0, m.index - 30), m.index + 40).replace(/\s+/g, ' '); } return ''; };

/* El texto que ve el alumno en una parte de la página: sin las tarjetas del
   docente y sin lo que está oculto. */
const TEXTO_ALUMNO = `(function (sel) {
  var raiz = document.querySelector(sel);
  if (!raiz) return null;
  var copia = raiz.cloneNode(true);
  copia.querySelectorAll('[id^="docente-"]').forEach(function (n) { n.remove(); });
  document.body.appendChild(copia);
  var t = copia.innerText;
  copia.remove();
  return t;
})`;

const quitaAviso = page => page.evaluate(() => { const a = document.getElementById('metasIdModal'); if (a) a.remove(); });
const boton = (page, fn) => page.locator('#s-lab button[onclick="' + fn + '()"]');
const texto = (page, sel) => page.locator(sel).innerText();

(async () => {
  const nav = await abrir();
  const errores = [];
  const contexto = await nav.newContext({ ...SIN_SW, viewport: { width: 360, height: 760 }, hasTouch: true });
  const page = await contexto.newPage();
  page.on('pageerror', e => errores.push('error de guion: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && r.url().indexOf(BASE) === 0) errores.push(r.status() + ' ' + r.url().slice(BASE.length)); });

  console.log('\n════════ TÉCNICAS GRUPALES Y ENTREVISTA · navegador ════════');

  /* ── 1 · abre ──────────────────────────────────────────────── */
  console.log('\n── 1 · Abre sin tropiezos ──');
  await page.goto(URL_MISION, { waitUntil: 'load' });
  await page.waitForFunction(() => typeof go === 'function' && typeof laboratorioOral === 'object' && document.querySelectorAll('#lt-tecnicas .lt-op').length > 0);
  await quitaAviso(page);
  const datos = await page.evaluate(() => ({
    tecnicas: laboratorioOral.tecnicas.map(t => ({ id: t.id, nombre: t.nombre })),
    situaciones: laboratorioOral.situaciones.map(s => ({ es: s.es, porque: s.porque })),
    etapas: laboratorioOral.etapas.map(e => e.id),
    nombresEtapa: laboratorioOral.etapas.map(e => e.nombre),
    ordena: laboratorioOral.ordena.map(c => ({ titulo: c.titulo, pasos: c.pasos })),
    preguntas: laboratorioOral.preguntas,
    normas: laboratorioOral.plan.normas.length,
    pasosPlan: { debate: laboratorioOral.plan.pasos.debate.length, mesa: laboratorioOral.plan.pasos.mesa.length },
    titulo: TEXTOS.titulo
  }));
  ok(/Técnicas grupales y entrevista/.test(await page.title()) && datos.titulo === 'Técnicas grupales y entrevista', 'la página es la de la misión');

  /* ── 2 · ¿qué técnica es? ──────────────────────────────────── */
  console.log('\n── 2 · Laboratorio: ¿qué técnica es? ──');
  await page.evaluate(() => go('s-lab'));
  await page.waitForSelector('#s-lab.active');
  const nBotones = await page.locator('#lt-tecnicas .lt-op').count();
  ok(nBotones === datos.tecnicas.length && nBotones === 5, 'hay un botón por cada una de las cinco técnicas', nBotones);
  const malSit = [];
  for (let i = 0; i < datos.situaciones.length; i++) {
    const s = datos.situaciones[i];
    const pintado = await texto(page, '#lab-display');
    if (!new RegExp('Situación ' + (i + 1) + ' de ' + datos.situaciones.length).test(pintado) || pintado.trim().length < 60) malSit.push((i + 1) + ': no pinta la situación');
    if (!/inventada para esta misión/.test(pintado)) malSit.push((i + 1) + ': no dice que la situación es inventada');
    const buena = datos.tecnicas.findIndex(t => t.id === s.es);
    const mala = (buena + 1) % datos.tecnicas.length;
    /* primero la equivocada: lo dice con ✗ y no suelta cuál era */
    await page.locator('#lt-tecnicas .lt-op').nth(mala).tap();
    const no = (await texto(page, '#lt-res1')).trim();
    if (!/^✗/.test(no) || !/Fíjate en tres cosas/.test(no)) malSit.push((i + 1) + ': el fallo no lleva ✗ o no dice en qué fijarse');
    if (no.toLowerCase().includes(datos.tecnicas[buena].nombre.toLowerCase()) || no.includes(s.porque.slice(0, 30))) malSit.push((i + 1) + ': al fallar, regala la respuesta');
    if (await page.locator('#lt-tecnicas .lt-op[aria-pressed="true"]').count() !== 1) malSit.push((i + 1) + ': aria-pressed no marca un solo botón');
    await page.locator('#lt-tecnicas .lt-op').nth(buena).tap();
    const si = (await texto(page, '#lt-res1')).trim();
    if (!/^✓/.test(si) || !si.includes('Así es: ' + datos.tecnicas[buena].nombre + '.') || !si.replace(/\s+/g, ' ').includes(s.porque.slice(0, 40))) malSit.push((i + 1) + ': el acierto no lleva ✓, nombre y porqué');
    if (/undefined|NaN/.test(si + no)) malSit.push((i + 1) + ': pinta un hueco');
    const cuenta = await texto(page, '#lt-cuenta1');
    if (!cuenta.includes('Llevas ' + (i + 1) + ' de ' + datos.situaciones.length)) malSit.push((i + 1) + ': la cuenta dice «' + cuenta + '»');
    await boton(page, 'ltOtraSituacion').tap();
  }
  ok(datos.situaciones.length >= 8 && !malSit.length, 'las ' + datos.situaciones.length + ' situaciones se resuelven: ✗ sin regalar la respuesta, ✓ con su porqué, y la cuenta sube', malSit.slice(0, 5));
  ok(/Situación 1 de/.test(await texto(page, '#lab-display')) && (await texto(page, '#lt-res1')).trim() === '', 'después de la última vuelve a la primera, con el aviso limpio');

  /* ── 3 · ordena la entrevista ──────────────────────────────── */
  console.log('\n── 3 · Laboratorio: ordena la entrevista ──');
  const etapaDe = (caso, txt) => datos.etapas.indexOf((caso.pasos.find(p => p.txt === txt) || {}).etapa);
  const leeOrden = () => page.locator('#lt-orden li .lt-txt').evaluateAll(ns => ns.map(n => n.firstChild.textContent));
  const malOrden = [];
  for (let c = 0; c < datos.ordena.length; c++) {
    const caso = datos.ordena[c];
    if (!(await texto(page, '#lt-orden-titulo')).includes(caso.titulo)) malOrden.push('entrevista ' + (c + 1) + ': no pinta su título');
    let orden = await leeOrden();
    if (orden.length !== caso.pasos.length) malOrden.push('entrevista ' + (c + 1) + ': pinta ' + orden.length + ' acciones');
    const flechas = await page.evaluate(() => { const b = [...document.querySelectorAll('#lt-orden .lt-flecha')]; return { n: b.length, primera: b[0].disabled, ultima: b[b.length - 1].disabled, nombres: b.every(x => /^(Subir|Bajar): .+/.test(x.getAttribute('aria-label') || '')) }; });
    if (flechas.n !== caso.pasos.length * 2 || !flechas.primera || !flechas.ultima || !flechas.nombres) malOrden.push('entrevista ' + (c + 1) + ': las flechas no están completas, con nombre y con los topes apagados');
    /* llega revuelta y lo dice, sin decir «mal» */
    await boton(page, 'ltCompruebaOrden').tap();
    const no = (await texto(page, '#lt-res2')).trim();
    if (!/^✗/.test(no) || !/Todavía no/.test(no)) malOrden.push('entrevista ' + (c + 1) + ': revuelta, no sale el ✗');
    if (await page.locator('#lt-orden .lt-etapa').count()) malOrden.push('entrevista ' + (c + 1) + ': enseña las etapas antes de que el alumno ordene');
    /* se ordena tocando ▲: burbuja, una acción cada vez */
    let toques = 0;
    for (let pasada = 0; pasada < 64; pasada++) {
      orden = await leeOrden();
      const i = orden.findIndex((t, k) => k > 0 && etapaDe(caso, t) < etapaDe(caso, orden[k - 1]));
      if (i < 0) break;
      await page.locator('#lt-orden li').nth(i).locator('.lt-flecha').first().tap();
      toques++;
    }
    await boton(page, 'ltCompruebaOrden').tap();
    const si = (await texto(page, '#lt-res2')).trim();
    if (!toques || !/^✓/.test(si) || !/preparación, apertura, desarrollo y cierre/.test(si)) malOrden.push('entrevista ' + (c + 1) + ': ordenada con ' + toques + ' toques, no sale el ✓');
    const rotulos = await page.locator('#lt-orden .lt-etapa').allInnerTexts();
    if (rotulos.length !== caso.pasos.length || rotulos.some(r => !datos.nombresEtapa.includes(r.trim()))) malOrden.push('entrevista ' + (c + 1) + ': no rotula la etapa de cada acción');
    /* el caso que engaña: dos de la misma etapa, cambiadas, siguen valiendo */
    orden = await leeOrden();
    const par = orden.findIndex((t, k) => k > 0 && etapaDe(caso, t) === etapaDe(caso, orden[k - 1]));
    await page.locator('#lt-orden li').nth(par).locator('.lt-flecha').first().tap();
    const cambiado = await leeOrden();
    if (cambiado[par - 1] !== orden[par] || cambiado[par] !== orden[par - 1]) malOrden.push('entrevista ' + (c + 1) + ': la flecha ▲ no sube la acción');
    if ((await texto(page, '#lt-res2')).trim() !== '') malOrden.push('entrevista ' + (c + 1) + ': al mover, el aviso viejo se queda');
    await boton(page, 'ltCompruebaOrden').tap();
    if (!/^✓/.test((await texto(page, '#lt-res2')).trim())) malOrden.push('entrevista ' + (c + 1) + ': dos acciones de la misma etapa cambiadas de lugar la ponen en ✗');
    /* y una de otra etapa fuera de sitio, no */
    const salto = cambiado.findIndex((t, k) => k > 0 && etapaDe(caso, t) > etapaDe(caso, cambiado[k - 1]));
    await page.locator('#lt-orden li').nth(salto).locator('.lt-flecha').first().tap();
    await boton(page, 'ltCompruebaOrden').tap();
    if (!/^✗/.test((await texto(page, '#lt-res2')).trim())) malOrden.push('entrevista ' + (c + 1) + ': con una etapa fuera de sitio sigue dando ✓');
    await boton(page, 'ltOtraEntrevista').tap();
  }
  ok(datos.ordena.length >= 2 && !malOrden.length, 'las ' + datos.ordena.length + ' entrevistas llegan revueltas, se ordenan con las flechas y sale el ✓ con la etapa de cada acción', malOrden.slice(0, 5));
  await boton(page, 'ltIniciaOrden').tap();
  ok((await texto(page, '#lt-res2')).trim() === '' && await page.locator('#lt-orden .lt-etapa').count() === 0, '«Volver a revolver» limpia el aviso y esconde las etapas');

  /* ── 4 · ¿abierta o cerrada? ───────────────────────────────── */
  console.log('\n── 4 · Laboratorio: ¿abierta o cerrada? ──');
  ok(await page.locator('#lt-tipos .lt-op').count() === 2, 'hay dos botones: abierta y cerrada');
  const malPreg = [];
  for (let i = 0; i < datos.preguntas.length; i++) {
    const p = datos.preguntas[i];
    const pintado = await texto(page, '#lt-pregunta');
    if (!pintado.includes(p.txt)) malPreg.push((i + 1) + ': no pinta la pregunta');
    const buena = p.tipo === 'abierta' ? 0 : 1;
    if (i % 3 === 0) {
      await page.locator('#lt-tipos .lt-op').nth(1 - buena).tap();
      const no = (await texto(page, '#lt-res3')).trim();
      if (!/^✗/.test(no) || !no.includes('No: es ' + p.tipo + '.') || !no.includes(p.porque.slice(0, 25))) malPreg.push((i + 1) + ': el fallo no lleva ✗, la clase y el porqué');
    }
    await page.locator('#lt-tipos .lt-op').nth(buena).tap();
    const si = (await texto(page, '#lt-res3')).trim();
    if (!/^✓/.test(si) || !si.includes('Así es: es ' + p.tipo + '.') || !si.includes(p.porque.slice(0, 25))) malPreg.push((i + 1) + ': el acierto no lleva ✓, la clase y el porqué');
    if (await page.locator('#lt-tipos .lt-op[aria-pressed="true"]').count() !== 1) malPreg.push((i + 1) + ': aria-pressed no marca un solo botón');
    await boton(page, 'ltOtraPregunta').tap();
  }
  ok(datos.preguntas.length >= 10 && !malPreg.length, 'las ' + datos.preguntas.length + ' preguntas se resuelven con ✓ o ✗ y su porqué', malPreg.slice(0, 5));
  const dispares = await page.evaluate(() => laboratorioOral.preguntas.filter(p => ltSueleSerAbierta(p.txt) !== (p.tipo === 'abierta')).map(p => p.txt));
  ok(!dispares.length, 'y el revisor de la guía diría lo mismo de cada una de ellas', dispares);

  /* ── 5 · tu guía de entrevista ─────────────────────────────── */
  console.log('\n── 5 · Laboratorio: tu guía de entrevista ──');
  await quitaAviso(page);
  await boton(page, 'ltRevisaGuia').tap();
  ok(/Todavía no hay preguntas/.test(await texto(page, '#lt-revision')), 'con la caja vacía, pide escribir y no califica');
  await boton(page, 'ltArmaGuia').tap();
  ok(/falta escribir a quién vas a entrevistar, para qué es la entrevista, tus preguntas/.test(await texto(page, '#lt-hoja-guia')), 'y no arma la hoja: dice lo que falta');
  const GUIA = [
    '1. ¿Cómo aprendió usted a hacer rosquillas?',
    '2) ¿Por qué empezó a venderlas? <b id="colado">negrita</b><img src="x" onerror="window.__colado=1">',
    '¿Qué opina de las rosquillas de fábrica?',
    '- ¿Cuántos años tiene de hornear?',
    '¿Qué les diría a los jóvenes que quieren aprender?',
    '¿Hornea todos los días?'
  ].join('\n');
  await page.locator('#lt-g-persona').fill('Doña Tina, que hace rosquillas');
  await page.locator('#lt-g-proposito').fill('Saber cómo se aprende un oficio');
  await page.locator('#lt-g-preguntas').fill(GUIA);
  await boton(page, 'ltRevisaGuia').tap();
  let rev = await texto(page, '#lt-revision');
  ok(/✓\s*Tu guía tiene 6 preguntas\./.test(rev), 'cuenta las preguntas');
  ok(/4 suelen ser abiertas y 2 suelen ser cerradas\./.test(rev), 'dice cuántas suelen ser abiertas y cuántas cerradas, sin afirmar que lo son');
  ok(/Esto no es una nota/.test(rev) && /no sabe si tus preguntas sirven/.test(rev), 'dice que no es una nota y qué es lo que no sabe ver');
  ok(!/\b\d+\s*(pts|puntos|%)|\bXP\b/i.test(rev), 'no pone puntos ni XP');
  let colado = await page.evaluate(() => ({ nodo: !!document.getElementById('colado'), img: document.querySelectorAll('#lt-revision img, #lt-revision b, #lt-hoja-guia img, #lt-hoja-guia b').length, corrio: !!window.__colado }));
  ok(!colado.nodo && !colado.img && !colado.corrio, 'una etiqueta escrita en una pregunta no se vuelve HTML ni corre nada', colado);
  const marcas = await page.locator('#lt-revision li.lt-si').allInnerTexts();
  ok(marcas.length >= 2 && marcas.every(t => /^✓/.test(t.trim())), 'cada cosa que encontró bien lleva su ✓, no solo color', marcas.length);
  await boton(page, 'ltArmaGuia').tap();
  const hoja = await texto(page, '#lt-hoja-guia');
  ok(/Guía de entrevista/.test(hoja) && /Doña Tina/.test(hoja) && /Saber cómo se aprende un oficio/.test(hoja) && /Apertura:/.test(hoja) && /Cierre:/.test(hoja), 'arma la hoja con la persona, el propósito y las etapas');
  ok(await page.locator('#lt-hoja-guia ol li').count() === 6 && /¿Cómo aprendió usted a hacer rosquillas\?/.test(hoja) && !/^\s*1\. ¿Cómo/m.test(await page.locator('#lt-hoja-guia ol li').first().innerText()), 'con las seis preguntas, sin repetir la numeración que escribió el alumno');
  ok(hoja.includes('<b id="colado">negrita</b>'), 'y lo que el alumno escribió sale tal cual, como texto');
  ok(/Cópiala en tu cuaderno: aquí no se guarda/.test(hoja), 'y le recuerda copiarla: aquí no se guarda');
  colado = await page.evaluate(() => ({ nodo: !!document.getElementById('colado'), corrio: !!window.__colado }));
  ok(!colado.nodo && !colado.corrio, 'tampoco al armar la hoja se cuela nada', colado);
  /* Casi todas cerradas, un renglón sin signo y otro sin el que abre: lo dice sin desanimar */
  await page.locator('#lt-g-preguntas').fill('¿Vive usted aquí?\n¿Tiene hijos?\nCuénteme de su trabajo\nLe gusta el barrio?\n¿Cómo llegó?');
  await boton(page, 'ltRevisaGuia').tap();
  rev = await texto(page, '#lt-revision');
  ok(/Llevas 4 preguntas/.test(rev) && /procura llegar a 6/.test(rev), 'a una guía corta le dice cuántas lleva y a cuántas llegar');
  ok(/Hay 1 renglón sin signo de interrogación/.test(rev) && /A 1 pregunta le falta el signo que abre/.test(rev), 've el renglón que no es pregunta y el signo que falta');
  ok(/1 suele ser abierta y 3 suelen ser cerradas\./.test(rev) && /Si casi todas son cerradas/.test(rev) && !/incorrect|está mal|te equivocaste/i.test(rev), 'y si casi todas son cerradas lo avisa, sin decirle que está mal');
  const lista = await page.locator('#lt-lista-guia input[type="checkbox"]').count();
  ok(lista >= 5, 'la lista para revisar la guía a mano está, con sus casillas', lista);

  /* ── 6 · tu plan ───────────────────────────────────────────── */
  console.log('\n── 6 · Laboratorio: tu plan de debate o de mesa redonda ──');
  await boton(page, 'ltArmaPlan').tap();
  ok(/Para armar el plan falta: el tema, quién modera, los dos equipos, al menos tres normas\./.test(await texto(page, '#lt-hoja-plan')), 'vacío, no arma el plan: dice lo que falta');
  const vistaDebate = await page.evaluate(() => ({ debate: !document.getElementById('lt-p-solo-debate').hidden, mesa: !document.getElementById('lt-p-solo-mesa').hidden, apretado: document.querySelector('#lt-plan-tec .lt-op[aria-pressed="true"]').dataset.tec }));
  ok(vistaDebate.debate && !vistaDebate.mesa && vistaDebate.apretado === 'debate', 'empieza en debate y pide los dos equipos', vistaDebate);
  await page.locator('#lt-plan-tec .lt-op[data-tec="mesa"]').tap();
  const vistaMesa = await page.evaluate(() => ({ debate: !document.getElementById('lt-p-solo-debate').hidden, mesa: !document.getElementById('lt-p-solo-mesa').hidden, apretado: document.querySelector('#lt-plan-tec .lt-op[aria-pressed="true"]').dataset.tec, pide: document.getElementById('lt-p-pide').textContent }));
  ok(!vistaMesa.debate && vistaMesa.mesa && vistaMesa.apretado === 'mesa' && /conversar/.test(vistaMesa.pide), 'al tocar «Mesa redonda» pide los participantes y cambia la instrucción del tema', vistaMesa);
  await page.locator('#lt-p-tema').fill('La basura en la quebrada del barrio');
  await page.locator('#lt-p-modera').fill('Marlen Ortiz');
  await page.locator('#lt-p-participantes').fill('Rafael, Lupe, Elmer y Dania');
  /* con dos normas no basta */
  await page.locator('#lt-plan-normas label').nth(0).tap();
  await page.locator('#lt-plan-normas label').nth(1).tap();
  await boton(page, 'ltArmaPlan').tap();
  ok(/Para armar el plan falta: al menos tres normas\./.test(await texto(page, '#lt-hoja-plan')), 'con dos normas no lo arma: pide al menos tres');
  await page.locator('#lt-plan-normas label').nth(3).tap();
  ok(await page.locator('#lt-plan-normas input:checked').count() === 3, 'las casillas de las normas se marcan tocando el renglón');
  await page.selectOption('#lt-p-tiempo', { index: 2 });
  await boton(page, 'ltArmaPlan').tap();
  let plan = await texto(page, '#lt-hoja-plan');
  ok(/Plan de mesa redonda/.test(plan) && /Participantes: Rafael, Lupe, Elmer y Dania/.test(plan) && /Modera: Marlen Ortiz/.test(plan) && /Tiempo de cada turno: 3 minutos\./.test(plan) && !/Equipo a favor/.test(plan),
    'arma el plan de la mesa redonda con el tema, quien modera, los participantes y el tiempo');
  ok(await page.locator('#lt-hoja-plan ol li').count() === datos.pasosPlan.mesa && await page.locator('#lt-hoja-plan ul li').count() === 3 && /conclusiones/.test(plan), 'con sus pasos y las tres normas escogidas');
  await page.locator('#lt-plan-tec .lt-op[data-tec="debate"]').tap();
  ok((await texto(page, '#lt-hoja-plan')).trim() === '', 'al cambiar de técnica, el plan anterior se quita: no queda uno de mesa redonda bajo el título de debate');
  await page.locator('#lt-p-tema').fill('¿Se debe cerrar la calle del mercado los domingos?');
  await boton(page, 'ltArmaPlan').tap();
  ok(/falta: los dos equipos\./.test(await texto(page, '#lt-hoja-plan')), 'el debate no se arma sin sus dos equipos');
  await page.locator('#lt-p-favor').fill('Kevin y Daniela');
  await page.locator('#lt-p-contra').fill('Sofía y Allan');
  await boton(page, 'ltArmaPlan').tap();
  plan = await texto(page, '#lt-hoja-plan');
  ok(/Plan de debate/.test(plan) && /Pregunta que se discute: ¿Se debe cerrar la calle del mercado los domingos\?/.test(plan) && /Equipo a favor: Kevin y Daniela/.test(plan) && /Equipo en contra: Sofía y Allan/.test(plan) && /Réplica/.test(plan) && !/undefined|NaN/.test(plan),
    'y con ellos arma el plan del debate, con su réplica');
  ok(/aquí no se guarda/.test(plan), 'y le recuerda copiarlo en el cuaderno');

  /* ── 7 · se toca ───────────────────────────────────────────── */
  console.log('\n── 7 · Se toca y cabe ──');
  const medir = () => page.evaluate(() => {
    const chicos = [...document.querySelectorAll('#s-lab button, #s-lab textarea, #s-lab input[type="text"], #s-lab select, #s-lab .lt-lista label')]
      .filter(b => b.offsetParent)
      .map(b => ({ t: (b.textContent || b.id).trim().slice(0, 28), alto: Math.round(b.getBoundingClientRect().height), ancho: Math.round(b.getBoundingClientRect().width) }))
      .filter(b => b.alto < 44 || b.ancho < 44);
    return { chicos, desborde: document.documentElement.scrollWidth - window.innerWidth,
      fuera: [...document.querySelectorAll('#s-lab .card, #s-lab .lt-op, #s-lab textarea, #s-lab input, #s-lab .lt-hoja, #s-lab .lt-orden li')].filter(n => n.offsetParent && n.getBoundingClientRect().right > window.innerWidth + 1).length };
  });
  let m = await medir();
  ok(!m.chicos.length, 'en el teléfono, todo lo que se toca en el laboratorio mide 44 px o más', m.chicos.slice(0, 5));
  ok(m.desborde <= 0 && !m.fuera, 'y nada se sale a lo ancho', [m.desborde, m.fuera]);
  const sinDedo = await page.evaluate(() => ({
    botones: [...document.querySelectorAll('#s-lab .lt-op, #s-lab .lt-flecha')].every(b => b.tagName === 'BUTTON' && b.type === 'button'),
    casillas: [...document.querySelectorAll('#s-lab .lt-lista input')].every(c => c.parentNode.tagName === 'LABEL'),
    arrastre: document.querySelectorAll('#s-lab [draggable="true"]').length,
    escala: (document.querySelector('meta[name="viewport"]') || {}).content || ''
  }));
  ok(sinDedo.botones && sinDedo.casillas && !sinDedo.arrastre, 'todo se hace tocando botones de verdad (sirven con teclado), las casillas van dentro de su renglón y nada se arrastra', sinDedo);
  ok(!/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\.0)?\b/.test(sinDedo.escala), 'la página deja agrandar con los dedos', sinDedo.escala);
  await page.setViewportSize({ width: 820, height: 1100 });
  m = await medir();
  ok(!m.chicos.length && m.desborde <= 0 && !m.fuera, 'en la tableta también cabe y se toca', [m.chicos.slice(0, 3), m.desborde, m.fuera]);
  await page.setViewportSize({ width: 360, height: 760 });

  /* ── 8 · ningún grado, ya pintado ──────────────────────────── */
  console.log('\n── 8 · Ningún grado a la vista ──');
  const pestanas = await page.evaluate(() => [...document.querySelectorAll('.nav-t[data-s]')].map(b => b.dataset.s));
  const conMarca = [], huecos = [];
  for (const s of pestanas) {
    await page.evaluate(x => go(x), s);
    await page.waitForTimeout(120);
    const t = await page.evaluate('(' + TEXTO_ALUMNO + ')("#' + s + '")');
    if (t === null || t.trim().length < 40) huecos.push(s + ': vacía');
    else if (/\bundefined\b|\bNaN\b|\[object Object\]/.test(t)) huecos.push(s + ': pinta un hueco');
    const marca = marcaEn(t || '');
    if (marca) conMarca.push(s + ': «' + marca + '»');
  }
  ok(pestanas.length >= 13 && !huecos.length, 'las ' + pestanas.length + ' pestañas pintan su contenido', huecos);
  const cabecera = await page.evaluate('(' + TEXTO_ALUMNO + ')("header") || ""') + ' ' + await page.evaluate('(' + TEXTO_ALUMNO + ')(".hero") || ""');
  if (marcaEn(cabecera)) conMarca.push('cabecera: «' + marcaEn(cabecera) + '»');

  /* los exámenes: una forma vieja, la primera del banco grande y la última */
  await page.evaluate(() => go('s-evaluacion'));
  const topeFormas = await page.evaluate(() => evalFormasTotal());
  ok(topeFormas === 50, 'el examen tiene sus 50 formas', topeFormas);
  for (const n of [1, 30, 31, 50]) {
    const ex = await page.evaluate(k => { evalFormNum = k; genEval(); return { forma: window._currentEvalForm, txt: document.getElementById('evalOut').innerText, items: document.querySelectorAll('#evalOut .eval-auto-item').length }; }, n);
    if (ex.forma !== n || ex.items !== 15 || /\bundefined\b/.test(ex.txt)) huecos.push('forma ' + n + ': no se armó entera (' + ex.items + ' preguntas)');
    const marca = marcaEn(ex.txt);
    if (marca) conMarca.push('examen, forma ' + n + ': «' + marca + '»');
  }
  /* las tareas que arma el generador */
  await page.evaluate(() => go('s-tareas'));
  const tipos = await page.evaluate(() => [...document.querySelectorAll('#tgType option')].map(o => o.value));
  for (const tipo of tipos) {
    await page.selectOption('#tgType', tipo);
    const t = await page.evaluate(() => { genTask(); return document.getElementById('tgOut').innerText; });
    if (t.trim().length < 40 || /\bundefined\b/.test(t)) huecos.push('tarea ' + tipo + ': no se armó');
    const marca = marcaEn(t);
    if (marca) conMarca.push('tarea ' + tipo + ': «' + marca + '»');
  }
  ok(!huecos.length, 'los exámenes (formas 1, 30, 31 y 50) y las ' + tipos.length + ' tareas se arman enteros', huecos);
  ok(!conMarca.length, 'y en nada de lo que el alumno ve hay una marca de grado, de nivel ni de modalidad', conMarca.slice(0, 6));
  const propias = await page.evaluate(() => ['tarea-guia-entrevista', 'tarea-plan-debate'].map(id => { const n = document.getElementById(id); return !!n && !!n.offsetParent && /comunidad/.test(n.innerText); }));
  ok(propias.every(Boolean), 'la pestaña Tareas muestra la tarea de la guía y la del plan, sobre su comunidad', propias);

  /* Lo del docente sí lo dice, y está donde debe */
  await page.evaluate(() => go('s-recursos'));
  const docente = await page.evaluate(() => [...document.querySelectorAll('#s-recursos [id^="docente-"]')].filter(n => n.classList.contains('card')).map(n => ({ id: n.id, visible: !!n.offsetParent, txt: n.innerText })));
  ok(docente.length === 2 && docente.every(d => d.visible), 'las dos tarjetas del docente se ven en Recursos', docente.map(d => d.id));
  const loDocente = docente.map(d => d.txt).join(' ');
  ok(/10\.º/.test(loDocente) && /11\.º/.test(loDocente) && /BCH/.test(loDocente) && /BTP/.test(loDocente) && /p\. 109\b/.test(loDocente) && /Pendiente de fuente/.test(loDocente),
    'y dicen el grado, el bachillerato, las páginas del programa y lo pendiente');
  const tiras = await page.evaluate(() => [...document.querySelectorAll('#indicadores-grado .type-chip')].map(n => Math.round(n.getBoundingClientRect().width)));
  ok(tiras.length === 3 && tiras.every(w => w >= 240), 'las tres tarjetas por grado se leen a lo ancho del teléfono, no en tiras', tiras);

  /* ── 9 · la ficha, y nada guardado ─────────────────────────── */
  console.log('\n── 9 · La ficha ──');
  /* `offsetHeight` y no el rectángulo: la pestaña entra con una animación
     que la encoge un instante, y el rectángulo medía 43 px un botón de 44. */
  const enlace = await page.evaluate(() => { const a = document.querySelector('#s-recursos a[href*="ficha-tecnicas-grupales"]'); return a ? { href: a.href, alto: a.offsetHeight } : null; });
  ok(enlace && enlace.href === URL_FICHA && enlace.alto >= 44, 'Recursos enlaza la ficha de la misión, con un botón que se puede tocar', enlace);

  /* Al recargar, lo escrito no vuelve: no se guardó */
  await page.evaluate(() => go('s-lab'));
  await quitaAviso(page);
  await page.locator('#lt-g-preguntas').fill('¿Esta pregunta no debe quedar guardada?');
  await page.locator('#lt-p-tema').fill('Un tema que no debe quedar guardado');
  /* se revisa antes de recargar: si algo guardara lo escrito, sería ahí */
  await boton(page, 'ltRevisaGuia').tap();
  await boton(page, 'ltArmaPlan').tap();
  const enAlmacen = () => page.evaluate(() => Object.keys(localStorage).map(k => localStorage.getItem(k)).concat(Object.keys(sessionStorage).map(k => sessionStorage.getItem(k))).join(' ').includes('no debe quedar guardad'));
  const antes = await enAlmacen();
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => typeof go === 'function');
  const cajas = await page.evaluate(() => ['lt-g-persona', 'lt-g-proposito', 'lt-g-preguntas', 'lt-p-tema', 'lt-p-modera', 'lt-p-favor'].map(id => document.getElementById(id).value).join(''));
  ok(!antes && cajas === '' && !(await enAlmacen()), 'lo que el alumno escribe no se guarda: ni al revisarlo ni al recargar', [antes, cajas]);

  const ficha = await contexto.newPage();
  ficha.on('pageerror', e => errores.push('ficha, error de guion: ' + e.message));
  ficha.on('response', r => { if (r.status() >= 400 && r.url().indexOf(BASE) === 0) errores.push(r.status() + ' ' + r.url().slice(BASE.length)); });
  await ficha.goto(URL_FICHA, { waitUntil: 'load' });
  const f = await ficha.evaluate(() => {
    const qr = document.querySelector('img[src*="qr-mision-tecnicas-grupales"]');
    return { hojas: document.querySelectorAll('.pagina').length, qr: qr ? qr.naturalWidth : 0, txt: document.body.innerText,
      renglones: document.querySelectorAll('.renglones > div').length, dialogos: document.querySelectorAll('.dialogo, .historia').length };
  });
  ok(f.hojas >= 8, 'la ficha abre con sus hojas', f.hojas);
  ok(f.qr > 0, 'su QR se pinta', f.qr);
  ok(f.renglones >= 16, 'trae los renglones para escribir a mano la guía y el plan', f.renglones);
  ok(f.dialogos >= 2 && /Ejemplo nuestro/.test(f.txt), 'sus ejemplos se dicen propios', f.dialogos);
  ok(!marcaEn(f.txt), 'y tampoco dice grado, nivel ni modalidad, ni en la hoja del docente', marcaEn(f.txt));
  ok(/pestaña Recursos/.test(f.txt), 'la nota del docente manda a la pestaña Recursos de la misión');

  ok(!errores.length, 'en todo el recorrido no hubo errores de guion ni archivos que no llegaran', errores.slice(0, 6));

  await nav.close();
  if (fallos) { console.log('\n❌ ' + fallos + ' fallo(s).\n'); process.exit(1); }
  console.log('\n✅ TODO EN VERDE: el laboratorio se resuelve con el dedo, el revisor lee sin calificar, nada se guarda y el alumno no ve ningún grado.\n');
})().catch(e => { console.error('\n✘ La sonda reventó: ' + (e && e.stack || e)); process.exit(1); });
