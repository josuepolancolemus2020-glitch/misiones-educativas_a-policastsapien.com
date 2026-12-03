/* ============================================================
   M.E.T.A.S · La portada dice qué es esto y para quién
   ------------------------------------------------------------
   El enlace de M.E.T.A.S. circula REENVIADO POR WHATSAPP. Llega
   pelado —sin vista previa— y quien lo abre suele ser el que
   decide: un maestro, una directora. Hasta el 6 de septiembre de
   2026 la portada no contenía «DCNB», ni «fotocopiar», ni
   «examen», y no había `meta description`: en dos pantallas no
   había forma de saber qué se gana con esto.

   En noviembre de 2026 se dejó de prometer que las misiones
   trabajan desconectadas (el plan del motor compartido quita
   esa promesa: el service worker queda mínimo). La sonda vigila
   también que ninguno de los cuatro sitios la vuelva a hacer:
   prometer lo que no se cumple es peor que no decirlo.

   Lo que vigila esta sonda, y por qué cada cosa:

   1. La frase está EN LA PANTALLA, no solo en el código: se lee
      del texto pintado.
   2. Está ARRIBA, sin desplazar. Una frase de valor a la que hay
      que bajar no la lee quien todavía no sabe si le interesa.
   3. El número de misiones se CUENTA del catálogo. Es la
      normativa del proyecto, y aquí pesa doble: una cifra vieja
      le enseña al director un producto más pequeño del que hay.
      Se comprueba que NO quede el marcador a la vista y que el
      número sea el de MISSIONS.
   4. La frase dice que la lista CRECE. Una cifra sola se lee
      como el final del catálogo.
   5. La misma frase está en `meta description`, en el manifest y
      en el README. Si se cambia una, se cambian las cuatro.
   6. Nada de lo que afirma es mentira: las misiones que dice que
      llevan bloque del DCNB lo llevan, y todas enlazan su ficha, y
      ningún sitio promete que funcionan desconectadas.

   Uso:  node _dev/servidor-estatico.js   (en otra terminal)
         node _dev/verifica-portada.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { abrir } = require('./lib-navegador');

const RAIZ = path.resolve(__dirname, '..');
const BASE = 'http://localhost:8123';

let fallos = 0;
const ok = (nombre, cond, extra) => {
  console.log((cond ? '  ✔ ' : '  ✘ ') + nombre + (cond || extra === undefined ? '' : ' → ' + JSON.stringify(extra)));
  if (!cond) fallos++;
};

/* El catálogo, leído como dato: es contra esto contra lo que se compara. */
function catalogo() {
  const ctx = { window: {}, document: {}, console };
  vm.createContext(ctx);
  for (const f of ['js/data/misiones.js', 'js/data/dcnb-map.js']) {
    vm.runInContext(fs.readFileSync(path.join(RAIZ, f), 'utf8'), ctx, { filename: f });
  }
  return { M: vm.runInContext('MISSIONS', ctx), DM: vm.runInContext('DCNB_MAP', ctx) };
}

(async () => {
  const { M, DM } = catalogo();
  console.log(`\n════════ LA PORTADA · ${M.length} misiones en el catálogo ════════\n`);

  const nav = await abrir({ args: ['--no-sandbox'] });
  /* Medidas de teléfono: es donde llega el enlace de WhatsApp. */
  const ctx = await nav.newContext({ viewport: { width: 393, height: 873 }, isMobile: true, hasTouch: true, locale: 'es-HN' });
  await ctx.route('**/*.supabase.co/**', r => r.abort());
  const pg = await ctx.newPage();
  const errores = [];
  pg.on('pageerror', e => errores.push(String(e)));
  await pg.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForSelector('.valor-card');
  await pg.waitForTimeout(400);

  console.log('1) Lo que se lee en la pantalla');
  ok('la portada carga sin errores', errores.length === 0, errores[0]);
  const txt = await pg.innerText('.valor-card');
  for (const k of ['DCNB', 'examen', 'ficha', 'fotocopiar', 'Educación']) {
    ok(`dice «${k}»`, new RegExp(k, 'i').test(txt));
  }

  console.log('\n2) Se lee sin tener que desplazar');
  const caja = await pg.locator('.valor-card').boundingBox();
  ok('la tarjeta está dentro de la primera pantalla', caja && caja.y + caja.height <= 873,
     caja && Math.round(caja.y + caja.height));
  const desplazado = await pg.evaluate(() => document.querySelector('.view-scroll').scrollTop);
  ok('y sin haber desplazado nada', desplazado === 0, desplazado);

  console.log('\n3) El número se cuenta, no se escribe');
  ok('no queda ningún marcador a la vista', !/\{\{/.test(txt), txt.slice(0, 80));
  ok(`dice ${M.length} misiones, que es lo que hay`, txt.includes(String(M.length)), txt);
  /* El número lo escribe app.js reescribiendo el <b> entero por su id. Lo que
     se vigila es que ESE camino exista: si alguien vuelve a pegar la cifra en
     el HTML y quita la línea de app.js, la portada se queda con la cifra del
     día que se escribió y nadie se entera. */
  const fuente = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
  const appjs = fs.readFileSync(path.join(RAIZ, 'js', 'app.js'), 'utf8');
  ok('el hueco del número tiene su id', /id="valor-misiones"/.test(fuente));
  ok('y app.js lo rellena contando MISSIONS',
     /valor-misiones[\s\S]{0,200}MISSIONS\.length/.test(appjs));
  ok('no quedan dobles llaves en la portada (Jekyll se las comería)',
     !/\{\{/.test(fuente), (fuente.match(/\{\{[^}]*\}\}/g) || []).slice(0, 3));
  ok('la frase avisa de que el catálogo crece', /siguen entrando|y creciendo|hoy/i.test(txt), txt);

  console.log('\n4) La misma frase en los cuatro sitios');
  const meta = await pg.$eval('meta[name=description]', m => m.content).catch(() => '');
  const manifest = JSON.parse(fs.readFileSync(path.join(RAIZ, 'manifest.json'), 'utf8')).description;
  const paquete = JSON.parse(fs.readFileSync(path.join(RAIZ, 'package.json'), 'utf8')).description;
  const readme = fs.readFileSync(path.join(RAIZ, 'README.md'), 'utf8');
  ok('hay meta description', !!meta);
  ok('el manifest dice lo mismo que la meta', manifest === meta, { manifest, meta });
  ok('package.json también', paquete === meta);
  /* En el README la frase va partida en varias líneas: se comparan las
     palabras, no los saltos de línea. */
  const aplana = s => String(s).replace(/\s+/g, ' ').trim();
  ok('el README también', aplana(readme).includes(aplana(meta)));
  ok('el README ya no vende «enseñar gramática»', !/enseñar gramática/i.test(readme));
  /* Ya no se promete uso desconectado: si vuelve a aparecer en la pantalla,
     la meta, el manifest, package.json o el README, es una promesa que el
     service worker mínimo no cumple. */
  const PROMESA = /sin\s+(internet|conexi[oó]n|se[ñn]al)|offline|desconectad/i;
  [['la portada', txt], ['la meta', meta], ['el manifest', manifest],
   ['package.json', paquete], ['el README', readme]].forEach(([donde, t]) => {
    const m = String(t).match(PROMESA);
    ok(`${donde} no promete funcionar desconectada`, !m, m && m[0]);
  });

  console.log('\n5) Lo que afirma es verdad');
  const CUATRO = ['español', 'matemáticas', 'naturales', 'sociales'];
  CUATRO.forEach(mat => {
    /* Las de Bachillerato no se cuentan: el mapa es del DCNB de Básica (4.º
       a 9.º) y no las cubre a propósito; su currículo es el CNB de Media y
       va en las tarjetas del docente de cada misión. Antes se admitía «que
       falte una» porque Español tenía una sola de Bachillerato; el 2 de
       diciembre de 2026 entró la segunda (Figuras retóricas) y esa cuenta a
       ojo se puso roja sin que la portada dijera nada falso. De las de
       Básica se sigue admitiendo que falte una, como hasta hoy. */
    const deBasica = M.filter(m => m.subject === mat && m.cycle !== 'bach');
    const deBach = M.filter(m => m.subject === mat && m.cycle === 'bach');
    const total = deBasica.length;
    const mapeadas = deBasica.filter(m => DM[m.id]).length;
    ok(`las de ${mat} llevan su bloque del DCNB (${mapeadas}/${total}` +
       (deBach.length ? `, sin contar ${deBach.length} de Bachillerato` : '') + ')', total > 0 && total - mapeadas <= 1);
    /* Y al revés: una de Bachillerato metida en el mapa de Básica saldría
       rotulada con un grado de 4.º a 9.º en la pantalla del alumno. */
    if (deBach.length) ok(`ninguna de Bachillerato de ${mat} está en el mapa de Básica`, deBach.every(m => !DM[m.id]), deBach.filter(m => DM[m.id]).map(m => m.id));
  });
  let sinFicha = 0;
  M.forEach(m => {
    const html = fs.readFileSync(path.join(RAIZ, m.url), 'utf8');
    if (!/fichas\/ficha-[^"']+\.html/.test(html)) sinFicha++;
  });
  ok(`las ${M.length} enlazan su ficha imprimible`, sinFicha === 0, sinFicha);

  await nav.close();
  console.log('\n' + '─'.repeat(50));
  if (fallos) { console.log(`✖ ${fallos} problema(s): la portada no dice qué es esto o dice algo que no es.`); process.exit(1); }
  console.log('✅ TODO EN VERDE: la portada dice qué es, para quién, y es verdad.');
})().catch(e => { console.error('✘ La sonda tropezó:', e.message); process.exit(1); });
