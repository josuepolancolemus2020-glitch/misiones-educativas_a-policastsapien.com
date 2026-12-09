#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Corre las sondas de una vez
   ------------------------------------------------------------
   Hasta hoy las sondas estaban escritas y nadie las corría todas:
   había que acordarse de cuál tocaba, y en CLAUDE.md hay nueve
   listas distintas de «antes de publicar, corre esto». Lo que
   pasaba es lo previsible: se corría la de lo que uno acababa de
   tocar y las demás se quedaban rojas meses sin que nadie lo
   supiera. Cuando por fin se corrieron todas había tres en rojo,
   y ninguna era de esta semana.

   Se corren en dos tandas porque cuestan cosas muy distintas:

     node _dev/corre-sondas.js            → las rápidas (npm test)
     node _dev/corre-sondas.js navegador  → las de Playwright
     node _dev/corre-sondas.js navegador --cambios origin/main
                                          → solo las de Playwright que
                                            tienen que ver con lo que
                                            cambió contra esa base (es
                                            lo que corre un pull request)
     node _dev/corre-sondas.js navegador --fragmento 3/10
                                          → solo el fragmento 3 de 10
     … --cambios origin/main --fragmento 3/10
                                          → primero elige por el cambio
                                            y DESPUÉS reparte esa lista
     … --fragmento 3/10 --sin-correr      → dice cuáles le tocan y para

   Las rápidas solo leen archivos: tardan segundos y caben en
   cada empujón. Las del navegador abren Chromium, miden hojas
   impresas y cuentan páginas de PDF. Juntas ya no caben en una
   sola fila: el 9 de diciembre de 2026 la tanda completa tardó
   88 minutos y la de la noche se canceló a los 90. Por eso se
   reparten en fragmentos (--fragmento i/N, i desde 1).

   El reparto usa los segundos de _dev/tiempos-sondas.json (medidos
   en la corrida 48220960031). La que no esté en la tabla vale 60 s.
   Se ordenan de la más lenta a la más corta y cada una va al
   fragmento con menos segundos acumulados; si empatan, al de
   número menor. Misma lista, mismos fragmentos: es determinista,
   y entre todos salen todas, una sola vez. Un fragmento al que
   no le toca ninguna sale en verde y lo dice.

   En GitHub son 10 fragmentos a la vez, cada uno con tope de 20
   minutos. Un commit nuevo cancela la corrida vieja de esa rama;
   la de main y la de la noche no se cancelan.

   El servidor estático lo levanta y lo baja esta misma
   herramienta: era el paso que más se olvidaba, y una sonda sin
   servidor no dice «falta el servidor», dice que la página está
   rota.
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn, spawnSync } = require('child_process');

const DIR = __dirname;
const RAIZ = path.resolve(DIR, '..');
/* Lo que no está medido en tiempos-sondas.json. 60 s es bastante para
   no juntar todas las nuevas en un solo fragmento, y poco para no
   inflar uno que ya va justo. */
const TIEMPO_POR_DEFECTO = 60;

/* Lo que vive en _dev/ y NO es una sonda. Se nombra una por una y con su
   motivo: descubrirlas solas por el nombre acabaría dejando fuera una sonda
   nueva por llamarse distinto, que es justo el fallo que esto viene a tapar. */
const NO_SON_SONDAS = {
  'servidor-estatico':      'es el servidor; lo levanta esta herramienta',
  'corre-sondas':           'es esta misma herramienta',
  'lib-sonda-3d':           'es una biblioteca que usan las sondas de los juegos',
  'lib-navegador':          'es quien abre el navegador; no comprueba nada',
  'lib-formas':             'carga una misión y le saca sus formas de examen; la usan genera-formas-oro y verifica-formas-oro',
  'lib-analitica':          'guarda la etiqueta de Cloudflare Web Analytics que usan los armadores de fichas y las sondas',
  'lib-ficha':              'lee una ficha imprimible (sus preguntas y su pauta) y guarda la regla de la copia; la usan dos sondas y el armador',
  'genera-formas-oro':      'ESCRIBE la referencia de las formas congeladas; se corre a mano y se niega a sobrescribir',
  'conecta-banco-grande':   'CAMBIA el genEval de una misión de archivo propio para que le pida al motor el banco grande; se corre a mano',
  'three-de-mentira':       'es el Three.js de mentira de esas sondas',
  'estado':                 'lleva la cuenta de la auditoría, no comprueba nada',
  'playwright-abrir':       'es un ayudante de la auditoría',
  'wf-auditoria':           'es un flujo de la auditoría',
  'wf-priorizar':           'es un flujo de la auditoría',
  'arma-ficha':             'ESCRIBE la ficha de una misión desde su bloque (misiones/<carpeta>/js/ficha.js); se corre a mano',
  'arma-ficha-fin-de-grado':'ESCRIBE la ficha; se corre a mano y pide el grado',
  'reparte-hojas-ficha':    'ESCRIBE las fichas; se corre a mano',
  'reparte-respuestas':     'ESCRIBE los bancos de una misión; se corre a mano y pide la carpeta',
  'repagina-ficha':         'ESCRIBE una ficha; pide el nombre',
  'genera-qr-mision':       'genera los QR; es de Python y pide ids',
  'genera-iconos-app':      'ESCRIBE los iconos de la app instalada; es de Python',
  'dcnb-a-markdown':        'convierte el currículo; es de Python',
  'barrido-en':             'pide la misión que se quiere barrer',
  'verifica-mision-nueva':  'pide la carpeta de la misión nueva',
  'verifica-bancos-en':     'pide la misión cuyos bancos se comparan',
  'verifica-ficha-paginas': 'cuenta las hojas de UNA ficha o de las 74: va aparte, tarda minutos',
  /* Ya abre el navegador con lib-navegador y arranca aquí y en GitHub; lo
     que la deja fuera es que revisa UNA misión, la que se le pasa. */
  'verifica-mision-navegador': 'pide la misión que se quiere revisar',
  'arma-fichas-ia':         'ESCRIBE las cuatro fichas de la Ruta de la Máquina que Aprende; se corre a mano',
  'arma-ficha-mundo':       'ESCRIBE la ficha de la unidad 3 de Filosofía desde js/data/filosofia-mundo.js; se corre a mano',
  'arma-ficha-saber':       'ESCRIBE la ficha de la unidad 4 de Filosofía desde js/data/filosofia-saber.js; se corre a mano',
  'arma-ficha-lenguaje':    'ESCRIBE la ficha de la unidad 5 de Filosofía desde js/data/filosofia-lenguaje.js; se corre a mano',
  /* Mide, no comprueba: ordena las misiones por cuánto le falta a su relato
     y SIEMPRE sale en cero, porque si un relato está bien escrito lo decide
     una persona leyéndolo. Una línea verde que no puede ponerse roja no es
     una sonda: es ruido dentro de la tanda, y enseña a no mirarla. */
  'mide-relato':            'MIDE el relato para saber por dónde leer; no falla nunca, es de juicio',
  /* Mide cuánto cuesta leer (INFLESZ, palabras por frase, tramo más largo) y
     compara contra misiones de primaria. Tampoco falla: es la regla con la
     que se decide, no la sonda. La sonda que sí se pone roja es
     verifica-legibilidad-ia, que le pide a la ruta de IA las metas medidas. */
  'mide-legibilidad':       'MIDE cuánto cuesta leer una misión; no falla nunca, es la vara',
  /* Imprime las 168 hojas de examen con el centro y cuenta páginas por
     tamaño de logo. Tarda minutos y no falla: con ella se eligió el
     tamaño, y la que se pone roja es verifica-encabezado-centro-navegador. */
  'mide-paginas-encabezado': 'MIDE las páginas de las 168 hojas por tamaño de logo; tarda minutos, no falla'
};

/* verifica-correo-publicado entra en la tanda rápida (no está en la lista de
   arriba). Lee lo que se publica y se pone roja si vuelve el Gmail personal
   o el correo de la cuenta. */

/* ── qué sondas hay ──────────────────────────────────────────── */
/* Una sonda es «de navegador» si pide el ayudante que lo abre —o Playwright
   directo, por si alguna vuelve a hacerlo—. Se miró antes solo por
   `require('playwright')`, y el día que las sondas pasaron a pedir el ayudante
   las 24 se colaron en la tanda rápida y salieron rojas de golpe: sin servidor,
   una sonda no dice «falta el servidor», dice que la página está rota. */
const conNavegador = n => /require\((['"])(playwright|\.\/lib-navegador)\1\)/.test(
  fs.readFileSync(path.join(DIR, n + '.js'), 'utf8'));

function listarSondas(modo) {
  return fs.readdirSync(DIR)
    .filter(f => f.endsWith('.js'))
    .map(f => f.slice(0, -3))
    .filter(n => !(n in NO_SON_SONDAS))
    .sort()
    .filter(n => (modo === 'navegador') === conNavegador(n));
}

/* ── fragmentos: la tanda de navegador partida por tiempo ───── */
function cargarTiempos() {
  const tabla = JSON.parse(fs.readFileSync(path.join(DIR, 'tiempos-sondas.json'), 'utf8'));
  if (!tabla || typeof tabla !== 'object' || Array.isArray(tabla)) {
    throw new Error('tiene que ser un objeto de sonda → segundos');
  }
  return tabla;
}

function segundosDe(nombre, tabla) {
  const n = tabla ? tabla[nombre] : undefined;
  return typeof n === 'number' && Number.isFinite(n) && n > 0 ? n : TIEMPO_POR_DEFECTO;
}

/* i/N con i y N desde 1. «3/10» es el tercero de diez. Cualquier otra
   forma se rechaza: un fragmento mal leído correría de más o de menos. */
function parseFragmento(raw) {
  const m = /^([1-9]\d*)\/([1-9]\d*)$/.exec(raw || '');
  if (!m) return { error: '--fragmento pide i/N, con i y N desde 1 (por ejemplo 3/10). Llegó: ' + JSON.stringify(raw) };
  const i = Number(m[1]);
  const n = Number(m[2]);
  if (i > n) return { error: '--fragmento ' + raw + ': el fragmento ' + i + ' no cabe en ' + n + '.' };
  return { i, n };
}

/* De la más lenta a la más corta; a igual tiempo, por nombre. Cada una
   cae en el fragmento con menos segundos ya asignados y, si empatan, en
   el de número menor. Así el resultado no depende del orden de lectura
   del disco ni de cuál fragmento pregunte primero. */
function repartirFragmentos(nombres, n, tabla) {
  if (!Number.isInteger(n) || n < 1) throw new Error('N de fragmentos tiene que ser un entero desde 1');
  const ordenadas = nombres.slice().sort((a, b) => {
    const d = segundosDe(b, tabla) - segundosDe(a, tabla);
    if (d) return d;
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
  });
  const fragmentos = Array.from({ length: n }, () => []);
  const carga = Array.from({ length: n }, () => 0);
  for (const nombre of ordenadas) {
    let mejor = 0;
    for (let k = 1; k < n; k++) if (carga[k] < carga[mejor]) mejor = k;
    fragmentos[mejor].push(nombre);
    carga[mejor] += segundosDe(nombre, tabla);
  }
  return fragmentos;
}

/* Lo que se imprime antes de correr, y también con --sin-correr: el
   número de fragmento y, una por línea, las sondas que le tocaron. */
function textoFragmento(i, n, lista, tabla) {
  const lineas = ['', '════════ FRAGMENTO ' + i + ' de ' + n + ' ════════', '', '· fragmento ' + i + '/' + n];
  if (!lista.length) {
    lineas.push('· sin sondas', '', '✅ El fragmento ' + i + ' de ' + n + ' no tiene sondas.', '');
    return lineas.join('\n');
  }
  lista.forEach(nombre => lineas.push('· sonda ' + nombre));
  const seg = lista.reduce((s, nombre) => s + segundosDe(nombre, tabla), 0);
  lineas.push('', '· ' + lista.length + ' sonda(s), unos ' + seg + ' s según la tabla (de la más lenta a las que cupieron aquí).', '');
  return lineas.join('\n');
}

/* ============================================================
   ── En un pull request, solo lo que cambió ──────────────────────

   La tanda de navegador entera tarda más de una hora en GitHub. En un
   pull request que toca UNA misión, correrla toda es esperar una hora
   para enterarse de cosas que ese cambio no pudo romper, y lo que pasa
   después es lo previsible: se deja de esperar el resultado.

   Con `--cambios <base>` se elige. La regla, en orden:

   1. Lo que solo cambió el sello de versión (`?v=NN`, `CACHE_NAME`) no
      cuenta: la regla 1 de CLAUDE.md lo sube en TODO cambio, así que si
      contara, todo pull request correría la tanda entera.
   2. Lo compartido pide la tanda COMPLETA: js/, css/ de la raíz, sw.js,
      index.html, mision.html (la puerta de todas las misiones), las
      bibliotecas de las sondas, el servidor, esta herramienta y el flujo
      de GitHub.
   3. Una misión (o su ficha, o su QR) pide las sondas que la NOMBRAN
      —en su propio texto o en los archivos de _dev/ que piden con
      require— y además las que RECORREN todas las misiones o el
      catálogo, porque esas también la abren aunque no la nombren.
   4. Cualquier otro archivo pide las sondas que lo nombran.
   5. Si nadie lo nombra: lo de _dev/ (bocetos, fuentes, herramientas a
      mano) y la documentación no piden ninguna; cualquier otra cosa del
      sitio pide la tanda COMPLETA, porque no se sabe qué la prueba.

   Ante la duda, más sondas y no menos: si git no puede comparar, si la
   base no existe o si no salió ningún archivo, se corre todo.

   --fragmento se aplica DESPUÉS de esta elección. Primero queda la
   lista (la completa o la del cambio) y esa lista es la que se reparte.
   ============================================================ */

/* Lo que se sirve a todas las páginas: si cambió, cualquier sonda puede
   salir distinta y no hay forma segura de saber cuál. */
function esCompartido(rel) {
  if (rel.startsWith('.github/')) return 'es el flujo de GitHub';
  if (rel.startsWith('js/')) return 'es js/ compartido (fuera de misiones/)';
  if (rel.startsWith('css/')) return 'es css/ global';
  if (rel === 'sw.js') return 'es el service worker de todas las páginas';
  if (rel === 'index.html') return 'es la portada y Mi aula';
  if (rel === 'mision.html') return 'es la puerta de todas las misiones';
  if (rel === 'package.json') return 'dice cómo se corren las sondas';
  if (/^_dev\/lib-[^/]+\.js$/.test(rel)) return 'es una biblioteca de las sondas';
  if (rel === '_dev/corre-sondas.js') return 'es esta misma herramienta';
  if (rel === '_dev/servidor-estatico.js') return 'es el servidor de todas las sondas';
  return '';
}

/* Lo que no se publica ni lo abre una página: si ninguna sonda lo nombra,
   no hay sonda de navegador que pueda ponerse roja por él. */
function esFueraDelSitio(rel) {
  if (/\.md$/i.test(rel)) return 'es documentación';
  if (/^(docs|_privado|pruebas-dispositivos)\//.test(rel)) return 'es documentación o va fuera del sitio';
  if (/^(LICENSE|\.gitignore)$/.test(rel)) return 'es documentación';
  if (rel.startsWith('_dev/')) return 'es de _dev/ (boceto, fuente o herramienta a mano)';
  return '';
}

const SIN_SELLO = t => t
  .replace(/\?v=\d+/g, '?v=N')
  .replace(/(const\s+CACHE_NAME\s*=\s*['"][^'"]*?)\d+(['"])/, '$1N$2');

function git(args) {
  const r = spawnSync('git', ['-c', 'core.quotepath=off'].concat(args),
    { cwd: RAIZ, encoding: 'utf8', maxBuffer: SALIDA_MAX });
  if (r.error) throw r.error;
  if (r.status !== 0) throw new Error((r.stderr || '').trim().split('\n')[0] || 'git falló');
  return r.stdout;
}

/* Si lo único distinto contra la base es el número del sello. Solo se mira
   en texto; una imagen nunca es «solo sello». */
function soloSello(rel, comun) {
  if (!/\.(html|js|css|json)$/.test(rel)) return false;
  const aqui = path.join(RAIZ, rel);
  if (!fs.existsSync(aqui)) return false;
  let antes;
  try { antes = git(['show', comun + ':' + rel]); } catch (_) { return false; }
  const ahora = fs.readFileSync(aqui, 'utf8');
  return antes !== ahora && SIN_SELLO(antes) === SIN_SELLO(ahora);
}

/* El texto de una sonda incluye el de lo que pide de _dev/ con require:
   la del motor de La Célula no nombra la carpeta, la nombra
   verifica-motor-arranque.js, que es quien la pide. lib-navegador no se
   sigue: lo piden todas y nombra las carpetas de las misiones del maestro
   solo para abrirlas con cuenta. */
function textoDe(nombre, visto) {
  visto = visto || new Set();
  if (visto.has(nombre)) return '';
  visto.add(nombre);
  const f = path.join(DIR, nombre + '.js');
  if (!fs.existsSync(f)) return '';
  const t = fs.readFileSync(f, 'utf8');
  let mas = '';
  const re = /require\(\s*['"]\.\/([^'"]+?)(?:\.js)?['"]\s*\)/g;
  let m;
  while ((m = re.exec(t))) if (m[1] !== 'lib-navegador') mas += '\n' + textoDe(m[1], visto);
  return t + mas;
}

/* «Recorre»: lista una carpeta o carga el catálogo en Node, así que puede
   abrir cualquier misión o ficha sin nombrarla. Se busca en grande a
   propósito: una de más tarda unos minutos, una de menos deja pasar el
   error. */
const RECORRE = /readdirSync|readdir\(|misiones\.js|catalogo-misiones/;

function carpetasDeSlug(slug) {
  const dir = path.join(RAIZ, 'misiones');
  if (!slug || !fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(c => c === slug || c.endsWith('-' + slug));
}

/* Las palabras con que una sonda puede nombrar una misión: su carpeta y
   las páginas de su raíz (menos index.html, que lo tiene cualquiera). */
function nombresDeMision(carpeta) {
  const n = new Set([carpeta]);
  const dir = path.join(RAIZ, 'misiones', carpeta);
  if (fs.existsSync(dir)) fs.readdirSync(dir)
    .filter(f => f.endsWith('.html') && f !== 'index.html').forEach(f => n.add(f));
  return [...n];
}

function elegirPorCambios(candidatas, base) {
  let comun = '', archivos;
  const todasYa = (por, detalle) => ({ sondas: candidatas, completa: true, por, archivos: detalle || [], comun });
  if (!base) return todasYa(['--cambios sin base: no hay contra qué comparar']);

  try {
    comun = git(['merge-base', base, 'HEAD']).trim();
    const cambiados = git(['diff', '--name-only', '--no-renames', '-z', comun]).split('\0');
    const nuevos = git(['ls-files', '--others', '--exclude-standard', '-z']).split('\0');
    archivos = [...new Set(cambiados.concat(nuevos).filter(Boolean))].sort();
  } catch (e) {
    return todasYa(['no se pudo comparar con «' + base + '»: ' + e.message]);
  }
  if (!archivos.length) return todasYa(['no salió ningún archivo cambiado contra «' + base + '»']);

  const texto = {};
  candidatas.forEach(n => { texto[n] = textoDe(n); });
  const recorren = candidatas.filter(n => RECORRE.test(texto[n]));

  const elegidas = new Map();               // sonda → motivos
  const elegir = (n, por) => { if (!elegidas.has(n)) elegidas.set(n, new Set()); elegidas.get(n).add(por); };
  const completa = [];
  const detalle = [];                       // [archivo, qué se hizo con él]

  for (const rel of archivos) {
    if (soloSello(rel, comun)) { detalle.push([rel, 'solo cambió el sello de versión: no pide sondas']); continue; }

    const compartido = esCompartido(rel);
    if (compartido) { completa.push(rel + ' ' + compartido); detalle.push([rel, compartido + ' → tanda COMPLETA']); continue; }

    const nombres = new Set();
    let carpetas = [];                      // las misiones a las que pertenece
    let abreTodas = '';                     // si además piden las que recorren
    let propia = false;
    const partes = rel.split('/');
    const archivo = partes[partes.length - 1];

    if (partes[0] === 'misiones' && partes.length > 2) {
      carpetas = [partes[1]];
    } else if (partes[0] === 'fichas') {
      nombres.add(rel);
      if (archivo !== 'index.html') { nombres.add(archivo); nombres.add(archivo.replace(/\.html$/, '')); }
      carpetas = carpetasDeSlug((archivo.match(/^ficha-(.+)\.html$/) || [])[1]);
      abreTodas = 'recorre todas las fichas o misiones';
    } else if (partes[0] === 'img' && /^qr-mision-.+\.png$/.test(archivo)) {
      nombres.add(rel); nombres.add(archivo);
      carpetas = carpetasDeSlug(archivo.replace(/^qr-mision-|\.png$/g, ''));
    } else if (partes[0] === '_dev') {
      const sinDev = partes.slice(1).join('/');
      if (partes.length === 2 && candidatas.includes(sinDev.replace(/\.js$/, ''))) {
        elegir(sinDev.replace(/\.js$/, ''), 'cambió la sonda misma'); propia = true;
      }
      /* El nombre suelto solo vale en la raíz de _dev/: dentro de una
         subcarpeta, «README.md» es el de cualquiera. */
      nombres.add(sinDev); if (partes.length === 2) nombres.add(archivo);
      if (partes.length > 2) ['/', "'", '"'].forEach(c => nombres.add(c === '/' ? partes[1] + '/' : c + partes[1] + c));
    } else {
      nombres.add(rel); nombres.add(archivo);
    }
    if (carpetas.length) {
      carpetas.forEach(c => nombresDeMision(c).forEach(x => nombres.add(x)));
      abreTodas = 'recorre todas las misiones o el catálogo';
    }

    const porNombre = [];
    for (const n of candidatas) {
      const dice = [...nombres].find(x => x.length >= 6 && texto[n].includes(x));
      if (dice) { elegir(n, 'nombra «' + dice + '»'); porNombre.push(n); }
    }
    if (abreTodas) recorren.forEach(n => elegir(n, abreTodas));

    if (porNombre.length || abreTodas || propia) {
      const que = [];
      if (carpetas.length) que.push('misión ' + carpetas.join(', '));
      if (propia) que.push('es una sonda de navegador: se corre ella');
      if (porNombre.length) que.push(porNombre.length + ' sonda(s) lo nombran');
      if (abreTodas) que.push(recorren.length + ' recorren todas');
      detalle.push([rel, que.join(' · ')]);
      continue;
    }

    const fuera = esFueraDelSitio(rel);
    if (fuera) { detalle.push([rel, fuera + ': ninguna sonda de navegador lo usa']); continue; }
    completa.push(rel + ' es del sitio y ninguna sonda lo nombra: no se sabe qué lo prueba');
    detalle.push([rel, 'del sitio y nadie lo nombra → tanda COMPLETA']);
  }

  if (completa.length) return todasYa(completa, detalle);
  return {
    sondas: candidatas.filter(n => elegidas.has(n)),
    completa: false,
    por: candidatas.filter(n => elegidas.has(n)).map(n => [n, [...elegidas.get(n)].join('; ')]),
    archivos: detalle,
    base, comun
  };
}

/* Lo primero que se lee en el registro: qué se eligió y por qué. Una
   elección callada es igual de peligrosa que una lista de exclusiones
   callada. */
function contarEleccion(e, total, base) {
  console.log(`\n════════ QUÉ SE CORRE · --cambios ${base || '(sin base)'} ════════\n`);
  if (e.comun) console.log('· base común: ' + e.comun.slice(0, 10));
  if (e.archivos.length) {
    console.log(`· ${e.archivos.length} archivo(s) cambiado(s):`);
    const ancho = Math.min(60, Math.max(...e.archivos.map(a => a[0].length)));
    e.archivos.forEach(([f, que]) => console.log('    ' + f.padEnd(ancho) + '  ' + que));
  }
  if (e.completa) {
    console.log(`\n· se corre la tanda COMPLETA (${total}) porque:`);
    e.por.forEach(p => console.log('    – ' + p));
    return;
  }
  if (!e.sondas.length) {
    console.log(`\n· 0 de ${total}: lo que cambió no lo abre ninguna sonda de navegador (solo _dev/, documentación o el sello).`);
    return;
  }
  console.log(`\n· se corren ${e.sondas.length} de ${total}:`);
  const ancho = Math.max(...e.por.map(p => p[0].length));
  e.por.forEach(([n, por]) => console.log('    ' + n.padEnd(ancho) + '  ' + por));
  console.log(`  (las otras ${total - e.sondas.length} quedan para la corrida de la noche, que las corre todas)`);
}

/* ── el servidor, si hace falta ──────────────────────────────── */
function esperarPuerto(intentos) {
  return new Promise((listo, falla) => {
    const probar = quedan => {
      const req = http.get('http://localhost:8123/index.html', r => { r.resume(); listo(); });
      req.on('error', () => quedan > 0 ? setTimeout(() => probar(quedan - 1), 300) : falla(new Error('el servidor no levantó')));
      req.setTimeout(1000, () => req.destroy());
    };
    probar(intentos);
  });
}

/* ── correr una ──────────────────────────────────────────────── */
/* ⚠️ Cuánto se le deja escribir a una sonda, y qué se dice si se la corta.
   `spawnSync` guarda de fábrica UN mega de lo que escribe la sonda y, al
   pasarse, la MATA sin decir nada: se queda con lo que llevaba leído y
   devuelve `status: null`. La de las animaciones escribe 1,7 MB —86
   animaciones, casi diecinueve mil renglones— y el 2 de octubre de 2026
   salió roja así, en GitHub y otra vez a mano: cuarenta ✓ debajo de «LO
   QUE FALLÓ» y ni un ✘. Se le echó la culpa a la máquina cargada, y era
   esta herramienta, que la cortaba al pasar del mega. Ahora se le dejan
   64, y si de todos modos se la corta —por lo que escribe o por el
   tiempo— se DICE: una sonda cortada tiene que contarlo igual que una
   que revienta. */
const SALIDA_MAX = 64 * 1024 * 1024;
const TIEMPO_MAX = 15 * 60 * 1000;

function porQueSeCorto(r) {
  if (r.error && r.error.code === 'ENOBUFS') return 'escribió más de ' + (SALIDA_MAX / 1048576) + ' MB';
  if (r.error && r.error.code === 'ETIMEDOUT') return 'pasó de ' + (TIEMPO_MAX / 60000) + ' minutos';
  if (r.error) return r.error.message;
  if (r.signal) return 'la paró la señal ' + r.signal;
  return '';
}

/* La rama base de --cambios es cosa de esta herramienta, no de las sondas:
   no se les hereda. El 6 de diciembre de 2026 el flujo la pasó como BASE,
   que es el nombre con que diecinueve sondas leen la dirección del
   servidor, y las diecinueve abrieron «origin/main/…». */
const ENTORNO_SONDAS = Object.assign({}, process.env);
delete ENTORNO_SONDAS.METAS_RAMA_BASE;

function correr(nombre) {
  const t0 = Date.now();
  const r = spawnSync(process.execPath, [path.join(DIR, nombre + '.js')],
    { cwd: RAIZ, env: ENTORNO_SONDAS, encoding: 'utf8', timeout: TIEMPO_MAX, maxBuffer: SALIDA_MAX });
  const seg = ((Date.now() - t0) / 1000).toFixed(0);
  const corte = porQueSeCorto(r);
  const salida = (r.stdout || '') + (r.stderr || '') +
    (corte ? '\n✘ No terminó: la cortó corre-sondas porque ' + corte + '.' : '');
  return { nombre, ok: r.status === 0, seg, salida, corte };
}

/* `opciones.sondas` la usa la sonda de los fragmentos para probar un
   reparto con una lista ya elegida, sin abrir el navegador. La línea de
   comandos no la pasa: ahí la lista sale de _dev/. */
async function main(argv, opciones) {
  argv = argv || process.argv.slice(2);
  opciones = opciones || {};
  const modo = (argv[0] && !argv[0].startsWith('--') ? argv[0] : 'rapidas').toLowerCase();
  const iCam = argv.indexOf('--cambios');
  const baseCambios = iCam >= 0 ? (argv[iCam + 1] || '') : null;
  const sinCorrer = argv.includes('--sin-correr');
  const iFrag = argv.indexOf('--fragmento');
  const rawFrag = iFrag >= 0 ? (argv[iFrag + 1] || '') : null;

  if ((baseCambios !== null || rawFrag !== null) && modo !== 'navegador') {
    console.error('✘ ' + (rawFrag !== null ? '--fragmento' : '--cambios') + ' solo va con la tanda de navegador: las rápidas tardan segundos y se corren todas.');
    return 2;
  }

  let frag = null;
  if (rawFrag !== null) {
    frag = parseFragmento(rawFrag);
    if (frag.error) { console.error('✘ ' + frag.error); return 2; }
  }

  let tabla = null;
  if (frag) {
    try { tabla = cargarTiempos(); }
    catch (e) { console.error('✘ No se pudo leer _dev/tiempos-sondas.json: ' + e.message); return 1; }
  }

  let sondas = opciones.sondas ? opciones.sondas.slice() : listarSondas(modo);

  /* Primero la lista (completa o la del cambio) y después el fragmento.
     Al revés, un cambio chico repartiría la tanda entera y luego tiraría
     casi todo. */
  if (baseCambios !== null && !opciones.sondas) {
    const e = elegirPorCambios(sondas, baseCambios);
    contarEleccion(e, sondas.length, baseCambios);
    sondas = e.sondas;
    if (!sondas.length) {
      console.log('\n✅ Ninguna sonda de navegador tiene que ver con estos cambios: no se corre ninguna.\n');
      return 0;
    }
  }

  if (frag) {
    sondas = repartirFragmentos(sondas, frag.n, tabla)[frag.i - 1];
    console.log(textoFragmento(frag.i, frag.n, sondas, tabla));
    if (!sondas.length) return 0;
  }

  if (sinCorrer) { console.log('\n· --sin-correr: aquí se para.\n'); return 0; }

  console.log(`\n════════ SONDAS · ${modo} · ${sondas.length} ════════\n`);

  let servidor = null;
  if (modo === 'navegador') {
    servidor = spawn(process.execPath, [path.join(DIR, 'servidor-estatico.js')],
      { cwd: RAIZ, stdio: 'ignore' });
    try { await esperarPuerto(30); console.log('· servidor estático en pie\n'); }
    catch (e) { console.error('✘ ' + e.message); servidor.kill(); return 1; }
  }

  const rojas = [];
  for (const n of sondas) {
    process.stdout.write('  ' + n.padEnd(42));
    const r = correr(n);
    console.log((r.ok ? '✔' : '✘') + '  ' + r.seg + 's' + (r.corte ? '  · cortada: ' + r.corte : ''));
    if (!r.ok) rojas.push(r);
  }

  if (servidor) servidor.kill();

  /* Lo que se saltó se DICE. Una lista silenciosa de exclusiones es la forma
     más fácil de que una sonda se quede fuera un año sin que nadie lo note. */
  const saltadas = Object.keys(NO_SON_SONDAS).filter(n => fs.existsSync(path.join(DIR, n + '.js')));
  console.log(`\n· fuera de la tanda (${saltadas.length}): ` + saltadas.join(', '));

  if (rojas.length) {
    console.log('\n──────── LO QUE FALLÓ ────────');
    rojas.forEach(r => {
      console.log('\n✘ ' + r.nombre + '\n');
      console.log(r.salida.split('\n').slice(-40).join('\n'));
    });
    console.log(`\n❌ ${rojas.length} de ${sondas.length} en rojo.\n`);
    return 1;
  }
  console.log(`\n✅ Las ${sondas.length} sondas ${modo === 'navegador' ? 'de navegador ' : ''}en verde.\n`);
  return 0;
}

if (require.main === module) {
  main().then(codigo => { if (codigo) process.exit(codigo); })
    .catch(e => { console.error('✘ ' + (e && e.stack || e)); process.exit(1); });
}

module.exports = {
  listarSondas,
  repartirFragmentos,
  cargarTiempos,
  segundosDe,
  parseFragmento,
  textoFragmento,
  main,
  TIEMPO_POR_DEFECTO
};
