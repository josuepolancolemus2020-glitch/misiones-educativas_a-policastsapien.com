/* ============================================================
   M.E.T.A.S · Misión D01 · El concurso de Directiva Docente · el bloque de su ficha
   ------------------------------------------------------------
   De aquí sale `fichas/ficha-directiva-d01-concurso.html`. La arma
   `node _dev/arma-ficha.js directiva-d01-concurso`; la ficha no se
   edita a mano. La forma del bloque está en `_privado/PLANTILLA-FICHAS.md`.

   ► ES UNA FICHA DEL MAESTRO (`maestro: true`). La lee un docente que
     se prepara para concursar, no un alumno: lleva el candado
     (`js/solo-docente.js`), le habla de usted, no pide número de lista
     y su última hoja es una pauta para corregirse solo. No va en el
     índice público de fichas: se abre desde Recursos de la misión.

   ► LA PÁGINA DE LA MISIÓN NO CARGA ESTE ARCHIVO. Solo lo lee el armador.

   ► TODA AFIRMACIÓN LLEVA SU NORMA Y SU ARTÍCULO. Solo se usan dos
     textos, los dos en `_dev/leyes/`: el Reglamento General del
     Estatuto del Docente Hondureño (Acuerdo Ejecutivo 0760-SE-99) y el
     Estatuto del Docente Hondureño (Decreto 136-97). Lo que no está en
     ellos (el Acuerdo 0707-SE-2022, la Tabla de Ponderación de Méritos,
     los manuales, la convocatoria y el temario de 2027, el lector
     electrónico) va en la sección 12 como pendiente y NO se pregunta.

   ► LA PRÁCTICA NO ES EL EXAMEN. Cada pregunta de «Póngase a prueba»
     ensaya un dato que el examen pregunta (`ensaya` es la `k` de ese
     dato en `contenido.js`), pero con otra pregunta:
       · el completar parte de una escena (doña Elena, don Raúl) y no
         de la frase de la norma;
       · el verdadero o falso vuelto del revés;
       · la selección cambia el caso: otras notas, otro orden, el caso
         que NO procede;
       · pareados de aplicar: el término se une con lo que diría alguien
         en esa situación, no con su definición.
     Las 40 ensayan, una por una, las 40 del banco de las formas 1 a 30.
     Lo vigila `_dev/verifica-ficha-no-copia-examen.js`.

   ► Tres cuidados, que son los del examen:
       · la respuesta de un completar no está escrita en ningún otro
         lugar de la práctica, y cada completar tiene una sola;
       · en la selección la correcta está repartida entre las letras;
       · los nombres de las juntas y de las oficinas van en la Columna A
         de los pareados y en las opciones, no en los enunciados de las
         demás preguntas.

   ► LAS PERSONAS SON INVENTADAS. Doña Elena, don Raúl, don Mario, Ana,
     Luis y Rosa no existen: son escenas nuestras para aplicar la norma.

   ► LA HOJA 6 ES DE TRABAJO: el expediente y el calendario que la
     misión pide preparar, y la tabla donde se anota cada intento
     camino al 100 %. Lleva renglones altos, para letra de mano.
   ============================================================ */
const FICHA = {
  archivo: 'ficha-directiva-d01-concurso',
  maestro: true,
  mision: 'El concurso de Directiva Docente',
  asignatura: 'Directiva Docente',
  area: 'Concurso de Directiva Docente',
  tema: 'Cómo es el concurso y cómo se gana: quién lo hace, las dos clases de concurso, el aviso y la inscripción, las partes que se califican, el 75 % que aparece dos veces, los resultados, la adjudicación y lo que viene después. Con su expediente y su calendario',
  qr: 'qr-mision-directiva-d01-concurso.png',

  estilos: `
  /* Dos textos, uno al lado del otro */
  .dos { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; text-align: left; }
  .dos > div { border-radius: 8px; padding: 6px 10px; font-size: 10pt; border: 1.5px solid var(--linea); background: #fff; }
  .dos b { display: block; font-size: 10pt; margin-bottom: 2px; color: var(--materia-osc); }
  /* El artículo que respalda cada dato: se lee, pero no le quita el sitio al dato */
  .norma { font-size: 9pt; font-weight: 700; color: var(--materia-osc); white-space: nowrap; }
  /* Los renglones donde se escribe: altos, para letra de mano */
  .renglones { margin: 4px 0; }
  .renglones div { display: flex; align-items: flex-end; gap: 6px; height: 9mm; font-size: 9.5pt; font-weight: 700; color: var(--gris); }
  .renglones div::after { content: ''; flex: 1; border-bottom: 1.5px solid var(--gris); }
  @media print { .dos > div { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`,

  objetivos: [
    'Decir <strong>qué es la Directiva Docente</strong> y <strong>qué junta</strong> hace su concurso.',
    'Distinguir el <strong>concurso general</strong> del <strong>específico</strong>: cuándo procede cada uno, sus fechas y sus plazos.',
    'Nombrar las <strong>partes que se califican</strong> y explicar los <strong>dos 75 %</strong>: el que deja continuar y el que aprueba.',
    'Seguir el <strong>orden de la adjudicación</strong> y lo que pasa si usted acepta, calla o rehúsa.',
    'Citar cada dato con <strong>su norma y su artículo</strong>, y separar lo que dice la norma de lo que todavía es fuente pendiente.'
  ],

  hojas: [
    /* ───────── Hoja 1 ───────── */
    [
      { objetivos: true },
      { caja: 'idea', html: '📜 <b>Dos textos, y solo dos.</b> Aquí «Reglamento» es el Reglamento General del Estatuto del Docente Hondureño (Acuerdo Ejecutivo 0760-SE-99) y «Estatuto» es el Estatuto del Docente Hondureño (Decreto 136-97). Cada dato lleva su artículo para que usted lo compruebe.' },
      { h2: '🏛️ 1. Qué es la Directiva Docente' },
      { p: 'Es quien participa en las funciones de <strong>dirección, administración y supervisión</strong> del proceso de enseñanza y aprendizaje en un centro educativo <span class="norma">(Reglamento, art. 2, numeral 22)</span>. En un centro la forman <strong>el director, el subdirector y el secretario</strong> <span class="norma">(Reglamento, art. 63)</span>.' },
      { p: 'El Estatuto reparte el trabajo docente en <strong>cinco funciones</strong>: docente en servicio estricto, Directiva Docente, Técnica Docente, Directiva Departamental y Directiva Central <span class="norma">(Estatuto, art. 16)</span>. El docente en servicio estricto es el que sirve clase frente al alumno <span class="norma">(Reglamento, art. 62)</span>.' },
      { h2: '👥 2. Quién hace el concurso' },
      { p: 'El <strong>reclutamiento</strong> cumple la identificación, la inscripción, la clasificación y la proposición de aspirantes para los puestos vacantes, y se realiza <strong>mediante concursos</strong> <span class="norma">(Reglamento, art. 66)</span>. Las encargadas son las <strong>Juntas de Selección</strong> <span class="norma">(Reglamento, art. 67)</span>.' },
      { tabla: { cab: ['Junta', 'Qué concursos hace', 'Artículo'], k: 'normal', filas: [
        ['Junta Nacional de Selección', 'Los de la Directiva Central y la Directiva Departamental.', 'Reglamento, art. 68'],
        ['Junta Departamental de Selección', 'Los de docente en servicio estricto, Técnica Docente y DIRECTIVA DOCENTE, en cada departamento.', 'Reglamento, art. 69'],
        ['Junta Distrital de Selección', 'Los distritales, cuando la Junta Departamental lo cree necesario.', 'Reglamento, art. 70']
      ] } }
    ],

    /* ───────── Hoja 2 ───────── */
    [
      { caja: 'regla', html: '⚡ <b>La junta es la que designa.</b> Las Juntas de Selección identifican y designan al docente que ocupará cada posición vacante. Un nombramiento hecho al margen de la Ley es nulo <span class="norma">(Estatuto, art. 22; Reglamento, art. 72)</span>.' },
      { h2: '📅 3. Dos clases de concurso' },
      { p: 'Los concursos pueden ser <strong>generales</strong> y <strong>específicos</strong> <span class="norma">(Reglamento, art. 66)</span>. El específico se rige, en todo lo aplicable, por las mismas normas del general <span class="norma">(Reglamento, art. 75)</span>.' },
      { tabla: { cab: ['', '📅 Concurso general', '🎯 Concurso específico'], k: 'normal', filas: [
        ['Cuándo', 'Cada año (Estatuto, art. 18), del 20 al 30 de enero, en el lugar que designe la junta (Reglamento, art. 73).', 'Dentro de los 15 días hábiles siguientes a la vacante (Reglamento, art. 76).'],
        ['El aviso', 'Se llama con 15 días hábiles de antelación (Reglamento, art. 76).', 'Publicidad radial y escrita dentro de ese mismo término (Reglamento, art. 76).'],
        ['Cuándo procede', 'Siempre: es el de cada año.', 'Solo en TRES CASOS (Reglamento, art. 75): una vacante en la Directiva Central, Departamental, Directiva Docente o Técnica Docente; cuando ya se nombró a todos los aprobados del general del departamento y surge una vacante sin docente con derecho a ella; y las plazas nuevas con requerimientos especiales.'],
        ['Su listado', 'Vale por un período no mayor de un año (Estatuto, art. 19).', 'Si se declara desierto, la autoridad competente selecciona cotejando el currículum vitae de los interesados (Reglamento, art. 88).']
      ] } },
      { html: `<div class="dos">
        <div><b>🙋 Lo puede exigir cualquiera</b>El concurso de un puesto vacante puede ser exigido de oficio por los órganos contralores, o por cualquier persona (Estatuto, art. 18).</div>
        <div><b>🚫 Dirigir sin nombramiento</b>Ejercer un cargo ad honorem o funcionalmente no da derecho a ser nombrado, ni interinamente ni en forma permanente (Reglamento, art. 60).</div>
      </div>` },
      { caja: 'truco', html: '🧠 <b>Si ya aprobó en lo suyo:</b> quien aprobó el concurso general en su especialidad no requiere concurso específico para optar a un cargo dentro de ella <span class="norma">(Reglamento, art. 84)</span>. Y todo ascenso se hace por concurso, atendiendo el orden del listado de la junta <span class="norma">(Reglamento, art. 102)</span>.' },
      { h2: '📻 4. El aviso y la inscripción' },
      { p: 'Antes del concurso, la Secretaría de Educación da a conocer a las juntas el <strong>listado de plazas vacantes</strong> <span class="norma">(Reglamento, art. 72)</span>. Las juntas le dan publicidad al concurso por <strong>medios radiales y escritos</strong>, e indican tres cosas: las fechas y los lugares de inscripción, el día de la práctica y los requisitos de cada cargo <span class="norma">(Reglamento, art. 71)</span>.' },
      { p: 'Para participar hay que <strong>reunir los requisitos del puesto</strong>. En su ficha de inscripción, usted dice si está dispuesto a cubrir <strong>interinatos</strong> mientras llega su turno de ocupar el puesto en propiedad <span class="norma">(Reglamento, art. 74)</span>.' }
    ],

    /* ───────── Hoja 3 ───────── */
    [
      { h2: '🧩 5. Qué comprende el concurso', pegado: true },
      { p: 'El concurso comprende <strong>al menos</strong> estas partes <span class="norma">(Reglamento, art. 77)</span>:' },
      { tabla: { cab: ['Parte', 'Lo que dice la norma', 'Artículo'], k: 'normal', filas: [
        ['🧠 Prueba de aptitud y conocimiento', 'Las de conocimiento se califican con una escala de 1 a 100 %. Las elabora una comisión del seno de la junta.', 'Reglamento, arts. 77 y 78'],
        ['📊 Calificación de méritos', 'La hace la Subgerencia de Recursos Humanos Docentes, con base en la Tabla de Ponderación de Méritos.', 'Reglamento, art. 81'],
        ['🧪 Prueba psicométrica', 'Y la investigación de antecedentes, si es el caso. Quienes califican pueden auxiliarse de un psicólogo o de un psiquiatra.', 'Reglamento, arts. 77 y 79'],
        ['🎓 Títulos y créditos', 'Se califican los que pide el puesto.', 'Reglamento, art. 77'],
        ['🧭 Solo para la Directiva', 'Se mide ADICIONALMENTE la capacidad técnica, administrativa y de dirección.', 'Reglamento, art. 80']
      ] } },
      { p: 'La junta nombra de su seno comisiones de <strong>calificación</strong> y de <strong>fiscalización</strong> <span class="norma">(Reglamento, art. 79)</span>. Las pruebas de conocimiento, de aptitudes y de capacidad técnica, administrativa y de dirección <strong>pueden ser estandarizadas</strong> <span class="norma">(Reglamento, art. 82)</span>.' },
      { h2: '🚦 6. El 75 %, dos veces' },
      { html: `<div class="dos">
        <div><b>1. Para continuar</b>En las pruebas de conocimiento hace falta una nota promedio de 75 % para seguir en el concurso (Reglamento, art. 78).</div>
        <div><b>2. Para aprobar</b>Los resultados de todas las partes se suman, y el promedio de la calificación final no debe ser menor a 75 % (Reglamento, art. 77).</div>
      </div>` },
      { caja: 'regla', html: '🎯 <b>El 75 % es el piso, no la meta.</b> Aprobar no es ganar: los puestos se adjudican siguiendo el listado en orden descendente <span class="norma">(Reglamento, art. 89)</span>. Por eso la misión le dice, cada vez que califica, qué le falta para llegar al 100 %.' },
      { caja: 'truco', html: '⏳ <b>Pendiente de fuente.</b> La norma nombra la Tabla de Ponderación de Méritos, pero no la trae. Cuántos puntos da cada mérito y cuánto pesa cada parte en el promedio no está en los dos textos: aquí no se afirma.' }
    ],

    /* ───────── Hoja 4 ───────── */
    [
      { h2: '📢 7. Los resultados', pegado: true },
      { p: 'Las juntas publican los resultados en un plazo <strong>no mayor de 20 días hábiles</strong> después de la práctica <span class="norma">(Reglamento, art. 83)</span>. Elaboran los listados de participantes y de exonerados y los entregan a la autoridad competente, para su estricto cumplimiento al nombrar <span class="norma">(Reglamento, art. 86)</span>. Un concurso <strong>fracasado</strong> se realiza de nuevo en un plazo no menor de treinta días <span class="norma">(Reglamento, art. 85)</span>.' },
      { h2: '🥇 8. La adjudicación' },
      { p: 'Los puestos de Directiva Docente los adjudica el <strong>Director Departamental de Educación</strong> dentro de su jurisdicción, a través de la Subgerencia de Recursos Humanos Docentes, y <strong>en este orden</strong> <span class="norma">(Reglamento, art. 89)</span>:' },
      { tabla: { cab: ['Orden', 'A quién se atiende'], filas: [
        ['1.º', 'Las SOLICITUDES DE TRASLADO.'],
        ['2.º', 'La lista de EXONERADOS de concurso del departamento.'],
        ['3.º', 'EL LISTADO DEL CONCURSO, general o específico, en orden descendente de puntaje.']
      ] } },
      { tabla: { cab: ['Si usted…', 'Qué pasa', 'Artículo'], k: 'normal', filas: [
        ['tiene derecho por el concurso general', 'Puede escoger el establecimiento entre los que tuvieron vacantes, aunque sea de menor clase, salvo que el puesto pida conocimientos especializados.', 'Reglamento, art. 90'],
        ['no acepta o no se presenta', 'Tiene tres días desde la notificación por escrito. Pasado ese plazo, el puesto se adjudica a quien ocupa el lugar inmediato inferior.', 'Reglamento, art. 91'],
        ['rehúsa por escrito', 'Vuelve al listado, con preferencia sobre los de lugar inferior. A la tercera propuesta rehusada, de puestos diferentes, se elimina su candidatura.', 'Reglamento, art. 92'],
        ['ve una discrepancia', 'El nombramiento se hace conforme a la selección de la junta. Las discrepancias las resuelve la Junta Nacional de Dirección Docente, con carácter definitivo.', 'Estatuto, art. 24']
      ] } },
      { h2: '🌱 9. Después de ganar' },
      { tabla: { cab: ['', 'Lo que dice la norma', 'Artículo'], k: 'normal', filas: [
        ['📌 Permanente', 'El nombramiento para Directiva Docente tiene vigencia permanente.', 'Estatuto, art. 23'],
        ['🚫 Ni otro cargo ni traslado', 'Quien lo acepta no puede ser nombrado en otro cargo en la misma jornada, ni trasladado durante el mismo año lectivo, salvo un cargo legalmente obtenido por concurso o una sanción disciplinaria.', 'Reglamento, art. 93'],
        ['📈 Proyecto de mejoras', 'Debe formular un proyecto de mejoras de calidad de los servicios. Si no alcanza los estándares, se replantea.', 'Estatuto, art. 23'],
        ['🕐 Interinos', 'Está prohibido llenar en forma permanente las vacantes interinas. Quien asciende como interino tiene los derechos del titular, menos la propiedad en el cargo.', 'Reglamento, art. 103']
      ] } }
    ],

    /* ───────── Hoja 5 ───────── */
    [
      { h2: '🧭 10. El camino del concurso, de la inscripción a la adjudicación', pegado: true },
      { tabla: { cab: ['Paso', 'Qué pasa', 'Artículo'], k: 'normal', filas: [
        ['1. Las plazas', 'La Secretaría de Educación da a conocer a las juntas las plazas vacantes.', 'Reglamento, art. 72'],
        ['2. El aviso', 'Por radio y por escrito: inscripción, día de la práctica y requisitos.', 'Reglamento, arts. 71 y 76'],
        ['3. La inscripción', 'Usted reúne los requisitos y llena su ficha. Dice si acepta interinatos.', 'Reglamento, art. 74'],
        ['4. Las pruebas', 'Aptitud y conocimiento, psicométrica y capacidad de dirección.', 'Reglamento, arts. 77 y 80'],
        ['5. El primer listón', 'Nota promedio de 75 % en conocimiento para continuar.', 'Reglamento, art. 78'],
        ['6. Méritos y títulos', 'Se califican los títulos, los créditos y los méritos.', 'Reglamento, arts. 77 y 81'],
        ['7. El segundo listón', 'Se suma todo: el promedio final no baja de 75 %.', 'Reglamento, art. 77'],
        ['8. Los resultados', 'Hasta 20 días hábiles después de la práctica.', 'Reglamento, art. 83'],
        ['9. La adjudicación', 'Traslados, exonerados y el listado en orden descendente.', 'Reglamento, art. 89'],
        ['10. La propuesta', 'Por escrito. Tres días para presentarse.', 'Reglamento, art. 91']
      ] } },
      { h2: '🏆 11. Cómo se gana' },
      { p: 'La norma no da trucos: da reglas. Lo que sigue es <strong>consejo nuestro</strong>, apoyado en los artículos que se citan.' },
      { tabla: { cab: ['', 'Por qué'], filas: [
        ['1. Apunte al 100 %', 'El 75 % solo evita quedar fuera (Reglamento, arts. 77 y 78). El puesto es de quien va antes en el listado (art. 89).'],
        ['2. Cuide todas las partes', 'Se suman todas: prueba, méritos, psicométrica, títulos y créditos (Reglamento, art. 77).'],
        ['3. Prepárese para dirigir', 'A la Directiva se le mide la capacidad técnica, administrativa y de dirección (Reglamento, art. 80).'],
        ['4. Esté atento al aviso', 'Sale por radio y por escrito, con fechas y requisitos (Reglamento, art. 71).'],
        ['5. Todo por escrito', 'La propuesta llega por escrito (art. 91); si rehúsa, por escrito (art. 92); si reclama, dentro del marco legal (art. 61).']
      ] } },
      { h2: '⏳ 12. Lo que la norma no dice' },
      { caja: 'truco', html: '📌 <b>Fuentes pendientes: aquí no se afirman ni se preguntan.</b> El temario y la fecha del concurso de 2027 (no hay temario oficial entre nuestras fuentes) · que la prueba se haga en un lector electrónico (es un dato de prensa, no de una norma) · la Tabla de Ponderación de Méritos y cuánto pesa cada parte · los requisitos de cada cargo y los manuales de selección · el Acuerdo 0707-SE-2022 sobre las Juntas de Selección, que todavía no tenemos · las reformas posteriores a 1999. Cuando salga la convocatoria oficial, créale a ella.' }
    ],

    /* ───────── Hoja 6: el trabajo de quien estudia ───────── */
    [
      { h2: '🗂️ 13. Taller: mi expediente para el concurso', pegado: true },
      { p: 'El concurso califica títulos, créditos y méritos <span class="norma">(Reglamento, arts. 77 y 81)</span>. Ordene los suyos antes de que salga el aviso. Cuánto vale cada mérito lo dirá la Tabla de Ponderación de Méritos, que todavía es fuente pendiente.' },
      { html: `<div class="renglones"><div>Mis títulos:</div><div>Dónde guardo los originales:</div><div>Mis créditos y el papel que los respalda:</div><div>Mis méritos profesionales:</div><div>El papel que me falta:</div><div>Fecha en que lo voy a conseguir:</div></div>` },
      { h2: '🗓️ 14. Taller: mi calendario del concurso' },
      { p: 'Estos son los plazos de la norma. La fecha del concurso de 2027 <strong>no está en ella</strong>: déjela en blanco hasta que la diga la convocatoria oficial.' },
      { tabla: { cab: ['Momento', 'El plazo de la norma', 'La fecha, cuando salga la convocatoria'], k: 'normal', filas: [
        ['El aviso', '15 días hábiles antes del concurso general (Reglamento, art. 76).', '&nbsp;'],
        ['La práctica', 'Del 20 al 30 de enero, si es el concurso general (Reglamento, art. 73).', '&nbsp;'],
        ['Los resultados', 'Hasta 20 días hábiles después de la práctica (Reglamento, art. 83).', '&nbsp;'],
        ['La propuesta', 'Tres días para presentarse, desde la notificación por escrito (Reglamento, art. 91).', '&nbsp;']
      ] } },
      { caja: 'idea', html: '✋ <b>Si algo no cuadra:</b> el docente tiene derecho a hacer sus reclamos, en forma individual o gremial, dentro del marco legal y ante las instancias correspondientes <span class="norma">(Reglamento, art. 61)</span>. Guarde copia de todo lo que entregue y de todo lo que le notifiquen.' },
      { h2: '📈 15. Mi camino al 100 %' },
      { p: 'Aprobar es llegar a 75 %. Ganar el puesto es ir antes en el listado. Anote aquí cada intento y lo que le quedó pendiente.' },
      { tabla: { cab: ['Intento', 'Diagnóstico (de 40)', 'Esta práctica (de 40)', 'Evaluación de la misión (%)', 'El tema que me falta'], k: false, filas: [
        ['1', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['2', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['3', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;']
      ] } }
    ],

    /* ───────── Hoja 7: la práctica ───────── */
    [
      { h2: '✍️ 16. Póngase a prueba' },
      { practica: 'completar' },
      { practica: 'vf' }
    ],

    /* ───────── Hoja 8 ───────── */
    [
      { practica: 'seleccion', hasta: 8 }
    ],

    /* ───────── Hoja 9 ───────── */
    [
      { practica: 'seleccion', desde: 9 },
      { practica: 'pareados' },
      { felicitacion: true }
    ]
  ],

  practica: {
    completar: [
      { q: 'Doña Elena sacó 91 % y don Raúl, 88 %. Al adjudicar por el listado va primero ella, porque se sigue de mayor a menor puntaje: en orden ___.', a: 'descendente', ensaya: 'cp-descendente' },
      { q: 'Don Raúl pregunta cuántos puntos le da su maestría. Eso lo dice la tabla con que se califican los méritos: la Tabla de ___ de Méritos.', a: 'Ponderación', ensaya: 'cp-ponderacion' },
      { q: 'Al inscribirse, doña Elena marca que sí acepta cubrir puestos que no son en propiedad mientras llega su turno. Esos puestos temporales son los ___.', a: 'interinatos', ensaya: 'cp-interinatos' },
      { q: 'El aviso de un concurso general salió con diez días hábiles de antelación. Le faltaron cinco: la norma pide ___ días hábiles.', a: '15', ensaya: 'cp-antelacion' },
      { q: 'La directora entra a las aulas, mira cómo se enseña y orienta a sus docentes. De las tres funciones de la Directiva Docente, esa es la de ___.', a: 'supervisión', ensaya: 'cp-supervision' },
      { q: 'A un colega le dieron la dirección de un centro sin concurso y sin que una junta lo seleccionara. Ese nombramiento, hecho al margen de la Ley, no vale: es ___.', a: 'nulo', ensaya: 'cp-nulos' },
      { q: 'Recién nombrada, doña Elena escribe qué va a cambiar para subir la calidad de los servicios de su centro. Es su proyecto de ___.', a: 'mejoras', ensaya: 'cp-mejoras' },
      { q: 'El reclutamiento tiene cuatro momentos. Después de identificar, inscribir y clasificar a los aspirantes viene el último: la ___.', a: 'proposición', ensaya: 'cp-proposicion' },
      { q: 'Una prueba de conocimiento contestada sin un solo error recibe la nota más alta de la escala: ___ %.', a: '100', ensaya: 'cp-escala' },
      { q: 'En el instituto, doña Elena dirige y don Raúl es el subdirector. Para completar la Directiva Docente del centro falta nombrar al ___.', a: 'secretario', ensaya: 'cp-secretario' }
    ],
    vf: [
      { q: 'Ejercer un cargo sin nombramiento ni sueldo no da derecho a ser nombrado en él.', a: true, ensaya: 'tf-ad-honorem' },
      { q: 'Quien deja la dirección de un centro escoge al docente que ocupará su puesto.', a: false, ensaya: 'tf-junta-designa' },
      { q: 'La norma prohíbe usar pruebas estandarizadas para medir la capacidad de dirección.', a: false, ensaya: 'tf-estandarizadas' },
      { q: 'La comisión que califica la prueba psicométrica debe hacerlo sola: no puede pedir apoyo a ningún especialista.', a: false, ensaya: 'tf-psicologo' },
      { q: 'Al adjudicar por el listado, quien obtuvo el puntaje más alto va antes que los demás.', a: true, ensaya: 'tf-quinto-antes' },
      { q: 'Quien aceptó un nombramiento permanente y quiere otro cargo en su misma jornada tiene un camino abierto: obtenerlo legalmente por concurso.', a: true, ensaya: 'tf-misma-jornada' },
      { q: 'El concurso específico tiene sus propias normas, distintas en todo de las del concurso general.', a: false, ensaya: 'tf-mismas-normas' },
      { q: 'Los méritos profesionales de un concursante los califica una oficina, no el propio concursante.', a: true, ensaya: 'tf-meritos-aspirante' },
      { q: 'Cada concursante escoge el lugar donde quiere rendir las pruebas del concurso general.', a: false, ensaya: 'tf-lugar' },
      { q: 'Para participar en un concurso hay que reunir lo que pide el puesto por el que se concursa.', a: true, ensaya: 'tf-requisitos' }
    ],
    seleccion: [
      { q: '¿Cuál de estos concursos NO le corresponde a la junta de su departamento?', o: ['el de docente en servicio estricto', 'el de Técnica Docente', 'el de Directiva Docente', 'el de Directiva Departamental'], a: 3, ensaya: 'mc-organo-directiva' },
      { q: 'Es 5 de febrero y un colega le asegura que el concurso general de este año «es la otra semana». Con la norma en la mano, ¿qué le contesta?', o: ['que es cierto: se efectúa en febrero', 'que ya pasó: se efectúa a finales de enero', 'que se efectúa al cerrar el año lectivo', 'que no tiene fechas fijas'], a: 1, ensaya: 'mc-fechas-general' },
      { q: 'Tres colegas comparan su nota promedio en las pruebas de conocimiento: Ana tiene 74 %, Luis tiene 75 % y Rosa tiene 90 %. ¿Quiénes continúan en el concurso?', o: ['solo Rosa', 'Ana y Luis', 'Luis y Rosa', 'los tres'], a: 2, ensaya: 'mc-72-no-sigue' },
      { q: 'Para un mismo puesto hay tres interesados: don Raúl pidió traslado, doña Elena está en la lista de exonerados y don Mario quedó primero en el concurso. ¿En qué orden se les atiende?', o: ['Raúl, Elena, Mario', 'Mario, Elena, Raúl', 'Elena, Raúl, Mario', 'Raúl, Mario, Elena'], a: 0, ensaya: 'mc-primero-traslados' },
      { q: 'Le notifican por escrito que el puesto es suyo. ¿Qué le conviene hacer para no perderlo?', o: ['esperar a que lo llamen por teléfono', 'presentarse cuando termine el mes', 'pedir un mes de prórroga', 'presentarse a ocuparlo dentro de los tres días siguientes'], a: 3, ensaya: 'mc-tres-dias' },
      { q: 'Doña Elena concursa para directora y su hermana, para maestra de grado. ¿Qué parte del concurso le toca a doña Elena y no a su hermana?', o: ['la prueba de conocimiento', 'la medición de la capacidad técnica, administrativa y de dirección', 'la calificación de títulos', 'la prueba psicométrica'], a: 1, ensaya: 'mc-capacidad' },
      { q: 'La práctica del concurso fue hace 25 días hábiles y los resultados todavía no se publican. ¿Qué puede decirse?', o: ['que ya se pasó el plazo que da la norma', 'que se está en tiempo: el plazo es de 30 días hábiles', 'que se está en tiempo: el plazo es de 60 días hábiles', 'que la norma no pone plazo para publicar'], a: 0, ensaya: 'mc-plazo-resultados' },
      { q: 'Se llamó a concurso específico para subdirector de un instituto y quedó desierto. ¿Quién selecciona entonces, comparando las hojas de vida de los interesados?', o: ['la sociedad de padres de familia', 'el director que deja el puesto', 'la autoridad competente', 'el consejo de maestros'], a: 2, ensaya: 'mc-desierto' },
      { q: 'Don Raúl va de tercero en el listado. Le proponen un puesto lejos de su casa y lo rehúsa por escrito. En la próxima propuesta, ¿quién va antes: él o quien va de cuarto?', o: ['quien va de cuarto, porque don Raúl ya tuvo su turno', 'don Raúl, que vuelve al listado con preferencia sobre los de lugar inferior', 'ninguno: se llama a otro concurso', 'quien viva más cerca del centro'], a: 1, ensaya: 'mc-rehusa-escrito' },
      { q: '¿En cuál de estos casos NO procede un concurso específico?', o: ['surge una vacante de subdirector', 'se crea una plaza con requerimientos especiales', 'un docente quiere subir la nota que ya obtuvo', 'ya no queda en el listado nadie con derecho y surge una vacante'], a: 2, ensaya: 'mc-caso-especifico' }
    ],
    pareados: {
      intro: '<p>Una cada término con lo que diría alguien en esa situación. Las frases son nuestras, no de la norma.</p>',
      columnaA: 'Columna A · El término',
      columnaB: 'Columna B · Lo que alguien dice',
      anchoA: '34%',
      pares: [
        { term: 'Junta Nacional de Selección', def: '«Su solicitud es para un cargo de la Directiva Central: ese concurso lo hacemos nosotros.»', ensaya: 'pr-junta-nacional' },
        { term: 'Junta Distrital de Selección', def: '«La junta del departamento creyó necesario un concurso solo para esta zona, y aquí lo hacemos.»', ensaya: 'pr-junta-distrital' },
        { term: 'Subgerencia de Recursos Humanos Docentes', def: '«Traiga sus diplomas y constancias: aquí se les pone puntaje con la tabla.»', ensaya: 'pr-subgerencia' },
        { term: 'Director Departamental de Educación', def: '«Ya recibí el listado. Me toca adjudicar los puestos de mi jurisdicción y tramitar los nombramientos.»', ensaya: 'pr-director-departamental' },
        { term: 'Secretaría de Educación', def: '«Señores de la junta: estas son las plazas vacantes. Con ellas pueden llamar a concurso.»', ensaya: 'pr-secretaria' },
        { term: 'Junta Nacional de Dirección Docente', def: '«La junta seleccionó a una persona y quieren nombrar a otra. Lo que resolvamos aquí es definitivo.»', ensaya: 'pr-direccion-docente' },
        { term: 'Representante magisterial en una junta', def: '«Vengo por mi organización. Mientras esté aquí, no puedo pasar a ser empleado de la Departamental.»', ensaya: 'pr-representante' },
        { term: 'Concurso fracasado', def: '«Hay que hacerlo otra vez. Nos vemos de aquí a un mes, por lo menos.»', ensaya: 'pr-fracasado' },
        { term: 'Concurso general aprobado en la propia especialidad', def: '«Ya aprobé en enero, en lo mío. Para este cargo de mi misma área no me pueden pedir otro concurso.»', ensaya: 'pr-especialidad' },
        { term: 'Requerimientos especiales de una plaza nueva', def: '«Crearon un puesto que pide algo fuera de lo común: va a concurso específico.»', ensaya: 'pr-plaza-nueva' }
      ]
    }
  },

  felicitacion: '🏅 <b>Ya conoce el camino del concurso, artículo por artículo.</b> Sabe quién lo hace, cuándo procede cada clase de concurso, qué se califica, por qué el 75 % aparece dos veces y en qué orden se adjudica. Lo que sigue es prepararse para lo que el concurso mide: de eso tratan las próximas misiones del área.',

  notaDocente: 'esta ficha acompaña a la misión «El concurso de Directiva Docente», de las Misiones del maestro de M.E.T.A.S, y solo la ve el maestro registrado. Todo lo que afirma sale de dos textos, leídos en diciembre de 2026: el Reglamento General del Estatuto del Docente Hondureño (Acuerdo Ejecutivo 0760-SE-99) y el Estatuto del Docente Hondureño (Decreto 136-97). No sustituye a la convocatoria oficial ni a una asesoría legal: si la convocatoria dice otra cosa, vale la convocatoria. Las fuentes pendientes están en la sección 12 y, con más detalle, en la pestaña Recursos de la misión. En la misión, el diagnóstico de 40 preguntas y la evaluación le dicen, tema por tema, qué le falta para llegar al 100 %.'
};
