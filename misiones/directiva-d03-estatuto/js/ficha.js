/* ============================================================
   M.E.T.A.S · Misión «El Estatuto del Docente visto desde la
   dirección» (D03) · el bloque de su ficha
   ------------------------------------------------------------
   De aquí sale `fichas/ficha-directiva-d03-estatuto.html`. La arma
   `node _dev/arma-ficha.js directiva-d03-estatuto`; la ficha no se
   edita a mano. La forma del bloque está en
   `_privado/PLANTILLA-FICHAS.md`.

   ► ES UNA FICHA DEL MAESTRO (`maestro: true`). La lee un docente que
     se prepara para concursar, no un alumno: lleva el candado
     (`js/solo-docente.js`), le habla de usted, no pide número de lista
     y su última hoja es una pauta para corregirse solo. No va en el
     índice público de fichas: se abre desde Recursos de la misión.

   ► LA PÁGINA DE LA MISIÓN NO CARGA ESTE ARCHIVO. Solo lo lee el armador.

   ► DOS FUENTES, Y SIEMPRE SE DICE CUÁL. «La Ley» es el Estatuto del
     Docente Hondureño, Decreto No 136-97
     (`_dev/leyes/estatuto-docente-decreto-136-97.pdf`). «El Reglamento»
     es su Reglamento General, Acuerdo Ejecutivo No. 0760-SE-99
     (`_dev/leyes/reglamento-estatuto-docente-acuerdo-0760-se-99.pdf`).
     Cada dato lleva su texto, su artículo y la hoja del PDF. Lo que
     ninguno de los dos trae no se afirma ni se pregunta: va en la
     sección 27.

   ► LAS PALABRAS DEL IMPRESO NO SE ARREGLAN. «Estar escrito en el
     Escalafón», «Suspender las valores», «antes de (1) año», «medida
     diciplinaria», «1. Leyes;», «o través de» y el artículo 138 entero
     van como están en el papel. Quien estudia tiene que reconocer el
     texto que le van a poner delante, no una versión corregida por
     nosotros. La sección 28 las reúne.

   ► LOS DOS «ARTÍCULO 141» NO SE JUNTAN. El Reglamento imprime dos
     artículos con ese número. El segundo se corta después del traslado
     y no imprime la destitución: esa sanción está en la Ley, artículo
     38. Ninguna frase de la ficha puede decir otra cosa.

   ► DONDE LA LEY Y EL REGLAMENTO NO COINCIDEN, VAN LOS DOS. La permuta
     temporal (Ley, art. 27, contra Reglamento, art. 106), quién aplica
     la sanción (Ley, art. 39, contra Reglamento, arts. 142 y 143) y la
     prescripción (Ley, art. 41, contra Reglamento, art. 159). La ficha
     no dice cuál prevalece: no está en las fuentes.

   ► NO SE LE INVENTAN FUNCIONES AL DIRECTOR DEL CENTRO. Los artículos
     de permisos, movimientos y sanciones escriben «autoridad inmediata
     superior», «jefe inmediato superior», «Director Distrital» y
     «Director Departamental». La ficha usa esas palabras. Cuando una
     escena pone a quien dirige a aplicar una regla, es una aplicación
     y se dice.

   ► LA PRÁCTICA NO ES EL EXAMEN. Cada pregunta de «Póngase a prueba»
     ensaya un dato que el examen pregunta (`ensaya` es la `k` de ese
     dato en `contenido.js`), pero con otra pregunta:
       · el completar parte de una escena, no de la frase del artículo;
       · el verdadero o falso vuelto del revés;
       · la selección cambia el caso o pregunta el camino contrario;
       · pareados de aplicar: el término se une con lo que diría alguien
         en esa situación, no con su definición.
     Las 40 ensayan, una por una, las 40 del banco de las formas 1 a 30.
     Lo vigila `_dev/verifica-ficha-no-copia-examen.js`.

   ► EL CENTRO Y LAS PERSONAS SON INVENTADOS. El Centro de Educación
     Básica Cerro Azul, la profesora Marta y el profesor Óscar no
     existen: son escenas nuestras para aplicar los dos textos. Es el
     mismo centro del laboratorio de la misión.

   ► LA HOJA 11 ES DE TRABAJO: el taller para mirar el centro propio
     con los dos textos en la mano, y la tabla donde se anota cada
     intento camino al 100 %. Lleva renglones altos, para letra de mano.
   ============================================================ */
const FICHA = {
  archivo: 'ficha-directiva-d03-estatuto',
  maestro: true,
  mision: 'El Estatuto del Docente visto desde la dirección',
  asignatura: 'Directiva Docente',
  area: 'Concurso de Directiva Docente',
  tema: 'D03. Lo que dicen el Estatuto del Docente Hondureño (la Ley) y su Reglamento General sobre el ingreso a la carrera, la Directiva Docente del centro, las prohibiciones, las licencias y los permisos, los ascensos, las permutas y los traslados, la evaluación del personal y las faltas con sus sanciones. Con un taller para aplicarlo en su centro',
  qr: 'qr-mision-directiva-d03-estatuto.png',

  estilos: `
  /* Dos textos, uno al lado del otro */
  .dos { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; text-align: left; }
  .dos > div { border-radius: 8px; padding: 6px 10px; font-size: 10pt; border: 1.5px solid var(--linea); background: #fff; }
  .dos b { display: block; font-size: 10pt; margin-bottom: 2px; color: var(--materia-osc); }
  /* El artículo y la página que respaldan cada dato: se leen, pero no le quitan el sitio al dato */
  .norma { font-size: 9pt; font-weight: 700; color: var(--materia-osc); }
  /* Las palabras de la Ley o del Reglamento, tal como están impresas */
  .cita { margin: 4px 0; padding: 6px 10px; border-left: 4px solid var(--materia); background: #fff; font-size: 10pt; border-radius: 0 8px 8px 0; }
  /* Listas que se leen de corrido, sin el aire de una lista de objetivos */
  .lista { margin: 3px 0 3px 18px; padding: 0; font-size: 10.5pt; }
  .lista li { margin: 1px 0; }
  /* Los renglones donde se escribe: altos, para letra de mano */
  .renglones { margin: 4px 0; }
  .renglones div { display: flex; align-items: flex-end; gap: 6px; height: 9mm; font-size: 9.5pt; font-weight: 700; color: var(--gris); }
  .renglones div::after { content: ''; flex: 1; border-bottom: 1.5px solid var(--gris); }
  @media print { .dos > div, .cita { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`,

  objetivos: [
    'Decir de <strong>cuál de los dos textos</strong> es cada dato: de la Ley o del Reglamento, con su artículo y su página.',
    'Nombrar a la <strong>Directiva Docente del centro</strong> sin confundirla con la Departamental ni con la Central.',
    'Aplicar la <strong>tabla de permisos</strong>, con su tope de 30 días y con las palabras del texto sobre quién los califica.',
    'Distinguir <strong>ascenso, permuta y traslado</strong>, y las dos partes de la evaluación del personal.',
    'Ubicar cada <strong>falta y cada sanción</strong> en su texto, sin atribuir al Reglamento lo que solo imprime la Ley.'
  ],

  hojas: [
    /* ───────── Hoja 1 ───────── */
    [
      { objetivos: true },
      { h2: '📜 1. Las dos fuentes: la Ley y su Reglamento' },
      { html: `<div class="dos">
        <div><b>📘 La Ley</b>Estatuto del Docente Hondureño. Poder Legislativo, Decreto No 136-97. Dado en el Congreso Nacional a los once días del mes de septiembre de 1997; el «Ejecútese» es del 29 de septiembre de 1997. <span class="norma">(Ley, encabezado, pág. 1; Ley, firmas, pág. 36)</span></div>
        <div><b>📗 El Reglamento</b>Reglamento General del Estatuto del Docente Hondureño. Acuerdo Ejecutivo No. 0760-SE-99, del 11 de noviembre de 1999. Publicado en La Gaceta No. 29,026 del sábado 20 de noviembre de 1999. <span class="norma">(Reglamento, encabezado, pág. 1)</span></div>
      </div>` },
      { p: 'El Reglamento desarrolla la Ley. En varios lugares <strong>no dicen lo mismo</strong>; entre ellos, la permuta temporal, las sanciones de las faltas muy graves, quién aplica la sanción y el plazo de la prescripción. Esta ficha le da las dos redacciones y no escoge una. Las páginas que citamos son las hojas de los dos PDF que guarda la plataforma, no las de La Gaceta. Esta ficha no dice si los dos textos tuvieron reformas después: confírmelo con la convocatoria del concurso.' },
      { h2: '🚪 2. Ingreso a la carrera docente' },
      { p: 'La Ley pide cinco requisitos, numerados así <span class="norma">(Ley, art. 7, págs. 3 y 4)</span>:' },
      { html: '<div class="cita">1. «Ser hondureño por nacimiento;» 2. «Estar en el goce de los derechos civiles;» 3. «Acreditar la identidad y los requisitos para ocupar el puesto conforme al presente Estatuto y sus instrumentos operativos;» 4. «Estar afiliado a un colegio magisterial y solvente; y,» 5. «<b>Estar escrito en el Escalafón de la carrera docente.</b>»</div>' },
      { caja: 'truco', html: '✍️ <b>Dice «escrito», no «inscrito».</b> Así está impreso el numeral 5 y así lo copiamos. Si le preguntan la palabra exacta del texto, es «escrito».' },
      { p: 'El artículo 8 abre la puerta a quienes no son hondureños: los docentes centroamericanos y de otra nacionalidad pueden ingresar «siempre que en su país de origen exista <strong>reciprocidad</strong> con los docentes hondureños» <span class="norma">(Ley, art. 8, pág. 4)</span>.' }
    ],

    /* ───────── Hoja 2 ───────── */
    [
      { h2: '🧮 3. Las cinco funciones y el concurso', pegado: true },
      { p: 'El reclutamiento, la selección y el nombramiento se hacen para cinco funciones: <strong>1) Docente en servicio estricto; 2) Directiva-Docente; 3) Técnica-Docente; 4) Directiva Departamental; 5) Directiva Central</strong> <span class="norma">(Ley, art. 16, pág. 11)</span>.' },
      { tabla: { cab: ['Qué', 'Lo que dice la Ley', 'Dónde'], k: 'normal', filas: [
        ['Qué incluye el concurso', 'Al menos: calificación de créditos para el puesto, prueba de conocimientos y aptitudes profesionales, prueba «psicosométrica» (así está impreso) y calificación de méritos profesionales.', 'Ley, art. 17, pág. 11'],
        ['Concursos generales', '«Se efectuarán cada año.»', 'Ley, art. 18, pág. 11'],
        ['Concursos para puestos específicos', 'Se efectúan al existir la vacante o la creación del puesto.', 'Ley, art. 18, pág. 11'],
        ['La lista', 'La propiedad se establece «exclusivamente por orden descendente de los puntajes».', 'Ley, art. 19, pág. 11'],
        ['Validez', '«El concurso general tendrá validez por un período no mayor de un (1) año.»', 'Ley, art. 19, pág. 11']
      ] } },
      { h2: '🪑 4. La propiedad del puesto y el nombramiento' },
      { html: '<div class="cita">«El docente que hubiere ingresado legalmente a un puesto y lo ocupare por un término de <b>seis (6) meses consecutivos como mínimo</b>, tendrá derecho a ocupar en propiedad un puesto de igual nivel, sin cumplir nuevamente los requisitos de selección.» <span class="norma">(Ley, art. 20, pág. 12)</span></div>' },
      { tabla: { cab: ['Qué', 'Lo que dice la Ley', 'Dónde'], k: 'normal', filas: [
        ['Nombramientos nulos', 'Son nulos los que se efectúen al margen de lo establecido en el Estatuto, su Reglamento y el Manual correspondiente.', 'Ley, art. 22, pág. 12'],
        ['Quién designa', 'Las Juntas de Selección identifican y designan al docente que ocupará cada posición vacante.', 'Ley, art. 22, pág. 12'],
        ['Vigencia', 'El nombramiento para docente en servicio estricto, Directiva-Docente y Técnica-Docente «tendrá vigencia permanente».', 'Ley, art. 23, pág. 12'],
        ['El proyecto de mejoras', 'Quien es seleccionado para un puesto de Directiva Docente «deberá formular un proyecto de mejoras de calidad de los servicios en el marco de sus funciones legales».', 'Ley, art. 23, pág. 12'],
        ['Quién nombra', 'La Dirección Departamental de Educación o la subgerencia de Recursos Humanos Docentes, según el caso.', 'Ley, art. 24, pág. 12']
      ] } }
    ],

    /* ───────── Hoja 3 ───────── */
    [
      { h2: '🏫 5. Quién es la Directiva Docente del centro', pegado: true },
      { html: '<div class="cita">«ARTÍCULO 63: La Directiva Docente en un Centro Educativo está constituida por: <b>4. Director 5. Sub-Director 6. Secretario</b>» <span class="norma">(Reglamento, art. 63, págs. 16 y 17)</span></div>' },
      { p: 'La numeración va del 4 al 6, a continuación del 1 al 3 del artículo 62, y no la cambiamos: así está impresa. El artículo añade que en los centros del nivel primario de primera clase «podrá asignarse un Secretario de entre el personal docente laborante en el mismo, de acuerdo a la disponibilidad del centro y a la disponibilidad presupuestaria del momento».' },
      { tabla: { cab: ['Función', 'Quiénes, según el Reglamento', 'Dónde'], k: 'normal', filas: [
        ['Docente en servicio estricto', 'El que sirve clase frente al alumno.', 'Reglamento, art. 62, pág. 16'],
        ['Directiva Docente en un centro educativo', 'Director, Sub-Director y Secretario.', 'Reglamento, art. 63, págs. 16 y 17'],
        ['Técnica Docente', 'Coordinadores, Jefaturas y Asistentes.', 'Reglamento, art. 64, pág. 17'],
        ['Directiva Departamental', 'Director Departamental, Directores Distritales y las demás que se creen para ejercer funciones estrictamente docentes.', 'Reglamento, art. 65, pág. 17']
      ] } },
      { caja: 'regla', html: '🧭 <b>No las confunda.</b> La Directiva Docente es la del centro. La Directiva Departamental y la Directiva Central son otras. Cuando un artículo escribe «Director Distrital» o «Director Departamental», no habla de quien dirige un centro.' },
      { h2: '🚫 6. Lo que la Ley prohíbe a las autoridades' },
      { p: '«Se prohíbe a las autoridades de las instituciones educativas, <strong>oficiales, semioficiales y privadas</strong>:» <span class="norma">(Ley, art. 11, págs. 6 y 7)</span>' },
      { tabla: { cab: ['N.º', 'Lo que prohíbe'], k: false, filas: [
        ['1', 'Exigir al docente trabajos que pongan en riesgo su integridad física y psíquica, su salud, su vida o la de sus alumnos.'],
        ['2', 'Inducir al docente a la comisión de irregularidades en los exámenes, calificaciones y libros de registro del centro educativo.'],
        ['3', 'Exigir o aceptar dinero u otro tipo de compensación del docente como gratificación para que tenga privilegios.'],
        ['4', 'Imponer al docente sanciones o penas que no estén tipificadas en la ley.'],
        ['5', 'Imponer a los docentes actividades de recaudación de fondos, sin la aprobación de la respectiva sociedad de padres de familia.'],
        ['6', 'Deducir o retener suma alguna del salario del docente sin su autorización, mandamiento judicial o ley que lo autorice, a excepción de las obligaciones contraídas con la organización magisterial a que pertenezca.'],
        ['7', 'Ejercer coacción sobre las convicciones políticas o religiosas de los docentes a su servicio.'],
        ['8', 'Emplear en puestos docentes a personas que no reúnan los requisitos que establece la Ley, salvo en casos autorizados y reglamentados.'],
        ['9', 'Incumplir las disposiciones generales y específicas emanadas de las autoridades educativas.'],
        ['10', 'Otras que establezca el Reglamento de esta Ley.']
      ] } }
    ],

    /* ───────── Hoja 4 ───────── */
    [
      { h2: '⛔ 7. Lo que el Reglamento añade a esas prohibiciones', pegado: true },
      { p: 'El Reglamento prohíbe a las mismas autoridades, «además de las contenidas en el artículo 11 de la Ley», diecisiete cosas más. Estas son las que más tocan el día a día de quien dirige <span class="norma">(Reglamento, art. 23, págs. 9 y 10)</span>:' },
      { tabla: { cab: ['N.º', 'Lo que prohíbe a las autoridades'], k: false, filas: [
        ['1', 'Girar órdenes arbitrarias y autocráticas a los docentes, personal de servicio, personal de oficina, alumnos y padres de familia.'],
        ['2', '«Suspender las valores antes del tiempo reglamentario sin causa justificada, tanto respeto a la jornada de trabajo como al año lectivo» («las valores»: así está impreso).'],
        ['3', 'Ausentarse o llegar con retraso al centro de trabajo, sin causa justificada.'],
        ['8', '«Conceder permisos al personal bajo su cargo por un tiempo mayor a lo estipulado en la Ley de este Reglamento»'],
        ['10', 'Hacer cobros no autorizados por la Ley o no concertados con la Asamblea de Padres de Familia del centro educativo.'],
        ['13', '«Amonestar públicamente al personal bajo su responsabilidad»'],
        ['14', '«Alterar o exigir a los docentes que alteren las calificaciones de los alumnos.»']
      ] } },
      { h2: '🙅 8. Obligaciones y prohibiciones del personal' },
      { p: 'Valen para todos los docentes, también para quien dirige. La Ley enumera catorce obligaciones, como cumplir las instrucciones de sus superiores jerárquicos <span class="norma">(Ley, art. 9, numeral 4, pág. 4)</span>, y hay dos listas de prohibiciones:' },
      { html: `<div class="dos">
        <div><b>📘 Ley, artículo 12</b>Nueve numerales. Entre ellos: fumar o ingerir bebidas alcohólicas en el establecimiento de trabajo; sustraer, sin permiso, material o equipo; cobrar por servir clases privadas a sus propios alumnos; y someter a acoso sexual a sus educandos. <span class="norma">(Ley, art. 12, pág. 7)</span></div>
        <div><b>📗 Reglamento, artículo 24</b>Catorce numerales. Entre ellos: imponer castigos que atenten contra la dignidad del educando; llamar a los educandos con sobrenombres; usar la técnica de copias y dictado como exclusivo procedimiento de enseñanza; y promover o reprobar de manera arbitraria. <span class="norma">(Reglamento, art. 24, pág. 10)</span></div>
      </div>` },
      { h2: '🩺 9. Licencias con y sin goce de sueldo' },
      { html: `<div class="dos">
        <div><b>💵 Con goce de sueldo</b>a) Por enfermedad, por el período de incapacidad. b) Por maternidad: seis (6) semanas antes y seis (6) después en el área urbana; cuatro (4) antes y ocho (8) después en el área rural. c) En caso de aborto, por el período de incapacidad. ch) Para estudios o investigaciones autorizados, si en la evaluación docente anual obtiene un ochenta por ciento (80%) como mínimo. d) Para ocupar cargos directivos a nivel nacional a tiempo completo en las organizaciones de docentes. <span class="norma">(Ley, art. 13, numeral 6, pág. 8)</span></div>
        <div><b>🚫 Sin goce de sueldo</b>a) Por asunto de carácter particular, hasta por dos (2) años, prorrogable hasta por dos años más a juicio de la autoridad competente. b) Para ocupar otro puesto en el sistema educativo, por el tiempo que lo ejerza. c) Para desempeñar puestos de elección popular, por el tiempo que estos duren. <span class="norma">(Ley, art. 13, numeral 7, pág. 8)</span></div>
      </div>` },
      { p: '<strong>Lactancia.</strong> La Ley da una hora diaria hasta que el hijo cumpla seis (6) meses <span class="norma">(Ley, art. 13, numeral 9, pág. 9)</span>. El Reglamento añade que es una hora reloj, en la primera o última hora de la jornada <span class="norma">(Reglamento, art. 49, pág. 15)</span>.' }
    ],

    /* ───────── Hoja 5 ───────── */
    [
      { h2: '🗓️ 10. Permisos especiales: hasta treinta días en el año', pegado: true },
      { html: '<div class="cita">«Permisos especiales con goce de sueldo, desde uno (1) hasta un total de <b>treinta (30) días en el curso del año</b>, por una o más de las causas siguientes:» <span class="norma">(Ley, art. 13, numeral 8, pág. 9)</span></div>' },
      { h2: '📋 11. La tabla de días de los permisos' },
      { p: 'Para otorgar esos permisos, «la autoridad Competente aplicará la tabla siguiente» <span class="norma">(Reglamento, art. 48, págs. 14 y 15)</span>:' },
      { tabla: { cab: ['N.º', 'Causa', 'Tiempo', 'Lo que pide'], k: false, filas: [
        ['1', 'Enfermedad del docente', 'Hasta por tres (3) días hábiles', 'La simple excusa por escrito, al reintegrarse. Si la enfermedad persiste, comunicarlo a la autoridad inmediata superior.'],
        ['2', 'Asistir al cónyuge, compañero (a) de hogar o los parientes', 'Hasta por seis (6) días calendarios prorrogables', 'Constancia médica, y que no haya otra persona que pueda asistir al enfermo, a criterio de su autoridad inmediata superior.'],
        ['3', 'Muerte del cónyuge o compañero (a) de hogar, padres, hijos o hermanos', 'Nueve (9) días calendario. Si es sepultado fuera del domicilio del docente, adicionalmente tres (3) días calendario', 'El numeral no nombra un documento.'],
        ['4', 'Muerte de parientes dentro del cuarto grado de consanguinidad o segundo de afinidad no comprendidos en el numeral 3', 'Tres (3) días calendario', 'Certificado del acta de defunción, al reintegrarse.'],
        ['5', 'Contraer matrimonio', 'Primeras nupcias: seis (6) días hábiles. Ulteriores nupcias: tres (3) días hábiles', 'Certificación del acta de matrimonio.'],
        ['6', 'Calamidad pública o doméstica, y eventos de carácter profesional y gremial', 'Por el tiempo que duren', 'En los eventos: acreditar el patrocinio y, al final, comprobar haber participado.'],
        ['7', 'Trámites ante institución pública o privada', 'Dos (2) días hábiles si el trámite es en el municipio de su domicilio. Fuera de él, lo califica la autoridad competente en cada caso', 'Justificar con documentos fehacientes.']
      ] } },
      { html: '<div class="cita">«En ningún caso los permisos acumulados por estos conceptos podrán exceder de los <b>30 días</b> a que se refiere el numeral 8 del artículo 13 de la Ley.» <span class="norma">(Reglamento, art. 48, pág. 15)</span></div><div class="cita">«<b>La autoridad inmediata superior</b> calificará cada caso y otorgará el permiso correspondiente, debiendo tomar las medidas necesarias para asegurar la atención del educando;» <span class="norma">(Reglamento, art. 48, pág. 15)</span></div>' }
    ],

    /* ───────── Hoja 6 ───────── */
    [
      { h2: '🧭 12. ¿Quién califica el permiso?', pegado: true },
      { caja: 'regla', html: '⚠️ <b>Con las palabras de cada texto.</b> La Ley dice: «La autoridad competente calificará cada caso.» <span class="norma">(Ley, art. 13, pág. 10)</span> El Reglamento dice que las disposiciones del artículo 13 de la Ley las califica en cada caso «la autoridad inmediata superior» <span class="norma">(Reglamento, art. 59, pág. 16)</span>. Ninguno de los dos escribe «el director del centro»: esta ficha no afirma que esa autoridad sea usted.' },
      { h2: '📈 13. Ascensos' },
      { p: '«Se conceptúa como ascensos el paso a un puesto superior que queda vacante. Podrán optar a ascensos quienes llenen los requisitos de ley y superen los estándares establecidos en la evaluación.» <span class="norma">(Ley, art. 26, pág. 13)</span> Todo movimiento de personal por ascenso se hace por concurso, y «Es prohibido llenar en forma permanente las vacantes interinas.» <span class="norma">(Reglamento, arts. 102 a 104, pág. 21)</span>' },
      { h2: '🔄 14. Permutas: dos redacciones que no dicen lo mismo' },
      { p: '«Las permutas son intercambios voluntarios de empleos de igual nivel.» <span class="norma">(Ley, art. 27, pág. 13)</span> El Reglamento añade que se hace de mutuo acuerdo y que «Toda permuta se realizará previo dictamen y aprobación de la autoridad competente.» <span class="norma">(Reglamento, art. 105, pág. 21)</span> Sobre la permuta temporal, apréndase las dos:' },
      { html: `<div class="dos">
        <div><b>📘 Ley, artículo 27</b>«Podrán autorizarse permutas temporales por períodos desde uno (1) a cuatro (4) años. Después de este término se convertirán en definitivas.» <span class="norma">(Ley, art. 27, pág. 13)</span></div>
        <div><b>📗 Reglamento, artículo 106</b>«Las temporales tendrán un mínimo de duración de un año prorrogables a voluntad de ambas partes hasta un máximo de 4 años; al concluir la permuta temporal, los permutados están obligados reintegrarse a sus puestos anteriores, de no hacerlo así la permuta se considerará definitiva» <span class="norma">(Reglamento, art. 106, pág. 21)</span></div>
      </div>` },
      { caja: 'regla', html: '⚠️ <b>La diferencia.</b> En la Ley, al terminar el período la permuta se convierte en definitiva. En el Reglamento, al terminar los permutados están obligados a reintegrarse, y solo si no lo hacen se considera definitiva. Esta ficha no dice cuál prevalece: no está en nuestras fuentes.' },
      { p: 'La Ley también prohíbe la permuta cuando al menos uno de los docentes está dentro de los tres (3) años previos a la edad de jubilación voluntaria y posteriores a dicha edad <span class="norma">(Ley, art. 27, pág. 13)</span>.' },
      { tabla: { cab: ['Quiénes la solicitan', 'Quién la autoriza, según el Reglamento', 'Dónde'], k: 'normal', filas: [
        ['Docentes que laboran en un mismo departamento', 'El Director Departamental de Educación.', 'Reglamento, art. 107, págs. 21 y 22'],
        ['Docentes que laboran en distintos departamentos', 'Los Directores Departamentales de Educación respectivos.', 'Reglamento, art. 108, pág. 22'],
        ['Docentes que laboran en la Directiva Departamental y Central', 'La Secretaría de Estado en el Despacho de Educación, por conducto de la Sub-Gerencia de Recursos Humanos Docentes.', 'Reglamento, art. 109, pág. 22']
      ] } }
    ],

    /* ───────── Hoja 7 ───────── */
    [
      { h2: '🚚 15. Traslados', pegado: true },
      { p: 'Traslado «es el movimiento de un docente a otro empleo de igual o menor nivel». Sus seis causas: a petición del docente; por años laborados en el área rural, cuando se solicite hacia el área urbana; fuerza mayor comprobada; resolver situaciones conflictivas en el centro de trabajo o la comunidad; reajuste de personal; y sanción disciplinaria firme <span class="norma">(Ley, art. 28, pág. 13)</span>.' },
      { tabla: { cab: ['Qué', 'Lo que dice el texto', 'Dónde'], k: 'normal', filas: [
        ['Traslado disciplinario', 'Se efectúa por disposición de autoridad y a un puesto inferior.', 'Ley, art. 28, pág. 13'],
        ['Traslado por reajuste de personal', 'A otro puesto de igual nivel y condiciones, de común acuerdo con el docente. Se realiza con los docentes de menor antigüedad de ingreso al centro educativo.', 'Ley, art. 28, pág. 13; Reglamento, art. 110, numeral 4, pág. 22'],
        ['Quién resuelve las solicitudes', '«la autoridad competente y cuando existan las plazas vacantes».', 'Reglamento, art. 111, pág. 22'],
        ['Traslado para otro departamento', 'Lo aprueba el Director Departamental de Educación donde se solicite la ubicación, en este orden estricto de prioridades: 1. Seguridad Personal; 2. Enfermedad; 3. Integración Familiar; 4. Lugar de origen; 5. Caso fortuito, fuerza mayor y calamidad doméstica.', 'Reglamento, art. 112, pág. 22']
      ] } },
      { h2: '⏱️ 16. El año entre movimientos y el acuerdo' },
      { html: '<div class="cita">«En todo caso, una misma persona no podrá ser objeto de movimiento laboral <b>antes de (1) año</b> desde un movimiento anterior, más que en el caso de obtener el concurso o aplicársele como medida diciplinaria.» <span class="norma">(Ley, art. 29, págs. 13 y 14)</span></div>' },
      { p: 'Así está impreso: dice «antes de (1) año», sin la palabra «un», y «diciplinaria». El Reglamento cierra el capítulo con el documento que respalda todo movimiento: «Todo movimiento por ascenso, permuta, traslado o renuncia requerirá de la emisión del <strong>acuerdo respectivo</strong>.» <span class="norma">(Reglamento, art. 114, pág. 22)</span>' },
      { h2: '📊 17. Evaluación del desempeño: las dos partes' },
      { p: 'La evaluación del personal docente es permanente y sistemática, «debiendo calificar por lo menos una vez en el curso de un año a cada miembro del personal» <span class="norma">(Ley, art. 31, pág. 14)</span>. El Reglamento dice que se hace «cuando menos una vez al año, a partir del segundo trimestre del año» <span class="norma">(Reglamento, art. 115, pág. 23)</span> y la reparte en dos partes iguales <span class="norma">(Reglamento, art. 116, pág. 23)</span>:' },
      { html: `<div class="dos">
        <div><b>🏫 Institucional: 50 %</b>«Estará a cargo del titular de la institución educativa o dependencia de la Secretaría de Educación en la cual presta sus servicios el docente.» Valora y califica méritos, títulos, créditos, antigüedad, antecedentes, labor social e institucional. <span class="norma">(Reglamento, art. 117, pág. 23)</span></div>
        <div><b>👥 Participativa: 50 %</b>Evalúa el desempeño del docente en su puesto y corresponde a: 1. La Junta Nacional de Evaluación; 2. Las juntas departamentales de Evaluación; 3. Las Juntas Distritales de Evaluación; y 4. Las comisiones de Evaluación. <span class="norma">(Reglamento, art. 118, pág. 23)</span></div>
      </div>` },
      { p: '«La suma obtenida por un docente en ambas evaluaciones constituye su <strong>calificación final</strong>.» <span class="norma">(Reglamento, art. 116, pág. 23)</span>' }
    ],

    /* ───────── Hoja 8 ───────── */
    [
      { h2: '🧑‍🏫 18. El director del centro en la evaluación', pegado: true },
      { p: 'Aquí sí aparece nombrado quien dirige el centro:' },
      { tabla: { cab: ['Órgano', 'Cómo está escrito', 'Dónde'], k: 'normal', filas: [
        ['Juntas Distritales de Evaluación', 'Entre sus integrantes: «El/la Director/a del centro educativo al cual evalúe la comisión.»', 'Ley, art. 70, págs. 25 y 26'],
        ['Juntas Distritales de Evaluación', 'El Reglamento lo repite con otra palabra: «El/La Directiva del Centro Educativo al cual evalué la Comisión.» Así está impreso.', 'Reglamento, art. 223, pág. 38'],
        ['Comisiones Evaluadoras', '«1. El o la Directora del Centro Educativo donde labora el docente en servicio estricto; 2. Un representante de la respectiva Dirección Distrital de Educación. 3. Dos representantes de los docentes en servicio estricto, los que serán seleccionados en Consejo de Maestros y/o Profesores.»', 'Reglamento, art. 224, pág. 38']
      ] } },
      { h2: '🔁 19. Revisión y expediente' },
      { tabla: { cab: ['Qué', 'Lo que dice el Reglamento', 'Dónde'], k: 'normal', filas: [
        ['La revisión', 'El docente que se considere perjudicado puede solicitarla «ante el órgano que practicó la evaluación en el término de diez días hábiles posteriores a su notificación».', 'Reglamento, art. 120, pág. 23'],
        ['El expediente', 'En cada centro educativo se lleva un expediente completo del docente, con los resultados de la evaluación. En caso de permuta definitiva o traslado, se remite al nuevo centro educativo.', 'Reglamento, art. 121, pág. 23'],
        ['Es confidencial', 'Solo pueden consultarlo los miembros de la Comisión de Evaluación, el docente interesado, la autoridad inmediata superior, la Secretaría de Educación y, cuando fuere necesario, los entes contralores del Estado o por orden judicial.', 'Reglamento, art. 122, pág. 23']
      ] } },
      { h2: '🚦 20. Faltas: leves, graves y muy graves' },
      { p: 'La Ley las clasifica en «Leves, graves y muy graves» y deja su especificación al Reglamento <span class="norma">(Ley, art. 35, págs. 15 y 16)</span>. El Reglamento repite la clasificación, y así está impreso:' },
      { html: '<div class="cita">«ARTÍCULO 134: Las faltas se clasifican en: <b>1. Leyes;</b> 2. Graves; 3. Muy graves.» <span class="norma">(Reglamento, art. 134, págs. 24 y 25)</span> El numeral 1 dice «Leyes». El artículo que sigue, el 135, empieza «Son faltas leves:».</div>' },
      { tabla: { cab: ['Lista', 'Numerales', 'Ejemplos, con las palabras del Reglamento', 'Dónde'], k: 'normal', filas: [
        ['Faltas leves', '8', 'Ausentarse de su lugar de trabajo en horas hábiles sin el permiso correspondiente; demorar intencionalmente el cumplimiento de las órdenes de una autoridad superior; presentarse con visible retraso.', 'Reglamento, art. 135, pág. 25'],
        ['Faltas graves', '20', 'Incurrir en las prohibiciones de los artículos 11 y 12 de la Ley y 23, 24 y 25 del Reglamento; negarse a concurrir a las sesiones y actos para los que fue debidamente convocado; la reincidencia de una falta leve.', 'Reglamento, art. 136, págs. 25 y 26'],
        ['Faltas muy graves', '31', 'Disponer de los fondos del centro educativo sin la debida autorización; abandonar el cargo; llamar la atención de sus subalternos en público, hiriendo su dignidad; la reincidencia de una falta grave.', 'Reglamento, art. 137, págs. 26 y 27']
      ] } }
    ],

    /* ───────── Hoja 9 ───────── */
    [
      { h2: '🏛️ 21. Las faltas de las Directivas', pegado: true },
      { html: '<div class="cita">«ARTICULO 138. Son faltas graves de las Directivas Docentes, Departamental y Central, la infracción a las prohibiciones contenidas en el Artículo 11 de la Ley y el incumplimiento de las obligaciones contenidas en el artículo 10 de la misma en los artículos 23, 24 y 25 de este Reglamento. En caso de reincidencia se consideran faltas muy graves.» <span class="norma">(Reglamento, art. 138, pág. 27)</span></div>' },
      { p: '<strong>Lo que se lee sin duda:</strong> nombra a las Directivas Docentes, Departamental y Central; llama falta grave a la infracción de las prohibiciones del artículo 11 de la Ley; y, en caso de reincidencia, se consideran faltas muy graves. <strong>Lo que la redacción no deja claro:</strong> cómo se une «las obligaciones contenidas en el artículo 10 de la misma» con «en los artículos 23, 24 y 25 de este Reglamento». Esta ficha no lo reescribe ni lo interpreta.' },
      { h2: '⚖️ 22. Sanciones según la Ley' },
      { tabla: { cab: ['Clase de falta', 'Sanciones que enumera la Ley', 'Dónde'], k: 'normal', filas: [
        ['Leve', '1. Amonestación oral privada; 2. Amonestación escrita; y 3. Amonestación escrita, con asiento en el expediente profesional.', 'Ley, art. 36, pág. 16'],
        ['Grave', '1) Multa desde cinco por ciento (5%) hasta diez por ciento (10%) sobre el sueldo mensual; y 2) Suspensión sin salario, desde ocho (8) hasta treinta (30) días.', 'Ley, art. 37, pág. 16'],
        ['Muy grave', '1) Suspensión sin salario, desde treinta y un (31) días hasta un (1) año; 2) Traslado a un puesto de menor jerarquía; y 3) Destitución.', 'Ley, art. 38, pág. 16']
      ] } },
      { p: 'La sanción se aplica según la gravedad de la falta, «sin atender al orden en que se consignan en los Artículos anteriores» <span class="norma">(Ley, art. 39, pág. 16)</span>.' },
      { h2: '⚠️ 23. Los dos artículos 141 del Reglamento' },
      { p: 'El Reglamento repite las sanciones de la Ley para las faltas leves (artículo 139) y para las graves (artículo 140). Al llegar a las muy graves, imprime dos veces «ARTÍCULO 141», uno debajo del otro. No los juntamos ni los corregimos <span class="norma">(Reglamento, art. 141, pág. 28)</span>:' },
      { html: `<div class="dos">
        <div><b>Primer «ARTÍCULO 141»</b>«Las faltas muy graves se sancionarán según la gravedad de la falta y atendiendo el orden siguiente: 1. Amonestación oral y privada; 2. Amonestación escrita; y, 3. Amonestación escrita con asiento en el expediente profesional.»</div>
        <div><b>Segundo «ARTÍCULO 141»</b>«Las faltas muy grave se sancionarán según la gravedad de la falta y atendiendo el orden siguiente: 1. Suspensión sin salario, desde treinta y un días (31) hasta un (1) año; 2. Traslado a un puesto de menor jerarquía; y,»</div>
      </div>` },
      { caja: 'regla', html: '🚫 <b>El segundo termina en «; y,» y ahí se corta: no hay numeral 3.</b> El Reglamento, en su artículo 141, no imprime la destitución. La tercera sanción de las faltas muy graves está en la Ley, artículo 38. Si le preguntan dónde está, la respuesta es la Ley.' }
    ],

    /* ───────── Hoja 10 ───────── */
    [
      { h2: '👥 24. Quién aplica la sanción', pegado: true },
      { tabla: { cab: ['Clase de falta', 'Según la Ley (Ley, art. 39, pág. 16)', 'Según el Reglamento (Reglamento, arts. 142 y 143, pág. 28)'], k: 'normal', filas: [
        ['Leve', '«la autoridad inmediata superior»', '«su jefe inmediato superior»'],
        ['Grave', '«la administración departamental o central de recursos humanos, según su competencia y jurisdicción»', '«el Director Distrital»'],
        ['Muy grave', 'La misma: «la administración departamental o central de recursos humanos»', '«el Director Departamental o través de la Sub-Gerencia de Recursos Humanos Docentes»']
      ] } },
      { caja: 'regla', html: '⚠️ <b>Para un centro oficial, ninguna de estas líneas escribe «el director del centro».</b> Esta ficha no afirma que quien dirige un centro oficial pueda multar, suspender, trasladar ni destituir: el Reglamento da las penas por faltas graves al Director Distrital y las muy graves al Director Departamental. Para los centros educativos privados, la Ley dice que corresponde aplicarlas «al encargado de recursos humanos, el Director o el Administrador» <span class="norma">(Ley, art. 39, pág. 16)</span>.' },
      { h2: '🛡️ 25. Descargos, notificación y audiencia' },
      { p: '«Para las faltas graves y muy graves, el procedimiento incluirá siempre una audiencia de descargo» <span class="norma">(Ley, art. 39, pág. 16)</span>. El Reglamento pone los pasos:' },
      { tabla: { cab: ['Paso', 'Lo que dice el Reglamento', 'Dónde'], k: 'normal', filas: [
        ['Escuchar antes de sancionar', 'Las medidas se aplican «una vez escuchadas las razones y descargos del inculpado, hechas las investigaciones respectivas y evacuadas las pruebas pertinentes».', 'Reglamento, art. 145, pág. 28'],
        ['Notificar y citar', 'La autoridad respectiva notifica por escrito al docente los hechos que se le imputan y, en el mismo oficio, el lugar, la fecha y la hora de la audiencia de descargos.', 'Reglamento, art. 146, pág. 28'],
        ['Celebrar la audiencia', 'Con la presencia del docente y de dos testigos nominados, uno por la dependencia administrativa y otro por el docente, dentro de los siete (7) días hábiles siguientes a la notificación.', 'Reglamento, art. 147, pág. 28']
      ] } },
      { h2: '⏳ 26. Recursos, prescripción y responsabilidad' },
      { tabla: { cab: ['Qué', 'Lo que dice el texto', 'Dónde'], k: 'normal', filas: [
        ['Los recursos', 'Contra la resolución que aplica una sanción grave o muy grave caben el Recurso de Apelación y el de reposición.', 'Ley, art. 40, pág. 17'],
        ['La prescripción, según la Ley', '«Las faltas y sanciones prescribirán en noventa (90) días a partir del conocimiento por la autoridad competente, excepto cuando tengan anexa responsabilidad civil, penal o especial.»', 'Ley, art. 41, pág. 17'],
        ['La prescripción, según el Reglamento', '«Para la autoridad nominadora, los derechos y acciones prescribirán en el término de treinta (30) días hábiles, sean estas acciones para imponer medidas disciplinarias o el despido que contempla la Ley.» Los dos textos no dan el mismo plazo, y esta ficha no dice cuál prevalece.', 'Reglamento, art. 159, pág. 30'],
        ['Callar también tiene costo', 'Quien, a sabiendas, dejare de aplicar el trámite por faltas y la sanción que corresponda incurre en responsabilidad administrativa.', 'Ley, art. 42, pág. 17']
      ] } }
    ],

    /* ───────── Hoja 11: el trabajo de quien estudia ───────── */
    [
      { h2: '🚫 27. Lo que estos dos textos no dicen', pegado: true },
      { caja: 'truco', html: '📌 <b>Léalo así.</b> Para un centro oficial, los artículos de permisos y de sanciones no escriben «el director del centro». No traen la lista de funciones del director: la Ley remite los requisitos y las responsabilidades de cada puesto al Manual de Puestos y Salarios <span class="norma">(Ley, art. 14, pág. 10)</span>, que no está entre nuestras fuentes. No dicen cuál redacción prevalece cuando no coinciden, ni si tuvieron reformas después. El temario y la convocatoria del concurso de 2027 tampoco están entre nuestras fuentes. Si la convocatoria le entrega un texto más reciente, créale a ese documento.' },
      { h2: '✍️ 28. Así está impreso' },
      { p: 'Palabras del impreso que parecen error. Las copiamos como están: «Estar escrito en el Escalafón» <span class="norma">(Ley, art. 7, numeral 5, pág. 4)</span>; «prueba psicosométrica» <span class="norma">(Ley, art. 17, pág. 11)</span>; «antes de (1) año» y «diciplinaria» <span class="norma">(Ley, art. 29, págs. 13 y 14)</span>; «Suspender las valores» <span class="norma">(Reglamento, art. 23, numeral 2, pág. 9)</span>; 4, 5 y 6 para numerar al Director, al Sub-Director y al Secretario <span class="norma">(Reglamento, art. 63, págs. 16 y 17)</span>; «1. Leyes;» <span class="norma">(Reglamento, art. 134, págs. 24 y 25)</span>; dos «ARTÍCULO 141», y el segundo cortado en «; y,» <span class="norma">(Reglamento, art. 141, pág. 28)</span>; y «o través de», sin la «a» <span class="norma">(Reglamento, art. 143, pág. 28)</span>.' },
      { h2: '🗂️ 29. Taller: mire su centro con los dos textos en la mano' },
      { p: 'Escriba lo que encuentra hoy en su centro y el artículo con que lo compararía. Es su punto de partida, no un informe.' },
      { html: `<div class="renglones"><div>Quién es hoy mi autoridad inmediata superior y cuál es su cargo:</div><div>Los puestos de la Directiva Docente que tiene mi centro:</div><div>Cómo se pide hoy un permiso en mi centro y qué pide la tabla:</div><div>Un permiso reciente, su numeral de la tabla y los días que da:</div><div>Un ascenso, una permuta o un traslado que conozco, y su artículo:</div><div>Dónde se guarda el expediente del docente y quién lo consulta:</div><div>Una falta que he visto, en qué lista está y quién impone la pena:</div><div>Una duda que estos dos textos no resuelven y a quién se la consultaría:</div></div>` },
      { h2: '📈 30. Mi camino al 100 %' },
      { p: 'La meta no es pasar: es que no le falte nada. Anote aquí cada intento y lo que le quedó pendiente.' },
      { tabla: { cab: ['Intento', 'Diagnóstico (de 40)', 'Esta práctica (de 40)', 'Evaluación de la misión (%)', 'El tema que me falta'], k: false, filas: [
        ['1', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['2', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['3', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;']
      ] } }
    ],

    /* ───────── Hoja 12: la práctica ───────── */
    [
      { h2: '✍️ 31. Póngase a prueba' },
      { p: 'El Centro de Educación Básica Cerro Azul, la profesora Marta y el profesor Óscar son inventados.' },
      { practica: 'completar' },
      { practica: 'vf', hasta: 6 }
    ],

    /* ───────── Hoja 13 ───────── */
    [
      { practica: 'vf', desde: 7 },
      { practica: 'seleccion', hasta: 7 }
    ],

    /* ───────── Hoja 14 ───────── */
    [
      { practica: 'seleccion', desde: 8 },
      { practica: 'pareados' },
      { felicitacion: true }
    ]
  ],

  practica: {
    completar: [
      { q: 'Una maestra de otro país pregunta en Cerro Azul si podría entrar a la carrera. La Ley lo permite si su país corresponde de igual manera a los hondureños: el artículo 8 lo llama ___.', a: 'reciprocidad', ensaya: 'cp-reciprocidad' },
      { q: 'En la lista de un concurso general, quien obtuvo 92 va antes que quien obtuvo 88, y este antes que quien obtuvo 75. La Ley llama a ese orden de los puntajes orden ___.', a: 'descendente', ensaya: 'cp-orden-descendente' },
      { q: 'El profesor Óscar llegó a un cargo de la directiva. Si lo que formuló al ingresar da resultados inferiores a los estándares, deberá replantearlo: es su proyecto de ___ de calidad de los servicios.', a: 'mejoras', ensaya: 'cp-proyecto-mejoras' },
      { q: 'Un padre exige que a un maestro lo dejen «un mes sin entrar al aula». Ninguna autoridad puede inventar un castigo: el artículo 11 de la Ley solo admite las sanciones o penas que estén ___ en la ley.', a: 'tipificadas', ensaya: 'cp-tipificadas' },
      { q: 'La profesora Marta volvió de su licencia por maternidad y su hija tiene tres meses. Cada día le corresponde una hora reloj, al inicio o al final de la jornada, para ___.', a: 'lactancia', ensaya: 'cp-lactancia' },
      { q: 'En Cerro Azul quedó libre un cargo más alto que el de aula. Una maestra que llena los requisitos de ley quiere concursar para subir a él. La Ley llama a ese movimiento ___.', a: 'ascenso', ensaya: 'cp-ascenso' },
      { q: 'La mitad de la calificación final no la ponen las juntas ni las comisiones: valora méritos, títulos, créditos, antigüedad y antecedentes. Esa mitad se llama evaluación ___.', a: 'institucional', ensaya: 'cp-institucional' },
      { q: 'Un vecino pide en Cerro Azul que le enseñen la carpeta con los resultados de la evaluación de una maestra. No está entre quienes pueden verla, porque el expediente es ___.', a: 'confidencial', ensaya: 'cp-confidencial' },
      { q: 'La autoridad competente conoció una falta hace cinco meses y nunca inició el trámite. No tiene anexa responsabilidad civil, penal ni especial. Con el verbo del artículo 41 de la Ley: esa falta ya ___.', a: 'prescribió', ensaya: 'cp-prescriben' },
      { q: 'Un compañero no encuentra impresa en el Reglamento la medida más severa contra una falta muy grave. Está en la Ley, artículo 38, después de la suspensión sin salario y del traslado: es la ___.', a: 'destitución', ensaya: 'cp-destitucion-ley' }
    ],
    vf: [
      { q: 'El primero de los requisitos de ingreso que numera la Ley pide ser hondureño por nacimiento, sin añadir «o por naturalización».', a: true, ensaya: 'tf-nacimiento' },
      { q: 'La lista de un concurso general sirve durante tres años: esa es la validez que le da la Ley.', a: false, ensaya: 'tf-validez-concurso' },
      { q: 'Según el Reglamento, son tres los puestos que constituyen la Directiva Docente en un centro educativo.', a: true, ensaya: 'tf-directiva-centro' },
      { q: 'Las prohibiciones del artículo 11 de la Ley valen solo para las autoridades de los centros oficiales: las de un colegio privado quedan fuera.', a: false, ensaya: 'tf-a-quien-prohibe' },
      { q: 'Quien dirige y llama la atención a una maestra en plena reunión de personal hace lo que el Reglamento prohíbe a las autoridades: amonestar públicamente al personal bajo su responsabilidad.', a: true, ensaya: 'tf-amonestar-publico' },
      { q: 'Murió la madre de un maestro y será sepultada fuera de su domicilio: sumando los días adicionales, la tabla le concede doce días calendario.', a: true, ensaya: 'tf-muerte-padres' },
      { q: 'Si uno de los dos no quiere, no hay permuta: la Ley la define como un intercambio voluntario y el Reglamento pide mutuo acuerdo.', a: true, ensaya: 'tf-permuta-impuesta' },
      { q: 'Una renuncia o un traslado pueden quedar firmes de palabra: el Reglamento no pide ningún documento que los respalde.', a: false, ensaya: 'tf-acuerdo-respectivo' },
      { q: 'En el procedimiento por una falta muy grave, la audiencia de descargo no puede faltar.', a: true, ensaya: 'tf-audiencia-siempre' },
      { q: 'Repetir una falta leve no cambia nada: en el Reglamento sigue contando como leve.', a: false, ensaya: 'tf-reincidencia-leve' }
    ],
    seleccion: [
      { q: 'Usted copia el numeral 5 de los requisitos de ingreso y un colega le «corrige» una palabra: pone «inscrito». ¿Quién copió lo que imprime la Ley?', o: ['su colega: el impreso dice «inscrito»', 'ninguno: el impreso dice «registrado»', 'los dos: el impreso usa ambas palabras', 'usted: el impreso dice «escrito»'], a: 3, ensaya: 'mc-escrito-escalafon' },
      { q: 'Un maestro ingresó legalmente a su puesto y lleva cuatro meses consecutivos en él. ¿Ya cumplió el término que la Ley pide para tener derecho a ocupar un puesto en propiedad?', o: ['no: son seis meses consecutivos como mínimo', 'sí: bastan tres meses', 'sí: basta un mes', 'no: son dos años como mínimo'], a: 0, ensaya: 'mc-seis-meses-propiedad' },
      { q: 'En la lista del artículo 63 del Reglamento, ¿qué número lleva delante quien va en segundo lugar?', o: ['el 1', 'el 2', 'el 5', 'ninguno: la lista no lleva números'], a: 2, ensaya: 'mc-numeracion-63' },
      { q: 'Un maestro pide ocho días calendario por la muerte de un pariente del numeral 4 de la tabla, que da tres. Si la autoridad se los concede todos como permiso de la tabla, ¿qué hace?', o: ['usa una facultad que la tabla le da', 'lo que el Reglamento le prohíbe: conceder un permiso mayor a lo estipulado', 'aplica una licencia por asunto particular', 'nada que el Reglamento mencione'], a: 1, ensaya: 'mc-permiso-mayor' },
      { q: 'Un maestro faltó dos días hábiles por enfermedad. Al reintegrarse, ¿qué le pide la tabla para ese permiso?', o: ['la simple excusa por escrito', 'una constancia firmada por dos testigos', 'una declaración jurada', 'nada: basta con avisar al volver'], a: 0, ensaya: 'mc-enfermedad-tres' },
      { q: 'La autoridad inmediata superior otorga un permiso de seis días a una maestra. Según el cierre de la tabla, ¿qué le toca hacer además?', o: ['descontarle esos días del sueldo', 'pedir autorización a los padres de familia', 'publicar el permiso en la cartelera', 'tomar medidas para asegurar la atención del educando'], a: 3, ensaya: 'mc-atencion-educando' },
      { q: 'Dos maestros de centros distintos del mismo departamento quieren permutar y piden a quien dirige Cerro Azul que lo autorice. ¿Qué responde, con el Reglamento en la mano?', o: ['que lo autoriza, porque es su centro', 'que eso lo autoriza el Director Departamental', 'que lo autoriza el consejo de maestros', 'que no hace falta autorización'], a: 1, ensaya: 'mc-permuta-quien' },
      { q: '¿Cuál de los traslados que define la Ley se efectúa por disposición de autoridad, y no a petición del interesado ni de común acuerdo con él?', o: ['el traslado por reajuste de personal', 'el que se solicita por años en el área rural', 'el traslado disciplinario', 'ninguno: todos piden su acuerdo'], a: 2, ensaya: 'mc-traslado-disciplinario' },
      { q: 'Una maestra comete una falta leve. ¿Cuál de estas sanciones NO está entre las que la Ley enumera para esa clase de falta?', o: ['la multa', 'la amonestación oral privada', 'la amonestación escrita', 'la amonestación escrita con asiento en el expediente'], a: 0, ensaya: 'mc-primera-leve' },
      { q: 'Notificaron a un maestro y su audiencia de descargos se fijó para doce días hábiles después. ¿Respeta eso el plazo del Reglamento?', o: ['sí: el plazo es de quince días hábiles', 'sí: el plazo es de treinta días', 'no: el plazo es de siete días hábiles', 'no: debe ser el mismo día'], a: 2, ensaya: 'mc-audiencia-plazo' }
    ],
    pareados: {
      intro: '<p>Una cada término con lo que diría alguien en esa situación. Las frases son nuestras, no de la Ley ni del Reglamento.</p>',
      columnaA: 'Columna A · El término',
      columnaB: 'Columna B · Lo que alguien dice',
      anchoA: '36%',
      pares: [
        { term: 'La Técnica Docente', def: '«Soy coordinadora: mi función no es servir clase ni dirigir.»', ensaya: 'pr-tecnica-docente' },
        { term: 'El concurso para un puesto específico', def: '«No esperamos al de cada año: se abrió porque quedó una vacante.»', ensaya: 'pr-concurso-especifico' },
        { term: 'El docente en servicio estricto', def: '«Lo mío es estar frente a mis alumnos todos los días.»', ensaya: 'pr-servicio-estricto' },
        { term: 'La licencia por asunto de carácter particular', def: '«Me retiro un tiempo por motivos míos; mientras dure, no cobraré.»', ensaya: 'pr-licencia-particular' },
        { term: 'El permiso para trámites en el municipio del domicilio', def: '«Iré a una oficina pública aquí, donde vivo, y llevaré los documentos.»', ensaya: 'pr-tramites' },
        { term: 'El matrimonio en primeras nupcias', def: '«Me caso por primera vez: me toca el más largo de los dos permisos.»', ensaya: 'pr-matrimonio' },
        { term: 'El segundo trimestre del año', def: '«Antes de esa parte del calendario todavía no nos pueden evaluar.»', ensaya: 'pr-segundo-trimestre' },
        { term: 'La revisión de la evaluación', def: '«Creo que me calificaron mal: tengo diez días hábiles para pedirla.»', ensaya: 'pr-revision' },
        { term: 'La multa por falta grave', def: '«Por lo que hice, me quitarán un porcentaje de lo que gano.»', ensaya: 'pr-multa' },
        { term: 'El jefe inmediato superior', def: '«Mi subalterno se presentó con visible retraso: esa pena la impongo yo.»', ensaya: 'pr-jefe-inmediato' }
      ]
    }
  },

  felicitacion: '🏅 <b>Ya conoce los dos textos, artículo por artículo y página por página.</b> Las faltas quedaron cada una en su lista, las sanciones cada una en su texto, y lo que la Ley y el Reglamento no dicen quedó dicho.',

  notaDocente: 'esta ficha acompaña a la misión «El Estatuto del Docente visto desde la dirección», de las Misiones del maestro de M.E.T.A.S, y solo la ve el maestro registrado. Todo lo que afirma sale de dos fuentes, leídas página por página en diciembre de 2026: el Estatuto del Docente Hondureño (Decreto No 136-97), que aquí se llama «la Ley», y su Reglamento General (Acuerdo Ejecutivo No. 0760-SE-99, publicado en La Gaceta No. 29,026 del sábado 20 de noviembre de 1999), que aquí se llama «el Reglamento». Las páginas que se citan son las hojas de los dos PDF que guarda la plataforma, no las de La Gaceta. Las palabras del impreso que parecen error se copiaron como están. Esta ficha no dice si los dos textos tuvieron reformas después ni cuál redacción prevalece donde no coinciden, y no sustituye a la convocatoria oficial del concurso. El centro y las personas de la práctica son inventados.'
};
