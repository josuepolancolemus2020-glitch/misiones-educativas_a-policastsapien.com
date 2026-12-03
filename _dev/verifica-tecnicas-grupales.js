#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · «Técnicas grupales y entrevista»: lo que es solo suyo
   ------------------------------------------------------------
   Lo que toda misión cumple ya lo miran otras sondas, y a esta misión
   la cubren como a las demás: el examen sin pistas
   (verifica-examen-sin-pistas), las 50 formas (verifica-conceptual-
   banco-grande), la ficha armada desde su bloque, su QR y sus hojas
   (verifica-fichas-espanol-iii), que la práctica no copie el examen
   (verifica-ficha-no-copia-examen), que no se vea ningún grado
   (verifica-sin-marcas-de-grado-espanol-iii) y que la insignia de toda
   la ruta diga el mismo total (verifica-secuencia-espanol-iii).

   Aquí va lo que esas no pueden saber, porque es de esta misión y de
   ninguna otra:

   1. EL CATÁLOGO la registra una sola vez, en la Ruta de la Palabra,
      con su nivel dicho sin número de grado y con el mismo título que
      lleva la página. No se le exige ser la última etapa: la ruta va a
      seguir creciendo, y esa exigencia ya hubo que quitársela a la
      misión anterior el día que nació esta.
   2. ⚠️ LAS CINCO TÉCNICAS QUE SE PIDIERON ESTÁN, Y EN TODAS PARTES.
      Entrevista, debate, mesa redonda, panel y foro: cada una con su
      título y su diálogo de ejemplo en la guía, su tarjeta, su botón y
      al menos una situación en el laboratorio, su definición y al
      menos una situación en cada banco del examen, y su lugar en la
      ficha. Una técnica que se enseña y no se pregunta, o que se
      pregunta y no está en la hoja, es media misión.
   3. LO QUE SE PIDIÓ ENSEÑAR DE ELLAS: los papeles (moderador,
      panelistas, entrevistador y entrevistado), los pasos, la cortesía
      y los turnos de palabra, las cuatro etapas de la entrevista en su
      orden y las preguntas abiertas y cerradas. Está en la guía, en la
      ficha y el examen lo pregunta.
   4. ⚠️ EL LABORATORIO NO SE CONTRADICE. Cada situación apunta a una
      técnica que tiene botón; cada entrevista por ordenar trae las
      cuatro etapas y llega REVUELTA (si llegara en orden, el ejercicio
      estaría resuelto antes de tocarlo); y lo que el taller llama
      «abierta» o «cerrada» coincide con lo que después el revisor de
      la guía va a decir de una pregunta que empiece igual. La guía de
      Karla, que la página y la ficha ponen de modelo, pasa por la misma
      vara: si el revisor le dijera «cerrada» a la que el modelo rotula
      «abierta», el alumno no sabría a quién creerle.
   5. EL ALUMNO PREPARA LO SUYO, EN TRES SITIOS: el laboratorio (su
      guía y su plan), las dos tareas y la hoja de trabajo de la ficha,
      con renglones. El revisor no pone nota, no guarda ni envía lo que
      el alumno escribe, y nunca lo pinta como HTML.
   6. ⚠️ TODO EJEMPLO ES NUESTRO Y LO DICE. Cada diálogo de la página y
      cada recuadro de ejemplo de la ficha lleva su firma «Ejemplo
      nuestro»; las situaciones del laboratorio se dicen inventadas. Y
      como no hay ni una fuente ajena, a la vista del alumno no puede
      aparecer nada que lo parezca: ni «según tal autor», ni un año
      entre paréntesis, ni un porcentaje, ni el diccionario.
   7. ⚠️ LO CURRICULAR ESTÁ, Y SOLO DONDE DEBE. Las dos tarjetas del
      docente («docente-grados» y «docente-referencia») dicen qué grado
      y qué bachillerato usa la misión, con las páginas del programa;
      cada frase citada está en el currículo troceado de `_dev/dcnb/` y
      su página cae dentro del trozo. Dicen que la programación es una
      propuesta y listan lo pendiente de fuente. Que nada de eso se vea
      fuera de esas tarjetas lo mira la sonda de las marcas de grado:
      las dos juntas son la regla entera.
   8. CADA PREGUNTA NUEVA DICE DÓNDE SE ESTUDIA, Y ESE SITIO EXISTE. La
      «fuente» de las 40 preguntas del banco grande nombra un título de
      la guía o una actividad: el título tiene que estar en la página,
      tal cual.

   Al final se ensaya: se rompe cada regla a propósito sobre una copia
   en memoria y se comprueba que sale roja. Una sonda que no se pone
   roja cuando debe no vigila nada.

   Uso: node _dev/verifica-tecnicas-grupales.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const CARPETA = 'misiones/media-tecnicas-grupales';
const PAGINA = CARPETA + '/tecnicas-grupales.html';
const FICHA = 'fichas/ficha-tecnicas-grupales.html';
const QR = 'img/qr-mision-tecnicas-grupales.png';

/* Las cinco que pidió el encargo. `id` es el del botón del laboratorio. */
const TECNICAS = [
  { id: 'entrevista', nombre: 'Entrevista' },
  { id: 'debate',     nombre: 'Debate' },
  { id: 'mesa',       nombre: 'Mesa redonda' },
  { id: 'panel',      nombre: 'Panel' },
  { id: 'foro',       nombre: 'Foro' }
];
const ETAPAS = ['Preparación', 'Apertura', 'Desarrollo', 'Cierre'];
/* Lo que el encargo pidió enseñar además de las técnicas. Cada uno es un
   título de la guía (se compara sin tildes ni signos). */
const TITULOS_PEDIDOS = [
  'Quién hace qué: los papeles',
  'Los pasos de una técnica grupal',
  'Cortesía y turnos de palabra',
  'Las cuatro etapas de la entrevista',
  'Preguntas abiertas y preguntas cerradas',
  'La guía de entrevista'
];
const PAPELES = ['moderador', 'panelista', 'entrevistador', 'entrevistado'];

/* Lo que la tarjeta del docente afirma del currículo: en qué trozo de
   `_dev/dcnb/` está la frase y en qué página dice la tarjeta que está. El
   trozo no marca cada página, solo su tramo («páginas 109–113»): la página
   exacta se leyó en el PDF, y aquí se vigila que no se salga del tramo y que
   la frase siga estando en el programa. `clave` es lo que la tarjeta escribe
   para nombrarla cuando no la copia entera. */
const CE13 = 'Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes';
const CE14_10 = 'Ejercita estrategias discursivas como: escuchar, argumentar, negociar y consensuar ideas a través de las diferentes formas de intercambio';
const CURRICULO = [
  { trozo: 'cnb-media-bch-ciencias-y-humanidades-18-espanol-undecimo-grado.md', de: 'BCH, Español de 11.º', citas: [
    { p: 109, frase: CE13 },
    { p: 110, frase: 'Técnicas grupales' },
    { p: 110, frase: 'Organiza y participa en conversatorios sobre la lectura de las obras de escritores hondureños' },
    { p: 111, frase: 'La entrevista' },
    { p: 111, frase: 'El debate, mesa redonda y el panel' },
    { p: 111, frase: 'Tolerancia y respeto por la opinión ajena' },
    { p: 111, frase: 'Cortesía' },
    { p: 112, frase: 'Disposición para seguir reglas y normas de trabajo' },
    { p: 112, frase: 'Plenarias y conversatorios' }
  ] },
  { trozo: 'cnb-media-bch-ciencias-y-humanidades-05-espanol-decimo-grado.md', de: 'BCH, Español de 10.º', citas: [
    { p: 11, frase: CE14_10 },
    { p: 14, frase: 'El contrato comunicativo y los ejes de relación interpersonal (La persona social, la cortesía)' },
    { p: 15, frase: 'Respeto a sus interlocutores en la práctica del discurso oral' },
    { p: 15, frase: 'Emisión de juicios de pensamiento propio y respeta el pensamiento divergente' },
    { p: 16, frase: 'Formas de expresión oral (debates, entrevistas, foros, etc.)' },
    { p: 17, frase: 'Cada docente puede considerar el orden en el que impartirá los contenidos', clave: 'la nota sobre el orden de los contenidos en la p. 17' }
  ] },
  { trozo: 'cnb-media-btp-administracion-empresas-2025-17-espanol.md', de: 'BTP en Administración de Empresas, Español de 11.º', citas: [
    { p: 94, frase: 'Conoce los elementos de una entrevista para el ámbito laboral y social' },
    { p: 94, frase: 'Aplica las diferentes técnicas grupales en el desarrollo de temas previamente investigados' },
    { p: 96, frase: 'La entrevista laboral' },
    { p: 96, frase: 'Elementos y comportamiento en la entrevista' },
    { p: 97, frase: 'El debate, la mesa redonda y el panel.' },
    { p: 97, frase: 'Participación ordenada en las discusiones' },
    { p: 98, frase: 'Planifica y realiza entrevistas locales y/o nacionales' }
  ] },
  { trozo: 'cnb-media-btp-administracion-empresas-2025-06-espanol.md', de: 'BTP en Administración de Empresas, Español de 10.º', citas: [
    { p: 12, frase: CE14_10, clave: 'el CE1.4 en la p. 12' },
    { p: 16, frase: 'Formas de expresión oral (debates, entrevistas, foros, etc.)', clave: 'las formas de expresión oral en la p. 16' },
    { p: 18, frase: 'Cada docente puede considerar el orden en el que impartirá los contenidos', clave: 'la nota sobre el orden en la p. 18' }
  ] },
  { trozo: 'cnb-media-btp-sistematizacion-informatica-12-2025-18-espanol.md', de: 'BTP en Sistematización Informática, Español de 11.º', citas: [
    { p: 96, frase: 'Aplica las diferentes técnicas grupales en el desarrollo de temas previamente investigados', clave: 'el CE1.4 y el CE1.6 están en la p. 96' },
    { p: 97, frase: 'La entrevista laboral', clave: '«La entrevista laboral», en la p. 97' },
    { p: 98, frase: 'Elementos y comportamiento en la entrevista', clave: '«El debate, la mesa redonda y el panel.», en la p. 98' }
  ] },
  { trozo: 'cnb-media-btp-sistematizacion-informatica-12-2025-05-espanol.md', de: 'BTP en Sistematización Informática, Español de 10.º', citas: [
    { p: 11, frase: CE14_10, clave: 'el CE1.4 está en la p. 11' },
    { p: 15, frase: 'Formas de expresión oral (debates, entrevistas, foros, etc.)', clave: 'las formas de expresión oral, en la p. 15' }
  ] },
  /* Aquí la tarjeta dice la página una sola vez («En la p. 85 del PDF:») y
     después copia seis frases de esa página: por eso `atras`, que deja
     buscar la página más lejos de la frase. */
  { trozo: 'dcneb-basica-iii-ciclo-24-comunicacion-septimo-grado-1de3.md', de: 'DCNEB de III Ciclo, 7.º', atras: 1300, citas: [
    { p: 85, frase: 'conversación ordenada y metódica acerca de un tema específico' },
    { p: 85, frase: 'diálogo sostenido por un grupo reducido de personas' },
    { p: 85, frase: 'discusión de un tema, por parte de un público y con la dirección de una persona designada' },
    { p: 85, frase: 'reunión de especialistas o personas bien informadas acerca de determinado tema, quienes aportan puntos de vista divergentes' },
    { p: 85, frase: 'Elaboran la guía o guion de la entrevista' },
    { p: 85, frase: 'uso correcto de turnos de intercambio' }
  ] },
  { trozo: 'dcneb-basica-iii-ciclo-31-comunicacion-noveno-grado-1de4.md', de: 'DCNEB de III Ciclo, 9.º', citas: [
    { p: 158, frase: 'presentación de los expositores' },
    { p: 158, frase: 'indicaciones de las normas a seguir en el desarrollo del evento' }
  ] }
];

/* Lo que delataría una fuente ajena. La misión no cita a nadie: todo es
   redacción propia, así que nada de esto puede salir donde lee el alumno. */
const FUENTE_AJENA = /\bRAE\b|\bDLE\b|Real Academia|Diccionario de la lengua|seg[uú]n (el|la|los|las|un|una) (diccionario|autor|autora|autores|expertos?|especialistas?|manual|libro|estudio|encuesta|ley)|\bcomo (dijo|escribi[oó]|afirm[aó]|se[ñn]al[aó])\b|\bet al\b|\(\s*(1[5-9]|20)\d\d\s*\)|\d\s?%|\bpor ciento\b/i;

/* ── herramientas ────────────────────────────────────────────── */
const lee = rel => fs.readFileSync(path.join(RAIZ, rel), 'utf8');

/* Sin tildes, sin signos y en minúscula. La ñ se queda. */
function llano(s) {
  return String(s).toLowerCase()
    .replace(/ñ/g, '\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0001/g, 'ñ')
    .replace(/[^a-z0-9ñ]+/g, ' ').trim();
}
const sinEtiquetas = s => String(s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const sinComentariosHtml = s => s.replace(/<!--[\s\S]*?-->/g, '');
const sinGuiones = s => s.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
const sinLetra = o => String(o).replace(/^[a-d]\)\s*/, '');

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

/* Las tarjetas de la guía: cada `<h2>` con lo que le sigue hasta el
   siguiente. Así se sabe qué ejemplo va con qué título. */
function tarjetas(guia) {
  const out = [], re = /<h2\b[^>]*>([\s\S]*?)<\/h2>/gi;
  let m, ant = null;
  while ((m = re.exec(guia))) {
    if (ant) ant.cuerpo = guia.slice(ant.fin, m.index);
    ant = { titulo: sinEtiquetas(m[1]), fin: m.index + m[0].length, cuerpo: '' };
    out.push(ant);
  }
  if (ant) ant.cuerpo = guia.slice(ant.fin);
  return out;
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

/* La misma cuenta que hace el revisor de la guía en el laboratorio
   (`ltComienzo` y `ltSueleSerAbierta`): con qué palabras empieza la
   pregunta. Se repite aquí porque aquel guion vive en el navegador; si
   allá cambia la regla, la sonda de navegador lo nota (compara las dos). */
function sueleSerAbierta(pregunta, abre) {
  const c = String(pregunta).toLowerCase().replace(/^[\s\d.)\-•*«]+/, '').replace(/^¿\s*/, '');
  return (abre || []).some(a => c.indexOf(a + ' ') === 0 || c === a || c.indexOf(a + ',') === 0);
}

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
  const L = C.laboratorioOral || {};

  /* ── 1 · el catálogo ───────────────────────────────────────── */
  titulo('1 · El catálogo');
  const cat = carga(a.catalogo);
  const mias = (cat.MISSIONS || []).filter(m => m.url === PAGINA);
  ok(mias.length === 1, 'la misión está una sola vez en js/data/misiones.js', mias.length);
  const M = mias[0] || {};
  ok((cat.MISSIONS || []).filter(m => m.id === M.id).length === 1, 'su id no lo usa otra misión', M.id);
  const tituloPag = (/<title>Misión (.+?) \|/.exec(a.pagina) || [])[1];
  ok(M.title && M.title === tituloPag, 'el catálogo y la página la llaman igual', [M.title, tituloPag]);
  ok(M.title === (C.TEXTOS || {}).titulo, 'y el contenido también', C.TEXTOS && C.TEXTOS.titulo);
  ok(new RegExp('Misión ' + M.title + '\\b').test(sinEtiquetas(ficha)), 'y la ficha también');
  ok(M.subject === 'español' && M.ruta === 'palabra', 'es de Español y va en la Ruta de la Palabra', [M.subject, M.ruta]);
  ok(typeof M.grade === 'string' && M.grade.trim() && !/\d|º|°|d[eé]cimo|und[eé]cimo|\bBCH\b|\bBTP\b/i.test(M.grade),
    'su nivel se dice sin número de grado ni modalidad', M.grade);
  const deRuta = (cat.MISSIONS || []).filter(m => m.ruta === 'palabra');
  const tope = deRuta.length;
  ok(deRuta.filter(m => m.etapa === M.etapa).length === 1 && M.etapa >= 1 && M.etapa <= tope,
    'su etapa cabe en la ruta y no pisa la de otra', [M.etapa, tope]);
  ok(new RegExp('Etapa ' + M.etapa + ' de ' + tope + '\\b').test(sinEtiquetas(alumno)),
    'la página dice la misma etapa y el mismo total que el catálogo', 'Etapa ' + M.etapa + ' de ' + tope);

  /* ── 2 · las cinco técnicas ────────────────────────────────── */
  titulo('2 · Las cinco técnicas, en todas partes');
  const guia = (bloque(alumno, 's-aprende', 'div') || '') + (bloque(alumno, 's-estructura', 'div') || '');
  const cartas = tarjetas(guia);
  const titulosGuia = cartas.map(c => llano(c.titulo));
  const fichas = (C.fcData || []).map(t => llano(t.w));
  const botones = (L.tecnicas || []).map(t => t.id);
  const terminos = (C.evalPRBank || []).map(p => llano(p.term));
  const situacionDe = (banco, n) => (banco || []).some(q => /¿Qué técnica es\?/.test(q.q) && llano(sinLetra(q.o[q.a])) === n);
  const fichaFilas = (ficha.match(/<td class="k"[^>]*>[\s\S]*?<\/td>/gi) || []).map(sinEtiquetas).map(llano);
  const fichaPareados = (ficha.match(/<td>\d+\. ____ [^<]*<\/td>/g) || []).map(sinEtiquetas).map(llano);
  const fichaOpciones = (ficha.match(/<span class="op">[\s\S]*?<\/span>/gi) || []).map(sinEtiquetas).map(t => llano(t.replace(/^[a-d]\s/, '')));
  TECNICAS.forEach(t => {
    const n = llano(t.nombre), faltan = [];
    const suyas = cartas.filter(c => (' ' + llano(c.titulo) + ' ').includes(' ' + n + ' '));
    if (!suyas.length) faltan.push('un título en la guía');
    else if (!suyas.some(c => /<div class="dialogo">/.test(c.cuerpo))) faltan.push('un diálogo de ejemplo bajo su título');
    if (!fichas.includes(n)) faltan.push('su tarjeta');
    if (!botones.includes(t.id)) faltan.push('su botón en el laboratorio');
    if (!(L.situaciones || []).some(s => s.es === t.id)) faltan.push('una situación del laboratorio');
    if (!terminos.includes(n)) faltan.push('su definición en los pareados del examen');
    if (!situacionDe(C.evalMCBank, n)) faltan.push('una situación en el examen (formas 1 a 30)');
    if (!situacionDe(C.evalMCBankNuevo, n)) faltan.push('una situación en el banco grande del examen');
    if (!fichaFilas.some(f => f.split(' ').slice(-n.split(' ').length).join(' ') === n || f === n)) faltan.push('su fila en la tabla de la ficha');
    if (!fichaPareados.some(f => f.endsWith(' ' + n) || f === n)) faltan.push('su pareado en la ficha');
    if (!fichaOpciones.includes(n)) faltan.push('una opción en la selección de la ficha');
    ok(!faltan.length, t.nombre + ': guía con ejemplo, tarjeta, laboratorio, examen y ficha', faltan.length ? faltan : undefined);
  });
  /* Un botón del laboratorio sin situación es una técnica que el alumno
     nunca puede acertar; una situación sin botón, una que nunca puede marcar. */
  const sinSituacion = botones.filter(id => !(L.situaciones || []).some(s => s.es === id));
  const sinBoton = (L.situaciones || []).filter(s => !botones.includes(s.es)).map(s => s.es);
  ok(botones.length === TECNICAS.length && !sinSituacion.length && !sinBoton.length,
    'en el laboratorio, toda técnica tiene situación y toda situación tiene botón', sinSituacion.concat(sinBoton));

  /* ── 3 · lo que se pidió enseñar de ellas ──────────────────── */
  titulo('3 · Papeles, pasos, cortesía, etapas y preguntas');
  const sinTitulo = TITULOS_PEDIDOS.filter(t => !titulosGuia.some(g => g.includes(llano(t))));
  ok(!sinTitulo.length, 'la guía tiene su tarjeta de papeles, pasos, cortesía y turnos, etapas, preguntas y guía de entrevista', sinTitulo);
  const guiaLlana = ' ' + llano(sinEtiquetas(guia)) + ' ';
  const fichaLlana = ' ' + llano(sinEtiquetas(ficha)) + ' ';
  const sinPapel = PAPELES.filter(p => !guiaLlana.includes(' ' + p) || !fichaLlana.includes(' ' + p));
  ok(!sinPapel.length, 'moderador, panelistas, entrevistador y entrevistado se nombran en la guía y en la ficha', sinPapel);
  ok(/turnos? de palabra/.test(guiaLlana) && /cortesia/.test(guiaLlana) && /turnos? de palabra/.test(fichaLlana) && /cortesia/.test(fichaLlana),
    'la cortesía y los turnos de palabra están en la guía y en la ficha');
  /* Las cuatro etapas, en su orden, en los tres sitios donde se leen. */
  const enOrden = txt => { let i = -1; return ETAPAS.every(e => { const j = txt.indexOf(e, i + 1); if (j < 0) return false; i = j; return true; }); };
  const cartaEtapas = cartas.find(c => llano(c.titulo).includes('las cuatro etapas de la entrevista')) || { cuerpo: '' };
  ok(enOrden(sinEtiquetas(cartaEtapas.cuerpo)), 'la guía da las cuatro etapas de la entrevista en su orden');
  ok(JSON.stringify((L.etapas || []).map(e => e.nombre)) === JSON.stringify(ETAPAS), 'el laboratorio las tiene en el mismo orden', (L.etapas || []).map(e => e.nombre));
  const filasEtapa = (ficha.match(/<td class="k"[^>]*>\d\. [^<]*<\/td>/g) || []).map(sinEtiquetas).join(' ');
  ok(enOrden(filasEtapa), 'y la ficha también', filasEtapa);
  const respuestas = [].concat(C.evalCPBank || [], C.evalCPBankNuevo || []).map(q => llano(q.a));
  const sinPregunta = ETAPAS.map(llano).filter(e => !respuestas.includes(e));
  ok(!sinPregunta.length, 'el examen pregunta las cuatro etapas', sinPregunta);
  const pedidos = ['moderador', 'pregunta abierta', 'pregunta cerrada', 'cortesia'].filter(t => !terminos.includes(t));
  ok(!pedidos.length && respuestas.includes('entrevistador') && respuestas.includes('entrevistado') && respuestas.includes('turno'),
    'y pregunta por quien modera, por quien entrevista y quien responde, por el turno, la cortesía y las dos clases de pregunta', pedidos);

  /* ── 4 · el laboratorio no se contradice ───────────────────── */
  titulo('4 · El laboratorio');
  const idsEtapa = (L.etapas || []).map(e => e.id);
  const malOrden = [];
  (L.ordena || []).forEach((caso, n) => {
    const pasos = caso.pasos || [], des = caso.desorden || [];
    if (pasos.length < 8) malOrden.push('entrevista ' + (n + 1) + ': trae ' + pasos.length + ' acciones');
    if (idsEtapa.some(id => !pasos.some(p => p.etapa === id))) malOrden.push('entrevista ' + (n + 1) + ': le falta una etapa');
    if (pasos.some(p => !idsEtapa.includes(p.etapa))) malOrden.push('entrevista ' + (n + 1) + ': una acción con etapa desconocida');
    if (des.slice().sort((x, y) => x - y).join() !== pasos.map((_, i) => i).join()) malOrden.push('entrevista ' + (n + 1) + ': el desorden no es un reparto de sus acciones');
    const etapas = des.map(i => idsEtapa.indexOf((pasos[i] || {}).etapa));
    if (etapas.every((e, i) => i === 0 || e >= etapas[i - 1])) malOrden.push('entrevista ' + (n + 1) + ': llega ya ordenada');
    if (!/ejemplo nuestro/i.test(caso.titulo || '')) malOrden.push('entrevista ' + (n + 1) + ': no dice que es un ejemplo nuestro');
  });
  ok((L.ordena || []).length >= 2 && !malOrden.length, 'cada entrevista por ordenar trae las cuatro etapas y llega revuelta', malOrden);
  const preguntas = L.preguntas || [];
  const abiertas = preguntas.filter(p => p.tipo === 'abierta'), cerradas = preguntas.filter(p => p.tipo === 'cerrada');
  ok(abiertas.length >= 3 && cerradas.length >= 3 && abiertas.length + cerradas.length === preguntas.length && preguntas.every(p => /^¿.+\?$/.test(p.txt) && p.porque),
    'hay preguntas abiertas y cerradas, con sus signos y su porqué', [abiertas.length, cerradas.length]);
  const abre = (L.guia || {}).abre || [];
  const encontradas = preguntas.filter(p => sueleSerAbierta(p.txt, abre) !== (p.tipo === 'abierta')).map(p => p.txt);
  ok(abre.length > 0 && !encontradas.length, 'lo que el taller llama abierta o cerrada es lo mismo que dirá el revisor de la guía', encontradas);
  /* La guía de Karla, modelo en la página y en la ficha: «1. ¿…? (abierta)». */
  const modelo = txt => [...txt.matchAll(/(¿[^¿?]+\?)\s*\((abierta|cerrada)\)/g)].map(m => ({ txt: m[1], tipo: m[2] }));
  const delModelo = modelo(sinEtiquetas(guia)).concat(modelo(sinEtiquetas(ficha)));
  const modeloMal = delModelo.filter(p => sueleSerAbierta(p.txt, abre) !== (p.tipo === 'abierta')).map(p => p.txt);
  ok(delModelo.length >= 12 && !modeloMal.length, 'y la guía de Karla, que la página y la ficha ponen de modelo, pasa por la misma vara (' + delModelo.length + ' preguntas rotuladas)', modeloMal);
  const plan = L.plan || {};
  const idsPlan = (plan.tecnicas || []).map(t => t.id);
  ok(idsPlan.join() === 'debate,mesa' && idsPlan.every(id => ((plan.pasos || {})[id] || []).length >= 4) && (plan.normas || []).length >= 6 && (plan.tiempos || []).length >= 2 && (L.guia || {}).minimo >= 6,
    'el plan se puede armar como debate o como mesa redonda, con pasos, tiempos y normas de dónde escoger', idsPlan);
  const lab = bloque(alumno, 's-lab', 'div') || '';
  const idsLab = ['lab-display', 'lt-tecnicas', 'lt-res1', 'lt-orden', 'lt-res2', 'lt-pregunta', 'lt-tipos', 'lt-res3',
    'lt-g-persona', 'lt-g-proposito', 'lt-g-preguntas', 'lt-revision', 'lt-hoja-guia', 'lt-plan-tec', 'lt-p-tema', 'lt-p-modera', 'lt-plan-normas', 'lt-hoja-plan'];
  const sinId = idsLab.filter(id => !new RegExp('\\bid="' + id + '"').test(lab));
  ok(!sinId.length, 'la página trae los cinco paneles del laboratorio', sinId);
  const cajas = ['lt-g-persona', 'lt-g-proposito', 'lt-g-preguntas', 'lt-p-tema', 'lt-p-modera', 'lt-p-favor', 'lt-p-contra', 'lt-p-participantes', 'lt-p-tiempo'];
  const sinNombre = cajas.filter(id => !new RegExp('<label\\b[^>]*\\bfor="' + id + '"').test(lab));
  ok(!sinNombre.length, 'cada caja donde el alumno escribe tiene nombre para quien la oye y no la ve', sinNombre);

  /* ── 5 · el alumno prepara lo suyo ─────────────────────────── */
  titulo('5 · Lo que el alumno prepara');
  ok(/ltRevisaGuia\(\)/.test(lab) && /ltArmaGuia\(\)/.test(lab) && /ltArmaPlan\(\)/.test(lab), 'el laboratorio deja revisar la guía y armar la guía y el plan');
  const tareas = bloque(alumno, 's-tareas', 'div') || '';
  ok(/id="tarea-guia-entrevista"/.test(tareas) && /id="tarea-plan-debate"/.test(tareas), 'la pestaña Tareas trae la tarea de la guía y la del plan');
  ok(/comunidad/.test(sinEtiquetas(bloque(tareas, 'tarea-guia-entrevista', 'div') || '')) && /comunidad/.test(sinEtiquetas(bloque(tareas, 'tarea-plan-debate', 'div') || '')),
    'y las dos piden un tema o una persona de su comunidad');
  const renglones = (ficha.match(/<div class="renglones">([\s\S]*?)<\/div>\s*<\/div>/g) || []).map(r => (r.match(/<div>/g) || []).length);
  ok(renglones.length === 2 && renglones.every(n => n >= 8), 'la ficha trae los dos talleres con renglones para escribir a mano', renglones);
  ok(/Taller: tu guía de entrevista/.test(ficha) && /Taller: el plan de tu debate o de tu mesa redonda/.test(ficha), 'con sus dos títulos');
  ok(/Rúbrica/i.test(ficha) && /Preparó su guía de entrevista/.test(ficha), 'y la rúbrica con que el docente lo valora');
  const guion = a.propio.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
  ok(!/\.innerHTML\s*=|insertAdjacentHTML|document\.write/.test(guion), 'el guion del laboratorio no pinta nada como HTML: lo que escribe el alumno es texto');
  ok(!/localStorage|sessionStorage|fetch\(|XMLHttpRequest|sendBeacon/.test(guion), 'ni guarda ni envía lo que el alumno escribe');
  ok(!/Math\.random/.test(guion), 'ni echa suertes');
  ok(!/\b(addXP|gainXP|xp\s*\+=|pts\(|fin\()/.test(guion), 'ni reparte XP: no es un juego de aciertos');
  ok(/MotorMisiones\.registrarLaboratorio\(/.test(guion), 'y se registra en el motor como laboratorio de la misión');
  ok(/no es una nota/i.test(guion) && /aquí no se guarda/.test(guion), 'el revisor le dice al alumno que lo suyo no es una nota, y que no se guarda');

  /* ── 6 · todo ejemplo es nuestro ───────────────────────────── */
  titulo('6 · Todo ejemplo es nuestro, y lo dice');
  const dialogos = alumno.match(/<div class="dialogo">[\s\S]*?<\/div>/gi) || [];
  const sinFirma = dialogos.filter(d => !/^Ejemplo nuestro/.test(sinEtiquetas((/<span class="d-autor">([\s\S]*?)<\/span>/i.exec(d) || [])[1] || '')));
  ok(dialogos.length >= TECNICAS.length + 1 && !sinFirma.length, 'cada diálogo de la página lleva su firma «Ejemplo nuestro» (' + dialogos.length + ')', sinFirma.map(d => sinEtiquetas(d).slice(0, 50)));
  const recuadros = ficha.match(/<div class="(dialogo|historia)">[\s\S]*?<\/small>/gi) || [];
  const nRecuadros = (ficha.match(/<div class="(dialogo|historia)">/gi) || []).length;
  const sinFirmaF = recuadros.filter(r => !/^Ejemplo nuestro/.test(sinEtiquetas((/<small>([\s\S]*?)<\/small>/i.exec(r) || [])[1] || '')));
  ok(nRecuadros >= 2 && recuadros.length === nRecuadros && !sinFirmaF.length, 'y cada recuadro de ejemplo de la ficha también', [nRecuadros, recuadros.length]);
  ok(/inventada para esta misión/.test(guion), 'las situaciones y las preguntas del laboratorio se dicen inventadas');
  ok(/ejemplos? nuestros?|frases nuestras|son nuestros/i.test(sinEtiquetas(ficha)) && /no existen/.test(sinEtiquetas(ficha)) && /no existen/.test(sinEtiquetas(guia)),
    'y la guía y la ficha dicen que las personas de los ejemplos no existen');
  const pintado = cadenas(Object.keys(C).filter(k => typeof C[k] !== 'function').map(k => C[k]))
    .filter(c => c.llave !== 'curriculo' && c.llave !== 'grado');
  const ajenas = [];
  const mira = (txt, donde) => { const m = FUENTE_AJENA.exec(txt); if (m) ajenas.push(donde + ': «' + txt.slice(Math.max(0, m.index - 25), m.index + 30) + '»'); };
  /* De la página se miran las pestañas donde se lee y se escribe. La
     constancia no: su «0%» es el avance del alumno, no un dato. */
  ['s-aprende', 's-estructura', 's-lab', 's-tareas', 's-recursos'].forEach(id => mira(sinEtiquetas(bloque(alumno, id, 'div') || ''), 'la página (' + id + ')'));
  pintado.forEach(c => mira(sinEtiquetas(c.txt), 'contenido.js (' + c.llave + ')'));
  mira(sinEtiquetas(ficha), 'la ficha');
  ok(!ajenas.length, 'a la vista del alumno no hay nada que parezca una cita, un autor, una cifra ni el diccionario', ajenas.slice(0, 5));

  /* ── 7 · lo curricular, en las tarjetas del docente ────────── */
  titulo('7 · Las tarjetas del docente');
  const tGrados = bloque(pagina, 'docente-grados', 'div');
  const tRef = bloque(pagina, 'docente-referencia', 'div');
  const recursos = bloque(pagina, 's-recursos', 'div') || '';
  ok(tGrados && tRef, 'están «docente-grados» y «docente-referencia»');
  ok(tGrados && tRef && recursos.includes(tGrados) && recursos.includes(tRef), 'y las dos van en la pestaña Recursos');
  const grados = sinEtiquetas(tGrados || ''), ref = sinEtiquetas(tRef || '');
  ok(/10\.º/.test(grados) && /11\.º/.test(grados) && /\bBCH\b/.test(grados) && /\bBTP\b/.test(grados),
    '«Para el docente» dice qué grado y qué bachillerato la usa');
  ok(/propuesta/i.test(grados) && /Cuándo darla/i.test(grados), 'y que cuándo darla es una propuesta');
  ok(/Lo que el alumno prepara/.test(grados) && /no califica/.test(grados), 'y le dice qué prepara el alumno y que el revisor no califica');
  ok(grados.includes(CE13), 'el criterio CE1.3 se copia entero, como lo escribe el programa');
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
      /* la página va cerca de la frase, antes o después */
      else if (!new RegExp('p\\. ' + c.p + '\\b').test(c.clave ? marca : ref.slice(Math.max(0, i - (doc.atras || 140)), i + marca.length + 320))) malCnb.push('la referencia no da la p. ' + c.p + ' de «' + c.frase + '»');
    });
  });
  ok(!malCnb.length, 'cada frase del programa que cita la referencia está en _dev/dcnb/ y su página cae en su tramo', malCnb.slice(0, 6));
  const pend = bloque(pagina, 'docente-pendientes', 'ul') || '';
  const nPend = (pend.match(/<li\b/gi) || []).length;
  ok(nPend >= 6 && /manual/i.test(pend) && /Diccionario de la lengua española/.test(pend) && /Programación mensual/i.test(pend) && /cuatro etapas/.test(pend),
    'la lista de pendientes dice lo que no se pudo confirmar (manual, etapas, diccionario, programación)', nPend);
  ok(/Ejemplo nuestro/.test(ref) && /palabras propias/.test(ref) && /No hay citas de autor/.test(ref), 'la referencia dice que los ejemplos son propios y que las definiciones van con palabras propias');
  /* El diccionario solo se nombra para decir que NO se consultó. */
  const refSinPend = sinEtiquetas((tRef || '').replace(pend, '')) + ' ' + grados;
  ok(!/\bRAE\b|\bDLE\b|Real Academia|Diccionario de la lengua/i.test(refSinPend), 'y fuera de la lista de pendientes no se nombra al diccionario como fuente');

  /* ── 8 · la fuente de cada pregunta nueva existe ───────────── */
  titulo('8 · Dónde se estudia cada pregunta nueva');
  const nuevas = [].concat(C.evalTFBankNuevo || [], C.evalMCBankNuevo || [], C.evalCPBankNuevo || [], C.evalPRBankNuevo || []);
  const titulosTal = cartas.map(c => c.titulo.replace(/^[^\wÁÉÍÓÚáéíóú¿«]+/, '').trim());
  const actividades = sinEtiquetas(alumno);
  const hojas = (ficha.match(/<section class="pagina"|<div class="pagina"/g) || []).length;
  const sinSitio = [];
  nuevas.forEach(q => String(q.fuente || '').split(' · ').forEach(parte => {
    let m;
    if ((m = /^Guía \(Aprende\): (.+)$/.exec(parte))) { if (!titulosTal.includes(m[1])) sinSitio.push(q.k + ': la guía no tiene el título «' + m[1] + '»'); }
    else if ((m = /^Ficha, página (\d+)$/.exec(parte))) { if (!(Number(m[1]) >= 1 && Number(m[1]) <= hojas)) sinSitio.push(q.k + ': la ficha no tiene la página ' + m[1]); }
    else if ((m = /^Actividad (?:Clasifica: |Laboratorio: )?«?(.+?)»?$/.exec(parte))) { if (!llano(actividades).includes(llano(m[1])) && !llano(JSON.stringify(C.classGroups || '')).includes(llano(m[1]))) sinSitio.push(q.k + ': no hay actividad «' + m[1] + '»'); }
    else sinSitio.push(q.k + ': fuente que no se entiende: «' + parte + '»');
  }));
  ok(nuevas.length === 40 && !sinSitio.length, 'las 40 preguntas del banco grande mandan a un título de la guía o a una actividad que existe', sinSitio.slice(0, 6));

  /* Enlaces en los dos sentidos: la misión lleva a su ficha y la ficha trae
     el QR de la misión (que el QR lleve a ESTA página lo lee
     verifica-fichas-espanol-iii). */
  ok(recursos.includes('../../' + FICHA), 'la misión enlaza su ficha');
  ok(/qr-mision-tecnicas-grupales\.png/.test(ficha) && a.hayQr, 'la ficha trae el QR de la misión, y el QR existe');
  ok(/pestaña Recursos/.test(sinEtiquetas(ficha)), 'y su nota al docente manda a la pestaña Recursos, que es donde está lo curricular');

  return filas;
}

/* ── leer lo de verdad ───────────────────────────────────────── */
function deVerdad() {
  const dcnb = {};
  CURRICULO.forEach(d => {
    const p = path.join(RAIZ, '_dev/dcnb', d.trozo);
    if (fs.existsSync(p)) dcnb[d.trozo] = fs.readFileSync(p, 'utf8');
  });
  return {
    pagina: lee(PAGINA),
    contenido: lee(CARPETA + '/js/contenido.js'),
    propio: lee(CARPETA + '/js/tecnicas-grupales-propio.js'),
    ficha: lee(FICHA),
    catalogo: lee('js/data/misiones.js'),
    dcnb,
    hayQr: fs.existsSync(path.join(RAIZ, QR))
  };
}

/* ── el ensayo: cada regla, rota a propósito ─────────────────── */
function copia(a) {
  const c = Object.assign({}, a);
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
  ['el catálogo le pone un grado', /nivel se dice sin número/, a => { a.catalogo = cambia(a.catalogo, /grade: 'Bachillerato'(?=[^\n]*media-tecnicas-grupales)/, "grade: '11.º BCH'"); }],
  ['el catálogo la llama distinto', /la llaman igual/, a => { a.catalogo = cambia(a.catalogo, "title: 'Técnicas grupales y entrevista'", "title: 'Técnicas grupales'"); }],
  ['el catálogo le da la etapa de otra misión', /no pisa la de otra/, a => { a.catalogo = cambia(a.catalogo, /etapa: 17(?=[^\n]*media-tecnicas-grupales)/, 'etapa: 16'); }],
  ['la página se queda con un total viejo de etapas', /misma etapa/, a => { a.pagina = cambia(a.pagina, /Etapa 17 de \d+/, 'Etapa 17 de 16'); }],
  ['a una técnica se le quita el título en la guía', /^Foro: /, a => { a.pagina = cambia(a.pagina, /<h2>🙋 El foro<\/h2>/, '<h2>🙋 Todos opinan</h2>'); }],
  ['a una técnica se le quita su diálogo de ejemplo', /^Panel: /, a => { a.pagina = cambia(a.pagina, /(<h2>🪑 El panel<\/h2>[\s\S]*?)<div class="dialogo">/, '$1<div class="otro">'); }],
  ['a una técnica se le quita la tarjeta', /^Debate: /, a => { a.contenido = cambia(a.contenido, "{w:'Debate'", "{w:'Discusión'"); }],
  ['el laboratorio se queda sin situaciones de una técnica', /^Foro: /, a => { a.contenido = cambia(a.contenido, /es:'foro'/g, "es:'panel'"); }],
  ['el laboratorio pierde el botón de una técnica', /toda situación tiene botón/, a => { a.contenido = cambia(a.contenido, "{id:'mesa',nombre:'Mesa redonda',breve:'grupo pequeño, sin bandos'}", "{id:'ronda',nombre:'Mesa redonda',breve:'grupo pequeño, sin bandos'}"); }],
  ['una técnica se queda sin su definición en los pareados', /^Mesa redonda: /, a => { a.contenido = cambia(a.contenido, "{term:'Mesa redonda'", "{term:'Conversación'"); }],
  ['el examen deja de traer una situación de una técnica', /^Entrevista: /, a => { a.contenido = cambia(a.contenido, /(mc-sit-junta-agua[\s\S]{0,40})/, '$1').replace(/o:\['a\) entrevista','b\) foro','c\) panel','d\) debate'\],a:0/, "o:['a) entrevista','b) foro','c) panel','d) debate'],a:2"); if (!/a:2,k:'mc-sit-junta-agua'/.test(a.contenido)) throw new Error('el ensayo no encontró qué romper: la situación de la junta de agua'); }],
  ['la ficha pierde la fila de una técnica', /^Panel: /, a => { a.ficha = cambia(a.ficha, /<td class="k"[^>]*>🪑 Panel<\/td>/g, '<td class="k">🪑 Invitados</td>'); }],
  ['la guía pierde la tarjeta de cortesía y turnos', /tarjeta de papeles, pasos, cortesía/, a => { a.pagina = cambia(a.pagina, 'Cortesía y turnos de palabra</h2>', 'Cómo portarse</h2>'); }],
  ['la guía deja de nombrar a los panelistas', /moderador, panelistas/, a => { a.pagina = cambia(a.pagina, /panelistas?/gi, 'invitados'); }],
  ['la guía da las etapas en otro orden', /la guía da las cuatro etapas/, a => { a.pagina = cambia(a.pagina, /(Las cuatro etapas de la entrevista<\/h2>[\s\S]*?)2\. Apertura([\s\S]*?)3\. Desarrollo/, '$12. Desarrollo$23. Apertura'); }],
  ['el laboratorio da las etapas en otro orden', /el laboratorio las tiene en el mismo orden/, a => { a.contenido = cambia(a.contenido, /(\{id:'apertura',nombre:'Apertura'\}),(\s*)(\{id:'desarrollo',nombre:'Desarrollo'\})/, '$3,$2$1'); }],
  ['el examen deja de preguntar una etapa', /pregunta las cuatro etapas/, a => { a.contenido = cambia(a.contenido, /a:'apertura',acc:/, "a:'comienzo',acc:"); }],
  ['una entrevista del laboratorio llega ya ordenada', /llega revuelta/, a => { a.contenido = cambia(a.contenido, /desorden:\[[\d,\s]+\]/, 'desorden:[0,1,2,3,4,5,6,7]'); }],
  ['a una entrevista del laboratorio le falta una etapa', /llega revuelta/, a => { a.contenido = cambia(a.contenido, /etapa:'cierre'/g, "etapa:'desarrollo'"); }],
  ['el taller llama cerrada a una pregunta que el revisor diría abierta', /lo mismo que dirá el revisor/, a => { a.contenido = cambia(a.contenido, "{txt:'¿Cómo llegó el agua al barrio?',tipo:'abierta'", "{txt:'¿Cómo llegó el agua al barrio?',tipo:'cerrada'"); }],
  ['el revisor deja de reconocer un comienzo que el modelo usa', /la guía de Karla/, a => { a.contenido = cambia(a.contenido, "'qué les','que les',", ''); }],
  ['el plan se queda con dos normas', /el plan se puede armar/, a => { a.contenido = cambia(a.contenido, /normas:\[[^\]]+\]/, "normas:['Pedir la palabra.','Respetar el tiempo.']"); }],
  ['la página pierde un panel del laboratorio', /cinco paneles/, a => { a.pagina = cambia(a.pagina, 'id="lt-hoja-plan"', 'id="lt-otra"'); }],
  ['una caja del laboratorio pierde su nombre', /tiene nombre para quien la oye/, a => { a.pagina = cambia(a.pagina, 'for="lt-g-preguntas"', 'for="lt-otra"'); }],
  ['se quita la tarea del plan', /tarea de la guía y la del plan/, a => { a.pagina = cambia(a.pagina, 'id="tarea-plan-debate"', 'id="tarea-otra"'); }],
  ['la ficha pierde los renglones de un taller', /renglones para escribir/, a => { a.ficha = cambia(a.ficha, /<div class="renglones">[\s\S]*?<\/div>\s*<\/div>/, '<div class="renglones"><div>1.</div></div>'); }],
  ['el laboratorio pinta como HTML lo que escribe el alumno', /no pinta nada como HTML/, a => { a.propio += '\nfunction ltMal(x){document.getElementById("lt-revision").innerHTML = x;}'; }],
  ['el laboratorio guarda la guía del alumno', /ni guarda ni envía/, a => { a.propio += '\nfunction ltGuarda(x){localStorage.setItem("guia", x);}'; }],
  ['el laboratorio echa suertes', /ni echa suertes/, a => { a.propio += '\nfunction ltAzar(){return Math.random();}'; }],
  ['un diálogo de la página pierde la firma', /cada diálogo de la página/, a => { a.pagina = cambia(a.pagina, '<span class="d-autor">Ejemplo nuestro</span>', '<span class="d-autor"></span>'); }],
  ['un diálogo se le cuelga a un autor', /cada diálogo de la página/, a => { a.pagina = cambia(a.pagina, '<span class="d-autor">Ejemplo nuestro</span>', '<span class="d-autor">Tomado de un manual de oratoria</span>'); }],
  ['un recuadro de la ficha pierde la firma', /cada recuadro de ejemplo de la ficha/, a => { a.ficha = cambia(a.ficha, /<small>Ejemplo nuestro\. Karla y don Julio no existen\.<\/small>/, ''); }],
  ['la guía cita a un autor con año', /nada que parezca una cita/, a => { a.pagina = cambia(a.pagina, '<h2>⚔️ El debate</h2>', '<h2>⚔️ El debate</h2><p>Como escribió Cassany (1994), debatir es confrontar.</p>'); }],
  ['una pregunta mete una cifra inventada', /nada que parezca una cita/, a => { a.contenido = cambia(a.contenido, "{q:'Interrumpir a quien está hablando", "{q:'El 80 % de las personas cree que interrumpir a quien está hablando"); }],
  ['la ficha le cuelga una definición al diccionario', /nada que parezca una cita/, a => { a.ficha = cambia(a.ficha, 'Una <strong>entrevista</strong> es un diálogo', 'Según el diccionario de la RAE, una <strong>entrevista</strong> es un diálogo'); }],
  ['se borra la tarjeta «Para el docente»', /están «docente-grados»/, a => { a.pagina = cambia(a.pagina, 'id="docente-grados"', 'id="grados"'); }],
  ['la tarjeta del docente deja de decir la modalidad', /qué grado y qué bachillerato/, a => { a.pagina = cambia(a.pagina, '11.º grado, BTP', '11.º grado').replace('10.º grado, BCH y BTP', '10.º grado').replace(/(id="docente-grados"[\s\S]*?)El programa del BTP/, '$1El programa'); if (/\bBTP\b/.test(sinEtiquetas(bloque(a.pagina, 'docente-grados', 'div') || ''))) throw new Error('el ensayo no encontró qué romper: quedó un BTP en la tarjeta'); }],
  ['la referencia cita una página que no es del programa', /cae en su tramo/, a => { a.pagina = cambia(a.pagina, '«Disposición para seguir reglas y normas de trabajo» y «Plenarias y conversatorios» en la p. 112', '«Disposición para seguir reglas y normas de trabajo» y «Plenarias y conversatorios» en la p. 212'); }],
  ['la referencia cita una frase que el programa no dice', /cae en su tramo/, a => { const k = CURRICULO[0].trozo; a.dcnb[k] = cambia(a.dcnb[k], /Tolerancia y respeto por la opinión ajena/g, 'Tolerancia'); }],
  ['falta un trozo del currículo', /cae en su tramo/, a => { delete a.dcnb[CURRICULO[2].trozo]; }],
  ['se borra la lista de pendientes', /lista de pendientes/, a => { a.pagina = cambia(a.pagina, 'id="docente-pendientes"', 'id="pendientes"'); }],
  ['la referencia le cuelga las definiciones al diccionario', /no se nombra al diccionario como fuente/, a => { a.pagina = cambia(a.pagina, 'La misión las dice con palabras propias, sin comillas.', 'La misión las toma del Diccionario de la lengua española.'); }],
  ['una pregunta nueva manda a un título que la guía no tiene', /mandan a un título de la guía/, a => { a.contenido = cambia(a.contenido, "fuente:'Guía (Aprende): El foro'", "fuente:'Guía (Aprende): El foro abierto'"); }],
  ['la misión deja de enlazar su ficha', /enlaza su ficha/, a => { a.pagina = cambia(a.pagina, /\.\.\/\.\.\/fichas\/ficha-tecnicas-grupales\.html/g, '../../fichas/index.html'); }],
  ['falta el QR', /el QR existe/, a => { a.hayQr = false; }]
];

/* ── a correr ────────────────────────────────────────────────── */
const real = deVerdad();
const filas = revisa(real);
let fallos = 0;
console.log('\n════════ TÉCNICAS GRUPALES Y ENTREVISTA ════════');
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
console.log('\n✅ TODO EN VERDE: las cinco técnicas están en todas partes, el laboratorio no se contradice, todo ejemplo se dice propio y lo curricular vive en las tarjetas del docente.\n');
