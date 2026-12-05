#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Ninguna marca de grado a la vista en Español (N1 a N6 y Media)
   ------------------------------------------------------------
   Regla de Josué del 2 de diciembre de 2026: en las seis misiones de
   Español del primer parcial de III Ciclo y en sus fichas impresas
   no se ve ninguna marca de grado. Ni «7.º», «8.º», «9.º», «10.º» ni
   «11.º»; ni «séptimo», «noveno», «7mo»; ni «Para Media», «BCH»,
   «BTP» ni «Bachillerato». Una misma misión y una misma hoja sirven
   a todos los grados, y una etiqueta le dice al alumno «esto no es
   para ti» o «esto es de los grandes». Que la misión diga «III Ciclo»
   sí vale: es el ciclo, no un grado.

   Desde ese mismo día la regla cubre también la primera misión de
   Español de Educación Media, «Figuras retóricas en la poesía», y su
   ficha. Ahí es más estricta, y la sonda no necesita nada nuevo para
   verlo: «Media», «Para Media», «Bachillerato», «BCH» y «BTP» ya son
   marcas, así que esa misión no puede decir ni su nivel. Todo lo
   curricular (qué grado y qué bachillerato la usan, y las páginas del
   programa) va en sus tarjetas «docente-» de Recursos, y que ESO no se
   pierda lo vigila verifica-figuras-retoricas.js.

   Y desde el 3 de diciembre de 2026 cubre la segunda de Media,
   «Técnicas grupales y entrevista», con la misma regla estricta; lo
   suyo curricular lo vigila verifica-tecnicas-grupales.js. Desde el 5
   de diciembre de 2026 cubre también la tercera, «Publicidad y
   propaganda» (verifica-publicidad-propaganda.js). El ensayo
   de Media ya no prueba solo la última de la lista: rompe cada misión
   de Media, una por una, para que ninguna entre a la lista sin que se
   compruebe que la sonda la ve de verdad.

   Por qué otra sonda, si ya está verifica-secuencia-espanol-iii.js:
   aquella solo buscaba «7.º», «8.º» y «9.º», y solo en el texto de
   la página fuera de Recursos. No veía «Para Media», «10.º y 11.º»,
   el «Bachillerato» de la portada de la ficha, ni nada de la ficha
   impresa (la nota del docente incluida, que va en el papel).

   Dónde mira, en cada una:

   1. LA PÁGINA DE LA MISIÓN. Todo el texto que se lee y los
      atributos que se leen o se oyen (title, alt, aria-label,
      placeholder, value y el content de los <meta>, que es lo que
      sale al compartir el enlace). Sin comentarios, <script> ni
      <style>. Queda fuera solo lo que es del maestro: las tarjetas
      de Recursos con id que empieza por «docente-» (los indicadores
      por grado y la referencia curricular). Esas sí dicen el grado,
      y deben decirlo.
   2. LO QUE EL MOTOR PINTA desde `contenido.js`: todas las cadenas,
      menos las de las llaves `grado` y `curriculo`, que son del
      docente y el motor no pinta.
   3. LOS OTROS GUIONES de la misión (el laboratorio, la escena):
      sus cadenas, sin los comentarios.
   4. EL CSS: lo que escribe `content:`, que también se ve.
   5. LA FICHA IMPRESA, entera: portada, teoría, práctica, pauta y
      nota del docente. Sin excepciones: todo va al papel.

   La sonda se ensaya a sí misma al final: una marca de cada clase,
   metida en la memoria en cada uno de los cinco sitios, tiene que
   ponerla en rojo; y una tarjeta del docente con grados, no.

   Uso:  node _dev/verifica-sin-marcas-de-grado-espanol-iii.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const MISIONES = [
  ['3ciclo-n1-conversacion', 'n1-conversacion'],
  ['3ciclo-n2-cuento', 'n2-cuento'],
  ['3ciclo-n3-periodico', 'n3-periodico'],
  ['3ciclo-n4-leer-para-investigar', 'n4-leer-para-investigar'],
  ['3ciclo-n5-escribir', 'n5-escribir'],
  ['3ciclo-n6-palabras', 'n6-palabras'],
  /* Educación Media. Aquí ni el nivel se dice: ver la cabecera. */
  ['media-figuras-retoricas', 'figuras-retoricas'],
  ['media-tecnicas-grupales', 'tecnicas-grupales'],
  ['media-publicidad-propaganda', 'publicidad-propaganda']
];

/* Las marcas. Cada una con su nombre, para que el rojo diga qué vio.
   «7.ª edición» (la de las normas APA) no es un grado: el ordinal
   femenino solo cuenta si le sigue «grado». «1.º» a «6.º» tampoco
   cuentan: aquí son viajes de Colón o pasos de una lista. */
const MARCAS = [
  ['grado en cifra', /(?<![\d.,])(?:7|8|9|10|11)\s?\.?\s?[º°]/],
  ['grado en cifra', /(?<![\d.,])(?:7|8|9|10|11)\s?\.?\s?ª\s+grado/i],
  ['grado abreviado', /\b(?:7|10|11)\s?mo\b|\b8\s?vo\b|\b9\s?no\b/i],
  ['grado en letra', /\b(?:s[ée]ptimo|octavo|noveno|d[ée]cimo|und[ée]cimo|onceavo|duod[ée]cimo)\b/i],
  ['grado y número', /\bgrados?\s+(?:7|8|9|10|11)\b/i],
  ['Media', /\bPara Media\b|\b(?:Educaci[óo]n|Nivel|Ciclo) Media\b|\bMedia\b/],
  ['bachillerato', /\bBCH\b|\bBTP\b|\bbachiller(?:ato)?\b/i]
];
const marcaDe = t => { for (const [n, re] of MARCAS) { const m = re.exec(t); if (m) return n + ' «' + m[0] + '»'; } return ''; };

let fallos = 0;
const ok = (nombre, cond, detalle) => {
  console.log((cond ? '  ✔ ' : '  ✘ ') + nombre);
  if (!cond) { fallos++; if (detalle && detalle.length) console.log(detalle.slice(0, 15).map(x => '      ' + x).join('\n')); }
};

const ENT = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", middot: '·', laquo: '«', raquo: '»', ordm: 'º', ordf: 'ª', deg: '°' };
const desentidad = s => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] || m);

/* Quita de un HTML los elementos <div ...> cuyo id cumpla la prueba,
   contando aperturas y cierres de <div> para dar con el suyo. */
function sinDivs(html, prueba) {
  let salida = html;
  const re = /<div\b[^>]*\bid="([^"]+)"[^>]*>/g;
  let m;
  while ((m = re.exec(salida))) {
    if (!prueba(m[1])) continue;
    const abre = /<div\b[^>]*>|<\/div>/g;
    abre.lastIndex = m.index;
    let hondo = 0, fin = -1, t;
    while ((t = abre.exec(salida))) {
      hondo += t[0][1] === '/' ? -1 : 1;
      if (hondo === 0) { fin = abre.lastIndex; break; }
    }
    if (fin < 0) break;
    salida = salida.slice(0, m.index) + salida.slice(fin);
    re.lastIndex = m.index;
  }
  return salida;
}

/* Lo que se lee y se oye de un HTML, renglón por renglón. */
function renglonesVisibles(html) {
  const limpio = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '');
  const atributos = [];
  limpio.replace(/<(\w+)\b([^>]*)>/g, (todo, etiqueta, attrs) => {
    attrs.replace(/\b(title|alt|aria-label|placeholder|value|content)\s*=\s*"([^"]*)"/gi, (_, a, v) => {
      if (a.toLowerCase() === 'content' && etiqueta.toLowerCase() !== 'meta') return;
      atributos.push(a + '="' + v + '"');
    });
  });
  const texto = limpio.replace(/<title>/i, '\n').replace(/<[^>]+>/g, ' ');
  return desentidad(texto).split('\n').concat(atributos.map(desentidad))
    .map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
}

const malosEn = renglones => renglones.map(l => { const n = marcaDe(l); return n ? n + ': ' + l.slice(0, 110) : ''; }).filter(Boolean);

/* 1. La página, sin las tarjetas del docente. */
const paginaSinDocente = html => sinDivs(html, id => /^docente-/.test(id));
const revisaPagina = html => malosEn(renglonesVisibles(paginaSinDocente(html)));

/* 2. Las cadenas de contenido.js que pinta el motor. */
function revisaContenido(src) {
  const caja = vm.createContext({ window: {}, document: { getElementById: () => null, querySelector: () => null, addEventListener() {} } });
  vm.runInContext(src.replace(/^(const|let) /gm, 'var '), caja);
  const malas = [];
  let cadenas = 0;
  (function anda(v, ruta, llave) {
    if (typeof v === 'string') {
      cadenas++;
      if (llave === 'grado' || llave === 'curriculo') return;
      const n = marcaDe(desentidad(v.replace(/<[^>]+>/g, ' ')));
      if (n) malas.push(n + ': ' + ruta + ': ' + v.slice(0, 90));
    } else if (Array.isArray(v)) v.forEach((x, i) => anda(x, ruta + '[' + i + ']', llave));
    else if (v && typeof v === 'object') Object.keys(v).forEach(k => anda(v[k], ruta + '.' + k, k));
  })(Object.keys(caja).filter(k => k !== 'window' && k !== 'document').reduce((o, k) => (o[k] = caja[k], o), {}), 'contenido', '');
  return { malas, cadenas };
}

/* 3. Las cadenas de un guion, sin comentarios. Se miran las cadenas y no
   los renglones: un nombre de variable como `octavo` no se ve. */
function revisaGuion(src) {
  const sin = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"\\])\/\/.*$/gm, '$1');
  const cadenas = [];
  sin.replace(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g, (_, a, b, c) => { cadenas.push(a || b || c || ''); });
  return cadenas.map(c => { const n = marcaDe(desentidad(c.replace(/<[^>]+>/g, ' '))); return n ? n + ': ' + c.slice(0, 90) : ''; }).filter(Boolean);
}

/* 4. Lo que escribe el CSS. */
function revisaCss(src) {
  const sin = src.replace(/\/\*[\s\S]*?\*\//g, '');
  const malas = [];
  sin.replace(/content\s*:\s*([^;}]+)/g, (_, v) => { const n = marcaDe(v); if (n) malas.push(n + ': content: ' + v.trim().slice(0, 80)); });
  return malas;
}

/* 5. La ficha impresa, entera. */
const revisaFicha = html => malosEn(renglonesVisibles(html));

/* ── los archivos ────────────────────────────────────────────── */
const leer = r => fs.readFileSync(path.join(RAIZ, r), 'utf8');
function archivos(carpeta, base) {
  const dir = 'misiones/' + carpeta;
  const js = fs.readdirSync(path.join(RAIZ, dir, 'js')).filter(f => f.endsWith('.js'));
  const css = fs.readdirSync(path.join(RAIZ, dir, 'css')).filter(f => f.endsWith('.css'));
  const ficha = (/href="\.\.\/\.\.\/fichas\/(ficha-[a-z0-9-]+\.html)"/.exec(leer(dir + '/' + base + '.html')) || [])[1];
  return {
    pagina: dir + '/' + base + '.html',
    contenido: dir + '/js/contenido.js',
    /* ficha.js no se mira aquí: la página no lo carga, y lo que sale de él
       al papel se mira en la ficha armada (verifica-fichas-espanol-iii.js
       exige que la publicada sea la que sale del bloque). */
    guiones: js.filter(f => f !== 'contenido.js' && f !== 'ficha.js').map(f => dir + '/js/' + f),
    css: css.map(f => dir + '/css/' + f),
    ficha: ficha ? 'fichas/' + ficha : ''
  };
}

/* ═════════════════════════════════════════════════════════════ */
for (const [carpeta, base] of MISIONES) {
  console.log('\n' + carpeta);
  const a = archivos(carpeta, base);
  const pag = leer(a.pagina);
  ok('la página no muestra grados fuera de las tarjetas del docente', revisaPagina(pag).length === 0, revisaPagina(pag));
  const docente = /<div\b[^>]*\bid="docente-[^"]+"/.test(pag);
  ok('y las tarjetas del docente están (el reparto por grado no se perdió)', docente);
  const c = revisaContenido(leer(a.contenido));
  ok('contenido.js: ' + c.cadenas + ' cadenas y ninguna pinta un grado', c.cadenas > 100 && c.malas.length === 0, c.malas);
  const g = a.guiones.flatMap(f => revisaGuion(leer(f)).map(x => path.basename(f) + ': ' + x));
  ok('sus guiones (' + a.guiones.map(f => path.basename(f)).join(', ') + ') no dicen un grado', a.guiones.length > 0 && g.length === 0, g);
  const s = a.css.flatMap(f => revisaCss(leer(f)));
  ok('su CSS no escribe un grado', s.length === 0, s);
  ok('enlaza su ficha impresa', !!a.ficha && fs.existsSync(path.join(RAIZ, a.ficha)), [a.ficha || '(sin enlace)']);
  if (a.ficha && fs.existsSync(path.join(RAIZ, a.ficha))) {
    const f = revisaFicha(leer(a.ficha));
    ok(path.basename(a.ficha) + ': ni una marca de grado en el papel', f.length === 0, f);
  }
}

/* ── ENSAYO: la sonda tiene que poder ponerse roja ───────────── */
console.log('\nEnsayo: la sonda ve lo que vigila');
{
  const [carpeta, base] = MISIONES[0];
  const a = archivos(carpeta, base);
  const pag = leer(a.pagina);
  const sello = '<span class="grado">III Ciclo</span>';
  const pone = marca => pag.replace(sello, '<span class="grado">' + marca + '</span>');
  ['8.º', '10.º y 11.º', '11°', 'Para Media', 'BTP', 'Bachillerato', 'noveno grado', '7mo'].forEach(marca => {
    const roto = pone(marca);
    ok('la página: ve «' + marca + '»', roto !== pag && revisaPagina(roto).length > 0);
  });
  const enMeta = pag.replace(/(<meta name="description" content=")/, '$1Para 9.º grado. ');
  ok('la página: ve un grado en la descripción para compartir', enMeta !== pag && revisaPagina(enMeta).length > 0);
  const enAria = pag.replace(/aria-label="/, 'aria-label="Para 8.º ');
  ok('la página: ve un grado en un aria-label', enAria !== pag && revisaPagina(enAria).length > 0);
  const enDocente = pag.replace(/(<div\b[^>]*\bid="docente-[^"]+"[^>]*>)/, '$1<p>Para Media, 10.º y 11.º BCH</p>');
  ok('la página: no se queja de grados dentro de una tarjeta del docente', enDocente !== pag && revisaPagina(enDocente).length === revisaPagina(pag).length);
  const fueraDocente = enDocente.replace(/(<div class="sec" id="s-recursos"[^>]*>)/, '$1<p>Para Media</p>');
  ok('la página: sí se queja en Recursos fuera de una tarjeta del docente', fueraDocente !== enDocente && revisaPagina(fueraDocente).length > revisaPagina(pag).length);
  const enApa = pag.replace(sello, '<span class="grado">III Ciclo</span> Normas APA (7.ª edición)');
  ok('la página: «7.ª edición» no es un grado', enApa !== pag && revisaPagina(enApa).length === revisaPagina(pag).length);

  const cont = leer(a.contenido);
  const contRoto = cont.replace(/(fcData\s*=\s*\[\s*\{\s*w\s*:\s*')/, '$1Para Media: ');
  ok('contenido.js: ve «Para Media» en una tarjeta', contRoto !== cont && revisaContenido(contRoto).malas.length > 0);
  const contGrado = cont.replace(/grado\s*:\s*'[^']*'/, "grado: '10.º BCH'");
  ok('contenido.js: no se queja del campo «grado» (no se pinta)', revisaContenido(contGrado).malas.length === revisaContenido(cont).malas.length);

  const gui = leer(a.guiones[0]);
  ok('un guion: ve «9.º» en una cadena', revisaGuion(gui + "\nvar x = 'Solo para 9.º';").length > revisaGuion(gui).length);
  ok('un guion: no se queja de «9.º» en un comentario', revisaGuion(gui + '\n// de 9.º, según la programación').length === revisaGuion(gui).length);
  const css = leer(a.css[0]);
  ok('el CSS: ve un content con «BCH»', revisaCss(css + '\n.x::before{content:"BCH"}').length > revisaCss(css).length);

  const ficha = leer(a.ficha);
  const fichaRota = ficha.replace(/(<b>Nivel:<\/b> )/, '$1III Ciclo y Bachillerato · ');
  ok('la ficha: ve «Bachillerato» en la portada', fichaRota !== ficha && revisaFicha(fichaRota).length > 0);
  const notaRota = ficha.replace(/(<strong>Nota para el docente:<\/strong>)/, '$1 de 7.º a 9.º');
  ok('la ficha: ve un grado en la nota del docente (también va al papel)', notaRota !== ficha && revisaFicha(notaRota).length > 0);

  /* Las de Media: el nivel mismo es la marca. Se rompe cada una, no solo
     la última: una misión que entra a la lista sin insignia, sin tarjetas
     «docente-» o sin «fuente» en sus preguntas haría que el ensayo no
     encontrara qué romper, y eso también es rojo. */
  const deMedia = MISIONES.filter(([c]) => c.indexOf('media-') === 0);
  ok('hay misiones de Media que ensayar', deMedia.length >= 2, deMedia.map(x => x[0]));
  deMedia.forEach(([carpetaM, baseM]) => {
    const m = archivos(carpetaM, baseM);
    const pagM = leer(m.pagina);
    ['Para Media', 'Educación Media', 'Bachillerato', '10.º BCH', 'BTP', 'décimo grado'].forEach(marca => {
      const roto = pagM.replace('<div class="badge">', '<div class="badge">' + marca + ' · ');
      ok(baseM + ': ve «' + marca + '» en la insignia', roto !== pagM && revisaPagina(roto).length > 0);
    });
    const sinTarjetas = pagM.replace(/id="docente-/g, 'id="maestro-');
    ok(baseM + ': sin el id «docente-», sus tarjetas curriculares la ponen en rojo', sinTarjetas !== pagM && revisaPagina(sinTarjetas).length > 0);
    const fichaM = leer(m.ficha);
    const conNivel = fichaM.replace(/(<b>Asignatura:<\/b> Español)/, '$1 &nbsp;·&nbsp; <b>Nivel:</b> Educación Media');
    ok(baseM + ': ve el nivel puesto en la portada de la ficha', conNivel !== fichaM && revisaFicha(conNivel).length > 0);
    const notaM = fichaM.replace(/(<strong>Nota para el docente:<\/strong>)/, '$1 para 11.º,');
    ok(baseM + ': ve un grado en la nota del docente de la ficha', notaM !== fichaM && revisaFicha(notaM).length > 0);
    const contM = leer(m.contenido);
    const fuenteRota = contM.replace(/fuente\s*:\s*'/, "fuente:'Para 10.º: ");
    ok(baseM + ': ve un grado en la «fuente» de una pregunta (esa sí se pinta)', fuenteRota !== contM && revisaContenido(fuenteRota).malas.length > 0);
    const guiM = leer(m.guiones[0]);
    ok(baseM + ': ve «Bachillerato» en una cadena de su laboratorio', revisaGuion(guiM + "\nvar x = 'Solo para Bachillerato';").length > revisaGuion(guiM).length);
  });
}

console.log('\n' + '─'.repeat(50));
if (fallos) { console.log('✖ ' + fallos + ' problema(s): hay marcas de grado a la vista en las misiones de Español o en sus fichas.'); process.exit(1); }
console.log('✅ TODO EN VERDE: ni las ' + MISIONES.length + ' misiones ni sus fichas le dicen un grado al alumno.');
