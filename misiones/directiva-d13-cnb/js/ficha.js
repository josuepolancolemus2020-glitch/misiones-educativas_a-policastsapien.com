/* ============================================================
   M.E.T.A.S · Misión «Currículo Nacional Básico y estructura del
   sistema» (D13) · el bloque de su ficha
   ------------------------------------------------------------
   De aquí sale `fichas/ficha-directiva-d13-cnb.html`. La arma
   `node _dev/arma-ficha.js directiva-d13-cnb`; la ficha no se edita
   a mano. La forma del bloque está en `_privado/PLANTILLA-FICHAS.md`.

   ► ES UNA FICHA DEL MAESTRO (`maestro: true`). La lee un docente que
     se prepara para concursar, no un alumno: lleva el candado
     (`js/solo-docente.js`), le habla de usted, no pide número de lista
     y su última hoja es una pauta para corregirse solo. No va en el
     índice público de fichas: se abre desde Recursos de la misión.

   ► LA PÁGINA DE LA MISIÓN NO CARGA ESTE ARCHIVO. Solo lo lee el armador.

   ► UNA FUENTE Y UN APOYO. «El CNB» es el Currículo Nacional Básico
     completo, «Año 2003» (`_dev/dcnb-pdf/cnb-2003-completo.pdf`, 69
     hojas). No es la Versión Sintetizada (`cnb-sintetizado.pdf`, 15
     páginas), que aquí solo sirve para avisar dónde cambia la
     redacción. El único apoyo de fuera es el artículo 90 de la Ley
     Fundamental de Educación (hoja 15 de su PDF), para el aviso de la
     Ley Orgánica derogada. Cada dato lleva apartado, página impresa y
     hoja del PDF (la hoja es el número impreso más uno), y se miró en
     la imagen de la página. Lo que el CNB no trae no se afirma ni se
     pregunta.

   ► LAS PALABRAS DEL IMPRESO NO SE ARREGLAN. «Vygoysky», «Jackes
     Dellors», «Pre Básica», «y/o modalidades» y «en base a las
     normativas y regulaciones generales» van como están en el papel,
     con su aviso. Quien estudia tiene que reconocer el texto que le
     van a poner delante, no una versión igualada por nosotros.

   ► NO SE DESARROLLAN las teorías del aprendizaje, ni la Constitución,
     ni cómo se elabora el Proyecto Educativo de Centro, ni la
     adecuación para la diversidad: son tema de otras misiones.

   ► LA PRÁCTICA NO ES EL EXAMEN. Cada pregunta de «Póngase a prueba»
     ensaya un dato que el examen pregunta (`ensaya` es la `k` de ese
     dato en `contenido.js`), pero con otra pregunta y con otro
     formato: lo que el examen pide en verdadero o falso aquí se elige
     o se completa, lo que pide en selección aquí se completa, se juzga
     o se une, y los pareados unen la pieza del CNB con lo que diría
     alguien que la está aplicando, no con su texto. Las 40 ensayan,
     una por una, las 40 del banco de las formas 1 a 30. Lo vigila
     `_dev/verifica-ficha-no-copia-examen.js`.

   ► EL CENTRO Y LAS PERSONAS SON INVENTADOS. El Centro de Educación
     Básica Loma de Tiza, la profesora Nidia y el profesor Abel no
     existen: son escenas nuestras para aplicar el CNB. Es el mismo
     centro del laboratorio de la misión.

   ► LA HOJA 8 ES DE TRABAJO: el taller para mirar el centro propio
     con el CNB en la mano, y la tabla donde se anota cada intento
     camino al 100 %. Lleva renglones altos, para letra de mano.
   ============================================================ */
const FICHA = {
  archivo: 'ficha-directiva-d13-cnb',
  maestro: true,
  mision: 'Currículo Nacional Básico y estructura del sistema',
  asignatura: 'Directiva Docente',
  area: 'Concurso de Directiva Docente',
  tema: 'D13. Qué es el Currículo Nacional Básico (CNB), en qué se funda, a dónde apunta (fines, objetivos, principios y políticas), cómo llega hasta el centro (concreción y adecuación) y con qué piezas está armado (niveles, áreas, ejes y estándares), según el CNB completo de 2003. Con un taller para mirar su centro y una práctica de 40 preguntas.',
  qr: 'qr-mision-directiva-d13-cnb.png',

  estilos: `
  /* El apartado, la página impresa y la hoja que respaldan cada dato: se leen, pero no le quitan el sitio al dato */
  .norma { font-size: 9pt; font-weight: 700; color: var(--materia-osc); }
  /* Las palabras del CNB, tal como están impresas */
  .cita { margin: 4px 0; padding: 6px 10px; border-left: 4px solid var(--materia); background: #fff; font-size: 10pt; border-radius: 0 8px 8px 0; }
  /* Listas que se leen de corrido, sin el aire de una lista de objetivos */
  .lista { margin: 3px 0 3px 22px; padding: 0; font-size: 10pt; }
  .lista li { margin: 2px 0; }
  /* Los renglones donde se escribe: altos, para letra de mano */
  .renglones { margin: 4px 0; }
  .renglones div { display: flex; align-items: flex-end; gap: 6px; height: 9mm; font-size: 9.5pt; font-weight: 700; color: var(--gris); }
  .renglones div::after { content: ''; flex: 1; border-bottom: 1.5px solid var(--gris); }
  @media print { .cita { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`,

  objetivos: [
    'Decir <strong>qué es el CNB</strong>, con qué se opera y en qué <strong>nueve fundamentos</strong> se apoya.',
    'Citar sus <strong>cuatro fines, once objetivos, doce principios y seis políticas</strong>.',
    'Explicar cómo <strong>llega hasta su centro</strong>: tres ámbitos y la adecuación curricular.',
    'Reconocer sus <strong>piezas</strong>: niveles, áreas, ejes transversales y estándares.',
    'Citar cada dato con su <strong>apartado, su página impresa y su hoja</strong> del PDF.'
  ],

  hojas: [
    /* ───────── Hoja 1 ───────── */
    [
      { objetivos: true },
      { h2: '📘 1. El documento de esta ficha' },
      { p: 'Esta ficha estudia <strong>un documento</strong>: el «Currículo Nacional Básico» completo. Lo firman «República de Honduras. Secretaría de Educación. Subsecretaría Técnico Pedagógica. Dirección General de Currículo.» y dice «Tegucigalpa, M.D.C. Honduras, C.A.» y «Año 2003». El PDF que guarda la plataforma tiene 69 hojas. <span class="norma">(CNB, portada interior, hoja 2 del PDF)</span>' },
      { caja: 'truco', html: '📄 <b>Una cita completa lleva tres cosas: apartado, página impresa y hoja del PDF.</b> Por ejemplo: CNB, 2.5, pág. 17 impresa, hoja 18 del PDF. En este PDF la hoja es el número impreso más uno. No lo confunda con la <b>Versión Sintetizada</b>: es otro documento, de 15 páginas, que resume este; aquí solo se nombra para avisar dónde dice menos o cambia una palabra.' },
      { h2: '🧱 2. Qué es el CNB y con qué se opera' },
      { html: '<div class="cita">«El Currículo Nacional Básico (CNB) es el <b>instrumento normativo</b> que establece las capacidades, competencias, conceptos, destrezas, habilidades y actitudes que debe lograr todo sujeto del Sistema Educativo Nacional en los niveles, ciclos y/o modalidades que rectora la Secretaría de Educación.» <span class="norma">(CNB, 2.1, pág. 13 impresa, hoja 14 del PDF)</span></div>' },
      { p: '«El CNB se operativiza a través de los siguientes instrumentos:»' },
      { tabla: { cab: ['Instrumento', 'Lo que el CNB dice de él'], k: 'normal', filas: [
        ['a) La matriz fundamental del CNB', '«es la sección que desarrolla la estructura curricular más general de niveles y ciclos».'],
        ['b) Los planes y programas de estudio', '«de cada grado o curso de educación prebásica, básica y media: son los documentos que contienen en mayor detalle las competencias de grado, curso o ciclo por área curricular».']
      ] } },
      { p: '✍️ El CNB completo escribe «ciclos <strong>y/o</strong> modalidades». La Versión Sintetizada escribe «ciclos y modalidades» (apartado 5, pág. 6). Cite cada una como está en su impreso.' }
    ],

    /* ───────── Hoja 2 ───────── */
    [
      { h2: '🧱 3. Los nueve fundamentos curriculares', pegado: true },
      { tabla: { cab: ['Fundamentos', 'Lo que el CNB dice'], k: 'normal', filas: [
        ['a) Legales', '«están determinados por las normativas legales vigentes».'],
        ['b) Filosóficos', '«la realización del ser humano y el desarrollo de sus potencialidades es el fin último de la educación».'],
        ['c) Antropológicos', 'Que la educación «reconozca los elementos de pluriculturalidad y multilingüismo presentes en la nacionalidad e identidad hondureña».'],
        ['d) Psicológicos', '«Se considera, en cada uno de los niveles, las diferentes etapas evolutivas del desarrollo psicológico del ser humano».'],
        ['e) Pedagógicos', '«Se ubica a las y los estudiantes en el centro de los procesos educativos».'],
        ['f) Epistemológicos', '«asume el conocimiento como construido por el sujeto y no solamente transferido por otros».'],
        ['g) Tecnológicos', '«el uso de instrumentos tecnológicos que faciliten la formación adecuada de competencias».'],
        ['h) Sociológicos', '«un currículo en íntima relación con las necesidades sociales para no provocar ruptura entre el mundo real y la escuela».'],
        ['i) Ecológicos', '«Promueve una cultura de equilibrio entre la naturaleza, el desarrollo integral de la persona y el desarrollo de la sociedad».']
      ] } },
      { p: '<span class="norma">(CNB, 2.2, págs. 13 a 15 impresas, hojas 14 a 16 del PDF)</span> El a) empieza en la página impresa 13 y termina en la 14; el b) y el c) están en la 14; el d) empieza en la 14 y termina en la 15; del e) al i), en la 15.' },
      { h2: '⚖️ 4. El fundamento legal, con su aviso' },
      { html: '<div class="cita">«Los fundamentos legales del Currículo Nacional Básico están determinados por las normativas legales vigentes, establecidas en la Constitución de la República, <b>Ley Orgánica de Educación</b>, reglamentos educativos, y otras leyes nacionales e internacionales.» <span class="norma">(CNB, 2.2, inciso a), págs. 13 y 14 impresas, hojas 14 y 15 del PDF)</span></div>' },
      { caja: 'regla', html: '⚠️ <b>Aviso obligatorio.</b> El CNB es de 2003 y llama «vigente» a la Ley Orgánica de Educación. Esa ley fue derogada después: «ARTÍCULO 90.- Quedan derogadas las siguientes Leyes y disposiciones: 1) La Ley Orgánica de Educación contenida en el Decreto No.79 del Congreso Nacional de fecha 14 de Noviembre de 1966 y sus reformas», con excepción de tres capítulos y un artículo que el mismo numeral nombra. <span class="norma">(Ley Fundamental de Educación, art. 90, numeral 1), hoja 15 del PDF)</span> En un examen, diga qué cita el CNB y diga también que esa ley ya no rige.' },
      { h2: '🧠 5. Los cuatro pilares' },
      { html: '<div class="cita">El fundamento pedagógico basa el aprendizaje «en -los cuatro pilares de la educación propuestos por la comisión presidida por Jackes Dellors y plasmados en el documento La educación encierra un tesoro-»: el “saber conocer”, el “saber hacer”, el “saber ser”, y el “saber convivir”. <span class="norma">(CNB, 2.2, inciso e), pág. 15 impresa, hoja 16 del PDF)</span></div>' },
      { caja: 'truco', html: '✍️ <b>Dos nombres como están impresos.</b> El fundamento psicológico habla de «Piaget, Bruner y Vygoysky» y del «concepto de andamiaje de los aprendizajes»: en una cita se copia así; con sus palabras, escriba Vygotsky. El pedagógico escribe «Jackes Dellors», y las referencias bibliográficas, «Delors Jacques. (1996)», en la hoja 68 del PDF, que no lleva número impreso.' }
    ],

    /* ───────── Hoja 3 ───────── */
    [
      { h2: '🎯 6. Los cuatro fines de la educación nacional', pegado: true },
      { html: '<ol class="lista"><li>«Formar de manera integral al hondureño y a la hondureña, para que <b>pueda</b> realizar -por decisión propia- su proyecto de vida y contribuir a la formulación de un proyecto de país, que permita la superación de las condiciones socioeconómicas y culturales, personales, regionales y nacionales.»</li><li>«Contribuir al fortalecimiento de la democracia, al desarrollo sostenible del país y al mejoramiento de la calidad de vida de la población.»</li><li>«Fomentar una <b>cultura</b> de responsabilidad, tolerancia, solidaridad, justicia, libertad y equidad social y de género en torno a la comprensión de la diversidad de la cultura humana, y el respeto por la convivencia pacífica de y entre los pueblos.»</li><li>«Fomentar, enaltecer y conservar los valores de la hondureñidad.»</li></ol>' },
      { p: '<span class="norma">(CNB, 2.3, pág. 16 impresa, hoja 17 del PDF)</span>' },
      { caja: 'truco', html: '✍️ <b>Dos palabras cambian en la Versión Sintetizada.</b> En el primer fin escribe «para que puedan realizar», y en el tercero, «una cultural de responsabilidad» (apartado 2, pág. 4). El CNB completo dice «pueda» y «cultura».' },
      { h2: '📋 7. Los once objetivos del CNB' },
      { html: '<ol class="lista" type="a"><li>«Potenciar la formación integral de la población mediante el desarrollo de un currículo que -considerando conceptos, procedimientos y actitudes impulse la formación en el campo de la ciencia, la tecnología, los valores y el desarrollo humano.»</li><li>«Propiciar la integración y la articulación del Sistema Educativo Nacional.»</li><li>«Estimular la innovación de las prácticas pedagógicas de la escuela y del aula propiciando las acciones que favorezcan la construcción de aprendizajes significativos y relevantes.»</li><li>«Promover la equidad de género en todos los niveles educativos como factor clave del desarrollo humano.»</li><li>«Propiciar la aplicación de estrategias innovadoras para el desarrollo y formación profesional del personal docente de las diferentes modalidades educativas.»</li><li>«Fortalecer y estimular la participación de las y los diferentes actores educativos y miembros de la comunidad en los procesos educativos.»</li><li>«Optimizar la utilización de los recursos institucionales y comunitarios para apoyar el quehacer educativo.»</li><li>«Atender en forma adecuada la equidad social y de género y la eficacia para que la población adquiera un nivel educativo que le garantice, en igualdad de oportunidades, el desarrollo de sus potencialidades y habilidades.»</li><li>«Fortalecer y preservar una cultura de paz que garantice la seguridad ciudadana mediante el fomento al respeto de los derechos humanos y ciudadanos.»</li><li>«Contribuir al desarrollo de un proceso de administración y gestión educativa descentralizada y eficiente.»</li><li>«Promover el desarrollo de estrategias que fortalezcan los mecanismos institucionales de atención a la diversidad cultural.»</li></ol>' },
      { p: '<span class="norma">(CNB, 2.4, pág. 16 impresa, hoja 17 del PDF)</span>' },
      { caja: 'regla', html: '⚠️ <b>Once, no cuatro.</b> La Versión Sintetizada trae solo cuatro objetivos: los tres primeros de esta lista y, como su d., el que aquí es el f) (apartado 8, págs. 8 y 9). Si estudió con el resumen, le faltan siete.' }
    ],

    /* ───────── Hoja 4 ───────── */
    [
      { h2: '🧭 8. Los doce principios', pegado: true },
      { tabla: { cab: ['Principio', 'Lo que el CNB dice'], k: 'normal', filas: [
        ['a) Calidad', '«desarrollo de competencias conceptuales, procedimentales y actitudinales de la persona en formación».'],
        ['b) Equidad', '«en el marco de igualdad de oportunidades conforme a asignaciones diferenciadas». Incluye «transformar las relaciones de género».'],
        ['c) Identidad', '«en la búsqueda de su identidad personal y nacional, fundamentada en la diversidad étnica, sexual y sociocultural».'],
        ['d) Autonomía', '«las comunidades educativas participan en la selección de elementos de la cultura local, regional y nacional para integrarlos en el desarrollo curricular».'],
        ['e) Unidad', '«articula coherentemente los elementos curriculares alrededor de propósitos comunes».'],
        ['f) Participación', '«incorpora a todos los actores y actoras en el proceso de desarrollo curricular».'],
        ['g) Universalidad', '«define las áreas curriculares acorde a los avances científicos y tecnológicos».'],
        ['h) Integralidad', '«Concibe al hondureño y hondureña en formación como un ser holístico».'],
        ['i) Interdisciplinariedad', '«experiencias de aprendizaje, integradas desde la filosofía, la psicología, la pedagogía, la lingüística, la sociología, y otras disciplinas científicas».'],
        ['j) Flexibilidad', '«construye y reconstruye permanentemente las experiencias pedagógicas».'],
        ['k) Relevancia', '«de manera que se facilite la búsqueda de soluciones a problemas reales para contribuir al desarrollo nacional».'],
        ['l) Inclusividad', '«atender con todos los servicios regulares y derechos del Sistema Educativo Nacional sin discriminación alguna, a las poblaciones en situación de vulnerabilidad, de exclusión y con necesidades educativas especiales».']
      ] } },
      { p: '<span class="norma">(CNB, 2.5, págs. 16 y 17 impresas, hojas 17 y 18 del PDF)</span> La Versión Sintetizada nombra los doce, pero solo define cuatro: Calidad, Equidad, Identidad y Participación (apartado 7, págs. 7 y 8).' },
      { h2: '🏛️ 9. Las seis políticas' },
      { tabla: { cab: ['Política', 'Lo que el CNB dice'], k: 'normal', filas: [
        ['2.6.1 Correlación intersectorial', '«Involucra otros servicios del Estado para el fortalecimiento y desarrollo de la educación». Nombra cinco sectores: Salud, Ambiente, Cultura, Educación Superior y Obras públicas.'],
        ['2.6.2 Atención a la diversidad', 'Tres dimensiones: «Educación de jóvenes y adultos/as, educación intercultural bilingüe y educación especial».'],
        ['2.6.3 Equidad de Género', '«Propone el fortalecimiento de un modelo coeducativo». «Persigue eliminar los estereotipos masculinos y femeninos».'],
        ['2.6.4 Reducción de la pobreza', '«el factor educativo es clave para mejorar la calidad de vida de la población».'],
        ['2.6.5 Desarrollo profesional docente', '«un sistema nacional de formación, profesionalización y actualización docente».'],
        ['2.6.6 Altos niveles de desempeño', '«tanto del personal docente como del alumnado».']
      ] } },
      { p: '<span class="norma">(CNB, 2.6, págs. 18 y 19 impresas, hojas 19 y 20 del PDF)</span> Solo la 2.6.6 está en la página impresa 19. La Versión Sintetizada lista cuatro, sin la primera ni la última (apartado 3, págs. 4 y 5).' }
    ],

    /* ───────── Hoja 5 ───────── */
    [
      { h2: '🧑‍🏫 10. El Perfil del y la Docente', pegado: true },
      { p: 'Son nueve rasgos, de la a) a la i), que «el profesorado hondureño debe evidenciar»:' },
      { html: '<ol class="lista" type="a"><li>«Posee autoridad y dominio de su área de conocimiento y la didáctica de la misma.»</li><li>«Posee una gran disponibilidad para la formación continua, y para la actualización de conocimientos, desarrollo de habilidades, destrezas y actitudes.»</li><li>«Posee un espíritu de innovación e investigación, de familiaridad con la tecnología moderna, particularmente con la informática.»</li><li>«Induce al alumnado a experimentar el gusto por aprender y disfrutar del conocimiento.»</li><li>«Ejerce influencia positiva responsable y equitativamente con las y los estudiantes y comunidad educativa mediante la facilitación de los diversos procesos educativos.»</li><li>«Posee un claro sentido ético en el ejercicio profesional y en su vida personal.»</li><li>«Cumple responsablemente con sus deberes y es consciente en el reclamo de sus derechos.»</li><li>«Posee autoestima saludable y un alto grado de profesionalismo, que le permita amar su profesión y ejercer la docencia con dignidad, orgullo y patriotismo.»</li><li>«Tiene una actitud crítica y propositiva ante la realidad económica, política, social y cultural del país.»</li></ol>' },
      { p: '<span class="norma">(CNB, 2.8, pág. 20 impresa, hoja 21 del PDF)</span>' },
      { h2: '🪜 11. Los tres ámbitos de concreción' },
      { tabla: { cab: ['Ámbito', 'Lo que el CNB dice'], k: 'normal', filas: [
        ['2.9.1 Nacional', '«porque aplica los elementos establecidos en el marco general del CNB en base a las normativas y regulaciones generales del Sistema Educativo Nacional».'],
        ['2.9.2 Departamental o regional', '«incorpora el tratamiento de necesidades educativas específicas del departamento (o de la región)».'],
        ['2.9.3 Local e institucional', '«porque se comparte la responsabilidad de la educación con las asociaciones de Desarrollo Educativo Local (ADEL), por medio del Proyecto Educativo de Centro y el Plan Educativo de Aula».']
      ] } },
      { p: 'La concreción «se logra a través de la adecuación curricular». Participan el personal técnico, «el personal docente, el alumnado y la familia». <span class="norma">(CNB, 2.9, pág. 20 impresa, hoja 21 del PDF)</span>' },
      { h2: '🧵 12. La adecuación curricular en su centro' },
      { p: 'En el ámbito local e institucional las estrategias son cinco, en este orden:' },
      { html: '<ol class="lista" type="a"><li>«Análisis de la institución educativa; para ubicarla en el contexto sociocultural.»</li><li>«Análisis del contexto sociocultural a través del diagnóstico socioeconómico y cultural de la comunidad.»</li><li>«Determinación de las necesidades, intereses y expectativas del alumnado y de la comunidad».</li><li>«Análisis de los documentos curriculares oficiales».</li><li>«Tratamiento metodológico de la información obtenida para incorporarla en el nuevo diseño curricular y el planeamiento didáctico.»</li></ol>' },
      { p: '<span class="norma">(CNB, 2.11.2, pág. 21 impresa, hoja 22 del PDF)</span> Y cierra: «las y los docentes son actores claves en el proceso.» <span class="norma">(CNB, 2.11.2, pág. 22 impresa, hoja 23 del PDF)</span>' },
      { p: 'En el ámbito departamental o regional, la primera estrategia es la caracterización socioeducativa, económica y cultural. <span class="norma">(CNB, 2.11.1, pág. 21 impresa, hoja 22 del PDF)</span> La participación de la comunidad va en cinco etapas, desde la «Exploración inicial de la comunidad». <span class="norma">(CNB, 2.11.3, pág. 22 impresa, hoja 23 del PDF)</span>' }
    ],

    /* ───────── Hoja 6 ───────── */
    [
      { h2: '🧩 13. Los cuatro elementos y la obligatoriedad', pegado: true },
      { html: '<div class="cita">«En la estructuración del Currículo Nacional Básico se han considerado cuatro elementos importantes: los niveles educativos, las áreas curriculares, los ejes transversales y los estándares educativos.» «La obligatoriedad del CNB comprende desde el último año del II Ciclo de Educación Pre Básica y los 3 ciclos (9 años) de Educación Básica.» <span class="norma">(CNB, cap. 3, pág. 23 impresa, hoja 24 del PDF)</span></div>' },
      { p: 'El impreso parte la palabra en dos: «Pre Básica». Lo que la Ley Fundamental de Educación dice de cada nivel es tema de la misión D04.' },
      { h2: '🏫 14. Niveles y modalidades, según el CNB completo' },
      { tabla: { cab: ['Nivel', 'Lo que dice', 'Dónde'], k: 'normal', filas: [
        ['Educación Prebásica', 'El texto dice «compuesta por dos Ciclos (0 – 3 años Primer Ciclo y 3 – 6 el Segundo Ciclo)». El rótulo de la tabla imprime «1 a 3 Años de Edad» bajo el I Ciclo.', '3.1, pág. 23 impresa, hoja 24; 3.1.1, pág. 24 impresa, hoja 25'],
        ['Educación Básica', '«se organiza en tres ciclos de tres años cada uno».', '3.1.2, pág. 24 impresa, hoja 25'],
        ['Educación Media', '«Se ofrece en dos modalidades: Bachillerato Científico Humanista y Bachillerato Técnico Profesional». El primero dura dos años y el segundo, tres.', '3.1.3, pág. 25 impresa, hoja 26'],
        ['Bachillerato Técnico Profesional', '«Tiene doble finalidad»: «el acceso al mundo laboral» y «continuar estudios en el nivel de Educación Superior».', '6.6, pág. 48 impresa, hoja 49']
      ] } },
      { caja: 'truco', html: '✍️ <b>Dos cifras para un mismo ciclo:</b> «0 – 3» en el texto y «1 a 3» en el rótulo de la tabla. El CNB no dice cuál es la errata: cite las dos. Y cuenta «cuatro niveles», con la Educación Superior.' },
      { h2: '📚 15. Las áreas de Educación Básica' },
      { p: '«Las áreas curriculares son un campo más amplio que la asignatura.» <span class="norma">(CNB, 3.2, pág. 26 impresa, hoja 27 del PDF)</span> El esquema las muestra por ciclo:' },
      { tabla: { cab: ['I Ciclo', 'II Ciclo', 'III Ciclo'], k: false, filas: [
        ['Comunicación (Lengua Materna, Español, Educación Artística)', 'Comunicación (Lengua Materna, Español, Idioma Extranjero, Educación Artística)', 'Comunicación (Lengua Materna, Español, Idioma Extranjero, Educación Artística)'],
        ['Matemática (Informática)', 'Matemática (Informática)', 'Matemática (Informática)'],
        ['Ciencias Sociales. Debajo, en cursiva: Formación Ética y Ciudadana', 'Ciencias Sociales. Debajo, en cursiva: Formación Ética y Ciudadana', 'Ciencias Sociales. Debajo, en cursiva: Formación Ética y Ciudadana'],
        ['Ciencias Naturales (Tecnología)', 'Ciencias Naturales (Tecnología)', 'Ciencias Naturales'],
        ['Educación Física', 'Educación Física', 'Educación Física'],
        ['&nbsp;', '&nbsp;', 'Tecnología, en recuadro aparte. Educación Técnica, en línea punteada']
      ] } },
      { p: '<span class="norma">(CNB, 5.1, pág. 34 impresa, hoja 35 del PDF)</span> El esquema no explica por qué Educación Técnica va en línea punteada.' }
    ],

    /* ───────── Hoja 7 ───────── */
    [
      { h2: '🧶 16. Los ejes transversales', pegado: true },
      { html: '<div class="cita">«Los ejes transversales representan los elementos actitudinales que orientan los aprendizajes; <b>no son áreas curriculares propiamente dichas</b>.» «El abordaje de los ejes transversales en cada una de las áreas curriculares se concretiza en el nivel más desconcentrado, es decir, en el aula, en el momento del aprendizaje». <span class="norma">(CNB, 3.3, pág. 26 impresa, hoja 27 del PDF)</span></div>' },
      { tabla: { cab: ['Eje', 'Lo que el CNB dice'], k: 'normal', filas: [
        ['3.3.1 Identidad', '«Engloba la identidad personal y familiar, tanto como la identidad nacional».'],
        ['3.3.2 Trabajo', '«eliminando la separación artificial entre el trabajo manual e intelectual, entre la teoría y la práctica».'],
        ['3.3.3 Democracia participativa', '«Entendida como cultura, como expresión de la vida cotidiana, como espacio para vivir y aprender juntos».']
      ] } },
      { p: 'Identidad y Trabajo están en la página impresa 26, hoja 27; Democracia participativa, en la 27, hoja 28. 🪑 <strong>Desde la dirección:</strong> un eje no es un área; se pide en la planificación de cada área y se mira en el aula.' },
      { h2: '📏 17. Los estándares educativos, para dirigir' },
      { html: '<div class="cita">«En educación los estándares son declaraciones claras, exigentes y consistentes sobre lo que se espera que aprendan las y los alumnos de un sistema educativo. Un estándar es tanto una meta como una medida de progreso hacia esa meta.» <span class="norma">(CNB, 3.4, pág. 27 impresa, hoja 28 del PDF)</span></div>' },
      { p: 'El CNB enumera <strong>catorce utilidades</strong>, de la a. a la n. Dos que le hablan a quien dirige: «j. Orientan la planificación unificada de las y los docentes.» y «n. Propician prácticas de rendición de cuentas». <span class="norma">(CNB, 3.4.1, pág. 28 impresa, hoja 29 del PDF)</span>' },
      { p: '«Las instituciones pueden usar los estándares para guiar su visión, para determinar metas de trabajo anuales y para evaluar el impacto de su labor y la de sus alumnos y alumnas en la comunidad.» <span class="norma">(CNB, 3.4.2, pág. 28 impresa, hoja 29 del PDF)</span>' },
      { h2: '👥 18. Quién hace qué en la ejecución curricular' },
      { tabla: { cab: ['Quién', 'Qué le toca, con las palabras del CNB'], k: 'normal', filas: [
        ['El nivel central', 'El de la Secretaría de Educación «es el responsable de establecer la normativa y orientación nacional».'],
        ['La Dirección Departamental', '«adecuará la normativa nacional y dirigirá su aplicación en su departamento».'],
        ['La Dirección Distrital', '«capacitará, operará la información y orientará la supervisión de la gestión curricular».'],
        ['El Centro Educativo', '«pone en práctica los lineamientos nacionales, departamentales y distritales».'],
        ['La Dirección del centro', 'Tiene «la responsabilidad directa de la gestión educativa, del liderazgo académico y del cumplimiento escolar».'],
        ['El equipo directivo y docente', 'Le toca «estructurar, desarrollar, gestionar, monitorear y controlar los diversos componentes del PEC».']
      ] } },
      { p: '<span class="norma">(CNB, cap. 9, pág. 63 impresa, hoja 64 del PDF)</span> El CNB no escribe «el director»: escribe «La Dirección del centro educativo».' }
    ],

    /* ───────── Hoja 8: el trabajo de quien estudia ───────── */
    [
      { h2: '🗂️ 19. Taller: mire su centro con el CNB en la mano', pegado: true },
      { p: 'Escriba lo que encuentra hoy en el centro donde trabaja. Es su punto de partida, no un informe. No escriba nombres de colegas ni de alumnos.' },
      { html: `<div class="renglones"><div>Los dos instrumentos del CNB que hay en mi centro, y dónde se guardan (2.1):</div><div>Qué de la cultura local entra hoy a las clases, y quién ayudó a escogerlo (2.5, inciso d):</div><div>El último diagnóstico de la comunidad: cuándo se hizo y quién participó (2.11.2):</div><div>Cómo aparecen los ejes transversales en la planificación de mi equipo (3.3):</div><div>Para qué usa hoy mi centro los estándares: visión, metas anuales o impacto (3.4.2):</div><div>Un rasgo del Perfil del y la Docente que quiero conversar con mi equipo (2.8):</div><div>&nbsp;</div></div>` },
      { h2: '📝 20. De memoria' },
      { p: 'Sin mirar las hojas 2 a 5, escriba lo que se pide. Después compare.' },
      { html: `<div class="renglones"><div>Los nueve fundamentos, en su orden:</div><div>&nbsp;</div><div>El primer verbo de cada uno de los cuatro fines:</div><div>Los tres ámbitos de concreción:</div><div>Los tres ejes transversales:</div></div>` },
      { h2: '⏳ 21. Fuentes pendientes' },
      { p: 'Esto no está entre las fuentes de la plataforma, y por eso esta ficha no lo afirma: <strong>con qué acuerdo se aprobó</strong> el CNB de 2003; si existe un <strong>CNB posterior</strong> a la Ley Fundamental de Educación; lo que dice el <strong>capítulo de la Constitución</strong> que el CNB cita (es tema de otra misión); si los <strong>documentos de Educación Media</strong> más recientes siguen la organización de 2003; y el <strong>temario y la convocatoria</strong> del concurso de 2027. Si la convocatoria le entrega un texto más reciente, créale a ese documento.' },
      { h2: '📈 22. Mi camino al 100 %' },
      { p: 'La meta no es pasar: es que no le falte nada. Anote aquí cada intento y lo que le quedó pendiente.' },
      { tabla: { cab: ['Intento', 'Diagnóstico (de 40)', 'Esta práctica (de 40)', 'Evaluación de la misión (%)', 'El tema que me falta'], k: false, filas: [
        ['1', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['2', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['3', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;']
      ] } }
    ],

    /* ───────── Hoja 9: la práctica ───────── */
    [
      { h2: '✍️ 23. Póngase a prueba', pegado: true },
      { p: 'El centro «Loma de Tiza», la profesora Nidia y el profesor Abel son inventados.' },
      { practica: 'completar' },
      { practica: 'vf', hasta: 6 }
    ],

    /* ───────── Hoja 10 ───────── */
    [
      { practica: 'vf', desde: 7 },
      { practica: 'seleccion', hasta: 7 }
    ],

    /* ───────── Hoja 11 ───────── */
    [
      { practica: 'seleccion', desde: 8 },
      { practica: 'pareados' },
      { felicitacion: true }
    ]
  ],

  practica: {
    completar: [
      { q: 'El fundamento psicológico parte de un concepto con nombre de obra de construcción: el ___ de los aprendizajes.', a: 'andamiaje', ensaya: 'tf-andamiaje' },
      { q: 'Quien estudió los objetivos solo con la Versión Sintetizada conoce cuatro. Para tener todos los del CNB completo le faltan ___.', a: 'siete', ensaya: 'tf-sintetizada-menos-objetivos' },
      { q: 'En la adecuación curricular participan el personal técnico, el personal docente, el alumnado y la ___.', a: 'familia', ensaya: 'tf-participan-alumnado-y-familia' },
      { q: 'En el esquema de las áreas, el Idioma Extranjero entra a Comunicación en el ___ Ciclo.', a: 'II', ensaya: 'tf-idioma-extranjero' },
      { q: 'De los dos instrumentos con que se operativiza el CNB, el primero se llama la ___ fundamental del CNB.', a: 'matriz', ensaya: 'mc-matriz-fundamental' },
      { q: 'Una joven entra al Bachillerato Científico Humanista. Según el CNB completo, lo termina en ___ años.', a: 'dos', ensaya: 'mc-bch-dos' },
      { q: 'En Loma de Tiza hay familias que en casa hablan otra lengua. El fundamento que pide reconocer el multilingüismo es el ___.', a: 'antropológico', ensaya: 'pr-antropologicos' },
      { q: 'El último de los nueve fundamentos, el que busca el equilibrio con la naturaleza, es el ___.', a: 'ecológico', ensaya: 'pr-ecologicos' },
      { q: 'Reparar el techo de una escuela cabe en uno de los sectores que nombra la política 2.6.1: Obras ___.', a: 'públicas', ensaya: 'pr-obras-publicas' },
      { q: 'El fundamento legal del CNB completo cita una ley de educación que ya fue derogada: la Ley ___ de Educación.', a: 'Orgánica', ensaya: 'tf-legal-no-cita-lfe' }
    ],
    vf: [
      { q: 'Los cuatro pilares de la educación están en el fundamento pedagógico, no en el psicológico.', a: true, ensaya: 'mc-pilares-donde' },
      { q: 'La portada interior del CNB completo dice «Año 2011».', a: false, ensaya: 'cp-ano-portada' },
      { q: 'La política de correlación intersectorial nombra cinco sectores, y dos de ellos son Salud y Ambiente.', a: true, ensaya: 'mc-correlacion' },
      { q: 'Según el CNB, los ejes transversales son áreas curriculares propiamente dichas.', a: false, ensaya: 'mc-ejes-actitudinales' },
      { q: 'En el ámbito local e institucional, el análisis de la institución educativa va antes que el diagnóstico de la comunidad.', a: true, ensaya: 'mc-primer-paso-local' },
      { q: 'En la Versión Sintetizada, el principio de Relevancia trae su definición.', a: false, ensaya: 'tf-sintetizada-define-pocos' },
      { q: 'Si alguien dice que el CNB es «solo una sugerencia», el apartado 2.1 lo contradice: lo llama instrumento normativo.', a: true, ensaya: 'cp-normativo' },
      { q: 'Según el principio de Flexibilidad, las experiencias pedagógicas se fijan una vez y ya no se reconstruyen.', a: false, ensaya: 'pr-flexibilidad' },
      { q: 'Para el fundamento epistemológico, el sujeto construye el conocimiento; no solo lo recibe de otros.', a: true, ensaya: 'pr-epistemologicos' },
      { q: 'El Perfil del y la Docente pide sentido ético en el ejercicio profesional, pero no dice nada de la vida personal.', a: false, ensaya: 'pr-sentido-etico' }
    ],
    seleccion: [
      { q: 'La profesora Nidia copió la definición del currículo de la Versión Sintetizada: «ciclos y modalidades». ¿Qué le falta para que sea la del CNB completo?', o: ['la palabra «grados»', 'una coma después de «ciclos»', 'las comillas', 'la barra y la «o»: «y/o»'], a: 3, ensaya: 'tf-y-o-modalidades' },
      { q: '¿Cómo escribe el verbo el primer fin de la educación nacional en el CNB completo?', o: ['«para que puedan realizar»', '«para que pueda realizar»', '«para que podamos realizar»', '«para que pudieran realizar»'], a: 1, ensaya: 'tf-pueda' },
      { q: 'El profesor Abel dice que la adecuación curricular se hace en una oficina y que a él solo le toca dar clases. ¿Qué dice el cierre del 2.11.2 de las y los docentes?', o: ['que son actores claves en el proceso', 'que solo reciben el resultado', 'que participan si sobra tiempo', 'que la firman al final'], a: 0, ensaya: 'tf-docentes-claves' },
      { q: 'Un padre pregunta si la frase de la obligatoriedad del CNB completo alcanza al bachillerato de su hija. ¿Hasta dónde llega esa frase?', o: ['hasta la Educación Superior', 'hasta el último año de la Educación Media', 'solo hasta el II Ciclo de Educación Básica', 'hasta los tres ciclos de Educación Básica'], a: 3, ensaya: 'tf-obligatoriedad-sin-media' },
      { q: '¿Cuál de estos no es uno de los cuatro pilares que nombra el CNB?', o: ['el “saber conocer”', 'el “saber convivir”', 'el “saber tener”', 'el “saber ser”'], a: 2, ensaya: 'cp-convivir' },
      { q: '¿Con qué tres verbos empieza el último de los fines de la educación nacional?', o: ['fomentar, enaltecer y conservar', 'formar, contribuir y fortalecer', 'promover, propiciar y estimular', 'conocer, hacer y convivir'], a: 0, ensaya: 'cp-hondurenidad' },
      { q: '¿Con qué letra termina la lista de principios del CNB completo?', o: ['con la i)', 'con la k)', 'con la l)', 'con la n)'], a: 2, ensaya: 'cp-doce-principios' },
      { q: 'Un docente le pide una hora en el horario para «dar los ejes transversales». ¿Dónde dice el CNB que se concretiza su abordaje?', o: ['en una asignatura propia', 'en los actos cívicos', 'en la Dirección Distrital', 'en el aula, en el momento del aprendizaje'], a: 3, ensaya: 'cp-ejes-en-el-aula' },
      { q: 'Llega a matricularse un adulto que nunca fue a la escuela. ¿Qué principio pide atenderlo con todos los servicios regulares, sin discriminación alguna?', o: ['Inclusividad', 'Unidad', 'Universalidad', 'Integralidad'], a: 0, ensaya: 'pr-inclusividad' },
      { q: '¿En qué ámbito la primera estrategia de adecuación es la caracterización socioeducativa, económica y cultural?', o: ['en el nacional', 'en el departamental o regional', 'en el local e institucional', 'en ninguno: el CNB no la nombra'], a: 1, ensaya: 'pr-caracterizacion' }
    ],
    pareados: {
      intro: '<p>Una cada pieza con lo que diría alguien que la está aplicando o leyendo. Las frases son nuestras, no del CNB.</p>',
      columnaA: 'Columna A · La pieza',
      columnaB: 'Columna B · Lo que alguien dice',
      anchoA: '40%',
      pares: [
        { term: 'Numeral 1) del artículo 90', def: '«La ley que el CNB llama vigente ya no rige: aquí está su derogación.»', ensaya: 'mc-articulo-90' },
        { term: 'Principio de Autonomía', def: '«Las familias de la aldea ayudaron a escoger qué de nuestra cultura local entra a las clases.»', ensaya: 'mc-autonomia' },
        { term: 'Nivel central de la Secretaría de Educación', def: '«La normativa y la orientación para todo el país salen de aquí.»', ensaya: 'mc-nivel-central' },
        { term: 'Estándares educativos', def: '«Con ellos fijamos lo que el centro quiere lograr este año y medimos si avanzamos.»', ensaya: 'mc-metas-anuales' },
        { term: 'Equidad de Género', def: '«Revisamos los carteles para quitar los estereotipos de lo que hacen ellos y lo que hacen ellas.»', ensaya: 'cp-coeducativo' },
        { term: 'Concreción del CNB', def: '«Baja por tres escalones, y el de mi centro es el último.»', ensaya: 'cp-tres-ambitos' },
        { term: 'Dirección del centro educativo', def: '«De la gestión, del liderazgo académico y de que aquí se cumpla respondo yo, de manera directa.»', ensaya: 'cp-liderazgo-academico' },
        { term: 'Capítulo 3 del CNB', def: '«Niveles, áreas, ejes y estándares: con esas cuatro piezas está armado.»', ensaya: 'cp-cuatro-elementos' },
        { term: 'Eje Trabajo', def: '«En el huerto escolar se piensa y se hace: no separamos la teoría de la práctica.»', ensaya: 'pr-eje-trabajo' },
        { term: 'Eje Democracia participativa', def: '«En la asamblea aprendemos a vivir juntos y a respetar los derechos de las niñas y los niños.»', ensaya: 'pr-eje-democracia' }
      ]
    }
  },

  felicitacion: '🏅 <b>Ya conoce el CNB completo con las palabras del impreso.</b> Sabe qué es, en qué se funda, a dónde apunta, cómo llega hasta su centro y con qué piezas está armado.',

  notaDocente: 'esta ficha acompaña a la misión «Currículo Nacional Básico y estructura del sistema», de las Misiones del maestro de M.E.T.A.S, y solo la ve el maestro registrado. Todo lo que afirma sale de un documento, leído página por página en diciembre de 2026: el Currículo Nacional Básico (CNB) completo, de la Secretaría de Educación, que en su portada interior dice «Año 2003». Cada cita lleva el apartado, la página impresa y la hoja del PDF que guarda la plataforma; en ese PDF la hoja es el número impreso más uno. No es la Versión Sintetizada, que aquí solo se nombra para avisar dónde cambia la redacción. El único apoyo de fuera es el artículo 90 de la Ley Fundamental de Educación, para el aviso de que la Ley Orgánica de Educación que el CNB cita fue derogada. Las palabras del impreso se copiaron como están («Vygoysky», «Jackes Dellors», «Pre Básica», «y/o»). Esta ficha no dice con qué acuerdo se aprobó el CNB, ni si hay uno posterior, ni desarrolla las teorías del aprendizaje, la Constitución o el Proyecto Educativo de Centro, que tienen su propia misión. No sustituye a la convocatoria oficial del concurso. El centro y las personas de la práctica son inventados.'
};
