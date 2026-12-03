#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · «Figuras retóricas en la poesía»: lo que es solo suyo
   ------------------------------------------------------------
   Lo que toda misión cumple ya lo miran otras sondas, y a esta misión
   la cubren como a las demás: el examen sin pistas
   (verifica-examen-sin-pistas), las 50 formas (verifica-conceptual-
   banco-grande), la ficha armada desde su bloque, su QR y sus hojas
   (verifica-fichas-espanol-iii), que la práctica no copie el examen
   (verifica-ficha-no-copia-examen) y que no se vea ningún grado
   (verifica-sin-marcas-de-grado-espanol-iii).

   Aquí va lo que esas no pueden saber, porque es de esta misión y de
   ninguna otra:

   1. EL CATÁLOGO la registra una sola vez, en la Ruta de la Palabra,
      con su nivel dicho sin número de grado y con el mismo título que
      lleva la página.
   2. ⚠️ LAS DIEZ FIGURAS QUE SE PIDIERON ESTÁN, Y EN TODAS PARTES.
      Símil, metáfora, personificación, hipérbole, anáfora, aliteración,
      epíteto, antítesis, onomatopeya e hipérbaton: cada una con su
      título en la guía, su tarjeta, su botón y al menos un verso en el
      laboratorio, su definición y al menos una pregunta con ejemplo en
      el examen (anotada en su `curriculo`, que es del docente), y
      su lugar en la ficha. Una figura que se enseña y no se pregunta,
      o que se pregunta y no está en la hoja, es media misión.
   3. ⚠️ NINGÚN VERSO AJENO SIN SU FUENTE. Todo verso firmado (en la
      guía, en el laboratorio, en las preguntas y en la ficha) tiene que
      estar, palabra por palabra, en el registro
      `_dev/fuentes-poemas/figuras-retoricas.json`, bajo ese autor y esa
      obra. Los del Himno Nacional, en `js/data/himno.js`. Se compara
      sin tildes ni signos, porque la misión moderniza la ortografía,
      pero una palabra cambiada sale roja. Y todo recuadro de verso
      lleva firma: de su autor, o «Ejemplo nuestro».
   4. EL REGISTRO SE SOSTIENE SOLO. Cada verso del registro está tal
      cual en la transcripción guardada en `wikisource/`; lo que la
      misión escribe distinto (una errata de la transcripción) lo dice
      en «difiere»; y no sobra ninguna obra que la misión ya no cite.
   5. SOLO AUTORES MUERTOS HACE MÁS DE 75 AÑOS, y el año se acredita:
      con la frase de su página de autor guardada, o con el archivo del
      Himno. La tarjeta del docente da los mismos años. No se nombra a
      ningún autor que no esté en el registro.
   6. ⚠️ LO CURRICULAR ESTÁ, Y SOLO DONDE DEBE. Las dos tarjetas del
      docente («docente-grados» y «docente-referencia») dicen qué grado
      y qué bachillerato usa la misión, con las páginas del programa;
      cada frase citada está en el currículo troceado de `_dev/dcnb/` y
      su página cae dentro del trozo. Dicen que la programación es una
      propuesta y listan lo pendiente de fuente. Que nada de eso se vea
      fuera de esas tarjetas lo mira la sonda de las marcas de grado:
      las dos juntas son la regla entera.
   7. NO SE LE CUELGA NADA AL DICCIONARIO. El DLE no se pudo consultar:
      fuera de la lista de pendientes, ni la página, ni lo que pinta el
      motor, ni la ficha nombran a la RAE ni al diccionario como fuente.
   8. EL ALUMNO ESCRIBE. El taller de versos, la tarea del poema y la
      hoja de la ficha siguen ahí; el revisor no pone nota ni guarda lo
      que el alumno escribe, y nunca pinta su texto como HTML.

   Al final se ensaya: se rompe cada regla a propósito sobre una copia
   en memoria y se comprueba que sale roja. Una sonda que no se pone
   roja cuando debe no vigila nada.

   Uso: node _dev/verifica-figuras-retoricas.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const CARPETA = 'misiones/media-figuras-retoricas';
const PAGINA = CARPETA + '/figuras-retoricas.html';
const FICHA = 'fichas/ficha-figuras-retoricas.html';
const REGISTRO = '_dev/fuentes-poemas/figuras-retoricas.json';
const DIR_REGISTRO = path.dirname(REGISTRO);

/* Las diez que pidió el encargo. La segunda forma es el otro nombre con que
   la figura sale en los libros: la guía tiene que decir los dos. */
const FIGURAS = [
  { id: 'simil',           nombre: 'Símil',           otro: 'comparación' },
  { id: 'metafora',        nombre: 'Metáfora' },
  { id: 'personificacion', nombre: 'Personificación', otro: 'prosopopeya' },
  { id: 'hiperbole',       nombre: 'Hipérbole' },
  { id: 'anafora',         nombre: 'Anáfora' },
  { id: 'aliteracion',     nombre: 'Aliteración' },
  { id: 'epiteto',         nombre: 'Epíteto' },
  { id: 'antitesis',       nombre: 'Antítesis' },
  { id: 'onomatopeya',     nombre: 'Onomatopeya' },
  { id: 'hiperbaton',      nombre: 'Hipérbaton' }
];

/* Lo que la tarjeta del docente afirma del currículo: en qué trozo de
   `_dev/dcnb/` está la frase y en qué página dice la tarjeta que está. El
   trozo no marca cada página, solo su tramo («páginas 11–17»): la página
   exacta se leyó en el PDF, y aquí se vigila que no se salga del tramo y que
   la frase siga estando en el programa. `clave` es lo que la tarjeta escribe
   para nombrarla cuando no la copia entera. */
const CE16 = 'Aplica las figuras retóricas en conversaciones cotidianas y en el ámbito profesional, identificándolos en textos poéticos y líricos';
const CURRICULO = [
  { trozo: 'cnb-media-bch-ciencias-y-humanidades-05-espanol-decimo-grado.md', de: 'BCH, Español de 10.º', citas: [
    { p: 11, frase: CE16, clave: 'CE1.6 en la p. 11' },
    { p: 13, frase: 'Decir el discurso: Los registros y los procedimientos retóricos' },
    { p: 14, frase: 'El registro y los procedimientos retóricos' },
    { p: 15, frase: 'Participación en eventos discursivos (oratoria, declamación)' },
    { p: 15, frase: 'Valoración del significado de las figuras retóricas en diversos textos' }
  ] },
  { trozo: 'cnb-media-bch-ciencias-y-humanidades-18-espanol-undecimo-grado.md', de: 'BCH, Español de 11.º', citas: [
    { p: 110, frase: 'Género lírico, épico y dramático' },
    { p: 111, frase: 'Elementos de fondo y forma sobre poesía' },
    { p: 111, frase: 'Modernismo en Honduras, principales representantes' },
    { p: 111, frase: 'Análisis del Himno Nacional' }
  ] },
  { trozo: 'cnb-media-btp-administracion-empresas-2025-06-espanol.md', de: 'BTP en Administración de Empresas, Español de 10.º', citas: [
    { p: 12, frase: CE16, clave: 'CE1.6 en la p. 12' },
    { p: 15, frase: 'Valoración del significado de las figuras retóricas en diversos textos', clave: 'los dos actitudinales en la p. 15' }
  ] },
  { trozo: 'cnb-media-btp-administracion-empresas-2025-17-espanol.md', de: 'BTP en Administración de Empresas, Español de 11.º', citas: [
    { p: 96, frase: 'Conceptos elementales sobre poesía' },
    { p: 98, frase: 'Sensibilidad en la interpretación de poemas' }
  ] },
  { trozo: 'cnb-media-btp-sistematizacion-informatica-12-2025-05-espanol.md', de: 'BTP en Sistematización Informática, Español de 10.º', citas: [
    { p: 11, frase: CE16, clave: 'el CE1.6 está en la p. 11' },
    { p: 14, frase: 'Valoración del significado de las figuras retóricas en diversos textos', clave: 'el actitudinal en la p. 14' }
  ] }
];

const PLAZO = 75;   // años desde la muerte del autor; el criterio del registro

/* ── herramientas ────────────────────────────────────────────── */
const lee = rel => fs.readFileSync(path.join(RAIZ, rel), 'utf8');

/* Sin tildes, sin signos y en minúscula: así un verso con la ortografía de
   1885 («á colgar») y el mismo con la de hoy son iguales, y una palabra
   cambiada no. La ñ se queda: «ano» y «año» no son la misma palabra. */
function llano(s) {
  return String(s).toLowerCase()
    .replace(/ñ/g, '\u0001').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\u0001/g, 'ñ')
    .replace(/[^a-z0-9ñ]+/g, ' ').trim();
}
const sinEtiquetas = s => String(s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const sinComentariosHtml = s => s.replace(/<!--[\s\S]*?-->/g, '');
const sinGuiones = s => s.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');

/* El trozo de página de un elemento con id, hasta que cierra su misma
   etiqueta: contando aperturas y cierres, que una tarjeta lleva otras dentro. */
function bloque(html, id, etiqueta) {
  const abre = new RegExp('<' + etiqueta + '\\b[^>]*\\bid="' + id + '"[^>]*>', 'i').exec(html);
  if (!abre) return null;
  const re = new RegExp('<(/?)' + etiqueta + '\\b[^>]*>', 'gi');
  re.lastIndex = abre.index + abre[0].length;
  let hondo = 1, m;
  while ((m = re.exec(html))) {
    hondo += m[1] ? -1 : 1;
    if (!hondo) return html.slice(abre.index, m.index + m[0].length);
  }
  return null;
}

/* La página sin las tarjetas del docente: lo que ve el alumno. */
function sinDocente(html) {
  let h = html;
  for (;;) {
    const m = /<div\b[^>]*\bid="(docente-[^"]+)"/i.exec(h);
    if (!m) return h;
    const b = bloque(h, m[1], 'div');
    if (!b) return h;
    h = h.replace(b, '');
  }
}

/* contenido.js y el catálogo son declaraciones sueltas (`const`), que en una
   caja de vm no quedan a la vista; se pasan a `var` para poder leerlas. */
function carga(src) {
  const caja = vm.createContext({ window: {}, document: { getElementById: () => null, querySelector: () => null, addEventListener() {} } });
  vm.runInContext(src.replace(/^(const|let) /gm, 'var '), caja);
  return caja;
}

/* Todas las cadenas de un dato, con la llave bajo la que cuelgan. */
function cadenas(v, llave, saco) {
  saco = saco || [];
  if (typeof v === 'string') saco.push({ llave, txt: v });
  else if (Array.isArray(v)) v.forEach(x => cadenas(x, llave, saco));
  else if (v && typeof v === 'object') Object.keys(v).forEach(k => cadenas(v[k], k, saco));
  return saco;
}

/* Los nombres propios de persona que no son poetas citados y aparecen a la
   vista (la tarjeta de pendientes los nombra para decir que NO se citan). */
const NO_CITADOS = ['Mistral', 'Turcios'];

/* ══════════════════════════════════════════════════════════════
   La revisión. Recibe los textos (los de verdad, o una copia rota en el
   ensayo) y devuelve la lista de lo que comprobó, con su resultado.
   ══════════════════════════════════════════════════════════════ */
function revisa(a) {
  const filas = [];
  const ok = (bien, txt, extra) => filas.push({ bien: !!bien, txt, extra });
  const titulo = t => filas.push({ titulo: t });

  const pagina = sinComentariosHtml(a.pagina);
  const paginaVista = sinGuiones(pagina);
  const alumno = sinDocente(paginaVista);
  const ficha = sinGuiones(sinComentariosHtml(a.ficha));
  const C = carga(a.contenido);
  const taller = C.tallerVersos || {};
  const reg = a.registro;

  /* ── 1 · el catálogo ───────────────────────────────────────── */
  titulo('1 · El catálogo');
  const cat = carga(a.catalogo);
  const mias = (cat.MISSIONS || []).filter(m => m.url === PAGINA);
  ok(mias.length === 1, 'la misión está una sola vez en js/data/misiones.js', mias.length);
  const M = mias[0] || {};
  ok((cat.MISSIONS || []).filter(m => m.id === M.id).length === 1, 'su id no lo usa otra misión', M.id);
  const tituloPag = (/<title>Misión (.+?) \|/.exec(a.pagina) || [])[1];
  ok(M.title && M.title === tituloPag, 'el catálogo y la página la llaman igual', [M.title, tituloPag]);
  ok(M.title === C.TEXTOS.titulo, 'y el contenido también', C.TEXTOS && C.TEXTOS.titulo);
  ok(M.subject === 'español' && M.ruta === 'palabra', 'es de Español y va en la Ruta de la Palabra', [M.subject, M.ruta]);
  ok(typeof M.grade === 'string' && M.grade.trim() && !/\d|º|°|d[eé]cimo|und[eé]cimo|\bBCH\b|\bBTP\b/i.test(M.grade),
    'su nivel se dice sin número de grado ni modalidad', M.grade);
  const deRuta = (cat.MISSIONS || []).filter(m => m.ruta === 'palabra');
  const tope = deRuta.length;
  /* Nació siendo la última etapa (la 16 de 16). Desde el 3 de diciembre de
     2026 la ruta sigue con «Técnicas grupales y entrevista», así que ya no
     se le exige ser la última: se le exige no pisar la etapa de otra, caber
     en la ruta y que la página diga el total de hoy. */
  ok(deRuta.filter(m => m.etapa === M.etapa).length === 1 && M.etapa >= 1 && M.etapa <= tope,
    'su etapa cabe en la ruta y no pisa la de otra', [M.etapa, tope]);
  ok(new RegExp('Etapa ' + M.etapa + ' de ' + tope + '\\b').test(sinEtiquetas(alumno)),
    'la página dice la misma etapa y el mismo total que el catálogo', 'Etapa ' + M.etapa + ' de ' + tope);

  /* ── 2 · las diez figuras ──────────────────────────────────── */
  titulo('2 · Las diez figuras, en todas partes');
  const guia = (bloque(alumno, 's-aprende', 'div') || '') + (bloque(alumno, 's-estructura', 'div') || '');
  const titulosGuia = (guia.match(/<h[23]\b[^>]*>[\s\S]*?<\/h[23]>/gi) || []).map(sinEtiquetas).map(llano);
  const guiaLlana = llano(sinEtiquetas(guia));
  const tarjetas = (C.fcData || []).map(t => llano(t.w));
  const botones = (taller.figuras || []).map(f => f.id);
  const terminos = [].concat(C.evalPRBank || [], C.evalPRBankNuevo || []).map(p => llano(p.term));
  /* Las preguntas no nombran la figura junto a su ejemplo (sería regalar la
     respuesta), así que de qué figura trata cada una se lee donde el banco
     lo anota para el docente: en su `curriculo` («la definición de epíteto
     es redacción nuestra») o en la opción correcta. */
  const conEjemplo = [].concat(C.evalTFBank || [], C.evalMCBank || [], C.evalCPBank || [],
    C.evalTFBankNuevo || [], C.evalMCBankNuevo || [], C.evalCPBankNuevo || []);
  const trataDe = (q, n) => (q.o && llano(String(q.o[q.a]).replace(/^[a-d]\)\s*/, '')) === n) ||
    llano(q.curriculo || '').split(' ').includes(n);
  const fichaTitulos = (ficha.match(/<h[23]\b[^>]*>[\s\S]*?<\/h[23]>/gi) || []).map(sinEtiquetas).map(llano);
  const fichaLlana = llano(sinEtiquetas(ficha));
  FIGURAS.forEach(f => {
    const n = llano(f.nombre), faltan = [];
    if (!titulosGuia.some(t => t.split(' ').includes(n))) faltan.push('un título en la guía');
    if (f.otro && !guiaLlana.includes(llano(f.otro))) faltan.push('su otro nombre («' + f.otro + '») en la guía');
    if (!tarjetas.some(t => t.split(' ').includes(n))) faltan.push('su tarjeta');
    if (!botones.includes(f.id)) faltan.push('su botón en el laboratorio');
    if (!(taller.versos || []).some(v => v.figuras && v.figuras[f.id])) faltan.push('un verso del laboratorio que la tenga');
    if (!terminos.includes(n)) faltan.push('su definición en los pareados del examen');
    if (!conEjemplo.some(q => trataDe(q, n))) faltan.push('una pregunta del examen con un ejemplo suyo');
    if (!fichaTitulos.some(t => t.split(' ').includes(n))) faltan.push('un título en la ficha');
    if (f.otro && !fichaLlana.includes(llano(f.otro))) faltan.push('su otro nombre en la ficha');
    ok(!faltan.length, f.nombre + ': guía, tarjeta, laboratorio, examen y ficha', faltan.length ? faltan : undefined);
  });
  /* Un botón del laboratorio sin verso que lo use es una figura que el
     alumno nunca puede acertar; un verso con una figura sin botón, una que
     nunca puede marcar. */
  const sinVerso = botones.filter(id => !(taller.versos || []).some(v => v.figuras && v.figuras[id]));
  const sinBoton = [];
  (taller.versos || []).forEach(v => Object.keys(v.figuras || {}).forEach(id => { if (!botones.includes(id)) sinBoton.push(v.id + ':' + id); }));
  ok(!sinVerso.length && !sinBoton.length, 'en el laboratorio, toda figura tiene verso y toda marca tiene botón', sinVerso.concat(sinBoton));

  /* ── 3 · ningún verso ajeno sin su fuente ──────────────────── */
  titulo('3 · Ningún verso ajeno sin su fuente');
  const himno = llano(a.himno);
  const usadas = new Set();
  const autores = (reg.autores || []).map(x => x.nombre);
  const obrasDe = autor => (reg.citas || []).filter(c => c.autor === autor);
  /* Devuelve '' si el verso está donde su firma dice, o el motivo. */
  function acredita(firma, versos) {
    const f = sinEtiquetas(firma);
    if (/^Himno Nacional/.test(f)) {
      const mal = versos.filter(v => !himno.includes(llano(v)));
      return mal.length ? 'no está en js/data/himno.js: «' + mal[0] + '»' : '';
    }
    const autor = autores.find(n => f.indexOf(n) === 0);
    if (!autor) return 'firma que no está en el registro: «' + f + '»';
    const obra = llano(f.slice(autor.length));
    const cita = obrasDe(autor).find(c => llano(c.obra) === obra);
    if (!cita) return 'el registro no tiene esa obra de ' + autor + ': «' + f + '»';
    const suyas = cita.lineas.map(l => llano(l.aqui));
    /* Un trozo de verso vale si trae al menos tres palabras seguidas; con
       menos, solo si es el verso entero («¡Aserrín!»): si no, «la» o «de
       oro» acreditarían cualquier cosa. */
    const mal = versos.filter(v => {
      const x = llano(v);
      return !x || !(x.split(' ').length < 3 ? suyas.includes(x) : suyas.some(l => l.includes(x)));
    });
    if (mal.length) return 'no está así en el registro (' + cita.id + '): «' + mal[0] + '»';
    usadas.add(cita.id);
    return '';
  }
  const quejas = [];
  let firmados = 0, propios = 0;

  /* a) los recuadros de verso de la página */
  const recuadros = alumno.match(/<div class="verso">[\s\S]*?<\/div>/gi) || [];
  recuadros.forEach(r => {
    const versos = (r.match(/<span class="v-l">([\s\S]*?)<\/span>/gi) || []).map(sinEtiquetas);
    const firma = (/<span class="v-autor">([\s\S]*?)<\/span>/i.exec(r) || [])[1];
    if (!firma || !sinEtiquetas(firma)) { quejas.push('página: recuadro sin firma: «' + (versos[0] || '') + '»'); return; }
    if (/^Ejemplo nuestro/.test(sinEtiquetas(firma))) { propios++; return; }
    firmados++;
    const q = acredita(firma, versos);
    if (q) quejas.push('página: ' + q);
  });
  ok(recuadros.length >= FIGURAS.length, 'la guía enseña con versos de verdad, no solo con definiciones', recuadros.length);

  /* b) los versos del laboratorio */
  (taller.versos || []).forEach(v => {
    if (!v.autor) { propios++; return; }
    firmados++;
    const q = acredita(v.autor + (v.obra ? ', ' + v.obra : ''), v.lineas);
    if (q) quejas.push('laboratorio (' + v.id + '): ' + q);
  });

  /* c) las citas dentro de un texto: «verso / verso» (Autor, obra). Valen
     para lo que pinta el motor, para la página y para la ficha. */
  const firmasConocidas = autores.concat(['Himno Nacional']);
  function citasEnTexto(txt, donde) {
    const re = /«([^«»]+)»\s*\(([^()]*(?:«[^«»]*»)?[^()]*)\)/g;
    let m;
    while ((m = re.exec(txt))) {
      const firma = m[2].trim();
      if (!firmasConocidas.some(n => firma.indexOf(n) === 0)) continue;
      firmados++;
      const versos = m[1].split(' / ').map(v => v.replace(/^\s*(\.\.\.|…)\s*/, '').trim());
      const q = acredita(firma, versos);
      if (q) quejas.push(donde + ': ' + q);
    }
  }
  const pintado = cadenas(Object.keys(C).filter(k => typeof C[k] !== 'function').map(k => C[k]))
    .filter(c => c.llave !== 'curriculo' && c.llave !== 'grado');
  pintado.forEach(c => citasEnTexto(sinEtiquetas(c.txt), 'contenido.js'));
  citasEnTexto(sinEtiquetas(alumno), 'página');
  citasEnTexto(sinEtiquetas(ficha), 'ficha');

  /* d) los recuadros de cita de la ficha */
  const citasFicha = ficha.match(/<div class="cita">[\s\S]*?<\/div>/gi) || [];
  citasFicha.forEach(r => {
    const versos = (r.match(/<i>([\s\S]*?)<\/i>/gi) || []).map(sinEtiquetas);
    const firma = (/<small>([\s\S]*?)<\/small>/i.exec(r) || [])[1];
    if (!firma || !sinEtiquetas(firma)) { quejas.push('ficha: recuadro sin firma: «' + (versos[0] || '') + '»'); return; }
    if (/^Ejemplo nuestro/.test(sinEtiquetas(firma))) { propios++; return; }
    firmados++;
    const q = acredita(firma, versos);
    if (q) quejas.push('ficha: ' + q);
  });
  ok(citasFicha.length >= 4, 'la ficha también trae versos con su firma', citasFicha.length);
  ok(!quejas.length, 'todo verso firmado está en el registro o en el Himno, bajo su autor y su obra (' + firmados + ' citas)', quejas.slice(0, 6));
  ok(propios >= 3, 'y los versos escritos para la misión se dicen propios', propios);

  /* Nadie más: un apellido de poeta que no está en el registro, a la vista
     del alumno, es un verso que se coló sin fuente. */
  const visibles = sinEtiquetas(alumno) + ' ' + pintado.map(c => c.txt).join(' ') + ' ' + sinEtiquetas(ficha);
  const colados = NO_CITADOS.filter(n => visibles.includes(n));
  ok(!colados.length, 'no se nombra a ningún autor de los que se decidió no citar', colados);

  /* ── 4 · el registro se sostiene solo ──────────────────────── */
  titulo('4 · El registro de fuentes');
  const rotas = [];
  (reg.citas || []).forEach(c => {
    const guardado = a.guardados[c.archivo];
    if (!guardado) { rotas.push(c.id + ': falta ' + c.archivo); return; }
    if (!guardado.includes(c.url)) rotas.push(c.id + ': la transcripción guardada no es de ' + c.url);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(c.consulta || '')) rotas.push(c.id + ': sin fecha de consulta');
    if (!autores.includes(c.autor)) rotas.push(c.id + ': su autor no está en «autores»');
    c.lineas.forEach(l => {
      if (!guardado.includes(l.fuente)) rotas.push(c.id + ': no está en la transcripción: «' + l.fuente + '»');
      if (llano(l.fuente) !== llano(l.aqui) && !l.difiere) rotas.push(c.id + ': se escribe distinto y no dice por qué: «' + l.aqui + '»');
      if (llano(l.fuente) === llano(l.aqui) && l.difiere) rotas.push(c.id + ': dice que difiere y es igual: «' + l.aqui + '»');
    });
  });
  ok((reg.citas || []).length > 0 && !rotas.length, 'cada verso del registro está tal cual en su transcripción guardada', rotas.slice(0, 6));
  const sobran = (reg.citas || []).filter(c => !usadas.has(c.id)).map(c => c.id);
  ok(!sobran.length, 'no sobra ninguna obra que la misión ya no cite', sobran);
  /* Cada verso del registro se usa en algún sitio: uno que quedó de un
     borrador es un dato que nadie lee y que parece acreditado. */
  const corpus = llano(sinEtiquetas(alumno) + ' ' + pintado.map(c => sinEtiquetas(c.txt)).join(' ') + ' ' + sinEtiquetas(ficha));
  const sueltos = [];
  (reg.citas || []).forEach(c => c.lineas.forEach(l => {
    const palabras = llano(l.aqui).split(' ');
    /* Un verso puede citarse a trozos («boca de fresa»): basta con que tres
       palabras seguidas suyas estén en lo que se lee. */
    let esta = palabras.length < 3 && (' ' + corpus + ' ').includes(' ' + palabras.join(' ') + ' ');
    for (let i = 0; i + 3 <= palabras.length && !esta; i++) esta = corpus.includes(palabras.slice(i, i + 3).join(' '));
    if (!esta) sueltos.push(c.id + ': «' + l.aqui + '»');
  }));
  ok(!sueltos.length, 'ni un verso que no se lea en la misión o en la ficha', sueltos.slice(0, 6));

  /* ── 5 · solo autores muertos hace más de 75 años ──────────── */
  titulo('5 · Los autores');
  const docVersos = sinEtiquetas(bloque(pagina, 'docente-versos', 'ul') || '');
  const malAutor = [];
  (reg.autores || []).forEach(x => {
    const fuente = x.archivo && (a.guardados[x.archivo] !== undefined ? a.guardados[x.archivo] : (x.archivo === 'js/data/himno.js' ? a.himno : undefined));
    if (fuente === undefined) { malAutor.push(x.nombre + ': falta ' + x.archivo); return; }
    if (!x.cita || !fuente.includes(x.cita)) malAutor.push(x.nombre + ': su fuente no dice «' + x.cita + '»');
    if (!x.cita || !new RegExp('\\b' + x.muere + '\\)').test(x.cita)) malAutor.push(x.nombre + ': la frase guardada no termina en el año ' + x.muere);
    const anio = Number((a.hoy || '').slice(0, 4));
    if (!(anio - x.muere > PLAZO)) malAutor.push(x.nombre + ': murió en ' + x.muere + ', hace ' + (anio - x.muere) + ' años');
    /* la tarjeta del docente lo nombra y da el mismo año */
    const i = docVersos.indexOf(x.nombre);
    const tramo = i < 0 ? '' : docVersos.slice(i, i + x.nombre.length + 60);
    if (i < 0) malAutor.push(x.nombre + ': la tarjeta del docente no lo nombra');
    else if (!tramo.includes(String(x.muere)) || (x.nace && !tramo.includes(String(x.nace)))) malAutor.push(x.nombre + ': la tarjeta del docente no da sus años (' + (x.nace || '?') + ', ' + x.muere + ')');
  });
  ok((reg.autores || []).length >= 6 && !malAutor.length,
    'cada autor murió hace más de ' + PLAZO + ' años, el año está acreditado y la tarjeta del docente dice el mismo', malAutor);
  const sinVersos = (reg.autores || []).filter(x => x.archivo !== 'js/data/himno.js' && !obrasDe(x.nombre).length).map(x => x.nombre);
  ok(!sinVersos.length, 'no hay autor en el registro sin un verso suyo', sinVersos);

  /* ── 6 · lo curricular, en las tarjetas del docente ────────── */
  titulo('6 · Las tarjetas del docente');
  const tGrados = bloque(pagina, 'docente-grados', 'div');
  const tRef = bloque(pagina, 'docente-referencia', 'div');
  const recursos = bloque(pagina, 's-recursos', 'div') || '';
  ok(tGrados && tRef, 'están «docente-grados» y «docente-referencia»');
  ok(tGrados && tRef && recursos.includes(tGrados) && recursos.includes(tRef), 'y las dos van en la pestaña Recursos');
  const grados = sinEtiquetas(tGrados || ''), ref = sinEtiquetas(tRef || '');
  ok(/10\.º/.test(grados) && /11\.º/.test(grados) && /\bBCH\b/.test(grados) && /\bBTP\b/.test(grados),
    '«Para el docente» dice qué grado y qué bachillerato la usa');
  ok(/propuesta/i.test(grados) && /Cuándo darla/i.test(grados), 'y que cuándo darla es una propuesta');
  ok(/Lo creativo/.test(grados) && /no califica/.test(grados), 'y le dice que el revisor del poema no califica');
  const malCnb = [];
  CURRICULO.forEach(doc => {
    const md = a.dcnb[doc.trozo];
    if (md === undefined) { malCnb.push('falta _dev/dcnb/' + doc.trozo); return; }
    const tramo = /páginas (\d+)[–-](\d+)/.exec(md) || [];
    const llanoMd = llano(md);
    doc.citas.forEach(c => {
      if (!llanoMd.includes(llano(c.frase))) malCnb.push(doc.de + ': el programa no dice «' + c.frase + '»');
      if (!(c.p >= Number(tramo[1]) && c.p <= Number(tramo[2]))) malCnb.push(doc.de + ': la p. ' + c.p + ' no es de ese programa (' + tramo[1] + ' a ' + tramo[2] + ')');
      /* la tarjeta lo dice, y con esa página */
      const marca = c.clave || c.frase;
      const i = ref.indexOf(marca);
      if (i < 0) malCnb.push('la referencia no dice «' + marca + '»');
      /* la página va cerca de la frase, antes («en la p. 15, los
         actitudinales…») o después («… en la p. 111») */
      else if (!c.clave && !new RegExp('p\\. ' + c.p + '\\b').test(ref.slice(Math.max(0, i - 140), i + marca.length + 260))) malCnb.push('la referencia no da la p. ' + c.p + ' de «' + c.frase + '»');
    });
  });
  ok(!malCnb.length, 'cada frase del programa que cita la referencia está en _dev/dcnb/ y su página cae en su tramo', malCnb.slice(0, 6));
  ok(grados.includes(CE16), 'el criterio CE1.6 se copia entero, como lo escribe el programa');
  const pend = bloque(pagina, 'docente-pendientes', 'ul') || '';
  const nPend = (pend.match(/<li\b/gi) || []).length;
  ok(nPend >= 4 && /Diccionario de la lengua española/.test(pend) && /derecho de autor/i.test(pend) && /Programación mensual/i.test(pend),
    'la lista de pendientes dice lo que no se pudo confirmar (diccionario, derecho de autor, programación)', nPend);
  ok(/es\.wikisource\.org/.test(ref) && /Ejemplo nuestro/.test(ref), 'la referencia dice de dónde salen los versos y cuáles son propios');

  /* ── 7 · nada colgado al diccionario ───────────────────────── */
  titulo('7 · Ninguna definición con fuente inventada');
  const FUENTE_NO_CONSULTADA = /\bRAE\b|\bDLE\b|Real Academia|Diccionario de la lengua|seg[uú]n el diccionario/i;
  const cuelgan = [];
  if (FUENTE_NO_CONSULTADA.test(sinEtiquetas(alumno))) cuelgan.push('la página, fuera de las tarjetas del docente');
  pintado.filter(c => FUENTE_NO_CONSULTADA.test(c.txt)).forEach(c => cuelgan.push('contenido.js (' + c.llave + '): ' + c.txt.slice(0, 60)));
  if (FUENTE_NO_CONSULTADA.test(sinEtiquetas(ficha))) cuelgan.push('la ficha');
  const refSinPend = sinEtiquetas((tRef || '').replace(pend, '')) + ' ' + grados;
  if (FUENTE_NO_CONSULTADA.test(refSinPend)) cuelgan.push('las tarjetas del docente, fuera de la lista de pendientes');
  ok(!cuelgan.length, 'ni la página, ni el motor, ni la ficha citan al diccionario, que no se pudo consultar', cuelgan);
  ok(/redacci[oó]n propia/.test(ref), 'la referencia dice que las definiciones son redacción propia');

  /* ── 8 · el alumno escribe ─────────────────────────────────── */
  titulo('8 · Lo creativo');
  const lab = bloque(alumno, 's-lab', 'div') || '';
  ok(/id="tv-versos"/.test(lab) && /id="tv-figuras"/.test(lab) && /tvComprueba\(\)/.test(lab), 'el laboratorio tiene «caza la figura»');
  ok(/id="tv-temas"/.test(lab) && /id="tv-moldes"/.test(lab) && /id="tv-armado"/.test(lab), 'tiene «arma tu verso»');
  ok(/<textarea\b[^>]*id="tv-poema"/.test(lab) && /tvRevisa\(\)/.test(lab), 'y tiene «tu poema», con su revisor');
  const etiquetada = /<label\b[^>]*for="tv-poema"/.test(lab) || /<textarea\b[^>]*id="tv-poema"[^>]*aria-label(ledby)?=/.test(lab) || /<textarea\b[^>]*aria-label(ledby)?=[^>]*id="tv-poema"/.test(lab);
  ok(etiquetada, 'la caja del poema tiene nombre para quien la oye y no la ve');
  ok((taller.moldes || []).length >= 4 && (taller.temas || []).length >= 3, 'hay moldes y temas para armar versos', [(taller.moldes || []).length, (taller.temas || []).length]);
  ok(/id="tarea-poema"/.test(bloque(alumno, 's-tareas', 'div') || ''), 'la pestaña Tareas trae la tarea del poema');
  const hojaTaller = /<h2>[^<]*Taller: escribe tu poema<\/h2>[\s\S]*?<div class="renglones">([\s\S]*?)<\/div>\s*<\/div>/.exec(ficha);
  const renglones = hojaTaller ? (hojaTaller[1].match(/<div>/g) || []).length + 1 : 0;
  ok(renglones >= 8, 'la ficha trae el taller con renglones para escribir el poema a mano', renglones);
  ok(/rubrica|rúbrica/i.test(ficha), 'y la rúbrica con que el docente lo valora');
  const guion = a.propio.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
  ok(!/\.innerHTML\s*=|insertAdjacentHTML|document\.write/.test(guion), 'el guion del laboratorio no pinta nada como HTML: lo que escribe el alumno es texto');
  ok(!/localStorage|sessionStorage|fetch\(|XMLHttpRequest|sendBeacon/.test(guion), 'ni guarda ni envía lo que el alumno escribe');
  ok(!/Math\.random/.test(guion), 'ni echa suertes');
  ok(/MotorMisiones\.registrarLaboratorio\(/.test(guion), 'y se registra en el motor como laboratorio de la misión');
  ok(/no es una nota/i.test(JSON.stringify(taller.revisor || {})) || /no es una nota/i.test(guion), 'el revisor le dice al alumno que lo suyo no es una nota');
  /* Enlaces en los dos sentidos: la misión lleva a su ficha y la ficha trae
     el QR de la misión (que el QR lleve a ESTA página lo lee
     verifica-fichas-espanol-iii). */
  ok(recursos.includes('../../' + FICHA), 'la misión enlaza su ficha');
  ok(/qr-mision-figuras-retoricas\.png/.test(ficha) && a.hayQr, 'la ficha trae el QR de la misión, y el QR existe');

  return filas;
}

/* ── leer lo de verdad ───────────────────────────────────────── */
function deVerdad() {
  const registro = JSON.parse(lee(REGISTRO));
  const guardados = {};
  [].concat(registro.citas || [], registro.autores || []).forEach(x => {
    if (!x.archivo || x.archivo.indexOf('wikisource/') !== 0) return;
    const p = path.join(RAIZ, DIR_REGISTRO, x.archivo);
    if (fs.existsSync(p)) guardados[x.archivo] = fs.readFileSync(p, 'utf8');
  });
  const dcnb = {};
  CURRICULO.forEach(d => {
    const p = path.join(RAIZ, '_dev/dcnb', d.trozo);
    if (fs.existsSync(p)) dcnb[d.trozo] = fs.readFileSync(p, 'utf8');
  });
  return {
    pagina: lee(PAGINA),
    contenido: lee(CARPETA + '/js/contenido.js'),
    propio: lee(CARPETA + '/js/figuras-retoricas-propio.js'),
    ficha: lee(FICHA),
    catalogo: lee('js/data/misiones.js'),
    himno: lee('js/data/himno.js'),
    registro, guardados, dcnb,
    hayQr: fs.existsSync(path.join(RAIZ, 'img/qr-mision-figuras-retoricas.png')),
    /* El plazo se cuenta desde el día en que se cotejaron los versos, no
       desde hoy: así la sonda dice lo mismo cualquier día que se corra. */
    hoy: (registro.citas[0] || {}).consulta
  };
}

/* ── el ensayo: cada regla, rota a propósito ─────────────────── */
function copia(a) {
  const c = Object.assign({}, a);
  c.registro = JSON.parse(JSON.stringify(a.registro));
  c.guardados = Object.assign({}, a.guardados);
  c.dcnb = Object.assign({}, a.dcnb);
  return c;
}
/* Cambia un trozo y avisa si el trozo no estaba: un ensayo que no rompe nada
   sale «verde» y parece que la regla no vigila, cuando lo que falló fue el
   ensayo. */
function cambia(txt, de, a) {
  if (typeof de === 'string' ? !txt.includes(de) : !de.test(txt)) throw new Error('el ensayo no encontró qué romper: ' + de);
  return txt.replace(de, a);
}
const ENSAYOS = [
  ['el catálogo le pone un grado', /nivel se dice sin número/, a => { a.catalogo = cambia(a.catalogo, /grade: 'Bachillerato'(?=[^\n]*media-figuras-retoricas)/, "grade: '10.º y 11.º'"); }],
  ['el catálogo la llama distinto', /la llaman igual/, a => { a.catalogo = cambia(a.catalogo, "title: 'Figuras retóricas en la poesía'", "title: 'Figuras retóricas'"); }],
  ['la página se queda con el total viejo de etapas', /misma etapa/, a => { a.pagina = cambia(a.pagina, /Etapa 16 de \d+/, 'Etapa 16 de 15'); }],
  ['el catálogo le da la etapa de otra misión', /no pisa la de otra/, a => { a.catalogo = cambia(a.catalogo, /etapa: 16(?=[^\n]*media-figuras-retoricas)/, 'etapa: 15'); }],
  ['se le quita la tarjeta a una figura', /Epíteto: /, a => { a.contenido = cambia(a.contenido, "{w:'Epíteto'", "{w:'Adjetivo que adorna'"); }],
  ['una figura se queda sin pregunta con ejemplo', /Onomatopeya: /, a => { a.contenido = cambia(a.contenido, /la definición de onomatopeya/g, 'la definición'); }],
  ['una figura se queda sin su definición en los pareados', /Hipérbaton: /, a => { a.contenido = cambia(a.contenido, /\{term:'Hipérbaton'/g, "{term:'Desorden'"); }],
  ['a un verso de Darío se le cambia una palabra en la guía', /todo verso firmado/, a => { a.pagina = cambia(a.pagina, 'su boca de fresa', 'su boca de cereza'); }],
  ['a un verso del laboratorio se le cambia una palabra', /todo verso firmado/, a => { a.contenido = cambia(a.contenido, "'Volverán las oscuras golondrinas','en tu balcón", "'Volverán las negras golondrinas','en tu balcón"); }],
  ['un verso se le atribuye a otro autor', /todo verso firmado/, a => { a.contenido = cambia(a.contenido, "autor:'Juan Ramón Molina',obra:'«Pesca de sirenas»'", "autor:'Rubén Darío',obra:'«Sonatina»'"); }],
  ['una pregunta cita un verso que no está en el registro', /todo verso firmado/, a => { a.contenido = cambia(a.contenido, '«Que ha perdido la risa, que ha perdido el color» (Rubén Darío, «Sonatina»)', '«Juventud, divino tesoro» (Rubén Darío, «Sonatina»)'); }],
  ['se firma un verso con un autor que no está en el registro', /todo verso firmado/, a => { a.pagina = cambia(a.pagina, '<span class="v-autor">Francisco de Quevedo, «A una nariz»</span>', '<span class="v-autor">Gabriela Mistral, «Piececitos»</span>'); }],
  ['un recuadro de verso pierde la firma', /todo verso firmado/, a => { a.pagina = cambia(a.pagina, /<span class="v-autor">Ejemplo nuestro<\/span>/, '<span class="v-autor"></span>'); }],
  ['al Himno se le cambia una palabra', /todo verso firmado/, a => { a.pagina = cambia(a.pagina, /es un lampo de cielo(?=[\s\S]{0,200}Himno Nacional)/, 'es un trozo de cielo'); }],
  ['a la ficha se le cambia un verso', /todo verso firmado/, a => { a.ficha = cambia(a.ficha, '<i>Por una mirada, un mundo;</i>', '<i>Por una mirada, el mundo entero;</i>'); }],
  ['se nombra a un autor que se decidió no citar', /no se nombra a ningún autor/, a => { a.contenido = cambia(a.contenido, "{w:'Figura retórica',a:'", "{w:'Figura retórica',a:'Como escribió Gabriela Mistral. "); }],
  ['el registro dice un verso que la transcripción no trae', /tal cual en su transcripción/, a => { a.registro.citas[0].lineas[1].fuente = 'Los suspiros se escapan de su boca de cereza,'; }],
  ['falta una transcripción guardada', /tal cual en su transcripción/, a => { delete a.guardados[a.registro.citas[2].archivo]; }],
  ['el registro guarda una obra que ya no se cita', /no sobra ninguna obra/, a => { const c = JSON.parse(JSON.stringify(a.registro.citas[0])); c.id = 'dario-otra'; c.obra = '«Lo fatal»'; a.registro.citas.push(c); }],
  ['el registro guarda un verso que ya no se lee', /ni un verso que no se lea/, a => { a.registro.citas[0].lineas.push({ fuente: 'Sonatina', aqui: 'la libélula vaga de una vaga ilusión' }); a.guardados[a.registro.citas[0].archivo] += '\nla libélula vaga de una vaga ilusión'; }],
  ['un autor murió hace menos de 75 años', /murió hace más de/, a => { a.registro.autores[0].muere = 1957; }],
  ['el año de un autor no está en su fuente', /murió hace más de/, a => { a.registro.autores[4].cita = '(1865 - 1890)'; a.registro.autores[4].muere = 1890; }],
  ['la tarjeta del docente da otro año', /murió hace más de/, a => { a.pagina = cambia(a.pagina, '(1836-1870)', '(1836-1871)'); }],
  ['se borra la tarjeta «Para el docente»', /están «docente-grados»/, a => { a.pagina = cambia(a.pagina, 'id="docente-grados"', 'id="grados"'); }],
  ['la tarjeta del docente deja de decir la modalidad', /qué grado y qué bachillerato/, a => { a.pagina = cambia(a.pagina, /10\.º grado, BCH y BTP/, '10.º grado').replace(/11\.º grado, BTP/, '11.º grado').replace(/La métrica del Himno \(CE4\.5\)/, 'La métrica'); }],
  ['la referencia cita una página que no es del programa', /cae en su tramo/, a => { a.pagina = cambia(a.pagina, '«Elementos de fondo y forma sobre poesía», «Modernismo en Honduras, principales representantes» y «Análisis del Himno Nacional» en la p. 111', '«Elementos de fondo y forma sobre poesía», «Modernismo en Honduras, principales representantes» y «Análisis del Himno Nacional» en la p. 211'); }],
  ['la referencia cita una frase que el programa no dice', /cae en su tramo/, a => { const k = CURRICULO[1].trozo; a.dcnb[k] = cambia(a.dcnb[k], /Modernismo en Honduras/g, 'Vanguardia en Honduras'); }],
  ['se borra la lista de pendientes', /lista de pendientes/, a => { a.pagina = cambia(a.pagina, 'id="docente-pendientes"', 'id="pendientes"'); }],
  ['la guía le cuelga una definición al diccionario', /citan al diccionario/, a => { a.pagina = cambia(a.pagina, '<h2>🌹 ¿Qué es una figura retórica?</h2>', '<h2>🌹 ¿Qué es una figura retórica?</h2><p>Según el diccionario de la RAE, es un adorno.</p>'); }],
  ['una pregunta le cuelga una definición al DLE', /citan al diccionario/, a => { a.contenido = cambia(a.contenido, "{q:'Un mismo verso puede tener", "{q:'Según el DLE, un mismo verso puede tener"); }],
  ['se quita la caja del poema', /«tu poema», con su revisor/, a => { a.pagina = cambia(a.pagina, 'id="tv-poema"', 'id="tv-otro"'); }],
  ['se quita la tarea del poema', /tarea del poema/, a => { a.pagina = cambia(a.pagina, 'id="tarea-poema"', 'id="tarea-otra"'); }],
  ['la ficha pierde los renglones del taller', /renglones para escribir/, a => { a.ficha = cambia(a.ficha, /<div class="renglones">[\s\S]*?<\/div>\s*<\/div>/, '<div class="renglones"><div>1</div></div>'); }],
  ['el laboratorio pinta como HTML lo que escribe el alumno', /no pinta nada como HTML/, a => { a.propio += '\nfunction tvMal(x){document.getElementById("tv-revision").innerHTML = x;}'; }],
  ['el laboratorio guarda el poema', /ni guarda ni envía/, a => { a.propio += '\nfunction tvGuarda(x){localStorage.setItem("poema", x);}'; }],
  ['la misión deja de enlazar su ficha', /enlaza su ficha/, a => { a.pagina = cambia(a.pagina, /\.\.\/\.\.\/fichas\/ficha-figuras-retoricas\.html/g, '../../fichas/index.html'); }]
];

/* ── a correr ────────────────────────────────────────────────── */
const real = deVerdad();
const filas = revisa(real);
let fallos = 0;
console.log('\n════════ FIGURAS RETÓRICAS EN LA POESÍA ════════');
filas.forEach(f => {
  if (f.titulo) { console.log('\n── ' + f.titulo + ' ──'); return; }
  if (!f.bien) fallos++;
  const extra = f.extra !== undefined && (!f.bien || typeof f.extra === 'number') ? '  → ' + JSON.stringify(f.extra) : '';
  console.log((f.bien ? '  ✓ ' : '  ✘ ') + f.txt + extra);
});

console.log('\n── Ensayo: cada regla, rota a propósito ──');
let ciegos = 0;
ENSAYOS.forEach(([que, debe, rompe]) => {
  let rojas;
  try {
    const c = copia(real);
    rompe(c);
    rojas = revisa(c).filter(f => f.txt && !f.bien);
  } catch (e) {
    ciegos++; console.log('  ✘ ' + que + '  → ' + e.message); return;
  }
  const vio = rojas.some(f => debe.test(f.txt));
  if (!vio) ciegos++;
  console.log((vio ? '  ✓ ' : '  ✘ ') + 'se pone roja si ' + que + (vio ? '' : '  → salieron rojas: ' + JSON.stringify(rojas.map(f => f.txt))));
});

if (fallos || ciegos) {
  console.log('\n❌ ' + (fallos ? fallos + ' fallo(s) en la misión' : '') + (fallos && ciegos ? ' y ' : '') + (ciegos ? ciegos + ' regla(s) que no se ponen rojas cuando deben' : '') + '.\n');
  process.exit(1);
}
console.log('\n✅ TODO EN VERDE: las diez figuras están en todas partes, cada verso ajeno tiene su fuente y lo curricular vive en las tarjetas del docente.\n');
