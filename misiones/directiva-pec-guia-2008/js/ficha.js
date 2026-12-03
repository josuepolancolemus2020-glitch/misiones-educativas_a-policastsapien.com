/* ============================================================
   M.E.T.A.S · Misión «Cómo se elabora el PEC, según la Guía
   metodológica de 2008» · el bloque de su ficha
   ------------------------------------------------------------
   De aquí sale `fichas/ficha-directiva-pec-guia-2008.html`. La arma
   `node _dev/arma-ficha.js directiva-pec-guia-2008`; la ficha no se
   edita a mano. La forma del bloque está en `_privado/PLANTILLA-FICHAS.md`.

   ► ES UNA FICHA DEL MAESTRO (`maestro: true`). La lee un docente que
     se prepara para concursar, no un alumno: lleva el candado
     (`js/solo-docente.js`), le habla de usted, no pide número de lista
     y su última hoja es una pauta para corregirse solo. No va en el
     índice público de fichas: se abre desde Recursos de la misión.

   ► LA PÁGINA DE LA MISIÓN NO CARGA ESTE ARCHIVO. Solo lo lee el armador.

   ► UNA SOLA FUENTE. Todo sale de la «Guía metodológica, proceso de
     elaboración del Proyecto Educativo de Centro (PEC)», Secretaría de
     Educación, 2008, que está en `_dev/leyes/guia-metodologica-pec-2008.pdf`.
     Es una imagen escaneada y se leyó hoja por hoja. Cada dato lleva el
     paso y la página IMPRESA (la hoja del PDF menos dos). Lo que la
     guía no trae no se afirma ni se pregunta: va en la sección 15.

   ► NO SE MEZCLA CON LOS REGLAMENTOS DE 2014. Lo que ellos dicen del
     PEC, del POA y del PCC se estudia en la misión D08, que es otra.
     Aquí va la palabra de la guía.

   ► LA GUÍA NO SE ENLAZA DESDE AQUÍ. El aviso de la guía pide permiso
     escrito de sus autores para reproducirla: la ficha la cita, no la
     reparte.

   ► LAS FECHAS SON DEL EJEMPLO. Las metas al año 2015, la visión «Para
     el año 2015» y los cronogramas de 2003 a 2008 se enseñan como el
     ejemplo de la guía de 2008, no como metas ni fechas vigentes.

   ► LA PRÁCTICA NO ES EL EXAMEN. Cada pregunta de «Póngase a prueba»
     ensaya un dato que el examen pregunta (`ensaya` es la `k` de ese
     dato en `contenido.js`), pero con otra pregunta:
       · el completar parte de una escena del centro inventado y no de
         la frase de la guía;
       · el verdadero o falso vuelto del revés;
       · la selección cambia el caso o pregunta el camino contrario;
       · pareados de aplicar: el término se une con lo que diría alguien
         en esa situación, no con su definición.
     Las 40 ensayan, una por una, las 40 del banco de las formas 1 a 30.
     Lo vigila `_dev/verifica-ficha-no-copia-examen.js`.

   ► EL CENTRO Y LAS PERSONAS SON INVENTADOS. El Centro Educativo Río de
     Letras, la profesora Elena y don Marcos no existen: son escenas
     nuestras para aplicar la guía. Es el mismo centro del laboratorio
     de la misión.

   ► LA HOJA 7 ES DE TRABAJO: el taller para empezar el PEC del centro
     propio paso por paso, y la tabla donde se anota cada intento camino
     al 100 %. Lleva renglones altos, para letra de mano.
   ============================================================ */
const FICHA = {
  archivo: 'ficha-directiva-pec-guia-2008',
  maestro: true,
  mision: 'Cómo se elabora el PEC, según la Guía metodológica de 2008',
  asignatura: 'Directiva Docente',
  area: 'Concurso de Directiva Docente',
  tema: 'Los 7 pasos para construir el Proyecto Educativo de Centro, en 3 fases, tal como los propone la Guía metodológica de la Secretaría de Educación de 2008: motivación, diagnóstico, visión, misión y principios de gestión, estrategias de acción, instrumentos de regulación, proyectos específicos y evaluación. Con un taller para empezar el PEC de su centro',
  qr: 'qr-mision-directiva-pec-guia-2008.png',

  estilos: `
  /* Dos textos, uno al lado del otro */
  .dos { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; text-align: left; }
  .dos > div { border-radius: 8px; padding: 6px 10px; font-size: 10pt; border: 1.5px solid var(--linea); background: #fff; }
  .dos b { display: block; font-size: 10pt; margin-bottom: 2px; color: var(--materia-osc); }
  /* El paso y la página que respaldan cada dato: se leen, pero no le quitan el sitio al dato */
  .norma { font-size: 9pt; font-weight: 700; color: var(--materia-osc); white-space: nowrap; }
  /* Las palabras de la guía, tal como están impresas */
  .cita { margin: 4px 0; padding: 6px 10px; border-left: 4px solid var(--materia); background: #fff; font-size: 10pt; border-radius: 0 8px 8px 0; }
  /* Los renglones donde se escribe: altos, para letra de mano */
  .renglones { margin: 4px 0; }
  .renglones div { display: flex; align-items: flex-end; gap: 6px; height: 9mm; font-size: 9.5pt; font-weight: 700; color: var(--gris); }
  .renglones div::after { content: ''; flex: 1; border-bottom: 1.5px solid var(--gris); }
  @media print { .dos > div, .cita { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`,

  objetivos: [
    'Decir <strong>qué es el PEC</strong> con las palabras de la guía de 2008.',
    'Nombrar en orden los <strong>7 pasos</strong> y decir a cuál de las <strong>3 fases</strong> pertenece cada uno.',
    'Explicar las <strong>cinco dimensiones</strong> de la gestión y cómo se hace el diagnóstico.',
    'Distinguir <strong>visión, misión, principios, objetivos y compromisos de acción</strong>.',
    'Citar cada dato con <strong>su paso y su página</strong>, y separar lo que es ejemplo de 2008.'
  ],

  hojas: [
    /* ───────── Hoja 1 ───────── */
    [
      { objetivos: true },
      { caja: 'idea', html: '📗 <b>Una sola fuente.</b> Todo sale de la «Guía metodológica, proceso de elaboración del Proyecto Educativo de Centro (PEC)», Secretaría de Educación, Subsecretaría Técnico Pedagógica, Dirección General de Servicios Pedagógicos, 2008. Aquí la llamamos «la guía». Cada dato lleva el paso y la página impresa, para que usted lo compruebe.' },
      { h2: '📘 1. Qué es el PEC según la guía' },
      { html: '<div class="cita">«El PEC, es una herramienta de <b>planificación estratégica</b> que guía la transformación del centro educativo para la implementación del Currículo Nacional y el logro de las metas educativas. El PEC, es construido con la <b>participación de la comunidad escolar</b>, a partir de un <b>diagnóstico exhaustivo</b> de todas las dimensiones de la gestión institucional. Plantea soluciones con un <b>sentido prospectivo</b>, y su implementación se logra a través de la ejecución de <b>proyectos específicos y el POA</b> de las organizaciones presentes en el centro.» <span class="norma">(paso 1, pág. 09)</span></div>' },
      { p: 'La guía se basa en la metodología <strong>Investigación-Acción</strong>: trabajo cooperativo, reflexión permanente y trabajo en equipo. Dice que fue elaborada «a partir de experiencias hondureñas exitosas» <span class="norma">(Introducción, pág. 03)</span>.' },
      { h2: '🪜 2. Los 7 pasos y las 3 fases' },
      { tabla: { cab: ['Fase', 'Nombre de la fase', 'Pasos'], k: 'normal', filas: [
        ['I fase', 'Contextualización y determinación de necesidades', '1. Motivación · 2. Diagnóstico'],
        ['II fase', 'Definición del objeto de transformación', '3. Visión, Misión y Principios de Gestión'],
        ['III fase', 'Definición de estrategias de transformación', '4. Estrategias de Acción · 5. Instrumentos de Regulación · 6. Proyectos Específicos · 7. Evaluación del PEC']
      ] } },
      { p: 'La guía sigue <strong>7 pasos</strong> y los agrupa en <strong>3 fases</strong> <span class="norma">(paso 7, págs. 52 y 53)</span>.' }
    ],

    /* ───────── Hoja 2 ───────── */
    [
      { h2: '🔥 3. Paso 1: nos motivamos', pegado: true },
      { p: 'Es una reunión de <strong>docentes y directivos</strong>. Reflexionan sobre su razón social, «lograr que todos los niños, las niñas y los jóvenes que ingresan a nuestro centro educativo, aprendan», y responden en parejas seis interrogantes sobre las metas educativas <span class="norma">(paso 1, págs. 07 y 08)</span>.' },
      { p: '«Necesitamos pensar en forma estratégica»: planificar en función de <strong>prioridades estratégicas</strong> y buscar soluciones <strong>en forma integral</strong>. El paso termina cuando se organizan para elaborar el PEC: fijan la próxima reunión y cuántos padres, madres, alumnos y líderes comunitarios <strong>invitarán</strong> <span class="norma">(paso 1, págs. 09 y 10)</span>.' },
      { caja: 'regla', html: '📅 <b>Ojo con la fecha.</b> La guía es de 2008 y habla de metas educativas «para alcanzar en el año 2015». Estúdielas como el ejemplo de la guía, no como metas vigentes.' },
      { h2: '🖐️ 4. Paso 2: las cinco dimensiones de la gestión' },
      { tabla: { cab: ['Dimensión', 'De qué trata (pág. 12)', 'Algunas variables a investigar (pág. 13)'], k: 'normal', filas: [
        ['Pedagógico curricular', 'Todo lo relacionado con la enseñanza y el aprendizaje.', 'Metodología y recursos del aprendizaje, formas de evaluación, indicadores educativos del centro, acompañamiento docente.'],
        ['Organizativa', 'Estructura organizativa y funciones de cada organización existente en el centro.', 'Formas de organización y roles de cada ente, liderazgo directivo, programas de trabajo.'],
        ['Administrativo financiera', 'La administración de los recursos: humanos, financieros, materiales, tiempo, espacio.', 'Recursos materiales y financieros, procedimientos administrativos, planificación estratégica y operativa.'],
        ['Comunitaria', 'Relación escuela-familia y comunidad.', 'Participación de las familias en el aprendizaje, comunicación con padres y madres, proyección hacia la comunidad.'],
        ['Convivencial', 'Clima social, relaciones, cultura organizacional.', 'Clima social del centro, participación en la toma de decisiones, formas de comunicación, escuela de padres.']
      ] } },
      { p: 'Se presentan separadas «con el único propósito de <strong>no olvidar algún aspecto</strong> que puede ser crítico»: la gestión educativa requiere una <strong>visión integral</strong> <span class="norma">(paso 2, pág. 14)</span>.' }
    ],

    /* ───────── Hoja 3 ───────── */
    [
      { h2: '🩺 5. Paso 2: cómo se investiga el centro', pegado: true },
      { p: 'Ahora se reúnen <strong>todos los actores</strong>: madres, padres, alumnos, alumnas, líderes comunitarios, docentes y directivos, que participan «desde el inicio hasta el final» <span class="norma">(paso 2, pág. 11)</span>.' },
      { caja: 'idea', html: '🩺 <b>El médico.</b> La guía considera <b>sumamente grave</b> tomar, a partir de un análisis muy superficial, las decisiones que definen la vida del centro. Es como el médico que, con solo los síntomas externos, trata una malaria cuando el paciente tenía una tifoidea <span class="norma">(paso 2, pág. 12)</span>.' },
      { p: 'Una forma posible de organizarse es hacer <strong>equipos integrados</strong> con padres, madres, alumnos(as), directivos y docentes. El ejemplo reparte el trabajo en seis: uno investiga la <strong>historia del centro</strong> y los otros cinco, <strong>una dimensión cada uno</strong> <span class="norma">(paso 2, págs. 14 y 15)</span>.' },
      { p: 'La comisión de <strong>indicadores educativos</strong> (repitencia, reprobación, deserción, rendimiento académico, matrícula, sobre edad, ausentismo) revisa los libros de registro, tabula los datos de los <strong>últimos tres años</strong> y hace un <strong>gráfico de barras</strong> por cada indicador <span class="norma">(paso 2, págs. 15 y 16)</span>.' },
      { h2: '🌳 6. Paso 2: del árbol a los nudos críticos' },
      { tabla: { cab: ['', 'Lo que se hace en plenaria y en equipos', 'Pág.'], filas: [
        ['1', 'EL ÁRBOL: «el árbol que es el centro educativo», con sus principales fortalezas y debilidades.', '17'],
        ['2', 'EL FODA: para un análisis más completo, fortalezas, oportunidades, debilidades y amenazas.', '18'],
        ['3', 'LOS INDICADORES: se analizan los de los últimos 3 años, con su histograma.', '18'],
        ['4', 'LO LOGRADO Y LO QUE FALTA frente a las metas educativas.', '19'],
        ['5', 'LOS NUDOS CRÍTICOS: se identifican y priorizan los principales problemas, por cada dimensión.', '19'],
        ['6', 'CAUSA Y EFECTO: se ahonda en causas, efectos y posibles soluciones con el diagrama causa-efecto.', '20 y 21']
      ] } },
      { p: 'Priorizar los problemas es «un paso importante… pero <strong>no suficiente</strong>». Al final, una comisión presenta el <strong>informe de diagnóstico</strong>, con tres partes: Datos Generales, Breve Historia del Centro y Diagnóstico Situacional del Centro Educativo <span class="norma">(paso 2, págs. 20 y 21)</span>.' },
      { p: 'El <strong>anexo</strong> trae instrumentos para investigar: ficha de observación de procesos didácticos, análisis de los atributos de la organización, guía para la evaluación del clima, ficha de supervisión y encuestas de la dimensión Comunitaria. La guía dice: «Si es necesario <strong>adaptemos</strong> estos instrumentos y elaboremos otros si nos hacen falta» <span class="norma">(paso 2, pág. 16, y Anexo, págs. 59 a 72)</span>.' },
      { caja: 'truco', html: '❓ <b>Las cuatro preguntas del PEC.</b> El diagnóstico responde <b>¿de dónde venimos?</b> y <b>¿dónde estamos?</b> Los pasos 3 a 7 responden <b>¿hacia dónde queremos ir?</b> y <b>¿cómo vamos a lograrlo?</b> <span class="norma">(paso 3, pág. 23, y paso 7, pág. 51)</span>.' }
    ],

    /* ───────── Hoja 4 ───────── */
    [
      { h2: '🌟 7. Paso 3: la visión', pegado: true },
      { p: 'Una visión es «una imagen mental de un <strong>futuro estado posible y deseable</strong> de la organización». Tiene que ser <strong>imaginable, deseable, factible, flexible y comunicable</strong>, y sobre todo ser la máxima aspiración, no de los directivos, sino de <strong>toda la comunidad educativa</strong> <span class="norma">(paso 3, pág. 23)</span>.' },
      { html: '<div class="cita"><b>Ejemplo de visión de la guía</b> (es de 2008, por eso dice 2015): «Para el año 2015 el centro educativo: ________, será una institución con tecnología incorporada, infraestructura acorde con las necesidades básicas, con personal dinámico, unido, creativo y con disposición para el trabajo, de donde egresan alumnos líderes, con una excelente calidad educativa, que les permite enfrentar los retos que la sociedad demanda.» <span class="norma">(paso 3, pág. 24)</span></div>' },
      { p: 'Se puede formular <strong>con o sin la fecha</strong> de cumplimiento, porque el período del PEC ya va en sus datos generales <span class="norma">(paso 3, pág. 24)</span>.' },
      { h2: '⭐ 8. Paso 3: la misión y los principios de gestión' },
      { p: 'La misión le permite al centro <strong>definir quién es y hacia dónde debe enfocar sus energías</strong>. Ayuda a construir la identidad institucional. Se define con la <strong>estrella de la misión</strong>, que tiene seis preguntas <span class="norma">(paso 3, págs. 24 y 25)</span>:' },
      { tabla: { cab: ['', 'Las seis preguntas de la estrella', '', ''], k: false, filas: [
        ['1', '¿Quiénes somos?', '4', '¿A quiénes queremos beneficiar?'],
        ['2', '¿Qué hacemos?', '5', '¿Qué actividades principales tenemos?'],
        ['3', '¿Qué objetivos generales desempeñamos?', '6', '¿Por qué o cuál es nuestra razón de ser?']
      ] } },
      { html: '<div class="cita"><b>Ejemplo de misión de la guía:</b> «El centro educativo: ________ es una institución educativa pionera, responsable de formar y transformar a la niñez del municipio, ofreciendo una Educación Básica de calidad, en un clima de respeto, disciplina y compañerismo.» <span class="norma">(paso 3, pág. 26)</span></div>' },
      { p: 'Los <strong>principios de gestión</strong> «son valores fundamentales, <strong>no negociables</strong>»: deben ser respetados y fortalecidos, son propios de la institución y le dan su sello característico. El ejemplo trae cuatro: <strong>Responsabilidad, Comunicación, Trabajo en equipo y Transparencia</strong> <span class="norma">(paso 3, pág. 26)</span>.' }
    ],

    /* ───────── Hoja 5 ───────── */
    [
      { h2: '🎯 9. Paso 4: las estrategias de acción', pegado: true },
      { p: 'La guía imprime que «Koonts &amp; Weihrich (1994:123)» definen la estrategia como la determinación de los objetivos básicos a largo plazo, la adopción de los cursos de acción y la asignación de los recursos necesarios. Los autores son <strong>Koontz y Weihrich</strong>: la guía escribe el primer apellido con «s» <span class="norma">(paso 4, pág. 27)</span>.' },
      { tabla: { cab: ['Qué es', 'Lo que dice la guía (paso 4, pág. 28)'], filas: [
        ['Objetivo general', 'El propósito que se desea alcanzar en correspondencia con la visión y la misión.'],
        ['Objetivo estratégico', 'Un resultado esperado: preciso, oportuno, factible y a la vez desafiante. Se formula a partir de los PROBLEMAS que se quieren resolver.'],
        ['Compromiso de acción', 'Manifestación consciente de los sujetos que desean comprometerse en acciones para resolver una causa crítica de un nudo crítico.']
      ] } },
      { html: `<div class="dos">
        <div><b>🧩 El ejemplo de la guía</b>Problema: reprobación alta en primer grado. Objetivo estratégico: «La reprobación escolar se ha reducido en primer grado, aplicando metodologías que faciliten el aprendizaje». Un compromiso: capacitar al personal en técnicas y metodologías (págs. 28 y 29).</div>
        <div><b>🤝 Por qué compromisos</b>Los objetivos estratégicos «por sí mismos no logran nada». El compromiso es un AUTO COMPROMISO de cada actor y no una delegación de los Directivos: por eso sus posibilidades de ejecución son altas (pág. 28).</div>
      </div>` },
      { h2: '📏 10. Paso 5: los instrumentos de regulación' },
      { tabla: { cab: ['Instrumento', 'Para qué sirve, según la guía', 'Pág.'], k: 'normal', filas: [
        ['Manual de Organización y Funciones', 'Permite que cada miembro tenga claro lo que se espera de él y el tipo de comunicación y relaciones con los demás.', '31 y 32'],
        ['Manual de Procedimientos Administrativos', 'Regula las acciones administrativas: establece los requisitos e indica los responsables de su ejecución y aprobación (matrícula, certificaciones, rectificación de nombres).', '33'],
        ['Reglamento de Convivencia', 'Norma la convivencia para reducir a un mínimo razonable los conflictos de las interacciones diarias. Parte de las leyes vigentes en el país y de los acuerdos consensuados por el centro.', '34']
      ] } },
      { p: 'Para elaborarlos, la plenaria se organiza en <strong>3 equipos</strong> <span class="norma">(paso 5, pág. 35)</span>. El ejemplo de reglamento clasifica las faltas en leves, graves y muy graves: es un ejemplo, cada centro escribe el suyo <span class="norma">(paso 5, pág. 34)</span>.' }
    ],

    /* ───────── Hoja 6 ───────── */
    [
      { h2: '📚 11. Paso 6: los proyectos específicos', pegado: true },
      { html: '<div class="cita">«El PEC es el <b>proyecto macro</b> de la institución, es <b>a largo plazo</b>, y se operativiza a través de los proyectos específicos. Entre estos se encuentran el Proyecto Curricular del Centro (PCC), el Proyecto Educativo de Supervisión (PES), el Proyecto de Aprendizaje en Servicio (PAS), los proyectos de mejoramiento, entre otros.» <span class="norma">(paso 6, pág. 37)</span></div>' },
      { tabla: { cab: ['Proyecto', 'Lo que dice la guía', 'Pág.'], k: 'normal', filas: [
        ['PCC', 'Concreta las señas de identidad del centro. Responde: ¿qué enseñar?, ¿por qué, cuándo y cómo enseñar? y ¿qué evaluar y cómo? Se elabora para un período de 3 A 5 AÑOS, aunque SE REVISA ANUALMENTE.', '38'],
        ['Proyectos de mejoramiento', 'Buscan soluciones a problemáticas identificadas en las dimensiones de la gestión. Ejemplo: «Caminemos Juntos hacia una Mejor Convivencia», con duración de 5 años.', '45'],
        ['Cronograma', 'Cuadro de todos los proyectos: denominación, dimensión, responsable y año de ejecución. Cada proyecto tiene un equipo responsable.', '48 y 49']
      ] } },
      { h2: '📊 12. Paso 7: cómo se evalúa el PEC' },
      { p: 'En plenaria se definen las <strong>formas</strong> de evaluación y los <strong>tiempos</strong>. En el ejemplo hay evaluaciones <strong>de proceso y de resultados</strong>; el <strong>POA de cada año</strong> toma del PEC los compromisos de acción que aún no se han cumplido; su cumplimiento se revisa con <strong>reuniones mensuales</strong>, y al finalizar el año se hace una evaluación de resultados <span class="norma">(paso 7, pág. 51)</span>.' },
      { h2: '🗂️ 13. La estructura del documento del PEC' },
      { tabla: { cab: ['Parte', 'El ejemplo de estructura de la guía (paso 7, pág. 54)'], filas: [
        ['I', 'DATOS GENERALES: institución, lugar, período de ejecución del PEC, Director(a), lugar y fecha.'],
        ['II', 'DIAGNÓSTICO: historia del centro y diagnóstico situacional.'],
        ['III', 'MISIÓN, VISIÓN Y PRINCIPIOS DE GESTIÓN.'],
        ['IV', 'ESTRATEGIAS DE ACCIÓN: objetivos generales, objetivos estratégicos, programas o compromisos de acción, tiempo, recursos y responsables.'],
        ['V', 'INSTRUMENTOS DE REGULACIÓN: los dos manuales, el Reglamento de Convivencia y el Organigrama.'],
        ['VI', 'PROYECTOS ESPECÍFICOS: proyectos diseñados y cronograma de proyectos.'],
        ['VII', 'EVALUACIÓN DEL PEC.']
      ] } },
      { h2: '🔤 14. El glosario de la guía' },
      { p: 'Trae nueve términos <span class="norma">(Glosario, pág. 56)</span>. <strong>Adecuaciones curriculares:</strong> modificaciones al currículo para responder a las necesidades de una comunidad. <strong>Aprendizaje significativo:</strong> resultado de la interacción de los conocimientos previos y los nuevos. <strong>Asertividad:</strong> capacidad para transmitir hábilmente opiniones y sentimientos. <strong>Estrategia:</strong> señala el camino para llegar al futuro estado deseado. <strong>Gestión educativa estratégica:</strong> conjunto de procesos teórico-prácticos integrados dentro del sistema educativo. <strong>Holística:</strong> la manera de ver las cosas enteras, en su conjunto. <strong>Investigación acción:</strong> proceso orientado al cambio social, con participación activa y democrática. <strong>Planificar:</strong> decidir de manera anticipada y racional lo que se va a hacer. <strong>Planificación estratégica:</strong> proceso acucioso de recopilar información, analizarla y escudriñar el futuro.' }
    ],

    /* ───────── Hoja 7: el trabajo de quien estudia ───────── */
    [
      { h2: '⏳ 15. Las fechas de la guía y lo que la guía no dice', pegado: true },
      { caja: 'truco', html: '📌 <b>Léalo así.</b> Las metas al año 2015, la visión «Para el año 2015» y los cronogramas de 2003 a 2008 son <b>ejemplos de la guía de 2008</b>, no fechas vigentes. La guía no cita los reglamentos de 2014, que son posteriores (se estudian en la misión D08). No dice cuántos años dura un PEC: dice que es «a largo plazo». El temario del concurso de 2027 no está entre nuestras fuentes. Si la convocatoria o su departamento le entregan una guía más reciente, créale a ella.' },
      { h2: '🗂️ 16. Taller: empiece el PEC de su centro, paso por paso' },
      { p: 'Escriba una primera idea para cada paso. No es el PEC: la guía pide construirlo <strong>con la participación de la comunidad escolar</strong> <span class="norma">(paso 1, pág. 09)</span>. Es su punto de partida para la primera reunión.' },
      { html: `<div class="renglones"><div>Paso 1. A quiénes voy a invitar:</div><div>Paso 2. Qué equipo investiga qué dimensión:</div><div>Paso 2. Un nudo crítico que ya veo:</div><div>Paso 3. Una idea para nuestra visión:</div><div>Paso 3. ¿Quiénes somos y qué hacemos?:</div><div>Paso 4. Un objetivo estratégico:</div><div>Paso 4. Un compromiso de acción mío:</div><div>Paso 5. El instrumento que más nos falta:</div><div>Paso 6. Un proyecto de mejoramiento:</div><div>Paso 7. Cuándo y cómo vamos a evaluar:</div></div>` },
      { h2: '📈 17. Mi camino al 100 %' },
      { p: 'La meta no es pasar: es que no le falte nada. Anote aquí cada intento y lo que le quedó pendiente.' },
      { tabla: { cab: ['Intento', 'Diagnóstico (de 40)', 'Esta práctica (de 40)', 'Evaluación de la misión (%)', 'El tema que me falta'], k: false, filas: [
        ['1', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['2', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['3', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;']
      ] } }
    ],

    /* ───────── Hoja 8: la práctica ───────── */
    [
      { h2: '✍️ 18. Póngase a prueba' },
      { p: 'El centro Río de Letras, la profesora Elena y don Marcos son inventados.' },
      { practica: 'completar' },
      { practica: 'vf' }
    ],

    /* ───────── Hoja 9 ───────── */
    [
      { practica: 'seleccion', hasta: 8 }
    ],

    /* ───────── Hoja 10 ───────── */
    [
      { practica: 'seleccion', desde: 9 },
      { practica: 'pareados' },
      { felicitacion: true }
    ]
  ],

  practica: {
    completar: [
      { q: 'En Río de Letras no se conforman con describir lo que pasa hoy: buscan salidas mirando hacia adelante. La guía llama ___ a esa manera de mirar.', a: 'prospectivo', ensaya: 'cp-prospectivo' },
      { q: 'La profesora Elena resuelve en enero lo que el centro hará en junio. Para el glosario, planificar es decidir así, de manera racional y ___.', a: 'anticipada', ensaya: 'cp-anticipada' },
      { q: 'Don Marcos propone revisar solo dos aspectos del centro. No alcanza: la guía pide un diagnóstico de todas las dimensiones, es decir, ___.', a: 'exhaustivo', ensaya: 'cp-exhaustivo' },
      { q: 'Para completar el análisis, un equipo suma las oportunidades y las amenazas que vienen de fuera. Aplica la técnica que se conoce por la sigla ___.', a: 'FODA', ensaya: 'cp-foda' },
      { q: 'En el dibujo del árbol de Río de Letras, un equipo anotó solo las fortalezas. Le falta la otra mitad: las ___.', a: 'debilidades', ensaya: 'cp-debilidades' },
      { q: 'Para ver cómo cambió la deserción de un año a otro, un equipo dibuja un rectángulo por año: un gráfico de ___.', a: 'barras', ensaya: 'cp-barras' },
      { q: 'Una visión que nadie logra explicarle a un vecino falla en la última de sus cinco cualidades: no es ___.', a: 'comunicable', ensaya: 'cp-comunicable' },
      { q: 'Dicen en Río de Letras que la puntualidad y el respeto los distinguen de cualquier otro centro. La guía llama a esa marca propia su ___ característico.', a: 'sello', ensaya: 'cp-sello' },
      { q: 'El de convivencia es un proyecto específico. El PEC es más grande y lo abarca: es el proyecto ___ de la institución.', a: 'macro', ensaya: 'cp-macro' },
      { q: 'Al armar la parte V del documento, la comisión juntó los dos manuales y el reglamento. Según el ejemplo de estructura, le falta una pieza: el ___.', a: 'organigrama', ensaya: 'cp-organigrama' }
    ],
    vf: [
      { q: 'La guía propone que padres, madres y alumnos trabajen en el PEC desde el diagnóstico.', a: true, ensaya: 'tf-participacion' },
      { q: 'Para la guía, alcanza con lo que el personal ya conoce del centro: investigar más es perder el tiempo.', a: false, ensaya: 'tf-analisis-superficial' },
      { q: 'La guía separa las dimensiones solo para que no se olvide algún aspecto que puede ser crítico.', a: true, ensaya: 'tf-dimensiones-separadas' },
      { q: 'Una visión que no dice el año en que se cumplirá está mal formulada.', a: false, ensaya: 'tf-vision-fecha' },
      { q: 'Los principios de gestión deben ser respetados y fortalecidos por los miembros de la organización.', a: true, ensaya: 'tf-principios-negociables' },
      { q: 'Lo que cada actor ofrece hacer por sí mismo tiene más posibilidades de ejecutarse que lo que le delegan.', a: true, ensaya: 'tf-compromiso-delegacion' },
      { q: 'Las normas de convivencia de un centro se escriben sin tomar en cuenta las leyes vigentes en el país.', a: false, ensaya: 'tf-reglamento-leyes' },
      { q: 'Para proponer los instrumentos de regulación, la plenaria se reparte en varios equipos.', a: true, ensaya: 'tf-tres-equipos' },
      { q: 'En el ejemplo de la guía, el POA de cada año se escribe desde cero, sin mirar lo que el PEC dejó pendiente.', a: false, ensaya: 'tf-poa-toma-del-pec' },
      { q: 'La motivación va en la I fase y el diagnóstico va en la II.', a: false, ensaya: 'tf-fase-uno' }
    ],
    seleccion: [
      { q: 'La profesora Elena cuelga un cartel por cada paso de la guía, de la motivación a la evaluación. ¿Qué número lleva el último cartel?', o: ['el 5', 'el 7', 'el 9', 'el 12'], a: 1, ensaya: 'mc-cuantos-pasos' },
      { q: 'El equipo ya consensuó la visión, la misión y los principios. ¿Qué fase del recorrido acaba de completar?', o: ['la de contextualización y determinación de necesidades', 'la de definición de estrategias de transformación', 'la de definición del objeto de transformación', 'ninguna: eso no pertenece a una fase'], a: 2, ensaya: 'mc-fase-dos' },
      { q: 'El diagnóstico de Río de Letras ya revisó cuatro dimensiones básicas de la gestión. Según la guía, ¿cuántas le falta revisar?', o: ['una', 'dos', 'tres', 'ninguna'], a: 0, ensaya: 'mc-cuantas-dimensiones' },
      { q: 'La comisión de indicadores solo trajo la matrícula del año pasado. ¿Qué le falta, según el ejemplo de la guía?', o: ['nada: con un año alcanza', 'los datos de dos años más, hasta juntar tres', 'los datos de los últimos diez años', 'los datos de otros centros del municipio'], a: 1, ensaya: 'mc-indicadores-tres' },
      { q: '¿Para qué sirve, según la guía, el diagrama que se arma después de priorizar los problemas?', o: ['para repartir las aulas', 'para calcular el presupuesto', 'para elegir al responsable de cada proyecto', 'para ahondar en sus causas, sus efectos y sus posibles soluciones'], a: 3, ensaya: 'mc-causa-efecto' },
      { q: 'La profesora Elena escribió sola la visión y la pegó en la entrada. ¿Qué le diría la guía?', o: ['que está bien: la visión es de quien dirige', 'que le falta la firma de la autoridad', 'que debe ser la máxima aspiración de toda la comunidad educativa, no de los directivos', 'que la visión sobra si ya hay misión'], a: 2, ensaya: 'mc-vision-de-quien' },
      { q: 'Don Marcos propone copiar de otro centro los resultados esperados del PEC. Según la guía, ¿de dónde deben salir?', o: ['de los problemas que el propio centro quiere resolver', 'del gusto de quien dirige', 'de la lista de útiles', 'de lo que haga el centro vecino'], a: 0, ensaya: 'mc-objetivo-de-problemas' },
      { q: 'Un padre quiere rectificar el nombre de su hija en los registros. ¿Dónde está escrito qué requisitos se piden y quién lo aprueba?', o: ['en el manual de organización y funciones', 'en el reglamento de convivencia', 'en el cronograma de proyectos', 'en el manual de procedimientos administrativos'], a: 3, ensaya: 'mc-manual-procedimientos' },
      { q: 'Río de Letras elaboró su proyecto curricular para cuatro años y lo revisa cada año. ¿Está dentro de lo que dice la guía?', o: ['sí: se elabora para un período de 3 a 5 años y se revisa anualmente', 'no: debe durar un solo año', 'no: debe durar diez años', 'no: una vez escrito ya no se revisa'], a: 0, ensaya: 'mc-pcc-periodo' },
      { q: 'En el ejemplo de evaluación de la guía, ¿qué se revisa en las reuniones de cada mes?', o: ['la matrícula', 'el estado de los edificios', 'el cumplimiento de los compromisos de acción', 'la asistencia de los docentes'], a: 2, ensaya: 'mc-reuniones-mensuales' }
    ],
    pareados: {
      intro: '<p>Una cada término con lo que diría alguien en esa situación. Las frases son nuestras, no de la guía.</p>',
      columnaA: 'Columna A · El término',
      columnaB: 'Columna B · Lo que alguien dice',
      anchoA: '30%',
      pares: [
        { term: 'La dimensión Pedagógico curricular', def: '«Nos tocó observar clases y revisar cómo aprenden los alumnos.»', ensaya: 'pr-dim-pedagogico' },
        { term: 'La dimensión Organizativa', def: '«Averiguamos qué agrupaciones hay en el centro y qué rol cumple cada una.»', ensaya: 'pr-dim-organizativa' },
        { term: 'La dimensión Comunitaria', def: '«Encuestamos a las familias para saber cómo se relaciona la escuela con ellas.»', ensaya: 'pr-dim-comunitaria' },
        { term: 'El objetivo general', def: '«Es el propósito mayor que nos trazamos, de la mano con lo que somos y con lo que soñamos ser.»', ensaya: 'pr-objetivo-general' },
        { term: 'El objetivo estratégico', def: '«Lo redactamos como algo ya logrado: los datos estadísticos se han automatizado.»', ensaya: 'pr-objetivo-estrategico' },
        { term: 'La misión', def: '«La armamos respondiendo quiénes somos, qué hacemos y a quiénes queremos beneficiar.»', ensaya: 'pr-mision' },
        { term: 'El manual de organización y funciones', def: '«Aquí leo lo que se espera de mí como subdirector y con quién me comunico.»', ensaya: 'pr-manual-organizacion' },
        { term: 'El reglamento de convivencia', def: '«Aquí están los deberes, los derechos, las prohibiciones, las faltas y las sanciones.»', ensaya: 'pr-reglamento-convivencia' },
        { term: 'El proyecto curricular de centro', def: '«Por grado, escribimos las expectativas de logro y la programación.»', ensaya: 'pr-pcc-preguntas' },
        { term: 'Los proyectos de mejoramiento', def: '«El nuestro se llama Caminemos Juntos y nació de una dificultad que salió a la luz al investigar.»', ensaya: 'pr-mejoramiento' }
      ]
    }
  },

  felicitacion: '🏅 <b>Ya conoce el camino del PEC, paso por paso y página por página.</b> Sabe qué es el PEC con las palabras de la guía, cuáles son los 7 pasos y sus 3 fases, qué se hace en cada uno y qué partes lleva el documento. Lo que es ejemplo de 2008 quedó marcado como ejemplo, y lo que la guía no dice quedó dicho.',

  notaDocente: 'esta ficha acompaña a la misión «Cómo se elabora el PEC, según la Guía metodológica de 2008», de las Misiones del maestro de M.E.T.A.S, y solo la ve el maestro registrado. Todo lo que afirma sale de una sola fuente, leída hoja por hoja en diciembre de 2026: la «Guía metodológica, proceso de elaboración del Proyecto Educativo de Centro (PEC)», Secretaría de Educación, Subsecretaría Técnico Pedagógica, Dirección General de Servicios Pedagógicos, 2008. Las páginas que se citan son las impresas en la guía. Las metas al año 2015 y los cronogramas de 2003 a 2008 son ejemplos de esa guía. No sustituye a la convocatoria oficial ni a una guía más reciente: si dicen otra cosa, valen ellas. Lo que dicen los reglamentos de 2014 sobre el PEC está en la misión D08. El centro y las personas de la práctica son inventados. En la misión, el diagnóstico de 40 preguntas y la evaluación le dicen, tema por tema, qué le falta para llegar al 100 %.'
};
