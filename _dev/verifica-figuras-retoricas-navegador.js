#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · «Figuras retóricas en la poesía», abierta y tocada
   ------------------------------------------------------------
   verifica-figuras-retoricas lee los archivos. Esta abre la misión en
   un teléfono de 360 px y la recorre con el dedo, porque lo que más
   se rompe de un laboratorio no se ve leyendo: un botón que no
   responde, un aviso que solo cambia de color, una caja que se sale
   de la pantalla.

   1. ABRE SIN TROPIEZOS: ningún error de guion, ningún archivo propio
      que no llegue.
   2. ⚠️ «CAZA LA FIGURA» SE RESUELVE ENTERO, VERSO POR VERSO. En cada
      uno de los versos se marcan justo las figuras anotadas y tiene
      que salir un ✓ con su explicación por cada una; si falta una, lo
      dice y deja pedir «ver las que me faltan»; y una figura que no
      está anotada no sale como «mal»: sale con ✗ y con la frase que
      invita a discutirla. Todo aviso lleva su marca (✓ o ✗) además del
      color, y el botón dice si está marcado (aria-pressed).
   3. «ARMA TU VERSO» DA UN VERSO CON CADA TEMA Y CADA MOLDE, sin
      huecos ni «undefined». Y el caso que engaña: con «Mi abuela», el
      molde de la personificación dice que ahí no hay figura, porque
      una abuela ya es una persona.
   4. ⚠️ «TU POEMA»: EL REVISOR LEE Y NO CALIFICA. Encuentra lo que una
      máquina alcanza a ver (el enlace de un símil, una onomatopeya,
      dos versos que empiezan igual, una pregunta, una aliteración),
      dice que eso no es una nota, y lo que el alumno escribe se pinta
      como texto: una etiqueta escrita en el poema no se vuelve HTML.
      Al recargar, el poema no está: no se guardó en ninguna parte.
   5. SE TOCA: todo botón del laboratorio mide 44 px o más, nada se
      sale a lo ancho, ni en el teléfono ni en una tableta.
   6. ⚠️ NINGÚN GRADO A LA VISTA, YA PINTADO. Se recorren todas las
      pestañas, se generan exámenes (viejos y del banco grande), las
      tareas y la hoja de imprimir, y en lo que el alumno ve no sale
      «10.º», «Bachillerato», «BCH» ni «Media». La sonda de archivos
      mira lo escrito; esta mira lo que el motor pinta con ello. Las
      tarjetas del docente, en Recursos, sí lo dicen.
   7. LA FICHA ABRE, trae su QR pintado y tampoco dice grado; y el
      enlace de Recursos lleva a ella.

   Uso:  node _dev/servidor-estatico.js   (en otra terminal)
         node _dev/verifica-figuras-retoricas-navegador.js
   ============================================================ */
'use strict';

const { abrir, SIN_SW } = require('./lib-navegador');

const BASE = process.env.METAS_BASE || process.env.BASE || 'http://localhost:8123';
const URL_MISION = BASE + '/misiones/media-figuras-retoricas/figuras-retoricas.html';
const URL_FICHA = BASE + '/fichas/ficha-figuras-retoricas.html';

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

(async () => {
  const nav = await abrir();
  const errores = [];
  const contexto = await nav.newContext({ ...SIN_SW, viewport: { width: 360, height: 760 }, hasTouch: true });
  const page = await contexto.newPage();
  page.on('pageerror', e => errores.push('error de guion: ' + e.message));
  page.on('response', r => { if (r.status() >= 400 && r.url().indexOf(BASE) === 0) errores.push(r.status() + ' ' + r.url().slice(BASE.length)); });

  console.log('\n════════ FIGURAS RETÓRICAS · navegador ════════');

  /* ── 1 · abre ──────────────────────────────────────────────── */
  console.log('\n── 1 · Abre sin tropiezos ──');
  await page.goto(URL_MISION, { waitUntil: 'load' });
  await page.waitForFunction(() => typeof go === 'function' && typeof tallerVersos === 'object' && document.querySelectorAll('#tv-versos [data-verso]').length > 0);
  await quitaAviso(page);
  const datos = await page.evaluate(() => ({
    versos: tallerVersos.versos.map(v => ({ id: v.id, figuras: Object.keys(v.figuras), explica: v.figuras })),
    figuras: tallerVersos.figuras.map(f => ({ id: f.id, nombre: f.nombre })),
    temas: tallerVersos.temas.map(t => t.id),
    moldes: tallerVersos.moldes.map(m => m.figura),
    noMarcada: tallerVersos.noMarcada,
    titulo: TEXTOS.titulo
  }));
  ok(/Figuras retóricas en la poesía/.test(await page.title()) && datos.titulo === 'Figuras retóricas en la poesía', 'la página es la de la misión');

  /* ── 2 · caza la figura ────────────────────────────────────── */
  console.log('\n── 2 · Laboratorio: caza la figura ──');
  await page.evaluate(() => go('s-lab'));
  await page.waitForSelector('#s-lab.active');
  const nVersos = await page.locator('#tv-versos [data-verso]').count();
  const nFiguras = await page.locator('#tv-figuras [data-figura]').count();
  ok(nVersos === datos.versos.length && nVersos >= 10, 'hay un botón por cada verso del contenido', nVersos);
  ok(nFiguras === datos.figuras.length && nFiguras >= 10, 'y uno por cada figura', nFiguras);

  /* Sin marcar nada, no inventa un resultado */
  await page.locator('#tv-versos [data-verso]').first().tap();
  await page.locator('#s-lab button[onclick="tvComprueba()"]').tap();
  ok(/Marca al menos una figura/.test(await page.locator('#tv-resultado').innerText()), 'sin marcar nada, pide marcar y no califica');

  const malResueltos = [];
  for (const v of datos.versos) {
    await page.locator('#tv-versos [data-verso="' + v.id + '"]').tap();
    const pintado = await page.locator('#lab-display').innerText();
    if (!pintado.trim()) malResueltos.push(v.id + ': no pinta sus versos');
    for (const f of v.figuras) await page.locator('#tv-figuras [data-figura="' + f + '"]').tap();
    const apretadas = await page.locator('#tv-figuras [data-figura][aria-pressed="true"]').count();
    if (apretadas !== v.figuras.length) malResueltos.push(v.id + ': aria-pressed dice ' + apretadas + ' y se marcaron ' + v.figuras.length);
    await page.locator('#s-lab button[onclick="tvComprueba()"]').tap();
    const res = await page.locator('#tv-resultado').innerText();
    const si = await page.locator('#tv-resultado li.tv-si').allInnerTexts();
    /* un ✓ por figura, con su explicación, y el ✓ de «las encontraste todas» */
    if (si.length !== v.figuras.length + 1) malResueltos.push(v.id + ': ' + si.length + ' aciertos para ' + v.figuras.length + ' figuras');
    if (si.some(t => !/^✓/.test(t.trim()))) malResueltos.push(v.id + ': un acierto sin su ✓');
    for (const f of v.figuras) {
      const nombre = datos.figuras.find(x => x.id === f).nombre;
      if (!res.includes('✓ ' + nombre + '.')) malResueltos.push(v.id + ': no confirma «' + nombre + '»');
      if (!res.replace(/\s+/g, ' ').includes(v.explica[f].replace(/\s+/g, ' ').slice(0, 40))) malResueltos.push(v.id + ': no explica «' + nombre + '»');
    }
    if (!/Encontraste todas/.test(res)) malResueltos.push(v.id + ': no dice que se encontraron todas');
    if (/undefined|NaN/.test(res)) malResueltos.push(v.id + ': pinta un hueco');
  }
  ok(!malResueltos.length, 'cada uno de los ' + datos.versos.length + ' versos se resuelve con sus figuras, con ✓ y explicación', malResueltos.slice(0, 5));
  ok(/\d+ de \d+/.test(await page.locator('#tv-resultado').innerText()), 'y lleva la cuenta de los versos resueltos');

  /* A medias y con una que no está: lo dice sin decir «mal» */
  const conVarias = datos.versos.find(v => v.figuras.length >= 2);
  const ajena = datos.figuras.find(f => !conVarias.figuras.includes(f.id));
  await page.locator('#s-lab button[onclick="tvLimpia()"]').tap();
  ok(await page.locator('#tv-figuras [data-figura][aria-pressed="true"]').count() === 0, '«Limpiar» desmarca todo');
  await page.locator('#tv-versos [data-verso="' + conVarias.id + '"]').tap();
  await page.locator('#tv-figuras [data-figura="' + conVarias.figuras[0] + '"]').tap();
  await page.locator('#tv-figuras [data-figura="' + ajena.id + '"]').tap();
  await page.locator('#s-lab button[onclick="tvComprueba()"]').tap();
  const medias = await page.locator('#tv-resultado').innerText();
  ok(medias.includes('✗ ' + ajena.nombre + '.') && medias.includes(datos.noMarcada.slice(0, 40)), 'una figura no anotada sale con ✗ y con la invitación a discutirla');
  ok(!/incorrect|está mal|te equivocaste/i.test(medias), 'y no le dice al alumno que se equivocó: un verso admite más de una lectura');
  ok(/Te falta/.test(medias), 'si faltan figuras, lo dice');
  const ver = page.locator('#tv-resultado button', { hasText: 'Ver las que me faltan' });
  ok(await ver.count() === 1 && (await ver.boundingBox()).height >= 44, 'y deja pedirlas, con un botón que se puede tocar');
  await ver.tap();
  const todas = await page.locator('#tv-resultado').innerText();
  ok(conVarias.figuras.every(f => todas.includes(datos.figuras.find(x => x.id === f).nombre + '.')) && /✓/.test(todas),
    '«Ver las que me faltan» las muestra todas y marca con ✓ la que el alumno encontró');

  /* ── 3 · arma tu verso ─────────────────────────────────────── */
  console.log('\n── 3 · Laboratorio: arma tu verso ──');
  const malArmados = [];
  let armados = 0;
  for (const t of datos.temas) {
    await page.locator('#tv-temas [data-tema="' + t + '"]').tap();
    for (const m of datos.moldes) {
      await page.locator('#tv-moldes [data-molde="' + m + '"]').tap();
      const piezas = await page.locator('#tv-piezas [data-pieza]').count();
      if (!piezas) { malArmados.push(t + '+' + m + ': sin piezas'); continue; }
      for (let i = 0; i < piezas; i++) {
        await page.locator('#tv-piezas [data-pieza]').nth(i).tap();
        const txt = (await page.locator('#tv-armado').innerText()).trim();
        armados++;
        if (txt.length < 15 || /undefined|NaN|\[object/.test(txt)) malArmados.push(t + '+' + m + '+' + i + ': «' + txt.slice(0, 40) + '»');
        else if (!/[✓✗]/.test(txt)) malArmados.push(t + '+' + m + '+' + i + ': el aviso no lleva marca');
      }
    }
  }
  ok(armados >= datos.temas.length * datos.moldes.length && !malArmados.length, 'cada tema con cada molde y cada pieza da un verso entero, con su aviso (' + armados + ' combinaciones)', malArmados.slice(0, 5));
  await page.locator('#tv-temas [data-tema="abuela"]').tap();
  await page.locator('#tv-moldes [data-molde="personificacion"]').tap();
  await page.locator('#tv-piezas [data-pieza]').first().tap();
  const abuela = await page.locator('#tv-armado').innerText();
  ok(/✗/.test(abuela) && /no hay personificación/i.test(abuela) && /ya es una persona/.test(abuela), 'con «Mi abuela», el molde de la personificación dice que ahí no hay figura, y por qué');
  await page.locator('#tv-temas [data-tema="rio"]').tap();
  /* al cambiar de tema las piezas son otras: hay que volver a elegir */
  await page.locator('#tv-piezas [data-pieza]').first().tap();
  const rio = await page.locator('#tv-armado').innerText();
  ok(/✓/.test(rio) && /personificación/i.test(rio), 'y con «El río», el mismo molde sí la da');

  /* ── 4 · tu poema ──────────────────────────────────────────── */
  console.log('\n── 4 · Laboratorio: tu poema ──');
  const revisar = page.locator('#s-lab button[onclick="tvRevisa()"]');
  await revisar.tap();
  ok(/Escribe primero tu poema/.test(await page.locator('#tv-revision').innerText()), 'con la caja vacía, pide escribir');
  const POEMA = [
    'Ruge ronco el río entre las rocas',
    'Mi abuela es fuerte como un roble',
    'mi abuela no descansa',
    '¿Quién la vio llorar? <b id="colado">negrita</b><img src="x" onerror="window.__colado=1">',
    '¡Zas!, cae la tarde'
  ].join('\n');
  await page.locator('#tv-poema').fill(POEMA);
  await revisar.tap();
  const rev = await page.locator('#tv-revision').innerText();
  ok(/Tu poema tiene 5 versos/.test(rev), 'cuenta los versos');
  ok(/«como»: puede haber un símil/.test(rev), 've el enlace de un símil');
  ok(/«zas»: es una onomatopeya/.test(rev), 've la onomatopeya');
  ok(/empiezan con «mi»: puede ser una anáfora/.test(rev), 've dos versos que empiezan igual');
  ok(/Hay una pregunta/.test(rev), 've la pregunta');
  ok(/En el verso 1, varias palabras empiezan con «r»/.test(rev), 've la aliteración, y dice en qué verso');
  ok(/Esto no es una nota/.test(rev) && /no reconoce una metáfora/.test(rev), 'dice que no es una nota y qué es lo que no sabe ver');
  ok(!/\b\d+\s*(pts|puntos|%)|\bXP\b/i.test(rev), 'no pone puntos ni XP');
  const colado = await page.evaluate(() => ({ nodo: !!document.getElementById('colado'), img: document.querySelectorAll('#tv-revision img, #tv-revision b').length, corrio: !!window.__colado }));
  ok(!colado.nodo && !colado.img && !colado.corrio, 'una etiqueta escrita en el poema no se vuelve HTML ni corre nada', colado);
  const marcas = await page.locator('#tv-revision li.tv-si').allInnerTexts();
  ok(marcas.length >= 5 && marcas.every(t => /^✓/.test(t.trim())), 'cada hallazgo lleva su ✓, no solo color', marcas.length);
  const lista = await page.locator('#tv-lista input[type="checkbox"]').count();
  ok(lista >= 4, 'la lista para revisar el poema a mano está, con sus casillas', lista);
  /* Un poema corto y sin marcas: no lo desanima */
  await page.locator('#tv-poema').fill('La tarde\nse fue despacio');
  await revisar.tap();
  const corto = await page.locator('#tv-revision').innerText();
  ok(/escribe al menos 4/.test(corto) && /no quiere decir que tu poema no tenga figuras/.test(corto), 'a un poema corto y sin marcas le dice qué falta sin decirle que está mal');

  /* ── 5 · se toca ───────────────────────────────────────────── */
  console.log('\n── 5 · Se toca y cabe ──');
  const medir = () => page.evaluate(() => {
    const chicos = [...document.querySelectorAll('#s-lab button, #s-lab textarea, #s-lab #tv-lista label')]
      .filter(b => b.offsetParent)
      .map(b => ({ t: (b.textContent || b.id).trim().slice(0, 28), alto: Math.round(b.getBoundingClientRect().height), ancho: Math.round(b.getBoundingClientRect().width) }))
      .filter(b => b.alto < 44 || b.ancho < 44);
    return { chicos, desborde: document.documentElement.scrollWidth - window.innerWidth,
      fuera: [...document.querySelectorAll('#s-lab .card, #s-lab .tv-op, #s-lab textarea')].filter(n => n.offsetParent && n.getBoundingClientRect().right > window.innerWidth + 1).length };
  });
  let m = await medir();
  ok(!m.chicos.length, 'en el teléfono, todo lo que se toca en el laboratorio mide 44 px o más', m.chicos.slice(0, 5));
  ok(m.desborde <= 0 && !m.fuera, 'y nada se sale a lo ancho', [m.desborde, m.fuera]);
  const sinDedo = await page.evaluate(() => ({
    botones: [...document.querySelectorAll('#s-lab .tv-op')].every(b => b.tagName === 'BUTTON' && b.type === 'button'),
    arrastre: document.querySelectorAll('#s-lab [draggable="true"]').length,
    escala: (document.querySelector('meta[name="viewport"]') || {}).content || ''
  }));
  ok(sinDedo.botones && !sinDedo.arrastre, 'todo se hace tocando botones de verdad (sirven con teclado) y nada se arrastra', sinDedo);
  ok(!/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\.0)?\b/.test(sinDedo.escala), 'la página deja agrandar con los dedos', sinDedo.escala);
  await page.setViewportSize({ width: 820, height: 1100 });
  m = await medir();
  ok(!m.chicos.length && m.desborde <= 0 && !m.fuera, 'en la tableta también cabe y se toca', [m.chicos.slice(0, 3), m.desborde, m.fuera]);
  await page.setViewportSize({ width: 360, height: 760 });

  /* ── 6 · ningún grado, ya pintado ──────────────────────────── */
  console.log('\n── 6 · Ningún grado a la vista ──');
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

  /* Lo del docente sí lo dice, y está donde debe */
  await page.evaluate(() => go('s-recursos'));
  const docente = await page.evaluate(() => [...document.querySelectorAll('#s-recursos [id^="docente-"]')].filter(n => n.classList.contains('card')).map(n => ({ id: n.id, visible: !!n.offsetParent, txt: n.innerText })));
  ok(docente.length === 2 && docente.every(d => d.visible), 'las dos tarjetas del docente se ven en Recursos', docente.map(d => d.id));
  const loDocente = docente.map(d => d.txt).join(' ');
  ok(/10\.º/.test(loDocente) && /11\.º/.test(loDocente) && /BCH/.test(loDocente) && /BTP/.test(loDocente) && /p\. 11\b/.test(loDocente) && /Pendiente de fuente/.test(loDocente),
    'y dicen el grado, el bachillerato, las páginas del programa y lo pendiente');

  /* ── 7 · la ficha ──────────────────────────────────────────── */
  console.log('\n── 7 · La ficha ──');
  const enlace = await page.evaluate(() => { const a = document.querySelector('#s-recursos a[href*="ficha-figuras-retoricas"]'); return a ? { href: a.href, alto: a.getBoundingClientRect().height } : null; });
  ok(enlace && enlace.href === URL_FICHA, 'Recursos enlaza la ficha de la misión', enlace);

  /* Al recargar, el poema no vuelve: no se guardó */
  await page.evaluate(() => go('s-lab'));
  await page.locator('#tv-poema').fill('Un verso que no debe quedar guardado');
  /* se revisa antes de recargar: si algo guardara el poema, sería ahí */
  await quitaAviso(page);
  await page.locator('#s-lab button[onclick="tvRevisa()"]').tap();
  const antes = await page.evaluate(() => Object.keys(localStorage).map(k => localStorage.getItem(k)).concat(Object.keys(sessionStorage).map(k => sessionStorage.getItem(k))).join(' ').includes('no debe quedar guardado'));
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => typeof go === 'function');
  const guardado = await page.evaluate(() => {
    const todo = Object.keys(localStorage).map(k => localStorage.getItem(k)).concat(Object.keys(sessionStorage).map(k => sessionStorage.getItem(k))).join(' ');
    return { caja: document.getElementById('tv-poema').value, enAlmacen: todo.includes('no debe quedar guardado') };
  });
  ok(!antes && guardado.caja === '' && !guardado.enAlmacen, 'lo que el alumno escribe no se guarda: ni al revisarlo ni al recargar', [antes, guardado]);

  const ficha = await contexto.newPage();
  ficha.on('pageerror', e => errores.push('ficha, error de guion: ' + e.message));
  ficha.on('response', r => { if (r.status() >= 400 && r.url().indexOf(BASE) === 0) errores.push(r.status() + ' ' + r.url().slice(BASE.length)); });
  await ficha.goto(URL_FICHA, { waitUntil: 'load' });
  const f = await ficha.evaluate(() => {
    const qr = document.querySelector('img[src*="qr-mision-figuras-retoricas"]');
    return { hojas: document.querySelectorAll('.pagina').length, qr: qr ? qr.naturalWidth : 0, txt: document.body.innerText,
      renglones: document.querySelectorAll('.renglones > div').length };
  });
  ok(f.hojas >= 6, 'la ficha abre con sus hojas', f.hojas);
  ok(f.qr > 0, 'su QR se pinta', f.qr);
  ok(f.renglones >= 9, 'trae los renglones para escribir el poema a mano', f.renglones);
  ok(!marcaEn(f.txt), 'y tampoco dice grado, nivel ni modalidad, ni en la hoja del docente', marcaEn(f.txt));
  ok(/pestaña Recursos/.test(f.txt), 'la nota del docente manda a la pestaña Recursos de la misión');

  ok(!errores.length, 'en todo el recorrido no hubo errores de guion ni archivos que no llegaran', errores.slice(0, 6));

  await nav.close();
  if (fallos) { console.log('\n❌ ' + fallos + ' fallo(s).\n'); process.exit(1); }
  console.log('\n✅ TODO EN VERDE: el laboratorio se resuelve con el dedo, el revisor lee sin calificar y el alumno no ve ningún grado.\n');
})().catch(e => { console.error('\n✘ La sonda reventó: ' + (e && e.stack || e)); process.exit(1); });
