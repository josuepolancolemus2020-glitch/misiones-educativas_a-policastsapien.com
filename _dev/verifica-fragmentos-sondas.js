#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Los fragmentos, juntos, son todas las sondas
   ------------------------------------------------------------
   La tanda de navegador se parte en N fragmentos para que un pull
   request no espere una hora. El peligro de partirla es el de
   siempre: que una sonda se quede en ninguno, o en dos.

   Para N = 1, 2, 7, 10 y 12 esta sonda junta los fragmentos y pide
   que salga exactamente la lista completa, sin repeticiones y sin
   un fragmento vacío. Lo mismo pide la línea de comandos
   (--fragmento i/N --sin-correr), que es lo que corre GitHub: si
   el reparto de la función y el de la herramienta se separan, se
   pone roja.

   No abre el navegador. Va con las rápidas.

   Uso:  node _dev/verifica-fragmentos-sondas.js
   ============================================================ */
'use strict';

const path = require('path');
const { spawnSync } = require('child_process');
const cs = require('./corre-sondas.js');

const RAIZ = path.resolve(__dirname, '..');
const CORRE = path.join(__dirname, 'corre-sondas.js');
const NS = [1, 2, 7, 10, 12];

/* Las más lentas, tal como se midieron en la corrida 48220960031.
   Si la tabla las pierde, el reparto deja de parecerse a esa tarde. */
const MEDIDAS = {
  'verifica-arranque-sw': 449,
  'verifica-critica-navegador': 338,
  'verifica-afianza-navegador-ensayos-1': 315,
  'verifica-afianza-navegador-recorrido-2': 292,
  'verifica-afianza-navegador-recorrido-1': 281,
  'verifica-afianza-navegador-ensayos-2': 250,
  'verifica-examen-encabezado-limpio-navegador': 243,
  'verifica-animacion-mision': 224,
  'verifica-directiva-d13-navegador': 202,
  'verifica-directiva-d04-navegador': 198,
  'verifica-directiva-d09-navegador': 190,
  'verifica-afianza-navegador-mixta-1': 189,
  'verifica-directiva-d14-navegador': 181,
  'verifica-directiva-d03-navegador': 181,
  'verifica-directiva-pec-guia-2008-navegador': 180,
  'verifica-directiva-d08-navegador': 147,
  'verifica-directiva-d01-navegador': 138,
  'verifica-examen-dos-paginas': 113,
  'verifica-juegos-3d-perimetro': 99,
  'verifica-juegos-3d-solidos': 97,
  'verifica-juegos-3d': 97,
  'verifica-juegos-3d-ia': 91
};

let fallos = 0;
const ok = (c, t) => { console.log((c ? '✓ ' : '✘ ') + t); if (!c) fallos++; };
const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

function leerFragmento(salida) {
  const sondas = [];
  let frag = '';
  let sin = false;
  for (const linea of salida.split('\n')) {
    const f = linea.match(/^· fragmento (\d+\/\d+)$/);
    if (f) { frag = f[1]; continue; }
    if (linea === '· sin sondas') { sin = true; continue; }
    const s = linea.match(/^· sonda (\S+)$/);
    if (s) sondas.push(s[1]);
  }
  return { frag, sondas, sin };
}

function correrCli(args) {
  return spawnSync(process.execPath, [CORRE].concat(args), {
    cwd: RAIZ, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024
  });
}

async function capturar(fn) {
  const lineas = [];
  const orig = console.log;
  console.log = (...a) => { lineas.push(a.map(String).join(' ')); };
  try {
    const codigo = await fn();
    return { codigo: codigo || 0, texto: lineas.join('\n') };
  } finally {
    console.log = orig;
  }
}

(async () => {
  const tabla = cs.cargarTiempos();
  const sondas = cs.listarSondas('navegador');
  ok(sondas.length > 12, 'hay más sondas de navegador (' + sondas.length + ') que fragmentos que se prueban');

  for (const [nombre, seg] of Object.entries(MEDIDAS)) {
    ok(tabla[nombre] === seg, nombre + ' sigue en ' + seg + ' s');
  }
  ok(cs.segundosDe('sonda-que-todavia-no-esta', tabla) === cs.TIEMPO_POR_DEFECTO,
    'la que no está en la tabla vale ' + cs.TIEMPO_POR_DEFECTO + ' s');

  const raras = Object.entries(tabla).filter(([k, v]) => k !== '//' && (typeof v !== 'number' || !(v > 0) || !sondas.includes(k)));
  ok(raras.length === 0, raras.length
    ? 'la tabla tiene nombres que no son una sonda de navegador: ' + raras.map(([k]) => k).join(', ')
    : 'cada nombre de la tabla, fuera de la nota, es una sonda de navegador');

  /* El algoritmo, con una lista pequeña y a mano: de la más lenta a la
     más corta, y el empate de carga se queda con el fragmento menor. */
  {
    const mini = { a: 50, b: 40, c: 30, d: 20, e: 10 };
    const partes = cs.repartirFragmentos(['e', 'c', 'a', 'd', 'b'], 2, mini);
    ok(igual(partes[0], ['a', 'd', 'e']) && igual(partes[1], ['b', 'c']),
      'el reparto de prueba cae donde tiene que caer (a,d,e y b,c)');
    const porNombre = cs.repartirFragmentos(['m', 'a'], 2, { m: 10, a: 10 });
    ok(igual(porNombre[0], ['a']) && igual(porNombre[1], ['m']),
      'a igual tiempo manda el nombre, y a igual carga el fragmento menor');
  }

  const otraVez = cs.repartirFragmentos(sondas.slice().reverse(), 10, tabla);
  ok(igual(cs.repartirFragmentos(sondas, 10, tabla).flat(), otraVez.flat()),
    'dar la lista al revés no cambia el reparto');

  for (const n of NS) {
    const partes = cs.repartirFragmentos(sondas, n, tabla);
    const planas = partes.flat();
    const unicas = new Set(planas);
    const faltan = sondas.filter(s => !unicas.has(s));
    const sobran = planas.filter(s => !sondas.includes(s));
    const vacios = partes.filter(p => p.length === 0).length;
    ok(partes.length === n, 'N = ' + n + ' devuelve ' + n + ' fragmentos');
    ok(planas.length === unicas.size && faltan.length === 0 && sobran.length === 0,
      'N = ' + n + ': la unión es la tanda completa, sin repetir ni sobrar'
      + (faltan.length ? ' · faltan ' + faltan.join(', ') : '')
      + (sobran.length ? ' · sobran ' + sobran.join(', ') : ''));
    ok(vacios === 0, 'N = ' + n + ': ningún fragmento vacío (' + vacios + ')');

    const juntas = [];
    let cliBien = true;
    const detalle = [];
    for (let i = 1; i <= n; i++) {
      const r = correrCli(['navegador', '--fragmento', i + '/' + n, '--sin-correr']);
      const leido = leerFragmento((r.stdout || '') + '\n' + (r.stderr || ''));
      if (r.status !== 0 || leido.frag !== i + '/' + n || leido.sin || !igual(leido.sondas, partes[i - 1])) {
        cliBien = false;
        detalle.push(i + '/' + n + ' salió ' + r.status + ' con ' + leido.sondas.length + ' sondas');
      }
      juntas.push(...leido.sondas);
    }
    const uniCli = new Set(juntas);
    ok(cliBien && juntas.length === uniCli.size && sondas.every(s => uniCli.has(s)) && uniCli.size === sondas.length,
      'N = ' + n + ': --fragmento --sin-correr dice los mismos nombres, todos y una vez'
      + (detalle.length ? ' · ' + detalle.join('; ') : ''));
  }

  /* Una lista ya elegida (lo que haría --cambios) se reparte ella, no
     la tanda entera. Con menos sondas que fragmentos, los que sobran
     quedan vacíos y salen en verde. */
  {
    const sub = ['verifica-arranque-sw', 'verifica-buscador', 'verifica-portada'];
    const partes = cs.repartirFragmentos(sub, 10, tabla);
    const juntas = [];
    let vaciosVerdes = 0;
    let mal = false;
    for (let i = 1; i <= 10; i++) {
      const cap = await capturar(() => cs.main(
        ['navegador', '--fragmento', i + '/10', '--sin-correr'],
        { sondas: sub }));
      const leido = leerFragmento(cap.texto);
      if (cap.codigo !== 0 || !igual(leido.sondas, partes[i - 1])) mal = true;
      if (!leido.sondas.length) {
        if (cap.codigo === 0 && cap.texto.includes('no tiene sondas')) vaciosVerdes++;
        else mal = true;
      }
      juntas.push(...leido.sondas);
    }
    const uni = new Set(juntas);
    ok(!mal && juntas.length === uni.size && sub.every(s => uni.has(s)) && uni.size === sub.length,
      'con una lista ya elegida, los fragmentos salen de esa lista y no de la tanda completa');
    ok(vaciosVerdes === 7, 'los 7 fragmentos que no alcanzaron sonda salen en verde y lo dicen (' + vaciosVerdes + ')');
  }

  {
    const malos = [
      ['--fragmento', '1/10'],
      ['navegador', '--fragmento', '0/10'],
      ['navegador', '--fragmento', '11/10'],
      ['navegador', '--fragmento', '3-10'],
      ['navegador', '--fragmento']
    ];
    const codigos = malos.map(args => correrCli(args.concat(['--sin-correr'])).status);
    ok(codigos.every(c => c === 2), 'un --fragmento mal escrito, o en las rápidas, sale con código 2 (' + codigos.join(', ') + ')');
  }

  console.log(fallos ? '\n✘ ' + fallos + ' fallo(s) en el reparto por fragmentos' : '\n✓ Los fragmentos, juntos, son todas las sondas de navegador y ninguna está de más');
  if (fallos) process.exit(1);
})().catch(e => { console.error('✘ ' + (e && e.stack || e)); process.exit(1); });
