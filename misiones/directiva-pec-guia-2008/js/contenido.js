/* ============================================================
   M.E.T.A.S · Misión «Cómo se elabora el PEC, según la Guía
   metodológica de 2008» · CONTENIDO
   ------------------------------------------------------------
   Aquí solo hay datos: lo que la misión dice, pregunta y guarda. Ni
   una función. Quien pinta las pantallas, lleva el XP y arma el examen
   es el motor compartido (js/motor-mision.js). El laboratorio, el
   diagnóstico y el panel de «qué falta para el 100 %» los pinta
   js/pec-guia-2008-propio.js con los datos de aquí.

   Para corregir un dato de esta misión se toca ESTE archivo y nada más.

   ► PARA QUIÉN ES. Para el docente que se prepara para el Concurso de
     Directiva Docente. Es una Misión del maestro: se abre desde la
     Zona Docente (js/tools/formacion-docente.js, área «directiva») y
     lleva el candado de js/solo-docente.js. No está en el catálogo del
     alumno (js/data/misiones.js) ni en ninguna ruta: lo vigila
     `_dev/verifica-directiva-pec-guia-2008.js`. Se habla de usted.

   ► DE DÓNDE SALE CADA COSA. De UNA sola fuente, guardada en
     `_dev/leyes/guia-metodologica-pec-2008.pdf`: la «Guía metodológica,
     proceso de elaboración del Proyecto Educativo de Centro (PEC)»,
     Secretaría de Educación, Subsecretaría Técnico Pedagógica,
     Dirección General de Servicios Pedagógicos, © 2008. Es una imagen
     sin capa de texto: cada dato de aquí se miró en la hoja.
     Cada pregunta lleva en `norma` la parte de la guía y la página
     IMPRESA de donde sale («Guía del PEC (2008), paso 2, pág. 12»). La
     página impresa es la hoja del PDF menos 2. No se usa el número del
     índice de la guía, que va corrido dos páginas. La sonda comprueba
     que cada página citada sea de la parte que se nombra.

   ► SOLO LA GUÍA. Esta misión no cita los reglamentos de 2014 (los
     Acuerdos 1358, 1361, 1369 y 1370): esos se estudian en la misión
     D08. Donde la guía y un reglamento usan palabras distintas, aquí
     va la palabra de la guía.

   ► LAS PALABRAS DE LA GUÍA, COMO ESTÁN IMPRESAS.
     · La guía imprime «Koonts & Weihrich (1994:123)», con «s». Así se
       cita, y se avisa de que los autores son Koontz y Weihrich.
     · Las dimensiones se escriben como en la página 12: «Pedagógico
       curricular», «Organizativa», «Administrativo financiera»,
       «Comunitaria» y «Convivencial».
     · El Paso 5 nombra tres instrumentos (los dos manuales y el
       Reglamento de Convivencia). El Organigrama aparece solo en el
       ejemplo de estructura del PEC (pág. 54): así se enseña.
     · El proyecto «Caminemos Juntos hacia una Mejor Convivencia» lleva
       como responsable al «Comité Convivencial» en su ficha (pág. 45)
       y al «Comité de Sociales» en el cronograma (pág. 48). No se
       pregunta por ese dato; se avisa en Recursos.

   ► LAS FECHAS SON DE 2008. Las metas al año 2015 (Plan Educación para
     Todos), la visión «Para el año 2015» y los cronogramas con años de
     2003 a 2008 se enseñan como EJEMPLOS de la guía, nunca como metas
     ni fechas vigentes.

   ► TODOS los casos y situaciones son inventados para esta misión. El
     «Centro Educativo Los Pinares» del laboratorio no existe. No hay
     ningún dato de una persona ni de un centro real.

   ► PARA EL QUE EDITE: `_dev/genera-campeonisimo.js` y
     `_dev/genera-materia.js` leen este archivo como texto y buscan
     los bancos por su declaración. Por eso en estos comentarios no se
     escribe una declaración de ejemplo.
   ============================================================ */

// ===================== TEXTOS PROPIOS DE LA MISIÓN =====================
const TEXTOS={
  titulo:'Cómo se elabora el PEC, según la Guía metodológica de 2008',
  emoji:'🧭',
  materia:'Directiva Docente',
  confeti:['#6d28d9','#a78bfa','#b45309','#f59e0b','#fde68a'],
  impresion:{acento:'#6d28d9',fondo:'#f3eeff'},
  rutaEtiqueta:'Secuencia',
  widgetIdentifica:{paso:'Situación',fin:'🎉 ¡Todas las situaciones resueltas!'},
  tareaIdentifica:['Copie cada situación en su cuaderno. Escriba al lado en qué paso de la guía se resuelve y en qué página está.','<strong>Ejemplo:</strong> El equipo ya priorizó los problemas y quiere saber de dónde vienen. → <span style="color:var(--jade);font-weight:700;">Paso 2, diagrama causa-efecto, pág. 20</span>'],
  tareaClasifica:{instruccion:'Copie la siguiente tabla en su cuaderno y complétela con cada situación.',columnas:['Situación','¿Qué propone la guía?','Paso y página','¿Quién lo hace?','¿Qué queda escrito?']},
  diploma:['Todavía falta: vuelva a la guía y repita el diagnóstico.','Va por buen camino. Repase los 7 pasos y sus fases.','Ya domina lo principal. Ahora vaya por los puntos que faltan.','Muy bien. Repase lo que falló hasta que no falle nada.','¡Domina los 7 pasos de la guía del PEC! Siga con la próxima misión.']
};

// ===================== IDENTIDAD Y GUARDADO =====================
const SAVE_KEY='directiva_pec_guia_2008_v1';
const MXP=200;
const TOTAL_SECTIONS=14;

// ===================== LOGROS =====================
const ACHIEVEMENTS={
  primer_quiz:{icon:'🧭',label:'Primer quiz de la guía del PEC superado'},
  flash_master:{icon:'🃏',label:'Todas las tarjetas de la guía exploradas'},
  clasif_pro:{icon:'🗂️',label:'Distingue lo que dice la guía de lo que no dice'},
  id_master:{icon:'🔍',label:'Buen ojo para la palabra exacta'},
  reto_hero:{icon:'🏆',label:'Reto de los pasos superado'},
  nivel3:{icon:'🩺',label:'¡Sabe diagnosticar! Nivel 3'},
  nivel5:{icon:'📊',label:'¡Evalúa el PEC! Nivel 6'},
  widgets_master:{icon:'🧩',label:'Pasos, dimensiones e instrumentos dominados'}
};

// ===================== NIVELES =====================
const lvls=[{t:0,n:'Aspirante 🌱'},{t:25,n:'Se motiva 🔥'},{t:55,n:'Diagnostica 🩺'},{t:90,n:'Traza el rumbo 🌟'},{t:130,n:'Define estrategias 🎯'},{t:165,n:'Evalúa el PEC 📊'},{t:190,n:'Listo para dirigir 🏛️'}];

// ===================== TARJETAS =====================
// Cada tarjeta dice el paso y la página impresa de la guía.
const fcData=[
  {w:'PEC',a:'📘 <strong>Proyecto Educativo de Centro.</strong> Herramienta de planificación estratégica que guía la transformación del centro educativo para la implementación del Currículo Nacional y el logro de las metas educativas. <em>Guía del PEC (2008), paso 1, pág. 09.</em>'},
  {w:'Investigación acción',a:'🔎 <strong>El método de la guía.</strong> Un proceso de reflexión de la problemática que se desea mejorar, con trabajo cooperativo y amplia participación de todos los actores educativos. <em>Guía del PEC (2008), Introducción, pág. 03.</em>'},
  {w:'Los 7 pasos',a:'🪜 <strong>Motivación, Diagnóstico, Visión, Misión y Principios de Gestión, Estrategias de Acción, Instrumentos de Regulación, Proyectos Específicos y Evaluación del PEC.</strong> <em>Guía del PEC (2008), paso 7, pág. 52.</em>'},
  {w:'Las 3 fases',a:'🧭 <strong>I:</strong> contextualización y determinación de necesidades (pasos 1 y 2). <strong>II:</strong> definición del objeto de transformación (paso 3). <strong>III:</strong> definición de estrategias de transformación (pasos 4 a 7). <em>Guía del PEC (2008), paso 7, pág. 53.</em>'},
  {w:'Diagnóstico',a:'🩺 <strong>«La aplicación de la investigación social a la realidad educativa</strong> con el fin de descubrir, evaluar y explicar la situación concreta y predecir su evolución probable, a menos que se intervenga para modificarla» (Fernández, 2001:17). <em>Guía del PEC (2008), paso 2, pág. 11.</em>'},
  {w:'Dimensiones de la gestión',a:'🖐️ <strong>Son cinco:</strong> Pedagógico curricular, Organizativa, Administrativo financiera, Comunitaria y Convivencial. <em>Guía del PEC (2008), paso 2, pág. 12.</em>'},
  {w:'Nudos críticos',a:'🪢 <strong>Los principales problemas del centro.</strong> Se priorizan por cada dimensión de la gestión: son los que se van a intervenir con el PEC. <em>Guía del PEC (2008), paso 2, pág. 19.</em>'},
  {w:'FODA',a:'🧮 <strong>Fortalezas, Oportunidades, Debilidades y Amenazas.</strong> Técnica que se puede aplicar para un análisis más completo de cómo está el centro. <em>Guía del PEC (2008), paso 2, pág. 18.</em>'},
  {w:'Visión',a:'🌟 <strong>Una imagen mental de un futuro estado posible y deseable de la organización.</strong> Imaginable, deseable, factible, flexible y comunicable; la máxima aspiración de toda la comunidad educativa. <em>Guía del PEC (2008), paso 3, pág. 23.</em>'},
  {w:'Misión',a:'⭐ <strong>Le permite al centro definir quién es y hacia dónde debe enfocar sus energías.</strong> Ayuda a construir la identidad institucional. Se elabora con la estrella de la misión. <em>Guía del PEC (2008), paso 3, págs. 24 y 25.</em>'},
  {w:'Principios de gestión',a:'⚖️ <strong>Valores fundamentales, no negociables.</strong> Deben ser respetados y fortalecidos por los miembros de la organización. Son propios de la institución y le dan su sello característico. <em>Guía del PEC (2008), paso 3, pág. 26.</em>'},
  {w:'Estrategias de acción',a:'🎯 <strong>Comprenden los objetivos generales, los objetivos estratégicos y los programas o compromisos de acción</strong> con que se intervienen los nudos críticos priorizados. <em>Guía del PEC (2008), paso 4, pág. 27.</em>'},
  {w:'Compromiso de acción',a:'🤝 <strong>Manifestación consciente de los sujetos que desean comprometerse</strong> en acciones encaminadas a resolver una causa crítica de un nudo crítico de la gestión. Es un auto compromiso, no una delegación de los Directivos. <em>Guía del PEC (2008), paso 4, pág. 28.</em>'},
  {w:'Instrumentos de regulación',a:'📏 <strong>Los manuales de organización y funciones, el reglamento de convivencia y los manuales de procedimientos administrativos.</strong> <em>Guía del PEC (2008), paso 5, pág. 31.</em>'},
  {w:'PCC',a:'📚 <strong>Proyecto Curricular de Centro.</strong> Proyecto específico que ayuda a concretar las señas de identidad del centro plasmadas en el PEC. Se elabora para un período de 3 a 5 años y se revisa anualmente. <em>Guía del PEC (2008), paso 6, págs. 37 y 38.</em>'},
  {w:'Proyectos de mejoramiento',a:'🛠️ <strong>Proyectos específicos elaborados en el marco del PEC,</strong> orientados a buscar soluciones a problemáticas identificadas en las diferentes dimensiones de la gestión del centro. <em>Guía del PEC (2008), paso 6, pág. 45.</em>'},
  {w:'Evaluación del PEC',a:'📊 <strong>Evaluaciones de proceso y de resultados.</strong> En el ejemplo: cada año se elabora el POA con los compromisos de acción que aún no se han cumplido; reuniones mensuales y, al finalizar el año, evaluación de resultados. <em>Guía del PEC (2008), paso 7, pág. 51.</em>'}
];

// ===================== QUIZ =====================
const qzData=[
  {q:'¿Qué es el PEC para la guía? (Guía del PEC, 2008, paso 1, pág. 09)',o:['a) Un informe que se entrega al cerrar el año','b) Una herramienta de planificación estratégica que guía la transformación del centro','c) Un reglamento para sancionar faltas','d) Un formato para pedir fondos'],c:1},
  {q:'¿Con quién se construye el PEC? (paso 1, pág. 09)',o:['a) Con una empresa consultora','b) Solo con el director','c) Con la participación de la comunidad escolar','d) Solo con el personal administrativo'],c:2},
  {q:'¿Cómo se llama el Paso N.º 1 de la guía? (paso 1, pág. 07)',o:['a) Nos motivamos','b) Diseñemos los proyectos específicos','c) Definimos las estrategias de acción','d) Elaboramos el diagnóstico del centro educativo'],c:0},
  {q:'¿Cuántas dimensiones básicas hay que atender en un centro educativo? (paso 2, pág. 12)',o:['a) Dos','b) Tres','c) Cuatro','d) Cinco'],c:3},
  {q:'La visión debe pretender ser la máxima aspiración, ¿de quién? (paso 3, pág. 23)',o:['a) De los directivos','b) De toda la comunidad educativa','c) Del docente más antiguo','d) De quien financia al centro'],c:1},
  {q:'¿Qué son los principios de gestión? (paso 3, pág. 26)',o:['a) Trámites administrativos','b) Metas de matrícula','c) Valores fundamentales, no negociables','d) Sanciones para las faltas'],c:2},
  {q:'¿Qué comprenden las estrategias de acción? (paso 4, pág. 27)',o:['a) Objetivos generales, objetivos estratégicos y programas o compromisos de acción','b) Solo el presupuesto del año','c) Los horarios y los turnos','d) La lista de útiles'],c:0},
  {q:'¿Cuál de estos NO es un instrumento de regulación del Paso 5? (paso 5, pág. 31)',o:['a) El manual de organización y funciones','b) El reglamento de convivencia','c) El manual de procedimientos administrativos','d) El histograma de indicadores'],c:3},
  {q:'En el ejemplo del Paso 7, ¿cada cuánto se elabora el POA con los compromisos de acción que aún no se han cumplido? (paso 7, pág. 51)',o:['a) Cada mes','b) Cada año','c) Cada cinco años','d) Una sola vez'],c:1}
];

// ===================== CLASIFICA =====================
const classGroups=[
  {label:['Lo dice la guía','No lo dice'],headA:'📗 Lo dice la guía de 2008',headB:'✗ La guía no dice eso',colA:'sip',colB:'nop',
   words:[{w:'El PEC se construye con la participación de la comunidad escolar',t:'sip'},{w:'El PEC lo redacta la Dirección por su cuenta',t:'nop'},{w:'Los 7 pasos se agrupan en 3 fases',t:'sip'},{w:'Los pasos para construir el PEC son diez',t:'nop'},{w:'Los principios de gestión son no negociables',t:'sip'},{w:'Los principios se cambian cuando conviene',t:'nop'},{w:'El PCC se elabora para un período de 3 a 5 años',t:'sip'},{w:'El PCC se elabora cada mes',t:'nop'},{w:'El PEC es a largo plazo',t:'sip'},{w:'El diagnóstico es una pérdida de tiempo',t:'nop'}]},
  {label:['Visión','Misión'],headA:'🌟 Es de la visión',headB:'⭐ Es de la misión',colA:'vis',colB:'mis',
   words:[{w:'Imagen mental de un futuro estado posible y deseable',t:'vis'},{w:'Le permite al centro definir quién es',t:'mis'},{w:'Imaginable, deseable, factible, flexible y comunicable',t:'vis'},{w:'Se elabora con una estrella de seis preguntas',t:'mis'},{w:'Puede llevar o no la fecha de cumplimiento',t:'vis'},{w:'Ayuda a construir la identidad institucional',t:'mis'},{w:'Pretende impregnar entusiasmo en torno a un gran desafío',t:'vis'},{w:'Responde ¿quiénes somos? y ¿qué hacemos?',t:'mis'},{w:'Es la máxima aspiración de toda la comunidad educativa',t:'vis'},{w:'Dice hacia dónde enfocar las energías del centro',t:'mis'}]},
  {label:['Pedagógico curricular','Administrativo financiera'],headA:'📚 Variable de la dimensión Pedagógico curricular',headB:'🧾 Variable de la dimensión Administrativo financiera',colA:'ped',colB:'adm',
   words:[{w:'Metodología del aprendizaje',t:'ped'},{w:'Recursos materiales y financieros',t:'adm'},{w:'Formas de evaluación',t:'ped'},{w:'Formas y procedimientos administrativos',t:'adm'},{w:'Liderazgo pedagógico',t:'ped'},{w:'Planificación estratégica y operativa',t:'adm'},{w:'Acompañamiento docente',t:'ped'},{w:'Monitoreo, seguimiento y evaluación de las metas',t:'adm'},{w:'Conocimientos previos de los alumnos',t:'ped'},{w:'Proyectos desarrollados',t:'adm'}]},
  {label:['Reglamento de Convivencia','Manual de Procedimientos'],headA:'🤝 Va en el ejemplo de Reglamento de Convivencia',headB:'🗃️ Va en el ejemplo de Manual de Procedimientos Administrativos',colA:'reg',colB:'man',
   words:[{w:'Deberes de los miembros de la comunidad educativa',t:'reg'},{w:'Matrícula de alumnos',t:'man'},{w:'Derechos de los miembros de la comunidad educativa',t:'reg'},{w:'Certificaciones de estudio',t:'man'},{w:'Prohibiciones',t:'reg'},{w:'Ingresos de alumnos de otros centros',t:'man'},{w:'Faltas leves, graves y muy graves',t:'reg'},{w:'Rectificación de nombres',t:'man'},{w:'Sanciones',t:'reg'},{w:'Responsable de la ejecución y de la aprobación',t:'man'}]}
];

// ===================== IDENTIFICA =====================
// `c` es la posición de la palabra que hay que tocar, contando desde cero.
const idData=[
  {s:['El','PEC','es','el','proyecto','macro','de','la','institución.'],c:5,busca:'la palabra que dice que es el proyecto grande, el que abarca a los demás'},
  {s:['La','visión','es','imaginable,','deseable,','factible,','flexible','y','comunicable.'],c:5,busca:'la palabra que dice que se puede lograr'},
  {s:['Los','principios','de','gestión','son','valores','fundamentales,','no','negociables.'],c:8,busca:'la palabra que dice que no se cambian por conveniencia'},
  {s:['El','diagnóstico','parte','de','un','análisis','exhaustivo','de','las','dimensiones.'],c:6,busca:'la palabra que dice que no deja nada sin revisar'},
  {s:['El','PCC','se','revisa','anualmente.'],c:4,busca:'la palabra que dice cada cuánto se revisa'},
  {s:['Motivación,','Diagnóstico','y','Visión','son','pasos','de','la','guía.'],c:1,busca:'el nombre del paso 2'},
  {s:['El','objetivo','estratégico','es','un','resultado','esperado.'],c:5,busca:'la palabra que dice qué es un objetivo estratégico'},
  {s:['Las','dimensiones','son','Pedagógico','curricular,','Organizativa,','Comunitaria','y','Convivencial,','entre','otras.'],c:8,busca:'la dimensión del clima social, las relaciones y la cultura organizacional'}
];

// ===================== COMPLETA =====================
const cmpData=[
  {s:'La sigla PEC quiere decir Proyecto ___ de Centro.',opts:['Educativo','Económico','Estratégico'],c:0},
  {s:'La guía organiza la construcción del PEC en ___ pasos.',opts:['cinco','siete','diez'],c:1},
  {s:'Los 7 pasos se agrupan en ___ fases.',opts:['dos','cuatro','tres'],c:2},
  {s:'El Paso N.º 2 es elaborar el ___ del centro educativo.',opts:['diagnóstico','presupuesto','horario'],c:0},
  {s:'Los principales problemas del centro se llaman también nudos ___.',opts:['ciegos','críticos','sueltos'],c:1},
  {s:'La estrella de la misión trae ___ preguntas.',opts:['tres','cuatro','seis'],c:2},
  {s:'El PCC se elabora para un período de ___ años.',opts:['3 a 5','1 a 2','8 a 10'],c:0},
  {s:'El Paso N.º 7 define cómo se va a ___ el PEC.',opts:['imprimir','evaluar','archivar'],c:1}
];

// ===================== WIDGETS =====================
// «Ponlo en orden»: los pasos van escritos en el orden correcto; el motor los baraja.
const ordenaData=[
  {label:'Los 7 pasos para construir el PEC, en el orden de la guía (Guía del PEC, 2008, paso 7, pág. 52)',steps:['Motivación','Diagnóstico','Visión, Misión y Principios de Gestión','Estrategias de Acción','Instrumentos de Regulación','Proyectos Específicos','Evaluación del PEC']},
  {label:'Las partes del ejemplo de estructura de un PEC, de la I a la VII (paso 7, pág. 54)',steps:['Datos Generales','Diagnóstico','Misión, Visión y Principios de Gestión','Estrategias de acción','Instrumentos de Regulación','Proyectos Específicos','Evaluación del PEC']},
  {label:'El camino del diagnóstico en el Paso 2 (paso 2, págs. 14 a 21)',steps:['Organizarse en equipos con tareas, responsables, tiempo y recursos','Recoger la información y tabularla','Compartir los hallazgos en plenaria','Hacer el árbol de fortalezas y debilidades','Priorizar los nudos críticos por dimensión','Analizar causas, efectos y soluciones','Definir la estructura del informe de diagnóstico']}
];
// «¿De qué paso se habla?»
const describeData=[
  {desc:'Se reúnen docentes y directivos, reflexionan sobre las metas educativas y deciden a quiénes invitarán al equipo de construcción del PEC.',ans:'Paso 1',opts:['Paso 1','Paso 3','Paso 5','Paso 7']},
  {desc:'Los equipos investigan los antecedentes del centro y una dimensión de la gestión, y traen los resultados tabulados.',ans:'Paso 2',opts:['Paso 4','Paso 2','Paso 6','Paso 1']},
  {desc:'Se responde ¿hacia dónde queremos ir? y se elabora la lista de principios que guiarán al centro.',ans:'Paso 3',opts:['Paso 2','Paso 5','Paso 3','Paso 7']},
  {desc:'Se escriben los objetivos generales, los objetivos estratégicos y los compromisos de acción para resolver los nudos críticos.',ans:'Paso 4',opts:['Paso 1','Paso 6','Paso 3','Paso 4']},
  {desc:'En 3 equipos se elabora una propuesta de manuales y de reglamento de convivencia.',ans:'Paso 5',opts:['Paso 5','Paso 2','Paso 7','Paso 4']},
  {desc:'Se decide cuáles alternativas de solución son proyectos de mejoramiento y se elabora un cronograma de ejecución.',ans:'Paso 6',opts:['Paso 3','Paso 6','Paso 1','Paso 5']},
  {desc:'En plenaria se definen las formas de evaluación del PEC y los tiempos en que se realizarán.',ans:'Paso 7',opts:['Paso 4','Paso 2','Paso 7','Paso 6']},
  {desc:'Se hace el árbol de fortalezas y debilidades y se puede aplicar la técnica del FODA.',ans:'Paso 2',opts:['Paso 5','Paso 3','Paso 6','Paso 2']}
];
// «¿En qué dimensión va?»: la variable, como está en el diagrama de la página 13.
const emparejaData=[
  {term:'Acompañamiento docente (Guía del PEC, 2008, paso 2, pág. 13)',resp:'Pedagógico curricular',opts:['Pedagógico curricular','Organizativa','Comunitaria','Convivencial']},
  {term:'Formas y procedimientos administrativos (paso 2, pág. 13)',resp:'Administrativo financiera',opts:['Convivencial','Administrativo financiera','Pedagógico curricular','Comunitaria']},
  {term:'Clima social del centro (paso 2, pág. 13)',resp:'Convivencial',opts:['Organizativa','Comunitaria','Convivencial','Administrativo financiera']},
  {term:'Coordinaciones y alianzas establecidas (paso 2, pág. 13)',resp:'Organizativa',opts:['Pedagógico curricular','Convivencial','Comunitaria','Organizativa']},
  {term:'Participación de las familias en el proceso de aprendizaje (paso 2, pág. 13)',resp:'Comunitaria',opts:['Comunitaria','Administrativo financiera','Organizativa','Pedagógico curricular']}
];
// «¿De qué instrumento o proyecto se habla?»
const situacionData=[
  {term:'Permite que cada miembro tenga claro lo que se espera de él y el tipo de comunicación y relaciones con los demás.',resp:'Manual de Organización y Funciones',opts:['Manual de Organización y Funciones','Reglamento de Convivencia','Proyecto Curricular de Centro','Cronograma de proyectos']},
  {term:'Regula las acciones administrativas del centro: establece los requisitos e indica los responsables de su ejecución y aprobación.',resp:'Manual de Procedimientos Administrativos',opts:['Reglamento de Convivencia','Manual de Procedimientos Administrativos','Informe de diagnóstico','Proyecto de mejoramiento']},
  {term:'Busca reducir a un mínimo razonable los conflictos derivados de las interacciones diarias entre los miembros de la comunidad educativa.',resp:'Reglamento de Convivencia',opts:['Manual de Organización y Funciones','Proyecto Curricular de Centro','Reglamento de Convivencia','Árbol de fortalezas y debilidades']},
  {term:'Da respuesta a las preguntas ¿qué enseñar?, ¿por qué, cuándo y cómo enseñar? y ¿qué evaluar y cómo?',resp:'Proyecto Curricular de Centro',opts:['Manual de Procedimientos Administrativos','Estrella de la misión','Diagrama causa-efecto','Proyecto Curricular de Centro']},
  {term:'Se elabora en el marco del PEC para buscar soluciones a problemáticas identificadas en las dimensiones de la gestión.',resp:'Proyecto de mejoramiento',opts:['Proyecto de mejoramiento','Reglamento de Convivencia','Manual de Organización y Funciones','Histograma de indicadores']},
  {term:'Cuadro que dice, de cada proyecto, su dimensión, su responsable y sus años de ejecución.',resp:'Cronograma de proyectos',opts:['Informe de diagnóstico','Cronograma de proyectos','Manual de Procedimientos Administrativos','Estrella de la misión']}
];

// ===================== RETO FINAL =====================
const retoPairs=[
  {label:['Paso 2','Paso 4'],btnA:'🩺 Es del diagnóstico (paso 2)',btnB:'🎯 Es de las estrategias (paso 4)',colA:'dia',colB:'est',
   words:[{w:'Árbol de fortalezas y debilidades',t:'dia'},{w:'Objetivos generales',t:'est'},{w:'Técnica del FODA',t:'dia'},{w:'Objetivos estratégicos',t:'est'},{w:'Histograma de indicadores',t:'dia'},{w:'Compromisos de acción',t:'est'},{w:'Nudos críticos priorizados',t:'dia'},{w:'Definición de estrategia de Koonts & Weihrich',t:'est'},{w:'Diagrama causa-efecto',t:'dia'},{w:'Cuadro de problema, objetivo estratégico y compromiso',t:'est'}]},
  {label:['Paso 5','Paso 6'],btnA:'📏 Es del paso 5',btnB:'🛠️ Es del paso 6',colA:'cin',colB:'sei',
   words:[{w:'Manual de Organización y Funciones',t:'cin'},{w:'Proyecto Curricular de Centro',t:'sei'},{w:'Reglamento de Convivencia',t:'cin'},{w:'Proyecto Educativo de Supervisión',t:'sei'},{w:'Manual de Procedimientos Administrativos',t:'cin'},{w:'Proyecto de Aprendizaje en Servicio',t:'sei'},{w:'Faltas leves, graves y muy graves',t:'cin'},{w:'Proyectos de mejoramiento',t:'sei'},{w:'Tres equipos para proponer los instrumentos',t:'cin'},{w:'Cronograma de proyectos',t:'sei'}]},
  {label:['Está','No está'],btnA:'✓ Está en la estructura del PEC',btnB:'✗ No está',colA:'sie',colB:'noe',
   words:[{w:'Datos Generales',t:'sie'},{w:'Horario de clases',t:'noe'},{w:'Diagnóstico',t:'sie'},{w:'Lista de útiles',t:'noe'},{w:'Estrategias de acción',t:'sie'},{w:'Inventario de pupitres',t:'noe'},{w:'Instrumentos de Regulación',t:'sie'},{w:'Calendario de exámenes',t:'noe'},{w:'Evaluación del PEC',t:'sie'},{w:'Menú de la merienda',t:'noe'}]}
];

// ===================== GENERADOR DE TAREAS =====================
// Situaciones inventadas. El tipo dice en qué paso de la guía se resuelve.
const identifyTaskDB=[
  {s:'Un director nuevo quiere empezar el PEC y no sabe a quién reunir primero.',type:'Paso 1, Nos motivamos: reunión de docentes y directivos (Guía del PEC, 2008, pág. 07)'},
  {s:'Un docente dice que no hace falta diagnóstico porque «ya conocemos la realidad».',type:'Paso 2: la guía lo considera sumamente grave (pág. 12)'},
  {s:'Un equipo no sabe qué variables investigar en la dimensión Comunitaria.',type:'Paso 2: diagrama de las dimensiones de la gestión escolar (pág. 13)'},
  {s:'La comisión tiene los indicadores de tres años y no sabe cómo presentarlos.',type:'Paso 2: tabla y gráfico de barras por cada indicador (pág. 16)'},
  {s:'La plenaria ya tiene los problemas priorizados y quiere saber de dónde vienen.',type:'Paso 2: diagrama causa-efecto (pág. 20)'},
  {s:'El centro no sabe cómo redactar su misión.',type:'Paso 3: la estrella de la misión (pág. 25)'},
  {s:'Hay objetivos estratégicos escritos, pero nadie se ha comprometido a nada.',type:'Paso 4: los compromisos de acción (pág. 28)'},
  {s:'Nadie sabe qué requisitos pide el centro para una certificación de estudio.',type:'Paso 5: Manual de Procedimientos Administrativos (pág. 33)'},
  {s:'Un proyecto de mejoramiento no tiene quién responda por él.',type:'Paso 6: cada proyecto específico con su equipo responsable (pág. 48)'},
  {s:'El PEC se terminó y nadie sabe cómo se le dará seguimiento.',type:'Paso 7: evaluaciones de proceso y de resultados (pág. 51)'}
];
const classifyTaskDB=[
  {w:'El centro no tiene PEC',gen:'Motivarse y organizarse para elaborarlo',n:'Paso 1, págs. 07 a 10',g:'Docentes y directivos; después, toda la comunidad',t:'La fecha de la próxima reunión y a quiénes se invita'},
  {w:'Nadie conoce los indicadores del centro',gen:'Revisar los libros de registro de los últimos tres años',n:'Paso 2, pág. 16',g:'La comisión que investiga ese aspecto',t:'Una tabla y un gráfico de barras por indicador'},
  {w:'Hay una lista larga de problemas',gen:'Priorizar los nudos críticos por dimensión',n:'Paso 2, pág. 19',g:'La plenaria, con lo que investigaron los equipos',t:'El cuadro de problemas por dimensión'},
  {w:'El centro no sabe hacia dónde va',gen:'Construir la visión en equipos y consensuarla en plenaria',n:'Paso 3, págs. 23 y 24',g:'Padres, madres, alumnos, docentes y directivos',t:'La visión'},
  {w:'Hay reprobación alta en primer grado',gen:'Formular un objetivo estratégico y sus compromisos de acción',n:'Paso 4, págs. 28 y 29',g:'Los equipos de trabajo',t:'El cuadro de problema, objetivo estratégico y compromiso'},
  {w:'Hay conflictos diarios entre miembros de la comunidad',gen:'Elaborar el Reglamento de Convivencia',n:'Paso 5, pág. 34',g:'Uno de los 3 equipos, con consenso en plenaria',t:'El reglamento, con deberes, derechos, prohibiciones, faltas y sanciones'},
  {w:'Hay soluciones acordadas, pero sin plan',gen:'Diseñar proyectos de mejoramiento con equipo responsable',n:'Paso 6, pág. 48',g:'Los equipos',t:'Cada proyecto y el cronograma de ejecución'},
  {w:'El PEC ya está escrito',gen:'Definir las formas y los tiempos de evaluación',n:'Paso 7, pág. 51',g:'La plenaria',t:'La parte VII del documento: Evaluación del PEC'}
];
const completeTaskDB=[
  {s:'El PEC es una herramienta de planificación ___.',opts:['estratégica','mensual','contable'],ans:'estratégica'},
  {s:'La guía usa la metodología de investigación ___.',opts:['acción','básica','de mercado'],ans:'acción'},
  {s:'El paso 1 de la guía se llama «Nos ___».',opts:['evaluamos','motivamos','despedimos'],ans:'motivamos'},
  {s:'Las dimensiones básicas de la gestión son ___.',opts:['tres','siete','cinco'],ans:'cinco'},
  {s:'La visión es una imagen mental de un ___ estado posible y deseable.',opts:['futuro','pasado','actual'],ans:'futuro'},
  {s:'Los principios de gestión son valores fundamentales, no ___.',opts:['escritos','negociables','conocidos'],ans:'negociables'},
  {s:'El objetivo estratégico es un ___ esperado.',opts:['gasto','castigo','resultado'],ans:'resultado'},
  {s:'El PEC es el proyecto ___ de la institución.',opts:['macro','menor','secreto'],ans:'macro'},
  {s:'El PCC se revisa ___.',opts:['cada diez años','anualmente','nunca'],ans:'anualmente'},
  {s:'Los 7 pasos se agrupan en ___ fases.',opts:['cinco','dos','tres'],ans:'tres'}
];
const explainQuestions=[
  {q:'Escriba de memoria los 7 pasos de la guía y diga a qué fase pertenece cada uno.',ans:'1 Motivación y 2 Diagnóstico: I fase, contextualización y determinación de necesidades. 3 Visión, Misión y Principios de Gestión: II fase, definición del objeto de transformación. 4 Estrategias de Acción, 5 Instrumentos de Regulación, 6 Proyectos Específicos y 7 Evaluación del PEC: III fase, definición de estrategias de transformación (Guía del PEC, 2008, paso 7, págs. 52 y 53).'},
  {q:'Explique con sus palabras por qué la guía considera grave decidir sin diagnóstico. Use el ejemplo del médico.',ans:'Porque a partir de un análisis muy superficial se toman las decisiones que definen la vida del centro. El médico que, con solo los síntomas externos, diagnostica malaria y da el tratamiento a un paciente que tenía tifoidea, daña al paciente: eso y más les pasa a los niños, las niñas y los jóvenes con las decisiones de los adultos (Guía del PEC, 2008, paso 2, pág. 12).'},
  {q:'Nombre las cinco dimensiones de la gestión y diga de qué trata cada una.',ans:'Pedagógico curricular: todo lo relacionado con la enseñanza y el aprendizaje. Organizativa: estructura organizativa y funciones de cada organización del centro. Administrativo financiera: administración de los recursos humanos, financieros, materiales, tiempo y espacio. Comunitaria: relación escuela-familia y comunidad. Convivencial: clima social, relaciones y cultura organizacional (Guía del PEC, 2008, paso 2, pág. 12).'},
  {q:'¿Qué cinco cualidades debe tener la visión y de quién debe ser la máxima aspiración?',ans:'Imaginable, deseable, factible, flexible y comunicable. Debe pretender ser la máxima aspiración, no de los directivos, sino de toda la comunidad educativa (Guía del PEC, 2008, paso 3, pág. 23).'},
  {q:'Escriba las seis preguntas de la estrella de la misión.',ans:'¿Quiénes somos? ¿Qué hacemos? ¿Qué objetivos generales desempeñamos? ¿A quiénes queremos beneficiar? ¿Qué actividades principales tenemos? ¿Por qué o cuál es nuestra razón de ser? (Guía del PEC, 2008, paso 3, pág. 25).'},
  {q:'Diga la diferencia entre objetivo general, objetivo estratégico y compromiso de acción.',ans:'El objetivo general es el propósito que se desea alcanzar en correspondencia con la visión y la misión. El objetivo estratégico es un resultado esperado, factible y desafiante, que se formula a partir de un problema. El compromiso de acción es la manifestación consciente de quienes se comprometen a realizar acciones para resolver una causa crítica de ese problema (Guía del PEC, 2008, paso 4, pág. 28).'},
  {q:'¿Qué instrumentos de regulación nombra el Paso 5 y cuál añade el ejemplo de estructura del PEC?',ans:'El Paso 5 nombra los manuales de organización y funciones, el reglamento de convivencia y los manuales de procedimientos administrativos (pág. 31). El ejemplo de estructura de un PEC añade el Organigrama en la parte V, Instrumentos de Regulación (Guía del PEC, 2008, paso 7, pág. 54).'},
  {q:'Explique cómo se evalúa el PEC en el ejemplo del Paso 7.',ans:'Con evaluaciones de proceso y de resultados. Cada año se elabora el POA tomando del PEC los compromisos de acción que aún no se han cumplido; su cumplimiento se evalúa con reuniones mensuales, y al finalizar el año se hace una evaluación de resultados. La Dirección elabora instrumentos para evaluar los logros, hacer los ajustes necesarios y tomar las medidas requeridas (Guía del PEC, 2008, paso 7, pág. 51).'}
];

// ===================== SOPA DE LETRAS =====================
// Las celdas de cada palabra están medidas: lo comprueba _dev/verifica-sopas.js.
// Van sin tilde, como en toda sopa: VISION, MISION, DIAGNOSTICO.
const sopaSets=[
  {size:10,grid:[
    ['E','S','T','R','A','T','E','G','I','A'],
    ['J','F','T','S','G','U','L','J','A','I'],
    ['E','B','A','I','V','O','A','L','N','A'],
    ['G','U','H','S','B','F','D','V','H','U'],
    ['M','F','B','R','E','C','C','I','V','M'],
    ['J','L','A','V','I','S','A','S','S','D'],
    ['P','R','I','N','C','I','P','I','O','S'],
    ['O','B','V','C','N','U','D','O','S','P'],
    ['V','F','L','U','D','P','F','N','H','S'],
    ['S','F','O','H','M','I','S','I','O','N']
  ],words:[
    {w:'PRINCIPIOS',cells:[[6,0],[6,1],[6,2],[6,3],[6,4],[6,5],[6,6],[6,7],[6,8],[6,9]]},
    {w:'ESTRATEGIA',cells:[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,9]]},
    {w:'VISION',cells:[[3,7],[4,7],[5,7],[6,7],[7,7],[8,7]]},
    {w:'MISION',cells:[[9,4],[9,5],[9,6],[9,7],[9,8],[9,9]]},
    {w:'NUDOS',cells:[[7,4],[7,5],[7,6],[7,7],[7,8]]},
    {w:'FASES',cells:[[1,1],[2,2],[3,3],[4,4],[5,5]]},
    {w:'ARBOL',cells:[[5,2],[4,3],[3,4],[2,5],[1,6]]}
  ]},
  {size:12,grid:[
    ['M','P','C','M','D','S','V','D','M','C','E','H'],
    ['H','R','O','O','A','L','N','I','B','V','V','C'],
    ['D','O','M','T','H','H','C','A','I','T','A','O'],
    ['I','Y','P','I','F','U','G','G','N','A','L','N'],
    ['M','E','R','V','F','F','C','N','S','M','U','V'],
    ['E','C','O','A','G','F','D','O','I','A','A','I'],
    ['N','T','M','C','T','A','L','S','G','N','C','V'],
    ['S','O','I','I','G','G','J','T','P','U','I','E'],
    ['I','S','S','O','J','G','H','I','J','A','O','N'],
    ['O','B','O','N','O','O','B','C','E','L','N','C'],
    ['N','J','P','S','D','V','A','O','C','T','B','I'],
    ['D','F','N','I','J','E','B','F','N','L','A','A']
  ],words:[
    {w:'DIAGNOSTICO',cells:[[0,7],[1,7],[2,7],[3,7],[4,7],[5,7],[6,7],[7,7],[8,7],[9,7],[10,7]]},
    {w:'MOTIVACION',cells:[[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[6,3],[7,3],[8,3],[9,3]]},
    {w:'CONVIVENCIA',cells:[[1,11],[2,11],[3,11],[4,11],[5,11],[6,11],[7,11],[8,11],[9,11],[10,11],[11,11]]},
    {w:'EVALUACION',cells:[[0,10],[1,10],[2,10],[3,10],[4,10],[5,10],[6,10],[7,10],[8,10],[9,10]]},
    {w:'PROYECTOS',cells:[[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1]]},
    {w:'COMPROMISO',cells:[[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[7,2],[8,2],[9,2]]},
    {w:'DIMENSION',cells:[[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],[10,0]]},
    {w:'MANUAL',cells:[[4,9],[5,9],[6,9],[7,9],[8,9],[9,9]]}
  ]}
];

// ===================== EXAMEN CONCEPTUAL =====================
// Reglas con que se escribió (las mide _dev/verifica-examen-sin-pistas.js):
//  · UN DATO, UNA PREGUNTA. Cada dato de la guía sale en una sola
//    pregunta de los ocho bancos: por eso ninguna regala otra.
//  · PREGUNTAS OPERATIVAS donde se puede: ponen a quien estudia a
//    construir el PEC de un centro y le piden lo que propone la guía.
//    Las situaciones son inventadas.
//  · Las respuestas del completar no se escriben en ninguna otra
//    pregunta. `acc` guarda maneras de escribir esa misma respuesta.
//  · Las palabras son las de la guía: sus dimensiones, sus pasos y sus
//    ejemplos, como están impresos.
//  · `tema`, `norma` y `estudia` no los pinta el examen: los usa el
//    panel de «qué falta para el 100 %» (js/pec-guia-2008-propio.js)
//    para decir, de cada fallo, de qué tema es, en qué página de la
//    guía está y dónde se estudia. Los temas son los cuatro de
//    `temasDirectiva`. `norma` guarda aquí la parte y la página
//    impresa de la guía (el campo conserva el nombre que usa el panel).
const evalTFBank=[
  {q:'Según la guía, el PEC lo construye la Dirección por su cuenta y después lo presenta a la comunidad escolar.',a:false,k:'tf-participacion',tema:'base',norma:'Guía del PEC (2008), paso 1, pág. 09',estudia:'Guía (Aprende): Qué es el PEC según la guía'},
  {q:'La guía considera sumamente grave tomar, a partir de un análisis muy superficial, las decisiones que definen la vida del centro educativo.',a:true,k:'tf-analisis-superficial',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 12',estudia:'Guía (Aprende): Paso 2: cómo se investiga el centro'},
  {q:'La guía presenta las dimensiones de la gestión por separado porque cada una se gestiona sin relación con las demás.',a:false,k:'tf-dimensiones-separadas',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 14',estudia:'Guía (Aprende): Paso 2: las cinco dimensiones de la gestión escolar'},
  {q:'La visión se puede formular incorporando la fecha de cumplimiento o sin incorporarla.',a:true,k:'tf-vision-fecha',tema:'rumbo',norma:'Guía del PEC (2008), paso 3, pág. 24',estudia:'Guía (Aprende): Paso 3: la visión'},
  {q:'Los principios de gestión se pueden negociar cada año, según le convenga al centro.',a:false,k:'tf-principios-negociables',tema:'rumbo',norma:'Guía del PEC (2008), paso 3, pág. 26',estudia:'Guía (Aprende): Paso 3: la misión y los principios de gestión'},
  {q:'Un compromiso de acción es una tarea que los Directivos delegan en cada actor del centro.',a:false,k:'tf-compromiso-delegacion',tema:'rumbo',norma:'Guía del PEC (2008), paso 4, pág. 28',estudia:'Guía (Aprende): Paso 4: las estrategias de acción'},
  {q:'Para elaborar el Reglamento de Convivencia debe partirse de las leyes vigentes en el país y de los acuerdos y compromisos consensuados por el centro educativo.',a:true,k:'tf-reglamento-leyes',tema:'oper',norma:'Guía del PEC (2008), paso 5, pág. 34',estudia:'Guía (Aprende): Paso 5: los instrumentos de regulación'},
  {q:'En el Paso 5, la guía pide formar un solo grupo que elabore todos los instrumentos de regulación.',a:false,k:'tf-tres-equipos',tema:'oper',norma:'Guía del PEC (2008), paso 5, pág. 35',estudia:'Guía (Aprende): Paso 5: los instrumentos de regulación'},
  {q:'Según el ejemplo de la guía, el POA de cada año toma del PEC los compromisos de acción que aún no se han cumplido.',a:true,k:'tf-poa-toma-del-pec',tema:'oper',norma:'Guía del PEC (2008), paso 7, pág. 51',estudia:'Guía (Aprende): Paso 7: cómo se evalúa el PEC'},
  {q:'El diagnóstico pertenece a la misma fase que la motivación.',a:true,k:'tf-fase-uno',tema:'base',norma:'Guía del PEC (2008), paso 7, pág. 53',estudia:'Guía (Aprende): Los 7 pasos y las 3 fases'}
];
const evalMCBank=[
  {q:'¿Cuántos pasos sigue la guía para construir el PEC?',o:['a) Cinco','b) Siete','c) Nueve','d) Doce'],a:1,k:'mc-cuantos-pasos',tema:'base',norma:'Guía del PEC (2008), paso 7, págs. 52 y 53',estudia:'Guía (Aprende): Los 7 pasos y las 3 fases'},
  {q:'La guía agrupa su recorrido en tres fases. ¿Qué forma por sí solo la segunda, la de definición del objeto de transformación?',o:['a) Los proyectos específicos','b) Las estrategias de acción','c) La visión, la misión y los principios de gestión','d) Los instrumentos de regulación'],a:2,k:'mc-fase-dos',tema:'base',norma:'Guía del PEC (2008), paso 7, pág. 53',estudia:'Guía (Aprende): Los 7 pasos y las 3 fases'},
  {q:'¿Cuántas dimensiones básicas de la gestión hay que atender en un centro educativo, según la guía?',o:['a) Cinco','b) Tres','c) Siete','d) Cuatro'],a:0,k:'mc-cuantas-dimensiones',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 12',estudia:'Guía (Aprende): Paso 2: las cinco dimensiones de la gestión escolar'},
  {q:'Su grupo va a tabular los indicadores educativos del centro. Según el ejemplo de la guía, ¿de cuánto tiempo los revisa?',o:['a) Del último mes','b) Del año en curso','c) De los últimos diez años','d) De los últimos tres años'],a:3,k:'mc-indicadores-tres',tema:'diag',norma:'Guía del PEC (2008), paso 2, págs. 15 y 16',estudia:'Guía (Aprende): Paso 2: cómo se investiga el centro'},
  {q:'Ya identificaron y priorizaron los problemas. ¿En qué herramienta propone apoyarse la guía para ahondar en sus orígenes, sus consecuencias y sus posibles soluciones?',o:['a) El libro de vida del centro','b) El diagrama causa-efecto','c) La estrella de la misión','d) El gráfico de matrícula'],a:1,k:'mc-causa-efecto',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 20',estudia:'Guía (Aprende): Paso 2: del árbol de fortalezas a los nudos críticos'},
  {q:'Según la guía, la visión debe pretender ser la máxima aspiración, ¿de quién?',o:['a) De los directivos','b) De la autoridad distrital','c) De toda la comunidad educativa','d) Del docente con más antigüedad'],a:2,k:'mc-vision-de-quien',tema:'rumbo',norma:'Guía del PEC (2008), paso 3, pág. 23',estudia:'Guía (Aprende): Paso 3: la visión'},
  {q:'¿A partir de qué se formulan los objetivos estratégicos?',o:['a) De los problemas que se quieren resolver','b) Del presupuesto disponible','c) Del calendario escolar','d) De la lista de personal'],a:0,k:'mc-objetivo-de-problemas',tema:'rumbo',norma:'Guía del PEC (2008), paso 4, pág. 28',estudia:'Guía (Aprende): Paso 4: las estrategias de acción'},
  {q:'Una madre pregunta qué requisitos lleva una certificación de estudio y quién la aprueba. ¿En cuál instrumento queda escrito eso?',o:['a) El árbol de fortalezas','b) El histograma de indicadores','c) El informe de diagnóstico','d) El manual de procedimientos administrativos'],a:3,k:'mc-manual-procedimientos',tema:'oper',norma:'Guía del PEC (2008), paso 5, pág. 33',estudia:'Guía (Aprende): Paso 5: los instrumentos de regulación'},
  {q:'¿Para qué período se elabora el PCC?',o:['a) De 1 a 2 años','b) De 3 a 5 años','c) De 6 a 8 años','d) De 10 a 15 años'],a:1,k:'mc-pcc-periodo',tema:'oper',norma:'Guía del PEC (2008), paso 6, pág. 38',estudia:'Guía (Aprende): Paso 6: los proyectos específicos y el PCC'},
  {q:'En el ejemplo de la guía, ¿cómo se evalúa durante el año el cumplimiento de los compromisos de acción?',o:['a) Con un examen escrito','b) Con una visita cada dos años','c) Con reuniones mensuales','d) Con una encuesta única al cierre'],a:2,k:'mc-reuniones-mensuales',tema:'oper',norma:'Guía del PEC (2008), paso 7, pág. 51',estudia:'Guía (Aprende): Paso 7: cómo se evalúa el PEC'}
];
const evalCPBank=[
  {q:'El PEC plantea soluciones con un sentido ___.',a:'prospectivo',acc:['prospectivo','prospectiva'],k:'cp-prospectivo',tema:'base',norma:'Guía del PEC (2008), paso 1, pág. 09',estudia:'Guía (Aprende): Qué es el PEC según la guía'},
  {q:'Según el glosario, planificar es decidir de manera ___ y racional lo que se va a hacer.',a:'anticipada',acc:['anticipada','anticipado'],k:'cp-anticipada',tema:'base',norma:'Guía del PEC (2008), Glosario, pág. 56',estudia:'Guía (Aprende): El glosario de la guía'},
  {q:'El PEC se construye a partir de un diagnóstico ___ de todas las dimensiones de la gestión institucional.',a:'exhaustivo',acc:['exhaustivo','exaustivo'],k:'cp-exhaustivo',tema:'base',norma:'Guía del PEC (2008), paso 1, pág. 09',estudia:'Guía (Aprende): Qué es el PEC según la guía'},
  {q:'Para tener un análisis más completo de cómo está el centro, la guía propone aplicar también la técnica del ___.',a:'FODA',acc:['foda','el foda','f.o.d.a.'],k:'cp-foda',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 18',estudia:'Guía (Aprende): Paso 2: del árbol de fortalezas a los nudos críticos'},
  {q:'«El árbol que es el centro educativo» se dibuja con las principales fortalezas y ___.',a:'debilidades',acc:['debilidades','las debilidades','debilidad'],k:'cp-debilidades',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 17',estudia:'Guía (Aprende): Paso 2: del árbol de fortalezas a los nudos críticos'},
  {q:'Con la información de la tabla de indicadores se hace un gráfico de ___ por cada indicador.',a:'barras',acc:['barras','barra'],k:'cp-barras',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 16',estudia:'Guía (Aprende): Paso 2: cómo se investiga el centro'},
  {q:'La visión tiene que ser imaginable, deseable, factible, flexible y ___.',a:'comunicable',acc:['comunicable','comunicables'],k:'cp-comunicable',tema:'rumbo',norma:'Guía del PEC (2008), paso 3, pág. 23',estudia:'Guía (Aprende): Paso 3: la visión'},
  {q:'Los principios de gestión son propios de la institución y son los que le dan su ___ característico.',a:'sello',acc:['sello','el sello'],k:'cp-sello',tema:'rumbo',norma:'Guía del PEC (2008), paso 3, pág. 26',estudia:'Guía (Aprende): Paso 3: la misión y los principios de gestión'},
  {q:'El PEC es el proyecto ___ de la institución y se operativiza a través de los proyectos específicos.',a:'macro',acc:['macro'],k:'cp-macro',tema:'oper',norma:'Guía del PEC (2008), paso 6, pág. 37',estudia:'Guía (Aprende): Paso 6: los proyectos específicos y el PCC'},
  {q:'En el ejemplo de estructura de un PEC, la parte V añade a los tres instrumentos del Paso 5 un cuarto: el ___.',a:'organigrama',acc:['organigrama','el organigrama'],k:'cp-organigrama',tema:'oper',norma:'Guía del PEC (2008), paso 7, pág. 54',estudia:'Guía (Aprende): La estructura del documento del PEC'}
];
const evalPRBank=[
  {term:'La dimensión Pedagógico curricular',def:'Todo lo relacionado con la enseñanza y el aprendizaje',k:'pr-dim-pedagogico',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 12',estudia:'Guía (Aprende): Paso 2: las cinco dimensiones de la gestión escolar'},
  {term:'La dimensión Organizativa',def:'Estructura y funciones de cada organización existente en el centro',k:'pr-dim-organizativa',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 12',estudia:'Guía (Aprende): Paso 2: las cinco dimensiones de la gestión escolar'},
  {term:'La dimensión Comunitaria',def:'Relación escuela-familia y comunidad',k:'pr-dim-comunitaria',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 12',estudia:'Guía (Aprende): Paso 2: las cinco dimensiones de la gestión escolar'},
  {term:'El objetivo general',def:'Propósito que se desea alcanzar en correspondencia con la visión y la misión',k:'pr-objetivo-general',tema:'rumbo',norma:'Guía del PEC (2008), paso 4, pág. 28',estudia:'Guía (Aprende): Paso 4: las estrategias de acción'},
  {term:'El objetivo estratégico',def:'Resultado esperado, que debe ser factible y a la vez desafiante',k:'pr-objetivo-estrategico',tema:'rumbo',norma:'Guía del PEC (2008), paso 4, pág. 28',estudia:'Guía (Aprende): Paso 4: las estrategias de acción'},
  {term:'La misión',def:'Le permite al centro definir quién es y hacia dónde enfocar sus energías',k:'pr-mision',tema:'rumbo',norma:'Guía del PEC (2008), paso 3, pág. 24',estudia:'Guía (Aprende): Paso 3: la misión y los principios de gestión'},
  {term:'El manual de organización y funciones',def:'Permite tener claro lo que se espera de un miembro del centro',k:'pr-manual-organizacion',tema:'oper',norma:'Guía del PEC (2008), paso 5, pág. 31',estudia:'Guía (Aprende): Paso 5: los instrumentos de regulación'},
  {term:'El reglamento de convivencia',def:'Busca reducir a un mínimo razonable los conflictos de las interacciones diarias',k:'pr-reglamento-convivencia',tema:'oper',norma:'Guía del PEC (2008), paso 5, pág. 34',estudia:'Guía (Aprende): Paso 5: los instrumentos de regulación'},
  {term:'El proyecto curricular de centro',def:'Responde qué enseñar, por qué, cuándo y cómo enseñar, y qué evaluar y cómo',k:'pr-pcc-preguntas',tema:'oper',norma:'Guía del PEC (2008), paso 6, pág. 38',estudia:'Guía (Aprende): Paso 6: los proyectos específicos y el PCC'},
  {term:'Los proyectos de mejoramiento',def:'Buscan soluciones a problemáticas identificadas en las dimensiones de la gestión',k:'pr-mejoramiento',tema:'oper',norma:'Guía del PEC (2008), paso 6, pág. 45',estudia:'Guía (Aprende): Paso 6: los proyectos de mejoramiento y el cronograma'}
];

/* ── Número de formas distintas de la evaluación conceptual ── */
const EVAL_FORMAS = 30;

// ===================== EXAMEN CONCEPTUAL · BANCO GRANDE =====================
// Preguntas para las formas 31 a 50. Cada una de esas formas lleva, por
// sección, tres de aquí y dos del banco de arriba; las reparte el motor
// (js/motor-misiones.js) sin que dos formas lleven el mismo conjunto.
// Valen las mismas reglas de arriba, y contra los dos bancos a la vez.
//
// `fuente` dice dónde lo enseña la misión (la tarjeta de la guía de
// estudio): es la que pide `_dev/verifica-conceptual-banco-grande.js`.
// `norma` dice de qué parte y de qué página de la guía de 2008 sale.
const evalTFBankNuevo=[
  {q:'La guía dice que fue elaborada a partir de experiencias exitosas de otros países de la región.',a:false,k:'tf-experiencias-hondurenas',fuente:'Guía (Aprende): La guía de 2008 y su método',tema:'base',norma:'Guía del PEC (2008), Introducción, pág. 03'},
  {q:'Identificar y priorizar los problemas es un paso importante, pero no suficiente para elaborar el PEC.',a:true,k:'tf-priorizar-no-basta',fuente:'Guía (Aprende): Paso 2: del árbol de fortalezas a los nudos críticos',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 20'},
  {q:'El PCC, una vez elaborado, no se vuelve a revisar hasta que termina su período.',a:false,k:'tf-pcc-se-revisa',fuente:'Guía (Aprende): Paso 6: los proyectos específicos y el PCC',tema:'oper',norma:'Guía del PEC (2008), paso 6, pág. 38'},
  {q:'Para la guía, pensar en forma estratégica implica planificar en función de prioridades estratégicas y buscar soluciones en forma integral.',a:true,k:'tf-pensar-estrategico',fuente:'Guía (Aprende): Paso 1: nos motivamos',tema:'base',norma:'Guía del PEC (2008), paso 1, pág. 09'},
  {q:'Según la guía, los objetivos estratégicos por sí mismos no logran nada: se requiere algo más que intencionalidades.',a:true,k:'tf-objetivos-solos',fuente:'Guía (Aprende): Paso 4: las estrategias de acción',tema:'rumbo',norma:'Guía del PEC (2008), paso 4, pág. 28'},
  {q:'Para investigar el centro, la guía propone grupos formados solo por docentes, porque son quienes lo conocen.',a:false,k:'tf-equipos-mixtos',fuente:'Guía (Aprende): Paso 2: cómo se investiga el centro',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 14'},
  {q:'La guía describe el PEC como un proyecto de corto plazo, que se rehace cada año.',a:false,k:'tf-pec-largo-plazo',fuente:'Guía (Aprende): Paso 6: los proyectos específicos y el PCC',tema:'oper',norma:'Guía del PEC (2008), paso 6, pág. 37'},
  {q:'En el Paso 1 se reúnen docentes y directivos, y al concluir deciden cuántos padres, madres, alumnos y líderes comunitarios invitarán para integrar el grupo que construirá el PEC.',a:true,k:'tf-paso1-invitar',fuente:'Guía (Aprende): Paso 1: nos motivamos',tema:'base',norma:'Guía del PEC (2008), paso 1, págs. 07 y 10'},
  {q:'En el ejemplo de Reglamento de Convivencia de la guía, las faltas se clasifican en leves, graves y muy graves.',a:true,k:'tf-faltas-tres-clases',fuente:'Guía (Aprende): Paso 5: los instrumentos de regulación',tema:'oper',norma:'Guía del PEC (2008), paso 5, pág. 35'},
  {q:'Los instrumentos del anexo se aplican tal como vienen: la guía no permite adaptarlos ni elaborar otros.',a:false,k:'tf-adaptar-instrumentos',fuente:'Guía (Aprende): El anexo: instrumentos para el diagnóstico',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 16'}
];
const evalMCBankNuevo=[
  {q:'¿Cómo define la guía al PEC?',o:['a) Como un informe anual de labores','b) Como un listado de normas internas','c) Como una herramienta de planificación estratégica que guía la transformación del centro educativo','d) Como un horario de clases ampliado'],a:2,k:'mc-pec-herramienta',fuente:'Guía (Aprende): Qué es el PEC según la guía',tema:'base',norma:'Guía del PEC (2008), paso 1, pág. 09'},
  {q:'Las metas educativas que la guía de 2008 trae como marco, ¿para qué año se había planteado alcanzarlas Honduras?',o:['a) 2015','b) 2010','c) 2025','d) 2030'],a:0,k:'mc-metas-anio',fuente:'Guía (Aprende): Paso 1: nos motivamos',tema:'base',norma:'Guía del PEC (2008), paso 1, pág. 08'},
  {q:'En el ejemplo de organización del diagnóstico, ¿qué investiga el Equipo n.º 1?',o:['a) El clima social','b) Los indicadores educativos','c) La relación con las familias','d) La historia del centro educativo'],a:3,k:'mc-equipo-uno',fuente:'Guía (Aprende): Paso 2: cómo se investiga el centro',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 15'},
  {q:'En el ejemplo de la guía, ¿cuál es la tercera parte del informe de diagnóstico, después de los Datos Generales y la Breve Historia del Centro?',o:['a) El presupuesto','b) El Diagnóstico Situacional del Centro Educativo','c) El histograma de indicadores','d) La nómina del personal'],a:1,k:'mc-informe-tercera-parte',fuente:'Guía (Aprende): Paso 2: del árbol de fortalezas a los nudos críticos',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 21'},
  {q:'¿En qué dimensión pone la guía la variable «Liderazgo directivo»?',o:['a) Organizativa','b) Pedagógico curricular','c) Convivencial','d) Administrativo financiera'],a:0,k:'mc-liderazgo-directivo',fuente:'Guía (Aprende): Paso 2: las cinco dimensiones de la gestión escolar',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 13'},
  {q:'¿Cuántas preguntas trae la estrella de la misión?',o:['a) Dos','b) Tres','c) Cuatro','d) Seis'],a:3,k:'mc-estrella-seis',fuente:'Guía (Aprende): Paso 3: la misión y los principios de gestión',tema:'rumbo',norma:'Guía del PEC (2008), paso 3, pág. 25'},
  {q:'¿A quiénes atribuye la guía la definición de estrategia como «la determinación de los objetivos básicos a largo plazo, la adopción de los cursos de acción y la asignación de los recursos necesarios para alcanzarlos»?',o:['a) A Covey (1995)','b) A Joffré (2002)','c) A Koontz y Weihrich (1994), que la guía imprime «Koonts & Weihrich»','d) A Fernández (2001)'],a:2,k:'mc-koontz-weihrich',fuente:'Guía (Aprende): Paso 4: las estrategias de acción',tema:'rumbo',norma:'Guía del PEC (2008), paso 4, pág. 27'},
  {q:'¿Cuál de estos NO está entre los cuatro principios de gestión del ejemplo de la guía?',o:['a) Responsabilidad','b) Puntualidad','c) Transparencia','d) Trabajo en equipo'],a:1,k:'mc-principios-ejemplo',fuente:'Guía (Aprende): Paso 3: la misión y los principios de gestión',tema:'rumbo',norma:'Guía del PEC (2008), paso 3, pág. 26'},
  {q:'El proyecto que la guía trae de ejemplo, «Caminemos Juntos hacia una Mejor Convivencia», ¿qué duración tiene?',o:['a) Un año','b) Dos años','c) Tres años','d) Cinco años'],a:3,k:'mc-caminemos-duracion',fuente:'Guía (Aprende): Paso 6: los proyectos de mejoramiento y el cronograma',tema:'oper',norma:'Guía del PEC (2008), paso 6, pág. 45'},
  {q:'¿Cuántas partes, numeradas con romanos, tiene el ejemplo de estructura de un PEC?',o:['a) Siete','b) Cinco','c) Nueve','d) Tres'],a:0,k:'mc-estructura-siete',fuente:'Guía (Aprende): La estructura del documento del PEC',tema:'oper',norma:'Guía del PEC (2008), paso 7, pág. 54'}
];
const evalCPBankNuevo=[
  {q:'La guía considera la metodología de Investigación-Acción como un proceso de ___ de la problemática que se desea mejorar.',a:'reflexión',acc:['reflexión','reflexion'],k:'cp-reflexion',fuente:'Guía (Aprende): La guía de 2008 y su método',tema:'base',norma:'Guía del PEC (2008), Introducción, pág. 03'},
  {q:'Como metodología para transformar la realidad de los centros, es un proceso caracterizado por un trabajo ___, con amplia participación de todos los actores educativos.',a:'cooperativo',acc:['cooperativo','coperativo','cooperativa'],k:'cp-cooperativo',fuente:'Guía (Aprende): La guía de 2008 y su método',tema:'base',norma:'Guía del PEC (2008), Introducción, pág. 03'},
  {q:'Según el glosario, la palabra ___ se refiere a la manera de ver las cosas enteras, en su totalidad, en su conjunto, en su complejidad.',a:'holística',acc:['holística','holistica','holístico','holistico'],k:'cp-holistica',fuente:'Guía (Aprende): El glosario de la guía',tema:'base',norma:'Guía del PEC (2008), Glosario, pág. 56'},
  {q:'La guía advierte: ¡un buen diagnóstico es ___ para la elaboración del PEC!',a:'vital',acc:['vital'],k:'cp-vital',fuente:'Guía (Aprende): Paso 2: cómo se investiga el centro',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 16'},
  {q:'Para investigar los indicadores educativos se revisan los libros de ___ (matrícula, evaluación, partes mensuales).',a:'registro',acc:['registro','registros'],k:'cp-libros-registro',fuente:'Guía (Aprende): Paso 2: cómo se investiga el centro',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 16'},
  {q:'El diagnóstico busca descubrir, evaluar y explicar la situación concreta y predecir su ___ probable, a menos que se intervenga para modificarla.',a:'evolución',acc:['evolución','evolucion'],k:'cp-evolucion',fuente:'Guía (Aprende): Paso 2: cómo se investiga el centro',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 11'},
  {q:'«La visión pretende impregnar ___ y unir al personal en torno a un gran desafío».',a:'entusiasmo',acc:['entusiasmo','el entusiasmo'],k:'cp-entusiasmo',fuente:'Guía (Aprende): Paso 3: la visión',tema:'rumbo',norma:'Guía del PEC (2008), paso 3, pág. 23'},
  {q:'La misión es un elemento que ayuda a construir la ___ institucional.',a:'identidad',acc:['identidad','la identidad'],k:'cp-identidad',fuente:'Guía (Aprende): Paso 3: la misión y los principios de gestión',tema:'rumbo',norma:'Guía del PEC (2008), paso 3, pág. 24'},
  {q:'Entre los proyectos específicos, la guía nombra el Proyecto Educativo de Supervisión, que abrevia ___.',a:'PES',acc:['pes','el pes'],k:'cp-pes',fuente:'Guía (Aprende): Paso 6: los proyectos específicos y el PCC',tema:'oper',norma:'Guía del PEC (2008), paso 6, pág. 37'},
  {q:'Para finalizar, se organiza una ___ que se encargue de estructurar el documento del PEC.',a:'comisión',acc:['comisión','comision'],k:'cp-comision-documento',fuente:'Guía (Aprende): La estructura del documento del PEC',tema:'oper',norma:'Guía del PEC (2008), paso 7, pág. 54'}
];
const evalPRBankNuevo=[
  {term:'La dimensión Administrativo financiera',def:'Administración de los recursos: humanos, financieros, materiales, tiempo y espacio',k:'pr-dim-administrativo',fuente:'Guía (Aprende): Paso 2: las cinco dimensiones de la gestión escolar',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 12'},
  {term:'La dimensión Convivencial',def:'Clima social, relaciones y cultura organizacional',k:'pr-dim-convivencial',fuente:'Guía (Aprende): Paso 2: las cinco dimensiones de la gestión escolar',tema:'diag',norma:'Guía del PEC (2008), paso 2, pág. 12'},
  {term:'La investigación acción',def:'Proceso orientado al cambio social, con una activa y democrática participación en la toma de decisiones',k:'pr-investigacion-accion',fuente:'Guía (Aprende): El glosario de la guía',tema:'base',norma:'Guía del PEC (2008), Glosario, pág. 56'},
  {term:'La asertividad',def:'Capacidad para transmitir hábilmente opiniones, intenciones, posturas, creencias y sentimientos',k:'pr-asertividad',fuente:'Guía (Aprende): El glosario de la guía',tema:'base',norma:'Guía del PEC (2008), Glosario, pág. 56'},
  {term:'El aprendizaje significativo',def:'Resultado de la interacción de los conocimientos previos y los nuevos, y de su adaptación al contexto',k:'pr-aprendizaje-significativo',fuente:'Guía (Aprende): El glosario de la guía',tema:'base',norma:'Guía del PEC (2008), Glosario, pág. 56'},
  {term:'Las adecuaciones curriculares',def:'Modificaciones a cualquier aspecto del currículo para responder a las necesidades de una comunidad',k:'pr-adecuaciones',fuente:'Guía (Aprende): El glosario de la guía',tema:'base',norma:'Guía del PEC (2008), Glosario, pág. 56'},
  {term:'La visión',def:'Imagen mental del futuro al que la organización quiere llegar',k:'pr-vision-imagen',fuente:'Guía (Aprende): Paso 3: la visión',tema:'rumbo',norma:'Guía del PEC (2008), paso 3, pág. 23'},
  {term:'El compromiso de acción',def:'Manifestación consciente de los que desean comprometerse a resolver una causa crítica',k:'pr-compromiso',fuente:'Guía (Aprende): Paso 4: las estrategias de acción',tema:'rumbo',norma:'Guía del PEC (2008), paso 4, pág. 28'},
  {term:'PAS',def:'Proyecto de Aprendizaje en Servicio',k:'pr-pas',fuente:'Guía (Aprende): Paso 6: los proyectos específicos y el PCC',tema:'oper',norma:'Guía del PEC (2008), paso 6, pág. 37'},
  {term:'El cronograma',def:'Cuadro que dice, de cada proyecto, su dimensión, su responsable y sus años de ejecución',k:'pr-cronograma',fuente:'Guía (Aprende): Paso 6: los proyectos de mejoramiento y el cronograma',tema:'oper',norma:'Guía del PEC (2008), paso 6, pág. 48'}
];

// ===================== PRUEBA DE PENSAMIENTO CRÍTICO =====================
// Los casos son PEC que se hicieron mal por lo mismo: saltándose lo
// que la guía pide de principio a fin (que participen todos, que se
// parta de un diagnóstico y que se evalúe). Todas las situaciones son
// inventadas. La pauta del caso es la misma para los tres casos del
// banco: por eso tienen la misma forma (un centro, una dirección que
// se salta lo que la guía propone y una comunidad que queda fuera).
const critTextos={
  caso:'Caso de análisis: un PEC que no se construyó como propone la guía',
  decision:'Toma de decisiones: ¿qué hace usted?',
  decisionPregunta:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno, qué paso de la guía lo respalda y qué haría primero.',
  decisionPreguntaHoja:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno y qué paso de la guía lo respalda.',
  comparacionPregunta:'1. ¿Qué dice la guía de cada caso? 2. ¿En qué se parecen? 3. ¿En qué detalle está la diferencia?'
};
const critCaseBank=[
  {k:'ca-sin-diagnostico',txt:'En un centro inventado, la directora dice: «¿Para qué vamos a gastar semanas averiguando cómo estamos, si eso ya lo sabemos?». Escribe ella sola el proyecto del centro en pocos días. Decide que el gran problema es la indisciplina y manda a imprimir un reglamento. Nadie revisó los libros de los últimos años ni preguntó a las familias ni a los alumnos. Un año después, la reprobación de primer grado sigue igual y nadie volvió a abrir el documento.'},
  {k:'ca-rotulo',txt:'Un director redacta en su oficina dos párrafos sobre el futuro del centro y sobre su razón de ser, los imprime en un rótulo y lo cuelga en la entrada. Docentes, familias y alumnos los leen por primera vez ahí. No hubo grupos de trabajo ni plenaria, y antes nadie averiguó cómo estaba el centro. Dos años después nadie recuerda qué dice el rótulo ni se ha revisado si algo se cumplió.'},
  {k:'ca-copiado',txt:'Una directora recibe por mensaje el proyecto de un centro de otra región y le cambia el nombre. El documento habla de una sala de cómputo que su centro no tiene y no dice nada de los alumnos que cada año se retiran en la temporada de cosecha. Ni los docentes ni las familias lo conocen. Queda guardado en una gaveta y no se vuelve a mirar.'}
];
const critCaseQuestions=[
  '1. ¿Qué pasos o condiciones que propone la guía se dejaron de cumplir?',
  '2. ¿Qué dice la guía sobre lo que se hizo? Cite el paso y la página.',
  '3. ¿A quién perjudica y por qué?',
  '4. ¿Qué haría usted si llegara a dirigir ese centro? Proponga tres acciones, en orden.',
];
const critCaseGuides=[
  'Se dejó de lado lo que la guía pide de principio a fin: que el PEC se construya con la participación de todos los actores (padres, madres, alumnos, líderes comunitarios, docentes y directivos), que parta de un diagnóstico de todas las dimensiones de la gestión y que se defina cómo se va a evaluar.',
  'El PEC es construido con la participación de la comunidad escolar, a partir de un diagnóstico exhaustivo (paso 1, pág. 09); todos participan desde el inicio hasta el final (paso 2, pág. 11); es sumamente grave decidir a partir de un análisis muy superficial (paso 2, pág. 12); y la implementación se asegura con evaluaciones de proceso y de resultados (paso 7, pág. 51).',
  'A los niños, las niñas y los jóvenes, porque las decisiones se toman sin conocer su realidad, como el médico que trata una malaria cuando era tifoidea (paso 2, pág. 12); y a la comunidad educativa, que quedó fuera de un proyecto que debía ser de todos.',
  'Respuesta abierta: por ejemplo, reunir a docentes y directivos para motivarse y convocar a los demás actores (paso 1), organizar equipos mixtos para el diagnóstico de las cinco dimensiones (paso 2) y, ya con los nudos críticos priorizados, construir en plenaria la visión, la misión y lo demás, dejando definido cómo se evaluará (pasos 3 a 7).',
];
const critErrorBank=[
  {k:'er-pasos-y-equipos',txt:'"La guía organiza la construcción del PEC en cinco pasos agrupados en dos fases. Y el diagnóstico lo investigan solo los docentes".',g1:'son SIETE pasos agrupados en TRES fases (paso 7, págs. 52 y 53).',g2:'lo investigan equipos integrados con PADRES, MADRES, ALUMNOS, DIRECTIVOS y docentes (paso 2, pág. 14).'},
  {k:'er-vision-y-principios',txt:'"La visión debe ser la máxima aspiración de los directivos. Y los principios de gestión se negocian cada año".',g1:'debe ser la máxima aspiración de TODA LA COMUNIDAD EDUCATIVA (paso 3, pág. 23).',g2:'son valores fundamentales, NO NEGOCIABLES (paso 3, pág. 26).'},
  {k:'er-pcc-y-plazo',txt:'"El PCC se elabora para un año y no se revisa. Y el PEC es un proyecto de corto plazo".',g1:'se elabora para un período de 3 A 5 AÑOS y se revisa ANUALMENTE (paso 6, pág. 38).',g2:'el PEC es el proyecto macro de la institución y es a LARGO plazo (paso 6, pág. 37).'}
];
const critDecisionBank=[
  'Usted llega a dirigir un centro sin PEC y dentro de cuatro semanas hay visita de supervisión. Puede redactarlo usted solo para tenerlo a tiempo, puede copiar el de un centro vecino, o puede reunir al personal, convocar a los demás actores y presentar en la visita lo que lleven hecho del diagnóstico.',
  'En la plenaria del diagnóstico salieron veinte problemas. Puede meterlos todos al PEC para que nadie se moleste, puede escoger usted los pocos que más le preocupan, o puede priorizar con la plenaria, dimensión por dimensión, los que más afectan el buen desempeño del centro y analizar sus causas.',
  'Su centro ya tiene objetivos estratégicos. Para avanzar rápido, puede repartir usted las tareas por escrito a cada docente, puede dejar los objetivos sin tareas «para no cargar a nadie», o puede pedir que cada actor diga a qué se compromete y dejarlo anotado.',
];
const critDecisionGuide='No hay una sola respuesta correcta. Se valora que quien responde diga qué gana y qué arriesga con cada camino y que cite el paso de la guía que lo respalda (por ejemplo: el PEC es construido con la participación de la comunidad escolar, a partir de un diagnóstico exhaustivo, paso 1, pág. 09; se priorizan los problemas que más afectan el buen desempeño del centro, por cada dimensión, paso 2, pág. 19; y el compromiso de acción es un auto compromiso de cada actor y no una delegación de los Directivos, por lo que sus posibilidades de ejecución son altas, paso 4, pág. 28).';
const critCompareBank=[
  {k:'co-vision-mision',a:'«Un párrafo del centro pinta cómo quiere verse el centro dentro de varios años, y entusiasma a quien lo lee».',b:'«Otro párrafo dice quién es hoy el centro, qué hace, a quiénes beneficia y cuál es su razón de ser».',ga:'es la visión: una imagen mental de un futuro estado posible y deseable (paso 3 de la guía, pág. 23).',gb:'es la misión: define quién es el centro y hacia dónde enfoca sus energías; sale de las preguntas de la estrella (paso 3 de la guía, págs. 24 y 25).',gr:'Se parecen en que las dos se construyen en equipos y se consensúan en plenaria, en el mismo paso. La diferencia está en el tiempo que miran: la primera, el futuro que se quiere; la segunda, lo que el centro es y hace.'},
  {k:'co-objetivo-compromiso',a:'«La reprobación escolar se ha reducido en primer grado, aplicando metodologías que faciliten el aprendizaje».',b:'«Capacitar al personal en técnicas y metodologías que faciliten el aprendizaje».',ga:'es un objetivo estratégico: un resultado esperado, formulado a partir de un problema (paso 4 de la guía, pág. 28).',gb:'es un compromiso de acción: una acción a la que alguien se compromete para resolver una causa del problema (paso 4 de la guía, págs. 28 y 29).',gr:'Se parecen en que los dos atienden el mismo problema del ejemplo de la guía. La diferencia está en que el primero dice a dónde se quiere llegar y el segundo qué se va a hacer para llegar.'},
  {k:'co-dos-manuales',a:'«Un documento dice qué funciones tiene la Dirección y qué tipo de comunicación mantiene con docentes, alumnos y autoridades».',b:'«Otro documento dice qué papeles se piden para matricular a un alumno, quién hace el trámite y quién lo aprueba».',ga:'es el manual de organización y funciones: deja claro lo que se espera de cada miembro (paso 5 de la guía, págs. 31 y 32).',gb:'es el manual de procedimientos administrativos: requisitos y responsables de cada trámite (paso 5 de la guía, pág. 33).',gr:'Se parecen en que los dos son instrumentos de regulación y los dos son manuales. La diferencia está en lo que ordenan: el primero, los cargos y sus relaciones; el segundo, los trámites.'}
];
const critCauseBank=[
  {k:'cau-sin-averiguar',cause:'En un centro se decide qué hacer sin averiguar antes cómo está la realidad.',guide:'Se corre el riesgo del médico que trata una enfermedad que no era: las decisiones dañan a los alumnos.'},
  {k:'cau-solo-objetivos',cause:'Un centro escribe sus objetivos estratégicos y ahí se detiene.',guide:'No logran nada por sí mismos: hacen falta compromisos de acción.'},
  {k:'cau-auto-compromiso',cause:'Cada actor dice por su cuenta a qué acción se compromete.',guide:'Las posibilidades de que se ejecute son altas, porque no es una delegación.'},
  {k:'cau-sin-reguladores',cause:'Un centro no tiene manuales ni reglamento de convivencia.',guide:'Le faltan los instrumentos que ordenan la convivencia y ayudan a resolver los conflictos.'},
  {k:'cau-vision-compartida',cause:'En un centro, todos los actores construyen y comparten una misma imagen del futuro.',guide:'Esa visión puede ser el motor que impulse el trabajo en equipo.'},
  {k:'cau-sin-responsable',cause:'Se diseña un proyecto de mejoramiento y no se le asigna quién responda por él.',guide:'Queda sin lo que la guía pide: que cada proyecto específico tenga un equipo responsable.'}
];
const critEffectBank=[
  {k:'ef-barras',effect:'En la plenaria todos pudieron comparar cómo cambió la deserción del centro de un año a otro.',guide:'La comisión tabuló los datos y los presentó en un gráfico por cada indicador.'},
  {k:'ef-familias-saben',effect:'Las familias de un centro pueden explicar de memoria hacia dónde quiere ir su escuela.',guide:'Participaron desde el inicio en la construcción del proyecto.'},
  {k:'ef-tramite-claro',effect:'En un centro, cualquier persona sabe qué papeles llevar para un traslado y quién lo firma.',guide:'Quedó escrito en el manual de procedimientos administrativos.'},
  {k:'ef-poa-del-pec',effect:'El plan del año de un centro trae lo que quedó pendiente del proyecto grande.',guide:'Se elaboró tomando los compromisos que aún no se habían cumplido.'},
  {k:'ef-ajustes',effect:'A mitad de año, un centro corrigió a tiempo una actividad que no estaba funcionando.',guide:'Evaluó el avance en sus reuniones de cada mes.'},
  {k:'ef-pocos-conflictos',effect:'En un centro bajaron los roces diarios entre sus miembros.',guide:'Elaboró y consensuó normas de convivencia.'},
  {k:'ef-nada-olvidado',effect:'El diagnóstico de un centro no dejó ningún aspecto importante sin mirar.',guide:'Se organizó por dimensiones, que se separan justamente para eso.'}
];

// ===================== TEMAS =====================
// Los cuatro temas de la misión. Con ellos reparte sus preguntas el
// diagnóstico y dice el panel de «qué falta» de qué tema es cada fallo.
// `seccion` es la tarjeta de la guía de estudio donde empieza el tema;
// `normas` dice las páginas de la guía de 2008 que abarca.
const temasDirectiva=[
  {id:'base',nombre:'El PEC, sus 7 pasos y la motivación (paso 1)',emoji:'🧭',seccion:'Guía (Aprende): Qué es el PEC según la guía',normas:'Introducción, pág. 03; paso 1, págs. 07 a 10; los pasos y las fases, págs. 52 y 53; Glosario, pág. 56'},
  {id:'diag',nombre:'El diagnóstico del centro (paso 2)',emoji:'🩺',seccion:'Guía (Aprende): Paso 2: las cinco dimensiones de la gestión escolar',normas:'paso 2, págs. 11 a 21; Anexo, págs. 59 a 72'},
  {id:'rumbo',nombre:'Visión, misión, principios y estrategias (pasos 3 y 4)',emoji:'🌟',seccion:'Guía (Aprende): Paso 3: la visión',normas:'paso 3, págs. 23 a 26; paso 4, págs. 27 a 29'},
  {id:'oper',nombre:'Instrumentos, proyectos y evaluación (pasos 5, 6 y 7)',emoji:'🛠️',seccion:'Guía (Aprende): Paso 5: los instrumentos de regulación',normas:'paso 5, págs. 31 a 35; paso 6, págs. 37 a 49; paso 7, págs. 51 a 54'}
];

// ===================== DIAGNÓSTICO DE ENTRADA =====================
// Cuarenta preguntas mixtas, diez por tema: verdadero o falso (`vf`),
// selección (`sel`) y completar (`comp`). No son las del examen: aquí
// se pregunta el dato de frente, para saber qué se trae antes de
// estudiar. Cada una dice su `tema` y su `norma` (parte y página de la
// guía); con eso el diagnóstico le dice a quien estudia qué le falta y
// dónde está.
const diagnosticoBanco=[
  // ── Tema 1 · El PEC, sus 7 pasos y la motivación ──
  {k:'dg-b-01',tema:'base',tipo:'sel',q:'¿Qué quiere decir la sigla PEC?',o:['Plan Estratégico Comunal','Proyecto Educativo de Centro','Programa de Evaluación Continua','Presupuesto Escolar Consolidado'],a:1,norma:'Guía del PEC (2008), paso 1, pág. 09'},
  {k:'dg-b-02',tema:'base',tipo:'sel',q:'Del «Nos motivamos» a la evaluación del PEC, ¿cuántos pasos recorre la guía?',o:['Tres','Cinco','Siete','Diez'],a:2,norma:'Guía del PEC (2008), paso 7, pág. 52'},
  {k:'dg-b-03',tema:'base',tipo:'sel',q:'¿Cuál es el primer paso?',o:['La motivación','El diagnóstico','La evaluación del PEC','Los proyectos específicos'],a:0,norma:'Guía del PEC (2008), paso 1, pág. 07'},
  {k:'dg-b-04',tema:'base',tipo:'sel',q:'¿En cuántas fases agrupa la guía sus pasos?',o:['Dos','Cuatro','Cinco','Tres'],a:3,norma:'Guía del PEC (2008), paso 7, pág. 53'},
  {k:'dg-b-05',tema:'base',tipo:'vf',q:'El PEC es construido con la participación de la comunidad escolar.',a:true,norma:'Guía del PEC (2008), paso 1, pág. 09'},
  {k:'dg-b-06',tema:'base',tipo:'vf',q:'La guía trabaja con la metodología de investigación acción.',a:true,norma:'Guía del PEC (2008), Introducción, pág. 03'},
  {k:'dg-b-07',tema:'base',tipo:'vf',q:'Según la guía, el PEC se implementa sin necesidad de proyectos específicos ni de POA.',a:false,norma:'Guía del PEC (2008), paso 1, pág. 09'},
  {k:'dg-b-08',tema:'base',tipo:'comp',q:'El PEC es una herramienta de planificación ___.',a:'estratégica',acc:['estratégica','estrategica'],norma:'Guía del PEC (2008), paso 1, pág. 09'},
  {k:'dg-b-09',tema:'base',tipo:'comp',q:'La tercera fase reúne los pasos 4 a ___.',a:'7',acc:['7','siete'],norma:'Guía del PEC (2008), paso 7, pág. 53'},
  {k:'dg-b-10',tema:'base',tipo:'comp',q:'Según el glosario, ___ es decidir de manera racional y con anticipación lo que se va a hacer.',a:'planificar',acc:['planificar','planificación','planificacion'],norma:'Guía del PEC (2008), Glosario, pág. 56'},
  // ── Tema 2 · El diagnóstico del centro ──
  {k:'dg-d-01',tema:'diag',tipo:'sel',q:'¿Cuántas son las dimensiones básicas de la gestión de un centro?',o:['Tres','Cuatro','Cinco','Seis'],a:2,norma:'Guía del PEC (2008), paso 2, pág. 12'},
  {k:'dg-d-02',tema:'diag',tipo:'sel',q:'¿Qué dimensión abarca todo lo relacionado con la enseñanza y el aprendizaje?',o:['Pedagógico curricular','Organizativa','Comunitaria','Convivencial'],a:0,norma:'Guía del PEC (2008), paso 2, pág. 12'},
  {k:'dg-d-03',tema:'diag',tipo:'sel',q:'¿Qué técnica nombra la guía para tener un análisis más completo del centro?',o:['El sociograma','El FODA','El portafolio','El debate'],a:1,norma:'Guía del PEC (2008), paso 2, pág. 18'},
  {k:'dg-d-04',tema:'diag',tipo:'sel',q:'¿De cuántos años atrás se investigan los indicadores educativos en el ejemplo?',o:['Uno','Dos','Cinco','Tres'],a:3,norma:'Guía del PEC (2008), paso 2, págs. 15 y 16'},
  {k:'dg-d-05',tema:'diag',tipo:'vf',q:'Los equipos del diagnóstico se integran con padres, madres, alumnos, directivos y docentes.',a:true,norma:'Guía del PEC (2008), paso 2, pág. 14'},
  {k:'dg-d-06',tema:'diag',tipo:'vf',q:'Para la guía, hacer un diagnóstico es perder el tiempo cuando ya se conoce la realidad.',a:false,norma:'Guía del PEC (2008), paso 2, pág. 12'},
  {k:'dg-d-07',tema:'diag',tipo:'vf',q:'Después de priorizar los problemas se analizan sus causas, sus efectos y sus posibles soluciones.',a:true,norma:'Guía del PEC (2008), paso 2, pág. 20'},
  {k:'dg-d-08',tema:'diag',tipo:'comp',q:'A los principales problemas del centro la guía los llama nudos ___.',a:'críticos',acc:['críticos','criticos','crítico','critico'],norma:'Guía del PEC (2008), paso 2, pág. 19'},
  {k:'dg-d-09',tema:'diag',tipo:'comp',q:'En el árbol del centro se escriben las ___ y las debilidades.',a:'fortalezas',acc:['fortalezas','fortaleza'],norma:'Guía del PEC (2008), paso 2, pág. 17'},
  {k:'dg-d-10',tema:'diag',tipo:'comp',q:'La dimensión que trata del clima social, las relaciones y la cultura organizacional se llama ___.',a:'Convivencial',acc:['convivencial','la convivencial'],norma:'Guía del PEC (2008), paso 2, pág. 12'},
  // ── Tema 3 · Visión, misión, principios y estrategias ──
  {k:'dg-r-01',tema:'rumbo',tipo:'sel',q:'¿Qué es la visión?',o:['Un inventario de bienes','Una imagen mental de un futuro estado posible y deseable','Un reglamento de faltas','Una lista de trámites'],a:1,norma:'Guía del PEC (2008), paso 3, pág. 23'},
  {k:'dg-r-02',tema:'rumbo',tipo:'sel',q:'¿Qué herramienta propone la guía para definir la misión institucional?',o:['El árbol del centro','El histograma','La estrella de la misión','El cronograma'],a:2,norma:'Guía del PEC (2008), paso 3, pág. 25'},
  {k:'dg-r-03',tema:'rumbo',tipo:'sel',q:'¿Qué son los principios de gestión?',o:['Valores fundamentales, no negociables','Metas de matrícula','Trámites de secretaría','Fechas del calendario'],a:0,norma:'Guía del PEC (2008), paso 3, pág. 26'},
  {k:'dg-r-04',tema:'rumbo',tipo:'sel',q:'¿Qué es un objetivo estratégico?',o:['Un trámite','Un valor','Una fecha','Un resultado esperado'],a:3,norma:'Guía del PEC (2008), paso 4, pág. 28'},
  {k:'dg-r-05',tema:'rumbo',tipo:'vf',q:'La visión es la máxima aspiración solo de los directivos.',a:false,norma:'Guía del PEC (2008), paso 3, pág. 23'},
  {k:'dg-r-06',tema:'rumbo',tipo:'vf',q:'Para cada objetivo estratégico se diseñan los compromisos de acción que se requieran para asegurar su logro.',a:true,norma:'Guía del PEC (2008), paso 4, pág. 28'},
  {k:'dg-r-07',tema:'rumbo',tipo:'vf',q:'El objetivo general no guarda relación con la visión ni con la misión.',a:false,norma:'Guía del PEC (2008), paso 4, pág. 28'},
  {k:'dg-r-08',tema:'rumbo',tipo:'comp',q:'La estrella de la misión trae ___ preguntas.',a:'seis',acc:['seis','6'],norma:'Guía del PEC (2008), paso 3, pág. 25'},
  {k:'dg-r-09',tema:'rumbo',tipo:'comp',q:'Las estrategias de acción comprenden los objetivos generales, los objetivos ___ y los programas o compromisos de acción.',a:'estratégicos',acc:['estratégicos','estrategicos','estratégico','estrategico'],norma:'Guía del PEC (2008), paso 4, pág. 27'},
  {k:'dg-r-10',tema:'rumbo',tipo:'comp',q:'El primer principio de gestión del ejemplo de la guía es la ___.',a:'Responsabilidad',acc:['responsabilidad','la responsabilidad'],norma:'Guía del PEC (2008), paso 3, pág. 26'},
  // ── Tema 4 · Instrumentos, proyectos y evaluación ──
  {k:'dg-o-01',tema:'oper',tipo:'sel',q:'¿Cuál de estos es un instrumento de regulación de la convivencia?',o:['El histograma','El FODA','El Reglamento de Convivencia','La estrella de la misión'],a:2,norma:'Guía del PEC (2008), paso 5, pág. 31'},
  {k:'dg-o-02',tema:'oper',tipo:'sel',q:'¿Qué quiere decir la sigla PCC?',o:['Plan de Clase Comunal','Proyecto Curricular de Centro','Programa de Capacitación Continua','Plan de Convivencia del Centro'],a:1,norma:'Guía del PEC (2008), paso 6, pág. 37'},
  {k:'dg-o-03',tema:'oper',tipo:'sel',q:'¿Para cuántos años se elabora el PCC?',o:['De 3 a 5','De 1 a 2','De 6 a 8','De 10 a 12'],a:0,norma:'Guía del PEC (2008), paso 6, pág. 38'},
  {k:'dg-o-04',tema:'oper',tipo:'sel',q:'¿Cuál es el séptimo y último paso?',o:['La motivación','El diagnóstico','Las estrategias de acción','La evaluación del PEC'],a:3,norma:'Guía del PEC (2008), paso 7, pág. 52'},
  {k:'dg-o-05',tema:'oper',tipo:'vf',q:'El PEC es el proyecto macro de la institución y es a largo plazo.',a:true,norma:'Guía del PEC (2008), paso 6, pág. 37'},
  {k:'dg-o-06',tema:'oper',tipo:'vf',q:'El PCC nunca se revisa.',a:false,norma:'Guía del PEC (2008), paso 6, pág. 38'},
  {k:'dg-o-07',tema:'oper',tipo:'vf',q:'En el ejemplo de la guía, los compromisos de acción se evalúan una sola vez, cuando termina el PEC.',a:false,norma:'Guía del PEC (2008), paso 7, pág. 51'},
  {k:'dg-o-08',tema:'oper',tipo:'comp',q:'Los proyectos de ___ buscan soluciones a problemáticas identificadas en las dimensiones de la gestión.',a:'mejoramiento',acc:['mejoramiento','mejora'],norma:'Guía del PEC (2008), paso 6, pág. 45'},
  {k:'dg-o-09',tema:'oper',tipo:'comp',q:'El ejemplo de estructura de un PEC tiene ___ partes.',a:'siete',acc:['siete','7','vii'],norma:'Guía del PEC (2008), paso 7, pág. 54'},
  {k:'dg-o-10',tema:'oper',tipo:'comp',q:'En el ejemplo, cada año se elabora el ___ tomando del PEC los compromisos de acción que aún no se han cumplido.',a:'POA',acc:['poa','el poa','plan operativo anual'],norma:'Guía del PEC (2008), paso 7, pág. 51'}
];

// ===================== LABORATORIO · CONSTRUYA EL PEC EN 7 PASOS =====================
// Caso guiado: quien estudia asume la dirección de un centro inventado
// que no tiene PEC y lo va construyendo, paso por paso, solo con lo que
// la guía propone y con sus propios ejemplos. Cada opción lleva su
// razón, y cada caso el paso y la página que lo resuelven. Solo una
// opción lleva `ok:true`. El «Centro Educativo Río de Letras» no
// existe: es inventado, y la misión lo dice.
const laboratorioDirector={
  titulo:'Construya el PEC en 7 pasos',
  intro:'Usted acaba de asumir la dirección del Centro Educativo Río de Letras, un centro inventado que no tiene PEC. Lea cada caso, decida qué haría usted y compare su decisión con lo que propone la guía.',
  casos:[
    {k:'lab-motivar',tema:'base',titulo:'Paso 1 · La primera reunión',
     situacion:'Es su primera semana. Usted quiere empezar el PEC y tiene tres ideas para arrancar.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo escribo yo en vacaciones y lo presento ya terminado.',ok:false,porque:'El PEC es construido con la participación de la comunidad escolar: no es un documento de una sola persona.'},
       {t:'Reúno a docentes y directivos para reflexionar sobre las metas educativas y sobre cómo está el centro frente a ellas.',ok:true,porque:'Así abre el Paso 1, «Nos motivamos»: una reunión de docentes y directivos que dialogan sobre las metas educativas y sobre la necesidad de pensar en forma estratégica.'},
       {t:'Pido prestado el PEC de otro centro y le cambio el nombre.',ok:false,porque:'El PEC parte de un diagnóstico exhaustivo de las dimensiones de la gestión de SU centro.'}
     ],norma:'Guía del PEC (2008), paso 1, págs. 07 a 09'},
    {k:'lab-invitar',tema:'base',titulo:'Paso 1 · A quiénes se invita',
     situacion:'La reunión de docentes y directivos terminó de acuerdo: el centro necesita un PEC. Falta decidir quién lo construye.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Definimos la fecha de la próxima reunión y cuántos padres, madres, alumnos y líderes comunitarios invitaremos al equipo de construcción del PEC.',ok:true,porque:'Así concluye el Paso 1: organizándose para elaborarlo e invitando a los demás actores.'},
       {t:'Nombro una comisión de tres docentes y que ellos lo hagan.',ok:false,porque:'La guía pide que madres, padres, alumnos, alumnas, líderes comunitarios, docentes y directivos participen desde el inicio hasta el final.'},
       {t:'Espero a que la autoridad me mande un formato.',ok:false,porque:'La guía propone organizarse ya: definir fecha e invitados para integrar el equipo.'}
     ],norma:'Guía del PEC (2008), paso 1, pág. 10; paso 2, pág. 11'},
    {k:'lab-para-que',tema:'diag',titulo:'Paso 2 · «Ya conocemos la realidad»',
     situacion:'En la reunión con todos los actores, un docente con muchos años en el centro dice: «¿Y para qué vamos a perder el tiempo haciendo un diagnóstico, si ya conocemos la realidad? Lo importante es que actuemos».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le doy la razón y pasamos directo a escribir la visión.',ok:false,porque:'La guía dice que eso es sumamente grave: a partir de un análisis muy superficial se tomarían las decisiones que definen la vida del centro.'},
       {t:'Hago yo una lista rápida de problemas, de memoria.',ok:false,porque:'El diagnóstico aspira a una mirada completa y debe ser realizado por los diferentes actores educativos.'},
       {t:'Explico el ejemplo del médico que trata una malaria cuando era tifoidea, y hacemos el diagnóstico.',ok:true,porque:'Es el ejemplo de la guía: decidir con solo los síntomas externos daña al paciente, y eso y más les pasa a los niños, las niñas y los jóvenes.'}
     ],norma:'Guía del PEC (2008), paso 2, pág. 12'},
    {k:'lab-equipos',tema:'diag',titulo:'Paso 2 · Cómo se organizan',
     situacion:'Hay que investigar la historia del centro y las cinco dimensiones de la gestión. Usted debe proponer cómo organizarse.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Equipos integrados con padres, madres, alumnos, directivos y docentes; cada uno investiga los antecedentes o una dimensión, con sus tareas, responsables, tiempo y recursos.',ok:true,porque:'Es la forma de organizarse que propone la guía, y su ejemplo reparte la historia y las dimensiones entre seis equipos.'},
       {t:'Que los docentes investiguen todo y las familias solo lleguen a oír los resultados.',ok:false,porque:'Los equipos son integrados: las familias y los alumnos también investigan.'},
       {t:'Investigamos solo la dimensión pedagógica, que es la importante.',ok:false,porque:'Cada dimensión debe ser diagnosticada y atendida; se separan con el único propósito de no olvidar algún aspecto.'}
     ],norma:'Guía del PEC (2008), paso 2, págs. 14 y 15'},
    {k:'lab-indicadores',tema:'diag',titulo:'Paso 2 · Los indicadores',
     situacion:'A una comisión le tocó investigar los indicadores educativos. Trae los libros de registro (matrícula, evaluación, partes mensuales) y le pregunta qué hace con ellos.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Que lea los libros en voz alta en la plenaria.',ok:false,porque:'La guía pide tabular la información para que se pueda interpretar.'},
       {t:'Que tabule los indicadores de los últimos tres años en una tabla y haga un gráfico de barras por cada indicador.',ok:true,porque:'Es el ejemplo de la guía: una tabla por años y un gráfico de barras por indicador, para comparar los resultados y facilitar la interpretación.'},
       {t:'Que reporte solo el año en curso, que es el que importa.',ok:false,porque:'El ejemplo compara los resultados de los últimos tres años.'}
     ],norma:'Guía del PEC (2008), paso 2, pág. 16'},
    {k:'lab-nudos',tema:'diag',titulo:'Paso 2 · De los problemas a sus causas',
     situacion:'La plenaria hizo el árbol de fortalezas y debilidades y priorizó los nudos críticos por dimensión. Uno es el del ejemplo de la guía: «Reprobación alta en primer grado». Varios quieren pasar ya a escribir el PEC.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Pasamos a escribir: con la lista de problemas alcanza.',ok:false,porque:'La guía dice que identificar y priorizar es un paso importante, pero no suficiente.'},
       {t:'Escojo yo la solución para cada problema.',ok:false,porque:'El análisis se hace entre todos, con una herramienta que ordene causas, efectos y soluciones.'},
       {t:'Antes ahondamos en las causas, los efectos y las posibles soluciones, con un diagrama causa-efecto.',ok:true,porque:'Es lo que pide la guía, y su ejemplo pone el problema con su causa, su efecto y su solución en un cuadro.'}
     ],norma:'Guía del PEC (2008), paso 2, págs. 20 y 21'},
    {k:'lab-vision',tema:'rumbo',titulo:'Paso 3 · La visión',
     situacion:'Toca construir la visión del centro. Usted ya tiene una redactada que le gusta mucho, y un docente propone ahorrarse el trabajo.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Nos reunimos en equipos, elaboramos una propuesta de visión, la compartimos y la consensuamos en plenaria.',ok:true,porque:'Así lo pide la guía: la visión debe ser la máxima aspiración, no de los directivos, sino de toda la comunidad educativa.'},
       {t:'Presento la mía y pido que la aprueben por aplauso.',ok:false,porque:'La visión no es la aspiración de los directivos: es de toda la comunidad educativa.'},
       {t:'Copiamos la visión del ejemplo de la guía, que dice «Para el año 2015».',ok:false,porque:'Ese texto es un ejemplo de 2008. La visión es de cada centro, y puede llevar o no fecha de cumplimiento.'}
     ],norma:'Guía del PEC (2008), paso 3, págs. 23 y 24'},
    {k:'lab-mision',tema:'rumbo',titulo:'Paso 3 · La misión y los principios',
     situacion:'Ya hay visión. Un equipo no sabe por dónde empezar la misión, y otro propone dejar los principios «para después».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'La misión la escribo yo y los principios se omiten.',ok:false,porque:'La guía pide construir la misión en plenaria y elaborar la lista de principios que guiarán al centro.'},
       {t:'Respondemos en equipos las seis preguntas de la estrella de la misión y, definidas la visión y la misión, proponemos y consensuamos los principios de gestión.',ok:true,porque:'La estrella de la misión es la herramienta de la guía, y los principios son valores fundamentales, no negociables, que le dan al centro su sello característico.'},
       {t:'Usamos como misión el lema del centro.',ok:false,porque:'La misión sale de responder quiénes somos, qué hacemos, a quiénes queremos beneficiar y cuál es nuestra razón de ser.'}
     ],norma:'Guía del PEC (2008), paso 3, págs. 25 y 26'},
    {k:'lab-estrategias',tema:'rumbo',titulo:'Paso 4 · Del problema al compromiso',
     situacion:'Para el nudo crítico «Reprobación alta en primer grado» hay que definir las estrategias de acción.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Escribo «mejorar la educación» y con eso basta.',ok:false,porque:'El objetivo estratégico debe ser preciso, oportuno, factible y desafiante, y formularse a partir del problema.'},
       {t:'Reparto yo las tareas a cada docente por memorando.',ok:false,porque:'El compromiso de acción es un auto compromiso de cada actor y no una delegación de los Directivos.'},
       {t:'Formulamos un objetivo estratégico a partir del problema y cada actor asume los compromisos de acción que se requieran.',ok:true,porque:'Es el ejemplo de la guía: «La reprobación escolar se ha reducido en primer grado…» y, para lograrlo, compromisos como capacitar al personal o adquirir libros de lectura y matemáticas.'}
     ],norma:'Guía del PEC (2008), paso 4, págs. 28 y 29'},
    {k:'lab-instrumentos',tema:'oper',titulo:'Paso 5 · Los instrumentos',
     situacion:'En el diagnóstico salió que «existen pocas normas en el centro» y que «no hay claridad en las funciones de cada ente», dos nudos del ejemplo de la guía.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Nos organizamos en 3 equipos y elaboramos una propuesta de los instrumentos de regulación que necesita el centro, con base en los nudos críticos priorizados; la consensuamos en plenaria.',ok:true,porque:'Así cierra el Paso 5. Los instrumentos que nombra son los manuales de organización y funciones, el reglamento de convivencia y los manuales de procedimientos administrativos.'},
       {t:'Dicto yo un reglamento con sanciones y lo pego en la pared.',ok:false,porque:'El reglamento parte de las leyes vigentes en el país y de los acuerdos y compromisos consensuados por el centro.'},
       {t:'No hacemos nada: las normas restan libertad.',ok:false,porque:'La guía dice que estos instrumentos se requieren para implementar con éxito el PEC y mejorar la gestión del centro.'}
     ],norma:'Guía del PEC (2008), paso 5, págs. 31, 34 y 35'},
    {k:'lab-proyectos',tema:'oper',titulo:'Paso 6 · Los proyectos específicos',
     situacion:'La plenaria revisa los problemas priorizados y sus alternativas de solución. Hay que decidir cómo se van a operativizar.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Dejamos las soluciones escritas en el PEC y ya.',ok:false,porque:'El PEC es el proyecto macro y se operativiza a través de los proyectos específicos.'},
       {t:'Decidimos cuáles son proyectos de mejoramiento, los diseñamos de manera que cada uno tenga un equipo responsable y elaboramos un cronograma de ejecución de todos.',ok:true,porque:'Es lo que pide la guía. Su cronograma de ejemplo pone, de cada proyecto, la dimensión, el responsable y los años de ejecución.'},
       {t:'Hacemos un solo proyecto con todo y que lo coordine la Dirección.',ok:false,porque:'Cada proyecto específico debe tener su equipo responsable.'}
     ],norma:'Guía del PEC (2008), paso 6, págs. 37 y 48'},
    {k:'lab-evaluar',tema:'oper',titulo:'Paso 7 · Cómo se evalúa',
     situacion:'El documento ya casi está. Un padre pregunta: «¿Y cómo vamos a saber si esto se cumple?».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le digo que eso se verá cuando el PEC termine.',ok:false,porque:'La evaluación oportuna es la que asegura la implementación del PEC.'},
       {t:'Le digo que la supervisión se encarga.',ok:false,porque:'En el ejemplo de la guía, es el propio centro el que evalúa, y la Dirección elabora los instrumentos.'},
       {t:'En plenaria definimos las formas y los tiempos: evaluaciones de proceso y de resultados, el POA de cada año con los compromisos que aún no se han cumplido, reuniones mensuales y una evaluación de resultados al finalizar el año.',ok:true,porque:'Es el ejemplo del Paso 7 de la guía.'}
     ],norma:'Guía del PEC (2008), paso 7, pág. 51'},
    {k:'lab-documento',tema:'oper',titulo:'Para cerrar · El documento',
     situacion:'Se respondieron las cuatro preguntas: ¿de dónde venimos?, ¿dónde estamos?, ¿hacia dónde queremos ir? y ¿cómo vamos a lograrlo? Falta armar el documento.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Organizamos una comisión que se encargue de estructurar el documento y decidimos los aspectos que se incluirán en él.',ok:true,porque:'Así cierra la guía, con un ejemplo de estructura en siete partes: Datos Generales; Diagnóstico; Misión, Visión y Principios de Gestión; Estrategias de acción; Instrumentos de Regulación; Proyectos Específicos, y Evaluación del PEC.'},
       {t:'Junto yo las actas y las engrapo.',ok:false,porque:'La guía pide una comisión que estructure el documento y que entre todos se decida qué se incluye.'},
       {t:'No hace falta documento: lo importante fue el proceso.',ok:false,porque:'La guía termina con la estructura del documento del PEC y con el llamado a implementarlo todos juntos.'}
     ],norma:'Guía del PEC (2008), paso 7, págs. 51 y 54'}
  ]
};
