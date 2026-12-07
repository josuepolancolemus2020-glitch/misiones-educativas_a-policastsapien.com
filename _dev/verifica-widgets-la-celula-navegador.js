#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Los widgets ilustrados de La Célula, en la misión
   ------------------------------------------------------------
   Se abre La Célula, se va a Widgets y se juega como un alumno, con
   toques de verdad (estrella-ganada.js no paga nada antes del primer
   toque):

     1. se ven «Sigue el camino», «Arma la célula» y «¿Animal o
        vegetal?», y no las tres viejas; sin la fila de mielina;
     2. «Sigue el camino»: las cuatro rutas pagan 4 cada una con
        route_0..3; un botón equivocado da pista y no paga;
     3. «Arma la célula»: cada organelo bien puesto al primer intento
        paga 3 con neuro_i; el que falló primero no paga en esa vuelta
        y sí en la siguiente; también se coloca con el teclado;
     4. «¿Animal o vegetal?»: igual, con enfer_i, y al acertar se marca
        en el dibujo dónde está (✓) y dónde no (✗);
     5. al recargar sigue todo y repetir no vuelve a pagar;
     6. quien ya ganó ítems con las tarjetas viejas no los cobra otra vez;
     7. sin motor, vuelven las tres viejas con su contenido;
     8. sin errores en la consola, a 360 y 800 px, claro y oscuro.

   Con CAPTURAS=<carpeta> guarda una foto de cada tarjeta, tamaño y tema.

   Uso:  node _dev/servidor-estatico.js   (en otra terminal)
         node _dev/verifica-widgets-la-celula-navegador.js
   ============================================================ */
'use strict';

const path = require('path');
const { abrir, SIN_SW } = require('./lib-navegador');

const BASE = process.env.METAS_BASE || 'http://localhost:8123';
const RUTA = '/misiones/2y3ciclo-la-celula/la-celula.html';
const CAPTURAS = process.env.CAPTURAS || '';
const SAVE_KEY = 'la_celula_v1';
const TARJETAS = [['caminoCard', 'ordenaCard'], ['armaCard', 'emparejaCard'], ['dondeCard', 'situacionCard']];

let fallos = 0;
const ok = (nombre, cond, extra) => {
  console.log((cond ? '  ✔ ' : '  ✘ ') + nombre + (cond || extra === undefined ? '' : ' → ' + JSON.stringify(extra)));
  if (!cond) fallos++;
};

async function abrirMision(nav, op) {
  op = op || {};
  const ctx = await nav.newContext(Object.assign({}, SIN_SW, {
    viewport: { width: op.ancho || 360, height: 800 },
    colorScheme: op.oscuro ? 'dark' : 'light',
    reducedMotion: 'reduce'
  }));
  if (op.antes) await ctx.addInitScript(op.antes);
  if (op.sinMotor) await ctx.route('**/js/motor-interactivo.js*', r => r.abort());
  const page = await ctx.newPage();
  const errores = [];
  page.on('pageerror', e => errores.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
  await page.goto(BASE + RUTA, { waitUntil: 'load' });
  await entrar(page);
  return { ctx, page, errores };
}

/* El aviso de «¡Hola, explorador!» tapa la pantalla la primera vez. */
async function entrar(page) {
  await page.evaluate(() => { const a = document.getElementById('metasIdModal'); if (a) a.remove(); });
  await page.click('[data-s="s-widgets"]');
  await page.waitForTimeout(300);
}

const estado = page => page.evaluate(k => ({
  xp, marcada: document.querySelector('[data-s="s-widgets"]').classList.contains('done'),
  wgt: [...xpTracker.wgt].sort(),
  guardado: (JSON.parse(localStorage.getItem(k)) || {}).doneSections || []
}), SAVE_KEY);
const exacto = t => new RegExp('^' + t.replace(/[()?¿.+*[\]]/g, '\\$&') + '$');

/* ── «Sigue el camino» ── */
async function jugarRuta(page, conError) {
  await page.waitForSelector('#caminoCard .mi-chip');
  const r = await page.evaluate(() => {
    const t = document.querySelector('#caminoCard .mi-ruta').textContent;
    const n = Number((t.match(/Camino (\d+)/) || [])[1]) - 1;
    return { n, pasos: routeSets[n].steps };
  });
  if (conError) {
    const xp0 = await page.evaluate(() => xp);
    await page.locator('#caminoCard .mi-chip').filter({ hasText: exacto(r.pasos[1]) }).click();
    const pista = await page.textContent('#caminoCard .mi-pista');
    ok('«Sigue el camino»: un botón equivocado da pista y no paga', /✗/.test(pista) && (await page.evaluate(() => xp)) === xp0, pista);
  }
  for (const paso of r.pasos) {
    await page.locator('#caminoCard .mi-chip').filter({ hasText: exacto(paso) }).click();
    await page.waitForTimeout(60);
  }
  await page.waitForSelector('#caminoCard .mi-fin:not([hidden])', { timeout: 8000 });
  return r.n;
}
const siguienteRuta = page => page.click('#caminoCard .mi-fin .mi-btn:not(.mi-btn-sec)');

/* ── «Arma la célula» ── `falla` es el índice del organelo que primero
   se pone en un lugar equivocado. */
async function armar(page, falla) {
  const nombres = await page.evaluate(() => neuroPairs.map(d => d.trans));
  for (let i = 0; i < nombres.length; i++) {
    await page.locator('#armaCard .mi-chip').filter({ hasText: exacto(nombres[i]) }).click();
    if (i === falla) {
      await page.click(`#armaCard .wc-lugar[data-i="${(i + 1) % nombres.length}"] .wc-hueco`, { force: true });
      const pista = await page.textContent('#armaCard .wc-pista');
      ok('«Arma la célula»: un lugar equivocado da pista', /✗/.test(pista), pista);
    }
    if (i === nombres.length - 1) {
      /* El último se coloca con el teclado, como lo haría quien no usa el dedo. */
      await page.focus(`#armaCard .wc-lugar[data-i="${i}"]`);
      await page.keyboard.press('Enter');
    } else await page.click(`#armaCard .wc-lugar[data-i="${i}"] .wc-hueco`, { force: true });
  }
  await page.waitForSelector('#armaCard .mi-fin:not([hidden])');
}

/* ── «¿Animal o vegetal?» ── */
async function responderTodo(page, falla) {
  const items = await page.evaluate(() => enfermedadData.map(d => ({ r: d.characteristic, o: d.opts })));
  for (let i = 0; i < items.length; i++) {
    if (i === falla) {
      const mala = items[i].o.find(o => o !== items[i].r);
      await page.locator('#dondeCard .wc-opciones button').filter({ hasText: exacto(mala) }).click();
      const pista = await page.textContent('#dondeCard .wc-pista');
      ok('«¿Animal o vegetal?»: una respuesta equivocada da pista y queda tachada',
        /✗/.test(pista) && await page.locator('#dondeCard .wc-opciones button.mal').count() === 1, pista);
    }
    await page.locator('#dondeCard .wc-opciones button').filter({ hasText: exacto(items[i].r) }).click();
    if (i === 0) {
      const v = await page.evaluate(() => ({
        ver: document.querySelector('#dondeCard .wc-svg').classList.contains('wc-ver'),
        textos: [...document.querySelectorAll('#dondeCard .wc-veredicto')].map(t => t.textContent)
      }));
      ok('al acertar, el dibujo dice con ✓ y ✗ qué célula la tiene', v.ver && v.textos.length === 2 && v.textos.every(t => /^[✓✗] /.test(t)), v);
    }
    await page.click('#dondeCard .mi-fin .mi-btn');
  }
}

(async () => {
  const nav = await abrir();

  console.log('\n🧩 De cero');
  let { ctx, page, errores } = await abrirMision(nav);
  const vis = await page.evaluate(T => T.map(([n, v]) => ({ n, nueva: !document.getElementById(n).hidden, vieja: !document.getElementById(v).hidden })), TARJETAS);
  ok('se ven las tres tarjetas nuevas y no las viejas', vis.every(x => x.nueva && !x.vieja), vis);
  const segs = await page.evaluate(() => [...document.querySelectorAll('#caminoCard .mi-seg button')].map(b => b.textContent));
  ok('«Sigue el camino» no trae la fila de mielina y sí la de velocidad', !segs.some(t => /mielina/.test(t)) && segs.some(t => /Rápido/.test(t)), segs);
  const e0 = await estado(page);
  ok('empieza sin XP de Widgets', e0.wgt.length === 0 && !e0.marcada, e0);

  let n = await jugarRuta(page, true);
  const e1 = await estado(page);
  ok('la ruta 1 paga 4 XP y marca la pestaña', n === 0 && e1.xp === e0.xp + 4 && e1.marcada && e1.guardado.includes('s-widgets'), e1);
  ok('dice «¡Camino completo! +4 XP»', (await page.textContent('#caminoCard .mi-paso')).trim() === '¡Camino completo! +4 XP');
  for (let k = 0; k < 3; k++) { await siguienteRuta(page); await jugarRuta(page); }
  const e2 = await estado(page);
  ok('las cuatro rutas suben 16 XP, con route_0..3', e2.xp === e0.xp + 16 && ['route_0', 'route_1', 'route_2', 'route_3'].every(k => e2.wgt.includes(k)), e2);

  await armar(page, 0);
  const e3 = await estado(page);
  ok('«Arma la célula»: 4 organelos al primer intento pagan 12; el que falló, no', e3.xp === e2.xp + 12 && !e3.wgt.includes('neuro_0') && [1, 2, 3, 4].every(i => e3.wgt.includes('neuro_' + i)), e3.wgt);
  ok('dice «¡Célula completa!»', (await page.textContent('#armaCard .wc-paso')).trim() === '¡Célula completa!');
  await page.click('#armaCard .mi-fin .mi-btn');
  await armar(page, -1);
  const e4 = await estado(page);
  ok('«Armar otra vez»: el que faltaba paga 3 y los demás no repiten', e4.xp === e3.xp + 3 && e4.wgt.includes('neuro_0'), { antes: e3.xp, despues: e4.xp });

  await responderTodo(page, 0);
  const e5 = await estado(page);
  ok('«¿Animal o vegetal?»: 5 al primer intento pagan 15; el que falló, no', e5.xp === e4.xp + 15 && !e5.wgt.includes('enfer_0') && [1, 2, 3, 4, 5].every(i => e5.wgt.includes('enfer_' + i)), e5.wgt);
  await responderTodo(page, -1);
  const e6 = await estado(page);
  ok('la segunda vuelta paga solo el que faltaba', e6.xp === e5.xp + 3 && e6.wgt.includes('enfer_0'), { antes: e5.xp, despues: e6.xp });
  ok('sin errores en la consola', !errores.length, errores);

  console.log('\n🔄 Recargar no paga otra vez');
  await page.reload({ waitUntil: 'load' });
  await entrar(page);
  const r0 = await estado(page);
  ok('al recargar siguen el XP, las llaves y la pestaña', r0.xp === e6.xp && r0.marcada && r0.wgt.length === e6.wgt.length, r0);
  await jugarRuta(page); await armar(page, -1); await responderTodo(page, -1);
  const r1 = await estado(page);
  ok('repetir las tres tarjetas no paga', r1.xp === r0.xp, { antes: r0.xp, despues: r1.xp });
  ok('y no promete XP', (await page.textContent('#caminoCard .mi-paso')).trim() === '¡Camino completo!');
  ok('sin errores en la consola', !errores.length, errores);
  await ctx.close();

  console.log('\n🧒 El alumno que ya había ganado con las tarjetas viejas');
  ({ ctx, page, errores } = await abrirMision(nav, {
    antes: `if (!sessionStorage.getItem('sembrado')) {
      sessionStorage.setItem('sembrado', '1');
      localStorage.setItem('${SAVE_KEY}', JSON.stringify({ doneSections: ['s-widgets'], unlockedAch: ['widgets_master'], xp: 30 }));
      localStorage.setItem('${SAVE_KEY}_xpt', JSON.stringify({ wgt: ['route_0', 'neuro_0', 'neuro_1', 'enfer_0'] }));
    }`
  }));
  const a0 = await estado(page);
  ok('trae sus 30 XP y sus llaves', a0.xp === 30 && ['route_0', 'neuro_0', 'neuro_1', 'enfer_0'].every(k => a0.wgt.includes(k)), a0);
  await jugarRuta(page);
  ok('la ruta 1 no se cobra dos veces', (await estado(page)).xp === 30);
  await armar(page, -1);
  ok('«Arma la célula» paga solo los 3 organelos que no tenía (9)', (await estado(page)).xp === 39);
  await responderTodo(page, -1);
  ok('«¿Animal o vegetal?» paga solo los 5 que no tenía (15)', (await estado(page)).xp === 54);
  ok('sin errores en la consola', !errores.length, errores);
  await ctx.close();

  console.log('\n🛟 Sin motor, vuelven las tres viejas');
  ({ ctx, page, errores } = await abrirMision(nav, { sinMotor: true }));
  const f = await page.evaluate(T => ({
    tarjetas: T.map(([n, v]) => ({ n, nueva: !document.getElementById(n).hidden, vieja: !document.getElementById(v).hidden })),
    pasos: document.querySelectorAll('#routeList .sort-item').length,
    empareja: document.querySelectorAll('#neuroOpts button').length,
    situacion: document.querySelectorAll('#enferOpts button').length
  }), TARJETAS);
  ok('las viejas se ven con su contenido y las nuevas no', f.tarjetas.every(x => !x.nueva && x.vieja) && f.pasos === 5 && f.empareja === 4 && f.situacion === 4, f);
  await ctx.close();

  console.log('\n📱 Tamaños y temas');
  for (const ancho of [360, 800]) for (const oscuro of [false, true]) {
    ({ ctx, page, errores } = await abrirMision(nav, { ancho, oscuro }));
    const pasos = await page.evaluate(() => routeSets[0].steps);
    for (const p of pasos.slice(0, 3)) await page.locator('#caminoCard .mi-chip').filter({ hasText: exacto(p) }).click();
    await page.locator('#armaCard .mi-chip').first().click();
    const m = await page.evaluate(() => {
      const ids = ['caminoCard', 'armaCard', 'dondeCard'];
      const chicos = [], fuera = [];
      ids.forEach(id => {
        const c = document.getElementById(id), r = c.getBoundingClientRect();
        c.querySelectorAll('button').forEach(b => { if (b.offsetParent && b.getBoundingClientRect().height < 44) chicos.push(id + ': ' + b.textContent); });
        /* Lo que se dibuja dentro del SVG no se sale del recuadro. */
        c.querySelectorAll('svg text').forEach(t => { const q = t.getBoundingClientRect(); if (q.width && (q.left < r.left - 1 || q.right > r.right + 1)) fuera.push(id + ': ' + t.textContent); });
        c.querySelectorAll('.wc-lugar').forEach(g => { const q = g.getBoundingClientRect(); if (q.height < 44) chicos.push(id + ': lugar ' + g.getAttribute('data-i')); });
      });
      return { desborda: document.documentElement.scrollWidth > innerWidth, chicos, fuera };
    });
    const nombre = `${ancho}px ${oscuro ? 'oscuro' : 'claro'}`;
    ok(nombre + ': no se sale de la pantalla y todo lo que se toca mide 44 px', !m.desborda && !m.chicos.length && !m.fuera.length, m);
    ok(nombre + ': sin errores en la consola', !errores.length, errores);
    if (CAPTURAS) for (const id of ['caminoCard', 'armaCard', 'dondeCard']) {
      const caja = await page.evaluate(id => { scrollTo(0, 0); const r = document.getElementById(id).getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height }; }, id);
      await page.screenshot({ fullPage: true, clip: caja, path: path.join(CAPTURAS, `celula-${id}-${ancho}-${oscuro ? 'oscuro' : 'claro'}.png`) });
    }
    await ctx.close();
  }

  await nav.close();
  console.log(fallos ? `\n✘ ${fallos} fallo(s).\n` : '\n✅ Los widgets de La Célula funcionan en la misión.\n');
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
