#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · «Publicidad y propaganda», abierta y tocada
   ------------------------------------------------------------
   verifica-publicidad-propaganda lee los archivos. Esta abre la misión
   en un teléfono de 360 px y la recorre con el dedo, porque lo que más
   se rompe de un laboratorio no se ve leyendo: un botón que no
   responde, un aviso que solo cambia de color, una caja que se sale
   de la pantalla, un fallo que suelta la respuesta.

   1. ABRE SIN TROPIEZOS: ningún error de guion, ningún archivo propio
      que no llegue. Las 11 tarjetas de la guía se ven con su cita, y
      la definición de falsificación profunda se pinta desde el
      vocabulario de Inteligencia Artificial de la plataforma.
   2. ⚠️ «¿PUBLICIDAD, PROPAGANDA O SOLO INFORMA?» SE RESUELVE ENTERO,
      MENSAJE POR MENSAJE. Con la clase equivocada sale un ✗ que dice
      en qué fijarse y NO regala la respuesta; con la correcta, un ✓
      con su porqué. El botón dice si está marcado (aria-pressed) y la
      cuenta sube.
   3. ⚠️ «ENCUENTRA LOS RECURSOS» SE HACE TOCANDO, SIN ARRASTRAR. El
      taller pide una pieza; la equivocada da una pista y no marca
      nada; la correcta queda marcada con su nombre en palabras.
   4. ⚠️ «DETECTA EL ESTEREOTIPO»: la clase equivocada no abre el paso
      de reescribir; la correcta sí, salvo en el caso que no repite
      ninguno. De las tres versiones, solo una vale. Y el revisor de la
      versión propia busca palabras, cuenta, y dice que no es una nota.
   5. «PREGÚNTALE AL MENSAJE»: las preguntas de la lectura crítica,
      cada una con su ✗ que da pista y su ✓ que da el porqué.
   6. ⚠️ «TU CAMPAÑA»: EL REVISOR CUENTA Y NO CALIFICA. No se arma sin
      lo que falta ni con menos de tres normas; cuenta las palabras del
      eslogan y del texto; cada formato pide lo suyo; y lo que el
      alumno escribe se pinta como texto: una etiqueta escrita en el
      texto no se vuelve HTML.
   7. SE TOCA: todo lo que se toca en el laboratorio mide 44 px o más,
      nada se sale a lo ancho, ni en el teléfono ni en una tableta, y
      la página deja agrandar con los dedos.
   8. ⚠️ NINGÚN GRADO A LA VISTA, YA PINTADO. Se recorren todas las
      pestañas, se generan exámenes (viejos y del banco grande) y las
      tareas, y en lo que el alumno ve no sale «11.º», «Bachillerato»,
      «BCH» ni «Media». Las tarjetas del docente, en Recursos, sí.
   9. ⚠️ EL EXAMEN DICE DÓNDE SE ESTUDIA. Calificado en blanco, el
      panel lista las 20 preguntas, cada una con una tarjeta de la guía
      que existe; el botón lleva a esa tarjeta, y al generar otra forma
      el panel se quita.
   10. LA FICHA ABRE, trae su QR pintado, sus renglones y su recuadro
      para el boceto, y tampoco dice grado; el enlace de Recursos lleva
      a ella. Y al recargar la misión, lo que el alumno escribió no
      está: no se guardó.

   Esta sonda no trae ensayo en memoria, porque lo que mira es la página
   viva. Se probó el 5 de diciembre de 2026 rompiendo los archivos de
   verdad, y cada rotura la puso roja: el fallo que regala la respuesta,
   una pieza equivocada que se marca como buena, el plan pintado como
   HTML, el renglón de una casilla bajado a 24 px, un grado en un
   título de la guía, un plan que se arma sin normas, el panel de
   «dónde se estudia» sin enganchar, una pista que dice la respuesta,
   un aviso de fallo sin su signo y un borrador guardado a escondidas.

   Uso:  node _dev/servidor-estatico.js   (en otra terminal)
         node _dev/verifica-publicidad-propaganda-navegador.js
   ============================================================ */
'use strict';

const { abrir, SIN_SW } = require('./lib-navegador');

const BASE = process.env.METAS_BASE || process.env.BASE || 'http://localhost:8123';
const URL_MISION = BASE + '/misiones/media-publicidad-propaganda/publicidad-propaganda.html';
const URL_FICHA = BASE + '/fichas/ficha-publicidad-propaganda.html';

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
const llano = s => String(s).toLowerCase().normalize('NFD').replace(/[^a-z0-9ñ ]+/g, ' ').replace(/\s+/g, ' ').trim();

(async () => {
  const nav = await abrir();
  const errores = [];
  const contexto = await nav.newContext({ ...SIN_SW, viewport: { width: 360, height: 760 }, hasTouch: true });
  const page = await contexto.newPage();
  page.on('pageerror', e => errores.push('error de guion: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && r.url().indexOf(BASE) === 0) errores.push(r.status() + ' ' + r.url().slice(BASE.length)); });

  console.log('\n════════ PUBLICIDAD Y PROPAGANDA · navegador ════════');

  /* ── 1 · abre ──────────────────────────────────────────────── */
  console.log('\n── 1 · Abre sin tropiezos ──');
  await page.goto(URL_MISION, { waitUntil: 'load' });
  await page.waitForFunction(() => typeof go === 'function' && typeof laboratorioMensaje === 'object' && document.querySelectorAll('#pp-clases .pp-op').length > 0);
  await quitaAviso(page);
  const datos = await page.evaluate(() => ({
    L: laboratorioMensaje,
    titulo: TEXTOS.titulo,
    deep: IA_CONCEPTOS.find(c => c.clave === 'deepfake'),
    veri: IA_CONCEPTOS.find(c => c.clave === 'verificar')
  }));
  const L = datos.L;
  ok(/Publicidad y propaganda/.test(await page.title()) && datos.titulo === 'Publicidad y propaganda', 'la página es la de la misión');
  const guia = await page.evaluate(() => {
    const citas = [];
    for (const id of ['s-aprende', 's-estructura']) {
      go(id);
      document.querySelectorAll('#' + id + ' .pp-cita').forEach(c => citas.push({ visible: !!c.offsetParent, txt: c.innerText }));
    }
    go('s-estructura');
    return { citas, deep: document.getElementById('pp-deepfake').innerText, veri: document.getElementById('pp-verificar').innerText };
  });
  ok(guia.citas.length === 11 && guia.citas.every(c => c.visible && /^📎 (Programa oficial de Español|Añadido de la plataforma): /.test(c.txt.trim()) && !/(?<![\p{L}])(págs?\.|hojas?) \d|\bPDF\b|impresa/u.test(c.txt)), 'las 11 tarjetas de la guía muestran su cita: el programa oficial y su apartado, o que es un añadido, sin página impresa ni hoja del PDF (esas quedan en Recursos)', guia.citas.map(c => c.txt.slice(0, 80)));
  ok(guia.citas.filter(c => /^📎 Añadido de la plataforma/.test(c.txt)).length === 3, 'y tres de ellas dicen que son un añadido de la plataforma');
  ok(guia.deep.includes(datos.deep.palabra) && guia.deep.includes(datos.deep.definicion) && guia.veri.includes(datos.veri.definicion),
    'la falsificación profunda y verificar se pintan con las palabras del vocabulario de Inteligencia Artificial', guia.deep);

  /* ── 2 · ¿publicidad, propaganda o solo informa? ───────────── */
  console.log('\n── 2 · Laboratorio: ¿publicidad, propaganda o solo informa? ──');
  await page.evaluate(() => go('s-lab'));
  await page.waitForSelector('#s-lab.active');
  const nClases = await page.locator('#pp-clases .pp-op').count();
  ok(nClases === 3, 'hay un botón por cada clase de mensaje', nClases);
  const malMen = [];
  for (let i = 0; i < L.mensajes.length; i++) {
    const m = L.mensajes[i];
    const pintado = await texto(page, '#lab-display');
    if (!new RegExp('Mensaje ' + (i + 1) + ' de ' + L.mensajes.length).test(pintado) || !pintado.includes(m.txt)) malMen.push((i + 1) + ': no pinta el mensaje');
    if (!/Ejemplo nuestro: mensaje inventado para esta misión/.test(pintado)) malMen.push((i + 1) + ': no dice que el mensaje es inventado');
    const buena = L.clases.findIndex(c => c.id === m.es);
    const mala = (buena + 1) % L.clases.length;
    /* primero la equivocada: lo dice con ✗ y no suelta cuál era */
    await page.locator('#pp-clases .pp-op').nth(mala).tap();
    let res = await texto(page, '#pp-res1');
    if (!/^✗/.test(res.trim()) || !res.includes(L.pistaClase)) malMen.push((i + 1) + ': al fallar no sale el ✗ con la pista');
    if (res.includes(m.porque) || llano(res).includes(llano(L.clases[buena].nombre))) malMen.push((i + 1) + ': al fallar regala la respuesta');
    if (await page.locator('#pp-clases .pp-op').nth(mala).getAttribute('aria-pressed') !== 'true') malMen.push((i + 1) + ': el botón tocado no dice que está marcado');
    /* después la correcta */
    await page.locator('#pp-clases .pp-op').nth(buena).tap();
    res = await texto(page, '#pp-res1');
    if (!/^✓/.test(res.trim()) || !res.includes(m.porque)) malMen.push((i + 1) + ': al acertar no sale el ✓ con su porqué');
    if (!new RegExp('Llevas ' + (i + 1) + ' de ' + L.mensajes.length).test(await texto(page, '#pp-cuenta1'))) malMen.push((i + 1) + ': la cuenta no sube');
    await boton(page, 'ppOtroMensaje').tap();
  }
  ok(!malMen.length, 'los ' + L.mensajes.length + ' mensajes: el fallo da una pista sin regalar la respuesta, el acierto da el porqué y la cuenta sube', malMen.slice(0, 5));

  /* ── 3 · encuentra los recursos ────────────────────────────── */
  console.log('\n── 3 · Laboratorio: encuentra los recursos ──');
  const malAn = [];
  for (let n = 0; n < L.anuncios.length; n++) {
    const an = L.anuncios[n];
    if (!(await texto(page, '#pp-anuncio-titulo')).includes(an.titulo) || !/^Ejemplo nuestro/.test(await texto(page, '#pp-anuncio-nota'))) malAn.push('anuncio ' + (n + 1) + ': no pinta su título o no se dice inventado');
    if (await page.locator('#pp-partes .pp-op').count() !== an.partes.length) malAn.push('anuncio ' + (n + 1) + ': no pinta todas sus piezas');
    for (let k = 0; k < an.pide.length; k++) {
      const rec = L.recursos.find(r => r.id === an.pide[k]);
      if (!(await texto(page, '#pp-pide')).includes(rec.pide)) malAn.push('anuncio ' + (n + 1) + ': no pide «' + rec.nombre + '»');
      const buena = an.partes.findIndex(p => p.es === rec.id);
      const mala = an.partes.findIndex((p, i) => i !== buena);
      await page.locator('#pp-partes .pp-op').nth(mala).tap();
      let res = await texto(page, '#pp-res2');
      if (!/^✗/.test(res.trim()) || !res.includes(rec.pista)) malAn.push('anuncio ' + (n + 1) + ', ' + rec.nombre + ': al fallar no sale el ✗ con la pista');
      if (res.includes(an.partes[buena].txt)) malAn.push('anuncio ' + (n + 1) + ', ' + rec.nombre + ': al fallar copia la pieza correcta');
      if (!(await texto(page, '#pp-pide')).includes(rec.pide)) malAn.push('anuncio ' + (n + 1) + ', ' + rec.nombre + ': con un fallo ya pide la siguiente');
      await page.locator('#pp-partes .pp-op').nth(buena).tap();
      res = await texto(page, '#pp-res2');
      if (!/^✓/.test(res.trim())) malAn.push('anuncio ' + (n + 1) + ', ' + rec.nombre + ': al acertar no sale el ✓');
      const marcada = await page.locator('#pp-partes .pp-op').nth(buena).evaluate(b => ({ pulsado: b.getAttribute('aria-pressed'), txt: b.innerText }));
      if (marcada.pulsado !== 'true' || !marcada.txt.includes('✓ ' + rec.nombre)) malAn.push('anuncio ' + (n + 1) + ', ' + rec.nombre + ': la pieza encontrada no queda marcada con su nombre');
    }
    if (!/Ya encontraste todos los recursos/.test(await texto(page, '#pp-pide'))) malAn.push('anuncio ' + (n + 1) + ': no dice que está completo');
    if (!new RegExp('Llevas ' + (n + 1) + ' de ' + L.anuncios.length).test(await texto(page, '#pp-cuenta2'))) malAn.push('anuncio ' + (n + 1) + ': la cuenta no sube');
    await boton(page, 'ppOtroAnuncio').tap();
  }
  ok(!malAn.length, 'los ' + L.anuncios.length + ' anuncios se completan tocando: la pieza equivocada da una pista y la correcta queda marcada con su nombre', malAn.slice(0, 5));

  /* ── 4 · detecta el estereotipo ────────────────────────────── */
  console.log('\n── 4 · Laboratorio: detecta el estereotipo y reescríbelo ──');
  const malEst = [];
  let conVersiones = -1;
  for (let i = 0; i < L.estereotipos.length; i++) {
    const e = L.estereotipos[i];
    const pintado = await texto(page, '#pp-estereo');
    if (!new RegExp('Caso ' + (i + 1) + ' de ' + L.estereotipos.length).test(pintado) || !pintado.includes(e.txt) || !/Ejemplo nuestro: anuncio inventado/.test(pintado)) malEst.push((i + 1) + ': no pinta el caso o no se dice inventado');
    const buena = L.tipos.findIndex(t => t.id === e.tipo);
    const mala = (buena + 1) % L.tipos.length;
    await page.locator('#pp-tipos .pp-op').nth(mala).tap();
    let res = await texto(page, '#pp-res3');
    if (!/^✗/.test(res.trim()) || !res.includes(L.pistaTipo) || res.includes(e.porque)) malEst.push((i + 1) + ': al fallar no da la pista, o regala el porqué');
    if (await page.locator('#pp-reescribe').isVisible()) malEst.push((i + 1) + ': con la clase equivocada ya deja reescribir');
    await page.locator('#pp-tipos .pp-op').nth(buena).tap();
    res = await texto(page, '#pp-res3');
    if (!/^✓/.test(res.trim()) || !res.includes(e.porque)) malEst.push((i + 1) + ': al acertar no sale el ✓ con su porqué');
    if (!e.versiones.length) {
      if (await page.locator('#pp-reescribe').isVisible()) malEst.push((i + 1) + ': no hay estereotipo y pide reescribir');
    } else {
      conVersiones = i;
      if (!(await page.locator('#pp-reescribe').isVisible()) || await page.locator('#pp-versiones .pp-op').count() !== e.versiones.length) malEst.push((i + 1) + ': no ofrece las versiones');
      const vBuena = e.versiones.findIndex(v => v.ok), vMala = e.versiones.findIndex(v => !v.ok);
      await page.locator('#pp-versiones .pp-op').nth(vMala).tap();
      res = await texto(page, '#pp-res3b');
      if (!/^✗/.test(res.trim()) || !res.includes(L.pistaVersion) || res.includes(e.versiones[vBuena].txt)) malEst.push((i + 1) + ': la versión equivocada no da la pista, o dice cuál era');
      if (new RegExp('Llevas ' + (i + 1) + ' de').test(await texto(page, '#pp-cuenta3'))) malEst.push((i + 1) + ': cuenta el caso antes de escoger la versión respetuosa');
      await page.locator('#pp-versiones .pp-op').nth(vBuena).tap();
      res = await texto(page, '#pp-res3b');
      if (!/^✓/.test(res.trim())) malEst.push((i + 1) + ': la versión respetuosa no sale con ✓');
    }
    if (!new RegExp('Llevas ' + (i + 1) + ' de ' + L.estereotipos.length).test(await texto(page, '#pp-cuenta3'))) malEst.push((i + 1) + ': la cuenta no sube');
    if (i < L.estereotipos.length - 1) await boton(page, 'ppOtroCaso').tap();
  }
  ok(!malEst.length, 'los ' + L.estereotipos.length + ' casos: la clase equivocada da pista y no abre el paso de reescribir, y solo una versión vale', malEst.slice(0, 5));
  /* la versión propia, sobre el último caso (que trae palabras que vigilar) */
  const ultimo = L.estereotipos[L.estereotipos.length - 1];
  ok(conVersiones === L.estereotipos.length - 1 && ultimo.vigila.length > 0, 'el último caso deja escribir una versión propia');
  await boton(page, 'ppRevisaVersion').tap();
  ok(/Todavía no hay nada escrito/.test(await texto(page, '#pp-res3c')), 'el revisor de la versión propia avisa si la caja está vacía');
  await page.locator('#pp-e-propia').fill('Un afiche que muestra a la gente ' + ultimo.vigila[0] + ' en la playa.');
  await boton(page, 'ppRevisaVersion').tap();
  let rev = await texto(page, '#pp-res3c');
  ok(rev.includes('todavía dice «' + ultimo.vigila[0] + '»') && /Tu versión tiene \d+ palabras/.test(rev), 'si la versión repite las palabras señaladas, lo dice y cuenta las palabras', rev.slice(0, 90));
  await page.locator('#pp-e-propia').fill('Un afiche con maestras, pescadores y <b>músicos</b> del pueblo.');
  await boton(page, 'ppRevisaVersion').tap();
  rev = await texto(page, '#pp-res3c');
  ok(/^✓/.test(rev.trim()) && /ya no usa las palabras/.test(rev) && /Esto no es una nota/.test(rev) && /compañero/.test(rev), 'si ya no las usa, lo dice con ✓, y aclara que no es una nota y que lo lea un compañero');

  /* ── 5 · pregúntale al mensaje ─────────────────────────────── */
  console.log('\n── 5 · Laboratorio: pregúntale al mensaje ──');
  const malPre = [];
  for (let i = 0; i < L.preguntas.length; i++) {
    const p = L.preguntas[i];
    const pintado = await texto(page, '#pp-preg-mensaje');
    if (!pintado.includes(p.mensaje) || !(await texto(page, '#pp-preg-titulo')).includes(p.pregunta)) malPre.push((i + 1) + ': no pinta el mensaje o la pregunta');
    const buena = p.opciones.findIndex(o => o.ok), mala = p.opciones.findIndex(o => !o.ok);
    await page.locator('#pp-preg-ops .pp-op').nth(mala).tap();
    let res = await texto(page, '#pp-res4');
    if (!/^✗/.test(res.trim()) || !res.includes(p.pista) || res.includes(p.porque) || res.includes(p.opciones[buena].txt)) malPre.push((i + 1) + ': al fallar no da la pista, o regala la respuesta');
    await page.locator('#pp-preg-ops .pp-op').nth(buena).tap();
    res = await texto(page, '#pp-res4');
    if (!/^✓/.test(res.trim()) || !res.includes(p.porque)) malPre.push((i + 1) + ': al acertar no sale el ✓ con su porqué');
    if (!new RegExp('Llevas ' + (i + 1) + ' de ' + L.preguntas.length).test(await texto(page, '#pp-cuenta4'))) malPre.push((i + 1) + ': la cuenta no sube');
    await boton(page, 'ppOtraPregunta').tap();
  }
  ok(!malPre.length, 'las ' + L.preguntas.length + ' preguntas de la lectura crítica: pista al fallar, porqué al acertar', malPre.slice(0, 5));

  /* ── 6 · tu campaña ────────────────────────────────────────── */
  console.log('\n── 6 · Laboratorio: tu campaña ética ──');
  await boton(page, 'ppRevisaPlan').tap();
  rev = await texto(page, '#pp-revision');
  ok(/Llevas 0 normas marcadas/.test(rev) && /Falta escribir:/.test(rev) && /Esto no es una nota/.test(rev), 'en blanco, el revisor dice lo que falta y que eso no es una nota');
  await boton(page, 'ppArmaPlan').tap();
  ok(/Para armar el plan falta:.*al menos tres normas/.test(await texto(page, '#pp-hoja-plan')) && await page.locator('#pp-hoja-plan .pp-hoja').count() === 0, 'el plan no se arma en blanco ni sin tres normas');
  ok(await page.locator('#pp-plan-tipo .pp-op').count() === 2 && await page.locator('#pp-plan-formato .pp-op').count() === 3 && await page.locator('#pp-plan-normas input[type="checkbox"]').count() === L.plan.normas.length,
    'se escoge entre una causa y un emprendimiento inventado, entre afiche, cuña y guion, y entre ' + L.plan.normas.length + ' normas');
  await page.locator('#pp-p-que').fill('Que nadie tire basura en la quebrada');
  await page.locator('#pp-p-publico').fill('Las familias de la colonia');
  await page.locator('#pp-p-accion').fill('Que saquen la basura solo el día del camión');
  await page.locator('#pp-p-eslogan').fill('Una quebrada limpia es tarea de todos los que vivimos cerca de ella');
  await page.locator('#pp-p-texto').fill('Imagen: una quebrada con peces.\nColores: verde y celeste.\n<img src=x onerror="window.ppRoto=1"> Palabras: saca la basura el martes.');
  await page.locator('#pp-p-firma').fill('Equipo Quebrada Viva');
  await boton(page, 'ppRevisaPlan').tap();
  rev = await texto(page, '#pp-revision');
  ok(/Tu eslogan tiene 13 palabras/.test(rev) && /recortarlo/.test(rev), 'cuenta las palabras del eslogan y avisa cuando pasa de ocho', rev.slice(0, 120));
  await page.locator('#pp-p-eslogan').fill('Quebrada limpia, colonia sana');
  await boton(page, 'ppRevisaPlan').tap();
  rev = await texto(page, '#pp-revision');
  ok(/✓ Tu eslogan tiene 4 palabras: es corto/.test(rev) && /Tu texto tiene \d+ palabras/.test(rev) && /Escoge al menos tres/.test(rev), 'con el eslogan corto lo dice con ✓, cuenta el texto y sigue pidiendo las tres normas');
  for (const n of [0, 1, 3]) await page.locator('#pp-plan-normas label').nth(n).tap();
  await boton(page, 'ppRevisaPlan').tap();
  ok(/✓ Marcaste 3 normas éticas/.test(await texto(page, '#pp-revision')), 'las casillas se marcan tocando su renglón, y el revisor las cuenta');
  await boton(page, 'ppArmaPlan').tap();
  let plan = await texto(page, '#pp-hoja-plan');
  ok(/Plan de mi campaña/.test(plan) && /Lo que quiero que cambie: Que nadie tire basura en la quebrada/.test(plan) && /Le hablo a: Las familias de la colonia/.test(plan) && /Eslogan: Quebrada limpia, colonia sana/.test(plan) && /Formato: Afiche\./.test(plan) && /Firma: Equipo Quebrada Viva/.test(plan) && !/undefined|NaN/.test(plan),
    'arma el plan de la campaña con lo que el alumno escribió');
  const hoja = await page.evaluate(() => ({ img: document.querySelectorAll('#pp-hoja-plan img, #pp-revision img, #pp-res3c b').length, roto: window.ppRoto === 1, pasos: document.querySelectorAll('#pp-hoja-plan ol li').length, normas: document.querySelectorAll('#pp-hoja-plan ul li').length }));
  ok(plan.includes('<img src=x onerror="window.ppRoto=1">') && !hoja.img && !hoja.roto, 'lo que el alumno escribe se pinta como texto: una etiqueta no se vuelve HTML', hoja);
  ok(hoja.pasos === 4 && hoja.normas === 3 && /Idea:[\s\S]*Boceto:[\s\S]*Prueba:[\s\S]*Mejora:/.test(plan), 'con los cuatro pasos en su orden y las tres normas escogidas', hoja);
  ok(/aquí no se guarda/.test(plan), 'y le recuerda copiarlo en el cuaderno');
  /* el afiche tiene tope de palabras; la cuña y el guion piden otra cosa */
  await page.locator('#pp-p-texto').fill(new Array(41).fill('palabra').join(' '));
  await boton(page, 'ppRevisaPlan').tap();
  ok(/Tu texto tiene 41 palabras\. Un afiche se lee de pasada/.test(await texto(page, '#pp-revision')) && await page.locator('#pp-revision li.pp-falta').count() >= 1, 'un afiche con demasiadas palabras recibe su aviso');
  const pideAfiche = await texto(page, '#pp-p-pide-texto');
  await page.locator('#pp-plan-formato .pp-op[data-formato="cuna"]').tap();
  const pideCuna = await texto(page, '#pp-p-pide-texto');
  ok(pideCuna !== pideAfiche && /oye|voz/i.test(pideCuna) && (await texto(page, '#pp-hoja-plan')).trim() === '' && await page.locator('#pp-plan-formato .pp-op[data-formato="cuna"]').getAttribute('aria-pressed') === 'true',
    'al cambiar a cuña, el taller pide lo que se oye y quita el plan anterior', pideCuna);
  await page.locator('#pp-plan-tipo .pp-op[data-tipo="emprendimiento"]').tap();
  ok(/inventado/.test(await texto(page, '#pp-p-pide')), 'y si la campaña es de un emprendimiento, pide que sea inventado');
  await boton(page, 'ppArmaPlan').tap();
  plan = await texto(page, '#pp-hoja-plan');
  ok(/Lo que anuncio:/.test(plan) && /Formato: Cuña de radio de 20 segundos\./.test(plan), 'y el plan sale como cuña de un emprendimiento');
  const rotulos = await page.evaluate(() => [...document.querySelectorAll('#s-lab label[for]')].map(l => l.innerText));
  ok(rotulos.length === 7 && !rotulos.some(r => /\b(tu nombre|apellido|teléfono|dirección|correo|edad)\b/i.test(r)) && /No escribas tu nombre ni el de nadie/.test(await texto(page, '#s-lab')),
    'ninguna caja pide un dato personal, y el taller avisa que no se escriba ninguno', rotulos.length);

  /* ── 7 · se toca ───────────────────────────────────────────── */
  console.log('\n── 7 · Se toca y cabe ──');
  const medir = () => page.evaluate(() => {
    const chicos = [...document.querySelectorAll('#s-lab button, #s-lab textarea, #s-lab input[type="text"], #s-lab select, #s-lab .pp-lista label')]
      .filter(b => b.offsetParent)
      .map(b => ({ t: (b.textContent || b.id).trim().slice(0, 28), alto: Math.round(b.getBoundingClientRect().height), ancho: Math.round(b.getBoundingClientRect().width) }))
      .filter(b => b.alto < 44 || b.ancho < 44);
    return { chicos, desborde: document.documentElement.scrollWidth - window.innerWidth,
      fuera: [...document.querySelectorAll('#s-lab .card, #s-lab .pp-op, #s-lab textarea, #s-lab input, #s-lab .pp-hoja')].filter(n => n.offsetParent && n.getBoundingClientRect().right > window.innerWidth + 1).length };
  });
  let m = await medir();
  ok(!m.chicos.length, 'en el teléfono, todo lo que se toca en el laboratorio mide 44 px o más', m.chicos.slice(0, 5));
  ok(m.desborde <= 0 && !m.fuera, 'y nada se sale a lo ancho', [m.desborde, m.fuera]);
  const sinDedo = await page.evaluate(() => ({
    botones: [...document.querySelectorAll('#s-lab .pp-op')].every(b => b.tagName === 'BUTTON' && b.type === 'button'),
    casillas: [...document.querySelectorAll('#s-lab .pp-lista input')].every(c => c.parentNode.tagName === 'LABEL'),
    arrastre: document.querySelectorAll('#s-lab [draggable="true"]').length,
    escala: (document.querySelector('meta[name="viewport"]') || {}).content || '',
    /* nada dicho solo con color: todo aviso de acierto o de fallo lleva su signo */
    sinSigno: [...document.querySelectorAll('#s-lab .pp-aviso.pp-si, #s-lab .pp-aviso.pp-no, #s-lab li.pp-si')].filter(n => n.offsetParent && !/^[✓✗]/.test(n.innerText.trim())).length
  }));
  ok(sinDedo.botones && sinDedo.casillas && !sinDedo.arrastre, 'todo se hace tocando botones de verdad (sirven con teclado), las casillas van dentro de su renglón y nada se arrastra', sinDedo);
  ok(!sinDedo.sinSigno, 'ningún acierto ni fallo se dice solo con color: llevan ✓ o ✗', sinDedo.sinSigno);
  ok(!/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\.0)?\b/.test(sinDedo.escala), 'la página deja agrandar con los dedos', sinDedo.escala);
  await page.setViewportSize({ width: 820, height: 1100 });
  m = await medir();
  ok(!m.chicos.length && m.desborde <= 0 && !m.fuera, 'en la tableta también cabe y se toca', [m.chicos.slice(0, 3), m.desborde, m.fuera]);
  await page.setViewportSize({ width: 360, height: 760 });

  /* ── 8 · ningún grado, ya pintado ──────────────────────────── */
  console.log('\n── 8 · Ningún grado a la vista ──');
  const pestanas = await page.evaluate(() => [...document.querySelectorAll('.nav-t[data-s]')].map(b => b.dataset.s));
  const conMarca = [], huecos = [], anchas = [];
  for (const s of pestanas) {
    await page.evaluate(x => go(x), s);
    await page.waitForTimeout(120);
    const t = await page.evaluate('(' + TEXTO_ALUMNO + ')("#' + s + '")');
    if (t === null || t.trim().length < 40) huecos.push(s + ': vacía');
    else if (/\bundefined\b|\bNaN\b|\[object Object\]/.test(t)) huecos.push(s + ': pinta un hueco');
    const marca = marcaEn(t || '');
    if (marca) conMarca.push(s + ': «' + marca + '»');
    const sobra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (sobra > 0) anchas.push(s + ': se sale ' + sobra + ' px');
  }
  ok(pestanas.length >= 13 && !huecos.length, 'las ' + pestanas.length + ' pestañas pintan su contenido', huecos);
  ok(!anchas.length, 'y ninguna se sale a lo ancho del teléfono', anchas);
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
  /* el de Pensamiento Crítico, aparte */
  const critico = await page.evaluate(() => {
    if (typeof genEvalCrit !== 'function') return null;
    const envoltura = document.getElementById('evalCritWrap');
    if (envoltura) envoltura.style.display = '';
    genEvalCrit();
    return (document.getElementById('evalCritOut') || {}).innerText || '';
  });
  if (critico === null || critico.trim().length < 200 || /\bundefined\b/.test(critico)) huecos.push('la prueba de Pensamiento Crítico no se armó');
  else if (marcaEn(critico)) conMarca.push('Pensamiento Crítico: «' + marcaEn(critico) + '»');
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
  ok(!huecos.length, 'los exámenes (formas 1, 30, 31 y 50), la prueba de Pensamiento Crítico y las ' + tipos.length + ' tareas se arman enteros', huecos);
  ok(!conMarca.length, 'y en nada de lo que el alumno ve hay una marca de grado, de nivel ni de modalidad', conMarca.slice(0, 6));
  const propias = await page.evaluate(() => ['tarea-afiche', 'tarea-cuna-guion'].map(id => { const n = document.getElementById(id); return !!n && !!n.offsetParent && /Idea[\s\S]*Prueba[\s\S]*Mejora/.test(n.innerText); }));
  ok(propias.every(Boolean), 'la pestaña Tareas muestra la tarea del afiche y la de la cuña o el guion, con sus pasos', propias);

  /* Lo del docente sí lo dice, y está donde debe */
  await page.evaluate(() => go('s-recursos'));
  const docente = await page.evaluate(() => [...document.querySelectorAll('#s-recursos [id^="docente-"]')].filter(n => n.classList.contains('card')).map(n => ({ id: n.id, visible: !!n.offsetParent, txt: n.innerText })));
  ok(docente.length === 2 && docente.every(d => d.visible), 'las dos tarjetas del docente se ven en Recursos', docente.map(d => d.id));
  const loDocente = docente.map(d => d.txt).join(' ');
  ok(/11\.º/.test(loDocente) && /BCH/.test(loDocente) && /BTP/.test(loDocente) && /pág\. 10 impresa, hoja 111 del PDF/.test(loDocente) && /Versión Preliminar 2025/.test(loDocente) && /Pendiente de fuente/.test(loDocente) && (loDocente.match(/AÑADIDO:/g) || []).length === 3,
    'y dicen el grado, el bachillerato, las páginas del programa, que es una versión preliminar, los tres añadidos y lo pendiente');
  const listas = await page.evaluate(() => ({ pend: document.querySelectorAll('#docente-pendientes li').length, anad: document.querySelectorAll('#docente-anadidos li').length }));
  ok(listas.pend === 7 && listas.anad === 3, 'con sus siete fuentes pendientes y sus tres añadidos', listas);
  const tiras = await page.evaluate(() => [...document.querySelectorAll('#indicadores-grado .type-chip')].map(n => Math.round(n.getBoundingClientRect().width)));
  ok(tiras.length === 3 && tiras.every(w => w >= 240), 'las tres tarjetas por grado se leen a lo ancho del teléfono, no en tiras', tiras);

  /* ── 9 · el examen dice dónde se estudia ───────────────────── */
  console.log('\n── 9 · El examen dice dónde se estudia ──');
  await page.evaluate(() => go('s-evaluacion'));
  const antesDeCalificar = await page.evaluate(() => { evalFormNum = 31; genEval(); const p = document.getElementById('pp-donde'); return !!p && p.hidden && p.innerText.trim() === ''; });
  ok(antesDeCalificar, 'antes de calificar, el panel no se ve');
  const panel = await page.evaluate(() => {
    gradeEval();
    const p = document.getElementById('pp-donde');
    const titulos = [...document.querySelectorAll('#s-aprende .card h2, #s-estructura .card h2')].map(h => h.textContent.replace(/^[^A-Za-zÁÉÍÓÚáéíóú¿«]+/, '').trim());
    const filas = [...p.querySelectorAll('.pp-donde-fila')].map(f => ({
      txt: f.innerText, tarjetas: [...f.innerText.matchAll(/tarjeta «([^»]+)»/g)].map(x => x[1]),
      boton: (f.querySelector('button.pp-estudiar') || {}).offsetHeight || 0
    }));
    return { visible: !p.hidden && !!p.offsetParent, txt: p.innerText, filas, titulos, ancho: document.documentElement.scrollWidth - window.innerWidth };
  });
  ok(panel.visible && /Dónde se estudia lo que falló/.test(panel.txt) && /Fallaste 20 preguntas/.test(panel.txt), 'calificado en blanco, el panel aparece y cuenta las 20 preguntas', panel.filas.length);
  const sinTarjeta = panel.filas.filter(f => !f.tarjetas.length || f.tarjetas.some(t => !panel.titulos.includes(t)) || !/^✗ Pregunta \d+\./.test(f.txt.trim()));
  ok(panel.filas.length === 20 && !sinTarjeta.length, 'cada pregunta fallada dice, con su ✗, en qué tarjeta de la guía se estudia, y esa tarjeta existe', sinTarjeta.map(f => f.txt.slice(0, 50)).slice(0, 4));
  ok(panel.filas.every(f => f.boton >= 44) && panel.ancho <= 0, 'cada una trae su botón «Ir a estudiarlo», de 44 px, y el panel no se sale a lo ancho', panel.filas.filter(f => f.boton < 44).length);
  const destino = panel.filas[0].tarjetas[0];
  await page.locator('#pp-donde .pp-donde-fila button.pp-estudiar').first().tap();
  await page.waitForTimeout(700);
  const llego = await page.evaluate(t => {
    const h = [...document.querySelectorAll('#s-aprende .card h2, #s-estructura .card h2')].find(x => x.textContent.replace(/^[^A-Za-zÁÉÍÓÚáéíóú¿«]+/, '').trim() === t);
    if (!h) return null;
    const r = h.getBoundingClientRect();
    return { activa: h.closest('.sec').classList.contains('active'), arriba: Math.round(r.top), alto: window.innerHeight };
  }, destino);
  ok(llego && llego.activa && llego.arriba >= -5 && llego.arriba < llego.alto, 'el botón lleva a la tarjeta «' + destino + '», que queda a la vista', llego);
  await page.evaluate(() => go('s-evaluacion'));
  const trasOtra = await page.evaluate(() => { evalFormNum = 2; genEval(); const p = document.getElementById('pp-donde'); return p.hidden && p.innerText.trim() === ''; });
  ok(trasOtra, 'y al generar otra forma, el panel se quita: ya no habla de lo que está en pantalla');

  /* ── 10 · la ficha, y nada guardado ────────────────────────── */
  console.log('\n── 10 · La ficha, y nada guardado ──');
  await page.evaluate(() => go('s-recursos'));
  /* `offsetHeight` y no el rectángulo: la pestaña entra con una animación
     que la encoge un instante, y el rectángulo medía 43 px un botón de 44. */
  const enlace = await page.evaluate(() => { const a = document.querySelector('#s-recursos a[href*="ficha-publicidad-propaganda"]'); return a ? { href: a.href, alto: a.offsetHeight } : null; });
  ok(enlace && enlace.href === URL_FICHA && enlace.alto >= 44, 'Recursos enlaza la ficha de la misión, con un botón que se puede tocar', enlace);

  /* Al recargar, lo escrito no vuelve: no se guardó */
  await page.evaluate(() => go('s-lab'));
  await quitaAviso(page);
  await page.locator('#pp-p-que').fill('Una idea que no debe quedar guardada');
  await page.locator('#pp-p-texto').fill('Un texto que no debe quedar guardado');
  /* se revisa y se arma antes de recargar: si algo guardara lo escrito, sería ahí */
  await boton(page, 'ppRevisaPlan').tap();
  await boton(page, 'ppArmaPlan').tap();
  const enAlmacen = () => page.evaluate(() => Object.keys(localStorage).map(k => localStorage.getItem(k)).concat(Object.keys(sessionStorage).map(k => sessionStorage.getItem(k))).join(' ').includes('no debe quedar guardad'));
  const antes = await enAlmacen();
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => typeof go === 'function');
  const cajas = await page.evaluate(() => ['pp-p-que', 'pp-p-publico', 'pp-p-accion', 'pp-p-eslogan', 'pp-p-texto', 'pp-p-firma', 'pp-e-propia'].map(id => document.getElementById(id).value).join(''));
  ok(!antes && cajas === '' && !(await enAlmacen()), 'lo que el alumno escribe no se guarda: ni al revisarlo ni al recargar', [antes, cajas]);

  const ficha = await contexto.newPage();
  ficha.on('pageerror', e => errores.push('ficha, error de guion: ' + e.message));
  ficha.on('response', r => { if (r.status() >= 400 && r.url().indexOf(BASE) === 0) errores.push(r.status() + ' ' + r.url().slice(BASE.length)); });
  await ficha.goto(URL_FICHA, { waitUntil: 'load' });
  const f = await ficha.evaluate(() => {
    const qr = document.querySelector('img[src*="qr-mision-publicidad-propaganda"]');
    const boceto = document.querySelector('.boceto');
    return { hojas: document.querySelectorAll('.pagina').length, qr: qr ? qr.naturalWidth : 0, txt: document.body.innerText,
      renglones: document.querySelectorAll('.renglones > div').length, boceto: boceto ? Math.round(boceto.getBoundingClientRect().height) : 0,
      dialogos: document.querySelectorAll('.dialogo').length };
  });
  ok(f.hojas === 10, 'la ficha abre con sus 10 hojas', f.hojas);
  ok(f.qr > 0, 'su QR se pinta', f.qr);
  ok(f.renglones >= 11 && f.boceto >= 150, 'trae los renglones para escribir a mano el plan y el guion, y un recuadro para dibujar el boceto', [f.renglones, f.boceto]);
  ok(f.dialogos >= 2 && /Ejemplo nuestro/.test(f.txt), 'sus ejemplos se dicen propios', f.dialogos);
  ok(!marcaEn(f.txt), 'y tampoco dice grado, nivel ni modalidad, ni en la hoja del docente', marcaEn(f.txt));
  ok(/pestaña Recursos/.test(f.txt), 'la nota del docente manda a la pestaña Recursos de la misión');

  ok(!errores.length, 'en todo el recorrido no hubo errores de guion ni archivos que no llegaran', errores.slice(0, 6));

  await nav.close();
  if (fallos) { console.log('\n❌ ' + fallos + ' fallo(s).\n'); process.exit(1); }
  console.log('\n✅ TODO EN VERDE: el laboratorio se resuelve con el dedo sin regalar respuestas, el revisor cuenta sin calificar, el examen dice dónde se estudia, nada se guarda y el alumno no ve ningún grado.\n');
})().catch(e => { console.error('\n✘ La sonda reventó: ' + (e && e.stack || e)); process.exit(1); });
