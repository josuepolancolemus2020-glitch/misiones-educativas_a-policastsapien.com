#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Directiva Docente D14 «Evaluación de los aprendizajes
   y Acuerdo 0158-SE-2025»: lo que es solo suyo
   ------------------------------------------------------------
   Lo que toda misión cumple ya lo miran otras sondas, y a esta la
   cubren como a las demás: el examen sin pistas y la práctica de la
   ficha sin pistas (verifica-examen-sin-pistas), las 50 formas
   (verifica-conceptual-banco-grande), que la práctica no copie el
   examen (verifica-ficha-no-copia-examen) y el candado de las páginas
   del maestro (verifica-solo-docente).

   Aquí va lo que esas no pueden saber, porque es de esta misión:

   1. ⚠️ NO ES DEL ALUMNO. Es la cuarta misión del Concurso de
      Directiva Docente y solo la ve el maestro registrado: vive en el
      área «directiva» de las Misiones del maestro, después de D01, de
      D08 y de la misión de la Guía del PEC de 2008, lleva el candado y
      NO está en el catálogo del alumno, ni en ninguna ruta, ni en
      ninguna página que el alumno abra. Y el tema «Evaluación: qué
      manda la norma», que espera en «Pronto» en el área de leyes, no
      se toca: es otro tema y es para el docente de grado.
   2. ⚠️ UNA SOLA FUENTE, Y SE CITA POR PUNTO, NUMERAL Y PÁGINA. Todo
      sale del Acuerdo 0158-SE-2025 (La Gaceta 36,777, 27 de febrero de
      2025), que está en `_dev/leyes/`. Sus tablas son imágenes: una
      sonda no puede leerlas, así que lo que vigila es que cada dato
      diga su punto y su numeral, y que ese numeral exista (la tabla
      `PARTES`, que se copió del acuerdo al leerlo en la imagen de cada
      página). Fuera de Recursos la cita no lleva página; en Recursos sí,
      y ahí la página tiene que ser la de ese numeral. La columna derecha
      de la página 8 es otro acuerdo (SEDS 1057-2024): no se cita.
   3. ⚠️ LOS NÚMEROS, COMO ESTÁN IMPRESOS. Las cinco tablas de puntos
      (cada fila suma 100) y los cuatro rangos de los niveles de
      desempeño. La de la formación específica es 60, 10, 10 y 20: el
      encargo traía «valores y actitudes 5» y la página 6 dice 10. Y
      ninguna nota con decimales se manda a un nivel: el acuerdo
      imprime los rangos en enteros.
   4. DOS ESCALAS Y TRES PALABRAS, CADA UNA EN SU NIVEL. «En inicio»,
      «En proceso» y «Logro previsto» son de Prebásica (TERCERO, A);
      «Excelente», «Avanzado», «Básico» e «Inicial» son de Básica y
      Media (CUARTO). Básica dice «áreas curriculares y campos de
      conocimiento»; Media, «espacios curriculares del plan de estudio».
   5. «PARA EL AÑO ESCOLAR 2025». Se enseña así y no se afirma que siga
      vigente después. 2027 solo aparece para decir que no hay temario.
   6. ⚠️ AL DIRECTOR NO SE LE INVENTAN FUNCIONES. El acuerdo no trae un
      artículo que diga qué supervisa el director. Se dice en la
      pantalla y en la hoja, ninguna frase lo afirma como norma, y cada
      caso del laboratorio cita el numeral que lo resuelve.
   7. EL CENTRO DEL CASO ES INVENTADO Y SE DICE.
   8. EL DIAGNÓSTICO DE ENTRADA: cuarenta preguntas mixtas, diez por
      tema, que no son las del examen, con la correcta repartida.
   9. EL LABORATORIO: una situación, «¿qué hace usted?», una sola
      decisión correcta y la razón de cada opción.
  10. AL CALIFICAR SE DICE QUÉ FALTA PARA EL 100 %: cada pregunta del
      examen lleva su tema, su numeral y dónde se estudia, y ese sitio
      existe en la sección Aprende.
  11. EL ACUERDO, PUNTO POR PUNTO: los siete puntos en su orden, con
      su cita, y Recursos con las partes y sus páginas, los detalles del
      impreso y las fuentes pendientes.
  12. SE HABLA DE USTED Y SIN GUIONES LARGOS, y ni la pantalla ni la
      hoja llevan una marca de grado. Los grados y ciclos que nombra el
      acuerdo son contenido y sí se leen.
  13. LA FICHA es del maestro: candado, QR, su fuente, el año 2025, el
      taller y la tabla del camino al 100 %.

   Al final se ensaya: se rompe cada regla a propósito sobre una copia
   en memoria y se comprueba que sale roja. Una sonda que no se pone
   roja cuando debe no vigila nada.

   Uso: node _dev/verifica-directiva-d14.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const SLUG = 'directiva-d14-evaluacion-0158';
const CARPETA = 'misiones/' + SLUG;
const PAGINA = CARPETA + '/d14-evaluacion-0158.html';
const FICHA = 'fichas/ficha-' + SLUG + '.html';
const QR = 'img/qr-mision-' + SLUG + '.png';
const PDF = '_dev/leyes/acuerdo-0158-se-2025-evaluacion-ponderacion.pdf';
const LEEME = '_dev/leyes/README.md';
const CATALOGO_MAESTRO = 'js/tools/formacion-docente.js';
const TITULO = 'Evaluación de los aprendizajes y Acuerdo 0158-SE-2025';
const TITULO_AREA = 'D14 · ' + TITULO;
const ACUERDO = 'Acuerdo 0158-SE-2025, ';

/* Las partes del acuerdo y las páginas de La Gaceta en que está cada una
   (la A.1 es la 1, y así hasta la 8). Se copió del acuerdo al leerlo en la
   imagen de cada página. Un numeral que empieza en una página y termina en
   la siguiente lleva las dos. */
const PARTES = {
  'encabezado': [1, 1],
  'CONSIDERANDO (1)': [1, 1], 'CONSIDERANDO (2)': [1, 1], 'CONSIDERANDO (3)': [1, 2], 'CONSIDERANDO (4)': [2, 2], 'CONSIDERANDO (5)': [2, 2],
  'POR TANTO': [2, 2], 'PRIMERO': [2, 2], 'SEGUNDO': [2, 3],
  'TERCERO, A, numeral 1': [3, 3], 'TERCERO, A, numeral 2': [3, 3], 'TERCERO, A, numeral 3': [4, 4], 'TERCERO, A, numeral 4': [4, 4],
  'TERCERO, B, numeral 1': [4, 4], 'TERCERO, B, numeral 2': [4, 4], 'TERCERO, B, numeral 3': [4, 4], 'TERCERO, B, numeral 4': [5, 5], 'TERCERO, B, numeral 5': [5, 5],
  'TERCERO, B, numeral 6': [5, 5], 'TERCERO, B, numeral 7': [5, 5], 'TERCERO, B, numeral 8': [5, 5], 'TERCERO, B, numeral 9': [5, 5], 'TERCERO, B, numeral 10': [5, 5],
  'TERCERO, C, numeral 1': [5, 6], 'TERCERO, C, numeral 2': [6, 6], 'TERCERO, C, numeral 3': [6, 6], 'TERCERO, C, numeral 4': [6, 6], 'TERCERO, C, numeral 5': [6, 6],
  'TERCERO, C, numeral 6': [6, 6], 'TERCERO, C, numeral 7': [6, 6], 'TERCERO, C, numeral 8': [7, 7], 'TERCERO, C, numeral 9': [7, 7],
  'CUARTO': [7, 7], 'QUINTO, numeral 1': [7, 7], 'QUINTO, numeral 2': [8, 8], 'SEXTO': [8, 8], 'SÉPTIMO': [8, 8], 'transcripción': [8, 8]
};
/* Las mismas partes dichas más en grueso, que es como las nombra un texto
   corrido: «TERCERO, págs. 3 a 7», «QUINTO, págs. 7 y 8». */
const GRUESAS = { 'TERCERO': [3, 7], 'QUINTO': [7, 8], 'considerandos': [1, 2] };
const ULTIMA = 8;

/* Las cinco tablas de puntos, fila por fila, como están impresas. */
const TABLAS = {
  'tabla-basica': [[45, 10, 10, 5, 30, 100], [35, 10, 10, 5, 40, 100], [25, 10, 10, 5, 50, 100]],
  'tabla-talleres': [[30, 10, 10, 50, 100]],
  'tabla-media-fundamento': [[35, 10, 5, 50, 100]],
  'tabla-media-especifica': [[60, 10, 10, 20, 100]]
};
const NIVELES = [['91 a 100', 'Excelente'], ['80 a 90', 'Avanzado'], ['70 a 79', 'Básico'], ['Hasta 69', 'Inicial']];
const ESCALA_PREBASICA = ['En inicio', 'En proceso', 'Logro previsto'];

/* Lo que el acuerdo imprime y la misión copia al pie de la letra. */
const PRIMERO = '«Aprobar la EVALUACIÓN Y PONDERACIÓN PROGRESIVA DE LOS APRENDIZAJES PARA LOS NIVELES DE EDUCACIÓN PREBÁSICA, BÁSICA Y MEDIA EN SUS DIFERENTES MODALIDADES DE ENTREGA Y CENTROS EDUCATIVOS GUBERNAMENTALES Y NO GUBERNAMENTALES del Sistema Nacional de Educación de Honduras, de cumplimiento obligatorio para el año escolar 2025.»';
const MINIMA_BASICA = '«La nota mínima para aprobación de los educandos será de setenta (70) puntos en cada una de las áreas curriculares y los campos de conocimiento.»';
const MINIMA_MEDIA = 'en cada uno de los espacios curriculares del plan de estudio';

const TEMAS = ['base', 'preb', 'basi', 'medi'];
const BANCOS_VIEJOS = ['evalTFBank', 'evalMCBank', 'evalCPBank', 'evalPRBank'];
const BANCOS_NUEVOS = BANCOS_VIEJOS.map(b => b + 'Nuevo');
/* Los seis bancos de la prueba de Pensamiento Crítico que pidió el encargo. */
const BANCOS_CRITICOS = { caso: 'critCaseBank', error: 'critErrorBank', 'decisión': 'critDecisionBank', 'comparación': 'critCompareBank', causa: 'critCauseBank', efecto: 'critEffectBank' };

/* Las páginas y los datos que abre el alumno o la familia: en ninguno
   puede asomar esta misión. Además se miran todos los `js/data/*.js`. */
const PUBLICOS = ['index.html', 'mision.html', 'evaluaciones.html', 'registro.html', 'consulta-nube.html', 'padres.html', 'salida.html', 'buzon.html', 'fichas/index.html', 'sw.js'];
const SU_NOMBRE = /d14-evaluacion-0158|directiva-d14|d14_evaluacion/;

/* Formas que solo existen hablando de tú. Los bordes se miran con letras de
   verdad y no con `\b`, que parte «teórico» en «te» y «órico». */
const TUTEO = /(?<![\p{L}\p{N}])(tú|tu|tus|ti|te|contigo|tienes|puedes|debes|quieres|sabes|haz|has|eres|estás|vas|elige|pulsa|ganaste|lograste|obtuviste|fíjate)(?![\p{L}\p{N}])/iu;
const TUTEO_ORDEN = /\b(Completa (?:la|las|los|el)|Escribe (?:en|tu|la|el)|Rellena (?:el|la))\b/;

/* Una función puesta en boca del acuerdo: «el director debe…», «corresponde
   al director…», «…supervisa el director». Solo se deja pasar la frase que la
   niega («el acuerdo no trae un artículo que diga qué supervisa el director»). */
const DIRECTOR_MANDA = /\b(?:el|la) director(?:a)?\b[^.«»;:]{0,45}\b(?:debe|deberá|tiene que|tendrá que|está obligad[oa]|supervisa|supervisará|vigila|autoriza|es (?:el |la )?responsable|le corresponde)\b|\bcorresponde (?:al director|a la directora)\b|\bfunci(?:ón|ones) del director\b|\b(?:supervisa|vigila|autoriza|firma|aprueba)r?á? (?:el director|la directora)\b|\bel acuerdo (?:le )?(?:manda|ordena|obliga|encarga|asigna)\b[^.]{0,30}\bdirector/i;
const LO_NIEGA = /no trae|no dice|no lo dice|no afirma|no sale del acuerdo|no se inventa/i;

/* Decir que el acuerdo sigue rigiendo: solo vale para avisar que no se sabe. */
const SIGUE_VIGENTE = /\bsiguen? vigentes?\b|\bestá vigente\b|\bvigente (?:hoy|actualmente|en 20(?:2[6-9]|3\d))\b|\b(?:todavía|aún) (?:rige|está en vigor)\b|\brige (?:hoy|en 20(?:2[6-9]|3\d))\b/i;
const NO_SE_SABE = /no dice si|no afirma|confírmelo|Si el acuerdo sigue vigente|sin decir si/i;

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
/* Las filas del cuerpo de una tabla, cada una con los números de sus celdas. */
function filasDe(tabla) {
  const cuerpo = (/<tbody>([\s\S]*?)<\/tbody>/.exec(tabla || '') || ['', ''])[1];
  return (cuerpo.match(/<tr>[\s\S]*?<\/tr>/g) || []).map(tr => (tr.match(/<td>(\d+)<\/td>/g) || []).map(td => +td.replace(/\D/g, '')));
}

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

/* Los números de una lista: «3 y 4» da 3 y 4; «5 a 7» da 5, 6 y 7;
   «4, 5 y 6» da los tres. */
function numeros(lista) {
  const out = [];
  String(lista).split(/, | y /).forEach(t => {
    const r = /^(\d+) a (\d+)$/.exec(t.trim());
    if (r) for (let n = +r[1]; n <= +r[2]; n++) out.push(n);
    else if (/^\d+$/.test(t.trim())) out.push(+t.trim());
  });
  return out;
}
const LISTA = '\\d{1,2}(?:(?:, | y | a )\\d{1,2})*';
const NOMBRE_PARTE = Object.keys(PARTES).map(p => p.replace(/[()]/g, '\\$&')).join('|');

/* El campo `norma` de una pregunta: «Acuerdo 0158-SE-2025, TERCERO, B,
   numeral 1», o varias partes separadas por punto y coma, SIN número de
   página: la página cambia entre la edición impresa y la digital, y solo
   va en la pestaña Recursos. Una parte que no está en `PARTES` no existe
   o no se leyó. Las listas de Recursos sí llevan la página (conPagina), y
   ahí cada página tiene que estar dentro de su parte. Devuelve por qué
   está mal, o '' si está bien. */
const UNA_PARTE = new RegExp('^(' + NOMBRE_PARTE + ')(?:, (págs?)\\. (' + LISTA + '))?$');
const GRUESA = new RegExp('^(' + Object.keys(GRUESAS).join('|') + ')$');
function normaMal(s, conPagina) {
  if (typeof s !== 'string' || !s.startsWith(ACUERDO)) return 'no empieza por «' + ACUERDO + '»';
  for (const trozo of s.slice(ACUERDO.length).split('; ')) {
    if (!conPagina && GRUESA.test(trozo)) continue;
    const m = UNA_PARTE.exec(trozo);
    if (!m) return 'mal escrita o es una parte que el acuerdo no tiene: «' + trozo + '»';
    if (!m[2] && !conPagina) continue;
    if (!m[2]) return 'en Recursos la parte lleva su página: «' + trozo + '»';
    if (!conPagina) return 'fuera de Recursos la cita no lleva página: «' + trozo + '»';
    const ns = numeros(m[3]);
    if ((m[2] === 'pág') !== (ns.length === 1)) return '«pág.» es para una página y «págs.» para varias';
    const [a, b] = PARTES[m[1]];
    const fuera = ns.filter(n => n < a || n > b);
    if (fuera.length) return 'la página ' + fuera.join(', ') + ' no es de «' + m[1] + '» (va de la ' + a + ' a la ' + b + ')';
  }
  return '';
}
const partesDe = norma => String(norma || '').slice(ACUERDO.length).split('; ').map(t => (UNA_PARTE.exec(t) || GRUESA.exec(t) || [])[1]).filter(Boolean);

/* Las citas de un texto corrido. Tres cosas:
   · toda página que se nombre es una de las ocho de esa Gaceta;
   · cuando la cita dice el punto («CUARTO, pág. 7», «punto cuarto, pág. 7»),
     la página es de ese punto;
   · cuando dice la letra y el numeral, o varios numerales («B, numerales 4,
     5 y 6, pág. 5»), las páginas son de esos numerales. */
function citasMal(texto, donde) {
  const out = [];
  const t = String(texto);
  let m;
  /* Sin página, la cita se comprueba igual: la letra y el numeral existen. */
  const letra = /(?<![\p{L}])TERCERO, ([A-Z])(?![\p{L}])/gu;
  while ((m = letra.exec(t))) if (!/[ABC]/.test(m[1])) out.push(donde + ': el TERCERO no tiene letra ' + m[1]);
  const numeralSin = new RegExp('\\b([ABC]), numeral(?:es)? (' + LISTA + ')(?!\\d|, págs?\\.)', 'g');
  while ((m = numeralSin.exec(t))) {
    const faltan = numeros(m[2]).filter(n => !PARTES['TERCERO, ' + m[1] + ', numeral ' + n]);
    if (faltan.length) out.push(donde + ': «' + m[0] + '» nombra un numeral que la letra ' + m[1] + ' no tiene');
  }
  const quintoSin = new RegExp('\\bQUINTO, numeral(?:es)? (' + LISTA + ')(?!\\d|, págs?\\.)', 'gi');
  while ((m = quintoSin.exec(t))) {
    const faltan = numeros(m[1]).filter(n => !PARTES['QUINTO, numeral ' + n]);
    if (faltan.length) out.push(donde + ': «' + m[0] + '» nombra un numeral que el QUINTO no tiene');
  }
  const consid = /CONSIDERANDO \((\d+)\)/g;
  while ((m = consid.exec(t))) if (!PARTES['CONSIDERANDO (' + m[1] + ')']) out.push(donde + ': el acuerdo no tiene CONSIDERANDO (' + m[1] + ')');
  const suelta = new RegExp('\\bpágs?\\. (' + LISTA + ')', 'g');
  while ((m = suelta.exec(t))) numeros(m[1]).filter(n => n < 1 || n > ULTIMA).forEach(n => out.push(donde + ': la página ' + n + ' no existe (el acuerdo va de la 1 a la ' + ULTIMA + ')'));

  const conNumeral = new RegExp('\\b([ABC]), numeral(?:es)? (' + LISTA + '), págs?\\. (' + LISTA + ')', 'g');
  while ((m = conNumeral.exec(t))) {
    const rangos = numeros(m[2]).map(n => PARTES['TERCERO, ' + m[1] + ', numeral ' + n]);
    if (rangos.some(r => !r)) { out.push(donde + ': «' + m[0] + '» nombra un numeral que la letra ' + m[1] + ' no tiene'); continue; }
    const a = Math.min(...rangos.map(r => r[0])), b = Math.max(...rangos.map(r => r[1]));
    numeros(m[3]).filter(n => n < a || n > b).forEach(n => out.push(donde + ': la página ' + n + ' no es de «' + m[1] + ', numeral ' + m[2] + '»'));
  }
  const quinto = new RegExp('\\bQUINTO, numeral(?:es)? (' + LISTA + '), págs?\\. (' + LISTA + ')', 'gi');
  while ((m = quinto.exec(t))) {
    const rangos = numeros(m[1]).map(n => PARTES['QUINTO, numeral ' + n]);
    if (rangos.some(r => !r)) { out.push(donde + ': «' + m[0] + '» nombra un numeral que el QUINTO no tiene'); continue; }
    const a = Math.min(...rangos.map(r => r[0])), b = Math.max(...rangos.map(r => r[1]));
    numeros(m[2]).filter(n => n < a || n > b).forEach(n => out.push(donde + ': la página ' + n + ' no es de «QUINTO, numeral ' + m[1] + '»'));
  }
  const simples = Object.assign({}, GRUESAS);
  Object.keys(PARTES).filter(p => !/numeral/.test(p)).forEach(p => { simples[p] = PARTES[p]; });
  const nombres = Object.keys(simples).map(p => p.replace(/[()]/g, '\\$&')).join('|');
  const conPunto = new RegExp('(?<![\\p{L}])(' + nombres + '), págs?\\. (' + LISTA + ')', 'giu');
  while ((m = conPunto.exec(t))) {
    const clave = Object.keys(simples).find(p => p.toLowerCase() === m[1].toLowerCase());
    const [a, b] = simples[clave];
    numeros(m[2]).filter(n => n < a || n > b).forEach(n => out.push(donde + ': la página ' + n + ' no es de «' + clave + '»'));
  }
  return out;
}
/* Cuántas citas lleva un texto: antes se contaban las páginas; ahora, cada
   punto o numeral que se nombra. */
const cuentaCitas = t => (String(t).match(/(?<![\p{L}])(?:[ABC], numeral(?:es)? \d|QUINTO, numeral(?:es)? \d|PRIMERO|SEGUNDO|CUARTO|SEXTO|SÉPTIMO|CONSIDERANDO \(\d|POR TANTO|encabezado)/gu) || []).length;

/* Los títulos de las tarjetas de la sección Aprende, llanos y sin su emoji. */
function titulosGuia(pagina) {
  const i = pagina.indexOf('id="s-aprende"'), j = pagina.indexOf('id="s-estructura"');
  const guia = i < 0 || j < 0 ? '' : pagina.slice(i, j);
  return (guia.match(/<h2[^>]*>[\s\S]*?<\/h2>/g) || []).map(h => llano(sinEtiquetas(h)));
}
const sitio = s => llano(String(s || '').replace(/^Guía \(Aprende\):\s*/, ''));

/* Las frases de un texto que nombran algo, con la ventana que las rodea. */
function ventanas(texto, re, ancho) {
  const out = []; let m;
  const g = new RegExp(re.source, 'g' + (re.flags.includes('i') ? 'i' : '') + (re.flags.includes('u') ? 'u' : ''));
  while ((m = g.exec(texto))) out.push(texto.slice(Math.max(0, m.index - ancho), m.index + m[0].length + ancho));
  return out;
}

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
  const titulo = t => filas.push({ titulo: t });

  const pagina = sinComentariosHtml(a.pagina);
  const vistaPagina = sinGuiones(pagina);
  const textoPagina = sinEtiquetas(vistaPagina);
  const fichaHtml = sinComentariosHtml(a.ficha);
  const ficha = sinGuiones(fichaHtml);
  const textoFicha = sinEtiquetas(ficha);
  const C = carga(a.contenido);
  const propio = sinComentariosJs(a.propio);
  const examen = BANCOS_VIEJOS.concat(BANCOS_NUEVOS).reduce((s, b) => s.concat((C[b] || []).map(it => Object.assign({ banco: b }, it))), []);
  const diag = (C.diagnosticoBanco || []).map(it => Object.assign({ banco: 'diagnóstico' }, it));
  const lab = ((C.laboratorioDirector || {}).casos || []).map(it => Object.assign({ banco: 'laboratorio' }, it));
  const preguntas = examen.concat(diag, lab);
  const criticos = Object.keys(BANCOS_CRITICOS).map(k => ({ k, banco: C[BANCOS_CRITICOS[k]] || [] }));
  const datos = cadenas(Object.keys(C).filter(k => !/^(window|document)$/.test(k)).map(k => C[k]));
  const textoDatos = datos.join(' \n ');
  const tres = [['página', textoPagina], ['contenido', textoDatos], ['ficha', textoFicha]];
  const recursos = bloque(pagina, 's-recursos', 'div') || '';

  /* ── 1 · no es del alumno ──────────────────────────────────── */
  titulo('1 · Solo para el maestro registrado');
  const cat = carga(a.catalogo);
  const enCatalogo = (cat.MISSIONS || []).filter(m => /directiva|0158/i.test(String(m.url) + ' ' + String(m.title)));
  ok((cat.MISSIONS || []).length > 50 && !enCatalogo.length, 'no está en el catálogo del alumno (js/data/misiones.js)', enCatalogo.map(m => m.title));
  ok(cat.RUTAS && !/directiva|0158/i.test(JSON.stringify(cat.RUTAS)), 'ni en la Ruta de la Palabra ni en ninguna otra ruta');
  const asoma = Object.keys(a.publicos).filter(k => SU_NOMBRE.test(a.publicos[k]));
  ok(Object.keys(a.publicos).length >= PUBLICOS.length && !asoma.length, 'ninguna página ni dato que abre el alumno o la familia la nombra', asoma);
  const M = carga(a.maestro.replace(/document\.addEventListener\([\s\S]*$/, ''));
  const areas = (M.MF_AREAS || []).filter(x => x.k === 'directiva');
  ok(areas.length === 1 && areas[0].titulo === 'Concurso de Directiva Docente', 'las Misiones del maestro tienen un área «directiva» que se llama «Concurso de Directiva Docente»', areas.map(x => x.titulo));
  const suyas = [].concat(...(M.MF_AREAS || []).map(x => x.temas.filter(t => t.url === PAGINA).map(() => x.k)));
  ok(suyas.join() === 'directiva', 'la misión se abre desde esa área y solo desde ella', suyas);
  const temasArea = (areas[0] || {}).temas || [];
  const suTema = temasArea.find(t => t.url === PAGINA) || {};
  ok(suTema.t === TITULO_AREA, 'y allí lleva su título entero, con «D14» delante', suTema.t);
  const d01 = temasArea.findIndex(t => /^D01 · /.test(t.t || '')), d08 = temasArea.findIndex(t => /^D08 · /.test(t.t || ''));
  const guiaPec = temasArea.findIndex(t => /directiva-pec-guia-2008\//.test(t.url || ''));
  ok(d01 >= 0 && d08 > d01 && guiaPec > d08 && temasArea.indexOf(suTema) > guiaPec, 'va después de D01, de D08 y de la misión de la Guía del PEC de 2008', temasArea.map(t => (t.t || '').slice(0, 12)));
  /* El tema de evaluación que espera en el área de leyes es otro: es para el
     docente de grado y sigue en «Pronto» (sin dirección). */
  const pronto = [].concat(...(M.MF_AREAS || []).filter(x => x.k !== 'directiva').map(x => x.temas)).filter(t => t.t === 'Evaluación: qué manda la norma');
  ok(pronto.length === 1 && !pronto[0].url && /^Notas, recuperación, alumnos NSP y actas\./.test(pronto[0].s || ''), 'el tema «Evaluación: qué manda la norma» sigue en «Pronto» en su área, sin tocar', pronto.map(t => t.url || 'sin dirección'));
  const primerGuion = /<script\b[^>]*>/.exec(pagina) || [''];
  ok(/src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"/.test(primerGuion[0]) && pagina.indexOf(primerGuion[0]) < pagina.indexOf('</head>') && !/\b(defer|async)\b/.test(primerGuion[0]),
    'la página lleva el candado, el primero de sus guiones y en el <head>', primerGuion[0]);
  ok(/<meta name="robots" content="noindex">/.test(pagina), 'y pide a los buscadores que no la listen');
  ok(!/<script[^>]*metas-registro/.test(pagina), 'no carga el registro de avance del alumno');
  ok(!/wa\.me|api\.whatsapp|whatsapp:\/\//i.test(pagina), 'ni trae botón para compartirla por WhatsApp');
  ok(/href="\.\.\/\.\.\/index\.html"/.test(pagina), 'y se vuelve a la portada, que es donde están las Misiones del maestro');

  /* ── 2 · una sola fuente, por punto, numeral y página ──────── */
  titulo('2 · Una sola fuente, citada por punto y numeral');
  ok(a.hayPdf, 'el acuerdo está en _dev/leyes/, que es donde se guardan las fuentes');
  ok(a.leeme.includes('acuerdo-0158-se-2025-evaluacion-ponderacion.pdf') && /son imágenes|tablas[^.]*imágenes/i.test(a.leeme) && /60\/10\/10\/20|60, 10, 10 y 20/.test(a.leeme) && /columna izquierda/i.test(a.leeme),
    'y el README de las fuentes dice que sus tablas son imágenes, cuál es la tabla de la formación específica y que de la página 8 solo vale la columna izquierda');
  const ref = sinEtiquetas(bloque(pagina, 'docente-referencia', 'div') || '');
  ok(/Acuerdo No\. 0158-SE-2025/.test(ref) && /Secretaría de Educación/.test(ref) && /La Gaceta/.test(ref) && /36,777/.test(ref) && /27 de febrero de 2025/.test(ref) && /0?6 de febrero de 2025/.test(ref),
    'Recursos dice la fuente entera: número del acuerdo, Secretaría, número y fecha de La Gaceta y fecha del acuerdo');
  const listaPartes = bloque(pagina, 'paginas-acuerdo', 'ul') || '';
  const partesMal = citasMal(sinEtiquetas(listaPartes), 'Recursos');
  ok((listaPartes.match(/<li\b/g) || []).length === 10 && !partesMal.length && ['PRIMERO, pág. 2', 'SEGUNDO, págs. 2 y 3', 'TERCERO, A, numerales 1 a 4, págs. 3 y 4', 'TERCERO, B, numerales 1 a 10, págs. 4 y 5', 'TERCERO, C, numerales 1 a 9, págs. 5 a 7', 'CUARTO, pág. 7', 'QUINTO, numerales 1 y 2, págs. 7 y 8'].every(x => listaPartes.includes(x)),
    'y lista las partes del acuerdo con sus páginas', partesMal.slice(0, 3));

  const sinNorma = preguntas.map(it => ({ it, mal: normaMal(it.norma) })).filter(x => x.mal).map(x => x.it.banco + ' ' + (x.it.k || x.it.q || x.it.term) + ': ' + x.mal);
  ok(preguntas.length >= 130 && !sinNorma.length, 'cada pregunta del examen, del diagnóstico y del laboratorio dice su punto y su numeral, sin página, y ese numeral existe (' + preguntas.length + ')', sinNorma.slice(0, 5));

  const malDatos = [...new Set([].concat(...datos.map(s => citasMal(s, 'contenido'))))];
  ok(cuentaCitas(textoDatos) >= 180 && !malDatos.length, 'ningún dato cita una letra, un numeral o un considerando que el acuerdo no tiene', malDatos.slice(0, 5));
  const malPagina = [...new Set(citasMal(textoPagina, 'página'))];
  ok(cuentaCitas(textoPagina) >= 60 && !malPagina.length, 'ni la pantalla', malPagina.slice(0, 5));
  const malFicha = [...new Set(citasMal(textoFicha, 'ficha'))];
  ok(cuentaCitas(textoFicha) >= 25 && !malFicha.length, 'ni la ficha', malFicha.slice(0, 5));

  /* Cada tarjeta de Aprende que enseña el acuerdo termina diciendo de dónde
     sale. Las tres que no enseñan un dato del acuerdo no la llevan. */
  const iA = pagina.indexOf('id="s-aprende"'), jA = pagina.indexOf('id="s-estructura"');
  const guia = pagina.slice(iA, jA);
  const tarjetas = guia.split(/<h2[^>]*>/).slice(1).map(t => ({ titulo: sinEtiquetas(t.split('</h2>')[0]), cuerpo: t }));
  const queEnsenan = tarjetas.filter(t => !/con cuánto se aprueba|Cómo se prepara este tema|Lo que el acuerdo no dice/.test(t.titulo));
  const sinCita = queEnsenan.filter(t => {
    const m = /<p class="fuente-guia">📜 (Acuerdo 0158-SE-2025, [^<]*?)\.<\/p>/.exec(t.cuerpo);
    return !m || normaMal(m[1]);
  }).map(t => t.titulo);
  ok(queEnsenan.length >= 19 && !sinCita.length, 'cada tarjeta de Aprende termina con su punto y su numeral, sin página (' + queEnsenan.length + ')', sinCita);
  /* La columna derecha de la página 8 es otro acuerdo, de otra Secretaría. */
  const ajeno = tres.filter(([, t]) => /1057|SEDS\b|Desarrollo Social/.test(t)).map(x => x[0]);
  ok(!ajeno.length, 'nada sale de la columna derecha de la página 8, que es otro acuerdo', ajeno);
  const enlaces = (pagina + fichaHtml).match(/href="[^"]*"/g) || [];
  const reparte = enlaces.filter(h => /_dev\/|\.pdf(\?|#|")/i.test(h));
  ok(!reparte.length, 'ni la misión ni la ficha enlazan la carpeta de fuentes, que no se publica', reparte);

  /* ── 3 · los números, como están impresos ──────────────────── */
  titulo('3 · Los números, como están impresos');
  Object.keys(TABLAS).forEach(id => {
    const hay = filasDe(bloque(pagina, id, 'table'));
    ok(JSON.stringify(hay) === JSON.stringify(TABLAS[id]) && hay.every(f => f.slice(0, -1).reduce((s, n) => s + n, 0) === 100),
      'la tabla «' + id + '» trae los puntos del acuerdo y cada fila suma 100', hay);
  });
  const todas = (bloque(pagina, 'tabla-todas', 'table') || '').match(/<tr><td>[\s\S]*?<\/tr>/g) || [];
  const sumas = todas.map(tr => (tr.match(/<td>(\d+)<\/td>/g) || []).reduce((s, td) => s + +td.replace(/\D/g, ''), 0));
  ok(todas.length === 6 && sumas.every(s => s === 100) && /específica[\s\S]*?<td>60<\/td><td>10<\/td><td>10<\/td><td>-<\/td><td>20<\/td>/.test(todas[5] || ''),
    'el resumen de las seis filas también suma 100 en cada una, y la de la formación específica es 60, 10, 10 y 20', sumas);
  /* El dato que el encargo traía distinto del PDF. Se vigila donde se escribe
     como frase: valores y actitudes vale 10 en la formación específica. */
  const cincoMal = tres.filter(([, t]) => ventanas(t, /formación específica/i, 160).some(v => /valores y actitudes[^.]{0,25}\b(?:vale(?:n)?|son|:)\s*(?:<[^>]+>)?5\b/i.test(v) && !/5 en la primera/.test(v))).map(x => x[0]);
  ok(!cincoMal.length && /Valores y actitudes vale 5 en la primera tabla y 10 en la segunda/.test(textoPagina) && /Valores y actitudes vale 5 en la primera tabla y 10 en la segunda/.test(textoFicha),
    'valores y actitudes vale 10 en la formación específica, y la pantalla y la hoja avisan que el 5 es de la otra tabla', cincoMal);
  const itEspecifica = examen.concat(diag).filter(it => /C, numeral 2/.test(it.norma || '') && /valores y actitudes/i.test(vista(it).lee));
  ok(itEspecifica.every(it => !/^5$/.test(vista(it).bien.trim())), 'y ninguna pregunta da por buena la respuesta «5» para ese dato', itEspecifica.filter(it => /^5$/.test(vista(it).bien.trim())).map(it => it.k));
  const tablaNiveles = bloque(pagina, 'tabla-niveles', 'table') || '';
  const filasNiveles = (tablaNiveles.match(/<tr><td>[\s\S]*?<\/tr>/g) || []).map(tr => (tr.match(/<td>([\s\S]*?)<\/td>/g) || []).slice(0, 2).map(sinEtiquetas));
  ok(JSON.stringify(filasNiveles) === JSON.stringify(NIVELES), 'los niveles de desempeño llevan los rangos del acuerdo: 91 a 100, 80 a 90, 70 a 79 y Hasta 69', filasNiveles);
  ok(NIVELES.every(([r, n]) => new RegExp(r + ' ' + n + ' ').test(textoFicha)), 'y la ficha trae los mismos cuatro rangos');
  const escala = bloque(pagina, 'tabla-escala', 'table') || '';
  const filasEscala = (escala.match(/<tr><td>[\s\S]*?<\/tr>/g) || []).map(tr => sinEtiquetas((tr.match(/<td>([\s\S]*?)<\/td>/) || ['', ''])[1]));
  ok(JSON.stringify(filasEscala) === JSON.stringify(ESCALA_PREBASICA), 'la escala de Prebásica tiene sus tres niveles, en su orden', filasEscala);
  /* Una nota con decimales no tiene nivel en el acuerdo. Solo se nombra para
     decir que el acuerdo no la resuelve, y no se pregunta en el examen. */
  const DECIMAL = /\b\d{2}[.,]\d\b/;
  const conDecimal = examen.concat(diag).filter(it => DECIMAL.test(JSON.stringify(it))).map(it => it.k);
  const decimalSuelto = tres.map(([k, t]) => [k, ventanas(t.replace(/36,777/g, ''), DECIMAL, 260).filter(v => !/no resuelve|no dice|no habla de decimales|no trae ninguna regla/.test(v))]).filter(x => x[1].length).map(x => x[0] + ': «' + x[1][0].slice(200, 300) + '»');
  ok(!conDecimal.length && !decimalSuelto.length, 'ninguna nota con decimales se manda a un nivel: donde aparece, se dice que el acuerdo no la resuelve', conDecimal.concat(decimalSuelto));
  ok(/no dice a qué nivel va una nota con decimales/.test(textoPagina) && /no dice a qué nivel va una nota con decimales/.test(textoFicha), 'y la pantalla y la hoja lo avisan con esas palabras');

  /* ── 4 · dos escalas y tres palabras ───────────────────────── */
  titulo('4 · Cada escala y cada palabra, en su nivel');
  const esPreb = s => ESCALA_PREBASICA.includes(s.trim());
  const esDesemp = s => NIVELES.some(n => n[1] === s.trim());
  const conResp = examen.concat(diag).map(it => ({ it, v: vista(it), partes: partesDe(it.norma) }));
  const mezcla = conResp.filter(x =>
    (esPreb(x.v.bien) && !(x.it.tema === 'preb' && x.partes.every(p => /^TERCERO, A/.test(p)))) ||
    (esDesemp(x.v.bien) && !(x.it.tema !== 'preb' && x.partes.includes('CUARTO'))) ||
    (x.it.tema === 'preb' && x.partes.some(p => !/^TERCERO, A/.test(p))) ||
    (x.partes.includes('CUARTO') && x.it.tema === 'preb') ||
    (/nivel de desempeño/i.test(x.v.lee) && !x.partes.includes('CUARTO')) ||
    (x.partes.includes('CUARTO') && ESCALA_PREBASICA.some(n => x.v.bien.includes(n)))
  ).map(x => x.it.k);
  ok(conResp.length === 120 && !mezcla.length, 'ninguna pregunta mezcla las escalas: «En inicio», «En proceso» y «Logro previsto» solo en Prebásica, y los niveles de desempeño solo con el punto CUARTO', mezcla);
  ok(/«En inicio», «En proceso» y «Logro previsto» son de Prebásica\. «Excelente», «Avanzado», «Básico» e «Inicial» son/.test(textoPagina) && /«En inicio», «En proceso» y «Logro previsto» son de Prebásica\. «Excelente», «Avanzado», «Básico» e «Inicial» son de Básica y Media/.test(textoFicha),
    'la pantalla y la hoja avisan que las dos escalas no se mezclan');
  ok(textoPagina.includes(MINIMA_BASICA) && textoPagina.includes('«' + MINIMA_MEDIA + '»') && textoFicha.includes(MINIMA_BASICA) && textoFicha.includes('«' + MINIMA_MEDIA + '»'),
    'la nota mínima va con las palabras de cada nivel: «áreas curriculares y campos de conocimiento» en Básica y «espacios curriculares del plan de estudio» en Media');
  /* La evaluación parcial es la excepción: el acuerdo la escribe igual en
     Básica (numeral 3) y en Media (numeral 5), con las tres palabras. */
  const sinParcial = s => s.replace(/\(espacio curricular\)/g, '');
  const soloB = x => x.partes.length && x.partes.every(p => /^TERCERO, B/.test(p));
  const soloC = x => x.partes.length && x.partes.every(p => /^TERCERO, C/.test(p));
  const todos = conResp.concat(lab.map(it => ({ it, v: vista(it), partes: partesDe(it.norma) })));
  const palabras = todos.filter(x => {
    const t = sinParcial(x.v.lee + ' ' + x.v.bien);
    if (soloB(x) && /espacios? curricular/i.test(t)) return true;
    if (soloC(x) && !x.partes.includes('TERCERO, C, numeral 5') && /áreas? curricular|campos? de conocimiento/i.test(t)) return true;
    if (x.it.tema === 'preb' && /áreas? curricular|campos? de conocimiento|espacios? curricular/i.test(t)) return true;
    if (/espacios curriculares del plan de estudio/.test(t) && !x.partes.some(p => /^TERCERO, C/.test(p))) return true;
    return false;
  }).map(x => x.it.k);
  ok(!palabras.length, 'ninguna pregunta de Básica habla de «espacios curriculares», ni una de Media de «áreas curriculares», ni una de Prebásica de ninguna de las dos', palabras);
  ok(/tres áreas de desarrollo/.test(textoPagina) && /no trae tabla de puntos ni nota mínima/.test(textoPagina) && /no trae tabla de puntos ni nota mínima/.test(textoFicha), 'y de Prebásica se dice que evalúa tres áreas de desarrollo, sin tabla de puntos ni nota mínima');

  /* ── 5 · «para el año escolar 2025» ────────────────────────── */
  titulo('5 · «Para el año escolar 2025», sin decir qué pasa después');
  ok(textoPagina.includes(PRIMERO) && textoFicha.includes(PRIMERO), 'el punto PRIMERO va al pie de la letra en la pantalla y en la hoja, con su «para el año escolar 2025»');
  const afirma = tres.map(([k, t]) => [k, ventanas(t, SIGUE_VIGENTE, 150).filter(v => !NO_SE_SABE.test(v))]).filter(x => x[1].length).map(x => x[0] + ': «' + x[1][0].slice(110, 220) + '»');
  ok(!afirma.length, 'nada afirma que el acuerdo siga vigente después de 2025', afirma);
  ok(/no dice si sigue vigente después/.test(textoPagina) && /no dice si sigue vigente después/.test(textoFicha) && /confírmelo con la convocatoria/i.test(textoPagina) && /confírmelo con la convocatoria/i.test(textoFicha),
    'la pantalla y la hoja avisan que no dicen si sigue vigente y mandan a confirmarlo con la convocatoria');
  const otros = tres.map(([k, t]) => [k, ventanas(t, /\b20(?:2[6-9]|3\d)\b/, 110).filter(v => !/concurso|convocatoria|temario|diciembre de 2026/i.test(v))]).filter(x => x[1].length).map(x => x[0] + ': «' + x[1][0].slice(70, 160) + '»');
  ok(!otros.length, 'un año posterior a 2025 solo aparece para hablar del concurso, de su convocatoria o de cuándo se leyó la fuente', otros);
  const preguntaDespues = preguntas.filter(it => /\b20(?:2[6-9]|3\d)\b/.test(JSON.stringify(it))).map(it => it.k);
  ok(!preguntaDespues.length, 'y ninguna pregunta nombra un año posterior', preguntaDespues);

  /* ── 6 · al director no se le inventan funciones ───────────── */
  titulo('6 · Al director no se le inventan funciones');
  const AVISO = /El acuerdo no trae un artículo que diga qué supervisa el director/;
  const cabezaLab = sinEtiquetas(bloque(pagina, 's-lab', 'div') || '');
  ok(AVISO.test(cabezaLab) && AVISO.test((C.laboratorioDirector || {}).intro || ''), 'el laboratorio avisa, arriba, que el acuerdo no trae un artículo que diga qué supervisa el director');
  ok(/No trae un artículo que diga qué supervisa el director en la evaluación/.test(textoPagina.slice(textoPagina.indexOf('Lo que el acuerdo no dice'))) && /No trae un artículo que diga qué supervisa el director en la evaluación/.test(textoFicha),
    'la sección Aprende y la hoja lo repiten');
  /* El juego de clasificar tiene una columna «El acuerdo no dice eso»: sus
     frases son falsas a propósito y la columna lo dice. No se cuentan. */
  const noLoDice = [].concat(...(C.classGroups || []).filter(g => /no dice/i.test(g.headB || '')).map(g => g.words.filter(w => w.t === g.colB).map(w => w.w)));
  const datosSinFalsas = datos.filter(s => !noLoDice.includes(s)).join(' \n ');
  const inventa = [['página', textoPagina], ['contenido', datosSinFalsas], ['ficha', textoFicha], ['guion', propio]].map(([k, t]) => [k, ventanas(t, DIRECTOR_MANDA, 130).filter(v => !LO_NIEGA.test(v))]).filter(x => x[1].length).map(x => x[0] + ': «' + x[1][0].slice(90, 220) + '»');
  ok(!inventa.length, 'ninguna frase le pone al director un deber como si lo dijera el acuerdo', inventa);
  const sinPunto = lab.filter(c => { const b = (c.opciones || []).find(o => o.ok) || {}; return !/PRIMERO|SEGUNDO|TERCERO|CUARTO|QUINTO|SEXTO|SÉPTIMO|numeral|considerando/.test(String(b.t) + ' ' + String(b.porque)); }).map(c => c.k);
  ok(lab.length >= 12 && lab.every(c => !normaMal(c.norma)) && !sinPunto.length, 'cada caso del laboratorio cita el numeral que lo resuelve, y la razón de la decisión correcta nombra el punto o el numeral (' + lab.length + ')', sinPunto);
  ok(/Eso no sale del acuerdo\. /.test(propio) && /Así se aplica el acuerdo\. /.test(propio), 'y el laboratorio responde con «así se aplica el acuerdo» o «eso no sale del acuerdo», no con lo que «debe» hacer un director');

  /* ── 7 · el centro es inventado ────────────────────────────── */
  titulo('7 · El centro del caso es inventado, y se dice');
  ok(/Valle de Luz[^.]*\. Ese centro es inventado/.test(cabezaLab) && /Valle de Luz, un centro inventado/.test((C.laboratorioDirector || {}).intro || ''), 'el laboratorio dice que el Centro Educativo Valle de Luz es inventado');
  ok(/Valle de Luz[^.]*son inventados/.test(textoFicha) && /El centro y las personas de la práctica son inventados/.test(textoFicha), 'y la ficha lo dice dos veces: en la práctica y en la nota');
  const centros = tres.map(([k, t]) => [k, (t.match(/\b(?:Centro Educativo|Centro de Educación Básica|Instituto|Escuela|Jardín de Niños|Colegio) (?:[A-ZÁÉÍÓÚ][\p{L}]+(?: (?:de|del|la|los) )?)+/gu) || []).filter(n => !/Valle de Luz/.test(n))]).filter(x => x[1].length).map(x => x[0] + ': ' + x[1][0]);
  ok(!centros.length, 'no se nombra ningún otro centro, que podría ser real', centros);

  /* ── 8 · el diagnóstico ────────────────────────────────────── */
  titulo('8 · El diagnóstico de entrada');
  ok(diag.length === 40, 'son 40 preguntas', diag.length);
  const porTema = TEMAS.map(t => diag.filter(q => q.tema === t));
  ok(porTema.every(g => g.length === 10 && g.filter(q => q.tipo === 'sel').length === 4 && g.filter(q => q.tipo === 'vf').length === 3 && g.filter(q => q.tipo === 'comp').length === 3),
    'diez por tema, mixtas: cuatro de selección, tres de verdadero o falso y tres de completar', porTema.map(g => g.length));
  ok(new Set(diag.map(q => q.k)).size === 40 && diag.every(q => /^dg-[apbm]-\d\d$/.test(q.k)), 'cada una con su clave, sin repetir');
  const delExamen = new Set(examen.map(it => llano(it.q || it.term)));
  const copiadas = diag.filter(q => delExamen.has(llano(q.q))).map(q => q.k);
  ok(!copiadas.length, 'ninguna es una pregunta del examen', copiadas);
  const sel = diag.filter(q => q.tipo === 'sel');
  const reparto = [0, 1, 2, 3].map(i => sel.filter(q => q.a === i).length);
  ok(sel.every(q => q.o.length === 4) && Math.max(...reparto) <= sel.length * 0.4, 'la correcta de la selección está repartida: ninguna letra pasa del 40 %', reparto);
  const vf = diag.filter(q => q.tipo === 'vf'), ciertas = vf.filter(q => q.a === true).length;
  ok(ciertas >= vf.length * 0.35 && ciertas <= vf.length * 0.65, 'y el verdadero o falso no se inclina a un lado', ciertas + ' de ' + vf.length);
  const temasD = C.temasDirectiva || [];
  ok(temasD.map(t => t.id).join() === TEMAS.join() && temasD.every(t => t.nombre && t.normas && titulosGuia(pagina).includes(sitio(t.seccion))), 'los cuatro temas dicen su nombre, sus numerales y una tarjeta de Aprende que existe', temasD.filter(t => !titulosGuia(pagina).includes(sitio(t.seccion))).map(t => t.seccion));
  ok(/id="s-diagnostico"/.test(pagina) && /La meta aquí es 100\./.test(propio) && !/\b75\b/.test(propio), 'tiene su pestaña, dice que la meta es 100 y no nombra un listón de aprobado');

  /* ── 9 · el laboratorio ────────────────────────────────────── */
  titulo('9 · El laboratorio: aplique el acuerdo en su centro');
  const malArmados = lab.filter(c => !(c.k && c.titulo && c.situacion && c.pregunta === '¿Qué hace usted?' && Array.isArray(c.opciones) && c.opciones.length >= 3 && c.opciones.filter(o => o.ok).length === 1 && c.opciones.every(o => o.t && o.porque))).map(c => c.k);
  ok(lab.length >= 12 && !malArmados.length, 'cada caso trae su situación, «¿Qué hace usted?», una sola decisión correcta y la razón de cada opción', malArmados);
  ok(TEMAS.every(t => lab.some(c => c.tema === t)) && new Set(lab.map(c => c.k)).size === lab.length, 'hay casos de los cuatro temas, y ninguno repite su clave');
  const sitioBuena = [0, 1, 2].map(i => lab.filter(c => c.opciones.findIndex(o => o.ok) === i).length);
  ok(Math.max(...sitioBuena) <= Math.ceil(lab.length * 0.45), 'la decisión correcta no está siempre en el mismo sitio', sitioBuena);
  ok(/🧪 Laboratorio: aplique el acuerdo en su centro/.test(textoPagina) && (C.laboratorioDirector || {}).titulo === 'Aplique el acuerdo en su centro', 'y la pestaña se llama como el laboratorio');

  /* ── 10 · qué falta para el 100 % ──────────────────────────── */
  titulo('10 · Al calificar, qué falta para el 100 %');
  ok(BANCOS_VIEJOS.concat(BANCOS_NUEVOS).every(b => (C[b] || []).length === 10) && C.EVAL_FORMAS === 30, 'ocho bancos de diez preguntas y 30 formas del banco de siempre: con el banco grande, 50 formas');
  const titulos = titulosGuia(pagina);
  const sinSitio = examen.filter(it => !TEMAS.includes(it.tema) || !titulos.includes(sitio(it.estudia || it.fuente)) || !/^Guía \(Aprende\): /.test(it.estudia || it.fuente || '')).map(it => it.k);
  ok(examen.length === 80 && !sinSitio.length, 'cada pregunta del examen lleva su tema y dónde se estudia, y esa tarjeta existe en Aprende', sinSitio.slice(0, 5));
  ok(new Set(examen.map(it => it.k)).size === 80, 'y las 80 tienen su clave, sin repetir');
  const flojos = criticos.filter(c => c.banco.length < 3).map(c => c.k);
  ok(!flojos.length && (C.critCaseQuestions || []).length >= 4, 'la prueba de Pensamiento Crítico va aparte y tiene sus seis bancos: caso, error, decisión, comparación, causa y efecto', flojos);
  ok(/despues\('gradeEval',ddPintaFalta\)/.test(propio) && /despues\('calcCritTotal',ddPintaFaltaCritica\)/.test(propio) && /id="faltaPanel"/.test(pagina) && /id="faltaCritPanel"/.test(pagina),
    'al calificar una y otra se pinta el panel de «qué falta»');
  ok(/'Lo dice: '\+f\.it\.norma\+'\. Se estudia en: '/.test(propio) && /le faltan '\+\(100-nota\)\+' puntos/.test(propio), 'que dice cuántos puntos faltan y el numeral de cada fallo');

  /* ── 11 · el acuerdo, punto por punto ──────────────────────── */
  titulo('11 · El acuerdo, punto por punto');
  const camino = bloque(pagina, 'camino-acuerdo', 'ol') || '';
  const puntos = (camino.match(/<li>[\s\S]*?<\/li>/g) || []).map(li => ({ nombre: (/<strong>([^<.]+)\./.exec(li) || [])[1], norma: (/<span class="norma">([^<]+)<\/span>/.exec(li) || [])[1] || '' }));
  ok(puntos.map(p => p.nombre).join() === 'PRIMERO,SEGUNDO,TERCERO,CUARTO,QUINTO,SEXTO,SÉPTIMO', 'los siete puntos, en su orden', puntos.map(p => p.nombre));
  const puntosMal = puntos.filter(p => p.norma !== ACUERDO + p.nombre).map(p => p.nombre);
  ok(puntos.length === 7 && !puntosMal.length, 'y cada uno con su cita', puntosMal);
  const erratas = sinEtiquetas(bloque(pagina, 'docente-erratas', 'ul') || '');
  ok(/asterisco/.test(erratas) && /de lo los Bachilleratos en Ciencia y Humanidades/.test(erratas) && /desarrollan/.test(erratas) && /\[que\]/.test(erratas) && /son imágenes/.test(erratas),
    'Recursos anota los detalles del impreso: el asterisco sin nota, las tres erratas y que las tablas son imágenes');
  const pendientes = sinEtiquetas(bloque(pagina, 'docente-pendientes', 'ul') || '');
  ok(/instructivo/.test(pendientes) && /0668-SE-2022/.test(pendientes) && /2943-SE-2024/.test(pendientes) && /137 y 159/.test(pendientes) && /sigue vigente después del año escolar 2025/.test(pendientes) && /Qué supervisa el director/.test(pendientes) && /decimales/.test(pendientes) && /temario del concurso de 2027/.test(pendientes),
    'y las fuentes pendientes: el instructivo, los acuerdos derogados, los artículos 137 y 159, la vigencia, el director, los decimales y el temario');

  /* ── 12 · el lenguaje ──────────────────────────────────────── */
  titulo('12 · De usted, sin guiones largos y sin marca de grado');
  const textos = { 'página': textoPagina, contenido: textoDatos, guion: propio, ficha: textoFicha };
  const conGuion = Object.keys(textos).filter(k => /[—–]/.test(textos[k]));
  ok(!conGuion.length, 'ni un guion largo en la página, los datos, el guion ni la ficha', conGuion);
  const guionSoloTextos = (propio.match(/'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/g) || []).join(' \n ');
  const tuteos = [['página', textoPagina], ['contenido', textoDatos], ['guion', guionSoloTextos], ['ficha', textoFicha]]
    .map(([k, t]) => { const m = TUTEO.exec(t) || TUTEO_ORDEN.exec(t); return m ? k + ': «' + t.slice(Math.max(0, m.index - 25), m.index + 30).replace(/\s+/g, ' ') + '»' : null; }).filter(Boolean);
  ok(!tuteos.length, 'a quien estudia se le habla de usted', tuteos);
  ok(/\busted\b/i.test(textoPagina) && /\busted\b/i.test(textoFicha), 'y la palabra «usted» está en la pantalla y en la hoja');
  /* «1°, 2° y 3°», «3° grado» y «Décimo grado» sí se leen: son los grados que
     nombra el acuerdo, y las escenas los usan para aplicar sus tablas. Lo que
     no puede haber es la marca que dice para qué grado es la misión: la
     etiqueta «Grado:» o «Nivel:», el «6º» de las insignias del catálogo, un
     «misión para … grado», ni un grado en el título o en la portada. */
  const marca = /\b(Grado|Nivel):|\d\s*\.?\s*º|\b(?:[Mm]isión|[Ff]icha|[Hh]oja|[Aa]ctividad)\b[^.]{0,25}\bpara (?:el |la )?(?:\d|primer|segundo|tercer|cuarto|quinto|sexto|séptimo|octavo|noveno|décimo|undécimo|duodécimo)[^.]{0,8}grado/;
  const portada = sinEtiquetas((/<title>[\s\S]*?<\/title>/.exec(pagina) || [''])[0] + ' ' + ((/<header class="hero"[\s\S]*?<\/header>/.exec(pagina) || [''])[0]));
  const cabezaFicha = sinEtiquetas((/<div class="f-meta">[\s\S]*?<\/div>/.exec(ficha) || [''])[0]);
  ok(!marca.test(textoPagina) && !marca.test(textoFicha) && portada.length > 40 && !/\d\s*[°º]|\bgrado\b|\bciclo\b/i.test(portada) && !/\d\s*[°º]|\bgrado\b/i.test(cabezaFicha),
    'ni la pantalla ni la hoja llevan una marca de grado: los grados solo aparecen como contenido del acuerdo', [marca.exec(textoPagina), marca.exec(textoFicha)].filter(Boolean).map(m => m[0]));

  /* ── 13 · la ficha ─────────────────────────────────────────── */
  titulo('13 · La ficha del maestro');
  const T = (C.TEXTOS || {}).titulo;
  ok(T === TITULO && pagina.includes('<title>' + T + ' |') && textoFicha.includes('Misión ' + T), 'la página, el contenido y la ficha llaman igual a la misión', T);
  ok(recursos.includes('../../' + FICHA), 'la misión enlaza su ficha desde Recursos');
  ok(recursos.includes('../directiva-d01-concurso/d01-concurso.html') && /directiva-d08-[^"]*\.html/.test(recursos) && recursos.includes('../directiva-pec-guia-2008/pec-guia-2008.html'), 'y las otras tres misiones del concurso');
  ok(new RegExp('qr-mision-' + SLUG + '\\.png').test(ficha) && a.hayQr, 'la ficha trae el QR de la misión, y el QR existe');
  const guionFicha = /<script\b[^>]*>/.exec(fichaHtml) || [''];
  ok(/src="\.\.\/js\/solo-docente\.js\?v=\d+"/.test(guionFicha[0]), 'y lleva el candado: sin cuenta no se abre', guionFicha[0]);
  ok(!/N\.º-Lista|Hoja del Docente|Juega la misión/.test(textoFicha) && /Abra la misión en su teléfono/.test(textoFicha), 'no pide número de lista ni habla de «la hoja del docente»: es de quien estudia');
  ok(/Una sola fuente/.test(textoFicha) && /Acuerdo No\. 0158-SE-2025 de la Secretaría de Educación, publicado en el Diario Oficial La Gaceta núm\. 36,777 del jueves 27 de febrero de 2025/.test(textoFicha) && /Lo que el acuerdo no dice/.test(textoFicha),
    'dice su única fuente, entera, y lo que el acuerdo no dice');
  ok(/60 \(taller\/laboratorio\*\) 10 10 20 100/.test(textoFicha) && /35 \(aula\) 10 5 50 100/.test(textoFicha) && /45 10 10 5 30 100/.test(textoFicha) && /30 10 10 50 100/.test(textoFicha), 'trae las tablas de puntos con los números del acuerdo');
  const renglones = (ficha.match(/<div class="renglones">/g) || []).length;
  ok(renglones >= 1 && /Taller: mire su centro con el acuerdo en la mano/.test(textoFicha) && /Mi camino al 100 %/.test(textoFicha) && /Pauta de Respuestas/.test(textoFicha), 'trae el taller para mirar su centro, la tabla del camino al 100 % y la pauta');
  ok(/id="tarea-registro"/.test(pagina) && /id="tarea-familia"/.test(pagina), 'y la pestaña Tareas trae las dos tareas largas');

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
    propio: lee(CARPETA + '/js/d14-evaluacion-0158-propio.js'),
    ficha: lee(FICHA),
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
  return c;
}
/* Cambia un trozo y avisa si el trozo no estaba: un ensayo que no rompe nada
   sale «verde» y parece que la regla no vigila, cuando lo que falló fue el
   ensayo. */
function cambia(txt, de, a) {
  if (typeof de === 'string' ? !txt.includes(de) : !de.test(txt)) throw new Error('el ensayo no encontró qué romper: ' + de);
  return txt.replace(de, a);
}
const H2_FUNCIONES = '<h2>🔁 Las tres funciones de la evaluación</h2>';
const MC_TALLER = "k:'mc-especifica-taller'";

const ENSAYOS = [
  ['la misión entra al catálogo del alumno', /no está en el catálogo del alumno/, a => { a.catalogo = cambia(a.catalogo, 'const MISSIONS = [', "const MISSIONS = [\n  { id: 9999, title: 'Acuerdo 0158', url: '" + PAGINA + "' },"); }],
  ['una ruta la toma como etapa', /ni en ninguna otra ruta/, a => { a.catalogo = cambia(a.catalogo, /const RUTAS = (\{|\[)/, m => m + (m.endsWith('{') ? " directiva: { nombre: 'Directiva' }," : " { id: 'directiva' },")); }],
  ['la portada la enlaza a la vista del alumno', /que abre el alumno o la familia/, a => { a.publicos['index.html'] += '<a href="' + PAGINA + '">D14</a>'; }],
  ['el índice público de fichas lista su ficha', /que abre el alumno o la familia/, a => { a.publicos['fichas/index.html'] += '<a href="ficha-' + SLUG + '.html">D14</a>'; }],
  ['el service worker la guarda para todos', /que abre el alumno o la familia/, a => { a.publicos['sw.js'] += "\n// '" + PAGINA + "'"; }],
  ['la misión se cuelga también de otra área', /solo desde ella/, a => { a.maestro = cambia(a.maestro, "url: 'misiones/docente-estatuto-derechos/estatuto-derechos.html'", "url: '" + PAGINA + "'"); }],
  ['en el área se le quita el «D14»', /título entero/, a => { a.maestro = cambia(a.maestro, "t: '" + TITULO_AREA + "'", "t: '" + TITULO + "'"); }],
  ['el tema «Pronto» de leyes se enlaza a esta misión', /sigue en «Pronto»/, a => { a.maestro = cambia(a.maestro, "{ t: 'Evaluación: qué manda la norma',", "{ t: 'Evaluación: qué manda la norma', url: 'misiones/otra/otra.html',"); }],
  ['la página pierde el candado', /lleva el candado, el primero/, a => { a.pagina = cambia(a.pagina, /<script src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }],
  ['la página se deja listar por los buscadores', /no la listen/, a => { a.pagina = cambia(a.pagina, '<meta name="robots" content="noindex">', ''); }],
  ['el acuerdo deja de estar entre las fuentes', /está en _dev\/leyes/, a => { a.hayPdf = false; }],
  ['una pregunta del examen se queda sin su numeral', /dice su punto y su numeral, sin página/, a => { a.contenido = cambia(a.contenido, "norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 2',estudia:", "norma:'Acuerdo 0158-SE-2025',estudia:"); }],
  ['una pregunta vuelve a citar la página', /dice su punto y su numeral, sin página/, a => { a.contenido = cambia(a.contenido, "norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 2',estudia:", "norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 2, pág. 6',estudia:"); }],
  ['una pregunta cita una letra que el TERCERO no tiene', /dice su punto y su numeral, sin página/, a => { a.contenido = cambia(a.contenido, "norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 2',estudia:", "norma:'Acuerdo 0158-SE-2025, TERCERO, D, numeral 2',estudia:"); }],
  ['una pregunta cita la parte sin decir que es del acuerdo', /dice su punto y su numeral, sin página/, a => { a.contenido = cambia(a.contenido, "norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 2',estudia:", "norma:'TERCERO, C, numeral 2',estudia:"); }],
  ['un caso del laboratorio cita un numeral que no existe', /dice su punto y su numeral, sin página/, a => { a.contenido = cambia(a.contenido, "norma:'Acuerdo 0158-SE-2025, CUARTO; QUINTO, numeral 1'}", "norma:'Acuerdo 0158-SE-2025, CUARTO; QUINTO, numeral 3'}"); }],
  ['un dato cita un numeral que la letra A no tiene', /ningún dato cita una letra, un numeral/, a => { a.contenido = cambia(a.contenido, 'TERCERO, A, numerales 1 a 4', 'TERCERO, A, numerales 1 a 5'); }],
  ['la pantalla cita un numeral que la letra B no tiene', /^ni la pantalla$/, a => { a.pagina = cambia(a.pagina, H2_FUNCIONES, H2_FUNCIONES + '<p>Así lo dice el TERCERO, B, numeral 11.</p>'); }],
  ['la pantalla cita un considerando que no existe', /^ni la pantalla$/, a => { a.pagina = cambia(a.pagina, H2_FUNCIONES, H2_FUNCIONES + '<p>Así lo dice el CONSIDERANDO (6).</p>'); }],
  ['la ficha cita un numeral que la letra B no tiene', /^ni la ficha$/, a => { a.ficha = cambia(a.ficha, '(TERCERO, B, numeral 2)', '(TERCERO, B, numeral 12)'); }],
  ['una tarjeta de Aprende pierde su fuente', /termina con su punto y su numeral/, a => { a.pagina = cambia(a.pagina, '<p class="fuente-guia">📜 Acuerdo 0158-SE-2025, SEGUNDO.</p>', ''); }],
  ['una tarjeta de Aprende vuelve a citar la página', /termina con su punto y su numeral/, a => { a.pagina = cambia(a.pagina, '📜 Acuerdo 0158-SE-2025, SEGUNDO.</p>', '📜 Acuerdo 0158-SE-2025, SEGUNDO, págs. 2 y 3.</p>'); }],
  ['una tarjeta de Aprende cita una letra que el TERCERO no tiene', /termina con su punto y su numeral/, a => { a.pagina = cambia(a.pagina, '📜 Acuerdo 0158-SE-2025, TERCERO, A, numeral 1.</p>', '📜 Acuerdo 0158-SE-2025, TERCERO, D, numeral 1.</p>'); }],
  ['se cuela el acuerdo de la columna derecha de la página 8', /columna derecha de la página 8/, a => { a.pagina = cambia(a.pagina, H2_FUNCIONES, H2_FUNCIONES + '<p>Véase también el Acuerdo SEDS 1057-2024.</p>'); }],
  ['Recursos ofrece el PDF de la carpeta de fuentes', /no se publica/, a => { a.pagina = cambia(a.pagina, 'id="docente-pendientes">', 'id="docente-pendientes"><li><a href="../../' + PDF + '">Descargar</a></li>'); }],
  ['la tabla de la formación específica vuelve al 5 del encargo', /«tabla-media-especifica» trae los puntos/, a => { a.pagina = cambia(a.pagina, '<tr><td>60</td><td>10</td><td>10</td><td>20</td><td>100</td></tr>', '<tr><td>60</td><td>10</td><td>5</td><td>20</td><td>100</td></tr>'); }],
  ['el I Ciclo pierde cinco puntos de aula', /«tabla-basica» trae los puntos/, a => { a.pagina = cambia(a.pagina, '<td>45</td><td>10</td><td>10</td><td>5</td><td>30</td><td>100</td>', '<td>40</td><td>10</td><td>10</td><td>5</td><td>30</td><td>100</td>'); }],
  ['el resumen de tablas deja de sumar 100', /resumen de las seis filas/, a => { a.pagina = cambia(a.pagina, '<td>30</td><td>10</td><td>10</td><td>-</td><td>50</td>', '<td>30</td><td>10</td><td>5</td><td>-</td><td>50</td>'); }],
  ['una frase dice que valores y actitudes vale 5 en la formación específica', /vale 10 en la formación específica/, a => { a.pagina = cambia(a.pagina, H2_FUNCIONES, H2_FUNCIONES + '<p>En la formación específica, valores y actitudes vale 5.</p>'); }],
  ['una pregunta da por bueno el 5 de la formación específica', /respuesta «5»/, a => { a.contenido = cambia(a.contenido, "const evalCPBank=[", "const evalCPBank=[\n  {q:'En la formación específica, valores y actitudes vale ___ puntos.',a:'5',acc:['5'],k:'cp-rota',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 2',estudia:'Guía (Aprende): Media: las dos tablas de ponderación'},"); }],
  ['el nivel Avanzado se corre a «81 a 90»', /rangos del acuerdo/, a => { a.pagina = cambia(a.pagina, '<td><strong>80 a 90</strong></td>', '<td><strong>81 a 90</strong></td>'); }],
  ['la escala de Prebásica gana un cuarto nivel', /escala de Prebásica tiene sus tres niveles/, a => { a.pagina = cambia(a.pagina, /(id="tabla-escala"[\s\S]*?)<\/tbody>/, '$1<tr><td><strong>Logro destacado</strong></td><td>Supera lo previsto.</td></tr></tbody>'); }],
  ['el laboratorio manda un 79.5 al nivel Avanzado', /nota con decimales se manda a un nivel/, a => { a.contenido = cambia(a.contenido, 'El CUARTO imprime «70 a 79» y «80 a 90», sin decimales: el acuerdo no resuelve este caso.', 'Un 79.5 se sube a Avanzado.'); a.contenido = cambia(a.contenido, 'Le digo que la tabla trae los rangos en números enteros y no resuelve los decimales;', 'Le digo que se redondea;'); a.contenido = cambia(a.contenido, 'El acuerdo no dice eso: la tabla del CUARTO trae los rangos en números enteros y no habla de decimales.', 'Es al revés.'); a.contenido = cambia(a.contenido, 'El acuerdo tampoco dice eso: no trae ninguna regla para los decimales.', 'Es al revés.'); }],
  ['el examen pregunta por una nota con decimales', /nota con decimales se manda a un nivel/, a => { a.contenido = cambia(a.contenido, 'Con 80 puntos, un educando queda', 'Con 79.5 puntos, un educando queda'); }],
  ['una pregunta de Prebásica acepta «Excelente»', /ninguna pregunta mezcla las escalas/, a => { a.contenido = cambia(a.contenido, "o:['a) En proceso','b) En inicio','c) Logro previsto','d) Logro destacado'],a:0", "o:['a) Excelente','b) En inicio','c) Logro previsto','d) Logro destacado'],a:0"); }],
  ['una pregunta del punto CUARTO pasa al tema de Prebásica', /ninguna pregunta mezcla las escalas/, a => { a.contenido = cambia(a.contenido, "k:'tf-ochenta-avanzado',tema:'basi'", "k:'tf-ochenta-avanzado',tema:'preb'"); }],
  ['la pantalla deja de avisar que las escalas no se mezclan', /las dos escalas no se mezclan/, a => { a.pagina = cambia(a.pagina, /«En inicio», «En proceso» y «Logro previsto» son de Prebásica\./, 'Hay varias escalas.'); }],
  ['la nota mínima de Media se dice con las palabras de Básica', /palabras de cada nivel/, a => { a.pagina = cambia(a.pagina, /espacios curriculares del plan de estudio<\/strong>»/g, 'áreas curriculares</strong>»'); }],
  ['una pregunta de Básica habla de espacios curriculares', /de Básica habla de «espacios curriculares»/, a => { a.contenido = cambia(a.contenido, "o:['a) En el promedio general del grado','b) En cada una de las áreas curriculares y los campos de conocimiento'", "o:['a) En el promedio general del grado','b) En cada uno de los espacios curriculares del plan de estudio'"); }],
  ['el punto PRIMERO pierde su «para el año escolar 2025»', /PRIMERO va al pie de la letra/, a => { a.pagina = cambia(a.pagina, 'de cumplimiento obligatorio para el año escolar 2025.»', 'de cumplimiento obligatorio.»'); }],
  ['la pantalla afirma que el acuerdo sigue vigente', /siga vigente después de 2025/, a => { a.pagina = cambia(a.pagina, H2_FUNCIONES, H2_FUNCIONES + '<p>Este acuerdo está vigente en 2027 y es el que rige el concurso.</p>'); }],
  ['la ficha deja de mandar a confirmar la vigencia', /mandan a confirmarlo con la convocatoria/, a => { a.ficha = cambia(a.ficha, 'confírmelo con la convocatoria del concurso', 'no hace falta comprobarlo'); }],
  ['una pregunta nombra el año 2027', /ninguna pregunta nombra un año posterior/, a => { a.contenido = cambia(a.contenido, 'El acuerdo entró en vigencia a partir de su publicación', 'El acuerdo, que se aplica en 2027, entró en vigencia a partir de su publicación'); }],
  ['el laboratorio deja de avisar que el acuerdo no habla del director', /avisa, arriba/, a => { a.pagina = cambia(a.pagina, /El acuerdo no trae un artículo que diga qué supervisa el director/, 'El acuerdo le da tareas a quien dirige'); }],
  ['la pantalla le pone un deber al director', /le pone al director un deber/, a => { a.pagina = cambia(a.pagina, H2_FUNCIONES, H2_FUNCIONES + '<p>Según el acuerdo, el director debe revisar cada mes los cuadros de calificaciones.</p>'); }],
  ['un caso del laboratorio dice que «corresponde al director»', /le pone al director un deber/, a => { a.contenido = cambia(a.contenido, 'El PRIMERO nombra los tres niveles: Educación Prebásica, Básica y Media.', 'Corresponde al director hacer cumplir el PRIMERO en los tres niveles.'); }],
  ['la decisión correcta de un caso no nombra ningún punto', /cita el numeral que lo resuelve/, a => { a.contenido = cambia(a.contenido, /(k:'lab-alcance'[\s\S]*?)\{t:'Le muestro el punto PRIMERO: el acuerdo alcanza a los centros gubernamentales y a los no gubernamentales\.',ok:true,porque:'[^']*'\}/, "$1{t:'Le explico que alcanza a todos.',ok:true,porque:'Así es.'}"); }],
  ['el laboratorio vuelve a hablar de lo que «debe» hacerse', /no con lo que «debe»/, a => { a.propio = cambia(a.propio, "'Eso no sale del acuerdo. '+op.porque", "'El director debe hacer otra cosa. '+op.porque"); }],
  ['el laboratorio deja de decir que su centro es inventado', /Valle de Luz es inventado/, a => { a.pagina = cambia(a.pagina, 'Ese centro es inventado:', 'Ese centro queda cerca:'); }],
  ['la ficha calla que sus personas son inventadas', /lo dice dos veces/, a => { a.ficha = cambia(a.ficha, 'son inventados.', 'trabajan así.'); }],
  ['se nombra un centro que podría ser real', /ningún otro centro/, a => { a.contenido = cambia(a.contenido, 'Una docente que viene de un colegio privado', 'Una docente que viene del Instituto Central Vicente Cáceres'); }],
  ['el diagnóstico pierde una pregunta', /son 40 preguntas/, a => { a.contenido = cambia(a.contenido, /\n  \{k:'dg-a-02'[^\n]*\n/, '\n'); }],
  ['el diagnóstico copia una pregunta del examen', /ninguna es una pregunta del examen/, a => { a.contenido = cambia(a.contenido, "q:'¿A qué centros educativos alcanza el acuerdo?'", "q:'En la formación específica de la jornada extendida, ¿cuántos puntos valen las actividades de taller/laboratorio?'"); }],
  ['el diagnóstico pone todas las correctas en la primera opción', /ninguna letra pasa del 40 %/, a => { a.contenido = a.contenido.replace(/(k:'dg-[apbm]-\d\d',tema:'\w+',tipo:'sel',q:'[^']*',o:\[[^\]]*\],a:)\d/g, '$10'); }],
  ['un tema manda a una tarjeta de Aprende que no existe', /una tarjeta de Aprende que existe/, a => { a.contenido = cambia(a.contenido, "seccion:'Guía (Aprende): Básica: la Tabla Progresiva por ciclo'", "seccion:'Guía (Aprende): Las tablas'"); }],
  ['el diagnóstico nombra un listón de 75', /no nombra un listón/, a => { a.propio = cambia(a.propio, "'La meta aquí es 100. Le faltan '", "'Pasa el 75 que se pide. La meta aquí es 100. Le faltan '"); }],
  ['un caso del laboratorio se queda con dos decisiones correctas', /una sola decisión correcta/, a => { a.contenido = cambia(a.contenido, /(k:'lab-alcance'[\s\S]*?),ok:false/, '$1,ok:true'); }],
  ['el laboratorio pregunta otra cosa que «¿Qué hace usted?»', /una sola decisión correcta/, a => { a.contenido = cambia(a.contenido, "pregunta:'¿Qué hace usted?'", "pregunta:'¿Qué dice la norma?'"); }],
  ['la decisión correcta va siempre primero', /no está siempre en el mismo sitio/, a => { a.contenido = a.contenido.replace(/opciones:\[([\s\S]*?)\],norma:/g, (m, dentro) => { const ops = dentro.match(/\{t:'(?:[^'\\]|\\.)*',ok:(?:true|false),porque:'(?:[^'\\]|\\.)*'\}/g) || []; const buena = ops.filter(o => /,ok:true,/.test(o)), malas = ops.filter(o => /,ok:false,/.test(o)); return 'opciones:[' + buena.concat(malas).join(',') + '],norma:'; }); }],
  ['una pregunta del examen manda a una tarjeta que no existe', /esa tarjeta existe en Aprende/, a => { a.contenido = cambia(a.contenido, MC_TALLER + ",tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 2',estudia:'Guía (Aprende): Media: las dos tablas de ponderación'", MC_TALLER + ",tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 2',estudia:'Guía (Aprende): Media: las tablas'"); }],
  ['una pregunta del examen se queda sin tema', /esa tarjeta existe en Aprende/, a => { a.contenido = cambia(a.contenido, MC_TALLER + ",tema:'medi'", MC_TALLER + ",tema:'otro'"); }],
  ['un banco del examen pierde una pregunta', /ocho bancos de diez/, a => { a.contenido = cambia(a.contenido, /\n  \{[^\n]*k:'mc-especifica-taller'[^\n]*\n/, '\n'); }],
  ['la prueba crítica se queda sin su banco de efectos', /sus seis bancos/, a => { a.contenido = cambia(a.contenido, /const critEffectBank=\[[\s\S]*?\n\];/, 'const critEffectBank=[];'); }],
  ['al calificar ya no se pinta qué falta', /se pinta el panel/, a => { a.propio = cambia(a.propio, "despues('gradeEval',ddPintaFalta);", ''); }],
  ['el panel calla el numeral de cada fallo', /el numeral de cada fallo/, a => { a.propio = cambia(a.propio, "'Lo dice: '+f.it.norma+'. Se estudia en: '", "'Se estudia en: '"); }],
  ['el camino del acuerdo cambia el orden de dos puntos', /los siete puntos, en su orden/, a => { a.pagina = cambia(a.pagina, /(id="camino-acuerdo"[\s\S]*?)<li><strong>SEXTO\.<\/strong>/, '$1<li><strong>OCTAVO.</strong>'); }],
  ['el punto SEXTO se cita como SÉPTIMO', /cada uno con su cita/, a => { a.pagina = cambia(a.pagina, '<span class="norma">Acuerdo 0158-SE-2025, SEXTO</span>', '<span class="norma">Acuerdo 0158-SE-2025, SÉPTIMO</span>'); }],
  ['el punto SEXTO vuelve a citar la página', /cada uno con su cita/, a => { a.pagina = cambia(a.pagina, '<span class="norma">Acuerdo 0158-SE-2025, SEXTO</span>', '<span class="norma">Acuerdo 0158-SE-2025, SEXTO, pág. 8</span>'); }],
  ['Recursos calla el asterisco sin nota', /detalles del impreso/, a => { a.pagina = cambia(a.pagina, 'lleva un asterisco y la página no trae la nota a la que remite', 'está impresa así'); }],
  ['Recursos deja de anotar que el instructivo no está', /fuentes pendientes/, a => { a.pagina = cambia(a.pagina, '<li><strong>El instructivo de evaluación de los aprendizajes</strong> que el punto QUINTO manda emitir en el mes de marzo.</li>', ''); }],
  ['se cuela un guion largo', /ni un guion largo/, a => { a.contenido = cambia(a.contenido, 'Una docente que viene de un colegio privado', 'Una docente — que viene de un colegio privado'); }],
  ['una tarjeta tutea', /se le habla de usted/, a => { a.pagina = cambia(a.pagina, H2_FUNCIONES, H2_FUNCIONES + '<p>Aquí tienes las tres funciones.</p>'); }],
  ['la pantalla lleva una marca de grado', /marca de grado/, a => { a.pagina = cambia(a.pagina, H2_FUNCIONES, H2_FUNCIONES + '<p>Misión para 9.º grado.</p>'); }],
  ['la portada de la misión nombra un ciclo', /marca de grado/, a => { a.pagina = cambia(a.pagina, 'Concurso de Directiva Docente · D14', 'Concurso de Directiva Docente · D14 · III Ciclo'); }],
  ['la ficha lleva una marca de nivel', /marca de grado/, a => { a.ficha = cambia(a.ficha, '<b>Tema:</b>', '<b>Nivel:</b> Educación Básica · <b>Tema:</b>'); }],
  ['la ficha pierde el candado', /sin cuenta no se abre/, a => { a.ficha = cambia(a.ficha, /<script src="\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }],
  ['el QR de la misión no existe', /el QR existe/, a => { a.hayQr = false; }],
  ['la misión deja de enlazar su ficha', /enlaza su ficha desde Recursos/, a => { a.pagina = a.pagina.split('../../' + FICHA).join('#'); }],
  ['la ficha copia mal la tabla de la formación específica', /tablas de puntos con los números del acuerdo/, a => { a.ficha = cambia(a.ficha, /(60 \(taller\/laboratorio\*\)<\/td>\s*<td[^>]*>10<\/td>\s*<td[^>]*>)10(<\/td>)/, '$15$2'); }],
  ['la ficha pierde su taller', /taller para mirar su centro/, a => { a.ficha = cambia(a.ficha, /<div class="renglones">/g, '<div class="lineas">'); }]
];

/* ── a correr ────────────────────────────────────────────────── */
const real = deVerdad();
const filas = revisa(real);
let fallos = 0;
console.log('\n════════ DIRECTIVA DOCENTE · D14 · EVALUACIÓN DE LOS APRENDIZAJES Y ACUERDO 0158-SE-2025 ════════');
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
console.log('\n✅ TODO EN VERDE: la misión es solo del maestro, cada dato lleva su punto y su numeral del acuerdo, sin página fuera de Recursos, los números son los impresos, las dos escalas no se mezclan, el año 2025 se enseña sin afirmar lo que sigue, al director no se le inventan funciones y el diagnóstico, el laboratorio y el panel del 100 % cumplen lo pedido.\n');
