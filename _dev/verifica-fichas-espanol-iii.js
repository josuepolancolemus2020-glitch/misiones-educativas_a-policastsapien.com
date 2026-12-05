#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Las fichas de Español de III Ciclo y de Media, y su QR
   ------------------------------------------------------------
   Las seis misiones de Español del primer parcial (N1 a N6) tienen
   cada una su ficha impresa, armada por el motor de fichas
   (`_dev/arma-ficha.js`) desde el bloque de la misión, con un
   código QR en la portada. La ficha se fotocopia cuarenta veces y
   se va a la casa: lo que aquí se vigila es lo que nadie comprueba
   hasta que el papel ya está repartido.

   1. LA FICHA SALE DEL MOTOR. Cada misión tiene su bloque
      (`misiones/<carpeta>/js/ficha.js`) y la ficha publicada es,
      letra por letra, la que el armador saca de él. Una corrección
      hecha a mano en `fichas/` se pierde en el siguiente armado, y
      mientras tanto la pauta impresa dice otra cosa que el bloque.

   2. EL QR LLEVA A SU MISIÓN, Y SE LEE. Las sondas que ya había
      comprueban que el PNG existe; ninguna lo abría. Aquí se lee el
      dibujo (módulo por módulo, como lo hace el teléfono de la
      familia) y la dirección que sale tiene que ser la pública de
      ESA misión: https://metas.policastsapien.com/ + su ruta en el
      catálogo. Un QR con el nombre correcto y la dirección de otra
      misión pasaba todas las sondas.
      El lector va aquí dentro y no en un paquete: las sondas rápidas
      son Node pelado y el proyecto no tiene dependencias. No corrige
      errores: un QR recién generado no trae ninguno, y si los bloques
      no cuadran con su código Reed-Solomon se dice que el dibujo está
      dañado. `_dev/genera-qr-mision.py --revisa` sigue siendo la
      revisión de todo el catálogo, con su lector de Python.

   3. LA MISIÓN ENLAZA SU FICHA DESDE RECURSOS. El enlace está dentro
      de la sección Recursos (`#s-recursos`), lleva a la ficha de esa
      misión y no a la de la vecina, y la cantidad de páginas que
      anuncia es la que el armador cuenta. La página no carga el
      bloque: el alumno no descarga la ficha para jugar.

   4. EL ÍNDICE DE FICHAS las nombra a todas.

   Desde el 2 de diciembre de 2026 vigila también la ficha de la primera
   misión de Español de Educación Media (figuras retóricas en la poesía),
   que nació con el mismo motor y el mismo patrón. Por eso ya no cuenta
   «seis»: cuenta las carpetas de su lista. El archivo conserva su nombre
   porque `npm test` y el plan de Español lo conocen así. Desde el 3 de
   diciembre de 2026 entra la segunda de Media (técnicas grupales y
   entrevista).

   La sonda se ensaya a sí misma al final: un QR cruzado, un dibujo
   con un módulo cambiado, un enlace fuera de Recursos y una ficha
   retocada a mano tienen que ponerla en rojo.

   Uso:  node _dev/verifica-fichas-espanol-iii.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const zlib = require('zlib');
const A = require('./arma-ficha.js');

const RAIZ = path.resolve(__dirname, '..');
const SITIO = 'https://metas.policastsapien.com/';
const CARPETAS = [
  '3ciclo-n1-conversacion',
  '3ciclo-n2-cuento',
  '3ciclo-n3-periodico',
  '3ciclo-n4-leer-para-investigar',
  '3ciclo-n5-escribir',
  '3ciclo-n6-palabras',
  /* Educación Media: misma Ruta de la Palabra, mismo motor de fichas. */
  'media-figuras-retoricas',
  'media-tecnicas-grupales',
  'media-publicidad-propaganda'
];
const N = CARPETAS.length;

let fallos = 0;
const ok = (nombre, cond, detalle) => {
  console.log((cond ? '  ✔ ' : '  ✘ ') + nombre);
  if (!cond) { fallos++; if (detalle && detalle.length) console.log(detalle.slice(0, 12).map(x => '      ' + x).join('\n')); }
};

/* ═══════════ EL LECTOR DE QR ═══════════════════════════════════
   Cuatro pasos: abrir el PNG, encontrar la cuadrícula de módulos,
   sacar las palabras en el orden en que se escribieron y leer el
   texto. Lo que no entiende lo dice con un motivo, no con un texto
   a medias: una sonda que lee mal es peor que una que no lee. */

class NoSeLee extends Error {}
const exige = (cond, motivo) => { if (!cond) throw new NoSeLee(motivo); };

/* ── 1. El PNG: de archivo a «¿este píxel es oscuro?» ────────── */
function abrePng(buf) {
  exige(buf.length > 8 && buf.readUInt32BE(0) === 0x89504e47 && buf.readUInt32BE(4) === 0x0d0a1a0a, 'no es un PNG');
  let ancho = 0, alto = 0, hondo = 0, tipo = 0, paleta = null;
  const trozos = [];
  for (let p = 8; p + 8 <= buf.length;) {
    const largo = buf.readUInt32BE(p), nombre = buf.toString('latin1', p + 4, p + 8), datos = buf.subarray(p + 8, p + 8 + largo);
    if (nombre === 'IHDR') {
      ancho = datos.readUInt32BE(0); alto = datos.readUInt32BE(4); hondo = datos[8]; tipo = datos[9];
      exige(datos[12] === 0, 'el PNG es entrelazado');
    } else if (nombre === 'PLTE') paleta = datos;
    else if (nombre === 'IDAT') trozos.push(datos);
    else if (nombre === 'IEND') break;
    p += 12 + largo;
  }
  const canales = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[tipo];
  exige(canales && ancho && alto && (hondo === 8 || (canales === 1 && [1, 2, 4].includes(hondo))), 'PNG de un tipo que este lector no conoce');
  const bitsPx = canales * hondo, pasoByte = Math.max(1, bitsPx >> 3), fila = Math.ceil(ancho * bitsPx / 8);
  const crudo = zlib.inflateSync(Buffer.concat(trozos));
  exige(crudo.length >= alto * (fila + 1), 'el PNG está cortado');
  /* Cada renglón viene «filtrado» contra el de arriba y el píxel de la
     izquierda (los cinco filtros del formato). */
  const px = Buffer.alloc(alto * fila);
  for (let y = 0; y < alto; y++) {
    const f = crudo[y * (fila + 1)], de = y * (fila + 1) + 1, a = y * fila;
    for (let x = 0; x < fila; x++) {
      const izq = x >= pasoByte ? px[a + x - pasoByte] : 0;
      const arr = y ? px[a - fila + x] : 0;
      const esq = y && x >= pasoByte ? px[a - fila + x - pasoByte] : 0;
      let pred = 0;
      if (f === 1) pred = izq;
      else if (f === 2) pred = arr;
      else if (f === 3) pred = (izq + arr) >> 1;
      else if (f === 4) { const p0 = izq + arr - esq, pa = Math.abs(p0 - izq), pb = Math.abs(p0 - arr), pc = Math.abs(p0 - esq); pred = pa <= pb && pa <= pc ? izq : pb <= pc ? arr : esq; }
      else exige(f === 0, 'PNG con un filtro desconocido');
      px[a + x] = (crudo[de + x] + pred) & 255;
    }
  }
  const tope = (1 << hondo) - 1;
  const muestra = (x, y) => hondo === 8 ? px[y * fila + x] : (px[y * fila + ((x * hondo) >> 3)] >> (8 - hondo - ((x * hondo) & 7))) & tope;
  /* Oscuro = tinta. Lo transparente cuenta como papel. */
  const oscuro = (x, y) => {
    if (tipo === 0) return muestra(x, y) * 2 < tope;
    if (tipo === 3) { const i = muestra(x, y) * 3; return paleta[i] + paleta[i + 1] + paleta[i + 2] < 384; }
    const i = y * fila + x * canales;
    if (tipo === 4) return px[i + 1] >= 128 && px[i] < 128;
    if (tipo === 6 && px[i + 3] < 128) return false;
    return px[i] + px[i + 1] + px[i + 2] < 384;
  };
  return { ancho, alto, oscuro };
}

/* ── 2. La cuadrícula: de píxeles a módulos ──────────────────── */
function modulosDe(img) {
  let x0 = img.ancho, y0 = img.alto, x1 = -1, y1 = -1;
  for (let y = 0; y < img.alto; y++) for (let x = 0; x < img.ancho; x++) if (img.oscuro(x, y)) {
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  exige(x1 > x0 && y1 > y0, 'la imagen está en blanco');
  /* El primer renglón del dibujo es el borde de arriba del ojo de la
     esquina: siete módulos de tinta seguidos. De ahí sale el tamaño. */
  let tira = 0;
  while (x0 + tira <= x1 && img.oscuro(x0 + tira, y0)) tira++;
  const lado = tira / 7, n = Math.round((x1 - x0 + 1) / lado);
  exige(Math.abs((y1 - y0) - (x1 - x0)) <= 2 && n >= 21 && (n - 17) % 4 === 0, 'el dibujo no es un QR cuadrado');
  const m = [];
  for (let f = 0; f < n; f++) {
    m.push([]);
    for (let c = 0; c < n; c++) m[f].push(img.oscuro(Math.min(img.ancho - 1, Math.floor(x0 + (c + 0.5) * lado)), Math.min(img.alto - 1, Math.floor(y0 + (f + 0.5) * lado))));
  }
  /* Los tres ojos, donde tienen que estar: si no, la cuadrícula se midió mal. */
  const ojo = (f0, c0) => { for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { const d = Math.max(Math.abs(i - 3), Math.abs(j - 3)); if (m[f0 + i][c0 + j] !== (d !== 2)) return false; } return true; };
  exige(ojo(0, 0) && ojo(0, n - 7) && ojo(n - 7, 0), 'no se encuentran los tres ojos del QR');
  return m;
}

/* Las tablas del formato, versiones 1 a 20 (los QR de las misiones van de
   la 8 a la 12). BLOQUES[versión][nivel] = grupos de [cuántos bloques,
   palabras en total, palabras de datos]; el nivel va por los dos bits con
   que se escribe en el propio QR (0 = M, 1 = L, 2 = H, 3 = Q). Sacadas de
   las constantes de `segno`, el paquete con que se generan. */
const BLOQUES = [null,
  /*  1 */ [[[1,26,16]], [[1,26,19]], [[1,26,9]], [[1,26,13]]],
  /*  2 */ [[[1,44,28]], [[1,44,34]], [[1,44,16]], [[1,44,22]]],
  /*  3 */ [[[1,70,44]], [[1,70,55]], [[2,35,13]], [[2,35,17]]],
  /*  4 */ [[[2,50,32]], [[1,100,80]], [[4,25,9]], [[2,50,24]]],
  /*  5 */ [[[2,67,43]], [[1,134,108]], [[2,33,11],[2,34,12]], [[2,33,15],[2,34,16]]],
  /*  6 */ [[[4,43,27]], [[2,86,68]], [[4,43,15]], [[4,43,19]]],
  /*  7 */ [[[4,49,31]], [[2,98,78]], [[4,39,13],[1,40,14]], [[2,32,14],[4,33,15]]],
  /*  8 */ [[[2,60,38],[2,61,39]], [[2,121,97]], [[4,40,14],[2,41,15]], [[4,40,18],[2,41,19]]],
  /*  9 */ [[[3,58,36],[2,59,37]], [[2,146,116]], [[4,36,12],[4,37,13]], [[4,36,16],[4,37,17]]],
  /* 10 */ [[[4,69,43],[1,70,44]], [[2,86,68],[2,87,69]], [[6,43,15],[2,44,16]], [[6,43,19],[2,44,20]]],
  /* 11 */ [[[1,80,50],[4,81,51]], [[4,101,81]], [[3,36,12],[8,37,13]], [[4,50,22],[4,51,23]]],
  /* 12 */ [[[6,58,36],[2,59,37]], [[2,116,92],[2,117,93]], [[7,42,14],[4,43,15]], [[4,46,20],[6,47,21]]],
  /* 13 */ [[[8,59,37],[1,60,38]], [[4,133,107]], [[12,33,11],[4,34,12]], [[8,44,20],[4,45,21]]],
  /* 14 */ [[[4,64,40],[5,65,41]], [[3,145,115],[1,146,116]], [[11,36,12],[5,37,13]], [[11,36,16],[5,37,17]]],
  /* 15 */ [[[5,65,41],[5,66,42]], [[5,109,87],[1,110,88]], [[11,36,12],[7,37,13]], [[5,54,24],[7,55,25]]],
  /* 16 */ [[[7,73,45],[3,74,46]], [[5,122,98],[1,123,99]], [[3,45,15],[13,46,16]], [[15,43,19],[2,44,20]]],
  /* 17 */ [[[10,74,46],[1,75,47]], [[1,135,107],[5,136,108]], [[2,42,14],[17,43,15]], [[1,50,22],[15,51,23]]],
  /* 18 */ [[[9,69,43],[4,70,44]], [[5,150,120],[1,151,121]], [[2,42,14],[19,43,15]], [[17,50,22],[1,51,23]]],
  /* 19 */ [[[3,70,44],[11,71,45]], [[3,141,113],[4,142,114]], [[9,39,13],[16,40,14]], [[17,47,21],[4,48,22]]],
  /* 20 */ [[[3,67,41],[13,68,42]], [[3,135,107],[5,136,108]], [[15,43,15],[10,44,16]], [[15,54,24],[5,55,25]]]
];
const ALINEACION = [null, [], [6,18], [6,22], [6,26], [6,30], [6,34], [6,22,38], [6,24,42], [6,26,46], [6,28,50], [6,30,54], [6,32,58], [6,34,62], [6,26,46,66], [6,26,48,70], [6,26,50,74], [6,30,54,78], [6,30,56,82], [6,30,58,86], [6,34,62,90]];

/* La aritmética del código Reed-Solomon del QR (el cuerpo de 256 elementos). */
const EXP = [], LOG = [];
for (let i = 0, v = 1; i < 255; i++) { EXP[i] = v; LOG[v] = i; v <<= 1; if (v & 256) v ^= 0x11d; }
const por = (a, b) => a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0;

/* ── 3 y 4. De módulos a texto ───────────────────────────────── */
function leeModulos(m) {
  const n = m.length, version = (n - 17) / 4;
  exige(BLOQUES[version], 'es un QR de versión ' + version + ', que este lector no tiene en su tabla');

  /* El formato (nivel de corrección y máscara) va escrito dos veces,
     alrededor de los ojos. Se leen las dos y tienen que decir lo mismo. */
  const b = (f, c) => m[f][c] ? 1 : 0;
  let uno = 0, dos = 0;
  for (let i = 0; i <= 5; i++) uno |= b(i, 8) << i;
  uno |= b(7, 8) << 6 | b(8, 8) << 7 | b(8, 7) << 8;
  for (let i = 9; i <= 14; i++) uno |= b(8, 14 - i) << i;
  for (let i = 0; i <= 7; i++) dos |= b(8, n - 1 - i) << i;
  for (let i = 8; i <= 14; i++) dos |= b(n - 15 + i, 8) << i;
  exige(uno === dos, 'las dos copias del formato del QR no coinciden');
  const formato = uno ^ 0x5412, datosFormato = formato >> 10;
  let resto = datosFormato;
  for (let i = 0; i < 10; i++) resto = (resto << 1) ^ ((resto >> 9) * 0x537);
  exige((resto & 1023) === (formato & 1023), 'el formato del QR está dañado');
  const nivel = datosFormato >> 3, mascara = datosFormato & 7;

  /* Los módulos que no llevan datos: ojos, guías, formato y versión. */
  const fijo = m.map(f => f.map(() => false));
  const marca = (f0, c0, alto, ancho) => { for (let f = f0; f < f0 + alto; f++) for (let c = c0; c < c0 + ancho; c++) fijo[f][c] = true; };
  marca(0, 0, 9, 9); marca(0, n - 8, 9, 8); marca(n - 8, 0, 8, 9);
  marca(6, 0, 1, n); marca(0, 6, n, 1);
  const pos = ALINEACION[version], ult = pos.length - 1;
  pos.forEach((f, i) => pos.forEach((c, j) => {
    if ((i === 0 && j === 0) || (i === 0 && j === ult) || (i === ult && j === 0)) return;
    marca(f - 2, c - 2, 5, 5);
  }));
  if (version >= 7) { marca(0, n - 11, 6, 3); marca(n - 11, 0, 3, 6); }

  const tapa = [
    (f, c) => (f + c) % 2 === 0, (f, c) => f % 2 === 0, (f, c) => c % 3 === 0, (f, c) => (f + c) % 3 === 0,
    (f, c) => (Math.floor(f / 2) + Math.floor(c / 3)) % 2 === 0, (f, c) => f * c % 2 + f * c % 3 === 0,
    (f, c) => (f * c % 2 + f * c % 3) % 2 === 0, (f, c) => ((f + c) % 2 + f * c % 3) % 2 === 0
  ][mascara];

  /* Los datos suben y bajan en columnas de a dos, de derecha a izquierda. */
  const grupos = BLOQUES[version][nivel];
  const total = grupos.reduce((s, g) => s + g[0] * g[1], 0);
  const palabras = new Array(total).fill(0);
  let k = 0;
  for (let der = n - 1; der >= 1; der -= 2) {
    if (der === 6) der = 5;
    for (let v = 0; v < n; v++) for (let j = 0; j < 2; j++) {
      const c = der - j, f = ((der + 1) & 2) === 0 ? n - 1 - v : v;
      if (fijo[f][c] || k >= total * 8) continue;
      if (m[f][c] !== tapa(f, c)) palabras[k >> 3] |= 128 >> (k & 7);
      k++;
    }
  }
  exige(k === total * 8, 'al QR le faltan módulos de datos');

  /* Las palabras vienen repartidas entre bloques, una de cada uno por turno. */
  const bloques = [];
  grupos.forEach(g => { for (let i = 0; i < g[0]; i++) bloques.push({ datos: [], ec: [], nDatos: g[2], nEc: g[1] - g[2] }); });
  let p = 0;
  const maxDatos = Math.max.apply(null, bloques.map(x => x.nDatos));
  for (let i = 0; i < maxDatos; i++) bloques.forEach(x => { if (i < x.nDatos) x.datos.push(palabras[p++]); });
  for (let i = 0; i < bloques[0].nEc; i++) bloques.forEach(x => x.ec.push(palabras[p++]));

  /* Cada bloque cuadra con su código de corrección, o el dibujo no es el
     que se generó (un módulo cambiado, una copia mal escalada). */
  bloques.forEach(x => {
    const todo = x.datos.concat(x.ec);
    for (let j = 0; j < x.nEc; j++) {
      let s = 0;
      for (let i = 0; i < todo.length; i++) s = por(s, EXP[j]) ^ todo[i];
      exige(s === 0, 'el dibujo del QR está dañado: sus bloques no cuadran con su código de corrección');
    }
  });

  /* El texto: tramos de bytes, de letras y cifras, o de solo cifras. */
  const bytes = [].concat(...bloques.map(x => x.datos));
  let pb = 0;
  const lee = cuantos => { let v = 0; for (let i = 0; i < cuantos; i++, pb++) v = v * 2 + ((bytes[pb >> 3] >> (7 - (pb & 7))) & 1); return v; };
  const rango = version <= 9 ? 0 : version <= 26 ? 1 : 2;
  const ALFA = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';
  const salida = [];
  while (pb + 4 <= bytes.length * 8) {
    const modo = lee(4);
    if (modo === 0) break;
    if (modo === 4) { let c = lee([8, 16, 16][rango]); while (c-- > 0) salida.push(lee(8)); }
    else if (modo === 2) {
      let c = lee([9, 11, 13][rango]);
      for (; c >= 2; c -= 2) { const v = lee(11); salida.push(ALFA.charCodeAt(Math.floor(v / 45)), ALFA.charCodeAt(v % 45)); }
      if (c) salida.push(ALFA.charCodeAt(lee(6)));
    } else if (modo === 1) {
      let c = lee([10, 12, 14][rango]);
      for (; c >= 3; c -= 3) String(lee(10)).padStart(3, '0').split('').forEach(d => salida.push(d.charCodeAt(0)));
      if (c) String(lee(c === 2 ? 7 : 4)).padStart(c, '0').split('').forEach(d => salida.push(d.charCodeAt(0)));
    } else exige(false, 'el QR usa una forma de escribir el texto que este lector no conoce (modo ' + modo + ')');
  }
  return { texto: Buffer.from(salida).toString('utf8'), version, nivel: 'MLHQ'[nivel] };
}

const leeQr = buf => leeModulos(modulosDe(abrePng(buf)));

/* ═══════════ LO QUE SE REVISA ═════════════════════════════════ */

function catalogo() {
  const caja = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js/data/misiones.js'), 'utf8') + '\n;this.__m = MISSIONS;', caja);
  return caja.__m;
}
const carpetaDe = m => (/^misiones\/([^/]+)\//.exec(m.url || '') || [])[1] || '';
/* La dirección tal como va dentro del QR: la del sitio más la ruta del
   catálogo, con lo que no sea de una dirección escapado (igual que
   `direccion()` en genera-qr-mision.py). */
const direccionDe = m => SITIO + m.url.split('/').map(encodeURIComponent).join('/');

/* La sección de Recursos de una página: desde su <div class="sec"> hasta
   el cierre de <main>, que es donde termina la última sección. Sin
   comentarios: un enlace comentado no es un enlace. */
function recursosDe(html) {
  const limpio = html.replace(/<!--[\s\S]*?-->/g, '');
  const i = limpio.indexOf('id="s-recursos"'), j = limpio.indexOf('</main>', i);
  if (i < 0 || j < 0) return { limpio, recursos: '' };
  return { limpio, recursos: limpio.slice(limpio.lastIndexOf('<div', i), j) };
}

/* 1. La ficha publicada es la que el motor arma del bloque. */
function revisarFicha(carpeta, publicada) {
  let arm;
  try { arm = A.enMemoria(carpeta); }
  catch (e) { if (!(e instanceof A.Rechazo)) throw e; return ['el armador se niega a armarla: ' + e.message]; }
  if (publicada == null) return ['no existe fichas/' + arm.archivo + '.html: falta armarla con node _dev/arma-ficha.js ' + carpeta];
  if (publicada !== arm.html) return ['fichas/' + arm.archivo + '.html no es la que sale de su bloque: falta armarla, o se editó a mano'];
  return [];
}

/* 2. El QR de la portada, leído. */
function revisarQr(fichaHtml, m, pngDe) {
  const qrs = (fichaHtml.match(/<img\b[^>]*\bsrc="\.\.\/img\/qr-mision-[^"]+"/g) || []).map(t => /src="\.\.\/img\/([^"]+)"/.exec(t)[1]);
  if (qrs.length !== 1) return { malas: ['la ficha lleva ' + qrs.length + ' códigos QR y tiene que llevar uno'], qr: '' };
  const png = pngDe(qrs[0]);
  if (!png) return { malas: ['no existe img/' + qrs[0]], qr: qrs[0] };
  let leido;
  try { leido = leeQr(png); }
  catch (e) { if (!(e instanceof NoSeLee)) throw e; return { malas: ['img/' + qrs[0] + ' no se deja leer: ' + e.message], qr: qrs[0] }; }
  const debe = direccionDe(m);
  if (leido.texto !== debe) return { malas: ['img/' + qrs[0] + ' lleva a ' + leido.texto + ' y la misión está en ' + debe], qr: qrs[0], leido };
  return { malas: [], qr: qrs[0], leido };
}

/* 3. El enlace desde Recursos. */
function revisarEnlace(carpeta, misionHtml, archivo, hojas) {
  const malas = [];
  const { limpio, recursos } = recursosDe(misionHtml);
  if (!recursos) return ['la página no tiene la sección Recursos (#s-recursos)'];
  const enlaces = recursos.match(/<a\b[^>]*\bhref="[^"]*fichas\/ficha-[^"]*"/g) || [];
  const destinos = enlaces.map(t => /href="([^"]*)"/.exec(t)[1]);
  const debe = '../../fichas/' + archivo + '.html';
  if (!destinos.length) malas.push('Recursos no enlaza ninguna ficha');
  else if (destinos.some(d => d !== debe)) malas.push('Recursos enlaza ' + destinos.filter(d => d !== debe).join(', ') + ' y su ficha es ' + debe);
  else if (!fs.existsSync(path.resolve(RAIZ, 'misiones', carpeta, debe))) malas.push('el enlace de Recursos lleva a un archivo que no existe');
  /* «Guía de estudio de N páginas»: la N es la que cuenta el armador
     (las hojas del bloque más la del docente), no una escrita a mano. */
  const dice = /Guía de estudio de (\d+) páginas/.exec(recursos.replace(/<[^>]+>/g, ' '));
  if (!dice) malas.push('la tarjeta de la ficha en Recursos no dice cuántas páginas tiene');
  else if (Number(dice[1]) !== hojas) malas.push('Recursos anuncia ' + dice[1] + ' páginas y la ficha armada tiene ' + hojas);
  if (!/código QR/.test(recursos)) malas.push('la tarjeta de la ficha en Recursos no dice que el QR trae de vuelta a la misión');
  if (/<script\b[^>]*\bsrc="[^"]*js\/ficha\.js/.test(limpio)) malas.push('la página carga js/ficha.js: el alumno descargaría el bloque de la ficha');
  return malas;
}

/* ═════════════════════════════════════════════════════════════ */
const M = catalogo();
const leerSi = ruta => fs.existsSync(ruta) ? fs.readFileSync(ruta, 'utf8') : null;
const pngDe = nombre => { const r = path.join(RAIZ, 'img', nombre); return fs.existsSync(r) ? fs.readFileSync(r) : null; };
const datos = CARPETAS.map(carpeta => {
  const m = M.find(x => carpetaDe(x) === carpeta);
  const bloque = fs.existsSync(path.join(RAIZ, 'misiones', carpeta, 'js/ficha.js')) ? A.leeBloque(carpeta) : null;
  return {
    carpeta, m, bloque,
    ficha: bloque ? leerSi(path.join(RAIZ, 'fichas', bloque.archivo + '.html')) : null,
    pagina: m ? leerSi(path.join(RAIZ, m.url)) : null
  };
});

console.log('\n1) Cada misión tiene su ficha, y es la que arma el motor');
ok('las ' + N + ' están en el catálogo y tienen su página', datos.every(d => d.m && d.pagina), datos.filter(d => !d.m || !d.pagina).map(d => d.carpeta));
ok('las ' + N + ' tienen su bloque (misiones/<carpeta>/js/ficha.js)', datos.every(d => d.bloque), datos.filter(d => !d.bloque).map(d => d.carpeta));
const completas = datos.filter(d => d.m && d.pagina && d.bloque);
ok('son ' + N + ' fichas distintas, una por misión', completas.length === N && new Set(completas.map(d => d.bloque.archivo)).size === N,
   completas.map(d => d.carpeta + ' → ' + d.bloque.archivo));
completas.forEach(d => {
  const malas = revisarFicha(d.carpeta, d.ficha);
  ok('fichas/' + d.bloque.archivo + '.html sale de su bloque, letra por letra (' + (d.bloque.hojas.length + 1) + ' hojas)', malas.length === 0, malas);
});

console.log('\n2) El QR de cada ficha, leído: lleva a su misión en ' + SITIO);
const leidos = [];
completas.filter(d => d.ficha).forEach(d => {
  const r = revisarQr(d.ficha, d.m, pngDe);
  if (r.leido) leidos.push({ qr: r.qr, texto: r.leido.texto });
  ok(d.m.title + ': ' + (r.qr || 'sin QR') + (r.leido ? ' → ' + r.leido.texto : ''), r.malas.length === 0, r.malas);
  if (!r.malas.length) {
    /* Corrección alta (H): la ficha se fotocopia y se dobla, y un QR con
       una esquina gastada tiene que seguir leyéndose. */
    ok('   y va con corrección de errores alta', r.leido.nivel === 'H', ['va con nivel ' + r.leido.nivel]);
    if (d.bloque.qr !== r.qr) ok('   y es el que nombra su bloque', false, ['el bloque dice ' + d.bloque.qr + ' y la ficha pinta ' + r.qr]);
  }
});
ok('son ' + N + ' códigos distintos y ' + N + ' direcciones distintas', leidos.length === N && new Set(leidos.map(x => x.qr)).size === N && new Set(leidos.map(x => x.texto)).size === N,
   leidos.map(x => x.qr + ' → ' + x.texto));

console.log('\n3) Cada misión enlaza su ficha desde Recursos');
completas.forEach(d => {
  const malas = revisarEnlace(d.carpeta, d.pagina, d.bloque.archivo, d.bloque.hojas.length + 1);
  ok(d.m.title + ' → fichas/' + d.bloque.archivo + '.html', malas.length === 0, malas);
});

console.log('\n4) El índice de fichas');
const indice = leerSi(path.join(RAIZ, 'fichas/index.html')) || '';
const fuera = completas.filter(d => !new RegExp('<a\\b[^>]*\\bhref="' + d.bloque.archivo + '\\.html"').test(indice));
ok('fichas/index.html nombra las ' + N, completas.length === N && fuera.length === 0, fuera.map(d => d.bloque.archivo));

/* ── ENSAYO: la sonda tiene que poder ponerse roja ───────────── */
console.log('\n5) Ensayo: la sonda ve lo que vigila');
if (completas.length === N && completas.every(d => d.ficha)) {
  const [n1, n2] = completas;
  /* Un QR con el nombre de siempre y el dibujo de la misión vecina. */
  const cruzado = revisarQr(n2.ficha, n2.m, () => pngDe(n1.bloque.qr));
  ok('ve un QR que lleva a otra misión', cruzado.malas.some(x => /lleva a .* y la misión está en/.test(x)));
  /* Un módulo de datos cambiado: el dibujo ya no es el que se generó. */
  const mod = modulosDe(abrePng(pngDe(n1.bloque.qr)));
  const centro = mod.length >> 1;
  mod[centro + 3][centro + 3] = !mod[centro + 3][centro + 3];
  let danado = '';
  try { leeModulos(mod); } catch (e) { danado = e instanceof NoSeLee ? e.message : ''; }
  ok('ve un dibujo con un módulo cambiado', /dañado/.test(danado));
  ok('ve una ficha que no trae su QR', revisarQr(n1.ficha.replace(/<img\b[^>]*qr-mision-[^>]*>/, ''), n1.m, pngDe).malas.length > 0);
  /* El enlace sacado de Recursos, o cambiado por el de la vecina. */
  const enlace = '<a href="../../fichas/' + n1.bloque.archivo + '.html"';
  const sinEnlace = n1.pagina.replace(enlace, '<a href="#"');
  ok('ve unos Recursos que no enlazan la ficha', sinEnlace !== n1.pagina && revisarEnlace(n1.carpeta, sinEnlace, n1.bloque.archivo, n1.bloque.hojas.length + 1).some(x => /no enlaza ninguna ficha/.test(x)));
  const fueraDeRecursos = sinEnlace.replace('<footer', enlace + '>ficha</a><footer');
  ok('ve un enlace a la ficha puesto fuera de Recursos', fueraDeRecursos !== sinEnlace && revisarEnlace(n1.carpeta, fueraDeRecursos, n1.bloque.archivo, n1.bloque.hojas.length + 1).some(x => /no enlaza ninguna ficha/.test(x)));
  const ajena = n1.pagina.replace(enlace, '<a href="../../fichas/' + n2.bloque.archivo + '.html"');
  ok('ve unos Recursos que enlazan la ficha de otra misión', revisarEnlace(n1.carpeta, ajena, n1.bloque.archivo, n1.bloque.hojas.length + 1).some(x => /su ficha es/.test(x)));
  ok('ve una cuenta de páginas que no es la del armador', revisarEnlace(n1.carpeta, n1.pagina, n1.bloque.archivo, n1.bloque.hojas.length + 2).some(x => /anuncia/.test(x)));
  /* Una ficha retocada a mano en fichas/. */
  ok('ve una ficha editada a mano', revisarFicha(n1.carpeta, n1.ficha.replace('Objetivos de Aprendizaje', 'Objetivos')).some(x => /no es la que sale de su bloque/.test(x)));
  ok('ve una ficha que falta', revisarFicha(n1.carpeta, null).some(x => /no existe/.test(x)));
} else ok('el ensayo necesita las ' + N + ' fichas', false);

console.log('\n' + '─'.repeat(50));
if (fallos) { console.log('✖ ' + fallos + ' problema(s) en las fichas de Español de III Ciclo y de Media.'); process.exit(1); }
console.log('✅ TODO EN VERDE: las ' + N + ' fichas salen del motor, su QR lleva a su misión y cada misión las enlaza desde Recursos.');
