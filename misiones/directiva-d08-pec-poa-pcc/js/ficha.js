/* ============================================================
   M.E.T.A.S · Misión D08 · PEC, PCC, POA y planificación estratégica ·
   el bloque de su ficha
   ------------------------------------------------------------
   De aquí sale `fichas/ficha-directiva-d08-pec-poa-pcc.html`. La arma
   `node _dev/arma-ficha.js directiva-d08-pec-poa-pcc`; la ficha no se
   edita a mano. La forma del bloque está en `_privado/PLANTILLA-FICHAS.md`.

   ► ES UNA FICHA DEL MAESTRO (`maestro: true`). La lee un docente que
     se prepara para concursar, no un alumno: lleva el candado
     (`js/solo-docente.js`), le habla de usted, no pide número de lista
     y su última hoja es una pauta para corregirse solo. No va en el
     índice público de fichas: se abre desde Recursos de la misión.

   ► LA PÁGINA DE LA MISIÓN NO CARGA ESTE ARCHIVO. Solo lo lee el armador.

   ► TODA AFIRMACIÓN LLEVA SU NORMA Y SU ARTÍCULO. Se usan cuatro
     reglamentos, los cuatro en `_dev/leyes/` y publicados en La Gaceta
     33,533 del 17 de septiembre de 2014: el de la Gestión de la
     Educación (Acuerdo 1370-SE-2014), el General de la Ley Fundamental
     de Educación (1358-SE-2014), el de Centros Educativos
     (1361-SE-2014) y el de Financiamiento de la Educación Pública
     (1369-SE-2014). Lo que no está en ellos (las partes internas del
     PEC, del POA y del PCC, la guía del PEC, los instructivos, las
     fechas) va en la sección 11 como pendiente y NO se pregunta.

   ► CADA ARTÍCULO, CON SUS PALABRAS. «Plan Anual de Trabajo» (Reglamento
     General, art. 97) no se cambia por POA, y «Plan Educativo de
     Centro» (Reglamento de Centros, art. 65) no se cambia por Proyecto.

   ► LA PRÁCTICA NO ES EL EXAMEN. Cada pregunta de «Póngase a prueba»
     ensaya un dato que el examen pregunta (`ensaya` es la `k` de ese
     dato en `contenido.js`), pero con otra pregunta:
       · el completar parte de una escena del Centro Las Lomas y no de
         la frase de la norma;
       · el verdadero o falso vuelto del revés;
       · la selección cambia el caso o pregunta lo que NO es;
       · pareados de aplicar: el término se une con lo que diría alguien
         en esa situación, no con su definición.
     Las 40 ensayan, una por una, las 40 del banco de las formas 1 a 30.
     Lo vigila `_dev/verifica-ficha-no-copia-examen.js`.

   ► Tres cuidados, que son los del examen:
       · la respuesta de un completar no está escrita en ningún otro
         lugar de la práctica, y cada completar tiene una sola;
       · en la selección la correcta está repartida entre las letras;
       · las siglas van en la Columna A de los pareados y en las
         opciones, no en los enunciados de las demás preguntas.

   ► EL CENTRO Y LAS PERSONAS SON INVENTADOS. El Centro Las Lomas, doña
     Marta y don Julio no existen: son escenas nuestras para aplicar la
     norma.

   ► LA HOJA 6 ES DE TRABAJO: el taller para empezar el PEC del centro
     propio con los cinco aspectos que la norma nombra, y la tabla
     donde se anota cada intento camino al 100 %. Lleva renglones
     altos, para letra de mano.
   ============================================================ */
const FICHA = {
  archivo: 'ficha-directiva-d08-pec-poa-pcc',
  maestro: true,
  mision: 'PEC, PCC, POA y planificación estratégica',
  asignatura: 'Directiva Docente',
  area: 'Concurso de Directiva Docente',
  tema: 'Las herramientas de planificación del centro educativo: qué son el PEC, el POA y el PCC, qué debe especificar el PEC y quién lo elabora, quién aprueba el plan y presupuesto del centro, la planificación estratégica, la gestión por resultados y las funciones de la Dirección Docente. Con un taller para empezar el PEC de su centro',
  qr: 'qr-mision-directiva-d08-pec-poa-pcc.png',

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
    'Nombrar las <strong>herramientas de gestión del centro</strong> y los <strong>ocho instrumentos</strong> del Reglamento General.',
    'Decir <strong>qué debe especificar el PEC</strong>, cómo debe ser y qué le mandan llevar otros artículos.',
    'Explicar <strong>quién elabora el PEC</strong>, con quién, y qué le toca después.',
    'Seguir el <strong>orden en que se aprueba</strong> el plan y presupuesto, del centro al Congreso Nacional.',
    'Citar cada dato con <strong>su norma y su artículo</strong>, y separar lo que es fuente pendiente.'
  ],

  hojas: [
    /* ───────── Hoja 1 ───────── */
    [
      { objetivos: true },
      { caja: 'idea', html: '📜 <b>Cuatro reglamentos de 2014.</b> El de <b>Gestión</b> de la Educación (Acuerdo 1370-SE-2014), el <b>General</b> de la Ley Fundamental de Educación (1358-SE-2014), el de <b>Centros</b> Educativos (1361-SE-2014) y el de <b>Financiamiento</b> de la Educación Pública (1369-SE-2014). Cada dato lleva su artículo, para que usted lo compruebe.' },
      { h2: '🧰 1. Las herramientas del centro' },
      { p: 'El centro educativo es la <strong>primera y principal instancia de gestión</strong> <span class="norma">(Reglamento de Gestión, art. 26)</span>. En él se toman decisiones orientadas a <strong>mejorar el aprendizaje</strong> de los educandos <span class="norma">(Reglamento de Gestión, art. 39)</span>.' },
      { p: 'Para una gestión integral efectiva, la norma nombra como herramientas de planificación el <strong>Proyecto Educativo de Centro (PEC)</strong>, el <strong>Plan Operativo Anual (POA)</strong> y proyectos específicos <strong>con énfasis en el Proyecto Curricular de Centro (PCC)</strong>, y otras herramientas acordes con la gestión educativa contemporánea <span class="norma">(Reglamento de Gestión, art. 3)</span>.' },
      { h2: '📋 2. Dos listas que no son iguales' },
      { tabla: { cab: ['', 'Reglamento de Gestión, art. 26', 'Reglamento General, art. 97'], k: 'normal', filas: [
        ['Las llama', 'Herramientas de gestión', 'Instrumentos de gestión'],
        ['Cuáles son', 'PEC · POA · PCC · Reglamento Interno del Centro · y otros que posteriormente se definan.', 'Plan de gestión por resultados plurianual · Presupuesto por resultados Anual · Plan Anual de Trabajo · PEC · Reglamento Interno · Proyecto Curricular de Centro · Cuadro de distribución de horas y de secciones · Informe Anual de Gestión por Resultados.'],
        ['Qué más dice', 'En ellas van cinco procesos: planificación, organización, dirección, ejecución y control.', 'Son OCHO. Guardan COHERENCIA entre ellos y se formulan, ejecutan y evalúan con la participación de los consejos.']
      ] } }
    ],

    /* ───────── Hoja 2 ───────── */
    [
      { h2: '📘 3. Qué es el PEC y qué debe especificar', pegado: true },
      { p: 'Con el fin de lograr la <strong>formación integral del educando</strong>, cada establecimiento educativo <strong>debe elaborar y poner en práctica</strong> un Proyecto Educativo de Centro que especifique, <strong>entre otros aspectos</strong> <span class="norma">(Reglamento General, art. 98)</span>:' },
      { tabla: { cab: ['', 'Los cinco aspectos que nombra el artículo 98'], filas: [
        ['1', 'Los PRINCIPIOS Y FINES del establecimiento.'],
        ['2', 'Los RECURSOS DOCENTES Y DIDÁCTICOS disponibles y necesarios.'],
        ['3', 'La ESTRATEGIA PEDAGÓGICA.'],
        ['4', 'El REGLAMENTO para docentes y estudiantes.'],
        ['5', 'El SISTEMA DE GESTIÓN.']
      ] } },
      { html: `<div class="dos">
        <div><b>🎯 A qué responde</b>A situaciones y necesidades de los educandos, de la comunidad local, de la región y del país (Reglamento General, art. 98).</div>
        <div><b>✅ Cómo debe ser</b>Concreto, factible y evaluable (Reglamento General, art. 98).</div>
      </div>` },
      { p: 'La norma prevé <strong>estímulos e incentivos</strong> para la investigación y las innovaciones educativas, y para los centros cuyo PEC sea valorado como excelente; se canalizan a la atención de poblaciones en condiciones de pobreza <span class="norma">(Reglamento General, art. 98)</span>.' },
      { caja: 'truco', html: '⏳ <b>Lo que el artículo 98 no nombra.</b> No menciona FODA, misión, visión ni indicadores. Dice «entre otros aspectos», así que la lista está abierta, pero eso no autoriza a atribuirle lo que no dice. Las partes internas del PEC estarían en la guía oficial, que es fuente pendiente.' },
      { h2: '📌 4. Lo que otras normas mandan llevar al PEC' },
      { tabla: { cab: ['Asunto', 'Lo que dice la norma', 'Artículo'], k: 'normal', filas: [
        ['🔁 Reforzamiento', 'Ningún educando continúa al siguiente ciclo sin lograr las competencias y los estándares del anterior: recibe un período de reforzamiento con atención personalizada. El PEC debe contemplar el procedimiento.', 'Reglamento General, art. 49'],
        ['🕐 Horarios diferenciados', 'Las metodologías, formas de gestión y horarios diferenciados que se aprueben según el medio y la población deben reflejarse en el PEC.', 'Reglamento General, art. 54'],
        ['💰 Ingresos propios', 'Los de los centros oficiales se destinan, preferentemente, a proyectos de inversión específicos o a actividades de desarrollo educativo consideradas en el PEC. Son independientes del monto para gastos corrientes y se informa regularmente sobre su ejecución.', 'Reglamento General, art. 111'],
        ['🏗️ Infraestructura', 'El presupuesto anual de infraestructura toma en cuenta las necesidades plasmadas en el PEC de cada centro.', 'Reglamento de Financiamiento, art. 16'],
        ['⚖️ Eficiencia', 'Usar con eficiencia los recursos implica elaborar, ejecutar y evaluar el PEC.', 'Reglamento General, art. 114']
      ] } }
    ],

    /* ───────── Hoja 3 ───────── */
    [
      { caja: 'regla', html: '🔤 <b>Cada norma, con sus palabras.</b> La lista del Reglamento General dice «Plan Anual de Trabajo» y no escribe «POA». El artículo de las funciones de la Dirección Docente dice «Plan Educativo de Centro», no «Proyecto» <span class="norma">(Reglamento de Centros, art. 65)</span>. Otro dice «Proyecto Educativo Institucional» <span class="norma">(Reglamento General, art. 140)</span>. Ninguno dice que sean lo mismo: cítelos como están escritos.' },
      { h2: '✍️ 5. Quién elabora el PEC' },
      { p: 'Es función del personal en función de <strong>Dirección Docente</strong> «elaborar el Plan Educativo de Centro <strong>con la participación de la Comunidad Educativa</strong> y darle <strong>seguimiento</strong> a su ejecución» <span class="norma">(Reglamento de Centros, art. 65)</span>.' },
      { tabla: { cab: ['Quién', 'Qué le toca', 'Artículo'], k: 'normal', filas: [
        ['La Comunidad Educativa', 'Participa de manera organizada en la FORMULACIÓN y en la EJECUCIÓN del PEC, por medio de sus representantes y de los consejos.', 'Reglamento General, art. 145'],
        ['Quiénes la forman', 'Educandos, padres de familia, ex alumnos, organizaciones de la comunidad local y personal directivo, administrativo y docente.', 'Reglamento General, art. 147'],
        ['El docente', 'Lleva a la práctica el Proyecto Educativo Institucional y aporta ideas por medio del Consejo de Maestros y de los consejos.', 'Reglamento General, art. 140'],
        ['Las redes educativas', 'Elaboran además el Proyecto Educativo de Red (PER), con el manual de redes y la guía metodológica del PEC.', 'Reglamento de Centros, art. 61']
      ] } },
      { h2: '📅 6. El POA y el plan de cada año' },
      { p: 'El <strong>Plan Operativo Anual</strong> es la expresión, <strong>para un ejercicio fiscal</strong>, de la planificación estratégica de las entidades públicas: objetivos específicos, actividades y proyectos, metas y resultados, con la <strong>estimación de los recursos</strong> requeridos <span class="norma">(Reglamento de Financiamiento, art. 6)</span>.' },
      { p: 'La planificación operativa anual de todos los niveles <strong>se fundamenta en la del centro educativo, a partir del PEC</strong>. Para elaborarla se aplican el Instructivo de Planificación y Presupuesto, la Matriz de Planificación, el presupuesto asignado y los lineamientos vigentes <span class="norma">(Reglamento de Financiamiento, art. 28)</span>.' },
      { tabla: { cab: ['El plan y presupuesto de…', 'Lo revisa y aprueba…'], filas: [
        ['el centro educativo', 'la DIRECCIÓN DISTRITAL O MUNICIPAL que corresponda.'],
        ['la Dirección Distrital o Municipal', 'la DIRECCIÓN DEPARTAMENTAL.'],
        ['la Dirección Departamental', 'la SECRETARÍA DE EDUCACIÓN, a través de sus dependencias.'],
        ['la Secretaría de Educación', 'Se carga en el SIAFI; la Secretaría de Finanzas lo revisa y lo somete al CONGRESO NACIONAL.']
      ] } },
      { caja: 'regla', html: '🪜 <b>El orden es de abajo hacia arriba</b> <span class="norma">(Reglamento de Financiamiento, art. 28)</span>. El director no aprueba el plan de su propio centro, ni lo envía directo a la Secretaría.' }
    ],

    /* ───────── Hoja 4 ───────── */
    [
      { h2: '🧭 7. La planificación estratégica', pegado: true },
      { p: 'El <strong>Plan Estratégico Institucional (PEI)</strong> concibe las acciones estratégicas del <strong>período de Gobierno</strong> y es el <strong>marco de referencia</strong> para formular el POA de cada ejercicio fiscal <span class="norma">(Reglamento de Financiamiento, art. 6)</span>. Se enmarca en la Visión de País, el Plan de Nación y el Plan de Gobierno vigente <span class="norma">(Reglamento de Financiamiento, art. 26)</span>.' },
      { p: 'Cada nivel de planificación tiene su responsable y su estructura de apoyo <span class="norma">(Reglamento de Financiamiento, art. 25)</span> y su herramienta <span class="norma">(Reglamento de Financiamiento, art. 27)</span>:' },
      { tabla: { cab: ['Nivel', 'Responsable', 'Estructura de apoyo', 'Herramienta'], k: 'normal', filas: [
        ['Centro educativo', 'Director del Centro Educativo', 'Consejo Escolar de Desarrollo (CED)', 'Guía para la Elaboración del PEC. Proyecto Educativo de la Red (PER).'],
        ['Distrito o municipio', 'Director Distrital, Director Municipal', 'COMDE y CODDE', 'Guía Paso a Paso para la Planificación Estratégica y Operativa. Manual de Redes Educativas.'],
        ['Departamental', 'Director Departamental de Educación', 'UPEG y Dirección General Administrativa y Financiera', 'Guía Paso a Paso para la Planificación Estratégica y Operativa.'],
        ['Central', 'Secretario de Estado en el Despacho de Educación', 'Las dos subsecretarías', 'Lineamientos Generales de la Secretaría de Finanzas.']
      ] } },
      { p: 'La Secretaría, en el <strong>nivel central</strong>, consolida los planes y presupuestos de corto, mediano y largo plazo generados desde los centros y las direcciones <span class="norma">(Reglamento de Gestión, art. 11)</span>, y define un <strong>modelo unificado</strong> de planificación, con sus manuales de procedimientos <span class="norma">(Reglamento de Gestión, art. 12)</span>.' },
      { html: `<div class="dos">
        <div><b>💵 Presupuesto de Autogestión</b>Fondos adquiridos por gestiones propias ante organismos públicos o privados (Reglamento de Financiamiento, art. 6).</div>
        <div><b>📆 Presupuesto Plurianual</b>Instrumento de política estratégica de gastos para el mediano plazo (Reglamento de Financiamiento, art. 6).</div>
      </div>` },
      { h2: '📈 8. La gestión por resultados y la rendición de cuentas' },
      { tabla: { cab: ['', 'Lo que dice la norma', 'Artículo'], k: 'normal', filas: [
        ['📈 Por resultados', 'Se centra en generar cambios y resultados OBSERVABLES Y MEDIBLES en los educandos. El presupuesto es parte de ella.', 'Reglamento de Gestión, art. 9; Reglamento General, art. 102'],
        ['🔎 Resultados', 'Son los cambios observables en los educandos y en su entorno inmediato.', 'Reglamento de Financiamiento, art. 6'],
        ['🖥️ Monitoreo', 'La UPEG responde por el diseño, el desarrollo y la aplicación del Sistema de Monitoreo y Evaluación, y da seguimiento a la planificación estratégica, al POA y a los presupuestos.', 'Reglamento de Gestión, arts. 13 y 14'],
        ['🗣️ Rendir cuentas', 'Cada instancia responde en su ámbito. La Secretaría, en todas sus instancias, rinde cuentas a la comunidad educativa y a la Nación.', 'Reglamento de Gestión, arts. 21 y 22'],
        ['🏛️ Instancias externas', 'El Tribunal Superior de Cuentas (TSC), el Instituto de Acceso a la Información Pública (IAIP) y el Consejo Nacional Anticorrupción (CNA).', 'Reglamento de Gestión, art. 19']
      ] } }
    ],

    /* ───────── Hoja 5 ───────── */
    [
      { h2: '⚙️ 9. El centro educativo y los procesos de gestión', pegado: true },
      { p: 'La función fundamental del centro es el logro de <strong>aprendizajes relevantes</strong> y la formación integral de los educandos <span class="norma">(Reglamento General, art. 93)</span>. La gestión se inicia en el centro y finaliza en la Secretaría <span class="norma">(Reglamento General, art. 100)</span>.' },
      { tabla: { cab: ['Proceso de la gestión', 'Lo que dice la norma (Reglamento de Gestión, art. 23)'], filas: [
        ['Pedagógico', 'Sus campos: gestión e implementación curricular; capacitación, en el marco del SINAFOD; supervisión y acompañamiento docente, en el marco del SINASE; y evaluación (Reglamento de Gestión, art. 25).'],
        ['Administrativo', 'Planificación, organización, dirección, ejecución y control.'],
        ['Económico-financiero', 'Asignación, utilización y control de los recursos financieros.'],
        ['Comunitario', 'La Comunidad Educativa se constituye como VEEDORA de la calidad de la educación.']
      ] } },
      { tabla: { cab: ['Característica', 'Lo que dice la norma (Reglamento de Gestión, art. 4)'], filas: [
        ['Descentralizada', 'Para hacer más eficiente la prestación del servicio educativo.'],
        ['Simplificada', 'Reducir, agilizar y dar transparencia a los procesos.'],
        ['Eficiente', 'Relación entre los objetivos esperados y los aprendizajes logrados, con uso óptimo de los recursos.'],
        ['Eficaz', 'La medida en que se alcanzan las metas y los objetivos planificados.'],
        ['Participativa', 'La sociedad se involucra, del diagnóstico a la evaluación.'],
        ['Flexible', 'Diversidad de medios, apoyos y tiempos.'],
        ['Libre de injerencias', 'Políticas partidarias y gremiales.'],
        ['Pertinente', 'Se apropia de la idiosincrasia y de los avances científicos y tecnológicos.']
      ] } },
      { p: 'En cada centro <strong>se deberá</strong> organizar el Consejo Escolar de Desarrollo y <strong>se podrá</strong> organizar la Sociedad de Padres y Madres de Familia <span class="norma">(Reglamento de Gestión, art. 15)</span>. Además se organizan la Asociación de Padres de Familia <span class="norma">(Reglamento de Centros, art. 72)</span> y un Gobierno Escolar por cada nivel y ciclo que se atienda <span class="norma">(Reglamento de Centros, art. 75)</span>.' },
      { h2: '🧑‍💼 10. Las funciones de la Dirección Docente' },
      { p: 'Son trece <span class="norma">(Reglamento de Centros, art. 65)</span>. Dicho en corto: <strong>a)</strong> desarrollar la gestión del centro aplicando la normativa; <strong>b)</strong> elaborar el Plan Educativo de Centro con la Comunidad Educativa y darle seguimiento; <strong>c)</strong> orientar el trabajo del personal docente; <strong>d)</strong> distribuir el recurso humano; <strong>e)</strong> organizar las jornadas laborales; <strong>f)</strong> cuidar las buenas relaciones; <strong>g)</strong> acompañar la labor docente; <strong>h)</strong> procurar la proyección social hacia la comunidad; <strong>i)</strong> coordinar la evaluación permanente de los educandos; <strong>j)</strong> alimentar la información electrónica del centro; <strong>k)</strong> llevar los libros de registro; <strong>l)</strong> mantener actualizado el inventario y responder por los bienes; <strong>m)</strong> participar en la evaluación del desempeño docente.' },
      { p: 'Las direcciones de los centros mantienen una relación <strong>técnico-normativa y técnico-pedagógica</strong> con el nivel central <span class="norma">(Reglamento de Gestión, art. 6)</span> y responden por los recursos financieros para la compra de bienes y servicios, <strong>con apoyo de las instancias de participación comunitaria</strong> <span class="norma">(Reglamento de Gestión, art. 35)</span>.' }
    ],

    /* ───────── Hoja 6: el trabajo de quien estudia ───────── */
    [
      { h2: '⏳ 11. Lo que la norma no dice', pegado: true },
      { caja: 'truco', html: '📌 <b>Fuentes pendientes.</b> Aquí no se afirman ni se preguntan, porque no están en los cuatro reglamentos: las partes internas del PEC más allá de los cinco aspectos del artículo 98 (FODA, misión, visión, indicadores) · las partes del POA de un centro y las del PCC, que la norma solo nombra · la Guía para la Elaboración del PEC, la Guía Paso a Paso, el Instructivo de Planificación y Presupuesto y la Matriz de Planificación, que la norma nombra y no trae · las fechas y los plazos para entregar el PEC o el plan del año · las reformas posteriores a 2014 · el temario del concurso de 2027. Cuando tenga la guía oficial o la convocatoria, créales a ellas.' },
      { h2: '🗂️ 12. Taller: empiece el PEC de su centro' },
      { p: 'Escriba una primera idea para cada aspecto que nombra la norma <span class="norma">(Reglamento General, art. 98)</span>, para el reforzamiento <span class="norma">(Reglamento General, art. 49)</span> y para convocar a la Comunidad Educativa <span class="norma">(Reglamento General, art. 145)</span>. No es el PEC: es su punto de partida.' },
      { html: `<div class="renglones"><div>Principios y fines de mi centro:</div><div>Recursos docentes y didácticos que hay:</div><div>Recursos que hacen falta:</div><div>Nuestra estrategia pedagógica:</div><div>El reglamento para docentes y estudiantes:</div><div>Nuestro sistema de gestión:</div><div>El procedimiento de reforzamiento:</div><div>A quiénes voy a convocar:</div><div>Cómo le daré seguimiento:</div></div>` },
      { caja: 'idea', html: '🔍 <b>Tres preguntas para revisar lo escrito</b> <span class="norma">(Reglamento General, art. 98)</span>: ¿Es <b>concreto</b>? ¿Es <b>factible</b> con lo que el centro tiene? ¿Es <b>evaluable</b>, es decir, se podrá comprobar si se cumplió?' },
      { h2: '📈 13. Mi camino al 100 %' },
      { p: 'La meta no es pasar: es que no le falte nada. Anote aquí cada intento y lo que le quedó pendiente.' },
      { tabla: { cab: ['Intento', 'Diagnóstico (de 40)', 'Esta práctica (de 40)', 'Evaluación de la misión (%)', 'El tema que me falta'], k: false, filas: [
        ['1', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['2', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['3', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;']
      ] } }
    ],

    /* ───────── Hoja 7: la práctica ───────── */
    [
      { h2: '✍️ 14. Póngase a prueba' },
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
      { q: 'En Las Lomas, el Reglamento Interno prohíbe lo que el PEC propone. A esos dos instrumentos les falta guardar ___ entre ellos.', a: 'coherencia', ensaya: 'cp-coherencia' },
      { q: 'Cinco educandos cerraron el ciclo sin lograr las competencias. Antes de continuar reciben un período de ___.', a: 'reforzamiento', ensaya: 'cp-reforzamiento' },
      { q: 'Doña Marta anota cuántas horas da cada docente y a qué grupos. Es el Cuadro de distribución de horas y de ___.', a: 'secciones', ensaya: 'cp-cuadro-secciones' },
      { q: 'Don Julio busca en el Reglamento General el nombre del instrumento de cada año. Lo halla así: Plan Anual de ___.', a: 'Trabajo', ensaya: 'cp-plan-anual-trabajo' },
      { q: 'El plan educativo de Las Lomas quedó escrito en marzo. Cada trimestre, doña Marta revisa cómo va: le da ___.', a: 'seguimiento', ensaya: 'cp-seguimiento' },
      { q: 'Los padres de Las Lomas vigilan la calidad de la educación. La Comunidad Educativa actúa como ___.', a: 'veedora', ensaya: 'cp-veedora' },
      { q: 'Lo que la Secretaría planifica y presupuesta se carga en un sistema de administración financiera, de sigla ___.', a: 'SIAFI', ensaya: 'cp-siafi' },
      { q: 'Un cambio que se nota pero no se puede contar cumple a medias: la norma los quiere observables y ___.', a: 'medibles', ensaya: 'cp-medibles' },
      { q: 'Doña Marta cuenta pupitres, pizarras y libros y lo anota, porque responde por los bienes. Esa lista es el ___.', a: 'inventario', ensaya: 'cp-inventario' },
      { q: 'Los estímulos a la innovación educativa se canalizan a poblaciones que viven en condiciones de ___.', a: 'pobreza', ensaya: 'cp-pobreza' }
    ],
    vf: [
      { q: 'El Reglamento de Gestión admite otras herramientas de gestión que se definan después.', a: true, ensaya: 'tf-otras-herramientas' },
      { q: 'Elaborar el PEC y ponerlo en práctica es un deber de cada establecimiento.', a: true, ensaya: 'tf-pec-obligatorio' },
      { q: 'Los cinco aspectos que nombra el artículo 98 son los únicos que un PEC puede llevar.', a: false, ensaya: 'tf-lista-abierta' },
      { q: 'Lo que un centro oficial gana por su cuenta es independiente de lo que se le asigna para gastos corrientes.', a: true, ensaya: 'tf-ingresos-independientes' },
      { q: 'La primera instancia de gestión del sistema es la oficina departamental, no el centro.', a: false, ensaya: 'tf-primera-instancia' },
      { q: 'La planificación operativa de todos los niveles se fundamenta en la del centro, a partir de su PEC.', a: true, ensaya: 'tf-parte-del-centro' },
      { q: 'Lo que la Secretaría planifica y presupuesta queda aprobado con la sola firma del Secretario.', a: false, ensaya: 'tf-congreso' },
      { q: 'La Secretaría, en todas sus instancias, rinde cuentas a la comunidad educativa y a la Nación.', a: true, ensaya: 'tf-rendir-cuentas' },
      { q: 'Organizar el Consejo de Desarrollo del centro es optativo: cada director decide si lo hace.', a: false, ensaya: 'tf-consejo-escolar' },
      { q: 'Los libros de registro los lleva cada docente, y por su uso no responde nadie.', a: false, ensaya: 'tf-libros-registro' }
    ],
    seleccion: [
      { q: 'En Las Lomas discuten quién debe armar el plan educativo del centro. ¿Quién tiene razón, según el Reglamento de Centros?', o: ['el padre que dice «que lo mande hecho la Departamental»', 'la docente que dice «cada quien hace su parte y se engrapa»', 'el subdirector que dice «le toca a quien ejerce la Dirección Docente, con la comunidad»', 'el vecino que dice «eso lo hace la alcaldía»'], a: 2, ensaya: 'mc-quien-elabora' },
      { q: 'Doña Marta envió lo planificado y presupuestado por Las Lomas directo a la Secretaría de Finanzas, y se lo devolvieron. ¿Qué oficina debió recibirlo primero?', o: ['la Dirección Distrital o Municipal', 'el Congreso Nacional', 'la Presidencia de la República', 'el Tribunal Superior de Cuentas'], a: 0, ensaya: 'mc-aprueba-centro' },
      { q: '¿Cuál de estos aspectos NO está entre los que el Reglamento General nombra para el PEC?', o: ['los principios y fines', 'el sistema de gestión', 'los recursos docentes y didácticos', 'el análisis FODA'], a: 3, ensaya: 'mc-que-especifica' },
      { q: 'Un PEC promete un laboratorio de robótica en un centro sin luz y sin fondos. ¿Cuál de las tres cualidades que pide la norma le falta?', o: ['ser concreto', 'ser factible', 'ser evaluable', 'ser extenso'], a: 1, ensaya: 'mc-como-debe-ser' },
      { q: 'Un documento reúne objetivos, actividades, metas y la estimación de los recursos para un solo ejercicio fiscal. ¿Cuál es, según el Reglamento de Financiamiento?', o: ['el POA', 'el PEI', 'el PER', 'el PCC'], a: 0, ensaya: 'mc-poa-definicion' },
      { q: 'La caseta de Las Lomas dejó dinero. ¿Cuál de estos usos es el que la norma prefiere?', o: ['la fiesta de fin de año', 'un bono para el personal', 'reparar los pupitres, que es una necesidad considerada en el PEC', 'lo que decida quien atiende la caseta'], a: 2, ensaya: 'mc-ingresos-destino' },
      { q: 'De los cinco procesos que van en las herramientas de gestión, doña Marta ya planificó, organizó, dirigió y ejecutó. ¿Cuál le falta?', o: ['el festejo', 'el control', 'la publicidad', 'el archivo'], a: 1, ensaya: 'mc-cinco-procesos' },
      { q: 'El Plan Estratégico Institucional sirve de marco al plan de cada año. ¿Para qué tiempo se concibe?', o: ['para un mes', 'para un trimestre', 'para una década', 'para el período de Gobierno'], a: 3, ensaya: 'mc-pei-marco' },
      { q: '¿Cuál de estos grupos NO nombra el Reglamento General como parte de la Comunidad Educativa?', o: ['los padres de familia', 'los proveedores del centro', 'los ex alumnos', 'el personal administrativo'], a: 1, ensaya: 'mc-comunidad-forman' },
      { q: 'La capacitación de los docentes se regula en el marco de un sistema de sigla SINAFOD. ¿Qué quiere decir esa sigla?', o: ['Sistema Nacional de Formación Docente', 'Sistema Nacional de Fondos Docentes', 'Servicio Nacional de Fomento Deportivo', 'Sistema Nacional de Fiscalización Docente'], a: 0, ensaya: 'mc-sinafod' }
    ],
    pareados: {
      intro: '<p>Una cada término con lo que diría alguien en esa situación. Las frases son nuestras, no de la norma.</p>',
      columnaA: 'Columna A · El término',
      columnaB: 'Columna B · Lo que alguien dice',
      anchoA: '24%',
      pares: [
        { term: 'PEC', def: '«Aquí dice para qué existe este centro y qué fines persigue: es lo primero que se lee.»', ensaya: 'pr-pec-principios' },
        { term: 'PER', def: '«Somos seis centros que trabajamos en red, y este proyecto educativo es de los seis.»', ensaya: 'pr-per' },
        { term: 'UPEG', def: '«En esta unidad diseñamos el sistema con que se monitorea y se evalúa la gestión por resultados.»', ensaya: 'pr-upeg' },
        { term: 'CED', def: '«Somos el consejo del centro: apoyamos al director cuando planifica.»', ensaya: 'pr-ced-apoyo' },
        { term: 'Eficaz', def: '«Nos propusimos diez metas para el año y alcanzamos las diez.»', ensaya: 'pr-eficaz' },
        { term: 'Simplificada', def: '«Antes eran siete firmas y tres viajes; ahora es un trámite corto y a la vista de todos.»', ensaya: 'pr-simplificada' },
        { term: 'SINASE', def: '«Vengo a acompañarla en el aula y a supervisar: mi visita está enmarcada en ese sistema.»', ensaya: 'pr-sinase' },
        { term: 'Flexible', def: '«Como en la corta de café muchos faltan, ofrecemos otros tiempos, otros medios y otros apoyos.»', ensaya: 'pr-flexible' },
        { term: 'Autogestión', def: '«Estos fondos no vinieron del Estado: los conseguimos tocando puertas de organismos públicos y privados.»', ensaya: 'pr-autogestion' },
        { term: 'Gobierno Escolar', def: '«Atendemos dos niveles, así que los alumnos eligieron dos: uno por cada nivel.»', ensaya: 'pr-gobierno-escolar' }
      ]
    }
  },

  felicitacion: '🏅 <b>Ya conoce las herramientas de planificación del centro, artículo por artículo.</b> Sabe qué nombra cada reglamento y con qué palabras, qué debe especificar el PEC, quién lo elabora y con quién, y quién aprueba el plan y presupuesto de quién. Lo que la norma no trae quedó anotado como pendiente: búsquelo en la guía oficial del PEC.',

  notaDocente: 'esta ficha acompaña a la misión «PEC, PCC, POA y planificación estratégica», de las Misiones del maestro de M.E.T.A.S, y solo la ve el maestro registrado. Todo lo que afirma sale de cuatro reglamentos publicados en La Gaceta 33,533 del 17 de septiembre de 2014 y leídos en diciembre de 2026: el de la Gestión de la Educación (Acuerdo 1370-SE-2014), el General de la Ley Fundamental de Educación (1358-SE-2014), el de Centros Educativos (1361-SE-2014) y el de Financiamiento de la Educación Pública (1369-SE-2014). No sustituye a la convocatoria oficial ni a la guía oficial del PEC: si dicen otra cosa, valen ellas. Las fuentes pendientes están en la sección 11 y, con más detalle, en la pestaña Recursos de la misión. En la misión, el diagnóstico de 40 preguntas y la evaluación le dicen, tema por tema, qué le falta para llegar al 100 %.'
};
