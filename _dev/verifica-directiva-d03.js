#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Directiva Docente D03 «El Estatuto del Docente visto
   desde la dirección»: lo que es solo suyo
   ------------------------------------------------------------
   Lo que toda misión cumple ya lo miran otras sondas, y a esta la
   cubren como a las demás: el examen sin pistas y la práctica de la
   ficha sin pistas (verifica-examen-sin-pistas), las 50 formas
   (verifica-conceptual-banco-grande), que la práctica no copie el
   examen (verifica-ficha-no-copia-examen) y el candado de las páginas
   del maestro (verifica-solo-docente).

   Aquí va lo que esas no pueden saber, porque es de esta misión:

   1. ⚠️ NO ES DEL ALUMNO. Es la quinta misión del Concurso de
      Directiva Docente y solo la ve el maestro registrado: vive en el
      área «directiva» de las Misiones del maestro, después de D01, de
      D08, de la misión de la Guía del PEC de 2008 y de D14, lleva el
      candado y NO está en el catálogo del alumno, ni en ninguna ruta,
      ni en ninguna página que el alumno abra. Y el tema «Estatuto del
      Docente: sus derechos», del área de leyes, no se toca: aquel mira
      el Estatuto desde el docente; este, desde quien va a dirigir.
   2. ⚠️ DOS FUENTES, Y SIEMPRE SE DICE CUÁL. «La Ley» es el Decreto
      No 136-97 y «el Reglamento» es el Acuerdo Ejecutivo No.
      0760-SE-99; los dos PDF están en `_dev/leyes/`. Cada dato dice si
      es de la Ley o del Reglamento y su artículo (con el numeral si lo
      trae), SIN número de página: desde diciembre de 2026 la página
      solo va en la pestaña Recursos, porque cambia entre la edición
      impresa y la digital. Las tablas `TABLA` y `NUMERALES`, que se
      copiaron al leer cada página en su imagen, dicen qué artículos se
      leyeron (un artículo que no está no se cita) y qué numerales
      tiene cada artículo largo; en Recursos, además, comprueban que
      cada página sea la de su artículo.
   3. ⚠️ AL PIE DE LA LETRA, CON SUS ERRATAS. «Estar escrito en el
      Escalafón» (no «inscrito»), «4. Director 5. Sub-Director
      6. Secretario» (no se renumera), «Suspender las valores» (no
      «clases»), «antes de (1) año» y «diciplinaria», «1. Leyes;», el
      artículo 138 entero, el cierre del artículo 48 y las dos
      redacciones de la permuta temporal. La misión las copia y avisa;
      no las corrige.
   4. ⚠️ LOS DOS «ARTÍCULO 141». El Reglamento imprime dos, y el
      segundo se corta en «; y,»: no imprime la destitución, que está
      en la Ley, artículo 38. Ninguna oración puede decir que el 141
      trae la destitución, y la cita del segundo no se completa.
   5. ⚠️ AL DIRECTOR DEL CENTRO NO SE LE INVENTAN FACULTADES. Los
      artículos de permisos, movimientos y sanciones escriben
      «autoridad inmediata superior», «jefe inmediato superior»,
      «Director Distrital» y «Director Departamental». Ninguna frase
      dice que el director del centro otorga, autoriza, multa,
      suspende, traslada o destituye, y un caso del laboratorio que
      aplica una regla de «la autoridad inmediata superior» lo dice
      con su condición: «si usted es esa autoridad».
   6. LA LEY Y EL REGLAMENTO NO SE IGUALAN. Donde no coinciden (la
      permuta temporal, las sanciones muy graves, quién sanciona y el
      plazo de prescripción) se enseñan las dos redacciones, cada una
      con su fuente. La Ley da noventa días (art. 41) y el Reglamento,
      treinta días hábiles a la autoridad nominadora (art. 159): toda
      pregunta que pida los noventa dice «Según la Ley».
   7. EL CENTRO DEL CASO ES INVENTADO Y SE DICE.
   8. EL DIAGNÓSTICO DE ENTRADA: cuarenta preguntas mixtas, diez por
      tema, que no son las del examen, con la correcta repartida.
   9. EL LABORATORIO: una situación, «¿qué hace usted?», una sola
      decisión correcta y la razón de cada opción.
  10. AL CALIFICAR SE DICE QUÉ FALTA PARA EL 100 %: cada pregunta del
      examen lleva su tema, su artículo y dónde se estudia, y ese sitio
      existe en la sección Aprende.
  11. LOS ARTÍCULOS EN ORDEN Y RECURSOS: las secciones de la página,
      el camino de los artículos, los detalles del impreso y las
      fuentes pendientes.
  12. SE HABLA DE USTED Y SIN GUIONES LARGOS, y ni la pantalla ni la
      hoja llevan una marca de grado.
  13. LA FICHA es del maestro: candado, QR, sus dos fuentes y las
      mismas reglas de cita, de letra y de facultades que la pantalla.
  14. EL SELLO de los tres guiones de la misión es uno solo.

   Al final se ensaya: se rompe cada regla a propósito sobre una copia
   en memoria y se comprueba que sale roja. Una sonda que no se pone
   roja cuando debe no vigila nada.

   Uso: node _dev/verifica-directiva-d03.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const SLUG = 'directiva-d03-estatuto';
const CARPETA = 'misiones/' + SLUG;
const PAGINA = CARPETA + '/d03-estatuto.html';
const PROPIO = CARPETA + '/js/d03-estatuto-propio.js';
const HOJA_CSS = CARPETA + '/css/d03-estatuto.css';
const FICHA = 'fichas/ficha-' + SLUG + '.html';
const QR = 'img/qr-mision-' + SLUG + '.png';
const PDF_LEY = '_dev/leyes/estatuto-docente-decreto-136-97.pdf';
const PDF_REG = '_dev/leyes/reglamento-estatuto-docente-acuerdo-0760-se-99.pdf';
const LEEME = '_dev/leyes/README.md';
const CATALOGO_MAESTRO = 'js/tools/formacion-docente.js';
const TITULO = 'El Estatuto del Docente visto desde la dirección';
const TITULO_AREA = 'D03 · ' + TITULO;
const OTRO_TEMA = 'Estatuto del Docente: sus derechos';
const OTRO_TEMA_URL = 'misiones/docente-estatuto-derechos/estatuto-derechos.html';

/* ── Qué página del PDF tiene cada artículo ──────────────────────
   Se copió al leer cada página en su imagen (pdftoppm), no del texto
   extraído. Un artículo que empieza en una página y termina en la
   siguiente lleva las dos. Lo que no está aquí no se verificó, y por
   eso citarlo es un fallo: primero se lee la página, después se añade
   a la tabla y solo entonces se usa. */
function tramos(lista) {
  const t = {};
  lista.forEach(([a, b, p1, p2]) => { for (let n = a; n <= b; n++) t[n] = [p1, p2 === undefined ? p1 : p2]; });
  return t;
}
const TABLA = {
  Ley: Object.assign({ encabezado: [1, 1], firmas: [36, 36] }, tramos([
    [7, 7, 3, 4], [8, 8, 4], [9, 9, 4, 5], [10, 10, 5, 6], [11, 11, 6, 7], [12, 12, 7], [13, 13, 7, 10],
    [14, 15, 10], [16, 19, 11], [20, 24, 12], [25, 25, 12, 13], [26, 28, 13], [29, 29, 13, 14], [30, 31, 14],
    [32, 34, 15], [35, 35, 15, 16], [36, 39, 16], [40, 42, 17], [70, 70, 25, 26]
  ])),
  Reglamento: Object.assign({ encabezado: [1, 1] }, tramos([
    [23, 23, 9, 10], [24, 24, 10], [25, 25, 10, 11], [48, 48, 14, 15], [49, 49, 15], [59, 59, 16], [62, 62, 16],
    [63, 63, 16, 17], [64, 65, 17], [101, 106, 21], [107, 107, 21, 22], [108, 114, 22], [115, 123, 23],
    [134, 134, 24, 25], [135, 135, 25], [136, 136, 25, 26], [137, 137, 26, 27], [138, 138, 27], [139, 139, 27, 28],
    [140, 148, 28], [149, 149, 28, 29], [155, 155, 29], [159, 159, 30], [223, 224, 38]
  ]))
};
/* Los artículos largos que cruzan de página: en cuál está cada numeral. */
const NUMERALES = {
  'Ley 7': tramos([[1, 1, 3], [2, 5, 4]]),
  'Ley 9': tramos([[1, 5, 4], [6, 14, 5]]),
  'Ley 11': tramos([[1, 9, 6], [10, 10, 7]]),
  'Ley 13': tramos([[1, 3, 7], [4, 7, 8], [8, 16, 9], [17, 23, 10]]),
  'Reglamento 23': tramos([[1, 16, 9], [17, 17, 9, 10]]),
  'Reglamento 48': tramos([[1, 4, 14], [5, 5, 14, 15], [6, 7, 15]]),
  'Reglamento 136': tramos([[1, 12, 25], [13, 20, 26]]),
  'Reglamento 137': tramos([[1, 15, 26], [16, 31, 27]])
};
const DE = { Ley: 'la Ley', Reglamento: 'el Reglamento' };

/* ── Lo que los dos textos imprimen y la misión copia tal cual ── */
const REQUISITO_5 = '«Estar escrito en el Escalafón de la carrera docente.»';
const CITA_63 = '«ARTÍCULO 63: La Directiva Docente en un Centro Educativo está constituida por: 4. Director 5. Sub-Director 6. Secretario»';
const CITA_23_2 = '«Suspender las valores antes del tiempo reglamentario sin causa justificada, tanto respeto a la jornada de trabajo como al año lectivo»';
const CITA_29 = '«En todo caso, una misma persona no podrá ser objeto de movimiento laboral antes de (1) año desde un movimiento anterior, más que en el caso de obtener el concurso o aplicársele como medida diciplinaria.»';
const CITA_114 = '«Todo movimiento por ascenso, permuta, traslado o renuncia requerirá de la emisión del acuerdo respectivo.»';
const CITA_134 = '«ARTÍCULO 134: Las faltas se clasifican en: 1. Leyes; 2. Graves; 3. Muy graves.»';
const CITA_138 = '«ARTICULO 138. Son faltas graves de las Directivas Docentes, Departamental y Central, la infracción a las prohibiciones contenidas en el Artículo 11 de la Ley y el incumplimiento de las obligaciones contenidas en el artículo 10 de la misma en los artículos 23, 24 y 25 de este Reglamento. En caso de reincidencia se consideran faltas muy graves.»';
const LEY_27 = '«Podrán autorizarse permutas temporales por períodos desde uno (1) a cuatro (4) años. Después de este término se convertirán en definitivas.»';
const REG_106 = '«Las permutas pueden ser definitivas o temporales, Las temporales tendrán un mínimo de duración de un año prorrogables a voluntad de ambas partes hasta un máximo de 4 años; al concluir la permuta temporal, los permutados están obligados reintegrarse a sus puestos anteriores, de no hacerlo así la permuta se considerará definitiva, y será declarado de oficio por la autoridad administrativa competente.»';
const CIERRE_48_TOPE = '«En ningún caso los permisos acumulados por estos conceptos podrán exceder de los 30 días a que se refiere el numeral 8 del artículo 13 de la Ley.»';
const CIERRE_48_AUTORIDAD = '«La autoridad inmediata superior calificará cada caso y otorgará el permiso correspondiente, debiendo tomar las medidas necesarias para asegurar la atención del educando;»';
const PRIMER_141 = '«Las faltas muy graves se sancionarán según la gravedad de la falta y atendiendo el orden siguiente: 1. Amonestación oral y privada; 2. Amonestación escrita; y, 3. Amonestación escrita con asiento en el expediente profesional.»';
const SEGUNDO_141 = '«Las faltas muy grave se sancionarán según la gravedad de la falta y atendiendo el orden siguiente: 1. Suspensión sin salario, desde treinta y un días (31) hasta un (1) año; 2. Traslado a un puesto de menor jerarquía; y,»';
const REG_159 = '«Para la autoridad nominadora, los derechos y acciones prescribirán en el término de treinta (30) días hábiles, sean estas acciones para imponer medidas disciplinarias o el despido que contempla la Ley. El término comenzará a contarse desde la fecha en que la autoridad nominadora tuvo conocimiento de la infracción.»';
const AVISO_141 = 'El Reglamento, en su artículo 141, no imprime la destitución.';
const CUATRO_NOMBRES = ['autoridad inmediata superior', 'jefe inmediato superior', 'Director Distrital', 'Director Departamental'];

const TEMAS = ['ingr', 'debe', 'movi', 'disc'];
const BANCOS_VIEJOS = ['evalTFBank', 'evalMCBank', 'evalCPBank', 'evalPRBank'];
const BANCOS_NUEVOS = BANCOS_VIEJOS.map(b => b + 'Nuevo');
/* Los seis bancos de la prueba de Pensamiento Crítico que pidió el encargo. */
const BANCOS_CRITICOS = { caso: 'critCaseBank', error: 'critErrorBank', 'decisión': 'critDecisionBank', 'comparación': 'critCompareBank', causa: 'critCauseBank', efecto: 'critEffectBank' };
const SECCIONES = ['s-aprende', 's-estructura', 's-diagnostico', 's-lab', 's-flash', 's-quiz', 's-clasifica', 's-identifica', 's-completa', 's-widgets', 's-reto', 's-sopa', 's-tareas', 's-evaluacion', 's-afianza', 's-recursos'];

/* Las páginas y los datos que abre el alumno o la familia: en ninguno
   puede asomar esta misión. Además se miran todos los `js/data/*.js`. */
const PUBLICOS = ['index.html', 'mision.html', 'evaluaciones.html', 'registro.html', 'consulta-nube.html', 'padres.html', 'salida.html', 'buzon.html', 'fichas/index.html', 'sw.js'];
const SU_NOMBRE = /d03-estatuto|directiva-d03|directiva_d03/;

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

/* Una facultad puesta en manos del director del centro: «el director otorga
   el permiso», «la permuta la autoriza el director», «corresponde al director
   sancionar». Los Directores Distrital y Departamental no cuentan: a ellos sí
   los nombra el Reglamento. La frase no puede saltar unas comillas ni un punto:
   así «lo otorga "el director del centro", con esas palabras» no se confunde
   con una afirmación. Solo se deja pasar la oración que lo niega. */
const NO_DEL_CENTRO = '(?! (?:Distrital(?:es)?|Departamental(?:es)?|General(?:es)?|___|o el Administrador))';
const QUIEN_DIRIGE = '(?:\\b(?:el|la|al|del|un|una|los|las|cada|todo) director(?:a|es|as)?\\b' + NO_DEL_CENTRO + '|\\bquien dirige (?:un|el|su|cada) centro\\b)';
const HACER = '(?:otorgar|conceder|autorizar|aprobar|imponer|sancionar|multar|suspender|trasladar|destituir|amonestar)';
const HACE = '(?:otorgan?|otorgará|conceden?|concederá|autorizan?|autorizará|aprueban?|aprobará|imponen?|impondrá|sancionan?|sancionará|multan?|multará|suspenden?|suspenderá|trasladan?|trasladará|destituyen?|destituirá|amonestan?|amonestará|califican? (?:cada caso|el permiso|los permisos))';
const DIRECTOR_PUEDE = new RegExp(
  QUIEN_DIRIGE + '[^.«»;:()]{0,70}?\\b(?:' + HACE + '|(?:puede|pueden|pueda|podrá|debe|deben|deberá|tiene que|está facultad[oa] para|tiene la facultad de) ' + HACER + ')\\b' +
  '|\\b' + HACE + '\\b[^.«»;:()]{0,40}?\\b(?:el director|la directora|los directores)\\b' + NO_DEL_CENTRO +
  '|\\b(?:corresponde|compete|toca) (?:al director|a la directora|a los directores)\\b' + NO_DEL_CENTRO +
  '|\\b(?:facultad(?:es)?|atribuci(?:ón|ones)|potestad(?:es)?|funci(?:ón|ones)) del director\\b' + NO_DEL_CENTRO, 'i');
const LO_NIEGA = /\bno (?:escriben?|dicen?|dan?|traen?|afirman?|ponen?|nombran?|pueden?|le corresponde|corresponde|es|son)\b|\bningun[oa]s?\b|\btampoco\b|\bnunca\b|\bestarían\b/i;
/* En primera persona, en la decisión correcta de un caso. Las cuatro penas y
   la permuta no son de quien dirige el centro en ninguna lectura; otorgar,
   conceder, sancionar o amonestar solo valen con la condición dicha. */
const YO_NUNCA = /(?<![\p{L}])(?:Multo|Suspendo|Destituyo|Impongo|L[oa]s? (?:suspendo|traslado|destituyo|multo)|Autorizo (?:la permuta|el traslado)|Apruebo (?:la permuta|el traslado))(?![\p{L}])/;
const YO_SI_LO_SOY = /(?<![\p{L}])(?:Otorgo|Concedo|Sanciono|Amonesto|Autorizo)(?![\p{L}])/;
const SI_USTED_LO_ES = /si usted (?:lo es|es esa autoridad)/i;

/* Decir que el 141 trae la destitución. Una oración que junte las dos
   palabras tiene que negarlo, y negarlo de la destitución, no de otra cosa. */
const NIEGA_141 = /\bno (?:la )?(?:imprime|trae|incluye|nombra|menciona|dice) (?:la |una |esa )?destituci|destituci[^.;]{0,40}\bno (?:está|aparece|figura)\b/i;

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
   dejar hueco: si no, «<strong>años</strong>,» queda «años ,» y una cita al pie
   de la letra deja de encontrarse. */
const sinEtiquetas = s => String(s).replace(/<\/?(strong|b|em|i|span|a)\b[^>]*>/gi, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const sinComentariosHtml = s => s.replace(/<!--[\s\S]*?-->/g, '');
const sinGuiones = s => s.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
const sinComentariosJs = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
/* Lo mismo que `sinEtiquetas`, pero dejando una marca donde cierra un párrafo,
   una celda o un renglón de lista: ahí termina una oración aunque no lleve
   punto, y sin la marca la celda de una tabla se pegaría con la siguiente. */
const conParrafos = html => sinEtiquetas(String(html).replace(/<\/(?:p|li|td|th|h[1-6]|div|tr|dt|dd|summary|button|label|option|figcaption)>|<br\s*\/?>/gi, ' ¶ '));

/* Las oraciones de un texto. «art.», «pág.» y «No.» no cierran oración, y la
   lista numerada de una cita («…el orden siguiente: 1. Suspensión…; 2.
   Traslado…; y, 3. …») es UNA oración: si se partiera en cada número, un
   tercer numeral añadido al artículo 141 quedaría lejos del «141» y la regla
   no lo vería. */
function oraciones(texto) {
  return String(texto)
    .replace(/(?<![\p{L}])(arts?|págs?|núm|No|Sra?|etc)\./giu, '$1\u0002')
    .replace(/(^|[:;,(«]\s?|(?<![\p{L}])[ye],?\s)(\d{1,2})\.(?=\s)/gu, '$1$2\u0002')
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

/* contenido.js y el catálogo son declaraciones sueltas (`const`), que en una
   caja de vm no quedan a la vista; se pasan a `var` para poder leerlas. */
function carga(src) {
  const caja = vm.createContext({ window: {}, document: { getElementById: () => null, querySelector: () => null, addEventListener() {} } });
  vm.runInContext(src.replace(/^(const|let) /gm, 'var '), caja);
  return caja;
}

/* Todas las cadenas de un dato. */
function cadenas(v, saco) {
  saco = saco || [];
  if (typeof v === 'string') saco.push(v);
  else if (Array.isArray(v)) v.forEach(x => cadenas(x, saco));
  else if (v && typeof v === 'object') Object.keys(v).forEach(k => cadenas(v[k], saco));
  return saco;
}

/* Lo que los datos escriben FALSO a propósito: las opciones equivocadas de
   una pregunta, el enunciado falso de un verdadero o falso, la columna «ninguno
   de los dos textos dice eso», la decisión equivocada de un caso y las frases
   que la prueba crítica pone para que se les encuentre el error. La situación
   de un caso cita lo que alguien dijo, y tampoco afirma. Nada de esto cuenta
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
    if (Array.isArray(v.opciones)) { v.opciones.forEach(o => { if (!o.ok) saco.add(o.t); }); if (typeof v.situacion === 'string') saco.add(v.situacion); }
    if (Array.isArray(v.words) && /ninguno de los dos textos|no dice/i.test(String(v.headB))) v.words.forEach(w => { if (w.t === v.colB) saco.add(w.w); });
    Object.keys(v).forEach(k => anda(v[k]));
  };
  Object.keys(C).filter(k => !/^(window|document)$/.test(k)).forEach(k => anda(C[k]));
  (C.critErrorBank || []).forEach(e => saco.add(e.txt));
  (C.critCompareBank || []).forEach(e => { saco.add(e.a); saco.add(e.b); });
  return saco;
}

/* Los números de una lista: «3 y 4» da 3 y 4; «5 a 7» da 5, 6 y 7;
   «7, 8 y 16 a 24» da 7, 8 y del 16 al 24. */
function numeros(lista) {
  const out = [];
  String(lista).split(/, | y /).forEach(t => {
    const r = /^(\d+) a (\d+)$/.exec(t.trim());
    if (r) for (let n = +r[1]; n <= +r[2]; n++) out.push(n);
    else if (/^\d+$/.test(t.trim())) out.push(+t.trim());
  });
  return out;
}
const LA = '\\d{1,3}(?:(?:, | y | a )\\d{1,3})*';   // lista de artículos o numerales
const LP = '\\d{1,2}(?:(?:, | y | a )\\d{1,2})*';   // lista de páginas
const SIN_LETRA = '(?<![\\p{L}])';

/* Una cita ya partida en sus piezas: ¿está mal? Devuelve por qué, o ''.

   Desde diciembre de 2026 la cita que se lee NO lleva página (decisión de
   Josué: la página cambia entre la edición impresa y la digital). Solo la
   pestaña Recursos conserva las páginas de cada artículo, y ahí se siguen
   comprobando contra `TABLA` y `NUMERALES` como antes. Lo que se comprueba
   en TODA cita, lleve página o no:
   · que diga de qué texto es (la Ley o el Reglamento): la de la cita o, si
     la cita no la nombra, la última que se nombró antes; sin ninguna, rojo;
   · que cada artículo esté en la tabla de ese texto, es decir, que se haya
     leído en la imagen: un artículo de relleno, uno de la Ley citado como
     del Reglamento o uno que la misión no leyó salen rojos;
   · «art.» para uno y «arts.» para varios; «numeral» para uno y
     «numerales» para varios; un numeral va con un solo artículo;
   · y, en los artículos que cruzan de página (`NUMERALES`), que el numeral
     exista: el numeral 19 de un artículo que llega al 17 es rojo.
   Si además trae página (Recursos), cada página es la de su artículo o la
   de su numeral, y ningún artículo se queda sin su página. */
function citaMal(c) {
  const T = TABLA[c.fuente];
  if (!T) return 'no dice si es de la Ley o del Reglamento';
  const conPagina = !!(c.pags && c.pags.length);
  if (conPagina && c.pagPalabra && (c.pagPalabra === 'pág') !== (c.pags.length === 1)) return '«pág.» es para una página y «págs.» para varias';
  if (c.numPalabra && c.nums && (c.numPalabra === 'numeral') !== (c.nums.length === 1)) return '«numeral» es para uno y «numerales» para varios';
  let rangos;
  if (c.parte) {
    if (!T[c.parte]) return DE[c.fuente] + ' no tiene «' + c.parte + '» entre lo que se leyó';
    rangos = [T[c.parte]];
  } else if (c.arts && c.arts.length) {
    if (c.artPalabra && (c.artPalabra === 'art') !== (c.arts.length === 1)) return '«art.» es para un artículo y «arts.» para varios';
    const fuera = c.arts.filter(n => !T[n]);
    if (fuera.length) return 'el artículo ' + fuera.join(', ') + ' de ' + DE[c.fuente] + ' no está entre los que se leyeron en la imagen';
    if (c.nums && c.nums.length) {
      if (c.arts.length !== 1) return 'un numeral va con un solo artículo';
      const N = NUMERALES[c.fuente + ' ' + c.arts[0]];
      rangos = c.nums.map(n => N ? N[n] : T[c.arts[0]]);
      if (rangos.some(r => !r)) return 'el artículo ' + c.arts[0] + ' de ' + DE[c.fuente] + ' no tiene el numeral ' + c.nums.filter(n => !N[n]).join(', ');
    } else rangos = c.arts.map(n => T[n]);
  } else {
    if (c.nums && c.nums.length) return 'un numeral sin su artículo';
    if (!conPagina) return '';
    const suyas = Object.keys(T).map(k => T[k]);
    const ajenas = c.pags.filter(p => !suyas.some(([a, b]) => p >= a && p <= b));
    return ajenas.length ? 'la página ' + ajenas.join(', ') + ' de ' + DE[c.fuente] + ' no es de ningún artículo que use la misión' : '';
  }
  if (!conPagina) return '';
  const fuera = c.pags.filter(p => !rangos.some(([a, b]) => p >= a && p <= b));
  const que = c.parte || ('art. ' + c.arts.join(', ') + (c.nums && c.nums.length ? ', numeral ' + c.nums.join(', ') : ''));
  if (fuera.length) return 'la página ' + fuera.join(', ') + ' no es de «' + c.fuente + ', ' + que + '»';
  if (!c.suelta && rangos.some(([a, b]) => !c.pags.some(p => p >= a && p <= b))) return 'a «' + c.fuente + ', ' + que + '» le falta la página de alguno de sus artículos';
  return '';
}

/* El campo `norma` de una pregunta: «Ley, art. 7, numeral 5», o varias
   citas separadas por punto y coma, cada una con su fuente. Sin página: una
   `norma` que la trae está mal escrita. Devuelve por qué está mal, o ''. */
const UNA_CITA = new RegExp('^(Ley|Reglamento), (?:(encabezado|firmas)|(arts?)\\. (' + LA + ')(?:, (numeral(?:es)?) (' + LA + '))?)$');
/* Una cita puede juntar varias piezas de su misma fuente: «Ley, encabezado
   y firmas», «Ley, art. 13, numeral 8, y arts. 7 y 16». Se parte donde
   empieza otra pieza, y cada una se lee como una cita sola. */
const RE_OTRA_PIEZA = /(?:, y |, | y )(?=(?:arts?\. |encabezado|firmas))/;
function piezasDe(s) {
  return String(s || '').split('; ').map(trozo => {
    const n = /^(Ley|Reglamento), /.exec(trozo);
    return n ? trozo.slice(n[0].length).split(RE_OTRA_PIEZA).map(p => n[0] + p) : [trozo];
  }).reduce((x, y) => x.concat(y), []);
}
function normaMal(s) {
  if (typeof s !== 'string' || !s) return 'no trae cita';
  for (const trozo of piezasDe(s)) {
    const m = UNA_CITA.exec(trozo);
    if (!m) return 'mal escrita: «' + trozo + '»';
    const mal = citaMal({ fuente: m[1], parte: m[2], artPalabra: m[3], arts: m[4] ? numeros(m[4]) : null, numPalabra: m[5], nums: m[6] ? numeros(m[6]) : null });
    if (mal) return mal;
  }
  return '';
}
const citasDeNorma = s => piezasDe(s).map(t => UNA_CITA.exec(t)).filter(Boolean).map(m => m[1] + ', ' + (m[2] || 'art. ' + numeros(m[4]).join(', ')));

/* Las citas de un texto corrido.
   · Las que traen página (solo quedan en Recursos) se resuelven como antes:
     «Ley, art. 13, numeral 8, pág. 9»; «(art. 39, pág. 16)», con la fuente
     de la última que se nombró; «(numeral 8, pág. 9)», con la fuente y el
     artículo de la última mención; «Reglamento, págs. 14 y 15», la fuente
     sola.
   · Las que no traen página, que son todas las de fuera de Recursos:
     «Ley, art. 13, numeral 8», «Reglamento, encabezado», «(art. 39)» con la
     fuente de la última mención, y «(numeral 8)» con la fuente y el
     artículo de la última mención.
   Si antes no se nombró ni la Ley ni el Reglamento, la cita no dice de quién
   es, y eso es justo lo que el encargo prohíbe. */
const RE_PAG = new RegExp(SIN_LETRA + '(págs?)\\. (' + LP + ')', 'gu');
const ANTES_ART = new RegExp('(?:' + SIN_LETRA + '(Ley|Reglamento), )?(?:(encabezado|firmas)|(arts?)\\. (' + LA + ')(?:, numeral(?:es)? (' + LA + '))?), $', 'u');
const ANTES_NUM = new RegExp('(?:' + SIN_LETRA + '(Ley|Reglamento), )?numeral(?:es)? (' + LA + '), $', 'u');
const ANTES_FUENTE = new RegExp(SIN_LETRA + '(Ley|Reglamento), $', 'u');
const MENCION = new RegExp(SIN_LETRA + '(Ley|Reglamento)(?![\\p{L}])(?:, arts?\\. (' + LA + ')(?:, numeral(?:es)? (' + LA + '))?)?', 'gu');
/* Una cita sin página. El final no puede seguir con otro número, otro
   numeral ni una página: así «arts. 16 a 19, pág. 11» no se lee como
   «arts. 16 a 1», y la cita con página la resuelve el bucle de las páginas. */
const SIN_SEGUIR = '(?![\\d]|(?:, | y | a )\\d|, numeral|, págs?\\.)';
const RE_ART = new RegExp(SIN_LETRA + '(?:(Ley|Reglamento), (encabezado|firmas)(?!, págs?\\.)|(?:(Ley|Reglamento), )?(arts?)\\. (' + LA + ')(?:, (numeral(?:es)?) (' + LA + '))?' + SIN_SEGUIR + ')', 'gu');
const RE_NUM_SUELTO = new RegExp('\\((numeral(?:es)?) (' + LA + ')\\)', 'gu');
function ultimaMencion(t, hasta) {
  let m, ultima = null;
  MENCION.lastIndex = 0;
  const antes = t.slice(0, hasta);
  while ((m = MENCION.exec(antes))) ultima = m;
  return ultima;
}
/* Hasta diciembre de 2026 dos citas pasaban sin decir de qué texto eran:
   las etiquetas del clasificador («Faltas leves (art. 135)») y la razón
   «(numeral 4)» del permiso por duelo. Ya dicen «Reglamento»: no queda
   ninguna cita sin su texto que se deje pasar. */
const YA_SIN_FUENTE = [];
const yaEstaba = (t, i, largo) => YA_SIN_FUENTE.some(re => re.test(t.slice(Math.max(0, i - 50), i + largo + 2)));
/* Citas que se leían como de otro texto, o que dependían de una frase
   anterior para saberlo, y que en diciembre de 2026 pasaron a llevar la
   norma dentro de su paréntesis. La regla de arriba no las ve rojas si se
   quita la norma, porque hereda la fuente de la última mención: por eso se
   fijan aquí, cada una con el trozo que la rodea. La del duelo no lleva
   «Reglamento, art. 48»: es un fallo del caso del artículo 48, y un fallo
   no nombra la norma de la decisión correcta (lo vigila la sonda de
   navegador). Dice «el numeral 4 de la tabla del Reglamento». */
const CITAS_CON_NORMA = [
  'Faltas leves (Reglamento, art. 135)', 'Faltas graves (Reglamento, art. 136)', 'Faltas muy graves (Reglamento, art. 137)',
  'amonestar públicamente al personal bajo su responsabilidad (Reglamento, art. 23, numeral 13)',
  '«la autoridad inmediata superior» (Ley, art. 39)',
  'calificaciones y libros de registro (Ley, art. 11, numeral 2)',
  'calificaciones de los alumnos (Reglamento, art. 23, numeral 14)',
  'en la lista de faltas muy graves (Reglamento, art. 137, numeral 8)',
  'son los de otros parientes, en el numeral 4 de la tabla del Reglamento',
  'por un tiempo mayor a lo estipulado (Reglamento, art. 23, numeral 8)'
];
/* Y el clasificador: cada etiqueta, con su norma. */
const ETIQUETA_FALTA = /^Faltas (?:leves|graves|muy graves) \(Reglamento, art\. 13[5-7]\)$/;
function citasMal(texto, donde) {
  const out = [];
  const t = String(texto);
  let m;
  RE_PAG.lastIndex = 0;
  while ((m = RE_PAG.exec(t))) {
    const antes = t.slice(Math.max(0, m.index - 90), m.index);
    const c = { pagPalabra: m[1], pags: numeros(m[2]) };
    let x, largo = 0;
    if ((x = ANTES_ART.exec(antes))) { c.fuente = x[1]; c.parte = x[2]; c.artPalabra = x[3]; c.arts = x[4] ? numeros(x[4]) : null; c.nums = x[5] ? numeros(x[5]) : null; largo = x[0].length; }
    else if ((x = ANTES_NUM.exec(antes))) { c.fuente = x[1]; c.nums = numeros(x[2]); largo = x[0].length; }
    else if ((x = ANTES_FUENTE.exec(antes))) { c.fuente = x[1]; largo = x[0].length; }
    const escrita = t.slice(m.index - largo, m.index + m[0].length);
    if (!c.fuente || (!c.parte && !c.arts && (c.nums || !x))) {
      const u = ultimaMencion(t, m.index - largo);
      if (u) {
        if (!c.fuente) c.fuente = u[1];
        if (!c.parte && !c.arts && u[1] === c.fuente && u[2]) { c.arts = numeros(u[2]); c.suelta = true; if (!c.nums && u[3]) c.nums = numeros(u[3]); }
      }
    }
    const mal = citaMal(c);
    if (mal) out.push(donde + ': «' + escrita + '»: ' + mal);
  }
  /* Las citas sin página: norma y artículo. */
  RE_ART.lastIndex = 0;
  while ((m = RE_ART.exec(t))) {
    const c = m[2]
      ? { fuente: m[1], parte: m[2] }
      : { fuente: m[3], artPalabra: m[4], arts: numeros(m[5]), numPalabra: m[6], nums: m[7] ? numeros(m[7]) : null };
    if (!c.fuente) { const u = ultimaMencion(t, m.index); if (u) c.fuente = u[1]; }
    if (!c.fuente && yaEstaba(t, m.index, m[0].length)) continue;
    const mal = citaMal(c);
    if (mal) out.push(donde + ': «' + m[0] + '»: ' + mal);
  }
  /* «(numeral 8)» solo: es del último artículo que se nombró con su fuente. */
  RE_NUM_SUELTO.lastIndex = 0;
  while ((m = RE_NUM_SUELTO.exec(t))) {
    const u = ultimaMencion(t, m.index);
    const c = { fuente: u && u[1], numPalabra: m[1], nums: numeros(m[2]), arts: u && u[2] ? numeros(u[2]) : null };
    if (!c.fuente && yaEstaba(t, m.index, m[0].length)) continue;
    const mal = citaMal(c);
    if (mal) out.push(donde + ': «' + m[0] + '»: ' + mal);
  }
  /* Y un artículo que se nombra con su fuente aunque no lleve página
     («Reglamento, art. 107: será autorizada…») también tiene que ser de los
     que se leyeron. */
  MENCION.lastIndex = 0;
  while ((m = MENCION.exec(t))) {
    if (!m[2]) continue;
    const fuera = numeros(m[2]).filter(n => !TABLA[m[1]][n]);
    if (fuera.length) out.push(donde + ': «' + m[0] + '»: el artículo ' + fuera.join(', ') + ' de ' + DE[m[1]] + ' no está entre los que se leyeron en la imagen');
  }
  return [...new Set(out)];
}
/* Cuántas citas trae un texto: cada vez que nombra la Ley o el Reglamento
   con su artículo (o su encabezado o sus firmas), con página o sin ella. */
const cuentaCitas = t => (String(t).match(new RegExp(SIN_LETRA + '(?:Ley|Reglamento), (?:encabezado|firmas|arts?\\. \\d)', 'gu')) || []).length;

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
  const datos = cadenas(Object.keys(C).filter(k => !/^(window|document)$/.test(k)).map(k => C[k])).map(sinEtiquetas);
  const textoDatos = datos.join(' \n ');
  const falsas = new Set([...falsedades(C)].map(sinEtiquetas));
  const afirman = datos.filter(s => !falsas.has(s));
  const textoAfirman = afirman.join(' \n ');
  const tres = [['página', textoPagina], ['contenido', textoDatos], ['ficha', textoFicha]];
  const recursos = bloque(pagina, 's-recursos');
  /* Las oraciones de cada sitio. Las de los datos se sacan cadena por cadena:
     una cadena es una tarjeta, una opción o una razón, y no se pega con la
     siguiente. */
  const frases = {
    'página': oraciones(parrafosPagina),
    contenido: [].concat(...datos.map(oraciones)),
    guion: oraciones(propioTextos.replace(/\n/g, ' ¶ ')),
    ficha: oraciones(parrafosFicha)
  };
  const frasesAfirman = Object.assign({}, frases, { contenido: [].concat(...afirman.map(oraciones)) });

  /* ── 1 · no es del alumno ──────────────────────────────────── */
  titulo('1 · Solo para el maestro registrado');
  const cat = carga(a.catalogo);
  const enCatalogo = (cat.MISSIONS || []).filter(m => /directiva|d03-estatuto/i.test(String(m.url) + ' ' + String(m.title)));
  ok((cat.MISSIONS || []).length > 50 && !enCatalogo.length, 'no está en el catálogo del alumno (js/data/misiones.js)', enCatalogo.map(m => m.title));
  ok(cat.RUTAS && !/directiva|d03-estatuto/i.test(JSON.stringify(cat.RUTAS)), 'ni en la Ruta de la Palabra ni en ninguna otra ruta');
  const asoma = Object.keys(a.publicos).filter(k => SU_NOMBRE.test(a.publicos[k]));
  ok(Object.keys(a.publicos).length >= PUBLICOS.length && !asoma.length, 'ninguna página ni dato que abre el alumno o la familia la nombra', asoma);
  const M = carga(a.maestro.replace(/document\.addEventListener\([\s\S]*$/, ''));
  const areas = (M.MF_AREAS || []).filter(x => x.k === 'directiva');
  ok(areas.length === 1 && areas[0].titulo === 'Concurso de Directiva Docente', 'las Misiones del maestro tienen un área «directiva» que se llama «Concurso de Directiva Docente»', areas.map(x => x.titulo));
  const suyas = [].concat(...(M.MF_AREAS || []).map(x => x.temas.filter(t => t.url === PAGINA).map(() => x.k)));
  ok(suyas.join() === 'directiva', 'la misión se abre desde esa área y solo desde ella', suyas);
  const temasArea = (areas[0] || {}).temas || [];
  const suTema = temasArea.find(t => t.url === PAGINA) || {};
  ok(suTema.t === TITULO_AREA, 'y allí lleva su título entero, con «D03» delante', suTema.t);
  const d01 = temasArea.findIndex(t => /^D01 · /.test(t.t || '')), d08 = temasArea.findIndex(t => /^D08 · /.test(t.t || ''));
  const guiaPec = temasArea.findIndex(t => /directiva-pec-guia-2008\//.test(t.url || '')), d14 = temasArea.findIndex(t => /^D14 · /.test(t.t || ''));
  ok(d01 >= 0 && d08 > d01 && guiaPec > d08 && d14 > guiaPec && temasArea.indexOf(suTema) > d14, 'va después de D01, de D08, de la misión de la Guía del PEC de 2008 y de D14, en ese orden', temasArea.map(t => (t.t || '').slice(0, 12)));
  /* El tema del Estatuto que ya estaba en el área de leyes es otro: mira los
     derechos del docente. No se mueve, no se renombra y no se enlaza aquí. */
  const elOtro = [].concat(...(M.MF_AREAS || []).map(x => x.temas.filter(t => t.t === OTRO_TEMA).map(t => ({ area: x.k, t }))));
  ok(elOtro.length === 1 && elOtro[0].area === 'leyes' && elOtro[0].t.url === OTRO_TEMA_URL && /^Los nueve trámites de su carrera/.test(elOtro[0].t.s || ''),
    'el tema «' + OTRO_TEMA + '» sigue en el área de leyes, con su misión y su texto, sin tocar', elOtro.map(x => x.area + ' → ' + x.t.url));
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

  /* ── 2 · dos fuentes, por artículo y página ────────────────── */
  titulo('2 · Dos fuentes, y cada dato con su texto y su artículo, sin página');
  ok(a.hayLey && a.hayReg, 'la Ley y el Reglamento están en _dev/leyes/, que es donde se guardan las fuentes', { ley: a.hayLey, reglamento: a.hayReg });
  ok(a.leeme.includes(path.basename(PDF_LEY)) && a.leeme.includes(path.basename(PDF_REG)), 'y el README de las fuentes nombra los dos PDF');
  const dosFuentes = textoDe(pagina, 'las-dos-fuentes');
  ok(/Estatuto del Docente Hondureño\. Poder Legislativo, Decreto No 136-97\./.test(dosFuentes) && /once días del mes de septiembre de 1997/.test(dosFuentes) && /29 de septiembre de 1997/.test(dosFuentes) &&
    /Reglamento General del Estatuto del Docente Hondureño\. Secretaría de Educación, Acuerdo Ejecutivo No\. 0760-SE-99, del 11 de noviembre de 1999/.test(dosFuentes) && /La Gaceta No\. 29,026 del sábado 20 de noviembre de 1999/.test(dosFuentes),
    'la sección Aprende presenta las dos fuentes enteras: el Decreto No 136-97 con sus fechas y el Acuerdo Ejecutivo No. 0760-SE-99 con su Gaceta');
  const ref = textoDe(pagina, 'docente-referencia');
  ok(/Decreto No 136-97/.test(ref) && /36 páginas/.test(ref) && /Acuerdo Ejecutivo No\. 0760-SE-99/.test(ref) && /45 páginas/.test(ref) && /La página que se cita es la hoja del PDF, no la de La Gaceta/.test(ref),
    'Recursos las repite, con las páginas de cada PDF, y avisa que la página citada es la hoja del PDF');
  const listaLey = bloque(pagina, 'paginas-ley'), listaReg = bloque(pagina, 'paginas-reglamento');
  const listasMal = citasMal(sinEtiquetas(listaLey), 'Recursos, Ley').concat(citasMal(sinEtiquetas(listaReg), 'Recursos, Reglamento'));
  ok((listaLey.match(/<li\b/g) || []).length >= 10 && (listaReg.match(/<li\b/g) || []).length >= 8 && !listasMal.length && !/Reglamento/.test(sinEtiquetas(listaLey)) && !/(?<![\p{L}])Ley, (?:arts?|encabezado|firmas)/u.test(sinEtiquetas(listaReg)),
    'y lista los artículos y las páginas que usa de la Ley, por un lado, y del Reglamento, por otro', listasMal.slice(0, 3));

  const sinNorma = preguntas.map(it => ({ it, mal: normaMal(it.norma) })).filter(x => x.mal).map(x => x.it.banco + ' ' + (x.it.k || x.it.q || x.it.term) + ': ' + x.mal);
  ok(preguntas.length >= 130 && !sinNorma.length, 'cada pregunta del examen, del diagnóstico y del laboratorio dice si es de la Ley o del Reglamento y su artículo, que es de los que se leyeron, sin número de página (' + preguntas.length + ')', sinNorma.slice(0, 5));

  const malDatos = [...new Set([].concat(...datos.map(s => citasMal(s, 'contenido'))))];
  ok(cuentaCitas(textoDatos) >= 200 && !malDatos.length, 'ningún dato cita un artículo que no se leyó, ni un numeral que su artículo no tiene, ni calla de qué texto es', malDatos.slice(0, 5));
  const sinSuNorma = CITAS_CON_NORMA.filter(c => !textoDatos.includes(c));
  const situacion = C.situacionData || [];
  const etiquetasMal = [...new Set([].concat(...situacion.map(x => [x.resp].concat(x.opts || []))))].filter(e => !ETIQUETA_FALTA.test(e));
  ok(situacion.length >= 5 && !sinSuNorma.length && !etiquetasMal.length, 'las citas del clasificador de faltas y de los porqués del laboratorio llevan su norma dentro del paréntesis («Reglamento, art. 135», «Ley, art. 39»)', sinSuNorma.concat(etiquetasMal).slice(0, 5));
  const malPagina = [...new Set(citasMal(textoPagina, 'página'))];
  ok(cuentaCitas(textoPagina) >= 150 && !malPagina.length, 'ni la pantalla', malPagina.slice(0, 5));
  const malGuion = [...new Set(citasMal(propioTextos, 'guion'))];
  ok(!malGuion.length, 'ni el guion de la misión', malGuion.slice(0, 5));
  const malFicha = [...new Set(citasMal(textoFicha, 'ficha'))];
  okF(cuentaCitas(textoFicha) >= 20 && !malFicha.length, 'ni la ficha', malFicha.slice(0, 5));

  /* Cada tarjeta de Aprende que enseña un artículo termina diciendo de dónde
     sale. Las tres que no enseñan un dato de los textos no la llevan. */
  const iA = pagina.indexOf('id="s-aprende"'), jA = pagina.indexOf('id="s-estructura"');
  const guia = pagina.slice(iA, jA);
  const tarjetas = guia.split(/<h2[^>]*>/).slice(1).map(t => ({ titulo: sinEtiquetas(t.split('</h2>')[0]), cuerpo: t }));
  const queEnsenan = tarjetas.filter(t => !/lo puedo decidir yo|Cómo se prepara este tema|Lo que estos dos textos no dicen/.test(t.titulo));
  const sinCita = queEnsenan.filter(t => {
    const m = /<p class="fuente-guia">📜 ([^<]*?)\.<\/p>/.exec(t.cuerpo);
    return !m || normaMal(m[1]);
  }).map(t => t.titulo);
  ok(queEnsenan.length >= 26 && tarjetas.length - queEnsenan.length === 3 && !sinCita.length, 'cada tarjeta de Aprende termina con su texto y su artículo (' + queEnsenan.length + ')', sinCita);
  const enlaces = (pagina + fichaHtml).match(/href="[^"]*"/g) || [];
  const reparte = enlaces.filter(h => /_dev\/|\.pdf(\?|#|")/i.test(h));
  ok(!reparte.length, 'ni la misión ni la ficha enlazan la carpeta de fuentes, que no se publica', reparte);

  /* ── 3 · al pie de la letra ────────────────────────────────── */
  titulo('3 · Al pie de la letra, con sus erratas');
  const requisitos = (bloque(pagina, 'requisitos-ingreso').match(/<li\b[\s\S]*?<\/li>/g) || []).map(sinEtiquetas);
  ok(requisitos.length === 5 && requisitos[0] === '«Ser hondureño por nacimiento;»' && requisitos[4] === REQUISITO_5, 'los cinco requisitos de ingreso, y el quinto como está impreso: «Estar escrito en el Escalafón de la carrera docente.»', requisitos[4]);
  ok(/Dice «escrito», no «inscrito»\./.test(textoPagina) && /dice «escrito», no «inscrito»/.test(textoDatos), 'la pantalla y las tarjetas avisan que dice «escrito», no «inscrito»');
  const INSCRITO = /inscrit[oa]s? en el Escalaf/i;
  const inscrito = [['página', textoPagina], ['contenido', textoAfirman], ['guion', propioTextos], ['ficha', textoFicha]].filter(x => INSCRITO.test(x[1])).map(x => x[0]);
  ok(!inscrito.length, 'nada afirma «inscrito en el Escalafón»: esa forma solo vale como opción equivocada de una pregunta', inscrito);
  ok(sinEtiquetas(bloque(pagina, 'cita-63')) === CITA_63, 'el artículo 63 del Reglamento va con su numeración impresa: «4. Director 5. Sub-Director 6. Secretario»', sinEtiquetas(bloque(pagina, 'cita-63')));
  const renumera = tres.filter(([, t]) => /(?<![\p{L}\d])1[.)] ?(?:El )?Director\b/u.test(t)).map(x => x[0]);
  ok(!renumera.length && /«4\. Director, 5\. Sub-Director, 6\. Secretario»/.test(textoDatos) && /No se renumera/.test(textoPagina), 'nadie la renumera a «1. Director», y Recursos dice que no se renumera', renumera);
  ok(textoDe(pagina, 'tabla-prohibiciones-23').includes('2 ' + CITA_23_2), 'el numeral 2 del artículo 23 va como está impreso: «Suspender las valores…»');
  const clases = [['página', textoPagina], ['contenido', textoDatos], ['guion', propioTextos], ['ficha', textoFicha]].filter(x => /suspender las (?:clases|labores|lecciones)/i.test(x[1])).map(x => x[0]);
  ok(!clases.length && /«Suspender las valores»/.test(textoPagina), 'y nadie lo cambia por «Suspender las clases»', clases);
  ok(sinEtiquetas(bloque(pagina, 'cita-29')) === CITA_29, 'el último párrafo del artículo 29 de la Ley va entero: «antes de (1) año» y «diciplinaria»');
  /* Quien cite ese párrafo entre comillas lo cita como está. Fuera de las
     comillas se puede decir con palabras propias («antes de un año»). */
  const citas29 = tres.map(([k, t]) => [k, (t.match(/«[^«»]*movimiento laboral antes de[^«»]*»/g) || []).filter(q => !/antes de \(1\) año/.test(q) || (/disciplinari/.test(q) && !/diciplinari/.test(q)))]).filter(x => x[1].length).map(x => x[0] + ': ' + x[1][0].slice(0, 90));
  ok(!citas29.length, 'ninguna cita entre comillas de ese párrafo lo corrige', citas29);
  ok(sinEtiquetas(bloque(pagina, 'cita-114')) === CITA_114, 'el artículo 114 del Reglamento va al pie de la letra: todo movimiento requiere «la emisión del acuerdo respectivo»');
  ok(sinEtiquetas(bloque(pagina, 'cita-134')) === CITA_134, 'el artículo 134 del Reglamento va con su errata: «1. Leyes; 2. Graves; 3. Muy graves.»', sinEtiquetas(bloque(pagina, 'cita-134')));
  const leves = tres.filter(([, t]) => /1\. Leves; 2\. Graves/.test(t)).map(x => x[0]);
  ok(!leves.length && /imprime «1\. Leyes;»/.test(textoPagina), 'nadie escribe la lista corregida («1. Leves; 2. Graves»), y Recursos anota la errata', leves);
  ok(sinEtiquetas(bloque(pagina, 'cita-138')) === CITA_138, 'el artículo 138 del Reglamento va entero y literal, sin arreglarle la sintaxis');
  const permuta = textoDe(pagina, 'permuta-dos-redacciones');
  ok(permuta.includes('Ley, artículo 27 ' + LEY_27) && permuta.includes('Reglamento, artículo 106 ' + REG_106), 'la permuta temporal va con sus dos redacciones enteras: la de la Ley, artículo 27, y la del Reglamento, artículo 106');
  ok(sinEtiquetas(bloque(pagina, 'cierre-48-tope')) === CIERRE_48_TOPE && sinEtiquetas(bloque(pagina, 'cierre-48-autoridad')) === CIERRE_48_AUTORIDAD, 'el cierre del artículo 48 del Reglamento va con sus dos párrafos: el tope de 30 días y «la autoridad inmediata superior»');
  const sancionesLey = textoDe(pagina, 'tabla-sanciones-ley');
  ok(/1\) Suspensión sin salario, desde treinta y un \(31\) días hasta un \(1\) año; 2\) Traslado a un puesto de menor jerarquía; y 3\) Destitución Ley, art\. 38$/.test(sancionesLey), 'y las tres sanciones de las faltas muy graves van en la tabla de la Ley, artículo 38');
  okF(textoFicha.includes('escrito en el Escalafón') && textoFicha.includes('4. Director 5. Sub-Director 6. Secretario') && textoFicha.includes('Suspender las valores') && textoFicha.includes('1. Leyes') && textoFicha.includes('convertirán en definitivas') && textoFicha.includes('reintegrarse'),
    'la ficha copia igual: «escrito en el Escalafón», «4. Director 5. Sub-Director 6. Secretario», «Suspender las valores», «1. Leyes» y las dos redacciones de la permuta');

  /* ── 4 · los dos artículos 141 ─────────────────────────────── */
  titulo('4 · Los dos «ARTÍCULO 141» y la destitución');
  const dos141 = bloque(pagina, 'los-dos-141');
  const cajas141 = (dos141.match(/<h4>[\s\S]*?<\/h4>\s*<p>[\s\S]*?<\/p>/g) || []).map(c => ({ nombre: sinEtiquetas((/<h4>([\s\S]*?)<\/h4>/.exec(c) || [])[1]), cita: sinEtiquetas((/<p>([\s\S]*?)<\/p>/.exec(c) || [])[1]) }));
  ok(cajas141.length === 2 && cajas141[0].nombre === 'Primer «ARTÍCULO 141»' && cajas141[0].cita === PRIMER_141 && cajas141[1].nombre === 'Segundo «ARTÍCULO 141»' && cajas141[1].cita === SEGUNDO_141,
    'los dos «ARTÍCULO 141» van por separado y literales: el primero con las tres amonestaciones y el segundo cortado en «; y,»', cajas141.map(c => c.nombre + ' ' + c.cita.slice(-45)));
  ok(dos141.length > 200 && !/destituci/i.test(dos141) && /No hay numeral 3\./.test(sinEtiquetas(dos141)), 'dentro de esas dos cajas no aparece la destitución, y se dice que no hay numeral 3');
  /* La cita del segundo, esté donde esté, termina donde termina el impreso. */
  const completado = [['página', textoPagina], ['contenido', textoDatos], ['ficha', textoFicha]].map(([k, t]) => [k, (t.match(/«Las faltas muy grave se sancionarán[^«»]*»/g) || []).filter(q => !/; y,»$/.test(q) || /destituci/i.test(q) || /\b3[.)]/.test(q))]).filter(x => x[1].length).map(x => x[0] + ': …' + x[1][0].slice(-60));
  ok(!completado.length, 'nadie completa la cita del segundo artículo 141 con un tercer numeral', completado);
  const dice141 = Object.keys(frases).map(k => [k, frases[k].filter(o => /141/.test(o) && /destituci/i.test(o) && !NIEGA_141.test(o))]).filter(x => x[1].length && x[0] !== 'ficha').map(x => x[0] + ': «' + x[1][0].slice(0, 160) + '»');
  ok(!dice141.length, 'ninguna oración de la pantalla, de los datos ni del guion dice que el artículo 141 del Reglamento incluye la destitución', dice141);
  const dice141Ficha = frases.ficha.filter(o => /141/.test(o) && /destituci/i.test(o) && !NIEGA_141.test(o));
  okF(/141/.test(textoFicha) && !dice141Ficha.length && /no imprime la destitución/.test(textoFicha), 'ni de la ficha, que también avisa que no la imprime', dice141Ficha.slice(0, 1).map(o => o.slice(0, 160)));
  ok(textoPagina.includes(AVISO_141 + ' La tercera sanción de las faltas muy graves está en la Ley, artículo 38.') && /El Reglamento no imprime la tercera sanción de las faltas muy graves: está solo en la Ley\./.test(textoPagina),
    'la pantalla lo dice con todas las letras: el Reglamento, en su artículo 141, no imprime la destitución; está en la Ley, artículo 38');
  /* Ninguna pregunta puede dar por buena la destitución citando el 141, ni dar
     por cierto que el segundo trae tres sanciones. */
  const preg141 = examen.concat(diag).filter(it => {
    const v = vista(it), del141 = /141/.test(v.lee) || /Reglamento, art\. 141/.test(it.norma || '');
    if (!del141) return false;
    if (/destituci/i.test(v.bien) && !/Ley, art\. 38/.test(it.norma || '')) return true;
    return it.a === true && /141/.test(it.q) && /tres sanciones|tercera sanci|destituci|complet|un solo art/i.test(it.q);
  }).map(it => it.k);
  ok(examen.concat(diag).some(it => /141/.test(vista(it).lee)) && !preg141.length, 'y ninguna pregunta da por bueno que el 141 trae la destitución, tres sanciones o un solo artículo', preg141);

  /* ── 5 · al director no se le inventan facultades ──────────── */
  titulo('5 · Al director del centro no se le inventan facultades');
  const inventa = Object.keys(frasesAfirman).filter(k => k !== 'ficha').map(k => [k, frasesAfirman[k].filter(o => DIRECTOR_PUEDE.test(o) && !LO_NIEGA.test(o))]).filter(x => x[1].length).map(x => x[0] + ': «' + x[1][0].slice(0, 170) + '»');
  ok(!inventa.length, 'ninguna frase de la pantalla, de los datos ni del guion dice que el director del centro otorga, autoriza, multa, suspende, traslada, destituye o sanciona', inventa);
  const inventaFicha = frases.ficha.filter(o => DIRECTOR_PUEDE.test(o) && !LO_NIEGA.test(o));
  okF(textoFicha.length > 2000 && !inventaFicha.length, 'ni de la ficha', inventaFicha.slice(0, 1).map(o => o.slice(0, 170)));
  const faltan = CUATRO_NOMBRES.filter(n => !textoPagina.includes('«' + n + '»') || !textoDatos.includes(n));
  ok(!faltan.length, 'la pantalla y los datos conservan los cuatro nombres del texto: «autoridad inmediata superior», «jefe inmediato superior», «Director Distrital» y «Director Departamental»', faltan);
  okF(CUATRO_NOMBRES.every(n => textoFicha.includes(n)), 'y la ficha también', CUATRO_NOMBRES.filter(n => !textoFicha.includes(n)));
  /* «Para un centro oficial»: la Ley, en su artículo 39, sí escribe «el
     Director» entre quienes aplican las sanciones en los centros privados. */
  const AVISO = /no escriben «el director del centro»(?: para un centro oficial)?: escriben «autoridad inmediata superior», «jefe inmediato superior», «Director Distrital» o «Director Departamental»/;
  const cabezaLab = textoDe(pagina, 's-lab');
  const introLab = (C.laboratorioDirector || {}).intro || '';
  ok(AVISO.test(cabezaLab) && /centro oficial/.test(cabezaLab) && AVISO.test(introLab) && /centro oficial/.test(introLab), 'el laboratorio avisa, arriba, que para un centro oficial esos artículos no escriben «el director del centro»');
  const noDicen = textoDe(pagina, 'no-esta-en-los-textos');
  ok(/No escriben «el director del centro» al hablar de quién califica los permisos ni de quién sanciona en un centro oficial\./.test(noDicen) && /Solo para los centros educativos privados la Ley escribe «el Director» entre quienes aplican las sanciones \(Ley, art\. 39\)/.test(noDicen) &&
    /No traen la lista de funciones del director\./.test(noDicen) && /Ninguno de los dos escribe «el director del centro»\. Esta misión no afirma que esa autoridad sea usted/.test(textoPagina),
    'la sección Aprende lo repite: en un centro oficial no escriben «el director del centro» (la Ley solo lo escribe para los privados), no traen la lista de sus funciones y la misión no afirma que esa autoridad sea usted');
  const quienSanciona = bloque(pagina, 'tabla-quien-sanciona');
  const filasSancion = (quienSanciona.match(/<tr><td>[\s\S]*?<\/tr>/g) || []).map(tr => (tr.match(/<td>([\s\S]*?)<\/td>/g) || []).map(sinEtiquetas));
  ok(/<th>Ley, art\. 39<\/th><th>Reglamento, arts\. 142 y 143<\/th>/.test(quienSanciona) && filasSancion.length === 3 &&
    JSON.stringify(filasSancion[0]) === JSON.stringify(['Leve', '«la autoridad inmediata superior»', '«su jefe inmediato superior»']) &&
    filasSancion[1][1] === '«la administración departamental o central de recursos humanos, según su competencia y jurisdicción»' && filasSancion[1][2] === '«el Director Distrital»' &&
    filasSancion[2][2] === '«el Director Departamental o través de la Sub-Gerencia de Recursos Humanos Docentes»',
    'la tabla de quién sanciona pone una columna para la Ley y otra para el Reglamento, cada una con las palabras de su texto', filasSancion.map(f => f.join(' | ').slice(0, 80)));
  ok(/ninguna de estas líneas escribe «el director del centro»/.test(textoPagina) && /no afirma que quien dirige un centro pueda multar, suspender, trasladar ni destituir/.test(textoPagina), 'y debajo dice que ninguna escribe «el director del centro» y que la misión no afirma que pueda multar, suspender, trasladar ni destituir');
  const quien = (bloque(pagina, 'tabla-quien').match(/<tr><td>[\s\S]*?<\/tr>/g) || []).map(tr => (tr.match(/<td>([\s\S]*?)<\/td>/g) || []).map(sinEtiquetas));
  const quienMal = quien.filter(f => f.length !== 3 || /director(?:a)? del centro|(?<![\p{L}])usted(?![\p{L}])|^(?:El|La) director(?:a)?$/iu.test(f[1]) || normaMal(f[2])).map(f => f[0]);
  ok(quien.length >= 8 && !quienMal.length, 'en la tabla «quién hace qué», ninguna fila pone al director del centro ni a «usted», y cada una cita su artículo (' + quien.length + ')', quienMal);
  /* Los casos. La decisión correcta nombra el texto o el artículo; la que
     aplica una regla de «la autoridad inmediata superior» lo dice con su
     condición, y ninguna pone en primera persona una pena o una permuta. */
  const buenas = lab.map(c => ({ c, b: (c.opciones || []).find(o => o.ok) || {} }));
  const sinArticulo = buenas.filter(x => !/(?<![\p{L}])(?:Ley|Reglamento|artículo|art\.|numeral)(?![\p{L}])/u.test(String(x.b.t) + ' ' + String(x.b.porque))).map(x => x.c.k);
  ok(lab.length >= 12 && lab.every(c => !normaMal(c.norma)) && !sinArticulo.length, 'cada caso del laboratorio cita el artículo que lo resuelve, y la razón de la decisión correcta nombra el texto o el artículo (' + lab.length + ')', sinArticulo);
  const sinCondicion = buenas.filter(x => {
    const todo = String(x.b.t) + ' ' + String(x.b.porque);
    if (YO_NUNCA.test(String(x.b.t))) return true;
    if (YO_SI_LO_SOY.test(String(x.b.t)) && !SI_USTED_LO_ES.test(todo)) return true;
    return /«(?:la )?autoridad inmediata superior»|«(?:su )?jefe inmediato superior»/.test(String(x.b.porque)) && !SI_USTED_LO_ES.test(String(x.b.porque));
  }).map(x => x.c.k);
  ok(buenas.some(x => SI_USTED_LO_ES.test(String(x.b.porque))) && !sinCondicion.length, 'ninguna decisión correcta multa, suspende, traslada, destituye ni autoriza una permuta, y la que aplica una regla de «la autoridad inmediata superior» lo dice con su condición: «si usted es esa autoridad»', sinCondicion);
  ok(/Eso no sale de la Ley ni del Reglamento\. /.test(propio) && /Así se aplica la norma\. /.test(propio), 'y el laboratorio responde con «así se aplica la norma» o «eso no sale de la Ley ni del Reglamento», no con lo que «debe» hacer un director');

  /* ── 6 · la Ley y el Reglamento no se igualan ──────────────── */
  titulo('6 · La Ley y el Reglamento no se igualan');
  const frente = (bloque(pagina, 'tabla-ley-reglamento').match(/<tr><td>[\s\S]*?<\/tr>/g) || []).map(tr => (tr.match(/<td>([\s\S]*?)<\/td>/g) || []).map(sinEtiquetas));
  const frenteMal = frente.filter(f => f.length !== 3 || !/\(Ley, arts?\. [^)]*\)$/.test(f[1]) || !/\(Reglamento, arts?\. [^)]*\)$/.test(f[2])).map(f => f[0]);
  ok(frente.length >= 5 && !frenteMal.length && ['Permuta temporal', 'Sanciones de las faltas muy graves', 'Quién sanciona la falta leve'].every(x => frente.some(f => f[0] === x)),
    'la tabla «frente a frente» pone cada asunto con lo que dice la Ley y lo que dice el Reglamento, cada lado con su artículo (' + frente.length + ')', frenteMal);
  ok(/<h2>[^<]*Permutas: dos redacciones que no dicen lo mismo<\/h2>/.test(pagina) && /Aquí tampoco coinciden las palabras de los dos textos\./.test(textoPagina), 'la pantalla dice que las dos redacciones no dicen lo mismo, en la permuta y en quién sanciona');
  /* En el juego de «Ley o Reglamento», cada dato en su columna. */
  const grupoLR = (C.classGroups || []).find(g => g.colA === 'ley' && g.colB === 'reg') || { words: [] };
  const donde = w => (/reintegr|141|Director Distrital|Director Departamental|jefe inmediato|tabla de días|50 %/.test(w) ? 'reg' : /se convierte en definitiva|destituci|administración departamental o central|treinta días en el año|en el curso de un año/.test(w) ? 'ley' : '');
  const cruzadas = grupoLR.words.filter(w => donde(w.w) && donde(w.w) !== w.t).map(w => w.w);
  ok(grupoLR.words.length >= 8 && grupoLR.words.filter(w => donde(w.w)).length >= 6 && !cruzadas.length, 'en el juego de clasificar «Ley o Reglamento», cada dato está en la columna de su texto', cruzadas);
  /* Y las preguntas: lo que solo dice un texto se cita de ese texto. */
  const cruces = preguntas.filter(it => {
    const v = vista(it), n = it.norma || '', bien = Array.isArray(it.opciones) ? String((it.opciones.find(o => o.ok) || {}).t) : v.bien;
    if (/reintegr/i.test(bien) && !/Reglamento, art\. 106/.test(n)) return true;
    if (/se conviert\w+ en definitiva/i.test(bien) && !/Ley, art\. 27/.test(n)) return true;
    if (/destituci/i.test(bien) && !/Ley, art\. 38/.test(n)) return true;
    if (it.tema === 'disc' && /Director Distrital|jefe inmediato superior/.test(bien) && !/Reglamento, arts?\. 14[23]/.test(n)) return true;
    if (/administración departamental o central/.test(bien) && !/Ley, art\. 39/.test(n)) return true;
    return false;
  }).map(it => it.k);
  ok(!cruces.length, 'ninguna pregunta cita de un texto lo que solo dice el otro: la obligación de reintegrarse es del Reglamento (art. 106); la permuta que se vuelve definitiva y la destitución, de la Ley (arts. 27 y 38)', cruces);

  /* Los dos plazos de prescripción. La Ley da noventa días; el Reglamento,
     treinta días hábiles a la autoridad nominadora. Se enseñan los dos, y
     quien pregunta por uno dice de qué texto lo pide: sin eso, la pregunta
     tendría dos respuestas. */
  ok(guia.includes('id="prescripcion-reglamento"') && textoDe(pagina, 'prescripcion-reglamento').includes('La prescripción, según el Reglamento ' + REG_159) && /La prescripción, según la Ley «Las faltas y sanciones prescribirán en noventa \(90\) días/.test(textoPagina) && /Los dos textos no dan el mismo plazo de prescripción/.test(textoPagina),
    'la sección Aprende enseña los dos plazos de prescripción: los noventa días de la Ley y los treinta días hábiles del Reglamento, y dice que no son el mismo');
  const filaPlazo = frente.find(f => /^Plazo para sancionar$/.test(f[0])) || [];
  ok(/noventa \(90\) días[^|]*\(Ley, art\. 41\)$/.test(filaPlazo[1] || '') && /treinta \(30\) días hábiles[^|]*\(Reglamento, art\. 159\)$/.test(filaPlazo[2] || ''), 'y la tabla «frente a frente» trae la fila del plazo, con el artículo 41 de la Ley y el 159 del Reglamento', filaPlazo);
  const NOVENTA = /(?<![\p{L}\d])(?:noventa|90)(?![\p{L}\d])/iu, TREINTA_HABILES = /(?:treinta|30|\(30\)) días hábiles/i;
  const plazoMal = examen.concat(diag).filter(it => {
    const v = vista(it), todo = v.lee + ' ' + v.bien + ' ' + (Array.isArray(it.o) ? it.o.join(' ') : '');
    if (!/prescri/i.test(todo)) return false;
    if (NOVENTA.test(todo) && !(/Según la Ley/i.test(v.lee) && /Ley, art\. 41/.test(it.norma || ''))) return true;
    return TREINTA_HABILES.test(todo) && !(/Según el Reglamento/i.test(v.lee) && /Reglamento, art\. 159/.test(it.norma || ''));
  }).map(it => it.k);
  const piden = examen.concat(diag).filter(it => /prescri/i.test(vista(it).lee + ' ' + vista(it).bien) && NOVENTA.test(vista(it).lee + ' ' + vista(it).bien));
  ok(piden.length >= 2 && !plazoMal.length, 'toda pregunta del examen o del diagnóstico que pide los noventa días dice «Según la Ley» y cita su artículo 41; la que pida los treinta días hábiles, «Según el Reglamento» (' + piden.length + ')', plazoMal);
  /* En los juegos basta con que la pregunta nombre el texto. */
  const juegoMal = cadenas([C.qzData, C.cmpData, C.completeTaskDB, C.explainQuestions].map(b => (b || []).map(x => x.q || x.s || ''))).filter(q => /prescri/i.test(q) && !/(?<![\p{L}])(?:Ley|Reglamento)(?![\p{L}])/u.test(q));
  ok(!juegoMal.length, 'y en los juegos, la pregunta sobre la prescripción nombra de qué texto es', juegoMal);

  /* ── 7 · el centro es inventado ────────────────────────────── */
  titulo('7 · El centro del caso es inventado, y se dice');
  ok(/Cerro Azul»\. Ese centro es inventado/.test(cabezaLab) && /Cerro Azul, un centro inventado/.test((C.laboratorioDirector || {}).intro || '') && /\(La escena es inventada\.\)/.test(textoPagina) && /Cerro Azul, que es inventado/.test(propio),
    'el laboratorio dice que el Centro de Educación Básica Cerro Azul es inventado, y la escena de entrada también lo dice');
  okF(/Cerro Azul/.test(textoFicha) ? /Cerro Azul[^.]*son inventados|INVENTADOS?\b[^.]*\.? ?[^.]*Cerro Azul|Cerro Azul[^.]*inventad/.test(textoFicha) : textoFicha.length > 2000, 'y la ficha, si nombra el centro, dice que es inventado');
  const centros = tres.map(([k, t]) => [k, (t.match(/\b(?:Centro Educativo|Centro de Educación Básica|Instituto|Escuela|Jardín de Niños|Colegio) [A-ZÁÉÍÓÚ][\p{L}]+(?: (?:(?:de|del|la|los) )?[A-ZÁÉÍÓÚ][\p{L}]+)*/gu) || []).filter(n => !/Cerro Azul|^Colegios? Magisterial|^Instituto Nacional de Previsión/.test(n))]).filter(x => x[1].length).map(x => x[0] + ': ' + x[1][0]);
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
  ok(sel.every(q => q.o.length === 4) && Math.max(...reparto) <= sel.length * 0.4, 'la correcta de la selección está repartida: ninguna letra pasa del 40 %', reparto);
  const vf = diag.filter(q => q.tipo === 'vf'), ciertas = vf.filter(q => q.a === true).length;
  ok(ciertas >= vf.length * 0.35 && ciertas <= vf.length * 0.65, 'y el verdadero o falso no se inclina a un lado', ciertas + ' de ' + vf.length);
  const temasD = C.temasDirectiva || [];
  const temasMal = temasD.filter(t => !t.nombre || normaMal(t.normas) || !titulosGuia(pagina).includes(sitio(t.seccion))).map(t => t.id + ': ' + (normaMal(t.normas) || t.seccion));
  ok(temasD.map(t => t.id).join() === TEMAS.join() && !temasMal.length, 'los cuatro temas dicen su nombre, sus artículos y una tarjeta de Aprende que existe', temasMal);
  ok(/id="s-diagnostico"/.test(pagina) && /La meta aquí es 100\./.test(propio) && !/\b75\b/.test(propio), 'tiene su pestaña, dice que la meta es 100 y no nombra un listón de aprobado');

  /* ── 9 · el laboratorio ────────────────────────────────────── */
  titulo('9 · El laboratorio: aplique la Ley y el Reglamento en su centro');
  const malArmados = lab.filter(c => !(c.k && c.titulo && c.situacion && c.pregunta === '¿Qué hace usted?' && Array.isArray(c.opciones) && c.opciones.length >= 3 && c.opciones.filter(o => o.ok).length === 1 && c.opciones.every(o => o.t && o.porque))).map(c => c.k);
  ok(lab.length >= 12 && !malArmados.length, 'cada caso trae su situación, «¿Qué hace usted?», una sola decisión correcta y la razón de cada opción', malArmados);
  ok(TEMAS.every(t => lab.some(c => c.tema === t)) && new Set(lab.map(c => c.k)).size === lab.length, 'hay casos de los cuatro temas, y ninguno repite su clave');
  const sitioBuena = [0, 1, 2].map(i => lab.filter(c => c.opciones.findIndex(o => o.ok) === i).length);
  ok(Math.max(...sitioBuena) <= Math.ceil(lab.length * 0.45), 'la decisión correcta no está siempre en el mismo sitio', sitioBuena);
  ok(/🧪 Laboratorio: aplique la Ley y el Reglamento en su centro/.test(textoPagina) && (C.laboratorioDirector || {}).titulo === 'Aplique la Ley y el Reglamento en su centro', 'y la pestaña se llama como el laboratorio');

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

  /* ── 11 · los artículos en orden, y Recursos ───────────────── */
  titulo('11 · Las secciones, los artículos en orden y Recursos');
  const sinSeccion = SECCIONES.filter(s => !new RegExp('<div class="sec[^"]*" id="' + s + '"').test(pagina) || !new RegExp('data-s="' + s + '"').test(pagina));
  ok(!sinSeccion.length, 'la página trae sus ' + SECCIONES.length + ' secciones, cada una con su pestaña', sinSeccion);
  /* Cuando la pantalla manda a «la pestaña Tal», esa pestaña existe con ese
     nombre: si se le cambia el rótulo, la frase que manda allí queda suelta. */
  const pestanas = (pagina.match(/<button[^>]*class="nav-t[^"]*"[^>]*>[\s\S]*?<\/button>/g) || []).map(b => sinEtiquetas(b).replace(/^[^\p{L}]+/u, ''));
  const mandan = (textoPagina.match(/de la pestaña [\p{Lu}][\p{L} ]+?(?=[,.;:)]| los | la | el )/gu) || []).map(x => x.replace('de la pestaña ', ''));
  const sueltas = mandan.filter(n => !pestanas.includes(n));
  ok(pestanas.length >= SECCIONES.length && mandan.length >= 1 && !sueltas.length, 'cuando la pantalla manda a una pestaña por su nombre, esa pestaña se llama así', { mandan, sueltas });
  const camino = (bloque(pagina, 'camino-articulos').match(/<li>[\s\S]*?<\/li>/g) || []).map(li => (/<span class="norma">([^<]+)<\/span>/.exec(li) || [])[1] || '');
  const caminoMal = camino.filter(n => normaMal(n));
  const orden = camino.map(n => n.split(',')[0]).join(' ');
  ok(camino.length >= 12 && !caminoMal.length && /^(?:Ley )+(?:Reglamento ?)+$/.test(orden + ' '), 'el camino de los artículos va en orden, primero los de la Ley y después los del Reglamento, cada paso con sus artículos (' + camino.length + ')', caminoMal.length ? caminoMal : orden);
  const impreso = textoDe(pagina, 'asi-esta-impreso');
  const erratas = textoDe(pagina, 'docente-erratas');
  ok([/«Estar escrito en el Escalafón»/, /«antes de \(1\) año» y «diciplinaria»/, /«Suspender las valores»/, /4, 5 y 6 para numerar/, /«1\. Leyes;»/, /Dos «ARTÍCULO 141», y el segundo cortado en «; y,»/, /«o través de»/].every(r => r.test(impreso)),
    'la lista «así está impreso» junta las erratas que se copian tal cual');
  ok(/imprime «Estar escrito en el Escalafón de la carrera docente»/.test(erratas) && /psicosométrica/.test(erratas) && /«diciplinaria»/.test(erratas) && /imprime «Suspender las valores»/.test(erratas) && /numera 4, 5 y 6\. No se renumera/.test(erratas) && /imprime «1\. Leyes;»/.test(erratas) &&
    /art\. 138, pág\. 27: su sintaxis no deja claro/.test(erratas) && /hay dos artículos con ese número\. El segundo termina en «; y,» y no trae un tercer numeral/.test(erratas) && /imprime «o través de»/.test(erratas),
    'Recursos anota los detalles del impreso, uno por uno, con su artículo y su página: «escrito», «diciplinaria», «las valores», 4-5-6, «Leyes», la sintaxis del 138, los dos 141 y «o través de»');
  const pendientes = textoDe(pagina, 'docente-pendientes');
  ok(/La fecha y el número de La Gaceta en que se publicó la Ley/.test(pendientes) && /reformas posteriores/.test(pendientes) && /siguen vigentes/.test(pendientes) && /Qué redacción prevalece/.test(pendientes) && /Manual de Puestos y Salarios/.test(pendientes) && /«la autoridad inmediata superior»/.test(pendientes) && /convocatoria y el temario del concurso de 2027/.test(pendientes),
    'y las fuentes pendientes: La Gaceta de la Ley, las reformas y la vigencia, qué redacción prevalece, el Manual de Puestos y Salarios, quién es la autoridad inmediata superior y el temario');
  ok(recursos.includes('../../' + FICHA), 'la misión enlaza su ficha desde Recursos');
  ok(recursos.includes('../directiva-d01-concurso/d01-concurso.html') && /directiva-d08-[^"]*\.html/.test(recursos) && recursos.includes('../directiva-pec-guia-2008/pec-guia-2008.html') && recursos.includes('../directiva-d14-evaluacion-0158/d14-evaluacion-0158.html'), 'y las otras cuatro misiones del concurso');
  ok(/id="tarea-permisos"/.test(pagina) && /id="tarea-camino"/.test(pagina), 'y la pestaña Tareas trae las dos tareas largas');

  /* ── 12 · el lenguaje ──────────────────────────────────────── */
  titulo('12 · De usted, sin guiones largos y sin marca de grado');
  const textos = { 'página': textoPagina, contenido: textoDatos, guion: propio };
  const conGuion = Object.keys(textos).filter(k => /[—–]/.test(textos[k]));
  ok(!conGuion.length, 'ni un guion largo en la página, los datos ni el guion', conGuion);
  const tutea = t => { const m = TUTEO.exec(t) || TUTEO_ORDEN.exec(t); return m ? '«' + t.slice(Math.max(0, m.index - 25), m.index + 30).replace(/\s+/g, ' ') + '»' : null; };
  const tuteos = [['página', textoPagina], ['contenido', textoDatos], ['guion', propioTextos]].map(([k, t]) => (tutea(t) ? k + ': ' + tutea(t) : null)).filter(Boolean);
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
  /* «nivel primario de primera clase» o «igual nivel» sí se leen: son
     palabras de los textos. Lo que no puede haber es la marca que dice para
     qué grado es la misión: la etiqueta «Grado:» o «Nivel:», el «6º» de las
     insignias del catálogo, un «misión para … grado», ni un grado en el
     título o en la portada. */
  const marca = /\b(Grado|Nivel):|\d\s*\.?\s*º|\b(?:[Mm]isión|[Ff]icha|[Hh]oja|[Aa]ctividad)\b[^.]{0,25}\bpara (?:el |la )?(?:\d|primer|segundo|tercer|cuarto|quinto|sexto|séptimo|octavo|noveno|décimo|undécimo|duodécimo)[^.]{0,8}grado/;
  const portada = sinEtiquetas((/<title>[\s\S]*?<\/title>/.exec(pagina) || [''])[0] + ' ' + ((/<header class="hero"[\s\S]*?<\/header>/.exec(pagina) || [''])[0]));
  ok(!marca.test(textoPagina) && portada.length > 40 && !/\d\s*[°º]|\bgrado\b|\bciclo\b/i.test(portada), 'la pantalla no lleva una marca de grado, ni en la portada ni en el cuerpo', [marca.exec(textoPagina)].filter(Boolean).map(m => m[0]));
  const cabezaFicha = sinEtiquetas((/<div class="f-meta">[\s\S]*?<\/div>/.exec(ficha) || [''])[0]);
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
  okF(/Decreto No 136-97/.test(textoFicha) && /Acuerdo Ejecutivo No\. 0760-SE-99/.test(textoFicha), 'dice sus dos fuentes: el Decreto No 136-97 y el Acuerdo Ejecutivo No. 0760-SE-99');
  okF(/pendiente/i.test(textoFicha) && /Manual de Puestos y Salarios/.test(textoFicha), 'y lo que queda pendiente, que no sale de esos dos textos');
  const renglones = (ficha.match(/<div class="renglones">/g) || []).length;
  okF(renglones >= 1 && /Mi camino al 100 %/.test(textoFicha) && /Pauta de Respuestas/.test(textoFicha), 'trae un taller para escribir, la tabla del camino al 100 % y la pauta');

  /* ── 14 · el sello ─────────────────────────────────────────── */
  titulo('14 · El sello de la misión');
  const sellos = ['../../js/motor-mision.js', 'js/contenido.js', 'js/d03-estatuto-propio.js'].map(g => (new RegExp('<script src="' + g.replace(/[.\/]/g, '\\$&') + '\\?v=(\\d+)"').exec(pagina) || [])[1]);
  const delSw = +(/CACHE_NAME = 'meta-app-v(\d+)'/.exec(a.publicos['sw.js'] || '') || [])[1];
  ok(sellos.every(Boolean) && new Set(sellos).size === 1 && +sellos[0] <= delSw, 'el motor, el contenido y el guion propio llevan el mismo sello, y no es mayor que el del service worker', { pagina: sellos, sw: delSw });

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
    /* La ficha se arma aparte. Si todavía no está, la sonda no revienta: sale
       roja en las filas de la ficha, que es lo que hay que ver. */
    ficha: existe(FICHA) ? lee(FICHA) : '',
    catalogo: lee('js/data/misiones.js'),
    maestro: lee(CATALOGO_MAESTRO),
    leeme: lee(LEEME),
    publicos,
    hayLey: existe(PDF_LEY),
    hayReg: existe(PDF_REG),
    hayQr: existe(QR)
  };
}

/* ── el ensayo: cada regla, rota a propósito ─────────────────── */
function copia(a) {
  const c = Object.assign({}, a);
  c.publicos = Object.assign({}, a.publicos);
  return c;
}
/* Cambia un trozo y avisa si el trozo no estaba: un ensayo que no rompe nada
   sale «verde» y parece que la regla no vigila, cuando lo que falló fue el
   ensayo. */
function cambia(txt, de, a) {
  if (typeof de === 'string' ? !txt.includes(de) : !de.test(txt)) throw new Error('el ensayo no encontró qué romper: ' + de);
  return txt.replace(de, a);
}
const H2_INGRESO = '<h2>🚪 Ingreso a la carrera docente</h2>';
const dice = frase => a => { a.pagina = cambia(a.pagina, H2_INGRESO, H2_INGRESO + '<p>' + frase + '</p>'); };
const diceFicha = frase => a => { a.ficha = cambia(a.ficha, '</body>', '<p>' + frase + '</p></body>'); };
const MC_ESCRITO = "k:'mc-escrito-escalafon',tema:'ingr',norma:'Ley, art. 7, numeral 5'";
const FICHA_SI = true;

const ENSAYOS = [
  /* 1 */
  ['la misión entra al catálogo del alumno', /no está en el catálogo del alumno/, a => { a.catalogo = cambia(a.catalogo, 'const MISSIONS = [', "const MISSIONS = [\n  { id: 9999, title: 'Estatuto del Docente', url: '" + PAGINA + "' },"); }],
  ['una ruta la toma como etapa', /ni en ninguna otra ruta/, a => { a.catalogo = cambia(a.catalogo, /const RUTAS = (\{|\[)/, m => m + (m.endsWith('{') ? " directiva: { nombre: 'Directiva' }," : " { id: 'directiva' },")); }],
  ['la portada la enlaza a la vista del alumno', /que abre el alumno o la familia/, a => { a.publicos['index.html'] += '<a href="' + PAGINA + '">D03</a>'; }],
  ['el índice público de fichas lista su ficha', /que abre el alumno o la familia/, a => { a.publicos['fichas/index.html'] += '<a href="ficha-' + SLUG + '.html">D03</a>'; }],
  ['el service worker la guarda para todos', /que abre el alumno o la familia/, a => { a.publicos['sw.js'] += "\n// '" + PAGINA + "'"; }],
  ['la misión se cuelga también de otra área', /solo desde ella/, a => { a.maestro = cambia(a.maestro, "url: '" + OTRO_TEMA_URL + "'", "url: '" + PAGINA + "'"); }],
  ['en el área se le quita el «D03»', /título entero/, a => { a.maestro = cambia(a.maestro, "t: '" + TITULO_AREA + "'", "t: '" + TITULO + "'"); }],
  ['la misión se pone antes de D14', /después de D01, de D08/, a => { a.maestro = cambia(a.maestro, "{ t: 'D14 · Evaluación de los aprendizajes y Acuerdo 0158-SE-2025'", "{ t: 'D99 · Otra'"); a.maestro = cambia(a.maestro, "{ t: '" + TITULO_AREA + "'", "{ t: 'D14 · Evaluación de los aprendizajes y Acuerdo 0158-SE-2025', s: '', url: 'misiones/x/x.html' },\n      { t: 'D03 · quitada'"); a.maestro = cambia(a.maestro, "{ t: 'D99 · Otra'", "{ t: '" + TITULO_AREA + "', s: '', url: '" + PAGINA + "' },\n      { t: 'D99 · Otra'"); a.maestro = cambia(a.maestro, /\{ t: 'D03 · quitada',[\s\S]*?url: 'misiones\/directiva-d03-estatuto\/d03-estatuto\.html' \},/, ''); }],
  ['el tema «Estatuto del Docente: sus derechos» se enlaza a esta misión', /sigue en el área de leyes/, a => { a.maestro = cambia(a.maestro, "url: '" + OTRO_TEMA_URL + "'", "url: '" + PAGINA + "'"); }],
  ['a ese tema se le cambia el texto', /sigue en el área de leyes/, a => { a.maestro = cambia(a.maestro, "s: 'Los nueve trámites de su carrera", "s: 'El Estatuto visto desde la dirección"); }],
  ['la página pierde el candado', /lleva el candado, el primero/, a => { a.pagina = cambia(a.pagina, /<script src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }],
  ['la página se deja listar por los buscadores', /no la listen$/, a => { a.pagina = cambia(a.pagina, '<meta name="robots" content="noindex">', ''); }],
  ['la página carga el registro de avance del alumno', /no carga el registro/, a => { a.pagina = cambia(a.pagina, '</body>', '<script src="../../js/metas-registro.js"></script></body>'); }],
  ['la página pide una letra a Google Fonts', /ningún CSS ni ninguna letra de fuera/, a => { a.pagina = cambia(a.pagina, '</head>', '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter"></head>'); }],
  ['la página bloquea el zoom', /no le quita el zoom/, a => { a.pagina = cambia(a.pagina, 'content="width=device-width, initial-scale=1.0"', 'content="width=device-width, initial-scale=1.0, user-scalable=no"'); }],
  /* 2 */
  ['el Reglamento deja de estar entre las fuentes', /están en _dev\/leyes/, a => { a.hayReg = false; }],
  ['la pantalla le cambia el número al decreto', /presenta las dos fuentes enteras/, a => { a.pagina = cambia(a.pagina, 'Poder Legislativo, Decreto No 136-97.', 'Poder Legislativo, Decreto No 136-96.'); }],
  ['una pregunta del examen vuelve a llevar su página', /dice si es de la Ley o del Reglamento y su artículo/, a => { a.contenido = cambia(a.contenido, MC_ESCRITO, "k:'mc-escrito-escalafon',tema:'ingr',norma:'Ley, art. 7, numeral 5, pág. 4'"); }],
  ['una pregunta del examen cita un numeral que su artículo no tiene', /dice si es de la Ley o del Reglamento y su artículo/, a => { a.contenido = cambia(a.contenido, MC_ESCRITO, "k:'mc-escrito-escalafon',tema:'ingr',norma:'Ley, art. 7, numeral 9'"); }],
  ['una pregunta calla si es de la Ley o del Reglamento', /dice si es de la Ley o del Reglamento y su artículo/, a => { a.contenido = cambia(a.contenido, MC_ESCRITO, "k:'mc-escrito-escalafon',tema:'ingr',norma:'art. 7, numeral 5'"); }],
  ['una pregunta cita un artículo de la Ley que no se leyó', /dice si es de la Ley o del Reglamento y su artículo/, a => { a.contenido = cambia(a.contenido, MC_ESCRITO, "k:'mc-escrito-escalafon',tema:'ingr',norma:'Ley, art. 50, numeral 5'"); }],
  ['una pregunta le pone a la Ley un artículo del Reglamento', /dice si es de la Ley o del Reglamento y su artículo/, a => { a.contenido = cambia(a.contenido, "k:'mc-graves-distrital',fuente:'Guía (Aprende): Quién aplica la sanción',tema:'disc',norma:'Reglamento, art. 143'", "k:'mc-graves-distrital',fuente:'Guía (Aprende): Quién aplica la sanción',tema:'disc',norma:'Ley, art. 143'"); }],
  ['un caso del laboratorio cita un artículo que no se leyó', /dice si es de la Ley o del Reglamento y su artículo/, a => { a.contenido = cambia(a.contenido, "],norma:'Reglamento, arts. 107 y 114'}", "],norma:'Reglamento, arts. 107 y 180'}"); }],
  ['un dato le pone al Reglamento el artículo 38 de la Ley', /ningún dato cita un artículo que no se leyó/, a => { a.contenido = cambia(a.contenido, 'Reglamento, art. 141; Ley, art. 38.</em>', 'Reglamento, art. 141; Reglamento, art. 38.</em>'); }],
  ['un dato cita un artículo sin decir de qué texto es', /ningún dato cita un artículo que no se leyó/, a => { a.contenido = cambia(a.contenido, "{w:'Ingreso a la carrera docente',a:'", "{w:'Ingreso a la carrera docente',a:'Véase el art. 7. "); }],
  ['un dato cita un numeral que su artículo no tiene', /ningún dato cita un artículo que no se leyó/, a => { a.contenido = cambia(a.contenido, "{w:'Ingreso a la carrera docente',a:'", "{w:'Ingreso a la carrera docente',a:'Véase la Ley, art. 13, numeral 30. "); }],
  // Las citas corregidas en diciembre de 2026 vuelven a su texto viejo: rojo.
  ['el clasificador vuelve a decir «Faltas leves (art. 135)», sin su norma', /llevan su norma dentro del paréntesis/, a => { a.contenido = a.contenido.replace(/Faltas (leves|graves|muy graves) \(Reglamento, art\. (13[5-7])\)/g, 'Faltas $1 (art. $2)'); }],
  ['una sola opción del clasificador pierde su norma', /llevan su norma dentro del paréntesis/, a => { a.contenido = cambia(a.contenido, "opts:['Faltas leves (Reglamento, art. 135)'", "opts:['Faltas leves (art. 135)'"); }],
  ['el porqué del duelo vuelve a decir solo «(numeral 4)»', /llevan su norma dentro del paréntesis/, a => { a.contenido = cambia(a.contenido, 'son los de otros parientes, en el numeral 4 de la tabla del Reglamento', 'son para otros parientes (numeral 4)'); }],
  ['un porqué vuelve a citar «(art. 39)» sin decir que es de la Ley', /llevan su norma dentro del paréntesis/, a => { a.contenido = cambia(a.contenido, '«la autoridad inmediata superior» (Ley, art. 39)', '«la autoridad inmediata superior» (art. 39)'); }],
  ['un porqué vuelve a citar «(art. 11, numeral 2)» sin decir que es de la Ley', /llevan su norma dentro del paréntesis/, a => { a.contenido = cambia(a.contenido, '(Ley, art. 11, numeral 2)', '(art. 11, numeral 2)'); }],
  ['un porqué vuelve a citar «(art. 23, numeral 14)» sin decir que es del Reglamento', /llevan su norma dentro del paréntesis/, a => { a.contenido = cambia(a.contenido, '(Reglamento, art. 23, numeral 14)', '(art. 23, numeral 14)'); }],
  ['un porqué vuelve a citar «(art. 137, numeral 8)» sin decir que es del Reglamento', /llevan su norma dentro del paréntesis/, a => { a.contenido = cambia(a.contenido, '(Reglamento, art. 137, numeral 8)', '(art. 137, numeral 8)'); }],
  ['un porqué vuelve a citar «(art. 23, numeral 8)» sin decir que es del Reglamento', /llevan su norma dentro del paréntesis/, a => { a.contenido = cambia(a.contenido, '(Reglamento, art. 23, numeral 8)', '(art. 23, numeral 8)'); }],
  ['la lectura de la audiencia vuelve a citar «(art. 23, numeral 13)» sin su norma', /llevan su norma dentro del paréntesis/, a => { a.contenido = cambia(a.contenido, '(Reglamento, art. 23, numeral 13)', '(art. 23, numeral 13)'); }],
  ['la pantalla le pone a la Ley el artículo 63 del Reglamento', /^ni la pantalla$/, dice('La Directiva Docente del centro está en la Ley, art. 63.')],
  ['la pantalla nombra un artículo que no se leyó en la imagen', /^ni la pantalla$/, dice('Véase también el Reglamento, art. 200: otras disposiciones.')],
  ['la pantalla cita un numeral que el artículo no tiene', /^ni la pantalla$/, dice('Es una prohibición (Reglamento, art. 23, numeral 19).')],
  ['una cita juntada de una tarjeta lleva un artículo que no se leyó', /termina con su texto y su artículo/, a => { a.pagina = cambia(a.pagina, '📜 Ley, encabezado y firmas; Reglamento, encabezado.', '📜 Ley, encabezado y art. 50; Reglamento, encabezado.'); }],
  ['una tarjeta de Aprende pierde su fuente', /termina con su texto y su artículo/, a => { a.pagina = cambia(a.pagina, '<p class="fuente-guia">📜 Reglamento, art. 138.</p>', ''); }],
  ['una tarjeta de Aprende calla de qué texto es su fuente', /termina con su texto y su artículo/, a => { a.pagina = cambia(a.pagina, '<p class="fuente-guia">📜 Reglamento, art. 138.</p>', '<p class="fuente-guia">📜 art. 138.</p>'); }],
  ['una tarjeta de Aprende vuelve a citar la página del PDF', /termina con su texto y su artículo/, a => { a.pagina = cambia(a.pagina, '<p class="fuente-guia">📜 Reglamento, art. 138.</p>', '<p class="fuente-guia">📜 Reglamento, art. 138, pág. 27 del PDF.</p>'); }],
  ['Recursos ofrece el PDF de la carpeta de fuentes', /no se publica/, a => { a.pagina = cambia(a.pagina, 'id="docente-pendientes">', 'id="docente-pendientes"><li><a href="../../' + PDF_LEY + '">Descargar</a></li>'); }],
  ['la ficha cita un artículo del Reglamento que no se leyó', /^ni la ficha$/, diceFicha('La tabla está en el Reglamento, art. 47.'), FICHA_SI],
  /* 3 */
  ['el quinto requisito se corrige a «inscrito»', /el quinto como está impreso/, a => { a.pagina = cambia(a.pagina, /«Estar escrito en el Escalafón de la carrera docente\.»/, '«Estar inscrito en el Escalafón de la carrera docente.»'); }],
  ['una tarjeta afirma «inscrito en el Escalafón»', /nada afirma «inscrito en el Escalafón»/, a => { a.contenido = cambia(a.contenido, "{w:'Ingreso a la carrera docente',a:'", "{w:'Ingreso a la carrera docente',a:'Hay que estar inscrito en el Escalafón. "); }],
  ['el artículo 63 se renumera a 1, 2 y 3', /con su numeración impresa/, a => { a.pagina = cambia(a.pagina, 'está constituida por: 4. Director 5. Sub-Director 6. Secretario»', 'está constituida por: 1. Director 2. Sub-Director 3. Secretario»'); }],
  ['una tarjeta renumera la Directiva a «1. Director»', /nadie la renumera/, a => { a.contenido = cambia(a.contenido, '<strong>«4. Director, 5. Sub-Director, 6. Secretario».</strong>', '<strong>«1. Director, 2. Sub-Director, 3. Secretario».</strong>'); }],
  ['«Suspender las valores» se corrige a «las clases»', /va como está impreso: «Suspender las valores…»/, a => { a.pagina = cambia(a.pagina, '«Suspender las valores antes del tiempo reglamentario', '«Suspender las clases antes del tiempo reglamentario'); }],
  ['un dato escribe «Suspender las clases»', /nadie lo cambia por «Suspender las clases»/, a => { a.contenido = cambia(a.contenido, "{w:'Ingreso a la carrera docente',a:'", "{w:'Ingreso a la carrera docente',a:'Se prohíbe suspender las clases antes de tiempo. "); }],
  ['al artículo 29 se le añade el «un» que no trae', /va entero: «antes de \(1\) año»/, a => { a.pagina = cambia(a.pagina, 'movimiento laboral antes de (1) año desde un movimiento anterior', 'movimiento laboral antes de un (1) año desde un movimiento anterior'); }],
  ['una cita entre comillas corrige «diciplinaria»', /ninguna cita entre comillas de ese párrafo lo corrige/, dice('La Ley dice: «una misma persona no podrá ser objeto de movimiento laboral antes de (1) año desde un movimiento anterior, más que en el caso de obtener el concurso o aplicársele como medida disciplinaria.»')],
  ['al artículo 114 se le quita la renuncia', /artículo 114 del Reglamento va al pie de la letra/, a => { a.pagina = cambia(a.pagina, '«Todo movimiento por ascenso, permuta, traslado o renuncia requerirá', '«Todo movimiento por ascenso, permuta o traslado requerirá'); }],
  ['el artículo 134 se corrige a «1. Leves»', /va con su errata/, a => { a.pagina = cambia(a.pagina, 'Las faltas se clasifican en: 1. Leyes; 2. Graves; 3. Muy graves.»', 'Las faltas se clasifican en: 1. Leves; 2. Graves; 3. Muy graves.»'); }],
  ['una frase escribe la lista corregida «1. Leves; 2. Graves»', /nadie escribe la lista corregida/, dice('El artículo 134 clasifica: 1. Leves; 2. Graves; 3. Muy graves.')],
  ['al artículo 138 se le arregla la sintaxis', /138 del Reglamento va entero y literal/, a => { a.pagina = cambia(a.pagina, 'contenidas en el artículo 10 de la misma en los artículos 23, 24 y 25 de este Reglamento', 'contenidas en el artículo 10 de la misma y en los artículos 23, 24 y 25 de este Reglamento'); }],
  ['la permuta de la Ley se iguala a la del Reglamento', /sus dos redacciones enteras/, a => { a.pagina = cambia(a.pagina, 'Después de este término se convertirán en definitivas.»</p>', 'Al concluir, los permutados están obligados a reintegrarse.»</p>'); }],
  ['al artículo 106 se le corrige «obligados reintegrarse»', /sus dos redacciones enteras/, a => { a.pagina = cambia(a.pagina, 'los permutados están obligados reintegrarse a sus puestos anteriores', 'los permutados están obligados a reintegrarse a sus puestos anteriores'); }],
  ['el cierre del artículo 48 nombra al director del centro', /cierre del artículo 48/, a => { a.pagina = cambia(a.pagina, '«La autoridad inmediata superior calificará cada caso y otorgará el permiso correspondiente, debiendo', '«El director del centro calificará cada caso y otorgará el permiso correspondiente, debiendo'); }],
  ['el tope de los permisos pasa de 30 a 45 días', /cierre del artículo 48/, a => { a.pagina = cambia(a.pagina, 'podrán exceder de los 30 días a que se refiere el numeral 8 del artículo 13 de la Ley.»</p>', 'podrán exceder de los 45 días a que se refiere el numeral 8 del artículo 13 de la Ley.»</p>'); }],
  ['la tabla de sanciones de la Ley pierde la destitución', /van en la tabla de la Ley, artículo 38/, a => { a.pagina = cambia(a.pagina, /; y 3\) Destitución/, ''); }],
  ['la ficha escribe «inscrito en el Escalafón»', /nada afirma «inscrito en el Escalafón»/, diceFicha('Para ingresar hay que estar inscrito en el Escalafón.'), FICHA_SI],
  ['la ficha renumera la Directiva del centro', /la ficha copia igual/, a => { a.ficha = cambia(a.ficha, /4\. Director 5\. Sub-Director 6\. Secretario/g, '1. Director 2. Sub-Director 3. Secretario'); }, FICHA_SI],
  /* 4 */
  ['los dos artículos 141 se funden en uno', /van por separado y literales/, a => { a.pagina = cambia(a.pagina, /<h4>Segundo «ARTÍCULO 141»<\/h4>\s*<p>[\s\S]*?<\/p>/, ''); }],
  ['al segundo artículo 141 se le corrige «muy grave»', /van por separado y literales/, a => { a.pagina = cambia(a.pagina, '<p>«Las faltas muy grave se sancionarán', '<p>«Las faltas muy graves se sancionarán'); }],
  ['al segundo artículo 141 se le completa el numeral 3', /nadie completa la cita del segundo artículo 141/, a => { a.pagina = cambia(a.pagina, '2. Traslado a un puesto de menor jerarquía; y,»</p>', '2. Traslado a un puesto de menor jerarquía; y, 3. Destitución.»</p>'); }],
  ['la destitución se cuela en las cajas de los dos 141', /no aparece la destitución/, a => { a.pagina = cambia(a.pagina, '<p>Termina en «; y,» y ahí se corta. No hay numeral 3.</p>', '<p>Termina en «; y,» y ahí se corta. No hay numeral 3.</p><p>Sigue la destitución.</p>'); }],
  ['la pantalla dice que el artículo 141 incluye la destitución', /ninguna oración de la pantalla, de los datos ni del guion/, dice('El Reglamento, en su artículo 141, incluye la destitución.')],
  ['un dato dice que la destitución está en el artículo 141', /ninguna oración de la pantalla, de los datos ni del guion/, a => { a.contenido = cambia(a.contenido, 'y el segundo se corta después del traslado: no imprime la destitución.', 'y el segundo termina con la destitución, como dice el artículo 141.'); }],
  ['una lista numerada pone la destitución como tercer numeral del 141', /ninguna oración de la pantalla, de los datos ni del guion/, dice('El artículo 141 del Reglamento sanciona así: 1. Suspensión sin salario; 2. Traslado a un puesto de menor jerarquía; y, 3. Destitución.')],
  ['el aviso de la pantalla deja de negar', /lo dice con todas las letras/, a => { a.pagina = cambia(a.pagina, AVISO_141, 'El Reglamento, en su artículo 141, repite las sanciones.'); }],
  ['el examen da por cierto que el segundo 141 trae tres sanciones', /ninguna pregunta da por bueno/, a => { a.contenido = cambia(a.contenido, "imprime tres sanciones para las faltas muy graves.',a:false,k:'tf-segundo-141'", "imprime tres sanciones para las faltas muy graves.',a:true,k:'tf-segundo-141'"); }],
  ['la ficha dice que el artículo 141 incluye la destitución', /ni de la ficha, que también avisa/, diceFicha('El Reglamento, en su artículo 141, incluye la destitución.'), FICHA_SI],
  /* 5 */
  ['la pantalla dice que el director del centro otorga los permisos', /ninguna frase de la pantalla, de los datos ni del guion dice que el director/, dice('El director del centro califica cada caso y otorga el permiso correspondiente.')],
  ['la pantalla dice que la permuta la autoriza el director', /ninguna frase de la pantalla, de los datos ni del guion dice que el director/, dice('La permuta entre dos docentes del mismo municipio la autoriza el director.')],
  ['la pantalla dice que corresponde al director sancionar', /ninguna frase de la pantalla, de los datos ni del guion dice que el director/, dice('Corresponde al director imponer las penas por faltas leves.')],
  ['un caso del laboratorio dice que el director puede suspender', /ninguna frase de la pantalla, de los datos ni del guion dice que el director/, a => { a.contenido = cambia(a.contenido, "porque:'Es el artículo 20 de la Ley, con esas palabras.'", "porque:'Es el artículo 20 de la Ley. Y el director puede suspender sin salario a quien no lo acepte.'"); }],
  ['el guion dice que el director del centro puede destituir', /ninguna frase de la pantalla, de los datos ni del guion dice que el director/, a => { a.propio = cambia(a.propio, "'Así se aplica la norma. '+op.porque", "'Así se aplica la norma. El director del centro puede destituir. '+op.porque"); }],
  ['la pantalla pierde «jefe inmediato superior»', /conservan los cuatro nombres del texto/, a => { a.pagina = a.pagina.split('jefe inmediato superior').join('jefe del docente'); }],
  ['el laboratorio deja de avisar que no se escribe «el director del centro»', /avisa, arriba/, a => { a.pagina = cambia(a.pagina, 'los artículos de permisos, movimientos y sanciones no escriben «el director del centro»:</strong>', 'los artículos de permisos, movimientos y sanciones hablan de quien dirige:</strong>'); }],
  ['el laboratorio calla que habla de un centro oficial', /avisa, arriba/, a => { a.contenido = cambia(a.contenido, 'no escriben «el director del centro» para un centro oficial: escriben', 'no escriben «el director del centro»: escriben'); }],
  ['la sección Aprende afirma que esa autoridad es usted', /la misión no afirma que esa autoridad sea usted/, a => { a.pagina = cambia(a.pagina, 'Esta misión <strong>no afirma</strong> que esa autoridad sea usted', 'Esa autoridad es usted'); }],
  ['la sección Aprende calla que la Ley sí nombra al Director en los centros privados', /la Ley solo lo escribe para los privados/, a => { a.pagina = cambia(a.pagina, /Solo para los centros educativos privados la Ley escribe «el Director» entre quienes aplican las sanciones/, 'Tampoco lo escriben para los centros privados'); }],
  ['la tabla de quién sanciona pone al director del centro en la falta leve', /una columna para la Ley y otra para el Reglamento/, a => { a.pagina = cambia(a.pagina, '<td>«su jefe inmediato superior»</td>', '<td>El director del centro</td>'); }],
  ['la tabla de quién sanciona junta los dos textos en una columna', /una columna para la Ley y otra para el Reglamento/, a => { a.pagina = cambia(a.pagina, '<th>Ley, art. 39</th><th>Reglamento, arts. 142 y 143</th>', '<th>Quién sanciona</th>'); }],
  ['la tabla «quién hace qué» pone a «usted» para otorgar el permiso', /ninguna fila pone al director del centro ni a «usted»/, a => { a.pagina = cambia(a.pagina, /(id="tabla-quien"[\s\S]*?)<td>La autoridad inmediata superior<\/td>/, '$1<td>Usted, que dirige el centro</td>'); }],
  ['la decisión correcta de un caso no nombra ningún artículo', /la razón de la decisión correcta nombra el texto o el artículo/, a => { a.contenido = cambia(a.contenido, /(k:'lab-seis-meses'[\s\S]*?)ok:true,porque:'Es el artículo 20 de la Ley, con esas palabras\.'/, "$1ok:true,porque:'Así es.'"); a.contenido = cambia(a.contenido, 'Le explico que, con seis meses consecutivos como mínimo, tiene derecho a ocupar en propiedad un puesto de igual nivel sin cumplir nuevamente los requisitos de selección.', 'Le explico que ya tiene ese derecho.'); }],
  ['un caso aplica una regla de «la autoridad inmediata superior» sin su condición', /lo dice con su condición/, a => { a.contenido = cambia(a.contenido, ' Si usted es esa autoridad para el docente, eso le corresponde.', ''); }],
  ['la decisión correcta de un caso es «Lo suspendo»', /lo dice con su condición/, a => { a.contenido = cambia(a.contenido, "{t:'Pongo los hechos por escrito y los paso a quien el Reglamento señala:", "{t:'Lo suspendo ocho días y aviso a quien el Reglamento señala:"); }],
  ['el laboratorio vuelve a hablar de lo que «debe» hacerse', /no con lo que «debe»/, a => { a.propio = cambia(a.propio, "'Eso no sale de la Ley ni del Reglamento. '+op.porque", "'El director debe hacer otra cosa. '+op.porque"); }],
  ['la ficha dice que el director del centro impone la multa', /^ni de la ficha$/, diceFicha('El director del centro impone la multa por falta grave.'), FICHA_SI],
  ['la ficha pierde «Director Distrital»', /^y la ficha también$/, a => { a.ficha = cambia(a.ficha, /Director Distrital/g, 'Director del distrito'); }, FICHA_SI],
  /* 6 */
  ['la tabla «frente a frente» deja un lado sin su artículo', /cada lado con su artículo/, a => { a.pagina = cambia(a.pagina, ' (Reglamento, art. 106)</td>', '</td>'); }],
  ['la pantalla deja de decir que las dos redacciones no coinciden', /no dicen lo mismo, en la permuta/, a => { a.pagina = cambia(a.pagina, 'Permutas: dos redacciones que no dicen lo mismo</h2>', 'Permutas temporales</h2>'); }],
  ['el juego manda a la Ley la obligación de reintegrarse', /cada dato está en la columna de su texto/, a => { a.contenido = cambia(a.contenido, "{w:'Al concluir la permuta temporal, obligación de reintegrarse',t:'reg'}", "{w:'Al concluir la permuta temporal, obligación de reintegrarse',t:'ley'}"); }],
  ['el juego manda la destitución al Reglamento', /cada dato está en la columna de su texto/, a => { a.contenido = cambia(a.contenido, "{w:'La destitución es la tercera sanción de las faltas muy graves',t:'ley'}", "{w:'La destitución es la tercera sanción de las faltas muy graves',t:'reg'}"); }],
  ['una pregunta cita del Reglamento que la permuta se vuelve definitiva', /cita de un texto lo que solo dice el otro/, a => { a.contenido = cambia(a.contenido, "k:'mc-permuta-ley-definitiva',fuente:'Guía (Aprende): Permutas: dos redacciones que no dicen lo mismo',tema:'movi',norma:'Ley, art. 27'", "k:'mc-permuta-ley-definitiva',fuente:'Guía (Aprende): Permutas: dos redacciones que no dicen lo mismo',tema:'movi',norma:'Reglamento, art. 106'"); }],
  ['la sección Aprende pierde el plazo de prescripción del Reglamento', /enseña los dos plazos de prescripción/, a => { a.pagina = cambia(a.pagina, ' id="prescripcion-reglamento"', ''); }],
  ['al artículo 159 se le cambian los treinta días hábiles por noventa', /enseña los dos plazos de prescripción/, a => { a.pagina = cambia(a.pagina, 'prescribirán en el término de treinta (30) días hábiles, sean estas acciones', 'prescribirán en el término de noventa (90) días, sean estas acciones'); }],
  ['la tabla «frente a frente» pierde la fila del plazo', /trae la fila del plazo/, a => { a.pagina = cambia(a.pagina, /<tr><td><strong>Plazo para sancionar<\/strong><\/td>[\s\S]*?<\/tr>/, ''); }],
  ['la fila del plazo cita el artículo 41 para los dos textos', /trae la fila del plazo/, a => { a.pagina = cambia(a.pagina, 'desde que tuvo conocimiento de la infracción (Reglamento, art. 159)</td>', 'desde que tuvo conocimiento de la infracción (Ley, art. 41)</td>'); }],
  ['una pregunta del examen pide los noventa días sin decir «Según la Ley»', /pide los noventa días dice «Según la Ley»/, a => { a.contenido = cambia(a.contenido, "{q:'Según la Ley, las faltas y sanciones ___ en noventa días", "{q:'Las faltas y sanciones ___ en noventa días"); }],
  ['el diagnóstico pide los noventa días sin decir «Según la Ley»', /pide los noventa días dice «Según la Ley»/, a => { a.contenido = cambia(a.contenido, "q:'Según la Ley, las faltas y sanciones prescriben en ___ días", "q:'Las faltas y sanciones prescriben en ___ días"); }],
  ['el quiz pregunta por la prescripción sin nombrar el texto', /nombra de qué texto es/, a => { a.contenido = cambia(a.contenido, "{q:'¿En cuántos días prescriben las faltas y sanciones? (Ley, art. 41)'", "{q:'¿En cuántos días prescriben las faltas y sanciones?'"); }],
  /* 7 */
  ['el laboratorio deja de decir que su centro es inventado', /Cerro Azul es inventado/, a => { a.pagina = cambia(a.pagina, 'Ese centro es inventado:', 'Ese centro queda cerca:'); }],
  ['se nombra un centro que podría ser real', /ningún otro centro/, a => { a.contenido = cambia(a.contenido, 'Una docente guatemalteca que vive en la comunidad', 'Una docente guatemalteca del Instituto Central Vicente Cáceres'); }],
  /* 8 */
  ['el diagnóstico pierde una pregunta', /son 40 preguntas/, a => { a.contenido = cambia(a.contenido, /\n  \{k:'dg-a-02'[^\n]*\n/, '\n'); }],
  ['una pregunta del diagnóstico pasa a otro tema sin cambiar su clave', /la letra de la clave es la de su tema/, a => { a.contenido = cambia(a.contenido, "{k:'dg-a-02',tema:'ingr'", "{k:'dg-a-02',tema:'debe'"); }],
  ['el diagnóstico copia una pregunta del examen', /ninguna es una pregunta del examen/, a => { a.contenido = cambia(a.contenido, "q:'¿Cuál es el primer requisito que la Ley pide para ingresar a la carrera docente?'", "q:'¿Cuántas funciones tiene la clasificación que la Ley enumera en su artículo 16?'"); }],
  ['el diagnóstico pone todas las correctas en la primera opción', /ninguna letra pasa del 40 %/, a => { a.contenido = a.contenido.replace(/(k:'dg-[abcd]-\d\d',tema:'\w+',tipo:'sel',q:'[^']*',o:\[[^\]]*\],a:)\d/g, '$10'); }],
  ['un tema manda a una tarjeta de Aprende que no existe', /una tarjeta de Aprende que existe/, a => { a.contenido = cambia(a.contenido, "seccion:'Guía (Aprende): Ascensos'", "seccion:'Guía (Aprende): Los movimientos'"); }],
  ['un tema cita artículos de la Ley que no se leyeron', /una tarjeta de Aprende que existe/, a => { a.contenido = cambia(a.contenido, "normas:'Ley, arts. 35 a 42; Reglamento, arts. 134 a 148'", "normas:'Ley, arts. 35 a 44; Reglamento, arts. 134 a 148'"); }],
  ['el diagnóstico nombra un listón de 75', /no nombra un listón/, a => { a.propio = cambia(a.propio, "'La meta aquí es 100. Le faltan '", "'Pasa el 75 que se pide. La meta aquí es 100. Le faltan '"); }],
  /* 9 */
  ['un caso del laboratorio se queda con dos decisiones correctas', /una sola decisión correcta/, a => { a.contenido = cambia(a.contenido, /(k:'lab-reciprocidad'[\s\S]*?),ok:false/, '$1,ok:true'); }],
  ['el laboratorio pregunta otra cosa que «¿Qué hace usted?»', /una sola decisión correcta/, a => { a.contenido = cambia(a.contenido, "pregunta:'¿Qué hace usted?'", "pregunta:'¿Qué dice la norma?'"); }],
  ['la decisión correcta va siempre primero', /no está siempre en el mismo sitio/, a => { a.contenido = a.contenido.replace(/opciones:\[([\s\S]*?)\],norma:/g, (m, dentro) => { const ops = dentro.match(/\{t:'(?:[^'\\]|\\.)*',ok:(?:true|false),porque:'(?:[^'\\]|\\.)*'\}/g) || []; const buena = ops.filter(o => /,ok:true,/.test(o)), malas = ops.filter(o => /,ok:false,/.test(o)); return 'opciones:[' + buena.concat(malas).join(',') + '],norma:'; }); }],
  ['el laboratorio se llama distinto en los datos y en la pestaña', /se llama como el laboratorio/, a => { a.contenido = cambia(a.contenido, "titulo:'Aplique la Ley y el Reglamento en su centro'", "titulo:'Aplique el acuerdo en su centro'"); }],
  /* 10 */
  ['una pregunta del examen manda a una tarjeta que no existe', /esa tarjeta existe en Aprende/, a => { a.contenido = cambia(a.contenido, MC_ESCRITO + ",estudia:'Guía (Aprende): Ingreso a la carrera docente'", MC_ESCRITO + ",estudia:'Guía (Aprende): El ingreso'"); }],
  ['una pregunta del examen se queda sin tema', /esa tarjeta existe en Aprende/, a => { a.contenido = cambia(a.contenido, "k:'mc-escrito-escalafon',tema:'ingr'", "k:'mc-escrito-escalafon',tema:'otro'"); }],
  ['un banco del examen pierde una pregunta', /ocho bancos de diez/, a => { a.contenido = cambia(a.contenido, /\n  \{[^\n]*k:'mc-escrito-escalafon'[^\n]*\n/, '\n'); }],
  ['la pantalla deja de anunciar las 50 formas', /ocho bancos de diez/, a => { a.pagina = cambia(a.pagina, 'Hay <strong>50 formas</strong> distintas.', 'Hay varias formas.'); }],
  ['la prueba crítica se queda sin su banco de efectos', /sus seis bancos/, a => { a.contenido = cambia(a.contenido, /const critEffectBank=\[[\s\S]*?\n\];/, 'const critEffectBank=[];'); }],
  ['al calificar ya no se pinta qué falta', /se pinta el panel/, a => { a.propio = cambia(a.propio, "despues('gradeEval',ddPintaFalta);", ''); }],
  ['el panel calla el artículo de cada fallo', /el artículo de cada fallo/, a => { a.propio = cambia(a.propio, "'Lo dice: '+f.it.norma+'. Se estudia en: '", "'Se estudia en: '"); }],
  /* 11 */
  ['la página pierde la pestaña del laboratorio', /cada una con su pestaña/, a => { a.pagina = cambia(a.pagina, /data-s="s-lab"/, 'data-s="s-otra"'); }],
  ['a una pestaña se le cambia el nombre y la frase que manda allí queda suelta', /esa pestaña se llama así/, a => { a.pagina = cambia(a.pagina, /(<button[^>]*data-s="s-estructura"[^>]*>(?:<span[^>]*>[^<]*<\/span>)?)[^<]*(<\/button>)/, '$1 Otra cosa$2'); }],
  ['el camino de los artículos mezcla la Ley después del Reglamento', /primero los de la Ley y después los del Reglamento/, a => { a.pagina = cambia(a.pagina, '<span class="norma">Reglamento, arts. 115 a 122</span>', '<span class="norma">Ley, arts. 30 y 31</span>'); }],
  ['un paso del camino cita artículos que no se leyeron', /primero los de la Ley y después los del Reglamento/, a => { a.pagina = cambia(a.pagina, '<span class="norma">Reglamento, arts. 115 a 122</span>', '<span class="norma">Reglamento, arts. 115 a 125</span>'); }],
  ['«así está impreso» calla los dos artículos 141', /junta las erratas/, a => { a.pagina = cambia(a.pagina, /(id="asi-esta-impreso"[\s\S]*?)Dos «ARTÍCULO 141»/, '$1Un artículo repetido'); }],
  ['Recursos calla que el segundo 141 no trae tercer numeral', /detalles del impreso, uno por uno/, a => { a.pagina = cambia(a.pagina, 'El segundo termina en «; y,» y no trae un tercer numeral.', 'Se copian los dos.'); }],
  ['Recursos deja de anotar que falta La Gaceta de la Ley', /fuentes pendientes/, a => { a.pagina = cambia(a.pagina, /(id="docente-pendientes"[\s\S]*?)La fecha y el número de La Gaceta(<\/strong>)? en que se publicó la Ley/, '$1La publicación de la Ley$2'); }],
  ['Recursos deja de anotar que no hay temario', /fuentes pendientes/, a => { a.pagina = cambia(a.pagina, /(id="docente-pendientes"[\s\S]*?)convocatoria y el temario del concurso de 2027/, '$1guía de estudio'); }],
  ['la misión deja de enlazar su ficha', /enlaza su ficha desde Recursos/, a => { a.pagina = a.pagina.split('../../' + FICHA).join('#'); }],
  ['Recursos deja de enlazar D14', /otras cuatro misiones del concurso/, a => { a.pagina = a.pagina.split('../directiva-d14-evaluacion-0158/d14-evaluacion-0158.html').join('#'); }],
  /* 12 */
  ['se cuela un guion largo', /ni un guion largo/, a => { a.contenido = cambia(a.contenido, 'Una docente guatemalteca que vive en la comunidad', 'Una docente guatemalteca — que vive en la comunidad'); }],
  ['una tarjeta tutea', /se le habla de usted/, dice('Aquí tienes los cinco requisitos.')],
  ['el guion deja de corregir una frase de tú del motor', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.propio = cambia(a.propio, "  ['Selecciona una respuesta.','Seleccione una respuesta.'],\n", ''); }],
  ['una corrección del guion vuelve a tutear', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.propio = cambia(a.propio, "'Seleccione una opción.'", "'Elige una opción.'"); }],
  ['el motor cambia una frase y la corrección queda sin efecto', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.motor = a.motor.split('Selecciona una respuesta.').join('Marca una respuesta.'); }],
  ['la hoja impresa se queda sin corregir', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.propio = cambia(a.propio, 'ddAUsted(String(html))', 'String(html)'); }],
  ['la pantalla lleva una marca de grado', /la pantalla no lleva una marca de grado/, dice('Misión para 9.º grado.')],
  ['la portada de la misión nombra un ciclo', /la pantalla no lleva una marca de grado/, a => { a.pagina = cambia(a.pagina, 'Concurso de Directiva Docente · D03</div>', 'Concurso de Directiva Docente · D03 · III Ciclo</div>'); }],
  ['la ficha tutea', /en la ficha también: de usted/, diceFicha('Aquí tienes la tabla de permisos.'), FICHA_SI],
  ['la ficha lleva una marca de nivel', /^ni la hoja$/, diceFicha('Nivel: Educación Básica.'), FICHA_SI],
  /* 13 */
  ['la página y el contenido llaman distinto a la misión', /llaman igual a la misión/, a => { a.contenido = cambia(a.contenido, "titulo:'" + TITULO + "'", "titulo:'El Estatuto del Docente'"); }],
  ['la ficha no está armada', /la ficha está armada/, a => { a.ficha = ''; }],
  ['el QR de la misión no existe', /el QR existe/, a => { a.hayQr = false; }, FICHA_SI],
  ['la ficha pierde el candado', /sin cuenta no se abre/, a => { a.ficha = cambia(a.ficha, /<script src="\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }, FICHA_SI],
  ['la ficha calla una de sus dos fuentes', /dice sus dos fuentes/, a => { a.ficha = cambia(a.ficha, /0760-SE-99/g, 'del Reglamento'); }, FICHA_SI],
  ['la ficha pierde su taller', /taller para escribir/, a => { a.ficha = cambia(a.ficha, /<div class="renglones">/g, '<div class="lineas">'); }, FICHA_SI],
  /* 14 */
  ['el contenido se queda con el sello viejo', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /js\/contenido\.js\?v=\d+/, 'js/contenido.js?v=1'); }],
  ['la misión se sella por encima del service worker', /llevan el mismo sello/, a => { a.pagina = a.pagina.replace(/((?:motor-mision|contenido|d03-estatuto-propio)\.js\?v=)\d+/g, '$199999'); }]
];

/* ── a correr ────────────────────────────────────────────────── */
const real = deVerdad();
const filas = revisa(real);
let fallos = 0, deLaFicha = 0;
console.log('\n════════ DIRECTIVA DOCENTE · D03 · EL ESTATUTO DEL DOCENTE VISTO DESDE LA DIRECCIÓN ════════');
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

if (fallos || ciegos || sinFicha) {
  const partes = [];
  if (fallos - deLaFicha) partes.push((fallos - deLaFicha) + ' fallo(s) en la misión');
  if (deLaFicha) partes.push(deLaFicha + ' fallo(s) de la ficha' + (real.ficha ? '' : ', que todavía no está armada'));
  if (ciegos) partes.push(ciegos + ' regla(s) que no se ponen rojas cuando deben');
  if (sinFicha) partes.push(sinFicha + ' ensayo(s) de la ficha sin correr');
  console.log('\n❌ ' + partes.join(', ') + '.\n');
  process.exit(1);
}
console.log('\n✅ TODO EN VERDE: la misión es solo del maestro, cada dato dice si es de la Ley o del Reglamento con su artículo, sin página fuera de Recursos, las citas van como están impresas, ninguna oración pone la destitución en el artículo 141, al director del centro no se le inventan facultades, la Ley y el Reglamento no se igualan, y el diagnóstico, el laboratorio, el panel del 100 % y la ficha cumplen lo pedido.\n');
