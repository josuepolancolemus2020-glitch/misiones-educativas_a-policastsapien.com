/* ============================================================
   M.E.T.A.S · La ventana «¡Hola, explorador!» dice que es opcional
   ------------------------------------------------------------
   Josué aprobó que la ventana diga de entrada que llenarla es
   opcional y que «Ahora no» suba arriba, a la vista: abajo y en
   gris, el alumno no lo veía y creía que tenía que escribir sus
   datos aunque su maestro no se lo hubiera pedido.

   Esta sonda cuida que el cambio de sitio no rompa nada:
   «Ahora no ✕» sigue siendo #metasIdLuego y sigue marcando la
   sesión para no volver a preguntar; «Guardar» sigue guardando y
   la regla del número de lista con código de aula sigue en pie.

   Uso:  node _dev/servidor-estatico.js   (en otra terminal)
         node _dev/verifica-modal-explorador-navegador.js [carpeta-capturas]
   ============================================================ */
'use strict';

const path = require('path');
const { abrir } = require('./lib-navegador');

const BASE = 'http://localhost:8123';
/* Carga metas-registro.js y metas-i18n.js: hace falta la segunda para el
   inglés («Misión Los Adjetivos» no la carga y ahí la ventana sigue en español). */
const MISION = '/misiones/2y3ciclo-que-es-un-robot/que-es-un-robot.html';
const CAPTURAS = process.argv[2] || null;

let fallos = 0;
const ok = (nombre, cond, extra) => {
  console.log((cond ? '  ✔ ' : '  ✘ ') + nombre + (cond || extra === undefined ? '' : ' → ' + JSON.stringify(extra)));
  if (!cond) fallos++;
};

/* Perfil limpio en cada contexto: la sonda nunca toca datos de alumnos reales. */
async function contexto(nav, idioma) {
  const c = await nav.newContext({ viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true });
  await c.route('**/*.supabase.co/**', r => r.abort());
  if (idioma) await c.addInitScript(l => { try { localStorage.setItem('metas-idioma', l); } catch (_) {} }, idioma);
  return c;
}
async function esperarVentana(pg) {
  await pg.goto(BASE + MISION, { waitUntil: 'domcontentloaded' });
  await pg.waitForSelector('#metasIdModal', { timeout: 10000 }).catch(() => {});
  return !!(await pg.$('#metasIdModal'));
}

(async () => {
  const nav = await abrir({ args: ['--no-sandbox'] });

  /* ── 1. El dibujo aprobado ───────────────────────────────── */
  console.log('\n1) «Ahora no ✕» arriba, chip OPCIONAL y solo «Guardar» abajo (360 px)');
  let c = await contexto(nav);
  let pg = await c.newPage();
  if (await esperarVentana(pg)) {
    await pg.waitForTimeout(300);
    const m = await pg.evaluate(() => {
      const luego = document.getElementById('metasIdLuego');
      const h3 = document.querySelector('#metasIdModal h3');
      const opc = document.querySelector('#metasIdModal .metas-id-opc');
      const exp = document.querySelector('#metasIdModal .metas-id-explica');
      const acc = document.querySelector('#metasIdModal .metas-id-acciones');
      const rl = luego && luego.getBoundingClientRect(), rh = h3 && h3.getBoundingClientRect();
      const card = document.querySelector('#metasIdModal .metas-id-card').getBoundingClientRect();
      const lineaH3 = h3 ? parseFloat(getComputedStyle(h3).lineHeight) || parseFloat(getComputedStyle(h3).fontSize) * 1.2 : 0;
      return {
        luegoTxt: luego ? luego.textContent : null,
        luegoAbajo: rl ? rl.bottom : null, h3Arriba: rh ? rh.top : null,
        luegoDerecha: rl ? card.right - rl.right : null,
        h3Txt: h3 ? h3.textContent : null, h3Lineas: rh ? Math.round(rh.height / lineaH3) : 0,
        opc: opc ? opc.textContent : null, exp: exp ? exp.textContent : null,
        botonesAbajo: acc ? Array.from(acc.querySelectorAll('button')).map(b => b.id + '|' + b.textContent) : [],
        guardarAncho: acc ? Math.round(acc.querySelector('#metasIdGuardar').getBoundingClientRect().width - acc.getBoundingClientRect().width) : null
      };
    });
    ok('existe #metasIdLuego y dice «Ahora no ✕»', m.luegoTxt === 'Ahora no ✕', m.luegoTxt);
    ok('y está arriba: su borde inferior queda por encima del título', m.luegoAbajo !== null && m.luegoAbajo <= m.h3Arriba, m);
    ok('a la derecha de la tarjeta', m.luegoDerecha !== null && m.luegoDerecha < 40, m.luegoDerecha);
    ok('el título «👋 ¡Hola, explorador!» cabe en una línea a 360 px', m.h3Txt === '👋 ¡Hola, explorador!' && m.h3Lineas === 1, m);
    ok('aparece el chip «OPCIONAL»', m.opc === 'OPCIONAL', m.opc);
    ok('el subtítulo es el nuevo', m.exp === 'Llénalo solo si tu maestro te lo pide para darte seguimiento.', m.exp);
    ok('abajo solo queda «✅ Guardar», sin el «Ahora no» de antes',
       m.botonesAbajo.length === 1 && m.botonesAbajo[0] === 'metasIdGuardar|✅ Guardar', m.botonesAbajo);
    ok('y «Guardar» va a todo el ancho', m.guardarAncho === 0, m.guardarAncho);
    ok('no queda el subtítulo viejo', !(await pg.innerText('#metasIdModal')).includes('una sola vez'));
    if (CAPTURAS) await pg.screenshot({ path: path.join(CAPTURAS, 'despues-360.png') });

    /* ── 2. «Ahora no ✕» hace lo mismo que antes ─────────────── */
    console.log('\n2) «Ahora no ✕» cierra y no vuelve a preguntar en la sesión');
    await pg.click('#metasIdLuego');
    await pg.waitForTimeout(200);
    ok('se cierra #metasIdModal', !(await pg.$('#metasIdModal')));
    ok('y marca METAS_ID_OMITIDA = 1', await pg.evaluate(() => sessionStorage.getItem('METAS_ID_OMITIDA')) === '1');
    ok('sin escribir datos del alumno', await pg.evaluate(() => localStorage.getItem('METAS_ALUMNO_V1')) === null);
    await pg.reload({ waitUntil: 'domcontentloaded' });
    await pg.waitForTimeout(2500);
    ok('al recargar en la misma sesión, la ventana no vuelve', !(await pg.$('#metasIdModal')));
  } else ok('se abrió la ventana sola en un perfil limpio', false);
  await c.close();

  /* ── 3. Guardar y la regla del número de lista ───────────── */
  console.log('\n3) «Guardar» sigue guardando y sigue pidiendo número con código de aula');
  c = await contexto(nav);
  pg = await c.newPage();
  if (await esperarVentana(pg)) {
    await pg.fill('#metasIdNombre', 'Bruno Mejía');
    await pg.fill('#metasIdAula', 'K2M9P');
    await pg.waitForTimeout(200);
    await pg.click('#metasIdGuardar');
    await pg.waitForTimeout(300);
    ok('con código de aula y sin número de lista, no deja guardar', !!(await pg.$('#metasIdModal')));
    ok('ni escribe nada', await pg.evaluate(() => localStorage.getItem('METAS_ALUMNO_V1')) === null);
    await pg.fill('#metasIdAula', '');
    await pg.click('#metasIdGuardar');
    await pg.waitForTimeout(400);
    ok('sin código de aula, guarda y cierra', !(await pg.$('#metasIdModal')));
    const id = await pg.evaluate(() => JSON.parse(localStorage.getItem('METAS_ALUMNO_V1') || '{}'));
    ok('METAS_ALUMNO_V1 lleva el nombre', id.nombre === 'Bruno Mejía', id);
  } else ok('se abrió la ventana', false);
  await c.close();

  /* ── 4. En inglés ────────────────────────────────────────── */
  console.log('\n4) En inglés: OPTIONAL, Not now ✕ y el subtítulo');
  c = await contexto(nav, 'en');
  pg = await c.newPage();
  if (await esperarVentana(pg)) {
    await pg.waitForTimeout(800);
    const t = await pg.evaluate(() => ({
      luego: document.getElementById('metasIdLuego').textContent,
      opc: document.querySelector('#metasIdModal .metas-id-opc').textContent,
      exp: document.querySelector('#metasIdModal .metas-id-explica').textContent
    }));
    ok('«Not now ✕»', t.luego === 'Not now ✕', t.luego);
    ok('«OPTIONAL»', t.opc === 'OPTIONAL', t.opc);
    ok('«Only fill this in if your teacher asks, for follow-up.»',
       t.exp === 'Only fill this in if your teacher asks, for follow-up.', t.exp);
    if (CAPTURAS) await pg.screenshot({ path: path.join(CAPTURAS, 'despues-360-en.png') });
  } else ok('se abrió la ventana en inglés', false);
  await c.close();

  await nav.close();
  console.log('\n' + '─'.repeat(50));
  if (fallos) { console.log(`✖ ${fallos} problema(s) en la ventana «¡Hola, explorador!».`); process.exit(1); }
  console.log('✅ TODO EN VERDE: la ventana dice que es opcional y «Ahora no» se ve arriba.');
})().catch(e => { console.error('✘ La sonda tropezó:', e.message); process.exit(1); });
