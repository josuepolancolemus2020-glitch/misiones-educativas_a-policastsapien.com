#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · «Manda el mensaje» en la misión de verdad
   ------------------------------------------------------------
   Se abre El Sistema Nervioso, se va a Widgets y se juega como un
   alumno, con toques de verdad (estrella-ganada.js no paga nada antes
   del primer toque):

     1. la tarjeta nueva se ve y Ordena no;
     2. un botón equivocado no paga y da pista;
     3. las tres rutas completas suben 12 XP (4 cada una) y marcan la
        pestaña de Widgets;
     4. al recargar, el XP y la pestaña siguen y repetir una ruta no
        vuelve a pagar;
     5. el alumno que ya había ganado la ruta 1 con Ordena no la cobra
        otra vez, y la ruta 2 sí;
     6. sin motor (archivo que no llega), vuelve Ordena;
     7. sin errores en la consola, a 360 y 800 px, claro y oscuro.

   Con CAPTURAS=<carpeta> guarda una foto de cada tamaño y tema.

   Uso:  node _dev/servidor-estatico.js   (en otra terminal)
         node _dev/verifica-motor-interactivo-navegador.js
   ============================================================ */
'use strict';

const path = require('path');
const { abrir, SIN_SW } = require('./lib-navegador');

const BASE = process.env.METAS_BASE || 'http://localhost:8123';
const RUTA = '/misiones/2y3ciclo-sistema-nervioso/sistema-nervioso.html';
const CAPTURAS = process.env.CAPTURAS || '';
const SAVE_KEY = 'sistema_nervioso_v1';

let fallos = 0;
const ok = (nombre, cond, extra) => {
  console.log((cond ? '  ✔ ' : '  ✘ ') + nombre + (cond || extra === undefined ? '' : ' → ' + JSON.stringify(extra)));
  if (!cond) fallos++;
};

async function abrirMision(nav, op) {
  op = op || {};
  const ctx = await nav.newContext(Object.assign({}, SIN_SW, {
    viewport: { width: op.ancho || 360, height: 800 },
    colorScheme: op.oscuro ? 'dark' : 'light'
  }));
  if (op.antes) await ctx.addInitScript(op.antes);
  if (op.sinMotor) await ctx.route('**/js/motor-interactivo.js*', r => r.abort());
  const page = await ctx.newPage();
  const errores = [];
  page.on('pageerror', e => errores.push(String(e)));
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

/* Juega una ruta entera tocando los botones en orden. */
async function jugarRuta(page, conError) {
  await page.waitForSelector('#mensajeCard .mi-chip');
  const r = await page.evaluate(() => {
    const t = document.querySelector('#mensajeCard .mi-ruta').textContent;
    const n = Number((t.match(/Ruta (\d+)/) || [])[1]) - 1;
    return { n, pasos: routeSets[n].steps };
  });
  if (conError) {
    const xp0 = await page.evaluate(() => xp);
    await page.locator('#mensajeCard .mi-chip', { hasText: r.pasos[1] }).first().click();
    const pista = await page.textContent('#mensajeCard .mi-pista');
    ok('un botón equivocado da pista y no paga', /✗/.test(pista) && (await page.evaluate(() => xp)) === xp0, pista);
  }
  for (const paso of r.pasos) {
    const chip = page.locator('#mensajeCard .mi-chip').filter({ hasText: new RegExp('^' + paso.replace(/[()]/g, '\\$&') + '$') });
    await chip.click();
    await page.waitForFunction(() => {
      const e = document.querySelector('#mensajeCard'); return e && !/Mira/.test(e.querySelector('.mi-paso').textContent);
    });
    /* Cada acierto manda el pulso; se espera a que llegue. */
    await page.waitForTimeout(80);
  }
  await page.waitForSelector('#mensajeCard .mi-fin:not([hidden])', { timeout: 8000 });
  return r.n;
}

async function siguiente(page) { await page.click('#mensajeCard .mi-fin .mi-btn:not(.mi-btn-sec)'); }

(async () => {
  const nav = await abrir();

  console.log('\n⚡ Las tres rutas, de cero');
  let { ctx, page, errores } = await abrirMision(nav);
  const vis = await page.evaluate(() => ({
    nueva: !document.getElementById('mensajeCard').hidden,
    ordena: !document.getElementById('ordenaCard').hidden,
    chips: document.querySelectorAll('#mensajeCard .mi-chip').length
  }));
  ok('se ve «Manda el mensaje» y no Ordena', vis.nueva && !vis.ordena && vis.chips === 5, vis);
  await page.click('#mensajeCard .mi-seg button:has-text("Rápido")');
  const e0 = await estado(page);
  ok('empieza sin XP de Widgets y sin la pestaña marcada', !e0.marcada && e0.wgt.length === 0, e0);
  let n = await jugarRuta(page, true);
  let e1 = await estado(page);
  ok('la ruta 1 paga 4 XP', n === 0 && e1.xp === e0.xp + 4, { antes: e0.xp, despues: e1.xp });
  ok('la ruta 1 marca la pestaña y la guarda', e1.marcada && e1.guardado.includes('s-widgets'), e1);
  const fin = await page.textContent('#mensajeCard .mi-paso');
  ok('dice «¡Mensaje entregado! +4 XP»', fin.trim() === '¡Mensaje entregado! +4 XP', fin);
  await siguiente(page); await jugarRuta(page);
  await siguiente(page); await jugarRuta(page);
  const e3 = await estado(page);
  ok('las tres rutas suben 12 XP en total', e3.xp === e0.xp + 12, { antes: e0.xp, despues: e3.xp });
  ok('las tres llaves de Ordena quedan anotadas', JSON.stringify(e3.wgt) === '["route_0","route_1","route_2"]', e3.wgt);
  await page.click('#mensajeCard .mi-fin .mi-btn-sec');
  await page.waitForSelector('#mensajeCard .mi-fin:not([hidden])', { timeout: 15000 });
  ok('«Ver el viaje otra vez» no paga', (await page.evaluate(() => xp)) === e3.xp);

  console.log('\n🔄 Recargar no paga otra vez');
  await page.reload({ waitUntil: 'load' });
  await entrar(page);
  const r0 = await estado(page);
  ok('al recargar siguen el XP y la pestaña', r0.xp === e3.xp && r0.marcada, r0);
  await page.click('#mensajeCard .mi-seg button:has-text("Rápido")');
  await jugarRuta(page);
  const r1 = await estado(page);
  ok('repetir la ruta después de recargar no paga', r1.xp === r0.xp, { antes: r0.xp, despues: r1.xp });
  const fin2 = await page.textContent('#mensajeCard .mi-paso');
  ok('y no promete XP', fin2.trim() === '¡Mensaje entregado!', fin2);
  ok('sin errores en la consola', !errores.length, errores);
  await ctx.close();

  console.log('\n🧒 El alumno que ya ganó la ruta 1 con Ordena');
  ({ ctx, page, errores } = await abrirMision(nav, {
    antes: `if (!sessionStorage.getItem('sembrado')) {
      sessionStorage.setItem('sembrado', '1');
      localStorage.setItem('${SAVE_KEY}', JSON.stringify({ doneSections: ['s-widgets'], unlockedAch: ['widgets_master'], xp: 30 }));
      localStorage.setItem('${SAVE_KEY}_xpt', JSON.stringify({ wgt: ['route_0'] }));
    }`
  }));
  const a0 = await estado(page);
  ok('trae sus 30 XP, su pestaña y su ruta 1', a0.xp === 30 && a0.marcada && a0.wgt.includes('route_0'), a0);
  await page.click('#mensajeCard .mi-seg button:has-text("Rápido")');
  await jugarRuta(page);
  const a1 = await estado(page);
  ok('la ruta 1 no se cobra dos veces', a1.xp === 30, a1.xp);
  await siguiente(page); await jugarRuta(page);
  const a2 = await estado(page);
  ok('la ruta 2 sí paga sus 4', a2.xp === 34, a2.xp);
  ok('sin errores en la consola', !errores.length, errores);
  await ctx.close();

  console.log('\n🛟 Sin motor, vuelve Ordena');
  ({ ctx, page, errores } = await abrirMision(nav, { sinMotor: true }));
  const f = await page.evaluate(() => ({
    nueva: !document.getElementById('mensajeCard').hidden,
    ordena: !document.getElementById('ordenaCard').hidden,
    pasos: document.querySelectorAll('#routeList .sort-item').length
  }));
  ok('Ordena se ve con sus pasos y la nueva no', !f.nueva && f.ordena && f.pasos === 5, f);
  await ctx.close();

  console.log('\n📱 Tamaños y temas');
  for (const ancho of [360, 800]) for (const oscuro of [false, true]) {
    ({ ctx, page, errores } = await abrirMision(nav, { ancho, oscuro }));
    await page.click('#mensajeCard .mi-seg button:has-text("Con mielina")');
    const pasos = await page.evaluate(() => routeSets[0].steps);
    for (const p of pasos.slice(0, 3)) {
      await page.locator('#mensajeCard .mi-chip').filter({ hasText: new RegExp('^' + p.replace(/[()]/g, '\\$&') + '$') }).click();
      await page.waitForTimeout(1300);
    }
    const m = await page.evaluate(() => {
      const c = document.getElementById('mensajeCard'), r = c.getBoundingClientRect();
      const chicos = [...c.querySelectorAll('button')].filter(b => b.offsetParent && b.getBoundingClientRect().height < 44).map(b => b.textContent);
      return { ancho: r.width, desborda: document.documentElement.scrollWidth > innerWidth, chicos };
    });
    const nombre = `${ancho}px ${oscuro ? 'oscuro' : 'claro'}`;
    ok(nombre + ': no se sale de la pantalla y todo botón mide 44 px', !m.desborda && !m.chicos.length, m);
    ok(nombre + ': sin errores en la consola', !errores.length, errores);
    /* Página completa recortada a la tarjeta: la foto de un elemento la
       hace con la barra de pestañas fija encima, y arriba del todo la
       barra está en su sitio. */
    if (CAPTURAS) {
      const caja = await page.evaluate(() => { scrollTo(0, 0); const r = document.getElementById('mensajeCard').getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height }; });
      await page.screenshot({ fullPage: true, clip: caja, path: path.join(CAPTURAS, `manda-el-mensaje-${ancho}-${oscuro ? 'oscuro' : 'claro'}.png`) });
    }
    await ctx.close();
  }

  await nav.close();
  console.log(fallos ? `\n✘ ${fallos} fallo(s).\n` : '\n✅ «Manda el mensaje» funciona en la misión.\n');
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
