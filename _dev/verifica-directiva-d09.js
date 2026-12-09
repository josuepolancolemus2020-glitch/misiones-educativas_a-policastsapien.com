#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Directiva Docente D09 «Funciones y competencias del
   director; documentación y archivo escolar»: lo que es solo suyo
   ------------------------------------------------------------
   Lo que toda misión cumple ya lo miran otras sondas, y a esta la
   cubren como a las demás: el examen sin pistas y la práctica de la
   ficha sin pistas (verifica-examen-sin-pistas), las 50 formas
   (verifica-conceptual-banco-grande), que la práctica no copie el
   examen (verifica-ficha-no-copia-examen) y el candado de las páginas
   del maestro (verifica-solo-docente).

   Aquí va lo que esas no pueden saber, porque es de esta misión:

   1. ⚠️ NO ES DEL ALUMNO. Es la sexta misión del Concurso de
      Directiva Docente y solo la ve el maestro registrado: vive en el
      área «directiva» de las Misiones del maestro, después de D01, de
      D08, de la misión de la Guía del PEC de 2008, de D14 y de D03,
      lleva el candado y NO está en el catálogo del alumno, ni en
      ninguna ruta, ni en ninguna página que el alumno abra.
   2. ⚠️ UNA SOLA FUENTE. El Reglamento de Centros Educativos, Acuerdo
      Ejecutivo No. 1361-SE-2014, que está en `_dev/leyes/`. Cada dato
      dice su artículo y su inciso, sin número de página (la página
      cambia entre la edición impresa y la digital, y solo la lista de
      Recursos la guarda). El artículo y el inciso son de los que se
      leyeron, y la página de Recursos es la de ese artículo (la tabla
      `TABLA`, que se copió al leer cada página en su imagen: el texto
      extraído mezcla las dos columnas). Un
      artículo que no está en la tabla no se leyó: no se cita. Y no se
      cita ningún otro acuerdo: el 1370-SE-2014 es de la misión D08.
   3. ⚠️ AL PIE DE LA LETRA, CON SUS ERRATAS. Los trece incisos del
      artículo 65 y los ocho del 64 van como están impresos. El inciso
      b) dice «Plan Educativo de Centro» (el artículo 61 dice
      «Proyecto»); el d) dice «de acuerdos a las necesidades» y «del
      centro educativo a y centros educativos en redes»; el c),
      «perfeccionamiento de recurso humano». La misión las copia y
      avisa; no las corrige. Toda cita entre comillas que empieza como
      un texto del impreso sigue como el impreso.
   4. ⚠️ «DIRECCIÓN DOCENTE», NO «EL DIRECTOR». El artículo 65 le habla
      a «El personal en función de Dirección Docente». El título de la
      misión dice director porque así se llama el tema; fuera del
      título, la palabra solo aparece entre comillas, para decir que el
      impreso no la escribe, o como respuesta equivocada.
   5. ⚠️ DE LA DOCUMENTACIÓN, SOLO LO QUE EL ARTÍCULO DICE. Los incisos
      j), k) y l). El sistema del inciso j) se llama «Sistema Nacional
      de Información Educativa» y no lleva la sigla de ninguna
      plataforma. El inciso k) no enumera los libros: ninguna frase
      afirma un libro con su nombre. La palabra «archivo» es del
      título, no del artículo: «archivo» y «archivos», como palabra
      entera, solo van entre comillas. «Archivero» sí pasa: es el
      mueble de la dirección, y no dice nada del artículo.
   6. ⚠️ NO SE INVENTAN COMPETENCIAS. El artículo 71 deja el perfil de
      cada puesto para un Manual que no está entre las fuentes. Toda
      frase que diga «competencias» o «perfil» lo dice para negarlo o
      para mandar a ese Manual. Y las funciones del artículo 64 se
      enseñan como comunes a los tres: función docente, dirección
      docente y orientación pedagógica.
   7. EL CENTRO DEL CASO ES INVENTADO Y SE DICE.
   8. EL DIAGNÓSTICO DE ENTRADA: cuarenta preguntas mixtas, diez por
      tema, que no son las del examen, con la correcta repartida.
   9. EL LABORATORIO: una situación, «¿Qué hace usted?», una sola
      decisión correcta, la razón de cada opción y un inciso que la
      sostiene. Los trece incisos tienen su caso.
  10. AL CALIFICAR SE DICE QUÉ FALTA PARA EL 100 %: cada pregunta del
      examen lleva su tema, su artículo y dónde se estudia, y ese sitio
      existe en la sección Aprende.
  11. LAS SECCIONES Y RECURSOS: las pestañas, la tabla de los incisos,
      los detalles del impreso y las fuentes pendientes.
  12. SE HABLA DE USTED Y SIN GUIONES LARGOS, y ni la pantalla ni la
      hoja llevan una marca de grado.
  13. LA FICHA es del maestro: candado, QR, su fuente y las mismas
      reglas de cita y de letra que la pantalla.
  14. EL SELLO de los guiones de la misión es uno solo: el motor, el
      contenido, el guion propio y todo lo de «Afianza lo aprendido».
  15. ⚠️ «AFIANZA LO APRENDIDO» ES DE LA MISIÓN Y CUMPLE SUS REGLAS. La
      sección va entre Evaluación y Recursos, su pestaña entre
      Evaluación y Constancia, y la misión cuenta quince secciones. Lo
      que se lee en sus 16 actividades y en sus dibujos pasa por las
      mismas reglas de texto de arriba (la 2 a la 6 y la 12), como una
      fuente más al lado de la pantalla, los datos y el guion: ni «el
      director» fuera de comillas, ni siglas, ni libros con nombre, ni
      competencias afirmadas, ni un perfil sin el artículo 71, ni una
      cita con otra página. Lo que el motor de la sección exige (las
      16 piezas, los porqués, la tolerancia, los dibujos) lo mira
      verifica-afianza, con D09 en su tabla.

   Al final se ensaya: se rompe cada regla a propósito sobre una copia
   en memoria y se comprueba que sale roja. Una sonda que no se pone
   roja cuando debe no vigila nada.

   Uso: node _dev/verifica-directiva-d09.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const SLUG = 'directiva-d09-funciones-archivo';
const CARPETA = 'misiones/' + SLUG;
const PAGINA = CARPETA + '/d09-funciones-archivo.html';
const PROPIO = CARPETA + '/js/d09-funciones-archivo-propio.js';
const HOJA_CSS = CARPETA + '/css/d09-funciones-archivo.css';
const AFIANZA = CARPETA + '/js/afianza-datos.js';
const IMG = CARPETA + '/img';
/* El retrato de Marta no se redibuja en cada misión: es el de D01. */
const RETRATO_D01 = 'misiones/directiva-d01-concurso/img/d01-marta.svg';
/* Lo que la página carga de «Afianza lo aprendido», en su orden: la
   tolerancia, el núcleo, una pieza por tipo y, al final, los datos. */
const PIEZAS_AFIANZA = ['tolerancia', 'nucleo', 'puzzle-doble', 'puzzle-intercambio', 'puzzle-agujero', 'asociacion-simple', 'asociacion-compleja', 'memoria',
  'completar-texto', 'rellenar-huecos', 'identificar-elementos', 'ordenar-elementos', 'respuesta-escrita', 'sopa-letras', 'crucigrama', 'exploracion', 'identificacion', 'pantalla-informacion'];
const GUIONES_AFIANZA = PIEZAS_AFIANZA.map(p => '../../js/afianza/' + p + '.js').concat(['js/afianza-datos.js']);
const FICHA = 'fichas/ficha-' + SLUG + '.html';
const QR = 'img/qr-mision-' + SLUG + '.png';
const PDF = '_dev/leyes/reglamento-centros-educativos-acuerdo-1361-se-2014.pdf';
const LEEME = '_dev/leyes/README.md';
const CATALOGO_MAESTRO = 'js/tools/formacion-docente.js';
const TITULO = 'Funciones y competencias del director; documentación y archivo escolar';
const TITULO_AREA = 'D09 · ' + TITULO;

/* ── Qué página del PDF tiene cada artículo ──────────────────────
   Se copió al leer cada página en su imagen (pdftoppm), no del texto
   extraído. El artículo que empieza en una página y termina en la
   siguiente lleva las dos. Lo que no está aquí no se verificó, y por
   eso citarlo es un fallo: primero se lee la página, después se añade
   a la tabla y solo entonces se usa. */
const TABLA = {
  encabezado: [1, 1], firmas: [9, 9], 'Título III': [8, 8], 'Título IV': [8, 8],
  1: [1, 1], 2: [1, 1], 3: [1, 1], 61: [7, 8], 64: [8, 8], 65: [8, 8], 66: [8, 9],
  70: [9, 9], 71: [9, 9], 72: [9, 9], 75: [9, 9], 76: [9, 9]
};
/* Los incisos que tiene cada artículo que los usa. */
const INCISOS = { 64: 'abcdefgh', 65: 'abcdefghijklm' };
const PAGINAS_USADAS = [1, 7, 8, 9];

/* ── Lo que el impreso dice, copiado de la imagen de la página ── */
const ENCABEZADO_65 = 'Artículo 65. El personal en función de Dirección Docente, tendrá además de las responsabilidades establecidas en el Reglamento de Carrera Docente y los reglamentos específicos de cada nivel las siguientes funciones:';
const INCISOS_65 = [
  'Desarrollar la gestión del centro educativo en aplicación a los reglamentos y manuales y la normativa que apruebe la Dirección Departamental de Educación;',
  'Elaborar el Plan Educativo de Centro con la participación de la Comunidad Educativa y darle seguimiento a su ejecución;',
  'Orientar el trabajo del personal docente y estimular el constante perfeccionamiento de recurso humano bajo su responsabilidad;',
  'Distribuir el recurso humano en función docente de acuerdos a las necesidades técnico pedagógico del centro educativo a y centros educativos en redes;',
  'Organizar las jornadas laborales del centro educativo y centros educativos en redes, asignando los docentes que habrán de atenderlas;',
  'Mantener y fomentar las buenas relaciones entre los docentes, padres de familia, autoridades superiores y la comunidad en general;',
  'Dar acompañamiento a la labor docente y conducirla hacia el cumplimiento de los objetivos establecidos en los planes y programas de estudio;',
  'Procurar la proyección social de la institución hacia la comunidad;',
  'Coordinar el proceso de evaluación permanente de los educandos;',
  'Alimentar la información electrónica del centro de conformidad a lo dispuesto en el Sistema Nacional de Información Educativa;',
  'Llevar los libros de registro y demás documentación oficial del establecimiento y responsabilizarse por su uso;',
  'Mantener actualizado el inventario y responder por los bienes del establecimiento; y,',
  'Participar en la evaluación del desempeño docente en aplicación al Reglamento de Evaluación Docente y el Manual de Evaluación del Desempeño Docente.'
];
const ENCABEZADO_64 = 'Artículo 64. El personal en función docente, dirección docente, y orientación pedagógica además de las funciones y obligaciones comunes a todos, determinadas en el Reglamento de Carrera Docente y el Manual de Clasificación de Puestos y Salarios Docentes, cumplirán las siguientes funciones específicas:';
const INCISOS_64 = [
  'Inculcar en los educandos y los miembros de la comunidad, sentimientos de respeto, honra y amor a la patria y sus símbolos;',
  'Desarrollar sentimientos positivos para la defensa y conservación de la integridad territorial;',
  'Desarrollar conocimiento de la historia nacional y de las relaciones del país con los países con quien tiene frontera;',
  'Enseñar con toda dedicación la letra, música y significación patriótica del Himno Nacional;',
  'Identificar a los educandos con el resto del país mediante el estudio de sus condiciones económicas, sociales, históricas, culturales y ambientales;',
  'Fomentar el rescate del patrimonio cultural como parte de la adecuación curricular;',
  'Lograr que los educandos y la comunidad local, conozcan los principios que orientan la Constitución de la República, la integración de los poderes del Estado y las declaraciones de garantías y derechos; y,',
  'Organizar comités cívicos permanentes con participación de los educandos y miembros de la comunidad.'
];
const ART_70 = 'Los deberes, derechos y prohibiciones del personal en función docente laborante en los centros educativos de todos los niveles estarán contemplados en el Reglamento de Carrera Docente y el Estatuto del Docente Hondureño y su Reglamento General en lo que corresponda.';
const ART_71 = 'El perfil, los requisitos y las funciones específicas de cada puesto docente y administrativo de los centros educativos y el régimen salarial se establecerá en el Manual de Clasificación de Puestos y Salarios Docentes y Administrativos.';
/* Todo lo que se copió del impreso, junto. Una cita entre comillas que
   empieza como uno de estos textos tiene que seguir como él. */
const IMPRESO = [ENCABEZADO_65, ENCABEZADO_64, ART_70, ART_71].concat(INCISOS_65, INCISOS_64, [
  'El presente Reglamento regula la Sección Quinta del Capítulo I y el Título III de la Ley Fundamental de Educación referida a los Centros Educativos. Establece las normas en que debe fundamentarse el funcionamiento administrativo, y técnico-pedagógico de los centros educativos oficiales en los niveles pre básico, básico y medio.',
  'El funcionamiento de los centros educativos no gubernamentales y los del nivel superior no universitario serán regulados por su respectivo reglamento.',
  'En cada centro educativo deberá organizarse la Asociación de Padres de Familia, y el Consejo Escolar de Desarrollo',
  'En cada centro educativo deberá organizarse por cada nivel y ciclo que atienda, el gobierno escolar que se regulará por el Reglamento de los Educandos derivado de la Ley Fundamental de Educación,',
  'El presente reglamento entrará en vigencia a partir de la fecha de publicación en el Diario Oficial “La Gaceta”.'
]);
const VERBOS_65 = ['Desarrollar', 'Elaborar', 'Orientar', 'Distribuir', 'Organizar', 'Mantener y fomentar', 'Dar', 'Procurar', 'Coordinar', 'Alimentar', 'Llevar', 'Mantener', 'Participar'];
const A_QUIEN = 'El personal en función de Dirección Docente';
const SISTEMA = 'Sistema Nacional de Información Educativa';
const ERRATA_D = 'de acuerdos a las necesidades técnico pedagógico del centro educativo a y centros educativos en redes';
const CENTRO = 'Río de Letras';

const TEMAS = ['quien', 'gest', 'acom', 'arch'];
/* Los incisos de cada tema. El tema «quien» es el del reglamento, a quién
   le habla y lo que deja para otros documentos: no es de un inciso. */
const INCISOS_DE = { gest: 'abcde', acom: 'fghim', arch: 'jkl' };
const BANCOS_VIEJOS = ['evalTFBank', 'evalMCBank', 'evalCPBank', 'evalPRBank'];
const BANCOS_NUEVOS = BANCOS_VIEJOS.map(b => b + 'Nuevo');
/* Los seis bancos de la prueba de Pensamiento Crítico que pidió el encargo. */
const BANCOS_CRITICOS = { caso: 'critCaseBank', error: 'critErrorBank', 'decisión': 'critDecisionBank', 'comparación': 'critCompareBank', causa: 'critCauseBank', efecto: 'critEffectBank' };
const SECCIONES = ['s-aprende', 's-estructura', 's-diagnostico', 's-lab', 's-flash', 's-quiz', 's-clasifica', 's-identifica', 's-completa', 's-widgets', 's-reto', 's-sopa', 's-tareas', 's-evaluacion', 's-afianza', 's-recursos'];

/* La palabra que el artículo 65 no usa. Se buscaba la raíz «archiv»,
   y así también marcaba el «archivero» de la escena de Marta, que es el
   mueble de la dirección y no afirma nada del artículo. Josué decidió
   dejarlo pasar: se mira «archivo» y «archivos» como palabra entera, con
   mayúscula o sin ella, y «archivero» y «archiveros» quedan fuera. */
const PALABRA_ARCHIVO = /\barchivos?\b/i;

/* Las páginas y los datos que abre el alumno o la familia: en ninguno
   puede asomar esta misión. Además se miran todos los `js/data/*.js`. */
const PUBLICOS = ['index.html', 'mision.html', 'evaluaciones.html', 'registro.html', 'consulta-nube.html', 'padres.html', 'salida.html', 'buzon.html', 'fichas/index.html', 'sw.js'];
const SU_NOMBRE = /d09-funciones|directiva-d09|directiva_d09/;

/* Formas que solo existen hablando de tú. Los bordes se miran con letras de
   verdad y no con `\b`, que parte «teórico» en «te» y «órico». */
const TUTEO = /(?<![\p{L}\p{N}])(tú|tu|tus|ti|te|contigo|tienes|puedes|debes|quieres|sabes|haz|has|eres|estás|vas|elige|pulsa|ganaste|lograste|obtuviste|fíjate)(?![\p{L}\p{N}])/iu;
/* Frases del motor compartido que tutean o llevan raya. Si una está en el
   motor, el guion de la misión tiene que corregirla. */
const FRASES_MOTOR_DE_TU = [
  'Selecciona una respuesta.', 'Selecciona una opción.', 'Revisa la respuesta correcta.', 'Revisa bien la respuesta.',
  'Revisa el arreglo.', 'Vas bien, sigue practicando.', 'Repasa y vuelve a intentarlo.', 'Primero toca «Verificar».',
  'Copia y resuelve en tu cuaderno.', 'Copia las siguientes preguntas en tu cuaderno', '¡Encontraste: ', 'Busca: ',
  'responde en pantalla y presiona', 'Revisa las respuestas marcadas.', 'Genera una evaluación primero', 'Genera una prueba primero',
  'Activa las ventanas emergentes', 'intenta de nuevo', 'Elige la forma', '1–5 (Completar)', '6–10: V=A', 'para escanear alumnos usa',
  'corrígelos con tus propias palabras', 'II. Corrige el error', 'Escribe el efecto...', 'Escribe la causa...',
  'responde cada sección, compara con la', 'anota tu puntaje (0–20)', 'Compara siempre tus respuestas', '¡Sigue practicando!',
  'Sigue completando secciones'
];
const TUTEO_ORDEN = /\b(Completa (?:la|las|los|el)|Escribe (?:en|tu|la|el)|Rellena (?:el|la))\b/;

/* «director», fuera del título de la misión y fuera de unas comillas. Los
   Directores y las Direcciones Departamental, Municipal y Distrital no
   cuentan: a esos sí los nombra el reglamento. */
const DIRECTOR = /(?<![\p{L}])director(?:a|es|as)?(?![\p{L}])/iu;
const OTRAS_DIRECCIONES = /Direc(?:tor|tora|tores|ción|ciones)(?: y Subdirec\p{L}+)? (?:Departamental|Municipal|Distrital)(?:es)?/gu;
/* Los nombres de libros y papeles que el encargo prohíbe inventar. El inciso
   k) dice «los libros de registro y demás documentación oficial», sin más. */
const LIBRO_CON_NOMBRE = /libros? de (?:matrícula|actas|asistencia|calificaciones|notas|visitas|novedades|caja|inventario)|asistencia del personal|calendario administrativo|registro de (?:matrícula|asistencia|calificaciones)/i;
/* Negar: «no», «ni», «sin», «tampoco», «ningún». */
const NIEGA = /(?<![\p{L}])(?:no|ni|sin|tampoco|ningun[oa]s?|ningún)(?![\p{L}])/iu;
/* La sigla de una plataforma o un acuerdo que es de otra misión. */
const NIEGA_O_PREGUNTA = new RegExp(NIEGA.source + '|\\?', 'iu');
const SIGLA_AJENA = /(?<![\p{L}])(?:SACE|SIEE|USINIEH|SIPLIE)(?![\p{L}])/;
const OTRO_ACUERDO = /(?<!\d)(?:1370|1369|1358|1359|0158|0760|136-97)(?!\d)|Reglamento de la Gestión de la Educación/;

/* ── herramientas ────────────────────────────────────────────── */
const lee = rel => fs.readFileSync(path.join(RAIZ, rel), 'utf8');
const existe = rel => fs.existsSync(path.join(RAIZ, rel));

/* Sin tildes, sin signos y en minúscula. La ñ se queda. */
function llano(s) {
  return String(s).toLowerCase()
    .replace(/ñ/g, '\u0001').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\u0001/g, 'ñ')
    .replace(/[^a-z0-9ñ]+/g, ' ').trim();
}
/* Las etiquetas de dentro de una frase (negritas, cursivas) se quitan sin
   dejar hueco: si no, «de acuerdo<strong>s</strong> a» queda «de acuerdo s a»
   y una cita al pie de la letra deja de encontrarse. */
const sinEtiquetas = s => String(s).replace(/<\/?(strong|b|em|i|span|a)\b[^>]*>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const sinComentariosHtml = s => s.replace(/<!--[\s\S]*?-->/g, '');
const sinGuiones = s => s.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
const sinComentariosJs = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
/* Lo mismo que `sinEtiquetas`, pero dejando una marca donde cierra un párrafo,
   una celda o un renglón de lista: ahí termina una oración aunque no lleve
   punto, y sin la marca la celda de una tabla se pegaría con la siguiente. */
const conParrafos = html => sinEtiquetas(String(html).replace(/<\/(?:p|li|td|th|h[1-6]|div|tr|dt|dd|summary|button|label|option|figcaption)>|<br\s*\/?>/gi, ' ¶ '));

/* Las oraciones de un texto. «art.», «pág.» y «No.» no cierran oración, ni
   el punto de «Artículo 65.» con que el impreso abre cada artículo. */
function oraciones(texto) {
  return String(texto)
    .replace(/(?<![\p{L}])(arts?|págs?|núm|No|Sra?|etc|A)\./giu, '$1\u0002')
    .replace(/(Artículo \d{1,2})\./g, '$1\u0002')
    .split(/(?<=[.!?…][»")]?)\s+|\s*¶\s*/u)
    .map(s => s.replace(/\u0002/g, '.').trim()).filter(Boolean);
}

/* El trozo de página de un elemento con id, hasta que cierra su misma
   etiqueta: contando aperturas y cierres, que una tarjeta lleva otras dentro. */
function bloque(html, id) {
  const abre = new RegExp('<(\\w+)\\b[^>]*\\bid="' + id + '"[^>]*>', 'i').exec(html);
  if (!abre) return '';
  const re = new RegExp('<(/?)' + abre[1] + '\\b[^>]*>', 'gi');
  re.lastIndex = abre.index + abre[0].length;
  let hondo = 1, m;
  while ((m = re.exec(html))) {
    hondo += m[1] ? -1 : 1;
    if (!hondo) return html.slice(abre.index, m.index + m[0].length);
  }
  return '';
}
const textoDe = (html, id) => sinEtiquetas(bloque(html, id));
const renglones = (html, id) => (bloque(html, id).match(/<li\b[\s\S]*?<\/li>/g) || []).map(sinEtiquetas);
const filasDe = (html, id) => (bloque(html, id).match(/<tr><td>[\s\S]*?<\/tr>/g) || []).map(tr => (tr.match(/<td>([\s\S]*?)<\/td>/g) || []).map(sinEtiquetas));

/* contenido.js y el catálogo son declaraciones sueltas (`const`), que en una
   caja de vm no quedan a la vista; se pasan a `var` para poder leerlas. */
function carga(src) {
  const caja = vm.createContext({ window: {}, document: { getElementById: () => null, querySelector: () => null, addEventListener() {} } });
  vm.runInContext(src.replace(/^(const|let) /gm, 'var '), caja);
  return caja;
}

/* Los datos de «Afianza lo aprendido»: se cuelgan de window. Si el archivo
   falta o no se deja leer, no hay actividades y las filas lo dicen. */
function cargaAfianza(src) {
  try {
    const caja = carga(src);
    return { acts: Array.isArray(caja.window.AFIANZA_D09) ? caja.window.AFIANZA_D09 : [], meta: caja.window.AFIANZA_D09_META || {} };
  } catch (e) { return { acts: [], meta: {} }; }
}
/* Lo que se LEE de «Afianza lo aprendido», cadena por cadena: el título,
   el enunciado, los ítems, los porqués y el cierre de cada actividad; la
   tarjeta del personaje y las dos tandas; y lo que dicen los dibujos (sus
   letreros y el texto que los describe a quien no los ve). No entra lo
   que no se pinta: la ruta de un dibujo, la nota de dónde salió cada
   dato (`fuente` de la actividad), las notas de las respuestas, la llave
   de los puntos, ni las notas de META para quien mantiene la misión. */
function vistoEnAfianza(AF, svg) {
  const out = [];
  const anda = (v, llave) => {
    if (typeof v === 'string') { out.push(v); return; }
    if (Array.isArray(v)) { v.forEach(x => anda(x, llave)); return; }
    if (v && typeof v === 'object') Object.keys(v).filter(k => !/^(imagen|imagenes_izquierda|ia|ib|mezcla|k|direccion)$/.test(k)).forEach(k => anda(v[k], k));
  };
  AF.acts.forEach(act => anda({ titulo: act.titulo, enunciado: act.enunciado, items: act.items, porque: act.porque, cierre: act.cierre }));
  const per = AF.meta.personaje || {};
  anda({ nombre: per.nombre, presentacion: per.presentacion, aviso: per.aviso, tandas: (AF.meta.tandas || []).map(t => ({ titulo: t.titulo, apertura: t.apertura })) });
  Object.keys(svg).sort().forEach(n => {
    const rotulo = / aria-label="([^"]*)"/.exec(svg[n]);
    if (rotulo) out.push(rotulo[1]);
    const letreros = (svg[n].match(/<text\b[^>]*>[^<]*<\/text>/g) || []).map(sinEtiquetas).join(' ');
    if (letreros) out.push(letreros);
  });
  return out.map(sinEtiquetas).filter(Boolean);
}

/* Todas las cadenas de un dato. */
/* La clave de una pregunta (`k`) no es texto que se lea: «tf-no-archivo» no
   afirma nada. */
function cadenas(v, saco) {
  saco = saco || [];
  if (typeof v === 'string') saco.push(v);
  else if (Array.isArray(v)) v.forEach(x => cadenas(x, saco));
  else if (v && typeof v === 'object') Object.keys(v).filter(k => k !== 'k').forEach(k => cadenas(v[k], saco));
  return saco;
}

/* Lo que los datos escriben FALSO a propósito: las opciones equivocadas de
   una pregunta, el enunciado falso de un verdadero o falso, la columna «el
   artículo no dice eso», la decisión equivocada de un caso y las frases que
   la prueba crítica pone para que se les encuentre el error. La situación de
   un caso cuenta lo que alguien dijo, y tampoco afirma. Nada de esto cuenta
   cuando se busca qué AFIRMA la misión. */
function falsedades(C) {
  const saco = new Set();
  const anda = v => {
    if (Array.isArray(v)) { v.forEach(anda); return; }
    if (!v || typeof v !== 'object') return;
    const buena = typeof v.a === 'number' ? v.a : typeof v.c === 'number' ? v.c : -1;
    if (Array.isArray(v.o) && buena >= 0) v.o.forEach((o, i) => { if (i !== buena) saco.add(o); });
    if (Array.isArray(v.opts)) {
      const bien = v.ans !== undefined ? v.ans : v.resp !== undefined ? v.resp : typeof v.c === 'number' ? v.opts[v.c] : null;
      v.opts.forEach(o => { if (o !== bien) saco.add(o); });
    }
    if (v.a === false && typeof v.q === 'string') saco.add(v.q);
    if (typeof v.term === 'string' && /^No está/.test(String(v.resp))) saco.add(v.term);
    if (Array.isArray(v.opciones)) { v.opciones.forEach(o => { if (!o.ok) saco.add(o.t); }); if (typeof v.situacion === 'string') saco.add(v.situacion); }
    if (Array.isArray(v.words) && /no (?:lo )?dice|no está|pendiente/i.test(String(v.headB || v.btnB))) v.words.forEach(w => { if (w.t === v.colB) saco.add(w.w); });
    Object.keys(v).forEach(k => anda(v[k]));
  };
  Object.keys(C).filter(k => !/^(window|document)$/.test(k)).forEach(k => anda(C[k]));
  (C.critCaseBank || []).forEach(e => saco.add(e.txt));
  (C.critErrorBank || []).forEach(e => saco.add(e.txt));
  (C.critDecisionBank || []).forEach(e => cadenas(e).forEach(s => saco.add(s)));
  (C.critCompareBank || []).forEach(e => { saco.add(e.a); saco.add(e.b); });
  /* En las tareas, la situación cuenta lo que alguien hace o pide. */
  (C.identifyTaskDB || []).forEach(e => saco.add(e.s));
  (C.classifyTaskDB || []).forEach(e => saco.add(e.w));
  return saco;
}

/* Lo que afirma cada dato, entero: la pregunta con su respuesta buena y su
   cita. «El perfil, los requisitos y las funciones específicas de cada
   puesto» es la respuesta a «¿qué deja el artículo 71 para el Manual?», y
   suelta no dice de qué artículo habla; junto a su pregunta, sí. */
function unidades(C, falsas) {
  const out = [];
  const anda = v => {
    if (Array.isArray(v)) { v.forEach(anda); return; }
    if (!v || typeof v !== 'object') return;
    const suyas = [];
    Object.keys(v).filter(k => k !== 'k').forEach(k => {
      if (typeof v[k] === 'string') suyas.push(v[k]);
      else if (Array.isArray(v[k]) && v[k].every(x => typeof x === 'string')) suyas.push(...v[k]);
      else anda(v[k]);
    });
    const dice = suyas.map(sinEtiquetas).filter(x => !falsas.has(x));
    if (dice.length) out.push(dice.join(' · '));
  };
  Object.keys(C).filter(k => !/^(window|document|SAVE_KEY)$/.test(k)).forEach(k => anda(C[k]));
  return out;
}

/* Los números de una lista: «3 y 4» da 3 y 4; «5 a 7» da 5, 6 y 7. Con
   letras hace lo mismo: «a) a e)» da a, b, c, d y e. */
function numeros(lista) {
  const out = [];
  String(lista).split(/, | y /).forEach(t => {
    const r = /^(\d+) a (\d+)$/.exec(t.trim());
    if (r) for (let n = +r[1]; n <= +r[2]; n++) out.push(n);
    else if (/^\d+$/.test(t.trim())) out.push(+t.trim());
  });
  return out;
}
function letras(lista) {
  const out = [];
  String(lista).split(/, | y /).forEach(t => {
    const r = /^([a-z])\) a ([a-z])\)$/.exec(t.trim());
    if (r) for (let c = r[1].charCodeAt(0); c <= r[2].charCodeAt(0); c++) out.push(String.fromCharCode(c));
    else if (/^[a-z]\)$/.test(t.trim())) out.push(t.trim()[0]);
  });
  return out;
}
const LA = '\\d{1,2}(?:(?:, | y | a )\\d{1,2})*';            // lista de artículos
const LI = '[a-z]\\)(?:(?:, | y | a )[a-z]\\))*';            // lista de incisos
const LP = '\\d(?:(?:, | y | a )\\d)*';                      // lista de páginas
const SIN_LETRA = '(?<![\\p{L}])';
/* Una pieza de una cita: una parte con nombre, o uno o varios artículos con
   sus incisos. Una cita junta varias con «y» o con coma: «encabezado y arts.
   1 a 3», «Título III y art. 65», «art. 76 y firmas»; después de un inciso
   o de una lista con «y», la «y» lleva coma delante: «art. 65, inciso b), y
   art. 61». */
const PIEZA = '(?:encabezado|firmas|Título III|Título IV|[Aa]rts?\\. ' + LA + '(?:, incisos? ' + LI + ')?)';
const PIEZAS = PIEZA + '(?:(?: y |, y |, )' + PIEZA + ')*';
const RE_PIEZA = new RegExp('(encabezado|firmas|Título III|Título IV)|([Aa]rts?)\\. (' + LA + ')(?:, (incisos?) (' + LI + '))?', 'g');

/* Una cita ya separada en lo que cita y, si las lleva, sus páginas: ¿está
   mal? Devuelve por qué, o ''.
   · cada pieza es de las que se leyeron en la imagen;
   · un inciso va con UN artículo, y ese artículo tiene ese inciso;
   · si la cita lleva páginas (solo las listas de Recursos las llevan: la
     página cambia entre la edición impresa y la digital), cada página es de
     alguna de las piezas, y ninguna pieza se queda sin su página: no se
     puede citar un artículo de relleno. */
function citaMal(piezas, pagPalabra, pags) {
  const rangos = [];
  let m;
  RE_PIEZA.lastIndex = 0;
  while ((m = RE_PIEZA.exec(piezas))) {
    if (m[1]) { rangos.push({ que: m[1], r: TABLA[m[1]] }); continue; }
    const arts = numeros(m[3]);
    if ((m[2].toLowerCase() === 'art') !== (arts.length === 1)) return '«art.» es para un artículo y «arts.» para varios';
    const fuera = arts.filter(n => !TABLA[n]);
    if (fuera.length) return 'el artículo ' + fuera.join(', ') + ' no está entre los que se leyeron en la imagen';
    if (m[5]) {
      const ls = letras(m[5]);
      if (arts.length !== 1) return 'un inciso va con un solo artículo';
      if ((m[4] === 'inciso') !== (ls.length === 1)) return '«inciso» es para uno e «incisos» para varios';
      const suyos = INCISOS[arts[0]] || '';
      const ajenos = ls.filter(l => !suyos.includes(l));
      if (ajenos.length) return 'el artículo ' + arts[0] + ' no tiene el inciso ' + ajenos.join('), ') + ')';
    }
    arts.forEach(n => rangos.push({ que: 'art. ' + n, r: TABLA[n] }));
  }
  if (!rangos.length) return 'no dice qué artículo cita';
  if (!pagPalabra) return '';
  if ((pagPalabra === 'pág') !== (pags.length === 1)) return '«pág.» es para una página y «págs.» para varias';
  const ajenas = pags.filter(p => !rangos.some(x => p >= x.r[0] && p <= x.r[1]));
  if (ajenas.length) return 'la página ' + ajenas.join(', ') + ' no es de «' + piezas + '»';
  const sinPagina = rangos.filter(x => !pags.some(p => p >= x.r[0] && p <= x.r[1])).map(x => x.que);
  if (sinPagina.length) return 'a «' + sinPagina.join(', ') + '» le falta su página';
  return '';
}

/* El campo `norma` de una pregunta: «Reglamento, art. 65, inciso k)», sin
   número de página, o varias citas separadas por punto y coma. Devuelve por
   qué está mal, o '' si está bien escrita y cada artículo e inciso es de los
   que se leyeron. */
const UNA_CITA = new RegExp('^Reglamento, (' + PIEZAS + ')$');
function normaMal(s) {
  if (typeof s !== 'string' || !s) return 'no trae cita';
  for (const trozo of s.split('; ')) {
    const m = UNA_CITA.exec(trozo);
    if (!m) return 'mal escrita: «' + trozo + '»';
    const mal = citaMal(m[1], null, null);
    if (mal) return mal;
  }
  return '';
}
/* Los incisos del artículo 65 que cita una `norma`, y los otros artículos. */
function deNorma(s) {
  const out = { incisos: [], otros: [] };
  let m;
  RE_PIEZA.lastIndex = 0;
  while ((m = RE_PIEZA.exec(String(s || '')))) {
    if (m[1]) { out.otros.push(m[1]); continue; }
    numeros(m[3]).forEach(n => { if (n === 65) { if (m[5]) out.incisos.push(...letras(m[5])); } else out.otros.push(n); });
  }
  return out;
}

/* Las citas de un texto corrido. Toda cita se resuelve:
   · «Reglamento, art. 65, inciso k)» o «Art. 71»: la cita entera (la fuente
     es una sola, así que la palabra «Reglamento» puede faltar en una tabla
     que ya la dijo arriba). Si lleva página (solo en Recursos), la página
     también se comprueba: «Reglamento, art. 65, inciso k), pág. 8»;
   · «El artículo 61 (págs. 7 y 8)»: el artículo es el último que se nombró;
   · «Reglamento, pág. 8»: la página es una de las que la misión leyó.
   Y todo artículo que se nombra, lleve página o no, es de los que se leyeron. */
const RE_CITA = new RegExp(SIN_LETRA + '(' + PIEZAS + ')(?:, (págs?)\\. (' + LP + '))?(?![\\d]|(?:, | y | a )\\d)', 'gu');
const RE_PAG = new RegExp(SIN_LETRA + '(págs?)\\. (' + LP + ')', 'gu');
const RE_MENCION = new RegExp(SIN_LETRA + '(?:[Aa]rts?\\.|[Aa]rtículos?) (' + LA + ')', 'gu');
const RE_INCISO = new RegExp(SIN_LETRA + '[Ii]ncisos? (' + LI + ')', 'gu');
function citasMal(texto, donde) {
  const out = [];
  const t = String(texto);
  const cubiertas = [];
  let m;
  RE_CITA.lastIndex = 0;
  while ((m = RE_CITA.exec(t))) {
    cubiertas.push([m.index, m.index + m[0].length]);
    const mal = citaMal(m[1], m[2] || null, m[2] ? numeros(m[3]) : null);
    if (mal) out.push(donde + ': «' + m[0] + '»: ' + mal);
  }
  RE_PAG.lastIndex = 0;
  while ((m = RE_PAG.exec(t))) {
    if (cubiertas.some(([a, b]) => m.index >= a && m.index < b)) continue;
    const pags = numeros(m[2]);
    const antes = t.slice(Math.max(0, m.index - 160), m.index);
    let u = null, x;
    RE_MENCION.lastIndex = 0;
    while ((x = RE_MENCION.exec(antes))) u = x;
    const arts = u ? numeros(u[1]).filter(n => TABLA[n]) : [];
    const mal = arts.length
      ? pags.filter(p => !arts.some(n => p >= TABLA[n][0] && p <= TABLA[n][1])).map(p => 'la página ' + p + ' no es del artículo ' + arts.join(', '))
      : pags.filter(p => !PAGINAS_USADAS.includes(p)).map(p => 'la página ' + p + ' no es de ningún artículo que use la misión');
    if (mal.length) out.push(donde + ': «' + t.slice(Math.max(0, m.index - 40), m.index + m[0].length) + '»: ' + mal[0]);
  }
  RE_MENCION.lastIndex = 0;
  while ((m = RE_MENCION.exec(t))) {
    const fuera = numeros(m[1]).filter(n => !TABLA[n]);
    if (fuera.length) out.push(donde + ': «' + m[0] + '»: el artículo ' + fuera.join(', ') + ' no está entre los que se leyeron en la imagen');
  }
  RE_INCISO.lastIndex = 0;
  while ((m = RE_INCISO.exec(t))) {
    const ajenos = letras(m[1]).filter(l => !INCISOS[65].includes(l));
    if (ajenos.length) out.push(donde + ': «' + m[0] + '»: ningún artículo de la misión tiene el inciso ' + ajenos.join('), ') + ')');
  }
  return out;
}
/* Cuántas citas con su fuente lleva un texto: «Reglamento, art. 65»,
   «Reglamento, encabezado». Antes se contaban las páginas; ahora la página
   ya no se cita fuera de Recursos. */
const RE_CUENTA = new RegExp(SIN_LETRA + 'Reglamento, (?:encabezado|firmas|Título|[Aa]rts?\\. \\d)', 'gu');
const cuentaCitas = t => (String(t).match(RE_CUENTA) || []).length;

/* Las citas entre comillas de un texto que empiezan como un trozo del impreso
   y después dicen otra cosa. Se parte en los puntos suspensivos, que es por
   donde una cita se salta palabras, y se perdona el signo del final. */
const PALABRAS_DE_ARRANQUE = 4;
function citasCambiadas(texto) {
  const out = [];
  (String(texto).match(/«[^«»]*»/g) || []).forEach(q => {
    q.slice(1, -1).split(/\s*(?:…|\.\.\.)\s*/).forEach(parte => {
      const p = parte.trim().replace(/[;.,:]+$/, '');
      const ps = p.split(/\s+/);
      if (ps.length < PALABRAS_DE_ARRANQUE) return;
      const arranque = ps.slice(0, PALABRAS_DE_ARRANQUE).join(' ');
      /* Una cita con hueco («El personal en función de ___») es una pregunta
         de completar: el hueco vale por las palabras que falten. */
      const igual = p.includes('___')
        ? new RegExp(p.split('___').map(z => z.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.+?'))
        : null;
      const esta = x => (igual ? igual.test(x) : x.includes(p));
      if (IMPRESO.some(x => x.includes(arranque)) && !IMPRESO.some(esta)) out.push('«' + p.slice(0, 110) + '»');
    });
  });
  return out;
}
/* Las erratas que alguien podría arreglar sin querer. */
const ERRATA_ARREGLADA = /de acuerdo a las necesidades|necesidades técnico pedagógicas? del centro educativo y centros|técnico pedagógico del centro educativo y centros|perfeccionamiento del recurso humano|Elaborar el Proyecto Educativo|información electrónica del centro oportunamente/;

/* Los títulos de las tarjetas de la sección Aprende, llanos y sin su emoji. */
function titulosGuia(pagina) {
  const i = pagina.indexOf('id="s-aprende"'), j = pagina.indexOf('id="s-estructura"');
  const guia = i < 0 || j < 0 ? '' : pagina.slice(i, j);
  return (guia.match(/<h2[^>]*>[\s\S]*?<\/h2>/g) || []).map(h => llano(sinEtiquetas(h)));
}
const sitio = s => llano(String(s || '').replace(/^Guía \(Aprende\):\s*/, ''));

/* Una pregunta, venga de donde venga: lo que se lee y lo que es correcto. */
function vista(it) {
  if (it.term !== undefined) return { lee: it.term, bien: String(it.def) };
  if (Array.isArray(it.opciones)) { const o = it.opciones.find(x => x.ok) || {}; return { lee: it.situacion + ' ' + it.pregunta, bien: String(o.t || '') + ' ' + String(o.porque || '') }; }
  if (Array.isArray(it.o)) return { lee: it.q, bien: String(it.o[it.a] || '').replace(/^[a-d]\) /, '') };
  if (typeof it.a === 'boolean') return { lee: it.q, bien: it.a ? it.q : '' };
  return { lee: it.q, bien: String(it.a) };
}

/* ══════════════════════════════════════════════════════════════
   La revisión. Recibe los textos (los de verdad, o una copia rota en el
   ensayo) y devuelve la lista de lo que comprobó, con su resultado.
   ══════════════════════════════════════════════════════════════ */
function revisa(a) {
  const filas = [];
  const ok = (bien, txt, extra) => filas.push({ bien: !!bien, txt, extra });
  /* Lo que mira la ficha se marca: mientras la ficha no esté armada, esas
     filas salen rojas y hay que poder separarlas de un fallo de la misión. */
  const okF = (bien, txt, extra) => filas.push({ bien: !!bien, txt, extra, ficha: true });
  const titulo = t => filas.push({ titulo: t });

  const pagina = sinComentariosHtml(a.pagina);
  const vistaPagina = sinGuiones(pagina);
  const textoPagina = sinEtiquetas(vistaPagina);
  const parrafosPagina = conParrafos(vistaPagina);
  const fichaHtml = sinComentariosHtml(a.ficha);
  const ficha = sinGuiones(fichaHtml);
  const textoFicha = sinEtiquetas(ficha);
  const parrafosFicha = conParrafos(ficha);
  /* La ficha tiene teoría y práctica. La práctica escribe falsedades a
     propósito (un verdadero o falso, las opciones equivocadas), así que lo
     que la ficha AFIRMA se busca en la teoría, antes de «Póngase a prueba». */
  const cortePractica = parrafosFicha.indexOf('14. Póngase a prueba');
  const teoriaFicha = cortePractica < 0 ? parrafosFicha : parrafosFicha.slice(0, cortePractica);
  const C = carga(a.contenido);
  /* El guion trae una lista cerrada de frases que el motor compartido dice
     de tú, cada una con su forma de usted. Las de tú no son texto de la
     misión: son lo que se corrige. Se apartan aquí y se revisan en su
     propia fila, para que no cuenten como tuteo ni como guion largo. */
  const corteTu = /\/\* DE_TU:INICIO \*\/([\s\S]*?)\/\* DE_TU:FIN \*\//.exec(a.propio);
  const paresTu = [];
  if (corteTu) {
    for (const m of corteTu[1].matchAll(/\[\s*'((?:[^'\\\n]|\\.)*)'\s*,\s*'((?:[^'\\\n]|\\.)*)'\s*\]/g)) paresTu.push([m[1], m[2]]);
  }
  const propio = sinComentariosJs(corteTu ? a.propio.replace(corteTu[0], '') : a.propio);
  const propioTextos = (propio.match(/'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/g) || []).join(' \n ');
  const examen = BANCOS_VIEJOS.concat(BANCOS_NUEVOS).reduce((s, b) => s.concat((C[b] || []).map(it => Object.assign({ banco: b }, it))), []);
  const diag = (C.diagnosticoBanco || []).map(it => Object.assign({ banco: 'diagnóstico' }, it));
  const lab = ((C.laboratorioDirector || {}).casos || []).map(it => Object.assign({ banco: 'laboratorio' }, it));
  const preguntas = examen.concat(diag, lab);
  const criticos = Object.keys(BANCOS_CRITICOS).map(k => ({ k, banco: C[BANCOS_CRITICOS[k]] || [] }));
  /* La llave de guardado lleva el nombre de la carpeta: no es texto que se lea. */
  const datos = cadenas(Object.keys(C).filter(k => !/^(window|document|SAVE_KEY)$/.test(k)).map(k => C[k])).map(sinEtiquetas);
  const textoDatos = datos.join(' \n ');
  const falsas = new Set([...falsedades(C)].map(sinEtiquetas));
  const afirman = datos.filter(s => !falsas.has(s));
  const textoAfirman = afirman.join(' \n ');
  const recursos = bloque(pagina, 's-recursos');
  /* «Afianza lo aprendido» es una fuente más: sus datos se leen aparte de
     contenido.js, pero pasan por las mismas reglas. */
  const AF = cargaAfianza(a.afianza);
  const afianza = vistoEnAfianza(AF, a.svg);
  const textoAfianza = afianza.join(' \n ');
  /* Las oraciones de cada sitio. Las de los datos se sacan cadena por cadena:
     una cadena es una tarjeta, una opción o una razón, y no se pega con la
     siguiente. De la ficha, solo la teoría. */
  const frases = {
    'página': oraciones(parrafosPagina),
    contenido: [].concat(...afirman.map(oraciones)),
    guion: oraciones(propioTextos.replace(/\n/g, ' ¶ ')),
    afianza: [].concat(...afianza.map(oraciones)),
    ficha: oraciones(teoriaFicha)
  };
  const cuatro = [['página', textoPagina], ['contenido', textoAfirman], ['guion', propioTextos], ['afianza', textoAfianza], ['ficha', teoriaFicha]];
  const todo = [['página', textoPagina], ['contenido', textoDatos], ['guion', propioTextos], ['afianza', textoAfianza], ['ficha', textoFicha]];
  /* Las oraciones de un sitio que cumplen `pide` y no cumplen `salva`. */
  /* En una tabla, la fila entera es una frase: «Art. 71, pág. 9 | El perfil,
     los requisitos… | No: fuente pendiente» dice de qué artículo es el perfil
     en otra celda. Las reglas que buscan una negación miran la fila. */
  const porFila = html => oraciones(conParrafos(String(html).replace(/<\/t[dh]>/gi, ' · ')));
  const cortePracticaFila = fichaHtml.indexOf('14. Póngase a prueba');
  const frasesFila = Object.assign({}, frases, { 'página': porFila(vistaPagina), ficha: porFila(cortePracticaFila < 0 ? ficha : ficha.slice(0, ficha.indexOf('14. Póngase a prueba'))) });
  const frasesUnidad = Object.assign({}, frasesFila, { contenido: unidades(C, falsas) });
  const queDicen = (pide, salva, previo, fila) => Object.keys(frases).map(k => [k, (fila === 'unidad' ? frasesUnidad : fila ? frasesFila : frases)[k].map(o => (previo ? previo(o) : o)).filter(o => pide.test(o) && !(salva && salva.test(o)))]).filter(x => x[1].length);
  const deMision = lista => lista.filter(x => x[0] !== 'ficha').map(x => x[0] + ': «' + x[1][0].slice(0, 170) + '»');
  const deFicha = lista => lista.filter(x => x[0] === 'ficha').map(x => '«' + x[1][0].slice(0, 170) + '»');

  /* ── 1 · no es del alumno ──────────────────────────────────── */
  titulo('1 · Solo para el maestro registrado');
  const cat = carga(a.catalogo);
  const enCatalogo = (cat.MISSIONS || []).filter(m => /directiva|d09-funciones/i.test(String(m.url) + ' ' + String(m.title)));
  ok((cat.MISSIONS || []).length > 50 && !enCatalogo.length, 'no está en el catálogo del alumno (js/data/misiones.js)', enCatalogo.map(m => m.title));
  ok(cat.RUTAS && !/directiva|d09-funciones/i.test(JSON.stringify(cat.RUTAS)), 'ni en la Ruta de la Palabra ni en ninguna otra ruta');
  const asoma = Object.keys(a.publicos).filter(k => SU_NOMBRE.test(a.publicos[k]));
  ok(Object.keys(a.publicos).length >= PUBLICOS.length && !asoma.length, 'ninguna página ni dato que abre el alumno o la familia la nombra', asoma);
  const M = carga(a.maestro.replace(/document\.addEventListener\([\s\S]*$/, ''));
  const areas = (M.MF_AREAS || []).filter(x => x.k === 'directiva');
  ok(areas.length === 1 && areas[0].titulo === 'Concurso de Directiva Docente', 'las Misiones del maestro tienen un área «directiva» que se llama «Concurso de Directiva Docente»', areas.map(x => x.titulo));
  const suyas = [].concat(...(M.MF_AREAS || []).map(x => x.temas.filter(t => t.url === PAGINA).map(() => x.k)));
  ok(suyas.join() === 'directiva', 'la misión se abre desde esa área y solo desde ella', suyas);
  const temasArea = (areas[0] || {}).temas || [];
  const suTema = temasArea.find(t => t.url === PAGINA) || {};
  ok(suTema.t === TITULO_AREA, 'y allí lleva su título entero, con «D09» delante', suTema.t);
  const d01 = temasArea.findIndex(t => /^D01 · /.test(t.t || '')), d08 = temasArea.findIndex(t => /^D08 · /.test(t.t || ''));
  const guiaPec = temasArea.findIndex(t => /directiva-pec-guia-2008\//.test(t.url || '')), d14 = temasArea.findIndex(t => /^D14 · /.test(t.t || ''));
  const d03 = temasArea.findIndex(t => /^D03 · /.test(t.t || ''));
  ok(d01 >= 0 && d08 > d01 && guiaPec > d08 && d14 > guiaPec && d03 > d14 && temasArea.indexOf(suTema) > d03, 'va después de D01, de D08, de la misión de la Guía del PEC de 2008, de D14 y de D03, en ese orden', temasArea.map(t => (t.t || '').slice(0, 12)));
  const primerGuion = /<script\b[^>]*>/.exec(pagina) || [''];
  ok(/src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"/.test(primerGuion[0]) && pagina.indexOf(primerGuion[0]) < pagina.indexOf('</head>') && !/\b(defer|async)\b/.test(primerGuion[0]),
    'la página lleva el candado, el primero de sus guiones y en el <head>', primerGuion[0]);
  ok(/<meta name="robots" content="noindex">/.test(pagina), 'y pide a los buscadores que no la listen');
  ok(!/<script[^>]*metas-registro/.test(pagina), 'no carga el registro de avance del alumno');
  ok(!/wa\.me|api\.whatsapp|whatsapp:\/\//i.test(pagina), 'ni trae botón para compartirla por WhatsApp');
  ok(/href="\.\.\/\.\.\/index\.html"/.test(pagina), 'y se vuelve a la portada, que es donde están las Misiones del maestro');
  const cssDeFuera = (pagina.match(/<link\b[^>]*>/g) || []).filter(l => /stylesheet/.test(l) && /href="(?:https?:)?\/\//.test(l)).concat(/@import\s+(?:url\()?["']?(?:https?:)?\/\/|fonts\.googleapis|fontawesome|cdnjs|url\(["']?https?:/i.test(pagina + a.css) ? ['@import o url() remoto'] : []);
  ok(a.css.length > 500 && !cssDeFuera.length, 'no pide ningún CSS ni ninguna letra de fuera: todo se sirve desde la plataforma', cssDeFuera);
  ok(/<meta name="viewport" content="width=device-width, initial-scale=1\.0">/.test(pagina) && !/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(?:\.0)?\b/i.test(pagina), 'y no le quita el zoom a quien lo necesita');

  /* ── 2 · una sola fuente, por artículo, inciso y página ────── */
  titulo('2 · Una sola fuente, y cada dato con su artículo, su inciso y su página');
  ok(a.hayPdf, 'el Reglamento de Centros Educativos está en _dev/leyes/, que es donde se guardan las fuentes');
  ok(a.leeme.includes(path.basename(PDF)) && /misión D09/.test(a.leeme) && /columna derecha/.test(a.leeme), 'y el README de las fuentes nombra el PDF, la misión y cómo se lee');
  const laFuente = textoDe(pagina, 'la-fuente');
  ok(/Reglamento de Centros Educativos\./.test(laFuente) && /Acuerdo Ejecutivo No\. 1361-SE-2014/.test(laFuente) && /La Gaceta No\. 33,533, del 17 de septiembre de 2014/.test(laFuente) && /Tiene 76 artículos/.test(laFuente) && /El PDF que guarda la plataforma tiene 9 páginas\./.test(laFuente) && !/A\. 1\d\d/.test(laFuente) && /Choluteca/.test(laFuente),
    'la sección Aprende presenta la fuente entera: el Acuerdo Ejecutivo No. 1361-SE-2014, su Gaceta, sus 76 artículos y las 9 páginas del PDF, sin el pie impreso');
  const ref = textoDe(pagina, 'docente-referencia');
  ok(/una sola fuente/.test(ref) && /Acuerdo Ejecutivo No\. 1361-SE-2014/.test(ref) && /La Gaceta No\. 33,533 del 17 de septiembre de 2014/.test(ref) && /PDF de 9 páginas/.test(ref) && /La página que se cita es la hoja del PDF/.test(ref) && /mezcla las dos columnas/.test(ref),
    'Recursos la repite, dice que es la única, avisa que la página citada es la hoja del PDF y que el texto extraído mezcla las columnas');
  const listaPag = renglones(pagina, 'paginas-reglamento');
  const listaMal = [].concat(...listaPag.map(li => citasMal(li, 'Recursos')));
  ok(listaPag.length >= 8 && listaPag.every(li => /^Reglamento, /.test(li)) && !listaMal.length && listaPag.some(li => /art\. 65, pág\. 8, columna derecha/.test(li)), 'y lista los artículos y las páginas que usa, con el artículo 65 en la página 8, columna derecha (' + listaPag.length + ')', listaMal.slice(0, 3));
  /* Los enlaces de Recursos a las otras misiones llevan su título, y el de D14
     nombra su acuerdo: eso no es citar una fuente. */
  const sinVecinas = sinEtiquetas(vistaPagina.replace(/<a href="\.\.\/directiva-[^"]*"[^>]*>[\s\S]*?<\/a>/g, ' '));
  const afirmado = [['página', sinVecinas], ['contenido', textoAfirman], ['guion', propioTextos], ['afianza', textoAfianza], ['ficha', teoriaFicha]];
  const ajenos = afirmado.filter(([, t]) => OTRO_ACUERDO.test(t)).map(([k, t]) => k + ': ' + OTRO_ACUERDO.exec(t)[0]);
  const acuerdos = [...new Set([].concat(...afirmado.map(([, t]) => t.match(/\d{4}-SE-\d{2,4}/g) || [])))];
  ok(!ajenos.length && acuerdos.join() === '1361-SE-2014', 'no se cita ningún otro acuerdo: el Reglamento de la Gestión de la Educación es de la misión D08', ajenos.concat(acuerdos));

  const sinNorma = preguntas.map(it => ({ it, mal: normaMal(it.norma) })).filter(x => x.mal).map(x => x.it.banco + ' ' + (x.it.k || x.it.q || x.it.term) + ': ' + x.mal);
  ok(preguntas.length >= 130 && !sinNorma.length, 'cada pregunta del examen, del diagnóstico y del laboratorio dice «Reglamento», su artículo y su inciso, sin página, y son de los que se leyeron (' + preguntas.length + ')', sinNorma.slice(0, 5));
  const malDatos = [...new Set([].concat(...datos.map(s => citasMal(s, 'contenido'))))];
  ok(cuentaCitas(textoDatos) >= 150 && !malDatos.length, 'ningún dato cita un artículo que no se leyó, ni un inciso que el artículo no tiene', malDatos.slice(0, 5));
  const malPagina = [...new Set(citasMal(textoPagina, 'página'))];
  ok(cuentaCitas(textoPagina) >= 40 && !malPagina.length, 'ni la pantalla', malPagina.slice(0, 5));
  const malGuion = [...new Set(citasMal(propioTextos, 'guion'))];
  ok(!malGuion.length, 'ni el guion de la misión', malGuion.slice(0, 5));
  const malAfianza = [...new Set([].concat(...afianza.map(s => citasMal(s, 'afianza'))))];
  ok(cuentaCitas(textoAfianza) >= 100 && !malAfianza.length, 'ni «Afianza lo aprendido», en sus actividades y en sus dibujos', malAfianza.slice(0, 5));
  const malFicha = [...new Set(citasMal(textoFicha, 'ficha'))];
  /* La ficha: antes se contaban 20 páginas y el mínimo era 15; con las
     citas sin página se cuentan 13 citas «Reglamento, …» (las mismas que en
     main contadas así). El mínimo baja en la misma proporción: 10. */
  okF(cuentaCitas(textoFicha) >= 10 && !malFicha.length, 'ni la ficha', malFicha.slice(0, 5));
  const pies = [].concat(...todo.map(([k, t]) => (t.match(/A\. \d{3}/g) || []).filter(p => +p.slice(3) < 174 || +p.slice(3) > 182).map(p => k + ': ' + p)));
  const pie181 = todo.filter(([, t]) => /A\. 181/.test(t) && !/(?:página|pág\.|hoja) 8[^.]{0,80}A\. 181|A\. 181[^.]{0,80}(?:página|pág\.|hoja) 8/.test(t)).map(x => x[0]);
  ok(!pies.length && /A\. 181/.test(textoPagina) && !pie181.includes('página'), 'el pie impreso que se nombra va de A. 174 a A. 182, y el A. 181 es el de la página 8', pies.concat(pie181));
  /* El pie de La Gaceta («A. 1xx») no se estudia: la cita es la hoja del
     PDF. Se nombra una sola vez, en Recursos, para decir que no es la
     página que se cita. En Aprende, y en su tarjeta «La fuente», no va
     (decisión de Josué, diciembre de 2026). */
  const aprendeD09 = pagina.slice(pagina.indexOf('id="s-aprende"'), pagina.indexOf('id="s-estructura"'));
  const piesAprende = sinEtiquetas(aprendeD09).match(/A\. 1\d\d/g) || [];
  ok(aprendeD09.length > 2000 && /La fuente: el Reglamento de Centros Educativos/.test(aprendeD09) && !piesAprende.length, 'la sección Aprende, con su tarjeta «La fuente», no nombra ningún pie impreso «A. 1xx»: el pie solo sale en Recursos', piesAprende);

  /* Cada tarjeta de Aprende que enseña un artículo termina diciendo de dónde
     sale. Las tres que no enseñan un dato del texto no la llevan. */
  const iA = pagina.indexOf('id="s-aprende"'), jA = pagina.indexOf('id="s-estructura"');
  const guia = pagina.slice(iA, jA);
  const tarjetas = guia.split(/<h2[^>]*>/).slice(1).map(t => ({ titulo: sinEtiquetas(t.split('</h2>')[0]), cuerpo: t }));
  const queEnsenan = tarjetas.filter(t => !/me toca a mí|Cómo se prepara este tema|Lo que este artículo no dice/.test(t.titulo));
  const sinCita = queEnsenan.filter(t => {
    const m = /<p class="fuente-guia">📜 ([^<]*?)\.<\/p>/.exec(t.cuerpo);
    return !m || !/^Reglamento, /.test(m[1]) || citasMal(m[1], 'tarjeta').length || !cuentaCitas(m[1]);
  }).map(t => t.titulo);
  ok(queEnsenan.length >= 13 && tarjetas.length - queEnsenan.length === 3 && !sinCita.length, 'cada tarjeta de Aprende termina con «Reglamento», su artículo y su inciso (' + queEnsenan.length + ')', sinCita);
  const enlaces = (pagina + fichaHtml).match(/href="[^"]*"/g) || [];
  const reparte = enlaces.filter(h => /_dev\/|\.pdf(\?|#|")/i.test(h));
  ok(!reparte.length, 'ni la misión ni la ficha enlazan la carpeta de fuentes, que no se publica', reparte);

  /* ── 3 · al pie de la letra ────────────────────────────────── */
  titulo('3 · Al pie de la letra, con sus erratas');
  const trece = renglones(pagina, 'trece-funciones');
  const treceMal = INCISOS_65.map((x, i) => (trece[i] === '«' + x + '»' ? null : 'abcdefghijklm'[i] + ')')).filter(Boolean);
  ok(trece.length === 13 && !treceMal.length && /<ol[^>]*id="trece-funciones"[^>]*type="a"/.test(pagina), 'los trece incisos del artículo 65 van copiados del impreso, de la a) a la m), sin arreglarles nada', treceMal);
  ok(textoPagina.includes('«' + ENCABEZADO_65 + '»'), 'y el párrafo con que empieza el artículo 65, entero');
  const ocho = renglones(pagina, 'ocho-funciones');
  const ochoMal = INCISOS_64.map((x, i) => (ocho[i] === '«' + x + '»' ? null : 'abcdefgh'[i] + ')')).filter(Boolean);
  ok(ocho.length === 8 && !ochoMal.length && textoPagina.includes('«' + ENCABEZADO_64 + '»'), 'los ocho incisos del artículo 64, con su párrafo de entrada, también van como están impresos', ochoMal);
  ok(textoPagina.includes('«' + ART_70 + '»') && textoPagina.includes('«' + ART_71 + '»'), 'y los artículos 70 y 71, enteros');
  ok(/El inciso b\) dice «Plan Educativo de Centro»\. No dice «Proyecto» y no usa ninguna sigla\./.test(textoDe(pagina, 'plan-no-proyecto')) && /artículo 61, que sí escribe «Proyecto Educativo de Centro \(PEC\)»/.test(textoDe(pagina, 'plan-no-proyecto')) && /esta misión tampoco lo afirma/.test(textoDe(pagina, 'plan-no-proyecto')),
    'la pantalla avisa que el inciso b) dice «Plan Educativo de Centro», que el artículo 61 dice «Proyecto», y no afirma que sean lo mismo');
  const avisoD = textoDe(pagina, 'erratas-inciso-d');
  ok(avisoD.includes('«' + ERRATA_D + '»') && /Dice «acuerdos», con «s», y le sobra una «a»/.test(avisoD) && /«perfeccionamiento de recurso humano»/.test(avisoD), 'y que el inciso d) trae «de acuerdos» y una «a» que sobra, y el c) «perfeccionamiento de recurso humano»');
  const arregladas = cuatro.filter(([, t]) => ERRATA_ARREGLADA.test(t)).map(([k, t]) => k + ': «' + ERRATA_ARREGLADA.exec(t)[0] + '»');
  ok(!arregladas.filter(x => !/^ficha/.test(x)).length, 'nadie afirma una errata arreglada: ni «de acuerdo a las necesidades», ni «técnico pedagógicas», ni «perfeccionamiento del recurso humano», ni «Proyecto» en el inciso b)', arregladas);
  okF(textoFicha.length > 2000 && !arregladas.filter(x => /^ficha/.test(x)).length, 'ni la teoría de la ficha arregla una errata', arregladas);
  const cambiadas = [['página', textoPagina], ['contenido', textoAfirman], ['guion', propioTextos], ['afianza', textoAfianza]].map(([k, t]) => [k, citasCambiadas(t)]).filter(x => x[1].length).map(x => x[0] + ': ' + x[1][0]);
  ok(!cambiadas.length, 'toda cita entre comillas que empieza como un texto del impreso sigue como el impreso', cambiadas);
  const cambiadasFicha = citasCambiadas(teoriaFicha);
  okF(textoFicha.length > 2000 && !cambiadasFicha.length, 'y las citas entre comillas de la ficha también siguen al impreso', cambiadasFicha.slice(0, 2));
  const filasIncisos = filasDe(pagina, 'tabla-incisos');
  const incisosMal = filasIncisos.filter((f, i) => f.length !== 3 || f[0] !== 'abcdefghijklm'[i] + ')' || f[1] !== VERBOS_65[i]).map(f => f[0]);
  ok(filasIncisos.length === 13 && !incisosMal.length, 'la tabla «inciso por inciso» trae los trece, en orden, cada uno con el verbo con que empieza en el impreso', incisosMal);
  /* Quien pregunta «¿qué inciso?» o «¿con qué verbo?» no puede cruzar letras. */
  const paresInciso = (C.evalPRBank || []).concat(C.evalPRBankNuevo || []).filter(p => /^Inciso [a-m]\)$/.test(p.term));
  const paresMal = paresInciso.filter(p => {
    const i = 'abcdefghijklm'.indexOf(p.term[7]);
    const cita = deNorma(p.norma).incisos;
    return cita.join() !== p.term[7] || !(llano(INCISOS_65[i]).includes(llano(p.def)) || llano(p.def).split(' ').filter(w => w.length > 5).some(w => llano(INCISOS_65[i]).includes(w)));
  }).map(p => p.k);
  ok(paresInciso.length >= 8 && !paresMal.length, 'cada pareja «Inciso x)» del examen cita ese mismo inciso y lo describe con sus palabras (' + paresInciso.length + ')', paresMal);
  const fichaCopia = INCISOS_65.filter(x => !textoFicha.includes(x.replace(/[;.,]+$| y,$/g, '').replace(/;$/, '')));
  okF(!fichaCopia.length && textoFicha.includes(ERRATA_D) && textoFicha.includes('Plan Educativo de Centro'), 'la ficha copia los trece incisos igual, con «de acuerdos», la «a» que sobra y «Plan Educativo de Centro»', fichaCopia.map(x => x.slice(0, 40)));

  /* ── 4 · «Dirección Docente», no «el director» ─────────────── */
  titulo('4 · «El personal en función de Dirección Docente», no «el director»');
  /* Se quita el título de la misión, lo que va entre comillas (ahí se cita lo
     que el impreso NO dice) y los Directores de fuera del centro. Lo que
     quede con la palabra «director» es una afirmación. */
  const sinTitulo = o => o.split(TITULO).join(' ').replace(/«[^«»]*»/g, '«»').replace(OTRAS_DIRECCIONES, ' ');
  const dicenDirector = queDicen(DIRECTOR, /dice director/, sinTitulo);
  ok(!deMision(dicenDirector).length, 'fuera del título, ninguna frase de la pantalla, de los datos ni del guion habla de «el director»: la palabra solo va entre comillas o como respuesta equivocada', deMision(dicenDirector));
  okF(textoFicha.length > 2000 && !deFicha(dicenDirector).length, 'ni la teoría de la ficha habla de «el director» fuera de comillas', deFicha(dicenDirector));
  ok(/Dice «El personal en función de Dirección Docente»\. No dice «el director»\./.test(textoPagina) && /cítelo con sus palabras: Dirección Docente/.test(textoPagina), 'la sección Aprende lo dice con todas las letras, y pide citar el artículo con sus palabras');
  ok(/No escribe «el director»\. Escribe «El personal en función de Dirección Docente»\./.test(textoDe(pagina, 'no-esta-en-el-articulo')), 'y lo repite en «Lo que este artículo no dice»');
  const introLab = (C.laboratorioDirector || {}).intro || '';
  ok(/no escribe «el director»: le habla a «El personal en función de Dirección Docente»/.test(introLab), 'el laboratorio lo avisa antes del primer caso');
  const aQuien = examen.find(it => it.k === 'mc-a-quien') || {};
  ok(Array.isArray(aQuien.o) && /personal en función de Dirección Docente/.test(aQuien.o[aQuien.a] || '') && aQuien.o.some((o, i) => i !== aQuien.a && DIRECTOR.test(o)), 'el examen pregunta a quién le da las funciones el artículo 65, y «el director» es una de las respuestas equivocadas', aQuien.o);
  ok(textoDatos.split(A_QUIEN).length > 8 && textoPagina.split(A_QUIEN).length > 5, 'los datos y la pantalla repiten las palabras del impreso: «El personal en función de Dirección Docente»');
  okF(textoFicha.includes(A_QUIEN) && /No dice «el director»\./.test(textoFicha), 'y la ficha también, con su aviso');

  /* ── 5 · de la documentación, solo lo que el artículo dice ─── */
  titulo('5 · Documentación: solo lo que dicen los incisos j), k) y l)');
  const siglas = todo.filter(([, t]) => SIGLA_AJENA.test(t)).map(([k, t]) => k + ': ' + SIGLA_AJENA.exec(t)[0]);
  ok(!siglas.length, 'el sistema del inciso j) no se llama con la sigla de ninguna plataforma, ni en la pantalla, ni en los datos, ni en el guion, ni en la ficha', siglas);
  ok(textoPagina.split(SISTEMA).length > 6 && textoDatos.split(SISTEMA).length > 6 && /El inciso no escribe la sigla de ninguna plataforma\./.test(textoDe(pagina, 'sin-sigla')) && /Esta misión lo nombra igual/.test(textoDe(pagina, 'sin-sigla')),
    'se llama como lo llama el impreso, «Sistema Nacional de Información Educativa», y la pantalla avisa que el inciso no escribe ninguna sigla');
  okF(textoFicha.includes(SISTEMA), 'y la ficha lo llama igual');
  const conNombre = cuatro.filter(([, t]) => LIBRO_CON_NOMBRE.test(t)).map(([k, t]) => k + ': «' + LIBRO_CON_NOMBRE.exec(t)[0] + '»');
  ok(!conNombre.filter(x => !/^ficha/.test(x)).length, 'ninguna frase afirma un libro con su nombre (de matrícula, de actas, de asistencia): el inciso k) no los enumera', conNombre);
  okF(textoFicha.length > 2000 && !conNombre.filter(x => /^ficha/.test(x)).length, 'ni la teoría de la ficha afirma un libro con su nombre', conNombre);
  /* Tampoco como respuesta buena: ninguna pregunta se acierta con un nombre de libro. */
  const aciertaLibro = preguntas.filter(it => LIBRO_CON_NOMBRE.test(vista(it).bien)).map(it => it.k);
  ok(!aciertaLibro.length, 'y ninguna pregunta se acierta con el nombre de un libro', aciertaLibro);
  const tarjetaK = textoDe(pagina, 'libros-y-documentacion');
  ok(tarjetaK.includes('«' + INCISOS_65[10] + '»') && /No trae la lista de los libros: no los enumera uno por uno\./.test(tarjetaK) && /No dice quién revisa los papeles ni cada cuánto\./.test(tarjetaK) && /No fija por cuántos años se guardan\./.test(tarjetaK) && /fuente pendiente/.test(tarjetaK),
    'la tarjeta del inciso k) lo copia entero y dice lo que no trae: la lista de los libros, quién los revisa y por cuánto tiempo se guardan');
  const sinComillas = o => o.split(TITULO).join(' ').replace(/«[^«»]*»/g, '«»');
  const dicenArchivo = queDicen(a.palabraArchivo, null, sinComillas);
  ok(!deMision(dicenArchivo).length && /El artículo 65 no usa la palabra «archivo»\. Esa palabra es del título del tema, no del artículo\./.test(tarjetaK), 'la palabra «archivo» solo va entre comillas, para decir que es del título y no del artículo', deMision(dicenArchivo));
  /* La palabra entera, y nada más: se le pregunta a la regla misma. */
  const lasMarca = ['archivo', 'Archivos', 'el ARCHIVO.'].filter(w => a.palabraArchivo.test(w)), lasDeja = ['archivero', 'Archiveros', 'el archivero de la dirección'].filter(w => !a.palabraArchivo.test(w));
  ok(lasMarca.length === 3 && lasDeja.length === 3, 'esa regla mira «archivo» y «archivos» como palabra entera, con mayúscula o sin ella, y deja pasar «archivero» y «archiveros», el mueble', { marca: lasMarca, deja: lasDeja });
  okF(textoFicha.length > 2000 && !deFicha(dicenArchivo).length, 'y la teoría de la ficha tampoco usa «archivo» fuera de comillas', deFicha(dicenArchivo));
  const filasArchivo = filasDe(pagina, 'tabla-archivo');
  ok(filasArchivo.length === 3 && ['j', 'k', 'l'].every((l, i) => new RegExp('inciso ' + l + '\\)$').test(filasArchivo[i][0]) && /^No /.test(filasArchivo[i][2])) && filasArchivo[1][1] === INCISOS_65[10].replace(/;$/, ''),
    'la tabla de la documentación pone, para los incisos j), k) y l), lo que el impreso dice y lo que no dice', filasArchivo.map(f => f[0]));
  /* Las preguntas de cada tema citan los incisos de ese tema. */
  const temaMal = preguntas.filter(it => INCISOS_DE[it.tema]).filter(it => {
    const n = deNorma(it.norma);
    /* El artículo 61 entra en el tema de gestión solo por la palabra
       «Proyecto», que se compara con el «Plan» del inciso b). */
    const del61 = it.tema === 'gest' && n.otros.join() === '61';
    return n.incisos.some(l => !INCISOS_DE[it.tema].includes(l)) || n.otros.some(x => !(it.tema === 'gest' && x === 61)) || (!/art\. 65/.test(it.norma || '') && !del61);
  }).map(it => it.k + ' (' + it.tema + '): ' + it.norma);
  ok(preguntas.filter(it => it.tema === 'arch').length >= 25 && !temaMal.length, 'las preguntas del tema de la documentación citan los incisos j), k) o l), y las de los otros dos temas, los suyos', temaMal.slice(0, 4));

  /* ── 6 · no se inventan competencias; el 64 es de los tres ─── */
  titulo('6 · No se inventan competencias, y el artículo 64 es común a los tres');
  const dicenCompetencias = queDicen(/(?<![\p{L}])competencias?(?![\p{L}])/iu, NIEGA_O_PREGUNTA, o => o.split(TITULO).join(' '), true);
  ok(!deMision(dicenCompetencias).length, 'fuera del título, toda frase que dice «competencias» es para decir que el reglamento no las imprime', deMision(dicenCompetencias));
  okF(textoFicha.length > 2000 && !deFicha(dicenCompetencias).length, 'y la teoría de la ficha tampoco afirma competencias', deFicha(dicenCompetencias));
  const dicenPerfil = queDicen(/(?<![\p{L}])perfil(?:es)?(?![\p{L}])/iu, /71|Manual|pendiente|\?|(?<![\p{L}])(?:no|ni)(?![\p{L}])/iu, null, 'unidad');
  ok(!deMision(dicenPerfil).length, 'toda frase que habla del perfil del puesto manda al artículo 71 y a su Manual, o dice que no está', deMision(dicenPerfil));
  okF(textoFicha.length > 2000 && !deFicha(dicenPerfil).length, 'y la teoría de la ficha tampoco afirma un perfil', deFicha(dicenPerfil));
  const sinPerfil = textoDe(pagina, 'sin-perfil');
  ok(/Este reglamento no imprime un perfil de competencias de quien dirige\./.test(sinPerfil) && /no está entre las fuentes de la plataforma/.test(sinPerfil) && /esta misión no le da una lista de competencias: sería inventada/.test(sinPerfil) && /fuente pendiente/.test(sinPerfil),
    'la pantalla lo dice: el reglamento no imprime un perfil de competencias, el Manual no está entre las fuentes y la misión no da una lista');
  const comunes = textoDe(pagina, 'funciones-comunes');
  ok(/No es solo de la dirección: le habla a tres a la vez\./.test(comunes) && /No las confunda con las del artículo 65\./.test(comunes) && /las cumplen quienes dan clases, quienes dirigen y quienes orientan/.test(comunes),
    'las funciones del artículo 64 se enseñan como comunes a los tres, y se avisa que no son las del artículo 65');
  const frente = filasDe(pagina, 'tabla-64-65');
  const filaQuien = frente.find(f => f[0] === 'A quién le habla') || [], filaCuantas = frente.find(f => f[0] === 'Cuántas funciones') || [];
  ok(frente.length >= 5 && filaQuien[1] === 'Al personal en función docente, dirección docente, y orientación pedagógica' && filaQuien[2] === 'Al personal en función de Dirección Docente' && /^Ocho, de la a\) a la h\)$/.test(filaCuantas[1] || '') && /^Trece, de la a\) a la m\)$/.test(filaCuantas[2] || ''),
    'la tabla «artículos 64 y 65, frente a frente» dice a quién le habla cada uno y cuántas funciones trae', frente.map(f => f[0]));
  /* En los juegos de «artículo 64 o artículo 65», cada función en su artículo. */
  const DEL_64 = /patria|símbolos|territorial|historia nacional|Himno|patrimonio|Constitución|comités cívicos|condiciones económicas|poderes del Estado/i;
  const DEL_65 = /gestión|Plan Educativo|personal docente|recurso humano|jornadas|buenas relaciones|acompañamiento|proyección|evaluación|información electrónica|libros de registro|documentación|inventario|bienes|desempeño/i;
  const juegos6465 = (C.classGroups || []).concat(C.retoPairs || []).filter(g => g.colA === 'a64' && g.colB === 'a65');
  const palabras6465 = [].concat(...juegos6465.map(g => g.words));
  const cruzadas = palabras6465.filter(w => (DEL_64.test(w.w) && !DEL_65.test(w.w) && w.t !== 'a64') || (DEL_65.test(w.w) && !DEL_64.test(w.w) && w.t !== 'a65')).map(w => w.w);
  ok(juegos6465.length >= 2 && palabras6465.filter(w => DEL_64.test(w.w) !== DEL_65.test(w.w)).length >= 14 && !cruzadas.length, 'en los juegos de «artículo 64 o artículo 65», cada función está en la columna de su artículo', cruzadas);
  const del64EnOtroTema = preguntas.filter(it => it.tema !== 'quien' && /art\. 64|arts\. 64/.test(it.norma || '')).map(it => it.k);
  ok(preguntas.filter(it => /art\. 64/.test(it.norma || '')).length >= 8 && !del64EnOtroTema.length, 'y las preguntas del artículo 64 no se cuentan entre las de gestión ni entre las de documentación', del64EnOtroTema);

  /* ── 7 · el centro es inventado ────────────────────────────── */
  titulo('7 · El centro del caso es inventado, y se dice');
  const cabezaLab = textoDe(pagina, 's-lab');
  ok(/Río de Letras»\. Ese centro es inventado/.test(cabezaLab) && /Río de Letras, un centro inventado/.test(introLab) && /\(La escena es inventada\.\)/.test(textoPagina) && /Río de Letras, que es inventado/.test(propio),
    'el laboratorio dice que el Centro de Educación Básica Río de Letras es inventado, y la escena de entrada también lo dice');
  okF(/Río de Letras/.test(textoFicha) ? /Río de Letras[^.]*son inventados/.test(textoFicha) : textoFicha.length > 2000, 'y la ficha, si nombra el centro, dice que es inventado');
  /* El «Instituto Santa María Goretti» es del impreso: allí se dio el acuerdo. */
  const centros = todo.filter(x => x[0] !== 'guion').map(([k, t]) => [k, (t.match(/(?<![\p{L}])(?:Centro Educativo|Centro de Educación Básica|Instituto|Escuela|Jardín de Niños|Colegio) [A-ZÁÉÍÓÚ][\p{L}]+(?: (?:(?:de|del|la|los) )?[A-ZÁÉÍÓÚ][\p{L}]+)*/gu) || []).filter(n => !/Río de Letras|^Instituto Santa María Goretti$/.test(n))]).filter(x => x[1].length).map(x => x[0] + ': ' + x[1][0]);
  ok(!centros.length, 'no se nombra ningún otro centro, que podría ser real', centros);

  /* ── 8 · el diagnóstico ────────────────────────────────────── */
  titulo('8 · El diagnóstico de entrada');
  ok(diag.length === 40, 'son 40 preguntas', diag.length);
  const porTema = TEMAS.map(t => diag.filter(q => q.tema === t));
  ok(porTema.every(g => g.length === 10 && g.filter(q => q.tipo === 'sel').length === 4 && g.filter(q => q.tipo === 'vf').length === 3 && g.filter(q => q.tipo === 'comp').length === 3),
    'diez por tema, mixtas: cuatro de selección, tres de verdadero o falso y tres de completar', porTema.map(g => g.length));
  ok(new Set(diag.map(q => q.k)).size === 40 && diag.every(q => /^dg-[abcd]-\d\d$/.test(q.k) && 'abcd'[TEMAS.indexOf(q.tema)] === q.k[3]), 'cada una con su clave, sin repetir, y la letra de la clave es la de su tema');
  const delExamen = new Set(examen.map(it => llano(it.q || it.term)));
  const copiadas = diag.filter(q => delExamen.has(llano(q.q))).map(q => q.k);
  ok(!copiadas.length, 'ninguna es una pregunta del examen', copiadas);
  const sel = diag.filter(q => q.tipo === 'sel');
  const reparto = [0, 1, 2, 3].map(i => sel.filter(q => q.a === i).length);
  ok(sel.length === 16 && sel.every(q => q.o.length === 4) && Math.max(...reparto) <= sel.length * 0.4, 'la correcta de la selección está repartida: ninguna letra pasa del 40 %', reparto);
  const vf = diag.filter(q => q.tipo === 'vf'), ciertas = vf.filter(q => q.a === true).length;
  ok(vf.length === 12 && ciertas >= vf.length * 0.35 && ciertas <= vf.length * 0.65, 'y el verdadero o falso no se inclina a un lado', ciertas + ' de ' + vf.length);
  const temasD = C.temasDirectiva || [];
  const temasMal = temasD.filter(t => !t.nombre || normaMal(t.normas) || !titulosGuia(pagina).includes(sitio(t.seccion))).map(t => t.id + ': ' + (normaMal(t.normas) || t.seccion));
  ok(temasD.map(t => t.id).join() === TEMAS.join() && !temasMal.length, 'los cuatro temas dicen su nombre, sus artículos y una tarjeta de Aprende que existe', temasMal);
  ok(/id="s-diagnostico"/.test(pagina) && /La meta aquí es 100\./.test(propio) && !/\b75\b/.test(propio), 'tiene su pestaña, dice que la meta es 100 y no nombra un listón de aprobado');

  /* ── 9 · el laboratorio ────────────────────────────────────── */
  titulo('9 · El laboratorio: aplique el artículo 65 en su centro');
  const malArmados = lab.filter(c => !(c.k && c.titulo && c.situacion && c.pregunta === '¿Qué hace usted?' && Array.isArray(c.opciones) && c.opciones.length >= 3 && c.opciones.filter(o => o.ok).length === 1 && c.opciones.every(o => o.t && o.porque))).map(c => c.k);
  ok(lab.length >= 12 && !malArmados.length, 'cada caso trae su situación, «¿Qué hace usted?», una sola decisión correcta y la razón de cada opción', malArmados);
  ok(TEMAS.every(t => lab.some(c => c.tema === t)) && new Set(lab.map(c => c.k)).size === lab.length, 'hay casos de los cuatro temas, y ninguno repite su clave');
  const sitioBuena = [0, 1, 2].map(i => lab.filter(c => (c.opciones || []).findIndex(o => o.ok) === i).length);
  ok(lab.length >= 12 && Math.max(...sitioBuena) <= Math.ceil(lab.length * 0.45), 'la decisión correcta no está siempre en el mismo sitio', sitioBuena);
  /* «Cada caso apoyado en un inciso del artículo 65»: la `norma` del caso cita
     el artículo, y la razón de la decisión correcta lo nombra. Los tres casos
     del tema «quien» se resuelven con el 64, el 65 entero o el 71. */
  const buenas = lab.map(c => ({ c, b: (c.opciones || []).find(o => o.ok) || {}, n: deNorma(c.norma) }));
  const sinInciso = buenas.filter(x => (x.c.tema !== 'quien' && x.n.incisos.length !== 1) || !/(?<![\p{L}])(?:inciso [a-m]\)|artículo \d{2})/u.test(String(x.b.t) + ' ' + String(x.b.porque))).map(x => x.c.k);
  ok(lab.length >= 12 && lab.every(c => !normaMal(c.norma)) && !sinInciso.length, 'cada caso cita el inciso del artículo 65 que lo resuelve, y la razón de la decisión correcta lo nombra (' + lab.length + ')', sinInciso);
  const razonCruzada = buenas.filter(x => x.n.incisos.length === 1 && !new RegExp('inciso ' + x.n.incisos[0] + '\\)').test(String(x.b.t) + ' ' + String(x.b.porque))).map(x => x.c.k);
  ok(!razonCruzada.length, 'y el inciso que nombra la decisión correcta es el mismo que cita el caso', razonCruzada);
  const conCaso = new Set([].concat(...buenas.map(x => x.n.incisos)));
  const sinCaso = 'abcdefghijklm'.split('').filter(l => !conCaso.has(l));
  ok(!sinCaso.length, 'los trece incisos tienen su caso', sinCaso.map(l => l + ')'));
  /* La razón de la decisión correcta cita el impreso: sus comillas salen de él. */
  const razonCambiada = buenas.map(x => [x.c.k, citasCambiadas(String(x.b.porque))]).filter(x => x[1].length).map(x => x[0] + ': ' + x[1][0]);
  ok(buenas.filter(x => /«/.test(String(x.b.porque))).length >= 10 && !razonCambiada.length, 'y lo que cita entre comillas son las palabras del impreso', razonCambiada);
  ok(/Eso no sale del artículo 65\. /.test(propio) && /Así se aplica la norma\. /.test(propio), 'el laboratorio responde con «así se aplica la norma» o «eso no sale del artículo 65», no con lo que «debe» hacer un director');
  ok(/🧪 Laboratorio: aplique el artículo 65 en su centro/.test(textoPagina) && (C.laboratorioDirector || {}).titulo === 'Aplique el artículo 65 en su centro', 'y la pestaña se llama como el laboratorio');

  /* ── 10 · qué falta para el 100 % ──────────────────────────── */
  titulo('10 · Al calificar, qué falta para el 100 %');
  ok(BANCOS_VIEJOS.concat(BANCOS_NUEVOS).every(b => (C[b] || []).length === 10) && C.EVAL_FORMAS === 30 && /Hay 50 formas distintas\./.test(textoPagina), 'ocho bancos de diez preguntas y 30 formas del banco de siempre: con el banco grande, las 50 formas que anuncia la pantalla');
  const titulos = titulosGuia(pagina);
  const sinSitio = examen.filter(it => !TEMAS.includes(it.tema) || !titulos.includes(sitio(it.estudia || it.fuente)) || !/^Guía \(Aprende\): /.test(it.estudia || it.fuente || '')).map(it => it.k);
  ok(examen.length === 80 && !sinSitio.length, 'cada pregunta del examen lleva su tema y dónde se estudia, y esa tarjeta existe en Aprende', sinSitio.slice(0, 5));
  ok(new Set(examen.map(it => it.k)).size === 80, 'y las 80 tienen su clave, sin repetir');
  const flojos = criticos.filter(c => c.banco.length < 3).map(c => c.k);
  ok(!flojos.length && (C.critCaseQuestions || []).length >= 4, 'la prueba de Pensamiento Crítico va aparte y tiene sus seis bancos: caso, error, decisión, comparación, causa y efecto', flojos);
  ok(/despues\('gradeEval',ddPintaFalta\)/.test(propio) && /despues\('calcCritTotal',ddPintaFaltaCritica\)/.test(propio) && /id="faltaPanel"/.test(pagina) && /id="faltaCritPanel"/.test(pagina),
    'al calificar una y otra se pinta el panel de «qué falta»');
  ok(/'Lo dice: '\+f\.it\.norma\+'\. Se estudia en: '/.test(propio) && /le faltan '\+\(100-nota\)\+' puntos/.test(propio), 'que dice cuántos puntos faltan y el artículo de cada fallo');

  /* ── 11 · las secciones y Recursos ─────────────────────────── */
  titulo('11 · Las secciones, los detalles del impreso y Recursos');
  const sinSeccion = SECCIONES.filter(s => !new RegExp('<div class="sec[^"]*" id="' + s + '"').test(pagina) || !new RegExp('data-s="' + s + '"').test(pagina));
  ok(!sinSeccion.length, 'la página trae sus ' + SECCIONES.length + ' secciones, cada una con su pestaña', sinSeccion);
  const impreso = textoDe(pagina, 'asi-esta-impreso');
  ok([/«El personal en función de Dirección Docente», donde el título del tema dice «director»/, /«Plan Educativo de Centro» en el inciso b\)/, /«perfeccionamiento de recurso humano», sin «del»/, /«de acuerdos a las necesidades técnico pedagógico»/, /«del centro educativo a y centros educativos en redes», con una «a» que sobra/, /«establecimiento» en los incisos k\) y l\)/].every(r => r.test(impreso)) && !citasMal(impreso, 'x').length,
    'la lista «así está impreso» junta las palabras que se copian tal cual, cada una con su inciso y su página');
  const erratas = textoDe(pagina, 'docente-erratas');
  ok(/No dice «el director»/.test(erratas) && /imprime «Plan Educativo de Centro», no «Proyecto»/.test(erratas) && /la misión no dice si son lo mismo/.test(erratas) && /imprime «de acuerdos a las necesidades técnico pedagógico»\. Dice «acuerdos», con «s»\. Se copia así\./.test(erratas) && /imprime «del centro educativo a y centros educativos en redes»\. Sobra una «a»\. Se copia así\./.test(erratas) && /imprime «perfeccionamiento de recurso humano»/.test(erratas),
    'Recursos anota los detalles del impreso, uno por uno: «Dirección Docente», «Plan» y «Proyecto», «de acuerdos», la «a» que sobra y «de recurso humano»');
  const pendientes = textoDe(pagina, 'docente-pendientes');
  ok(/El Manual de Clasificación de Puestos y Salarios Docentes y Administrativos,/.test(pendientes) && /La lista concreta de los libros de registro/.test(pendientes) && /el inciso k\) no la enumera/.test(pendientes) && /Reglamento de Carrera Docente/.test(pendientes) && /Sistema Nacional de Información Educativa/.test(pendientes) && /Manual de Evaluación del Desempeño Docente/.test(pendientes) && /reformas posteriores/.test(pendientes) && /convocatoria y el temario del concurso de 2027/.test(pendientes),
    'y las fuentes pendientes: el Manual de Clasificación de Puestos y Salarios, la lista concreta de los libros, el Reglamento de Carrera Docente, lo dispuesto en el Sistema Nacional, los documentos del inciso m), las reformas y el temario');
  const remite = filasDe(pagina, 'tabla-remite');
  ok(remite.length >= 6 && remite.every(f => f.length === 3 && !citasMal(f[0], 'x').length && /^(?:No: fuente pendiente|El Estatuto)/.test(f[2])), 'la tabla de documentos a los que remite cada artículo dice, de cada uno, si está entre las fuentes (' + remite.length + ')', remite.filter(f => f.length !== 3 || citasMal(f[0], 'x').length).map(f => f[0]));
  ok(recursos.includes('../../' + FICHA), 'la misión enlaza su ficha desde Recursos');
  ok(recursos.includes('../directiva-d01-concurso/d01-concurso.html') && /directiva-d08-[^"]*\.html/.test(recursos) && recursos.includes('../directiva-pec-guia-2008/pec-guia-2008.html') && recursos.includes('../directiva-d14-evaluacion-0158/d14-evaluacion-0158.html') && recursos.includes('../directiva-d03-estatuto/d03-estatuto.html'), 'y las otras cinco misiones del concurso');
  ok(/id="tarea-hoja-incisos"/.test(pagina) && /id="tarea-mi-centro"/.test(pagina), 'y la pestaña Tareas trae las dos tareas largas');

  /* ── 12 · el lenguaje ──────────────────────────────────────── */
  titulo('12 · De usted, sin guiones largos y sin marca de grado');
  const textos = { 'página': textoPagina, contenido: textoDatos, guion: propio, afianza: textoAfianza };
  const conGuion = Object.keys(textos).filter(k => /[—–]/.test(textos[k]));
  ok(!conGuion.length, 'ni un guion largo en la página, los datos, el guion ni «Afianza lo aprendido»', conGuion);
  const tutea = t => { const m = TUTEO.exec(t) || TUTEO_ORDEN.exec(t); return m ? '«' + t.slice(Math.max(0, m.index - 25), m.index + 30).replace(/\s+/g, ' ') + '»' : null; };
  const tuteos = [['página', textoPagina], ['contenido', textoDatos], ['guion', propioTextos], ['afianza', textoAfianza]].map(([k, t]) => (tutea(t) ? k + ': ' + tutea(t) : null)).filter(Boolean);
  ok(!tuteos.length && /(?<![\p{L}])usted(?![\p{L}])/iu.test(textoPagina), 'a quien estudia se le habla de usted', tuteos);
  /* El motor compartido le habla de tú al alumno y no se toca. El guion de
     esta misión corrige cada frase suya: la sonda mira que la frase de tú
     siga existiendo en el motor (si el motor la cambia, la corrección ya
     no hace nada y hay que saberlo) y que su forma de usted no tutee. */
  const noEnMotor = paresTu.filter(p => !a.motor.includes(p[0])).map(p => p[0]);
  const usTutea = paresTu.filter(p => tutea(p[1]) || /[—–]/.test(p[1])).map(p => p[1]);
  const motorTutea = FRASES_MOTOR_DE_TU.filter(f => a.motor.includes(f) && !paresTu.some(p => p[0].includes(f) || f.includes(p[0])));
  ok(paresTu.length >= 25 && !noEnMotor.length && !usTutea.length && !motorTutea.length && /new MutationObserver/.test(a.propio) && /window\.open=function/.test(a.propio) && /ddAUsted\(String\(html\)\)/.test(a.propio),
    'lo que el motor compartido dice de tú se pasa a usted, en pantalla y en la hoja impresa (' + paresTu.length + ' frases, todas vivas en el motor)',
    noEnMotor.map(f => 'ya no está en el motor: «' + f + '»').concat(usTutea.map(f => 'tutea: «' + f + '»'), motorTutea.map(f => 'el motor la dice y nadie la corrige: «' + f + '»')).slice(0, 4));
  okF(textoFicha.length > 2000 && !/[—–]/.test(textoFicha) && !tutea(textoFicha) && /(?<![\p{L}])usted(?![\p{L}])/iu.test(textoFicha), 'y en la ficha también: de usted y sin guiones largos', [tutea(textoFicha)].filter(Boolean));
  /* «los niveles pre básico, básico y medio» y «cada nivel y ciclo» sí se
     leen: son palabras del impreso. Lo que no puede haber es la marca que
     dice para qué grado es la misión: la etiqueta «Grado:» o «Nivel:», el
     «6º» de las insignias del catálogo, un «misión para … grado», ni un
     grado en el título o en la portada. */
  const marca = /\b(Grado|Nivel):|\d\s*\.?\s*º|\b(?:[Mm]isión|[Ff]icha|[Hh]oja|[Aa]ctividad)\b[^.]{0,25}\bpara (?:el |la )?(?:\d|primer|segundo|tercer|cuarto|quinto|sexto|séptimo|octavo|noveno|décimo|undécimo|duodécimo)[^.]{0,8}grado/;
  const portada = sinEtiquetas((/<title>[\s\S]*?<\/title>/.exec(pagina) || [''])[0] + ' ' + ((/<header class="hero"[\s\S]*?<\/header>/.exec(pagina) || [''])[0]));
  ok(!marca.test(textoPagina) && portada.length > 40 && !/\d\s*[°º]|\bgrado\b|\bciclo\b/i.test(portada), 'la pantalla no lleva una marca de grado, ni en la portada ni en el cuerpo', [marca.exec(textoPagina)].filter(Boolean).map(m => m[0]));
  const cabezaFicha = sinEtiquetas((ficha.match(/<div class="f-meta">[\s\S]*?<\/div>/g) || ['']).join(' '));
  okF(textoFicha.length > 2000 && !marca.test(textoFicha) && !/\d\s*[°º]|\bgrado\b/i.test(cabezaFicha), 'ni la hoja', [marca.exec(textoFicha)].filter(Boolean).map(m => m[0]));

  /* ── 13 · la ficha ─────────────────────────────────────────── */
  titulo('13 · La ficha del maestro');
  const T = (C.TEXTOS || {}).titulo;
  ok(T === TITULO && pagina.includes('<title>' + T + ' |'), 'la página y el contenido llaman igual a la misión', T);
  okF(a.ficha.length > 2000 && textoFicha.includes('Misión ' + TITULO), 'la ficha está armada y lleva el nombre de la misión');
  okF(new RegExp('qr-mision-' + SLUG + '\\.png').test(ficha) && a.hayQr, 'trae el QR que vuelve a la misión, y el QR existe');
  const guionFicha = /<script\b[^>]*>/.exec(fichaHtml) || [''];
  okF(/src="\.\.\/js\/solo-docente\.js\?v=\d+"/.test(guionFicha[0]) && /<meta name="robots" content="noindex">/.test(fichaHtml), 'lleva el candado y pide que no la listen: sin cuenta no se abre', guionFicha[0]);
  okF(!/N\.º-Lista|Hoja del Docente|Juega la misión/.test(textoFicha) && /Abra la misión en su teléfono/.test(textoFicha), 'no pide número de lista ni habla de «la hoja del docente»: es de quien estudia');
  okF(/Acuerdo Ejecutivo No\. 1361-SE-2014/.test(textoFicha) && /33,533/.test(textoFicha), 'dice su fuente: el Acuerdo Ejecutivo No. 1361-SE-2014 y su Gaceta');
  okF(/pendiente/i.test(textoFicha) && /Manual de Clasificación de Puestos y Salarios Docentes y Administrativos/.test(textoFicha) && /La lista concreta de los libros de registro/.test(textoFicha), 'y lo que queda pendiente: el Manual y la lista concreta de los libros');
  const lineas = (ficha.match(/<div class="renglones">/g) || []).length;
  okF(lineas >= 1 && /Mi camino al 100 %/.test(textoFicha) && /Pauta de Respuestas/.test(textoFicha), 'trae un taller para escribir, la tabla del camino al 100 % y la pauta');

  /* ── 14 · el sello ─────────────────────────────────────────── */
  titulo('14 · El sello de la misión');
  /* Un solo sello para todo lo que la misión carga con versión: el motor,
     el contenido, lo de «Afianza lo aprendido» (sus guiones y su hoja) y
     el guion propio. Con dos sellos, un teléfono puede quedarse con la
     mitad nueva y la mitad vieja. */
  const selloDe = g => (new RegExp('<script src="' + g.replace(/[.\/]/g, '\\$&') + '\\?v=(\\d+)"').exec(pagina) || [])[1];
  const sellos = ['../../js/motor-mision.js', 'js/contenido.js'].concat(GUIONES_AFIANZA, ['js/d09-funciones-archivo-propio.js']).map(selloDe)
    .concat([(/<link rel="stylesheet" href="\.\.\/\.\.\/css\/afianza\.css\?v=(\d+)">/.exec(pagina) || [])[1]]);
  const delSw = +(/CACHE_NAME = 'meta-app-v(\d+)'/.exec(a.publicos['sw.js'] || '') || [])[1];
  ok(sellos.every(Boolean) && new Set(sellos).size === 1 && +sellos[0] <= delSw, 'el motor, el contenido, los guiones y la hoja de «Afianza lo aprendido» y el guion propio llevan el mismo sello, y no es mayor que el del service worker', { pagina: [...new Set(sellos)], sw: delSw });

  /* ── 15 · «Afianza lo aprendido» ───────────────────────────── */
  titulo('15 · «Afianza lo aprendido»: en su sitio, y con las reglas de texto de la misión');
  const iEval = pagina.indexOf('<div class="sec" id="s-evaluacion"'), iAf = pagina.indexOf('<div class="sec" id="s-afianza"'), iRec = pagina.indexOf('<div class="sec" id="s-recursos"');
  const seccion = iAf > 0 && iRec > iAf ? pagina.slice(iAf, iRec) : '';
  ok(iEval > 0 && iAf > iEval && iRec > iAf && /<div class="card ac-purple af-marco">/.test(seccion) && /<h2>🎯 Afianza lo aprendido<\/h2>/.test(seccion) && /<div id="afianzaD09"><\/div>/.test(seccion) && /onclick="openDiploma\(\)"/.test(seccion),
    'la sección s-afianza va entre Evaluación y Recursos, con su tarjeta, su caja y, al final, el botón de la Constancia');
  ok(/con su texto del Reglamento, su artículo y su inciso si lo tiene,/.test(sinEtiquetas(seccion)), 'y dice qué lleva cada porqué: su texto del Reglamento, su artículo y su inciso si lo tiene');
  /* La barra, en su orden: las pestañas con sección y, entre ellas, el
     botón de la Constancia, que abre un diálogo y no una sección. */
  const barra = (/<nav\b[\s\S]*?<\/nav>/.exec(pagina) || [''])[0];
  const botones = (barra.match(/<button class="nav-t"[^>]*>/g) || []).map(b => (/data-s="([^"]+)"/.exec(b) || [])[1] || (/openDiploma\(\)/.test(b) ? 'constancia' : '?'));
  const nEval = botones.indexOf('s-evaluacion');
  ok(nEval >= 0 && botones[nEval + 1] === 's-afianza' && botones[nEval + 2] === 'constancia' && botones[nEval + 3] === 's-recursos' && botones.filter(b => b === 's-afianza').length === 1,
    'la pestaña «Afianza» va justo después de «Evaluación» y antes de «Constancia»', botones.slice(Math.max(0, nEval)));
  const finEval = iEval > 0 && iAf > iEval ? pagina.slice(iEval, iAf) : '';
  ok(/onclick="go\('s-afianza'\)"/.test(finEval.slice(finEval.lastIndexOf('next-sec-btn'))) && /Para cerrar/.test(finEval.slice(finEval.lastIndexOf('next-sec-btn'))), 'y la flecha con que termina Evaluación lleva a ella');
  /* Todas las secciones dan estrella menos Recursos. Y el tope de puntos
     no sube con la sección nueva: subirlo le bajaría la constancia a
     quien ya había llegado. */
  ok(C.TOTAL_SECTIONS === 15 && C.TOTAL_SECTIONS === SECCIONES.length - 1 && C.MXP === 200, 'la misión cuenta quince secciones con estrella (todas menos Recursos), y el tope de puntos sigue en 200', { secciones: C.TOTAL_SECTIONS, tope: C.MXP });
  const guiones = (pagina.match(/<script src="[^"]+"/g) || []).map(s => s.slice(13, -1).split('?')[0]);
  const enOrden = ['../../js/motor-mision.js', 'js/contenido.js'].concat(GUIONES_AFIANZA, ['js/d09-funciones-archivo-propio.js']);
  const lugares = enOrden.map(g => guiones.indexOf(g));
  const sinArchivo = PIEZAS_AFIANZA.filter(p => !a.piezasAfianza.includes(p + '.js'));
  ok(lugares.every((n, i) => n >= 0 && (!i || n > lugares[i - 1])) && !sinArchivo.length, 'la página carga la tolerancia, el núcleo, las 16 piezas y los datos de la sección, en ese orden, después del contenido y antes del guion propio, y cada archivo existe', enOrden.filter((g, i) => lugares[i] < 0).concat(sinArchivo));
  const hojas = (pagina.match(/<link rel="stylesheet" href="[^"]+"/g) || []).map(s => s.slice(29, -1).split('?')[0]);
  ok(hojas.indexOf('../../css/afianza.css') > hojas.indexOf('css/d09-funciones-archivo.css') && hojas.indexOf('css/d09-funciones-archivo.css') >= 0, 'y su hoja de estilos, después de la de la misión', hojas);
  ok(/const DD_LLAVE_AFIANZA='afianza_d09_v1';/.test(propio) && /const DD_PUNTOS_AFIANZA=2;/.test(propio) && /MetasAfianza\.montarSeccion\(el,window\.AFIANZA_D09,window\.AFIANZA_D09_META,\{/.test(propio) && /seccion:'s-afianza'/.test(propio) && /Esta sección no cargó\./.test(propio) && /MetasAfianza\.resumenPorTema\(window\.AFIANZA_D09,DD_LLAVE_AFIANZA\)/.test(propio),
    'el guion propio la monta con su llave (afianza_d09_v1) y dos puntos por actividad, suma su resumen por tema al panel del 100 %, y si no carga lo dice');
  /* La carpeta de dibujos: solo .svg, los que piden los datos están, no
     sobra ni falta ninguno, nada viene de fuera y el retrato es el de D01. */
  const pedidos = [];
  AF.acts.forEach(act => {
    const it = act.items || {};
    if (typeof it.imagen === 'string') pedidos.push(it.imagen);
    (Array.isArray(it.pares) ? it.pares : []).forEach(p => { if (p && p.ia) pedidos.push(p.ia); });
    (Array.isArray(it.imagenes_izquierda) ? it.imagenes_izquierda : []).forEach(r => pedidos.push(r));
    if (it.escena && it.escena.imagen) pedidos.push(it.escena.imagen);
  });
  if ((AF.meta.personaje || {}).retrato) pedidos.push(AF.meta.personaje.retrato);
  const nombres = [...new Set(pedidos.map(r => String(r).replace(/^img\//, '')))].sort();
  const malImg = nombres.filter(n => !a.svg[n]).map(n => n + ': lo piden los datos y no está')
    .concat(Object.keys(a.svg).filter(n => !nombres.includes(n)).map(n => n + ': está en la carpeta y ningún dato lo pide'),
      a.otrosEnImg.map(n => n + ': en img/ solo van dibujos .svg'),
      Object.keys(a.svg).filter(n => /<script|<image|href=|url\(/i.test(a.svg[n])).map(n => n + ': trae un guion, una imagen o un enlace'),
      a.svg['d09-marta.svg'] && a.svg['d09-marta.svg'] === a.retratoD01 ? [] : ['d09-marta.svg: no es copia exacta del retrato de D01']);
  ok(nombres.length === 16 && !malImg.length, 'la carpeta img/ trae los 16 dibujos que piden los datos, ni uno más, todos .svg propios y sin nada de fuera, y el retrato de Marta es el de D01', malImg.length ? malImg : nombres.length);
  /* Y las reglas de texto: «afianza» es una fuente más en las filas de
     arriba. Aquí solo se comprueba que de verdad se leyó algo. */
  ok(AF.acts.length === 16 && afianza.length >= 400 && frases.afianza.length >= 500 && Object.keys(a.svg).length === 16,
    'lo que se lee en sus 16 actividades y en sus dibujos pasó por las reglas de texto de la misión (las partes 2 a 6 y la 12), como una fuente más', frases.afianza.length);

  return filas;
}

/* ── leer lo de verdad ───────────────────────────────────────── */
function deVerdad() {
  const publicos = {};
  PUBLICOS.filter(existe).forEach(p => { publicos[p] = lee(p); });
  fs.readdirSync(path.join(RAIZ, 'js/data')).filter(f => f.endsWith('.js')).forEach(f => { publicos['js/data/' + f] = lee('js/data/' + f); });
  return {
    pagina: lee(PAGINA),
    contenido: lee(CARPETA + '/js/contenido.js'),
    propio: lee(PROPIO),
    motor: lee('js/motor-mision.js') + '\n' + lee('js/motor-misiones.js'),
    css: existe(HOJA_CSS) ? lee(HOJA_CSS) : '',
    /* «Afianza lo aprendido»: sus datos, sus dibujos, lo que haya en img/
       sin ser .svg, las piezas del motor que existen y el retrato de D01. */
    afianza: existe(AFIANZA) ? lee(AFIANZA) : '',
    svg: Object.fromEntries((existe(IMG) ? fs.readdirSync(path.join(RAIZ, IMG)) : []).filter(f => /\.svg$/.test(f)).map(f => [f, lee(IMG + '/' + f)])),
    otrosEnImg: (existe(IMG) ? fs.readdirSync(path.join(RAIZ, IMG)) : []).filter(f => !/\.svg$/.test(f)),
    piezasAfianza: fs.readdirSync(path.join(RAIZ, 'js/afianza')),
    retratoD01: existe(RETRATO_D01) ? lee(RETRATO_D01) : '',
    /* La regla de «archivo» viaja con lo leído para que el ensayo pueda
       romperla a ella también, y no solo al texto. */
    palabraArchivo: PALABRA_ARCHIVO,
    /* La ficha se arma aparte. Si todavía no está, la sonda no revienta: sale
       roja en las filas de la ficha, que es lo que hay que ver. */
    ficha: existe(FICHA) ? lee(FICHA) : '',
    catalogo: lee('js/data/misiones.js'),
    maestro: lee(CATALOGO_MAESTRO),
    leeme: lee(LEEME),
    publicos,
    hayPdf: existe(PDF),
    hayQr: existe(QR)
  };
}

/* ── el ensayo: cada regla, rota a propósito ─────────────────── */
function copia(a) {
  const c = Object.assign({}, a);
  c.publicos = Object.assign({}, a.publicos);
  c.svg = Object.assign({}, a.svg);
  c.otrosEnImg = a.otrosEnImg.slice();
  c.piezasAfianza = a.piezasAfianza.slice();
  return c;
}
/* Cambia un trozo y avisa si el trozo no estaba: un ensayo que no rompe nada
   sale «verde» y parece que la regla no vigila, cuando lo que falló fue el
   ensayo. */
function cambia(txt, de, a) {
  if (typeof de === 'string' ? !txt.includes(de) : !de.test(txt)) throw new Error('el ensayo no encontró qué romper: ' + de);
  return txt.replace(de, a);
}
const H2_TRECE = '<h2>🔤 Las trece funciones, de la a) a la m)</h2>';
const H2_PRACTICA = '<h2 style="margin-top:0;">✍️ 14. Póngase a prueba</h2>';
const dice = frase => a => { a.pagina = cambia(a.pagina, H2_TRECE, H2_TRECE + '<p>' + frase + '</p>'); };
/* En la ficha, la frase se mete en la teoría: antes de la práctica. */
const diceFicha = frase => a => { a.ficha = cambia(a.ficha, H2_PRACTICA, '<p>' + frase + '</p>' + H2_PRACTICA); };
const TARJETA = "{w:'La fuente',a:'";
const diceDato = frase => a => { a.contenido = cambia(a.contenido, TARJETA, TARJETA + frase + ' '); };
const MC_AQUIEN = "k:'mc-a-quien',tema:'quien',norma:'Reglamento, art. 65'";
const CP_SISTEMA = "k:'cp-sistema',tema:'arch',norma:'Reglamento, art. 65, inciso j)'";
const TF_64 = "k:'tf-64-comunes',tema:'quien',norma:'Reglamento, art. 64'";
const LAB_LIBROS = "],norma:'Reglamento, art. 65, inciso k)'},\n    {k:'lab-lista-libros'";
const FICHA_SI = true;
/* En «Afianza lo aprendido», la frase se mete en el cierre de la memoria. */
const CIERRE_MEMORIA = '"cierre":"Marta separa las tarjetas: orientar, mantener y fomentar, dar, procurar, coordinar y participar."';
const diceAfianza = frase => a => { a.afianza = cambia(a.afianza, CIERRE_MEMORIA, '"cierre":"Marta separa las tarjetas. ' + frase + '"'); };
const BOTON_AFIANZA = /  <button class="nav-t"[^\n]*data-s="s-afianza"[^\n]*\n/;

const ENSAYOS = [
  /* 1 */
  ['la misión entra al catálogo del alumno', /no está en el catálogo del alumno/, a => { a.catalogo = cambia(a.catalogo, 'const MISSIONS = [', "const MISSIONS = [\n  { id: 9999, title: 'Funciones del director', url: '" + PAGINA + "' },"); }],
  ['una ruta la toma como etapa', /ni en ninguna otra ruta/, a => { a.catalogo = cambia(a.catalogo, /const RUTAS = (\{|\[)/, m => m + (m.endsWith('{') ? " directiva: { nombre: 'Directiva' }," : " { id: 'directiva' },")); }],
  ['la portada la enlaza a la vista del alumno', /que abre el alumno o la familia/, a => { a.publicos['index.html'] += '<a href="' + PAGINA + '">D09</a>'; }],
  ['el índice público de fichas lista su ficha', /que abre el alumno o la familia/, a => { a.publicos['fichas/index.html'] += '<a href="ficha-' + SLUG + '.html">D09</a>'; }],
  ['el service worker la guarda para todos', /que abre el alumno o la familia/, a => { a.publicos['sw.js'] += "\n// '" + PAGINA + "'"; }],
  ['la misión se cuelga dos veces', /solo desde ella/, a => { a.maestro = cambia(a.maestro, "url: 'misiones/directiva-d03-estatuto/d03-estatuto.html'", "url: '" + PAGINA + "'"); }],
  ['en el área se le quita el «D09»', /título entero/, a => { a.maestro = cambia(a.maestro, "t: '" + TITULO_AREA + "'", "t: '" + TITULO + "'"); }],
  ['la misión deja de ir después de D03', /después de D01, de D08/, a => { a.maestro = cambia(a.maestro, "{ t: 'D03 · El Estatuto del Docente visto desde la dirección'", "{ t: 'D99 · El Estatuto del Docente visto desde la dirección'"); }],
  ['la página pierde el candado', /lleva el candado, el primero/, a => { a.pagina = cambia(a.pagina, /<script src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }],
  ['la página se deja listar por los buscadores', /no la listen$/, a => { a.pagina = cambia(a.pagina, '<meta name="robots" content="noindex">', ''); }],
  ['la página carga el registro de avance del alumno', /no carga el registro/, a => { a.pagina = cambia(a.pagina, '</body>', '<script src="../../js/metas-registro.js"></script></body>'); }],
  ['la página pide una letra a Google Fonts', /ningún CSS ni ninguna letra de fuera/, a => { a.pagina = cambia(a.pagina, '</head>', '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter"></head>'); }],
  ['la página bloquea el zoom', /no le quita el zoom/, a => { a.pagina = cambia(a.pagina, 'content="width=device-width, initial-scale=1.0"', 'content="width=device-width, initial-scale=1.0, user-scalable=no"'); }],
  /* 2 */
  ['el Reglamento deja de estar entre las fuentes', /está en _dev\/leyes/, a => { a.hayPdf = false; }],
  ['el README de las fuentes no dice cómo se lee para esta misión', /el README de las fuentes nombra/, a => { a.leeme = a.leeme.split('misión D09').join('misión nueva'); }],
  ['la pantalla le cambia el número al acuerdo', /presenta la fuente entera/, a => { a.pagina = cambia(a.pagina, 'como Acuerdo Ejecutivo No. 1361-SE-2014.', 'como Acuerdo Ejecutivo No. 1316-SE-2014.'); }],
  ['Recursos deja de decir que la fuente es una sola', /dice que es la única/, a => { a.pagina = cambia(a.pagina, 'sale de <strong>una sola fuente</strong>', 'sale de <strong>varias fuentes</strong>'); }],
  ['Recursos manda el artículo 65 a la columna izquierda', /columna derecha \(/, a => { a.pagina = cambia(a.pagina, 'Reglamento, art. 65, pág. 8, columna derecha:', 'Reglamento, art. 65, pág. 8, columna izquierda:'); }],
  ['la pantalla cita el acuerdo de la misión D08', /no se cita ningún otro acuerdo/, dice('Véase el Acuerdo Ejecutivo No. 1370-SE-2014.')],
  ['un dato nombra el Reglamento de la Gestión de la Educación', /no se cita ningún otro acuerdo/, diceDato('Lo desarrolla el Reglamento de la Gestión de la Educación.')],
  ['una pregunta del examen vuelve a llevar su página', /dice «Reglamento», su artículo y su inciso, sin página/, a => { a.contenido = cambia(a.contenido, MC_AQUIEN, "k:'mc-a-quien',tema:'quien',norma:'Reglamento, art. 65, pág. 8'"); }],
  ['una pregunta calla que cita el Reglamento', /dice «Reglamento», su artículo y su inciso, sin página/, a => { a.contenido = cambia(a.contenido, MC_AQUIEN, "k:'mc-a-quien',tema:'quien',norma:'art. 65'"); }],
  ['una pregunta le da el artículo 65 a otra norma', /dice «Reglamento», su artículo y su inciso, sin página/, a => { a.contenido = cambia(a.contenido, MC_AQUIEN, "k:'mc-a-quien',tema:'quien',norma:'Ley, art. 65'"); }],
  ['una pregunta cita un inciso n) que el artículo 65 no tiene', /dice «Reglamento», su artículo y su inciso, sin página/, a => { a.contenido = cambia(a.contenido, CP_SISTEMA, "k:'cp-sistema',tema:'arch',norma:'Reglamento, art. 65, inciso n)'"); }],
  ['una pregunta cita un inciso i) del artículo 64, que llega a la h)', /dice «Reglamento», su artículo y su inciso, sin página/, a => { a.contenido = cambia(a.contenido, TF_64, "k:'tf-64-comunes',tema:'quien',norma:'Reglamento, art. 64, inciso i)'"); }],
  ['un caso del laboratorio cita un artículo que no se leyó', /dice «Reglamento», su artículo y su inciso, sin página/, a => { a.contenido = cambia(a.contenido, LAB_LIBROS, "],norma:'Reglamento, art. 67'},\n    {k:'lab-lista-libros'"); }],
  ['una cita juntada de un caso lleva un artículo que no se leyó', /dice «Reglamento», su artículo y su inciso, sin página/, a => { a.contenido = cambia(a.contenido, LAB_LIBROS, "],norma:'Reglamento, art. 65, inciso k), y art. 67'},\n    {k:'lab-lista-libros'"); }],
  ['un dato le pone un inciso al artículo 71, que no tiene', /ningún dato cita un artículo/, a => { a.contenido = cambia(a.contenido, '<em>Reglamento, art. 71.</em>', '<em>Reglamento, art. 71, inciso c).</em>'); }],
  ['un dato nombra un artículo que no se leyó en la imagen', /ningún dato cita un artículo/, diceDato('Véase también el artículo 67.')],
  ['la pantalla cita un inciso n) que el artículo 65 no tiene', /^ni la pantalla$/, dice('Las funciones están en el Reglamento, art. 65, inciso n).')],
  ['la pantalla nombra un artículo que no se leyó en la imagen', /^ni la pantalla$/, dice('Véase también el artículo 68.')],
  ['la pantalla cita un inciso que ningún artículo tiene', /^ni la pantalla$/, dice('Es el inciso n) del artículo 65.')],
  ['«Cuánto mide» vuelve a decir de qué pie a qué pie va el impreso', /Aprende, con su tarjeta «La fuente», no nombra ningún pie/, a => { a.pagina = cambia(a.pagina, 'El PDF que guarda la plataforma tiene 9 páginas.</div>', 'El PDF que guarda la plataforma tiene 9 páginas; el pie impreso va de A. 174 a A. 182.</div>'); }],
  ['el párrafo del artículo 76 vuelve a nombrar el pie de la última hoja', /Aprende, con su tarjeta «La fuente», no nombra ningún pie/, a => { a.pagina = cambia(a.pagina, 'Las firmas están en la última hoja.', 'Las firmas están en la última hoja, la del pie A. 182.'); }],
  ['la pantalla le pone al artículo 65 un pie que no es', /el pie impreso que se nombra/, dice('El artículo 65 lleva el pie A. 191.')],
  ['una tarjeta de Aprende pierde su fuente', /termina con «Reglamento», su artículo y su inciso/, a => { a.pagina = cambia(a.pagina, '<p class="fuente-guia">📜 Reglamento, art. 65, inciso j).</p>', ''); }],
  ['una tarjeta de Aprende calla que cita el Reglamento', /termina con «Reglamento», su artículo y su inciso/, a => { a.pagina = cambia(a.pagina, '<p class="fuente-guia">📜 Reglamento, art. 65, inciso j).</p>', '<p class="fuente-guia">📜 art. 65, inciso j).</p>'); }],
  ['una tarjeta de Aprende cita un inciso que el artículo 64 no tiene', /termina con «Reglamento», su artículo y su inciso/, a => { a.pagina = cambia(a.pagina, '<p class="fuente-guia">📜 Reglamento, art. 65, inciso j).</p>', '<p class="fuente-guia">📜 Reglamento, art. 64, inciso j).</p>'); }],
  ['Recursos ofrece el PDF de la carpeta de fuentes', /no se publica/, a => { a.pagina = cambia(a.pagina, 'id="docente-pendientes">', 'id="docente-pendientes"><li><a href="../../' + PDF + '">Descargar</a></li>'); }],
  ['la ficha cita un artículo que no se leyó', /^ni la ficha$/, diceFicha('Lo dice el Reglamento, art. 67.'), FICHA_SI],
  /* 3 */
  ['el inciso d) se corrige a «de acuerdo»', /los trece incisos del artículo 65 van copiados/, a => { a.pagina = cambia(a.pagina, '<li>«Distribuir el recurso humano en función docente de acuerdos a las', '<li>«Distribuir el recurso humano en función docente de acuerdo a las'); }],
  ['al inciso d) se le quita la «a» que sobra', /los trece incisos del artículo 65 van copiados/, a => { a.pagina = cambia(a.pagina, 'del centro educativo a y centros educativos en redes;»</li>', 'del centro educativo y centros educativos en redes;»</li>'); }],
  ['el inciso b) se cambia a «Proyecto Educativo de Centro»', /los trece incisos del artículo 65 van copiados/, a => { a.pagina = cambia(a.pagina, '<li>«Elaborar el Plan Educativo de Centro', '<li>«Elaborar el Proyecto Educativo de Centro'); }],
  ['al inciso j) se le añade «oportunamente»', /los trece incisos del artículo 65 van copiados/, a => { a.pagina = cambia(a.pagina, '<li>«Alimentar la información electrónica del centro de conformidad', '<li>«Alimentar oportunamente la información electrónica del centro de conformidad'); }],
  ['la lista pierde un inciso', /los trece incisos del artículo 65 van copiados/, a => { a.pagina = cambia(a.pagina, /<li>«Procurar la proyección social[^<]*<\/li>\s*/, ''); }],
  ['el párrafo de entrada del artículo 65 pasa a decir «el director»', /el párrafo con que empieza el artículo 65/, a => { a.pagina = cambia(a.pagina, '«Artículo 65. El personal en función de Dirección Docente, tendrá', '«Artículo 65. El director del centro educativo tendrá'); }],
  ['un inciso del artículo 64 se resume', /los ocho incisos del artículo 64/, a => { a.pagina = cambia(a.pagina, '<li>«Enseñar con toda dedicación la letra, música y significación patriótica del Himno Nacional;»</li>', '<li>«Enseñar el Himno Nacional;»</li>'); }],
  ['al artículo 71 se le quita el régimen salarial', /los artículos 70 y 71, enteros/, a => { a.pagina = cambia(a.pagina, 'y el régimen salarial se establecerá en el Manual', 'se establecerá en el Manual'); }],
  ['la pantalla afirma que «Plan» y «Proyecto» son lo mismo', /no afirma que sean lo mismo/, a => { a.pagina = cambia(a.pagina, 'El Reglamento no dice si son lo mismo, y esta misión tampoco lo afirma.', 'Son lo mismo.'); }],
  ['la pantalla deja de avisar las erratas del inciso d)', /el inciso d\) trae «de acuerdos»/, a => { a.pagina = cambia(a.pagina, 'Dice «acuerdos», con «s», y le sobra una «a» antes de «y centros».', ''); }],
  ['la pantalla afirma el inciso d) con la errata arreglada', /nadie afirma una errata arreglada/, dice('El inciso d) pide distribuir de acuerdo a las necesidades del centro.')],
  ['un dato escribe «perfeccionamiento del recurso humano»', /nadie afirma una errata arreglada/, diceDato('El inciso c) habla del perfeccionamiento del recurso humano.')],
  ['una cita entre comillas le cambia el final al inciso k)', /sigue como el impreso$/, dice('El inciso k) dice: «Llevar los libros de registro y archivar la documentación oficial».')],
  ['un dato cita el inciso l) con un plazo que no trae', /sigue como el impreso$/, diceDato('El inciso l) dice «Mantener actualizado el inventario cada año».')],
  ['la tabla de los incisos le cambia el verbo al j)', /cada uno con el verbo con que empieza/, a => { a.pagina = cambia(a.pagina, '<td>Alimentar</td>', '<td>Actualizar</td>'); }],
  ['una pareja «Inciso a)» cita el inciso b)', /cada pareja «Inciso x\)»/, a => { a.contenido = cambia(a.contenido, "k:'pr-inciso-a',tema:'gest',norma:'Reglamento, art. 65, inciso a)'", "k:'pr-inciso-a',tema:'gest',norma:'Reglamento, art. 65, inciso b)'"); }],
  ['una pareja «Inciso a)» se describe con las palabras del inciso k)', /cada pareja «Inciso x\)»/, a => { a.contenido = cambia(a.contenido, "{term:'Inciso a)',def:'Desarrollar la gestión del centro educativo'", "{term:'Inciso a)',def:'Llevar los libros de registro'"); }],
  ['la ficha corrige «de acuerdos»', /la ficha copia los trece incisos igual/, a => { a.ficha = a.ficha.split('de acuerdos a las necesidades').join('de acuerdo a las necesidades'); }, FICHA_SI],
  ['la teoría de la ficha escribe «perfeccionamiento del recurso humano»', /ni la teoría de la ficha arregla una errata/, diceFicha('Hay que estimular el perfeccionamiento del recurso humano.'), FICHA_SI],
  ['la ficha cita el inciso k) con otro final', /las citas entre comillas de la ficha/, diceFicha('Dice: «Llevar los libros de registro y archivar la documentación oficial».'), FICHA_SI],
  /* 4 */
  ['la pantalla dice que «el director» organiza las jornadas', /ninguna frase de la pantalla, de los datos ni del guion habla de «el director»/, dice('El director organiza las jornadas laborales del centro.')],
  ['la pantalla le da una función a «la directora»', /ninguna frase de la pantalla, de los datos ni del guion habla de «el director»/, dice('A la directora le toca alimentar la información electrónica.')],
  ['un dato dice que «el director» lleva los libros', /ninguna frase de la pantalla, de los datos ni del guion habla de «el director»/, diceDato('El director lleva los libros de registro.')],
  ['el guion dice que eso le toca al director', /ninguna frase de la pantalla, de los datos ni del guion habla de «el director»/, a => { a.propio = cambia(a.propio, "'Así se aplica la norma. '+op.porque", "'Así se aplica la norma. Eso le toca al director. '+op.porque"); }],
  ['la sección Aprende deja de decir que el artículo no escribe «el director»', /lo dice con todas las letras/, a => { a.pagina = cambia(a.pagina, '<strong>Dice «El personal en función de Dirección Docente». No dice «el director».</strong>', '<strong>Le habla a quien dirige.</strong>'); }],
  ['«Lo que este artículo no dice» pierde su primer renglón', /lo repite en «Lo que este artículo no dice»/, a => { a.pagina = cambia(a.pagina, '<li><strong>No escribe «el director».</strong> Escribe «El personal en función de Dirección Docente».</li>', ''); }],
  ['el laboratorio deja de avisarlo', /lo avisa antes del primer caso/, a => { a.contenido = cambia(a.contenido, 'no escribe «el director»: le habla a «El personal en función de Dirección Docente»', 'le habla a quien dirige'); }],
  ['el examen da por buena «Al director del centro educativo»', /«el director» es una de las respuestas equivocadas/, a => { a.contenido = cambia(a.contenido, "'d) A la autoridad inmediata superior'],a:1,k:'mc-a-quien'", "'d) A la autoridad inmediata superior'],a:0,k:'mc-a-quien'"); }],
  ['la teoría de la ficha dice que «el director» elabora el plan', /ni la teoría de la ficha habla de «el director»/, diceFicha('El director elabora el Plan Educativo de Centro.'), FICHA_SI],
  ['la ficha pierde su aviso', /y la ficha también, con su aviso/, a => { a.ficha = cambia(a.ficha, 'No dice «el director».', 'Le habla a quien dirige.'); }, FICHA_SI],
  /* 5 */
  ['la pantalla llama al sistema con la sigla de una plataforma', /no se llama con la sigla/, dice('La información electrónica se alimenta en el SACE.')],
  ['un dato escribe esa sigla', /no se llama con la sigla/, diceDato('Eso se hace en el SACE.')],
  ['la ficha escribe esa sigla', /no se llama con la sigla/, diceFicha('La información se sube al SACE.'), FICHA_SI],
  ['la pantalla deja de llamarlo «Sistema Nacional de Información Educativa»', /se llama como lo llama el impreso/, a => { a.pagina = a.pagina.split(SISTEMA).join('sistema de información'); }],
  ['la pantalla deja de avisar que el inciso no escribe ninguna sigla', /se llama como lo llama el impreso/, a => { a.pagina = cambia(a.pagina, '<strong>El inciso no escribe la sigla de ninguna plataforma.</strong>', '<strong>El inciso nombra un sistema.</strong>'); }],
  ['la pantalla afirma el libro de matrícula y el libro de actas', /ninguna frase afirma un libro con su nombre/, dice('Quien dirige lleva el libro de matrícula y el libro de actas.')],
  ['un dato afirma el libro de actas', /ninguna frase afirma un libro con su nombre/, diceDato('Entre ellos está el libro de actas.')],
  ['un dato afirma el calendario administrativo', /ninguna frase afirma un libro con su nombre/, diceDato('También se lleva el calendario administrativo.')],
  ['el guion afirma la asistencia del personal', /ninguna frase afirma un libro con su nombre/, a => { a.propio = cambia(a.propio, "'Así se aplica la norma. '+op.porque", "'Así se aplica la norma. Se anota en la asistencia del personal. '+op.porque"); }],
  ['una pregunta del examen se acierta con «El libro de matrícula»', /ninguna pregunta se acierta con el nombre de un libro/, a => { a.contenido = cambia(a.contenido, "'c) Los libros de registro','d) Los libros de la biblioteca'],a:2,k:'mc-libros-registro'", "'c) El libro de matrícula','d) Los libros de la biblioteca'],a:2,k:'mc-libros-registro'"); }],
  ['la tarjeta del inciso k) deja de decir que no trae la lista', /la tarjeta del inciso k\) lo copia entero/, a => { a.pagina = cambia(a.pagina, '<li>No trae la <strong>lista</strong> de los libros: no los enumera uno por uno.</li>', ''); }],
  ['la tarjeta del inciso k) inventa un plazo para guardar los papeles', /la tarjeta del inciso k\) lo copia entero/, a => { a.pagina = cambia(a.pagina, '<li>No fija <strong>por cuántos años</strong> se guardan.</li>', '<li>Se guardan por cinco años.</li>'); }],
  ['la pantalla habla del archivo escolar como si fuera del artículo', /la palabra «archivo» solo va entre comillas/, dice('Quien dirige organiza el archivo escolar del centro.')],
  ['un dato dice que el inciso k) manda llevar el archivo', /la palabra «archivo» solo va entre comillas/, diceDato('El inciso k) manda llevar el archivo.')],
  ['la tabla de la documentación pierde la fila del inventario', /lo que el impreso dice y lo que no dice/, a => { a.pagina = cambia(a.pagina, /<tr><td><strong>Bienes<\/strong><br>inciso l\)<\/td>[\s\S]*?<\/tr>/, ''); }],
  ['una pregunta de la documentación cita un inciso de gestión', /citan los incisos j\), k\) o l\)/, a => { a.contenido = cambia(a.contenido, CP_SISTEMA, "k:'cp-sistema',tema:'arch',norma:'Reglamento, art. 65, inciso b)'"); }],
  ['la teoría de la ficha afirma un libro de asistencia', /ni la teoría de la ficha afirma un libro/, diceFicha('Se lleva el libro de asistencia de cada jornada.'), FICHA_SI],
  ['la teoría de la ficha habla del archivo', /la teoría de la ficha tampoco usa «archivo»/, diceFicha('El archivo se ordena por año.'), FICHA_SI],
  /* 6 */
  ['la pantalla inventa una lista de competencias', /toda frase que dice «competencias»/, dice('Las competencias de quien dirige son liderazgo, comunicación y gestión.')],
  ['un dato afirma que hay cinco competencias', /toda frase que dice «competencias»/, diceDato('Quien dirige tiene cinco competencias.')],
  ['la pantalla inventa un requisito del perfil', /toda frase que habla del perfil/, dice('El perfil de quien dirige exige diez años de servicio.')],
  ['la pantalla deja de decir que el reglamento no imprime un perfil', /el reglamento no imprime un perfil de competencias, el Manual/, a => { a.pagina = cambia(a.pagina, '<strong>Este reglamento no imprime un perfil de competencias de quien dirige.</strong>', '<strong>El artículo 71 habla de cada puesto.</strong>'); }],
  ['el artículo 64 se enseña como si fuera solo de la dirección', /se enseñan como comunes a los tres/, a => { a.pagina = cambia(a.pagina, '<strong>No es solo de la dirección:</strong> le habla a tres a la vez.', 'Es de la dirección.'); }],
  ['la tabla «frente a frente» dice que el 64 le habla solo a la Dirección Docente', /dice a quién le habla cada uno/, a => { a.pagina = cambia(a.pagina, '<td>Al personal en función docente, dirección docente, y orientación pedagógica</td>', '<td>Al personal en función de Dirección Docente</td>'); }],
  ['un juego manda el Himno Nacional al artículo 65', /cada función está en la columna de su artículo/, a => { a.contenido = cambia(a.contenido, "{w:'Enseñar el Himno Nacional',t:'a64'}", "{w:'Enseñar el Himno Nacional',t:'a65'}"); }],
  ['un juego manda el inventario al artículo 64', /cada función está en la columna de su artículo/, a => { a.contenido = cambia(a.contenido, "{w:'Mantener actualizado el inventario',t:'a65'}", "{w:'Mantener actualizado el inventario',t:'a64'}"); }],
  ['una pregunta del artículo 64 se cuenta en el tema de la documentación', /no se cuentan entre las de gestión/, a => { a.contenido = cambia(a.contenido, TF_64, "k:'tf-64-comunes',tema:'arch',norma:'Reglamento, art. 64'"); }],
  ['la teoría de la ficha afirma competencias', /la teoría de la ficha tampoco afirma competencias/, diceFicha('Quien dirige tiene cinco competencias.'), FICHA_SI],
  ['la teoría de la ficha inventa un requisito del perfil', /la teoría de la ficha tampoco afirma un perfil/, diceFicha('El perfil exige diez años de servicio.'), FICHA_SI],
  /* 7 */
  ['el laboratorio deja de decir que su centro es inventado', /Río de Letras es inventado/, a => { a.pagina = cambia(a.pagina, '<strong>Ese centro es inventado:</strong>', '<strong>Ese centro queda cerca:</strong>'); }],
  ['se nombra un centro que podría ser real', /ningún otro centro/, diceDato('Así se hace en la Escuela Francisco Morazán.')],
  ['la ficha deja de decir que el centro es inventado', /la ficha, si nombra el centro/, a => { a.ficha = cambia(a.ficha, 'son inventados', 'son de aquí'); }, FICHA_SI],
  /* 8 */
  ['el diagnóstico pierde una pregunta', /son 40 preguntas/, a => { a.contenido = cambia(a.contenido, /\n  \{k:'dg-a-02'[^\n]*\n/, '\n'); }],
  ['una pregunta del diagnóstico pasa a otro tema sin cambiar su clave', /la letra de la clave es la de su tema/, a => { a.contenido = cambia(a.contenido, "{k:'dg-a-02',tema:'quien'", "{k:'dg-a-02',tema:'gest'"); }],
  ['el diagnóstico copia una pregunta del examen', /ninguna es una pregunta del examen/, a => { a.contenido = cambia(a.contenido, "q:'¿Con qué palabras empieza el artículo 65?'", "q:'¿Cuántas funciones enumera el artículo 65?'"); }],
  ['el diagnóstico pone todas las correctas en la primera opción', /ninguna letra pasa del 40 %/, a => { a.contenido = a.contenido.replace(/(k:'dg-[abcd]-\d\d',tema:'\w+',tipo:'sel',q:'[^']*',o:\[[^\]]*\],a:)\d/g, '$10'); }],
  ['un tema manda a una tarjeta de Aprende que no existe', /una tarjeta de Aprende que existe/, a => { a.contenido = cambia(a.contenido, "seccion:'Guía (Aprende): Gestión y plan: incisos a) y b)'", "seccion:'Guía (Aprende): La gestión'"); }],
  ['un tema cita un inciso que el artículo 65 no tiene', /una tarjeta de Aprende que existe/, a => { a.contenido = cambia(a.contenido, "normas:'Reglamento, art. 65, incisos j), k) y l)'", "normas:'Reglamento, art. 65, incisos j), k) y n)'"); }],
  ['el diagnóstico nombra un listón de 75', /no nombra un listón/, a => { a.propio = cambia(a.propio, "'La meta aquí es 100. Le faltan '", "'Pasa el 75 que se pide. La meta aquí es 100. Le faltan '"); }],
  /* 9 */
  ['un caso del laboratorio se queda con dos decisiones correctas', /una sola decisión correcta/, a => { a.contenido = cambia(a.contenido, /(k:'lab-libros'[\s\S]*?),ok:false/, '$1,ok:true'); }],
  ['el laboratorio pregunta otra cosa que «¿Qué hace usted?»', /una sola decisión correcta/, a => { a.contenido = cambia(a.contenido, "pregunta:'¿Qué hace usted?'", "pregunta:'¿Qué dice la norma?'"); }],
  ['la decisión correcta va siempre primero', /no está siempre en el mismo sitio/, a => { a.contenido = a.contenido.replace(/opciones:\[([\s\S]*?)\],norma:/g, (m, dentro) => { const ops = dentro.match(/\{t:'(?:[^'\\]|\\.)*',ok:(?:true|false),porque:'(?:[^'\\]|\\.)*'\}/g) || []; const buena = ops.filter(o => /,ok:true,/.test(o)), malas = ops.filter(o => /,ok:false,/.test(o)); return 'opciones:[' + buena.concat(malas).join(',') + '],norma:'; }); }],
  ['un caso se queda sin el inciso que lo resuelve', /cada caso cita el inciso del artículo 65/, a => { a.contenido = cambia(a.contenido, LAB_LIBROS, "],norma:'Reglamento, art. 65'},\n    {k:'lab-lista-libros'"); }],
  ['la razón de un caso nombra otro inciso', /es el mismo que cita el caso/, a => { a.contenido = cambia(a.contenido, "porque:'Es el inciso k): «Llevar los libros de registro", "porque:'Es el inciso j): «Llevar los libros de registro"); }],
  ['un inciso se queda sin su caso', /los trece incisos tienen su caso/, a => { a.contenido = cambia(a.contenido, /(k:'lab-proyeccion'[\s\S]*?norma:'Reglamento, art\. 65, inciso )h\)/, '$1g)'); }],
  ['la razón de un caso cita el inciso k) con palabras que no trae', /lo que cita entre comillas son las palabras del impreso/, a => { a.contenido = cambia(a.contenido, "porque:'Es el inciso k): «Llevar los libros de registro y demás documentación oficial del establecimiento y responsabilizarse por su uso».", "porque:'Es el inciso k): «Llevar los libros de registro y guardarlos bajo llave»."); }],
  ['el laboratorio vuelve a hablar de lo que «debe» hacerse', /no con lo que «debe»/, a => { a.propio = cambia(a.propio, "'Eso no sale del artículo 65. '+op.porque", "'Debe hacerse otra cosa. '+op.porque"); }],
  ['el laboratorio se llama distinto en los datos y en la pestaña', /se llama como el laboratorio/, a => { a.contenido = cambia(a.contenido, "titulo:'Aplique el artículo 65 en su centro'", "titulo:'Aplique el acuerdo en su centro'"); }],
  /* 10 */
  ['una pregunta del examen manda a una tarjeta que no existe', /esa tarjeta existe en Aprende/, a => { a.contenido = cambia(a.contenido, MC_AQUIEN + ",estudia:'Guía (Aprende): A quién le da las funciones el artículo 65'", MC_AQUIEN + ",estudia:'Guía (Aprende): A quién le habla'"); }],
  ['una pregunta del examen se queda sin tema', /esa tarjeta existe en Aprende/, a => { a.contenido = cambia(a.contenido, "k:'mc-a-quien',tema:'quien'", "k:'mc-a-quien',tema:'otro'"); }],
  ['un banco del examen pierde una pregunta', /ocho bancos de diez/, a => { a.contenido = cambia(a.contenido, /\n  \{[^\n]*k:'mc-a-quien'[^\n]*\n/, '\n'); }],
  ['la pantalla deja de anunciar las 50 formas', /ocho bancos de diez/, a => { a.pagina = cambia(a.pagina, 'Hay <strong>50 formas</strong> distintas.', 'Hay varias formas.'); }],
  ['la prueba crítica se queda sin su banco de efectos', /sus seis bancos/, a => { a.contenido = cambia(a.contenido, /const critEffectBank=\[[\s\S]*?\n\];/, 'const critEffectBank=[];'); }],
  ['al calificar ya no se pinta qué falta', /se pinta el panel/, a => { a.propio = cambia(a.propio, "despues('gradeEval',ddPintaFalta);", ''); }],
  ['el panel calla el artículo de cada fallo', /el artículo de cada fallo/, a => { a.propio = cambia(a.propio, "'Lo dice: '+f.it.norma+'. Se estudia en: '", "'Se estudia en: '"); }],
  /* 11 */
  ['la página pierde la pestaña del laboratorio', /cada una con su pestaña/, a => { a.pagina = cambia(a.pagina, /data-s="s-lab"/, 'data-s="s-otra"'); }],
  ['«así está impreso» calla el «de acuerdos»', /junta las palabras que se copian tal cual/, a => { a.pagina = cambia(a.pagina, /(id="asi-esta-impreso"[\s\S]*?)«de acuerdos a las necesidades técnico pedagógico»/, '$1«las necesidades»'); }],
  ['«así está impreso» cita un inciso que el artículo 65 no tiene', /junta las palabras que se copian tal cual/, a => { a.pagina = cambia(a.pagina, 'con una «a» que sobra. Reglamento, art. 65, inciso d).', 'con una «a» que sobra. Reglamento, art. 65, inciso p).'); }],
  ['Recursos calla que el inciso b) imprime «Plan»', /Recursos anota los detalles del impreso/, a => { a.pagina = cambia(a.pagina, 'imprime «Plan Educativo de Centro», no «Proyecto».', 'habla del plan del centro.'); }],
  ['Recursos afirma que «Plan» y «Proyecto» son lo mismo', /Recursos anota los detalles del impreso/, a => { a.pagina = cambia(a.pagina, 'No se cambia ninguna de las dos, y la misión no dice si son lo mismo.', 'Son lo mismo.'); }],
  ['Recursos deja de anotar que falta el Manual de Clasificación de Puestos', /y las fuentes pendientes/, a => { a.pagina = cambia(a.pagina, /(id="docente-pendientes"[\s\S]*?)El Manual de Clasificación de Puestos y Salarios Docentes y Administrativos,/, '$1Un manual,'); }],
  ['Recursos deja de anotar que falta la lista concreta de los libros', /y las fuentes pendientes/, a => { a.pagina = cambia(a.pagina, /(id="docente-pendientes"[\s\S]*?)La lista concreta de los libros de registro/, '$1Otros papeles'); }],
  ['Recursos deja de anotar que no hay temario', /y las fuentes pendientes/, a => { a.pagina = cambia(a.pagina, /(id="docente-pendientes"[\s\S]*?)convocatoria y el temario del concurso de 2027/, '$1guía de estudio'); }],
  ['la tabla de remisiones dice que el Manual sí está entre las fuentes', /si está entre las fuentes/, a => { a.pagina = cambia(a.pagina, '<td>Manual de Clasificación de Puestos y Salarios Docentes y Administrativos</td><td>No: fuente pendiente</td>', '<td>Manual de Clasificación de Puestos y Salarios Docentes y Administrativos</td><td>Sí</td>'); }],
  ['la misión deja de enlazar su ficha', /enlaza su ficha desde Recursos/, a => { a.pagina = a.pagina.split('../../' + FICHA).join('#'); }],
  ['Recursos deja de enlazar D03', /otras cinco misiones del concurso/, a => { a.pagina = a.pagina.split('../directiva-d03-estatuto/d03-estatuto.html').join('#'); }],
  ['la pestaña Tareas pierde una tarea larga', /las dos tareas largas/, a => { a.pagina = cambia(a.pagina, 'id="tarea-mi-centro"', 'id="tarea-otra"'); }],
  /* 12 */
  ['se cuela un guion largo', /ni un guion largo/, diceDato('La fuente — el reglamento.')],
  ['una tarjeta tutea', /se le habla de usted/, dice('Aquí tienes las trece funciones.')],
  ['el guion deja de corregir una frase de tú del motor', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.propio = cambia(a.propio, "  ['Selecciona una respuesta.','Seleccione una respuesta.'],\n", ''); }],
  ['una corrección del guion vuelve a tutear', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.propio = cambia(a.propio, "'Seleccione una opción.'", "'Elige una opción.'"); }],
  ['el motor cambia una frase y la corrección queda sin efecto', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.motor = a.motor.split('Selecciona una respuesta.').join('Marca una respuesta.'); }],
  ['la hoja impresa se queda sin corregir', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.propio = cambia(a.propio, 'ddAUsted(String(html))', 'String(html)'); }],
  ['la pantalla lleva una marca de grado', /la pantalla no lleva una marca de grado/, dice('Misión para 9.º grado.')],
  ['la portada de la misión nombra un ciclo', /la pantalla no lleva una marca de grado/, a => { a.pagina = cambia(a.pagina, 'Concurso de Directiva Docente · D09</div>', 'Concurso de Directiva Docente · D09 · III Ciclo</div>'); }],
  ['la ficha tutea', /en la ficha también: de usted/, diceFicha('Aquí tienes la tabla de los incisos.'), FICHA_SI],
  ['la ficha lleva una marca de nivel', /^ni la hoja$/, diceFicha('Nivel: Educación Básica.'), FICHA_SI],
  /* 13 */
  ['la página y el contenido llaman distinto a la misión', /llaman igual a la misión/, a => { a.contenido = cambia(a.contenido, "titulo:'" + TITULO + "'", "titulo:'Funciones de la dirección'"); }],
  ['la ficha no está armada', /la ficha está armada/, a => { a.ficha = ''; }],
  ['el QR de la misión no existe', /el QR existe/, a => { a.hayQr = false; }, FICHA_SI],
  ['la ficha pierde el candado', /sin cuenta no se abre/, a => { a.ficha = cambia(a.ficha, /<script src="\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }, FICHA_SI],
  ['la ficha calla su fuente', /dice su fuente/, a => { a.ficha = cambia(a.ficha, /1361-SE-2014/g, 'de 2014'); }, FICHA_SI],
  ['la ficha calla que la lista de los libros queda pendiente', /lo que queda pendiente/, a => { a.ficha = cambia(a.ficha, /La lista concreta de los libros de registro/g, 'Otros papeles'); }, FICHA_SI],
  ['la ficha pierde su taller', /taller para escribir/, a => { a.ficha = cambia(a.ficha, /<div class="renglones">/g, '<div class="lineas">'); }, FICHA_SI],
  /* 14 */
  ['el contenido se queda con el sello viejo', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /js\/contenido\.js\?v=\d+/, 'js/contenido.js?v=1'); }],
  ['la misión se sella por encima del service worker', /llevan el mismo sello/, a => { a.pagina = a.pagina.replace(/(\.(?:js|css)\?v=)\d+/g, '$199999'); }],
  ['una pieza de Afianza se queda con otro sello', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /js\/afianza\/memoria\.js\?v=\d+/, 'js/afianza/memoria.js?v=1'); }],
  ['los datos de Afianza se quedan con otro sello', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /js\/afianza-datos\.js\?v=\d+/, 'js/afianza-datos.js?v=1'); }],
  ['la hoja de Afianza se queda con otro sello', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /css\/afianza\.css\?v=\d+/, 'css/afianza.css?v=1'); }],
  /* 15 · la sección en su sitio */
  ['la sección de Afianza se va detrás de Recursos', /s-afianza va entre Evaluación y Recursos/, a => { const i = a.pagina.indexOf('<div class="sec" id="s-afianza"'), j = a.pagina.indexOf('<!-- ===== RECURSOS ===== -->'), k = a.pagina.indexOf('<nav '); if (i < 0 || j < i || k < j) throw new Error('el ensayo no encontró qué romper: la sección'); a.pagina = a.pagina.slice(0, i) + a.pagina.slice(j, k) + a.pagina.slice(i, j) + a.pagina.slice(k); }],
  ['la sección de Afianza pierde su caja', /s-afianza va entre Evaluación y Recursos/, a => { a.pagina = cambia(a.pagina, '<div id="afianzaD09"></div>', ''); }],
  ['la sección de Afianza pierde el botón de la Constancia', /s-afianza va entre Evaluación y Recursos/, a => { const i = a.pagina.indexOf('<div id="afianzaD09"></div>'); a.pagina = a.pagina.slice(0, i) + cambia(a.pagina.slice(i), 'onclick="openDiploma()"', 'onclick="go(\'s-recursos\')"'); }],
  ['la sección deja de decir que el porqué lleva su inciso', /su artículo y su inciso si lo tiene$/, a => { a.pagina = cambia(a.pagina, 'su artículo y su inciso si lo tiene,', 'su artículo,'); }],
  ['la pestaña de Afianza se va delante de Evaluación', /justo después de «Evaluación» y antes de «Constancia»/, a => { const b = BOTON_AFIANZA.exec(a.pagina); a.pagina = cambia(a.pagina, b[0], '').replace(/(  <button class="nav-t"[^\n]*data-s="s-tareas"[^\n]*\n)/, b[0] + '$1'); }],
  ['la pestaña de Afianza se va detrás de la Constancia', /justo después de «Evaluación» y antes de «Constancia»/, a => { const b = BOTON_AFIANZA.exec(a.pagina); a.pagina = cambia(a.pagina, b[0], '').replace(/(  <button class="nav-t"[^\n]*data-s="s-recursos"[^\n]*\n)/, b[0] + '$1'); }],
  ['la misión pierde la pestaña de Afianza', /cada una con su pestaña/, a => { a.pagina = cambia(a.pagina, BOTON_AFIANZA, ''); }],
  ['la flecha de Evaluación se salta Afianza', /la flecha con que termina Evaluación lleva a ella/, a => { a.pagina = cambia(a.pagina, /onclick="go\('s-afianza'\)">\s*<span class="nsb-icon">/, t => t.replace("go('s-afianza')", 'openDiploma()')); }],
  ['el total de secciones se queda en catorce', /cuenta quince secciones/, a => { a.contenido = cambia(a.contenido, 'const TOTAL_SECTIONS=15;', 'const TOTAL_SECTIONS=14;'); }],
  ['el tope de puntos sube con la sección nueva', /cuenta quince secciones/, a => { a.contenido = cambia(a.contenido, 'const MXP=200;', 'const MXP=232;'); }],
  ['la página deja de cargar una pieza de Afianza', /las 16 piezas y los datos de la sección, en ese orden/, a => { a.pagina = cambia(a.pagina, /  <script src="\.\.\/\.\.\/js\/afianza\/crucigrama\.js\?v=\d+"><\/script>\n/, ''); }],
  ['los datos de Afianza se cargan después del guion propio', /las 16 piezas y los datos de la sección, en ese orden/, a => { const s = /  <script src="js\/afianza-datos\.js\?v=\d+"><\/script>\n/.exec(a.pagina); a.pagina = cambia(a.pagina, s[0], '').replace(/(  <script src="js\/d09-funciones-archivo-propio\.js\?v=\d+"><\/script>\n)/, '$1' + s[0]); }],
  ['una pieza que la página carga no existe en js/afianza/', /cada archivo existe/, a => { a.piezasAfianza = a.piezasAfianza.filter(f => f !== 'memoria.js'); }],
  ['la hoja de Afianza va antes que la de la misión', /su hoja de estilos, después de la de la misión/, a => { const l = /<link rel="stylesheet" href="\.\.\/\.\.\/css\/afianza\.css\?v=\d+">\n/.exec(a.pagina); a.pagina = cambia(a.pagina, l[0], '').replace('<link rel="stylesheet" href="css/d09-funciones-archivo.css', l[0] + '<link rel="stylesheet" href="css/d09-funciones-archivo.css'); }],
  ['el guion propio guarda Afianza en la llave de D03', /la monta con su llave/, a => { a.propio = cambia(a.propio, "'afianza_d09_v1'", "'afianza_d03_v1'"); }],
  ['el guion propio deja de decir que la sección no cargó', /la monta con su llave/, a => { a.propio = cambia(a.propio, 'Esta sección no cargó.', 'Algo falló.'); }],
  ['falta un dibujo que piden los datos', /la carpeta img\/ trae los 16 dibujos/, a => { delete a.svg['d09-a-himno.svg']; }],
  ['sobra un dibujo que nadie pide', /la carpeta img\/ trae los 16 dibujos/, a => { a.svg['d09-otro.svg'] = a.svg['d09-a-himno.svg']; }],
  ['en img/ se cuela una foto', /la carpeta img\/ trae los 16 dibujos/, a => { a.otrosEnImg.push('foto.png'); }],
  ['un dibujo trae una imagen de fuera', /la carpeta img\/ trae los 16 dibujos/, a => { a.svg['d09-mesa.svg'] = cambia(a.svg['d09-mesa.svg'], '</svg>', '<image href="https://example.com/x.png"/></svg>'); }],
  ['el retrato de Marta deja de ser el de D01', /la carpeta img\/ trae los 16 dibujos/, a => { a.svg['d09-marta.svg'] = cambia(a.svg['d09-marta.svg'], '</svg>', '<circle cx="4" cy="4" r="2"/></svg>'); }],
  ['los datos de Afianza no se dejan leer', /pasó por las reglas de texto de la misión/, a => { a.afianza = 'window.AFIANZA_D09 = [;'; }],
  /* 15 · las reglas de texto de la misión, sobre lo que se lee en Afianza */
  ['Afianza habla de «el director» fuera de comillas', /habla de «el director»: la palabra solo va entre comillas/, diceAfianza('El director lleva los libros de registro.')],
  ['Afianza llama «la directora» a Marta', /habla de «el director»: la palabra solo va entre comillas/, a => { a.afianza = cambia(a.afianza, '"presentacion":"Dirige el Centro Básico', '"presentacion":"Es la directora del Centro Básico'); }],
  ['un dibujo de Afianza escribe «Director»', /habla de «el director»: la palabra solo va entre comillas/, a => { a.svg['d09-puzzle-articulos.svg'] = cambia(a.svg['d09-puzzle-articulos.svg'], '>Dirección Docente</text>', '>Director</text>'); }],
  ['Afianza escribe la sigla de una plataforma', /no se llama con la sigla de ninguna plataforma/, diceAfianza('La información se alimenta en el SACE.')],
  ['Afianza afirma un libro con su nombre', /ninguna frase afirma un libro con su nombre/, diceAfianza('El inciso k) manda llevar el libro de matrícula.')],
  ['Afianza usa «archivo» fuera de comillas', /la palabra «archivo» solo va entre comillas/, diceAfianza('Marta ordena el archivo escolar.')],
  ['Afianza dice «archivos» fuera de comillas', /la palabra «archivo» solo va entre comillas/, diceAfianza('Marta ordena los archivos de la dirección.')],
  ['la pantalla dice «Archivo» con mayúscula, fuera de comillas', /la palabra «archivo» solo va entre comillas/, dice('Archivo escolar: lo que manda el inciso k).')],
  ['la regla vuelve a buscar la raíz y no la palabra', /esa regla mira «archivo» y «archivos» como palabra entera/, a => { a.palabraArchivo = /archiv/i; }],
  ['la regla deja de ver el plural', /esa regla mira «archivo» y «archivos» como palabra entera/, a => { a.palabraArchivo = /\barchivo\b/i; }],
  ['Afianza afirma las competencias de quien dirige', /toda frase que dice «competencias» es para decir que el reglamento no las imprime/, diceAfianza('Estas son las competencias de quien dirige.')],
  ['Afianza da un perfil sin el artículo 71', /toda frase que habla del perfil del puesto/, diceAfianza('El perfil de quien dirige pide cinco años de experiencia.')],
  ['Afianza le arregla una errata al impreso', /nadie afirma una errata arreglada/, diceAfianza('El inciso d) dice «de acuerdo a las necesidades».')],
  ['Afianza cambia una palabra de una cita del impreso', /sigue como el impreso/, diceAfianza('El inciso h) dice «Procurar la proyección social de la escuela hacia la comunidad».')],
  ['Afianza cita un artículo que no se leyó', /ni «Afianza lo aprendido», en sus actividades y en sus dibujos/, diceAfianza('Así lo dice. (Reglamento, art. 69)')],
  ['Afianza cita un inciso que el artículo no tiene', /ni «Afianza lo aprendido», en sus actividades y en sus dibujos/, diceAfianza('Así lo dice. (Reglamento, art. 64, inciso k))')],
  ['Afianza nombra un artículo que no se leyó', /ni «Afianza lo aprendido», en sus actividades y en sus dibujos/, diceAfianza('Lo repite el artículo 67.')],
  ['un dibujo de Afianza cita un artículo que no se leyó', /ni «Afianza lo aprendido», en sus actividades y en sus dibujos/, a => { a.svg['d09-puzzle-articulos.svg'] = cambia(a.svg['d09-puzzle-articulos.svg'], '>art. 71<', '>art. 67<'); }],
  ['Afianza cita otro acuerdo', /no se cita ningún otro acuerdo/, diceAfianza('Lo confirma el Acuerdo 1370-SE-2014.')],
  ['Afianza nombra un centro que podría ser real', /no se nombra ningún otro centro/, diceAfianza('Así lo hacen en la Escuela Francisco Morazán.')],
  ['Afianza lleva un guion largo', /ni un guion largo/, diceAfianza('Marta lo sabe ' + String.fromCharCode(8212) + ' y lo dice.')],
  ['Afianza tutea', /se le habla de usted/, diceAfianza('Ya puedes seguir con la ficha.')]
];

/* Y al revés: lo que se agrega y NO debe ponerse rojo. El «archivero» es
   el mueble de la dirección; si la regla de «archivo» lo vuelve a marcar,
   estos salen en rojo. Cada uno dice la fila que debe seguir en verde. */
const SIGUEN_EN_VERDE = [
  ['Afianza estrena otra frase con «archivero», el mueble', /la palabra «archivo» solo va entre comillas/, diceAfianza('Marta vuelve al archivero.')],
  ['la pantalla dice «Archiveros», en plural y con mayúscula', /la palabra «archivo» solo va entre comillas/, dice('Archiveros y estantes: los muebles de la dirección.')]
];

/* ── a correr ────────────────────────────────────────────────── */
{
  const real = deVerdad();
  const filas = revisa(real);
  let fallos = 0, deLaFicha = 0;
  console.log('\n════════ DIRECTIVA DOCENTE · D09 · FUNCIONES DE LA DIRECCIÓN DOCENTE; DOCUMENTACIÓN Y ARCHIVO ESCOLAR ════════');
  filas.forEach(f => {
    if (f.titulo) { console.log('\n── ' + f.titulo + ' ──'); return; }
    if (!f.bien) { fallos++; if (f.ficha) deLaFicha++; }
    const extra = f.extra !== undefined && (!f.bien || typeof f.extra === 'number') ? '  → ' + JSON.stringify(f.extra) : '';
    console.log((f.bien ? '  ✓ ' : '  ✘ [ficha] '.slice(0, f.ficha ? 12 : 4)) + f.txt + extra);
  });

  console.log('\n── Ensayo: cada regla, rota a propósito ──');
  let ciegos = 0, sinFicha = 0;
  ENSAYOS.forEach(([que, debe, rompe, esDeFicha]) => {
    /* Sin ficha no hay qué romper en ella: se dice, y cuenta como pendiente. */
    if (esDeFicha && !real.ficha) { sinFicha++; console.log('  ⏳ sin ensayar (la ficha no está armada): ' + que); return; }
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

  console.log('\n── Y lo que debe seguir en verde ──');
  let demasiado = 0;
  SIGUEN_EN_VERDE.forEach(([que, fila, rompe]) => {
    let filasDeLaRegla;
    try { const c = copia(real); rompe(c); filasDeLaRegla = revisa(c).filter(f => f.txt && fila.test(f.txt)); }
    catch (e) { demasiado++; console.log('  ✘ ' + que + '  → ' + e.message); return; }
    const verde = filasDeLaRegla.length > 0 && filasDeLaRegla.every(f => f.bien);
    if (!verde) demasiado++;
    console.log((verde ? '  ✓ ' : '  ✘ ') + 'sigue en verde si ' + que + (verde ? '' : '  → ' + JSON.stringify(filasDeLaRegla.map(f => f.extra))));
  });

  if (fallos || ciegos || sinFicha || demasiado) {
    const partes = [];
    if (fallos - deLaFicha) partes.push((fallos - deLaFicha) + ' fallo(s) en la misión');
    if (deLaFicha) partes.push(deLaFicha + ' fallo(s) de la ficha' + (real.ficha ? '' : ', que todavía no está armada'));
    if (ciegos) partes.push(ciegos + ' regla(s) que no se ponen rojas cuando deben');
    if (demasiado) partes.push(demasiado + ' regla(s) que se ponen rojas con lo que deben dejar pasar');
    if (sinFicha) partes.push(sinFicha + ' ensayo(s) de la ficha sin correr');
    console.log('\n❌ ' + partes.join(', ') + '.\n');
    process.exit(1);
  }
  console.log('\n✅ TODO EN VERDE: la misión es solo del maestro, sale de una sola fuente y cada dato dice su artículo y su inciso; los trece incisos van como están impresos, con sus erratas; el artículo le habla a «El personal en función de Dirección Docente» y no a «el director»; de la documentación solo se dice lo que traen los incisos j), k) y l), sin siglas y sin lista de libros; no se inventan competencias; el diagnóstico, el laboratorio, el panel del 100 % y la ficha cumplen lo pedido; y «Afianza lo aprendido» está en su sitio y pasa las mismas reglas de texto.\n');
}
