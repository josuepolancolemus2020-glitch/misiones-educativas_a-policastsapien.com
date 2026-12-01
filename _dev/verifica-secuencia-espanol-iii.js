#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Las seis de Español del primer parcial (III Ciclo)
   ------------------------------------------------------------
   Las seis misiones de Español de febrero y marzo de III Ciclo
   (N1 a N6) entraron juntas al catálogo el 1 de diciembre de 2026.
   Son una secuencia: el maestro las da en ese orden y el alumno
   pasa de una a la siguiente sin volver al catálogo. Esta sonda
   vigila las tres cosas que se hicieron para eso, porque las tres
   se rompen en silencio:

   1. EL CATÁLOGO. Las seis están en `js/data/misiones.js`, juntas y
      en el orden N1 → N6, con «III Ciclo y Bachillerato», en la Ruta
      de la Palabra con etapas seguidas. Su título es el de su página.
      Y la insignia de TODA la ruta dice «Etapa n de N» con la N que
      cuenta el catálogo: al sumar seis etapas, las nueve viejas
      decían «de 9» y el catálogo ya contaba 15.

   2. LA SECUENCIA. Cada página lleva «← Misión anterior» y
      «Siguiente misión →» apuntando a la de al lado EN EL CATÁLOGO,
      no a una escrita a mano que se quedó vieja al reordenar. La
      primera no tiene anterior y la última no tiene siguiente: en su
      lugar vuelven al catálogo. Las dos direcciones existen.

   3. LOS GRADOS. El alumno ve «III Ciclo» y nunca «7.º», «8.º» ni
      «9.º»: ni en la página fuera de Recursos ni en lo que el motor
      pinta desde `contenido.js` (los campos `grado` y `curriculo` del
      banco son del docente y el motor no los pinta). Lo que decían
      esas etiquetas NO se borró: está en Recursos, en la tarjeta del
      docente (`#indicadores-grado`), un renglón por grado.
      Y de paso, la regla 8: la misión enlaza su ficha armada y la
      ficha lleva el QR que existe.

   La sonda se ensaya a sí misma al final: una etiqueta de grado
   metida en la memoria y una secuencia cruzada tienen que ponerla
   en rojo.

   Uso:  node _dev/verifica-secuencia-espanol-iii.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const CARPETAS = [
  '3ciclo-n1-conversacion',
  '3ciclo-n2-cuento',
  '3ciclo-n3-periodico',
  '3ciclo-n4-leer-para-investigar',
  '3ciclo-n5-escribir',
  '3ciclo-n6-palabras'
];
const CATALOGO_HREF = /^\.\.\/\.\.\/index\.html\?view=misiones&(amp;)?filter=espa(ñ|%C3%B1)ol$/;
const GRADO = /\b[789]\.\s?º/;

let fallos = 0;
const ok = (nombre, cond, detalle) => {
  console.log((cond ? '  ✔ ' : '  ✘ ') + nombre);
  if (!cond) { fallos++; if (detalle && detalle.length) console.log(detalle.slice(0, 12).map(x => '      ' + x).join('\n')); }
};

/* ── el catálogo ─────────────────────────────────────────────── */
function catalogo() {
  const caja = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(RAIZ, 'js/data/misiones.js'), 'utf8') + '\n;this.__m = MISSIONS;', caja);
  return caja.__m;
}
const carpetaDe = m => (/^misiones\/([^/]+)\//.exec(m.url || '') || [])[1] || '';

/* ── lo que se ve de una página ──────────────────────────────── */
/* El HTML sin comentarios, sin <script> ni <style>: lo que el alumno
   puede llegar a leer. Los comentarios dicen «7.º» a propósito (explican
   de dónde sale cada cosa) y no se ven. */
const visible = html => html
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<script\b[\s\S]*?<\/script>/gi, '')
  .replace(/<style\b[\s\S]*?<\/style>/gi, '');

/* Corta la sección de Recursos: desde su <div class="sec"> hasta el
   cierre de <main>, que es donde termina la última sección. */
function partir(html) {
  const i = html.indexOf('id="s-recursos"');
  const j = html.indexOf('</main>', i);
  if (i < 0 || j < 0) return { fuera: html, recursos: '' };
  const ini = html.lastIndexOf('<div', i);
  return { fuera: html.slice(0, ini) + html.slice(j), recursos: html.slice(ini, j) };
}

/* Los renglones visibles que dicen un grado de III Ciclo. */
function gradosVisibles(html) {
  const txt = visible(html).replace(/<[^>]+>/g, ' ');
  return txt.split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(l => GRADO.test(l));
}

/* Las cadenas de `contenido.js` que el motor pinta: todas, menos las de
   `grado` y `curriculo`, que son metadatos del docente. */
function gradosEnContenido(carpeta) {
  const src = fs.readFileSync(path.join(RAIZ, 'misiones', carpeta, 'js/contenido.js'), 'utf8');
  const caja = vm.createContext({ window: {}, document: { getElementById: () => null, querySelector: () => null, addEventListener() {} } });
  vm.runInContext(src.replace(/^(const|let) /gm, 'var '), caja);
  const malas = [];
  let cadenas = 0;
  (function anda(v, ruta, llave) {
    if (typeof v === 'string') {
      cadenas++;
      if (GRADO.test(v) && llave !== 'grado' && llave !== 'curriculo') malas.push(ruta + ': ' + v.slice(0, 90));
    } else if (Array.isArray(v)) v.forEach((x, i) => anda(x, ruta + '[' + i + ']', llave));
    else if (v && typeof v === 'object') Object.keys(v).forEach(k => anda(v[k], ruta + '.' + k, k));
  })(Object.keys(caja).filter(k => k !== 'window' && k !== 'document').reduce((o, k) => (o[k] = caja[k], o), {}), 'contenido', '');
  return { malas, cadenas };
}

/* La barra de la secuencia: los dos enlaces y su texto. */
function secuencia(html) {
  const nav = (/<nav class="secuencia-misiones"[\s\S]*?<\/nav>/.exec(html) || [''])[0];
  const enlace = clase => {
    const m = new RegExp('<a class="' + clase + '" href="([^"]*)"[^>]*>([\\s\\S]*?)</a>').exec(nav);
    return m ? { href: m[1], texto: m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() } : null;
  };
  return { hay: !!nav, ant: enlace('sm-ant'), sig: enlace('sm-sig') };
}

/* ── revisar una misión ──────────────────────────────────────── */
function revisar(carpeta, html, lista) {
  const malas = [];
  const pos = lista.findIndex(m => carpetaDe(m) === carpeta);
  const m = lista[pos];
  const dir = path.join(RAIZ, 'misiones', carpeta);

  /* 2. La secuencia, contra el orden del catálogo. */
  const s = secuencia(html);
  const debeAnt = pos > 0 && CARPETAS.includes(carpetaDe(lista[pos - 1])) ? lista[pos - 1] : null;
  const debeSig = pos < lista.length - 1 && CARPETAS.includes(carpetaDe(lista[pos + 1])) ? lista[pos + 1] : null;
  const destino = href => path.relative(RAIZ, path.resolve(dir, href)).split(path.sep).join('/');
  if (!s.hay) malas.push('no tiene la barra de la secuencia (nav.secuencia-misiones)');
  else {
    if (!s.ant) malas.push('le falta el enlace de la izquierda');
    else if (debeAnt) {
      if (destino(s.ant.href) !== debeAnt.url) malas.push('«anterior» lleva a ' + destino(s.ant.href) + ' y la anterior es ' + debeAnt.url);
      if (s.ant.texto !== '← Misión anterior') malas.push('el enlace anterior dice «' + s.ant.texto + '»');
    } else if (!CATALOGO_HREF.test(s.ant.href)) malas.push('es la primera y su enlace de la izquierda no vuelve al catálogo: ' + s.ant.href);
    if (!s.sig) malas.push('le falta el enlace de la derecha');
    else if (debeSig) {
      if (destino(s.sig.href) !== debeSig.url) malas.push('«siguiente» lleva a ' + destino(s.sig.href) + ' y la siguiente es ' + debeSig.url);
      if (s.sig.texto.indexOf('Siguiente misión →') !== 0) malas.push('el enlace siguiente dice «' + s.sig.texto + '»');
      if (s.sig.texto.indexOf(debeSig.title) < 0) malas.push('el enlace siguiente no nombra «' + debeSig.title + '»');
    } else if (!CATALOGO_HREF.test(s.sig.href)) malas.push('es la última y su enlace de la derecha no vuelve al catálogo: ' + s.sig.href);
    [s.ant, s.sig].filter(e => e && !CATALOGO_HREF.test(e.href)).forEach(e => {
      if (!fs.existsSync(path.resolve(dir, e.href))) malas.push('el enlace ' + e.href + ' lleva a una página que no existe');
    });
  }

  /* 3. Los grados: fuera de Recursos no se ven; en Recursos, sí. */
  const { fuera, recursos } = partir(html);
  const vistos = gradosVisibles(fuera);
  if (vistos.length) malas.push('el alumno ve grados fuera de Recursos: ' + vistos.slice(0, 3).map(x => '«' + x.slice(0, 70) + '»').join(' · '));
  if (!/class="badge">[^<]*III Ciclo/.test(fuera)) malas.push('la insignia del encabezado no dice «III Ciclo»');
  const ind = (/<div class="type-grid" id="indicadores-grado">([\s\S]*?)\n    <\/div>/.exec(recursos) || [])[1] || '';
  if (!ind) malas.push('Recursos no tiene los indicadores por grado (#indicadores-grado)');
  else ['7', '8', '9'].forEach(g => {
    const fila = new RegExp('<div class="t-art">' + g + '\\.º grado</div><div class="t-info">([^<]{20,})</div>').exec(ind);
    if (!fila) malas.push('los indicadores de Recursos no tienen el renglón de ' + g + '.º grado');
  });

  /* Regla 8: la misión enlaza su ficha armada y la ficha trae su QR. */
  const ficha = (/href="\.\.\/\.\.\/fichas\/(ficha-[a-z0-9-]+\.html)"/.exec(fuera + recursos) || [])[1];
  if (!ficha) malas.push('no enlaza su ficha imprimible');
  else if (!fs.existsSync(path.join(RAIZ, 'fichas', ficha))) malas.push('enlaza fichas/' + ficha + ', que no existe');
  else {
    const qr = (/src="\.\.\/img\/(qr-mision-[a-z0-9-]+\.png)"/.exec(fs.readFileSync(path.join(RAIZ, 'fichas', ficha), 'utf8')) || [])[1];
    if (!qr || !fs.existsSync(path.join(RAIZ, 'img', qr))) malas.push('su ficha no lleva un QR que exista (' + qr + ')');
  }
  return { m, malas };
}

/* ═════════════════════════════════════════════════════════════ */
const M = catalogo();
const leer = c => {
  const m = M.find(x => carpetaDe(x) === c);
  return m && fs.existsSync(path.join(RAIZ, m.url)) ? fs.readFileSync(path.join(RAIZ, m.url), 'utf8') : '';
};

console.log('\n1) El catálogo');
const nuestras = CARPETAS.map(c => M.find(m => carpetaDe(m) === c));
ok('las seis están en js/data/misiones.js', nuestras.every(Boolean),
   CARPETAS.filter((c, i) => !nuestras[i]));
if (nuestras.every(Boolean)) {
  const pos = nuestras.map(m => M.indexOf(m));
  ok('van juntas y en el orden N1 → N6', pos.every((p, i) => i === 0 || p === pos[i - 1] + 1), [pos.join(', ')]);
  ok('cada una dice «III Ciclo y Bachillerato»', nuestras.every(m => m.grade === 'III Ciclo y Bachillerato'),
     nuestras.filter(m => m.grade !== 'III Ciclo y Bachillerato').map(m => m.title + ': ' + m.grade));
  ok('son de Español, en la Ruta de la Palabra', nuestras.every(m => m.subject === 'español' && m.color === 'esp' && m.ruta === 'palabra'));
  ok('sus etapas van seguidas y en el mismo orden', nuestras.every((m, i) => i === 0 || m.etapa === nuestras[i - 1].etapa + 1),
     nuestras.map(m => m.title + ': ' + m.etapa));
  const ids = M.map(m => m.id);
  ok('ningún id se repite en el catálogo', new Set(ids).size === ids.length);
  const titulos = nuestras.filter(m => {
    const t = (/<title>Misión (.*?) \|/.exec(leer(carpetaDe(m))) || [])[1];
    return t !== m.title;
  });
  ok('el título de cada una es el de su página', titulos.length === 0, titulos.map(m => m.title));
  const ruta = M.filter(m => m.ruta === 'palabra');
  const tope = Math.max.apply(null, ruta.map(m => m.etapa));
  const insignias = ruta.filter(m => {
    const b = (/class="badge">✍️ Ruta de la Palabra · Etapa (\d+) de (\d+)/.exec(fs.readFileSync(path.join(RAIZ, m.url), 'utf8')) || []);
    return Number(b[1]) !== m.etapa || Number(b[2]) !== tope;
  });
  ok('la insignia de cada misión de la ruta dice su etapa «de ' + tope + '»', insignias.length === 0,
     insignias.map(m => m.title + ' (etapa ' + m.etapa + ')'));
}

console.log('\n2) y 3) Cada misión: la secuencia, los grados y su ficha');
if (nuestras.every(Boolean)) CARPETAS.forEach(c => {
  const r = revisar(c, leer(c), M);
  ok(r.m.title, r.malas.length === 0, r.malas);
});

console.log('\n3) Lo que el motor pinta desde contenido.js');
CARPETAS.forEach(c => {
  const { malas, cadenas } = gradosEnContenido(c);
  ok(c + ': ' + cadenas + ' cadenas y ninguna dice un grado al alumno', cadenas > 100 && malas.length === 0, malas);
});
CARPETAS.forEach(c => {
  const propio = fs.readdirSync(path.join(RAIZ, 'misiones', c, 'js')).find(f => /-propio\.js$/.test(f));
  const txt = propio ? fs.readFileSync(path.join(RAIZ, 'misiones', c, 'js', propio), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '') : '';
  const malas = txt.split('\n').filter(l => GRADO.test(l));
  ok(c + ': su laboratorio no dice un grado al alumno', !!propio && malas.length === 0, malas.map(l => l.trim().slice(0, 90)));
});

/* ── ENSAYO: la sonda tiene que poder ponerse roja ───────────── */
console.log('\n4) Ensayo: la sonda ve lo que vigila');
if (nuestras.every(Boolean)) {
  const c = CARPETAS[2];
  const html = leer(c);
  const conGrado = html.replace('<span class="grado">III Ciclo</span>', '<span class="grado">8.º</span>');
  ok('ve una etiqueta «8.º» puesta en la memoria', conGrado !== html && revisar(c, conGrado, M).malas.some(x => /ve grados/.test(x)));
  const cruzada = html.replace(/(<a class="sm-sig" href=")[^"]*"/, '$1../3ciclo-n5-escribir/n5-escribir.html"');
  ok('ve una «siguiente» que salta una misión', cruzada !== html && revisar(c, cruzada, M).malas.some(x => /«siguiente» lleva/.test(x)));
  const sinIndicadores = html.replace('id="indicadores-grado"', 'id="otra-cosa"');
  ok('ve unos Recursos sin los indicadores por grado', revisar(c, sinIndicadores, M).malas.some(x => /indicadores/.test(x)));
}

console.log('\n' + '─'.repeat(50));
if (fallos) { console.log('✖ ' + fallos + ' problema(s) en la secuencia de Español del primer parcial.'); process.exit(1); }
console.log('✅ TODO EN VERDE: las seis están en el catálogo, en orden, enlazadas entre sí, y el alumno ve «III Ciclo».');
