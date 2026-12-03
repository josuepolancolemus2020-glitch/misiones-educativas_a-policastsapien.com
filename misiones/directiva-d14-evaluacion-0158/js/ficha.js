/* ============================================================
   M.E.T.A.S · Misión «Evaluación de los aprendizajes y Acuerdo
   0158-SE-2025» (D14) · el bloque de su ficha
   ------------------------------------------------------------
   De aquí sale `fichas/ficha-directiva-d14-evaluacion-0158.html`. La
   arma `node _dev/arma-ficha.js directiva-d14-evaluacion-0158`; la
   ficha no se edita a mano. La forma del bloque está en
   `_privado/PLANTILLA-FICHAS.md`.

   ► ES UNA FICHA DEL MAESTRO (`maestro: true`). La lee un docente que
     se prepara para concursar, no un alumno: lleva el candado
     (`js/solo-docente.js`), le habla de usted, no pide número de lista
     y su última hoja es una pauta para corregirse solo. No va en el
     índice público de fichas: se abre desde Recursos de la misión.

   ► LA PÁGINA DE LA MISIÓN NO CARGA ESTE ARCHIVO. Solo lo lee el armador.

   ► UNA SOLA FUENTE. Todo sale del Acuerdo No. 0158-SE-2025, publicado
     en La Gaceta núm. 36,777 del jueves 27 de febrero de 2025, que está
     en `_dev/leyes/acuerdo-0158-se-2025-evaluacion-ponderacion.pdf`. Se
     leyó en la imagen de cada página, porque sus tablas son imágenes y
     el texto que se copia del PDF las pierde. Cada dato lleva su punto,
     su numeral y su página de La Gaceta. Lo que el acuerdo no trae no
     se afirma ni se pregunta: va en la sección 17.

   ► LA TABLA DE LA FORMACIÓN ESPECÍFICA ES 60, 10, 10 Y 20. Valores y
     actitudes vale 10 ahí, no 5 (el 5 es de la otra tabla de Media).
     Es el dato que más fácil se copia mal: se comprobó en la imagen de
     la página 6.

   ► DOS ESCALAS QUE NO SE MEZCLAN. «En inicio», «En proceso» y «Logro
     previsto» son de Prebásica. «Excelente», «Avanzado», «Básico» e
     «Inicial» son de Básica y Media. Los rangos de puntos van como
     están impresos, en enteros: el acuerdo no dice a qué nivel va una
     nota con decimales, y la ficha tampoco.

   ► NO SE LE INVENTAN FUNCIONES AL DIRECTOR. El acuerdo no trae un
     artículo que diga qué supervisa el director en la evaluación. Las
     escenas de la práctica aplican las reglas del acuerdo a un centro,
     y nada más.

   ► «PARA EL AÑO ESCOLAR 2025». Así lo dice el acuerdo y así se enseña.
     La ficha no dice si sigue vigente después.

   ► LA PRÁCTICA NO ES EL EXAMEN. Cada pregunta de «Póngase a prueba»
     ensaya un dato que el examen pregunta (`ensaya` es la `k` de ese
     dato en `contenido.js`), pero con otra pregunta:
       · el completar parte de una escena o de una cuenta, no de la
         frase del acuerdo;
       · el verdadero o falso vuelto del revés;
       · la selección cambia el caso o pregunta el camino contrario;
       · pareados de aplicar: el término se une con lo que diría alguien
         en esa situación, no con su definición.
     Las 40 ensayan, una por una, las 40 del banco de las formas 1 a 30.
     Lo vigila `_dev/verifica-ficha-no-copia-examen.js`.

   ► EL CENTRO Y LAS PERSONAS SON INVENTADOS. El Centro Educativo Valle
     de Luz, la profesora Lidia y la niña Ana no existen: son escenas
     nuestras para aplicar el acuerdo. Es el mismo centro del
     laboratorio de la misión.

   ► LA HOJA 7 ES DE TRABAJO: el taller para mirar el centro propio con
     el acuerdo en la mano, y la tabla donde se anota cada intento
     camino al 100 %. Lleva renglones altos, para letra de mano.
   ============================================================ */
const FICHA = {
  archivo: 'ficha-directiva-d14-evaluacion-0158',
  maestro: true,
  mision: 'Evaluación de los aprendizajes y Acuerdo 0158-SE-2025',
  asignatura: 'Directiva Docente',
  area: 'Concurso de Directiva Docente',
  tema: 'D14. Lo que dice el Acuerdo 0158-SE-2025 sobre la evaluación y ponderación progresiva de los aprendizajes: las tres funciones de la evaluación, la evaluación cualitativa de Prebásica, las tablas de puntos de Básica y Media, la nota mínima, la recuperación, la materia retrasada, los requisitos de egreso y los niveles de desempeño. Con un taller para aplicarlo en su centro',
  qr: 'qr-mision-directiva-d14-evaluacion-0158.png',

  estilos: `
  /* Dos textos, uno al lado del otro */
  .dos { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; text-align: left; }
  .dos > div { border-radius: 8px; padding: 6px 10px; font-size: 10pt; border: 1.5px solid var(--linea); background: #fff; }
  .dos b { display: block; font-size: 10pt; margin-bottom: 2px; color: var(--materia-osc); }
  /* El numeral y la página que respaldan cada dato: se leen, pero no le quitan el sitio al dato */
  .norma { font-size: 9pt; font-weight: 700; color: var(--materia-osc); white-space: nowrap; }
  /* Las palabras del acuerdo, tal como están impresas */
  .cita { margin: 4px 0; padding: 6px 10px; border-left: 4px solid var(--materia); background: #fff; font-size: 10pt; border-radius: 0 8px 8px 0; }
  /* Los renglones donde se escribe: altos, para letra de mano */
  .renglones { margin: 4px 0; }
  .renglones div { display: flex; align-items: flex-end; gap: 6px; height: 9mm; font-size: 9.5pt; font-weight: 700; color: var(--gris); }
  .renglones div::after { content: ''; flex: 1; border-bottom: 1.5px solid var(--gris); }
  @media print { .dos > div, .cita { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`,

  objetivos: [
    'Decir <strong>qué aprueba el acuerdo</strong>, a quién alcanza y para qué año escolar es obligatorio.',
    'Explicar las <strong>tres funciones</strong> de la evaluación: diagnóstica, formativa y sumativa.',
    'Distinguir la evaluación <strong>cualitativa de Prebásica</strong> de las <strong>tablas de puntos</strong> de Básica y Media.',
    'Aplicar la <strong>nota mínima, la recuperación, la materia retrasada</strong> y los requisitos de egreso.',
    'Citar cada dato con <strong>su numeral y su página</strong>, sin mezclar las dos escalas.'
  ],

  hojas: [
    /* ───────── Hoja 1 ───────── */
    [
      { objetivos: true },
      { caja: 'idea', html: '📜 <b>Una sola fuente.</b> Todo sale del Acuerdo No. 0158-SE-2025 de la Secretaría de Educación, publicado en el Diario Oficial La Gaceta núm. 36,777 del jueves 27 de febrero de 2025. Aquí lo llamamos «el acuerdo». Cada dato lleva su punto, su numeral y su página de La Gaceta, para que usted lo compruebe.' },
      { h2: '📜 1. Qué aprueba el acuerdo' },
      { html: '<div class="cita">«Aprobar la EVALUACIÓN Y PONDERACIÓN PROGRESIVA DE LOS APRENDIZAJES PARA LOS NIVELES DE EDUCACIÓN PREBÁSICA, BÁSICA Y MEDIA EN SUS DIFERENTES MODALIDADES DE ENTREGA Y CENTROS EDUCATIVOS <b>GUBERNAMENTALES Y NO GUBERNAMENTALES</b> del Sistema Nacional de Educación de Honduras, de <b>cumplimiento obligatorio para el año escolar 2025</b>.» <span class="norma">(PRIMERO, pág. 2)</span></div>' },
      { p: 'Lo emite el Secretario de Estado en el Despacho de Educación. Lleva dos fechas: el acuerdo es del <strong>06 de febrero de 2025</strong> y La Gaceta que lo publica es del <strong>jueves 27 de febrero de 2025</strong> <span class="norma">(encabezado, pág. 1)</span>.' },
      { caja: 'regla', html: '📅 <b>Ojo con el año.</b> El acuerdo dice «para el año escolar 2025». Estúdielo así. Esta ficha no dice si sigue vigente después: confírmelo con la convocatoria del concurso.' },
      { h2: '🧭 El acuerdo de un vistazo' },
      { tabla: { cab: ['Punto', 'De qué trata', 'Pág.'], k: 'normal', filas: [
        ['PRIMERO', 'Qué se aprueba, para qué niveles y centros, y para qué año escolar.', '2'],
        ['SEGUNDO', 'Las tres funciones de la evaluación: Diagnóstica, Formativa y Sumativa.', '2 y 3'],
        ['TERCERO', 'Disposiciones específicas por nivel educativo: A. Prebásica, B. Básica y C. Media.', '3 a 7'],
        ['CUARTO', 'Niveles de desempeño en Educación Básica y Media.', '7'],
        ['QUINTO', 'Disposiciones finales: el instructivo y las jornadas de inducción.', '7 y 8'],
        ['SEXTO', 'Lo que el acuerdo deroga.', '8'],
        ['SÉPTIMO', 'Desde cuándo entra en vigencia.', '8']
      ] } }
    ],

    /* ───────── Hoja 2 ───────── */
    [
      { h2: '⚖️ 2. Los cinco considerandos y el POR TANTO', pegado: true },
      { tabla: { cab: ['N.º', 'Qué cita', 'Qué dice el acuerdo de esa norma', 'Pág.'], k: 'normal', filas: [
        ['(1)', 'Artículo 157 de la Constitución de la República', 'La Secretaría tiene la responsabilidad de «organizar, dirigir, supervisar y evaluar la educación».', '1'],
        ['(2)', 'Artículo 137 del Reglamento General de la Ley Fundamental de Educación', 'La evaluación de los aprendizajes «es permanente, sistemática, integral, participativa, flexible, diversificada y formativa».', '1'],
        ['(3)', 'Artículo 159 del mismo Reglamento General', 'La Secretaría «deberá emitir las medidas académico-administrativas que regulen el proceso de evaluación».', '1 y 2'],
        ['(4)', 'Artículo 39, inciso c), del Reglamento de la Secretaría', 'La Dirección General de Currículo y Evaluación diseña los lineamientos generales y los somete a la aprobación del nivel de Dirección Superior.', '2'],
        ['(5)', 'El proceso de actualización curricular', 'Iniciado en el año 2022 en Prebásica, Básica y Media; «conlleva cambios en la evaluación de los aprendizajes».', '2']
      ] } },
      { p: 'El considerando (2) añade que la evaluación «debe funcionar directamente vinculada a mecanismos correctivos y de recuperación de <strong>reacción inmediata</strong>» y que, para los educandos con necesidades educativas especiales, se realiza «de acuerdo a las <strong>adaptaciones curriculares</strong> correspondientes» <span class="norma">(CONSIDERANDO (2), pág. 1)</span>. El acuerdo se emite «en aplicación del <strong>Decreto 266-2013</strong>, que reforma el artículo 28 de la Ley General de la Administración Pública» <span class="norma">(POR TANTO, pág. 2)</span>.' },
      { h2: '🔁 3. Las tres funciones de la evaluación' },
      { p: 'La evaluación de los aprendizajes en Prebásica, Básica y Media «se realizará con fundamento en las funciones <strong>Diagnóstica, Formativa y Sumativa</strong>» <span class="norma">(SEGUNDO, pág. 2)</span>.' },
      { tabla: { cab: ['Función', 'Cuándo', 'Para qué', 'Pág.'], k: 'normal', filas: [
        ['Diagnóstica', 'Al inicio y durante el proceso de desarrollo de actividades educativas.', 'Indaga acerca de los conocimientos previos y factores asociados al aprendizaje, para articularlos con los nuevos y asegurar aprendizajes significativos.', '2'],
        ['Formativa', 'Continuamente, a lo largo del proceso enseñanza-aprendizaje.', 'Contribuye a la adaptación de los procesos didácticos según los progresos y necesidades que se observan. Se espera que el educando se autoevalúe.', '2 y 3'],
        ['Sumativa', 'Al término de un proceso, grado, ciclo o nivel.', 'Su propósito principal es certificar el alcance de los aprendizajes enunciados en las expectativas de logro o competencias.', '3']
      ] } }
    ],

    /* ───────── Hoja 3 ───────── */
    [
      { h2: '🧒 4. Prebásica: se evalúa de manera cualitativa', pegado: true },
      { html: '<div class="cita">«Evaluar de manera <b>cualitativa</b>, integrando criterios pedagógicos de las tres áreas de desarrollo: <b>Personal y social, relación con el entorno, la comunicación y la representación</b>, con el propósito de verificar y favorecer el desarrollo integral de niños y niñas.» <span class="norma">(TERCERO, A, numeral 1, pág. 3)</span></div>' },
      { p: 'Para Prebásica el acuerdo <strong>no trae tabla de puntos ni nota mínima</strong>: eso es de Básica y Media.' },
      { h2: '🧰 5. Prebásica: técnicas e instrumentos' },
      { tabla: { cab: ['Técnica e instrumento', 'Descripción del acuerdo (TERCERO, A, numeral 2, pág. 3)'], k: 'normal', filas: [
        ['Cuaderno de trabajo', 'Se registra las acciones de comportamiento de la niña y el niño ante situaciones o durante algún momento especial.'],
        ['Registro anecdótico', 'Registro de textos escritos o grabados con breves descripciones de incidentes, anécdotas, ocurridas en el aula, en grupo o individual.'],
        ['Observación en actividades de seguimiento', 'Para obtener información acerca de cómo se desenvuelven los niños y las niñas en distintas situaciones a lo largo de la jornada pedagógica.'],
        ['Carpeta, expediente o portafolio', 'Conjunto de evidencias organizadas por el docente: información que aportan los padres, resultados de instrumentos aplicados e información que provean las niñas y los niños (dibujos, gráficos, pinturas, fotografías entre otros).'],
        ['Diálogos evaluativos', 'Conversación que ocurre durante el proceso de enseñanza aprendizaje, al término de una actividad o experiencia de evaluación.'],
        ['Pruebas formativas para 3° grado', 'Verifican trimestralmente el nivel de logro y avances. Utilizarla de forma natural o lúdica, para cuidar las emociones de la niña y el niño.'],
        ['Rúbrica', 'Describe los criterios a evaluar en cada actividad de aprendizaje.']
      ] } },
      { h2: '🪜 6. Prebásica: la escala de valoración y el informe' },
      { p: 'El docente elabora una <strong>rúbrica de verificación de aprendizajes</strong> para registrar los logros alcanzados, con esta escala de valoración del nivel de desarrollo <span class="norma">(TERCERO, A, numeral 3, pág. 4)</span>:' },
      { tabla: { cab: ['Nivel de desarrollo', 'Descripción'], k: 'normal', filas: [
        ['En inicio', 'Están empezando a desarrollar los aprendizajes previstos o evidencia dificultades. Requiere una atención personalizada por el docente o educadora y la familia durante el tiempo que sea necesario.'],
        ['En proceso', 'Evidencia avances en el logro de los aprendizajes previstos. Requiere una atención personalizada por el docente o educadora y la familia durante el tiempo que sea necesario.'],
        ['Logro previsto', 'Evidencia el logro de los aprendizajes previstos en el tiempo programado.']
      ] } },
      { p: '<strong>El informe pedagógico.</strong> «Al finalizar el año escolar <strong>para cada grado</strong>, el docente elabora y entrega, <strong>al padre, madre o tutor</strong> el informe pedagógico que describa las competencias, habilidades, destrezas y conocimientos de las áreas de desarrollo logradas por el educando» <span class="norma">(TERCERO, A, numeral 4, pág. 4)</span>.' }
    ],

    /* ───────── Hoja 4 ───────── */
    [
      { h2: '📊 7. Básica: la Tabla Progresiva de Evaluación y Ponderación', pegado: true },
      { tabla: { cab: ['Ciclo y grados', 'Actividades de aula', 'Actividades extra aula', 'Valores y actitudes', 'Expresiones artísticas, deportivas y humanísticas', 'Exámenes escritos/prácticos', 'Total'], k: 'normal', filas: [
        ['I Ciclo: 1°, 2° y 3°', '45', '10', '10', '5', '30', '100'],
        ['II Ciclo: 4°, 5° y 6°', '35', '10', '10', '5', '40', '100'],
        ['III Ciclo: 7°, 8° y 9°', '25', '10', '10', '5', '50', '100']
      ] } },
      { p: 'Las cuatro primeras columnas de puntos son el <strong>acumulativo</strong> <span class="norma">(TERCERO, B, numeral 1, pág. 4)</span>.' },
      { caja: 'truco', html: '🔎 <b>Cómo se lee.</b> De un ciclo al siguiente, las actividades de aula bajan diez puntos y los exámenes suben diez. Las otras tres columnas no cambian. La cuenta es nuestra; los números son los de la tabla.' },
      { h2: '✅ 8. Básica: nota mínima y evaluación parcial' },
      { html: '<div class="cita">«La nota mínima para aprobación de los educandos será de <b>setenta (70) puntos</b> en <b>cada una de las áreas curriculares y los campos de conocimiento</b>.» <span class="norma">(TERCERO, B, numeral 2, pág. 4)</span></div>' },
      { p: '<strong>Evaluación parcial:</strong> los exámenes escritos y/o prácticos «son aplicables de acuerdo con la naturaleza del campo de conocimiento o área curricular (espacio curricular) y a las competencias que deben evidenciar los educandos en el grado» <span class="norma">(TERCERO, B, numeral 3, pág. 4)</span>. El acuerdo no dice cuántos parciales hay ni cuánto pesa cada uno.' },
      { h2: '🧩 9. Básica: qué se evalúa en cada ciclo' },
      { tabla: { cab: ['Ciclo', 'Lo que dice el acuerdo (TERCERO, B, numerales 4, 5 y 6, pág. 5)'], k: 'normal', filas: [
        ['I Ciclo: inician', 'El desarrollo de las habilidades lingüísticas, números y operaciones básicas iniciales, conocimiento de su entorno y convivencia social. Es necesario desarrollarlas en su mayoría con actividades dentro del aula de clases.'],
        ['II Ciclo: continúan', 'Con el desarrollo y demostración de esas habilidades, evidenciadas mediante evaluaciones teóricas y/o prácticas.'],
        ['III Ciclo: profundizan', 'En las habilidades lingüísticas, lógico matemático, conocimiento científico, alcanzando un mayor grado de autonomía, fortaleciendo la orientación vocacional y preparándolo para el ingreso al nivel de Educación Media.']
      ] } },
      { h2: '🔧 10. Básica: talleres vocacionales del III Ciclo con orientación técnica' },
      { tabla: { cab: ['Actividades de taller/laboratorio', 'Actividades extra aula', 'Valores y actitudes', 'Examen escrito/práctico', 'Total'], k: false, filas: [
        ['30', '10', '10', '50', '100']
      ] } },
      { p: 'Esta tabla <strong>no trae</strong> la columna de expresiones artísticas, deportivas y humanísticas <span class="norma">(TERCERO, B, numeral 7, pág. 5)</span>. En la educación técnica, las actividades de taller/laboratorio «se realizan mediante <strong>procedimientos y proyectos</strong>, con el fin de desarrollar las competencias vocacionales» <span class="norma">(TERCERO, B, numeral 8, pág. 5)</span>.' }
    ],

    /* ───────── Hoja 5 ───────── */
    [
      { h2: '♻️ 11. Básica: recuperación y materia retrasada', pegado: true },
      { html: `<div class="dos">
        <div><b>♻️ Recuperación</b>«Se realiza una vez (1) al finalizar el año escolar y es aplicable a los educandos que no alcanzaron la nota mínima de aprobación (70 puntos).» (TERCERO, B, numeral 9, pág. 5)</div>
        <div><b>📚 Materia retrasada</b>«Los educandos del III ciclo, podrán cursar un área curricular o campo de conocimiento en carácter de retrasada de forma gratuita.» (TERCERO, B, numeral 10, pág. 5)</div>
      </div>` },
      { h2: '🛠️ 12. Media: las dos tablas de ponderación' },
      { tabla: { cab: ['Para qué formación', 'Actividades de aula o de taller/laboratorio', 'Extra aula', 'Valores y actitudes', 'Examen escrito/práctico', 'Total'], k: 'normal', filas: [
        ['Formación de fundamento del Décimo y Undécimo grado de Bachillerato en Ciencias y Humanidades, y formación orientada del Bachillerato Técnico Profesional (numeral 1, págs. 5 y 6)', '35 (aula)', '10', '5', '50', '100'],
        ['Formación específica de la jornada extendida en Décimo, Undécimo y Duodécimo grado de los Bachilleratos Técnico Profesionales, y formación específica de los Bachilleratos en Ciencias y Humanidades con orientación en Música, orientación Militar (numeral 2, pág. 6)', '60 (taller/laboratorio*)', '10', '10', '20', '100']
      ] } },
      { caja: 'regla', html: '⚠️ <b>Dos detalles que se confunden.</b> Valores y actitudes vale 5 en la primera tabla y 10 en la segunda. El examen vale 50 en la primera y 20 en la segunda. El asterisco de «taller/laboratorio*» está en el original, sin nota al pie en la página <span class="norma">(TERCERO, C, numerales 1 y 2, págs. 5 y 6)</span>.' },
      { h2: '🎯 13. Media: nota mínima, competencias, recuperación y retrasada' },
      { tabla: { cab: ['Tema', 'Lo que dice el acuerdo', 'Dónde'], k: 'normal', filas: [
        ['Nota mínima', 'Setenta (70) puntos «en cada uno de los espacios curriculares del plan de estudio».', 'C, numeral 3, pág. 6'],
        ['Enfoque basado en competencias', 'En la educación técnica profesional, taller/laboratorio mediante procedimientos y proyectos, para garantizar al educando «su inserción al campo laboral y continuar estudios en el Nivel de Educación Superior».', 'C, numeral 4, pág. 6'],
        ['Evaluación parcial y recuperación', 'Como en Básica: exámenes escritos y/o prácticos según la naturaleza del espacio curricular, y recuperación una vez (1) al finalizar el año escolar.', 'C, numerales 5 y 6, pág. 6'],
        ['Materia retrasada', 'Los educandos de Media «podrán ser promovidos al grado subsiguiente con un (1) espacio curricular en carácter de retrasada de forma gratuita».', 'C, numeral 7, pág. 6']
      ] } },
      { p: '<strong>Fíjese en las palabras.</strong> Básica dice <strong>áreas curriculares y campos de conocimiento</strong>; Media dice <strong>espacios curriculares del plan de estudio</strong>. En Básica la retrasada es para <strong>cursar</strong> un área o campo, solo en el III ciclo; en Media, para <strong>ser promovido</strong> con un (1) espacio curricular.' }
    ],

    /* ───────── Hoja 6 ───────── */
    [
      { h2: '🎓 14. Media: el último año y los requisitos de egreso', pegado: true },
      { html: `<div class="dos">
        <div><b>⏳ Hasta tres (3) espacios curriculares reprobados</b>Después del proceso de recuperación, el educando del último año de Bachillerato puede completar su trayectoria educativa el año siguiente, «en un periodo de 20 semanas lectivas (6 meses)». (TERCERO, C, numeral 8, pág. 7)</div>
        <div><b>📆 Cuatro (4) o más</b>«El educando que repruebe cuatro (4) o más espacios curriculares, deberá cursarlos de forma anual.» Vale para las modalidades de Científico Humanista y Técnico Profesional. (TERCERO, C, numeral 8, pág. 7)</div>
      </div>` },
      { p: 'Previo a la obtención del título de cualquiera de las modalidades de bachillerato, se aprueban cinco <strong>requisitos de egreso (graduación)</strong> <span class="norma">(TERCERO, C, numeral 9, pág. 7)</span>: <strong>a.</strong> Plan de Estudio; <strong>b.</strong> Evaluación del Himno Nacional; <strong>c.</strong> Seminario-Taller de la Cátedra Morazánica; <strong>d.</strong> Trabajo Educativo Social (TES); <strong>e.</strong> Práctica Profesional (aplicable a BTP).' },
      { h2: '🏅 15. Los niveles de desempeño en Básica y Media' },
      { tabla: { cab: ['Ponderación (puntos)', 'Nivel de desempeño', 'Descripción (CUARTO, pág. 7)'], k: 'normal', filas: [
        ['91 a 100', 'Excelente', 'Aplica los aprendizajes a situaciones variadas, propone soluciones y acciones de mejora; y supera lo esperado en el estándar o en la expectativa de logro evaluado.'],
        ['80 a 90', 'Avanzado', 'Demuestra dominio en su desempeño en los estándares o expectativas de logro evaluadas. Aplica conocimientos, se expresa con lenguaje adecuado a su edad.'],
        ['70 a 79', 'Básico', 'Demuestra un desempeño elemental de la expectativa de logro que se ha evaluado. Muestra avance en su proceso de aprendizaje.'],
        ['Hasta 69', 'Inicial', 'Las evidencias obtenidas demuestran debilidad para el logro del aprendizaje planificado. Requiere reforzamiento constante.']
      ] } },
      { caja: 'regla', html: '⚠️ <b>No mezcle las dos escalas.</b> «En inicio», «En proceso» y «Logro previsto» son de Prebásica. «Excelente», «Avanzado», «Básico» e «Inicial» son de Básica y Media. Los rangos están impresos en números enteros: el acuerdo no dice a qué nivel va una nota con decimales.' },
      { h2: '📌 16. Disposiciones finales, derogación y vigencia' },
      { tabla: { cab: ['Punto', 'Lo que dispone', 'Pág.'], k: 'normal', filas: [
        ['QUINTO, numeral 1', 'La Dirección General de Currículo y Evaluación, a través de las Subdirecciones de Educación Prebásica, Básica y Media, emite en el mes de marzo el instructivo de evaluación de los aprendizajes.', '7'],
        ['QUINTO, numeral 2', 'Publicado el acuerdo y emitido el instructivo, se llevan a cabo jornadas de inducción departamental.', '8'],
        ['SEXTO', 'Deroga el Acuerdo No. 0668-SE-2022 y todo lo relacionado con evaluación de aprendizajes establecido en el Acuerdo No. 2943-SE-2024.', '8'],
        ['SÉPTIMO', 'Entra en vigencia a partir de su publicación en el Diario Oficial «La Gaceta».', '8']
      ] } }
    ],

    /* ───────── Hoja 7: el trabajo de quien estudia ───────── */
    [
      { h2: '📌 17. Lo que el acuerdo no dice', pegado: true },
      { caja: 'truco', html: '📌 <b>Léalo así.</b> No trae un artículo que diga qué supervisa el director en la evaluación. No dice cuántos parciales hay, qué nota se registra después de la recuperación ni a qué nivel va una nota con decimales. El instructivo de marzo no está entre nuestras fuentes, y el temario del concurso de 2027 tampoco. Si la convocatoria le entrega una norma más reciente, créale a ella.' },
      { h2: '🗂️ 18. Taller: mire su centro con el acuerdo en la mano' },
      { p: 'Escriba lo que encuentra hoy en su centro y el numeral con que lo compararía. Es su punto de partida, no un informe.' },
      { html: `<div class="renglones"><div>Los niveles que atiende mi centro:</div><div>La tabla de puntos que le toca a mi grado o ciclo:</div><div>Cuánto vale hoy el examen en mi centro y cuánto dice la tabla:</div><div>Cómo se registra la recuperación y cuándo se hace:</div><div>Un caso de materia retrasada que conozco y su numeral:</div><div>Lo que le explicaría a una familia sobre la nota mínima:</div><div>Una duda que el acuerdo no resuelve y a quién se la consultaría:</div></div>` },
      { h2: '📈 19. Mi camino al 100 %' },
      { p: 'La meta no es pasar: es que no le falte nada. Anote aquí cada intento y lo que le quedó pendiente.' },
      { tabla: { cab: ['Intento', 'Diagnóstico (de 40)', 'Esta práctica (de 40)', 'Evaluación de la misión (%)', 'El tema que me falta'], k: false, filas: [
        ['1', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['2', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['3', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;']
      ] } }
    ],

    /* ───────── Hoja 8: la práctica ───────── */
    [
      { h2: '✍️ 20. Póngase a prueba' },
      { p: 'El Centro Educativo Valle de Luz, la profesora Lidia y la niña Ana son inventados.' },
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
      { q: 'Un colega de Valle de Luz creyó que en 2025 cada centro decidía si aplicaba el acuerdo o no. No era a elección: el punto PRIMERO lo declara de cumplimiento ___.', a: 'obligatorio', ensaya: 'cp-obligatorio' },
      { q: 'El primer día de clases, la profesora Lidia averigua lo que sus educandos ya saben, para unirlo con lo nuevo. Recoge sus conocimientos ___.', a: 'previos', ensaya: 'cp-diagnostica-previos' },
      { q: 'Al cierre del grado, la evaluación sumativa no busca ordenar a los educandos del primero al último. Su propósito principal se dice con otro verbo: ___ lo que alcanzaron.', a: 'certificar', ensaya: 'cp-sumativa-certificar' },
      { q: 'La prueba formativa de Prebásica no se aplica en silencio y con caras serias. Para cuidar las emociones va como un juego: de forma natural o ___.', a: 'lúdica', ensaya: 'cp-ludica' },
      { q: 'La profesora Lidia registra los logros de sus niñas y niños con la escala de valoración. El instrumento que elabora para eso es la ___ de verificación de aprendizajes.', a: 'rúbrica', ensaya: 'cp-rubrica-verificacion' },
      { q: 'En 2° grado de Básica, quite del acumulativo lo que valen las actividades extra aula, los valores y actitudes y las expresiones. Lo que queda, las actividades de aula, son ___ puntos.', a: '45', ensaya: 'cp-primer-ciclo-aula' },
      { q: 'Un educando de 8° grado sacó 69 en Matemáticas y reprobó por un punto. Le faltó llegar a ___.', a: '70', ensaya: 'cp-nota-minima' },
      { q: 'A lo largo de la Educación Básica, el educando necesita cada vez menos que lo lleven de la mano. De sus tres últimos grados, el acuerdo dice que alcanza un mayor grado de ___.', a: 'autonomía', ensaya: 'cp-autonomia' },
      { q: 'Una joven del último año de Bachillerato reprobó dos espacios curriculares después de la recuperación. Los completa el año siguiente en 6 meses, que el acuerdo cuenta como ___ semanas lectivas.', a: '20', ensaya: 'cp-semanas-lectivas' },
      { q: 'Un egresado del Bachillerato Técnico Profesional debe poder continuar estudios o encontrar trabajo. A lo segundo, el acuerdo lo llama inserción al campo ___.', a: 'laboral', ensaya: 'cp-insercion-laboral' }
    ],
    vf: [
      { q: 'Un centro educativo no gubernamental también quedó dentro de lo que el acuerdo aprueba.', a: true, ensaya: 'tf-no-gubernamentales' },
      { q: 'El acuerdo empezó a regir el día de su firma, antes de salir en el Diario Oficial.', a: false, ensaya: 'tf-vigencia-publicacion' },
      { q: 'Según el acuerdo, en la función formativa solo evalúa el docente y del educando no se espera nada.', a: false, ensaya: 'tf-autoevalua' },
      { q: 'En inicio, En proceso y Logro previsto: con esos tres se completa la escala de Prebásica.', a: true, ensaya: 'tf-preb-tres-niveles' },
      { q: 'El informe pedagógico se entrega una sola vez, cuando la niña o el niño termina todo el nivel de Prebásica.', a: false, ensaya: 'tf-informe-cada-grado' },
      { q: 'En Básica, lo que se hace fuera del aula pesa más puntos en 9° grado que en 1° grado.', a: false, ensaya: 'tf-extra-aula-igual' },
      { q: 'Quien reprobó en Básica tiene un solo proceso de recuperación, y es al finalizar el año escolar.', a: true, ensaya: 'tf-recuperacion-veces' },
      { q: 'El nivel de desempeño Avanzado empieza en los 80 puntos.', a: true, ensaya: 'tf-ochenta-avanzado' },
      { q: 'El espacio curricular que un joven de Media lleva en carácter de retrasada no le cuesta dinero.', a: true, ensaya: 'tf-retrasada-media-gratuita' },
      { q: 'El acuerdo marca la Práctica Profesional como aplicable a todas las modalidades de bachillerato, sin distinción.', a: false, ensaya: 'tf-practica-btp' }
    ],
    seleccion: [
      { q: 'Un docente dice que la evaluación le sirve para dejar sin recreo a quien falla. ¿En cuál de las funciones del acuerdo se apoya eso?', o: ['en la diagnóstica', 'en la formativa', 'en la sumativa', 'en ninguna: el acuerdo nombra esas tres y ninguna dice eso'], a: 3, ensaya: 'mc-funcion-que-no' },
      { q: 'Del Acuerdo No. 2943-SE-2024, ¿qué quedó derogado?', o: ['todo, de principio a fin', 'solo lo relacionado con evaluación de aprendizajes', 'nada: sigue entero', 'solo lo que trata de Prebásica'], a: 1, ensaya: 'mc-deroga' },
      { q: 'El informe de Ana, de Prebásica, habla de lo Personal y social y de la comunicación y la representación. ¿Qué área de desarrollo le falta?', o: ['la relación con el entorno', 'la motricidad gruesa', 'el pensamiento numérico', 'ninguna: son solo dos'], a: 0, ensaya: 'mc-areas-desarrollo' },
      { q: 'De las técnicas e instrumentos de Prebásica, ¿cuál verifica cada tres meses cuánto se ha avanzado?', o: ['el cuaderno de trabajo', 'la observación en actividades de seguimiento', 'las pruebas formativas para 3° grado', 'los diálogos evaluativos'], a: 2, ensaya: 'mc-pruebas-trimestre' },
      { q: 'Un niño de Prebásica ya muestra adelantos, pero todavía no llega a lo que se esperaba. ¿Qué nivel de desarrollo le anota su docente?', o: ['En inicio', 'Básico', 'En proceso', 'Logro previsto'], a: 2, ensaya: 'mc-en-proceso' },
      { q: 'Una educanda de 5° grado promedia 85, pero tiene 64 en Ciencias Naturales. ¿Aprobó todo?', o: ['sí: su promedio pasa de la nota mínima', 'no: la nota mínima se pide en cada área curricular y campo de conocimiento', 'sí: basta con aprobar la mayoría', 'no: en ese grado se necesitan 80 puntos'], a: 1, ensaya: 'mc-minima-basica-donde' },
      { q: '¿En qué ciclo de Básica los exámenes escritos/prácticos valen la mitad de los 100 puntos?', o: ['en el I Ciclo', 'en el II Ciclo', 'en el III Ciclo', 'en ninguno de los tres'], a: 2, ensaya: 'mc-tercer-ciclo-examen' },
      { q: 'En la formación específica de la jornada extendida, ¿cuál es la dimensión que más puntos vale?', o: ['las actividades de taller/laboratorio', 'el examen escrito/práctico', 'las actividades extra aula', 'los valores y actitudes'], a: 0, ensaya: 'mc-especifica-taller' },
      { q: 'Un joven del último año reprobó cuatro espacios curriculares después de la recuperación. ¿Cómo los cursa?', o: ['en un periodo de 6 meses', 'de forma anual', 'en un curso de vacaciones', 'ya no puede cursarlos'], a: 1, ensaya: 'mc-ultimo-hasta-tres' },
      { q: 'Una joven de bachillerato aprobó el Plan de Estudio, la Evaluación del Himno Nacional y el Trabajo Educativo Social. De los requisitos comunes de egreso, ¿cuál le falta?', o: ['un examen de admisión', 'un curso de inglés', 'ninguno: ya cumplió todos', 'el Seminario-Taller de la Cátedra Morazánica'], a: 3, ensaya: 'mc-egreso-que-no' }
    ],
    pareados: {
      intro: '<p>Una cada término con lo que diría alguien en esa situación. Las frases son nuestras, no del acuerdo.</p>',
      columnaA: 'Columna A · El término',
      columnaB: 'Columna B · Lo que alguien dice',
      anchoA: '32%',
      pares: [
        { term: 'El artículo 157 de la Constitución', def: '«Lo cita el primer considerando: es la base constitucional de todo lo demás.»', ensaya: 'pr-art-157' },
        { term: 'La Dirección General de Currículo y Evaluación', def: '«A nosotros nos tocaba sacar en marzo el documento que explica cómo aplicar lo aprobado.»', ensaya: 'pr-quien-instructivo' },
        { term: 'El registro anecdótico', def: '«Hoy anoté en dos líneas lo que pasó cuando una niña compartió su merienda.»', ensaya: 'pr-registro-anecdotico' },
        { term: 'La carpeta, expediente o portafolio', def: '«Aquí guardo sus dibujos, lo que me contaron sus padres y lo que arrojaron los instrumentos.»', ensaya: 'pr-portafolio' },
        { term: 'Los diálogos evaluativos', def: '«Cuando terminamos el juego, nos sentamos en ronda a platicar cómo nos fue.»', ensaya: 'pr-dialogos' },
        { term: 'El nivel de desempeño Excelente', def: '«Sacó 95: propuso mejoras por su cuenta y fue más allá de lo que se pedía.»', ensaya: 'pr-excelente-descripcion' },
        { term: 'El nivel de desempeño Inicial', def: '«Sacó 62: hay que apoyarlo de manera constante.»', ensaya: 'pr-inicial-descripcion' },
        { term: 'La sigla TES', def: '«Mi hija ya aprobó el requisito de la letra d: en el centro lo llaman por sus tres iniciales.»', ensaya: 'pr-tes' },
        { term: 'La materia retrasada del nivel medio', def: '«Pasé a undécimo, pero llevo pendiente una clase de décimo.»', ensaya: 'pr-retrasada-media' },
        { term: 'El enfoque de evaluación basado en competencias', def: '«En mi bachillerato técnico me evalúan por lo que sé hacer: seguí cada paso y entregué mi proyecto.»', ensaya: 'pr-enfoque-competencias' }
      ]
    }
  },

  felicitacion: '🏅 <b>Ya conoce el acuerdo, punto por punto y página por página.</b> Sabe qué aprueba y a quién alcanza, cuáles son las tres funciones de la evaluación, cómo se evalúa en Prebásica, cuánto vale cada dimensión en Básica y en Media, con cuánto se aprueba y qué pasa con quien no llega. Las dos escalas quedaron cada una en su nivel, y lo que el acuerdo no dice quedó dicho.',

  notaDocente: 'esta ficha acompaña a la misión «Evaluación de los aprendizajes y Acuerdo 0158-SE-2025», de las Misiones del maestro de M.E.T.A.S, y solo la ve el maestro registrado. Todo lo que afirma sale de una sola fuente, leída página por página en diciembre de 2026: el Acuerdo No. 0158-SE-2025 de la Secretaría de Educación, publicado en el Diario Oficial La Gaceta núm. 36,777 del jueves 27 de febrero de 2025. Las páginas que se citan son las de esa Gaceta (Sección A, de la A.1 a la A.8). El acuerdo se declara obligatorio para el año escolar 2025: esta ficha no afirma que siga vigente después. No sustituye a la convocatoria oficial ni al instructivo de evaluación, que no está entre nuestras fuentes. El centro y las personas de la práctica son inventados.'
};
