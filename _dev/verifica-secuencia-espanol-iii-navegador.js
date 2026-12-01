#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Las seis de Español del primer parcial, abiertas
   ------------------------------------------------------------
   La sonda rápida (`verifica-secuencia-espanol-iii.js`) lee los
   archivos. Esta abre las seis misiones en el navegador, con el motor
   ya corriendo, y mira lo que el alumno tiene delante:

   1. NINGÚN GRADO A LA VISTA. Con todo pintado (el motor llena el
      laboratorio, las tarjetas y el quiz al arrancar), el texto de la
      página fuera de Recursos no dice «7.º», «8.º» ni «9.º», y sí
      dice «III Ciclo».
   2. RECURSOS SÍ LOS TIENE. Al entrar a Recursos, la tarjeta del
      docente se ve, con un renglón para 7.º, 8.º y 9.º grado.
   3. LA SECUENCIA SE PUEDE RECORRER. Tocando «Siguiente misión →» se
      va de N1 a N6 sin volver al catálogo, y tocando «← Misión
      anterior» se vuelve de N6 a N1. Cada página que se abre es la
      que dice el catálogo. En N1 la izquierda y en N6 la derecha
      llevan al catálogo de Español.
   4. LOS ENLACES SE PUEDEN TOCAR: miden 44 px de alto o más, en un
      teléfono.

   Uso:  node _dev/servidor-estatico.js   (en otra terminal)
         node _dev/verifica-secuencia-espanol-iii-navegador.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { abrir } = require('./lib-navegador');

const BASE = process.env.METAS_BASE || 'http://localhost:8123';
const RAIZ = path.resolve(__dirname, '..');
const CARPETAS = [
  '3ciclo-n1-conversacion',
  '3ciclo-n2-cuento',
  '3ciclo-n3-periodico',
  '3ciclo-n4-leer-para-investigar',
  '3ciclo-n5-escribir',
  '3ciclo-n6-palabras'
];

let fallos = 0;
const ok = (nombre, cond, extra) => {
  console.log((cond ? '  ✔ ' : '  ✘ ') + nombre + (cond || extra === undefined ? '' : ' → ' + JSON.stringify(extra)));
  if (!cond) fallos++;
};

/* El orden y las direcciones salen del catálogo, no de esta sonda. */
const caja = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js/data/misiones.js'), 'utf8') + '\n;this.__m = MISSIONS;', caja);
const MISIONES = CARPETAS.map(c => caja.__m.find(m => (m.url || '').indexOf('misiones/' + c + '/') === 0));

/* Espera a que el motor haya pintado: la primera tarjeta con su texto. */
async function lista(page) {
  await page.waitForFunction(() => {
    const t = document.getElementById('fcQ') || document.querySelector('.fc-front');
    return typeof go === 'function' && t && t.textContent.trim().length > 0;
  }, null, { timeout: 15000 }).catch(() => {});
  /* El aviso de «¡Hola, explorador!» pide el grado del alumno: es del
     registro, no de la misión, y no es una etiqueta de la misión. */
  await page.evaluate(() => { const a = document.getElementById('metasIdModal'); if (a) a.remove(); });
}

(async () => {
  if (MISIONES.some(m => !m)) {
    console.log('✘ Faltan misiones en el catálogo: ' + CARPETAS.filter((c, i) => !MISIONES[i]).join(', '));
    process.exit(1);
  }
  const nav = await abrir();
  const page = await nav.newPage({ viewport: { width: 390, height: 780 } });
  const errores = [];
  page.on('pageerror', e => errores.push(String(e)));

  console.log('\n1) y 2) Lo que ve el alumno y lo que ve el docente');
  for (const m of MISIONES) {
    await page.goto(BASE + '/' + m.url, { waitUntil: 'load' });
    await lista(page);
    const r = await page.evaluate(() => {
      const rec = document.getElementById('s-recursos');
      const copia = document.body.cloneNode(true);
      copia.querySelectorAll('#s-recursos, script, style, noscript').forEach(e => e.remove());
      const texto = copia.textContent.replace(/\s+/g, ' ');
      const vistos = (texto.match(/.{0,30}\b[789]\.\s?º.{0,30}/g) || []).slice(0, 3);
      go('s-recursos');
      const ind = document.getElementById('indicadores-grado');
      const filas = ind ? [...ind.querySelectorAll('.type-chip')].map(c => c.textContent.replace(/\s+/g, ' ').trim()) : [];
      return {
        vistos, iii: /III Ciclo/.test(texto),
        recVisible: !!(rec && rec.offsetParent !== null && ind && ind.offsetParent !== null),
        filas
      };
    });
    ok(m.title + ': fuera de Recursos no se ve ningún grado', r.vistos.length === 0, r.vistos);
    ok(m.title + ': dice «III Ciclo»', r.iii);
    ok(m.title + ': Recursos muestra los indicadores por grado', r.recVisible
       && ['7.º grado', '8.º grado', '9.º grado'].every(g => r.filas.some(f => f.indexOf(g) === 0 && f.length > g.length + 20)), r.filas);
  }

  console.log('\n3) y 4) La secuencia, tocando los enlaces');
  const ruta = p => decodeURIComponent(new URL(p).pathname).replace(/^\//, '');
  await page.goto(BASE + '/' + MISIONES[0].url, { waitUntil: 'load' });
  await lista(page);
  const izq = await page.getAttribute('.secuencia-misiones .sm-ant', 'href');
  ok('N1: la izquierda vuelve al catálogo de Español', /index\.html\?view=misiones&filter=espa/.test(izq || ''), izq);
  for (let i = 1; i < MISIONES.length; i++) {
    const caja = await page.$eval('.secuencia-misiones .sm-sig', a => { const r = a.getBoundingClientRect(); return { alto: r.height, texto: a.textContent.trim() }; });
    ok(MISIONES[i - 1].title + ': «Siguiente misión →» se puede tocar (' + Math.round(caja.alto) + ' px)', caja.alto >= 44 && /^Siguiente misión →/.test(caja.texto), caja);
    await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.click('.secuencia-misiones .sm-sig')]);
    await lista(page);
    ok('… y lleva a ' + MISIONES[i].title, ruta(page.url()) === MISIONES[i].url, ruta(page.url()));
  }
  const der = await page.getAttribute('.secuencia-misiones .sm-sig', 'href');
  ok('N6: la derecha vuelve al catálogo de Español', /index\.html\?view=misiones&filter=espa/.test(der || ''), der);
  for (let i = MISIONES.length - 2; i >= 0; i--) {
    const caja = await page.$eval('.secuencia-misiones .sm-ant', a => { const r = a.getBoundingClientRect(); return { alto: r.height, texto: a.textContent.trim() }; });
    ok(MISIONES[i + 1].title + ': «← Misión anterior» se puede tocar (' + Math.round(caja.alto) + ' px)', caja.alto >= 44 && caja.texto === '← Misión anterior', caja);
    await Promise.all([page.waitForNavigation({ waitUntil: 'load' }), page.click('.secuencia-misiones .sm-ant')]);
    await lista(page);
    ok('… y vuelve a ' + MISIONES[i].title, ruta(page.url()) === MISIONES[i].url, ruta(page.url()));
  }

  ok('sin errores en la consola', errores.length === 0, errores.slice(0, 3));
  await nav.close();
  console.log(`\n${fallos ? '❌' : '✅'} ${fallos} fallo(s)\n`);
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error('✘ ' + e.message); process.exit(1); });
