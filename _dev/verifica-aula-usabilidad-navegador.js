/* La misma aula ficticia, abierta en el navegador.
   Comprueba lo que solo se ve al tocarla: que abrir Equipos no
   guarde un reparto, que la fecha y los apellidos se lean, y que
   Estadísticas abra por el grupo. */
'use strict';
const { abrir, SIN_SW } = require('./lib-navegador');

const BASE = process.env.METAS_BASE || 'http://localhost:8123';
const AULA = [
  'Genesis María López Hernández', 'Genesis López Martínez', 'Carlos Paz', 'Carlos Mejía López',
  'Luis Flores', 'Luis Castillo Rivera', 'Ana Solís', 'Bruno Díaz', 'Camila Ortiz', 'Daniel Reyes',
  'Elena Vargas', 'Fernando Cruz', 'Gabriela Núñez', 'Hugo Peña', 'Irene Salazar', 'Jorge Molina',
  'Karla Benítez', 'Leonardo Acosta', 'Marina Pineda', 'Nicolás Duarte', 'Olga Romero', 'Pablo Suazo',
  'Quenia Zelaya', 'Rafael Amador', 'Sofía Bautista', 'Tomás Calderón', 'Úrsula Domínguez', 'Víctor Espinal',
  'Wendy Figueroa', 'Ximena Gómez', 'Yahir Hernández', 'Zoe Irías', 'Alan Juárez', 'Beatriz Lagos',
  'César Mendoza', 'Diana Orellana', 'Emilio Ponce', 'Fátima Quiroz', 'Guillermo Ramos', 'Helena Santos',
  'Iván Tábora',
];

let fallos = 0, pasan = 0;
const ok = (m, c, extra) => {
  if (c) { pasan++; console.log('  ✔ ' + m); }
  else { fallos++; console.log('  ✘ ' + m + (extra != null ? ' → ' + JSON.stringify(extra).slice(0, 300) : '')); }
};

function sembrado() {
  const lista = AULA.map((nombre, i) => ({ num: i + 1, nombre, sexo: i % 2 ? 'M' : 'F' }));
  const mats = ['Español', 'Matemáticas', 'Educación Artística'];
  const notas = { I: {} };
  mats.forEach(m => {
    notas.I[m] = {};
    lista.forEach(a => { notas.I[m][a.num] = (a.num === 4 && m === 'Matemáticas') ? 58 : 82; });
  });
  return { v: 2, activo: 'G1', grupos: [{ id: 'G1', grado: '6', seccion: '1', escuela: 'Escuela de prueba',
    materias: mats, lista, colectas: [], notas, boleta: {}, asistencia: [], controles: [], bitacora: [],
    lectura: [], convocatorias: [] }] };
}

(async () => {
  const nav = await abrir();
  const pg = await nav.newPage({ ...SIN_SW, viewport: { width: 820, height: 1100 } });
  const errores = [];
  pg.on('pageerror', e => errores.push(e.message));
  await pg.route('**/rest/v1/**', r => r.abort('failed'));
  await pg.goto(BASE + '/index.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForFunction(() => typeof window.renderAdmin === 'function' && typeof window.adNombresLista === 'function');
  const ir = tab => pg.evaluate(t => {
    localStorage.setItem('METAS_ADMIN_V1', JSON.stringify(window.__aula));
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById('view-admin').classList.add('active');
    _adTab = t;
    renderAdmin(true);
  }, tab);
  await pg.evaluate(s => { window.__aula = s; localStorage.clear(); }, sembrado());

  console.log('\n── asistencia ──');
  await ir('asis');
  await pg.waitForSelector('#ad-asis-fecha');
  const cuenta = await pg.textContent('#ad-asis-cuenta');
  ok('antes de pasar lista dice Sin pasar lista', /Sin pasar lista/.test(cuenta), cuenta);
  const hero = await pg.textContent('#ad-asis-fecha-txt');
  ok('la fecha se lee arriba, con el día', /de /.test(hero) && hero.trim().length > 8, hero);
  const cortos = await pg.evaluate(nombres => adNombresLista(nombres), AULA);
  ok('nombre y apellido distinguen a las dos Genesis', cortos[0] === 'Genesis López H.' && cortos[1] === 'Genesis López M.', cortos.slice(0, 2));
  ok('y también a los Carlos y a los Luis', cortos[2] === 'Carlos Paz' && cortos[3] === 'Carlos Mejía' && cortos[4] === 'Luis Flores' && cortos[5] === 'Luis Castillo');
  const antesAsis = await pg.evaluate(() => localStorage.getItem('METAS_ADMIN_V1'));
  ok('abrir Asistencia no escribió la lista', antesAsis === JSON.stringify(sembrado()) || /"asistencia":\[\]/.test(antesAsis));

  console.log('\n── equipos: abrir no arma ──');
  await ir('eq');
  await pg.waitForSelector('#eq-armar');
  const rep = () => pg.evaluate(() => {
    const g = JSON.parse(localStorage.getItem('METAS_ADMIN_V1')).grupos[0];
    return (g.equipos && g.equipos.reparto) || '';
  });
  ok('abrir Equipos no guarda un reparto', (await rep()) === '');
  ok('no dice que se armaron hoy', !/armados hoy/.test(await pg.textContent('#ad-tab-body')));
  ok('el botón grande dice Armar equipos', (await pg.textContent('#eq-armar')).trim() === 'Armar equipos');
  await pg.click('#eq-armar');
  await pg.waitForTimeout(400);
  ok('el primer toque arma, sin preguntar', (await rep()).includes('|') && !(await pg.$('#mdlg-ok')));
  const primero = await rep();
  await pg.click('#eq-armar');
  await pg.waitForSelector('#mdlg-ok');
  ok('si ya hay equipos, pregunta antes', /Ya hay equipos armados/.test(await pg.textContent('.mdlg-body')));
  await pg.click('#mdlg-cancel');
  await pg.waitForTimeout(200);
  ok('cancelar no los rehace', (await rep()) === primero);
  await pg.click('#eq-armar');
  await pg.click('#mdlg-ok');
  await pg.waitForTimeout(400);
  ok('confirmar sí arma otros', (await rep()) !== primero && (await rep()).includes('|'));
  await pg.evaluate(() => {
    const d = adLoad();
    const { grupos } = eqEquiposDeHoy(d, eqDatos(d));
    const nums = grupos.map(g => { const o = g.find(x => !x.por); return o ? +o.a.num : 0; }).filter(Boolean);
    d.equipos.coord = nums.slice(0, -1);
    adSave(d);
    renderAdmin(true);
  });
  await pg.waitForSelector('[data-eqarreglar]');
  await pg.click('[data-eqarreglar]');
  await pg.waitForTimeout(250);
  ok('si falta un coordinador, un toque lo pone', (await pg.$$('[data-eqarreglar]')).length === 0);

  console.log('\n── estadísticas y lectura ──');
  await ir('est');
  await pg.waitForSelector('#est-grupo');
  const estTxt = await pg.textContent('#ad-tab-body');
  ok('abre con el promedio del grupo', /Promedio del grupo/.test(estTxt));
  ok('dice quién está en Inicial y en qué materia', /Inicial \(hasta 69\)/.test(estTxt) && /Matemáticas/.test(estTxt) && /Carlos Mejía/.test(estTxt));
  ok('no abre con tarjetas Sin dato', !/Sin dato/.test(estTxt));
  ok('la leyenda dice el riesgo igual', /En riesgo: Inicial, hasta 69/.test(estTxt));
  await ir('lec');
  await pg.waitForSelector('#lec-alumno', { timeout: 15000 });
  ok('el alumno no se elige con una lista de 41', (await pg.$$('#ad-tab-body select')).length === 0);
  const sug = await pg.waitForSelector('#lec-sugerido', { timeout: 15000 }).then(() => true).catch(() => false);
  ok('un texto sugerido ya está elegido', sug && /sugerido/.test(await pg.textContent('#lec-sugerido') || ''));

  ok('sin errores de JavaScript', errores.length === 0, errores);
  await nav.close();
  console.log(fallos ? '\n✘ ' + fallos + ' fallo(s), ' + pasan + ' bien' : '\n✓ aula en el navegador (' + pasan + ' comprobaciones)');
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
