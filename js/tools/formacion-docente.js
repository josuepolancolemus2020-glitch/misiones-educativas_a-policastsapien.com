/* ═══════════════════════════════════════════════════════════════
   🎓 MISIONES DEL MAESTRO · formación y actualización docente

   Las misiones del catálogo son para el ALUMNO. Estas son otra cosa:
   son para el maestro que se registra, y nadie más las ve (viven
   dentro de «Herramientas del aula», que se oculta sin sesión, y
   además vuelven a comprobar la cuenta al abrirse).

   QUÉ SE MUESTRA: el TEMARIO COMPLETO, con las misiones que ya se
   pueden abrir y las que vienen. Las que faltan salen marcadas
   «Pronto» y eso se queda así a propósito (decisión del autor): le
   sirve de plan de trabajo a la vista, y al maestro le dice qué viene,
   así vuelve a mirar. Ningún tema promete nada que no vaya a existir.

   ► Para publicar una misión: agregarle
     `url: 'misiones/…/archivo.html'` a ese tema. La tarjeta pasa sola
     de «Pronto» a un botón que abre la misión.

   ► Las áreas están amarradas a las herramientas del aula
     (`herramienta`): así el maestro entiende que la formación no es
     teoría suelta, sino lo que necesita para usar mejor lo que ya
     tiene en la mano. Las dos que pidió el usuario (estrategias y
     leyes educativas) van de primeras. */

const MF_AREAS = [
  /* Va PRIMERA a propósito, antes que las leyes. Las misiones de leyes le dicen
     al maestro qué le exige la norma; esta le enseña la herramienta con la que
     va a cumplirla, y sin eso el resto se queda en teoría. Además resuelve un
     problema real de adopción: el maestro promedio conoce UNA pieza de
     M.E.T.A.S (la misión que le llegó por WhatsApp) y no sabe que existe todo
     lo demás. La propuesta completa, con los argumentos y las advertencias de
     verificación, está en PROPUESTA-MISIONES-METAS-2026.md. */
  {
    k: 'metas',
    chip: '🚀 Dominar M.E.T.A.S',
    titulo: 'Su plataforma, de punta a punta',
    intro: 'No es un curso de botones: es cuántas horas recupera, con qué decide y con qué se ' +
           'respalda. Lo que casi nadie sabe es que M.E.T.A.S no son las misiones: son cuatro ' +
           'piezas que se alimentan entre sí, y el dato se escribe una sola vez.',
    herramienta: 'Todas: Mi aula · Plan de Acción · Evaluaciones · Asistente de padres · Evidencia',
    temas: [
      { t: 'Bienvenido: qué es M.E.T.A.S y por qué existe',
        s: 'El ecosistema completo en un mapa: las misiones del alumno, las herramientas de su aula, el asistente de las familias y su propia formación. Con lo que cada pieza NO hace, y ficha de estudio de diez páginas.',
        url: 'misiones/docente-bienvenida-metas/bienvenida-metas.html' },
      { t: 'M.E.T.A.S y SACE: qué hace cada uno',
        s: 'SACE guarda la nota oficial; aquí es donde esa nota se gana, se sustenta y se explica. La frontera momento por momento del año, para que no haga dos veces el mismo trabajo ni deje sin hacer el obligatorio. Con ficha de estudio de diez páginas.',
        url: 'misiones/docente-metas-sace/metas-sace.html' },
      { t: 'El código de aula: cómo el trabajo del alumno le llega solo',
        s: 'Cinco letras en la pizarra y el avance de sus alumnos aparece en su cuenta. Sin cuentas ni contraseñas para ellos, y sin que usted escriba un nombre dos veces.' },
      { t: 'Decidir con datos, no con impresiones',
        s: 'Del «el grupo va mal» al «siete alumnos en Inicial por el mismo contenido». El Plan de Acción, el análisis de la prueba y la asistencia que avisa antes de la deserción.' },
      { t: 'El asistente de padres: la clave que baja los reclamos',
        s: 'Qué ve la familia con su clave y qué no ve. El padre deja de preguntar cómo va su hijo porque ya lo sabe, y usted recupera la reunión de padres.' },
      { t: 'El papeleo que se hace solo',
        s: 'Una sola lista alimenta colectas con recibo, asistencia, notas, boleta imprimible y el parte del mes. Es también con lo que se rinden cuentas cuando alguien pregunta.' },
      { t: 'Sin internet y sin luz: por qué esto no se cae',
        s: 'El alumno trabaja sin señal y los resultados se envían solos cuando aparece. Cómo instalarla como app, y cómo dar Programación y Robótica sin una sola computadora.' },
    ],
  },
  {
    k: 'leyes',
    chip: '⚖️ Leyes educativas',
    titulo: 'Leyes y normativa educativa',
    intro: 'Lo que la ley le exige y lo que la ley le garantiza. Cada misión citará el ' +
           'documento oficial vigente y traducirá a lenguaje de aula lo que significa para usted.',
    herramienta: '',
    temas: [
      /* Va primera a propósito: sin saber de dónde salió cada regla, la Ley
         Fundamental se estudia de memoria y se olvida. Además es la mitad del
         temario de legislación de un concurso de nombramiento. */
      { t: 'Dos siglos de leyes educativas en Honduras',
        s: 'De la independencia de 1821 a la ley que rige hoy su aula: qué cambió, por qué, y el temario de legislación que cae en los concursos. Con ficha de estudio de diez páginas.',
        url: 'misiones/docente-historia-leyes-educativas/historia-leyes-educativas.html' },
      { t: 'La Ley Fundamental de Educación en el aula',
        s: 'Qué le toca al docente de grado, artículo por artículo: los 200 días, la gratuidad, los ciclos, el currículo y la rendición de cuentas. Con ficha de estudio de diez páginas.',
        url: 'misiones/docente-ley-fundamental-aula/ley-fundamental-aula.html' },
      { t: 'Evaluación: qué manda la norma',
        s: 'Notas, recuperación, alumnos NSP y actas. Para que el Plan de Acción y las Notas SACE salgan como el sistema los pide.' },
      { t: 'Derechos de la niñez en la escuela',
        s: 'Nueve escenas del aula con el Código de la Niñez en la mano: disciplina sin humillar, el deber de informar en 24 horas, evaluación impugnable y niñez que trabaja. Con ficha de estudio de diez páginas.',
        url: 'misiones/docente-derechos-ninez/derechos-ninez.html' },
      { t: 'Estatuto del Docente: sus derechos',
        s: 'Los nueve trámites de su carrera, con su artículo y sus plazos: concurso, propiedad, permuta, traslado, permisos, evaluación y cómo defenderse de una sanción. Con ficha de estudio de diez páginas.',
        url: 'misiones/docente-estatuto-derechos/estatuto-derechos.html' },
      { t: 'Bienes del centro y bienes del docente',
        s: 'Qué dice la norma sobre inventarios, donaciones y reembolsos: lo que respalda su acta de inventario.' },
    ],
  },
  /* EL CONCURSO DE DIRECTIVA DOCENTE. Es un área aparte y no un tema más de
     «Leyes»: quien la abre no viene a actualizarse, viene a prepararse para
     concursar por un puesto de director, subdirector o secretario. Por eso
     sus misiones son de las completas (diagnóstico, laboratorio de casos,
     evaluación en 50 formas y prueba de pensamiento crítico) y no del
     formato corto de las demás Misiones del maestro.

     Regla del área: solo se enseña lo que dice una norma que esté en
     `_dev/leyes/`, con su artículo. Lo que no está ahí (la convocatoria, el
     temario y la fecha de cada año, la Tabla de Ponderación de Méritos, el
     Acuerdo 0707-SE-2022) se anota como fuente pendiente y no se afirma.

     Solo se lista lo que ya existe: los temas que siguen se agregan cuando
     se escriban, para no prometer un temario que nadie ha publicado. */
  {
    k: 'directiva',
    chip: '🏛️ Concurso de Directiva',
    titulo: 'Concurso de Directiva Docente',
    intro: 'Para quien quiere dirigir un centro y va a concursar. Cada misión enseña solo lo que ' +
           'dice la norma, con su artículo, y le dice qué le falta para llegar al 100 %. ' +
           'Lo que la norma no dice se marca como pendiente: aquí no se inventa un temario.',
    herramienta: '',
    temas: [
      { t: 'D01 · Cómo es el concurso de Directiva Docente y cómo se gana',
        s: 'Quién hace el concurso, las dos clases de concurso, qué se califica, el 75 % que aparece dos veces y el orden en que se adjudica. Con diagnóstico de 40 preguntas, casos de director, evaluación en 50 formas, prueba de pensamiento crítico y ficha imprimible.',
        url: 'misiones/directiva-d01-concurso/d01-concurso.html' },
      { t: 'D08 · PEC, PCC, POA y planificación estratégica',
        s: 'Las herramientas de planificación del centro: qué debe especificar el PEC, quién lo elabora y con quién, qué es el POA y quién aprueba el plan y presupuesto de quién. Con diagnóstico de 40 preguntas, un laboratorio para armar el PEC de un centro, evaluación en 50 formas, prueba de pensamiento crítico y ficha imprimible.',
        url: 'misiones/directiva-d08-pec-poa-pcc/d08-pec-poa-pcc.html' },
      /* Esta no lleva número de tema: no sale de un reglamento, sino de UNA
         guía de la Secretaría (la de 2008), y por eso va aparte de D08. */
      { t: 'Cómo se elabora el PEC, según la Guía metodológica de 2008',
        s: 'Los 7 pasos para construir el PEC, en 3 fases, tal como los propone la guía de la Secretaría de Educación de 2008: motivación, diagnóstico, visión, misión y principios, estrategias de acción, instrumentos de regulación, proyectos específicos y evaluación. Cada dato, con su paso y su página. Con diagnóstico de 40 preguntas, un laboratorio que recorre los 7 pasos, evaluación en 50 formas, prueba de pensamiento crítico y ficha imprimible.',
        url: 'misiones/directiva-pec-guia-2008/pec-guia-2008.html' },
      /* D14 sale de UN acuerdo, el 0158-SE-2025. El acuerdo se declara
         obligatorio «para el año escolar 2025»: la misión lo enseña así y
         no dice si sigue vigente después. */
      { t: 'D14 · Evaluación de los aprendizajes y Acuerdo 0158-SE-2025',
        s: 'Cómo se evalúa y cómo se pondera en Prebásica, Básica y Media según el acuerdo publicado en La Gaceta: las tres funciones de la evaluación, la escala de Prebásica, las tablas de puntos por ciclo y por formación, la nota mínima, la recuperación, la materia retrasada, el último año de bachillerato, los requisitos de egreso y los niveles de desempeño. Cada dato, con su numeral y su página. Con diagnóstico de 40 preguntas, casos de director, evaluación en 50 formas, prueba de pensamiento crítico y ficha imprimible.',
        url: 'misiones/directiva-d14-evaluacion-0158/d14-evaluacion-0158.html' },
      /* D03 sale de DOS textos: la Ley (Decreto 136-97) y su Reglamento
         (Acuerdo 0760-SE-99). No es el tema «Estatuto del Docente: sus
         derechos», que está en el área de las leyes: aquel mira el
         Estatuto desde el docente; este, desde quien va a dirigir. Los
         artículos de permisos y sanciones no escriben «el director del
         centro», y la misión no lo pone en su lugar. */
      { t: 'D03 · El Estatuto del Docente visto desde la dirección',
        s: 'El Estatuto del Docente y su Reglamento, leídos desde la silla de quien dirige: ingreso y concurso, quiénes son la Directiva Docente del centro, lo que se prohíbe a las autoridades, la tabla de permisos y su tope de 30 días, ascensos, permutas y traslados, las dos partes de la evaluación, las faltas, las sanciones y la audiencia de descargos. Cada dato dice si es de la Ley o del Reglamento, su artículo y su página. Con diagnóstico de 40 preguntas, laboratorio de casos de director y examen en 50 formas.',
        url: 'misiones/directiva-d03-estatuto/d03-estatuto.html' },
      /* D09 sale de UN texto: el Reglamento de Centros Educativos
         (Acuerdo 1361-SE-2014), sobre todo su artículo 65. El título
         dice «director» porque así se llama el tema; el artículo le
         habla a «El personal en función de Dirección Docente», y la
         misión lo cita así. No trae lista de libros ni perfil de
         competencias: el artículo no los imprime. */
      { t: 'D09 · Funciones y competencias del director; documentación y archivo escolar',
        s: 'El artículo 65 del Reglamento de Centros Educativos, inciso por inciso: las trece funciones del personal en función de Dirección Docente, y lo que dice de los libros de registro, la documentación oficial, el inventario y la información electrónica. Con diagnóstico de 40 preguntas, casos de director, evaluación en 50 formas y ficha imprimible.',
        url: 'misiones/directiva-d09-funciones-archivo/d09-funciones-archivo.html' },
      /* D04 sale de TRES textos: la Ley Fundamental de Educación (Decreto
         262-2011), su Reglamento General (Acuerdo 1358-SE-2014) y el
         Reglamento de Centros Educativos (Acuerdo 1361-SE-2014). No es
         «La Ley Fundamental de Educación en el aula», que está en el área
         de las leyes: aquella mira la Ley desde el docente; esta, desde
         quien va a dirigir. La Ley no escribe «el director»: habla de
         «La Dirección del centro educativo». No repite las trece funciones
         del artículo 65 (eso es D09) ni el PEC, el POA y el PCC (D08), y
         no trae la organización del Consejo de Maestros: ninguna de las
         tres normas la imprime. */
      { t: 'D04 · Ley Fundamental de Educación, su Reglamento General y el Reglamento de Centros Educativos',
        s: 'Las tres normas, leídas desde la silla de quien dirige: los tres componentes y los cuatro niveles del sistema, las siete clasificaciones de los centros educativos, quién gobierna el centro, las dos frases de la gratuidad y los doscientos días de clase. Cada dato, con su norma, su artículo y su página. Con diagnóstico de 40 preguntas, casos de director, evaluación en 50 formas, prueba de pensamiento crítico y ficha imprimible.',
        url: 'misiones/directiva-d04-ley-fundamental/d04-ley-fundamental.html' },
      /* D13 sale de UN documento: el Currículo Nacional Básico completo,
         el de la portada que dice «Año 2003» (69 hojas). No es «CNB, DCNB
         y programación», que está en el área del currículo y trabaja con
         la Versión Sintetizada: aquella dice qué documento es cada uno;
         esta lee el CNB entero desde quien va a dirigir, y cita apartado,
         página impresa y hoja. Avisa que la Ley Orgánica de Educación que
         el CNB llama vigente fue derogada (Ley Fundamental de Educación,
         artículo 90). No repite los niveles según la Ley (eso es D04), ni
         cómo se elabora el PEC (D08), ni las teorías del aprendizaje, ni
         la Constitución: tienen o tendrán su propia misión. */
      { t: 'D13 · Currículo Nacional Básico y estructura del sistema',
        s: 'El Currículo Nacional Básico completo, leído desde la silla de quien dirige: qué es y con qué se opera, sus nueve fundamentos (con el aviso de la ley derogada), los cuatro fines, los once objetivos, los doce principios y las seis políticas, cómo se concreta y se adecua hasta llegar al centro, y sus niveles, áreas, ejes y estándares. Cada dato, con su apartado, su página impresa y su hoja. Con diagnóstico de 40 preguntas, casos de centro, evaluación en 50 formas, ficha imprimible y constancia.',
        url: 'misiones/directiva-d13-cnb/d13-cnb.html' },
    ],
  },
  /* Va entre las leyes y las estrategias a propósito, y ese orden es el
     argumento: la ley dice qué se le exige, el currículo dice QUÉ enseñar, y
     las estrategias dicen cómo. Puesta antes de las leyes parecería que el
     DCNB se elige; puesta después de las estrategias, el maestro ya habría
     aprendido a dar una clase que quizá no corresponde a su grado.

     Se puede escribir con propiedad porque el DCNB entero está en el
     repositorio: `_dev/dcnb/` (Prebásica y los tres ciclos de Básica,
     troceados por área y grado) con los PDF oficiales en `_dev/dcnb-pdf/`.
     Vale aquí la misma regla que en las misiones de leyes: lo que se cite se
     confirma en el PDF, que es el que acredita.

     ⚠️ Educación Media YA entró (BCH y dos BTP), pero sus documentos llevan
     impreso «Versión Preliminar 2025». De ellos se puede tomar lo estructural
     y la aritmética de la programación; NO se cita una competencia ni un
     criterio de evaluación como si fuera norma firme. Y ojo: Media se organiza
     distinto que Básica (espacios curriculares, competencias y criterios, en
     vez de áreas, bloques y expectativas de logro), así que lo que enseñe una
     misión sobre el DCNB de Básica no se traslada solo.

     ⚠️ LA MAQUETACIÓN SE VERIFICA RENDERIZANDO EL PDF. La extracción
     automática de texto devuelve los encabezados de la tabla del DCNB en un
     orden que NO es el visual, y por fiarse de ella la primera misión salió
     publicada diciendo que «Procesos y Actividades Sugeridas» era la columna
     del medio. Es la tercera. Corregido en la misión, en su ficha y en la
     segunda misión del área. */
  {
    k: 'curriculo',
    chip: '📘 El DCNB en su aula',
    titulo: 'El currículo nacional, aterrizado a su grado',
    intro: 'El DCNB no es un libro para el archivo: es la lista de lo que sus alumnos tienen ' +
           'derecho a aprender este año. Estas misiones lo traducen a la clase del lunes, con el ' +
           'documento oficial en la mano y sin pedirle que se lo lea entero.',
    herramienta: 'Plan de Acción · Misiones del catálogo · Parte Mensual',
    temas: [
      /* Primero el mapa: sin saber dónde cae su grado, lo demás son siglas.
         Es además lo que más se pregunta en un concurso de nombramiento. */
      { t: 'CNB, DCNB y programación: quién manda sobre qué',
        s: 'Los cuatro niveles del sistema, los tres ciclos de Básica y las áreas curriculares de cada uno. Dónde cae su grado, qué documento manda cuando dos se contradicen, por qué el Idioma Extranjero entra hasta el II Ciclo, y cómo se pasa del currículo a la jornalización del año. Con ficha de estudio de diez páginas.',
        url: 'misiones/docente-cnb-dcnb-programacion/cnb-dcnb-programacion.html' },
      { t: 'Leer una expectativa de logro sin marearse',
        s: 'Una fila real del DCNB desarmada pieza por pieza: el verbo (que es lo que se evalúa), el objeto, el techo que nadie lee, el componente del énfasis, las tres columnas en su orden y los dos símbolos de contenidos. Con ficha de estudio de diez páginas.',
        url: 'misiones/docente-leer-expectativa/leer-expectativa.html' },
      { t: 'Conceptuales, procedimentales y actitudinales',
        s: 'Los tres tipos de contenido que el DCNB marca con símbolos distintos en cada bloque. Saber cuál está evaluando explica por qué un alumno que «se sabe la teoría» reprueba la práctica.' },
      { t: 'Estándares y expectativas: qué se compara con qué',
        s: 'El estándar dice a dónde debe llegar el país; la expectativa, a dónde su grado. Cómo se relacionan y cuál de los dos le van a pedir cuando llegue una evaluación externa.' },
      { t: 'Programar el año desde el DCNB',
        s: 'Del bloque de contenidos a la jornalización mes por mes, contando los 200 días reales y los parciales. Para que en octubre no le queden tres bloques sin dar.' },
      { t: 'Los ejes transversales no son relleno',
        s: 'Identidad, Trabajo y Democracia Participativa atraviesan todas las áreas. Cómo se trabajan dentro de su clase de Matemáticas o de Sociales, sin inventar una hora aparte.' },
      { t: 'Adecuación curricular: el mismo currículo, otro camino',
        s: 'Lo que el DCNB dice sobre atención a la diversidad, educación especial y multigrado. Qué se puede ajustar de verdad y qué no se toca, con el respaldo normativo por delante.' },
      /* El puente entre el currículo y lo que el maestro ya tiene instalado:
         el catálogo YA está mapeado a grados y meses del DCNB en
         js/data/dcnb-map.js, que es lo que alimenta docenteProgDatos(). */
      { t: 'Del DCNB a una misión: qué darle a su grado esta semana',
        s: 'El catálogo de M.E.T.A.S ya está amarrado a los grados y meses del DCNB. Cómo saber qué misión cubre el contenido que le toca ahorita, y qué hacer con los contenidos que todavía no tienen misión.' },
    ],
  },
  {
    k: 'estrategias',
    chip: '🧠 Estrategias de aula',
    titulo: 'Estrategias de enseñanza',
    intro: 'Técnicas concretas, probadas y de aplicar el lunes. Nada de teoría que no se pueda ' +
           'usar con 43 alumnos y un pizarrón.',
    herramienta: '',
    temas: [
      { t: 'Preguntar mejor: de la memoria al pensamiento',
        s: 'Cómo subir el nivel de sus preguntas para que el alumno explique, compare y justifique.' },
      { t: 'Aula multigrado sin morir en el intento',
        s: 'Organizar dos y tres grados a la vez con rotaciones, monitores y tareas escalonadas.' },
      { t: 'Evaluación formativa en 5 minutos',
        s: 'Saber quién entendió ANTES de la prueba: boleto de salida, semáforo y pizarra rápida.' },
      { t: 'Lectura comprensiva en cualquier materia',
        s: 'Tres rutinas de lectura que sirven igual en Sociales, Naturales y Matemáticas.' },
      { t: 'Convivencia: acuerdos en vez de castigos',
        s: 'Cómo construir normas con el grupo y sostenerlas sin gritar ni humillar.' },
    ],
  },
  {
    k: 'datos',
    chip: '📊 Datos y evaluación',
    titulo: 'Leer los datos de su grupo',
    intro: 'Sus notas ya le están diciendo algo. Estas misiones enseñan a escucharlas.',
    herramienta: 'Plan de Acción · Notas SACE · Parte Mensual',
    temas: [
      { t: 'Del promedio al plan de mejora',
        s: 'Qué hacer con un grupo de promedio 62: agrupar por necesidad y decidir a quién atender primero.' },
      { t: 'Análisis de ítems: qué pregunta falló',
        s: 'Cuando media clase falla el mismo número, el problema fue la clase, no el alumno.' },
      { t: 'Recuperación que sí recupera',
        s: 'Diseñar la semana de recuperación para que el alumno aprenda, no solo para que suba la nota.' },
      { t: 'Asistencia: la señal que avisa antes de la deserción',
        s: 'Leer el patrón de faltas y actuar con la familia mientras todavía se puede.' },
    ],
  },
  {
    k: 'gestion',
    chip: '🏫 Gestión del aula',
    titulo: 'Gestión y papelería sin sufrimiento',
    intro: 'Lo administrativo bien hecho es tiempo que le queda para enseñar, y respaldo el día ' +
           'que alguien pregunte.',
    herramienta: 'Mi aula · Economía · Inventario · Comunicados',
    temas: [
      { t: 'Su expediente de aula, al día todo el año',
        s: 'Qué guardar, cada cuánto y en qué orden para que el cierre de año no sea una noche en vela.' },
      { t: 'Dinero de los padres: rendir cuentas sin sospechas',
        s: 'Colectas, recibos y saldo público. La transparencia se prepara antes, no cuando la exigen.' },
      { t: 'Inventario y propiedad: lo suyo y lo del centro',
        s: 'Cómo levantar el acta, quién debe firmarla y cómo cobrar lo que puso de su bolsillo.' },
      { t: 'Comunicados que sí se leen',
        s: 'Escribir corto, claro y sin ambigüedad para que la casa entienda a la primera.' },
    ],
  },
  {
    k: 'familia',
    chip: '👪 Familia y comunidad',
    titulo: 'Trabajar con las familias',
    intro: 'El maestro solo no alcanza. Estas misiones son para que la casa empuje en la misma dirección.',
    herramienta: 'Asistente de padres · Colectas · Gobierno Escolar',
    temas: [
      { t: 'La reunión de padres que vale la pena',
        s: 'Agenda de 40 minutos, datos a la vista y compromisos escritos en vez de discursos.' },
      { t: 'Dar una mala nota sin romper el puente',
        s: 'Cómo decir «va mal» de manera que la familia ayude en vez de castigar.' },
      { t: 'Enseñar a la familia a usar el asistente',
        s: 'Entregar la clave, mostrar la primera consulta y resolver el «no me aparece nada».' },
      { t: 'Gobierno escolar: ciudadanía de verdad',
        s: 'Convertir la elección en una experiencia cívica y no en un trámite de un día.' },
    ],
  },
  {
    k: 'tecnologia',
    chip: '💻 Tecnología para enseñar',
    titulo: 'Tecnología con sentido pedagógico',
    intro: 'El teléfono como herramienta de aprendizaje, no como distracción, incluso donde se ' +
           'va la luz y no hay señal.',
    herramienta: 'Misiones · Fichas · Campeonísimo · Collage · Evidencia',
    temas: [
      { t: 'Una misión M.E.T.A.S en una clase de 45 minutos',
        s: 'Antes, durante y después: cómo montar la clase alrededor de la misión sin perder el control.' },
      { t: 'Enseñar sin internet ni luz',
        s: 'Plan B real: qué queda funcionando en el teléfono y cómo preparar la clase de contingencia.' },
      { t: 'Evidencia que respalda su trabajo',
        s: 'Fotos, collages y registros: qué archivar para demostrar lo que hizo con su grupo.' },
      { t: 'Inteligencia artificial: usarla sin que le enseñe mentiras al alumno',
        s: 'Qué sirve, qué no, y cómo verificar antes de llevarlo al aula.' },
    ],
  },
];

/* Área mostrada al entrar. NO es la primera de la lista: es la primera que
   tiene algo que se pueda abrir hoy.

   «Dominar M.E.T.A.S» va primera en los chips porque es la puerta de entrada al
   proyecto, pero mientras sus misiones estén en «Pronto» sería un mal recibo:
   el maestro abre el temario y no encuentra nada que tocar. Así que se abre en
   la primera área con misión disponible, y el chip de la nueva queda a la vista
   para que sepa que viene. El día que se publique su primera misión, esta línea
   la elige sola y no hay que tocar nada. */
let _mfArea = (MF_AREAS.find(a => a.temas.some(t => t.url)) || MF_AREAS[0]).k;

function mfEsc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function mfLogueado() {
  try { const d = JSON.parse(localStorage.getItem('METAS_DOCENTE_V1')); return !!(d && d.codigo); }
  catch (_) { return false; }
}

function mfRender() {
  const cont = document.getElementById('mf-content');
  if (!cont) return;
  /* Segundo candado: la vista puede restaurarse al recargar (METAS_NAV_V1)
     aunque la sesión ya no exista. Sin cuenta, no hay temario. */
  if (!mfLogueado()) {
    cont.innerHTML = `
      <div class="mf-hero">
        <div class="mf-hero-ic">🔒</div>
        <div class="mf-hero-t">Solo para el maestro registrado</div>
        <div class="mf-hero-s">Estas misiones son de formación docente. Entra con tu cuenta en la
          Zona Docente y aparecen aquí.</div>
      </div>`;
    return;
  }
  /* El temario se muestra COMPLETO, con sus «Pronto». No es relleno: al autor
     le sirve de plan de trabajo a la vista, y al maestro le dice qué viene,
     así vuelve a mirar. Las que ya se pueden abrir se distinguen solas por su
     etiqueta «Disponible» y su botón. */
  const a = MF_AREAS.find(x => x.k === _mfArea) || MF_AREAS[0];
  const listos = MF_AREAS.reduce((n, x) => n + x.temas.filter(t => t.url).length, 0);

  cont.innerHTML = `
    <div class="mf-hero">
      <div class="mf-hero-ic">🎓</div>
      <div class="mf-hero-t">Aquí el que aprende es usted</div>
      <div class="mf-hero-s">Misiones cortas para su propia actualización: estrategias, leyes
        educativas y lo que necesita para sacarle todo a las herramientas de su aula.
        <strong>Solo las ve el maestro registrado.</strong></div>
      <div class="mf-hero-badge">${listos
        ? (listos === 1 ? '1 misión lista para hoy' : listos + ' misiones listas para hoy') +
          ' · el resto viene en camino'
        : '🚧 En construcción · este es el temario que viene'}</div>
    </div>

    <p class="mf-lead">Toque un área para ver sus temas:</p>
    <div class="mf-chips" id="mf-chips">
      ${MF_AREAS.map(x => `
        <button class="mf-chip ${x.k === a.k ? 'mf-chip-on' : ''}" data-mfarea="${x.k}">${x.chip}</button>`).join('')}
    </div>

    <div class="mf-area">
      <div class="mf-area-t">${mfEsc(a.titulo)}</div>
      <p class="mf-area-s">${mfEsc(a.intro)}</p>
      ${a.herramienta ? `<p class="mf-area-h">🧰 Le sirve para: <strong>${mfEsc(a.herramienta)}</strong></p>` : ''}
      ${a.temas.map(t => `
        <div class="mf-tema ${t.url ? 'mf-tema-listo' : ''}">
          <div class="mf-tema-top">
            <span class="mf-tema-t">${mfEsc(t.t)}</span>
            <span class="mf-tema-badge ${t.url ? 'mf-badge-listo' : ''}">${t.url ? 'Disponible' : 'Pronto'}</span>
          </div>
          <p class="mf-tema-s">${mfEsc(t.s)}</p>
          ${t.url ? `<a class="mf-tema-btn" href="${mfEsc(t.url)}">Abrir la misión →</a>` : ''}
        </div>`).join('')}
    </div>

    <p class="mf-pie">💡 ¿Le falta un tema? Es su plataforma: anote lo que necesita aprender y
      dígalo: estas misiones se construyen con lo que el aula real pide, no con lo que se
      supone que un maestro debería saber.</p>`;

  cont.querySelectorAll('[data-mfarea]').forEach(b =>
    b.addEventListener('click', () => { _mfArea = b.dataset.mfarea; mfRender(); }));
}

function mfAbrir() {
  if (!mfLogueado()) {
    toast('Entra con tu cuenta de maestro: estas misiones son solo para el docente registrado');
    return;
  }
  switchView('view-formacion');
  mfRender();
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('goto-formacion-btn')?.addEventListener('click', mfAbrir);
  document.getElementById('formacion-back-btn')?.addEventListener('click', () => switchView('view-perfil'));
});
