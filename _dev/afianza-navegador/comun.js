/* ============================================================
   M.E.T.A.S · «Afianza lo aprendido», abierta y tocada
   ------------------------------------------------------------
   verifica-afianza lee los archivos. Esta abre la sección en cada
   misión que la estrena (la tabla MISIONES, abajo: D01, D03, D04, D08, D09, D13, D14 y PEC), en un
   teléfono de 360 px y en una tableta, y resuelve las 16 actividades
   como las resuelve un maestro: con el dedo. Para pasar otra misión se
   añade su fila a la tabla: no se copia la sonda. Lo que más se rompe de una actividad no se ve leyendo:
   una pieza que solo responde al arrastre, un porqué que queda debajo
   de la pantalla, un botón de 30 px.

   1. LA SECCIÓN ESTÁ AL FINAL DE LA MISIÓN: se llega por su pestaña y por la
      flecha de Evaluación, con la tarjeta del personaje (que dice que
      es inventado), la barra vacía y las dos tandas de ocho.
   2. ⚠️ LAS 16 SE RESUELVEN SOLO TOCANDO. Aquí no se arrastra nada: la
      sonda solo toca y, donde se escribe, teclea. En el teléfono cada
      una se resuelve con un fallo a propósito; en la tableta, limpia.
   3. ⚠️ EL PORQUÉ, SIEMPRE. Al fallar sale ✗ con el porqué del ítem y
      se puede reintentar; al acertar sale ✓ con su porqué. Y queda a
      la vista: no hay que bajar a buscarlo.
   4. CABE Y SE TOCA: nada se sale a lo ancho y todo lo que se toca mide
      44 px (salvo las letras de la sopa y las casillas del crucigrama,
      que dependen del ancho del teléfono).
   5. ⚠️ SIN NOTA. Ninguna pantalla de la sección enseña un número, un
      porcentaje ni una palabra que califique. Para saberlo se le quita
      a la pantalla todo lo que viene de los datos de la misión (que sí
      hablan de «75 %» y de artículos) y se mira lo que queda.
   6. ⚠️ LO QUE SE GUARDA. Cada actividad guarda lo que salió a la
      primera y queda hecha aunque se falle; al recargar, el avance
      sigue; repetirla peor no borra lo ganado.
   7. ⚠️ EL XP SE PAGA UNA VEZ, con la llave anotada antes de pagar, y
      la estrella de la sección llega con la última actividad.
   8. EL PANEL DE «QUÉ FALTA PARA EL 100 %» suma por tema lo de Afianza
      a lo de la prueba y dice qué tema repasar.
   9. TECLADO, MOVIMIENTO Y OSCURO: el foco se ve, la sopa se recorre
      con flechas, con «movimiento reducido» nada late y en oscuro el
      porqué se sigue leyendo. Es del motor: se mira en la primera.
  10. ⚠️ LOS DIBUJOS CARGAN donde los datos los piden, y solo ahí: en
      la memoria con la tarjeta boca arriba (boca abajo no hay dibujo),
      en los botones de la primera columna de la asociación (y las
      líneas siguen cayendo en su botón) y en la escena de la
      identificación, arriba de la consigna y sin pasar de su caja. Y
      el dibujo de los tres puzzles (que va de fondo de sus piezas) y
      el de la exploración llegaron de verdad: sin ellos, un puzzle son
      cuadros en blanco.

   AL FINAL SE ENSAYA, Y EN EL NAVEGADOR DE VERDAD: se intercepta un
   archivo, se le rompe una regla y se vuelve a recorrer la parte que
   la vigila. Si esa parte no se pone roja, la sonda falla.

   SE CORRE EN PARTES. Este archivo no es una sonda: es lo común (la
   tabla, las partes 1 a 10 y los ensayos). Las sondas son los archivos
   _dev/verifica-afianza-navegador-<parte>.js, uno por parte de la
   tabla PARTES (al final), y corre-sondas los descubre solos. Va en
   una carpeta aparte para que corre-sondas no lo tome por sonda.

   Uso:  node _dev/servidor-estatico.js   (en otra terminal)
         node _dev/verifica-afianza-navegador-recorrido-1.js
         node _dev/verifica-afianza-navegador-recorrido-2.js
         node _dev/verifica-afianza-navegador-ensayos-1.js
         node _dev/verifica-afianza-navegador-ensayos-2.js
         node _dev/verifica-afianza-navegador-mixta-1.js
         node _dev/verifica-afianza-navegador-mixta-2.js
   ============================================================ */
'use strict';

const { SIN_SW } = require('../lib-navegador');

const BASE = process.env.METAS_BASE || process.env.BASE || 'http://localhost:8123';
/* Las misiones que ya estrenaron la sección, con lo que cambia de una a
   otra: su página, su llave de guardado, el nombre de sus datos, su
   contenedor, su guion propio y lo que se teclea en la respuesta
   escrita (con faltas a propósito: la tolerancia es parte de lo que se
   prueba; la última es la abierta). `falta` es la falta de ortografía
   que se le pone a la última palabra de los huecos, que no es la misma
   en todas: «lectibo» y «educatiba» cambian una v, «recuperasion» y
   «sivil», una c, «akuerdo», otra, «imbentario», una n y una v, «medyda», una i, y «generlaes» cambia de lugar dos letras
   seguidas (una transposición, que cuenta como una sola falta, igual que
   «comrpomisos» en el quinto hueco del PEC; la falta va en el último,
   que desde que los huecos son nueve es «generales»). `sinAviso` es cómo se le quita, en el ensayo, el aviso de que
   el personaje es inventado.
   `escrita.tambien` es opcional: otras respuestas malas que se teclean
   en el teléfono, cada una con el número de su pregunta (desde 0), antes
   de la buena. Hacen falta cuando la mala de siempre no alcanza para
   ver una regla: en el PEC, «5 a 10 años» sale mal con «rechaza» o sin
   él (le falta el «3»), así que lo que el «rechaza» frena se prueba con
   una que trae las dos claves y además el «10»; y la tercera pregunta
   solo se puede ver fallar si ahí se teclea una mala. */
const V_POR_B = w => w.replace(/v/, 'b');
const MISIONES = [
  { id: 'D01', ruta: '/misiones/directiva-d01-concurso/d01-concurso.html', llave: 'afianza_d01_v1', datos: 'AFIANZA_D01', caja: 'afianzaD01', propio: '/js/d01-concurso-propio.js',
    escrita: { mala: 'la tabla de sueldos', dice: ['la tabla de ponderasion', 'el director departamenal de educacion', 'veinte dias', 'No. Sin nombramiento no hay derecho: tiene que concursar.'] },
    falta: V_POR_B,
    sinAviso: t => cambia(t, "window.AFIANZA_D01_META.personaje.aviso = 'Personaje y centro son inventados; no hay ninguna persona real.';", '') },
  { id: 'D03', ruta: '/misiones/directiva-d03-estatuto/d03-estatuto.html', llave: 'afianza_d03_v1', datos: 'AFIANZA_D03', caja: 'afianzaD03', propio: '/js/d03-estatuto-propio.js',
    escrita: { mala: 'son 31 días', dice: ['hasta trenta días', 'en nobenta días', 'nuebe días calendario', 'Que la suspensión es sanción de falta grave o muy grave, que no la impone el centro y que antes va la audiencia de descargos.'] },
    falta: w => w.replace('c', 'k'),
    sinAviso: t => cambia(t, '"aviso":"Personaje y centro son inventados; no hay ninguna persona real."', '"aviso":""') },
  { id: 'D04', ruta: '/misiones/directiva-d04-ley-fundamental/d04-ley-fundamental.html', llave: 'afianza_d04_v1', datos: 'AFIANZA_D04', caja: 'afianzaD04', propio: '/js/d04-ley-fundamental-propio.js',
    escrita: { mala: 'son 180', dice: ['Son dosientos', 'de la jestion pedagojica', 'al reglamento de los educandoz', 'Que no se la pueden exigir: es un centro oficial, la educación es gratuita y la Ley prohíbe exigir contribuciones; aportar no es lo mismo que exigir.'] },
    falta: w => w.replace('c', 's'),
    sinAviso: t => cambia(t, '"aviso":"Personaje y centro son inventados; no hay ninguna persona real."', '"aviso":""') },
  { id: 'D08', ruta: '/misiones/directiva-d08-pec-poa-pcc/d08-pec-poa-pcc.html', llave: 'afianza_d08_v1', datos: 'AFIANZA_D08', caja: 'afianzaD08', propio: '/js/d08-pec-poa-pcc-propio.js',
    escrita: { mala: 'son nueve', dice: ['Son ocho', 'la direccion distrtal o municipal', 'plan educatibo de centro', 'Que el artículo no lo dice: nombra cinco aspectos, entre otros.'] },
    falta: V_POR_B,
    sinAviso: t => cambia(t, '"aviso":"Personaje y centro son inventados; no hay ninguna persona real."', '"aviso":""') },
  { id: 'D09', ruta: '/misiones/directiva-d09-funciones-archivo/d09-funciones-archivo.html', llave: 'afianza_d09_v1', datos: 'AFIANZA_D09', caja: 'afianzaD09', propio: '/js/d09-funciones-archivo-propio.js',
    escrita: { mala: 'son ocho', dice: ['Son trese', 'en el sistema nasional', 'en el manual de puestos', 'Que el inciso k) manda llevar los libros de registro y demás documentación oficial y responsabilizarse por su uso, pero no los enumera.'] },
    falta: w => w.replace('nv', 'mb'),
    sinAviso: t => cambia(t, '"aviso":"Personaje y centro son inventados; no hay ninguna persona real."', '"aviso":""') },
  { id: 'D13', ruta: '/misiones/directiva-d13-cnb/d13-cnb.html', llave: 'afianza_d13_v1', datos: 'AFIANZA_D13', caja: 'afianzaD13', propio: '/js/d13-cnb-propio.js',
    escrita: { mala: 'de la supervisión de la gestión educativa', dice: ['de la jestion educatiba', 'onze', 'en el alua', 'Que los ejes transversales no son áreas curriculares: no llevan hora propia, se trabajan en cada área, en el aula.'] },
    falta: w => w.replace('i', 'y'),
    sinAviso: t => cambia(t, '"aviso":"Personaje y centro son inventados; no hay ninguna persona real."', '"aviso":""') },
  { id: 'D14', ruta: '/misiones/directiva-d14-evaluacion-0158/d14-evaluacion-0158.html', llave: 'afianza_d14_v1', datos: 'AFIANZA_D14', caja: 'afianzaD14', propio: '/js/d14-evaluacion-0158-propio.js',
    escrita: { mala: 'son 60 puntos', dice: ['setnta puntos', 'una sola vez, al finalizar el año', 'en veinte semanas lectivas', 'Que en Prebásica no hay tabla de puntos: se evalúa de manera cualitativa y al final se entrega el informe pedagógico.'] },
    falta: w => w.replace('ción', 'sion'),
    sinAviso: t => cambia(t, '"aviso":"Personaje y centro son inventados; no hay ninguna persona real."', '"aviso":""') },
  { id: 'PEC', ruta: '/misiones/directiva-pec-guia-2008/pec-guia-2008.html', llave: 'afianza_pec_v1', datos: 'AFIANZA_PEC', caja: 'afianzaPEC', propio: '/js/pec-guia-2008-propio.js',
    escrita: { mala: '5 a 10 años', dice: ['tres a sinco', 'mensaul', 'tres', 'Que la guía dice lo contrario: el PEC es construido con la participación de la comunidad escolar, a partir de un diagnóstico exhaustivo, y se hace en 7 pasos, en equipos y en plenaria.'],
      tambien: [[0, 'de 3 a 5 o de 5 a 10 años'], [2, '5']] },
    falta: w => w.replace('al', 'la'),
    sinAviso: t => cambia(t, '"aviso":"Personaje y centro son inventados; no hay ninguna persona real."', '"aviso":""') }
];
/* «D01, D03, D04, D08, D09, D13, D14 y PEC»: la tabla dicha de corrido. */
const NOMBRES = MISIONES.map(m => m.id).slice(0, -1).join(', ') + ' y ' + MISIONES[MISIONES.length - 1].id;
const mision = id => MISIONES.find(m => m.id === id);
/* La misión que se está recorriendo. Todo va en fila, una detrás de
   otra: no hay dos recorridos a la vez. */
let Mi = MISIONES[0];
const TELEFONO = { ...SIN_SW, viewport: { width: 360, height: 760 }, hasTouch: true };
const TABLETA = { ...SIN_SW, viewport: { width: 768, height: 1024 }, hasTouch: true };
const S = '#s-afianza ';
/* Las dos que no tienen cómo fallarse: se completan mirando. */
const SIN_FALLO = ['exploracion', 'pantalla-informacion'];

function libreta() {
  const filas = [];
  const ok = (bien, txt, extra) => filas.push({ bien: !!bien, txt, extra });
  /* Lo que se vio, no es de la misión que se recorre y no se arregla
     aquí: no pone nada en rojo, pero sale escrito, con su ⚠, en la
     corrida y otra vez al final. */
  const aviso = txt => filas.push({ bien: true, aviso: true, txt });
  return { filas, ok, aviso };
}
function vigila(page, errores) {
  page.on('pageerror', e => errores.push('error de guion: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errores.push('consola: ' + m.text().slice(0, 140)); });
  page.on('response', r => { if (r.status() >= 400 && r.url().indexOf(BASE) === 0) errores.push(r.status() + ' ' + r.url().slice(BASE.length)); });
}
const quitaAviso = page => page.evaluate(() => { const a = document.getElementById('metasIdModal'); if (a) a.remove(); });

async function abreMision(contexto, errores) {
  const page = await contexto.newPage();
  if (errores) vigila(page, errores);
  await page.goto(BASE + Mi.ruta, { waitUntil: 'load' });
  await page.waitForFunction(m => typeof go === 'function' && Array.isArray(window[m.datos]) && !!document.querySelector('#' + m.caja + ' > *'), { datos: Mi.datos, caja: Mi.caja });
  await quitaAviso(page);
  return page;
}
const ve = async (page, id) => { await page.evaluate(s => go(s), id); await page.waitForSelector('#' + id + '.active'); await quitaAviso(page); };
const datos = page => page.evaluate(v => ({ acts: window[v], meta: window[v + '_META'] }), Mi.datos);
const estrella = page => page.evaluate(() => { const b = document.querySelector('[data-s="s-afianza"]'); return !!b && b.classList.contains('done'); });
const guardado = page => page.evaluate(k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }, Mi.llave);
const puntos = page => page.evaluate(() => xp);

/* Un toque de dedo. Se centra antes: la misión lleva su barra pegada
   arriba y el porqué pegado abajo, y un dedo toca lo que tiene delante. */
let ultimo = { x: -999, y: -999, t: 0 };
async function toca(loc) {
  const c = await loc.evaluate(e => { e.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
  /* Como cada cosa se centra antes de tocarla, dos toques seguidos caen
     casi en el mismo punto de la pantalla, y el navegador los toma por un
     «doble toque», que no es un toque: el segundo campo queda enfocado y
     no deja escribir. Un dedo no toca dos veces en un cuarto de segundo;
     la sonda tampoco. */
  const falta = 380 - (Date.now() - ultimo.t);
  if (falta > 0 && Math.abs(c.x - ultimo.x) < 60 && Math.abs(c.y - ultimo.y) < 60) await new Promise(r => setTimeout(r, falta));
  await loc.tap({ timeout: 7000 });
  ultimo = { x: c.x, y: c.y, t: Date.now() };
}
const porTexto = (page, sel, texto) => page.locator(S + sel).filter({ hasText: new RegExp('^(✓ )?' + texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') }).first();

/* Los dibujos de la sección, ya resueltos: llegaron o se sabe que no. */
const llegan = page => page.waitForFunction(() => [...document.querySelectorAll('#s-afianza img')].every(im => im.complete), null, { timeout: 5000 }).catch(() => {});

/* El dibujo de un puzzle va de fondo de sus piezas, cortado en celdas, y
   el de la exploración es una imagen con sus puntos encima. De las dos
   maneras tiene que haber llegado: se vuelve a pedir (sale de la caché)
   y se mira que mida algo. Sin piezas con fondo, tampoco llegó. */
const CON_DIBUJO_DE_FONDO = ['puzzle-doble', 'puzzle-intercambio', 'puzzle-agujero'];
const dibujoLlego = (page, tipo) => page.evaluate(async t => {
  const carga = url => new Promise(r => { const im = new Image(); im.onload = () => r(im.naturalWidth > 0); im.onerror = () => r(false); im.src = url; });
  if (t === 'exploracion') { const im = document.querySelector('#s-afianza .af-explora img'); return !!im && await carga(im.src); }
  const fondos = [...new Set([...document.querySelectorAll('#s-afianza .af-pieza')].map(b => getComputedStyle(b).backgroundImage).filter(f => /^url\(/.test(f)).map(f => f.slice(5, -2)))];
  return fondos.length > 0 && (await Promise.all(fondos.map(carga))).every(Boolean);
}, tipo);

/* El porqué, como lo ve quien estudia: si está, qué dice, con qué marca
   y si cae dentro de la pantalla (entre la barra de arriba y el borde). */
const porque = page => page.evaluate(() => {
  const p = document.querySelector('#s-afianza .af-porque');
  if (!p || p.hidden || !p.offsetParent) return { hay: false, visto: false, txt: '', lineas: [] };
  const r = p.getBoundingClientRect(), nav = document.querySelector('.nav');
  const tope = nav && getComputedStyle(nav).position === 'sticky' ? Math.max(0, nav.getBoundingClientRect().bottom) : 0;
  /* Se mira por la izquierda: el aviso de XP de la misión sale un momento
     en el centro, abajo, y no es él quien tiene que tapar el porqué. */
  const el = document.elementFromPoint(r.left + 12, Math.min(innerHeight - 3, r.top + 8));
  return { hay: true, visto: r.top >= tope - 1 && r.bottom <= innerHeight + 1 && !!el && p.contains(el), txt: p.innerText,
    lineas: [...p.querySelectorAll('.af-linea')].map(x => ({ si: x.classList.contains('af-si'), no: x.classList.contains('af-no'), txt: x.innerText })) };
});

/* Lo que se toca y mide menos de 44 px, de alto o de ancho. */
const chicos = page => page.evaluate(() => [...document.querySelectorAll('#s-afianza button, #s-afianza input, #s-afianza textarea, #s-afianza a')]
  .filter(e => e.offsetParent !== null && !e.matches('.af-letra, .af-casilla-e'))
  .filter(e => { const r = e.getBoundingClientRect(); return r.height < 43.5 || r.width < 43.5; })
  .map(e => (e.className || e.tagName) + ' ' + Math.round(e.getBoundingClientRect().width) + '×' + Math.round(e.getBoundingClientRect().height)).slice(0, 5));

/* Lo que se sale a lo ancho: el documento, la caja que pasa del borde y
   la que recorta su propio contenido. */
const fuera = page => page.evaluate(() => {
  const mal = [];
  if (document.documentElement.scrollWidth > innerWidth + 1) mal.push('documento ' + document.documentElement.scrollWidth);
  for (const e of document.querySelectorAll('#s-afianza *')) {
    if (!e.offsetParent || e.closest('.af-oculto')) continue;
    const r = e.getBoundingClientRect(), nombre = e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.split(' ')[0] : '');
    if (r.width && (r.right > innerWidth + 1 || r.left < -1)) mal.push(nombre + ' llega a ' + Math.round(r.right));
    else if (e.clientWidth && e.scrollWidth > e.clientWidth + 1 && /hidden|clip/.test(getComputedStyle(e).overflowX)) mal.push(nombre + ' recorta ' + (e.scrollWidth - e.clientWidth) + ' px');
  }
  return mal.slice(0, 5);
});

/* Lo que queda en la pantalla de la sección al quitarle todo lo que viene
   de los datos de la misión. Ahí no puede haber ni un número, ni un
   porcentaje, ni una palabra que califique. Los números de las pistas del
   crucigrama no cuentan: son el nombre de la pista. */
const sobra = (page, tipo) => page.evaluate(([t, v]) => {
  const act = window[v].find(a => a.tipo === t), cadenas = [];
  (function junta(x) {
    if (typeof x === 'string') x.split(/\{\d+\}/).forEach(s => { s = s.replace(/\s+/g, ' ').trim(); if (s.length > 1) cadenas.push(s); });
    else if (Array.isArray(x)) x.forEach(junta);
    else if (x && typeof x === 'object') Object.keys(x).forEach(k => junta(x[k]));
  })([act, window[v + '_META'], window[v].map(a => a.titulo)]);
  cadenas.sort((a, b) => b.length - a.length);
  const raiz = document.querySelector('#s-afianza .af-raiz').cloneNode(true);
  raiz.querySelectorAll('.af-casilla-n, .af-pista-b > strong, .af-pista-activa > strong').forEach(e => e.remove());
  let txt = raiz.textContent.replace(/\s+/g, ' ');
  cadenas.forEach(s => { txt = txt.split(s).join(' '); });
  const mal = [];
  const n = txt.match(/.{0,18}\d.{0,12}/); if (n) mal.push('número: «' + n[0].trim() + '»');
  if (txt.indexOf('%') >= 0) mal.push('porcentaje');
  const w = txt.match(/(^|[^a-záéíóúñ])(notas?|calificaci[oó]n|calificad[oa]|puntajes?|punteo|puntos?|aciertos?|acert[oó]|correctas?|incorrectas?|aprobad[oa]|reprobad[oa]|excelente|sobresaliente|insuficiente|deficiente|muy bien|perfecto)(?![a-záéíóúñ])/i);
  if (w) mal.push('palabra: «' + w[2] + '»');
  return mal;
}, [tipo, Mi.datos]);

/* ══════════════════════════════════════════════════════════════
   Un resolvedor por pieza. Solo tocan (y teclean donde se escribe).
   Con `falla`, cometen un fallo a propósito antes de resolver. En R
   dejan lo que vieron: el porqué de cada fallo y de cada acierto, con
   lo que tenía que decir.
   ══════════════════════════════════════════════════════════════ */
const anota = async (page, R, donde, debe) => { R[donde].push({ p: await porque(page), debe }); };

async function sPuzzleDoble(page, act, falla, R) {
  const n = act.items.piezas.length, lugar = p => act.respuestas.posiciones[p.id][0] * act.items.columnas + act.respuestas.posiciones[p.id][1];
  const pieza = p => page.locator(S + '.af-cuadro:first-child button[aria-label="Pieza: ' + p.etiqueta + '"]');
  const sitio = k => page.locator(S + '.af-cuadro:last-child .af-tablero > button').nth(k);
  for (const [i, p] of act.items.piezas.entries()) {
    await toca(pieza(p));
    if (falla && i === 0) {
      await toca(sitio((lugar(p) + 1) % n));
      await anota(page, R, 'fallos', act.porque[p.id]);
    }
    await toca(sitio(lugar(p)));
    await anota(page, R, 'aciertos', act.porque[p.id]);
    if (falla && i === 0) R.reintento = R.aciertos[0].p.lineas.some(l => l.si);
  }
}

async function sPuzzleIntercambio(page, act, falla, R) {
  const cols = act.items.columnas, porEtiqueta = {};
  act.items.piezas.forEach(p => { porEtiqueta[p.etiqueta] = { id: p.id, lugar: act.respuestas.posiciones[p.id][0] * cols + act.respuestas.posiciones[p.id][1] }; });
  const celda = k => page.locator(S + '.af-tablero-solo > button').nth(k);
  const leer = () => page.evaluate(() => [...document.querySelectorAll('#s-afianza .af-tablero-solo > button')].map(b => b.getAttribute('aria-label').replace(/^Pieza: /, '').replace(/, en su lugar$/, '')));
  let fallada = null;
  for (let vuelta = 0; vuelta < 30; vuelta++) {
    const en = (await leer()).map(e => porEtiqueta[e]);
    const l = en.findIndex((p, k) => p.lugar !== k);
    if (l < 0) return;
    const p = en[l];
    if (falla && !fallada) {
      /* Un lugar que no es el suyo, y cuya pieza tampoco va donde está esta. */
      const w = en.findIndex((q, k) => k !== l && k !== p.lugar && q.lugar !== k && q.lugar !== l);
      if (w >= 0) {
        await toca(celda(l)); await toca(celda(w));
        await anota(page, R, 'fallos', act.porque[p.id]);
        fallada = p.id;
        continue;
      }
    }
    await toca(celda(l)); await toca(celda(p.lugar));
    await anota(page, R, 'aciertos', act.porque[p.id]);
    /* La pieza que se falló puede llegar a su sitio porque se la lleva
       ahí, o «de paso», al cambiarla por la que va donde ella estaba.
       De las dos maneras tiene que salir con su ✓. */
    if (fallada !== null && !R.reintento && (await leer()).map(e => porEtiqueta[e]).some((q, k) => q.id === fallada && q.lugar === k))
      R.reintento = R.aciertos[R.aciertos.length - 1].p.lineas.some(x => x.si && x.txt.indexOf(act.porque[fallada]) >= 0);
  }
  throw new Error('el puzzle de intercambio no se armó en 30 cambios');
}

async function sPuzzleAgujero(page, act, falla, R) {
  const F = act.items.filas, C = act.items.columnas, hueco = act.items.hueco[0] * C + act.items.hueco[1], porEtiqueta = {};
  act.items.piezas.forEach(p => { porEtiqueta[p.etiqueta] = act.respuestas.posiciones[p.id][0] * C + act.respuestas.posiciones[p.id][1]; });
  const celda = k => page.locator(S + '.af-tablero-solo > button').nth(k);
  const en = (await page.evaluate(() => [...document.querySelectorAll('#s-afianza .af-tablero-solo > button')].map(b => b.getAttribute('aria-label'))))
    .map(e => e === 'Hueco' ? -1 : porEtiqueta[e.replace(/^Pieza: /, '')]);
  const vecinas = l => { const f = Math.floor(l / C), c = l % C, v = []; if (f > 0) v.push(l - C); if (f < F - 1) v.push(l + C); if (c > 0) v.push(l - 1); if (c < C - 1) v.push(l + 1); return v; };
  /* El camino más corto hasta el cuadro armado, por anchura. */
  const meta = en.map((_, l) => l === hueco ? -1 : l).join(',');
  const cola = [[en, []]], vistos = new Set([en.join(',')]);
  let camino = null;
  while (cola.length) {
    const [e, pasos] = cola.shift();
    if (e.join(',') === meta) { camino = pasos; break; }
    const h = e.indexOf(-1);
    for (const v of vecinas(h)) { const s = e.slice(); s[h] = s[v]; s[v] = -1; const k = s.join(','); if (!vistos.has(k)) { vistos.add(k); cola.push([s, pasos.concat(v)]); } }
  }
  if (!camino) throw new Error('el puzzle de agujero salió sin solución: ' + en.join(','));
  if (falla) {
    /* La pista de esta pieza es mirar el modelo: con él ya no cuenta. */
    await toca(page.locator(S + '.af-zona button', { hasText: 'Ver el modelo' }));
    R.modelo = await page.evaluate(() => { const m = document.querySelector('#s-afianza .af-modelo'); return !!m && !m.hidden && m.querySelector('img').naturalWidth > 0; });
    await toca(page.locator(S + '.af-zona button', { hasText: 'Ocultar el modelo' }));
    /* Y una pieza que no está junto al hueco no se mueve, pero lo dice. */
    const h = en.indexOf(-1), lejos = en.findIndex((x, l) => x !== -1 && vecinas(h).indexOf(l) < 0);
    await toca(celda(lejos));
    const p = await porque(page);
    R.lejos = p.hay && /junto al hueco/.test(p.txt);
    R.reintento = true;
  }
  for (const l of camino) await toca(celda(l));
  const p = await porque(page);
  ['col1', 'col2', 'col3'].forEach(c => R.aciertos.push({ p, debe: act.porque[c] }));
}

async function sAsociacionSimple(page, act, falla, R) {
  const parejaDe = {}; act.respuestas.pares.forEach(p => { parejaDe[p[0]] = p[1]; });
  const izq = i => page.locator(S + '.af-col:first-child .af-ficha').nth(i);
  const der = j => porTexto(page, '.af-col:nth-child(2) .af-ficha .af-ficha-t', act.items.derecha[j]);
  for (let i = 0; i < act.items.izquierda.length; i++) {
    if (falla && i === 0) {
      await toca(izq(0)); await toca(der(parejaDe[1]));
      await anota(page, R, 'fallos', act.porque[0]);
    }
    await toca(izq(i)); await toca(der(parejaDe[i]));
    await anota(page, R, 'aciertos', act.porque[i]);
    if (falla && i === 0) R.reintento = R.aciertos[0].p.lineas.some(l => l.si);
  }
  R.lineas = await page.evaluate(() => ({ n: document.querySelectorAll('#s-afianza .af-lineas line').length, sellos: [...document.querySelectorAll('#s-afianza .af-sello-fila')].map(s => s.textContent) }));
  /* Cada línea sale del medio de un botón de la izquierda y llega al
     medio de uno de la derecha: con dibujo o sin él, el suyo. */
  const caen = await page.evaluate(() => {
    const svg = document.querySelector('#s-afianza .af-lineas'), r = svg.parentElement.getBoundingClientRect(), cols = document.querySelectorAll('#s-afianza .af-col');
    const medio = b => { const q = b.getBoundingClientRect(); return q.top + q.height / 2 - r.top; };
    const izq = [...cols[0].querySelectorAll('.af-ficha')].map(medio), der = [...cols[1].querySelectorAll('.af-ficha')].map(b => ({ y: medio(b), t: b.querySelector('.af-ficha-t').textContent }));
    return [...svg.querySelectorAll('line')].map(l => { const d = der.find(q => Math.abs(q.y - l.getAttribute('y2')) < 2); return { i: izq.findIndex(y => Math.abs(y - l.getAttribute('y1')) < 2), t: d ? d.t : null }; });
  });
  await llegan(page);
  R.lineas.caen = caen.length === act.items.izquierda.length && caen.every(l => l.i >= 0 && act.items.derecha.indexOf(l.t) === parejaDe[l.i]);
  R.botones = await page.evaluate(() => [...document.querySelectorAll('#s-afianza .af-col:first-child .af-ficha')].map(b => {
    const im = b.querySelector('img'), t = b.querySelector('.af-ficha-t');
    return { hay: !!im, carga: !!im && im.naturalWidth > 0, alt: im ? im.getAttribute('alt') : null, antes: !!im && !!(im.compareDocumentPosition(t) & 4), lado: im ? Math.round(im.getBoundingClientRect().width) : 0 };
  }));
}

async function sAsociacionCompleja(page, act, falla, R) {
  const as = act.respuestas.asignacion;
  for (let i = 0; i < act.items.origenes.length; i++) {
    await toca(porTexto(page, '.af-origen > .af-ficha', act.items.origenes[i]));
    if (falla && i === 0) {
      await toca(porTexto(page, '.af-selector .af-opcion', act.items.destinos[(as[0] + 1) % act.items.destinos.length]));
      await anota(page, R, 'fallos', act.porque[0]);
    }
    /* Las dos maneras: el selector que sale debajo y el panel de arriba. */
    if (i % 2) await toca(page.locator(S + '.af-destino-b').nth(as[i]));
    else await toca(porTexto(page, '.af-selector .af-opcion', act.items.destinos[as[i]]));
    await anota(page, R, 'aciertos', act.porque[i]);
    if (falla && i === 0) R.reintento = R.aciertos[0].p.lineas.some(l => l.si);
  }
}

async function sMemoria(page, act, falla, R) {
  const parDe = {}; act.items.pares.forEach((p, i) => { parDe[p.a] = i; parDe[p.b] = i; });
  const carta = k => page.locator(S + '.af-carta').nth(k);
  const estado = () => page.evaluate(() => [...document.querySelectorAll('#s-afianza .af-carta')].map(b => ({ arriba: b.classList.contains('af-carta-arriba'), ok: b.classList.contains('af-carta-ok'), txt: (b.getAttribute('aria-label') || '').replace(/ \(pareja encontrada\)$/, '') })));
  /* Los dibujos de las tarjetas: cuáles hay pintados, si cargaron y si
     alguna tarjeta boca abajo se quedó con el suyo. */
  const pintados = () => page.evaluate(() => [...document.querySelectorAll('#s-afianza .af-carta')].map(b => {
    const im = b.querySelector('img'), t = b.querySelector('.af-carta-t');
    return { arriba: b.classList.contains('af-carta-arriba'), hay: !!im, carga: !!im && im.naturalWidth > 0, alt: im ? im.getAttribute('alt') : null, antes: !!im && !!t && !!(im.compareDocumentPosition(t) & 4), txt: (b.getAttribute('aria-label') || '').replace(/ \(pareja encontrada\)$/, '') };
  }));
  R.cartas = { antes: await pintados(), abajo: 0, despues: null };
  const visto = {};
  /* Las dos que no coincidieron siguen a la vista hasta el siguiente
     toque; si ese toque cae en una de ellas, solo las esconde. */
  const voltea = async k => {
    let e = await estado();
    const pend = e.map((c, i) => c.arriba && !c.ok ? i : -1).filter(i => i >= 0);
    if (pend.length === 2 && pend.indexOf(k) >= 0) await toca(carta(k));
    await toca(carta(k));
    e = await estado();
    visto[k] = e[k].txt;
    return e;
  };
  let fallo = !falla;
  for (let vuelta = 0; vuelta < 60; vuelta++) {
    const e = await estado();
    R.cartas.abajo += (await pintados()).filter(c => !c.arriba && c.hay).length;
    if (e.every(c => c.ok)) { await llegan(page); R.cartas.despues = await pintados(); return; }
    const libres = e.map((c, i) => c.ok ? -1 : i).filter(i => i >= 0);
    /* Una pareja de la que ya se vieron las dos cartas. */
    let a = -1, b = -1;
    for (const x of libres) for (const y of libres) if (a < 0 && x < y && visto[x] && visto[y] && parDe[visto[x]] === parDe[visto[y]]) { a = x; b = y; }
    if (a >= 0) {
      if (!fallo) {
        /* Sabiendo dónde está su pareja, se toca otra: eso sí es un fallo. */
        const c = libres.find(z => z !== a && z !== b && visto[z]);
        if (c !== undefined) {
          await voltea(a); await voltea(c);
          await anota(page, R, 'fallos', act.porque[parDe[visto[a]]]);
          fallo = true;
          continue;
        }
      }
      await voltea(a); await voltea(b);
      await anota(page, R, 'aciertos', act.porque[parDe[visto[a]]]);
      if (falla && fallo && !R.reintento) R.reintento = R.aciertos[R.aciertos.length - 1].p.lineas.some(l => l.si);
      continue;
    }
    /* A descubrir: una carta nueva y, si no se sabe su pareja, otra nueva. */
    const nueva = libres.find(z => !visto[z]);
    if (nueva === undefined) throw new Error('la memoria se quedó sin cartas que descubrir');
    await voltea(nueva);
    const pareja = libres.find(z => z !== nueva && visto[z] && parDe[visto[z]] === parDe[visto[nueva]]);
    if (pareja !== undefined && !fallo) {
      /* Lo mismo que arriba, por el otro camino: ya se vio dónde está su
         pareja y se toca otra. Sin esto, con las tarjetas barajadas de
         cierta manera no se llegaba a fallar nunca. */
      const c = libres.find(z => z !== nueva && z !== pareja && visto[z]);
      if (c !== undefined) {
        await voltea(c);
        await anota(page, R, 'fallos', act.porque[parDe[visto[nueva]]]);
        fallo = true;
        continue;
      }
    }
    if (pareja !== undefined) { await voltea(pareja); await anota(page, R, 'aciertos', act.porque[parDe[visto[nueva]]]); continue; }
    const otra = libres.find(z => z !== nueva && !visto[z]);
    await voltea(otra);
    if (parDe[visto[otra]] === parDe[visto[nueva]]) await anota(page, R, 'aciertos', act.porque[parDe[visto[nueva]]]);
  }
  throw new Error('la memoria no se terminó en 60 vueltas');
}

async function sExploracion(page, act, falla, R) {
  for (const [i, p] of act.items.puntos.entries()) {
    /* La mitad en el dibujo y la mitad en la lista de debajo. */
    if (i % 2) await toca(porTexto(page, '.af-banco .af-palabra', p.etiqueta));
    else await toca(page.locator(S + '.af-punto').nth(i));
    const v = await porque(page);
    R.notas.push({ p: v, debe: [act.porque[p.id], p.texto, p.fuente] });
  }
  R.vistos = await page.evaluate(() => ({ aros: document.querySelectorAll('#s-afianza .af-punto-visto').length, marcas: [...document.querySelectorAll('#s-afianza .af-punto span')].map(s => s.textContent).join('') }));
}

async function sIdentificacion(page, act, falla, R) {
  const tarjeta = id => page.locator(S + '.af-tarjeta').nth(act.items.tarjetas.findIndex(t => t.id === id));
  /* El dibujo de la escena, si la actividad lo trae: cargado, con su
     texto, arriba de la consigna y sin pasar de su caja. */
  await llegan(page);
  R.escena = await page.evaluate(() => {
    const e = document.querySelector('#s-afianza .af-escena'), im = e && e.querySelector('img'), c = document.querySelector('#s-afianza .af-consigna');
    if (!e) return null;
    if (!im) return { carga: false };
    const r = im.getBoundingClientRect();
    return { carga: im.naturalWidth > 0, alt: im.getAttribute('alt'), ancho: r.width, caja: e.parentElement.clientWidth, arriba: r.bottom <= c.getBoundingClientRect().top + 1 };
  });
  for (const [c, con] of act.items.consignas.entries()) {
    const dice = await page.locator(S + '.af-consigna').innerText();
    if (dice !== con.texto) throw new Error('la consigna ' + (c + 1) + ' no es la que toca: ' + dice);
    if (falla && c === 0) {
      const mala = act.items.tarjetas.find(t => con.objetivo.indexOf(t.id) < 0);
      await toca(tarjeta(mala.id));
      await anota(page, R, 'fallos', act.porque[mala.id]);
    }
    for (const id of con.objetivo) {
      await toca(tarjeta(id));
      /* Al cerrar una consigna el panel se limpia para la siguiente, pero
         el porqué de la última tarjeta sigue ahí. */
      await anota(page, R, 'aciertos', act.porque[id]);
    }
    if (falla && c === 0) R.reintento = R.aciertos[0].p.lineas.some(l => l.si);
  }
}

async function sCompletarTexto(page, act, falla, R) {
  const res = act.respuestas.huecos, sobran = act.items.banco.filter(w => Object.keys(res).every(n => res[n] !== w));
  const palabra = w => porTexto(page, '.af-banco .af-palabra', w);
  for (const [i, n] of Object.keys(res).entries()) {
    await toca(page.locator(S + '.af-texto .af-hueco').nth(i));
    if (falla && i === 0) {
      await toca(palabra(sobran[0]));
      await anota(page, R, 'fallos', act.porque[n]);
    }
    await toca(palabra(res[n]));
    await anota(page, R, 'aciertos', act.porque[n]);
    if (falla && i === 0) R.reintento = R.aciertos[0].p.lineas.some(l => l.si);
  }
  R.huecos = await page.evaluate(() => [...document.querySelectorAll('#s-afianza .af-hueco')].map(b => b.textContent));
}

async function sRellenarHuecos(page, act, falla, R) {
  const res = act.respuestas.huecos, campo = i => page.locator(S + '.af-campo .af-entrada').nth(i);
  const comprobar = page.locator(S + '.af-zona .af-btn', { hasText: 'Comprobar' });
  /* Con una falta de ortografía en la última: la tolerancia la perdona. */
  const escribe = Object.keys(res).map(n => res[n][0]);
  R.ultima = escribe[escribe.length - 1];
  R.conFalta = escribe[escribe.length - 1] = Mi.falta(R.ultima);
  if (falla) {
    await toca(campo(0)); await page.keyboard.type('llamada');
    await toca(comprobar);
    await anota(page, R, 'fallos', act.porque[1]);
    R.marcaNo = await page.evaluate(() => { const c = document.querySelector('#s-afianza .af-campo'); return c.classList.contains('af-campo-no') && c.querySelector('.af-campo-marca').textContent === '✗'; });
    await campo(0).fill('');
  }
  for (const [i, w] of escribe.entries()) { await toca(campo(i)); await page.keyboard.type(w); }
  await toca(comprobar);
  const p = await porque(page);
  Object.keys(res).forEach(n => R.aciertos.push({ p, debe: act.porque[n] }));
  if (falla) R.reintento = p.lineas.length === escribe.length && p.lineas.every(l => l.si);
  R.escrito = await page.evaluate(() => [...document.querySelectorAll('#s-afianza .af-campo .af-entrada')].map(i => i.value));
}

async function sIdentificarElementos(page, act, falla, R) {
  const frase = t => porTexto(page, '.af-frase', t), listo = page.locator(S + '.af-zona .af-btn', { hasText: 'Listo' });
  for (const [r, ronda] of act.items.rondas.entries()) {
    const buenas = act.items.texto.filter(x => typeof x === 'object' && x.k === ronda.objetivo).map(x => x.t);
    if (falla && r === 0) {
      /* Una que no es y una de menos: sale ✗ de la que no es y el aviso de que falta. */
      const mala = act.items.texto.find(x => typeof x === 'object' && x.k !== ronda.objetivo).t;
      await toca(frase(mala));
      for (const t of buenas.slice(0, -1)) await toca(frase(t));
      await toca(listo);
      await anota(page, R, 'fallos', act.porque[mala]);
      R.falta = /Todavía falta/.test((await porque(page)).txt);
      await toca(frase(buenas[buenas.length - 1]));
      await toca(listo);
      await anota(page, R, 'aciertos', act.porque[buenas[buenas.length - 1]]);
      R.reintento = R.aciertos[0].p.lineas.some(l => l.si);
      continue;
    }
    for (const t of buenas) await toca(frase(t));
    await toca(listo);
    const p = await porque(page);
    buenas.forEach(t => R.aciertos.push({ p, debe: act.porque[t] }));
  }
}

async function sOrdenarElementos(page, act, falla, R) {
  for (const [c, grupo] of act.items.entries()) {
    const pq = act.porque[c], pieza = t => porTexto(page, '.af-banco .af-palabra', t);
    if (falla && c === 0) {
      await toca(pieza(grupo.piezas[1]));
      await anota(page, R, 'fallos', typeof pq === 'string' ? pq : pq[0]);
    }
    for (const [k, t] of grupo.piezas.entries()) {
      await toca(pieza(t));
      /* En la frase el porqué es uno y sale al cerrarla; en la secuencia, uno por paso. */
      if (typeof pq !== 'string' || k === grupo.piezas.length - 1) await anota(page, R, 'aciertos', typeof pq === 'string' ? pq : pq[k]);
    }
    if (falla && c === 0) R.reintento = R.aciertos[0].p.lineas.some(l => l.si);
    if (c < act.items.length - 1) await toca(page.locator(S + '.af-zona .af-btn', { hasText: 'Seguir' }));
  }
}

async function sRespuestaEscrita(page, act, falla, R) {
  /* Con faltas a propósito: la tolerancia es parte de lo que se prueba. */
  const DICE = Mi.escrita.dice;
  const campo = page.locator(S + '.af-zona .af-entrada'), boton = t => page.locator(S + '.af-zona .af-btn', { hasText: t });
  for (const [i, q] of act.items.entries()) {
    if (falla && i === 0) {
      await toca(boton('Comprobar'));
      R.vacio = /Escriba su respuesta/.test((await porque(page)).txt);
      await toca(campo); await page.keyboard.type(Mi.escrita.mala);
      await toca(boton('Comprobar'));
      await anota(page, R, 'fallos', act.porque[0]);
      await campo.fill('');
    }
    /* Las otras malas de la misión, si las declara: cada una tiene que
       salir con su ✗ y el porqué de su pregunta. */
    for (const [, otra] of (falla && Mi.escrita.tambien || []).filter(x => x[0] === i)) {
      await toca(campo); await page.keyboard.type(otra);
      await toca(boton('Comprobar'));
      await anota(page, R, 'fallos', act.porque[i]);
      await campo.fill('');
    }
    await toca(campo); await page.keyboard.type(DICE[i]);
    if (q.abierta) {
      await toca(boton('Comparar con la respuesta modelo'));
      R.notas.push({ p: await porque(page), debe: [act.porque[i]] });
      R.modelo = (await page.locator(S + '.af-modelo-escrito').innerText()).indexOf(q.modelo) >= 0;
      await toca(boton('Dije lo mismo'));
    } else {
      await toca(boton('Comprobar'));
      await anota(page, R, 'aciertos', act.porque[i]);
      if (falla && i === 0) R.reintento = R.aciertos[0].p.lineas.some(l => l.si);
    }
    if (i < act.items.length - 1) await toca(boton('Seguir'));
  }
}

async function sSopaLetras(page, act, falla, R) {
  const n = act.items.tamano, letra = p => page.locator(S + '.af-letra').nth(p[0] * n + p[1]);
  if (falla) {
    /* Dos letras en línea que no son ninguna palabra, y la pista. */
    await toca(letra([0, n - 1])); await toca(letra([1, n - 1]));
    await anota(page, R, 'fallos', 'no hay ninguna palabra');
    await toca(page.locator(S + '.af-zona .af-btn', { hasText: 'Señalar' }));
    const p = await porque(page);
    R.pista = p.hay && p.txt.indexOf(act.items.palabras[0].pista) >= 0 && await page.evaluate(() => document.querySelectorAll('#s-afianza .af-letra-pista').length === 1);
  }
  for (const [i, w] of act.items.palabras.entries()) {
    const pos = act.respuestas.posiciones[w.palabra];
    /* Vale empezar por el final. */
    await toca(letra(i % 2 ? pos.fin : pos.inicio)); await toca(letra(i % 2 ? pos.inicio : pos.fin));
    await anota(page, R, 'aciertos', act.porque[w.palabra]);
  }
  if (falla) R.reintento = R.aciertos[0].p.lineas.some(l => l.si);
  R.pistas = await page.evaluate(() => [...document.querySelectorAll('#s-afianza .af-pista-ok')].map(li => li.textContent.slice(0, 2)).join(''));
}

async function sCrucigrama(page, act, falla, R) {
  const cuad = () => page.evaluate(() => [...document.querySelectorAll('#s-afianza .af-casilla-e')].map(i => ({ l: i.getAttribute('aria-label'), fija: i.readOnly, v: i.value })));
  const celdas = w => w.palabra.split('').map((ch, k) => ({ ch, f: w.fila + (w.direccion === 'vertical' ? k : 0), c: w.columna + (w.direccion === 'vertical' ? 0 : k) }));
  const etiqueta = x => 'Casilla, fila ' + (x.f + 1) + ', columna ' + (x.c + 1);
  for (const [i, w] of act.items.palabras.entries()) {
    await toca(page.locator(S + '.af-pista-b').filter({ hasText: w.pista }));
    const activa = await page.locator(S + '.af-pista-activa').innerText();
    if (activa.indexOf(w.pista) < 0) throw new Error('la pista activa no es la que se tocó: ' + activa);
    const e = await cuad(), libres = celdas(w).filter(x => !e.find(q => q.l === etiqueta(x)).fija);
    if (!libres.length) continue;
    if (falla && i === 0) {
      /* La última letra, equivocada: la palabra queda llena y mal. */
      await page.keyboard.type(libres.slice(0, -1).map(x => x.ch).join('') + 'Z');
      await anota(page, R, 'fallos', act.porque[w.palabra]);
      R.casillaMal = await page.evaluate(() => document.querySelectorAll('#s-afianza .af-casilla-mal').length > 0);
      const ultima = libres[libres.length - 1], casilla = page.locator(S + '.af-casilla-e[aria-label="' + etiqueta(ultima) + '"]');
      await toca(casilla);
      await page.keyboard.type(ultima.ch);
      /* La casilla que se acaba de fallar ya tiene el cursor: tocarla no
         es entrar en ella, y el crucigrama solo selecciona la letra al
         entrar. Si el toque deja el cursor delante de la letra vieja, la
         nueva se escribe delante y el crucigrama se queda con la última,
         que es la vieja. De qué lado cae el cursor depende del ancho de
         la casilla: por eso pasa en una misión y en otra no. Es del
         motor, no de la misión, y esta sonda no lo tapa: lo avisa, y
         corrige como acaba haciéndolo quien estudia, saliendo de la
         casilla y volviendo a entrar. */
      if (await casilla.inputValue() !== ultima.ch) {
        R.aviso = 'en el crucigrama, al tocar la casilla que ya tiene el cursor, la letra nueva no reemplazó a la vieja: hubo que salir de la casilla y volver a entrar';
        await toca(page.locator(S + '.af-casilla-e[aria-label="' + etiqueta(libres[0]) + '"]'));
        await toca(casilla);
        await page.keyboard.type(ultima.ch);
      }
      await anota(page, R, 'aciertos', act.porque[w.palabra]);
      R.reintento = R.aciertos[0].p.lineas.some(l => l.si);
      continue;
    }
    /* Con tilde y en minúscula: el crucigrama se queda con la letra llana. */
    await page.keyboard.type(libres.map(x => x.ch).join('').toLowerCase().replace(/e/, 'é'));
    await anota(page, R, 'aciertos', act.porque[w.palabra]);
  }
}

async function sPantallaInformacion(page, act, falla, R) {
  R.info = await page.evaluate(() => ({ bloques: document.querySelectorAll('#s-afianza .af-info').length, pendiente: (document.querySelector('#s-afianza .af-info-pendiente') || {}).innerText || '' }));
  await toca(page.locator(S + '.af-zona .af-btn', { hasText: 'Entendido' }));
  R.notas.push({ p: await porque(page), debe: [act.porque.general] });
}

const RESUELVE = {
  'puzzle-doble': sPuzzleDoble, 'puzzle-intercambio': sPuzzleIntercambio, 'puzzle-agujero': sPuzzleAgujero,
  'asociacion-simple': sAsociacionSimple, 'asociacion-compleja': sAsociacionCompleja, 'memoria': sMemoria,
  'exploracion': sExploracion, 'identificacion': sIdentificacion, 'completar-texto': sCompletarTexto,
  'rellenar-huecos': sRellenarHuecos, 'identificar-elementos': sIdentificarElementos, 'ordenar-elementos': sOrdenarElementos,
  'respuesta-escrita': sRespuestaEscrita, 'sopa-letras': sSopaLetras, 'crucigrama': sCrucigrama, 'pantalla-informacion': sPantallaInformacion
};
/* Cuántos ítems dejan de contar con el fallo a propósito de cada
   resolvedor. En «identificar elementos» el fallo es tocar una que no es:
   ahí dejan de contar todas las de esa ronda, que son las que haya. */
const PIERDE = { 'puzzle-doble': 1, 'puzzle-intercambio': 1, 'puzzle-agujero': 1, 'asociacion-simple': 1, 'asociacion-compleja': 1, 'memoria': 1,
  'exploracion': 0, 'identificacion': 1, 'completar-texto': 1, 'rellenar-huecos': 1, 'ordenar-elementos': 1,
  'respuesta-escrita': 1, 'sopa-letras': 1, 'crucigrama': 1, 'pantalla-informacion': 0 };
/* En la respuesta escrita deja de contar cada pregunta en la que se
   teclea una mala: la primera siempre, y las de `escrita.tambien`. */
const pierde = act => act.tipo === 'identificar-elementos' ? act.items.texto.filter(x => typeof x === 'object' && x.k === act.items.rondas[0].objetivo).length
  : act.tipo === 'respuesta-escrita' ? new Set([0].concat((Mi.escrita.tambien || []).map(x => x[0]))).size : PIERDE[act.tipo];

/* Abre una actividad desde la lista de su tanda, tocando. */
async function abreActividad(page, act) {
  if (await page.locator(S + '.af-volver').count()) await toca(page.locator(S + '.af-volver'));
  await toca(page.locator(S + '.af-tanda').nth(act.tanda - 1));
  await toca(page.locator(S + '.af-item[data-tipo="' + act.tipo + '"]'));
  await page.waitForSelector(S + '.af-act[data-tipo="' + act.tipo + '"]');
}

/* Una actividad, de principio a fin, con todo lo que se mira de ella. */
function cuaderno() { return { hechas: [], rotas: [], fallos: [], aciertos: [], vista: [], ancho: [], chicos: [], nota: [], guardado: [], xp: [], cierre: [], reintento: [], detalle: [], dibujos: [], fondos: [], avisos: [] }; }
async function unaActividad(page, act, falla, A, yaAbierta) {
  const t = act.tipo, R = { fallos: [], aciertos: [], notas: [], reintento: false };
  const xpAntes = await puntos(page), antes = (await guardado(page))[t];
  try {
    if (!yaAbierta) await abreActividad(page, act);
    const a0 = await fuera(page), c0 = await chicos(page);
    if ((CON_DIBUJO_DE_FONDO.indexOf(t) >= 0 || t === 'exploracion') && !(await dibujoLlego(page, t))) A.fondos.push(t);
    await RESUELVE[t](page, act, falla, R);
    await page.waitForSelector(S + '.af-cierre:not([hidden])', { timeout: 4000 });
    A.hechas.push(t);
    const a1 = await fuera(page), c1 = await chicos(page);
    if (a0.length || a1.length) A.ancho.push(t + ': ' + a0.concat(a1).join('; '));
    if (c0.length || c1.length) A.chicos.push(t + ': ' + c0.concat(c1).join('; '));
  } catch (e) {
    A.rotas.push(t + ': ' + String(e && e.message || e).split('\n')[0].slice(0, 160));
  }
  if (R.aviso) A.avisos.push(R.aviso);
  /* El fallo: ✗, su porqué, y después se pudo acertar ese mismo ítem. */
  if (falla && SIN_FALLO.indexOf(t) < 0) {
    /* El puzzle de agujero no tiene pieza mal puesta: su fallo es mirar
       el modelo, y lo que dice al tocar una pieza lejana se mira aparte. */
    if (t !== 'puzzle-agujero' && (!R.fallos.length || !R.fallos.every(f => f.p.hay && f.p.lineas.some(l => l.no && /^✗/.test(l.txt.trim()) && l.txt.indexOf(f.debe) >= 0)))) A.fallos.push(t);
    if (!R.reintento) A.reintento.push(t);
  }
  /* El acierto: ✓ y su porqué. Las dos de solo mirar dicen su texto sin ✓. */
  const bien = R.aciertos.length > 0 && R.aciertos.every(f => f.p.hay && f.p.lineas.some(l => l.si && /^✓/.test(l.txt.trim()) && l.txt.indexOf(f.debe) >= 0));
  const dicho = R.notas.length > 0 && R.notas.every(f => f.p.hay && f.debe.every(d => f.p.txt.indexOf(d) >= 0));
  if (!(SIN_FALLO.indexOf(t) >= 0 ? dicho : bien && (t !== 'respuesta-escrita' || dicho))) A.aciertos.push(t);
  if (R.fallos.concat(R.aciertos, R.notas).some(f => f.p.hay && !f.p.visto)) A.vista.push(t);
  /* Lo propio de cada pieza, que no entra en las reglas comunes. */
  const propio = {
    'puzzle-agujero': () => !falla || (R.modelo && R.lejos),
    'asociacion-simple': () => R.lineas && R.lineas.n === act.items.izquierda.length && R.lineas.sellos.every(s => /^✓ [A-Z]$/.test(s)) && R.lineas.caen,
    'exploracion': () => R.vistos && R.vistos.aros === act.items.puntos.length && /^✓+$/.test(R.vistos.marcas),
    'completar-texto': () => R.huecos && R.huecos.every(h => /^✓ /.test(h)),
    'rellenar-huecos': () => R.escrito && R.conFalta !== R.ultima && R.escrito[R.escrito.length - 1] === R.ultima && (!falla || R.marcaNo),
    'identificar-elementos': () => !falla || R.falta,
    'respuesta-escrita': () => R.modelo && (!falla || R.vacio),
    'sopa-letras': () => R.pistas === '✓ '.repeat(act.items.palabras.length) && (!falla || R.pista),
    'crucigrama': () => !falla || R.casillaMal,
    'pantalla-informacion': () => R.info && R.info.bloques === act.items.bloques.length && /No afirmado/.test(R.info.pendiente) && /Pendiente de fuente oficial/.test(R.info.pendiente)
  }[t];
  if (propio && A.hechas.indexOf(t) >= 0 && !propio()) A.detalle.push(t);
  /* Los dibujos: donde los datos los piden, cargados y en su sitio; y
     donde no los piden, ninguno (así se ve que sin ellos nada cambia). */
  const dibujo = {
    'memoria': () => {
      const con = {}, C = R.cartas || {};
      act.items.pares.forEach(p => { if (p.ia) con[p.a] = true; if (p.ib) con[p.b] = true; });
      return C.antes && C.antes.every(c => !c.hay) && C.abajo === 0 && C.despues && C.despues.length === act.items.pares.length * 2
        && C.despues.every(c => con[c.txt] ? c.hay && c.carga && c.alt === '' && c.antes : !c.hay);
    },
    'asociacion-simple': () => {
      const im = act.items.imagenes_izquierda || [];
      return R.botones && R.botones.length === act.items.izquierda.length && R.botones.every((b, i) => im[i] ? b.hay && b.carga && b.alt === '' && b.antes && b.lado === 44 : !b.hay);
    },
    'identificacion': () => {
      const es = act.items.escena, E = R.escena;
      return es ? !!E && E.carga && E.alt === es.alt && E.arriba && E.ancho <= E.caja + 0.5 && Math.abs(E.ancho - Math.min(E.caja, es.ancho)) < 2 : E === null;
    }
  }[t];
  if (dibujo && A.hechas.indexOf(t) >= 0 && !dibujo()) A.dibujos.push(t + ': ' + JSON.stringify(t === 'memoria' ? { abajo: (R.cartas || {}).abajo, sin: ((R.cartas || {}).despues || []).filter(c => !c.carga).length } : t === 'identificacion' ? R.escena : R.botones).slice(0, 200));
  if (A.hechas.indexOf(t) < 0) return;
  const cierre = await page.locator(S + '.af-cierre').innerText();
  if (cierre.indexOf(act.cierre) < 0) A.cierre.push(t);
  const n = await sobra(page, t);
  if (n.length) A.nota.push(t + ': ' + n.join(', '));
  const g = (await guardado(page))[t], total = act.cuenta ? act.aciertos_max : 0;
  const debe = Math.max(antes && antes.hecha ? antes.ok : 0, falla ? Math.max(0, total - pierde(act)) : total);
  if (!g || g.hecha !== true || g.total !== total || g.ok !== debe) A.guardado.push(t + ': guardó ' + JSON.stringify(g) + ' y debía ser ' + debe + ' de ' + total);
  const pago = await puntos(page) - xpAntes;
  if (pago !== (antes && antes.hecha ? 0 : 2)) A.xp.push(t + ': pagó ' + pago);
}
function filasDe(A, L, acts, falla, donde) {
  const de = donde ? ' (' + donde + ')' : '', todas = acts.length === 16 ? 'las 16 actividades' : acts.map(a => a.tipo).join(', ');
  L.ok(A.hechas.length === acts.length && !A.rotas.length, todas + ' se resuelven solo tocando, sin arrastrar' + de, A.rotas);
  if (falla) {
    L.ok(!A.fallos.length, 'al fallar sale ✗ con el porqué de ese ítem' + de, A.fallos);
    L.ok(!A.reintento.length, 'y fallar no cierra nada: el mismo ítem se deja reintentar' + de, A.reintento);
  }
  L.ok(!A.aciertos.length, 'al acertar sale ✓ con el porqué de ese ítem' + de, A.aciertos);
  L.ok(!A.vista.length, 'el porqué queda a la vista, sin bajar a buscarlo' + de, A.vista);
  L.ok(!A.cierre.length && !A.detalle.length, 'cada una termina con el cierre del personaje y hace lo propio de su tipo' + de, A.cierre.concat(A.detalle));
  if (acts.some(a => ['memoria', 'asociacion-simple', 'identificacion'].indexOf(a.tipo) >= 0))
    L.ok(!A.dibujos.length, 'los dibujos cargan donde los datos los piden, y solo ahí: en la memoria con la tarjeta boca arriba, en los botones de la asociación y en la escena de la identificación' + de, A.dibujos);
  if (acts.some(a => CON_DIBUJO_DE_FONDO.indexOf(a.tipo) >= 0 || a.tipo === 'exploracion'))
    L.ok(!A.fondos.length, 'el dibujo de los puzzles y el de la exploración llegaron: las piezas traen su trozo y los puntos caen sobre algo' + de, A.fondos);
  L.ok(!A.ancho.length, 'nada se sale a lo ancho' + de, A.ancho);
  L.ok(!A.chicos.length, 'todo lo que se toca mide 44 px' + de, A.chicos);
  L.ok(!A.nota.length, 'ninguna pantalla enseña número, porcentaje ni palabra de calificación' + de, A.nota);
  L.ok(!A.guardado.length, 'cada una guarda lo que salió a la primera y queda hecha aunque se falle' + de, A.guardado);
  L.ok(!A.xp.length, 'y paga sus puntos al terminarla' + de, A.xp);
}

/* ── 1 · la sección está al final de la misión ───────────────── */
async function parteAbre(page, L) {
  await toca(page.locator('.nav-t[data-s="s-evaluacion"]'));
  await page.waitForSelector('#s-evaluacion.active');
  await toca(page.locator('#s-evaluacion > .next-sec-btn'));
  const llega = await page.evaluate(() => document.getElementById('s-afianza').classList.contains('active'));
  L.ok(llega, 'la flecha del final de Evaluación lleva a «Afianza lo aprendido»');
  await ve(page, 's-aprende');
  await toca(page.locator('.nav-t[data-s="s-afianza"]'));
  await page.waitForSelector('#s-afianza.active');
  const d = await page.evaluate(() => {
    const s = document.getElementById('s-afianza'), tabs = [...document.querySelectorAll('.nav-t[data-s]')].map(b => b.dataset.s);
    return { orden: tabs.indexOf('s-afianza') - tabs.indexOf('s-evaluacion'), personaje: (s.querySelector('.af-personaje') || {}).innerText || '', retrato: (s.querySelector('.af-personaje img') || {}).naturalWidth || 0,
      tramos: s.querySelectorAll('.af-tramo').length, llenos: s.querySelectorAll('.af-tramo-si').length, tandas: [...s.querySelectorAll('.af-tanda')].map(b => b.innerText),
      items: s.querySelectorAll('.af-item').length, apertura: (s.querySelector('.af-apertura') || {}).innerText || '', constancia: !!s.querySelector(':scope > .next-sec-btn[onclick="openDiploma()"]'), total: TOTAL_SECTIONS };
  });
  L.ok(d.orden === 1 && d.constancia && d.total === 15, 'es la última sección de estudio: su pestaña va después de Evaluación, cuenta entre las secciones y su flecha abre la constancia', d);
  L.ok(/profesora Marta/.test(d.personaje) && /Los Pinares/.test(d.personaje) && /inventados/.test(d.personaje) && d.retrato > 0, 'la tarjeta del personaje presenta a Marta y dice que es inventada', d.personaje.slice(0, 80));
  const { acts, meta } = await datos(page);
  L.ok(d.tramos === acts.length && d.llenos === 0 && d.tandas.length === meta.tandas.length && d.tandas[0] === meta.tandas[0].titulo, 'la barra de avance empieza vacía, con un tramo por actividad, y hay dos tandas', d);
  L.ok(d.items === meta.tandas[0].tipos.length && d.apertura.indexOf(meta.tandas[0].apertura) >= 0, 'la primera tanda lista sus ocho actividades con la apertura de Marta', d.items);
  await toca(page.locator(S + '.af-tanda').nth(1));
  const dos = await page.evaluate(() => [...document.querySelectorAll('#s-afianza .af-item')].map(b => b.dataset.tipo));
  L.ok(dos.join() === meta.tandas[1].tipos.join(), 'la segunda tanda lista las otras ocho', dos);
  const c = await chicos(page), a = await fuera(page);
  L.ok(!c.length && !a.length && !(await sobra(page, acts[0].tipo)).length, 'la lista cabe, se toca y no enseña números', c.concat(a));
  L.ok(!(await estrella(page)), 'la sección no trae la estrella puesta de antemano');
}

/* ── 2 a 7 · las actividades, una por una ────────────────────── */
async function parteTodas(page, L, falla, donde, solo) {
  const { acts, meta } = await datos(page), A = cuaderno();
  await ve(page, 's-afianza');
  const lista = [].concat.apply([], meta.tandas.map(t => t.tipos)).map(tp => acts.find(a => a.tipo === tp)).filter(a => !solo || solo.indexOf(a.tipo) >= 0);
  let estrellaAntes = false, siguiente = false;
  for (const [i, act] of lista.entries()) {
    await unaActividad(page, act, falla, A, siguiente);
    if (i < lista.length - 1 && await estrella(page)) estrellaAntes = true;
    /* De una a la siguiente se pasa con el botón del cierre, cuando lo hay. */
    siguiente = false;
    const sig = page.locator(S + '.af-cierre .af-btn', { hasText: 'Siguiente actividad' });
    if (!solo && i < lista.length - 1 && lista[i + 1].tanda === act.tanda && await sig.count()) { await toca(sig); siguiente = true; }
  }
  filasDe(A, L, lista, falla, donde);
  A.avisos.forEach(a => L.aviso(Mi.id + (donde ? ' (' + donde + ')' : '') + ': ' + a));
  if (solo) return;
  const fin = await page.evaluate(() => {
    const s = document.getElementById('s-afianza');
    return { llenos: [...s.querySelectorAll('.af-tramo-si')].map(li => li.textContent).join(''), tandas: [...s.querySelectorAll('.af-tanda')].map(b => b.innerText), aviso: (s.querySelector('.af-cierre') || {}).innerText || '' };
  });
  L.ok(fin.llenos === '✓'.repeat(acts.length) && fin.tandas.every(t => /^✓ /.test(t)), 'la barra de avance se llena tramo a tramo, cada uno con su ✓, y las tandas se marcan' + (donde ? ' (' + donde + ')' : ''), fin);
  L.ok(!estrellaAntes && await estrella(page) && /Terminó todas las actividades/.test(fin.aviso), 'la estrella de la sección llega con la última actividad, y no antes' + (donde ? ' (' + donde + ')' : ''), { estrellaAntes, aviso: fin.aviso.slice(-80) });
}
const conPagina = (parte, contexto) => async (nav, L) => { const c = await nav.newContext(contexto || TELEFONO); const p = await abreMision(c); await parte(p, L); };
const parteUna = (tipos, falla, contexto) => conPagina((p, L) => parteTodas(p, L, falla !== false, '', tipos), contexto);

/* ── 6 y 7 · lo que se guarda y lo que se paga ───────────────── */
async function parteGuardado(page, L) {
  const { acts } = await datos(page), de = t => acts.find(a => a.tipo === t);
  const A = cuaderno();
  await ve(page, 's-afianza');
  await unaActividad(page, de('pantalla-informacion'), false, A);
  const estrellaPronto = await estrella(page);
  await unaActividad(page, de('completar-texto'), true, A);
  const xp1 = await puntos(page), g1 = await guardado(page);
  L.ok(A.hechas.length === 2 && !A.xp.length && xp1 === 4 && !A.guardado.length, 'dos actividades terminadas pagan sus puntos y guardan lo que salió a la primera', { xp: xp1, g: g1, rotas: A.rotas, xpMal: A.xp, guardado: A.guardado });
  L.ok(Object.keys(g1).sort().join() === 'completar-texto,pantalla-informacion' && Object.keys(g1).every(k => Object.keys(g1[k]).sort().join() === 'hecha,ok,total'),
    'en su llave propia solo hay {ok, total, hecha} por actividad: ni nombres ni nada más', g1);
  L.ok(!estrellaPronto && !(await estrella(page)), 'con dos actividades la sección todavía no tiene estrella');

  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(c => typeof go === 'function' && !!document.querySelector('#' + c + ' > *'), Mi.caja);
  await quitaAviso(page);
  await ve(page, 's-afianza');
  const tope = de('completar-texto').aciertos_max;
  const v = await page.evaluate(([k, d]) => {
    const s = document.getElementById('s-afianza');
    return { llenos: [...s.querySelectorAll('.af-tramo-si')].map(li => li.textContent).join(''), nombres: [...s.querySelectorAll('.af-tramo-si')].map(li => li.getAttribute('aria-label')),
      xp: xp, llaves: window[d].filter(a => xpTracker.wgt.has(a.xp_clave)).map(a => a.tipo).sort(), g: JSON.parse(localStorage.getItem(k) || '{}') };
  }, [Mi.llave, Mi.datos]);
  L.ok(v.llenos === '✓✓' && v.nombres.every(n => /: terminada$/.test(n)) && v.g['completar-texto'] && v.g['completar-texto'].ok === tope - 1, 'al recargar, el avance sigue: los dos tramos llenos con su ✓ y lo guardado en su sitio', v);
  await toca(page.locator(S + '.af-tanda').nth(1));
  const hechas = await page.evaluate(() => [...document.querySelectorAll('#s-afianza .af-item-si')].map(b => b.dataset.tipo + ':' + b.querySelector('.af-item-e').innerText));
  L.ok(hechas.sort().join() === 'completar-texto:✓ Hecha,pantalla-informacion:✓ Hecha', 'y la lista dice cuáles están hechas con palabras, no solo con color', hechas);
  L.ok(v.llaves.join() === 'completar-texto,pantalla-informacion', 'la llave de XP de cada actividad quedó anotada antes de pagar: está guardada al recargar', v.llaves);

  const B = cuaderno();
  await unaActividad(page, de('completar-texto'), false, B);
  const repaso = await page.evaluate(() => !!document.querySelector('#s-afianza .af-repaso'));
  const xp2 = await puntos(page), g2 = (await guardado(page))['completar-texto'];
  L.ok(B.hechas.length === 1 && v.xp === 4 && xp2 === 4 && !B.xp.length, 'repetir una actividad ya hecha no vuelve a pagar: el XP se paga una sola vez', { antes: v.xp, despues: xp2, rotas: B.rotas });
  L.ok(repaso, 'al abrirla otra vez dice que ya la terminó y que puede repetirla');
  await unaActividad(page, de('completar-texto'), true, B);
  const g3 = (await guardado(page))['completar-texto'];
  L.ok(g2 && g2.ok === tope && g3 && g3.ok === tope, 'se queda el mejor intento: repetirla limpia sube lo guardado y repetirla peor no lo baja', { limpia: g2, peor: g3 });
}

/* ── 8 · el panel de «qué falta para el 100 %» ───────────────── */
async function partePanel(page, L) {
  const { acts } = await datos(page), de = t => acts.find(a => a.tipo === t), A = cuaderno();
  /* Una con un fallo y otra limpia: lo que debe sumar cada tema sale de
     los datos de la misión, sea el mismo tema o sean dos. */
  const floja = de('completar-texto'), limpia = de('ordenar-elementos'), suma = {};
  [[floja, floja.aciertos_max - 1], [limpia, limpia.aciertos_max]].forEach(([act, bien]) => { const s = suma[act.tema] = suma[act.tema] || { ok: 0, total: 0 }; s.ok += bien; s.total += act.aciertos_max; });
  await ve(page, 's-afianza');
  await unaActividad(page, floja, true, A);
  await unaActividad(page, limpia, false, A);
  await ve(page, 's-evaluacion');
  /* La forma 3 con un fallo, como en la sonda de la misión. */
  const prueba = await page.evaluate(() => {
    evalFormNum = 3; genEval();
    const d = window._evalPrintData;
    d.cp.forEach((it, i) => { document.querySelector('[data-cp="' + i + '"]').value = it.a; });
    d.tf.forEach((it, i) => { document.querySelector('input[name="tf' + i + '"][value="' + (i === 1 ? !it.a : it.a) + '"]').checked = true; });
    d.mc.forEach((it, i) => { document.querySelector('input[name="mc' + i + '"][value="' + it.a + '"]').checked = true; });
    d.pr.terms.forEach((it, i) => { const j = d.pr.shuffledDefs.findIndex(df => df.def === it.def); document.querySelector('[data-pr="' + i + '"]').value = d.pr.letters[j]; });
    const n = {}; [].concat(d.cp, d.tf, d.mc, d.pr.terms).forEach(it => { n[it.tema] = (n[it.tema] || 0) + 1; });
    return { porTema: n, temaFallo: d.tf[1].tema };
  });
  await toca(page.locator('#s-evaluacion button[onclick="gradeEval()"]'));
  const p = await page.evaluate(() => { const x = document.getElementById('faltaPanel'); return { txt: x.innerText, temas: [...x.querySelectorAll('.dg-tema')].map(d => ({ id: d.dataset.tema, txt: d.innerText })) }; });
  const tema = id => (p.temas.find(t => t.id === id) || { txt: '' }).txt;
  const falloEn = id => prueba.temaFallo === id ? 1 : 0;
  const debe = id => 'Sumando esta prueba y «Afianza lo aprendido»: ' + ((prueba.porTema[id] || 0) - falloEn(id) + suma[id].ok) + ' de ' + ((prueba.porTema[id] || 0) + suma[id].total) + ' a la primera.';
  const sumados = Object.keys(suma);
  L.ok(A.hechas.length === 2 && p.temas.length === 4 && sumados.every(id => tema(id).indexOf(debe(id)) >= 0),
    'el panel suma por tema lo acertado a la primera en Afianza a lo de la prueba', sumados.map(id => ({ debe: debe(id), dice: tema(id).slice(-260) })));
  /* Otra del tema de la floja que sigue sin hacer, y un tema sin nada hecho. */
  const sinHacer = acts.find(a => a.tema === floja.tema && a.tipo !== floja.tipo && a.tipo !== limpia.tipo), vacio = acts.map(a => a.tema).find(id => !suma[id]);
  L.ok(tema(floja.tema).indexOf('Conviene repetir: «' + floja.titulo + '»') >= 0 && tema(floja.tema).indexOf('«' + sinHacer.titulo + '»') >= 0 && /Le quedan por hacer/.test(tema(floja.tema))
    && /todavía no ha hecho las actividades de este tema/.test(tema(vacio)), 'dice qué actividad conviene repetir y cuáles quedan por hacer en cada tema', tema(floja.tema).slice(-300));
  L.ok(/Tema para repasar primero: /.test(p.txt) && /Sacó 95 de 100/.test(p.txt) && !/undefined|NaN|\[object/.test(p.txt) && !/[—–]/.test(p.txt), 'y dice qué tema repasar primero, sin nada a medio pintar', (p.txt.match(/Tema para repasar primero[^\n]*/) || [''])[0]);
  const b = page.locator('#faltaPanel button', { hasText: 'Ir a Afianza lo aprendido' });
  const alto = await b.evaluate(e => e.offsetHeight);
  await toca(b);
  L.ok(alto >= 44 && await page.evaluate(() => document.getElementById('s-afianza').classList.contains('active')), 'su botón lleva a la sección y mide 44 px', alto);
}

/* ── 9 · teclado, movimiento reducido y modo oscuro ──────────── */
async function parteTeclado(page, L) {
  const { acts } = await datos(page), de = t => acts.find(a => a.tipo === t);
  await ve(page, 's-afianza');
  await abreActividad(page, de('completar-texto'));
  /* Con el tabulador se llega a lo que se toca, y el foco se ve. */
  await page.locator(S + '.af-volver').focus();
  const focos = [];
  for (let i = 0; i < 5; i++) {
    await page.keyboard.press('Tab');
    focos.push(await page.evaluate(() => { const e = document.activeElement, st = getComputedStyle(e); return { cls: e.className, dentro: !!e.closest('#s-afianza'), visible: e.matches(':focus-visible'), aro: st.outlineStyle !== 'none' && parseFloat(st.outlineWidth) >= 2 }; }));
  }
  L.ok(focos.every(f => f.dentro && f.visible && f.aro) && focos.some(f => /af-hueco/.test(f.cls)) && focos.some(f => /af-palabra/.test(f.cls)), 'con el tabulador se recorre la actividad y el foco se ve en cada parada', focos.filter(f => !(f.dentro && f.visible && f.aro)));
  const res = de('completar-texto').respuestas.huecos;
  await porTexto(page, '.af-banco .af-palabra', res['1']).focus();
  await page.keyboard.press('Enter');
  const p = await porque(page);
  L.ok(p.hay && p.lineas.some(l => l.si), 'y con Intro se contesta igual que con el dedo', p.txt.slice(0, 60));
  const contraste = () => page.evaluate(() => {
    const lum = c => { const v = c.match(/[\d.]+/g).slice(0, 3).map(x => { x = x / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
    const l = document.querySelector('#s-afianza .af-linea.af-si'), st = getComputedStyle(l), a = lum(st.color), b = lum(st.backgroundColor);
    return Math.round((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) * 10) / 10;
  });
  const claro = await contraste();
  await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
  const oscuro = await contraste();
  const fondo = await page.evaluate(() => getComputedStyle(document.querySelector('#s-afianza .af-porque')).backgroundColor);
  L.ok(claro >= 4.5 && oscuro >= 4.5 && /rgb\((\d+), (\d+), (\d+)\)/.test(fondo) && fondo.match(/\d+/g).slice(0, 3).every(x => x < 90), 'en modo oscuro el porqué se sigue leyendo (contraste de 4,5 o más, como en claro)', { claro, oscuro, fondo });
  await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'light'));

  await abreActividad(page, de('sopa-letras'));
  await page.locator(S + '.af-letra').first().focus();
  await page.keyboard.press('ArrowRight'); await page.keyboard.press('ArrowDown');
  const donde = await page.evaluate(() => [...document.querySelectorAll('#s-afianza .af-letra')].indexOf(document.activeElement));
  await page.keyboard.press('Enter');
  const marcada = await page.evaluate(() => document.activeElement.getAttribute('aria-pressed'));
  L.ok(donde === de('sopa-letras').items.tamano + 1 && marcada === 'true', 'la sopa se recorre con las flechas y se marca con Intro', { donde, marcada });
}
async function parteQuieto(nav, L) {
  const late = async reducido => {
    const c = await nav.newContext({ ...TELEFONO, reducedMotion: reducido ? 'reduce' : 'no-preference' });
    const p = await abreMision(c);
    await ve(p, 's-afianza');
    await abreActividad(p, (await datos(p)).acts.find(a => a.tipo === 'exploracion'));
    const n = await p.evaluate(() => getComputedStyle(document.querySelector('#s-afianza .af-punto')).animationName);
    await c.close();
    return n;
  };
  const normal = await late(false), quieto = await late(true);
  L.ok(normal !== 'none' && quieto === 'none', 'con «movimiento reducido» los puntos de la exploración dejan de latir', { normal, quieto });
}

/* ══════════════════════════════════════════════════════════════
   El ensayo. Cada uno intercepta un archivo, le rompe una regla y
   vuelve a correr la parte que la vigila, en un navegador limpio.
   ══════════════════════════════════════════════════════════════ */
function cambia(txt, de, a) {
  if (typeof de === 'string' ? !txt.includes(de) : !de.test(txt)) throw new Error('el ensayo no encontró qué romper: ' + de);
  return txt.replace(de, a);
}
const NUCLEO = '/js/afianza/nucleo.js', HOJA = '/css/afianza.css', PROPIO = MISIONES[0].propio;
const SIN_SECCION = t => cambia(t, 'onclick="go(\'s-afianza\')">\n    <span class="nsb-icon">🎯</span>', 'onclick="openDiploma()">\n    <span class="nsb-icon">🎯</span>');
const NO_ES_DIBUJO = () => 'esto no es un dibujo';
/* Cada ensayo: qué se rompe, la fila que debe ponerse roja, el archivo
   que se intercepta, cómo se rompe y la parte que lo vigila. Se corre
   en la primera misión de la tabla si no se dice otra en el sexto lugar. */
const ENSAYOS = [
  ['el puzzle doble solo responde al arrastre', /se resuelven solo tocando/, '/js/afianza/puzzle-doble.js', t => cambia(t, "s.addEventListener('click'", "s.addEventListener('drop'"), parteUna(['puzzle-doble'])],
  ['la sopa pide deslizar el dedo', /se resuelven solo tocando/, '/js/afianza/sopa-letras.js', t => cambia(t, "b.addEventListener('click', function () { tocar(f, c); });", "b.addEventListener('pointermove', function () { tocar(f, c); });"), parteUna(['sopa-letras'])],
  ['el puzzle de agujero se reparte al azar y sale sin solución', /se resuelven solo tocando/, '/js/afianza/puzzle-agujero.js', t => cambia(t, 'var en = mezclar(P.filas, P.columnas, hueco, ctx.azar);', 'var en = [1, 0, 2, 3, 4, -1];'), parteUna(['puzzle-agujero'])],
  ['al fallar no sale el porqué', /al fallar sale ✗ con el porqué/, NUCLEO, t => cambia(t, 'porque.hidden = !lineas.length;', 'porque.hidden = !lineas.length || lineas.some(function (l) { return l.ok === false; });'), parteUna(['asociacion-simple'])],
  ['el fallo se dice solo con color', /al fallar sale ✗ con el porqué/, NUCLEO, t => cambia(t, "l.ok === false ? '✗'", "l.ok === false ? ''"), parteUna(['identificacion'])],
  ['el acierto pierde su ✓', /al acertar sale ✓ con el porqué/, NUCLEO, t => cambia(t, "l.ok === true ? '✓'", "l.ok === true ? ''"), parteUna(['identificacion'])],
  ['el acierto calla el porqué', /al acertar sale ✓ con el porqué/, '/js/afianza/completar-texto.js', t => cambia(t, 'ctx.decir({ ok: true, texto: act.porque[n] });', "ctx.decir({ ok: true, texto: '' });"), parteUna(['completar-texto'])],
  ['un fallo deja el campo bloqueado', /se deja reintentar/, '/js/afianza/rellenar-huecos.js', t => cambia(t, "c.caja.className = 'af-campo af-campo-no'; c.marca.textContent = '✗';", "c.caja.className = 'af-campo af-campo-no'; c.marca.textContent = '✗'; c.inp.readOnly = true;"), parteUna(['rellenar-huecos'])],
  ['el porqué deja de quedarse pegado abajo', /queda a la vista/, HOJA, t => t + '\n.af-raiz .af-porque{position:static !important}', parteUna(['asociacion-compleja'])],
  ['los botones del banco se achican a 30 px', /mide 44 px/, HOJA, t => t + '\n.af-raiz .af-palabra{min-height:30px !important;padding:0 0.5rem !important}', parteUna(['completar-texto'])],
  ['el tablero de la memoria se sale de la pantalla', /nada se sale a lo ancho/, HOJA, t => t + '\n.af-raiz .af-memoria{min-width:520px}', parteUna(['memoria'])],
  ['el cierre dice cuántas acertó', /ni palabra de calificación/, NUCLEO, t => cambia(t, "cierre.appendChild(globo(op.personaje, op.base, act.cierre, 'af-despedida'));", "cierre.appendChild(globo(op.personaje, op.base, act.cierre, 'af-despedida')); cierre.appendChild(h('p', {}, ok + ' de ' + tope));"), parteUna(['completar-texto'])],
  ['el acierto se celebra con una palabra que califica', /ni palabra de calificación/, NUCLEO, t => cambia(t, "si: 'Así es.'", "si: 'Excelente.'"), parteUna(['identificacion'])],
  ['el fallo deja de descontar', /guarda lo que salió a la primera/, NUCLEO, t => cambia(t, 'fallo: function (id) { if (!st.resueltos[id]) st.fallados[id] = true; }', 'fallo: function (id) { }'), parteUna(['asociacion-simple'])],
  ['una actividad no paga al terminarla', /paga sus puntos al terminarla/, NUCLEO, t => cambia(t, "llamar('pts', [puntos]);", ''), parteUna(['pantalla-informacion'])],
  ['el avance no se guarda', /al recargar, el avance sigue/, NUCLEO, t => cambia(t, 'localStorage.setItem(llave, JSON.stringify(o));', ''), conPagina(parteGuardado)],
  ['el tramo terminado se dice solo con color', /al recargar, el avance sigue/, NUCLEO, t => cambia(t, "li.textContent = si ? '✓' : '';", "li.textContent = '';"), conPagina(parteGuardado)],
  ['la llave de XP se anota después de pagar', /quedó anotada antes de pagar/, NUCLEO, t => cambia(cambia(t, 'if (w) w.add(act.xp_clave);', ''), "llamar('pts', [puntos]);", "llamar('pts', [puntos]); if (w) w.add(act.xp_clave);"), conPagina(parteGuardado)],
  ['repetir una actividad vuelve a pagar', /se paga una sola vez/, NUCLEO, t => cambia(t, 'var pagaAhora = puntos > 0 && !(w && w.has(act.xp_clave)) && !(antes && antes.hecha);', 'var pagaAhora = puntos > 0;'), conPagina(parteGuardado)],
  ['repetirla peor borra lo ganado', /se queda el mejor intento/, NUCLEO, t => cambia(t, 'ok: Math.min(total, Math.max(antes, ok))', 'ok: ok'), conPagina(parteGuardado)],
  ['la estrella se regala con la primera actividad', /todavía no tiene estrella/, NUCLEO, t => cambia(t, 'if (completa && !antes && op.seccion) {', 'if (op.seccion) {'), conPagina(parteGuardado)],
  ['el panel deja de sumar lo de Afianza', /suma por tema/, PROPIO, t => cambia(t, '((enPrueba-fallosPrueba)+a.ok)', '(enPrueba-fallosPrueba)'), conPagina(partePanel)],
  ['el panel calla qué tema repasar', /qué tema repasar primero/, PROPIO, t => cambia(t, "'Tema para repasar primero: '", "'Repase: '"), conPagina(partePanel)],
  ['el foco deja de verse', /el foco se ve/, HOJA, t => t + '\n.af-raiz :focus-visible{outline:none !important}', conPagina(parteTeclado)],
  ['en oscuro el acierto se pinta con el verde de claro', /en modo oscuro el porqué se sigue leyendo/, HOJA, t => cambia(t, /--af-ok: #8be8c6;/g, '--af-ok: #0b5f43;'), conPagina(parteTeclado)],
  ['los puntos laten aunque se pida movimiento reducido', /dejan de latir/, HOJA, t => cambia(t, '@media (prefers-reduced-motion: reduce)', '@media (min-width: 99999px)'), parteQuieto],
  ['la sección se cae de la página', /lleva a «Afianza lo aprendido»/, MISIONES[0].ruta, SIN_SECCION, conPagina(parteAbre)],
  ['la tarjeta del personaje calla que es inventado', /dice que es inventada/, '/js/afianza-datos.js', MISIONES[0].sinAviso, conPagina(parteAbre)],
  /* ── los dibujos, en D08, que es la que los estrena ── */
  ['en D08 el dibujo se queda en la tarjeta boca abajo', /los dibujos cargan donde los datos los piden/, '/js/afianza/memoria.js', t => cambia(t, 'if (si) c.b.insertBefore(c.im, t); else if (c.im.parentNode) c.im.parentNode.removeChild(c.im);', 'c.b.insertBefore(c.im, t);'), parteUna(['memoria']), 'D08'],
  ['un dibujo de la memoria de D08 no llega', /los dibujos cargan donde los datos los piden/, '/img/d08-m-gestion.svg', NO_ES_DIBUJO, parteUna(['memoria'], false), 'D08'],
  ['los botones de la asociación de D08 se quedan sin dibujo', /los dibujos cargan donde los datos los piden/, '/js/afianza/asociacion-simple.js', t => cambia(t, 'b.appendChild(im);', ''), parteUna(['asociacion-simple'], false), 'D08'],
  ['un dibujo de la asociación de D08 no llega', /los dibujos cargan donde los datos los piden/, '/img/d08-a-distrito.svg', NO_ES_DIBUJO, parteUna(['asociacion-simple'], false), 'D08'],
  ['con dibujos, las líneas dejan de caer en su botón', /hace lo propio de su tipo/, '/js/afianza/asociacion-simple.js', t => cambia(t, "l.setAttribute('y2', b.top + b.height / 2 - r.top);", "l.setAttribute('y2', b.top - r.top);"), parteUna(['asociacion-simple'], false), 'D08'],
  ['la escena de D08 no llega', /los dibujos cargan donde los datos los piden/, '/img/d08-estante.svg', NO_ES_DIBUJO, parteUna(['identificacion'], false), 'D08'],
  ['la escena de D08 se pinta debajo de la consigna', /los dibujos cargan donde los datos los piden/, '/js/afianza/identificacion.js', t => cambia(t, 'zona.appendChild(escena);', 'setTimeout(function () { zona.appendChild(escena); }, 0);'), parteUna(['identificacion'], false), 'D08'],
  ['la escena de D08 se sale de su caja', /nada se sale a lo ancho/, HOJA, t => t + '\n.af-raiz .af-escena{max-width:none !important;width:560px !important}', parteUna(['identificacion'], false), 'D08'],
  ['el dibujo de un botón de D08 deja de medir 44 px', /los dibujos cargan donde los datos los piden/, HOJA, t => t + '\n.af-raiz .af-ficha-dibujo{width:260px !important;height:60px !important}', parteUna(['asociacion-simple'], false), 'D08'],
  ['la sección se cae de la página de D08', /lleva a «Afianza lo aprendido»/, mision('D08').ruta, SIN_SECCION, conPagina(parteAbre), 'D08'],
  ['la tarjeta del personaje de D08 calla que es inventado', /dice que es inventada/, '/js/afianza-datos.js', mision('D08').sinAviso, conPagina(parteAbre), 'D08'],
  ['el panel de D08 deja de sumar lo de Afianza', /suma por tema/, mision('D08').propio, t => cambia(t, '((enPrueba-fallosPrueba)+a.ok)', '(enPrueba-fallosPrueba)'), conPagina(partePanel), 'D08'],
  ['el avance de D08 se guarda en la llave de D01', /al recargar, el avance sigue/, mision('D08').propio, t => cambia(t, "'afianza_d08_v1'", "'afianza_d01_v1'"), conPagina(parteGuardado), 'D08'],
  /* ── y en D09, con sus dibujos, su guion y sus citas con inciso ── */
  ['un dibujo de la memoria de D09 no llega', /los dibujos cargan donde los datos los piden/, '/img/d09-m-proyeccion.svg', NO_ES_DIBUJO, parteUna(['memoria'], false), 'D09'],
  ['un dibujo de la asociación de D09 no llega', /los dibujos cargan donde los datos los piden/, '/img/d09-a-patrimonio.svg', NO_ES_DIBUJO, parteUna(['asociacion-simple'], false), 'D09'],
  ['la mesa de la dirección de D09 no llega', /los dibujos cargan donde los datos los piden/, '/img/d09-mesa.svg', NO_ES_DIBUJO, parteUna(['identificacion'], false), 'D09'],
  ['el dibujo de un puzzle de D09 no llega', /el dibujo de los puzzles y el de la exploración llegaron/, '/img/d09-puzzle-articulos.svg', NO_ES_DIBUJO, parteUna(['puzzle-intercambio'], false), 'D09'],
  ['el dibujo del puzzle de agujero de D09 no llega', /el dibujo de los puzzles y el de la exploración llegaron/, '/img/d09-puzzle-gestion.svg', NO_ES_DIBUJO, parteUna(['puzzle-agujero'], false), 'D09'],
  ['el dibujo de la exploración de D09 no llega', /el dibujo de los puzzles y el de la exploración llegaron/, '/img/d09-archivero.svg', NO_ES_DIBUJO, parteUna(['exploracion'], false), 'D09'],
  ['la sección se cae de la página de D09', /lleva a «Afianza lo aprendido»/, mision('D09').ruta, SIN_SECCION, conPagina(parteAbre), 'D09'],
  ['la tarjeta del personaje de D09 calla que es inventado', /dice que es inventada/, '/js/afianza-datos.js', mision('D09').sinAviso, conPagina(parteAbre), 'D09'],
  ['el panel de D09 deja de sumar lo de Afianza', /suma por tema/, mision('D09').propio, t => cambia(t, '((enPrueba-fallosPrueba)+a.ok)', '(enPrueba-fallosPrueba)'), conPagina(partePanel), 'D09'],
  ['el panel de D09 calla qué tema repasar', /qué tema repasar primero/, mision('D09').propio, t => cambia(t, "'Tema para repasar primero: '", "'Repase: '"), conPagina(partePanel), 'D09'],
  ['el avance de D09 se guarda en la llave de D03', /al recargar, el avance sigue/, mision('D09').propio, t => cambia(t, "'afianza_d09_v1'", "'afianza_d03_v1'"), conPagina(parteGuardado), 'D09'],
  ['en D09 la tolerancia deja de perdonar una falta en un hueco', /hace lo propio de su tipo|se resuelven solo tocando/, '/js/afianza/tolerancia.js', t => cambia(t, /function maxD\(w\) \{ return [^}]*\}/, 'function maxD(w) { return 0; }'), parteUna(['rellenar-huecos'], false), 'D09'],
  ['en D09 la respuesta escrita acepta «ocho» por «trece»', /al fallar sale ✗ con el porqué/, '/js/afianza-datos.js', t => cambia(t, '"claves":[["13"],["trece"]]', '"claves":[["13"],["ocho"],["trece"]]'), parteUna(['respuesta-escrita']), 'D09'],
  /* ── y en D14, con sus dibujos y su guion ── */
  ['un dibujo de la memoria de D14 no llega', /los dibujos cargan donde los datos los piden/, '/img/d14-m-logro.svg', NO_ES_DIBUJO, parteUna(['memoria'], false), 'D14'],
  ['un dibujo de la asociación de D14 no llega', /los dibujos cargan donde los datos los piden/, '/img/d14-a-rubrica.svg', NO_ES_DIBUJO, parteUna(['asociacion-simple'], false), 'D14'],
  ['el archivo de la secretaría de D14 no llega', /los dibujos cargan donde los datos los piden/, '/img/d14-archivo.svg', NO_ES_DIBUJO, parteUna(['identificacion'], false), 'D14'],
  ['la sección se cae de la página de D14', /lleva a «Afianza lo aprendido»/, mision('D14').ruta, SIN_SECCION, conPagina(parteAbre), 'D14'],
  ['la tarjeta del personaje de D14 calla que es inventado', /dice que es inventada/, '/js/afianza-datos.js', mision('D14').sinAviso, conPagina(parteAbre), 'D14'],
  ['el panel de D14 deja de sumar lo de Afianza', /suma por tema/, mision('D14').propio, t => cambia(t, '((enPrueba-fallosPrueba)+a.ok)', '(enPrueba-fallosPrueba)'), conPagina(partePanel), 'D14'],
  ['el avance de D14 se guarda en la llave de D08', /al recargar, el avance sigue/, mision('D14').propio, t => cambia(t, "'afianza_d14_v1'", "'afianza_d08_v1'"), conPagina(parteGuardado), 'D14'],
  ['en D14 la tolerancia deja de perdonar una falta en un hueco', /hace lo propio de su tipo|se resuelven solo tocando/, '/js/afianza/tolerancia.js', t => cambia(t, /function maxD\(w\) \{ return [^}]*\}/, 'function maxD(w) { return 0; }'), parteUna(['rellenar-huecos'], false), 'D14'],
  /* ── y en D03, con sus dibujos, su guion y sus dos normas ── */
  ['un dibujo de la memoria de D03 no llega', /los dibujos cargan donde los datos los piden/, '/img/d03-m-revision.svg', NO_ES_DIBUJO, parteUna(['memoria'], false), 'D03'],
  ['un dibujo de la asociación de D03 no llega', /los dibujos cargan donde los datos los piden/, '/img/d03-a-tecnica.svg', NO_ES_DIBUJO, parteUna(['asociacion-simple'], false), 'D03'],
  ['el tablero de las faltas de D03 no llega', /los dibujos cargan donde los datos los piden/, '/img/d03-tablero.svg', NO_ES_DIBUJO, parteUna(['identificacion'], false), 'D03'],
  ['el dibujo de un puzzle de D03 no llega', /el dibujo de los puzzles y el de la exploración llegaron/, '/img/d03-puzzle-permisos.svg', NO_ES_DIBUJO, parteUna(['puzzle-intercambio'], false), 'D03'],
  ['la cartelera de D03 no llega', /el dibujo de los puzzles y el de la exploración llegaron/, '/img/d03-cartelera.svg', NO_ES_DIBUJO, parteUna(['exploracion'], false), 'D03'],
  ['las piezas de un puzzle se quedan sin su trozo de dibujo', /el dibujo de los puzzles y el de la exploración llegaron/, NUCLEO, t => cambia(t, "el.style.backgroundImage = 'url(\"' + url + '\")';", ''), parteUna(['puzzle-doble'], false), 'D03'],
  ['la sección se cae de la página de D03', /lleva a «Afianza lo aprendido»/, mision('D03').ruta, SIN_SECCION, conPagina(parteAbre), 'D03'],
  ['la tarjeta del personaje de D03 calla que es inventado', /dice que es inventada/, '/js/afianza-datos.js', mision('D03').sinAviso, conPagina(parteAbre), 'D03'],
  ['el panel de D03 deja de sumar lo de Afianza', /suma por tema/, mision('D03').propio, t => cambia(t, '((enPrueba-fallosPrueba)+a.ok)', '(enPrueba-fallosPrueba)'), conPagina(partePanel), 'D03'],
  ['el panel de D03 calla qué tema repasar', /qué tema repasar primero/, mision('D03').propio, t => cambia(t, "'Tema para repasar primero: '", "'Repase: '"), conPagina(partePanel), 'D03'],
  ['el avance de D03 se guarda en la llave de D14', /al recargar, el avance sigue/, mision('D03').propio, t => cambia(t, "'afianza_d03_v1'", "'afianza_d14_v1'"), conPagina(parteGuardado), 'D03'],
  ['en D03 la tolerancia deja de perdonar una falta en un hueco', /hace lo propio de su tipo|se resuelven solo tocando/, '/js/afianza/tolerancia.js', t => cambia(t, /function maxD\(w\) \{ return [^}]*\}/, 'function maxD(w) { return 0; }'), parteUna(['rellenar-huecos'], false), 'D03'],
  ['en D03 la respuesta escrita acepta «31» por «30»', /al fallar sale ✗ con el porqué/, '/js/afianza-datos.js', t => cambia(t, '"claves":[["30"],["treinta"]]', '"claves":[["30"],["31"],["treinta"]]'), parteUna(['respuesta-escrita']), 'D03'],
  /* ── y en D04, con sus dibujos, su guion y sus tres normas ── */
  ['un dibujo de la memoria de D04 no llega', /los dibujos cargan donde los datos los piden/, '/img/d04-m-superior.svg', NO_ES_DIBUJO, parteUna(['memoria'], false), 'D04'],
  ['un dibujo de la asociación de D04 no llega', /los dibujos cargan donde los datos los piden/, '/img/d04-a-herradura.svg', NO_ES_DIBUJO, parteUna(['asociacion-simple'], false), 'D04'],
  ['la cartelera de D04 no llega', /los dibujos cargan donde los datos los piden/, '/img/d04-cartelera.svg', NO_ES_DIBUJO, parteUna(['identificacion'], false), 'D04'],
  ['el dibujo de un puzzle de D04 no llega', /el dibujo de los puzzles y el de la exploración llegaron/, '/img/d04-puzzle-gobierno.svg', NO_ES_DIBUJO, parteUna(['puzzle-intercambio'], false), 'D04'],
  ['el dibujo del puzzle de agujero de D04 no llega', /el dibujo de los puzzles y el de la exploración llegaron/, '/img/d04-puzzle-dias.svg', NO_ES_DIBUJO, parteUna(['puzzle-agujero'], false), 'D04'],
  ['la fachada del centro de D04 no llega', /el dibujo de los puzzles y el de la exploración llegaron/, '/img/d04-centro.svg', NO_ES_DIBUJO, parteUna(['exploracion'], false), 'D04'],
  ['la sección se cae de la página de D04', /lleva a «Afianza lo aprendido»/, mision('D04').ruta, SIN_SECCION, conPagina(parteAbre), 'D04'],
  ['la tarjeta del personaje de D04 calla que es inventado', /dice que es inventada/, '/js/afianza-datos.js', mision('D04').sinAviso, conPagina(parteAbre), 'D04'],
  ['el panel de D04 deja de sumar lo de Afianza', /suma por tema/, mision('D04').propio, t => cambia(t, '((enPrueba-fallosPrueba)+a.ok)', '(enPrueba-fallosPrueba)'), conPagina(partePanel), 'D04'],
  ['el panel de D04 calla qué tema repasar', /qué tema repasar primero/, mision('D04').propio, t => cambia(t, "'Tema para repasar primero: '", "'Repase: '"), conPagina(partePanel), 'D04'],
  ['el avance de D04 se guarda en la llave de D09', /al recargar, el avance sigue/, mision('D04').propio, t => cambia(t, "'afianza_d04_v1'", "'afianza_d09_v1'"), conPagina(parteGuardado), 'D04'],
  ['en D04 la tolerancia deja de perdonar una falta en un hueco', /hace lo propio de su tipo|se resuelven solo tocando/, '/js/afianza/tolerancia.js', t => cambia(t, /function maxD\(w\) \{ return [^}]*\}/, 'function maxD(w) { return 0; }'), parteUna(['rellenar-huecos'], false), 'D04'],
  /* La respuesta mala que se teclea en D04 es «son 180» (el año de antes
     de la Ley): el ensayo tiene que aceptar esa, no otra, o la pantalla
     no cambia y nada se pone rojo. */
  ['en D04 la respuesta escrita acepta «180» por «200»', /al fallar sale ✗ con el porqué/, '/js/afianza-datos.js', t => cambia(t, '"claves":[["200"],["doscientos"]]', '"claves":[["200"],["180"],["doscientos"]]'), parteUna(['respuesta-escrita']), 'D04'],
  /* ── y en D13, con sus dibujos, su guion y sus citas por apartado ── */
  ['un dibujo de la memoria de D13 no llega', /los dibujos cargan donde los datos los piden/, '/img/d13-m-pobreza.svg', NO_ES_DIBUJO, parteUna(['memoria'], false), 'D13'],
  ['un dibujo de la asociación de D13 no llega', /los dibujos cargan donde los datos los piden/, '/img/d13-a-media.svg', NO_ES_DIBUJO, parteUna(['asociacion-simple'], false), 'D13'],
  ['la cartelera de D13 no llega', /los dibujos cargan donde los datos los piden/, '/img/d13-cartelera.svg', NO_ES_DIBUJO, parteUna(['identificacion'], false), 'D13'],
  ['el dibujo de un puzzle de D13 no llega', /el dibujo de los puzzles y el de la exploración llegaron/, '/img/d13-puzzle-ejes.svg', NO_ES_DIBUJO, parteUna(['puzzle-intercambio'], false), 'D13'],
  ['el dibujo del puzzle de agujero de D13 no llega', /el dibujo de los puzzles y el de la exploración llegaron/, '/img/d13-puzzle-cnb.svg', NO_ES_DIBUJO, parteUna(['puzzle-agujero'], false), 'D13'],
  ['el esquema de quién hace qué de D13 no llega', /el dibujo de los puzzles y el de la exploración llegaron/, '/img/d13-ejecucion.svg', NO_ES_DIBUJO, parteUna(['exploracion'], false), 'D13'],
  ['la sección se cae de la página de D13', /lleva a «Afianza lo aprendido»/, mision('D13').ruta, SIN_SECCION, conPagina(parteAbre), 'D13'],
  ['la tarjeta del personaje de D13 calla que es inventado', /dice que es inventada/, '/js/afianza-datos.js', mision('D13').sinAviso, conPagina(parteAbre), 'D13'],
  ['el panel de D13 deja de sumar lo de Afianza', /suma por tema/, mision('D13').propio, t => cambia(t, '((enPrueba-fallosPrueba)+a.ok)', '(enPrueba-fallosPrueba)'), conPagina(partePanel), 'D13'],
  ['el panel de D13 calla qué tema repasar', /qué tema repasar primero/, mision('D13').propio, t => cambia(t, "'Tema para repasar primero: '", "'Repase: '"), conPagina(partePanel), 'D13'],
  ['el avance de D13 se guarda en la llave de D04', /al recargar, el avance sigue/, mision('D13').propio, t => cambia(t, "'afianza_d13_v1'", "'afianza_d04_v1'"), conPagina(parteGuardado), 'D13'],
  ['en D13 la tolerancia deja de perdonar una falta en un hueco', /hace lo propio de su tipo|se resuelven solo tocando/, '/js/afianza/tolerancia.js', t => cambia(t, /function maxD\(w\) \{ return [^}]*\}/, 'function maxD(w) { return 0; }'), parteUna(['rellenar-huecos'], false), 'D13'],
  /* La respuesta mala que se teclea en D13 es «de la supervisión de la
     gestión educativa»: trae las dos palabras de una clave, y solo la
     frena el «rechaza» de la primera pregunta. Sin él, pasa. Que la
     segunda acepte «cuatro» por «once» no se puede ensayar aquí: la
     mala solo se teclea en la primera, y la pantalla no cambiaría. Ese
     ensayo va en _dev/verifica-afianza.js, que prueba la tolerancia
     sin navegador. */
  ['en D13 la primera respuesta escrita pierde su «rechaza» y la mala pasa', /al fallar sale ✗ con el porqué/, '/js/afianza-datos.js', t => cambia(t, '"rechaza":["normativa","supervision"]', '"rechaza":[]'), parteUna(['respuesta-escrita']), 'D13'],
  /* ── y en el PEC, con sus dibujos, su guion y sus citas por paso de la guía ── */
  ['un dibujo de la memoria del PEC no llega', /los dibujos cargan donde los datos los piden/, '/img/pec-m-convivencial.svg', NO_ES_DIBUJO, parteUna(['memoria'], false), 'PEC'],
  ['un dibujo de la asociación del PEC no llega', /los dibujos cargan donde los datos los piden/, '/img/pec-a-mision.svg', NO_ES_DIBUJO, parteUna(['asociacion-simple'], false), 'PEC'],
  ['el archivo del documento del PEC no llega', /los dibujos cargan donde los datos los piden/, '/img/pec-archivo.svg', NO_ES_DIBUJO, parteUna(['identificacion'], false), 'PEC'],
  ['el dibujo de un puzzle del PEC no llega', /el dibujo de los puzzles y el de la exploración llegaron/, '/img/pec-puzzle-estrategias.svg', NO_ES_DIBUJO, parteUna(['puzzle-intercambio'], false), 'PEC'],
  ['el dibujo del puzzle de agujero del PEC no llega', /el dibujo de los puzzles y el de la exploración llegaron/, '/img/pec-puzzle-proyectos.svg', NO_ES_DIBUJO, parteUna(['puzzle-agujero'], false), 'PEC'],
  ['la cartelera de la plenaria del PEC no llega', /el dibujo de los puzzles y el de la exploración llegaron/, '/img/pec-plenaria.svg', NO_ES_DIBUJO, parteUna(['exploracion'], false), 'PEC'],
  ['la sección se cae de la página del PEC', /lleva a «Afianza lo aprendido»/, mision('PEC').ruta, SIN_SECCION, conPagina(parteAbre), 'PEC'],
  ['la tarjeta del personaje del PEC calla que es inventado', /dice que es inventada/, '/js/afianza-datos.js', mision('PEC').sinAviso, conPagina(parteAbre), 'PEC'],
  ['el panel del PEC deja de sumar lo de Afianza', /suma por tema/, mision('PEC').propio, t => cambia(t, '((enPrueba-fallosPrueba)+a.ok)', '(enPrueba-fallosPrueba)'), conPagina(partePanel), 'PEC'],
  ['el panel del PEC calla qué tema repasar', /qué tema repasar primero/, mision('PEC').propio, t => cambia(t, "'Tema para repasar primero: '", "'Repase: '"), conPagina(partePanel), 'PEC'],
  ['el avance del PEC se guarda en la llave de D13', /al recargar, el avance sigue/, mision('PEC').propio, t => cambia(t, "'afianza_pec_v1'", "'afianza_d13_v1'"), conPagina(parteGuardado), 'PEC'],
  ['en el PEC la tolerancia deja de perdonar una falta en un hueco', /hace lo propio de su tipo|se resuelven solo tocando/, '/js/afianza/tolerancia.js', t => cambia(t, /function maxD\(w\) \{ return [^}]*\}/, 'function maxD(w) { return 0; }'), parteUna(['rellenar-huecos'], false), 'PEC'],
  /* Estos dos solo se ven por las malas de más del PEC (`tambien`): la
     mala de siempre, «5 a 10 años», se teclea en la primera pregunta y
     sale mal con «rechaza» o sin él, porque le falta el «3». En la
     tercera se teclea «5», y en la primera, además, «de 3 a 5 o de 5 a
     10 años», que trae las dos claves y solo la frena el «rechaza». */
  ['en el PEC la tercera respuesta escrita acepta «5» por «3»', /al fallar sale ✗ con el porqué/, '/js/afianza-datos.js', t => cambia(cambia(t, '"rechaza":["5","cinco","6","seis","7","siete"]', '"rechaza":["6","seis","7","siete"]'), '"claves":[["3"],["tres"]]', '"claves":[["3"],["tres"],["5"]]'), parteUna(['respuesta-escrita']), 'PEC'],
  ['en el PEC la primera respuesta escrita pierde su «rechaza» y pasa una que nombra «10»', /al fallar sale ✗ con el porqué/, '/js/afianza-datos.js', t => cambia(t, '"rechaza":["10","diez"]', '"rechaza":[]'), parteUna(['respuesta-escrita']), 'PEC']
];

/* ══════════════════════════════════════════════════════════════
   Las partes. La sonda entera (cuando eran cinco misiones y 75
   ensayos) llegó a tardar más de los 15 minutos que corre-sondas le
   deja a cada sonda, y en GitHub la cortaron en el ensayo 73. Por eso se corre
   en partes: cada archivo de _dev/ que se llama
   verifica-afianza-navegador-<parte>.js corre UNA de esta tabla, y
   corre-sondas los descubre solos, como a cualquier sonda.

   · Un recorrido abre sus misiones en el teléfono y en la tableta
     y hace las partes 1 a 10 de la cabecera.
   · Unos ensayos rompen las reglas de sus misiones; los que no
     dicen misión son del motor y se corren en la primera de la
     tabla MISIONES (D01).

   Lo medido en diciembre de 2026, con GitHub más o menos igual de
   rápido: cada misión cuesta unos 95 segundos de recorrido y cada
   ensayo unos 6, así que hoy, con seis misiones, las cuatro partes
   andan entre cuatro y cinco minutos y pico.
   Con una misión nueva se le da su recorrido y sus ensayos a la
   parte que tenga menos (así entró D04: su recorrido con D01 y D03,
   sus ensayos con D01 y D14), o se abre otra con su archivo (así
   entraron D13, en «mixta-1», y el PEC, en «mixta-2»: cada una recorre
   y ensaya una sola misión);
   ninguna debe pasar de la mitad de los 15 minutos. Cada parte dice
   al final cuánto tardó.

   ⚠️ NADA SE QUEDA FUERA. Antes de correr, cada parte revisa la
   tabla entera: que cada misión de MISIONES tenga su recorrido y
   sus ensayos en una parte y en una sola, que cada parte tenga su
   archivo en _dev/ y que cada archivo nombre una parte que existe.
   Si no, sale en rojo diciendo qué falta, y eso pasa en TODAS las
   partes, no solo en la que se olvidó.
   ══════════════════════════════════════════════════════════════ */
const PARTES = {
  'recorrido-1': { recorre: ['D01', 'D03', 'D04'] },
  'recorrido-2': { recorre: ['D08', 'D09', 'D14'] },
  /* D01 lleva, además de los suyos, los del motor (28 en total). */
  'ensayos-1':   { ensaya: ['D01', 'D14', 'D04'] },
  'ensayos-2':   { ensaya: ['D03', 'D08', 'D09'] },
  /* D13 no cabía en ninguna de las cuatro sin dejarla al borde de la
     mitad de los 15 minutos: lleva su recorrido y sus ensayos en una
     parte suya. */
  'mixta-1':     { recorre: ['D13'], ensaya: ['D13'] },
  /* Y el PEC, igual: la sexta parte, con su recorrido y sus ensayos. */
  'mixta-2':     { recorre: ['PEC'], ensaya: ['PEC'] }
};
/* La misión de un ensayo: la que dice en su sexto lugar o, si no
   dice ninguna, la primera de la tabla. */
const idDe = e => e[5] || MISIONES[0].id;

/* Revisa una tabla de partes contra los archivos que hay en _dev/. Se
   le pasan las dos cosas para poder ensayarla con una tabla rota sin
   tocar la de verdad. */
const DEV = require('path').join(__dirname, '..');
const archivosDePartes = () => require('fs').readdirSync(DEV).filter(f => /^verifica-afianza-navegador-.+\.js$/.test(f)).map(f => f.slice('verifica-afianza-navegador-'.length, -3));
function revisaPartes(PARTES, archivos, viejo) {
  const mal = [];
  const ids = MISIONES.map(m => m.id);
  ['recorre', 'ensaya'].forEach(que => {
    const de = {};
    Object.keys(PARTES).forEach(p => (PARTES[p][que] || []).forEach(id => {
      if (ids.indexOf(id) < 0) mal.push('la parte «' + p + '» nombra ' + id + ', que no está en MISIONES');
      (de[id] = de[id] || []).push(p);
    }));
    ids.forEach(id => {
      const [quien, va] = que === 'recorre' ? ['el recorrido', 'está'] : ['los ensayos', 'están'];
      if (!de[id]) mal.push(quien + ' de ' + id + ' no ' + va + ' en ninguna parte');
      else if (de[id].length > 1) mal.push(quien + ' de ' + id + ' ' + va + ' en dos partes: ' + de[id].join(' y '));
    });
  });
  ENSAYOS.forEach(e => { if (ids.indexOf(idDe(e)) < 0) mal.push('el ensayo «' + e[0] + '» es de ' + idDe(e) + ', que no está en MISIONES'); });
  Object.keys(PARTES).forEach(p => { if (archivos.indexOf(p) < 0) mal.push('la parte «' + p + '» no tiene su archivo _dev/verifica-afianza-navegador-' + p + '.js'); });
  archivos.forEach(a => { if (!PARTES[a]) mal.push('_dev/verifica-afianza-navegador-' + a + '.js nombra una parte que no está en la tabla'); });
  if (viejo) mal.push('volvió _dev/verifica-afianza-navegador.js entero: la sonda se corre en partes');
  return mal;
}
/* Y su ensayo: con la tabla rota en memoria, la revisión tiene que
   decir qué falta. Es barato (no abre el navegador) y va en cada parte. */
function ensayaPartes() {
  const copia = () => JSON.parse(JSON.stringify(PARTES)), archivos = Object.keys(PARTES), ciegos = [];
  const ultima = MISIONES[MISIONES.length - 1].id;
  const casos = [
    ['una misión se queda sin ensayos', () => { const p = copia(); Object.keys(p).forEach(k => { if (p[k].ensaya) p[k].ensaya = p[k].ensaya.filter(id => id !== ultima); }); return [p, archivos, false]; }, /no están en ninguna parte/],
    ['una misión se queda sin recorrido', () => { const p = copia(); Object.keys(p).forEach(k => { if (p[k].recorre) p[k].recorre = p[k].recorre.filter(id => id !== ultima); }); return [p, archivos, false]; }, /no está en ninguna parte/],
    ['una misión se recorre en dos partes', () => { const p = copia(); Object.keys(p).filter(k => p[k].recorre).forEach(k => { if (p[k].recorre.indexOf(ultima) < 0) p[k].recorre.push(ultima); }); return [p, archivos, false]; }, /en dos partes/],
    ['una parte se queda sin su archivo', () => [copia(), archivos.slice(1), false], /no tiene su archivo/],
    ['sobra un archivo que no es de ninguna parte', () => [copia(), archivos.concat('de-mas'), false], /nombra una parte que no está en la tabla/],
    ['vuelve la sonda entera', () => [copia(), archivos, true], /volvió _dev\/verifica-afianza-navegador\.js entero/]
  ];
  casos.forEach(([que, rompe, debe]) => { const mal = revisaPartes.apply(null, rompe()); if (!mal.some(m => debe.test(m))) ciegos.push(que); });
  return { cuantos: casos.length, ciegos };
}

/* «D01, D03 y D08»: una lista dicha de corrido. */
const deCorrido = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1] : l.join('');
const segundos = t0 => Math.round((Date.now() - t0) / 1000) + ' s';

/* ── el recorrido de unas misiones ───────────────────────────── */
async function recorrer(nav, L, ids) {
  const paso = async (titulo, hacer) => {
    const desde = L.filas.length;
    console.log('\n── ' + titulo + ' ──');
    try { await hacer(); } catch (e) { L.ok(false, 'esta parte no pudo terminar', String(e && e.message || e).split('\n')[0]); }
    L.filas.slice(desde).forEach(f => console.log((f.aviso ? '  ⚠ ' : f.bien ? '  ✓ ' : '  ✘ ') + f.txt + (f.extra !== undefined && (!f.bien || typeof f.extra === 'number') ? '  → ' + JSON.stringify(f.extra) : '')));
  };

  for (const m of MISIONES.filter(x => ids.indexOf(x.id) >= 0)) {
    const t0 = Date.now();
    Mi = m;
    console.log('\n════════ AFIANZA LO APRENDIDO · ' + m.id + ' · navegador ════════');
    const errores = [];
    const contexto = await nav.newContext(TELEFONO);
    const page = await abreMision(contexto, errores);
    await paso(m.id + ' · 1 · La sección está al final de la misión', () => parteAbre(page, L));
    await paso(m.id + ' · 2 a 7 y 10 · Las 16 actividades en el teléfono, con un fallo a propósito en cada una', () => parteTodas(page, L, true, 'teléfono'));
    await contexto.close();
    const tableta = await nav.newContext(TABLETA);
    const grande = await abreMision(tableta, errores);
    await paso(m.id + ' · 2 a 7 y 10 · Las 16 actividades en la tableta, limpias', async () => {
      await parteTodas(grande, L, false, 'tableta');
      await abreActividad(grande, (await datos(grande)).acts.find(a => a.tipo === 'puzzle-doble'));
      const lado = await grande.evaluate(() => { const c = [...document.querySelectorAll('#s-afianza .af-cuadro')].map(x => x.getBoundingClientRect()); const ay = document.querySelector('#s-afianza .af-solo-angosto'); return { juntos: c.length === 2 && Math.abs(c[0].top - c[1].top) < 2 && c[0].right <= c[1].left, ayuda: !!ay && ay.offsetParent !== null }; });
      L.ok(lado.juntos && !lado.ayuda, 'en la tableta los dos cuadros del puzzle doble van lado a lado, como dice el enunciado', lado);
    });
    await tableta.close();
    await paso(m.id + ' · 6 y 7 · Lo que se guarda y lo que se paga', async () => { const c = await nav.newContext(TELEFONO); const p = await abreMision(c, errores); await parteGuardado(p, L); await c.close(); });
    await paso(m.id + ' · 8 · El panel de «qué falta para el 100 %»', async () => { const c = await nav.newContext(TELEFONO); const p = await abreMision(c, errores); await partePanel(p, L); await c.close(); });
    /* El teclado, el movimiento y el modo oscuro son del motor y de su
       hoja: con mirarlos en la primera misión basta. */
    if (m === MISIONES[0]) await paso(m.id + ' · 9 · Teclado, movimiento reducido y modo oscuro', async () => { const c = await nav.newContext(TELEFONO); const p = await abreMision(c, errores); await parteTeclado(p, L); await c.close(); await parteQuieto(nav, L); });
    L.ok(!errores.length, 'en todo el recorrido de ' + m.id + ' no hubo errores de guion ni archivos que no llegaran', errores.slice(0, 6));
    console.log((errores.length ? '  ✘ ' : '  ✓ ') + 'en todo el recorrido de ' + m.id + ' no hubo errores de guion ni archivos que no llegaran' + (errores.length ? '  → ' + JSON.stringify(errores.slice(0, 6)) : ''));
    console.log('  · el recorrido de ' + m.id + ' tardó ' + segundos(t0));
  }
  return L.filas.filter(f => !f.bien).length;
}

/* ── los ensayos de unas misiones ────────────────────────────── */
/* Cada ensayo intercepta un archivo, le rompe una regla y vuelve a
   correr la parte que la vigila, en un navegador limpio. Devuelve
   cuántas reglas no se pusieron rojas. */
async function ensayar(nav, ids) {
  const t0 = Date.now();
  const lista = ENSAYOS.filter(e => ids.indexOf(idDe(e)) >= 0);
  console.log('\n── Ensayo: cada regla, rota de verdad en el navegador (' + lista.length + ' de ' + ENSAYOS.length + ', de ' + deCorrido(ids) + ') ──');
  let ciegos = 0;
  for (const [que, debe, archivo, rompe, parte, id] of lista) {
    Mi = id ? mision(id) : MISIONES[0];
    const E = libreta();
    let nota = '';
    const roto = Object.create(nav);
    roto.newContext = async o => {
      const c = await nav.newContext(o);
      await c.route(u => u.pathname.endsWith(archivo), async ruta => {
        /* Un dibujo roto no se queda en la caché: la página lo vuelve a
           pedir cada vez que lo pinta, y la última petición puede quedar
           a medias cuando el ensayo ya terminó y cerró su contexto. Ahí
           no hay a quién contestarle, y no es un fallo de la sonda. */
        try {
          const r = await ruta.fetch();
          let cuerpo = await r.text();
          try { cuerpo = rompe(cuerpo); } catch (e) { nota = e.message; }
          await ruta.fulfill({ response: r, body: cuerpo });
        } catch (e) { if (!/disposed|closed/i.test(String(e && e.message))) throw e; }
      });
      return c;
    };
    const abiertos = nav.contexts().length;
    try { await parte(roto, E); } catch (e) { nota = nota || 'la corrida reventó: ' + String(e && e.message || e).split('\n')[0]; }
    for (const c of nav.contexts().slice(abiertos)) await c.close().catch(() => {});
    const rojas = E.filas.filter(f => !f.bien);
    const vio = !/no encontró qué romper/.test(nota) && rojas.some(f => debe.test(f.txt));
    if (!vio) ciegos++;
    console.log((vio ? '  ✓ ' : '  ✘ ') + 'se pone roja si ' + que + (vio ? '' : '  → ' + (nota || 'salieron rojas: ' + JSON.stringify(rojas.map(f => f.txt)))));
  }
  console.log('  · los ' + lista.length + ' ensayos tardaron ' + segundos(t0));
  return { ciegos, cuantos: lista.length };
}

/* ── a correr una parte ──────────────────────────────────────── */
function correr(nombre, abrir) {
  (async () => {
    const t0 = Date.now();
    const parte = PARTES[nombre];
    const mal = revisaPartes(PARTES, archivosDePartes(), require('fs').existsSync(require('path').join(DEV, 'verifica-afianza-navegador.js')));
    if (!parte) mal.push('no hay ninguna parte que se llame «' + nombre + '»');
    const ensayo = ensayaPartes();
    console.log('\n════════ AFIANZA LO APRENDIDO · navegador · parte «' + nombre + '» ════════');
    console.log((mal.length ? '  ✘ ' : '  ✓ ') + 'cada misión de ' + NOMBRES + ' tiene su recorrido y sus ensayos en una parte y en una sola, y cada parte tiene su archivo' + (mal.length ? '  → ' + JSON.stringify(mal) : ''));
    console.log((ensayo.ciegos.length ? '  ✘ ' : '  ✓ ') + 'y esa revisión se pone roja en sus ' + ensayo.cuantos + ' ensayos (una misión sin recorrido o sin ensayos, una misión en dos partes, una parte sin archivo, un archivo de más y la sonda entera de vuelta)' + (ensayo.ciegos.length ? '  → no se puso roja si ' + ensayo.ciegos.join('; ') : ''));
    if (mal.length || ensayo.ciegos.length) { console.log('\n❌ La tabla de partes no cuadra: así, algo se quedaría sin revisar.\n'); process.exit(1); }

    const nav = await abrir();
    const L = libreta();
    const recorre = parte.recorre || [], ensaya = parte.ensaya || [];
    const fallos = recorre.length ? await recorrer(nav, L, recorre) : 0;
    const { ciegos, cuantos } = ensaya.length ? await ensayar(nav, ensaya) : { ciegos: 0, cuantos: 0 };
    await nav.close();
    console.log('\n· la parte «' + nombre + '» tardó ' + segundos(t0) + ' (corre-sondas corta a los 15 minutos)');

    if (fallos || ciegos) {
      console.log('\n❌ ' + (fallos ? fallos + ' fallo(s) en la sección' : '') + (fallos && ciegos ? ' y ' : '') + (ciegos ? ciegos + ' regla(s) que no se ponen rojas cuando deben' : '') + '.\n');
      process.exit(1);
    }
    const dicho = [];
    if (recorre.length) dicho.push('en ' + deCorrido(recorre) + ' las 16 actividades se resuelven con el dedo, dicen el porqué al fallar y al acertar, no enseñan nota, guardan el avance, pagan una sola vez y sus dibujos cargan');
    if (ensaya.length) dicho.push('los ' + cuantos + ' ensayos de ' + deCorrido(ensaya) + ' se ponen rojos cuando se rompe su regla');
    const avisados = L.filas.filter(f => f.aviso);
    console.log('\n✅ TODO EN VERDE: ' + dicho.join('; y ') + '.' + (avisados.length ? '' : '\n'));
    if (avisados.length) console.log('\n⚠ Visto y sin corregir, porque es del motor y no de la misión:\n' + avisados.map(f => '  · ' + f.txt).join('\n') + '\n');
  })().catch(e => { console.error('\n✘ La sonda reventó: ' + (e && e.stack || e)); process.exit(1); });
}

module.exports = { correr, PARTES, MISIONES, ENSAYOS };
