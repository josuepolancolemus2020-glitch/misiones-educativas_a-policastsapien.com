#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Directiva Docente D13 «Currículo Nacional Básico y
   estructura del sistema»: lo que es solo suyo
   ------------------------------------------------------------
   Lo que toda misión cumple ya lo miran otras sondas, y a esta la
   cubren como a las demás: el examen sin pistas y la práctica de la
   ficha sin pistas (verifica-examen-sin-pistas), las 50 formas
   (verifica-conceptual-banco-grande), que la práctica no copie el
   examen (verifica-ficha-no-copia-examen) y el candado de las páginas
   del maestro (verifica-solo-docente).

   Aquí va lo que esas no pueden saber, porque es de esta misión:

   1. ⚠️ NO ES DEL ALUMNO. Es la octava misión del Concurso de
      Directiva Docente y solo la ve el maestro registrado: vive en el
      área «directiva» de las Misiones del maestro, después de D04,
      lleva el candado y NO está en el catálogo del alumno, ni en
      ninguna ruta, ni en ninguna página que el alumno abra.
   2. ⚠️ UN DOCUMENTO, Y CADA DATO CON SU DOCUMENTO Y SU APARTADO.
      El Currículo Nacional Básico completo, «Año 2003»
      (`_dev/dcnb-pdf/cnb-2003-completo.pdf`, 69 hojas). Fuera de
      Recursos la cita no lleva página: «CNB, 2.5, inciso d)». En las
      listas de Recursos sí, y ahí la hoja es el número impreso más
      uno y la página es la de ESE apartado (la tabla `TABLA`, que se
      copió al leer cada página en su imagen). Un apartado que no está
      en la tabla no se leyó: no se cita. La Versión Sintetizada solo
      se cita para decir en qué cambia, y la Ley Fundamental de
      Educación, solo su artículo 90, numeral 1).
   3. ⚠️ AL PIE DE LA LETRA. Los cuatro fines, los once objetivos, los
      doce principios, las seis políticas, los nueve rasgos del perfil
      docente y las catorce utilidades van completos y en su orden.
      Toda cita entre comillas que empieza como un texto del impreso
      sigue como el impreso. «Vygoysky», «Jackes Dellors», «Pre
      Básica», «y/o modalidades» y «en base a» se copian y se avisan.
   4. ⚠️ EL AVISO DE LA LEY DEROGADA. El CNB llama «vigente» a la Ley
      Orgánica de Educación. Nadie lo repite sin decir que la Ley
      Fundamental de Educación la derogó (artículo 90, numeral 1).
   5. ⚠️ LAS CUENTAS SON LAS DEL CNB COMPLETO: nueve fundamentos,
      cuatro pilares, cuatro fines, ONCE objetivos, doce principios
      definidos, seis políticas, tres ámbitos, cuatro elementos, tres
      ejes y catorce utilidades. Los «cuatro objetivos» son de la
      Versión Sintetizada, y se dice.
   6. ⚠️ NO SE HACE LA MISIÓN DE OTRO. No se desarrollan las teorías
      del aprendizaje, ni la Constitución, ni la lista del apartado
      9.1 (el Proyecto Educativo de Centro), ni los niveles según la
      Ley. El CNB escribe «La Dirección del centro educativo», no «el
      director».
   7. LA LECTURA PREVIA: la primera tarjeta que enseña manda a «CNB,
      DCNB y programación» y a «Leer una expectativa de logro».
   8. EL CENTRO DEL CASO ES INVENTADO Y SE DICE.
   9. EL DIAGNÓSTICO DE ENTRADA: cuarenta preguntas mixtas, diez por
      tema, que no son las del examen, con la correcta repartida.
  10. EL LABORATORIO: una situación, una pregunta de usted («¿Qué hace
      usted?» o «¿Qué responde usted?»), una sola decisión correcta, la
      razón de cada opción y el apartado que la sostiene.
  11. AL CALIFICAR SE DICE QUÉ FALTA PARA EL 100 %: cada pregunta del
      examen lleva su tema, su cita y dónde se estudia, y ese sitio
      existe en la sección Aprende.
  12. LAS SECCIONES Y RECURSOS: las pestañas, los detalles del impreso
      y las fuentes pendientes (el acuerdo que aprobó el CNB, si hay
      un CNB posterior, la Constitución y los documentos de Media).
  13. SE HABLA DE USTED Y SIN GUIONES LARGOS, y ni la pantalla ni la
      hoja llevan una marca de grado.
  14. LA FICHA es del maestro: candado, QR, su fuente y las mismas
      reglas de cita y de letra que la pantalla.
  15. EL SELLO de los guiones de la misión es uno solo: el motor, el
      contenido, el guion propio y todo lo de «Afianza lo aprendido».
  16. ⚠️ «AFIANZA LO APRENDIDO» ES DE LA MISIÓN Y CUMPLE SUS REGLAS. La
      sección va entre Evaluación y Recursos, su pestaña entre
      Evaluación y Constancia, y la misión cuenta quince secciones. Lo
      que se lee en sus 16 actividades y en sus dibujos pasa por las
      mismas reglas de texto de arriba (la 2 a la 6, la 8 y la 13),
      como una fuente más al lado de la pantalla, los datos y el
      guion: ni un apartado que no se leyó, ni un inciso que no
      existe, ni una página, ni una letra «arreglada», ni la Ley
      Orgánica dada por vigente, ni «cuatro objetivos» sin decir que
      son los de la Versión Sintetizada, ni una teoría del aprendizaje,
      ni «el director» fuera de comillas, ni otro centro con nombre.
      Lo que el motor de la sección exige (las 16 piezas, los porqués,
      la tolerancia, los dibujos) lo mira verifica-afianza, con D13 en
      su tabla.

   Al final se ensaya: se rompe cada regla a propósito sobre una copia
   en memoria y se comprueba que sale roja. Una sonda que no se pone
   roja cuando debe no vigila nada.

   Uso: node _dev/verifica-directiva-d13.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const SLUG = 'directiva-d13-cnb';
const CARPETA = 'misiones/' + SLUG;
const PAGINA = CARPETA + '/d13-cnb.html';
const PROPIO = CARPETA + '/js/d13-cnb-propio.js';
const HOJA_CSS = CARPETA + '/css/d13-cnb.css';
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
const LEEME = '_dev/dcnb-pdf/README.md';
const CATALOGO_MAESTRO = 'js/tools/formacion-docente.js';
const TITULO = 'Currículo Nacional Básico y estructura del sistema';
const TITULO_AREA = 'D13 · ' + TITULO;

/* Las tres fuentes: la que se estudia y los dos apoyos. */
const PDFS = {
  'CNB completo': '_dev/dcnb-pdf/cnb-2003-completo.pdf',
  'Versión Sintetizada': '_dev/dcnb-pdf/cnb-sintetizado.pdf',
  'Ley Fundamental de Educación': '_dev/leyes/ley-fundamental-educacion-decreto-262-2011.pdf'
};

/* ── Qué página IMPRESA tiene cada apartado del CNB completo ──────
   Se copió al leer cada página en su imagen (pdftoppm), no del texto
   extraído. El apartado que empieza en una página y termina en otra
   lleva las dos. Lo que no está aquí no se verificó, y por eso citarlo
   es un fallo: primero se lee la página, después se añade a la tabla y
   solo entonces se usa. La hoja del PDF no va en la tabla porque no
   hace falta: es siempre el número impreso más uno, y eso se comprueba
   en cada cita. «cap. 3» es el capítulo entero (de la entrada, en la
   23, al final del 3.4.3, en la 28).
   El capítulo 9 también se nombra por su título, «Sistemas de Apoyo a la
   Ejecución Curricular» (índice y hoja del capítulo, en la 63): las
   preguntas lo citan así porque «cap. 9» le dice a quien responde que el
   CNB tiene al menos nueve capítulos, y eso es la respuesta de
   `cp-nueve-capitulos` (decisión de Josué, diciembre de 2026). Solo ese
   título, con sus mayúsculas: no cualquier texto después de «CNB, ». */
const TITULO_CAP_9 = 'Sistemas de Apoyo a la Ejecución Curricular';
const R = (a, b) => [a, b === undefined ? a : b];
const TABLA = {
  '2.1': R(13), '2.2': R(13, 15), '2.3': R(16), '2.4': R(16), '2.5': R(16, 17),
  '2.6': R(18, 19), '2.6.1': R(18), '2.6.2': R(18), '2.6.3': R(18), '2.6.4': R(18), '2.6.5': R(18), '2.6.6': R(19),
  '2.7': R(19), '2.8': R(20), '2.9': R(20), '2.9.1': R(20), '2.9.2': R(20), '2.9.3': R(20),
  '2.10': R(21), '2.11': R(21, 22), '2.11.1': R(21), '2.11.2': R(21, 22), '2.11.3': R(22),
  'cap. 3': R(23, 28), '3.1': R(23, 25), '3.1.1': R(23, 24), '3.1.2': R(24, 25), '3.1.3': R(25), '3.1.4': R(25),
  '3.2': R(26), '3.3': R(26, 27), '3.3.1': R(26), '3.3.2': R(26, 27), '3.3.3': R(27),
  '3.4': R(27, 28), '3.4.1': R(27, 28), '3.4.2': R(28), '3.4.3': R(28),
  '5.1': R(34), '5.6.1': R(37), '6.6': R(48), 'cap. 9': R(63), [TITULO_CAP_9]: R(63), '9.1': R(63)
};
/* Parte «2.8 a 2.11» o «2.1 y 2.2» en sus apartados. El título del
   capítulo 9 lleva « a » dentro y no se parte. */
const partirAps = s => (String(s) === TITULO_CAP_9 ? [TITULO_CAP_9] : String(s).split(/ (?:a|y) /));
/* Los incisos con letra de los apartados que los usan, cada uno con su
   página: el a) del 2.2 empieza en la 13 y termina en la 14; el d), en la
   14 y la 15. Las utilidades del 3.4.1 se parten: de la a. a la i. en la 27
   y de la j. a la n. en la 28. */
const porLetras = (letras, r) => Object.fromEntries([...letras].map(l => [l, r]));
const INCISOS = {
  '2.2': Object.assign({ a: R(13, 14), b: R(14), c: R(14), d: R(14, 15) }, porLetras('efghi', R(15))),
  '2.4': porLetras('abcdefghijk', R(16)),
  '2.5': porLetras('abcdefghijkl', R(17)),
  '2.8': porLetras('abcdefghi', R(20)),
  '3.4.1': Object.assign(porLetras('abcdefghi', R(27)), porLetras('jklmn', R(28)))
};
/* La Versión Sintetizada: en ella el número impreso y la hoja coinciden. */
const SINT = { 2: R(4), 3: R(4, 5), 4: R(5), 5: R(6), 7: R(7, 8), 8: R(8, 9) };
/* Las tres citas que no llevan página impresa. */
const HOJA_PORTADA = 2, HOJA_REFERENCIAS = 68, HOJA_ART_90 = 15;
const PAGINAS_USADAS = [...new Set([].concat(...Object.values(TABLA).map(([a, b]) => { const o = []; for (let p = a; p <= b; p++) o.push(p); return o; })))];
/* De qué tema es cada apartado: la pregunta cita uno del suyo. */
const TEMA_DE = {
  nat: /^(?:2\.1|2\.2)$/, rumbo: /^2\.[3-6](?:\.\d)?$/, concr: new RegExp('^(?:2\\.(?:8|9|10|11)(?:\\.\\d)?|cap\\. 9|' + TITULO_CAP_9 + '|9\\.1)$'),
  estr: /^(?:cap\. 3|3\.\d(?:\.\d)?|5\.1|5\.6\.1|6\.6)$/
};

/* ── Lo que el impreso dice, copiado de la imagen de cada página ── */
const DEFINICION = 'El Currículo Nacional Básico (CNB) es el instrumento normativo que establece las capacidades, competencias, conceptos, destrezas, habilidades y actitudes que debe lograr todo sujeto del Sistema Educativo Nacional en los niveles, ciclos y/o modalidades que rectora la Secretaría de Educación.';
const FUNDAMENTO_LEGAL = 'Los fundamentos legales del Currículo Nacional Básico están determinados por las normativas legales vigentes, establecidas en la Constitución de la República, Ley Orgánica de Educación, reglamentos educativos, y otras leyes nacionales e internacionales.';
const ART_90 = 'ARTÍCULO 90.- Quedan derogadas las siguientes Leyes y disposiciones: 1) La Ley Orgánica de Educación contenida en el Decreto No.79 del Congreso Nacional de fecha 14 de Noviembre de 1966 y sus reformas; con excepción de los Capítulos XIII “De las Bibliotecas”, XIV “De los Archivos Nacionales” y XV “De los Monumentos Arqueológicos e Históricos”, del Título VI “ Del Régimen Educativo” y el Artículo 150 de la misma Ley';
const PSICOLOGICO = 'Fundamentado en planteamientos de Piaget, Bruner y Vygoysky y a partir del concepto de andamiaje de los aprendizajes en la construcción del conocimiento- una experiencia educativa basada en el desarrollo evolutivo, de donde emerge la concepción de protagonismo y aprendizaje significativo de quien aprende.';
const PILARES = 'en -los cuatro pilares de la educación propuestos por la comisión presidida por Jackes Dellors y plasmados en el documento La educación encierra un tesoro-';
const FUNDAMENTOS = ['Legales', 'Filosóficos', 'Antropológicos', 'Psicológicos', 'Pedagógicos', 'Epistemológicos', 'Tecnológicos', 'Sociológicos', 'Ecológicos'];
const FINES = [
  'Formar de manera integral al hondureño y a la hondureña, para que pueda realizar -por decisión propia- su proyecto de vida y contribuir a la formulación de un proyecto de país, que permita la superación de las condiciones socioeconómicas y culturales, personales, regionales y nacionales.',
  'Contribuir al fortalecimiento de la democracia, al desarrollo sostenible del país y al mejoramiento de la calidad de vida de la población.',
  'Fomentar una cultura de responsabilidad, tolerancia, solidaridad, justicia, libertad y equidad social y de género en torno a la comprensión de la diversidad de la cultura humana, y el respeto por la convivencia pacífica de y entre los pueblos.',
  'Fomentar, enaltecer y conservar los valores de la hondureñidad.'
];
const OBJETIVOS = [
  'Potenciar la formación integral de la población mediante el desarrollo de un currículo que -considerando conceptos, procedimientos y actitudes impulse la formación en el campo de la ciencia, la tecnología, los valores y el desarrollo humano.',
  'Propiciar la integración y la articulación del Sistema Educativo Nacional.',
  'Estimular la innovación de las prácticas pedagógicas de la escuela y del aula propiciando las acciones que favorezcan la construcción de aprendizajes significativos y relevantes.',
  'Promover la equidad de género en todos los niveles educativos como factor clave del desarrollo humano.',
  'Propiciar la aplicación de estrategias innovadoras para el desarrollo y formación profesional del personal docente de las diferentes modalidades educativas.',
  'Fortalecer y estimular la participación de las y los diferentes actores educativos y miembros de la comunidad en los procesos educativos.',
  'Optimizar la utilización de los recursos institucionales y comunitarios para apoyar el quehacer educativo.',
  'Atender en forma adecuada la equidad social y de género y la eficacia para que la población adquiera un nivel educativo que le garantice, en igualdad de oportunidades, el desarrollo de sus potencialidades y habilidades.',
  'Fortalecer y preservar una cultura de paz que garantice la seguridad ciudadana mediante el fomento al respeto de los derechos humanos y ciudadanos.',
  'Contribuir al desarrollo de un proceso de administración y gestión educativa descentralizada y eficiente.',
  'Promover el desarrollo de estrategias que fortalezcan los mecanismos institucionales de atención a la diversidad cultural.'
];
const PRINCIPIOS = ['Calidad', 'Equidad', 'Identidad', 'Autonomía', 'Unidad', 'Participación', 'Universalidad', 'Integralidad', 'Interdisciplinariedad', 'Flexibilidad', 'Relevancia', 'Inclusividad'];
const POLITICAS = ['Correlación intersectorial', 'Atención a la diversidad', 'Equidad de Género', 'Reducción de la pobreza', 'Desarrollo profesional docente', 'Altos niveles de desempeño'];
const PERFIL = [
  'Posee autoridad y dominio de su área de conocimiento y la didáctica de la misma.',
  'Posee una gran disponibilidad para la formación continua, y para la actualización de conocimientos, desarrollo de habilidades, destrezas y actitudes.',
  'Posee un espíritu de innovación e investigación, de familiaridad con la tecnología moderna, particularmente con la informática.',
  'Induce al alumnado a experimentar el gusto por aprender y disfrutar del conocimiento.',
  'Ejerce influencia positiva responsable y equitativamente con las y los estudiantes y comunidad educativa mediante la facilitación de los diversos procesos educativos.',
  'Posee un claro sentido ético en el ejercicio profesional y en su vida personal.',
  'Cumple responsablemente con sus deberes y es consciente en el reclamo de sus derechos.',
  'Posee autoestima saludable y un alto grado de profesionalismo, que le permita amar su profesión y ejercer la docencia con dignidad, orgullo y patriotismo.',
  'Tiene una actitud crítica y propositiva ante la realidad económica, política, social y cultural del país.'
];
const AMBITO_NACIONAL = 'porque aplica los elementos establecidos en el marco general del CNB en base a las normativas y regulaciones generales del Sistema Educativo Nacional';
const PASOS_LOCAL = [
  'Análisis de la institución educativa; para ubicarla en el contexto sociocultural.',
  'Análisis del contexto sociocultural a través del diagnóstico socioeconómico y cultural de la comunidad.',
  'Determinación de las necesidades, intereses y expectativas del alumnado y de la comunidad; para sustentar en ello el planteamiento de objetivos, selección de contenidos, definición de actividades, etc.',
  'Análisis de los documentos curriculares oficiales mediante el estudio de los fines y objetivos de la educación, el perfil del alumnado y de los programas de estudio para adecuarlos a las características de la comunidad y del alumnado.',
  'Tratamiento metodológico de la información obtenida para incorporarla en el nuevo diseño curricular y el planeamiento didáctico.'
];
const ETAPAS = [
  'Exploración inicial de la comunidad.',
  'Elaboración de un croquis comunal o mapa y de un informe sobre lo observado.',
  'Sesiones de retroalimentación para analizar la información obtenida.',
  'Determinación, jerarquización y tratamiento de necesidades y expectativas de la institución y/o comunidad.',
  'Elaboración de la estrategia educativa y seguimiento.'
];
const ELEMENTOS = 'En la estructuración del Currículo Nacional Básico se han considerado cuatro elementos importantes: los niveles educativos, las áreas curriculares, los ejes transversales y los estándares educativos.';
const OBLIGATORIEDAD = 'La obligatoriedad del CNB comprende desde el último año del II Ciclo de Educación Pre Básica y los 3 ciclos (9 años) de Educación Básica.';
const EJES_NO_SON_AREAS = 'Los ejes transversales representan los elementos actitudinales que orientan los aprendizajes; no son áreas curriculares propiamente dichas.';
const EJES = ['Identidad', 'Trabajo', 'Democracia participativa'];
const UTILIDADES = [
  'Orientan las políticas educativas.',
  'Permiten fortalecer y revisar los proyectos de reforma curricular.',
  'Apoyan una educación con igualdad y calidad para toda la niñez y juventud del país.',
  'Sirven para comunicar a los distintos grupos de interés lo que las y los estudiantes deben saber y saber hacer.',
  'Certifican la calidad educativa en determinadas áreas y niveles.',
  'Determinan qué será enseñado por el personal docente y aprendido por el alumnado.',
  'Miden y valoran el desempeño de las y los alumnos.',
  'Permiten coordinar todos los elementos del sistema educativo.',
  'Ofrecen al personal docente un marco de referencia en su labor educativa.',
  'Orientan la planificación unificada de las y los docentes.',
  'Permiten identificar el apoyo que se requiere de los padres y madres de familia y de la comunidad para el aprendizaje de las y los alumnos.',
  'Orientan la formación inicial de los y las docentes.',
  'Orientan la capacidad permanente de docentes en servicio.',
  'Propician prácticas de rendición de cuentas; o, en su defecto, la deducción de responsabilidades por resultados. Además, permiten institucionalizar el incentivo.'
];
const RENDICION = 'La rendición de cuentas implica establecer objetivos y hacer responsable de los resultados a quienes corresponde: alumnos/as, padres y madres de familia, docentes, directores/as de los centros educativos y funcionarios/as del nivel central.';
const INSTITUCIONES = 'Las instituciones pueden usar los estándares para guiar su visión, para determinar metas de trabajo anuales y para evaluar el impacto de su labor y la de sus alumnos y alumnas en la comunidad.';
/* El capítulo 9: quién hace qué. */
const CAP_9 = [
  ['El nivel central de la Secretaría de Educación', 'es el responsable de establecer la normativa y orientación nacional'],
  ['La Dirección Departamental de Educación', 'adecuará la normativa nacional y dirigirá su aplicación en su departamento, bajo la asesoría de la Dirección General de Currículo de la Secretaría de Educación'],
  ['La Dirección Distrital', 'capacitará, operará la información y orientará la supervisión de la gestión curricular; es un organismo participativo que asesora y apoya la gestión'],
  ['El Centro Educativo', 'pone en práctica los lineamientos nacionales, departamentales y distritales'],
  ['La Dirección del centro educativo', 'tiene la responsabilidad directa de la gestión educativa, del liderazgo académico y del cumplimiento escolar'],
  ['El equipo directivo y docente del Centro', 'tiene la responsabilidad de estructurar, desarrollar, gestionar, monitorear y controlar los diversos componentes del PEC, de acuerdo a su propio contexto']
];
/* Todo lo que se copió del impreso, junto. Una cita entre comillas que
   empieza como uno de estos textos tiene que seguir como él. */
const IMPRESO = [DEFINICION, FUNDAMENTO_LEGAL, ART_90, PSICOLOGICO, PILARES, AMBITO_NACIONAL, ELEMENTOS, OBLIGATORIEDAD, EJES_NO_SON_AREAS, RENDICION, INSTITUCIONES]
  .concat(FINES, OBJETIVOS, PERFIL, PASOS_LOCAL, ETAPAS, UTILIDADES, CAP_9.map(x => x[1]), [
    'El CNB se operativiza a través de los siguientes instrumentos:',
    'La concreción curricular en los ámbitos mencionados se logra a través de la adecuación curricular',
    'El proceso de adecuación curricular debe realizarse con diferentes grados de participación de las y los alumnos y de los miembros de la comunidad; las y los docentes son actores claves en el proceso.',
    'El abordaje de los ejes transversales en cada una de las áreas curriculares se concretiza en el nivel más desconcentrado, es decir, en el aula, en el momento del aprendizaje',
    'En educación los estándares son declaraciones claras, exigentes y consistentes sobre lo que se espera que aprendan las y los alumnos de un sistema educativo. Un estándar es tanto una meta como una medida de progreso hacia esa meta.',
    'Las áreas curriculares son un campo más amplio que la asignatura.',
    'Involucra otros servicios del Estado para el fortalecimiento y desarrollo de la educación; en particular los siguientes sectores: a) Salud: (higiene escolar, controles periódicos de la salud, alimentación escolar; salud, sexual y reproductiva y seguro de salud para escolares)',
    /* Las cinco etapas, cuando se citan de corrido. */
    ETAPAS.join(' ')
  ]);
const CENTRO = 'Loma de Tiza';

const TEMAS = ['nat', 'rumbo', 'concr', 'estr'];
const BANCOS_VIEJOS = ['evalTFBank', 'evalMCBank', 'evalCPBank', 'evalPRBank'];
const BANCOS_NUEVOS = BANCOS_VIEJOS.map(b => b + 'Nuevo');
/* Los seis bancos de la prueba de Pensamiento Crítico que pidió el encargo. */
const BANCOS_CRITICOS = { caso: 'critCaseBank', error: 'critErrorBank', 'decisión': 'critDecisionBank', 'comparación': 'critCompareBank', causa: 'critCauseBank', efecto: 'critEffectBank' };
const SECCIONES = ['s-aprende', 's-estructura', 's-diagnostico', 's-lab', 's-flash', 's-quiz', 's-clasifica', 's-identifica', 's-completa', 's-widgets', 's-reto', 's-sopa', 's-tareas', 's-evaluacion', 's-afianza', 's-recursos'];
/* Las tarjetas de Aprende que no enseñan un dato del texto. */
const TARJETAS_SIN_CITA = /Y eso en qué apartado del CNB está|Antes de empezar: dos misiones|Cómo se prepara este tema|Lo que el CNB completo no dice/;
/* La teoría de la ficha termina donde empieza su práctica. */
const CORTE_PRACTICA = /\d+\. Póngase a prueba/;

/* Las páginas y los datos que abre el alumno o la familia: en ninguno
   puede asomar esta misión. Además se miran todos los `js/data/*.js`. */
const PUBLICOS = ['index.html', 'mision.html', 'evaluaciones.html', 'registro.html', 'consulta-nube.html', 'padres.html', 'salida.html', 'buzon.html', 'fichas/index.html', 'sw.js'];
const SU_NOMBRE = /d13-cnb|directiva-d13|directiva_d13/;

/* «director», fuera de unas comillas y fuera del título de la misión D09.
   Las Direcciones Departamental y Distrital no cuentan: a esas sí las
   nombra el CNB. */
const DIRECTOR = /(?<![\p{L}])director(?:a|es|as)?(?![\p{L}])/iu;
const OTRAS_DIRECCIONES = /Direc(?:tor|tora|tores|ción|ciones) (?:Departamental|Municipal|Distrital|General)(?:es)?/gu;
const TITULO_D09 = 'Funciones y competencias del director; documentación y archivo escolar';
/* La sigla de una plataforma o de un manual: esta misión no los usa. */
const SIGLA_AJENA = /(?<![\p{L}])(?:SACE|SIEE|USINIEH|SIPLIE)(?![\p{L}])/;
/* Los acuerdos y decretos de las otras misiones del concurso. El «Decreto
   No.79» de la Ley Orgánica sí está: lo trae el artículo 90. */
const OTRO_ACUERDO = /\d{4}-SE-\d{2,4}|(?<![\d-])(?:262-2011|136-97|0158|0760)(?![\d-])/;
/* Las letras que alguien podría «arreglar» sin querer dentro de una cita. */
const ERRATA_ARREGLADA = /Bruner y Vygotsky|Bruner y Vigotsky|presidida por Jacques Delors|CNB con base en las normativas|niveles, ciclos y modalidades que rectora|niveles, ciclos o modalidades|II Ciclo de Educación Prebásica y los 3 ciclos|para que puedan realizar -por decisión propia|Fomentar una cultural de responsabilidad[^»]*pueblos/;
/* Teorías del aprendizaje: son de otra misión. Aquí no se desarrollan. */
const TEORIA_AJENA = /(?<![\p{L}])(?:zona de desarrollo próximo|conductis\p{L}+|constructivis\p{L}+|cognitivis\p{L}+|aprendizaje por descubrimiento|Ausubel|Skinner|Gagné|Bandura|estadios? (?:del desarrollo|de Piaget)|etapa sensoriomotora|operaciones (?:concretas|formales))(?![\p{L}])/iu;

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

/* Negar: «no», «ni», «sin», «tampoco», «ningún». */
const NIEGA = /(?<![\p{L}])(?:no|ni|sin|tampoco|ningun[oa]s?|ningún)(?![\p{L}])/iu;
const NIEGA_O_PREGUNTA = new RegExp(NIEGA.source + '|\\?', 'iu');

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
   el punto de «Artículo 90.» con que una ley abre cada artículo. */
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
    return { acts: Array.isArray(caja.window.AFIANZA_D13) ? caja.window.AFIANZA_D13 : [], meta: caja.window.AFIANZA_D13_META || {} };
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
   cita. «Once» es la respuesta a «¿cuántos objetivos tiene el CNB
   completo?», y suelta no dice de qué habla; junto a su pregunta, sí. */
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


/* ── Las citas ───────────────────────────────────────────────────
   Fuera de Recursos, una cita del CNB completo dice el documento y el
   apartado, SIN número de página: «CNB, 2.5, inciso d)». La página cambia
   entre la edición impresa y la digital (decisión de Josué, diciembre de
   2026). Varias del mismo documento se juntan: «CNB, 3.1 y 3.1.1», «CNB,
   2.2, incisos d) y e), y referencias bibliográficas». Se comprueba que el
   apartado sea de los que se leyeron en la imagen (`TABLA`) y el inciso,
   de ese apartado. Las de la Versión Sintetizada dicen «Versión
   Sintetizada, apartado 5».
   Las listas de la pestaña Recursos sí llevan la página impresa y la hoja:
   «CNB, 2.5, inciso d), pág. 17 impresa, hoja 18 del PDF». En ellas, y en
   cualquier página que se cuele, se comprueba como antes:
   · la hoja es el número impreso más uno, y «pág.» y «hoja» van en
     singular o en plural según cuántas sean;
   · el apartado es de los que se leyeron en la imagen (`TABLA`), el
     inciso es de ese apartado, y la página es la de ese apartado o la
     de ese inciso;
   · sin apartado delante, la página es una de las que la misión usa. */
const AP = '(?:cap\\. \\d|\\d\\.\\d{1,2}(?:\\.\\d)?|' + TITULO_CAP_9 + ')';
const LOC = AP + '(?: (?:a|y) ' + AP + ')?';
const INC = '(?:, incisos? [a-n][).](?: y [a-n][).])?)?';
const PAGS = '(págs?)\\. (\\d{1,2})(?: (y|a) (\\d{1,2}))? (impresas?), (hojas?) (\\d{1,2})(?: (y|a) (\\d{1,2}))?';
const RE_CITA = new RegExp('(?:(' + LOC + ')(?: del documento completo)?(' + INC + '), )?' + PAGS, 'g');
const RE_SINT = /(?:Versión Sintetizada, )?[Aa]partado (\d)(?: de la versión sintetizada)?, (págs?)\. (\d{1,2})(?: y (\d{1,2}))?(?! impresa| a \d|\d)/g;
const RE_FIJA = /(portada interior|referencias bibliográficas|art\. 90, numeral 1\)), hoja (\d+)/g;
const RE_PAG = /(?<![\p{L}])págs?\. \d/gu;
const FIJAS = { 'portada interior': HOJA_PORTADA, 'referencias bibliográficas': HOJA_REFERENCIAS, 'art. 90, numeral 1)': HOJA_ART_90 };

/* Una cita ya partida por `RE_CITA` (o por `UNA_CNB`, que tiene los mismos
   grupos): ¿está mal? Devuelve por qué, o ''. */
function citaMal(m) {
  const p1 = +m[4], p2 = m[6] ? +m[6] : null, h1 = +m[9], h2 = m[11] ? +m[11] : null;
  if ((m[3] === 'pág') !== (p2 === null) || (m[7] === 'impresa') !== (p2 === null)) return '«pág. … impresa» es para una página y «págs. … impresas» para varias';
  if ((m[8] === 'hoja') !== (h2 === null)) return '«hoja» es para una y «hojas» para varias';
  if ((p2 === null) !== (h2 === null) || (m[5] || '') !== (m[10] || '')) return 'las páginas y las hojas no van parejas';
  if (p2 !== null && p2 <= p1) return 'las páginas no van en orden';
  if (h1 !== p1 + 1 || (p2 !== null && h2 !== p2 + 1)) return 'la hoja no es el número impreso más uno';
  const pags = [];
  if (p2 === null) pags.push(p1); else if (m[5] === 'a') for (let p = p1; p <= p2; p++) pags.push(p); else pags.push(p1, p2);
  if (!m[1]) {
    const ajenas = pags.filter(p => !PAGINAS_USADAS.includes(p));
    return ajenas.length ? 'la página ' + ajenas.join(', ') + ' no es de ningún apartado que la misión use' : '';
  }
  const aps = partirAps(m[1]);
  const fuera = aps.filter(x => !TABLA[x]);
  if (fuera.length) return 'el apartado ' + fuera.join(', ') + ' no está entre los que se leyeron en la imagen';
  let rangos = aps.map(x => TABLA[x]);
  if (m[2]) {
    if (aps.length !== 1) return 'un inciso va con un solo apartado';
    const ls = (m[2].match(/[a-n](?=[).])/g) || []);
    if (/, inciso /.test(m[2]) !== (ls.length === 1)) return '«inciso» es para uno e «incisos» para varios';
    const suyos = INCISOS[aps[0]] || {};
    const ajenos = ls.filter(l => !suyos[l]);
    if (ajenos.length) return 'el apartado ' + aps[0] + ' no tiene el inciso ' + ajenos.join('), ') + ')';
    rangos = ls.map(l => suyos[l]);
  }
  const lo = Math.min(...rangos.map(r => r[0])), hi = Math.max(...rangos.map(r => r[1]));
  const ajenas = pags.filter(p => p < lo || p > hi);
  if (ajenas.length) return 'la página ' + ajenas.join(', ') + ' no es de «' + m[1] + (m[2] || '') + '»';
  return '';
}
/* Las citas sin página. Una pieza es un apartado (o un tramo «2.8 a 2.11»,
   o dos «2.1 y 2.2») con sus incisos, la portada interior o las
   referencias bibliográficas. */
const PIEZA_CNB = '(?:portada interior|referencias bibliográficas|' + LOC + INC + ')';
const PIEZAS_CNB = PIEZA_CNB + '(?:(?:, y |, | y )' + PIEZA_CNB + ')*';
const RE_PIEZA_CNB = new RegExp('(portada interior|referencias bibliográficas)|(' + LOC + ')(' + INC + ')', 'g');
function piezasMal(piezas) {
  let m, hay = 0;
  RE_PIEZA_CNB.lastIndex = 0;
  while ((m = RE_PIEZA_CNB.exec(piezas))) {
    hay++;
    if (m[1]) continue;
    const aps = partirAps(m[2]);
    const fuera = aps.filter(x => !TABLA[x]);
    if (fuera.length) return 'el apartado ' + fuera.join(', ') + ' no está entre los que se leyeron en la imagen';
    if (m[3]) {
      if (aps.length !== 1) return 'un inciso va con un solo apartado';
      const ls = (m[3].match(/[a-n](?=[).])/g) || []);
      if (/, inciso /.test(m[3]) !== (ls.length === 1)) return '«inciso» es para uno e «incisos» para varios';
      const suyos = INCISOS[aps[0]] || {};
      const ajenos = ls.filter(l => !suyos[l]);
      if (ajenos.length) return 'el apartado ' + aps[0] + ' no tiene el inciso ' + ajenos.join('), ') + ')';
    }
  }
  return hay ? '' : 'no dice qué apartado cita';
}
const sintSinPagMal = n => (SINT[n] ? '' : 'el apartado ' + n + ' de la Versión Sintetizada no está entre los que se leyeron');
function sintMal(n, palabra, a, b) {
  const r = SINT[n];
  if (!r) return 'el apartado ' + n + ' de la Versión Sintetizada no está entre los que se leyeron';
  if ((palabra === 'pág') !== !b) return '«pág.» es para una página y «págs.» para varias';
  const ajenas = [a, b].filter(Boolean).map(Number).filter(p => p < r[0] || p > r[1]);
  return ajenas.length ? 'la página ' + ajenas.join(', ') + ' no es del apartado ' + n + ' de la Versión Sintetizada' : '';
}

/* El campo `norma` de una pregunta: una cita entera, o varias separadas por
   punto y coma, sin página. Aquí cada cita DICE de qué documento es: una
   pregunta suelta no tiene una frase anterior de la que heredarlo. Devuelve
   por qué está mal, o '' si está bien escrita y cada apartado e inciso es
   de los que se leyeron. Con `conPagina` (las listas de Recursos) la cita
   lleva su página y su hoja, y se comprueban como antes. */
const UNA_CNB = new RegExp('^CNB, (' + LOC + ')(' + INC + '), ' + PAGS + ' del PDF$');
const UNA_SINT = /^Versión Sintetizada, apartado (\d), (págs?)\. (\d{1,2})(?: y (\d{1,2}))?$/;
const UNA_CNB_SIN = new RegExp('^CNB, (' + PIEZAS_CNB + ')$');
const UNA_SINT_SIN = /^Versión Sintetizada, apartado (\d)$/;
const CITAS_FIJAS_HOJA = ['CNB, portada interior, hoja ' + HOJA_PORTADA + ' del PDF', 'CNB, referencias bibliográficas, hoja ' + HOJA_REFERENCIAS + ' del PDF', 'Ley Fundamental de Educación, art. 90, numeral 1), hoja ' + HOJA_ART_90 + ' del PDF'];
const CITAS_FIJAS = ['CNB, portada interior', 'CNB, referencias bibliográficas', 'Ley Fundamental de Educación, art. 90, numeral 1)'];
function normaMal(s, conPagina) {
  if (typeof s !== 'string' || !s) return 'no trae cita';
  for (const trozo of s.split('; ')) {
    if (conPagina) {
      if (CITAS_FIJAS_HOJA.includes(trozo)) continue;
      let m = UNA_CNB.exec(trozo);
      if (m) { const mal = citaMal(m); if (mal) return '«' + trozo + '»: ' + mal; continue; }
      m = UNA_SINT.exec(trozo);
      if (m) { const mal = sintMal(m[1], m[2], m[3], m[4]); if (mal) return '«' + trozo + '»: ' + mal; continue; }
      return 'mal escrita: «' + trozo + '»';
    }
    if (CITAS_FIJAS.includes(trozo)) continue;
    let m = UNA_CNB_SIN.exec(trozo);
    if (m) { const mal = piezasMal(m[1]); if (mal) return '«' + trozo + '»: ' + mal; continue; }
    m = UNA_SINT_SIN.exec(trozo);
    if (m) { const mal = sintSinPagMal(m[1]); if (mal) return '«' + trozo + '»: ' + mal; continue; }
    return 'mal escrita: «' + trozo + '»';
  }
  return '';
}
/* Los apartados del CNB que cita una `norma`, y si cita la portada, las
   referencias o el artículo 90 (que son del primer tema). */
function deNorma(s) {
  const out = { aps: [], fija: false };
  String(s || '').split('; ').forEach(trozo => {
    if (CITAS_FIJAS.includes(trozo)) { out.fija = true; return; }
    const m = UNA_CNB_SIN.exec(trozo);
    if (!m) return;
    let x;
    RE_PIEZA_CNB.lastIndex = 0;
    while ((x = RE_PIEZA_CNB.exec(m[1]))) {
      if (x[1]) out.fija = true; else out.aps.push(...partirAps(x[2]));
    }
  });
  return out;
}

/* Las citas de un texto corrido. Las que no llevan página: «CNB, …» con
   sus piezas, «apartado 2.4» (la prueba crítica no repite la sigla) y
   «apartado 5» o «Versión Sintetizada, apartado 5». Y toda página que se
   nombra (solo en Recursos) se resuelve: o es una cita del CNB completo, o
   una de la Versión Sintetizada. Una «pág.» suelta, sin su hoja, no es una
   cita de esta misión. */
const RE_CNB_SIN = new RegExp('(?<![\\p{L}])CNB, (' + PIEZAS_CNB + ')(?!\\d|\\.\\d|, (?:págs?\\.|hojas?|\\d))', 'gu');
const RE_AP_CNB = new RegExp('(?<![\\p{L}])[Aa]partado (\\d\\.\\d{1,2}(?:\\.\\d)?)(' + INC + ')(?!\\d|\\.\\d|, págs?\\.)', 'gu');
const RE_SINT_SIN = /(?<![\p{L}])(?:Versión Sintetizada, )?[Aa]partado (\d)(?: de la versión sintetizada)?(?!\d|\.\d|, págs?\.)/gu;
function citasMal(texto, donde) {
  const out = [];
  const t = String(texto);
  const cubiertas = [];
  let m;
  RE_CNB_SIN.lastIndex = 0;
  while ((m = RE_CNB_SIN.exec(t))) {
    const mal = piezasMal(m[1]);
    if (mal) out.push(donde + ': «' + m[0] + '»: ' + mal);
  }
  RE_AP_CNB.lastIndex = 0;
  while ((m = RE_AP_CNB.exec(t))) {
    const mal = piezasMal(m[1] + m[2]);
    if (mal) out.push(donde + ': «' + m[0] + '»: ' + mal);
  }
  RE_SINT_SIN.lastIndex = 0;
  while ((m = RE_SINT_SIN.exec(t))) {
    const mal = sintSinPagMal(m[1]);
    if (mal) out.push(donde + ': «' + m[0] + '»: ' + mal);
  }
  RE_CITA.lastIndex = 0;
  while ((m = RE_CITA.exec(t))) {
    cubiertas.push([m.index, m.index + m[0].length]);
    const mal = citaMal(m);
    if (mal) out.push(donde + ': «' + m[0] + '»: ' + mal);
  }
  RE_SINT.lastIndex = 0;
  while ((m = RE_SINT.exec(t))) {
    cubiertas.push([m.index, m.index + m[0].length]);
    const mal = sintMal(m[1], m[2], m[3], m[4]);
    if (mal) out.push(donde + ': «' + m[0] + '»: ' + mal);
  }
  RE_FIJA.lastIndex = 0;
  while ((m = RE_FIJA.exec(t))) if (+m[2] !== FIJAS[m[1]]) out.push(donde + ': «' + m[0] + '»: esa hoja es la ' + FIJAS[m[1]]);
  RE_PAG.lastIndex = 0;
  while ((m = RE_PAG.exec(t))) {
    if (cubiertas.some(([a, b]) => m.index >= a && m.index < b)) continue;
    out.push(donde + ': «' + t.slice(Math.max(0, m.index - 45), m.index + 28) + '»: una página sin su hoja, o sin su apartado de la Versión Sintetizada');
  }
  return out;
}
/* Cuántas citas lleva un texto: antes se contaban las páginas; ahora, las
   citas «CNB, …», las de la Versión Sintetizada y la del artículo 90. */
const cuentaCitas = t => (String(t).match(RE_CNB_SIN) || []).length + (String(t).match(/Versión Sintetizada, apartado \d|art\. 90, numeral 1\)/g) || []).length;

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

/* El enlace a otra misión del maestro: lleva el título de esa misión, que
   no es una afirmación de esta. */
const RE_VECINA = /<a href="\.\.\/(?:directiva|docente)-[^"]*"[^>]*>[\s\S]*?<\/a>/g;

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
  const cortePractica = parrafosFicha.search(CORTE_PRACTICA);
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
  /* Los enlaces a las otras misiones llevan su título: «D09 · Funciones y
     competencias del director…», «D08 · PEC, PCC, POA…». Eso no es afirmar
     nada de esta misión. */
  const sinVecinas = sinEtiquetas(vistaPagina.replace(RE_VECINA, ' (otra misión) '));
  const parrafosSinVecinas = conParrafos(vistaPagina.replace(RE_VECINA, ' (otra misión) '));
  /* Las oraciones de cada sitio. Las de los datos se sacan cadena por cadena:
     una cadena es una tarjeta, una opción o una razón, y no se pega con la
     siguiente. De la ficha, solo la teoría. */
  const frases = {
    'página': oraciones(parrafosSinVecinas),
    contenido: [].concat(...afirman.map(oraciones)),
    guion: oraciones(propioTextos.replace(/\n/g, ' ¶ ')),
    afianza: [].concat(...afianza.map(oraciones)),
    ficha: oraciones(teoriaFicha)
  };
  const cuatro = [['página', sinVecinas], ['contenido', textoAfirman], ['guion', propioTextos], ['afianza', textoAfianza], ['ficha', teoriaFicha]];
  const todo = [['página', sinVecinas], ['contenido', textoDatos], ['guion', propioTextos], ['afianza', textoAfianza], ['ficha', textoFicha]];
  /* En los datos, la unidad es la pregunta entera con su respuesta buena:
     «¿Cuántos objetivos trae la Versión Sintetizada?» y «Cuatro» dicen
     juntas lo que ninguna dice sola. */
  const frasesUnidad = Object.assign({}, frases, { contenido: unidades(C, falsas) });
  /* Las oraciones de un sitio que cumplen `pide` y no cumplen `salva`. */
  const queDicen = (pide, salva, previo, unidad) => Object.keys(frases).map(k => [k, (unidad ? frasesUnidad : frases)[k].map(o => (previo ? previo(o) : o)).filter(o => pide.test(o) && !(salva && salva.test(o)))]).filter(x => x[1].length);
  const deMision = lista => lista.filter(x => x[0] !== 'ficha').map(x => x[0] + ': «' + x[1][0].slice(0, 170) + '»');
  const deFicha = lista => lista.filter(x => x[0] === 'ficha').map(x => '«' + x[1][0].slice(0, 170) + '»');
  const sinComillas = o => o.replace(/«[^«»]*»/g, '«»');


  /* ── 1 · no es del alumno ──────────────────────────────────── */
  titulo('1 · Solo para el maestro registrado');
  const cat = carga(a.catalogo);
  const enCatalogo = (cat.MISSIONS || []).filter(m => /directiva|d13-cnb/i.test(String(m.url) + ' ' + String(m.title)));
  ok((cat.MISSIONS || []).length > 50 && !enCatalogo.length, 'no está en el catálogo del alumno (js/data/misiones.js)', enCatalogo.map(m => m.title));
  ok(cat.RUTAS && !/directiva|d13-cnb/i.test(JSON.stringify(cat.RUTAS)), 'ni en la Ruta de la Palabra ni en ninguna otra ruta');
  const asoma = Object.keys(a.publicos).filter(k => SU_NOMBRE.test(a.publicos[k]));
  ok(Object.keys(a.publicos).length >= PUBLICOS.length && !asoma.length, 'ninguna página ni dato que abre el alumno o la familia la nombra', asoma);
  const M = carga(a.maestro.replace(/document\.addEventListener\([\s\S]*$/, ''));
  const areas = (M.MF_AREAS || []).filter(x => x.k === 'directiva');
  ok(areas.length === 1 && areas[0].titulo === 'Concurso de Directiva Docente', 'las Misiones del maestro tienen un área «directiva» que se llama «Concurso de Directiva Docente»', areas.map(x => x.titulo));
  const suyas = [].concat(...(M.MF_AREAS || []).map(x => x.temas.filter(t => t.url === PAGINA).map(() => x.k)));
  ok(suyas.join() === 'directiva', 'la misión se abre desde esa área y solo desde ella', suyas);
  const temasArea = (areas[0] || {}).temas || [];
  const suTema = temasArea.find(t => t.url === PAGINA) || {};
  ok(suTema.t === TITULO_AREA, 'y allí lleva su título entero, con «D13» delante', suTema.t);
  const posD04 = temasArea.findIndex(t => /^D04 · /.test(t.t || ''));
  ok(posD04 >= 0 && temasArea.indexOf(suTema) > posD04, 'va después de D04', temasArea.map(t => (t.t || '').slice(0, 12)));
  const primerGuion = /<script\b[^>]*>/.exec(pagina) || [''];
  ok(/src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"/.test(primerGuion[0]) && pagina.indexOf(primerGuion[0]) < pagina.indexOf('</head>') && !/\b(defer|async)\b/.test(primerGuion[0]),
    'la página lleva el candado, el primero de sus guiones y en el <head>', primerGuion[0]);
  ok(/<meta name="robots" content="noindex">/.test(pagina), 'y pide a los buscadores que no la listen');
  ok(!/<script[^>]*metas-registro/.test(pagina), 'no carga el registro de avance del alumno');
  ok(!/wa\.me|api\.whatsapp|whatsapp:\/\//i.test(pagina), 'ni trae botón para compartirla por WhatsApp');
  ok(/href="\.\.\/\.\.\/index\.html"/.test(pagina), 'y se vuelve a la portada, que es donde están las Misiones del maestro');
  const cssDeFuera = (pagina.match(/<link\b[^>]*>/g) || []).filter(l => /stylesheet/.test(l) && /href="(?:https?:)?\/\//.test(l)).concat((a.css + pagina).match(/@import\s+(?:url\()?["']?(?:https?:)?\/\/[^;]*|fonts\.googleapis|fontawesome|cdnjs/g) || []);
  ok(a.css.length > 500 && !cssDeFuera.length, 'no pide ningún CSS ni ninguna letra de fuera: todo se sirve desde la plataforma', cssDeFuera);
  ok(/<meta name="viewport" content="width=device-width, initial-scale=1\.0">/.test(pagina) && !/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(?:\.0)?\b/i.test(pagina), 'y no le quita el zoom a quien lo necesita');

  /* ── 2 · un documento, por apartado, página impresa y hoja ──── */
  titulo('2 · Un documento, y cada dato con su apartado, su página impresa y su hoja');
  const sinPdf = Object.keys(PDFS).filter(n => !a.hayPdf[n]);
  ok(!sinPdf.length, 'el CNB completo y sus dos apoyos están en _dev/, que es donde se guardan las fuentes', sinPdf);
  ok(a.leeme.includes(path.basename(PDFS['CNB completo'])) && /misión D13/.test(a.leeme) && /La hoja es el número impreso más uno/.test(a.leeme) && /Vygoysky/.test(a.leeme) && /hoja 15, pie A\. 15, columna izquierda/.test(a.leeme),
    'y el README de las fuentes nombra el PDF, la misión, la regla de la hoja, lo que se copia como está y dónde está el artículo 90');
  const documento = textoDe(pagina, 'el-documento');
  ok(/«Año 2003»/.test(documento) && /69 hojas/.test(documento) && /No lo confunda con la Versión Sintetizada\./.test(documento) && /con dos cosas: documento y apartado/.test(documento) && /CNB, portada interior\./.test(documento) && !/hoja \d|número impreso más uno/.test(documento),
    'la sección Aprende presenta el documento: quién lo firma, «Año 2003», sus 69 hojas, cómo se cita (documento y apartado, sin página) y que no es la Versión Sintetizada');
  const ref = textoDe(pagina, 'docente-referencia');
  ok(/sale de un documento/.test(ref) && /«Año 2003»/.test(ref) && /69 hojas/.test(ref) && /la hoja es el número impreso más uno/.test(ref) && /miró cada dato en la imagen de la página/.test(ref),
    'Recursos lo repite, dice que es la única fuente y avisa que cada cita lleva la página impresa y la hoja');
  const cabeza = li => li.split(': ')[0];
  const listaCnb = renglones(pagina, 'paginas-cnb'), listaApoyo = renglones(pagina, 'paginas-apoyo');
  const listaMal = listaCnb.concat(listaApoyo).map(li => normaMal(cabeza(li), true)).filter(Boolean);
  ok(listaCnb.length >= 20 && listaCnb.every(li => li.startsWith('CNB, ')) && listaApoyo.length === 6 && listaApoyo[0].startsWith(CITAS_FIJAS_HOJA[2] + ':') && listaApoyo.slice(1).every(li => li.startsWith('Versión Sintetizada, ')) && !listaMal.length,
    'y lista los apartados y las páginas del CNB que usa, y aparte los dos apoyos (' + listaCnb.length + ' + ' + listaApoyo.length + ')', listaMal.slice(0, 3));
  const afirmado = cuatro;
  const ajenos = afirmado.filter(([, t]) => OTRO_ACUERDO.test(t)).map(([k, t]) => k + ': ' + OTRO_ACUERDO.exec(t)[0]);
  ok(!ajenos.length && /Decreto No\.79/.test(textoPagina), 'no se cita ningún decreto ni acuerdo de otra misión: solo el «Decreto No.79» que trae el artículo 90', ajenos);
  const siglas = todo.filter(([, t]) => SIGLA_AJENA.test(t)).map(([k, t]) => k + ': ' + SIGLA_AJENA.exec(t)[0]);
  ok(!siglas.length, 'ni se usa un manual del SACE ni la sigla de otra plataforma', siglas);

  const sinNorma = preguntas.map(it => ({ it, mal: normaMal(it.norma) })).filter(x => x.mal).map(x => x.it.banco + ' ' + (x.it.k || x.it.q || x.it.term) + ': ' + x.mal);
  ok(preguntas.length >= 140 && !sinNorma.length, 'cada pregunta del examen, del diagnóstico y del laboratorio dice su documento y su apartado, y el apartado es uno que se leyó (' + preguntas.length + ')', sinNorma.slice(0, 5));
  const malDatos = [...new Set([].concat(...datos.map(s => citasMal(s, 'contenido'))))];
  ok(cuentaCitas(textoDatos) >= 150 && !malDatos.length, 'ningún dato cita un apartado que no se leyó, ni un inciso que no existe, ni vuelve a citar una página (' + cuentaCitas(textoDatos) + ' citas)', malDatos.slice(0, 5));
  const malPagina = [...new Set(citasMal(parrafosPagina, 'página'))];
  ok(cuentaCitas(textoPagina) >= 60 && !malPagina.length, 'ni la pantalla cita mal (' + cuentaCitas(textoPagina) + ' citas)', malPagina.slice(0, 5));
  const malGuion = [...new Set(citasMal(propioTextos, 'guion'))];
  ok(!malGuion.length, 'ni el guion de la misión cita mal', malGuion.slice(0, 5));
  const malAfianza = [...new Set([].concat(...afianza.map(s => citasMal(s, 'afianza'))))];
  ok(cuentaCitas(textoAfianza) >= 100 && !malAfianza.length, 'ni «Afianza lo aprendido» cita mal, en sus actividades y en sus dibujos (' + cuentaCitas(textoAfianza) + ' citas)', malAfianza.slice(0, 5));
  const malFicha = [...new Set(citasMal(parrafosFicha, 'ficha'))];
  okF(cuentaCitas(textoFicha) >= 20 && !malFicha.length, 'ni la ficha cita mal (' + cuentaCitas(textoFicha) + ' citas)', malFicha.slice(0, 5));

  /* Cada tarjeta de Aprende que enseña un apartado termina diciendo de dónde
     sale. Las cuatro que no enseñan un dato del texto no la llevan. */
  const iA = pagina.indexOf('id="s-aprende"'), jA = pagina.indexOf('id="s-estructura"');
  const guia = pagina.slice(iA, jA);
  const tarjetas = guia.split(/<h2[^>]*>/).slice(1).map(t => ({ titulo: sinEtiquetas(t.split('</h2>')[0]), cuerpo: t }));
  const queEnsenan = tarjetas.filter(t => !TARJETAS_SIN_CITA.test(t.titulo));
  const sinCita = queEnsenan.filter(t => {
    const m = /<p class="fuente-guia">📜 ([^<]*?)\.<\/p>/.exec(t.cuerpo);
    return !m || !m[1].startsWith('CNB, ') || normaMal(m[1]);
  }).map(t => t.titulo);
  ok(queEnsenan.length === 18 && tarjetas.length - queEnsenan.length === 4 && !sinCita.length, 'cada tarjeta de Aprende termina con su documento y su apartado (' + queEnsenan.length + ')', sinCita);
  const enlaces = (pagina + fichaHtml).match(/href="[^"]*"/g) || [];
  const reparte = enlaces.filter(h => /_dev\/|\.pdf(\?|#|")/i.test(h));
  ok(!reparte.length, 'ni la misión ni la ficha enlazan la carpeta de fuentes, que no se publica', reparte);

  /* ── 3 · al pie de la letra ────────────────────────────────── */
  titulo('3 · Al pie de la letra');
  const entero = (id, lista) => { const r = renglones(pagina, id); return r.length === lista.length && lista.every((x, i) => r[i] === '«' + x + '»'); };
  const cuales = (id, lista) => renglones(pagina, id).map((r, i) => (r === '«' + lista[i] + '»' ? null : (i + 1))).filter(Boolean);
  ok(textoDe(pagina, 'que-es').includes('«' + DEFINICION + '»'), 'la definición del apartado 2.1 va entera, con «ciclos y/o modalidades»');
  ok(entero('lista-fines', FINES), 'los cuatro fines van enteros y en su orden, con «pueda» y «cultura»', cuales('lista-fines', FINES));
  ok(entero('lista-objetivos', OBJETIVOS), 'los once objetivos van enteros, de la a) a la k)', cuales('lista-objetivos', OBJETIVOS));
  const filasFun = filasDe(pagina, 'tabla-fundamentos');
  ok(filasFun.length === 9 && FUNDAMENTOS.every((f, i) => filasFun[i][0] === 'abcdefghi'[i] + ') ' + f) && filasFun.every((f, i) => f[2] === 'CNB, 2.2, inciso ' + 'abcdefghi'[i] + ')'), 'los nueve fundamentos van en su orden, cada uno con su letra y su cita', filasFun.map(f => f[0]));
  const filasPri = filasDe(pagina, 'tabla-principios');
  ok(filasPri.length === 12 && PRINCIPIOS.every((p, i) => filasPri[i][0] === 'abcdefghijkl'[i] + ') ' + p) && filasPri.every(f => /^«/.test(f[1])), 'los doce principios, cada uno con su letra, en su orden y con su definición', filasPri.map(f => f[0]));
  const filasPol = filasDe(pagina, 'tabla-politicas');
  ok(filasPol.length === 6 && POLITICAS.every((p, i) => filasPol[i][0] === '2.6.' + (i + 1) + ' ' + p && filasPol[i][2] === 'CNB, 2.6.' + (i + 1)), 'las seis políticas, con su número y su cita', filasPol.map(f => f[0] + ' · ' + f[2]));
  ok(entero('lista-perfil', PERFIL), 'los nueve rasgos del Perfil del y la Docente van enteros', cuales('lista-perfil', PERFIL));
  const ambitos = textoDe(pagina, 'los-tres-ambitos');
  ok(ambitos.includes('2.9.1 Nacional «' + AMBITO_NACIONAL + '»') && /2\.9\.2 Departamental o regional «/.test(ambitos) && /2\.9\.3 Local e institucional «porque se comparte la responsabilidad de la educación con las asociaciones de Desarrollo Educativo Local \(ADEL\)/.test(ambitos),
    'los tres ámbitos de concreción van con su número y con las palabras del impreso, «en base a» incluido');
  ok(entero('lista-pasos-local', PASOS_LOCAL) && entero('lista-etapas', ETAPAS), 'las cinco estrategias del ámbito local y las cinco etapas de la participación van enteras y en su orden', cuales('lista-pasos-local', PASOS_LOCAL).concat(cuales('lista-etapas', ETAPAS)));
  const elementos = textoDe(pagina, 'elementos');
  ok(elementos.includes('«' + ELEMENTOS + '»') && elementos.includes('«' + OBLIGATORIEDAD + '»'), 'los cuatro elementos y la frase de la obligatoriedad van enteros, con «Pre Básica» como está impresa');
  const ejes = textoDe(pagina, 'ejes');
  ok(ejes.includes('«' + EJES_NO_SON_AREAS + '»') && EJES.every((e, i) => ejes.includes('3.3.' + (i + 1) + ' ' + e + ' «')), 'los ejes transversales: «no son áreas curriculares propiamente dichas», y los tres con su número');
  ok(entero('lista-utilidades', UTILIDADES), 'las catorce utilidades de los estándares van enteras, de la a. a la n.', cuales('lista-utilidades', UTILIDADES));
  const estandares = textoDe(pagina, 'estandares');
  ok(estandares.includes('«' + RENDICION + '»') && estandares.includes('«' + INSTITUCIONES + '»'), 'y las dos frases de los estándares que nombran a quien dirige y a las instituciones, enteras');
  const filasCap9 = filasDe(pagina, 'tabla-quien-hace-que');
  ok(filasCap9.length === 6 && CAP_9.every((x, i) => filasCap9[i][0] === x[0] && filasCap9[i][1] === '«' + x[1] + '»'), 'el capítulo 9 reparte quién hace qué con las palabras del impreso, en sus seis filas', filasCap9.map(f => f[0]));
  const pilares = textoDe(pagina, 'pilares');
  ok(pilares.includes('«' + PSICOLOGICO + '»') && pilares.includes('«' + PILARES + '»') && /el “saber conocer”.*el “saber hacer”.*el “saber ser”.*el “saber convivir”/.test(textoDe(pagina, 'los-cuatro-pilares')),
    'el cierre del fundamento psicológico y los cuatro pilares del pedagógico van como están impresos');
  ok(/El CNB escribe «Vygoysky»: dentro de una cita se copia así; con sus propias palabras, escriba Vygotsky\./.test(pilares) && /escribe «Jackes Dellors» en el fundamento pedagógico/.test(pilares) && /«Delors Jacques\. \(1996\)\. La Educación Encierra un Tesoro»/.test(pilares),
    'la pantalla avisa de los dos nombres como están impresos, «Vygoysky» y «Jackes Dellors»');
  const arregladas = cuatro.filter(([, t]) => ERRATA_ARREGLADA.test(t)).map(([k, t]) => k + ': «' + ERRATA_ARREGLADA.exec(t)[0] + '»');
  ok(!arregladas.filter(x => !/^ficha/.test(x)).length, 'nadie afirma una letra «arreglada»: ni «Vygotsky» dentro de la cita, ni «Jacques Delors», ni «con base en», ni «ciclos y modalidades» en la definición del completo', arregladas);
  okF(textoFicha.length > 2000 && !arregladas.filter(x => /^ficha/.test(x)).length, 'ni la teoría de la ficha arregla una letra', arregladas);
  const cambiadas = [['página', textoPagina], ['contenido', textoAfirman], ['guion', propioTextos], ['afianza', textoAfianza]].map(([k, t]) => [k, citasCambiadas(t)]).filter(x => x[1].length).map(x => x[0] + ': ' + x[1][0]);
  ok((textoPagina.match(/«/g) || []).length >= 120 && !cambiadas.length, 'toda cita entre comillas que empieza como un texto del impreso sigue como el impreso', cambiadas);
  const cambiadasFicha = citasCambiadas(teoriaFicha);
  okF(textoFicha.length > 2000 && !cambiadasFicha.length, 'y las citas entre comillas de la ficha también siguen al impreso', cambiadasFicha.slice(0, 2));

  /* ── 4 · el aviso de la ley derogada ───────────────────────── */
  titulo('4 · El aviso de la ley derogada');
  const legal = textoDe(pagina, 'fundamento-legal');
  const aviso = textoDe(pagina, 'aviso-ley-organica');
  ok(legal.includes('«' + FUNDAMENTO_LEGAL + '»'), 'el fundamento legal va como está impreso, con la Ley Orgánica de Educación');
  ok(/Aviso obligatorio\./.test(aviso) && aviso.includes('«' + ART_90 + '»') && legal.includes(CITAS_FIJAS[2]) && /esa ley ya no rige/.test(legal),
    'y justo debajo va el aviso: el artículo 90, numeral 1), de la Ley Fundamental de Educación, entero, con su cita');
  const sinComillasO = o => o.replace(/«[^«»]*»/g, '«»');
  const laDaPorVigente = queDicen(/Ley Orgánica/, /derogad|ya no rige|no rige|\?/i, sinComillasO, true).map(([k, l]) => [k, l.filter(o => /vigente/i.test(o))]).filter(x => x[1].length);
  ok(!deMision(laDaPorVigente).length, 'nadie afirma que la Ley Orgánica de Educación esté vigente: la palabra solo va entre comillas, o junto a su derogación', deMision(laDaPorVigente));
  const del90 = preguntas.filter(it => /art\. 90, numeral 1\)/.test(it.norma || ''));
  const tfLegal = examen.find(it => it.k === 'tf-legal-no-cita-lfe') || {};
  ok(del90.length >= 3 && examen.some(it => it.k === 'mc-articulo-90' && it.norma === CITAS_FIJAS[2]) && tfLegal.a === false && lab.some(c => c.k === 'lab-ley-organica' && /art\. 90, numeral 1\)/.test(c.norma)),
    'el examen y el laboratorio preguntan por el aviso: qué artículo la derogó y qué hace quien dirige con una hoja que la cita', del90.length);
  const articulos = [['página', sinEtiquetas(vistaPagina.replace(RE_VECINA, ' ').replace(recursos, ' '))], ['contenido', textoAfirman], ['guion', propioTextos], ['afianza', textoAfianza], ['ficha', teoriaFicha]]
    .map(([k, t]) => [k, [...new Set((t.match(/(?<![\p{L}])[Aa]rt(?:ículo|\.)s? \d+/gu) || []).map(x => +x.replace(/\D+/g, '')))].filter(n => n !== 90 && n !== 150)]).filter(x => x[1].length);
  ok(!articulos.length, 'y de la Ley Fundamental de Educación solo se cita el artículo 90: ningún otro artículo, de esa ley ni de otra', articulos.map(x => x[0] + ': art. ' + x[1].join(', ')));
  okF(/Aviso obligatorio\./.test(textoFicha) && textoFicha.includes('Quedan derogadas las siguientes Leyes y disposiciones: 1) La Ley Orgánica de Educación contenida en el Decreto No.79') && textoFicha.includes(CITAS_FIJAS[2]) && !deFicha(laDaPorVigente).length,
    'la ficha lleva el mismo aviso, con el artículo 90 y su hoja');

  /* ── 5 · las cuentas del CNB completo ──────────────────────── */
  titulo('5 · Las cuentas son las del CNB completo');
  const filasNum = filasDe(pagina, 'tabla-numeros');
  const CUENTAS = [/^Dos Instrumentos/, /^Nueve Fundamentos/, /^Cuatro Pilares/, /^Cuatro Fines/, /^Once Objetivos/, /^Doce Principios/, /^Seis Políticas/, /^Nueve Rasgos/, /^Tres Ámbitos/, /^Cinco Objetivos de la adecuación/, /^Cuatro Elementos/, /^Tres Ejes/, /^Catorce Utilidades/];
  ok(filasNum.length === CUENTAS.length && CUENTAS.every((re, i) => re.test(filasNum[i][0] + ' ' + filasNum[i][1])) && filasNum.every(f => !normaMal(f[2])), 'la tabla de los números trae las trece cuentas, cada una con su cita: nueve fundamentos, once objetivos, doce principios, seis políticas…', filasNum.map(f => f[0]));
  /* En el juego de clasificar, «sin» es la columna de la Versión Sintetizada:
     «Cuatro objetivos · sin» dice justo eso. */
  const deLaSint = /Sintetizada|sintetizada|resumen|versión resumida| · sin$/;
  const cuatroObjetivos = queDicen(/(?<![\p{L}])(?:cuatro|4) objetivos/i, deLaSint, null, true);
  const cuatroPoliticas = queDicen(/(?<![\p{L}])(?:cuatro|4) políticas/i, deLaSint, null, true);
  ok(!deMision(cuatroObjetivos).length && !deMision(cuatroPoliticas).length, 'quien dice «cuatro objetivos» o «cuatro políticas» dice que son los de la Versión Sintetizada', deMision(cuatroObjetivos).concat(deMision(cuatroPoliticas)));
  okF(textoFicha.length > 2000 && !deFicha(cuatroObjetivos).length && !deFicha(cuatroPoliticas).length && /Once, no cuatro\./.test(textoFicha), 'y la ficha también: «Once, no cuatro»', deFicha(cuatroObjetivos).concat(deFicha(cuatroPoliticas)));
  ok(/Once, no cuatro\./.test(textoDe(pagina, 'objetivos')) && /Doce definidos, no cuatro\./.test(textoDe(pagina, 'principios')) && /Seis, no cuatro; y un texto cambiado de lugar\./.test(textoDe(pagina, 'politicas')),
    'las tarjetas de objetivos, principios y políticas avisan en qué se queda corta la Versión Sintetizada');
  const filasDif = filasDe(pagina, 'tabla-diferencias');
  const DIFERENCIAS = [[/^La definición$/, /«ciclos y\/o modalidades»/, /«ciclos y modalidades» \(apartado 5\)/], [/^El primer fin$/, /«para que pueda realizar»/, /«para que puedan realizar» \(apartado 2\)/], [/^El tercer fin$/, /«Fomentar una cultura de responsabilidad»/, /«Fomentar una cultural de responsabilidad»/],
    [/^Los objetivos$/, /^Once, de la a\) a la k\)/, /^Cuatro; su d\. es el f\) del completo \(apartado 8\)/], [/^Los principios$/, /^Doce nombrados y doce definidos/, /^Doce nombrados y cuatro definidos: Calidad, Equidad, Identidad y Participación/], [/^Las políticas$/, /^Seis numeradas, de la 2\.6\.1 a la 2\.6\.6/, /^Cuatro en la lista/]];
  ok(filasDif.length === 6 && DIFERENCIAS.every((d, i) => d.every((re, j) => re.test(filasDif[i][j]))) && !citasMal(conParrafos(bloque(pagina, 'tabla-diferencias')), 'x').length,
    'la tabla «CNB completo frente a Versión Sintetizada» pone las seis diferencias frente a frente, cada una con su cita', filasDif.map(f => f[0]));
  const cuenta = (k, v) => (examen.find(it => it.k === k) || {}).a === v;
  ok(cuenta('cp-doce-principios', 'doce') && cuenta('cp-tres-ambitos', 'tres') && cuenta('cp-cuatro-elementos', 'cuatro') && cuenta('tf-sintetizada-menos-objetivos', false) && examen.some(it => it.k === 'cp-nueve-fundamentos') && examen.some(it => it.k === 'mc-seis-politicas') && examen.some(it => it.k === 'mc-catorce-utilidades'),
    'y el examen pregunta las cuentas: nueve, doce, seis, tres, cuatro y catorce');

  /* ── 6 · no se hace la misión de otro ──────────────────────── */
  titulo('6 · No se hace la misión de otro');
  const teorias = cuatro.filter(([, t]) => TEORIA_AJENA.test(t)).map(([k, t]) => k + ': ' + TEORIA_AJENA.exec(t)[0]);
  ok(!teorias.filter(x => !/^ficha/.test(x)).length && /no se desarrollan aquí: son tema de otra misión/.test(textoDe(pagina, 'fundamentos')), 'no se desarrollan las teorías del aprendizaje: la tarjeta de los fundamentos lo dice y nadie las explica', teorias);
  const constitucion = todo.map(([k, t]) => [k, t.match(/Constitución[^.¶\n]{0,120}(?<![\p{L}])[Aa]rt(?:ículo|\.)s? (?!90(?!\d))\d+/u)]).filter(x => x[1]).map(x => x[0] + ': ' + x[1][0].slice(0, 80));
  ok(!constitucion.length && /Esta misión no desarrolla lo que dice la Constitución de la República/.test(legal) && /capítulo VIII de la Constitución de la República, correspondiente a la Educación y la Cultura/.test(legal),
    'de la Constitución solo se dice qué capítulo cita el CNB: ningún artículo suyo', constitucion);
  ok(/Esa lista no se repite aquí/.test(textoDe(pagina, 'quien-hace-que')) && !/Contenido del Proyecto Educativo|contenido mínimo del PEC/i.test(textoAfirman), 'la lista del apartado 9.1 no se repite: el Proyecto Educativo de Centro tiene su propia misión');
  ok(/se estudia en la misión D04 , y aquí no se repite|se estudia en la misión D04, y aquí no se repite/.test(elementos) && /Cómo se elabora el Proyecto Educativo de Centro tiene su propia misión; aquí no se rehace\./.test(textoDe(pagina, 'ambitos')) && /La adecuación para atender la diversidad en el aula tiene su propia misión; aquí no se rehace\./.test(textoDe(pagina, 'adecuacion')),
    'ni los niveles según la Ley (D04), ni cómo se elabora el PEC, ni la adecuación para la diversidad: cada tarjeta lo dice');
  okF(textoFicha.length > 2000 && !teorias.filter(x => /^ficha/.test(x)).length, 'ni la ficha desarrolla una teoría del aprendizaje', teorias);
  /* Se quita lo que va entre comillas (ahí se cita lo que el impreso NO dice)
     las Direcciones de fuera del centro y la forma que el impreso sí
     escribe, «directores/as de los centros educativos». Lo que quede con la palabra
     «director» es una afirmación. */
  const sinTitulo = o => o.split(TITULO_D09).join(' ').replace(/«[^«»]*»/g, '«»').replace(OTRAS_DIRECCIONES, ' ').split('directores/as de los centros educativos').join(' ');
  const dicenDirector = queDicen(DIRECTOR, null, sinTitulo);
  ok(!deMision(dicenDirector).length, 'ninguna frase de la pantalla, de los datos ni del guion habla de «el director»: la palabra solo va entre comillas o como respuesta equivocada', deMision(dicenDirector));
  okF(textoFicha.length > 2000 && !deFicha(dicenDirector).length, 'ni la teoría de la ficha habla de «el director» fuera de comillas', deFicha(dicenDirector));
  const introLab = (C.laboratorioDirector || {}).intro || '';
  ok(/No escribe «el director»\. Escribe «La Dirección del centro educativo» y «directores\/as de los centros educativos»\./.test(textoDe(pagina, 'no-esta-en-el-cnb')) && /no escribe «el director»: en su capítulo 9 habla de «La Dirección del centro educativo»/.test(introLab),
    'la pantalla y el laboratorio dicen que el CNB escribe «La Dirección del centro educativo», no «el director»');

  /* ── 7 · la lectura previa ─────────────────────────────────── */
  titulo('7 · La lectura previa');
  const previa = bloque(pagina, 'lectura-previa');
  const CNB_DCNB = '../docente-cnb-dcnb-programacion/cnb-dcnb-programacion.html', EXPECTATIVA = '../docente-leer-expectativa/leer-expectativa.html';
  ok(previa.includes(CNB_DCNB) && previa.includes(EXPECTATIVA) && pagina.indexOf('id="lectura-previa"') > iA && pagina.indexOf('id="lectura-previa"') < pagina.indexOf('id="el-documento"'),
    'la tarjeta de lectura previa va al inicio de Aprende y enlaza «CNB, DCNB y programación» y «Leer una expectativa de logro»');
  ok(/Solo como referencia/.test(sinEtiquetas(previa)) && previa.includes('../directiva-d04-ley-fundamental/d04-ley-fundamental.html') && previa.includes('../docente-ley-fundamental-aula/ley-fundamental-aula.html') && /Esta misión no lo repite\./.test(sinEtiquetas(previa)),
    'D04 y «La Ley Fundamental de Educación en el aula» van solo como referencia, y se dice que no se repiten');
  ok(recursos.includes(CNB_DCNB) && recursos.includes(EXPECTATIVA), 'y Recursos vuelve a enlazar las dos lecturas previas');

  /* ── 8 · el centro es inventado ────────────────────────────── */
  titulo('8 · El centro del caso es inventado, y se dice');
  const cabezaLab = textoDe(pagina, 's-lab');
  ok(/Loma de Tiza»\. Ese centro es inventado/.test(cabezaLab) && /Loma de Tiza, un centro inventado/.test(introLab) && /\(La escena es inventada\.\)/.test(textoPagina) && /Loma de Tiza, que es inventado/.test(propio),
    'el laboratorio dice que el Centro de Educación Básica Loma de Tiza es inventado, y la escena de entrada también lo dice');
  okF(/Loma de Tiza/.test(textoFicha) ? /Loma de Tiza[^.]*(?:es inventado|son inventados)/.test(textoFicha) : textoFicha.length > 2000, 'y la ficha, si nombra el centro, dice que es inventado');
  const RE_CENTRO = /(?<![\p{L}])(?:Centro de Educación Básica|Instituto|Escuela|Jardín de Niños|Colegio) [A-ZÁÉÍÓÚ][\p{L}]+(?: (?:de|del|la|los) [\p{L}]+)*/gu;
  const centros = todo.filter(x => x[0] !== 'guion').map(([k, t]) => [k, (t.match(RE_CENTRO) || []).filter(c => !c.includes(CENTRO))]).filter(x => x[1].length).map(x => x[0] + ': ' + x[1][0]);
  ok(!centros.length, 'no se nombra ningún otro centro, que podría ser real', centros);

  /* ── 9 · el diagnóstico ────────────────────────────────────── */
  titulo('9 · El diagnóstico de entrada');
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
  ok(vf.length === 12 && ciertas >= vf.length * 0.35 && ciertas <= vf.length * 0.7, 'y el verdadero o falso no se inclina del todo a un lado', ciertas + ' de ' + vf.length);
  const temasD = C.temasDirectiva || [];
  const titulos = titulosGuia(pagina);
  const temasMal = temasD.filter(t => !t.nombre || normaMal(t.normas) || !titulos.includes(sitio(t.seccion))).map(t => t.id + ': ' + (normaMal(t.normas) || t.seccion));
  ok(temasD.map(t => t.id).join() === TEMAS.join() && !temasMal.length, 'los cuatro temas dicen su nombre, sus apartados y una tarjeta de Aprende que existe', temasMal);
  ok(/id="s-diagnostico"/.test(pagina) && /id="invita-diagnostico"/.test(pagina) && /La meta aquí es 100/.test(propio) && !/\b75\b/.test(propio), 'tiene su pestaña, se invita desde la primera tarjeta, dice que la meta es 100 y no habla de un 75');

  /* ── 10 · el laboratorio ───────────────────────────────────── */
  titulo('10 · El laboratorio: aplique el CNB en su centro');
  const malArmados = lab.filter(c => !(c.k && c.titulo && c.situacion && /^¿Qué (?:hace|responde) usted\?$/.test(c.pregunta) && Array.isArray(c.opciones) && c.opciones.length >= 3 && c.opciones.filter(o => o.ok).length === 1 && c.opciones.every(o => o.t && o.porque))).map(c => c.k);
  ok(lab.length >= 16 && !malArmados.length, 'cada caso trae su situación, su pregunta de usted («¿Qué hace usted?» o «¿Qué responde usted?»), una sola decisión correcta y la razón de cada opción (' + lab.length + ')', malArmados);
  ok(TEMAS.every(t => lab.filter(c => c.tema === t).length >= 4) && new Set(lab.map(c => c.k)).size === lab.length, 'hay cuatro casos o más de cada tema, y ninguno repite su clave', TEMAS.map(t => lab.filter(c => c.tema === t).length));
  const sitioBuena = [0, 1, 2].map(i => lab.filter(c => (c.opciones || []).findIndex(o => o.ok) === i).length);
  ok(lab.length >= 16 && Math.max(...sitioBuena) <= Math.ceil(lab.length * 0.45), 'la decisión correcta no está siempre en el mismo sitio', sitioBuena);
  /* El título del caso empieza por el apartado que el caso cita (y, si lleva
     letra, por ese inciso), y la razón de la decisión correcta dice de dónde
     sale: nombra el apartado, el capítulo o el inciso, o copia entre comillas
     las palabras del impreso. */
  const buenas = lab.map(c => ({ c, b: (c.opciones || []).find(o => o.ok) || {}, n: deNorma(c.norma) }));
  const nombra = (dice, ap) => (ap === TITULO_CAP_9 ? dice.includes('«' + TITULO_CAP_9 + '»') : /^cap\. /.test(ap) ? new RegExp('capítulo ' + ap.slice(5) + '(?!\\d)').test(dice) : new RegExp('(?<![\\d.])' + ap.replace(/\./g, '\\.') + '(?![\\d])').test(dice));
  const RE_TITULO_CASO = new RegExp('^CNB, (' + LOC + ')(?: ([a-n])\\))? · \\S');
  const sinApartado = buenas.filter(x => {
    const dice = String(x.b.t) + ' ' + String(x.b.porque);
    const t = RE_TITULO_CASO.exec(String(x.c.titulo));
    if (!t) return true;
    const suyos = partirAps(t[1]);
    if (!suyos.every(ap => x.n.aps.includes(ap))) return true;
    if (t[2] && !new RegExp('incisos? (?:[a-n]\\) y )?' + t[2] + '\\)').test(String(x.c.norma))) return true;
    return !(suyos.some(ap => nombra(dice, ap)) || (t[2] && new RegExp('inciso ' + t[2] + '\\)').test(dice)) || /«[^«»]{25,}»/.test(String(x.b.porque)));
  }).map(x => x.c.k);
  ok(lab.every(c => !normaMal(c.norma)) && !sinApartado.length, 'cada caso cita el apartado que lo resuelve, su título empieza por él y la razón de la decisión correcta lo nombra o copia sus palabras', sinApartado);
  const razonCambiada = buenas.map(x => [x.c.k, citasCambiadas(String(x.b.porque))]).filter(x => x[1].length).map(x => x[0] + ': ' + x[1][0]);
  ok(buenas.filter(x => /«/.test(String(x.b.porque))).length >= 12 && !razonCambiada.length, 'lo que la razón cita entre comillas son las palabras del impreso', razonCambiada);
  const casosPedidos = ['lab-instrumento', 'lab-ley-organica', 'lab-vygoysky', 'lab-once-objetivos', 'lab-autonomia', 'lab-ambitos', 'lab-pasos-local', 'lab-direccion', 'lab-ejes', 'lab-estandares'].filter(k => !lab.some(c => c.k === k));
  ok(!casosPedidos.length, 'están los casos de los cuatro bloques: el instrumento normativo, la ley derogada, «Vygoysky», los once objetivos, la autonomía, los ámbitos, los pasos del centro, la dirección, los ejes y los estándares', casosPedidos);
  ok(/Eso no sale del CNB\. /.test(propio) && /Así lo dice el CNB\. /.test(propio), 'el laboratorio responde con «así lo dice el CNB» o «eso no sale del CNB», no con lo que «debe» hacerse');
  ok(/🧪 Laboratorio: aplique el CNB en su centro/.test(textoPagina) && (C.laboratorioDirector || {}).titulo === 'Aplique el CNB en su centro', 'y la pestaña se llama como el laboratorio');

  /* ── 11 · qué falta para el 100 % ──────────────────────────── */
  titulo('11 · Al calificar, qué falta para el 100 %');
  ok(BANCOS_VIEJOS.concat(BANCOS_NUEVOS).every(b => (C[b] || []).length === 10) && C.EVAL_FORMAS === 30 && /Hay 50 formas distintas\./.test(textoPagina), 'ocho bancos de diez preguntas y 30 formas del banco de siempre: con el banco grande, las 50 formas que anuncia la pantalla');
  const sinSitio = examen.filter(it => !TEMAS.includes(it.tema) || !titulos.includes(sitio(it.estudia || it.fuente)) || !/^Guía \(Aprende\): /.test(it.estudia || it.fuente || '')).map(it => it.k);
  ok(examen.length === 80 && !sinSitio.length, 'cada pregunta del examen lleva su tema y dónde se estudia, y esa tarjeta existe en Aprende', sinSitio.slice(0, 5));
  ok(new Set(examen.map(it => it.k)).size === 80, 'y las 80 tienen su clave, sin repetir');
  const porTemaExamen = TEMAS.map(t => examen.filter(it => it.tema === t).length);
  ok(Math.min(...porTemaExamen) >= 14, 'los cuatro temas están en el examen, ninguno de relleno', porTemaExamen);
  /* El tema de una pregunta es el del apartado que cita. La portada, las
     referencias y el artículo 90 son del primer tema. */
  const temaCruzado = preguntas.filter(it => {
    const n = deNorma(it.norma);
    return !(n.aps.some(ap => TEMA_DE[it.tema] && TEMA_DE[it.tema].test(ap)) || (it.tema === 'nat' && n.fija));
  }).map(it => (it.k || it.q) + ' (' + it.tema + '): ' + it.norma);
  ok(!temaCruzado.length, 'y cada pregunta cita un apartado de su tema', temaCruzado.slice(0, 4));
  /* `cp-nueve-capitulos` pregunta cuántos capítulos tiene el CNB. Toda
     pregunta que nombra el capítulo 9, o cuya cita «CNB, cap. 9» se ve al
     responder (debajo de la pregunta, en el panel del 100 %, en el acierto
     del laboratorio), le sopla que hay al menos nueve. Esas citan el
     título del capítulo. Las tarjetas de estudio, la ficha y Recursos
     siguen diciendo «cap. 9»: no se responden. */
  const RE_PISTA_CAP_9 = /\bcap(?:\.|ítulo) ?9(?!\d)/i;
  const pistasBanco = preguntas.filter(it => RE_PISTA_CAP_9.test(JSON.stringify(it))).map(it => it.banco + ' ' + (it.k || it.q));
  ok(examen.some(it => it.k === 'cp-nueve-capitulos') && preguntas.filter(it => it.norma === 'CNB, ' + TITULO_CAP_9).length >= 5 && !pistasBanco.length,
    'ninguna pregunta, opción, razón, título de caso ni cita del examen, del diagnóstico o del laboratorio nombra el capítulo 9: cita su título, porque `cp-nueve-capitulos` pregunta cuántos capítulos tiene el CNB', pistasBanco);
  const tareaCentro = textoDe(pagina, 'tarea-mi-centro');
  const practicasCap = [['quiz', C.qzData], ['«¿Qué apartado lo resuelve?»', C.describeData], ['Generador de Tareas', C.identifyTaskDB], ['Generador de Tareas', C.classifyTaskDB]];
  const pistasPractica = practicasCap.filter(([, b]) => !Array.isArray(b) || !b.length).map(([d]) => d + ': no está')
    .concat(...practicasCap.map(([d, b]) => (b || []).filter(it => RE_PISTA_CAP_9.test(JSON.stringify(it))).map(it => d + ': ' + String(it.q || it.desc || it.s || it.w).slice(0, 70))))
    .concat(RE_PISTA_CAP_9.test(tareaCentro) || !tareaCentro.includes('(CNB, ' + TITULO_CAP_9 + ')') ? ['la tarea «mire su centro»'] : []);
  ok(!pistasPractica.length, 'ni las prácticas que se responden (quiz, «¿Qué apartado lo resuelve?», Generador de Tareas y la tarea «mire su centro») nombran el capítulo 9', pistasPractica);
  const flojos = criticos.filter(c => c.banco.length < 3).map(c => c.k);
  ok(!flojos.length && (C.critCaseQuestions || []).length >= 4, 'la prueba de Pensamiento Crítico va aparte y tiene sus seis bancos: caso, error, decisión, comparación, causa y efecto', flojos);
  ok(/despues\('gradeEval',ddPintaFalta\)/.test(propio) && /despues\('calcCritTotal',ddPintaFaltaCritica\)/.test(propio) && /id="faltaPanel"/.test(pagina) && /id="faltaCritPanel"/.test(pagina),
    'al calificar una y otra se pinta el panel de «qué falta»');
  ok(/'Lo dice: '\+f\.it\.norma\+'\. Se estudia en: '/.test(propio) && /le faltan '\+\(100-nota\)\+' puntos/.test(propio), 'que dice cuántos puntos faltan y el apartado de cada fallo');

  /* ── 12 · las secciones y Recursos ─────────────────────────── */
  titulo('12 · Las secciones, los detalles del impreso y Recursos');
  const sinSeccion = SECCIONES.filter(s => !new RegExp('<div class="sec[^"]*" id="' + s + '"').test(pagina) || !new RegExp('data-s="' + s + '"').test(pagina));
  ok(!sinSeccion.length, 'la página trae sus ' + SECCIONES.length + ' secciones, cada una con su pestaña', sinSeccion);
  const impreso = textoDe(pagina, 'asi-esta-impreso');
  const ASI = [/«Vygoysky»/, /«Jackes Dellors»/, /«Delors Jacques\. \(1996\)»/, /no lleva número impreso/, /«se apoyan en principio, fines, objetivos y fuentes»/, /«en base a las normativas y regulaciones generales»/, /«Pre Básica»/, /«0 – 3 años Primer Ciclo»/, /«1 a 3 Años de Edad»/, /«cuatro niveles»/, /«Orientan la capacidad permanente de docentes en servicio»/, /«Formación Ética y Ciudadana»/];
  ok(renglones(pagina, 'asi-esta-impreso').length === 10 && ASI.every(re => re.test(impreso)) && !citasMal(impreso, 'x').length && cuentaCitas(impreso) >= 10,
    'la lista «así está impreso» junta las palabras y las cifras que se copian tal cual, cada una con su documento y su apartado', ASI.filter(re => !re.test(impreso)).map(String).concat(citasMal(impreso, 'x')).slice(0, 2));
  const erratas = textoDe(pagina, 'docente-erratas');
  ok(renglones(pagina, 'docente-erratas').length === 10 && /imprime «Vygoysky»/.test(erratas) && /imprime «Jackes Dellors»/.test(erratas) && /llama «vigentes» a normas entre las que está la Ley Orgánica de Educación, derogada después/.test(erratas) && /imprime «en base a las normativas y regulaciones generales»/.test(erratas) && /imprime «Pre Básica»/.test(erratas) && /La misión cita las dos y no dice cuál es la errata\./.test(erratas) && /«Orientan la capacidad permanente de docentes en servicio»/.test(erratas) && !citasMal(erratas, 'x').length,
    'Recursos anota las diferencias de redacción, una por una: «Vygoysky», «Jackes Dellors», «vigentes», «en base a», «Pre Básica», las dos cifras de la Prebásica y «capacidad»', citasMal(erratas, 'x').slice(0, 2));
  const pendientes = textoDe(pagina, 'docente-pendientes');
  ok(/El acuerdo con que se aprobó el CNB de 2003\./.test(pendientes) && /Si existe un CNB posterior a la Ley Fundamental de Educación,/.test(pendientes) && /El texto de la Constitución de la República\./.test(pendientes) && /La vigencia de los documentos de Educación Media de 2025/.test(pendientes) && /La convocatoria y el temario del concurso de 2027/.test(pendientes) && /No se inventa\./.test(pendientes),
    'y las fuentes pendientes: el acuerdo que aprobó el CNB, si hay un CNB posterior, la Constitución, los documentos de Media de 2025 y el temario');
  const noDice = renglones(pagina, 'no-esta-en-el-cnb');
  ok(noDice.length >= 6 && /No dice con qué acuerdo se aprobó\./.test(noDice.join(' ')) && /No cita la Ley Fundamental de Educación, que es posterior\./.test(noDice.join(' ')), 'la tarjeta «lo que el CNB completo no dice» lo junta en Aprende (' + noDice.length + ')');
  ok(recursos.includes('../../' + FICHA), 'la misión enlaza su ficha desde Recursos');
  const VECINAS = ['../directiva-d01-concurso/d01-concurso.html', '../directiva-d04-ley-fundamental/d04-ley-fundamental.html', '../directiva-d08-pec-poa-pcc/d08-pec-poa-pcc.html', '../directiva-pec-guia-2008/pec-guia-2008.html', '../directiva-d14-evaluacion-0158/d14-evaluacion-0158.html', '../directiva-d03-estatuto/d03-estatuto.html', '../directiva-d09-funciones-archivo/d09-funciones-archivo.html'];
  ok(VECINAS.every(v => recursos.includes(v)) && VECINAS.every(v => a.existen[v] !== false), 'y las otras siete misiones del concurso, que existen', VECINAS.filter(v => !recursos.includes(v) || a.existen[v] === false));
  ok(/id="tarea-hoja-numeros"/.test(pagina) && /id="tarea-mi-centro"/.test(pagina), 'y la pestaña Tareas trae las dos tareas largas');
  const tablas = ['tabla-numeros', 'tabla-diferencias', 'tabla-ambitos', 'tabla-ejes-areas'].filter(id => filasDe(pagina, id).length < 3 || citasMal(conParrafos(bloque(pagina, id)), 'x').length);
  ok(!tablas.length, 'la sección «Punto por punto» trae los números, las diferencias con la Versión Sintetizada, los tres ámbitos y los ejes frente a las áreas, cada fila con su cita', tablas);

  /* ── 13 · el lenguaje ──────────────────────────────────────── */
  titulo('13 · De usted, sin guiones largos y sin marca de grado');
  const textos = { 'página': textoPagina, contenido: textoDatos, guion: propio, afianza: textoAfianza };
  const conGuion = Object.keys(textos).filter(k => /[—–]/.test(textos[k].replace(/0 – 3|3 – 6/g, '')));
  ok(!conGuion.length, 'ni un guion largo en la página, los datos, el guion ni «Afianza lo aprendido» (solo las rayas de «0 – 3» y «3 – 6», que son del impreso)', conGuion);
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
  okF(textoFicha.length > 2000 && !/[—–]/.test(textoFicha.replace(/0 – 3|3 – 6/g, '')) && !tutea(textoFicha) && /(?<![\p{L}])(?:usted|Abra|Póngase|Escriba|Complete)(?![\p{L}])/u.test(textoFicha), 'y en la ficha también: de usted y sin guiones largos', [tutea(textoFicha)].filter(Boolean));
  /* «II Ciclo de Educación Pre Básica», «tres ciclos de tres años» y «cada
     grado o curso» sí se leen: son palabras del CNB. Lo que no puede haber es
     la marca que dice para qué grado es la misión: la etiqueta «Grado:» o
     «Nivel:», el «6º» de las insignias del catálogo, un «misión para … grado»,
     ni un grado o un ciclo en el título o en la portada. */
  const marca = /\b(Grado|Nivel):|\d\s*\.?\s*º|\b(?:[Mm]isión|[Ff]icha|[Hh]oja|[Aa]ctividad)\b[^.]{0,25}\bpara (?:el |la )?(?:\d|primer|segundo|tercer|cuarto|quinto|sexto|séptimo|octavo|noveno|décimo|undécimo|duodécimo)[^.]{0,8}grado/;
  const portada = sinEtiquetas((/<title>[\s\S]*?<\/title>/.exec(pagina) || [''])[0] + ' ' + ((/<header class="hero"[\s\S]*?<\/header>/.exec(pagina) || [''])[0]));
  ok(!marca.test(textoPagina) && portada.length > 40 && !/\d\s*[°º]|\bgrado\b|\bciclo\b/i.test(portada), 'la pantalla no lleva una marca de grado, y la portada no dice «grado» ni «ciclo»', [marca.exec(textoPagina)].filter(Boolean).map(m => m[0]));
  const cabezaFicha = sinEtiquetas((ficha.match(/<div class="f-meta">[\s\S]*?<\/div>/g) || ['']).join(' '));
  okF(textoFicha.length > 2000 && !marca.test(textoFicha) && !/\d\s*[°º]|\bgrado\b|\bciclo\b/i.test(cabezaFicha), 'ni la hoja lleva una marca de grado', [marca.exec(textoFicha)].filter(Boolean).map(m => m[0]));

  /* ── 14 · la ficha ─────────────────────────────────────────── */
  titulo('14 · La ficha del maestro');
  const T = (C.TEXTOS || {}).titulo;
  ok(T === TITULO && pagina.includes('<title>' + T + ' |'), 'la página y el contenido llaman igual a la misión', T);
  okF(a.ficha.length > 2000 && textoFicha.includes('Misión ' + TITULO), 'la ficha está armada y lleva el nombre de la misión');
  okF(new RegExp('qr-mision-' + SLUG + '\\.png').test(ficha) && a.hayQr, 'trae el QR que vuelve a la misión, y el QR existe');
  const guionFicha = /<script\b[^>]*>/.exec(fichaHtml) || [''];
  okF(/src="\.\.\/js\/solo-docente\.js\?v=\d+"/.test(guionFicha[0]) && /<meta name="robots" content="noindex">/.test(fichaHtml), 'lleva el candado y pide que no la listen: sin cuenta no se abre', guionFicha[0]);
  okF(!/N\.º-Lista|Hoja del Docente|Juega la misión/.test(textoFicha) && /Abra la misión en su teléfono/.test(textoFicha), 'no pide número de lista ni habla de «la hoja del docente»: es de quien estudia');
  okF(/«Año 2003»/.test(textoFicha) && /69 hojas/.test(textoFicha) && /Una cita completa lleva dos cosas: documento y apartado\./.test(textoFicha) && /Versión Sintetizada/.test(textoFicha) && /CNB, portada interior/.test(textoFicha), 'dice su fuente: el CNB completo, «Año 2003», 69 hojas, y cómo se cita: documento y apartado');
  okF(/pendiente/i.test(textoFicha) && /con qué acuerdo se aprobó/.test(textoFicha) && /CNB posterior/.test(textoFicha) && /Constitución/.test(textoFicha) && /documentos de Educación Media/.test(textoFicha), 'y lo que queda pendiente: el acuerdo, un CNB posterior, la Constitución y los documentos de Media');
  const lineas = (ficha.match(/<div class="renglones">/g) || []).length;
  okF(lineas >= 1 && /Mi camino al 100 %/.test(textoFicha) && /Pauta de Respuestas/.test(textoFicha), 'trae un taller para escribir, la tabla del camino al 100 % y la pauta');

  /* ── 15 · el sello ─────────────────────────────────────────── */
  titulo('15 · El sello de la misión');
  /* Un solo sello para todo lo que la misión carga con versión: el motor,
     el contenido, lo de «Afianza lo aprendido» (sus guiones y su hoja) y
     el guion propio. Con dos sellos, un teléfono puede quedarse con la
     mitad nueva y la mitad vieja. */
  const selloDe = g => (new RegExp('<script src="' + g.replace(/[.\/]/g, '\\$&') + '\\?v=(\\d+)"').exec(pagina) || [])[1];
  const sellos = ['../../js/motor-mision.js', 'js/contenido.js'].concat(GUIONES_AFIANZA, ['js/d13-cnb-propio.js']).map(selloDe)
    .concat([(/<link rel="stylesheet" href="\.\.\/\.\.\/css\/afianza\.css\?v=(\d+)">/.exec(pagina) || [])[1]]);
  const delSw = +(/CACHE_NAME = 'meta-app-v(\d+)'/.exec(a.publicos['sw.js'] || '') || [])[1];
  ok(sellos.every(Boolean) && new Set(sellos).size === 1 && +sellos[0] <= delSw, 'el motor, el contenido, los guiones y la hoja de «Afianza lo aprendido» y el guion propio llevan el mismo sello, y no es mayor que el del service worker', { pagina: [...new Set(sellos)], sw: delSw });

  /* ── 16 · «Afianza lo aprendido» ───────────────────────────── */
  titulo('16 · «Afianza lo aprendido»: en su sitio, y con las reglas de texto de la misión');
  const iEval = pagina.indexOf('<div class="sec" id="s-evaluacion"'), iAf = pagina.indexOf('<div class="sec" id="s-afianza"'), iRec = pagina.indexOf('<div class="sec" id="s-recursos"');
  const seccion = iAf > 0 && iRec > iAf ? pagina.slice(iAf, iRec) : '';
  ok(iEval > 0 && iAf > iEval && iRec > iAf && /<div class="card ac-purple af-marco">/.test(seccion) && /<h2>🎯 Afianza lo aprendido<\/h2>/.test(seccion) && /<div id="afianzaD13"><\/div>/.test(seccion) && /onclick="openDiploma\(\)"/.test(seccion),
    'la sección s-afianza va entre Evaluación y Recursos, con su tarjeta, su caja y, al final, el botón de la Constancia');
  ok(/con su texto y su cita: el documento, el apartado y el inciso si lo tiene; las páginas están en Recursos\./.test(sinEtiquetas(seccion)), 'y dice qué lleva cada porqué: su texto y su cita, con el documento, el apartado y el inciso si lo tiene, y que las páginas están en Recursos');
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
  const enOrden = ['../../js/motor-mision.js', 'js/contenido.js'].concat(GUIONES_AFIANZA, ['js/d13-cnb-propio.js']);
  const lugares = enOrden.map(g => guiones.indexOf(g));
  const sinArchivo = PIEZAS_AFIANZA.filter(p => !a.piezasAfianza.includes(p + '.js'));
  ok(lugares.every((n, i) => n >= 0 && (!i || n > lugares[i - 1])) && !sinArchivo.length, 'la página carga la tolerancia, el núcleo, las 16 piezas y los datos de la sección, en ese orden, después del contenido y antes del guion propio, y cada archivo existe', enOrden.filter((g, i) => lugares[i] < 0).concat(sinArchivo));
  const hojas = (pagina.match(/<link rel="stylesheet" href="[^"]+"/g) || []).map(s => s.slice(29, -1).split('?')[0]);
  ok(hojas.indexOf('../../css/afianza.css') > hojas.indexOf('css/d13-cnb.css') && hojas.indexOf('css/d13-cnb.css') >= 0, 'y su hoja de estilos, después de la de la misión', hojas);
  ok(/const DD_LLAVE_AFIANZA='afianza_d13_v1';/.test(propio) && /const DD_PUNTOS_AFIANZA=2;/.test(propio) && /MetasAfianza\.montarSeccion\(el,window\.AFIANZA_D13,window\.AFIANZA_D13_META,\{/.test(propio) && /seccion:'s-afianza'/.test(propio) && /Esta sección no cargó\./.test(propio) && /MetasAfianza\.resumenPorTema\(window\.AFIANZA_D13,DD_LLAVE_AFIANZA\)/.test(propio),
    'el guion propio la monta con su llave (afianza_d13_v1) y dos puntos por actividad, suma su resumen por tema al panel del 100 %, y si no carga lo dice');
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
      a.svg['d13-marta.svg'] && a.svg['d13-marta.svg'] === a.retratoD01 ? [] : ['d13-marta.svg: no es copia exacta del retrato de D01']);
  ok(nombres.length === 16 && !malImg.length, 'la carpeta img/ trae los 16 dibujos que piden los datos, ni uno más, todos .svg propios y sin nada de fuera, y el retrato de Marta es el de D01', malImg.length ? malImg : nombres.length);
  /* Y las reglas de texto: «afianza» es una fuente más en las filas de
     arriba. Aquí solo se comprueba que de verdad se leyó algo. */
  ok(AF.acts.length === 16 && afianza.length >= 400 && frases.afianza.length >= 500 && Object.keys(a.svg).length === 16,
    'lo que se lee en sus 16 actividades y en sus dibujos pasó por las reglas de texto de la misión (las partes 2 a 6, la 8 y la 13), como una fuente más', frases.afianza.length);

  return filas;
}

/* ── leer lo de verdad ───────────────────────────────────────── */
function deVerdad() {
  const publicos = {};
  PUBLICOS.filter(existe).forEach(p => { publicos[p] = lee(p); });
  fs.readdirSync(path.join(RAIZ, 'js/data')).filter(f => f.endsWith('.js')).forEach(f => { publicos['js/data/' + f] = lee('js/data/' + f); });
  const hayPdf = {};
  Object.keys(PDFS).forEach(n => { hayPdf[n] = existe(PDFS[n]); });
  const pagina = lee(PAGINA);
  /* Las otras misiones que la página enlaza: si una se muda, el enlace queda
     roto y aquí se ve. */
  const existen = {};
  (pagina.match(/href="\.\.\/(?:directiva|docente)-[^"#?]*/g) || []).forEach(h => { const rel = h.slice(6); existen[rel] = existe(path.join(CARPETA, rel)); });
  return {
    pagina,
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
    /* La ficha se arma aparte. Si todavía no está, la sonda no revienta: sale
       roja en las filas de la ficha, que es lo que hay que ver. */
    ficha: existe(FICHA) ? lee(FICHA) : '',
    catalogo: lee('js/data/misiones.js'),
    maestro: lee(CATALOGO_MAESTRO),
    leeme: lee(LEEME),
    publicos,
    hayPdf,
    existen,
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
const H2_DOCE = '<h2>🧭 Los doce principios</h2>';
const H2_PRACTICA = '<h2 style="margin-top:0;">✍️ 23. Póngase a prueba</h2>';
/* Una frase nueva en una tarjeta de Aprende. */
const dice = frase => a => { a.pagina = cambia(a.pagina, H2_DOCE, H2_DOCE + '<p>' + frase + '</p>'); };
/* En la ficha, la frase se mete en la teoría: antes de la práctica. */
const diceFicha = frase => a => { a.ficha = cambia(a.ficha, H2_PRACTICA, '<p>' + frase + '</p>' + H2_PRACTICA); };
const TARJETA = "{w:'Correlación intersectorial',a:'";
const diceDato = frase => a => { a.contenido = cambia(a.contenido, TARJETA, TARJETA + frase + ' '); };
const MC_CORRELACION = "k:'mc-correlacion',tema:'rumbo',norma:'CNB, 2.6.1'";
const CP_DOCE = "k:'cp-doce-principios',tema:'rumbo',norma:'CNB, 2.5'";
const TF_LEGAL = "k:'tf-legal-no-cita-lfe',tema:'nat',norma:'CNB, 2.2, inciso a)'";
const URL_D09 = 'misiones/directiva-d09-funciones-archivo/d09-funciones-archivo.html';
const CITA_FINES = '📜 CNB, 2.3; Versión Sintetizada, apartado 2';
const FICHA_SI = true;
/* Cambia un trozo dentro del elemento con ese id: lo primero que encuentre
   después de su apertura. */
const enId = (id, de, a) => x => { x.pagina = cambia(x.pagina, new RegExp('(id="' + id + '"[\\s\\S]*?)' + de), '$1' + a); };
const enCaso = (k, de, a) => x => { x.contenido = cambia(x.contenido, new RegExp("(k:'" + k + "'[\\s\\S]*?)" + de), '$1' + a); };
/* En «Afianza lo aprendido», la frase se mete en el cierre de la memoria. */
const CIERRE_MEMORIA = '"cierre":"Marta separa las tarjetas: seis políticas, de la 2.6.1 a la 2.6.6."';
const diceAfianza = frase => a => { a.afianza = cambia(a.afianza, CIERRE_MEMORIA, '"cierre":"Marta separa las tarjetas. ' + frase + '"'); };
const BOTON_AFIANZA = /  <button class="nav-t"[^\n]*data-s="s-afianza"[^\n]*\n/;
/* Quita la primera fila o el primer renglón de una tabla o de una lista. */
const sinFila = id => enId(id, '<tr><td>[\\s\\S]*?<\\/tr>', '');
const sinRenglon = id => enId(id, '<li>[\\s\\S]*?<\\/li>', '');
/* Cambia el número de hoja de la primera cita que haya dentro de ese id. */
/* Cambia el primer apartado que cita la tabla por uno que no se leyó. */
const otroApartado = id => x => { x.pagina = cambia(x.pagina, new RegExp('(id="' + id + '"[\\s\\S]*?CNB, )\\d+(?:\\.\\d+)*'), '$1' + '4.2'); };
/* Solo de la pestaña Recursos en adelante. */
const enRecursos = (de, a) => x => { const i = x.pagina.indexOf('id="s-recursos"'); x.pagina = x.pagina.slice(0, i) + cambia(x.pagina.slice(i), de, a); };

const ENSAYOS = [
  /* 1 */
  ['la misión entra al catálogo del alumno', /no está en el catálogo del alumno/, a => { a.catalogo = cambia(a.catalogo, 'const MISSIONS = [', "const MISSIONS = [\n  { id: 9999, title: 'Currículo Nacional Básico', url: '" + PAGINA + "' },"); }],
  ['una ruta la toma como etapa', /ni en ninguna otra ruta/, a => { a.catalogo = cambia(a.catalogo, /const RUTAS = (\{|\[)/, m => m + (m.endsWith('{') ? " directiva: { nombre: 'Directiva' }," : " { id: 'directiva' },")); }],
  ['la portada la enlaza a la vista del alumno', /que abre el alumno o la familia/, a => { a.publicos['index.html'] += '<a href="' + PAGINA + '">D13</a>'; }],
  ['el índice público de fichas lista su ficha', /que abre el alumno o la familia/, a => { a.publicos['fichas/index.html'] += '<a href="ficha-' + SLUG + '.html">D13</a>'; }],
  ['el service worker la guarda para todos', /que abre el alumno o la familia/, a => { a.publicos['sw.js'] += "\n// '" + PAGINA + "'"; }],
  ['la misión se cuelga dos veces', /solo desde ella/, a => { a.maestro = cambia(a.maestro, "url: '" + URL_D09 + "'", "url: '" + PAGINA + "'"); }],
  ['en el área se le quita el «D13»', /título entero/, a => { a.maestro = cambia(a.maestro, "t: '" + TITULO_AREA + "'", "t: '" + TITULO + "'"); }],
  ['en el área deja de ir después de D04', /va después de D04/, a => { a.maestro = cambia(a.maestro, "t: 'D04 · ", "t: 'D99 · "); }],
  ['la página pierde el candado', /el primero de sus guiones/, a => { a.pagina = cambia(a.pagina, /<script src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }],
  ['la página deja que la listen los buscadores', /buscadores que no la listen/, a => { a.pagina = cambia(a.pagina, '<meta name="robots" content="noindex">', ''); }],
  ['la página pide una letra de fuera', /ningún CSS ni ninguna letra de fuera/, a => { a.pagina = cambia(a.pagina, '</head>', '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito"></head>'); }],
  ['la página le quita el zoom a quien lo necesita', /no le quita el zoom/, a => { a.pagina = cambia(a.pagina, 'width=device-width, initial-scale=1.0', 'width=device-width, initial-scale=1.0, user-scalable=no'); }],
  /* 2 */
  ['el CNB completo deja de estar entre las fuentes', /están en _dev\//, a => { a.hayPdf = Object.assign({}, a.hayPdf, { 'CNB completo': false }); }],
  ['el README de las fuentes calla esta misión', /README de las fuentes/, a => { a.leeme = a.leeme.split('misión D13').join('misión'); }],
  ['el README calla la regla de la hoja', /README de las fuentes/, a => { a.leeme = cambia(a.leeme, 'La hoja es el número impreso más uno', 'La hoja es otra'); }],
  ['la sección Aprende cambia el número de hojas del PDF', /presenta el documento/, enId('el-documento', '69 hojas', '70 hojas')],
  ['la sección Aprende calla que no es la Versión Sintetizada', /presenta el documento/, enId('el-documento', 'No lo confunda con la Versión Sintetizada\\.', '')],
  ['Recursos calla que cada dato se miró en la imagen', /Recursos lo repite/, enId('docente-referencia', 'miró cada dato en la imagen de la página', 'buscó cada dato')],
  ['la lista de páginas pone un apartado en otra hoja', /lista los apartados y las páginas/, enId('paginas-cnb', 'CNB, 2\\.1, pág\\. 13 impresa, hoja 14 del PDF:', 'CNB, 2.1, pág. 12 impresa, hoja 13 del PDF:')],
  ['se cita un acuerdo de otra misión', /ningún decreto ni acuerdo de otra misión/, dice('El Acuerdo Ejecutivo No. 1370-SE-2014 dice lo mismo.')],
  ['un dato se apoya en un manual del SACE', /manual del SACE/, diceDato('Según el manual del SACE, así se registra.')],
  ['una pregunta vuelve a citar la página', /cada pregunta del examen, del diagnóstico y del laboratorio/, a => { a.contenido = cambia(a.contenido, MC_CORRELACION, "k:'mc-correlacion',tema:'rumbo',norma:'CNB, 2.6.1, pág. 18 impresa, hoja 19 del PDF'"); }],
  ['una pregunta cita la política sin el documento', /cada pregunta del examen, del diagnóstico y del laboratorio/, a => { a.contenido = cambia(a.contenido, CP_DOCE, "k:'cp-doce-principios',tema:'rumbo',norma:'2.5'"); }],
  ['una pregunta se queda sin su cita', /cada pregunta del examen, del diagnóstico y del laboratorio/, a => { a.contenido = cambia(a.contenido, MC_CORRELACION, "k:'mc-correlacion',tema:'rumbo',norma:''"); }],
  ['una pregunta cita la página impresa', /cada pregunta del examen, del diagnóstico y del laboratorio/, a => { a.contenido = cambia(a.contenido, MC_CORRELACION, "k:'mc-correlacion',tema:'rumbo',norma:'CNB, 2.6.1, pág. 18'"); }],
  ['una pregunta cita un inciso que el apartado 2.2 no tiene', /cada pregunta del examen, del diagnóstico y del laboratorio/, a => { a.contenido = cambia(a.contenido, TF_LEGAL, "k:'tf-legal-no-cita-lfe',tema:'nat',norma:'CNB, 2.2, inciso k)'"); }],
  ['una pregunta cita un apartado que no se leyó', /cada pregunta del examen, del diagnóstico y del laboratorio/, a => { a.contenido = cambia(a.contenido, MC_CORRELACION, "k:'mc-correlacion',tema:'rumbo',norma:'CNB, 4.2'"); }],
  ['un dato cita un apartado que no se leyó', /ningún dato cita un apartado/, diceDato('(CNB, 4.2)')],
  ['un dato cita un inciso que el apartado 2.5 no tiene', /ningún dato cita un apartado/, diceDato('(CNB, 2.5, inciso n))')],
  ['la pantalla cita un apartado que no se leyó', /^ni la pantalla cita mal/, dice('CNB, 4.2.')],
  ['la pantalla cita una política que no existe', /^ni la pantalla cita mal/, dice('CNB, 2.6.7.')],
  ['la pantalla cita un inciso que el apartado 2.5 no tiene', /^ni la pantalla cita mal/, dice('CNB, 2.5, inciso n).')],
  ['la pantalla cita un apartado de la Versión Sintetizada que no se leyó', /^ni la pantalla cita mal/, dice('Versión Sintetizada, apartado 9.')],
  ['la pantalla vuelve a poner las referencias en una hoja', /^ni la pantalla cita mal/, dice('CNB, referencias bibliográficas, hoja 67 del PDF.')],
  ['la pantalla vuelve a poner el artículo 90 en una hoja', /^ni la pantalla cita mal/, dice('Ley Fundamental de Educación, art. 90, numeral 1), hoja 16 del PDF.')],
  ['el guion cita un apartado que no se leyó', /^ni el guion de la misión cita mal$/, a => { a.propio += "\nconst ddPrueba='CNB, 4.2';"; }],
  ['la ficha cita un apartado que no se leyó', /^ni la ficha cita mal/, diceFicha('CNB, 4.2.'), FICHA_SI],
  ['una tarjeta de Aprende pierde su cita', /cada tarjeta de Aprende termina/, a => { a.pagina = cambia(a.pagina, '<p class="fuente-guia">' + CITA_FINES + '.</p>', ''); }],
  ['una tarjeta de Aprende cita un apartado que no se leyó', /cada tarjeta de Aprende termina/, a => { a.pagina = cambia(a.pagina, CITA_FINES + '.</p>', CITA_FINES.replace('CNB, 2.3', 'CNB, 4.2') + '.</p>'); }],
  ['una tarjeta de Aprende vuelve a citar la página', /cada tarjeta de Aprende termina/, a => { a.pagina = cambia(a.pagina, CITA_FINES + '.</p>', CITA_FINES.replace('CNB, 2.3', 'CNB, 2.3, pág. 16 impresa, hoja 17 del PDF') + '.</p>'); }],
  ['la misión enlaza el PDF de la carpeta de fuentes', /carpeta de fuentes/, dice('<a href="../../_dev/dcnb-pdf/cnb-2003-completo.pdf">PDF</a>')],
  /* 3 */
  ['a la definición se le quita el «y/o»', /la definición del apartado 2\.1/, enId('que-es', 'ciclos y\\/o modalidades', 'ciclos y modalidades')],
  ['al primer fin se le pone el verbo en plural', /los cuatro fines van enteros/, enId('lista-fines', 'para que pueda realizar', 'para que puedan realizar')],
  ['la lista de objetivos pierde uno', /los once objetivos van enteros/, sinRenglon('lista-objetivos')],
  ['los fundamentos cambian de orden', /los nueve fundamentos van en su orden/, enId('tabla-fundamentos', 'a\\) Legales', 'a) Filosóficos')],
  ['a un principio se le cambia el nombre', /los doce principios, cada uno con su letra/, enId('tabla-principios', 'd\\) Autonomía', 'd) Libertad')],
  ['la tabla de políticas pierde una', /las seis políticas, con su número/, sinFila('tabla-politicas')],
  ['la sexta política se cita como otra', /las seis políticas, con su número/, enId('tabla-politicas', 'CNB, 2\\.6\\.6', 'CNB, 2.6.5')],
  ['el perfil docente pierde un rasgo', /los nueve rasgos del Perfil/, sinRenglon('lista-perfil')],
  ['al ámbito nacional se le corrige el «en base a»', /los tres ámbitos de concreción van con su número/, enId('los-tres-ambitos', 'en base a las normativas', 'con base en las normativas')],
  ['a una etapa de la participación se le quitan palabras', /las cinco estrategias del ámbito local/, enId('lista-etapas', 'Exploración inicial de la comunidad\\.', 'Exploración de la comunidad.')],
  ['en la obligatoriedad se junta «Prebásica»', /los cuatro elementos y la frase de la obligatoriedad/, enId('elementos', 'II Ciclo de Educación Pre Básica', 'II Ciclo de Educación Prebásica')],
  ['a los ejes se les quita el «propiamente dichas»', /los ejes transversales: «no son áreas/, enId('ejes', 'no son áreas curriculares propiamente dichas', 'no son áreas curriculares')],
  ['a una utilidad de los estándares se le «arregla» la palabra', /las catorce utilidades de los estándares/, enId('lista-utilidades', 'Orientan la capacidad permanente', 'Orientan la capacitación permanente')],
  ['se cambia la frase de la rendición de cuentas', /las dos frases de los estándares/, enId('estandares', 'La rendición de cuentas implica', 'La rendición de cuentas exige')],
  ['el capítulo 9 pierde una fila', /el capítulo 9 reparte quién hace qué/, sinFila('tabla-quien-hace-que')],
  ['en la cita del fundamento psicológico se escribe «Vygotsky»', /el cierre del fundamento psicológico/, enId('pilares', 'Bruner y Vygoysky y a partir', 'Bruner y Vygotsky y a partir')],
  ['la pantalla deja de avisar cómo se copia «Vygoysky»', /avisa de los dos nombres como están impresos/, a => { a.pagina = cambia(a.pagina, 'con sus propias palabras, escriba Vygotsky.', ''); }],
  ['un dato cita el fundamento con el apellido «arreglado»', /nadie afirma una letra «arreglada»/, diceDato('El fundamento se apoya en Piaget, Bruner y Vygotsky.')],
  ['un dato corrige «Jackes Dellors» dentro de la cita', /nadie afirma una letra «arreglada»/, diceDato('La comisión presidida por Jacques Delors propuso los pilares.')],
  ['la ficha cita el fundamento con el apellido «arreglado»', /ni la teoría de la ficha arregla una letra/, diceFicha('Se apoya en Piaget, Bruner y Vygotsky.'), FICHA_SI],
  ['una cita entre comillas se salta palabras del impreso', /toda cita entre comillas que empieza como un texto del impreso/, dice('«El Currículo Nacional Básico (CNB) es el instrumento que orienta la educación».')],
  ['la ficha cambia una cita del impreso', /las citas entre comillas de la ficha/, diceFicha('«El Currículo Nacional Básico (CNB) es el instrumento que orienta la educación».'), FICHA_SI],
  /* 4 */
  ['al fundamento legal se le cambia la ley que cita', /el fundamento legal va como está impreso/, enId('fundamento-legal', 'Ley Orgánica de Educación, reglamentos educativos', 'Ley Fundamental de Educación, reglamentos educativos')],
  ['el aviso calla qué artículo lo dice', /justo debajo va el aviso/, a => { a.pagina = a.pagina.split(CITAS_FIJAS[2]).join('Ley Fundamental de Educación'); }],
  ['al artículo 90 se le quita una de sus excepciones', /justo debajo va el aviso/, enId('aviso-ley-organica', 'XIV “De los Archivos Nacionales” y ', '')],
  ['una tarjeta da por vigente la Ley Orgánica de Educación', /nadie afirma que la Ley Orgánica de Educación esté vigente/, dice('La Ley Orgánica de Educación sigue vigente en los centros.')],
  ['el examen deja de preguntar qué artículo la derogó', /preguntan por el aviso/, a => { a.contenido = cambia(a.contenido, "k:'mc-articulo-90'", "k:'mc-otro-articulo'"); }],
  ['el examen da por cierto que el CNB cita la Ley Fundamental', /preguntan por el aviso/, a => { a.contenido = cambia(a.contenido, "a:false,k:'tf-legal-no-cita-lfe'", "a:true,k:'tf-legal-no-cita-lfe'"); }],
  ['se cita otro artículo de la Ley Fundamental de Educación', /solo se cita el artículo 90/, dice('El artículo 20 de la Ley Fundamental de Educación ordena los niveles.')],
  ['la ficha pierde el aviso de la ley derogada', /la ficha lleva el mismo aviso/, a => { a.ficha = cambia(a.ficha, /Aviso obligatorio\./g, 'Nota.'); }, FICHA_SI],
  /* 5 */
  ['la tabla de los números pierde una cuenta', /la tabla de los números trae las trece cuentas/, sinFila('tabla-numeros')],
  ['una tarjeta dice que el CNB tiene cuatro objetivos', /quien dice «cuatro objetivos» o «cuatro políticas»/, dice('El CNB tiene cuatro objetivos.')],
  ['un dato dice que el CNB tiene cuatro políticas', /quien dice «cuatro objetivos» o «cuatro políticas»/, diceDato('El CNB tiene cuatro políticas.')],
  ['la ficha dice que el CNB tiene cuatro objetivos', /y la ficha también: «Once, no cuatro»/, diceFicha('El CNB tiene cuatro objetivos.'), FICHA_SI],
  ['la tarjeta de los objetivos calla en qué se queda corta la Versión Sintetizada', /avisan en qué se queda corta/, enId('objetivos', 'Once, no cuatro\\.', 'Once.')],
  ['la tabla de diferencias pierde una', /pone las seis diferencias frente a frente/, sinFila('tabla-diferencias')],
  ['la tabla de diferencias cita mal la Versión Sintetizada', /pone las seis diferencias frente a frente/, enId('tabla-diferencias', '\\(apartado 5\\)', '(apartado 7)')],
  ['el examen cambia la cuenta de los principios', /el examen pregunta las cuentas/, a => { a.contenido = cambia(a.contenido, "a:'doce',acc:['doce','12'],k:'cp-doce-principios'", "a:'diez',acc:['diez','10'],k:'cp-doce-principios'"); }],
  /* 6 */
  ['se desarrolla una teoría del aprendizaje', /no se desarrollan las teorías del aprendizaje/, dice('La zona de desarrollo próximo es la distancia entre lo que el alumno hace solo y lo que hace con ayuda.')],
  ['la tarjeta de los fundamentos calla que las teorías son de otra misión', /no se desarrollan las teorías del aprendizaje/, enId('fundamentos', 'no se desarrollan aquí: son tema de otra misión', 'se verán después')],
  ['la ficha desarrolla una teoría del aprendizaje', /ni la ficha desarrolla una teoría/, diceFicha('El constructivismo sostiene que cada quien construye lo que sabe.'), FICHA_SI],
  ['se cita un artículo de la Constitución', /de la Constitución solo se dice qué capítulo/, dice('La Constitución de la República lo ordena en su artículo 151.')],
  ['se repite la lista del apartado 9.1', /la lista del apartado 9\.1 no se repite/, enId('quien-hace-que', 'Esa lista no se repite aquí', 'Esa lista es esta')],
  ['la tarjeta de la adecuación calla que la diversidad es de otra misión', /cada tarjeta lo dice/, enId('adecuacion', 'aquí no se rehace', 'aquí se resume')],
  ['una tarjeta habla de «el director»', /habla de «el director»: la palabra solo va entre comillas/, dice('El director es responsable de la ejecución curricular.')],
  ['la ficha habla de «el director»', /ni la teoría de la ficha habla de «el director»/, diceFicha('El director firma el plan.'), FICHA_SI],
  ['el laboratorio calla que el CNB no escribe «el director»', /dicen que el CNB escribe «La Dirección del centro educativo»/, a => { a.contenido = cambia(a.contenido, 'no escribe «el director»: en su capítulo 9 habla de «La Dirección del centro educativo»', 'habla de la dirección'); }],
  /* 7 */
  ['la lectura previa pierde el enlace a «Leer una expectativa de logro»', /la tarjeta de lectura previa va al inicio/, enId('lectura-previa', '\\.\\.\\/docente-leer-expectativa\\/leer-expectativa\\.html', '#')],
  ['la lectura previa se va de la sección Aprende', /la tarjeta de lectura previa va al inicio/, a => { a.pagina = cambia(a.pagina, 'id="lectura-previa"', 'id="lectura-otra"'); }],
  ['D04 deja de ir «solo como referencia»', /van solo como referencia/, enId('lectura-previa', 'Solo como referencia', 'También')],
  ['Recursos deja de enlazar «CNB, DCNB y programación»', /Recursos vuelve a enlazar las dos lecturas previas/, enRecursos(/\.\.\/docente-cnb-dcnb-programacion\/cnb-dcnb-programacion\.html/g, '#')],
  /* 8 */
  ['el laboratorio calla que el centro es inventado', /Loma de Tiza es inventado/, a => { a.pagina = cambia(a.pagina, 'Ese centro es inventado:', 'Ese centro es así:'); }],
  ['la ficha nombra el centro sin decir que es inventado', /la ficha, si nombra el centro/, a => { a.ficha = cambia(a.ficha, /es inventado|son inventados/g, 'son así'); }, FICHA_SI],
  ['se nombra otro centro, que podría ser real', /ningún otro centro/, dice('Así pasó en la Escuela Francisco Morazán.')],
  /* 9 */
  ['el diagnóstico pierde una pregunta', /^son 40 preguntas$/, a => { a.contenido = cambia(a.contenido, /\n  \{k:'dg-a-01'[^\n]*\n/, '\n'); }],
  ['una pregunta del diagnóstico cambia de tema', /diez por tema, mixtas/, a => { a.contenido = cambia(a.contenido, "k:'dg-a-01',tema:'nat'", "k:'dg-a-01',tema:'rumbo'"); }],
  ['dos preguntas del diagnóstico llevan la misma clave', /cada una con su clave/, a => { a.contenido = cambia(a.contenido, "k:'dg-a-02'", "k:'dg-a-01'"); }],
  ['el diagnóstico copia una pregunta del examen', /ninguna es una pregunta del examen/, enCaso('dg-a-01', "q:'[^']*'", "q:'¿Qué artículo de la Ley Fundamental de Educación derogó la Ley Orgánica de Educación?'")],
  ['la correcta del diagnóstico cae siempre en la misma letra', /ninguna letra pasa del 40 %/, a => { a.contenido = cambia(a.contenido, /(k:'dg-[abcd]-\d\d',tema:'\w+',tipo:'sel',[^\n]*\],a:)\d/g, '$10'); }],
  ['todo el verdadero o falso del diagnóstico es verdadero', /no se inclina del todo a un lado/, a => { a.contenido = cambia(a.contenido, /(k:'dg-[abcd]-\d\d',tema:'\w+',tipo:'vf',[^\n]*,a:)(?:true|false)/g, '$1true'); }],
  ['un tema manda a una tarjeta que no existe', /los cuatro temas dicen su nombre/, a => { a.contenido = cambia(a.contenido, "seccion:'Guía (Aprende): Los tres ámbitos de concreción'", "seccion:'Guía (Aprende): Los ámbitos'"); }],
  ['un tema cita apartados que no se leyeron', /los cuatro temas dicen su nombre/, a => { a.contenido = cambia(a.contenido, "normas:'CNB, 2.3 a 2.6'", "normas:'CNB, 2.3 a 4.2'"); }],
  ['un tema vuelve a citar sus páginas', /los cuatro temas dicen su nombre/, a => { a.contenido = cambia(a.contenido, "normas:'CNB, 2.3 a 2.6'", "normas:'CNB, 2.3 a 2.6, págs. 16 a 19 impresas, hojas 17 a 20 del PDF'"); }],
  ['el diagnóstico nombra un listón de aprobado', /no habla de un 75/, a => { a.propio += "\nconst ddListon='Se aprueba con 75.';"; }],
  /* 10 */
  ['un caso tiene dos decisiones correctas', /una sola decisión correcta y la razón/, enCaso('lab-instrumento', 'ok:false', 'ok:true')],
  ['un caso pregunta qué «debe» hacerse', /una sola decisión correcta y la razón/, enCaso('lab-instrumento', "pregunta:'¿Qué hace usted\\?'", "pregunta:'¿Qué debe hacer?'")],
  ['un tema se queda sin casos', /cuatro casos o más de cada tema/, a => { a.contenido = cambia(a.contenido, /tema:'concr',titulo:/g, "tema:'estr',titulo:"); }],
  ['un caso cita un apartado que no es el de su título', /cada caso cita el apartado que lo resuelve/, enCaso('lab-autonomia', "norma:'CNB, 2\\.5, inciso d\\)'", "norma:'CNB, 2.4'")],
  ["la pregunta mc-pone-en-practica vuelve a nombrar el capítulo 9", /nombra el capítulo 9: cita su título/, a => { a.contenido = cambia(a.contenido, "q:'Según «Sistemas de Apoyo a la Ejecución Curricular», ¿qué hace el centro", "q:'Según el capítulo 9, ¿qué hace el centro"); }],
  ["la cita de mc-pone-en-practica vuelve a ser «CNB, cap. 9»", /nombra el capítulo 9: cita su título/, a => { a.contenido = cambia(a.contenido, "ejecución curricular',tema:'concr',norma:'CNB, Sistemas de Apoyo a la Ejecución Curricular'},", "ejecución curricular',tema:'concr',norma:'CNB, cap. 9'},"); }],
  ["la pregunta mc-nivel-central vuelve a nombrar el capítulo 9", /nombra el capítulo 9: cita su título/, a => { a.contenido = cambia(a.contenido, "q:'Según «Sistemas de Apoyo a la Ejecución Curricular», ¿quién es el responsable", "q:'Según el capítulo 9, ¿quién es el responsable"); }],
  ["la cita de mc-nivel-central vuelve a ser «CNB, cap. 9»", /nombra el capítulo 9: cita su título/, a => { a.contenido = cambia(a.contenido, "k:'mc-nivel-central',tema:'concr',norma:'CNB, Sistemas de Apoyo a la Ejecución Curricular'", "k:'mc-nivel-central',tema:'concr',norma:'CNB, cap. 9'"); }],
  ["la cita de cp-liderazgo-academico vuelve a ser «CNB, cap. 9»", /nombra el capítulo 9: cita su título/, a => { a.contenido = cambia(a.contenido, "k:'cp-liderazgo-academico',tema:'concr',norma:'CNB, Sistemas de Apoyo a la Ejecución Curricular'", "k:'cp-liderazgo-academico',tema:'concr',norma:'CNB, cap. 9'"); }],
  ["la pregunta dg-c-04 vuelve a nombrar el capítulo 9", /nombra el capítulo 9: cita su título/, a => { a.contenido = cambia(a.contenido, "q:'Según «Sistemas de Apoyo a la Ejecución Curricular», ¿quién tiene la responsabilidad", "q:'Según el capítulo 9, ¿quién tiene la responsabilidad"); }],
  ["la cita de dg-c-04 vuelve a ser «CNB, cap. 9»", /nombra el capítulo 9: cita su título/, a => { a.contenido = cambia(a.contenido, "a:2,norma:'CNB, Sistemas de Apoyo a la Ejecución Curricular'}", "a:2,norma:'CNB, cap. 9'}"); }],
  ["el título del caso lab-direccion vuelve a ser «CNB, cap. 9»", /nombra el capítulo 9: cita su título/, a => { a.contenido = cambia(a.contenido, "titulo:'CNB, Sistemas de Apoyo a la Ejecución Curricular · La responsabilidad", "titulo:'CNB, cap. 9 · La responsabilidad"); }],
  ["una razón equivocada de lab-direccion vuelve a decir «El capítulo 9 da…»", /nombra el capítulo 9: cita su título/, a => { a.contenido = cambia(a.contenido, "porque:'«Sistemas de Apoyo a la Ejecución Curricular» da a la Dirección Distrital", "porque:'El capítulo 9 da a la Dirección Distrital"); }],
  ["una razón equivocada de lab-direccion vuelve a decir «El capítulo 9 nombra…»", /nombra el capítulo 9: cita su título/, a => { a.contenido = cambia(a.contenido, "porque:'«Sistemas de Apoyo a la Ejecución Curricular» nombra a la Dirección del centro", "porque:'El capítulo 9 nombra a la Dirección del centro"); }],
  ["la opción correcta de lab-direccion vuelve a decir «Le leo el capítulo 9»", /nombra el capítulo 9: cita su título/, a => { a.contenido = cambia(a.contenido, "{t:'Le leo lo que dice «Sistemas de Apoyo a la Ejecución Curricular»: la Dirección", "{t:'Le leo el capítulo 9: la Dirección"); }],
  ["la razón correcta de lab-direccion vuelve a decir «Es el capítulo 9»", /nombra el capítulo 9: cita su título/, a => { a.contenido = cambia(a.contenido, "porque:'Lo dice «Sistemas de Apoyo a la Ejecución Curricular»: «La Dirección", "porque:'Es el capítulo 9: «La Dirección"); }],
  ["la cita de lab-direccion vuelve a ser «CNB, cap. 9»", /nombra el capítulo 9: cita su título/, a => { a.contenido = cambia(a.contenido, "],norma:'CNB, Sistemas de Apoyo a la Ejecución Curricular'},", "],norma:'CNB, cap. 9'},"); }],
  ["el quiz vuelve a citar «(CNB, cap. 9)»", /nombran el capítulo 9/, a => { a.contenido = cambia(a.contenido, "centro educativo? (CNB, Sistemas de Apoyo a la Ejecución Curricular)'", "centro educativo? (CNB, cap. 9)'"); }],
  ["una opción equivocada de «¿Qué apartado lo resuelve?» vuelve a ser «CNB, cap. 9»", /nombran el capítulo 9/, a => { a.contenido = cambia(a.contenido, "opts:['CNB, 3.3','CNB, 2.10','CNB, Sistemas de Apoyo a la Ejecución Curricular','CNB, 2.6.5']", "opts:['CNB, 3.3','CNB, 2.10','CNB, cap. 9','CNB, 2.6.5']"); }],
  ["la respuesta de «¿Qué apartado lo resuelve?» vuelve a ser «CNB, cap. 9»", /nombran el capítulo 9/, a => { a.contenido = cambia(a.contenido, "ans:'CNB, Sistemas de Apoyo a la Ejecución Curricular',opts:['CNB, 2.8','CNB, 2.9','CNB, Sistemas de Apoyo a la Ejecución Curricular','CNB, cap. 3']", "ans:'CNB, cap. 9',opts:['CNB, 2.8','CNB, 2.9','CNB, cap. 9','CNB, cap. 3']"); }],
  ["una respuesta del Generador de Tareas vuelve a citar «(CNB, cap. 9)»", /nombran el capítulo 9/, a => { a.contenido = cambia(a.contenido, "cumplimiento escolar» (CNB, Sistemas de Apoyo a la Ejecución Curricular)'}", "cumplimiento escolar» (CNB, cap. 9)'}"); }],
  ["una cita del Generador de Tareas vuelve a ser «CNB, cap. 9»", /nombran el capítulo 9/, a => { a.contenido = cambia(a.contenido, "n:'CNB, Sistemas de Apoyo a la Ejecución Curricular',g:'Al Centro Educativo", "n:'CNB, cap. 9',g:'Al Centro Educativo"); }],
  ["la tarea «mire su centro» vuelve a citar «(CNB, cap. 9)»", /nombran el capítulo 9/, a => { a.pagina = cambia(a.pagina, "gestión educativa (CNB, Sistemas de Apoyo a la Ejecución Curricular)</div>", "gestión educativa (CNB, cap. 9)</div>"); }],
  ['el título de un caso nombra otro apartado', /cada caso cita el apartado que lo resuelve/, a => { a.contenido = cambia(a.contenido, "titulo:'CNB, 2.9 · Los tres ámbitos'", "titulo:'CNB, 2.8 · Los tres ámbitos'"); }],
  ['el título de un caso nombra otro inciso', /cada caso cita el apartado que lo resuelve/, a => { a.contenido = cambia(a.contenido, "titulo:'CNB, 2.5 d) · Autonomía'", "titulo:'CNB, 2.5 f) · Autonomía'"); }],
  ['la razón de un caso cambia las palabras del impreso', /lo que la razón cita entre comillas/, enCaso('lab-correlacion', 'en particular los siguientes sectores', 'en especial los siguientes sectores')],
  ['el laboratorio pierde el caso de la Dirección', /están los casos de los cuatro bloques/, a => { a.contenido = cambia(a.contenido, "k:'lab-direccion'", "k:'lab-otro'"); }],
  ['el laboratorio vuelve a hablar de lo que «debe» hacerse', /no con lo que «debe»/, a => { a.propio = cambia(a.propio, "'Eso no sale del CNB. '+op.porque", "'Debe hacerse otra cosa. '+op.porque"); }],
  ['el laboratorio se llama distinto en los datos y en la pestaña', /se llama como el laboratorio/, a => { a.contenido = cambia(a.contenido, "titulo:'Aplique el CNB en su centro'", "titulo:'Aplique el currículo'"); }],
  /* 11 */
  ['una pregunta del examen manda a una tarjeta que no existe', /esa tarjeta existe en Aprende/, a => { a.contenido = cambia(a.contenido, CP_DOCE + ",estudia:'Guía (Aprende): Los doce principios'", CP_DOCE + ",estudia:'Guía (Aprende): Los principios'"); }],
  ['una pregunta del examen se queda sin tema', /esa tarjeta existe en Aprende/, a => { a.contenido = cambia(a.contenido, "k:'cp-doce-principios',tema:'rumbo'", "k:'cp-doce-principios',tema:'otro'"); }],
  ['un banco del examen pierde una pregunta', /ocho bancos de diez/, a => { a.contenido = cambia(a.contenido, /\n  \{[^\n]*k:'cp-doce-principios'[^\n]*\n/, '\n'); }],
  ['la pantalla deja de anunciar las 50 formas', /ocho bancos de diez/, a => { a.pagina = cambia(a.pagina, 'Hay <strong>50 formas</strong> distintas.', 'Hay varias formas.'); }],
  ['una pregunta cita un apartado de otro tema', /cada pregunta cita un apartado de su tema/, a => { a.contenido = cambia(a.contenido, "k:'mc-correlacion',tema:'rumbo'", "k:'mc-correlacion',tema:'estr'"); }],
  ['la prueba crítica se queda sin su banco de efectos', /sus seis bancos/, a => { a.contenido = cambia(a.contenido, /const critEffectBank=\[[\s\S]*?\n\];/, 'const critEffectBank=[];'); }],
  ['al calificar ya no se pinta qué falta', /se pinta el panel/, a => { a.propio = cambia(a.propio, "despues('gradeEval',ddPintaFalta);", ''); }],
  ['el panel calla el apartado de cada fallo', /y el apartado de cada fallo/, a => { a.propio = cambia(a.propio, "'Lo dice: '+f.it.norma+'. Se estudia en: '", "'Se estudia en: '"); }],
  /* 12 */
  ['la página pierde la pestaña del laboratorio', /cada una con su pestaña/, a => { a.pagina = cambia(a.pagina, /data-s="s-lab"/, 'data-s="s-otra"'); }],
  ['«así está impreso» calla el «Jackes Dellors»', /la lista «así está impreso»/, enId('asi-esta-impreso', '«Jackes Dellors»', '«Delors»')],
  ['«así está impreso» cita un apartado que no se leyó', /la lista «así está impreso»/, otroApartado('asi-esta-impreso')],
  ['Recursos calla el «Vygoysky»', /Recursos anota las diferencias de redacción/, enId('docente-erratas', 'imprime «Vygoysky»', 'imprime otro apellido')],
  ['Recursos dice cuál de las dos cifras de la Prebásica es la errata', /Recursos anota las diferencias de redacción/, enId('docente-erratas', 'La misión cita las dos y no dice cuál es la errata\\.', 'La errata es la del rótulo.')],
  ['Recursos deja de anotar que falta el acuerdo que aprobó el CNB', /y las fuentes pendientes/, enId('docente-pendientes', 'El acuerdo con que se aprobó el CNB de 2003\\.', 'Otra cosa.')],
  ['Recursos deja de anotar que no se sabe si hay un CNB posterior', /y las fuentes pendientes/, enId('docente-pendientes', 'Si existe un CNB posterior a la Ley Fundamental de Educación,', 'Si existe otro documento,')],
  ['Recursos deja de anotar la vigencia de los documentos de Media de 2025', /y las fuentes pendientes/, enId('docente-pendientes', 'La vigencia de los documentos de Educación Media de 2025', 'Otros documentos')],
  ['la tarjeta de lo que el CNB no dice calla el acuerdo', /lo que el CNB completo no dice/, enId('no-esta-en-el-cnb', 'No dice con qué acuerdo se aprobó\\.', 'No se sabe.')],
  ['la misión deja de enlazar su ficha', /enlaza su ficha desde Recursos/, a => { a.pagina = a.pagina.split('../../' + FICHA).join('#'); }],
  ['Recursos deja de enlazar D09', /otras siete misiones del concurso/, a => { a.pagina = a.pagina.split('../directiva-d09-funciones-archivo/d09-funciones-archivo.html').join('#'); }],
  ['una misión enlazada se muda de carpeta', /otras siete misiones del concurso/, a => { a.existen = Object.assign({}, a.existen, { '../directiva-d04-ley-fundamental/d04-ley-fundamental.html': false }); }],
  ['la pestaña Tareas pierde una tarea larga', /las dos tareas largas/, a => { a.pagina = cambia(a.pagina, 'id="tarea-mi-centro"', 'id="tarea-otra"'); }],
  ['una tabla de «Punto por punto» cita un apartado que no se leyó', /la sección «Punto por punto» trae/, otroApartado('tabla-ejes-areas')],
  /* 13 */
  ['se cuela un guion largo', /ni un guion largo/, diceDato('Los fines — cuatro.')],
  ['una tarjeta tutea', /se le habla de usted/, dice('Aquí tienes los doce principios.')],
  ['el guion deja de corregir una frase de tú del motor', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.propio = cambia(a.propio, "  ['Selecciona una respuesta.','Seleccione una respuesta.'],\n", ''); }],
  ['una corrección del guion vuelve a tutear', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.propio = cambia(a.propio, "'Seleccione una opción.'", "'Elige una opción.'"); }],
  ['el motor cambia una frase y la corrección queda sin efecto', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.motor = a.motor.split('Selecciona una respuesta.').join('Marca una respuesta.'); }],
  ['la hoja impresa se queda sin corregir', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.propio = cambia(a.propio, 'ddAUsted(String(html))', 'String(html)'); }],
  ['la pantalla lleva una marca de grado', /la pantalla no lleva una marca de grado/, dice('Misión para 9.º grado.')],
  ['la portada de la misión nombra un ciclo', /la pantalla no lleva una marca de grado/, a => { a.pagina = cambia(a.pagina, 'Concurso de Directiva Docente · D13</div>', 'Concurso de Directiva Docente · D13 · III Ciclo</div>'); }],
  ['la ficha tutea', /en la ficha también: de usted/, diceFicha('Aquí tienes la tabla de los principios.'), FICHA_SI],
  ['la ficha lleva una marca de nivel', /^ni la hoja lleva una marca de grado$/, diceFicha('Nivel: Educación Básica.'), FICHA_SI],
  /* 14 */
  ['la página y el contenido llaman distinto a la misión', /llaman igual a la misión/, a => { a.contenido = cambia(a.contenido, "titulo:'" + TITULO + "'", "titulo:'Currículo Nacional Básico'"); }],
  ['la ficha no está armada', /la ficha está armada/, a => { a.ficha = ''; }],
  ['el QR de la misión no existe', /el QR existe/, a => { a.hayQr = false; }, FICHA_SI],
  ['la ficha pierde el candado', /sin cuenta no se abre/, a => { a.ficha = cambia(a.ficha, /<script src="\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }, FICHA_SI],
  ['la ficha calla cuántas hojas tiene su fuente', /dice su fuente/, a => { a.ficha = cambia(a.ficha, /69 hojas/g, 'muchas hojas'); }, FICHA_SI],
  ['la ficha calla que no se sabe si hay un CNB posterior', /lo que queda pendiente/, a => { a.ficha = cambia(a.ficha, /CNB posterior/g, 'otro documento'); }, FICHA_SI],
  ['la ficha pierde su taller', /taller para escribir/, a => { a.ficha = cambia(a.ficha, /<div class="renglones">/g, '<div class="lineas">'); }, FICHA_SI],
  /* 15 */
  ['el contenido se queda con el sello viejo', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /js\/contenido\.js\?v=\d+/, 'js/contenido.js?v=1'); }],
  ['la misión se sella por encima del service worker', /llevan el mismo sello/, a => { a.pagina = a.pagina.replace(/(\.(?:js|css)\?v=)\d+/g, '$199999'); }],
  ['una pieza de Afianza se queda con otro sello', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /js\/afianza\/memoria\.js\?v=\d+/, 'js/afianza/memoria.js?v=1'); }],
  ['los datos de Afianza se quedan con otro sello', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /js\/afianza-datos\.js\?v=\d+/, 'js/afianza-datos.js?v=1'); }],
  ['la hoja de Afianza se queda con otro sello', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /css\/afianza\.css\?v=\d+/, 'css/afianza.css?v=1'); }],
  /* 16 · la sección en su sitio */
  ['la sección de Afianza se va detrás de Recursos', /s-afianza va entre Evaluación y Recursos/, a => { const i = a.pagina.indexOf('<div class="sec" id="s-afianza"'), j = a.pagina.indexOf('<!-- ===== RECURSOS ===== -->'), k = a.pagina.indexOf('<nav '); if (i < 0 || j < i || k < j) throw new Error('el ensayo no encontró qué romper: la sección'); a.pagina = a.pagina.slice(0, i) + a.pagina.slice(j, k) + a.pagina.slice(i, j) + a.pagina.slice(k); }],
  ['la sección de Afianza pierde su caja', /s-afianza va entre Evaluación y Recursos/, a => { a.pagina = cambia(a.pagina, '<div id="afianzaD13"></div>', ''); }],
  ['la sección de Afianza pierde el botón de la Constancia', /s-afianza va entre Evaluación y Recursos/, a => { const i = a.pagina.indexOf('<div id="afianzaD13"></div>'); a.pagina = a.pagina.slice(0, i) + cambia(a.pagina.slice(i), 'onclick="openDiploma()"', 'onclick="go(\'s-recursos\')"'); }],
  ['la sección deja de decir que el porqué lleva su documento y su apartado', /y dice qué lleva cada porqué/, a => { a.pagina = cambia(a.pagina, 'con su texto y su cita: el documento, el apartado y el inciso si lo tiene;', 'con su texto y su cita;'); }],
  ['la sección deja de decir que las páginas están en Recursos', /y dice qué lleva cada porqué/, a => { a.pagina = cambia(a.pagina, 'y el inciso si lo tiene; las páginas están en Recursos.', 'y el inciso si lo tiene.'); }],
  ['la pestaña de Afianza se va delante de Evaluación', /justo después de «Evaluación» y antes de «Constancia»/, a => { const b = BOTON_AFIANZA.exec(a.pagina); a.pagina = cambia(a.pagina, b[0], '').replace(/(  <button class="nav-t"[^\n]*data-s="s-tareas"[^\n]*\n)/, b[0] + '$1'); }],
  ['la pestaña de Afianza se va detrás de la Constancia', /justo después de «Evaluación» y antes de «Constancia»/, a => { const b = BOTON_AFIANZA.exec(a.pagina); a.pagina = cambia(a.pagina, b[0], '').replace(/(  <button class="nav-t"[^\n]*data-s="s-recursos"[^\n]*\n)/, b[0] + '$1'); }],
  ['la misión pierde la pestaña de Afianza', /cada una con su pestaña/, a => { a.pagina = cambia(a.pagina, BOTON_AFIANZA, ''); }],
  ['la misión pierde la sección de Afianza', /cada una con su pestaña/, a => { a.pagina = cambia(a.pagina, '<div class="sec" id="s-afianza"', '<div class="sec" id="s-otra"'); }],
  ['la flecha de Evaluación se salta Afianza', /la flecha con que termina Evaluación lleva a ella/, a => { a.pagina = cambia(a.pagina, /onclick="go\('s-afianza'\)">\s*<span class="nsb-icon">/, t => t.replace("go('s-afianza')", 'openDiploma()')); }],
  ['el total de secciones se queda en catorce', /cuenta quince secciones/, a => { a.contenido = cambia(a.contenido, 'const TOTAL_SECTIONS=15;', 'const TOTAL_SECTIONS=14;'); }],
  ['el tope de puntos sube con la sección nueva', /cuenta quince secciones/, a => { a.contenido = cambia(a.contenido, 'const MXP=200;', 'const MXP=232;'); }],
  ['la página deja de cargar una pieza de Afianza', /las 16 piezas y los datos de la sección, en ese orden/, a => { a.pagina = cambia(a.pagina, /  <script src="\.\.\/\.\.\/js\/afianza\/crucigrama\.js\?v=\d+"><\/script>\n/, ''); }],
  ['los datos de Afianza se cargan después del guion propio', /las 16 piezas y los datos de la sección, en ese orden/, a => { const s = /  <script src="js\/afianza-datos\.js\?v=\d+"><\/script>\n/.exec(a.pagina); a.pagina = cambia(a.pagina, s[0], '').replace(/(  <script src="js\/d13-cnb-propio\.js\?v=\d+"><\/script>\n)/, '$1' + s[0]); }],
  ['una pieza que la página carga no existe en js/afianza/', /cada archivo existe/, a => { a.piezasAfianza = a.piezasAfianza.filter(f => f !== 'memoria.js'); }],
  ['la hoja de Afianza va antes que la de la misión', /su hoja de estilos, después de la de la misión/, a => { const l = /<link rel="stylesheet" href="\.\.\/\.\.\/css\/afianza\.css\?v=\d+">\n/.exec(a.pagina); a.pagina = cambia(a.pagina, l[0], '').replace('<link rel="stylesheet" href="css/d13-cnb.css', l[0] + '<link rel="stylesheet" href="css/d13-cnb.css'); }],
  ['el guion propio guarda Afianza en la llave de D04', /la monta con su llave/, a => { a.propio = cambia(a.propio, "'afianza_d13_v1'", "'afianza_d04_v1'"); }],
  ['el guion propio monta los datos de D04', /la monta con su llave/, a => { a.propio = cambia(a.propio, 'MetasAfianza.montarSeccion(el,window.AFIANZA_D13,window.AFIANZA_D13_META,{', 'MetasAfianza.montarSeccion(el,window.AFIANZA_D04,window.AFIANZA_D04_META,{'); }],
  ['el guion propio da cinco puntos por actividad', /la monta con su llave/, a => { a.propio = cambia(a.propio, 'const DD_PUNTOS_AFIANZA=2;', 'const DD_PUNTOS_AFIANZA=5;'); }],
  ['el guion propio deja de decir que la sección no cargó', /la monta con su llave/, a => { a.propio = cambia(a.propio, 'Esta sección no cargó.', 'Algo falló.'); }],
  ['falta un dibujo que piden los datos', /la carpeta img\/ trae los 16 dibujos/, a => { delete a.svg['d13-a-media.svg']; }],
  ['sobra un dibujo que nadie pide', /la carpeta img\/ trae los 16 dibujos/, a => { a.svg['d13-otro.svg'] = a.svg['d13-a-media.svg']; }],
  ['en img/ se cuela una foto', /la carpeta img\/ trae los 16 dibujos/, a => { a.otrosEnImg.push('foto.png'); }],
  ['un dibujo trae una imagen de fuera', /la carpeta img\/ trae los 16 dibujos/, a => { a.svg['d13-cartelera.svg'] = cambia(a.svg['d13-cartelera.svg'], '</svg>', '<image href="https://example.com/x.png"/></svg>'); }],
  ['el retrato de Marta deja de ser el de D01', /la carpeta img\/ trae los 16 dibujos/, a => { a.svg['d13-marta.svg'] = cambia(a.svg['d13-marta.svg'], '</svg>', '<circle cx="4" cy="4" r="2"/></svg>'); }],
  ['los datos de Afianza no se dejan leer', /pasó por las reglas de texto de la misión/, a => { a.afianza = 'window.AFIANZA_D13 = [;'; }],
  /* 16 · las reglas de texto de la misión, sobre lo que se lee en Afianza */
  ['Afianza cambia una palabra de una cita del impreso', /toda cita entre comillas que empieza como un texto del impreso/, diceAfianza('«El Currículo Nacional Básico (CNB) es el instrumento que orienta la educación».')],
  ['Afianza cita la Versión Sintetizada con el arranque de la definición del CNB completo', /toda cita entre comillas que empieza como un texto del impreso/, a => { a.afianza = cambia(a.afianza, 'escribe «ciclos y modalidades», sin «o»', 'escribe «en los niveles, ciclos y modalidades», sin «o»'); }],
  ['Afianza dice que el CNB tiene cuatro objetivos', /quien dice «cuatro objetivos» o «cuatro políticas»/, diceAfianza('El CNB tiene cuatro objetivos.')],
  ['la tira de Afianza deja de decir de qué documento son los cuatro objetivos', /quien dice «cuatro objetivos» o «cuatro políticas»/, a => { a.afianza = cambia(a.afianza, '"Cuatro objetivos de la Versión Sintetizada, de la a. a la d."', '"Cuatro objetivos, de la a. a la d."'); }],
  ['Afianza cita un apartado que no se leyó', /ni «Afianza lo aprendido» cita mal/, diceAfianza('Así lo dice. (CNB, 4.2)')],
  ['Afianza cita una política que no existe', /ni «Afianza lo aprendido» cita mal/, diceAfianza('Así lo dice. (CNB, 2.6.7)')],
  ['Afianza cita un inciso que el apartado 2.5 no tiene', /ni «Afianza lo aprendido» cita mal/, diceAfianza('Así lo dice. (CNB, 2.5, inciso n))')],
  ['Afianza cita un apartado de la Versión Sintetizada que no se leyó', /ni «Afianza lo aprendido» cita mal/, diceAfianza('Así lo dice. (Versión Sintetizada, apartado 9)')],
  ['Afianza nombra de pasada un apartado que no se leyó', /ni «Afianza lo aprendido» cita mal/, diceAfianza('Lo repite el apartado 4.2 del documento.')],
  ['Afianza pone un apartado en la página de otro', /ni «Afianza lo aprendido» cita mal/, diceAfianza('Así lo dice. (CNB, 2.5, pág. 30 impresa, hoja 31 del PDF)')],
  ['Afianza cita una página suelta', /ni «Afianza lo aprendido» cita mal/, diceAfianza('Así lo dice en la pág. 17 del documento.')],
  ['Afianza vuelve a poner el artículo 90 en otra hoja', /ni «Afianza lo aprendido» cita mal/, diceAfianza('Así lo dice. (Ley Fundamental de Educación, art. 90, numeral 1), hoja 16 del PDF)')],
  ['un dibujo de Afianza cita un apartado que no se leyó', /ni «Afianza lo aprendido» cita mal/, a => { a.svg['d13-puzzle-ejes.svg'] = cambia(a.svg['d13-puzzle-ejes.svg'], '>CNB, 3.3.1<', '>CNB, 4.2<'); }],
  ['Afianza cita otro acuerdo', /ningún decreto ni acuerdo de otra misión/, diceAfianza('Lo confirma el Acuerdo 1370-SE-2014.')],
  ['Afianza escribe la sigla de una plataforma', /manual del SACE/, diceAfianza('La matrícula se registra en el SACE.')],
  ['Afianza cita el fundamento con el apellido «arreglado»', /nadie afirma una letra «arreglada»/, diceAfianza('El fundamento se apoya en Piaget, Bruner y Vygotsky.')],
  ['Afianza corrige «Jackes Dellors» dentro de la cita', /nadie afirma una letra «arreglada»/, diceAfianza('La comisión presidida por Jacques Delors propuso los pilares.')],
  ['Afianza da por vigente la Ley Orgánica de Educación', /nadie afirma que la Ley Orgánica de Educación esté vigente/, diceAfianza('La Ley Orgánica de Educación sigue vigente en los centros.')],
  ['Afianza cita otro artículo de la Ley Fundamental de Educación', /solo se cita el artículo 90/, diceAfianza('El artículo 20 de la Ley Fundamental de Educación ordena los niveles.')],
  ['Afianza desarrolla una teoría del aprendizaje', /no se desarrollan las teorías del aprendizaje/, diceAfianza('La zona de desarrollo próximo es la distancia entre lo que el alumno hace solo y lo que hace con ayuda.')],
  ['Afianza cita un artículo de la Constitución', /de la Constitución solo se dice qué capítulo/, diceAfianza('La Constitución de la República lo ordena en su artículo 151.')],
  ['Afianza habla de «el director» fuera de comillas', /habla de «el director»: la palabra solo va entre comillas/, diceAfianza('El director es responsable de la ejecución curricular.')],
  ['Afianza llama «la directora» a Marta', /habla de «el director»: la palabra solo va entre comillas/, diceAfianza('Marta es la directora del centro.')],
  ['un dibujo de Afianza escribe «El director»', /habla de «el director»: la palabra solo va entre comillas/, a => { a.svg['d13-ejecucion.svg'] = cambia(a.svg['d13-ejecucion.svg'], /(<text\b[^>]*>)[^<]*(<\/text>)/, '$1El director del centro$2'); }],
  ['Afianza nombra un centro que podría ser real', /ningún otro centro/, diceAfianza('Así lo hacen en la Escuela Francisco Morazán.')],
  ['Afianza lleva un guion largo', /ni un guion largo/, diceAfianza('Marta lo sabe ' + String.fromCharCode(8212) + ' y lo dice.')],
  ['Afianza tutea', /se le habla de usted/, diceAfianza('Ya puedes seguir con la ficha.')]
];

/* ── a correr ────────────────────────────────────────────────── */
{
  const real = deVerdad();
  const filas = revisa(real);
  let fallos = 0, deLaFicha = 0;
  console.log('\n════════ DIRECTIVA DOCENTE · D13 · CURRÍCULO NACIONAL BÁSICO Y ESTRUCTURA DEL SISTEMA ════════');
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
  console.log('\n✅ TODO EN VERDE: la misión es solo del maestro; sale del CNB completo y cada dato dice su documento y su apartado, sin página fuera de Recursos; los fines, los once objetivos, los doce principios, las seis políticas, el perfil y las catorce utilidades van como están impresos, con «Vygoysky» y «Jackes Dellors» dentro de la cita; el fundamento legal lleva el aviso de la ley derogada; las cuentas son las del documento completo y no las de la Versión Sintetizada; no se hace la misión de otro; y la lectura previa, el diagnóstico, el laboratorio, el panel del 100 % y la ficha cumplen lo pedido.\n');
}
