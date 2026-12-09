#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Directiva Docente «Cómo se elabora el PEC, según la
   Guía metodológica de 2008»: lo que es solo suyo
   ------------------------------------------------------------
   Lo que toda misión cumple ya lo miran otras sondas, y a esta la
   cubren como a las demás: el examen sin pistas y la práctica de la
   ficha sin pistas (verifica-examen-sin-pistas), las 50 formas
   (verifica-conceptual-banco-grande), que la práctica no copie el
   examen (verifica-ficha-no-copia-examen) y el candado de las páginas
   del maestro (verifica-solo-docente).

   Aquí va lo que esas no pueden saber, porque es de esta misión:

   1. ⚠️ NO ES DEL ALUMNO. Es la tercera misión del Concurso de
      Directiva Docente y solo la ve el maestro registrado: vive en el
      área «directiva» de las Misiones del maestro, junto a D01 y D08,
      lleva el candado y NO está en el catálogo del alumno, ni en
      ninguna ruta, ni en el índice público de fichas, ni en ninguna
      página que el alumno abra.
   2. ⚠️ UNA SOLA FUENTE, Y SE CITA POR PASO. Todo sale de la Guía
      metodológica del PEC de 2008, que está en `_dev/leyes/`. Es una
      imagen sin capa de texto: una sonda no puede leerla, así que lo
      que vigila es que cada dato diga su paso (o su parte: Introducción,
      Glosario, Anexo) y que esa parte exista (la tabla `PARTES`, que se
      copió de la guía al leerla hoja por hoja). Fuera de Recursos la
      cita no lleva página; en Recursos sí, y ahí una página en blanco,
      una de la bibliografía o una de otro paso es una cita que nadie
      comprobó.
   3. LA GUÍA NO SE REPARTE. Su aviso pide permiso escrito de sus
      autores para reproducirla: la misión y la ficha la citan, y
      ninguna la enlaza ni nombra su archivo.
   4. NO SE MEZCLA CON LOS REGLAMENTOS DE 2014. Eso es de la misión
      D08. Aquí no se cita ningún artículo ni ningún acuerdo, y los
      reglamentos solo se nombran para mandar a D08.
   5. LAS PALABRAS DE LA GUÍA, COMO ESTÁN IMPRESAS: la definición del
      PEC, el ejemplo de visión y el de misión van al pie de la letra;
      las 3 fases con los pasos que la guía les pone; «Koonts» se
      explica como errata de Koontz; el PCC, de 3 a 5 años.
   6. LAS FECHAS SON DEL EJEMPLO. 2015 y los años de los cronogramas se
      enseñan como el ejemplo de la guía de 2008; 2027 solo aparece para
      decir que no hay temario, y no se pregunta.
   7. EL CENTRO DEL CASO ES INVENTADO Y SE DICE. No se nombra ningún
      centro real.
   8. EL DIAGNÓSTICO DE ENTRADA: cuarenta preguntas mixtas, diez por
      tema, que no son las del examen, con la correcta repartida.
   9. EL LABORATORIO RECORRE LOS 7 PASOS: una situación, «¿qué hace
      usted?», una sola decisión correcta, la razón de cada opción y su
      paso.
  10. AL CALIFICAR SE DICE QUÉ FALTA PARA EL 100 %: cada pregunta del
      examen lleva su tema, su paso y dónde se estudia, y ese sitio
      existe en la sección Aprende.
  11. EL CAMINO DEL PEC tiene los siete pasos de la guía, en su orden y
      con su cita.
  12. SE HABLA DE USTED Y SIN GUIONES LARGOS, en la pantalla y en la
      hoja, y ninguna lleva una marca de grado.
  13. LA FICHA es del maestro: candado, QR, su fuente, las fechas como
      ejemplo, el taller y la tabla del camino al 100 %.
  14. UN SOLO SELLO: el motor, el contenido, lo de «Afianza lo
      aprendido» y el guion propio llevan la misma versión, y no es
      mayor que la del service worker.
  15. «AFIANZA LO APRENDIDO» ESTÁ EN SU SITIO Y CUMPLE LAS REGLAS DE
      TEXTO DE LA MISIÓN. La sección va entre Evaluación y Recursos, y
      su pestaña entre Evaluación y Constancia; son quince secciones con
      estrella; la carpeta img/ trae sus dibujos y nada más. Y lo que se
      lee en sus actividades y en sus dibujos pasa por las partes 2, 3,
      4, 6, 7 y 12 como una fuente más, sin excepciones: cita por paso
      y sin página, ningún reglamento ni artículo, ningún centro real,
      las fechas como ejemplo y de usted. Allí el paso se cita con
      mayúscula («Guía del PEC (2008), Paso 4»); en el resto de la
      misión sigue en minúscula. El motor, los 16 tipos, la tolerancia
      y los dibujos los mira verifica-afianza, con esta misión en su
      tabla.

   Al final se ensaya: se rompe cada regla a propósito sobre una copia
   en memoria y se comprueba que sale roja. Una sonda que no se pone
   roja cuando debe no vigila nada.

   Uso: node _dev/verifica-directiva-pec-guia-2008.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const SLUG = 'directiva-pec-guia-2008';
const CARPETA = 'misiones/' + SLUG;
const PAGINA = CARPETA + '/pec-guia-2008.html';
const FICHA = 'fichas/ficha-' + SLUG + '.html';
const QR = 'img/qr-mision-' + SLUG + '.png';
const PDF = '_dev/leyes/guia-metodologica-pec-2008.pdf';
const LEEME = '_dev/leyes/README.md';
const CATALOGO_MAESTRO = 'js/tools/formacion-docente.js';
const PROPIO = 'js/pec-guia-2008-propio.js';
const AFIANZA = CARPETA + '/js/afianza-datos.js';
const IMG = CARPETA + '/img';
const RETRATO_D01 = 'misiones/directiva-d01-concurso/img/d01-marta.svg';
/* Lo que la página carga de «Afianza lo aprendido», en su orden: la
   tolerancia, el núcleo, una pieza por tipo y los datos de la misión. */
const PIEZAS_AFIANZA = ['tolerancia', 'nucleo', 'puzzle-doble', 'puzzle-intercambio', 'puzzle-agujero', 'asociacion-simple', 'asociacion-compleja', 'memoria',
  'completar-texto', 'rellenar-huecos', 'identificar-elementos', 'ordenar-elementos', 'respuesta-escrita', 'sopa-letras', 'crucigrama', 'exploracion', 'identificacion', 'pantalla-informacion'];
const GUIONES_AFIANZA = PIEZAS_AFIANZA.map(p => '../../js/afianza/' + p + '.js').concat(['js/afianza-datos.js']);
/* Las secciones de la página, en su orden. Todas dan estrella menos la
   última, Recursos. */
const SECCIONES = ['s-aprende', 's-estructura', 's-diagnostico', 's-lab', 's-flash', 's-quiz', 's-clasifica', 's-identifica', 's-completa', 's-widgets', 's-reto', 's-sopa', 's-tareas', 's-evaluacion', 's-afianza', 's-recursos'];
const TITULO = 'Cómo se elabora el PEC, según la Guía metodológica de 2008';

/* Las partes de la guía y sus páginas IMPRESAS (la hoja del PDF menos
   dos). Se copió de la guía al leerla hoja por hoja. Las páginas 04, 06,
   22, 30, 36, 50 y 55 son portadillas o están en blanco, y la bibliografía
   (57 y 58) no se enseña: por eso no están en ninguna parte. */
const PARTES = {
  'Introducción': [3, 3], 'Presentación': [5, 5],
  'paso 1': [7, 10], 'paso 2': [11, 21], 'paso 3': [23, 26], 'paso 4': [27, 29],
  'paso 5': [31, 35], 'paso 6': [37, 49], 'paso 7': [51, 54],
  'Glosario': [56, 56], 'Anexo': [59, 72]
};
const NOMBRE_PARTE = Object.keys(PARTES).join('|');
const enAlguna = n => Object.keys(PARTES).some(p => n >= PARTES[p][0] && n <= PARTES[p][1]);

/* Los siete pasos, con el nombre que les pone el cuadro de la guía
   (paso 7, pág. 53) y la fase en que el cuadro los mete. */
const PASOS = ['Motivación', 'Diagnóstico', 'Visión, Misión y Principios de Gestión', 'Estrategias de Acción', 'Instrumentos de Regulación', 'Proyectos Específicos', 'Evaluación del PEC'];
const FASES = [['I fase', [1, 2]], ['II fase', [3]], ['III fase', [4, 5, 6, 7]]];

/* Lo que la guía imprime y la misión copia al pie de la letra. */
const DEFINICION = [
  'El PEC, es una herramienta de planificación estratégica que guía la transformación del centro educativo para la implementación del Currículo Nacional y el logro de las metas educativas.',
  'El PEC, es construido con la participación de la comunidad escolar, a partir de un diagnóstico exhaustivo de todas las dimensiones de la gestión institucional.',
  'Plantea soluciones con un sentido prospectivo, y su implementación se logra a través de la ejecución de proyectos específicos y el POA de las organizaciones presentes en el centro.'
];
const VISION = 'será una institución con tecnología incorporada, infraestructura acorde con las necesidades básicas, con personal dinámico, unido, creativo y con disposición para el trabajo, de donde egresan alumnos líderes, con una excelente calidad educativa, que les permite enfrentar los retos que la sociedad demanda.';
const MISION = 'es una institución educativa pionera, responsable de formar y transformar a la niñez del municipio, ofreciendo una Educación Básica de calidad, en un clima de respeto, disciplina y compañerismo.';

const TEMAS = ['base', 'diag', 'rumbo', 'oper'];
const BANCOS_VIEJOS = ['evalTFBank', 'evalMCBank', 'evalCPBank', 'evalPRBank'];
const BANCOS_NUEVOS = BANCOS_VIEJOS.map(b => b + 'Nuevo');
/* Los seis bancos de la prueba de Pensamiento Crítico que pidió el encargo. */
const BANCOS_CRITICOS = { caso: 'critCaseBank', error: 'critErrorBank', 'decisión': 'critDecisionBank', 'comparación': 'critCompareBank', causa: 'critCauseBank', efecto: 'critEffectBank' };

/* Las páginas y los datos que abre el alumno o la familia: en ninguno
   puede asomar esta misión. Además se miran todos los `js/data/*.js`. */
const PUBLICOS = ['index.html', 'mision.html', 'evaluaciones.html', 'registro.html', 'consulta-nube.html', 'padres.html', 'salida.html', 'buzon.html', 'fichas/index.html', 'sw.js'];

/* Formas que solo existen hablando de tú. No se buscan los imperativos que
   se escriben igual que una tercera persona («sigue», «vuelve», «toca»).
   Los bordes se miran con letras de verdad y no con `\b`, que parte
   «teórico» en «te» y «órico» porque no cuenta la tilde como letra. */
const TUTEO = /(?<![\p{L}\p{N}])(tú|tu|tus|ti|te|contigo|tienes|puedes|debes|quieres|sabes|haz|has|eres|estás|vas|elige|pulsa|ganaste|lograste|obtuviste|fíjate)(?![\p{L}\p{N}])/iu;
/* Estas tres sí se confunden con una tercera persona («usted escribe en su
   ficha»), así que solo cuentan con mayúscula: al empezar una instrucción. */
const TUTEO_ORDEN = /\b(Completa (?:la|las|los|el)|Escribe (?:en|tu|la|el)|Rellena (?:el|la))\b/;

/* Los reglamentos de 2014 y sus acuerdos: son de la misión D08. */
const REGLAMENTO_2014 = /1358|1361|1369|1370|33,533|Reglamento (General|de (la )?Gestión|de Centros|de Financiamiento)|Ley Fundamental/i;
/* Un centro real: el encargo nombró uno para que NO apareciera. */
const CENTRO_REAL = /John Arnold|Arnold Cook|\bCook\b|\bCEB\b/i;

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
    return { acts: Array.isArray(caja.window.AFIANZA_PEC) ? caja.window.AFIANZA_PEC : [], meta: caja.window.AFIANZA_PEC_META || {} };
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
  const anda = v => {
    if (typeof v === 'string') { out.push(v); return; }
    if (Array.isArray(v)) { v.forEach(anda); return; }
    if (v && typeof v === 'object') Object.keys(v).filter(k => !/^(imagen|imagenes_izquierda|ia|ib|mezcla|k|direccion)$/.test(k)).forEach(k => anda(v[k]));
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
  return out;
}
/* Las citas de un texto de «Afianza lo aprendido»: desde «Guía del PEC
   (2008), » hasta que se cierra el paréntesis o se acaba el texto. */
const citasDeAfianza = t => String(t).match(/Guía del PEC \(2008\), [^()]*?(?=\)|$)/g) || [];

/* Todas las cadenas de un dato. */
function cadenas(v, saco) {
  saco = saco || [];
  if (typeof v === 'string') saco.push(v);
  else if (Array.isArray(v)) v.forEach(x => cadenas(x, saco));
  else if (v && typeof v === 'object') Object.keys(v).forEach(k => cadenas(v[k], saco));
  return saco;
}

/* Los números de una lista de páginas: «11, 12 y 14 a 16» da 11, 12, 14,
   15 y 16. */
function numeros(lista) {
  const out = [];
  String(lista).split(/, | y /).forEach(t => {
    const r = /^(\d+) a (\d+)$/.exec(t.trim());
    if (r) for (let n = +r[1]; n <= +r[2]; n++) out.push(n);
    else if (/^\d+$/.test(t.trim())) out.push(+t.trim());
  });
  return out;
}
const LISTA = '\\d{2}(?:(?:, | y | a )\\d{2})*';

/* El campo `norma` de una pregunta: «Guía del PEC (2008), paso 2», o dos
   partes separadas por punto y coma, SIN número de página: la página
   cambia entre la edición impresa y la digital, y solo va en la pestaña
   Recursos. Una parte que no está en `PARTES` (un «paso 8») no existe.
   Con página (conPagina, como en Recursos), cada página tiene que estar
   dentro de su parte. Devuelve por qué está mal, o '' si está bien.
   En «Afianza lo aprendido» (enAfianza) el paso se cita con mayúscula,
   «Guía del PEC (2008), Paso 4»: ahí «paso 4» en minúscula está mal, y
   «Paso 4» se pasa a la forma de la clave de `PARTES` antes de buscarlo.
   En el resto de la misión no cambia nada: el paso sigue en minúscula. */
const UNA_PARTE = new RegExp('^(' + NOMBRE_PARTE + ')(?:, (págs?)\\. (' + LISTA + '))?$');
function normaMal(s, conPagina, enAfianza) {
  if (typeof s !== 'string' || !/^Guía del PEC \(2008\), /.test(s)) return 'no empieza por «Guía del PEC (2008), »';
  for (let trozo of s.replace(/^Guía del PEC \(2008\), /, '').split('; ')) {
    if (enAfianza) {
      if (/^pasos? /.test(trozo)) return 'en «Afianza lo aprendido» el paso se cita con mayúscula: «' + trozo + '»';
      trozo = trozo.replace(/^Paso /, 'paso ');
    }
    const m = UNA_PARTE.exec(trozo);
    if (!m) return 'mal escrita o es una parte que la guía no tiene: «' + trozo + '»';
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

/* Las citas de un texto corrido. Dos cosas:
   · toda página que se nombre («pág. 17», «págs. 20 y 21») es una página
     impresa que existe y que se enseña;
   · cuando la cita dice de qué parte es («paso 2, págs. 11 a 21»), las
     páginas son de esa parte. */
function citasMal(texto, donde) {
  const out = [];
  const t = String(texto);
  let m;
  /* Sin página, la cita se comprueba igual: el paso es uno de los siete. */
  const pasos = /(?<![\p{L}])[Pp]asos? (\d+(?:(?:, | y | a )\d+)*)/gu;
  while ((m = pasos.exec(t))) numeros(m[1]).filter(n => n < 1 || n > 7).forEach(n => out.push(donde + ': «' + m[0] + '»: la guía no tiene paso ' + n));
  const suelta = new RegExp('\\bpágs?\\. (' + LISTA + ')', 'g');
  while ((m = suelta.exec(t))) numeros(m[1]).filter(n => !enAlguna(n)).forEach(n => out.push(donde + ': la página ' + n + ' está en blanco, es de la bibliografía o no existe'));
  const conParte = new RegExp('\\b(' + NOMBRE_PARTE + '|Paso [1-7]), págs?\\. (' + LISTA + ')', 'g');
  while ((m = conParte.exec(t))) {
    const parte = m[1].replace(/^Paso/, 'paso');
    const [a, b] = PARTES[parte];
    numeros(m[2]).filter(n => n < a || n > b).forEach(n => out.push(donde + ': la página ' + n + ' no es de «' + parte + '»'));
  }
  return out;
}
/* Cuántas citas lleva un texto: antes se contaban las páginas; ahora, cada
   parte de la guía nombrada como cita («2008), paso 2», «(paso 2)»,
   «; Anexo»). */
const cuentaCitas = t => (String(t).match(/(?:^|2008\), |\(|; )(?:pasos? \d|Introducción|Presentación|Glosario|Anexo)/g) || []).length;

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
  const g = new RegExp(re.source, 'g' + (re.flags.includes('i') ? 'i' : ''));
  while ((m = g.exec(texto))) out.push(texto.slice(Math.max(0, m.index - ancho), m.index + m[0].length + ancho));
  return out;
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
  const vista = sinGuiones(pagina);
  const textoPagina = sinEtiquetas(vista);
  const fichaHtml = sinComentariosHtml(a.ficha);
  const ficha = sinGuiones(fichaHtml);
  const textoFicha = sinEtiquetas(ficha);
  const C = carga(a.contenido);
  const propio = sinComentariosJs(a.propio);
  const examen = BANCOS_VIEJOS.concat(BANCOS_NUEVOS).reduce((s, b) => s.concat((C[b] || []).map(it => Object.assign({ banco: b }, it))), []);
  const diag = C.diagnosticoBanco || [];
  const lab = (C.laboratorioDirector || {}).casos || [];
  const criticos = Object.keys(BANCOS_CRITICOS).map(k => ({ k, banco: C[BANCOS_CRITICOS[k]] || [] }));
  const datos = cadenas(Object.keys(C).filter(k => !/^(window|document)$/.test(k)).map(k => C[k]));
  const textoDatos = datos.join(' \n ');
  /* «Afianza lo aprendido» es una fuente más: sus datos se leen aparte de
     contenido.js, y lo que se lee en ellos y en sus dibujos pasa por las
     mismas reglas de texto. */
  const AF = cargaAfianza(a.afianza);
  const afianza = vistoEnAfianza(AF, a.svg);
  const textoAfianza = afianza.join(' \n ');
  const fuentes = [['página', textoPagina], ['contenido', textoDatos], ['afianza', textoAfianza], ['ficha', textoFicha]];

  /* ── 1 · no es del alumno ──────────────────────────────────── */
  titulo('1 · Solo para el maestro registrado');
  const cat = carga(a.catalogo);
  const enCatalogo = (cat.MISSIONS || []).filter(m => /directiva|pec-guia/i.test(String(m.url) + ' ' + String(m.title)));
  ok((cat.MISSIONS || []).length > 50 && !enCatalogo.length, 'no está en el catálogo del alumno (js/data/misiones.js)', enCatalogo.map(m => m.title));
  ok(cat.RUTAS && !/directiva|pec-guia/i.test(JSON.stringify(cat.RUTAS)), 'ni en la Ruta de la Palabra ni en ninguna otra ruta');
  const asoma = Object.keys(a.publicos).filter(k => /pec-guia-2008|pec_guia_2008/.test(a.publicos[k]));
  ok(Object.keys(a.publicos).length >= PUBLICOS.length && !asoma.length, 'ninguna página ni dato que abre el alumno o la familia la nombra', asoma);
  const M = carga(a.maestro.replace(/document\.addEventListener\([\s\S]*$/, ''));
  const areas = (M.MF_AREAS || []).filter(x => x.k === 'directiva');
  ok(areas.length === 1 && areas[0].titulo === 'Concurso de Directiva Docente', 'las Misiones del maestro tienen un área «directiva» que se llama «Concurso de Directiva Docente»', areas.map(x => x.titulo));
  const suyas = [].concat(...(M.MF_AREAS || []).map(x => x.temas.filter(t => t.url === PAGINA).map(() => x.k)));
  ok(suyas.join() === 'directiva', 'la misión se abre desde esa área y solo desde ella', suyas);
  const temasArea = (areas[0] || {}).temas || [];
  const suTema = temasArea.find(t => t.url === PAGINA) || {};
  ok(suTema.t === TITULO, 'y allí lleva su título entero', suTema.t);
  const d01 = temasArea.findIndex(t => /^D01 · /.test(t.t || '')), d08 = temasArea.findIndex(t => /^D08 · /.test(t.t || ''));
  ok(d01 >= 0 && d08 > d01 && temasArea.indexOf(suTema) > d08, 'va junto a D01 y D08, después de ellas');
  const primerGuion = /<script\b[^>]*>/.exec(pagina) || [''];
  ok(/src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"/.test(primerGuion[0]) && pagina.indexOf(primerGuion[0]) < pagina.indexOf('</head>') && !/\b(defer|async)\b/.test(primerGuion[0]),
    'la página lleva el candado, el primero de sus guiones y en el <head>', primerGuion[0]);
  ok(/<meta name="robots" content="noindex">/.test(pagina), 'y pide a los buscadores que no la listen');
  ok(!/<script[^>]*metas-registro/.test(pagina), 'no carga el registro de avance del alumno');
  ok(!/wa\.me|api\.whatsapp|whatsapp:\/\//i.test(pagina), 'ni trae botón para compartirla por WhatsApp');
  ok(/href="\.\.\/\.\.\/index\.html"/.test(pagina), 'y se vuelve a la portada, que es donde están las Misiones del maestro');

  /* ── 2 · una sola fuente, por paso ──────────────────────────── */
  titulo('2 · Una sola fuente, citada por paso');
  ok(a.hayPdf, 'la guía está en _dev/leyes/, que es donde se guardan las fuentes');
  ok(a.leeme.includes('guia-metodologica-pec-2008.pdf') && /sin capa de texto|imagen/i.test(a.leeme) && /menos dos|hoja − 2|hoja - 2|hoja menos/i.test(a.leeme), 'y el README de las fuentes dice que es una imagen y cómo se pasa de hoja a página impresa');
  const ref = sinEtiquetas(bloque(pagina, 'docente-referencia', 'div') || '');
  ok(/Guía metodológica, proceso de elaboración del Proyecto Educativo de Centro \(PEC\)/.test(ref) && /Secretaría de Educación/.test(ref) && /Subsecretaría Técnico Pedagógica/.test(ref) && /Dirección General de Servicios Pedagógicos/.test(ref) && /2008/.test(ref),
    'Recursos dice la fuente entera: título, Secretaría, Subsecretaría, Dirección General y año');
  const listaPartes = bloque(pagina, 'paginas-guia', 'ul') || '';
  const nPartes = (listaPartes.match(/<li\b/g) || []).length;
  const partesMal = citasMal(sinEtiquetas(listaPartes), 'Recursos');
  ok(nPartes === 10 && !partesMal.length && ['Paso 1, págs. 07 a 10', 'Paso 2, págs. 11 a 21', 'Paso 3, págs. 23 a 26', 'Paso 4, págs. 27 a 29', 'Paso 5, págs. 31 a 35', 'Paso 6, págs. 37 a 49', 'Paso 7, págs. 51 a 54'].every(x => listaPartes.includes(x)),
    'y lista las partes de la guía con sus páginas impresas', partesMal.slice(0, 3));

  const conNorma = examen.concat(diag.map(it => Object.assign({ banco: 'diagnóstico' }, it)), lab.map(it => Object.assign({ banco: 'laboratorio' }, it)));
  const sinNorma = conNorma.map(it => ({ it, mal: normaMal(it.norma) })).filter(x => x.mal).map(x => x.it.banco + ' ' + (x.it.k || x.it.q || x.it.term) + ': ' + x.mal);
  ok(conNorma.length >= 130 && !sinNorma.length, 'cada pregunta del examen, del diagnóstico y del laboratorio dice su paso, sin página, y ese paso existe (' + conNorma.length + ')', sinNorma.slice(0, 5));

  const malDatos = [...new Set([].concat(...datos.map(s => citasMal(s, 'contenido'))))];
  ok(cuentaCitas(textoDatos) >= 180 && !malDatos.length, 'ningún dato cita un paso que la guía no tiene, ni una página en blanco o de la bibliografía', malDatos.slice(0, 5));
  /* La nota de Recursos que dice cuáles páginas están en blanco las nombra,
     y tiene que nombrarlas: se mira aparte. */
  const notaBlancas = /Las páginas 04, 06, 22, 30, 36, 50 y 55 son portadillas o están en blanco\. La bibliografía \(págs\. 57 y 58\) no se pregunta\./;
  ok(notaBlancas.test(textoPagina), 'Recursos avisa cuáles páginas están en blanco y que la bibliografía no se pregunta');
  const malPagina = [...new Set(citasMal(textoPagina.replace(notaBlancas, ''), 'página'))];
  /* La pantalla: antes se contaban 74 páginas y el mínimo era 70; con las
     citas contadas por paso hay 53 (35 en main, porque muchas eran una
     «pág.» suelta). El mínimo baja en la misma proporción: 50. */
  ok(cuentaCitas(textoPagina) >= 50 && !malPagina.length, 'ni la pantalla', malPagina.slice(0, 5));
  const malFicha = [...new Set(citasMal(textoFicha, 'ficha'))];
  ok(cuentaCitas(textoFicha) >= 30 && !malFicha.length, 'ni la ficha', malFicha.slice(0, 5));
  /* «Afianza lo aprendido» cita igual, por paso o por parte y sin página,
     pero con «Paso» en mayúscula. Cada cita suya se lee entera con
     normaMal; «Guía del PEC» no anda suelto sin su año y su parte; y lo
     que se nombra de pasada (un paso, una página) pasa por citasMal como
     en el resto de la misión. Fuera de Recursos no va ni una página. */
  const citasAf = [].concat(...afianza.map(citasDeAfianza));
  const malAfianza = [...new Set(citasAf.map(c => ({ c, mal: normaMal(c, false, true) })).filter(x => x.mal).map(x => 'afianza «' + x.c.slice(0, 60) + '»: ' + x.mal)
    .concat(...afianza.map(t => citasMal(t, 'afianza')), afianza.filter(t => /(?<![\p{L}])págs?\./u.test(t)).map(t => 'afianza: nombra una página fuera de Recursos: «' + t.slice(0, 50) + '»')))];
  const sueltasAf = (textoAfianza.match(/Guía del PEC/g) || []).length - citasAf.length;
  ok(citasAf.length >= 100 && !malAfianza.length && !sueltasAf, 'ni «Afianza lo aprendido»: cada cita suya dice su paso, con mayúscula («Paso 4»), o su parte, sin página, y esa parte existe (' + citasAf.length + ' citas)',
    malAfianza.length ? malAfianza.slice(0, 5) : sueltasAf ? '«Guía del PEC» anda suelto ' + sueltasAf + ' vez o veces, sin su año y su parte' : undefined);

  /* Cada tarjeta de Aprende que enseña la guía termina diciendo de dónde
     sale. Las tres que no enseñan un dato de la guía no la llevan. */
  const iA = pagina.indexOf('id="s-aprende"'), jA = pagina.indexOf('id="s-estructura"');
  const guia = pagina.slice(iA, jA);
  const tarjetas = guia.split(/<h2[^>]*>/).slice(1).map(t => ({ titulo: sinEtiquetas(t.split('</h2>')[0]), cuerpo: t }));
  const sinCita = tarjetas.filter(t => !/por dónde se empieza|Cómo se prepara este tema|lo que la guía no dice/.test(t.titulo))
    .filter(t => { const m = /<p class="fuente-guia">[^<]*Guía metodológica del PEC \(Secretaría de Educación, 2008\), ([^<]*)\.<\/p>/.exec(t.cuerpo); return !m || !/^(?:paso [1-7]|Introducción|Presentación|Glosario|Anexo)(?:(?:, | y )(?:paso [1-7]|Presentación|Glosario|Anexo))*$/.test(m[1]); }).map(t => t.titulo);
  ok(tarjetas.length >= 20 && !sinCita.length, 'cada tarjeta de Aprende dice que sale de la Guía metodológica del PEC (Secretaría de Educación, 2008), con su paso y sin página (' + tarjetas.length + ' tarjetas)', sinCita);
  const tarjetasFc = (C.fcData || []).filter(f => !cuentaCitas(sinEtiquetas(f.a))).map(f => f.w);
  ok((C.fcData || []).length >= 12 && !tarjetasFc.length, 'y cada tarjeta de voltear, la suya', tarjetasFc);

  /* ── 3 · la guía no se reparte ─────────────────────────────── */
  titulo('3 · La guía se cita, no se reparte');
  ok(/Se permite su reproducción parcial o total con el permiso por escrito de sus autores y el compromiso expreso de citar la fuente/.test(ref), 'Recursos copia el aviso de reproducción de la guía');
  const enlaza = [['página', a.pagina], ['contenido', a.contenido], ['guion', a.propio], ['afianza', a.afianza], ['ficha', a.ficha]].filter(([, t]) => /guia-metodologica-pec|_dev\/|\.pdf\b/i.test(sinComentariosJs(sinComentariosHtml(t)))).map(([k]) => k);
  ok(!enlaza.length, 'ni la misión ni la ficha enlazan la guía ni nombran su archivo', enlaza);
  const dibujoEnlaza = Object.keys(a.svg).filter(n => /guia-metodologica-pec|_dev\/|\.pdf\b|href=/i.test(a.svg[n]));
  ok(!dibujoEnlaza.length, 'ni los dibujos de «Afianza lo aprendido»', dibujoEnlaza);

  /* ── 4 · no se mezcla con los reglamentos ──────────────────── */
  titulo('4 · No se mezcla con los reglamentos de 2014');
  const mezcla = fuentes.concat([['guion', propio]]).filter(([, t]) => REGLAMENTO_2014.test(t) || /\barts?\.\s*\d|\bartículo \d/i.test(t)).map(([k]) => k);
  ok(!mezcla.length, 'no se cita ningún artículo, ningún acuerdo ni ningún reglamento por su nombre', mezcla);
  const deReglamentos = [].concat(...fuentes.map(([k, t]) => ventanas(t, /reglamentos de 2014/, 130).filter(f => !/D08/.test(f)).map(f => k + ': «' + f.slice(100, 200) + '»')));
  ok(ventanas(textoPagina, /reglamentos de 2014/, 130).length >= 2 && !deReglamentos.length, 'los reglamentos de 2014 solo se nombran para mandar a la misión D08', deReglamentos.slice(0, 2));
  const recursos = bloque(pagina, 's-recursos', 'div') || bloque(pagina, 's-recursos', 'section') || '';
  ok(recursos.includes('../directiva-d08-pec-poa-pcc/d08-pec-poa-pcc.html'), 'y Recursos lleva a D08, que es donde se estudian');

  /* ── 5 · las palabras de la guía ───────────────────────────── */
  titulo('5 · Las palabras de la guía, como están impresas');
  const faltaDef = DEFINICION.filter(f => !textoPagina.includes(f));
  ok(!faltaDef.length, 'la definición del PEC va al pie de la letra, con sus tres oraciones', faltaDef.map(f => f.slice(0, 40)));
  ok(sinEtiquetas(bloque(pagina, 'ejemplo-vision', 'blockquote') || '').includes(VISION) && textoFicha.includes(VISION), 'el ejemplo de visión va al pie de la letra, en la pantalla y en la hoja');
  ok(sinEtiquetas(bloque(pagina, 'ejemplo-mision', 'blockquote') || '').includes(MISION) && textoFicha.includes(MISION), 'y el de misión también');
  /* Las fases: en el cuadro de la pantalla, cada fase lleva los pasos que
     le pone el cuadro de la guía, con su nombre. */
  const filasFases = (bloque(pagina, 'tabla-fases', 'table') || '').split(/<tr\b/).slice(2).map(sinEtiquetas);
  const fasesMal = FASES.filter(([fase, ps], i) => {
    const f = filasFases[i] || '';
    return !f.includes(fase) || PASOS.some((nombre, j) => f.includes((j + 1) + '. ' + nombre) !== ps.includes(j + 1));
  }).map(x => x[0]);
  ok(filasFases.length === 3 && !fasesMal.length, 'las 3 fases llevan los pasos que les pone el cuadro de la guía: 1 y 2, 3, y 4 a 7', fasesMal);
  const faseUno = (C.evalTFBank || []).find(it => it.k === 'tf-fase-uno') || {};
  const faseDos = (C.evalMCBank || []).find(it => it.k === 'mc-fase-dos') || {};
  ok(faseUno.a === true && /visión, la misión y los principios/.test((faseDos.o || [])[faseDos.a] || ''), 'y el examen las pregunta así');
  ok(/«Koonts & Weihrich \(1994:123\)/.test(textoPagina) && /Los autores son Koontz y Weihrich/.test(textoPagina) && !/Koonts/.test(textoPagina.replace(/Koonts & Weihrich \(1994:123\)/g, '').replace(/«Koonts»/g, '')),
    '«Koonts» se copia como lo imprime la guía y se explica: los autores son Koontz y Weihrich');
  const pcc = (C.evalMCBank || []).find(it => it.k === 'mc-pcc-periodo') || {};
  ok(/período de 3 a 5 años, aunque se revisa anualmente/.test(textoPagina) && /3 a 5 años/.test((pcc.o || [])[pcc.a] || ''), 'el PCC, «para un período de 3 a 5 años, aunque se revisa anualmente»');
  ok(/manuales de organización y funciones, el reglamento de convivencia y los manuales de procedimientos administrativos/.test(textoPagina) && /El Paso 5 no lo desarrolla/.test(textoPagina),
    'los instrumentos del Paso 5 son los tres que nombra, y del organigrama se dice que solo sale en el ejemplo de estructura');

  /* ── 6 · las fechas son del ejemplo ────────────────────────── */
  titulo('6 · Las fechas son del ejemplo de 2008');
  const EJEMPLO = /ejemplo|de 2008|se había planteado|no (como |son )?(metas|fechas) vigentes|solo trae las de su año/i;
  const sinAviso2015 = [].concat(...fuentes.map(([k, t]) => ventanas(t, /2015/, 170).filter(f => !EJEMPLO.test(f)).map(f => k + ': «' + f.slice(120, 230) + '»')));
  ok(ventanas(textoPagina, /2015/, 170).length >= 3 && ventanas(textoFicha, /2015/, 170).length >= 2 && !sinAviso2015.length, '2015 se enseña como el ejemplo de la guía de 2008, no como meta vigente', sinAviso2015.slice(0, 3));
  const sinAvisoAnios = [].concat(...fuentes.map(([k, t]) => ventanas(t, /\b200[3-7]\b/, 200).filter(f => !/ejemplo/i.test(f)).map(f => k + ': «' + f.slice(150, 260) + '»')));
  ok(!sinAvisoAnios.length, 'y los años de los cronogramas y de las tablas (2003 a 2007), como años del ejemplo', sinAvisoAnios.slice(0, 3));
  const sinAviso2027 = ventanas(textoPagina, /2027/, 150).concat(ventanas(textoFicha, /2027/, 150), ventanas(textoAfianza, /2027/, 150)).filter(f => !/no hay|no est[áa]|no se inventa|convocatoria/i.test(f));
  ok(ventanas(textoPagina, /2027/, 150).length >= 2 && !sinAviso2027.length, '2027 solo aparece para decir que no hay temario oficial', sinAviso2027.map(f => f.slice(100, 220)));
  const preguntadas = cadenas([examen, diag, lab, criticos, C.qzData, C.fcData, C.identifyTaskDB, C.classifyTaskDB, C.completeTaskDB]).filter(s => /2027|temario/i.test(s));
  ok(!preguntadas.length, 'y nada de eso se pregunta', preguntadas.slice(0, 3));
  const metas = (C.evalMCBankNuevo || []).find(it => it.k === 'mc-metas-anio') || {};
  ok(/guía de 2008/.test(metas.q || '') && /se había planteado/.test(metas.q || ''), 'la pregunta por el año de las metas dice que son las de la guía de 2008, en pasado');

  /* ── 7 · el centro es inventado ────────────────────────────── */
  titulo('7 · El centro del caso es inventado, y se dice');
  const L = C.laboratorioDirector || {};
  ok(/Río de Letras/.test(L.intro || '') && /inventado/.test(L.intro || '') && /no tiene PEC/.test(L.intro || ''), 'el laboratorio dice que su centro es inventado y que no tiene PEC', L.intro);
  const labPagina = sinEtiquetas(bloque(pagina, 's-lab', 'div') || bloque(pagina, 's-lab', 'section') || '');
  ok(/Río de Letras/.test(labPagina) && /inventado: no existe/.test(labPagina), 'la pantalla también lo dice');
  ok(/Río de Letras[^.]*son inventados/.test(textoFicha), 'y la hoja, antes de la práctica');
  const real = fuentes.concat([['guion', propio]]).filter(([, t]) => CENTRO_REAL.test(t)).map(([k]) => k);
  ok(!real.length, 'no se nombra ningún centro real', real);

  /* ── 8 · el diagnóstico ────────────────────────────────────── */
  titulo('8 · El diagnóstico de entrada');
  ok(diag.length === 40, 'son 40 preguntas', diag.length);
  ok(new Set(diag.map(d => d.k)).size === diag.length && diag.every(d => /^dg-[a-z]-\d\d$/.test(d.k || '')), 'cada una con su clave, sin repetir');
  const temas = C.temasDirectiva || [];
  ok(temas.map(t => t.id).join() === TEMAS.join(), 'los temas son los cuatro de la misión', temas.map(t => t.id));
  const porTema = TEMAS.map(t => diag.filter(d => d.tema === t).length);
  ok(porTema.every(n => n === 10), 'diez por tema', porTema);
  const tipos = TEMAS.map(t => new Set(diag.filter(d => d.tema === t).map(d => d.tipo)).size);
  ok(tipos.every(n => n === 3) && diag.every(d => ['vf', 'sel', 'comp'].includes(d.tipo)), 'mixtas: cada tema trae verdadero o falso, selección y completar', tipos);
  const sel = diag.filter(d => d.tipo === 'sel'), vf = diag.filter(d => d.tipo === 'vf'), comp = diag.filter(d => d.tipo === 'comp');
  const letras = [0, 1, 2, 3].map(l => sel.filter(d => d.a === l).length);
  ok(sel.length >= 10 && sel.every(d => Array.isArray(d.o) && d.o.length === 4 && Number.isInteger(d.a) && d.a >= 0 && d.a < 4) && letras.every(n => n <= sel.length * 0.4),
    'en la selección, cuatro opciones y la correcta repartida (ninguna letra pasa del 40 %)', letras);
  const verdaderas = vf.filter(d => d.a === true).length;
  ok(vf.length >= 8 && vf.every(d => typeof d.a === 'boolean') && verdaderas >= vf.length * 0.3 && verdaderas <= vf.length * 0.7, 'en el verdadero o falso, ni casi todo verdadero ni casi todo falso', [verdaderas, vf.length]);
  ok(comp.length >= 4 && comp.every(d => (d.q.match(/_{3,}/g) || []).length === 1 && Array.isArray(d.acc) && d.acc.map(llano).includes(llano(d.a))), 'cada completar tiene un solo hueco y acepta su propia respuesta');
  const delExamen = new Set(examen.map(e => llano(e.q || e.term)));
  const copiadas = diag.filter(d => delExamen.has(llano(d.q))).map(d => d.k);
  ok(!copiadas.length, 'ninguna es una pregunta del examen', copiadas);
  const h2s = titulosGuia(pagina);
  const hay = s => { const t = sitio(s); return !!t && h2s.some(h => h.includes(t)); };
  const temaSinSitio = temas.filter(t => !/^Guía \(Aprende\): /.test(t.seccion || '') || !hay(t.seccion)).map(t => t.id);
  const temaMalCitado = temas.filter(t => !cuentaCitas(t.normas) || citasMal(t.normas, t.id).length).map(t => t.id);
  ok(!temaSinSitio.length && !temaMalCitado.length, 'cada tema manda a una tarjeta de Aprende que existe y dice sus pasos', temaSinSitio.concat(temaMalCitado));
  ok(['diagResumen', 'diagOut', 'diagCalificar', 'diagReiniciar', 'diagResultado'].every(id => new RegExp('id="' + id + '"').test(pagina)) && /id="s-diagnostico"/.test(pagina) && /data-s="s-diagnostico"/.test(pagina),
    'la página tiene su pestaña, su hoja de preguntas, sus dos botones y el sitio del resultado');
  ok(/function ddCalificaDiagnostico\(/.test(propio) && /temasDirectiva/.test(propio) && /ddBotonEstudiar\(/.test(propio), 'y el guion califica por tema y ofrece ir a estudiar lo que falta');

  /* ── 9 · el laboratorio ────────────────────────────────────── */
  titulo('9 · El laboratorio: construya el PEC en 7 pasos');
  ok(/7 pasos/.test(L.titulo || ''), 'es un caso guiado que recorre los 7 pasos', L.titulo);
  ok(lab.length >= 8 && new Set(lab.map(c => c.k)).size === lab.length, 'ocho decisiones o más, cada una con su clave', lab.length);
  const pasosLab = [1, 2, 3, 4, 5, 6, 7].filter(n => !lab.some(c => new RegExp('^Paso ' + n + ' · ').test(c.titulo || '')));
  const ordenLab = lab.map(c => +((/^Paso (\d) · /.exec(c.titulo || '') || [0, 8])[1]));
  ok(!pasosLab.length && ordenLab.every((n, i) => i === 0 || n >= ordenLab[i - 1]), 'hay al menos un caso de cada paso, y van en el orden de la guía', pasosLab);
  /* Cada caso se apoya en el paso que dice su título. */
  const pasoCruzado = lab.filter(c => { const m = /^Paso (\d) · /.exec(c.titulo || ''); return m && !new RegExp('paso ' + m[1] + '(?!\\d)').test(c.norma || ''); }).map(c => c.k);
  ok(!pasoCruzado.length, 'y cada caso cita su propio paso', pasoCruzado);
  const malCaso = lab.filter(c => !(c.titulo && c.situacion && c.situacion.length >= 80 && /usted/i.test(c.situacion + ' ' + c.pregunta) && /^¿Qué (hace|le dice|decide|responde|le responde|le conviene)/.test(c.pregunta || '') && TEMAS.includes(c.tema))).map(c => c.k);
  ok(!malCaso.length, 'cada caso cuenta una situación y pregunta qué hace usted: no pide un dato de memoria', malCaso);
  const malOpc = lab.filter(c => !(Array.isArray(c.opciones) && c.opciones.length >= 3 && c.opciones.filter(o => o.ok === true).length === 1 && c.opciones.every(o => o.t && o.porque && o.porque.length >= 30))).map(c => c.k);
  ok(!malOpc.length, 'tres decisiones o más, una sola correcta, y cada una con su razón', malOpc);
  const lugares = [0, 1, 2, 3].map(l => lab.filter(c => (c.opciones || []).findIndex(o => o.ok) === l).length);
  ok(lugares.every(n => n <= Math.ceil(lab.length * 0.5)), 'la decisión correcta no cae siempre en el mismo lugar', lugares);
  const temasLab = new Set(lab.map(c => c.tema));
  ok(TEMAS.every(t => temasLab.has(t)), 'hay casos de los cuatro temas', [...temasLab]);
  ok(/id="s-lab"/.test(pagina) && /id="labDirector"/.test(pagina) && /function ddPintaLab\(/.test(propio) && /MotorMisiones\.registrarLaboratorio\(/.test(propio), 'la página tiene su sitio y el guion lo registra en el motor');
  ok(!/\.innerHTML\s*=|insertAdjacentHTML|document\.write/.test(propio) && !/Math\.random/.test(propio), 'el guion no pinta nada como HTML ni echa suertes');

  /* ── 10 · qué falta para el 100 % ──────────────────────────── */
  titulo('10 · Al calificar, qué falta para el 100 %');
  ok(BANCOS_VIEJOS.every(b => (C[b] || []).length === 10) && BANCOS_NUEVOS.every(b => (C[b] || []).length === 10) && C.EVAL_FORMAS === 30, 'el examen trae sus 80 preguntas: las de las formas 1 a 30 y las del banco grande');
  const sinTema = examen.filter(e => !e.k || !TEMAS.includes(e.tema)).map(e => e.banco + ' ' + (e.k || e.q || e.term));
  ok(!sinTema.length, 'cada pregunta del examen dice de qué tema es', sinTema.slice(0, 5));
  const porTemaExamen = TEMAS.map(t => examen.filter(e => e.tema === t).length);
  ok(porTemaExamen.every(n => n >= 12), 'y los cuatro temas tienen su parte del examen', porTemaExamen);
  const viejas = examen.filter(e => BANCOS_VIEJOS.includes(e.banco)), nuevas = examen.filter(e => BANCOS_NUEVOS.includes(e.banco));
  const sinSitio = viejas.filter(e => !hay(e.estudia)).concat(nuevas.filter(e => !hay(e.fuente))).map(e => e.k + ' → ' + (e.estudia || e.fuente));
  ok(viejas.length === 40 && nuevas.length === 40 && !sinSitio.length, 'y dónde se estudia, que es una tarjeta de Aprende que existe', sinSitio.slice(0, 5));
  ok(/id="faltaPanel"[^>]*\bhidden\b/.test(pagina) && /id="faltaCritPanel"[^>]*\bhidden\b/.test(pagina), 'la página guarda sitio para los dos paneles, y nacen escondidos');
  ok(/despues\('gradeEval',\s*ddPintaFalta\)/.test(propio) && /despues\('calcCritTotal',\s*ddPintaFaltaCritica\)/.test(propio), 'el guion los pinta al calificar la evaluación y la prueba crítica');
  const falta = (/function ddPintaFalta\(\)\{[\s\S]*?\n\}/.exec(propio) || [''])[0];
  ok(/100/.test(falta) && /\.norma/.test(falta) && /estudia\s*\|\|[^;]*fuente/.test(falta), 'y el panel habla del 100 % y dice el paso y dónde estudiar cada fallo');
  ok(!/\b75\b/.test(propio), 'sin nombrar un listón de aprobado, que la guía no trae');
  const flacos = criticos.filter(c => c.banco.length < 3).map(c => c.k);
  ok(!flacos.length && /id="evalCritOut"/.test(pagina), 'la prueba de Pensamiento Crítico va aparte, con sus seis bancos: caso, error, decisión, comparación, causa y efecto', flacos);

  /* ── 11 · el camino ────────────────────────────────────────── */
  titulo('11 · El camino del PEC en 7 pasos');
  const camino = bloque(pagina, 'camino-pec', 'ol') || '';
  const pasos = camino.split(/<li\b/).slice(1);
  ok(pasos.length === 7, 'son los siete pasos de la guía', pasos.length);
  const pasoMal = pasos.map((p, i) => {
    const n = i + 1;
    const esperada = 'Guía del PEC (2008), paso ' + n;
    return sinEtiquetas((/<span class="norma"[^>]*>[\s\S]*?<\/span>/.exec(p) || [''])[0]) === esperada ? 0 : n;
  }).filter(Boolean);
  ok(pasos.length > 0 && !pasoMal.length, 'cada paso lleva su número y su cita', pasoMal);
  const orden = ['nos motivamos', 'elaboramos el diagnostico', 'elaboramos la vision', 'definimos las estrategias de accion', 'instrumentos de regulacion', 'proyectos especificos', 'como vamos a evaluar'].map(p => llano(sinEtiquetas(camino)).indexOf(p));
  ok(orden.every((x, i) => x >= 0 && (i === 0 || x > orden[i - 1])), 'y van en el orden de la guía, con el nombre que ella les pone', orden);
  const ordena = ((C.ordenaData || [])[0] || {}).steps || [];
  ok(ordena.join('|') === PASOS.join('|'), 'la actividad de ordenar usa los mismos siete, en ese orden', ordena);

  /* ── 12 · el lenguaje ──────────────────────────────────────── */
  titulo('12 · De usted, sin guiones largos y sin marca de grado');
  const textos = { 'página': textoPagina, contenido: textoDatos, guion: propio, afianza: textoAfianza, ficha: textoFicha };
  const conGuion = Object.keys(textos).filter(k => /[—–]/.test(textos[k]));
  ok(!conGuion.length, 'ni un guion largo en la página, los datos, el guion, «Afianza lo aprendido» ni la ficha', conGuion);
  const guionSoloTextos = (propio.match(/'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`/g) || []).join(' \n ');
  const tuteos = [['página', textoPagina], ['contenido', textoDatos], ['guion', guionSoloTextos], ['afianza', textoAfianza], ['ficha', textoFicha]]
    .map(([k, t]) => { const m = TUTEO.exec(t) || TUTEO_ORDEN.exec(t); return m ? k + ': «' + t.slice(Math.max(0, m.index - 25), m.index + 30).replace(/\s+/g, ' ') + '»' : null; }).filter(Boolean);
  ok(!tuteos.length, 'a quien estudia se le habla de usted', tuteos);
  ok(/\busted\b/i.test(textoPagina) && /\busted\b/i.test(textoFicha), 'y la palabra «usted» está en la pantalla y en la hoja');
  /* «Primer grado» y «sexto grado» sí se leen: son palabras de los ejemplos
     de la guía («Reprobación alta en primer grado»). Lo que no puede haber
     es la marca que dice para qué grado es una misión: «9.º», «6º grado»,
     «Grado:», «Nivel:». */
  const marca = /\b\d{1,2}\s*\.?\s*[º°]|\b\d{1,2}\.?o\.? grado\b|\b(Grado|Nivel):/;
  ok(!marca.test(textoPagina) && !marca.test(textoFicha) && !marca.test(textoAfianza), 'ni la pantalla ni la hoja llevan una marca de grado, ni «Afianza lo aprendido»');

  /* ── 13 · la ficha ─────────────────────────────────────────── */
  titulo('13 · La ficha del maestro');
  const T = (C.TEXTOS || {}).titulo;
  ok(T === TITULO && pagina.includes('<title>Misión ' + T + ' |') && textoFicha.includes('Misión ' + T), 'la página, el contenido y la ficha llaman igual a la misión', T);
  ok(recursos.includes('../../' + FICHA), 'la misión enlaza su ficha desde Recursos');
  ok(recursos.includes('../directiva-d01-concurso/d01-concurso.html'), 'y la misión D01, que es la que explica el concurso');
  ok(new RegExp('qr-mision-' + SLUG + '\\.png').test(ficha) && a.hayQr, 'la ficha trae el QR de la misión, y el QR existe');
  const guionFicha = /<script\b[^>]*>/.exec(fichaHtml) || [''];
  ok(/src="\.\.\/js\/solo-docente\.js\?v=\d+"/.test(guionFicha[0]), 'y lleva el candado: sin cuenta no se abre', guionFicha[0]);
  ok(!/N\.º-Lista|Hoja del Docente|Juega la misión/.test(textoFicha) && /Abra la misión en su teléfono/.test(textoFicha), 'no pide número de lista ni habla de «la hoja del docente»: es de quien estudia');
  ok(/Una sola fuente/.test(textoFicha) && /Subsecretaría Técnico Pedagógica, Dirección General de Servicios Pedagógicos, 2008/.test(textoFicha) && /lo que la guía no dice/.test(textoFicha), 'dice su única fuente, entera, y lo que la guía no dice');
  const renglones = (ficha.match(/<div class="renglones">/g) || []).length;
  ok(renglones >= 1 && /Taller: empiece el PEC de su centro/.test(textoFicha) && /Mi camino al 100 %/.test(textoFicha), 'trae el taller para empezar el PEC y la tabla del camino al 100 %');
  ok(/id="tarea-pec"/.test(pagina) && /id="tarea-nudo"/.test(pagina), 'y la pestaña Tareas trae las dos tareas largas: la lista de cotejo del PEC y del nudo crítico al compromiso');

  /* ── 14 · el sello ─────────────────────────────────────────── */
  titulo('14 · El sello de la misión');
  /* Un solo sello para todo lo que la misión carga con versión propia: el
     motor, el contenido, lo de «Afianza lo aprendido» (sus guiones y su
     hoja) y el guion propio. Con dos sellos, un teléfono puede quedarse
     con la mitad nueva y la mitad vieja. */
  const selloDe = g => (new RegExp('<script src="' + g.replace(/[.\/]/g, '\\$&') + '\\?v=(\\d+)"').exec(pagina) || [])[1];
  const sellos = ['../../js/motor-mision.js', 'js/contenido.js'].concat(GUIONES_AFIANZA, [PROPIO]).map(selloDe)
    .concat([(/<link rel="stylesheet" href="\.\.\/\.\.\/css\/afianza\.css\?v=(\d+)">/.exec(pagina) || [])[1]]);
  const delSw = +(/CACHE_NAME = 'meta-app-v(\d+)'/.exec(a.publicos['sw.js'] || '') || [])[1];
  ok(sellos.every(Boolean) && new Set(sellos).size === 1 && +sellos[0] <= delSw, 'el motor, el contenido, los guiones y la hoja de «Afianza lo aprendido» y el guion propio llevan el mismo sello, y no es mayor que el del service worker', { pagina: [...new Set(sellos)], sw: delSw });

  /* ── 15 · «Afianza lo aprendido» ───────────────────────────── */
  titulo('15 · «Afianza lo aprendido»: en su sitio, y con las reglas de texto de la misión');
  const sinSeccion = SECCIONES.filter(sec => !new RegExp('<div class="sec[^"]*" id="' + sec + '"').test(pagina) || !new RegExp('data-s="' + sec + '"').test(pagina));
  const enPagina = (pagina.match(/<div class="sec[^"]*" id="[^"]+"/g) || []).map(d => /id="([^"]+)"/.exec(d)[1]);
  ok(!sinSeccion.length && enPagina.join() === SECCIONES.join(), 'la página trae sus ' + SECCIONES.length + ' secciones, en su orden y cada una con su pestaña', sinSeccion.length ? sinSeccion : enPagina);
  const iEval = pagina.indexOf('<div class="sec" id="s-evaluacion"'), iAf = pagina.indexOf('<div class="sec" id="s-afianza"'), iRec = pagina.indexOf('<div class="sec" id="s-recursos"');
  const seccion = iAf > 0 && iRec > iAf ? pagina.slice(iAf, iRec) : '';
  ok(iEval > 0 && iAf > iEval && iRec > iAf && /<div class="card ac-purple af-marco">/.test(seccion) && /<h2>🎯 Afianza lo aprendido<\/h2>/.test(seccion) && /<div id="afianzaPEC"><\/div>/.test(seccion) && /onclick="openDiploma\(\)"/.test(seccion),
    'la sección s-afianza va entre Evaluación y Recursos, con su tarjeta, su caja y, al final, el botón de la Constancia');
  ok(/con su texto y su cita: la guía y su paso o su parte; las páginas están en Recursos\./.test(sinEtiquetas(seccion)), 'y dice qué lleva cada porqué: su texto y su cita, con la guía y su paso o su parte, y que las páginas están en Recursos');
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
  const guiones = (pagina.match(/<script src="[^"]+"/g) || []).map(g => g.slice(13, -1).split('?')[0]);
  const enOrden = ['../../js/motor-mision.js', 'js/contenido.js'].concat(GUIONES_AFIANZA, [PROPIO]);
  const puestos = enOrden.map(g => guiones.indexOf(g));
  const sinArchivo = PIEZAS_AFIANZA.filter(p => !a.piezasAfianza.includes(p + '.js'));
  ok(puestos.every((n, i) => n >= 0 && (!i || n > puestos[i - 1])) && !sinArchivo.length, 'la página carga la tolerancia, el núcleo, las 16 piezas y los datos de la sección, en ese orden, después del contenido y antes del guion propio, y cada archivo existe', enOrden.filter((g, i) => puestos[i] < 0).concat(sinArchivo));
  const hojas = (pagina.match(/<link rel="stylesheet" href="[^"]+"/g) || []).map(h => h.slice(29, -1).split('?')[0]);
  ok(hojas.indexOf('../../css/afianza.css') > hojas.indexOf('css/pec-guia-2008.css') && hojas.indexOf('css/pec-guia-2008.css') >= 0, 'y su hoja de estilos, después de la de la misión', hojas);
  ok(/const DD_LLAVE_AFIANZA='afianza_pec_v1';/.test(propio) && /const DD_PUNTOS_AFIANZA=2;/.test(propio) && /MetasAfianza\.montarSeccion\(el,window\.AFIANZA_PEC,window\.AFIANZA_PEC_META,\{/.test(propio) && /seccion:'s-afianza'/.test(propio) && /Esta sección no cargó\./.test(propio) && /MetasAfianza\.resumenPorTema\(window\.AFIANZA_PEC,DD_LLAVE_AFIANZA\)/.test(propio),
    'el guion propio la monta con su llave (afianza_pec_v1) y dos puntos por actividad, suma su resumen por tema al panel del 100 %, y si no carga lo dice');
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
      a.svg['pec-marta.svg'] && a.svg['pec-marta.svg'] === a.retratoD01 ? [] : ['pec-marta.svg: no es copia exacta del retrato de D01']);
  ok(nombres.length === 16 && !malImg.length, 'la carpeta img/ trae los 16 dibujos que piden los datos, ni uno más, todos .svg propios y sin nada de fuera, y el retrato de Marta es el de D01', malImg.length ? malImg : nombres.length);
  /* Y las reglas de texto: «afianza» es una fuente más en las filas de
     arriba. Aquí solo se comprueba que de verdad se leyó algo. */
  ok(AF.acts.length === 16 && afianza.length >= 400 && textoAfianza.length >= 25000 && Object.keys(a.svg).length === 16,
    'lo que se lee en sus 16 actividades y en sus dibujos pasó por las reglas de texto de la misión (las partes 2, 3, 4, 6, 7 y 12), como una fuente más', afianza.length);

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
    propio: lee(CARPETA + '/' + PROPIO),
    /* «Afianza lo aprendido»: sus datos, sus dibujos, lo que haya en img/
       sin ser .svg, las piezas del motor que existen y el retrato de D01. */
    afianza: existe(AFIANZA) ? lee(AFIANZA) : '',
    svg: Object.fromEntries((existe(IMG) ? fs.readdirSync(path.join(RAIZ, IMG)) : []).filter(n => /\.svg$/.test(n)).map(n => [n, lee(IMG + '/' + n)])),
    otrosEnImg: (existe(IMG) ? fs.readdirSync(path.join(RAIZ, IMG)) : []).filter(n => !/\.svg$/.test(n)),
    piezasAfianza: fs.readdirSync(path.join(RAIZ, 'js/afianza')),
    retratoD01: existe(RETRATO_D01) ? lee(RETRATO_D01) : '',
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
const URL_MISION = 'misiones/' + SLUG + '/pec-guia-2008.html';
const TF_PARTICIPA = "k:'tf-participacion',tema:'base',norma:'Guía del PEC (2008), paso 1',estudia:'Guía (Aprende): Qué es el PEC según la guía'";
const H2_PCC = '<h2>📚 Paso 6: los proyectos específicos y el PCC</h2>';
/* En «Afianza lo aprendido», la frase se mete en el enunciado de la
   primera actividad, que es de lo que se lee. */
const ENUNCIADO_AFIANZA = '"enunciado":"Marta va a explicarle a su equipo cómo se construye el PEC de «Los Pinares». ';
const diceAfianza = frase => a => { a.afianza = cambia(a.afianza, ENUNCIADO_AFIANZA, ENUNCIADO_AFIANZA + frase + ' '); };
/* Y en un dibujo, en un letrero nuevo de la cartelera de la plenaria. */
const diceDibujo = frase => a => { a.svg['pec-plenaria.svg'] = cambia(a.svg['pec-plenaria.svg'], '</svg>', '<text x="10" y="10">' + frase + '</text></svg>'); };
const BOTON_AFIANZA = /  <button class="nav-t"[^\n]*data-s="s-afianza"[^\n]*\n/;
const CITA_AFIANZA = '(Guía del PEC (2008), Paso 4)';
const ENSAYOS = [
  ['la misión entra al catálogo del alumno', /no está en el catálogo del alumno/, a => { a.catalogo = cambia(a.catalogo, 'const MISSIONS = [', "const MISSIONS = [\n  { id: 9999, title: 'Cómo se elabora el PEC', url: '" + URL_MISION + "' },"); }],
  ['una ruta la toma como etapa', /ni en ninguna otra ruta/, a => { a.catalogo = cambia(a.catalogo, /const RUTAS = (\{|\[)/, m => m + (m.endsWith('{') ? " directiva: { nombre: 'Directiva' }," : " { id: 'directiva' },")); }],
  ['la portada la enlaza a la vista del alumno', /que abre el alumno o la familia/, a => { a.publicos['index.html'] += '<a href="' + URL_MISION + '">PEC</a>'; }],
  ['el índice público de fichas lista su ficha', /que abre el alumno o la familia/, a => { a.publicos['fichas/index.html'] += '<a href="ficha-directiva-pec-guia-2008.html">PEC</a>'; }],
  ['el service worker la guarda para todos', /que abre el alumno o la familia/, a => { a.publicos['sw.js'] += "\n// '" + URL_MISION + "'"; }],
  ['el área cambia de nombre', /área «directiva»/, a => { a.maestro = cambia(a.maestro, "titulo: 'Concurso de Directiva Docente'", "titulo: 'Concursos'"); }],
  ['la misión se cuelga también de otra área', /solo desde ella/, a => { a.maestro = cambia(a.maestro, "url: 'misiones/docente-estatuto-derechos/estatuto-derechos.html'", "url: '" + URL_MISION + "'"); }],
  ['en el área se le recorta el título', /lleva su título entero/, a => { a.maestro = cambia(a.maestro, "t: '" + TITULO + "'", "t: 'El PEC'"); }],
  ['se pone delante de D08', /junto a D01 y D08/, a => { const suya = /\{ t: 'Cómo se elabora el PEC[\s\S]*?pec-guia-2008\.html' \},?\n/.exec(a.maestro); if (!suya) throw new Error('el ensayo no encontró la misión en el área'); a.maestro = cambia(a.maestro.replace(suya[0], ''), "{ t: 'D08 · ", suya[0].replace(/\},?\n$/, '},\n      ') + "{ t: 'D08 · "); }],
  ['la página pierde el candado', /lleva el candado, el primero/, a => { a.pagina = cambia(a.pagina, /<script src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }],
  ['el candado se deja para después', /lleva el candado, el primero/, a => { a.pagina = cambia(a.pagina, /<script src="(\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+)">/, '<script defer src="$1">'); }],
  ['la página deja que la listen los buscadores', /no la listen/, a => { a.pagina = cambia(a.pagina, '<meta name="robots" content="noindex">', ''); }],
  ['la página carga el registro del alumno', /registro de avance del alumno/, a => { a.pagina = cambia(a.pagina, '</body>', '<script src="../../js/metas-registro.js?v=1"></script></body>'); }],
  ['se le pone un botón de WhatsApp', /WhatsApp/, a => { a.pagina = cambia(a.pagina, '</main>', '<a href="https://wa.me/?text=mision">Compartir</a></main>'); }],

  ['falta el PDF de la guía', /la guía está en _dev\/leyes/, a => { a.hayPdf = false; }],
  ['el README de las fuentes no nombra la guía', /README de las fuentes/, a => { a.leeme = cambia(a.leeme, /guia-metodologica-pec-2008\.pdf/g, 'otro.pdf'); }],
  ['Recursos calla la Subsecretaría', /la fuente entera/, a => { a.pagina = cambia(a.pagina, /(id="docente-referencia"[\s\S]*?)Subsecretaría Técnico Pedagógica, /, '$1'); }],
  ['Recursos cambia las páginas de un paso', /lista las partes de la guía/, a => { a.pagina = cambia(a.pagina, '<strong>Paso 3, págs. 23 a 26:</strong>', '<strong>Paso 3, págs. 22 a 26:</strong>'); }],
  ['una pregunta del examen se queda sin cita', /dice su paso, sin página/, a => { a.contenido = cambia(a.contenido, TF_PARTICIPA, TF_PARTICIPA.replace("norma:'Guía del PEC (2008), paso 1'", "norma:''")); }],
  ['una pregunta del examen cita «la guía» sin paso', /dice su paso, sin página/, a => { a.contenido = cambia(a.contenido, TF_PARTICIPA, TF_PARTICIPA.replace("norma:'Guía del PEC (2008), paso 1'", "norma:'Guía del PEC (2008)'")); }],
  ['una pregunta cita un paso que la guía no tiene', /dice su paso, sin página/, a => { a.contenido = cambia(a.contenido, TF_PARTICIPA, TF_PARTICIPA.replace("norma:'Guía del PEC (2008), paso 1'", "norma:'Guía del PEC (2008), paso 8'")); }],
  ['una pregunta vuelve a citar la página', /dice su paso, sin página/, a => { a.contenido = cambia(a.contenido, TF_PARTICIPA, TF_PARTICIPA.replace("norma:'Guía del PEC (2008), paso 1'", "norma:'Guía del PEC (2008), paso 1, pág. 09'")); }],
  ['una pregunta cita el paso sin decir que es de la guía', /dice su paso, sin página/, a => { a.contenido = cambia(a.contenido, TF_PARTICIPA, TF_PARTICIPA.replace("norma:'Guía del PEC (2008), paso 1'", "norma:'paso 1'")); }],
  ['una pregunta del diagnóstico cita la bibliografía, que no se enseña', /dice su paso, sin página/, a => { a.contenido = cambia(a.contenido, /(k:'dg-o-01'[^\n]*?norma:'Guía del PEC \(2008\), )paso \d/, '$1Bibliografía'); }],
  ['un caso del laboratorio se queda sin cita', /dice su paso, sin página/, a => { a.contenido = cambia(a.contenido, /(k:'lab-vision'[\s\S]*?norma:')[^']+'/, "$1la guía'"); }],
  ['una tarjeta de voltear cita un paso que la guía no tiene', /ningún dato cita un paso que la guía no tiene/, a => { a.contenido = cambia(a.contenido, '<em>Guía del PEC (2008), paso 1.</em>', '<em>Guía del PEC (2008), paso 9.</em>'); }],
  ['una tarjeta de voltear vuelve a citar una página en blanco', /ningún dato cita un paso que la guía no tiene/, a => { a.contenido = cambia(a.contenido, '<em>Guía del PEC (2008), paso 1.</em>', '<em>Guía del PEC (2008), paso 1, pág. 57.</em>'); }],
  ['la pantalla cita un paso que la guía no tiene', /^ni la pantalla/, a => { a.pagina = cambia(a.pagina, 'Educación, 2008), paso 3.</p>', 'Educación, 2008), paso 8.</p>'); }],
  ['la pantalla manda un dato a los pasos 4 a 9', /^ni la pantalla/, a => { a.pagina = cambia(a.pagina, 'Educación, 2008), paso 4.</p>', 'Educación, 2008), pasos 4 a 9.</p>'); }],
  ['Recursos deja de avisar cuáles páginas están en blanco', /cuáles páginas están en blanco/, a => { a.pagina = cambia(a.pagina, 'Las páginas 04, 06, 22, 30, 36, 50 y 55 son portadillas', 'Algunas páginas son portadillas'); }],
  ['la ficha cita un paso que la guía no tiene', /^ni la ficha/, a => { a.ficha = cambia(a.ficha, '(paso 1)', '(paso 0)'); }],
  ['una tarjeta de Aprende afirma sin decir de dónde sale', /cada tarjeta de Aprende dice/, a => { a.pagina = cambia(a.pagina, /(<h2>[^<]*Paso 4: las estrategias de acción<\/h2>[\s\S]*?)<p class="fuente-guia">[\s\S]*?<\/p>/, '$1'); }],
  ['una tarjeta de voltear se queda sin su cita', /cada tarjeta de voltear/, a => { a.contenido = cambia(a.contenido, ' <em>Guía del PEC (2008), paso 1.</em>', ''); }],

  ['Recursos calla el aviso de reproducción', /aviso de reproducción/, a => { a.pagina = cambia(a.pagina, 'con el permiso por escrito de sus autores', 'libremente'); }],
  ['Recursos ofrece la guía para descargar', /ni la misión ni la ficha enlazan la guía/, a => { a.pagina = cambia(a.pagina, '</main>', '<a href="../../_dev/leyes/guia-metodologica-pec-2008.pdf">Descargar la guía</a></main>'); }],
  ['la ficha nombra el archivo de la guía', /ni la misión ni la ficha enlazan la guía/, a => { a.ficha = cambia(a.ficha, 'Una sola fuente.', 'Una sola fuente (guia-metodologica-pec-2008.pdf).'); }],

  ['una pregunta cita un reglamento de 2014', /ningún artículo, ningún acuerdo/, a => { a.contenido = cambia(a.contenido, "{q:'Según la guía, el PEC lo construye la Dirección por su cuenta", "{q:'Según el Reglamento General, art. 98, el PEC lo construye la Dirección por su cuenta"); }],
  ['la pantalla nombra un acuerdo', /ningún artículo, ningún acuerdo/, a => { a.pagina = cambia(a.pagina, H2_PCC, H2_PCC + '<p>Así lo manda el Acuerdo 1358-SE-2014.</p>'); }],
  ['la ficha cita un artículo', /ningún artículo, ningún acuerdo/, a => { a.ficha = cambia(a.ficha, 'Una sola fuente.', 'Una sola fuente y el art. 98.'); }],
  ['se habla de los reglamentos de 2014 sin mandar a D08', /solo se nombran para mandar/, a => { a.pagina = cambia(a.pagina, H2_PCC, H2_PCC + '<p>Los reglamentos de 2014 piden lo mismo que esta guía en todos sus puntos, y por eso basta con estudiar aquí lo que sigue, sin abrir ninguna otra misión de la plataforma ni ningún otro documento de los que guarda.</p>'); }],
  ['Recursos deja de llevar a D08', /Recursos lleva a D08/, a => { a.pagina = cambia(a.pagina, /\.\.\/directiva-d08-pec-poa-pcc\/d08-pec-poa-pcc\.html/g, '../../index.html'); }],

  ['la definición del PEC se cambia de palabras', /definición del PEC va al pie de la letra/, a => { a.pagina = cambia(a.pagina, 'con un <strong>sentido prospectivo</strong>, y su implementación', 'con <strong>visión de futuro</strong>, y su implementación'); }],
  ['el ejemplo de visión se retoca en la pantalla', /ejemplo de visión va al pie de la letra/, a => { a.pagina = cambia(a.pagina, 'con personal dinámico, unido, creativo', 'con personal dinámico y creativo'); }],
  ['el ejemplo de visión se retoca en la ficha', /ejemplo de visión va al pie de la letra/, a => { a.ficha = cambia(a.ficha, 'de donde egresan alumnos líderes', 'de donde egresan líderes'); }],
  ['el ejemplo de misión se retoca', /y el de misión también/, a => { a.pagina = cambia(a.pagina, 'institución educativa pionera, responsable', 'institución educativa responsable'); }],
  ['el diagnóstico se pasa a la II fase', /3 fases llevan los pasos/, a => { a.pagina = cambia(a.pagina, '<td>1. Motivación<br>2. Diagnóstico</td>', '<td>1. Motivación</td>'); a.pagina = cambia(a.pagina, '<td>3. Visión, Misión y Principios de Gestión</td>', '<td>2. Diagnóstico<br>3. Visión, Misión y Principios de Gestión</td>'); }],
  ['las estrategias de acción se pasan a la II fase', /3 fases llevan los pasos/, a => { a.pagina = cambia(a.pagina, '<td>4. Estrategias de Acción<br>', '<td>'); a.pagina = cambia(a.pagina, '<td>3. Visión, Misión y Principios de Gestión</td>', '<td>3. Visión, Misión y Principios de Gestión<br>4. Estrategias de Acción</td>'); }],
  ['el examen da por falsa la fase del diagnóstico', /el examen las pregunta así/, a => { a.contenido = cambia(a.contenido, /(a:)true(,k:'tf-fase-uno')/, '$1false$2'); }],
  ['«Koonts» se da por bueno, sin explicar', /«Koonts» se copia/, a => { a.pagina = cambia(a.pagina, /Los autores son Koontz y Weihrich/g, 'Los autores son Koonts y Weihrich'); }],
  ['el PCC se elabora «para 5 años»', /PCC, «para un período/, a => { a.pagina = cambia(a.pagina, 'período de <strong>3 a 5 años</strong>, aunque', 'período de <strong>5 años</strong>, aunque'); }],
  ['el organigrama se cuela entre los instrumentos del Paso 5', /instrumentos del Paso 5/, a => { a.pagina = cambia(a.pagina, 'El Paso 5 no lo desarrolla', 'El Paso 5 lo desarrolla'); }],

  ['las metas de 2015 se enseñan como vigentes', /2015 se enseña como el ejemplo/, a => { a.pagina = cambia(a.pagina, H2_PCC, H2_PCC + '<p>Hay que saber que el país tiene que cumplir sus grandes metas de cobertura y de rendimiento en el año 2015, y que cada centro educativo responde por ellas ante su comunidad y ante las autoridades del distrito y del departamento en cada una de sus reuniones.</p>'); }],
  ['la ficha enseña 2015 sin decir de cuándo es', /2015 se enseña como el ejemplo/, a => { a.ficha = cambia(a.ficha, /<\/h2>/, '</h2><p>Todo centro debe alcanzar las grandes metas nacionales de cobertura y de rendimiento antes de que termine el año 2015, y responder por ellas ante su comunidad y ante las autoridades del distrito y del departamento en cada una de sus reuniones.</p><p>Otra cosa distinta es lo que sigue en esta hoja, que trata de otro asunto y no vuelve sobre aquello en ninguno de sus renglones ni en sus tablas de trabajo.</p>'); }],
  ['un cronograma con 2004 se da como calendario', /años de los cronogramas/, a => { a.pagina = cambia(a.pagina, H2_PCC, H2_PCC + '<p>Todos los centros del país tienen que entregar su proyecto curricular terminado y firmado por la comunidad a más tardar en el mes de marzo de 2004, y revisarlo con los padres, las madres y los alumnos en cada una de las reuniones que se hagan durante ese mismo período de clases, sin dejar pasar ninguna de ellas.</p><p>Lo que viene después en esta tarjeta trata de otro asunto distinto y no vuelve sobre aquello en ninguno de sus párrafos, ni en sus tablas, ni en ninguna de sus notas de pie.</p>'); }],
  ['se anuncia algo para 2027', /2027 solo aparece/, a => { a.pagina = cambia(a.pagina, H2_PCC, H2_PCC + '<p>El examen de 2027 trae veinte preguntas de esta guía y dura tres horas, según se sabe ya desde hace varias semanas en todos los centros del país y en las oficinas departamentales de los dieciocho departamentos, que lo han repetido en todas sus reuniones.</p>'); }],
  ['se pregunta por el temario', /nada de eso se pregunta/, a => { a.contenido = cambia(a.contenido, "{q:'Según la guía, el PEC lo construye la Dirección por su cuenta y después lo presenta a la comunidad escolar.'", "{q:'El temario del concurso trae doce temas.'"); }],
  ['la pregunta de las metas las da por vigentes', /en pasado/, a => { a.contenido = cambia(a.contenido, 'Las metas educativas que la guía de 2008 trae como marco, ¿para qué año se había planteado alcanzarlas Honduras?', '¿Para qué año debe alcanzar Honduras sus metas educativas?'); }],

  ['el laboratorio deja de decir que su centro es inventado', /laboratorio dice que su centro es inventado/, a => { a.contenido = cambia(a.contenido, 'un centro inventado que no tiene PEC', 'un centro de la capital que no tiene PEC'); }],
  ['la pantalla deja de decirlo', /la pantalla también lo dice/, a => { a.pagina = cambia(a.pagina, 'Ese centro es inventado:', 'Ese centro queda cerca:'); }],
  ['la ficha deja de decirlo', /y la hoja, antes de la práctica/, a => { a.ficha = cambia(a.ficha, 'son inventados', 'son vecinos'); }],
  ['el laboratorio nombra un centro real', /ningún centro real/, a => { a.contenido = cambia(a.contenido, 'Centro Educativo Río de Letras, un centro inventado', 'CEB John Arnold Cook, un centro inventado como Río de Letras'); }],

  ['al diagnóstico se le quita una pregunta', /son 40 preguntas|diez por tema/, a => { a.contenido = cambia(a.contenido, /\n  \{k:'dg-b-02'[^\n]*\n/, '\n'); }],
  ['dos preguntas del diagnóstico comparten clave', /cada una con su clave/, a => { a.contenido = cambia(a.contenido, "{k:'dg-b-02'", "{k:'dg-b-01'"); }],
  ['una pregunta del diagnóstico cambia de tema', /diez por tema/, a => { a.contenido = cambia(a.contenido, "{k:'dg-b-02',tema:'base'", "{k:'dg-b-02',tema:'diag'"); }],
  ['un tema del diagnóstico se queda sin completar', /mixtas/, a => { a.contenido = cambia(a.contenido, /(k:'dg-b-\d\d',tema:'base',tipo:)'comp'/g, "$1'otro'"); }],
  ['la correcta del diagnóstico cae casi siempre en la «a»', /la correcta repartida/, a => { a.contenido = cambia(a.contenido, /(k:'dg-[a-z]-\d\d',tema:'\w+',tipo:'sel',[^\n]*?\],a:)[123]/g, '$10'); }],
  ['el verdadero o falso del diagnóstico sale todo verdadero', /ni casi todo verdadero/, a => { a.contenido = cambia(a.contenido, /(k:'dg-[a-z]-\d\d',tema:'\w+',tipo:'vf',[^\n]*?,a:)false/g, '$1true'); }],
  ['un completar del diagnóstico no acepta su respuesta', /acepta su propia respuesta/, a => { a.contenido = cambia(a.contenido, /(tipo:'comp',[^\n]*?,a:'[^']+',acc:)\[[^\]]*\]/, "$1['otra cosa']"); }],
  ['el diagnóstico copia una pregunta del examen', /ninguna es una pregunta del examen/, a => { a.contenido = cambia(a.contenido, /(\{k:'dg-b-\d\d',tema:'base',tipo:'vf',q:')[^']+'/, "$1Según la guía, el PEC lo construye la Dirección por su cuenta y después lo presenta a la comunidad escolar.'"); }],
  ['un tema manda a una tarjeta que Aprende no tiene', /cada tema manda a una tarjeta/, a => { a.contenido = cambia(a.contenido, "seccion:'Guía (Aprende): Paso 3: la visión'", "seccion:'Guía (Aprende): Los sueños'"); }],
  ['un tema cita un paso que la guía no tiene', /cada tema manda a una tarjeta/, a => { a.contenido = cambia(a.contenido, "normas:'paso 3; paso 4'", "normas:'paso 3; paso 8'"); }],
  ['un tema se queda sin pasos', /cada tema manda a una tarjeta/, a => { a.contenido = cambia(a.contenido, "normas:'paso 3; paso 4'", "normas:'la visión y las estrategias'"); }],
  ['la página pierde el sitio del resultado del diagnóstico', /el sitio del resultado/, a => { a.pagina = cambia(a.pagina, 'id="diagResultado"', 'id="otro"'); }],
  ['el guion deja de ofrecer dónde estudiar', /califica por tema/, a => { a.propio = cambia(a.propio, /ddBotonEstudiar\(/g, 'ddOtro('); }],

  ['el laboratorio deja de recorrer los 7 pasos', /recorre los 7 pasos/, a => { a.contenido = cambia(a.contenido, "titulo:'Construya el PEC en 7 pasos'", "titulo:'Casos sueltos'"); }],
  ['al laboratorio le quedan dos casos', /ocho decisiones o más/, a => { a.contenido = cambia(a.contenido, /(const laboratorioDirector=\{[\s\S]*?casos:\[)([\s\S]*)(\]\s*\};?\s*)$/, (m, x, y, z) => x + y.split(/\n    \{k:'lab-/).slice(0, 3).join("\n    {k:'lab-").replace(/,\s*$/, '') + z); }],
  ['el laboratorio se salta el paso 5', /al menos un caso de cada paso/, a => { a.contenido = cambia(a.contenido, "titulo:'Paso 5 · Los instrumentos'", "titulo:'Paso 4 · Los instrumentos'"); }],
  ['los casos se desordenan', /al menos un caso de cada paso/, a => { a.contenido = cambia(a.contenido, "titulo:'Paso 1 · La primera reunión'", "titulo:'Paso 7 · La primera reunión'"); }],
  ['un caso del paso 3 se apoya en una página del paso 2', /cita su propio paso/, a => { a.contenido = cambia(a.contenido, /(k:'lab-vision'[\s\S]*?norma:')[^']+'/, "$1Guía del PEC (2008), paso 2'"); }],
  ['un caso pregunta un dato de memoria', /no pide un dato de memoria/, a => { a.contenido = cambia(a.contenido, "pregunta:'¿Qué hace usted?'", "pregunta:'¿En qué página está?'"); }],
  ['un caso tiene dos decisiones correctas', /una sola correcta/, a => { a.contenido = cambia(a.contenido, /(k:'lab-motivar'[\s\S]*?),ok:false/, '$1,ok:true'); }],
  ['una decisión se queda sin su razón', /cada una con su razón/, a => { a.contenido = cambia(a.contenido, /(k:'lab-motivar'[\s\S]*?porque:')[^']+'/, "$1'"); }],
  ['la decisión correcta cae casi siempre en el mismo lugar', /no cae siempre en el mismo lugar/, a => { a.contenido = cambia(a.contenido, /(const laboratorioDirector=\{[\s\S]*)$/, m => m.replace(/opciones:\[([\s\S]*?)\],norma/g, (x, dentro) => { const o = dentro.split(/,\n(?=\s*\{t:)/); const i = o.findIndex(s => /ok:true/.test(s)); if (i > 0) { const b = o.splice(i, 1)[0]; o.unshift(b); } return 'opciones:[' + o.join(',\n') + '],norma'; })); }],
  ['la página pierde el sitio del laboratorio', /el guion lo registra/, a => { a.pagina = cambia(a.pagina, 'id="labDirector"', 'id="otro"'); }],
  ['el guion pinta como HTML', /no pinta nada como HTML/, a => { a.propio += '\nfunction ddMal(x){document.getElementById("labDirector").innerHTML = x;}'; }],
  ['el guion echa suertes', /ni echa suertes/, a => { a.propio += '\nfunction ddAzar(){return Math.random();}'; }],

  ['el examen pierde una pregunta', /sus 80 preguntas/, a => { a.contenido = cambia(a.contenido, /\n  \{q:'Según la guía, el PEC lo construye la Dirección por su cuenta[^\n]*\n/, '\n'); }],
  ['una pregunta del examen se queda sin tema', /de qué tema es/, a => { a.contenido = cambia(a.contenido, TF_PARTICIPA, TF_PARTICIPA.replace("tema:'base'", "tema:'otro'")); }],
  ['una pregunta vieja manda a una tarjeta que no existe', /dónde se estudia/, a => { a.contenido = cambia(a.contenido, TF_PARTICIPA, TF_PARTICIPA.replace('Qué es el PEC según la guía', 'Los autores')); }],
  ['una pregunta nueva manda a una tarjeta que no existe', /dónde se estudia/, a => { a.contenido = cambia(a.contenido, /fuente:'Guía \(Aprende\): [^']+'/, "fuente:'Guía (Aprende): Otra tarjeta'"); }],
  ['el panel de «qué falta» nace a la vista', /nacen escondidos/, a => { a.pagina = cambia(a.pagina, /(id="faltaPanel"[^>]*?)\s+hidden/, '$1'); }],
  ['el guion deja de pintar el panel al calificar', /los pinta al calificar/, a => { a.propio = cambia(a.propio, "despues('gradeEval',ddPintaFalta)", "despues('otra',ddPintaFalta)"); }],
  ['el panel deja de hablar del 100 %', /habla del 100 %/, a => { a.propio = cambia(a.propio, /(function ddPintaFalta\(\)\{[\s\S]*?\n\})/, m => m.replace(/100/g, 'cien')); }],
  ['el panel nombra un listón de aprobado', /listón de aprobado/, a => { a.propio += "\nconst ddListon='Se aprueba con 75.';"; }],
  ['la prueba crítica pierde el banco de efectos', /seis bancos/, a => { a.contenido = cambia(a.contenido, 'const critEffectBank=[', 'const critEffectBank=[];const critOtro=['); }],

  ['al camino se le cae un paso', /son los siete pasos/, a => { a.pagina = cambia(a.pagina, /(id="camino-pec"[\s\S]*?)<li\b[\s\S]*?<\/li>/, '$1'); }],
  ['un paso del camino se queda sin su cita', /su número y su cita/, a => { a.pagina = cambia(a.pagina, /(id="camino-pec"[\s\S]*?)<span class="norma">[^<]*<\/span>/, '$1'); }],
  ['un paso del camino cita otro paso', /su número y su cita/, a => { a.pagina = cambia(a.pagina, '<span class="norma">Guía del PEC (2008), paso 4</span>', '<span class="norma">Guía del PEC (2008), paso 5</span>'); }],
  ['un paso del camino vuelve a citar sus páginas', /su número y su cita/, a => { a.pagina = cambia(a.pagina, '<span class="norma">Guía del PEC (2008), paso 4</span>', '<span class="norma">Guía del PEC (2008), paso 4, págs. 27 a 29</span>'); }],
  ['dos pasos del camino se cambian de lugar', /van en el orden de la guía/, a => { a.pagina = cambia(a.pagina, /(id="camino-pec"[\s\S]*?)Nos motivamos([\s\S]*?)Elaboramos el diagnóstico/, '$1Elaboramos el diagnóstico$2Nos motivamos'); }],
  ['la actividad de ordenar cambia el orden de los pasos', /usa los mismos siete/, a => { a.contenido = cambia(a.contenido, "steps:['Motivación','Diagnóstico',", "steps:['Diagnóstico','Motivación',"); }],

  ['se cuela un guion largo en la pantalla', /ni un guion largo/, a => { a.pagina = cambia(a.pagina, H2_PCC, H2_PCC + '<p>La comunidad construye — entre todos — el proyecto.</p>'); }],
  ['se cuela un guion largo en un dato', /ni un guion largo/, a => { a.contenido = cambia(a.contenido, 'Según la guía, el PEC lo construye la Dirección por su cuenta y después', 'Según la guía, el PEC lo construye la Dirección – por su cuenta – y después'); }],
  ['la pantalla le habla de tú', /se le habla de usted/, a => { a.pagina = cambia(a.pagina, H2_PCC, H2_PCC + '<p>Si tienes dudas, revisa tu plan.</p>'); }],
  ['un aviso del guion le habla de tú', /se le habla de usted/, a => { a.propio += "\nconst ddAvisoMal='Te falta contestar una pregunta.';"; }],
  ['la ficha le habla de tú', /se le habla de usted/, a => { a.ficha = cambia(a.ficha, 'I. Complete los espacios', 'I. Completa los espacios'); }],
  ['la pantalla lleva una marca de grado', /marca de grado/, a => { a.pagina = cambia(a.pagina, H2_PCC, H2_PCC + '<p>Misión para 9.º grado.</p>'); }],
  ['la ficha lleva una marca de nivel', /marca de grado/, a => { a.ficha = cambia(a.ficha, '<b>Tema:</b>', '<b>Nivel:</b> Educación Básica · <b>Tema:</b>'); }],

  ['la ficha llama distinto a la misión', /llaman igual a la misión/, a => { a.ficha = cambia(a.ficha, /Misión Cómo se elabora el PEC, según la Guía metodológica de 2008/g, 'Misión El PEC'); }],
  ['la misión deja de enlazar su ficha', /enlaza su ficha/, a => { a.pagina = cambia(a.pagina, /\.\.\/\.\.\/fichas\/ficha-directiva-pec-guia-2008\.html/g, '../../fichas/index.html'); }],
  ['la misión deja de enlazar a D01', /la misión D01/, a => { a.pagina = cambia(a.pagina, /\.\.\/directiva-d01-concurso\/d01-concurso\.html/g, '../../index.html'); }],
  ['falta el QR', /el QR existe/, a => { a.hayQr = false; }],
  ['la ficha pierde el candado', /sin cuenta no se abre/, a => { a.ficha = cambia(a.ficha, /<script src="\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }],
  ['la ficha se arma como la de un alumno', /no pide número de lista/, a => { a.ficha = cambia(a.ficha, '<span>Fecha:</span>', '<span>N.º-Lista:</span>'); }],
  ['la ficha calla de dónde sale', /su única fuente/, a => { a.ficha = cambia(a.ficha, /Subsecretaría Técnico Pedagógica, Dirección General de Servicios Pedagógicos, 2008/g, 'una guía'); }],
  ['la ficha pierde el taller del PEC', /taller para empezar el PEC/, a => { a.ficha = cambia(a.ficha, 'Taller: empiece el PEC de su centro', 'Notas'); }],
  ['se quita la tarea de la lista de cotejo', /las dos tareas largas/, a => { a.pagina = cambia(a.pagina, 'id="tarea-pec"', 'id="tarea-otra"'); }],

  /* 14 · el sello */
  ['el contenido se queda con el sello viejo', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /js\/contenido\.js\?v=\d+/, 'js/contenido.js?v=1'); }],
  ['el guion propio se queda con el sello viejo', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /js\/pec-guia-2008-propio\.js\?v=\d+/, 'js/pec-guia-2008-propio.js?v=1'); }],
  ['la misión se sella por encima del service worker', /llevan el mismo sello/, a => { a.pagina = a.pagina.replace(/(\.(?:js|css)\?v=)\d+/g, '$199999'); }],
  ['una pieza de Afianza se queda con otro sello', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /js\/afianza\/memoria\.js\?v=\d+/, 'js/afianza/memoria.js?v=1'); }],
  ['los datos de Afianza se quedan con otro sello', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /js\/afianza-datos\.js\?v=\d+/, 'js/afianza-datos.js?v=1'); }],
  ['la hoja de Afianza se queda con otro sello', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /css\/afianza\.css\?v=\d+/, 'css/afianza.css?v=1'); }],
  ['la hoja de Afianza se queda sin sello', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /css\/afianza\.css\?v=\d+/, 'css/afianza.css'); }],
  /* 15 · la sección en su sitio */
  ['la sección de Afianza se va detrás de Recursos', /s-afianza va entre Evaluación y Recursos/, a => { const i = a.pagina.indexOf('<div class="sec" id="s-afianza"'), j = a.pagina.indexOf('<!-- ===== RECURSOS ===== -->'), k = a.pagina.indexOf('<nav '); if (i < 0 || j < i || k < j) throw new Error('el ensayo no encontró qué romper: la sección'); a.pagina = a.pagina.slice(0, i) + a.pagina.slice(j, k) + a.pagina.slice(i, j) + a.pagina.slice(k); }],
  ['la sección de Afianza pierde su caja', /s-afianza va entre Evaluación y Recursos/, a => { a.pagina = cambia(a.pagina, '<div id="afianzaPEC"></div>', ''); }],
  ['la caja de Afianza se llama como la de D13', /s-afianza va entre Evaluación y Recursos/, a => { a.pagina = cambia(a.pagina, '<div id="afianzaPEC"></div>', '<div id="afianzaD13"></div>'); }],
  ['la sección de Afianza pierde el botón de la Constancia', /s-afianza va entre Evaluación y Recursos/, a => { const i = a.pagina.indexOf('<div id="afianzaPEC"></div>'); a.pagina = a.pagina.slice(0, i) + cambia(a.pagina.slice(i), 'onclick="openDiploma()"', 'onclick="go(\'s-recursos\')"'); }],
  ['la sección deja de decir que el porqué lleva la guía y su paso', /y dice qué lleva cada porqué/, a => { a.pagina = cambia(a.pagina, 'con su texto y su cita: la guía y su paso o su parte;', 'con su texto y su cita;'); }],
  ['la sección deja de decir que las páginas están en Recursos', /y dice qué lleva cada porqué/, a => { a.pagina = cambia(a.pagina, 'la guía y su paso o su parte; las páginas están en Recursos.', 'la guía y su paso o su parte.'); }],
  ['la pestaña de Afianza se va delante de Evaluación', /justo después de «Evaluación» y antes de «Constancia»/, a => { const b = BOTON_AFIANZA.exec(a.pagina); a.pagina = cambia(a.pagina, b[0], '').replace(/(  <button class="nav-t"[^\n]*data-s="s-evaluacion"[^\n]*\n)/, b[0] + '$1'); }],
  ['la pestaña de Afianza se va detrás de la Constancia', /justo después de «Evaluación» y antes de «Constancia»/, a => { const b = BOTON_AFIANZA.exec(a.pagina); a.pagina = cambia(a.pagina, b[0], '').replace(/(  <button class="nav-t"[^\n]*data-s="s-recursos"[^\n]*\n)/, b[0] + '$1'); }],
  ['la misión pierde la pestaña de Afianza', /cada una con su pestaña/, a => { a.pagina = cambia(a.pagina, BOTON_AFIANZA, ''); }],
  ['la misión pierde la sección de Afianza', /cada una con su pestaña/, a => { a.pagina = cambia(a.pagina, '<div class="sec" id="s-afianza"', '<div class="sec" id="s-otra"'); }],
  ['la flecha de Evaluación se salta Afianza', /la flecha con que termina Evaluación lleva a ella/, a => { a.pagina = cambia(a.pagina, 'aria-label="Ir a la siguiente sección: Afianza lo aprendido" onclick="go(\'s-afianza\')"', 'aria-label="Abrir la constancia" onclick="openDiploma()"'); }],
  ['el total de secciones se queda en catorce', /cuenta quince secciones/, a => { a.contenido = cambia(a.contenido, 'const TOTAL_SECTIONS=15;', 'const TOTAL_SECTIONS=14;'); }],
  ['el tope de puntos sube con la sección nueva', /cuenta quince secciones/, a => { a.contenido = cambia(a.contenido, 'const MXP=200;', 'const MXP=232;'); }],
  ['la página deja de cargar una pieza de Afianza', /las 16 piezas y los datos de la sección, en ese orden/, a => { a.pagina = cambia(a.pagina, /<script src="\.\.\/\.\.\/js\/afianza\/crucigrama\.js\?v=\d+"><\/script>\n/, ''); }],
  ['la tolerancia se carga después del núcleo', /las 16 piezas y los datos de la sección, en ese orden/, a => { const t = /<script src="\.\.\/\.\.\/js\/afianza\/tolerancia\.js\?v=\d+"><\/script>\n/.exec(a.pagina); a.pagina = cambia(a.pagina, t[0], '').replace(/(<script src="\.\.\/\.\.\/js\/afianza\/nucleo\.js\?v=\d+"><\/script>\n)/, '$1' + t[0]); }],
  ['los datos de Afianza se cargan después del guion propio', /las 16 piezas y los datos de la sección, en ese orden/, a => { const d = /<script src="js\/afianza-datos\.js\?v=\d+"><\/script>\n/.exec(a.pagina); a.pagina = cambia(a.pagina, d[0], '').replace(/(<script src="js\/pec-guia-2008-propio\.js\?v=\d+"><\/script>\n)/, '$1' + d[0]); }],
  ['una pieza que la página carga no existe en js/afianza/', /cada archivo existe/, a => { a.piezasAfianza = a.piezasAfianza.filter(p => p !== 'memoria.js'); }],
  ['la hoja de Afianza va antes que la de la misión', /su hoja de estilos, después de la de la misión/, a => { const l = /<link rel="stylesheet" href="\.\.\/\.\.\/css\/afianza\.css\?v=\d+">\n/.exec(a.pagina); a.pagina = cambia(a.pagina, l[0], '').replace('<link rel="stylesheet" href="css/pec-guia-2008.css">', l[0] + '<link rel="stylesheet" href="css/pec-guia-2008.css">'); }],
  ['el guion propio guarda Afianza en la llave de D13', /la monta con su llave/, a => { a.propio = cambia(a.propio, "'afianza_pec_v1'", "'afianza_d13_v1'"); }],
  ['el guion propio monta los datos de D13', /la monta con su llave/, a => { a.propio = cambia(a.propio, 'MetasAfianza.montarSeccion(el,window.AFIANZA_PEC,window.AFIANZA_PEC_META,{', 'MetasAfianza.montarSeccion(el,window.AFIANZA_D13,window.AFIANZA_D13_META,{'); }],
  ['el guion propio da cinco puntos por actividad', /la monta con su llave/, a => { a.propio = cambia(a.propio, 'const DD_PUNTOS_AFIANZA=2;', 'const DD_PUNTOS_AFIANZA=5;'); }],
  ['el guion propio deja de decir que la sección no cargó', /la monta con su llave/, a => { a.propio = cambia(a.propio, 'Esta sección no cargó.', 'Algo falló.'); }],
  ['el panel del 100 % deja de sumar Afianza', /la monta con su llave/, a => { a.propio = cambia(a.propio, 'MetasAfianza.resumenPorTema(window.AFIANZA_PEC,DD_LLAVE_AFIANZA)', 'null'); }],
  ['falta un dibujo que piden los datos', /la carpeta img\/ trae los 16 dibujos/, a => { delete a.svg['pec-a-mision.svg']; }],
  ['sobra un dibujo que nadie pide', /la carpeta img\/ trae los 16 dibujos/, a => { a.svg['pec-otro.svg'] = a.svg['pec-a-mision.svg']; }],
  ['en img/ se cuela una foto', /la carpeta img\/ trae los 16 dibujos/, a => { a.otrosEnImg.push('foto.png'); }],
  ['un dibujo trae una imagen de fuera', /la carpeta img\/ trae los 16 dibujos/, a => { a.svg['pec-plenaria.svg'] = cambia(a.svg['pec-plenaria.svg'], '</svg>', '<image href="https://example.com/x.png"/></svg>'); }],
  ['el retrato de Marta deja de ser el de D01', /la carpeta img\/ trae los 16 dibujos/, a => { a.svg['pec-marta.svg'] = cambia(a.svg['pec-marta.svg'], '</svg>', '<circle cx="4" cy="4" r="2"/></svg>'); }],
  ['los datos de Afianza no se dejan leer', /pasó por las reglas de texto de la misión/, a => { a.afianza = 'window.AFIANZA_PEC = [;'; }],
  ['los datos de Afianza se cuelgan con el nombre de D13', /pasó por las reglas de texto de la misión/, a => { a.afianza = a.afianza.split('window.AFIANZA_PEC').join('window.AFIANZA_D13'); }],
  /* 15 · las reglas de texto de la misión, sobre lo que se lee en Afianza */
  ['Afianza cita un paso que la guía no tiene', /ni «Afianza lo aprendido»: cada cita suya/, diceAfianza('Así lo dice. (Guía del PEC (2008), Paso 8)')],
  ['Afianza cita una parte que la guía no tiene', /ni «Afianza lo aprendido»: cada cita suya/, diceAfianza('Así lo dice. (Guía del PEC (2008), Capítulo 2)')],
  ['una cita de Afianza lleva su página', /ni «Afianza lo aprendido»: cada cita suya/, a => { a.afianza = cambia(a.afianza, CITA_AFIANZA, '(Guía del PEC (2008), Paso 4, págs. 27 a 29)'); }],
  ['una cita de Afianza escribe el paso en minúscula', /ni «Afianza lo aprendido»: cada cita suya/, a => { a.afianza = cambia(a.afianza, CITA_AFIANZA, '(Guía del PEC (2008), paso 4)'); }],
  ['todas las citas de Afianza escriben el paso en minúscula', /ni «Afianza lo aprendido»: cada cita suya/, a => { a.afianza = a.afianza.split('Guía del PEC (2008), Paso ').join('Guía del PEC (2008), paso '); }],
  ['la segunda parte de una cita de Afianza va en minúscula', /ni «Afianza lo aprendido»: cada cita suya/, diceAfianza('Así lo dice. (Guía del PEC (2008), Paso 2; paso 3)')],
  ['Afianza nombra la guía sin su año ni su parte', /ni «Afianza lo aprendido»: cada cita suya/, diceAfianza('Así lo dice. (Guía del PEC, Paso 4)')],
  ['Afianza nombra una página suelta', /ni «Afianza lo aprendido»: cada cita suya/, diceAfianza('Lo trae en la pág. 27.')],
  ['Afianza nombra de pasada un paso que no existe', /ni «Afianza lo aprendido»: cada cita suya/, diceAfianza('Después viene el paso 9.')],
  ['un dibujo de Afianza cita una página', /ni «Afianza lo aprendido»: cada cita suya/, diceDibujo('Paso 4, pág. 27')],
  ['un dibujo de Afianza cita un paso que no existe', /ni «Afianza lo aprendido»: cada cita suya/, diceDibujo('Guía del PEC (2008), Paso 8')],
  ['a Afianza se le caen las citas', /ni «Afianza lo aprendido»: cada cita suya/, a => { a.afianza = a.afianza.split('Guía del PEC (2008), Paso 7').join('la guía'); }],
  ['Afianza nombra el archivo de la guía', /enlazan la guía ni nombran su archivo/, diceAfianza('Está en guia-metodologica-pec-2008.pdf.')],
  ['un dibujo de Afianza enlaza un PDF', /ni los dibujos de «Afianza lo aprendido»/, a => { a.svg['pec-plenaria.svg'] = cambia(a.svg['pec-plenaria.svg'], '</svg>', '<a href="guia.pdf"><text x="10" y="10">La guía</text></a></svg>'); }],
  ['Afianza cita el Reglamento General', /no se cita ningún artículo/, diceAfianza('Así lo manda el Reglamento General de la Ley Fundamental de Educación.')],
  ['Afianza cita un artículo', /no se cita ningún artículo/, diceAfianza('Así lo manda el art. 12.')],
  ['un dibujo de Afianza nombra un acuerdo de 2014', /no se cita ningún artículo/, diceDibujo('Acuerdo 1358-SE-2014')],
  ['Afianza enseña 2015 como meta vigente', /2015 se enseña como el ejemplo/, diceAfianza('Hay que saber que el país tiene que cumplir sus grandes metas de cobertura y de rendimiento en el año 2015, y que cada centro educativo responde por ellas ante su comunidad y ante las autoridades del sector, sin excusa ni prórroga alguna.')],
  ['Afianza trae un año del cronograma sin decir de cuándo es', /2003 a 2007/, diceAfianza('Según lo acordado por toda la comunidad educativa reunida en la plenaria general del centro, la comisión entrega el informe completo en marzo de 2005, y la Dirección lo presenta después ante las autoridades del distrito y del departamento para su revisión.')],
  ['Afianza anuncia algo para 2027', /2027 solo aparece/, diceAfianza('El examen de 2027 trae veinte preguntas de esta guía, repartidas entre los siete pasos, y cada una vale cinco puntos de la nota final de quien se presenta a la prueba escrita del proceso de selección.')],
  ['Afianza nombra un centro real', /ningún centro real/, diceAfianza('Marta visitó el CEB John Arnold Cook.')],
  ['un dibujo de Afianza nombra un centro real', /ningún centro real/, diceDibujo('CEB Arnold Cook')],
  ['se cuela un guion largo en Afianza', /ni un guion largo/, diceAfianza('La comunidad construye — entre todos — el proyecto.')],
  ['se cuela un guion largo en un dibujo', /ni un guion largo/, diceDibujo('Paso 4 – plenaria')],
  ['Afianza le habla de tú', /se le habla de usted/, diceAfianza('Si tienes dudas, revisa tu plan.')],
  ['Afianza lleva una marca de grado', /marca de grado/, diceAfianza('Actividad para 9.º grado.')]
];

/* ── a correr ────────────────────────────────────────────────── */
const real = deVerdad();
const filas = revisa(real);
let fallos = 0;
console.log('\n════════ DIRECTIVA DOCENTE · CÓMO SE ELABORA EL PEC, SEGÚN LA GUÍA METODOLÓGICA DE 2008 ════════');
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
console.log('\n✅ TODO EN VERDE: la misión es solo del maestro, cada dato lleva su paso de la guía de 2008, sin página fuera de Recursos, la guía se cita y no se reparte, las fechas son del ejemplo, el centro es inventado, el diagnóstico, el laboratorio y el panel del 100 % cumplen lo pedido, y «Afianza lo aprendido» está en su sitio, con un solo sello y con las mismas reglas de texto.\n');
