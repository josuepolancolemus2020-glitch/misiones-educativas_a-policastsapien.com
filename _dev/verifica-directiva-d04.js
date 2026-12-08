#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · Directiva Docente D04 «Ley Fundamental de Educación,
   su Reglamento General y el Reglamento de Centros Educativos»:
   lo que es solo suyo
   ------------------------------------------------------------
   Lo que toda misión cumple ya lo miran otras sondas, y a esta la
   cubren como a las demás: el examen sin pistas y la práctica de la
   ficha sin pistas (verifica-examen-sin-pistas), las 50 formas
   (verifica-conceptual-banco-grande), que la práctica no copie el
   examen (verifica-ficha-no-copia-examen) y el candado de las páginas
   del maestro (verifica-solo-docente).

   Aquí va lo que esas no pueden saber, porque es de esta misión:

   1. ⚠️ NO ES DEL ALUMNO. Es la séptima misión del Concurso de
      Directiva Docente y solo la ve el maestro registrado: vive en el
      área «directiva» de las Misiones del maestro, después de D01, de
      D08, de la misión de la Guía del PEC de 2008, de D14, de D03 y
      de D09, lleva el candado y NO está en el catálogo del alumno, ni
      en ninguna ruta, ni en ninguna página que el alumno abra.
   2. ⚠️ TRES FUENTES, Y NINGUNA MÁS. La Ley Fundamental de Educación
      (Decreto No. 262-2011), su Reglamento General (Acuerdo Ejecutivo
      No. 1358-SE-2014) y el Reglamento de Centros Educativos (Acuerdo
      Ejecutivo No. 1361-SE-2014), que están en `_dev/leyes/`. Cada
      dato dice su norma y su artículo, sin número de página (la página
      cambia entre la edición impresa y la digital, y solo la lista de
      Recursos la guarda). El artículo, el inciso y el numeral son de
      los que se leyeron EN ESA NORMA, y la página de Recursos es la de
      ese artículo (la tabla `TABLA`, que se copió al leer cada página
      en su imagen: la Ley es un escaneo sin texto y los reglamentos van
      a dos columnas). Un artículo que no está en la tabla no se leyó:
      no se cita.
   3. ⚠️ AL PIE DE LA LETRA, CON SUS SIGNOS. El artículo 7 del
      Reglamento de Centros va completo: «Los Centros educativos, se
      clasifican:», con su coma, y «Fronterizos» y «Especialidades»
      sin punto y coma. Toda cita entre comillas que empieza como un
      texto del impreso sigue como el impreso.
   4. ⚠️ EL CONSEJO TIENE TRES FORMAS IMPRESAS y cada una va con su
      artículo: «Consejo Escolar de Desarrollo» (Reglamento de Centros,
      art. 72), «Consejos de Desarrollo del Centro Educativo» (Ley,
      art. 16) y la forma con sigla (Reglamento General, arts. 140 y
      145). El inciso c) del artículo 140 dice «Proyecto Educativo
      Institucional», no «de Centro».
   5. ⚠️ NO SE INVENTA LO QUE LAS NORMAS CALLAN. Del Consejo de
      Maestros solo se dice que es una vía de aporte: ninguna frase
      afirma quién lo integra, quién lo preside ni cada cuánto se
      reúne. El Gobierno Escolar del artículo 75 no se desarrolla. Las
      trece funciones del artículo 65 son de D09 y aquí no se repiten.
      La Ley escribe «La Dirección del centro educativo», no «el
      director».
   6. ⚠️ LA GRATUIDAD, CON SUS DOS FRASES COMO ESTÁN: la prohibición
      del artículo 7 de la Ley y el «no excluye» del artículo 8 del
      Reglamento de Centros. Nadie le añade la palabra «voluntarias»,
      que no está impresa.
   7. ⚠️ LOS DOSCIENTOS DÍAS: «omitan», con «o», y los «Consejos de
      Desarrollo del Centro Educativo», sin «Escolar».
   8. EL CENTRO DEL CASO ES INVENTADO Y SE DICE.
   9. EL DIAGNÓSTICO DE ENTRADA: cuarenta preguntas mixtas, diez por
      tema, que no son las del examen, con la correcta repartida.
  10. EL LABORATORIO: una situación, «¿Qué hace usted?», una sola
      decisión correcta, la razón de cada opción y la norma que la
      sostiene.
  11. AL CALIFICAR SE DICE QUÉ FALTA PARA EL 100 %: cada pregunta del
      examen lleva su tema, su norma y dónde se estudia, y ese sitio
      existe en la sección Aprende.
  12. LAS SECCIONES Y RECURSOS: las pestañas, los detalles del impreso
      y las fuentes pendientes (el Reglamento de Participación de la
      Comunidad Educativa y el Reglamento de los Educandos, entre
      otras).
  13. SE HABLA DE USTED Y SIN GUIONES LARGOS, y ni la pantalla ni la
      hoja llevan una marca de grado.
  14. LA FICHA es del maestro: candado, QR, sus fuentes y las mismas
      reglas de cita y de letra que la pantalla.
  15. EL SELLO de los guiones de la misión es uno solo: el motor, el
      contenido, el guion propio y todo lo de «Afianza lo aprendido».
  16. ⚠️ «AFIANZA LO APRENDIDO» ES DE LA MISIÓN Y CUMPLE SUS REGLAS. La
      sección va entre Evaluación y Recursos, su pestaña entre
      Evaluación y Constancia, y la misión cuenta quince secciones. Lo
      que se lee en sus 16 actividades y en sus dibujos pasa por las
      mismas reglas de texto de arriba (la 2 a la 8 y la 13), como una
      fuente más al lado de la pantalla, los datos y el guion: ni un
      artículo con la página de otro o con otra norma, ni un signo
      «arreglado», ni una forma del consejo con el artículo de otra,
      ni una organización inventada para el Consejo de Maestros, ni
      «el director» fuera de comillas, ni aportaciones «voluntarias»,
      ni «emitan», ni otro centro con nombre. Lo que el motor de la
      sección exige (las 16 piezas, los porqués, la tolerancia, los
      dibujos) lo mira verifica-afianza, con D04 en su tabla.

   Al final se ensaya: se rompe cada regla a propósito sobre una copia
   en memoria y se comprueba que sale roja. Una sonda que no se pone
   roja cuando debe no vigila nada.

   Uso: node _dev/verifica-directiva-d04.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const SLUG = 'directiva-d04-ley-fundamental';
const CARPETA = 'misiones/' + SLUG;
const PAGINA = CARPETA + '/d04-ley-fundamental.html';
const PROPIO = CARPETA + '/js/d04-ley-fundamental-propio.js';
const HOJA_CSS = CARPETA + '/css/d04-ley-fundamental.css';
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
const LEEME = '_dev/leyes/README.md';
const CATALOGO_MAESTRO = 'js/tools/formacion-docente.js';
const TITULO = 'Ley Fundamental de Educación, su Reglamento General y el Reglamento de Centros Educativos';
const TITULO_AREA = 'D04 · ' + TITULO;

/* Las tres normas, con el nombre corto con que la misión las cita. */
const NORMAS = ['Ley', 'Reglamento General', 'Reglamento de Centros'];
const PDFS = {
  'Ley': '_dev/leyes/ley-fundamental-educacion-decreto-262-2011.pdf',
  'Reglamento General': '_dev/leyes/reglamento-general-lfe-acuerdo-1358-se-2014.pdf',
  'Reglamento de Centros': '_dev/leyes/reglamento-centros-educativos-acuerdo-1361-se-2014.pdf'
};

/* ── Qué página de cada PDF tiene cada artículo ──────────────────
   Se copió al leer cada página en su imagen (pdftoppm), no del texto
   extraído. El artículo que empieza en una página y termina en la
   siguiente lleva las dos. Lo que no está aquí no se verificó, y por
   eso citarlo es un fallo: primero se lee la página, después se añade
   a la tabla y solo entonces se usa. El mismo número de artículo vive
   en una página distinta en cada norma: por eso la tabla es por norma. */
function tabla(pares) {
  const t = {};
  pares.forEach(([de, a, p1, p2]) => { for (let n = de; n <= a; n++) t[n] = [p1, p2 || p1]; });
  t.encabezado = [1, 1];
  return t;
}
const TABLA = {
  'Ley': tabla([[6, 8, 2], [15, 19, 5], [20, 25, 6], [43, 45, 10]]),
  'Reglamento General': tabla([[22, 25, 5], [140, 140, 17], [145, 145, 17], [147, 148, 17]]),
  /* El artículo 65 se leyó para la misión D09 (pág. 8). Aquí solo se nombra
     para mandar a esa misión: la regla 5 lo vigila. */
  'Reglamento de Centros': tabla([[1, 3, 1], [7, 9, 2], [10, 10, 2, 3], [11, 20, 3], [65, 65, 8], [67, 68, 9], [72, 72, 9], [74, 75, 9]])
};
/* Los incisos con letra y los numerales que tiene cada artículo que los usa. */
const INCISOS = { 'Reglamento General': { 23: 'abc', 140: 'abc' }, 'Reglamento de Centros': { 9: 'ab', 10: 'abcdefghi' } };
const NUMERALES = { 'Ley': { 15: 3, 20: 4, 25: 4 }, 'Reglamento de Centros': { 7: 7 } };
const PAGINAS_DE = {};
NORMAS.forEach(n => { PAGINAS_DE[n] = [...new Set([].concat(...Object.values(TABLA[n]).map(([a, b]) => (a === b ? [a] : [a, b]))))]; });

/* ── Lo que los impresos dicen, copiado de la imagen de cada página ── */
const ART_7_CENTROS = [
  '«Por su Administración en:» a) Oficiales; y, b) No gubernamentales.',
  '«Por su ubicación en:» a) Urbanos; b) Urbanos en zonas vulnerables; c) Rurales en zonas con facilidades de comunicación; d) Rurales en zonas aisladas; y, e) Fronterizos',
  '«Por el nivel que atienden en:» a) Pre básicos; b) Básicos; y, c) Medios.',
  '«Por su Modalidad en:» a) Pre básicos con dos o tres grados; b) Pre básicos con grado obligatorio; c) Básicos con primer ciclo; d) Básicos con primero y segundo ciclo; e) Básicos con primero, segundo y tercer ciclo; f) Medios en Ciencias y Humanidades con una o más Especialidades; g) Medios Técnicos Profesionales con una o más Especialidades',
  '«Por la Jornada de Trabajo en:» a) Matutino; b) Vespertino; c) Nocturno; d) Mixto; y, e) Jornada doble.',
  '«Por los educandos que atiende en:» a) Masculino; b) Femenino; y, c) Mixto.',
  '«Por la forma de entrega en:» a) Presencial; b) A distancia; c) En Casa; d) Virtual; y, e) Mixta.'
];
const COMA_DEL_7 = 'Los Centros educativos, se clasifican:';
const LEY_7 = 'ARTÍCULO 7.- DE LA GRATUIDAD DE LA EDUCACIÓN. La educación ofrecida en los establecimientos oficiales es gratuita, el Estado garantiza su financiamiento. Queda prohibida cualquier exigencia de contribuciones económicas o en especie por parte de los docentes o autoridades educativas. La contravención a esta norma, será sancionada de acuerdo al Reglamento respectivo.';
const CENTROS_8 = 'Son centros oficiales los sostenidos con fondos provenientes del sistema tributario nacional, en los que la educación que se imparte es gratuita. La condición de centro oficial no excluye las aportaciones financieras provenientes de las municipalidades, padres de familia, instituciones y comunidad educativa en general.';
const LEY_16_DIAS = 'El año lectivo consta de, al menos, doscientos (200) días de clase u otra unidad de medida equivalente. El año lectivo no podrá darse por concluido, sino hasta completar el número de días establecidos.';
const LEY_16_INFORME = 'Las Direcciones Municipales o Distritales de Educación, en conjunto con los Consejos de Desarrollo del Centro Educativo, están obligadas a informar mensualmente sobre la cantidad de días trabajados en su respectivo Centro Educativo, a efecto que se apliquen los correctivos y, en su caso, las sanciones correspondientes conforme al Estatuto del Docente Hondureño. Cuando las autoridades educativas, omitan cumplir con esta disposición incurren, en responsabilidad administrativa y civil.';
const LEY_45 = 'ARTÍCULO 45.- La Dirección del centro educativo es responsable de la gestión pedagógica y de los resultados de calidad de la acción educativa. Atiende acciones administrativas pertinentes así como la elaboración del presupuesto anual en base a las necesidades del centro escolar.';
const GENERAL_140_C = 'c. Llevará a la práctica el Proyecto Educativo Institucional, y mejorará permanentemente el proceso educativo mediante el aporte de ideas y sugerencias a través del Consejo de Maestros; Consejo Escolar de Desarrollo del Centro Educativo (CED); Consejos Distritales de Desarrollo Educativo (CODDE); y el Consejo Municipal de Desarrollo Educativo (COMDE);';
const CENTROS_72 = 'Artículo 72. En cada centro educativo deberá organizarse la Asociación de Padres de Familia, y el Consejo Escolar de Desarrollo; su participación en los procesos educativos se regulará en el Reglamento de Participación de la Comunidad Educativa derivado de la Ley Fundamental de Educación, y la Ley de Fortalecimiento a la Educación Pública y Participación Comunitaria.';
/* El artículo 75 imprime el nombre del órgano con minúsculas y termina en
   coma. La misión saca el nombre de las comillas y lo escribe con mayúsculas
   (regla de la casa para los nombres propios), y lo avisa. */
const CENTROS_75 = 'Artículo 75. En cada centro educativo deberá organizarse por cada nivel y ciclo que atienda, el gobierno escolar que se regulará por el Reglamento de los Educandos derivado de la Ley Fundamental de Educación,';
/* Todo lo que se copió de los impresos, junto. Una cita entre comillas que
   empieza como uno de estos textos tiene que seguir como él. */
const CENTROS_1 = 'El presente Reglamento regula la Sección Quinta del Capítulo I y el Título III de la Ley Fundamental de Educación referida a los Centros Educativos. Establece las normas en que debe fundamentarse el funcionamiento administrativo, y técnico-pedagógico de los centros educativos oficiales en los niveles pre básico, básico y medio.';
const IMPRESO = [CENTROS_1, LEY_7, CENTROS_8, LEY_16_DIAS + ' ' + LEY_16_INFORME, LEY_45, GENERAL_140_C, CENTROS_72, CENTROS_75,
  'La Educación Formal se organiza en una secuencia regular de niveles con sujeción a pautas curriculares progresivas, conducentes a grados y títulos.',
  COMA_DEL_7 + ' 1. Por su Administración en: a) Oficiales; y, b) No gubernamentales. 2. Por su ubicación en: a) Urbanos; b) Urbanos en zonas vulnerables; c) Rurales en zonas con facilidades de comunicación; d) Rurales en zonas aisladas; y, e) Fronterizos 3. Por el nivel que atienden en: a) Pre básicos; b) Básicos; y, c) Medios. 4. Por su Modalidad en: a) Pre básicos con dos o tres grados; b) Pre básicos con grado obligatorio; c) Básicos con primer ciclo; d) Básicos con primero y segundo ciclo; e) Básicos con primero, segundo y tercer ciclo; f) Medios en Ciencias y Humanidades con una o más Especialidades; g) Medios Técnicos Profesionales con una o más Especialidades 5. Por la Jornada de Trabajo en: a) Matutino; b) Vespertino; c) Nocturno; d) Mixto; y, e) Jornada doble. 6. Por los educandos que atiende en: a) Masculino; b) Femenino; y, c) Mixto. 7. Por la forma de entrega en: a) Presencial; b) A distancia; c) En Casa; d) Virtual; y, e) Mixta.',
  'ARTÍCULO 8.- DE LOS NIVELES OBLIGATORIOS. El Estado está obligado a brindar la educación pública al menos desde un (1) año de educación pre-básica hasta el nivel medio. El Estado a través de la Secretaría de Estado en el Despacho de Educación establecerá los mecanismos de cobertura ordenada y progresiva de esta obligación.',
  'ARTÍCULO 15.- El Sistema Nacional de Educación está conformado por los componentes siguientes: 1) Educación Formal; 2) Educación No Formal; y, 3) Educación Informal. Los tres (3) componentes son interdependientes y ofrecen opciones formativas diferentes y complementarias, acordes con los principios de equidad, calidad, pertinencia y eficiencia de la educación. Asimismo, realizan acciones educativas que por su naturaleza, son atendidas por modalidades propias de cada uno de ellos.',
  'ARTÍCULO 17.- La Educación No Formal se orienta a satisfacer necesidades educativas específicas o diferentes a las que atiende la Educación Formal. Desarrolla programas y acciones educativas para la formación, la capacitación y la formación artística, reconversión productiva y laboral, la promoción comunitaria y el mejoramiento de las condiciones de vida.',
  'ARTÍCULO 18.- La Educación Formal y la No Formal se ofrecen de manera presencial, a distancia o mixta.',
  'ARTÍCULO 19.- La Educación Informal es todo conocimiento libre y espontáneamente adquirido, proveniente de la familia, personas, entidades, medios masivos de comunicación, medios impresos, herramientas de información y comunicación digital, tradiciones, costumbres, comportamientos sociales y otros no estructurados. Estos aprendizajes se desarrollan a lo largo de la vida y son simultáneos con la Educación Formal y No Formal.',
  'ARTÍCULO 20.- La Educación Formal se organiza en los niveles siguientes: 1) Educación Pre-básica; 2) Educación Básica; 3) Educación Media; y, 4) Educación Superior.',
  'ARTÍCULO 21.- La Educación Pre-básica es gratuita y obligatoria, tiene como finalidad favorecer el crecimiento y desarrollo integral de las capacidades físicas y motoras, socio-afectivas, lingüísticas y cognitivas en los niños, para su adaptación total en el contexto escolar y comunitario. La cobertura de este nivel corresponde a educandos entre las edades de referencia de cuatro (4), cinco (5) y seis (6) años. Para ingresar a la educación básica se requiere, donde existen condiciones de cobertura, haber cursado al menos un (1) año de educación pre-básica.',
  'ARTÍCULO 22.- La Educación Básica, es el nivel educativo que se orienta hacia la formación integral de los educandos en sus dimensiones física, afectiva, cognitiva, social, cultural, moral y espiritual, desarrollando sus capacidades de acuerdo a los conocimientos, habilidades y actitudes definidos en el currículo prescrito para este nivel, los cuales permiten continuar el proceso educativo formal. La educación básica es gratuita y obligatoria. Consta de nueve (9) años, con edades de referencia desde los seis (6) a los catorce (14) años y se divide en tres (3) ciclos secuenciales y continuos de tres (3) años cada uno. Además de la evaluación anual, cada ciclo será evaluado como un todo.',
  'ARTÍCULO 23.- La Educación Media tiene como propósito ofrecer la experiencia formativa para incorporarse al mundo del trabajo y/o proseguir estudios en el nivel superior, mediante la adquisición y construcción de conocimientos, habilidades y actitudes relevantes para su vida personal y social; así como para el desarrollo económico, sociocultural, científico y tecnológico del país. Comprende las edades de referencia entre los quince (15) a los diecisiete (17) años y su culminación dará lugar al otorgamiento del título conforme al grado académico determinado por la Secretaría de Estado en el Despacho de Educación. La educación media es gratuita y obligatoria. Las modalidades y especialidades de este nivel están sustentadas en criterios pedagógicos, técnicos y científicos.',
  'ARTÍCULO 24.- La Educación Superior es el nivel educativo al que tienen acceso los educandos después de haber aprobado la Educación Media. La educación universitaria o superior es objeto de una ley especial.',
  'ARTÍCULO 25.- La Educación No Formal comprende: 1) Educación inicial; 2) Formación técnico profesional; 3) Educación vocacional; y, 4) Educación para la satisfacción de las necesidades básicas.',
  'ARTÍCULO 44.- Los Centros Educativos constituyen la base del Sistema Nacional de Educación, con la participación del personal directivo, docente, educandos, padres de familia y la comunidad en su área de influencia.',
  'Artículo 22. El Sistema Nacional de Educación es integrador, flexible, articulado y permite a los educandos organizar su trayectoria educativa. Se adecúa a las necesidades y exigencias de la diversidad del país. La estructura del Sistema Nacional de Educación responde a los principios y fines de la educación. Se organiza en componentes, niveles, modalidades.',
  'Artículo 23. El Sistema Nacional de Educación se organiza en: a. Componentes: Educación Formal, Educación No Formal y Educación Informal; b. Niveles: Pre básica, básica, media y superior; y, c. Modalidades: Como opciones curriculares para dar respuesta a requerimientos específicos de formación.',
  'Artículo 24. El Sistema Nacional de Educación, articula sus componentes, niveles y modalidades, para que toda persona tenga oportunidad de alcanzar un mayor nivel de aprendizaje.',
  'Artículo 145. La Comunidad Educativa participa de manera organizada, mediante formas de convivencia democrática, en la formulación y ejecución del Proyecto Educativo de Centro (PEC), realizando acciones de concertación y vigilancia del proceso educativo, para contribuir con la formación integral del educando. Lo hace mediante sus representantes elegidos conforme a normas legales y éticas pertinentes. Participa en la gestión de la educación a través del Consejo Escolar de Desarrollo del Centro Educativo (CED); Consejos Distritales de Desarrollo Educativo (CODDE); y el Consejo Municipal de Desarrollo Educativo (COMDE). La comunidad educativa participará en los distintos niveles del sistema educativo y en las modalidades donde resulte procedente.',
  'Artículo 147. La Comunidad Educativa está conformada por educandos, padres de familia, ex alumnos, organizaciones de la comunidad local, personal directivo, administrativo y docente del centro educativo.',
  'Artículo 2. El funcionamiento de los centros educativos no gubernamentales y los del nivel superior no universitario serán regulados por su respectivo reglamento.',
  'Artículo 3. El Centro Educativo constituye la base del Sistema Nacional de Educación. Es por tanto todo espacio, físico o virtual en el que se generan aprendizajes; es todo lugar en el que personas de diferentes edades, culturas, lenguaje, niveles educativos, se reúnen para recibir, asimilar, aprender, adquirir, construir conocimientos y una concienciación cultural y conductual.',
  'Son centros no gubernamentales los fundados y administrados por una persona natural o jurídica a quien el Estado ha conferido autorización de funcionamiento de conformidad a lo dispuesto en la Ley Fundamental de Educación, su Reglamento General y el Reglamento de Instituciones Educativas No Gubernamentales.',
  'Artículo 9. Centro educativo urbano es aquel ubicado en poblaciones que reúnen las siguientes características: a) Tienen la clasificación de ciudad según la división político territorial del país; y, b) Aún sin tener el título de ciudad, alberga en sus límites físicos, sin incluir aldeas y caseríos, una población permanente mayor de veinte mil (20.000) habitantes.',
  'Artículo 10. Centro educativo urbano en zona vulnerable, es aquel ubicado en una circunscripción territorial comprendida en los límites físicos de la zona urbana, cuyos pobladores viven en condiciones de vulnerabilidad social por tener la mayoría de ellos condiciones de pobreza y alto riesgo de seguridad ciudadana y además carecer de tres o más de los siguientes componentes:',
  'Artículo 11. Centro educativo urbano en Zona Rural con facilidades de comunicación, es aquel ubicado en toda población que de conformidad con la división territorial del país es clasificada como: cabecera municipal, pueblo, aldea o caserío, a los que se accede por carretera pavimentada o de terracería transitable en todo tiempo.',
  'Artículo 12. Centro educativo urbano en Zona Rural aislada es aquel ubicado en todo centro de población que de conformidad con la división territorial del país es clasificada como: cabecera municipal, pueblo, aldea o caserío, a los que se accede por caminos de terracería transitables solamente en temporada seca o por caminos de herradura.',
  'Artículo 13. Centro educativo en Zona Fronteriza es aquel que se encuentra a una distancia máxima de diez (10) kilómetros, medidos en línea recta, de la línea fronteriza oficial del Estado de Honduras con las Repúblicas de Nicaragua, El Salvador y Guatemala.',
  'Artículo 15. Jornada Matutina es la que se realiza entre las seis (6) de la mañana y las doce (12) del medio día: Jornada Vespertina en la que se realiza entre las doce (12) del medio día y las seis (6) de la tarde. Jornada Nocturna es la que se realiza entre las cinco (5) de la tarde y las diez (10) de la noche. Jornada Mixta es la que se realiza combinando horarios de la jornada matutina con la vespertina y vespertina con la nocturna. Jornada extendida es aquella en que los mismos educandos asisten al centro educativo en horarios de la jornada matutina y vespertina. Con la excepción de la jornada doble o extendida, las jornadas de trabajo aplican a diferentes educandos. Las Direcciones Departamentales de Educación, aprobarán para cada centro educativo la jornada que deberá aplicar, para ello contará con la propuesta elevada a su consideración por la respectiva Dirección Municipal o Distrital de Educación.',
  'Artículo 16. La característica de los centros educativos masculino y femenino es la unicidad del sexo de los educandos que atiende. Los centros mixtos son aquellos que atienden población de educandos de ambos sexos.',
  'Artículo 18. Centros educativos a distancia son aquellos en que los aprendizajes se realizan predominantemente con materiales de estudios seleccionados y resumidos, presentados impresos en papel, en grabaciones sonoras, sonoras y visuales o trasmisión electrónica. Los educandos asisten determinados días, (generalmente los fines de semana) a un espacio físico ante la presencia de un docente que apoya el aprendizaje, despeja inquietudes y determina labores a desarrollar.'
];
const CENTRO = 'Cerro de Tinta';

const TEMAS = ['sist', 'tipo', 'gob', 'grat'];
const BANCOS_VIEJOS = ['evalTFBank', 'evalMCBank', 'evalCPBank', 'evalPRBank'];
const BANCOS_NUEVOS = BANCOS_VIEJOS.map(b => b + 'Nuevo');
/* Los seis bancos de la prueba de Pensamiento Crítico que pidió el encargo. */
const BANCOS_CRITICOS = { caso: 'critCaseBank', error: 'critErrorBank', 'decisión': 'critDecisionBank', 'comparación': 'critCompareBank', causa: 'critCauseBank', efecto: 'critEffectBank' };
const SECCIONES = ['s-aprende', 's-estructura', 's-diagnostico', 's-lab', 's-flash', 's-quiz', 's-clasifica', 's-identifica', 's-completa', 's-widgets', 's-reto', 's-sopa', 's-tareas', 's-evaluacion', 's-afianza', 's-recursos'];
/* Las tres tarjetas de Aprende que no enseñan un dato del texto. */
const TARJETAS_SIN_CITA = /Y eso dónde lo dice|Cómo se prepara este tema|Lo que estas normas no dicen/;
/* La teoría de la ficha termina donde empieza su práctica. */
const CORTE_PRACTICA = /\d+\. Póngase a prueba/;

/* Las páginas y los datos que abre el alumno o la familia: en ninguno
   puede asomar esta misión. Además se miran todos los `js/data/*.js`. */
const PUBLICOS = ['index.html', 'mision.html', 'evaluaciones.html', 'registro.html', 'consulta-nube.html', 'padres.html', 'salida.html', 'buzon.html', 'fichas/index.html', 'sw.js'];
const SU_NOMBRE = /d04-ley-fundamental|directiva-d04|directiva_d04/;

/* «director», fuera de unas comillas y fuera del título de la misión D09.
   Los Directores y las Direcciones Departamental, Municipal y Distrital no
   cuentan: a esos sí los nombran las normas. */
const DIRECTOR = /(?<![\p{L}])director(?:a|es|as)?(?![\p{L}])/iu;
const OTRAS_DIRECCIONES = /Direc(?:tor|tora|tores|ción|ciones)(?: y Subdirec\p{L}+)? (?:Departamental|Municipal|Distrital)(?:es)?/gu;
const TITULO_D09 = 'Funciones y competencias del director; documentación y archivo escolar';
/* La sigla de una plataforma, o de un instrumento que es de otra misión. */
const SIGLA_AJENA = /(?<![\p{L}])(?:SACE|SIEE|USINIEH|SIPLIE|POA|PCC)(?![\p{L}])/;
/* Los acuerdos y decretos de las otras misiones del concurso. */
const OTRO_ACUERDO = /(?<!\d)(?:1370|1369|1359|0158|0760|136-97)(?!\d)|Reglamento de la Gestión de la Educación/;
/* Los signos y las letras que alguien podría «arreglar» sin querer. */
const ERRATA_ARREGLADA = /Los [Cc]entros educativos se clasifican|e\) Fronterizos[;.]|con una o más Especialidades[;.] ?(?:5|«Por la)|emitan cumplir|Consejos Escolares de Desarrollo del Centro|presupuesto anual (?:con base en|según|de acuerdo (?:a|con)) las necesidades/;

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
    return { acts: Array.isArray(caja.window.AFIANZA_D04) ? caja.window.AFIANZA_D04 : [], meta: caja.window.AFIANZA_D04_META || {} };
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
const LA = '\\d{1,3}(?:(?:, | y | a )\\d{1,3})*';           // lista de artículos
const LI = '[a-z]\\)(?:(?:, | y | a )[a-z]\\))*';            // lista de incisos
const LN = '\\d(?:(?:, | y | a )\\d)*';                      // lista de numerales
const LP = '\\d{1,2}(?:(?:, | y | a )\\d{1,2})*';            // lista de páginas
const SIN_LETRA = '(?<![\\p{L}])';
const NOMBRE_NORMA = '(?:Ley|Reglamento General|Reglamento de Centros)';
/* Una pieza de una cita: el encabezado, o uno o varios artículos con sus
   incisos o sus numerales. Una cita junta varias con «y» o con coma:
   «encabezado y arts. 22 a 25»; después de un numeral o un inciso, la «y»
   lleva coma delante: «art. 7, numeral 5, y art. 15». */
const PIEZA = '(?:encabezado|[Aa]rts?\\. ' + LA + '(?:, incisos? ' + LI + '|, numeral(?:es)? ' + LN + ')?)';
const PIEZAS = PIEZA + '(?:(?: y |, y |, )' + PIEZA + ')*';
const RE_PIEZA = new RegExp('(encabezado)|([Aa]rts?)\\. (' + LA + ')(?:, (incisos?) (' + LI + ')|, (numeral(?:es)?) (' + LN + '))?', 'g');

/* Una cita ya separada en su norma, lo que cita y, si las lleva, sus
   páginas: ¿está mal? Devuelve por qué, o ''.
   · cada pieza es de las que se leyeron en la imagen DE ESA NORMA;
   · un inciso o un numeral va con UN artículo, y ese artículo lo tiene;
   · si la cita lleva páginas (solo las listas de Recursos las llevan: la
     página cambia entre la edición impresa y la digital), cada página es de
     alguna de las piezas, y ninguna pieza se queda sin su página: no se
     puede citar un artículo de relleno.
   Si la cita no dijo su norma (`norma` vacío), vale la que la haga buena:
   lo que no vale es que no la haga buena ninguna. */
function citaMalEn(norma, piezas, pagPalabra, pags) {
  const T = TABLA[norma];
  const rangos = [];
  let m;
  RE_PIEZA.lastIndex = 0;
  while ((m = RE_PIEZA.exec(piezas))) {
    if (m[1]) { rangos.push({ que: m[1], r: T.encabezado }); continue; }
    const arts = numeros(m[3]);
    if ((m[2].toLowerCase() === 'art') !== (arts.length === 1)) return '«art.» es para un artículo y «arts.» para varios';
    const fuera = arts.filter(n => !T[n]);
    if (fuera.length) return 'el artículo ' + fuera.join(', ') + ' no está entre los que se leyeron en la imagen de «' + norma + '»';
    if (m[5]) {
      const ls = letras(m[5]);
      if (arts.length !== 1) return 'un inciso va con un solo artículo';
      if ((m[4] === 'inciso') !== (ls.length === 1)) return '«inciso» es para uno e «incisos» para varios';
      const suyos = (INCISOS[norma] || {})[arts[0]] || '';
      const ajenos = ls.filter(l => !suyos.includes(l));
      if (ajenos.length) return 'el artículo ' + arts[0] + ' de «' + norma + '» no tiene el inciso ' + ajenos.join('), ') + ')';
    }
    if (m[7]) {
      const ns = numeros(m[7]);
      if (arts.length !== 1) return 'un numeral va con un solo artículo';
      if ((m[6] === 'numeral') !== (ns.length === 1)) return '«numeral» es para uno y «numerales» para varios';
      const tope = (NUMERALES[norma] || {})[arts[0]] || 0;
      const ajenos = ns.filter(n => n < 1 || n > tope);
      if (ajenos.length) return 'el artículo ' + arts[0] + ' de «' + norma + '» no tiene el numeral ' + ajenos.join(', ');
    }
    arts.forEach(n => rangos.push({ que: 'art. ' + n, r: T[n] }));
  }
  if (!rangos.length) return 'no dice qué artículo cita';
  if (!pagPalabra) return '';
  if ((pagPalabra === 'pág') !== (pags.length === 1)) return '«pág.» es para una página y «págs.» para varias';
  const ajenas = pags.filter(p => !rangos.some(x => p >= x.r[0] && p <= x.r[1]));
  if (ajenas.length) return 'la página ' + ajenas.join(', ') + ' no es de «' + norma + ', ' + piezas + '»';
  const sinPagina = rangos.filter(x => !pags.some(p => p >= x.r[0] && p <= x.r[1])).map(x => x.que);
  if (sinPagina.length) return 'a «' + sinPagina.join(', ') + '» le falta su página';
  return '';
}
function citaMal(norma, piezas, pagPalabra, pags) {
  if (norma) return citaMalEn(norma, piezas, pagPalabra, pags);
  const cada = NORMAS.map(n => citaMalEn(n, piezas, pagPalabra, pags));
  return cada.some(x => !x) ? '' : 'no dice de qué norma es, y no cuadra con ninguna: ' + cada[0];
}

/* El campo `norma` de una pregunta: «Ley, art. 16», o varias citas
   separadas por punto y coma, sin número de página. Aquí cada cita DICE su
   norma: una pregunta suelta no tiene una frase anterior de la que
   heredarla. Devuelve por qué está mal, o '' si está bien escrita y cada
   artículo, inciso o numeral es de los que se leyeron en esa norma. */
const UNA_CITA = new RegExp('^(' + NOMBRE_NORMA + '), (' + PIEZAS + ')$');
function normaMal(s) {
  if (typeof s !== 'string' || !s) return 'no trae cita';
  for (const trozo of s.split('; ')) {
    const m = UNA_CITA.exec(trozo);
    if (!m) return 'mal escrita: «' + trozo + '»';
    const mal = citaMal(m[1], m[2], null, null);
    if (mal) return mal;
  }
  return '';
}
/* Lo que cita una `norma`, norma por norma: { 'Ley': [16], … }. */
function deNorma(s) {
  const out = {};
  String(s || '').split('; ').forEach(trozo => {
    const m = UNA_CITA.exec(trozo);
    if (!m) return;
    let x;
    RE_PIEZA.lastIndex = 0;
    while ((x = RE_PIEZA.exec(m[2]))) if (!x[1]) (out[m[1]] = out[m[1]] || []).push(...numeros(x[3]));
  });
  return out;
}

/* La norma de la que se viene hablando en un punto del texto: la última que
   se nombró antes. «Reglamento General de la Ley Fundamental de Educación»
   es el Reglamento General, no la Ley; y la «Ley de Fortalecimiento» y la
   «ley especial» no son ninguna de las tres. */
const RE_NOMBRADA = /Reglamento General(?: de la Ley Fundamental de Educación)?|Reglamento de Centros|(?<![\p{L}])Ley(?! de Fortalecimiento)(?![\p{L}])/gu;
function normaAntes(t, hasta) {
  const antes = t.slice(Math.max(0, hasta - 420), hasta);
  let u = null, x;
  RE_NOMBRADA.lastIndex = 0;
  while ((x = RE_NOMBRADA.exec(antes))) u = x[0];
  return !u ? '' : /^Reglamento General/.test(u) ? 'Reglamento General' : u;
}

/* Las citas de un texto corrido. Toda cita se resuelve:
   · «Ley, art. 16» o, en una lista que ya dijo su norma, «art. 10»: la cita
     entera, con la norma que trae o la que se venía nombrando. Si lleva
     página (solo en Recursos), la página también se comprueba: «Ley, art.
     16, pág. 5» o «art. 10, págs. 2 y 3»;
   · «El artículo 16 de la Ley está en la página 5» no lleva «pág.»: no es una
     cita, y la mira la mención del artículo;
   · «Reglamento de Centros, pág. 2»: la página es una de las que la misión
     leyó en esa norma.
   Y todo artículo que se nombra, lleve página o no, es de los que se leyeron
   en alguna de las tres normas (en la suya, si la frase la dice). */
const RE_CITA = new RegExp(SIN_LETRA + '(?:(' + NOMBRE_NORMA + '), )?(' + PIEZAS + ')(?:, (págs?)\\. (' + LP + '))?(?![\\d]|(?:, | y | a )\\d)', 'gu');
const RE_PAG = new RegExp(SIN_LETRA + '(págs?)\\. (' + LP + ')', 'gu');
const RE_MENCION = new RegExp(SIN_LETRA + '(?:[Aa]rts?\\.|[Aa]rtículos?) (' + LA + ')(?: (?:de la|del) (' + NOMBRE_NORMA + '))?', 'gu');
const RE_INCISO = new RegExp(SIN_LETRA + '[Ii]ncisos? (' + LI + ')', 'gu');
const TODAS_LAS_PAGINAS = [...new Set([].concat(...NORMAS.map(n => PAGINAS_DE[n])))];
/* Citas que ya estaban sin su norma antes de quitar las páginas, y cuya
   norma no es la última que nombra la frase. Arreglarlas es tocar
   contenido: van anotadas en las dudas del PR de diciembre de 2026 para
   que las decida Josué. No se añade ninguna más. */
const YA_SIN_NORMA = [/Gobierno Escolar \((arts\. 72 y 75)\)/g];
function citasMal(texto, donde) {
  const out = [];
  const t = String(texto);
  const cubiertas = [];
  const perdonadas = [];
  YA_SIN_NORMA.forEach(re => { let x; re.lastIndex = 0; while ((x = re.exec(t))) perdonadas.push(x.index + x[0].indexOf(x[1])); });
  let m;
  RE_CITA.lastIndex = 0;
  while ((m = RE_CITA.exec(t))) {
    cubiertas.push([m.index, m.index + m[0].length]);
    if (!m[1] && perdonadas.includes(m.index)) continue;
    const mal = citaMal(m[1] || normaAntes(t, m.index), m[2], m[3] || null, m[3] ? numeros(m[4]) : null);
    if (mal) out.push(donde + ': «' + m[0] + '»: ' + mal);
  }
  RE_PAG.lastIndex = 0;
  while ((m = RE_PAG.exec(t))) {
    if (cubiertas.some(([a, b]) => m.index >= a && m.index < b)) continue;
    const pags = numeros(m[2]);
    const norma = normaAntes(t, m.index);
    const deDonde = norma ? PAGINAS_DE[norma] : TODAS_LAS_PAGINAS;
    const ajenas = pags.filter(p => !deDonde.includes(p));
    if (ajenas.length) out.push(donde + ': «' + t.slice(Math.max(0, m.index - 40), m.index + m[0].length) + '»: la página ' + ajenas.join(', ') + ' no es de ningún artículo que la misión use' + (norma ? ' de «' + norma + '»' : ''));
  }
  RE_MENCION.lastIndex = 0;
  while ((m = RE_MENCION.exec(t))) {
    const donde2 = m[2] ? [m[2]] : NORMAS;
    const fuera = numeros(m[1]).filter(n => !donde2.some(k => TABLA[k][n]));
    if (fuera.length) out.push(donde + ': «' + m[0] + '»: el artículo ' + fuera.join(', ') + ' no está entre los que se leyeron en la imagen' + (m[2] ? ' de «' + m[2] + '»' : ''));
  }
  RE_INCISO.lastIndex = 0;
  while ((m = RE_INCISO.exec(t))) {
    const ajenos = letras(m[1]).filter(l => !'abcdefghi'.includes(l));
    if (ajenos.length) out.push(donde + ': «' + m[0] + '»: ningún artículo de la misión tiene el inciso ' + ajenos.join('), ') + ')');
  }
  return out;
}
/* Cuántas citas con su norma lleva un texto: «Ley, art. 16», «Reglamento
   de Centros, encabezado». Antes se contaban las páginas; ahora la página
   ya no se cita fuera de Recursos. */
const RE_CUENTA = new RegExp(SIN_LETRA + NOMBRE_NORMA + ', (?:encabezado|[Aa]rts?\\. \\d)', 'gu');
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
     «¿Qué forma usa el artículo 72?» y «Consejo Escolar de Desarrollo» dicen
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
  const enCatalogo = (cat.MISSIONS || []).filter(m => /directiva|d04-ley-fundamental/i.test(String(m.url) + ' ' + String(m.title)));
  ok((cat.MISSIONS || []).length > 50 && !enCatalogo.length, 'no está en el catálogo del alumno (js/data/misiones.js)', enCatalogo.map(m => m.title));
  ok(cat.RUTAS && !/directiva|d04-ley-fundamental/i.test(JSON.stringify(cat.RUTAS)), 'ni en la Ruta de la Palabra ni en ninguna otra ruta');
  const asoma = Object.keys(a.publicos).filter(k => SU_NOMBRE.test(a.publicos[k]));
  ok(Object.keys(a.publicos).length >= PUBLICOS.length && !asoma.length, 'ninguna página ni dato que abre el alumno o la familia la nombra', asoma);
  const M = carga(a.maestro.replace(/document\.addEventListener\([\s\S]*$/, ''));
  const areas = (M.MF_AREAS || []).filter(x => x.k === 'directiva');
  ok(areas.length === 1 && areas[0].titulo === 'Concurso de Directiva Docente', 'las Misiones del maestro tienen un área «directiva» que se llama «Concurso de Directiva Docente»', areas.map(x => x.titulo));
  const suyas = [].concat(...(M.MF_AREAS || []).map(x => x.temas.filter(t => t.url === PAGINA).map(() => x.k)));
  ok(suyas.join() === 'directiva', 'la misión se abre desde esa área y solo desde ella', suyas);
  const temasArea = (areas[0] || {}).temas || [];
  const suTema = temasArea.find(t => t.url === PAGINA) || {};
  ok(suTema.t === TITULO_AREA, 'y allí lleva su título entero, con «D04» delante', suTema.t);
  const pos = re => temasArea.findIndex(t => re.test((t.t || '') + ' ' + (t.url || '')));
  const orden = [pos(/^D01 · /), pos(/^D08 · /), pos(/directiva-pec-guia-2008\//), pos(/^D14 · /), pos(/^D03 · /), pos(/^D09 · /), temasArea.indexOf(suTema)];
  ok(orden.every((p, i) => p >= 0 && (i === 0 || p > orden[i - 1])), 'va después de D01, de D08, de la misión de la Guía del PEC de 2008, de D14, de D03 y de D09, en ese orden', temasArea.map(t => (t.t || '').slice(0, 12)));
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

  /* ── 2 · tres fuentes, por norma, artículo y página ─────────── */
  titulo('2 · Tres fuentes, y cada dato con su norma y su artículo');
  const sinPdf = NORMAS.filter(n => !a.hayPdf[n]);
  ok(!sinPdf.length, 'las tres normas están en _dev/leyes/, que es donde se guardan las fuentes', sinPdf);
  ok(NORMAS.every(n => a.leeme.includes(path.basename(PDFS[n]))) && /misión D04/.test(a.leeme) && /escaneo|escaneada/.test(a.leeme) && /dos columnas/.test(a.leeme), 'y el README de las fuentes nombra los tres PDF, la misión y cómo se leen');
  const tresNormas = textoDe(pagina, 'las-tres-normas');
  ok(/Decreto No\. 262-2011/.test(tresNormas) && /La Gaceta No\. 32,754, del 22 de febrero de 2012/.test(tresNormas) && /escaneo de 15 páginas/.test(tresNormas) && /Acuerdo Ejecutivo No\. 1358-SE-2014/.test(tresNormas) && /19 páginas/.test(tresNormas) && /Acuerdo Ejecutivo No\. 1361-SE-2014/.test(tresNormas) && /9 páginas/.test(tresNormas) && /La Gaceta No\. 33,533, del 17 de septiembre de 2014/.test(tresNormas) && /de A\. 174 a A\. 182/.test(tresNormas),
    'la sección Aprende presenta las tres normas: su decreto o su acuerdo, su Gaceta y las páginas de cada PDF');
  const ref = textoDe(pagina, 'docente-referencia');
  ok(/sale de tres fuentes/.test(ref) && /Decreto No\. 262-2011/.test(ref) && /La Gaceta No\. 32,754 del 22 de febrero de 2012/.test(ref) && /Acuerdo Ejecutivo No\. 1358-SE-2014/.test(ref) && /Acuerdo Ejecutivo No\. 1361-SE-2014/.test(ref) && /La Gaceta No\. 33,533 del 17 de septiembre de 2014/.test(ref) && /La página que se cita es la hoja del PDF/.test(ref) && /la Ley es un escaneo/.test(ref) && /mezcla las dos columnas/.test(ref),
    'Recursos las repite, dice que son las únicas, avisa que la página citada es la hoja del PDF, que la Ley es un escaneo y que el texto de los reglamentos mezcla las columnas');
  const listas = { 'Ley': renglones(pagina, 'paginas-ley'), 'Reglamento General': renglones(pagina, 'paginas-reglamento-general'), 'Reglamento de Centros': renglones(pagina, 'paginas-reglamento-centros') };
  const listaMal = [].concat(...NORMAS.map(n => [].concat(...listas[n].map(li => (li.startsWith(n + ', ') ? citasMal(li, 'Recursos') : ['Recursos: «' + li.slice(0, 50) + '» no empieza por «' + n + '»'])))));
  ok(listas['Ley'].length >= 5 && listas['Reglamento General'].length >= 4 && listas['Reglamento de Centros'].length >= 6 && !listaMal.length && listas['Reglamento de Centros'].some(li => /^Reglamento de Centros, art\. 7, pág\. 2: las siete clasificaciones/.test(li)),
    'y lista, norma por norma, los artículos y las páginas que usa (' + NORMAS.map(n => listas[n].length).join(' + ') + ')', listaMal.slice(0, 3));
  const afirmado = cuatro;
  const ajenos = afirmado.filter(([, t]) => OTRO_ACUERDO.test(t)).map(([k, t]) => k + ': ' + OTRO_ACUERDO.exec(t)[0]);
  const acuerdos = [...new Set([].concat(...afirmado.map(([, t]) => t.match(/\d{4}-SE-\d{2,4}|(?<!\d)\d{3}-\d{4}(?!\d)/g) || [])))].sort();
  ok(!ajenos.length && acuerdos.join() === '1358-SE-2014,1361-SE-2014,262-2011', 'no se cita ningún otro decreto ni acuerdo: solo el 262-2011, el 1358-SE-2014 y el 1361-SE-2014', ajenos.concat(acuerdos));
  const siglas = todo.filter(([, t]) => SIGLA_AJENA.test(t)).map(([k, t]) => k + ': ' + SIGLA_AJENA.exec(t)[0]);
  ok(!siglas.length, 'ni se usa un manual del SACE ni la sigla de un instrumento que es de otra misión (POA, PCC)', siglas);

  const sinNorma = preguntas.map(it => ({ it, mal: normaMal(it.norma) })).filter(x => x.mal).map(x => x.it.banco + ' ' + (x.it.k || x.it.q || x.it.term) + ': ' + x.mal);
  ok(preguntas.length >= 130 && !sinNorma.length, 'cada pregunta del examen, del diagnóstico y del laboratorio dice su norma y su artículo, sin página, y el artículo es de los que se leyeron en esa norma (' + preguntas.length + ')', sinNorma.slice(0, 5));
  const malDatos = [...new Set([].concat(...datos.map(s => citasMal(s, 'contenido'))))];
  ok(cuentaCitas(textoDatos) >= 150 && !malDatos.length, 'ningún dato cita un artículo que no se leyó en su norma, ni un inciso o un numeral que el artículo no tiene', malDatos.slice(0, 5));
  const malPagina = [...new Set(citasMal(parrafosPagina, 'página'))];
  ok(cuentaCitas(textoPagina) >= 60 && !malPagina.length, 'ni la pantalla cita mal', malPagina.slice(0, 5));
  const malGuion = [...new Set(citasMal(propioTextos, 'guion'))];
  ok(!malGuion.length, 'ni el guion de la misión cita mal', malGuion.slice(0, 5));
  const malAfianza = [...new Set([].concat(...afianza.map(s => citasMal(s, 'afianza'))))];
  ok(cuentaCitas(textoAfianza) >= 100 && !malAfianza.length, 'ni «Afianza lo aprendido» cita mal, en sus actividades y en sus dibujos', malAfianza.slice(0, 5));
  const malFicha = [...new Set(citasMal(parrafosFicha, 'ficha'))];
  okF(cuentaCitas(textoFicha) >= 25 && !malFicha.length, 'ni la ficha cita mal', malFicha.slice(0, 5));
  const pies = [].concat(...todo.map(([k, t]) => (t.match(/A\. \d{3}/g) || []).filter(p => +p.slice(3) < 174 || +p.slice(3) > 182).map(p => k + ': ' + p)));
  ok(!pies.length && /hoja 2 de ese PDF, que lleva impreso el pie A\. 175/.test(ref), 'el pie impreso del Reglamento de Centros que se nombra va de A. 174 a A. 182, y el A. 175 es el de la página 2', pies);

  /* Cada tarjeta de Aprende que enseña un artículo termina diciendo de dónde
     sale. Las tres que no enseñan un dato del texto no la llevan. */
  const iA = pagina.indexOf('id="s-aprende"'), jA = pagina.indexOf('id="s-estructura"');
  const guia = pagina.slice(iA, jA);
  const tarjetas = guia.split(/<h2[^>]*>/).slice(1).map(t => ({ titulo: sinEtiquetas(t.split('</h2>')[0]), cuerpo: t }));
  const queEnsenan = tarjetas.filter(t => !TARJETAS_SIN_CITA.test(t.titulo));
  const sinCita = queEnsenan.filter(t => {
    const m = /<p class="fuente-guia">📜 ([^<]*?)\.<\/p>/.exec(t.cuerpo);
    return !m || !new RegExp('^' + NOMBRE_NORMA + ', ').test(m[1]) || citasMal(m[1], 'tarjeta').length || !cuentaCitas(m[1]);
  }).map(t => t.titulo);
  ok(queEnsenan.length >= 15 && tarjetas.length - queEnsenan.length === 3 && !sinCita.length, 'cada tarjeta de Aprende termina con su norma y su artículo (' + queEnsenan.length + ')', sinCita);
  const enlaces = (pagina + fichaHtml).match(/href="[^"]*"/g) || [];
  const reparte = enlaces.filter(h => /_dev\/|\.pdf(\?|#|")/i.test(h));
  ok(!reparte.length, 'ni la misión ni la ficha enlazan la carpeta de fuentes, que no se publica', reparte);

  /* ── 3 · al pie de la letra ────────────────────────────────── */
  titulo('3 · Al pie de la letra, con sus signos');
  const siete = renglones(pagina, 'siete-clasificaciones');
  const sieteMal = ART_7_CENTROS.map((x, i) => (siete[i] === x ? null : 'numeral ' + (i + 1))).filter(Boolean);
  ok(siete.length === 7 && !sieteMal.length, 'el artículo 7 del Reglamento de Centros va completo: sus siete clasificaciones, con cada letra, copiadas del impreso', sieteMal);
  ok(textoDe(pagina, 'articulo-7').includes('«' + COMA_DEL_7 + '»'), 'empieza como el impreso, con su coma: «Los Centros educativos, se clasifican:»');
  ok(/ e\) Fronterizos$/.test(siete[1] || '') && /con una o más Especialidades$/.test(siete[3] || ''), '«Fronterizos» y «Especialidades» cierran su línea sin punto y coma, como en el impreso', [siete[1], siete[3]].map(s => String(s).slice(-22)));
  const avisoComa = textoDe(pagina, 'coma-del-7');
  ok(avisoComa.includes('«' + COMA_DEL_7 + '», con una coma después de «educativos»') && /«Fronterizos», en el numeral 2, y «Especialidades», al final del numeral 4, van sin punto y coma/.test(avisoComa) && /La misión no añade ni quita esos signos\./.test(avisoComa),
    'y la pantalla avisa de la coma y de las dos líneas sin signo, y dice que no los toca');
  const arregladas = cuatro.filter(([, t]) => ERRATA_ARREGLADA.test(t)).map(([k, t]) => k + ': «' + ERRATA_ARREGLADA.exec(t)[0] + '»');
  ok(!arregladas.filter(x => !/^ficha/.test(x)).length, 'nadie afirma un signo o una palabra «arreglados»: ni el artículo 7 sin su coma, ni «Fronterizos;», ni «emitan cumplir», ni otra letra para «en base a»', arregladas);
  okF(textoFicha.length > 2000 && !arregladas.filter(x => /^ficha/.test(x)).length, 'ni la teoría de la ficha arregla un signo', arregladas);
  const cambiadas = [['página', textoPagina], ['contenido', textoAfirman], ['guion', propioTextos], ['afianza', textoAfianza]].map(([k, t]) => [k, citasCambiadas(t)]).filter(x => x[1].length).map(x => x[0] + ': ' + x[1][0]);
  ok((textoPagina.match(/«/g) || []).length >= 80 && !cambiadas.length, 'toda cita entre comillas que empieza como un texto del impreso sigue como el impreso', cambiadas);
  const cambiadasFicha = citasCambiadas(teoriaFicha);
  okF(textoFicha.length > 2000 && !cambiadasFicha.length, 'y las citas entre comillas de la ficha también siguen al impreso', cambiadasFicha.slice(0, 2));
  ok(textoPagina.includes('«ARTÍCULO 15.- El Sistema Nacional de Educación está conformado por los componentes siguientes: 1) Educación Formal; 2) Educación No Formal; y, 3) Educación Informal.»') && textoPagina.includes('«Los tres (3) componentes son interdependientes y ofrecen opciones formativas diferentes y complementarias, acordes con los principios de equidad, calidad, pertinencia y eficiencia de la educación.»'), 'los tres componentes del artículo 15 de la Ley van como están impresos, y son «interdependientes»');
  ok(textoPagina.includes('1) Educación Pre-básica; 2) Educación Básica; 3) Educación Media; y, 4) Educación Superior.'), 'y los cuatro niveles del artículo 20, también');
  ok(textoPagina.includes('a. Componentes: Educación Formal, Educación No Formal y Educación Informal; b. Niveles: Pre básica, básica, media y superior; y, c. Modalidades: Como opciones curriculares para dar respuesta a requerimientos específicos de formación.'), 'el artículo 23 del Reglamento General va entero: componentes, niveles y modalidades');
  const filasNiveles = filasDe(pagina, 'tabla-niveles');
  ok(filasNiveles.length === 4 && [21, 22, 23, 24].every((n, i) => filasNiveles[i][2] === 'Ley, art. ' + n) && /Cuatro, cinco y seis años/.test(filasNiveles[0][1]) && /seis a los catorce/.test(filasNiveles[1][1]) && /quince a los diecisiete/.test(filasNiveles[2][1]) && /La Ley no las da/.test(filasNiveles[3][1]),
    'la tabla de los niveles da a cada uno su artículo y sus edades de referencia, y dice que la Ley no da las de la Educación Superior', filasNiveles.map(f => f[2]));
  /* En la ficha se miran los renglones enteros: «Fronterizos;» contiene
     «Fronterizos», y un `includes` no vería el signo añadido. */
  const sieteFicha = (ficha.match(/<li>\s*(?:<b>)?«Por [\s\S]*?<\/li>/g) || []).map(sinEtiquetas);
  okF(sieteFicha.length === 7 && ART_7_CENTROS.every((x, i) => sieteFicha[i] === x) && textoFicha.includes('«Artículo 7. ' + COMA_DEL_7 + '»'), 'la ficha copia el artículo 7 igual, con su coma');

  /* ── 4 · los nombres del consejo y del proyecto ────────────── */
  titulo('4 · Cada forma impresa, con su artículo');
  const tresNombres = textoDe(pagina, 'tres-nombres-del-consejo');
  ok(/Reglamento de Centros, art\. 72: «Consejo Escolar de Desarrollo»\. No añade «del Centro Educativo»\./.test(tresNombres) && /Ley, art\. 16: «Consejos de Desarrollo del Centro Educativo»\. No lleva «Escolar»\./.test(tresNombres) && /Reglamento General, arts\. 140 y 145: «Consejo Escolar de Desarrollo del Centro Educativo \(CED\)»\./.test(tresNombres) && /no las iguala por su cuenta/.test(tresNombres),
    'la pantalla junta las tres formas con que los impresos nombran al consejo, cada una con su artículo, y dice que no las iguala');
  ok(textoPagina.includes('«' + CENTROS_72 + '»'), 'el artículo 72 del Reglamento de Centros va entero, con «Consejo Escolar de Desarrollo»');
  /* Quien cita solo el artículo 72 no le pone el «del Centro Educativo» ni la
     sigla; quien cita solo el 16 no le pone «Escolar». */
  const solo72 = queDicen(/(?:art\.|artículo) 72(?!\d)/, /140|145|(?:art\.|artículo) 16(?!\d)/, null, true).map(([k, l]) => [k, l.filter(o => /Consejo Escolar de Desarrollo del Centro Educativo|\(CED\)|(?<![\p{L}«])CED(?![\p{L}])/u.test(sinComillasNegadas(o)))]).filter(x => x[1].length);
  ok(!deMision(solo72).length, 'quien cita el artículo 72 no le añade «del Centro Educativo» ni la sigla', deMision(solo72));
  const solo16 = queDicen(/(?:art\.|artículo) 16(?!\d)/, /140|145|(?:art\.|artículo) 72(?!\d)|Reglamento de Centros, art\. 16/, null, true).map(([k, l]) => [k, l.filter(o => /Consejos? Escolar(?:es)? de Desarrollo/.test(sinComillasNegadas(o)))]).filter(x => x[1].length);
  ok(!deMision(solo16).length, 'y quien cita el artículo 16 de la Ley no le añade «Escolar»', deMision(solo16));
  okF(textoFicha.length > 2000 && !deFicha(solo72).length && !deFicha(solo16).length && /«Consejo Escolar de Desarrollo»/.test(textoFicha) && /«Consejos de Desarrollo del Centro Educativo»/.test(textoFicha), 'la ficha también copia cada forma con su artículo', deFicha(solo72).concat(deFicha(solo16)));
  const avisoProyecto = textoDe(pagina, 'proyecto-institucional');
  ok(/El inciso c\) dice «Proyecto Educativo Institucional»\./.test(avisoProyecto) && /el artículo 145 dice «Proyecto Educativo de Centro \(PEC\)»/.test(avisoProyecto) && /esta misión tampoco lo afirma/.test(avisoProyecto) && textoPagina.includes('«' + GENERAL_140_C + '»'),
    'el inciso c) del artículo 140 va entero, con «Proyecto Educativo Institucional», y la pantalla avisa que el 145 dice «de Centro» sin afirmar que sean lo mismo');
  const solo140 = queDicen(/(?:art\.|artículo) 140(?!\d)/, /145/, null, true).map(([k, l]) => [k, l.filter(o => /Proyecto Educativo de Centro|(?<![\p{L}])PEC(?![\p{L}])/u.test(sinComillasNegadas(o)))]).filter(x => x[1].length);
  ok(!deMision(solo140).length, 'quien cita el artículo 140 no le cambia el nombre por «Proyecto Educativo de Centro»', deMision(solo140));
  okF(textoFicha.length > 2000 && !deFicha(solo140).length && /Proyecto Educativo Institucional/.test(textoFicha), 'ni la ficha le cambia el nombre al proyecto del artículo 140', deFicha(solo140));

  /* ── 5 · no se inventa lo que las normas callan ────────────── */
  titulo('5 · No se inventa lo que las normas callan');
  const organiza = queDicen(/Consejo de Maestros/, NIEGA_O_PREGUNTA, null, true).map(([k, l]) => [k, l.filter(o => /(?<![\p{L}])(?:integra\p{L}*|preside\p{L}*|se reúne\p{L}*|sesiona\p{L}*|conforma\p{L}*|convoca\p{L}*|elige\p{L}*|quórum|secretari[oa])(?![\p{L}])/iu.test(o))]).filter(x => x[1].length);
  ok(!deMision(organiza).length, 'ninguna frase afirma quién integra el Consejo de Maestros, quién lo preside ni cada cuánto se reúne', deMision(organiza));
  okF(textoFicha.length > 2000 && !deFicha(organiza).length, 'ni la teoría de la ficha le inventa una organización al Consejo de Maestros', deFicha(organiza));
  const sinOrg = textoDe(pagina, 'sin-organizacion');
  ok(/Lo que el inciso no dice: quiénes integran el Consejo de Maestros, quién lo preside, cada cuánto se reúne ni qué funciones tiene\./.test(sinOrg) && /Ninguna de las tres normas de esta misión lo dice\./.test(sinOrg) && /sería inventada/.test(sinOrg) && /es una vía por la que el docente aporta ideas y sugerencias/.test(textoDe(pagina, 'consejo-de-maestros')),
    'la pantalla lo dice: del Consejo de Maestros solo se afirma que es una vía de aporte, y su organización no se enseña porque sería inventada');
  const labMaestros = lab.find(c => c.k === 'lab-consejo-maestros') || { opciones: [] };
  const buenaMaestros = labMaestros.opciones.find(o => o.ok) || {};
  ok(/^Reglamento General, art\. 140, inciso c\)(?:;|$)/.test(labMaestros.norma || '') && /(?<![\p{L}])no(?![\p{L}])/iu.test(String(buenaMaestros.t) + ' ' + String(buenaMaestros.porque)) && labMaestros.opciones.some(o => !o.ok && /integra|preside|reún/i.test(o.t)),
    'el laboratorio tiene un caso del Consejo de Maestros en que inventarle una organización es la decisión equivocada', labMaestros.opciones.map(o => o.t.slice(0, 40)));
  const desarrolla = queDicen(/Gobierno Escolar/, NIEGA_O_PREGUNTA, null, true).map(([k, l]) => [k, l.filter(o => /(?<![\p{L}])(?:elecci\p{L}*|votaci\p{L}*|president\p{L}*|integra\p{L}*|cargos?|campaña\p{L}*|planilla\p{L}*|se elige\p{L}*)(?![\p{L}])/iu.test(o) && !/Reglamento de los Educandos/.test(o))]).filter(x => x[1].length);
  ok(!deMision(desarrolla).length, 'el Gobierno Escolar del artículo 75 no se desarrolla: nadie afirma cómo se elige ni quién lo integra', deMision(desarrolla));
  okF(textoFicha.length > 2000 && !deFicha(desarrolla).length, 'ni la ficha desarrolla el Gobierno Escolar', deFicha(desarrolla));
  const tarjeta75 = textoDe(pagina, 'gobierno-escolar');
  ok(tarjeta75.includes('«Artículo 75. En cada centro educativo deberá organizarse por cada nivel y ciclo que atienda,» el Gobierno Escolar «que se regulará por el Reglamento de los Educandos derivado de la Ley Fundamental de Educación,»') && /que no está entre las fuentes de la plataforma\. Aquí no se desarrolla\./.test(tarjeta75) && /termina en una coma, sin punto final/.test(textoDe(pagina, 'gobierno-en-minusculas')) && /con minúsculas; esta misión lo escribe con mayúsculas/.test(textoDe(pagina, 'gobierno-en-minusculas')),
    'la tarjeta del artículo 75 lo copia, dice que no se desarrolla y avisa que el impreso termina en coma y escribe el órgano con minúsculas');
  /* El artículo 65 del Reglamento de Centros es de D09: solo se nombra para
     mandar allá. */
  const del65 = queDicen(/(?:art\.|artículo) 65(?!\d)/, /D09|su propia misión|no se repiten|\(otra misión\)/, null, true);
  ok(!deMision(del65).length && !deFicha(del65).length && /Aquí no se repiten\./.test(textoDe(pagina, 'la-direccion')) && recursos.includes('../directiva-d09-funciones-archivo/d09-funciones-archivo.html'),
    'las trece funciones del artículo 65 no se repiten: solo se nombran para mandar a la misión D09', deMision(del65).concat(deFicha(del65)));
  /* Se quita lo que va entre comillas (ahí se cita lo que el impreso NO dice)
     y los Directores de fuera del centro. Lo que quede con la palabra
     «director» es una afirmación. */
  const sinTitulo = o => o.split(TITULO_D09).join(' ').replace(/«[^«»]*»/g, '«»').replace(OTRAS_DIRECCIONES, ' ');
  const dicenDirector = queDicen(DIRECTOR, null, sinTitulo);
  ok(!deMision(dicenDirector).length, 'ninguna frase de la pantalla, de los datos ni del guion habla de «el director»: la palabra solo va entre comillas o como respuesta equivocada', deMision(dicenDirector));
  okF(textoFicha.length > 2000 && !deFicha(dicenDirector).length, 'ni la teoría de la ficha habla de «el director» fuera de comillas', deFicha(dicenDirector));
  ok(/Dice «La Dirección del centro educativo»\. No dice «el director»\./.test(textoPagina) && textoPagina.includes('«' + LEY_45 + '»') && /La Ley no escribe «el director»\. Escribe «La Dirección del centro educativo»\./.test(textoDe(pagina, 'no-esta-en-las-normas')),
    'el artículo 45 de la Ley va entero, y la pantalla dice dos veces que escribe «La Dirección del centro educativo», no «el director»');
  const introLab = (C.laboratorioDirector || {}).intro || '';
  ok(/no escribe «el director»: habla de «La Dirección del centro educativo»/.test(introLab), 'el laboratorio lo avisa antes del primer caso');

  /* ── 6 · la gratuidad ──────────────────────────────────────── */
  titulo('6 · La gratuidad, con sus dos frases como están');
  const gratuidad = textoDe(pagina, 'la-gratuidad');
  ok(gratuidad.includes('«' + LEY_7 + '»'), 'el artículo 7 de la Ley va entero: «Queda prohibida cualquier exigencia de contribuciones económicas o en especie…»');
  ok(gratuidad.includes('«' + CENTROS_8 + '»'), 'y el primer párrafo del artículo 8 del Reglamento de Centros, entero: «La condición de centro oficial no excluye las aportaciones financieras…»');
  ok(/Una frase no borra la otra\./.test(gratuidad) && /Lo que la Ley prohíbe es exigir; lo que el reglamento no excluye es que alguien aporte\./.test(gratuidad) && /pero no dice cuál es\. Queda como fuente pendiente\./.test(gratuidad), 'la pantalla dice que una frase no borra la otra, y que la Ley no nombra el reglamento con que se sanciona');
  const dosFrases = textoDe(pagina, 'dos-frases');
  ok(/«cualquier exigencia de contribuciones económicas o en especie»/.test(dosFrases) && /«por parte de los docentes o autoridades educativas»/.test(dosFrases) && /«no excluye»/.test(dosFrases), 'y pone las dos frases frente a frente, con las palabras de cada una');
  const voluntarias = queDicen(/(?<![\p{L}])voluntari\p{L}*/iu, NIEGA, sinComillas, true);
  ok(!deMision(voluntarias).length, 'nadie le añade a las aportaciones la palabra «voluntarias», que no está impresa', deMision(voluntarias));
  okF(textoFicha.length > 2000 && !deFicha(voluntarias).length && textoFicha.includes('Queda prohibida cualquier exigencia de contribuciones económicas o en especie por parte de los docentes o autoridades educativas') && textoFicha.includes('La condición de centro oficial no excluye las aportaciones financieras provenientes de las municipalidades, padres de familia, instituciones y comunidad educativa en general'),
    'la ficha copia las dos frases como están, y tampoco dice «voluntarias»', deFicha(voluntarias));
  const delArt7 = examen.filter(it => /Ley, art\. 7(?:;|$)/.test(it.norma || '')), delArt8 = preguntas.filter(it => /Reglamento de Centros, art\. 8(?:;|$)/.test(it.norma || ''));
  const noExcluye = examen.find(it => it.k === 'tf-8-no-excluye') || {};
  ok(delArt7.length >= 4 && delArt8.length >= 5 && noExcluye.a === false && lab.some(c => c.k === 'lab-cobro' && /Ley, art\. 7(?:;|$)/.test(c.norma)) && lab.some(c => c.k === 'lab-aporte' && /Reglamento de Centros, art\. 8(?:;|$)/.test(c.norma)),
    'el examen, el diagnóstico y el laboratorio preguntan por las dos: la prohibición del artículo 7 de la Ley y el «no excluye» del artículo 8 del Reglamento de Centros', [delArt7.length, delArt8.length]);

  /* ── 7 · los doscientos días ───────────────────────────────── */
  titulo('7 · Los doscientos días');
  const dias = textoDe(pagina, 'doscientos-dias');
  ok(dias.includes('«' + LEY_16_DIAS + '»') && dias.includes('«' + LEY_16_INFORME + '»'), 'los dos últimos párrafos del artículo 16 de la Ley van enteros: los doscientos (200) días y el informe mensual');
  const avisoOmitan = textoDe(pagina, 'omitan');
  ok(/La Ley dice «omitan», con «o»: dejar de hacer\. No dice «emitan»\./.test(avisoOmitan) && /«Consejos de Desarrollo del Centro Educativo», sin la palabra «Escolar»/.test(avisoOmitan), 'la pantalla avisa que el impreso dice «omitan», con «o», y que nombra a los «Consejos de Desarrollo del Centro Educativo», sin «Escolar»');
  const emitan = queDicen(/(?<![\p{L}])emit\p{L}+/iu, null, sinComillas);
  ok(!deMision(emitan).length, 'nadie afirma «emitan»: la palabra solo va entre comillas, para decir que el impreso no la escribe, o como respuesta equivocada', deMision(emitan));
  okF(textoFicha.length > 2000 && !deFicha(emitan).length && textoFicha.includes('omitan cumplir con esta disposición incurren, en responsabilidad administrativa y civil'), 'y la ficha copia «omitan cumplir con esta disposición incurren, en responsabilidad administrativa y civil»', deFicha(emitan));
  const tfOmitan = examen.find(it => it.k === 'tf-omitan') || {};
  ok(tfOmitan.a === true && /«omitan», con «o»/.test(tfOmitan.q || '') && textoDatos.split('Consejos de Desarrollo del Centro Educativo').length > 6, 'el examen pregunta por esa letra, y los datos repiten la forma del artículo 16');
  const menos200 = queDicen(/(?<![\p{L}\d])(?:180|190|210|ciento ochenta|ciento noventa|doscientos diez)(?![\p{L}\d]) días/iu, null, null, true);
  ok(!deMision(menos200).length && /al menos, doscientos \(200\) días/.test(textoPagina), 'y nadie afirma otro número de días que «al menos, doscientos (200)»', deMision(menos200));

  /* ── 8 · el centro es inventado ────────────────────────────── */
  titulo('8 · El centro del caso es inventado, y se dice');
  const cabezaLab = textoDe(pagina, 's-lab');
  ok(/Cerro de Tinta»\. Ese centro es inventado/.test(cabezaLab) && /Cerro de Tinta, un centro inventado/.test(introLab) && /\(La escena es inventada\.\)/.test(textoPagina) && /Cerro de Tinta, que es inventado/.test(propio),
    'el laboratorio dice que el Centro de Educación Básica Cerro de Tinta es inventado, y la escena de entrada también lo dice');
  okF(/Cerro de Tinta/.test(textoFicha) ? /Cerro de Tinta[^.]*(?:es inventado|son inventados)/.test(textoFicha) : textoFicha.length > 2000, 'y la ficha, si nombra el centro, dice que es inventado');
  const centros = todo.filter(x => x[0] !== 'guion').map(([k, t]) => [k, (t.match(/(?<![\p{L}])(?:Centro de Educación Básica|Instituto|Escuela|Jardín de Niños|Colegio) [A-ZÁÉÍÓÚ][\p{L}]+(?: (?:(?:de|del|la|los) )?[A-ZÁÉÍÓÚ][\p{L}]+)*/gu) || []).filter(n => !/Cerro de Tinta/.test(n))]).filter(x => x[1].length).map(x => x[0] + ': ' + x[1][0]);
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
  ok(temasD.map(t => t.id).join() === TEMAS.join() && !temasMal.length, 'los cuatro temas dicen su nombre, sus artículos con su norma y una tarjeta de Aprende que existe', temasMal);
  ok(/id="s-diagnostico"/.test(pagina) && /id="invita-diagnostico"/.test(pagina) && /La meta aquí es 100\./.test(propio) && !/\b75\b/.test(propio), 'tiene su pestaña, se invita desde la primera tarjeta, dice que la meta es 100 y no nombra un listón de aprobado');

  /* ── 10 · el laboratorio ───────────────────────────────────── */
  titulo('10 · El laboratorio: aplique las tres normas en su centro');
  const malArmados = lab.filter(c => !(c.k && c.titulo && c.situacion && c.pregunta === '¿Qué hace usted?' && Array.isArray(c.opciones) && c.opciones.length >= 3 && c.opciones.filter(o => o.ok).length === 1 && c.opciones.every(o => o.t && o.porque))).map(c => c.k);
  ok(lab.length >= 16 && !malArmados.length, 'cada caso trae su situación, «¿Qué hace usted?», una sola decisión correcta y la razón de cada opción (' + lab.length + ')', malArmados);
  ok(TEMAS.every(t => lab.filter(c => c.tema === t).length >= 4) && new Set(lab.map(c => c.k)).size === lab.length, 'hay cuatro casos o más de cada tema, y ninguno repite su clave', TEMAS.map(t => lab.filter(c => c.tema === t).length));
  const sitioBuena = [0, 1, 2].map(i => lab.filter(c => (c.opciones || []).findIndex(o => o.ok) === i).length);
  ok(lab.length >= 16 && Math.max(...sitioBuena) <= Math.ceil(lab.length * 0.45), 'la decisión correcta no está siempre en el mismo sitio', sitioBuena);
  /* La `norma` del caso cita el artículo que lo resuelve, y la razón de la
     decisión correcta lo nombra. */
  const buenas = lab.map(c => ({ c, b: (c.opciones || []).find(o => o.ok) || {}, n: deNorma(c.norma) }));
  const sinArticulo = buenas.filter(x => {
    const arts = [].concat(...Object.values(x.n));
    const dice = String(x.b.t) + ' ' + String(x.b.porque);
    return !arts.length || !arts.some(n => new RegExp('(?:art\\.|artículos?|arts\\.)[^.]{0,40}(?<!\\d)' + n + '(?!\\d)').test(dice));
  }).map(x => x.c.k);
  ok(lab.every(c => !normaMal(c.norma)) && !sinArticulo.length, 'cada caso cita la norma y el artículo que lo resuelven, y la razón de la decisión correcta nombra ese artículo', sinArticulo);
  const tituloCruzado = lab.filter(c => !NORMAS.some(n => String(c.titulo).startsWith(n + ', art')) || !Object.keys(deNorma(c.norma)).some(n => String(c.titulo).startsWith(n + ', '))).map(c => c.k);
  ok(!tituloCruzado.length, 'y el título de cada caso empieza por la norma que el caso cita', tituloCruzado);
  const razonCambiada = buenas.map(x => [x.c.k, citasCambiadas(String(x.b.porque))]).filter(x => x[1].length).map(x => x[0] + ': ' + x[1][0]);
  ok(buenas.filter(x => /«/.test(String(x.b.porque))).length >= 12 && !razonCambiada.length, 'lo que la razón cita entre comillas son las palabras del impreso', razonCambiada);
  const casosPedidos = ['lab-clasificar', 'lab-ced', 'lab-consejo-maestros', 'lab-gobierno-escolar', 'lab-cobro', 'lab-aporte', 'lab-dias', 'lab-informe'].filter(k => !lab.some(c => c.k === k));
  ok(!casosPedidos.length, 'están los casos de los cinco bloques: clasificar el centro, el consejo, el Consejo de Maestros, el Gobierno Escolar, el cobro, el aporte, los días y el informe', casosPedidos);
  ok(/Eso no sale de estas normas\. /.test(propio) && /Así se aplica la norma\. /.test(propio), 'el laboratorio responde con «así se aplica la norma» o «eso no sale de estas normas», no con lo que «debe» hacerse');
  ok(/🧪 Laboratorio: aplique las tres normas en su centro/.test(textoPagina) && (C.laboratorioDirector || {}).titulo === 'Aplique las tres normas en su centro', 'y la pestaña se llama como el laboratorio');

  /* ── 11 · qué falta para el 100 % ──────────────────────────── */
  titulo('11 · Al calificar, qué falta para el 100 %');
  ok(BANCOS_VIEJOS.concat(BANCOS_NUEVOS).every(b => (C[b] || []).length === 10) && C.EVAL_FORMAS === 30 && /Hay 50 formas distintas\./.test(textoPagina), 'ocho bancos de diez preguntas y 30 formas del banco de siempre: con el banco grande, las 50 formas que anuncia la pantalla');
  const sinSitio = examen.filter(it => !TEMAS.includes(it.tema) || !titulos.includes(sitio(it.estudia || it.fuente)) || !/^Guía \(Aprende\): /.test(it.estudia || it.fuente || '')).map(it => it.k);
  ok(examen.length === 80 && !sinSitio.length, 'cada pregunta del examen lleva su tema y dónde se estudia, y esa tarjeta existe en Aprende', sinSitio.slice(0, 5));
  ok(new Set(examen.map(it => it.k)).size === 80, 'y las 80 tienen su clave, sin repetir');
  const porTemaExamen = TEMAS.map(t => examen.filter(it => it.tema === t).length);
  ok(Math.min(...porTemaExamen) >= 14, 'los cuatro temas están en el examen, ninguno de relleno', porTemaExamen);
  /* El tema de una pregunta es el del artículo que cita. */
  const TEMA_DE = { 'Ley': { sist: [8, 15, 17, 18, 19, 20, 21, 22, 23, 24, 25, 'e'], gob: [44, 45], grat: [7, 16] }, 'Reglamento General': { sist: [22, 23, 24, 25, 'e'], gob: [140, 145, 147] }, 'Reglamento de Centros': { tipo: [1, 2, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 'e'], gob: [3, 72, 75], grat: [8] } };
  const temaCruzado = preguntas.filter(it => {
    const n = deNorma(it.norma);
    const suyos = Object.keys(n).some(k => n[k].some(x => ((TEMA_DE[k] || {})[it.tema] || []).includes(x)));
    const soloEncabezado = !Object.keys(n).length && /encabezado/.test(it.norma || '');
    /* El artículo 8 del Reglamento de Centros es de dos temas: define los
       centros oficiales (tipos) y trae la frase de las aportaciones. Y el 16
       de la Ley abre la Educación Formal (sistema) y cierra con los días. */
    const deDos = (it.tema === 'tipo' && (n['Reglamento de Centros'] || []).includes(8)) || (it.tema === 'sist' && (n['Ley'] || []).includes(16));
    return !(suyos || soloEncabezado || deDos);
  }).map(it => it.k + ' (' + it.tema + '): ' + it.norma);
  ok(!temaCruzado.length, 'y cada pregunta cita un artículo de su tema', temaCruzado.slice(0, 4));
  const flojos = criticos.filter(c => c.banco.length < 3).map(c => c.k);
  ok(!flojos.length && (C.critCaseQuestions || []).length >= 4, 'la prueba de Pensamiento Crítico va aparte y tiene sus seis bancos: caso, error, decisión, comparación, causa y efecto', flojos);
  ok(/despues\('gradeEval',ddPintaFalta\)/.test(propio) && /despues\('calcCritTotal',ddPintaFaltaCritica\)/.test(propio) && /id="faltaPanel"/.test(pagina) && /id="faltaCritPanel"/.test(pagina),
    'al calificar una y otra se pinta el panel de «qué falta»');
  ok(/'Lo dice: '\+f\.it\.norma\+'\. Se estudia en: '/.test(propio) && /le faltan '\+\(100-nota\)\+' puntos/.test(propio), 'que dice cuántos puntos faltan y la norma y el artículo de cada fallo');

  /* ── 12 · las secciones y Recursos ─────────────────────────── */
  titulo('12 · Las secciones, los detalles del impreso y Recursos');
  const sinSeccion = SECCIONES.filter(s => !new RegExp('<div class="sec[^"]*" id="' + s + '"').test(pagina) || !new RegExp('data-s="' + s + '"').test(pagina));
  ok(!sinSeccion.length, 'la página trae sus ' + SECCIONES.length + ' secciones, cada una con su pestaña', sinSeccion);
  const impreso = textoDe(pagina, 'asi-esta-impreso');
  ok([/«Los Centros educativos, se clasifican:», con coma/, /«Fronterizos» y «Especialidades», sin punto y coma/, /«Proyecto Educativo Institucional» en el inciso c\) del artículo 140/, /«Consejo Escolar de Desarrollo», sin «del Centro Educativo»/, /«Consejos de Desarrollo del Centro Educativo», sin «Escolar»/, /«omitan cumplir», con «o»/, /«Jornada doble» en la lista y «Jornada extendida» en la definición/, /«Rurales» en la lista y «Centro educativo urbano en Zona Rural» en las definiciones/, /El artículo 75 termina en una coma/].every(r => r.test(impreso)) && !citasMal(impreso, 'x').length && cuentaCitas(impreso) >= 10,
    'la lista «así está impreso» junta las palabras y los signos que se copian tal cual, cada uno con su norma, su artículo y su página', citasMal(impreso, 'x').slice(0, 2));
  const erratas = textoDe(pagina, 'docente-erratas');
  ok(/imprime «Los Centros educativos, se clasifican:», con coma\./.test(erratas) && /van sin punto y coma\. Se copia así\./.test(erratas) && /imprime «Proyecto Educativo Institucional»/.test(erratas) && /la misión no dice si son lo mismo/.test(erratas) && /imprime «Consejo Escolar de Desarrollo», sin «del Centro Educativo»/.test(erratas) && /imprime «Consejos de Desarrollo del Centro Educativo», sin «Escolar»/.test(erratas) && /Dice «omitan», con «o»\./.test(erratas) && /No dice «el director»\./.test(erratas) && /termina en una coma, sin punto final/.test(erratas) && !citasMal(erratas, 'x').length,
    'Recursos anota las diferencias de redacción, una por una: la coma del artículo 7, «Institucional», las formas del consejo, «omitan», «La Dirección» y la coma final del 75', citasMal(erratas, 'x').slice(0, 2));
  const pendientes = textoDe(pagina, 'docente-pendientes');
  ok(/El Reglamento de Participación de la Comunidad Educativa,/.test(pendientes) && /El Reglamento de los Educandos,/.test(pendientes) && /La organización del Consejo de Maestros/.test(pendientes) && /Ley de Fortalecimiento a la Educación Pública y Participación Comunitaria/.test(pendientes) && /Reglamento de Instituciones Educativas No Gubernamentales/.test(pendientes) && /«Reglamento respectivo»/.test(pendientes) && /reformas posteriores/.test(pendientes) && /convocatoria y el temario del concurso de 2027/.test(pendientes),
    'y las fuentes pendientes: el Reglamento de Participación de la Comunidad Educativa, el Reglamento de los Educandos, la organización del Consejo de Maestros, las otras normas que se nombran, las reformas y el temario');
  const remite = filasDe(pagina, 'tabla-remite');
  ok(remite.length >= 6 && remite.every(f => f.length === 3 && !citasMal(f[0], 'x').length && /^(?:No: fuente pendiente|Sí \(misión D03\))$/.test(f[2])) && remite.some(f => /Reglamento de los Educandos/.test(f[1]) && /^No/.test(f[2])) && remite.some(f => /Reglamento de Participación de la Comunidad Educativa/.test(f[1]) && /^No/.test(f[2])),
    'la tabla de documentos a los que remite cada artículo dice, de cada uno, si está entre las fuentes (' + remite.length + ')', remite.filter(f => f.length !== 3 || citasMal(f[0], 'x').length).map(f => f[0]));
  ok(recursos.includes('../../' + FICHA), 'la misión enlaza su ficha desde Recursos');
  ok(recursos.includes('../directiva-d01-concurso/d01-concurso.html') && /directiva-d08-[^"]*\.html/.test(recursos) && recursos.includes('../directiva-pec-guia-2008/pec-guia-2008.html') && recursos.includes('../directiva-d14-evaluacion-0158/d14-evaluacion-0158.html') && recursos.includes('../directiva-d03-estatuto/d03-estatuto.html') && recursos.includes('../directiva-d09-funciones-archivo/d09-funciones-archivo.html'), 'las otras seis misiones del concurso');
  ok(recursos.includes('../docente-ley-fundamental-aula/ley-fundamental-aula.html'), 'y la misión «La Ley Fundamental de Educación en el aula», en la que se apoya sin copiarla');
  ok(/id="tarea-hoja-clasificacion"/.test(pagina) && /id="tarea-mi-centro"/.test(pagina), 'y la pestaña Tareas trae las dos tareas largas');
  const tablas = ['tabla-sistema', 'tabla-articulo-7', 'tabla-gobierno', 'tabla-gratuidad-dias'].filter(id => filasDe(pagina, id).length < 3 || citasMal(conParrafos(bloque(pagina, id)), 'x').length);
  ok(!tablas.length && filasDe(pagina, 'tabla-articulo-7').length === 7, 'la sección de tablas trae el sistema, el artículo 7 numeral por numeral, quién gobierna el centro y la gratuidad frente a los días, cada fila con su cita', tablas);

  /* ── 13 · el lenguaje ──────────────────────────────────────── */
  titulo('13 · De usted, sin guiones largos y sin marca de grado');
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
  /* «los niveles pre básico, básico y medio», «Básicos con primer ciclo» y
     «Pre básicos con dos o tres grados» sí se leen: son palabras de las
     normas. Lo que no puede haber es la marca que dice para qué grado es la
     misión: la etiqueta «Grado:» o «Nivel:», el «6º» de las insignias del
     catálogo, un «misión para … grado», ni un grado en el título o en la
     portada. */
  const marca = /\b(Grado|Nivel):|\d\s*\.?\s*º|\b(?:[Mm]isión|[Ff]icha|[Hh]oja|[Aa]ctividad)\b[^.]{0,25}\bpara (?:el |la )?(?:\d|primer|segundo|tercer|cuarto|quinto|sexto|séptimo|octavo|noveno|décimo|undécimo|duodécimo)[^.]{0,8}grado/;
  const portada = sinEtiquetas((/<title>[\s\S]*?<\/title>/.exec(pagina) || [''])[0] + ' ' + ((/<header class="hero"[\s\S]*?<\/header>/.exec(pagina) || [''])[0]));
  ok(!marca.test(textoPagina) && portada.length > 40 && !/\d\s*[°º]|\bgrado\b|\bciclo\b/i.test(portada), 'la pantalla no lleva una marca de grado, ni en la portada ni en el cuerpo', [marca.exec(textoPagina)].filter(Boolean).map(m => m[0]));
  const cabezaFicha = sinEtiquetas((ficha.match(/<div class="f-meta">[\s\S]*?<\/div>/g) || ['']).join(' '));
  okF(textoFicha.length > 2000 && !marca.test(textoFicha) && !/\d\s*[°º]|\bgrado\b/i.test(cabezaFicha), 'ni la hoja lleva una marca de grado', [marca.exec(textoFicha)].filter(Boolean).map(m => m[0]));

  /* ── 14 · la ficha ─────────────────────────────────────────── */
  titulo('14 · La ficha del maestro');
  const T = (C.TEXTOS || {}).titulo;
  ok(T === TITULO && pagina.includes('<title>' + T + ' |'), 'la página y el contenido llaman igual a la misión', T);
  okF(a.ficha.length > 2000 && textoFicha.includes('Misión ' + TITULO), 'la ficha está armada y lleva el nombre de la misión');
  okF(new RegExp('qr-mision-' + SLUG + '\\.png').test(ficha) && a.hayQr, 'trae el QR que vuelve a la misión, y el QR existe');
  const guionFicha = /<script\b[^>]*>/.exec(fichaHtml) || [''];
  okF(/src="\.\.\/js\/solo-docente\.js\?v=\d+"/.test(guionFicha[0]) && /<meta name="robots" content="noindex">/.test(fichaHtml), 'lleva el candado y pide que no la listen: sin cuenta no se abre', guionFicha[0]);
  okF(!/N\.º-Lista|Hoja del Docente|Juega la misión/.test(textoFicha) && /Abra la misión en su teléfono/.test(textoFicha), 'no pide número de lista ni habla de «la hoja del docente»: es de quien estudia');
  okF(/Decreto No\. 262-2011/.test(textoFicha) && /Acuerdo Ejecutivo No\. 1358-SE-2014/.test(textoFicha) && /Acuerdo Ejecutivo No\. 1361-SE-2014/.test(textoFicha) && /32,754/.test(textoFicha) && /33,533/.test(textoFicha), 'dice sus tres fuentes, con su decreto o su acuerdo y su Gaceta');
  okF(/pendiente/i.test(textoFicha) && /Reglamento de Participación de la Comunidad Educativa/.test(textoFicha) && /Reglamento de los Educandos/.test(textoFicha), 'y lo que queda pendiente: el Reglamento de Participación de la Comunidad Educativa y el Reglamento de los Educandos');
  const lineas = (ficha.match(/<div class="renglones">/g) || []).length;
  okF(lineas >= 1 && /Mi camino al 100 %/.test(textoFicha) && /Pauta de Respuestas/.test(textoFicha), 'trae un taller para escribir, la tabla del camino al 100 % y la pauta');
  /* Los renglones del taller citan tres normas seguidas: un «(arts. 72 y
     75)» después de «(Ley, art. 16)» se lee como de la Ley y es del
     Reglamento de Centros. Por eso cada paréntesis que nombra un artículo o
     un numeral dice su norma, aunque la anterior sea la misma. */
  const citasTaller = (ficha.match(/<div class="renglones">[\s\S]*?<\/div><\/div>/g) || []).map(sinEtiquetas).join(' ')
    .match(/\([^()]*?\b(?:arts?\.|numerales?)\s[^()]*\)/g) || [];
  const tallerSinNorma = citasTaller.filter(c => !/^\((?:Ley|Reglamento de Centros|Reglamento General), /.test(c));
  okF(citasTaller.length >= 7 && !tallerSinNorma.length, 'en los renglones del taller, cada cita entre paréntesis dice su norma («Reglamento de Centros, arts. 72 y 75»)', tallerSinNorma.length ? tallerSinNorma : citasTaller.length);

  /* ── 15 · el sello ─────────────────────────────────────────── */
  titulo('15 · El sello de la misión');
  /* Un solo sello para todo lo que la misión carga con versión: el motor,
     el contenido, lo de «Afianza lo aprendido» (sus guiones y su hoja) y
     el guion propio. Con dos sellos, un teléfono puede quedarse con la
     mitad nueva y la mitad vieja. */
  const selloDe = g => (new RegExp('<script src="' + g.replace(/[.\/]/g, '\\$&') + '\\?v=(\\d+)"').exec(pagina) || [])[1];
  const sellos = ['../../js/motor-mision.js', 'js/contenido.js'].concat(GUIONES_AFIANZA, ['js/d04-ley-fundamental-propio.js']).map(selloDe)
    .concat([(/<link rel="stylesheet" href="\.\.\/\.\.\/css\/afianza\.css\?v=(\d+)">/.exec(pagina) || [])[1]]);
  const delSw = +(/CACHE_NAME = 'meta-app-v(\d+)'/.exec(a.publicos['sw.js'] || '') || [])[1];
  ok(sellos.every(Boolean) && new Set(sellos).size === 1 && +sellos[0] <= delSw, 'el motor, el contenido, los guiones y la hoja de «Afianza lo aprendido» y el guion propio llevan el mismo sello, y no es mayor que el del service worker', { pagina: [...new Set(sellos)], sw: delSw });

  /* ── 16 · «Afianza lo aprendido» ───────────────────────────── */
  titulo('16 · «Afianza lo aprendido»: en su sitio, y con las reglas de texto de la misión');
  const iEval = pagina.indexOf('<div class="sec" id="s-evaluacion"'), iAf = pagina.indexOf('<div class="sec" id="s-afianza"'), iRec = pagina.indexOf('<div class="sec" id="s-recursos"');
  const seccion = iAf > 0 && iRec > iAf ? pagina.slice(iAf, iRec) : '';
  ok(iEval > 0 && iAf > iEval && iRec > iAf && /<div class="card ac-purple af-marco">/.test(seccion) && /<h2>🎯 Afianza lo aprendido<\/h2>/.test(seccion) && /<div id="afianzaD04"><\/div>/.test(seccion) && /onclick="openDiploma\(\)"/.test(seccion),
    'la sección s-afianza va entre Evaluación y Recursos, con su tarjeta, su caja y, al final, el botón de la Constancia');
  ok(/con su texto, su norma, su artículo y su numeral o inciso si lo tiene,/.test(sinEtiquetas(seccion)), 'y dice qué lleva cada porqué: su texto, su norma, su artículo y su numeral o inciso si lo tiene');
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
  const enOrden = ['../../js/motor-mision.js', 'js/contenido.js'].concat(GUIONES_AFIANZA, ['js/d04-ley-fundamental-propio.js']);
  const lugares = enOrden.map(g => guiones.indexOf(g));
  const sinArchivo = PIEZAS_AFIANZA.filter(p => !a.piezasAfianza.includes(p + '.js'));
  ok(lugares.every((n, i) => n >= 0 && (!i || n > lugares[i - 1])) && !sinArchivo.length, 'la página carga la tolerancia, el núcleo, las 16 piezas y los datos de la sección, en ese orden, después del contenido y antes del guion propio, y cada archivo existe', enOrden.filter((g, i) => lugares[i] < 0).concat(sinArchivo));
  const hojas = (pagina.match(/<link rel="stylesheet" href="[^"]+"/g) || []).map(s => s.slice(29, -1).split('?')[0]);
  ok(hojas.indexOf('../../css/afianza.css') > hojas.indexOf('css/d04-ley-fundamental.css') && hojas.indexOf('css/d04-ley-fundamental.css') >= 0, 'y su hoja de estilos, después de la de la misión', hojas);
  ok(/const DD_LLAVE_AFIANZA='afianza_d04_v1';/.test(propio) && /const DD_PUNTOS_AFIANZA=2;/.test(propio) && /MetasAfianza\.montarSeccion\(el,window\.AFIANZA_D04,window\.AFIANZA_D04_META,\{/.test(propio) && /seccion:'s-afianza'/.test(propio) && /Esta sección no cargó\./.test(propio) && /MetasAfianza\.resumenPorTema\(window\.AFIANZA_D04,DD_LLAVE_AFIANZA\)/.test(propio),
    'el guion propio la monta con su llave (afianza_d04_v1) y dos puntos por actividad, suma su resumen por tema al panel del 100 %, y si no carga lo dice');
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
      a.svg['d04-marta.svg'] && a.svg['d04-marta.svg'] === a.retratoD01 ? [] : ['d04-marta.svg: no es copia exacta del retrato de D01']);
  ok(nombres.length === 16 && !malImg.length, 'la carpeta img/ trae los 16 dibujos que piden los datos, ni uno más, todos .svg propios y sin nada de fuera, y el retrato de Marta es el de D01', malImg.length ? malImg : nombres.length);
  /* Y las reglas de texto: «afianza» es una fuente más en las filas de
     arriba. Aquí solo se comprueba que de verdad se leyó algo. */
  ok(AF.acts.length === 16 && afianza.length >= 400 && frases.afianza.length >= 500 && Object.keys(a.svg).length === 16,
    'lo que se lee en sus 16 actividades y en sus dibujos pasó por las reglas de texto de la misión (las partes 2 a 8 y la 13), como una fuente más', frases.afianza.length);

  return filas;
}

/* Lo que una frase dice de verdad sobre una forma impresa: se quitan las
   comillas que van detrás de una negación («No añade «del Centro
   Educativo»», «sin «Escolar»», «no dice «…»»), que son justo el aviso de
   que el impreso NO lo escribe. */
function sinComillasNegadas(o) {
  return String(o).replace(/(?<![\p{L}])(?:[Nn]o|[Ss]in|[Nn]i)(?![\p{L}])[^«».]{0,60}«[^«»]*»/gu, ' ');
}

/* ── leer lo de verdad ───────────────────────────────────────── */
function deVerdad() {
  const publicos = {};
  PUBLICOS.filter(existe).forEach(p => { publicos[p] = lee(p); });
  fs.readdirSync(path.join(RAIZ, 'js/data')).filter(f => f.endsWith('.js')).forEach(f => { publicos['js/data/' + f] = lee('js/data/' + f); });
  const hayPdf = {};
  NORMAS.forEach(n => { hayPdf[n] = existe(PDFS[n]); });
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
    /* La ficha se arma aparte. Si todavía no está, la sonda no revienta: sale
       roja en las filas de la ficha, que es lo que hay que ver. */
    ficha: existe(FICHA) ? lee(FICHA) : '',
    catalogo: lee('js/data/misiones.js'),
    maestro: lee(CATALOGO_MAESTRO),
    leeme: lee(LEEME),
    publicos,
    hayPdf,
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
const H2_SIETE = '<h2>🔢 Las siete clasificaciones del artículo 7</h2>';
const H2_PRACTICA = '<h2 style="margin-top:0;">✍️ 18. Póngase a prueba</h2>';
const dice = frase => a => { a.pagina = cambia(a.pagina, H2_SIETE, H2_SIETE + '<p>' + frase + '</p>'); };
/* En la ficha, la frase se mete en la teoría: antes de la práctica. */
const diceFicha = frase => a => { a.ficha = cambia(a.ficha, H2_PRACTICA, '<p>' + frase + '</p>' + H2_PRACTICA); };
const TARJETA = "{w:'Las tres normas de esta misión',a:'";
const diceDato = frase => a => { a.contenido = cambia(a.contenido, TARJETA, TARJETA + frase + ' '); };
const TF_OMITAN = "k:'tf-omitan',tema:'grat',norma:'Ley, art. 16'";
const MC_72 = "k:'mc-72-asociacion',tema:'gob',norma:'Reglamento de Centros, art. 72'";
const URL_D09 = 'misiones/directiva-d09-funciones-archivo/d09-funciones-archivo.html';
const FICHA_SI = true;
/* Cambia un trozo dentro del elemento con ese id: lo primero que encuentre
   después de su apertura. */
const enId = (id, de, a) => x => { x.pagina = cambia(x.pagina, new RegExp('(id="' + id + '"[\\s\\S]*?)' + de), '$1' + a); };
const enCaso = (k, de, a) => x => { x.contenido = cambia(x.contenido, new RegExp("(k:'" + k + "'[\\s\\S]*?)" + de), '$1' + a); };
/* En «Afianza lo aprendido», la frase se mete en el cierre de la memoria. */
const CIERRE_MEMORIA = '"cierre":"Marta separa las tarjetas: cuatro niveles de la Educación Formal y dos componentes más."';
const diceAfianza = frase => a => { a.afianza = cambia(a.afianza, CIERRE_MEMORIA, '"cierre":"Marta separa las tarjetas. ' + frase + '"'); };
const BOTON_AFIANZA = /  <button class="nav-t"[^\n]*data-s="s-afianza"[^\n]*\n/;

const ENSAYOS = [
  /* 1 */
  ['la misión entra al catálogo del alumno', /no está en el catálogo del alumno/, a => { a.catalogo = cambia(a.catalogo, 'const MISSIONS = [', "const MISSIONS = [\n  { id: 9999, title: 'Ley Fundamental de Educación', url: '" + PAGINA + "' },"); }],
  ['una ruta la toma como etapa', /ni en ninguna otra ruta/, a => { a.catalogo = cambia(a.catalogo, /const RUTAS = (\{|\[)/, m => m + (m.endsWith('{') ? " directiva: { nombre: 'Directiva' }," : " { id: 'directiva' },")); }],
  ['la portada la enlaza a la vista del alumno', /que abre el alumno o la familia/, a => { a.publicos['index.html'] += '<a href="' + PAGINA + '">D04</a>'; }],
  ['el índice público de fichas lista su ficha', /que abre el alumno o la familia/, a => { a.publicos['fichas/index.html'] += '<a href="ficha-' + SLUG + '.html">D04</a>'; }],
  ['el service worker la guarda para todos', /que abre el alumno o la familia/, a => { a.publicos['sw.js'] += "\n// '" + PAGINA + "'"; }],
  ['la misión se cuelga dos veces', /solo desde ella/, a => { a.maestro = cambia(a.maestro, "url: '" + URL_D09 + "'", "url: '" + PAGINA + "'"); }],
  ['en el área se le quita el «D04»', /título entero/, a => { a.maestro = cambia(a.maestro, "t: '" + TITULO_AREA + "'", "t: '" + TITULO + "'"); }],
  ['en el área deja de ir después de D09', /en ese orden/, a => { a.maestro = cambia(a.maestro, "t: 'D09 · ", "t: 'D99 · "); }],
  ['la página pierde el candado', /el primero de sus guiones/, a => { a.pagina = cambia(a.pagina, /<script src="\.\.\/\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }],
  ['la página deja que la listen los buscadores', /buscadores que no la listen/, a => { a.pagina = cambia(a.pagina, '<meta name="robots" content="noindex">', ''); }],
  ['la página pide una letra de fuera', /ningún CSS ni ninguna letra de fuera/, a => { a.pagina = cambia(a.pagina, '</head>', '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito"></head>'); }],
  ['la página le quita el zoom a quien lo necesita', /no le quita el zoom/, a => { a.pagina = cambia(a.pagina, 'width=device-width, initial-scale=1.0', 'width=device-width, initial-scale=1.0, user-scalable=no'); }],
  /* 2 */
  ['la Ley deja de estar entre las fuentes', /las tres normas están en _dev\/leyes/, a => { a.hayPdf = Object.assign({}, a.hayPdf, { 'Ley': false }); }],
  ['el README de las fuentes calla esta misión', /README de las fuentes/, a => { a.leeme = a.leeme.split('misión D04').join('misión'); }],
  ['la sección Aprende cambia el número del decreto', /presenta las tres normas/, enId('las-tres-normas', '262-2011', '262-2012')],
  ['Recursos calla que la Ley es un escaneo', /Recursos las repite/, enId('docente-referencia', 'la Ley es un escaneo', 'la Ley es un PDF')],
  ['la lista de páginas pone un artículo en otra hoja', /lista, norma por norma/, a => { a.pagina = cambia(a.pagina, 'Ley, arts. 44 y 45, pág. 10:', 'Ley, arts. 44 y 45, pág. 9:'); }],
  ['se cita un acuerdo de otra misión', /ningún otro decreto ni acuerdo/, dice('El Acuerdo Ejecutivo No. 1370-SE-2014 dice lo mismo.')],
  ['un dato se apoya en un manual del SACE', /manual del SACE/, diceDato('Según el manual del SACE, así se registra.')],
  ['una pregunta cita un artículo que no se leyó', /cada pregunta del examen, del diagnóstico y del laboratorio/, a => { a.contenido = cambia(a.contenido, TF_OMITAN, "k:'tf-omitan',tema:'grat',norma:'Ley, art. 30'"); }],
  ['una pregunta vuelve a llevar el número de página', /cada pregunta del examen, del diagnóstico y del laboratorio/, a => { a.contenido = cambia(a.contenido, TF_OMITAN, "k:'tf-omitan',tema:'grat',norma:'Ley, art. 16, pág. 5'"); }],
  ['una pregunta le da el artículo a otra norma', /cada pregunta del examen, del diagnóstico y del laboratorio/, a => { a.contenido = cambia(a.contenido, MC_72, "k:'mc-72-asociacion',tema:'gob',norma:'Ley, art. 72'"); }],
  ['una cita juntada de una pregunta lleva un artículo que no se leyó', /cada pregunta del examen, del diagnóstico y del laboratorio/, a => { a.contenido = cambia(a.contenido, "norma:'Reglamento de Centros, art. 7, numeral 5, y art. 15'", "norma:'Reglamento de Centros, art. 7, numeral 5, y art. 50'"); }],
  ['una pregunta cita el artículo sin su norma', /cada pregunta del examen, del diagnóstico y del laboratorio/, a => { a.contenido = cambia(a.contenido, MC_72, "k:'mc-72-asociacion',tema:'gob',norma:'art. 72'"); }],
  ['una pregunta se queda sin su cita', /cada pregunta del examen, del diagnóstico y del laboratorio/, a => { a.contenido = cambia(a.contenido, MC_72, "k:'mc-72-asociacion',tema:'gob',norma:''"); }],
  ['una pregunta cita un numeral que el artículo 7 no tiene', /cada pregunta del examen, del diagnóstico y del laboratorio/, a => { a.contenido = cambia(a.contenido, "norma:'Reglamento de Centros, art. 7, numeral 2'", "norma:'Reglamento de Centros, art. 7, numeral 9'"); }],
  ['un dato le da el artículo 16 de la Ley al Reglamento General', /ningún dato cita un artículo/, diceDato('(Reglamento General, art. 16)')],
  ['un dato nombra un artículo que no se leyó', /ningún dato cita un artículo/, diceDato('El artículo 30 de la Ley lo repite.')],
  ['la pantalla cita un numeral que el artículo 20 de la Ley no tiene', /^ni la pantalla cita mal$/, dice('Ley, art. 20, numeral 6.')],
  ['la pantalla cita un inciso que el artículo 140 no tiene', /^ni la pantalla cita mal$/, dice('Reglamento General, art. 140, inciso f).')],
  ['la pantalla cita el artículo 72 como si fuera de la Ley', /^ni la pantalla cita mal$/, dice('Ley, art. 72.')],
  ['la pantalla cita un artículo sin su norma y la que se venía nombrando no lo tiene', /^ni la pantalla cita mal$/, dice('La Ley lo dice (art. 72).')],
  ['el guion cita un artículo que no se leyó', /^ni el guion de la misión cita mal$/, a => { a.propio += "\nconst ddPrueba='Ley, art. 30';"; }],
  ['la ficha le da un artículo a otra norma', /^ni la ficha cita mal$/, diceFicha('Reglamento General, art. 7.'), FICHA_SI],
  ['se nombra un pie de página que el recorte no tiene', /pie impreso del Reglamento de Centros/, dice('El pie impreso dice A. 190.')],
  ['una tarjeta de Aprende pierde su cita', /cada tarjeta de Aprende termina/, a => { a.pagina = cambia(a.pagina, '<p class="fuente-guia">📜 Ley, art. 16.</p>', ''); }],
  ['una tarjeta de Aprende le da el artículo a otra norma', /cada tarjeta de Aprende termina/, a => { a.pagina = cambia(a.pagina, '📜 Ley, art. 16.', '📜 Reglamento General, art. 16.'); }],
  ['una tarjeta de Aprende cita sin norma', /cada tarjeta de Aprende termina/, a => { a.pagina = cambia(a.pagina, '📜 Ley, art. 16.', '📜 art. 16.'); }],
  ['la misión enlaza el PDF de la carpeta de fuentes', /carpeta de fuentes/, dice('<a href="../../_dev/leyes/ley.pdf">PDF</a>')],
  /* 3 */
  ['al artículo 7 se le quita la coma', /empieza como el impreso, con su coma/, enId('articulo-7', '«Los Centros educativos, se clasifican:»', '«Los Centros educativos se clasifican:»')],
  ['a «Fronterizos» se le pone su punto y coma', /cierran su línea sin punto y coma/, a => { a.pagina = cambia(a.pagina, 'e) Fronterizos</li>', 'e) Fronterizos;</li>'); }],
  ['el artículo 7 pierde una clasificación', /va completo: sus siete clasificaciones/, a => { a.pagina = cambia(a.pagina, /<li>(?:<[^>]+>)*«Por los educandos que atiende en:»[\s\S]*?<\/li>/, ''); }],
  ['al artículo 7 se le cambia una letra', /va completo: sus siete clasificaciones/, a => { a.pagina = cambia(a.pagina, 'c) En Casa;', 'c) En casa;'); }],
  ['la pantalla deja de avisar que no toca los signos', /avisa de la coma y de las dos líneas/, a => { a.pagina = cambia(a.pagina, 'La misión no añade ni quita esos signos.', ''); }],
  ['un dato copia el artículo 7 sin su coma', /un signo o una palabra «arreglados»/, diceDato('El artículo dice «Los Centros educativos se clasifican» así.')],
  ['la ficha copia el artículo 7 sin su coma', /ni la teoría de la ficha arregla un signo/, diceFicha('El artículo dice «Los Centros educativos se clasifican».'), FICHA_SI],
  ['una cita entre comillas se salta palabras del impreso', /toda cita entre comillas que empieza como un texto del impreso/, dice('«Queda prohibida cualquier exigencia de contribuciones económicas por parte de los docentes».')],
  ['la ficha cambia una cita del impreso', /las citas entre comillas de la ficha/, diceFicha('«El año lectivo consta de doscientos días de clase».'), FICHA_SI],
  ['se cambia un componente del artículo 15', /los tres componentes del artículo 15/, a => { a.pagina = cambia(a.pagina, '3) Educación Informal.»', '3) Educación Especial.»'); }],
  ['se cambia un nivel del artículo 20', /los cuatro niveles del artículo 20/, a => { a.pagina = cambia(a.pagina, '4) Educación Superior.', '4) Educación Universitaria.'); }],
  ['al artículo 23 del Reglamento General se le junta «Pre básica»', /artículo 23 del Reglamento General va entero/, a => { a.pagina = cambia(a.pagina, 'b. Niveles: Pre básica, básica, media y superior;', 'b. Niveles: Prebásica, básica, media y superior;'); }],
  ['la tabla de los niveles cambia las edades de la Básica', /la tabla de los niveles da a cada uno/, enId('tabla-niveles', 'De los seis a los catorce años', 'De los siete a los quince años')],
  ['la ficha le pone punto y coma a «Fronterizos»', /la ficha copia el artículo 7 igual/, a => { a.ficha = cambia(a.ficha, 'e) Fronterizos</li>', 'e) Fronterizos;</li>'); }, FICHA_SI],
  /* 4 */
  ['el aviso de las tres formas calla que la Ley no dice «Escolar»', /junta las tres formas/, a => { a.pagina = cambia(a.pagina, 'No lleva «Escolar».', ''); }],
  ['al artículo 72 se le añade la sigla', /artículo 72 del Reglamento de Centros va entero/, a => { a.pagina = cambia(a.pagina, 'y el Consejo Escolar de Desarrollo; su participación', 'y el Consejo Escolar de Desarrollo del Centro Educativo (CED); su participación'); }],
  ['un dato cita el artículo 72 con la forma del Reglamento General', /quien cita el artículo 72 no le añade/, diceDato('El artículo 72 manda organizar el Consejo Escolar de Desarrollo del Centro Educativo (CED).')],
  ['un dato cita el artículo 16 de la Ley con «Escolares»', /quien cita el artículo 16 de la Ley no le añade/, diceDato('El artículo 16 de la Ley manda informar con los Consejos Escolares de Desarrollo.')],
  ['la ficha cita el artículo 72 con «del Centro Educativo»', /la ficha también copia cada forma/, diceFicha('El artículo 72 manda organizar el Consejo Escolar de Desarrollo del Centro Educativo.'), FICHA_SI],
  ['la pantalla afirma que los dos proyectos son lo mismo', /el inciso c\) del artículo 140 va entero/, a => { a.pagina = cambia(a.pagina, 'esta misión tampoco lo afirma', 'son lo mismo'); }],
  ['un dato cita el artículo 140 con «Proyecto Educativo de Centro»', /quien cita el artículo 140 no le cambia el nombre/, diceDato('El artículo 140 manda al docente llevar a la práctica el Proyecto Educativo de Centro.')],
  ['la ficha cita el artículo 140 con la sigla PEC', /ni la ficha le cambia el nombre al proyecto/, diceFicha('El artículo 140 manda al docente llevar a la práctica el PEC.'), FICHA_SI],
  /* 5 */
  ['se inventa quién integra el Consejo de Maestros', /ninguna frase afirma quién integra el Consejo de Maestros/, dice('El Consejo de Maestros lo integran todos los docentes y lo preside quien dirige.')],
  ['la ficha inventa cada cuánto se reúne el Consejo de Maestros', /le inventa una organización al Consejo de Maestros/, diceFicha('El Consejo de Maestros se reúne una vez al mes.'), FICHA_SI],
  ['la pantalla deja de decir que esa organización sería inventada', /solo se afirma que es una vía de aporte/, a => { a.pagina = cambia(a.pagina, 'sería inventada', 'se verá después'); }],
  ['el laboratorio pierde el caso del Consejo de Maestros', /inventarle una organización es la decisión equivocada/, a => { a.contenido = cambia(a.contenido, "k:'lab-consejo-maestros',tema:'gob'", "k:'lab-consejo-docentes',tema:'gob'"); }],
  ['se desarrolla el Gobierno Escolar', /el Gobierno Escolar del artículo 75 no se desarrolla/, dice('El Gobierno Escolar se integra con un presidente y un secretario elegidos por votación.')],
  ['la ficha desarrolla el Gobierno Escolar', /ni la ficha desarrolla el Gobierno Escolar/, diceFicha('El Gobierno Escolar tiene presidente y cargos por planilla.'), FICHA_SI],
  ['la tarjeta del artículo 75 calla que no se desarrolla', /la tarjeta del artículo 75 lo copia/, a => { a.pagina = cambia(a.pagina, 'Aquí no se desarrolla.', ''); }],
  ['se repiten las funciones del artículo 65', /solo se nombran para mandar a la misión D09/, dice('El artículo 65 da trece funciones: la primera es desarrollar la gestión.')],
  ['una tarjeta habla de «el director»', /habla de «el director»: la palabra solo va entre comillas/, dice('El director es responsable de la gestión pedagógica.')],
  ['la ficha habla de «el director»', /ni la teoría de la ficha habla de «el director»/, diceFicha('El director elabora el presupuesto.'), FICHA_SI],
  ['al artículo 45 se le corrige el «en base a»', /el artículo 45 de la Ley va entero/, a => { a.pagina = cambia(a.pagina, 'presupuesto anual en base a las necesidades del centro escolar.»', 'presupuesto anual con base en las necesidades del centro escolar.»'); }],
  ['el laboratorio calla que la Ley no escribe «el director»', /lo avisa antes del primer caso/, a => { a.contenido = cambia(a.contenido, 'no escribe «el director»: habla de «La Dirección del centro educativo»', 'habla de la dirección'); }],
  /* 6 */
  ['al artículo 7 de la Ley se le quita «o en especie»', /el artículo 7 de la Ley va entero/, enId('la-gratuidad', 'contribuciones económicas o en especie por parte', 'contribuciones económicas por parte')],
  ['al artículo 8 se le cambia el «no excluye»', /primer párrafo del artículo 8/, enId('la-gratuidad', 'La condición de centro oficial no excluye las aportaciones financieras', 'La condición de centro oficial permite las aportaciones financieras')],
  ['la pantalla calla que una frase no borra la otra', /una frase no borra la otra/, a => { a.pagina = cambia(a.pagina, 'Una frase no borra la otra.', ''); }],
  ['el frente a frente cambia las palabras del artículo 8', /frente a frente, con las palabras de cada una/, enId('dos-frases', '«no excluye»', '«permite»')],
  ['a las aportaciones se les añade «voluntarias»', /la palabra «voluntarias»/, dice('El artículo 8 permite las aportaciones voluntarias de los padres.')],
  ['la ficha habla de aportaciones «voluntarias»', /tampoco dice «voluntarias»/, diceFicha('Se permiten las aportaciones voluntarias.'), FICHA_SI],
  ['el examen deja de preguntar por el «no excluye»', /preguntan por las dos/, a => { a.contenido = cambia(a.contenido, "k:'tf-8-no-excluye'", "k:'tf-8-otra'"); }],
  /* 7 */
  ['en el artículo 16 se copia «emitan»', /los dos últimos párrafos del artículo 16/, enId('doscientos-dias', 'omitan cumplir', 'emitan cumplir')],
  ['la pantalla deja de avisar de la «o» de «omitan»', /avisa que el impreso dice «omitan»/, a => { a.pagina = cambia(a.pagina, 'No dice «emitan».', ''); }],
  ['una tarjeta afirma «emitan»', /nadie afirma «emitan»/, dice('Las autoridades que emitan esa disposición responden.')],
  ['la ficha copia «emitan cumplir»', /la ficha copia «omitan cumplir/, a => { a.ficha = cambia(a.ficha, /omitan(<\/b>)? cumplir/g, 'emitan$1 cumplir'); }, FICHA_SI],
  ['el examen da por falsa la «o» de «omitan»', /el examen pregunta por esa letra/, a => { a.contenido = cambia(a.contenido, "a:true,k:'tf-omitan'", "a:false,k:'tf-omitan'"); }],
  ['se afirma otro número de días', /nadie afirma otro número de días/, dice('El año lectivo tiene 180 días de clase.')],
  /* 8 */
  ['el laboratorio calla que el centro es inventado', /Cerro de Tinta es inventado/, a => { a.pagina = cambia(a.pagina, 'Ese centro es inventado:', 'Ese centro es así:'); }],
  ['la ficha nombra el centro sin decir que es inventado', /la ficha, si nombra el centro/, a => { a.ficha = cambia(a.ficha, /es inventado|son inventados/g, 'es así'); }, FICHA_SI],
  ['se nombra otro centro, que podría ser real', /ningún otro centro/, dice('Así pasó en la Escuela Francisco Morazán.')],
  /* 9 */
  ['el diagnóstico pierde una pregunta', /^son 40 preguntas$/, a => { a.contenido = cambia(a.contenido, /\n  \{k:'dg-a-01'[^\n]*\n/, '\n'); }],
  ['una pregunta del diagnóstico cambia de tema', /diez por tema, mixtas/, a => { a.contenido = cambia(a.contenido, "k:'dg-a-01',tema:'sist'", "k:'dg-a-01',tema:'tipo'"); }],
  ['dos preguntas del diagnóstico llevan la misma clave', /cada una con su clave/, a => { a.contenido = cambia(a.contenido, "k:'dg-a-02'", "k:'dg-a-01'"); }],
  ['el diagnóstico copia una pregunta del examen', /ninguna es una pregunta del examen/, enCaso('dg-a-01', "q:'[^']*'", "q:'¿Cuál de estos es uno de los componentes que la Ley da al Sistema Nacional de Educación?'")],
  ['la correcta del diagnóstico cae siempre en la misma letra', /ninguna letra pasa del 40 %/, a => { a.contenido = cambia(a.contenido, /(k:'dg-[abcd]-\d\d',tema:'\w+',tipo:'sel',[^\n]*\],a:)\d/g, '$10'); }],
  ['todo el verdadero o falso del diagnóstico es verdadero', /no se inclina del todo a un lado/, a => { a.contenido = cambia(a.contenido, /(k:'dg-[abcd]-\d\d',tema:'\w+',tipo:'vf',[^\n]*,a:)(?:true|false)/g, '$1true'); }],
  ['un tema manda a una tarjeta que no existe', /los cuatro temas dicen su nombre/, a => { a.contenido = cambia(a.contenido, "seccion:'Guía (Aprende): La Dirección del centro educativo'", "seccion:'Guía (Aprende): La dirección'"); }],
  ['el diagnóstico nombra un listón de aprobado', /no nombra un listón de aprobado/, a => { a.propio += "\nconst ddListon='Se aprueba con 75.';"; }],
  /* 10 */
  ['un caso tiene dos decisiones correctas', /una sola decisión correcta y la razón/, enCaso('lab-cobro', 'ok:false', 'ok:true')],
  ['un caso pregunta qué «debe» hacerse', /una sola decisión correcta y la razón/, enCaso('lab-cobro', "pregunta:'¿Qué hace usted\\?'", "pregunta:'¿Qué debe hacer?'")],
  ['un tema se queda sin casos', /cuatro casos o más de cada tema/, a => { a.contenido = cambia(a.contenido, /tema:'grat',titulo:/g, "tema:'gob',titulo:"); }],
  ['un caso cita un artículo que su razón no nombra', /la razón de la decisión correcta nombra ese artículo/, enCaso('lab-cobro', "norma:'Ley, art\\. 7'", "norma:'Ley, art. 8'")],
  ['el título de un caso nombra otra norma', /el título de cada caso empieza por la norma/, a => { a.contenido = cambia(a.contenido, "titulo:'Ley, art. 7 · La cuota que se exige'", "titulo:'Reglamento General, art. 7 · La cuota que se exige'"); }],
  ['la razón de un caso cambia las palabras del impreso', /lo que la razón cita entre comillas/, enCaso('lab-gobierno-escolar', '«En cada centro educativo deberá organizarse por cada nivel y ciclo que atienda,»', '«En cada centro educativo deberá organizarse por cada grado,»')],
  ['el laboratorio pierde el caso del informe mensual', /están los casos de los cinco bloques/, a => { a.contenido = cambia(a.contenido, "k:'lab-informe'", "k:'lab-otro'"); }],
  ['el laboratorio vuelve a hablar de lo que «debe» hacerse', /no con lo que «debe»/, a => { a.propio = cambia(a.propio, "'Eso no sale de estas normas. '+op.porque", "'Debe hacerse otra cosa. '+op.porque"); }],
  ['el laboratorio se llama distinto en los datos y en la pestaña', /se llama como el laboratorio/, a => { a.contenido = cambia(a.contenido, "titulo:'Aplique las tres normas en su centro'", "titulo:'Aplique la ley en su centro'"); }],
  /* 11 */
  ['una pregunta del examen manda a una tarjeta que no existe', /esa tarjeta existe en Aprende/, a => { a.contenido = cambia(a.contenido, TF_OMITAN + ",estudia:'Guía (Aprende): Los doscientos días'", TF_OMITAN + ",estudia:'Guía (Aprende): Los días'"); }],
  ['una pregunta del examen se queda sin tema', /esa tarjeta existe en Aprende/, a => { a.contenido = cambia(a.contenido, "k:'tf-omitan',tema:'grat'", "k:'tf-omitan',tema:'otro'"); }],
  ['un banco del examen pierde una pregunta', /ocho bancos de diez/, a => { a.contenido = cambia(a.contenido, /\n  \{[^\n]*k:'tf-omitan'[^\n]*\n/, '\n'); }],
  ['la pantalla deja de anunciar las 50 formas', /ocho bancos de diez/, a => { a.pagina = cambia(a.pagina, 'Hay <strong>50 formas</strong> distintas.', 'Hay varias formas.'); }],
  ['una pregunta cita un artículo de otro tema', /cada pregunta cita un artículo de su tema/, a => { a.contenido = cambia(a.contenido, "k:'mc-componente-cual',tema:'sist'", "k:'mc-componente-cual',tema:'grat'"); }],
  ['la prueba crítica se queda sin su banco de efectos', /sus seis bancos/, a => { a.contenido = cambia(a.contenido, /const critEffectBank=\[[\s\S]*?\n\];/, 'const critEffectBank=[];'); }],
  ['al calificar ya no se pinta qué falta', /se pinta el panel/, a => { a.propio = cambia(a.propio, "despues('gradeEval',ddPintaFalta);", ''); }],
  ['el panel calla la norma de cada fallo', /la norma y el artículo de cada fallo/, a => { a.propio = cambia(a.propio, "'Lo dice: '+f.it.norma+'. Se estudia en: '", "'Se estudia en: '"); }],
  /* 12 */
  ['la página pierde la pestaña del laboratorio', /cada una con su pestaña/, a => { a.pagina = cambia(a.pagina, /data-s="s-lab"/, 'data-s="s-otra"'); }],
  ['«así está impreso» calla el «omitan»', /junta las palabras y los signos/, enId('asi-esta-impreso', '«omitan cumplir»(?:<[^>]+>)*, con «o»', '«cumplir»')],
  ['«así está impreso» le da el artículo 75 a la Ley', /junta las palabras y los signos/, enId('asi-esta-impreso', 'Reglamento de Centros, art\\. 75\\.', 'Ley, art. 75.')],
  ['Recursos calla la coma del artículo 7', /Recursos anota las diferencias de redacción/, enId('docente-erratas', ', con coma\\.', '.')],
  ['Recursos afirma que los dos proyectos son lo mismo', /Recursos anota las diferencias de redacción/, a => { a.pagina = cambia(a.pagina, 'No se cambia ninguna de las dos, y la misión no dice si son lo mismo.', 'Son lo mismo.'); }],
  ['Recursos deja de anotar que falta el Reglamento de Participación de la Comunidad Educativa', /y las fuentes pendientes/, enId('docente-pendientes', 'Reglamento de Participación de la Comunidad Educativa', 'otro reglamento')],
  ['Recursos deja de anotar que falta el Reglamento de los Educandos', /y las fuentes pendientes/, enId('docente-pendientes', 'El Reglamento de los Educandos', 'Otro reglamento')],
  ['Recursos deja de anotar que no hay temario', /y las fuentes pendientes/, enId('docente-pendientes', 'convocatoria y el temario del concurso de 2027', 'guía de estudio')],
  ['la tabla de remisiones dice que el Reglamento de los Educandos sí está', /si está entre las fuentes/, a => { a.pagina = cambia(a.pagina, '<td>Reglamento de los Educandos</td><td>No: fuente pendiente</td>', '<td>Reglamento de los Educandos</td><td>Sí</td>'); }],
  ['la misión deja de enlazar su ficha', /enlaza su ficha desde Recursos/, a => { a.pagina = a.pagina.split('../../' + FICHA).join('#'); }],
  ['Recursos deja de enlazar D09', /otras seis misiones del concurso/, a => { a.pagina = a.pagina.split('../directiva-d09-funciones-archivo/d09-funciones-archivo.html').join('#'); }],
  ['Recursos deja de enlazar «La Ley Fundamental de Educación en el aula»', /en la que se apoya sin copiarla/, a => { a.pagina = a.pagina.split('../docente-ley-fundamental-aula/ley-fundamental-aula.html').join('#'); }],
  ['la pestaña Tareas pierde una tarea larga', /las dos tareas largas/, a => { a.pagina = cambia(a.pagina, 'id="tarea-mi-centro"', 'id="tarea-otra"'); }],
  ['la tabla del artículo 7 pierde un numeral', /la sección de tablas trae/, enId('tabla-articulo-7', '<tr><td>[\\s\\S]*?<\\/tr>', '')],
  /* 13 */
  ['se cuela un guion largo', /ni un guion largo/, diceDato('Las normas — tres.')],
  ['una tarjeta tutea', /se le habla de usted/, dice('Aquí tienes las siete clasificaciones.')],
  ['el guion deja de corregir una frase de tú del motor', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.propio = cambia(a.propio, "  ['Selecciona una respuesta.','Seleccione una respuesta.'],\n", ''); }],
  ['una corrección del guion vuelve a tutear', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.propio = cambia(a.propio, "'Seleccione una opción.'", "'Elige una opción.'"); }],
  ['el motor cambia una frase y la corrección queda sin efecto', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.motor = a.motor.split('Selecciona una respuesta.').join('Marca una respuesta.'); }],
  ['la hoja impresa se queda sin corregir', /lo que el motor compartido dice de tú se pasa a usted/, a => { a.propio = cambia(a.propio, 'ddAUsted(String(html))', 'String(html)'); }],
  ['la pantalla lleva una marca de grado', /la pantalla no lleva una marca de grado/, dice('Misión para 9.º grado.')],
  ['la portada de la misión nombra un ciclo', /la pantalla no lleva una marca de grado/, a => { a.pagina = cambia(a.pagina, 'Concurso de Directiva Docente · D04</div>', 'Concurso de Directiva Docente · D04 · III Ciclo</div>'); }],
  ['la ficha tutea', /en la ficha también: de usted/, diceFicha('Aquí tienes la tabla de las clasificaciones.'), FICHA_SI],
  ['la ficha lleva una marca de nivel', /^ni la hoja lleva una marca de grado$/, diceFicha('Nivel: Educación Básica.'), FICHA_SI],
  /* 14 */
  ['la página y el contenido llaman distinto a la misión', /llaman igual a la misión/, a => { a.contenido = cambia(a.contenido, "titulo:'" + TITULO + "'", "titulo:'Ley Fundamental de Educación'"); }],
  ['la ficha no está armada', /la ficha está armada/, a => { a.ficha = ''; }],
  ['el QR de la misión no existe', /el QR existe/, a => { a.hayQr = false; }, FICHA_SI],
  ['la ficha pierde el candado', /sin cuenta no se abre/, a => { a.ficha = cambia(a.ficha, /<script src="\.\.\/js\/solo-docente\.js\?v=\d+"><\/script>/, ''); }, FICHA_SI],
  ['la ficha calla una de sus fuentes', /dice sus tres fuentes/, a => { a.ficha = cambia(a.ficha, /1358-SE-2014/g, 'de 2014'); }, FICHA_SI],
  ['la ficha calla que falta el Reglamento de los Educandos', /lo que queda pendiente/, a => { a.ficha = cambia(a.ficha, /Reglamento de los Educandos/g, 'otro reglamento'); }, FICHA_SI],
  ['el taller vuelve a citar «(arts. 72 y 75)» después de «(Ley, art. 16)», sin su norma', /cada cita entre paréntesis dice su norma/, a => { a.ficha = cambia(a.ficha, '(Reglamento de Centros, arts. 72 y 75)', '(arts. 72 y 75)'); }, FICHA_SI],
  ['el taller vuelve a citar «(numerales 3 y 4)» solo', /cada cita entre paréntesis dice su norma/, a => { a.ficha = cambia(a.ficha, '(Reglamento de Centros, art. 7, numerales 3 y 4)', '(numerales 3 y 4)'); }, FICHA_SI],
  ['el taller vuelve a citar «(art. 7, numerales 1 y 2)» sin su norma', /cada cita entre paréntesis dice su norma/, a => { a.ficha = cambia(a.ficha, '(Reglamento de Centros, art. 7, numerales 1 y 2)', '(art. 7, numerales 1 y 2)'); }, FICHA_SI],
  ['el taller vuelve a citar «(arts. 11 y 12)» sin su norma', /cada cita entre paréntesis dice su norma/, a => { a.ficha = cambia(a.ficha, '(Reglamento de Centros, arts. 11 y 12)', '(arts. 11 y 12)'); }, FICHA_SI],
  ['la ficha pierde su taller', /taller para escribir/, a => { a.ficha = cambia(a.ficha, /<div class="renglones">/g, '<div class="lineas">'); }, FICHA_SI],
  /* 15 */
  ['el contenido se queda con el sello viejo', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /js\/contenido\.js\?v=\d+/, 'js/contenido.js?v=1'); }],
  ['la misión se sella por encima del service worker', /llevan el mismo sello/, a => { a.pagina = a.pagina.replace(/(\.(?:js|css)\?v=)\d+/g, '$199999'); }],
  ['una pieza de Afianza se queda con otro sello', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /js\/afianza\/memoria\.js\?v=\d+/, 'js/afianza/memoria.js?v=1'); }],
  ['los datos de Afianza se quedan con otro sello', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /js\/afianza-datos\.js\?v=\d+/, 'js/afianza-datos.js?v=1'); }],
  ['la hoja de Afianza se queda con otro sello', /llevan el mismo sello/, a => { a.pagina = cambia(a.pagina, /css\/afianza\.css\?v=\d+/, 'css/afianza.css?v=1'); }],
  /* 16 · la sección en su sitio */
  ['la sección de Afianza se va detrás de Recursos', /s-afianza va entre Evaluación y Recursos/, a => { const i = a.pagina.indexOf('<div class="sec" id="s-afianza"'), j = a.pagina.indexOf('<!-- ===== RECURSOS ===== -->'), k = a.pagina.indexOf('<nav '); if (i < 0 || j < i || k < j) throw new Error('el ensayo no encontró qué romper: la sección'); a.pagina = a.pagina.slice(0, i) + a.pagina.slice(j, k) + a.pagina.slice(i, j) + a.pagina.slice(k); }],
  ['la sección de Afianza pierde su caja', /s-afianza va entre Evaluación y Recursos/, a => { a.pagina = cambia(a.pagina, '<div id="afianzaD04"></div>', ''); }],
  ['la sección de Afianza pierde el botón de la Constancia', /s-afianza va entre Evaluación y Recursos/, a => { const i = a.pagina.indexOf('<div id="afianzaD04"></div>'); a.pagina = a.pagina.slice(0, i) + cambia(a.pagina.slice(i), 'onclick="openDiploma()"', 'onclick="go(\'s-recursos\')"'); }],
  ['la sección deja de decir que el porqué lleva su norma', /su norma, su artículo y su numeral o inciso si lo tiene$/, a => { a.pagina = cambia(a.pagina, 'con su texto, su norma, su artículo y', 'con su texto, su artículo y'); }],
  ['la sección deja de decir que el porqué lleva su numeral o inciso', /su artículo y su numeral o inciso si lo tiene$/, a => { a.pagina = cambia(a.pagina, 'su artículo y su numeral o inciso si lo tiene,', 'su artículo,'); }],
  ['la pestaña de Afianza se va delante de Evaluación', /justo después de «Evaluación» y antes de «Constancia»/, a => { const b = BOTON_AFIANZA.exec(a.pagina); a.pagina = cambia(a.pagina, b[0], '').replace(/(  <button class="nav-t"[^\n]*data-s="s-tareas"[^\n]*\n)/, b[0] + '$1'); }],
  ['la pestaña de Afianza se va detrás de la Constancia', /justo después de «Evaluación» y antes de «Constancia»/, a => { const b = BOTON_AFIANZA.exec(a.pagina); a.pagina = cambia(a.pagina, b[0], '').replace(/(  <button class="nav-t"[^\n]*data-s="s-recursos"[^\n]*\n)/, b[0] + '$1'); }],
  ['la misión pierde la pestaña de Afianza', /cada una con su pestaña/, a => { a.pagina = cambia(a.pagina, BOTON_AFIANZA, ''); }],
  ['la flecha de Evaluación se salta Afianza', /la flecha con que termina Evaluación lleva a ella/, a => { a.pagina = cambia(a.pagina, /onclick="go\('s-afianza'\)">\s*<span class="nsb-icon">/, t => t.replace("go('s-afianza')", 'openDiploma()')); }],
  ['el total de secciones se queda en catorce', /cuenta quince secciones/, a => { a.contenido = cambia(a.contenido, 'const TOTAL_SECTIONS=15;', 'const TOTAL_SECTIONS=14;'); }],
  ['el tope de puntos sube con la sección nueva', /cuenta quince secciones/, a => { a.contenido = cambia(a.contenido, 'const MXP=200;', 'const MXP=232;'); }],
  ['la página deja de cargar una pieza de Afianza', /las 16 piezas y los datos de la sección, en ese orden/, a => { a.pagina = cambia(a.pagina, /  <script src="\.\.\/\.\.\/js\/afianza\/crucigrama\.js\?v=\d+"><\/script>\n/, ''); }],
  ['los datos de Afianza se cargan después del guion propio', /las 16 piezas y los datos de la sección, en ese orden/, a => { const s = /  <script src="js\/afianza-datos\.js\?v=\d+"><\/script>\n/.exec(a.pagina); a.pagina = cambia(a.pagina, s[0], '').replace(/(  <script src="js\/d04-ley-fundamental-propio\.js\?v=\d+"><\/script>\n)/, '$1' + s[0]); }],
  ['una pieza que la página carga no existe en js/afianza/', /cada archivo existe/, a => { a.piezasAfianza = a.piezasAfianza.filter(f => f !== 'memoria.js'); }],
  ['la hoja de Afianza va antes que la de la misión', /su hoja de estilos, después de la de la misión/, a => { const l = /<link rel="stylesheet" href="\.\.\/\.\.\/css\/afianza\.css\?v=\d+">\n/.exec(a.pagina); a.pagina = cambia(a.pagina, l[0], '').replace('<link rel="stylesheet" href="css/d04-ley-fundamental.css', l[0] + '<link rel="stylesheet" href="css/d04-ley-fundamental.css'); }],
  ['el guion propio guarda Afianza en la llave de D09', /la monta con su llave/, a => { a.propio = cambia(a.propio, "'afianza_d04_v1'", "'afianza_d09_v1'"); }],
  ['el guion propio deja de decir que la sección no cargó', /la monta con su llave/, a => { a.propio = cambia(a.propio, 'Esta sección no cargó.', 'Algo falló.'); }],
  ['falta un dibujo que piden los datos', /la carpeta img\/ trae los 16 dibujos/, a => { delete a.svg['d04-a-herradura.svg']; }],
  ['sobra un dibujo que nadie pide', /la carpeta img\/ trae los 16 dibujos/, a => { a.svg['d04-otro.svg'] = a.svg['d04-a-herradura.svg']; }],
  ['en img/ se cuela una foto', /la carpeta img\/ trae los 16 dibujos/, a => { a.otrosEnImg.push('foto.png'); }],
  ['un dibujo trae una imagen de fuera', /la carpeta img\/ trae los 16 dibujos/, a => { a.svg['d04-cartelera.svg'] = cambia(a.svg['d04-cartelera.svg'], '</svg>', '<image href="https://example.com/x.png"/></svg>'); }],
  ['el retrato de Marta deja de ser el de D01', /la carpeta img\/ trae los 16 dibujos/, a => { a.svg['d04-marta.svg'] = cambia(a.svg['d04-marta.svg'], '</svg>', '<circle cx="4" cy="4" r="2"/></svg>'); }],
  ['los datos de Afianza no se dejan leer', /pasó por las reglas de texto de la misión/, a => { a.afianza = 'window.AFIANZA_D04 = [;'; }],
  /* 16 · las reglas de texto de la misión, sobre lo que se lee en Afianza */
  ['Afianza cita un artículo sin su norma y la que se venía nombrando no lo tiene', /ni «Afianza lo aprendido» cita mal/, diceAfianza('La Ley así lo dice. (art. 72)')],
  ['Afianza le da un artículo a otra norma', /ni «Afianza lo aprendido» cita mal/, diceAfianza('Así lo dice. (Reglamento General, art. 72)')],
  ['Afianza cita un numeral que el artículo 7 no tiene', /ni «Afianza lo aprendido» cita mal/, diceAfianza('Así lo dice. (Reglamento de Centros, art. 7, numeral 8)')],
  ['Afianza cita un inciso que el artículo 140 no tiene', /ni «Afianza lo aprendido» cita mal/, diceAfianza('Así lo dice. (Reglamento General, art. 140, inciso d))')],
  ['Afianza nombra un artículo que no se leyó', /ni «Afianza lo aprendido» cita mal/, diceAfianza('Lo repite el artículo 30 de la Ley.')],
  ['un dibujo de Afianza le da a la Ley el artículo 72 del Reglamento de Centros', /ni «Afianza lo aprendido» cita mal/, a => { a.svg['d04-puzzle-gobierno.svg'] = cambia(a.svg['d04-puzzle-gobierno.svg'], '>art. 45<', '>art. 72<'); }],
  ['Afianza cita otro acuerdo', /ningún otro decreto ni acuerdo/, diceAfianza('Lo confirma el Acuerdo 1370-SE-2014.')],
  ['Afianza escribe la sigla de una plataforma', /manual del SACE/, diceAfianza('La matrícula se registra en el SACE.')],
  ['Afianza copia el artículo 7 sin su coma', /un signo o una palabra «arreglados»/, diceAfianza('El artículo dice «Los Centros educativos se clasifican» así.')],
  ['Afianza cambia una palabra de una cita del impreso', /toda cita entre comillas que empieza como un texto del impreso/, diceAfianza('La Ley dice «Queda prohibida cualquier exigencia de contribuciones económicas por parte de los docentes».')],
  ['Afianza cita el artículo 72 con la forma del Reglamento General', /quien cita el artículo 72 no le añade/, diceAfianza('El artículo 72 manda organizar el Consejo Escolar de Desarrollo del Centro Educativo (CED).')],
  ['Afianza cita el artículo 16 de la Ley con «Escolares»', /quien cita el artículo 16 de la Ley no le añade/, diceAfianza('El artículo 16 de la Ley manda informar con los Consejos Escolares de Desarrollo.')],
  ['Afianza cita el artículo 140 con «Proyecto Educativo de Centro»', /quien cita el artículo 140 no le cambia el nombre/, diceAfianza('El artículo 140 manda al docente llevar a la práctica el Proyecto Educativo de Centro.')],
  ['Afianza inventa quién integra el Consejo de Maestros', /ninguna frase afirma quién integra el Consejo de Maestros/, diceAfianza('El Consejo de Maestros lo integran todos los docentes y lo preside quien dirige.')],
  ['Afianza desarrolla el Gobierno Escolar', /el Gobierno Escolar del artículo 75 no se desarrolla/, diceAfianza('El Gobierno Escolar se integra con un presidente y un secretario elegidos por votación.')],
  ['Afianza repite las funciones del artículo 65', /solo se nombran para mandar a la misión D09/, diceAfianza('El artículo 65 da trece funciones: la primera es desarrollar la gestión.')],
  ['Afianza habla de «el director» fuera de comillas', /habla de «el director»: la palabra solo va entre comillas/, diceAfianza('El director es responsable de la gestión pedagógica.')],
  ['Afianza llama «la directora» a Marta', /habla de «el director»: la palabra solo va entre comillas/, a => { a.afianza = cambia(a.afianza, '"presentacion":"Dirige el Centro Básico', '"presentacion":"Es la directora del Centro Básico'); }],
  ['un dibujo de Afianza escribe «El director»', /habla de «el director»: la palabra solo va entre comillas/, a => { a.svg['d04-puzzle-gobierno.svg'] = cambia(a.svg['d04-puzzle-gobierno.svg'], '>La Dirección del</text>', '>El director del</text>'); }],
  ['Afianza le añade «voluntarias» a las aportaciones', /la palabra «voluntarias»/, diceAfianza('El artículo 8 permite las aportaciones voluntarias de los padres.')],
  ['Afianza afirma «emitan»', /nadie afirma «emitan»/, diceAfianza('Las autoridades que emitan esa disposición responden.')],
  ['Afianza afirma otro número de días', /nadie afirma otro número de días/, diceAfianza('El año lectivo tiene 180 días de clase.')],
  ['Afianza nombra un centro que podría ser real', /ningún otro centro/, diceAfianza('Así lo hacen en la Escuela Francisco Morazán.')],
  ['Afianza lleva un guion largo', /ni un guion largo/, diceAfianza('Marta lo sabe ' + String.fromCharCode(8212) + ' y lo dice.')],
  ['Afianza tutea', /se le habla de usted/, diceAfianza('Ya puedes seguir con la ficha.')]
];

/* ── a correr ────────────────────────────────────────────────── */
{
  const real = deVerdad();
  const filas = revisa(real);
  let fallos = 0, deLaFicha = 0;
  console.log('\n════════ DIRECTIVA DOCENTE · D04 · LEY FUNDAMENTAL DE EDUCACIÓN, SU REGLAMENTO GENERAL Y EL REGLAMENTO DE CENTROS EDUCATIVOS ════════');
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
  console.log('\n✅ TODO EN VERDE: la misión es solo del maestro; sale de tres fuentes y cada dato dice su norma y su artículo; el artículo 7 del Reglamento de Centros va completo, con su coma y sus líneas sin signo; cada forma del consejo va con su artículo y el inciso c) del 140 dice «Proyecto Educativo Institucional»; no se inventa la organización del Consejo de Maestros ni se desarrolla el Gobierno Escolar; la gratuidad lleva sus dos frases como están; el artículo 16 dice «omitan»; el diagnóstico, el laboratorio, el panel del 100 % y la ficha cumplen lo pedido; y «Afianza lo aprendido» está en su sitio y pasa las mismas reglas de texto.\n');
}
