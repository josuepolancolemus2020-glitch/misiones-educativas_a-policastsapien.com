/* ============================================================
   M.E.T.A.S · Misión D01 · Cómo es el concurso de Directiva Docente
   y cómo se gana · CONTENIDO
   ------------------------------------------------------------
   Aquí solo hay datos: lo que la misión dice, pregunta y guarda. Ni
   una función. Quien pinta las pantallas, lleva el XP y arma el examen
   es el motor compartido (js/motor-mision.js). El laboratorio, el
   diagnóstico y el panel de «qué falta para el 100 %» los pinta
   js/d01-concurso-propio.js con los datos de aquí.

   Para corregir un dato de esta misión se toca ESTE archivo y nada más.

   ► PARA QUIÉN ES. Para el docente que se prepara para el Concurso de
     Directiva Docente (director, subdirector o secretario de un
     centro). Es una Misión del maestro: se abre desde la Zona Docente
     (js/tools/formacion-docente.js, área «directiva») y lleva el
     candado de js/solo-docente.js. No está en el catálogo del alumno
     (js/data/misiones.js) ni en ninguna ruta: lo vigila
     `_dev/verifica-directiva-d01.js`. Se habla de usted.

   ► DE DÓNDE SALE CADA COSA. Solo de dos normas, y las dos están en
     `_dev/leyes/`:
     · REGLAMENTO = `_dev/leyes/reglamento-estatuto-docente-acuerdo-0760-se-99.pdf`.
       Reglamento General del Estatuto del Docente Hondureño, Acuerdo
       Ejecutivo 0760-SE-99. Se usan los artículos 2 (numeral 22), 6,
       60, 61, 62, 63, 66 a 93, 102, 103, 215 y 216.
     · ESTATUTO = `_dev/leyes/estatuto-docente-decreto-136-97.pdf`.
       Estatuto del Docente Hondureño, Decreto 136-97. Se usan los
       artículos 16 a 24 y 64 a 67.
     Cada pregunta lleva en `norma` la norma y el artículo de donde
     sale, y la sonda comprueba que ese artículo se use de verdad en
     esta lista. El PDF es el que acredita.

   ► ERRATAS DEL PDF DEL REGLAMENTO (se dicen en Recursos y no se
     pregunta nada que dependa de ellas):
     · art. 78: «En ningún caso, las ternas examinadas podrán elaborar
       las pruebas a aplicar». La frase está así en el PDF.
     · art. 80: «par optar» por «para optar».
     · art. 89: «o pena de incurrir en responsabilidad» por «so pena».
     · art. 92: «dentro de los res días hábiles». No se puede saber si
       es «tres» u otro número: ese plazo NO se enseña ni se pregunta.
     · Estatuto, art. 17: «prueba psicosométrica»; el Reglamento, art.
       77, escribe «psicométrica», que es la palabra que se usa aquí.

   ► LO QUE NO ESTÁ EN `_dev/leyes/` Y POR ESO NO SE AFIRMA (fuentes
     pendientes; la lista que lee el docente está en Recursos):
     · Acuerdo 0707-SE-2022, de las Juntas de Selección. No está el
       PDF: no se cita como fuente de nada.
     · La Tabla de Ponderación de Méritos (el art. 81 la nombra, pero
       no la trae): no se dice cuántos puntos vale cada mérito.
     · Los manuales de selección (art. 215) y el Manual de
       Clasificación de Puestos y Salarios.
     · Cuánto pesa cada parte del concurso en el promedio final.
     · La convocatoria, la fecha y el temario del concurso de 2027.
       Que la prueba se haga en un lector electrónico es un dato de
       prensa, no de una norma: se dice así y no se pregunta.

   ► TODOS los casos y situaciones son inventados para esta misión.
     No hay ningún dato de una persona real.

   ► PARA EL QUE EDITE: `_dev/genera-campeonisimo.js` y
     `_dev/genera-materia.js` leen este archivo como texto y buscan
     los bancos por su declaración. Por eso en estos comentarios no se
     escribe una declaración de ejemplo.
   ============================================================ */

// ===================== TEXTOS PROPIOS DE LA MISIÓN =====================
const TEXTOS={
  titulo:'El concurso de Directiva Docente',
  emoji:'🏛️',
  materia:'Directiva Docente',
  confeti:['#6d28d9','#a78bfa','#b45309','#f59e0b','#fde68a'],
  impresion:{acento:'#6d28d9',fondo:'#f3eeff'},
  rutaEtiqueta:'Secuencia',
  widgetIdentifica:{paso:'Situación',fin:'🎉 ¡Todas las situaciones resueltas!'},
  tareaIdentifica:['Copie cada situación en su cuaderno. Escriba al lado si corresponde concurso general o concurso específico, y el artículo que lo dice.','<strong>Ejemplo:</strong> En marzo queda vacante la dirección de un centro. → <span style="color:var(--jade);font-weight:700;">Específico: Reglamento, art. 75</span>'],
  tareaClasifica:{instruccion:'Copie la siguiente tabla en su cuaderno y complétela con cada situación.',columnas:['Situación','¿Qué manda la norma?','Artículo','¿Quién actúa?','Plazo']},
  diploma:['Todavía falta: vuelva a la guía y repita el diagnóstico.','Va por buen camino. El 75 % es el piso, no la meta.','Ya pasa el listón. Ahora vaya por los puntos que faltan.','Muy bien. Repase lo que falló hasta que no falle nada.','¡Domina cómo es el concurso! Siga con la próxima misión.']
};

// ===================== IDENTIDAD Y GUARDADO =====================
const SAVE_KEY='directiva_d01_concurso_v1';
const MXP=200;
// Quince secciones con estrella: las catorce de antes y «Afianza lo
// aprendido», que la gana al terminar sus actividades. `MXP` no sube:
// ya era un tope por debajo de lo que la misión reparte, y subirlo le
// bajaría la constancia a quien ya había llegado.
const TOTAL_SECTIONS=15;

// ===================== LOGROS =====================
const ACHIEVEMENTS={
  primer_quiz:{icon:'🏛️',label:'Primer quiz del concurso superado'},
  flash_master:{icon:'🃏',label:'Todas las tarjetas del concurso exploradas'},
  clasif_pro:{icon:'🗂️',label:'Distingue el concurso general del específico'},
  id_master:{icon:'🔍',label:'Buen ojo para el dato que decide'},
  reto_hero:{icon:'🏆',label:'Reto del 75 % superado'},
  nivel3:{icon:'📝',label:'¡Ya está inscrito! Nivel 3'},
  nivel5:{icon:'📋',label:'¡En la lista! Nivel 6'},
  widgets_master:{icon:'🧩',label:'Plazos y responsables dominados'}
};

// ===================== NIVELES =====================
const lvls=[{t:0,n:'Aspirante 🌱'},{t:25,n:'Lee la norma 📖'},{t:55,n:'Inscrito 📝'},{t:90,n:'Conoce las pruebas 🧠'},{t:130,n:'Pasa el 75 % ✅'},{t:165,n:'En la lista 📋'},{t:190,n:'Listo para dirigir 🏛️'}];

// ===================== TARJETAS =====================
// Cada tarjeta dice su norma y su artículo. «Reglamento» es el Acuerdo
// 0760-SE-99 y «Estatuto» es el Decreto 136-97.
const fcData=[
  {w:'Directiva Docente',a:'🏛️ Quien participa en la <strong>dirección, administración y supervisión</strong> del proceso de enseñanza y aprendizaje en un centro. La forman el director, el subdirector y el secretario. <em>Reglamento, arts. 2 (numeral 22) y 63.</em>'},
  {w:'Reclutamiento',a:'🧭 La función que cumple la <strong>identificación, inscripción, clasificación y proposición</strong> de aspirantes a puestos vacantes. Se hace por concurso. <em>Reglamento, art. 66.</em>'},
  {w:'Junta Departamental de Selección',a:'👥 El órgano al que le corresponden los concursos de <strong>Directiva Docente</strong>, Técnica Docente y docente en servicio estricto en cada departamento. <em>Reglamento, art. 69.</em>'},
  {w:'Concurso general',a:'📅 El de todos los años: se efectúa <strong>del 20 al 30 de enero</strong>, en el lugar que designe la junta. <em>Reglamento, art. 73; Estatuto, art. 18.</em>'},
  {w:'Concurso específico',a:'🎯 El que se hace <strong>solo en tres casos</strong>; el primero, una vacante de Directiva Docente. Se practica dentro de los 15 días hábiles siguientes a la vacante. <em>Reglamento, arts. 75 y 76.</em>'},
  {w:'Publicidad del concurso',a:'📻 Por medios <strong>radiales y escritos</strong>, con las fechas y lugares de inscripción, el día de la práctica y los requisitos de cada cargo. <em>Reglamento, art. 71.</em>'},
  {w:'Lo que comprende el concurso',a:'🧩 Al menos: <strong>prueba de aptitud y conocimiento</strong>, <strong>calificación de méritos</strong>, <strong>prueba psicométrica</strong> (e investigación de antecedentes si es el caso) y <strong>calificación de títulos y de créditos</strong>. <em>Reglamento, art. 77.</em>'},
  {w:'El 75 % para continuar',a:'🚦 Las pruebas de conocimiento se califican de 1 a 100 %. Para <strong>continuar en el concurso</strong> hace falta una nota promedio de 75 %. <em>Reglamento, art. 78.</em>'},
  {w:'El 75 % para aprobar',a:'✅ Los resultados de las partes se suman, y el <strong>promedio de la calificación final</strong> no debe ser menor a 75 %. <em>Reglamento, art. 77.</em>'},
  {w:'Capacidad técnica, administrativa y de dirección',a:'🧠 Lo que se mide <strong>además</strong> a quien opta a un cargo de Directiva Docente. <em>Reglamento, art. 80.</em>'},
  {w:'Tabla de Ponderación de Méritos',a:'📊 La base con que la Subgerencia de Recursos Humanos Docentes califica el <strong>puntaje por méritos profesionales</strong>. La tabla no está en la norma que tenemos: es fuente pendiente. <em>Reglamento, art. 81.</em>'},
  {w:'Publicación de resultados',a:'📢 La junta los publica en un plazo <strong>no mayor de 20 días hábiles</strong> después de la práctica. <em>Reglamento, art. 83.</em>'},
  {w:'Orden de adjudicación',a:'🥇 Primero las <strong>solicitudes de traslado</strong>; después la lista de <strong>exonerados de concurso</strong>; al final el listado del concurso, <strong>en orden descendente</strong>. <em>Reglamento, art. 89.</em>'},
  {w:'Tres días',a:'⏳ El tiempo para presentarse a ocupar el puesto después de la <strong>notificación por escrito</strong>. Si no, pasa a quien sigue en la lista. <em>Reglamento, art. 91.</em>'}
];

// ===================== QUIZ =====================
const qzData=[
  {q:'Queda vacante la dirección de un centro de su departamento. ¿Qué junta hace el concurso? (Reglamento, art. 69)',o:['a) La Junta Nacional de Selección','b) La Junta Departamental de Selección','c) La Junta Nacional de Dirección Docente','d) Ninguna: nombra el alcalde'],c:1},
  {q:'¿En qué fechas se efectúan los concursos generales? (Reglamento, art. 73)',o:['a) Del 1 al 15 de febrero','b) Del 1 al 10 de diciembre','c) Del 20 al 30 de enero','d) Cuando hay presupuesto'],c:2},
  {q:'Su promedio en las pruebas de conocimiento es 74 %. ¿Qué pasa? (Reglamento, art. 78)',o:['a) No continúa en el concurso','b) Continúa, porque pasó de 70 %','c) Continúa, si tiene muchos méritos','d) Repite la prueba al día siguiente'],c:0},
  {q:'¿Qué se le mide de más a quien concursa para Directiva Docente? (Reglamento, art. 80)',o:['a) La letra y la ortografía','b) El número de alumnos que ha tenido','c) Los años de vivir en el municipio','d) La capacidad técnica, administrativa y de dirección'],c:3},
  {q:'¿Quién califica el puntaje por méritos profesionales? (Reglamento, art. 81)',o:['a) El propio aspirante','b) La Subgerencia de Recursos Humanos Docentes','c) El director saliente','d) La sociedad de padres de familia'],c:1},
  {q:'La prueba fue hoy. ¿Cuánto tiempo tiene la junta, como máximo, para publicar los resultados? (Reglamento, art. 83)',o:['a) 5 días hábiles','b) 10 días hábiles','c) 20 días hábiles','d) 60 días hábiles'],c:2},
  {q:'Al adjudicar un puesto vacante, ¿qué va primero? (Reglamento, art. 89)',o:['a) Las solicitudes de traslado','b) El primer lugar del concurso','c) Los exonerados de concurso','d) El docente con más años en el centro'],c:0},
  {q:'Con un promedio final de 76 % usted aprueba. ¿Por qué conviene sacar más? (Reglamento, art. 89)',o:['a) Porque con 76 % hay que repetir el concurso','b) Porque el 76 % solo vale por un mes','c) Porque los méritos se borran con menos de 90 %','d) Porque los puestos se adjudican en orden descendente'],c:3},
  {q:'Le notifican por escrito la propuesta de nombramiento. ¿Cuánto tiempo tiene para presentarse? (Reglamento, art. 91)',o:['a) Un día','b) Tres días','c) Quince días','d) Un mes'],c:1}
];

// ===================== CLASIFICA =====================
const classGroups=[
  {label:['General','Específico'],headA:'📅 Concurso general',headB:'🎯 Concurso específico',colA:'gen',colB:'esp',
   words:[{w:'Se efectúa del 20 al 30 de enero',t:'gen'},{w:'Cubre una vacante de Directiva Docente',t:'esp'},{w:'Se llama con 15 días hábiles de antelación',t:'gen'},{w:'Se practica dentro de los 15 días hábiles siguientes a la vacante',t:'esp'},{w:'Se efectúa cada año',t:'gen'},{w:'Plaza nueva con requerimientos especiales',t:'esp'},{w:'Su lista vale hasta un año',t:'gen'},{w:'Ya se nombró a todos los aprobados y surge otra vacante',t:'esp'},{w:'Quien lo aprueba en su especialidad no necesita otro para un cargo dentro de ella',t:'gen'},{w:'Si queda desierto, se cotejan los currículum vitae',t:'esp'}]},
  {label:['Lo dice la norma','Pendiente'],headA:'📜 Lo dice la norma que tenemos',headB:'⏳ Pendiente: no está en esa norma',colA:'nor',colB:'pen',
   words:[{w:'Promedio final mínimo de 75 %',t:'nor'},{w:'El temario del concurso de 2027',t:'pen'},{w:'Resultados en 20 días hábiles como máximo',t:'nor'},{w:'La fecha exacta del examen de 2027',t:'pen'},{w:'Los méritos se califican con una tabla',t:'nor'},{w:'Cuántos puntos vale cada mérito',t:'pen'},{w:'Los puestos se adjudican en orden descendente',t:'nor'},{w:'Que la prueba se haga en un lector electrónico',t:'pen'},{w:'A la Directiva Docente se le mide la capacidad de dirección',t:'nor'},{w:'Cuántas preguntas trae la prueba',t:'pen'}]},
  {label:['Antes','Después'],headA:'📝 Antes de la prueba',headB:'📢 Después de la prueba',colA:'ant',colB:'des',
   words:[{w:'La Secretaría entrega el listado de plazas vacantes',t:'ant'},{w:'La junta publica los resultados',t:'des'},{w:'Aviso por radio y por escrito',t:'ant'},{w:'Los listados van a la autoridad',t:'des'},{w:'Llenar la ficha de inscripción',t:'ant'},{w:'Adjudicación del puesto',t:'des'},{w:'Decir si acepta cubrir interinatos',t:'ant'},{w:'Notificación por escrito de la propuesta',t:'des'},{w:'Comprobar que reúne los requisitos del puesto',t:'ant'},{w:'Formular el proyecto de mejoras de calidad',t:'des'}]},
  {label:['Junta','Autoridad'],headA:'👥 Le toca a la junta de selección',headB:'🖊️ Le toca a la autoridad (la Dirección Departamental y su Subgerencia)',colA:'jun',colB:'aut',
   words:[{w:'Dar publicidad al concurso',t:'jun'},{w:'Adjudicar los puestos de Directiva Docente',t:'aut'},{w:'Elaborar las pruebas con una comisión de su seno',t:'jun'},{w:'Tramitar los nombramientos',t:'aut'},{w:'Nombrar comisiones de calificación y de fiscalización',t:'jun'},{w:'Calificar el puntaje por méritos con la tabla',t:'aut'},{w:'Publicar los resultados',t:'jun'},{w:'Cotejar currículum si el específico queda desierto',t:'aut'},{w:'Elaborar los listados de participantes y de exonerados',t:'jun'},{w:'Seguir el orden: traslados, exonerados y lista',t:'aut'}]}
];

// ===================== IDENTIFICA =====================
// `c` es la posición de la palabra que hay que tocar, contando desde cero.
const idData=[
  {s:['La','junta','publica','los','resultados','en','veinte','días','hábiles.'],c:6,busca:'el plazo máximo, en días hábiles'},
  {s:['El','concurso','general','se','efectúa','en','enero.'],c:6,busca:'el mes del concurso general'},
  {s:['Para','aprobar,','el','promedio','final','no','baja','de','75 %.'],c:8,busca:'el listón para aprobar'},
  {s:['Los','méritos','los','califica','la','Subgerencia.'],c:5,busca:'quién califica los méritos'},
  {s:['Primero','van','los','traslados,','luego','los','exonerados','y','después','la','lista.'],c:3,busca:'lo que se atiende primero al adjudicar'},
  {s:['El','listado','del','concurso','se','sigue','en','orden','descendente.'],c:8,busca:'la palabra que dice cómo se recorre la lista'},
  {s:['Al','director','se','le','mide','además','su','capacidad','de','dirección.'],c:9,busca:'una capacidad que se mide de más a la Directiva Docente'},
  {s:['La','propuesta','se','notifica','por','escrito','y','hay','tres','días.'],c:8,busca:'cuántos días hay para presentarse'}
];

// ===================== COMPLETA =====================
const cmpData=[
  {s:'Los concursos de Directiva Docente corresponden a la Junta ___ de Selección.',opts:['Departamental','Nacional','Escolar'],c:0},
  {s:'El concurso general se efectúa del 20 al 30 de ___.',opts:['febrero','enero','noviembre'],c:1},
  {s:'Para continuar en el concurso se requiere una nota promedio de ___ %.',opts:['60','70','75'],c:2},
  {s:'El concurso comprende una prueba de aptitud y ___.',opts:['conocimiento','velocidad','redacción'],c:0},
  {s:'Los méritos se califican con base en la Tabla de ___ de Méritos.',opts:['Sueldos','Ponderación','Asistencia'],c:1},
  {s:'Los resultados se publican en un plazo no mayor de ___ días hábiles.',opts:['5','10','20'],c:2},
  {s:'El listado del concurso se sigue en orden ___.',opts:['descendente','alfabético','de llegada'],c:0},
  {s:'La propuesta de nombramiento se notifica por ___.',opts:['teléfono','escrito','radio'],c:1}
];

// ===================== WIDGETS =====================
// «Ponlo en orden»: los pasos van escritos en el orden correcto; el motor los baraja.
const ordenaData=[
  {label:'El camino del concurso (Reglamento, arts. 71 a 89)',steps:['La Secretaría entrega el listado de plazas vacantes','La junta da publicidad al concurso','El aspirante se inscribe','Se practican las pruebas','La junta publica los resultados','Se adjudican los puestos']},
  {label:'El orden para adjudicar un puesto (Reglamento, art. 89)',steps:['Solicitudes de traslado','Lista de exonerados de concurso','Listado del concurso, en orden descendente']},
  {label:'Después de ganar (Reglamento, arts. 91 y 93; Estatuto, art. 23)',steps:['Recibir por escrito la propuesta de nombramiento','Presentarse dentro de los tres días','Aceptar el nombramiento permanente','Formular el proyecto de mejoras de calidad']}
];
// «¿En qué parte del camino está?»: situaciones inventadas para esta misión.
const describeData=[
  {desc:'Usted oye en la radio las fechas y los lugares de inscripción, el día de la práctica y los requisitos de cada cargo.',ans:'Publicidad',opts:['Publicidad','Pruebas','Resultados','Adjudicación']},
  {desc:'Usted escribe en su ficha que sí está dispuesto a cubrir interinatos mientras llega su turno.',ans:'Inscripción',opts:['Resultados','Inscripción','Adjudicación','Pruebas']},
  {desc:'Le miden la capacidad técnica, administrativa y de dirección.',ans:'Pruebas',opts:['Adjudicación','Publicidad','Pruebas','Inscripción']},
  {desc:'Han pasado doce días hábiles desde la práctica y la junta da a conocer la lista con los puntajes.',ans:'Resultados',opts:['Inscripción','Pruebas','Publicidad','Resultados']},
  {desc:'El Director Departamental atiende primero las solicitudes de traslado y después a los exonerados.',ans:'Adjudicación',opts:['Adjudicación','Resultados','Inscripción','Publicidad']},
  {desc:'Una comisión del seno de la junta termina de elaborar lo que se va a aplicar a los aspirantes.',ans:'Pruebas',opts:['Publicidad','Pruebas','Adjudicación','Resultados']},
  {desc:'Usted comprueba que reúne los requisitos del puesto por el que quiere concursar.',ans:'Inscripción',opts:['Resultados','Adjudicación','Inscripción','Pruebas']},
  {desc:'Le llega por escrito una propuesta de nombramiento y corre el plazo de tres días.',ans:'Adjudicación',opts:['Pruebas','Publicidad','Resultados','Adjudicación']}
];
// «¿Cuánto tiempo dice la norma?»: del trámite al plazo.
const emparejaData=[
  {term:'Publicar los resultados después de la práctica (Reglamento, art. 83)',resp:'20 días hábiles como máximo',opts:['20 días hábiles como máximo','Tres días','Un año','No antes de treinta días']},
  {term:'Llamar al concurso general (Reglamento, art. 76)',resp:'Con 15 días hábiles de antelación',opts:['Con tres días de antelación','Con 15 días hábiles de antelación','Con 20 días hábiles de antelación','Con un año de antelación']},
  {term:'Practicar el concurso específico (Reglamento, art. 76)',resp:'Dentro de los 15 días hábiles siguientes a la vacante',opts:['Del 20 al 30 de enero','Dentro de los tres días siguientes a la vacante','Dentro de los 15 días hábiles siguientes a la vacante','Cuando termine el año lectivo']},
  {term:'Presentarse a ocupar el puesto tras la notificación por escrito (Reglamento, art. 91)',resp:'Dentro de los tres días siguientes',opts:['Dentro de los 20 días hábiles siguientes','Dentro del mes siguiente','Dentro de los 15 días hábiles siguientes','Dentro de los tres días siguientes']},
  {term:'Repetir un concurso que se declaró fracasado (Reglamento, art. 85)',resp:'En un plazo no menor de treinta días',opts:['En un plazo no menor de treinta días','Al día siguiente','En un plazo no mayor de tres días','Hasta el enero siguiente']}
];
// «¿Quién lo hace?»: de la tarea al órgano que la norma señala.
const situacionData=[
  {term:'Hacer el concurso para director, subdirector o secretario de un centro. (Reglamento, art. 69)',resp:'Junta Departamental de Selección',opts:['Junta Departamental de Selección','Junta Nacional de Selección','Subgerencia de Recursos Humanos Docentes','Secretaría de Educación']},
  {term:'Hacer el concurso para un cargo de la Directiva Departamental. (Reglamento, art. 68)',resp:'Junta Nacional de Selección',opts:['Junta Distrital de Selección','Junta Nacional de Selección','Director Departamental de Educación','Junta Departamental de Selección']},
  {term:'Calificar el puntaje por méritos profesionales con la tabla. (Reglamento, art. 81)',resp:'Subgerencia de Recursos Humanos Docentes',opts:['Junta Nacional de Dirección Docente','Secretaría de Educación','Subgerencia de Recursos Humanos Docentes','Junta Distrital de Selección']},
  {term:'Adjudicar los puestos de Directiva Docente y tramitar los nombramientos. (Reglamento, art. 89)',resp:'Director Departamental de Educación',opts:['Junta Nacional de Selección','Junta Departamental de Selección','Secretaría de Educación','Director Departamental de Educación']},
  {term:'Resolver las discrepancias sobre un nombramiento, con carácter definitivo. (Estatuto, art. 24)',resp:'Junta Nacional de Dirección Docente',opts:['Junta Nacional de Dirección Docente','Director Departamental de Educación','Junta Distrital de Selección','Subgerencia de Recursos Humanos Docentes']},
  {term:'Dar a conocer a las juntas, antes del concurso, el listado de plazas vacantes. (Reglamento, art. 72)',resp:'Secretaría de Educación',opts:['Junta Nacional de Dirección Docente','Secretaría de Educación','Junta Departamental de Selección','Director Departamental de Educación']}
];

// ===================== RETO FINAL =====================
const retoPairs=[
  {label:['Alcanza','No alcanza'],btnA:'✓ Alcanza el 75 %',btnB:'✗ No alcanza',colA:'alc',colB:'noa',
   words:[{w:'Promedio final de 75 %',t:'alc'},{w:'Promedio final de 74 %',t:'noa'},{w:'Promedio final de 90 %',t:'alc'},{w:'Promedio final de 60 %',t:'noa'},{w:'Promedio final de 82 %',t:'alc'},{w:'Promedio final de 70 %',t:'noa'},{w:'Promedio final de 100 %',t:'alc'},{w:'Promedio final de 50 %',t:'noa'},{w:'Promedio final de 76 %',t:'alc'},{w:'Promedio final de 69 %',t:'noa'}]},
  {label:['General','Específico'],btnA:'📅 General',btnB:'🎯 Específico',colA:'gen',colB:'esp',
   words:[{w:'Del 20 al 30 de enero',t:'gen'},{w:'Vacante de Directiva Docente',t:'esp'},{w:'Cada año',t:'gen'},{w:'Plaza nueva con requerimientos especiales',t:'esp'},{w:'Llamamiento 15 días hábiles antes',t:'gen'},{w:'15 días hábiles después de la vacante',t:'esp'},{w:'Lista válida hasta un año',t:'gen'},{w:'Puede declararse desierto y cotejarse currículum',t:'esp'},{w:'Lista de quienes aceptan interinatos',t:'gen'},{w:'Ya no quedan aprobados con derecho',t:'esp'}]},
  {label:['Lo pide','No lo pide'],btnA:'✓ Lo pide la norma',btnB:'✗ No lo pide',colA:'sip',colB:'nop',
   words:[{w:'Prueba de aptitud y conocimiento',t:'sip'},{w:'Carta de un diputado',t:'nop'},{w:'Calificación de méritos',t:'sip'},{w:'Votación de los padres de familia',t:'nop'},{w:'Prueba psicométrica',t:'sip'},{w:'Sorteo entre los aspirantes',t:'nop'},{w:'Calificación de títulos y de créditos',t:'sip'},{w:'Prueba de resistencia física',t:'nop'},{w:'Medición de la capacidad de dirección',t:'sip'},{w:'Recomendación del director saliente',t:'nop'}]}
];

// ===================== GENERADOR DE TAREAS =====================
// Situaciones inventadas. El tipo dice qué concurso corresponde y su artículo.
const identifyTaskDB=[
  {s:'Es enero y la junta llama a todos los docentes del departamento que quieran optar a un puesto.',type:'Concurso general: Reglamento, art. 73'},
  {s:'En abril se jubila la directora de un centro básico y el cargo queda vacante.',type:'Concurso específico: Reglamento, art. 75, numeral 1'},
  {s:'Se crea una plaza nueva que pide dominar la lengua de señas.',type:'Concurso específico: Reglamento, art. 75, numeral 3'},
  {s:'Ya se nombró a todos los aprobados del año y en agosto aparece otra vacante.',type:'Concurso específico: Reglamento, art. 75, numeral 2'},
  {s:'La junta anuncia la práctica para el 24 de enero, con quince días hábiles de antelación.',type:'Concurso general: Reglamento, arts. 73 y 76'},
  {s:'El subdirector de un instituto renuncia en junio.',type:'Concurso específico: Reglamento, art. 75, numeral 1'},
  {s:'Un docente aprobó en su especialidad y quiere un cargo dentro de ella sin volver a concursar.',type:'Le basta el concurso general: Reglamento, art. 84'},
  {s:'Queda vacante la secretaría de un centro y nadie se inscribe: el concurso queda desierto.',type:'Concurso específico desierto: Reglamento, art. 88'},
  {s:'La lista de enero pasado cumple más de un año y la autoridad quiere seguir usándola.',type:'Concurso general: su validez no pasa de un año. Estatuto, art. 19'},
  {s:'En octubre trasladan al secretario de un instituto y su cargo queda vacante.',type:'Concurso específico: Reglamento, art. 75, numeral 1'}
];
const classifyTaskDB=[
  {w:'La junta va a avisar del concurso',gen:'Publicidad radial y escrita, con fechas, día de la práctica y requisitos',n:'Reglamento, art. 71',g:'La junta de selección',t:'General: 15 días hábiles antes'},
  {w:'Queda vacante la dirección de un centro',gen:'Concurso específico',n:'Reglamento, arts. 75 y 76',g:'La Junta Departamental de Selección',t:'Dentro de los 15 días hábiles siguientes'},
  {w:'Terminó la práctica del concurso',gen:'Publicar los resultados',n:'Reglamento, art. 83',g:'La junta de selección',t:'No más de 20 días hábiles'},
  {w:'Hay que calificar los méritos de los aspirantes',gen:'Usar la Tabla de Ponderación de Méritos',n:'Reglamento, art. 81',g:'La Subgerencia de Recursos Humanos Docentes',t:'La norma no fija plazo'},
  {w:'Hay que adjudicar el puesto',gen:'Traslados, exonerados y lista en orden descendente',n:'Reglamento, art. 89',g:'El Director Departamental de Educación',t:'La norma no fija plazo'},
  {w:'Llega la propuesta de nombramiento por escrito',gen:'Presentarse a ocupar el puesto',n:'Reglamento, art. 91',g:'El docente con derecho al puesto',t:'Tres días'},
  {w:'El concurso se declaró fracasado',gen:'Realizarlo de nuevo',n:'Reglamento, art. 85',g:'La junta de selección',t:'No antes de treinta días'},
  {w:'Hay discrepancia sobre a quién nombrar',gen:'La resuelve, con carácter definitivo',n:'Estatuto, art. 24',g:'La Junta Nacional de Dirección Docente',t:'La norma no fija plazo'}
];
const completeTaskDB=[
  {s:'El reclutamiento docente se hace mediante ___.',opts:['concursos','sorteos','recomendaciones'],ans:'concursos'},
  {s:'Los concursos pueden ser generales y ___.',opts:['privados','específicos','secretos'],ans:'específicos'},
  {s:'El concurso de Directiva Docente corresponde a la Junta ___ de Selección.',opts:['Departamental','Escolar','Municipal'],ans:'Departamental'},
  {s:'La publicidad del concurso se hace por medios radiales y ___.',opts:['privados','digitales','escritos'],ans:'escritos'},
  {s:'El promedio de la calificación final no debe ser menor a ___ %.',opts:['75','70','60'],ans:'75'},
  {s:'La prueba ___ puede practicarse con el auxilio de un psicólogo o psiquiatra.',opts:['física','psicométrica','oral'],ans:'psicométrica'},
  {s:'A la Directiva Docente se le mide la capacidad técnica, administrativa y de ___.',opts:['oratoria','redacción','dirección'],ans:'dirección'},
  {s:'Los resultados se publican en un plazo no mayor de 20 días ___.',opts:['hábiles','feriados','lectivos'],ans:'hábiles'},
  {s:'El puesto lo adjudica el Director ___ de Educación.',opts:['Municipal','Departamental','Distrital'],ans:'Departamental'},
  {s:'Quien gana un puesto de Directiva Docente formula un proyecto de ___ de calidad.',opts:['gastos','horarios','mejoras'],ans:'mejoras'}
];
const explainQuestions=[
  {q:'Explique con sus palabras la diferencia entre el 75 % del artículo 78 y el 75 % del artículo 77 del Reglamento.',ans:'El del artículo 78 es la nota promedio de las pruebas de conocimiento que hace falta para continuar en el concurso. El del artículo 77 es el promedio de la calificación final, que suma todas las partes, y es el que hace falta para aprobar.'},
  {q:'Usted aprueba con 76 %. Explique por qué eso no le asegura un puesto, citando el artículo.',ans:'Porque los puestos se adjudican siguiendo el listado del concurso en orden descendente, después de los traslados y de los exonerados (Reglamento, art. 89). Quien tenga más puntaje va antes.'},
  {q:'Escriba, en orden, el camino del concurso desde que la Secretaría entrega las plazas vacantes hasta que usted recibe la propuesta de nombramiento. Ponga el artículo de cada paso.',ans:'Listado de plazas vacantes (art. 72); publicidad (art. 71) y llamamiento (art. 76); inscripción con los requisitos del puesto y la ficha (art. 74); pruebas (arts. 77 a 82); resultados en 20 días hábiles (art. 83); listados a la autoridad (art. 86); adjudicación en su orden (art. 89); notificación por escrito y tres días para presentarse (art. 91).'},
  {q:'En su departamento queda vacante la dirección de un centro en mayo. Explique qué concurso corresponde, quién lo hace y en qué plazo.',ans:'Corresponde un concurso específico (Reglamento, art. 75, numeral 1). Lo hace la Junta Departamental de Selección (art. 69). Debe practicarse dentro de los 15 días hábiles siguientes al surgimiento de la vacante, con publicidad radial y escrita en ese término (art. 76).'},
  {q:'Haga una lista de lo que usted NO sabe todavía del concurso de 2027 porque no está en la norma, y diga dónde lo buscaría.',ans:'Respuesta abierta. Por ejemplo: la fecha y el temario de 2027, cuánto pesa cada parte, la Tabla de Ponderación de Méritos y los manuales de selección. Se buscan en la convocatoria oficial y en la junta de selección del departamento, no en la prensa.'},
  {q:'Le notifican por escrito una propuesta para un centro que no le conviene. Explique sus dos caminos y qué pasa en cada uno.',ans:'Si no acepta o no se presenta dentro de los tres días, el puesto pasa a quien sigue en la lista (Reglamento, art. 91). Si rehúsa por escrito, vuelve a la lista con preferencia sobre los de lugar inferior; pero si rehúsa tres veces propuestas a puestos diferentes, se elimina su candidatura (art. 92).'},
  {q:'Un colega lleva tres años dirigiendo un centro sin nombramiento y cree que el puesto ya es suyo. Explíquele qué dice la norma.',ans:'Ejercer un cargo docente en forma ad honorem o funcionalmente no da derecho a ser nombrado, ni interinamente ni en forma permanente (Reglamento, art. 60). El puesto se obtiene por concurso (arts. 66 y 102).'},
  {q:'Escriba su plan de estudio para llegar al 100 %: qué parte del concurso le preocupa más y qué hará esta semana.',ans:'Respuesta abierta. Se valora que nombre las partes del concurso (Reglamento, art. 77), que distinga lo que ya domina de lo que le falta según el diagnóstico y que ponga acciones con fecha.'}
];

// ===================== SOPA DE LETRAS =====================
// Las celdas de cada palabra están medidas: lo comprueba _dev/verifica-sopas.js.
// Van sin tilde, como en toda sopa: MERITOS, ADJUDICACION, PSICOMETRICA, ESPECIFICO, CREDITOS, TITULOS.
const sopaSets=[
  {size:10,grid:[
    ['B','T','M','E','R','I','T','O','S','F'],
    ['R','A','H','S','M','C','J','Z','A','L'],
    ['V','P','T','F','Q','O','U','F','E','D'],
    ['A','T','R','N','V','N','N','I','D','I'],
    ['C','I','A','U','T','C','T','O','V','R'],
    ['A','T','S','R','B','U','A','Z','N','E'],
    ['N','U','L','P','Q','R','T','Z','N','C'],
    ['T','D','A','R','B','S','H','D','Z','T'],
    ['E','G','D','E','Z','O','V','B','C','O'],
    ['Q','R','O','E','C','S','A','S','D','R']
  ],words:[
    {w:'CONCURSO',cells:[[1,5],[2,5],[3,5],[4,5],[5,5],[6,5],[7,5],[8,5]]},
    {w:'TRASLADO',cells:[[2,2],[3,2],[4,2],[5,2],[6,2],[7,2],[8,2],[9,2]]},
    {w:'DIRECTOR',cells:[[2,9],[3,9],[4,9],[5,9],[6,9],[7,9],[8,9],[9,9]]},
    {w:'VACANTE',cells:[[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0]]},
    {w:'MERITOS',cells:[[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8]]},
    {w:'APTITUD',cells:[[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1]]},
    {w:'JUNTA',cells:[[1,6],[2,6],[3,6],[4,6],[5,6]]}
  ]},
  {size:12,grid:[
    ['Z','T','G','E','N','E','R','A','L','G','P','I'],
    ['O','I','N','L','J','Z','E','D','C','P','S','R'],
    ['H','T','R','M','G','I','S','J','R','L','I','O'],
    ['A','U','E','M','V','S','P','U','E','S','C','I'],
    ['J','L','S','N','H','C','E','D','D','B','O','T'],
    ['I','O','U','E','V','I','C','I','I','V','M','V'],
    ['D','S','L','J','S','P','I','C','T','T','E','R'],
    ['Z','P','T','I','J','S','F','A','O','I','T','T'],
    ['G','C','A','C','F','I','I','C','S','B','R','C'],
    ['C','O','D','M','E','A','C','I','A','D','I','E'],
    ['D','N','O','L','G','M','O','O','M','E','C','A'],
    ['U','A','S','P','T','M','G','N','B','J','A','E']
  ],words:[
    {w:'ADJUDICACION',cells:[[0,7],[1,7],[2,7],[3,7],[4,7],[5,7],[6,7],[7,7],[8,7],[9,7],[10,7],[11,7]]},
    {w:'PSICOMETRICA',cells:[[0,10],[1,10],[2,10],[3,10],[4,10],[5,10],[6,10],[7,10],[8,10],[9,10],[10,10],[11,10]]},
    {w:'RESULTADOS',cells:[[2,2],[3,2],[4,2],[5,2],[6,2],[7,2],[8,2],[9,2],[10,2],[11,2]]},
    {w:'ESPECIFICO',cells:[[1,6],[2,6],[3,6],[4,6],[5,6],[6,6],[7,6],[8,6],[9,6],[10,6]]},
    {w:'CREDITOS',cells:[[1,8],[2,8],[3,8],[4,8],[5,8],[6,8],[7,8],[8,8]]},
    {w:'GENERAL',cells:[[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8]]},
    {w:'TITULOS',cells:[[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1]]}
  ]}
];

// ===================== EXAMEN CONCEPTUAL =====================
// Reglas con que se escribió (las mide _dev/verifica-examen-sin-pistas.js):
//  · UN DATO, UNA PREGUNTA. Cada dato de la norma sale en una sola
//    pregunta de los ocho bancos: por eso ninguna regala otra.
//  · PREGUNTAS OPERATIVAS. Casi todas ponen a quien estudia en una
//    situación (le notifican, queda una vacante, saca tal nota) y le
//    piden lo que manda la norma. Las situaciones son inventadas.
//  · Las respuestas del completar no se escriben en ninguna otra
//    pregunta. `acc` guarda maneras de escribir esa misma respuesta.
//  · `tema`, `norma` y `estudia` no los pinta el examen: los usa el
//    panel de «qué falta para el 100 %» (js/d01-concurso-propio.js)
//    para decir, de cada fallo, de qué tema es, qué artículo lo dice y
//    dónde se estudia. Los temas son los cuatro de `temasDirectiva`.
//  · «Reglamento» es el Acuerdo 0760-SE-99 y «Estatuto» el Decreto
//    136-97; los dos PDF están en `_dev/leyes/`.
const evalTFBank=[
  {q:'Un docente dirigió un centro tres años sin nombramiento y sin sueldo. Con eso ya ganó el derecho a que lo nombren director sin concursar.',a:false,k:'tf-ad-honorem',tema:'clases',norma:'Reglamento, art. 60',estudia:'Guía (Aprende): Dos clases de concurso'},
  {q:'Son las Juntas de Selección las que identifican y designan al docente que ocupará cada posición vacante.',a:true,k:'tf-junta-designa',tema:'juntas',norma:'Estatuto, art. 22',estudia:'Guía (Aprende): Quién hace el concurso'},
  {q:'Las pruebas de conocimiento de un concurso pueden ser estandarizadas.',a:true,k:'tf-estandarizadas',tema:'partes',norma:'Reglamento, art. 82',estudia:'Guía (Aprende): Qué comprende el concurso'},
  {q:'Quienes califican la prueba psicométrica pueden auxiliarse de un psicólogo o de un psiquiatra.',a:true,k:'tf-psicologo',tema:'partes',norma:'Reglamento, art. 79',estudia:'Guía (Aprende): Qué comprende el concurso'},
  {q:'Publicados los resultados, quien nombra puede preferir a quien quedó de quinto antes que a quien quedó de primero, si lo conoce mejor.',a:false,k:'tf-quinto-antes',tema:'adjudicacion',norma:'Reglamento, art. 89',estudia:'Guía (Aprende): La adjudicación'},
  {q:'Quien acepta su nombramiento permanente de director puede ser nombrado, además, en otro cargo en la misma jornada.',a:false,k:'tf-misma-jornada',tema:'adjudicacion',norma:'Reglamento, art. 93',estudia:'Guía (Aprende): Después de ganar'},
  {q:'El concurso específico se rige, en todo lo aplicable, por las mismas normas del concurso general.',a:true,k:'tf-mismas-normas',tema:'clases',norma:'Reglamento, art. 75',estudia:'Guía (Aprende): Dos clases de concurso'},
  {q:'El puntaje por méritos profesionales lo pone cada aspirante al llenar sus papeles.',a:false,k:'tf-meritos-aspirante',tema:'partes',norma:'Reglamento, art. 81',estudia:'Guía (Aprende): Qué comprende el concurso'},
  {q:'El lugar donde se hace el concurso general lo designa la junta de selección respectiva.',a:true,k:'tf-lugar',tema:'clases',norma:'Reglamento, art. 73',estudia:'Guía (Aprende): Dos clases de concurso'},
  {q:'Se puede concursar por un puesto aunque no se reúnan sus requisitos, con tal de sacar buena nota.',a:false,k:'tf-requisitos',tema:'clases',norma:'Reglamento, art. 74',estudia:'Guía (Aprende): El aviso y la inscripción'}
];
const evalMCBank=[
  {q:'Usted quiere concursar para director de un centro de su departamento. ¿A qué órgano le corresponde ese concurso?',o:['a) A la Junta Nacional de Selección','b) A la Junta Departamental de Selección','c) A la Junta Nacional de Dirección Docente','d) A la sociedad de padres de familia'],a:1,k:'mc-organo-directiva',tema:'juntas',norma:'Reglamento, art. 69',estudia:'Guía (Aprende): Quién hace el concurso'},
  {q:'Usted espera el próximo concurso general. ¿En qué fechas manda el Reglamento que se efectúe?',o:['a) Del 1 al 10 de febrero','b) Del 20 al 30 de enero','c) Del 15 al 30 de noviembre','d) En la primera semana de clases'],a:1,k:'mc-fechas-general',tema:'clases',norma:'Reglamento, art. 73',estudia:'Guía (Aprende): Dos clases de concurso'},
  {q:'En las pruebas de conocimiento, su nota es de 72 %. ¿Qué pasa?',o:['a) Sigue, porque el listón es 70 %','b) Sigue, si sus méritos son altos','c) No continúa: hacía falta 75 %','d) Repite la prueba a la semana'],a:2,k:'mc-72-no-sigue',tema:'partes',norma:'Reglamento, art. 78',estudia:'Guía (Aprende): El 75 %, dos veces'},
  {q:'Hay un puesto de director por adjudicar. ¿A quién se atiende primero?',o:['a) A las solicitudes de traslado','b) Al primer lugar del concurso','c) A los exonerados de concurso','d) Al docente más antiguo del centro'],a:0,k:'mc-primero-traslados',tema:'adjudicacion',norma:'Reglamento, art. 89',estudia:'Guía (Aprende): La adjudicación'},
  {q:'Le notifican por escrito la propuesta de nombramiento. ¿De cuánto tiempo dispone para presentarse a ocupar el puesto?',o:['a) De un mes','b) De quince días hábiles','c) De diez días','d) De tres días'],a:3,k:'mc-tres-dias',tema:'adjudicacion',norma:'Reglamento, art. 91',estudia:'Guía (Aprende): La adjudicación'},
  {q:'¿Qué se le mide de más a quien concursa para Directiva Docente, además de lo que se le mide a todo docente?',o:['a) La capacidad técnica, administrativa y de dirección','b) La condición física','c) El dominio de un segundo idioma','d) La antigüedad en el departamento'],a:0,k:'mc-capacidad',tema:'partes',norma:'Reglamento, art. 80',estudia:'Guía (Aprende): Qué comprende el concurso'},
  {q:'El concurso se practicó hoy. ¿Cuántos días hábiles tiene la junta, como máximo, para publicar los resultados?',o:['a) 5','b) 60','c) 20','d) 45'],a:2,k:'mc-plazo-resultados',tema:'adjudicacion',norma:'Reglamento, art. 83',estudia:'Guía (Aprende): Los resultados'},
  {q:'Nadie queda seleccionado en un concurso específico y se declara desierto. ¿Cómo se escoge entonces?',o:['a) Por sorteo entre los docentes del centro','b) Por votación de los padres de familia','c) Se deja el cargo sin cubrir hasta enero','d) Se coteja el currículum vitae de los interesados'],a:3,k:'mc-desierto',tema:'clases',norma:'Reglamento, art. 88',estudia:'Guía (Aprende): Los resultados'},
  {q:'Usted dice que no, por escrito, a un nombramiento que le proponen. ¿Qué pasa con usted?',o:['a) Sale del proceso para siempre','b) Regresa a la lista, con preferencia sobre quienes van detrás','c) Pasa al último lugar','d) Debe pagar una multa'],a:1,k:'mc-rehusa-escrito',tema:'adjudicacion',norma:'Reglamento, art. 92',estudia:'Guía (Aprende): La adjudicación'},
  {q:'¿En cuál de estos casos procede un concurso específico?',o:['a) Cuando un docente pide vacaciones','b) Cuando el director falta una semana','c) Cuando surge una vacante de Directiva Docente','d) Cuando lo pide la sociedad de padres'],a:2,k:'mc-caso-especifico',tema:'clases',norma:'Reglamento, art. 75',estudia:'Guía (Aprende): Dos clases de concurso'}
];
const evalCPBank=[
  {q:'El listado que resulta del concurso se sigue, al adjudicar, por puntaje en orden ___.',a:'descendente',acc:['descendente','descendiente','de mayor a menor'],k:'cp-descendente',tema:'adjudicacion',norma:'Reglamento, art. 89; Estatuto, art. 19',estudia:'Guía (Aprende): La adjudicación'},
  {q:'El puntaje por méritos profesionales se califica con base en la Tabla de ___ de Méritos.',a:'Ponderación',acc:['ponderación','ponderacion'],k:'cp-ponderacion',tema:'partes',norma:'Reglamento, art. 81',estudia:'Guía (Aprende): Qué comprende el concurso'},
  {q:'En la ficha de inscripción, el concursante dice si está dispuesto a cubrir ___ mientras llega su turno.',a:'interinatos',acc:['interinatos','interinato','un interinato'],k:'cp-interinatos',tema:'clases',norma:'Reglamento, art. 74',estudia:'Guía (Aprende): El aviso y la inscripción'},
  {q:'El llamamiento al concurso general se hace con ___ días hábiles de antelación.',a:'15',acc:['15','quince'],k:'cp-antelacion',tema:'clases',norma:'Reglamento, art. 76',estudia:'Guía (Aprende): El aviso y la inscripción'},
  {q:'La Directiva Docente participa en las funciones de dirección, administración y ___ del proceso de enseñanza y aprendizaje en un centro.',a:'supervisión',acc:['supervisión','supervision'],k:'cp-supervision',tema:'juntas',norma:'Reglamento, art. 2, numeral 22',estudia:'Guía (Aprende): Qué es la Directiva Docente'},
  {q:'Los nombramientos que se hagan al margen de lo establecido en la Ley son ___.',a:'nulos',acc:['nulos','nulo'],k:'cp-nulos',tema:'juntas',norma:'Reglamento, art. 72; Estatuto, art. 22',estudia:'Guía (Aprende): El aviso y la inscripción'},
  {q:'El docente escogido para Directiva Docente debe formular un proyecto de ___ de calidad de los servicios.',a:'mejoras',acc:['mejoras','mejora'],k:'cp-mejoras',tema:'adjudicacion',norma:'Estatuto, art. 23',estudia:'Guía (Aprende): Después de ganar'},
  {q:'La función que cumple la identificación, la inscripción, la clasificación y la ___ de aspirantes se realiza mediante concursos.',a:'proposición',acc:['proposición','proposicion'],k:'cp-proposicion',tema:'juntas',norma:'Reglamento, art. 66',estudia:'Guía (Aprende): Quién hace el concurso'},
  {q:'Las pruebas de conocimiento se califican con una escala de 1 a ___ %.',a:'100',acc:['100','cien'],k:'cp-escala',tema:'partes',norma:'Reglamento, art. 78',estudia:'Guía (Aprende): El 75 %, dos veces'},
  {q:'En un centro educativo, la Directiva Docente está constituida por el director, el subdirector y el ___.',a:'secretario',acc:['secretario','secretaria','secretario o secretaria'],k:'cp-secretario',tema:'juntas',norma:'Reglamento, art. 63',estudia:'Guía (Aprende): Qué es la Directiva Docente'}
];
const evalPRBank=[
  {term:'Junta Nacional de Selección',def:'Hace los concursos para la Directiva Central y la Directiva Departamental',k:'pr-junta-nacional',tema:'juntas',norma:'Reglamento, art. 68',estudia:'Guía (Aprende): Quién hace el concurso'},
  {term:'Junta Distrital de Selección',def:'Hace concursos en su distrito cuando la junta del departamento lo cree necesario',k:'pr-junta-distrital',tema:'juntas',norma:'Reglamento, art. 70',estudia:'Guía (Aprende): Quién hace el concurso'},
  {term:'Subgerencia de Recursos Humanos Docentes',def:'Califica el puntaje por méritos profesionales',k:'pr-subgerencia',tema:'partes',norma:'Reglamento, art. 81',estudia:'Guía (Aprende): Qué comprende el concurso'},
  {term:'Director Departamental de Educación',def:'Adjudica los puestos de Directiva Docente y tramita los nombramientos',k:'pr-director-departamental',tema:'adjudicacion',norma:'Reglamento, art. 89',estudia:'Guía (Aprende): La adjudicación'},
  {term:'Secretaría de Educación',def:'Da a conocer a las juntas, antes del concurso, las plazas que están libres',k:'pr-secretaria',tema:'juntas',norma:'Reglamento, art. 72',estudia:'Guía (Aprende): El aviso y la inscripción'},
  {term:'Junta Nacional de Dirección Docente',def:'Resuelve las discrepancias sobre un nombramiento, y lo que resuelve es definitivo',k:'pr-direccion-docente',tema:'adjudicacion',norma:'Estatuto, art. 24',estudia:'Guía (Aprende): La adjudicación'},
  {term:'Representante magisterial en una junta',def:'No pasa a ser empleado del nivel central ni del departamental mientras lo sea',k:'pr-representante',tema:'juntas',norma:'Reglamento, art. 87',estudia:'Guía (Aprende): Quién hace el concurso'},
  {term:'Concurso fracasado',def:'Se realiza de nuevo en un plazo no menor de treinta días',k:'pr-fracasado',tema:'clases',norma:'Reglamento, art. 85',estudia:'Guía (Aprende): Los resultados'},
  {term:'Concurso general aprobado en la propia especialidad',def:'Ya no hace falta un concurso específico para optar a un cargo dentro de ella',k:'pr-especialidad',tema:'clases',norma:'Reglamento, art. 84',estudia:'Guía (Aprende): Dos clases de concurso'},
  {term:'Requerimientos especiales de una plaza nueva',def:'Son uno de los tres casos en que procede el concurso específico',k:'pr-plaza-nueva',tema:'clases',norma:'Reglamento, art. 75',estudia:'Guía (Aprende): Dos clases de concurso'}
];
// La cantidad de formas que arma el generador con el banco de arriba.
// Lo lee _dev/lib-formas.js; de la 31 a la 50 entra el banco grande.
const EVAL_FORMAS = 30;

// ===================== EXAMEN CONCEPTUAL · BANCO GRANDE =====================
// Preguntas para las formas 31 a 50. Cada una de esas formas lleva, por
// sección, tres de aquí y dos del banco de arriba; las reparte el motor
// (js/motor-misiones.js) sin que dos formas lleven el mismo conjunto.
// Valen las mismas reglas de arriba, y contra los dos bancos a la vez.
//
// `fuente` dice dónde lo enseña la misión (la guía o una actividad): es
// la que pide `_dev/verifica-conceptual-banco-grande.js`. `norma` dice
// de qué artículo sale.
/* El ORDEN de este banco es a propósito: decide qué preguntas caen juntas en
   las formas 31 a 50, y con este ninguna hoja sale con las cinco respuestas
   iguales (lo mide _dev/verifica-conceptual-banco-grande.js). Si agregas o
   mueves una, vuelve a correr esa sonda. */
const evalTFBankNuevo=[
  {q:'Si quien tiene derecho al puesto no lo acepta, se adjudica a quien ocupa el lugar inmediato inferior en el listado.',a:true,k:'tf-inmediato-inferior',fuente:'Guía (Aprende): La adjudicación',tema:'adjudicacion',norma:'Reglamento, art. 91'},
  {q:'Con todo sumado, a usted le queda 74 %. Con eso aprobó el concurso.',a:false,k:'tf-74-no-aprueba',fuente:'Guía (Aprende): El 75 %, dos veces',tema:'partes',norma:'Reglamento, art. 77'},
  {q:'Un director con nombramiento permanente puede ser trasladado a otro centro a los tres meses de aceptar el cargo, solo porque la autoridad así lo decide.',a:false,k:'tf-traslado-mismo-anio',fuente:'Guía (Aprende): Después de ganar',tema:'adjudicacion',norma:'Reglamento, art. 93'},
  {q:'Quien gana su derecho en el concurso general puede escoger el establecimiento entre los que tuvieron vacantes, aunque sea de menor clase, salvo que el puesto pida conocimientos especializados.',a:true,k:'tf-escoger-establecimiento',fuente:'Guía (Aprende): La adjudicación',tema:'adjudicacion',norma:'Reglamento, art. 90'},
  {q:'En un concurso específico, la junta no necesita darle publicidad, porque la vacante ya se conoce.',a:false,k:'tf-especifico-sin-publicidad',fuente:'Guía (Aprende): El aviso y la inscripción',tema:'clases',norma:'Reglamento, art. 76'},
  {q:'El listado del concurso general vale por un período no mayor de un año.',a:true,k:'tf-validez-un-anio',fuente:'Guía (Aprende): Los resultados',tema:'adjudicacion',norma:'Estatuto, art. 19'},
  {q:'Las juntas de cada departamento están subordinadas a la del nivel nacional: reciben órdenes de ella.',a:false,k:'tf-subordinadas',fuente:'Guía (Aprende): Quién hace el concurso',tema:'juntas',norma:'Estatuto, art. 64'},
  {q:'El concurso específico debe practicarse dentro de los quince días hábiles siguientes al surgimiento de la vacante.',a:true,k:'tf-quince-tras-vacante',fuente:'Guía (Aprende): Dos clases de concurso',tema:'clases',norma:'Reglamento, art. 76'},
  {q:'Cualquier persona puede exigir que se cumpla con hacer el concurso de un puesto cuando existe la vacante.',a:true,k:'tf-cualquier-persona',fuente:'Guía (Aprende): Dos clases de concurso',tema:'clases',norma:'Estatuto, art. 18'},
  {q:'Los concursos generales se efectúan cada tres años.',a:false,k:'tf-cada-tres-anios',fuente:'Guía (Aprende): Dos clases de concurso',tema:'clases',norma:'Estatuto, art. 18'}
];
const evalMCBankNuevo=[
  {q:'¿Cuál de estas NO es una de las partes que, como mínimo, comprende el concurso?',o:['a) La calificación de méritos','b) La prueba psicométrica','c) Una prueba de resistencia física','d) La calificación de créditos para el puesto'],a:2,k:'mc-no-es-parte',fuente:'Guía (Aprende): Qué comprende el concurso',tema:'partes',norma:'Reglamento, art. 77'},
  {q:'¿Quién elabora las pruebas que se aplican en el concurso?',o:['a) Integrantes de la propia junta, nombrados para eso','b) El director del centro donde está la vacante','c) Los propios aspirantes, por turnos','d) Una empresa contratada'],a:0,k:'mc-quien-elabora',fuente:'Guía (Aprende): Qué comprende el concurso',tema:'partes',norma:'Reglamento, art. 78'},
  {q:'En su departamento ya se nombró a todos los docentes que aprobaron el concurso general del año y aparece una vacante sin docente con derecho a ella. ¿Qué corresponde?',o:['a) Esperar al enero siguiente','b) Un concurso específico','c) Que la autoridad nombre a quien quiera','d) Dejar el puesto vacío'],a:1,k:'mc-ya-no-hay-aprobados',fuente:'Guía (Aprende): Dos clases de concurso',tema:'clases',norma:'Reglamento, art. 75'},
  {q:'¿A quién entregan las juntas los listados de participantes y de exonerados?',o:['a) A cada centro educativo','b) A los colegios magisteriales','c) A la prensa','d) A la autoridad competente, para su estricto cumplimiento'],a:3,k:'mc-listados-autoridad',fuente:'Guía (Aprende): Los resultados',tema:'adjudicacion',norma:'Reglamento, art. 86'},
  {q:'Usted lee el aviso del concurso en un periódico. Además de los requisitos de cada cargo y de las fechas y lugares de inscripción, ¿qué más debe indicar?',o:['a) El nombre de los miembros de la junta','b) El salario del puesto','c) El día de la práctica del concurso','d) El nombre de cada aspirante'],a:2,k:'mc-dia-practica',fuente:'Guía (Aprende): El aviso y la inscripción',tema:'clases',norma:'Reglamento, art. 71'},
  {q:'¿Cómo se obtiene la calificación final del concurso?',o:['a) Se toma la nota más alta','b) Se suman todos los resultados para establecer el promedio','c) Solo cuenta la prueba de conocimiento','d) La decide quien firma el nombramiento'],a:1,k:'mc-suma-promedio',fuente:'Guía (Aprende): El 75 %, dos veces',tema:'partes',norma:'Reglamento, art. 77'},
  {q:'Un candidato ya rehusó dos propuestas, de puestos diferentes, y ahora rehúsa una tercera, de otro puesto. ¿Qué ocurre?',o:['a) Gana el derecho a escoger centro','b) Recibe una cuarta propuesta','c) Nada: puede rehusar sin límite','d) Se elimina su candidatura'],a:3,k:'mc-tres-rechazos',fuente:'Guía (Aprende): La adjudicación',tema:'adjudicacion',norma:'Reglamento, art. 92'},
  {q:'¿Quién publica los resultados del concurso?',o:['a) La misma junta de selección','b) El director saliente','c) Cada colegio magisterial','d) La alcaldía'],a:0,k:'mc-quien-publica',fuente:'Guía (Aprende): Los resultados',tema:'adjudicacion',norma:'Reglamento, art. 83'},
  {q:'Un subdirector quiere ascender a director. ¿Cómo manda el Reglamento que se haga todo movimiento de personal por ascenso?',o:['a) Por antigüedad en el centro','b) Por decisión del director saliente','c) Por votación de los docentes','d) Por concurso'],a:3,k:'mc-ascenso',fuente:'Guía (Aprende): Dos clases de concurso',tema:'clases',norma:'Reglamento, art. 102'},
  {q:'Un docente extranjero ya ingresó a la carrera docente. ¿Puede ejercer un cargo de Directiva Docente?',o:['a) No, en ningún caso','b) Sí, después de cinco años','c) Sí, si gana el concurso','d) Solo como subdirector'],a:0,k:'mc-extranjero',fuente:'Guía (Aprende): Qué es la Directiva Docente',tema:'juntas',norma:'Reglamento, art. 6'}
];
const evalCPBankNuevo=[
  {q:'La publicidad del concurso se hace por medios de comunicación ___ y escritos.',a:'radiales',acc:['radiales','radial','de radio','la radio','radio'],k:'cp-radiales',fuente:'Guía (Aprende): El aviso y la inscripción',tema:'clases',norma:'Reglamento, art. 71'},
  {q:'El concurso comprende la calificación de ___ y de créditos para el puesto.',a:'títulos',acc:['títulos','titulos','título','titulo'],k:'cp-titulos',fuente:'Guía (Aprende): Qué comprende el concurso',tema:'partes',norma:'Reglamento, art. 77'},
  {q:'Si es el caso, el concurso incluye también la investigación de ___.',a:'antecedentes',acc:['antecedentes','antecedente','los antecedentes'],k:'cp-antecedentes',fuente:'Guía (Aprende): Qué comprende el concurso',tema:'partes',norma:'Reglamento, art. 77'},
  {q:'Quien adjudica sin respetar el orden que fija el Reglamento incurre en ___.',a:'responsabilidad',acc:['responsabilidad','responsabilidades'],k:'cp-responsabilidad',fuente:'Guía (Aprende): La adjudicación',tema:'adjudicacion',norma:'Reglamento, art. 89'},
  {q:'Si los resultados del proyecto quedan por debajo de los ___ establecidos, el docente debe replantearlo o formular uno nuevo.',a:'estándares',acc:['estándares','estandares','estándar','estandar'],k:'cp-estandares',fuente:'Guía (Aprende): Después de ganar',tema:'adjudicacion',norma:'Estatuto, art. 23'},
  {q:'El cumplimiento del concurso de un puesto vacante puede ser exigido de ___ por los órganos contralores oficiales.',a:'oficio',acc:['oficio','de oficio'],k:'cp-oficio',fuente:'Guía (Aprende): Dos clases de concurso',tema:'clases',norma:'Estatuto, art. 18'},
  {q:'El Estatuto reparte el trabajo docente en ___ funciones; la Directiva Docente es una de ellas.',a:'cinco',acc:['cinco','5'],k:'cp-cinco-funciones',fuente:'Guía (Aprende): Qué es la Directiva Docente',tema:'juntas',norma:'Estatuto, art. 16'},
  {q:'La primera parte del concurso que nombra el Reglamento es la prueba de ___ y conocimiento.',a:'aptitud',acc:['aptitud','aptitudes'],k:'cp-aptitud',fuente:'Guía (Aprende): Qué comprende el concurso',tema:'partes',norma:'Reglamento, art. 77'},
  {q:'Las Juntas de Selección son las encargadas del ___ docente.',a:'reclutamiento',acc:['reclutamiento'],k:'cp-reclutamiento',fuente:'Guía (Aprende): Quién hace el concurso',tema:'juntas',norma:'Reglamento, art. 67'},
  {q:'Los miembros de la Junta Nacional de Selección ejercen sus funciones por un período de ___ años.',a:'dos',acc:['dos','2'],k:'cp-periodo-junta',fuente:'Guía (Aprende): Quién hace el concurso',tema:'juntas',norma:'Estatuto, art. 65'}
];
const evalPRBankNuevo=[
  {term:'Manuales de selección',def:'Los aprueba la Junta Nacional de Dirección Docente, y las juntas se ciñen a ellos',k:'pr-manuales',fuente:'Guía (Aprende): Quién hace el concurso',tema:'juntas',norma:'Reglamento, art. 215'},
  {term:'Docente en servicio estricto',def:'Sirve clase frente al alumno',k:'pr-servicio-estricto',fuente:'Guía (Aprende): Qué es la Directiva Docente',tema:'juntas',norma:'Reglamento, art. 62'},
  {term:'Presidencia de la Junta Nacional de Selección',def:'La ejerce el Subgerente o la Subgerente de Recursos Humanos',k:'pr-presidencia',fuente:'Guía (Aprende): Quién hace el concurso',tema:'juntas',norma:'Estatuto, art. 64'},
  {term:'Secretaría de la Junta Nacional de Selección',def:'La ejerce uno de los representantes de las organizaciones magisteriales',k:'pr-secretaria-junta',fuente:'Guía (Aprende): Quién hace el concurso',tema:'juntas',norma:'Estatuto, art. 64'},
  {term:'Seis meses consecutivos en un puesto al que se ingresó legalmente',def:'Dan derecho a ocupar en propiedad uno de igual nivel sin cumplir otra vez los requisitos de selección',k:'pr-seis-meses',fuente:'Guía (Aprende): La adjudicación',tema:'adjudicacion',norma:'Estatuto, art. 20'},
  {term:'Vacante interina',def:'Está prohibido llenarla en forma permanente',k:'pr-vacante-interina',fuente:'Guía (Aprende): Después de ganar',tema:'adjudicacion',norma:'Reglamento, art. 103'},
  {term:'Reclamo de un docente',def:'Se hace en forma individual o gremial, dentro del marco legal, ante las instancias correspondientes',k:'pr-reclamo',fuente:'Guía (Aprende): Los resultados',tema:'adjudicacion',norma:'Reglamento, art. 61'},
  {term:'Inventario de recursos docentes',def:'Las Juntas de Selección responden por establecerlo y actualizarlo',k:'pr-inventario',fuente:'Guía (Aprende): Quién hace el concurso',tema:'juntas',norma:'Estatuto, art. 21'},
  {term:'Comisiones de calificación y de fiscalización',def:'Las nombra la junta de su seno para evaluar a los concursantes',k:'pr-comisiones',fuente:'Guía (Aprende): Qué comprende el concurso',tema:'partes',norma:'Reglamento, art. 79'},
  {term:'Quien sube a un puesto como interino',def:'Tiene todos los derechos del titular, menos la propiedad en el cargo',k:'pr-ascenso-interino',fuente:'Guía (Aprende): Después de ganar',tema:'adjudicacion',norma:'Reglamento, art. 103'}
];

// ===================== PRUEBA DE PENSAMIENTO CRÍTICO =====================
// Los casos son concursos que se hacen mal por lo mismo: se nombra o se
// decide fuera de lo que manda la norma. Todas las situaciones son
// inventadas. La pauta del caso es la misma para los tres casos del
// banco: por eso tienen la misma forma (una vacante de Directiva
// Docente, una autoridad que quiere saltarse un paso y un docente que
// sale perjudicado).
const critTextos={
  caso:'Caso de análisis: un puesto de Directiva Docente que no se adjudicó como manda la norma',
  decision:'Toma de decisiones: ¿qué hace usted?',
  decisionPregunta:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno, qué artículo lo respalda y qué haría primero.',
  decisionPreguntaHoja:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno y qué artículo lo respalda.',
  comparacionPregunta:'1. ¿Qué dice la norma de cada caso? 2. ¿En qué se parecen? 3. ¿En qué detalle está la diferencia?'
};
const critCaseBank=[
  {k:'ca-nombran-al-conocido',txt:'En marzo queda vacante la dirección de un centro básico. La autoridad nombra director, sin más trámite, a un docente del mismo centro «porque ya conoce la escuela». No hubo aviso, ni inscripción, ni pruebas. Una docente del municipio vecino, que quería concursar, se entera cuando el nombrado ya tomó posesión.'},
  {k:'ca-saltan-la-lista',txt:'Se practica el concurso para la subdirección de un instituto y la junta publica el listado. La autoridad propone el nombramiento a quien quedó en cuarto lugar, y no a quien quedó en primero, «porque vive más cerca». Nadie le notificó nada a quien quedó en primer lugar.'},
  {k:'ca-sin-resultados',txt:'En un departamento se practica el concurso para la dirección de tres centros. Pasan cuarenta días hábiles y la junta no publica nada. Mientras tanto, la autoridad deja encargado de uno de los centros a un docente que no concursó y le promete que el puesto será suyo.'}
];
const critCaseQuestions=[
  '1. ¿Qué pasos del concurso se saltaron o se incumplieron?',
  '2. ¿Qué dice la norma sobre lo que se hizo? Cite el artículo.',
  '3. ¿A quién perjudica y por qué?',
  '4. ¿Qué haría usted si fuera el docente perjudicado? Proponga tres acciones, en orden.',
];
const critCaseGuides=[
  'Se dejó de lado lo que la norma manda para cubrir una vacante de Directiva Docente: concurso con publicidad, inscripción y pruebas; resultados en veinte días hábiles; y adjudicación siguiendo el listado.',
  'El reclutamiento se hace por concurso (Reglamento, arts. 66 y 75), los resultados tienen plazo (art. 83), el listado se sigue en su orden (art. 89) y lo que se nombra al margen es nulo (art. 72; Estatuto, art. 22).',
  'A quien tenía derecho a concursar o a ser propuesto primero, y también al centro, que recibe a quien no demostró más capacidad.',
  'Respuesta abierta: por ejemplo, reunir las pruebas por escrito, reclamar ante la instancia correspondiente (Reglamento, art. 61) y pedir que resuelva la Junta Nacional de Dirección Docente (Estatuto, art. 24).',
];
const critErrorBank=[
  {k:'er-70-y-junta',txt:'"Para aprobar el concurso de director basta un promedio final de 70 %. Y ese concurso lo hace la Junta Nacional de Selección".',g1:'el promedio de la calificación final no debe ser menor a SETENTA Y CINCO por ciento (Reglamento, art. 77).',g2:'el concurso de Directiva Docente le corresponde a la junta del DEPARTAMENTO (Reglamento, art. 69).'},
  {k:'er-fechas-y-plazo',txt:'"El concurso general se hace en junio, a mitad del año. Y la junta tiene tres meses para dar a conocer quiénes aprobaron".',g1:'el concurso general se efectúa del veinte al treinta de ENERO (Reglamento, art. 73).',g2:'el plazo para publicar no pasa de VEINTE días hábiles después de la práctica (Reglamento, art. 83).'},
  {k:'er-orden-y-plazo',txt:'"Al adjudicar un puesto, lo primero es el primer lugar del concurso; los traslados van al final. Y quien recibe la propuesta tiene un mes para presentarse".',g1:'primero van las solicitudes de TRASLADO, luego los exonerados y después el listado del concurso (Reglamento, art. 89).',g2:'hay TRES días después de la notificación por escrito (Reglamento, art. 91).'}
];
const critDecisionBank=[
  'Usted quedó en segundo lugar del concurso para director. Le notifican por escrito una propuesta para un centro a cuatro horas de su casa. Sabe que en dos meses quedará vacante la dirección de un centro cercano. Puede aceptar, puede rehusar por escrito o puede dejar pasar el plazo sin contestar.',
  'Usted dirige un centro desde hace dos años como encargado, sin nombramiento. Ahora se anuncia el concurso para ese puesto. Un colega le aconseja no inscribirse y pedir que lo nombren «por el tiempo que ya lleva». Otro le aconseja inscribirse y prepararse.',
  'Usted aprobó con 78 % y quedó en noveno lugar. Hay cuatro puestos de director por adjudicar. Puede quedarse esperando a que el listado avance, o puede prepararse desde hoy para el próximo concurso, sabiendo que el listado no vale más de un año.',
];
const critDecisionGuide='No hay una sola respuesta correcta. Se valora que quien responde diga qué gana y qué arriesga con cada camino, que cite la norma que lo respalda (por ejemplo: rehusar por escrito devuelve al listado con preferencia sobre los de lugar inferior, Reglamento, art. 92; no presentarse hace que el puesto pase a quien sigue, art. 91; dirigir sin nombramiento no da derecho a ser nombrado, art. 60; el listado se sigue en su orden, art. 89; y el listado del concurso general no vale más de un año, Estatuto, art. 19) y que diga qué haría primero.';
const critCompareBank=[
  {k:'co-general-especifico',a:'«Al comenzar el año, la junta llama a todos los docentes del departamento que quieran un puesto. El aviso sale quince días hábiles antes».',b:'«En mayo renuncia la directora de un centro. La junta avisa por radio y por escrito, y practica el concurso antes de que pasen quince días hábiles desde la vacante».',ga:'es el concurso general: el de cada año, con llamamiento anticipado (arts. 73 y 76 del reglamento).',gb:'es un concurso específico: nace de una vacante de Directiva Docente (arts. 75 y 76 del reglamento).',gr:'Se parecen en que los dos se rigen por las mismas normas, llevan publicidad y los hace la junta. La diferencia está en qué los origina y en cómo se cuenta el plazo.'},
  {k:'co-dos-listones',a:'«Una aspirante saca 73 % de nota promedio en las pruebas de conocimiento».',b:'«Un aspirante saca 80 % en las pruebas de conocimiento, pero al sumar todas las partes su promedio final queda en 73 %».',ga:'no continúa en el concurso: para seguir hace falta el listón de las pruebas de conocimiento (art. 78 del reglamento).',gb:'continuó, pero no aprueba: el promedio final también tiene su listón (art. 77 del reglamento).',gr:'Se parecen en que ninguno llega al mismo porcentaje mínimo. La diferencia está en el momento: uno queda fuera a medio camino y el otro llega al final y no aprueba.'},
  {k:'co-rehusar-callar',a:'«A un docente le proponen un nombramiento. Contesta por escrito que no lo acepta».',b:'«A otro docente le proponen un nombramiento. No contesta ni se presenta, y pasan los días del plazo».',ga:'regresa al listado y tiene preferencia sobre los de lugar inferior (art. 92 del reglamento).',gb:'pierde ese puesto: se le adjudica a quien ocupa el lugar inmediato inferior (art. 91 del reglamento).',gr:'Se parecen en que ninguno ocupa el puesto propuesto. La diferencia está en contestar por escrito: quien lo hace cuida su lugar.'}
];
const critCauseBank=[
  {k:'cau-nombran-sin-concurso',cause:'Una autoridad nombra director a un docente sin que haya habido concurso.',guide:'Ese nombramiento es nulo, porque se hizo al margen de lo que establece la Ley.'},
  {k:'cau-no-se-presenta',cause:'Un docente con derecho al puesto recibe la notificación y no se presenta en el tiempo que da la norma.',guide:'El puesto se le adjudica a quien ocupa el lugar que sigue en el listado.'},
  {k:'cau-tres-rechazos',cause:'Un candidato rehúsa tres veces propuestas de nombramiento a puestos diferentes.',guide:'Se elimina su candidatura.'},
  {k:'cau-nadie-seleccionado',cause:'Se convoca un concurso específico y se declara desierto.',guide:'La autoridad competente escoge cotejando el currículum vitae de los interesados en la plaza.'},
  {k:'cau-fracasa',cause:'Un concurso se declara fracasado.',guide:'Se realiza otra vez, y no antes de treinta días.'},
  {k:'cau-aprueba-general',cause:'Una docente aprueba el concurso general en su especialidad.',guide:'No necesita un concurso específico para optar a un cargo dentro de esa especialidad.'}
];
const critEffectBank=[
  {k:'ef-fuera-a-medio-camino',effect:'Un aspirante quedó fuera a medio concurso, antes de que le calificaran los méritos.',guide:'No alcanzó el 75 % que hace falta en la primera etapa para seguir.'},
  {k:'ef-propuesta-al-segundo',effect:'A quien quedó en segundo lugar le llegó la propuesta de nombramiento antes de lo que esperaba.',guide:'Quien quedó en primer lugar no aceptó o no se presentó dentro del plazo.'},
  {k:'ef-conserva-lugar',effect:'Una docente dijo que no a un centro lejano y siguió en el listado, por delante de quienes tenían menos puntaje.',guide:'Rehusó la propuesta por escrito.'},
  {k:'ef-todos-supieron',effect:'Todos los docentes del departamento supieron a tiempo cuándo y dónde inscribirse y qué requisitos pedía cada cargo.',guide:'La junta le dio publicidad al concurso por medios radiales y escritos.'},
  {k:'ef-interinato',effect:'Mientras esperaba su turno, un aspirante aprobado cubrió una ausencia temporal en otro centro.',guide:'En su ficha de inscripción dijo que estaba dispuesto a cubrir interinatos.'},
  {k:'ef-otro-concurso-en-mayo',effect:'En mayo, la junta de un departamento practicó un concurso solo para la dirección de un centro.',guide:'Surgió una vacante de Directiva Docente, que es uno de los casos del concurso específico.'},
  {k:'ef-proyecto-de-nuevo',effect:'Un director tuvo que replantear el proyecto que había presentado al asumir.',guide:'Al evaluarlo, los resultados quedaron por debajo de los estándares establecidos.'}
];

// ===================== TEMAS =====================
// Los cuatro temas de la misión. Con ellos reparte sus preguntas el
// diagnóstico y dice el panel de «qué falta» de qué tema es cada fallo.
// `seccion` es la tarjeta de la guía donde se estudia.
const temasDirectiva=[
  {id:'juntas',nombre:'Quién hace el concurso',emoji:'👥',seccion:'Guía (Aprende): Quién hace el concurso',normas:'Reglamento, arts. 63 y 66 a 70; Estatuto, arts. 64 y 65'},
  {id:'clases',nombre:'Concurso general y concurso específico',emoji:'📅',seccion:'Guía (Aprende): Dos clases de concurso',normas:'Reglamento, arts. 71 a 76, 84, 85 y 88; Estatuto, art. 18'},
  {id:'partes',nombre:'Qué comprende y con cuánto se aprueba',emoji:'🧩',seccion:'Guía (Aprende): Qué comprende el concurso',normas:'Reglamento, arts. 77 a 82'},
  {id:'adjudicacion',nombre:'Resultados y adjudicación',emoji:'🥇',seccion:'Guía (Aprende): La adjudicación',normas:'Reglamento, arts. 83, 86 y 89 a 93; Estatuto, arts. 19, 23 y 24'}
];

// ===================== DIAGNÓSTICO DE ENTRADA =====================
// Cuarenta preguntas mixtas, diez por tema: verdadero o falso (`vf`),
// selección (`sel`) y completar (`comp`). No son las del examen: aquí
// se pregunta el dato de frente, para saber qué se trae antes de
// estudiar. Cada una dice su `tema` y su `norma`; con eso el diagnóstico
// le dice a quien estudia qué le falta y dónde está.
const diagnosticoBanco=[
  // ── Tema 1 · Quién hace el concurso ──
  {k:'dg-j-01',tema:'juntas',tipo:'sel',q:'¿Quiénes forman la Directiva Docente de un centro educativo?',o:['El director, el subdirector y el secretario','El director y los padres de familia','El director y todos los docentes','El director distrital y el departamental'],a:0,norma:'Reglamento, art. 63'},
  {k:'dg-j-02',tema:'juntas',tipo:'vf',q:'El reclutamiento docente se realiza mediante concursos.',a:true,norma:'Reglamento, art. 66'},
  {k:'dg-j-03',tema:'juntas',tipo:'sel',q:'¿A qué junta le corresponden los concursos de Directiva Docente?',o:['A la Junta Nacional de Selección','A la Junta Nacional de Dirección Docente','A la Junta Departamental de Selección','A ninguna: nombra la Secretaría'],a:2,norma:'Reglamento, art. 69'},
  {k:'dg-j-04',tema:'juntas',tipo:'vf',q:'Los concursos para la Directiva Central los hace la Junta Departamental de Selección.',a:false,norma:'Reglamento, art. 68'},
  {k:'dg-j-05',tema:'juntas',tipo:'comp',q:'Las Juntas de ___ son las encargadas del reclutamiento docente.',a:'Selección',acc:['selección','seleccion'],norma:'Reglamento, art. 67'},
  {k:'dg-j-06',tema:'juntas',tipo:'sel',q:'¿Quién decide si hace falta un concurso distrital?',o:['El alcalde','La Junta Departamental de Selección','Cada director de centro','El docente interesado'],a:1,norma:'Reglamento, art. 70'},
  {k:'dg-j-07',tema:'juntas',tipo:'vf',q:'Un docente extranjero puede ejercer un cargo de Directiva Docente si gana el concurso.',a:false,norma:'Reglamento, art. 6'},
  {k:'dg-j-08',tema:'juntas',tipo:'comp',q:'Las juntas del Sistema Nacional de Selección tienen entre sí relaciones de coordinación y no de ___.',a:'subordinación',acc:['subordinación','subordinacion'],norma:'Estatuto, art. 64'},
  {k:'dg-j-09',tema:'juntas',tipo:'sel',q:'¿Quién da a conocer a las juntas el listado de plazas vacantes antes del concurso?',o:['Los colegios magisteriales','Cada centro educativo','La prensa','La Secretaría de Educación'],a:3,norma:'Reglamento, art. 72'},
  {k:'dg-j-10',tema:'juntas',tipo:'vf',q:'Las juntas deben enmarcar su actuación en los manuales de selección que aprueba la Junta Nacional de Dirección Docente.',a:true,norma:'Reglamento, art. 215'},
  // ── Tema 2 · Concurso general y concurso específico ──
  {k:'dg-c-01',tema:'clases',tipo:'sel',q:'¿Cuáles son las dos clases de concurso?',o:['Público y privado','General y específico','Oral y escrito','Nacional y municipal'],a:1,norma:'Reglamento, art. 66'},
  {k:'dg-c-02',tema:'clases',tipo:'comp',q:'Los concursos generales se efectúan del 20 al 30 de ___ de cada año.',a:'enero',acc:['enero'],norma:'Reglamento, art. 73'},
  {k:'dg-c-03',tema:'clases',tipo:'vf',q:'Una vacante de Directiva Docente es uno de los casos del concurso específico.',a:true,norma:'Reglamento, art. 75'},
  {k:'dg-c-04',tema:'clases',tipo:'sel',q:'¿Con cuánta antelación se llama al concurso general?',o:['Con 3 días','Con 5 días hábiles','Con 15 días hábiles','Con 60 días'],a:2,norma:'Reglamento, art. 76'},
  {k:'dg-c-05',tema:'clases',tipo:'vf',q:'El concurso específico puede practicarse hasta seis meses después de que surge la vacante.',a:false,norma:'Reglamento, art. 76'},
  {k:'dg-c-06',tema:'clases',tipo:'sel',q:'¿Por qué medios se le da publicidad al concurso?',o:['Radiales y escritos','Solo de palabra','Solo en la cartelera del centro','No hace falta publicidad'],a:0,norma:'Reglamento, art. 71'},
  {k:'dg-c-07',tema:'clases',tipo:'comp',q:'Para participar hay que reunir los ___ del puesto por el que se concursa.',a:'requisitos',acc:['requisitos','requisito'],norma:'Reglamento, art. 74'},
  {k:'dg-c-08',tema:'clases',tipo:'vf',q:'Dirigir un centro ad honorem da derecho a ser nombrado en el puesto.',a:false,norma:'Reglamento, art. 60'},
  {k:'dg-c-09',tema:'clases',tipo:'sel',q:'Un concurso se declara fracasado. ¿Cuándo se realiza de nuevo?',o:['Al día siguiente','En una semana','Ya no se repite','En un plazo no menor de treinta días'],a:3,norma:'Reglamento, art. 85'},
  {k:'dg-c-10',tema:'clases',tipo:'vf',q:'Quien aprobó el concurso general en su especialidad no necesita un concurso específico para un cargo dentro de ella.',a:true,norma:'Reglamento, art. 84'},
  // ── Tema 3 · Qué comprende y con cuánto se aprueba ──
  {k:'dg-p-01',tema:'partes',tipo:'sel',q:'¿Cuál es el promedio mínimo de la calificación final para aprobar el concurso?',o:['60 %','70 %','75 %','80 %'],a:2,norma:'Reglamento, art. 77'},
  {k:'dg-p-02',tema:'partes',tipo:'vf',q:'El concurso comprende, entre otras partes, una prueba psicométrica.',a:true,norma:'Reglamento, art. 77'},
  {k:'dg-p-03',tema:'partes',tipo:'comp',q:'El concurso comprende la prueba de aptitud y ___.',a:'conocimiento',acc:['conocimiento','conocimientos'],norma:'Reglamento, art. 77'},
  {k:'dg-p-04',tema:'partes',tipo:'sel',q:'¿Qué nota promedio hace falta en las pruebas de conocimiento para continuar en el concurso?',o:['75 %','50 %','60 %','70 %'],a:0,norma:'Reglamento, art. 78'},
  {k:'dg-p-05',tema:'partes',tipo:'vf',q:'Las pruebas las elabora el director del centro donde está la vacante.',a:false,norma:'Reglamento, art. 78'},
  {k:'dg-p-06',tema:'partes',tipo:'sel',q:'¿Qué se mide adicionalmente a quien opta a un cargo de Directiva Docente?',o:['La condición física','La capacidad técnica, administrativa y de dirección','El número de diplomas','La edad'],a:1,norma:'Reglamento, art. 80'},
  {k:'dg-p-07',tema:'partes',tipo:'comp',q:'Los méritos profesionales se califican con base en la Tabla de Ponderación de ___.',a:'Méritos',acc:['méritos','meritos'],norma:'Reglamento, art. 81'},
  {k:'dg-p-08',tema:'partes',tipo:'vf',q:'El puntaje por méritos lo califica la Subgerencia de Recursos Humanos Docentes.',a:true,norma:'Reglamento, art. 81'},
  {k:'dg-p-09',tema:'partes',tipo:'sel',q:'¿Quién puede auxiliar en la práctica y evaluación de la prueba psicométrica?',o:['Un abogado','Un contador','Un periodista','Un psicólogo o un psiquiatra'],a:3,norma:'Reglamento, art. 79'},
  {k:'dg-p-10',tema:'partes',tipo:'vf',q:'La norma prohíbe que las pruebas de conocimiento sean estandarizadas.',a:false,norma:'Reglamento, art. 82'},
  // ── Tema 4 · Resultados y adjudicación ──
  {k:'dg-a-01',tema:'adjudicacion',tipo:'sel',q:'¿En qué plazo máximo se publican los resultados después de la práctica?',o:['5 días hábiles','20 días hábiles','45 días hábiles','90 días hábiles'],a:1,norma:'Reglamento, art. 83'},
  {k:'dg-a-02',tema:'adjudicacion',tipo:'comp',q:'El listado del concurso se sigue en orden ___.',a:'descendente',acc:['descendente','descendiente','de mayor a menor'],norma:'Reglamento, art. 89'},
  {k:'dg-a-03',tema:'adjudicacion',tipo:'vf',q:'Al adjudicar, las solicitudes de traslado van antes que el listado del concurso.',a:true,norma:'Reglamento, art. 89'},
  {k:'dg-a-04',tema:'adjudicacion',tipo:'sel',q:'¿Quién adjudica los puestos de Directiva Docente en su jurisdicción?',o:['El Director Departamental de Educación','La junta de padres','El director saliente','El alcalde municipal'],a:0,norma:'Reglamento, art. 89'},
  {k:'dg-a-05',tema:'adjudicacion',tipo:'vf',q:'Quien no se presenta a ocupar el puesto dispone de un mes antes de que pase a otra persona.',a:false,norma:'Reglamento, art. 91'},
  {k:'dg-a-06',tema:'adjudicacion',tipo:'sel',q:'Un candidato rehúsa tres veces propuestas de nombramiento a puestos diferentes. ¿Qué pasa?',o:['Sube al primer lugar','Nada: puede rehusar sin límite','Se elimina su candidatura','Se le nombra de oficio'],a:2,norma:'Reglamento, art. 92'},
  {k:'dg-a-07',tema:'adjudicacion',tipo:'comp',q:'La propuesta de nombramiento se notifica por ___.',a:'escrito',acc:['escrito','por escrito'],norma:'Reglamento, art. 91'},
  {k:'dg-a-08',tema:'adjudicacion',tipo:'vf',q:'Quien acepta un nombramiento permanente no puede ser nombrado en otro cargo en la misma jornada.',a:true,norma:'Reglamento, art. 93'},
  {k:'dg-a-09',tema:'adjudicacion',tipo:'sel',q:'¿Qué debe formular quien es seleccionado para un puesto de Directiva Docente?',o:['Un reglamento nuevo','Un presupuesto nacional','Una lista de sanciones','Un proyecto de mejoras de calidad de los servicios'],a:3,norma:'Estatuto, art. 23'},
  {k:'dg-a-10',tema:'adjudicacion',tipo:'vf',q:'El listado del concurso general tiene validez por cinco años.',a:false,norma:'Estatuto, art. 19'}
];

// ===================== LABORATORIO · EL DESPACHO DEL DIRECTOR =====================
// Casos para decidir, no para recordar: «¿qué hace usted si…?». Cada
// opción lleva su razón, y cada caso el artículo que lo resuelve. Todas
// las situaciones son inventadas. Solo una opción lleva `ok:true`.
const laboratorioDirector={
  titulo:'El despacho del director',
  intro:'Aquí no se pregunta de memoria. Lea cada caso, decida qué haría usted y compare su decisión con lo que manda la norma.',
  casos:[
    {k:'lab-encargado',tema:'clases',titulo:'Dos años de encargado',
     situacion:'Usted dirige un centro desde hace dos años, como encargado y sin nombramiento. Ahora se anuncia el concurso para ese puesto. Un colega le dice: «No se inscriba; pida que lo nombren por el tiempo que ya lleva».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Pido el nombramiento por el tiempo que llevo en el cargo.',ok:false,porque:'Ejercer un cargo en forma ad honorem o funcionalmente no da derecho a ser nombrado, ni interinamente ni en forma permanente.'},
       {t:'Me inscribo en el concurso y me preparo.',ok:true,porque:'El puesto se obtiene por concurso. Los dos años le dan experiencia, pero no el derecho al nombramiento.'},
       {t:'Espero a que nadie se inscriba para que me dejen el puesto.',ok:false,porque:'Si nadie queda seleccionado, la autoridad escoge cotejando currículum: no hay ninguna garantía para quien no se presentó.'}
     ],norma:'Reglamento, arts. 60, 66 y 88'},
    {k:'lab-76',tema:'partes',titulo:'Pasó con 76 %',
     situacion:'En las pruebas de conocimiento usted saca una nota promedio de 76 %. Un compañero lo felicita: «Ya pasó, relájese con lo demás».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Me relajo: con pasar el 75 % el puesto ya es mío.',ok:false,porque:'Ese 75 % solo sirve para continuar. Falta el promedio de la calificación final, que suma todas las partes.'},
       {t:'Dejo de lado los méritos y los títulos: lo que cuenta es la prueba.',ok:false,porque:'Los méritos, los títulos y los créditos también se califican y se suman al promedio final.'},
       {t:'Cuido cada parte que falta: el puesto se adjudica en orden descendente.',ok:true,porque:'Con 76 % continúa, pero quien tenga más puntaje al final irá antes en el listado. Cada punto cuenta.'}
     ],norma:'Reglamento, arts. 77, 78 y 89'},
    {k:'lab-sin-resultados',tema:'adjudicacion',titulo:'Treinta días sin resultados',
     situacion:'El concurso se practicó hace treinta días hábiles. La junta no ha publicado nada y nadie le da razón.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Reclamo por escrito ante la instancia correspondiente y cito el plazo.',ok:true,porque:'La junta debe publicar en un plazo no mayor de 20 días hábiles, y el docente tiene derecho a reclamar dentro del marco legal.'},
       {t:'Espero: la norma no pone plazo para publicar.',ok:false,porque:'Sí lo pone: no más de 20 días hábiles después de la práctica.'},
       {t:'Doy el concurso por perdido y no pregunto más.',ok:false,porque:'El plazo ya venció y usted tiene derecho a reclamar. Callar no le devuelve nada.'}
     ],norma:'Reglamento, arts. 61 y 83'},
    {k:'lab-centro-lejano',tema:'adjudicacion',titulo:'La propuesta para un centro lejano',
     situacion:'Le notifican por escrito una propuesta de nombramiento para un centro a cuatro horas de su casa. No le conviene, pero no quiere perder su lugar en el listado.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'No contesto y dejo pasar los días.',ok:false,porque:'Si no acepta o no se presenta dentro de los tres días, el puesto se adjudica a quien sigue en el listado.'},
       {t:'Rehúso la propuesta por escrito.',ok:true,porque:'Quien rehúsa por escrito vuelve al listado con preferencia sobre los de lugar inferior. Ojo: a la tercera propuesta rehusada, de puestos diferentes, se elimina la candidatura.'},
       {t:'Llamo por teléfono para decir que no.',ok:false,porque:'La norma habla de rehusar por escrito. Una llamada no deja constancia.'}
     ],norma:'Reglamento, arts. 91 y 92'},
    {k:'lab-saltan-lista',tema:'adjudicacion',titulo:'Quieren nombrar al quinto',
     situacion:'Usted quedó en segundo lugar. Se entera de que, para el puesto que le toca, la autoridad quiere nombrar a quien quedó en quinto «porque es del municipio».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo acepto: la autoridad puede escoger a quien quiera del listado.',ok:false,porque:'No puede: el listado se sigue en orden descendente, so pena de incurrir en responsabilidad.'},
       {t:'Busco a un político que hable por mí.',ok:false,porque:'La norma no da ese camino. Lo que vale es el orden del listado y el reclamo por las instancias legales.'},
       {t:'Reclamo por escrito y cito el orden de adjudicación; si hay discrepancia, resuelve la Junta Nacional de Dirección Docente.',ok:true,porque:'El nombramiento se hace conforme a la selección de la junta, y las discrepancias las resuelve esa junta nacional con carácter definitivo.'}
     ],norma:'Reglamento, arts. 61 y 89; Estatuto, art. 24'},
    {k:'lab-vacante-marzo',tema:'clases',titulo:'La vacante de marzo',
     situacion:'En marzo se jubila el director de un centro vecino. Pasan dos meses sin aviso de concurso y se rumora que nombrarán a alguien «mientras tanto», pero en forma permanente.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Exijo que se haga el concurso específico.',ok:true,porque:'Una vacante de Directiva Docente es caso de concurso específico, que debe practicarse dentro de los 15 días hábiles siguientes. Cualquier persona puede exigir que se cumpla.'},
       {t:'Espero al concurso general de enero.',ok:false,porque:'Para una vacante de Directiva Docente la norma manda concurso específico, sin esperar a enero.'},
       {t:'No hago nada: esa vacante no me toca a mí.',ok:false,porque:'La norma dice que el cumplimiento puede ser exigido por cualquier persona. Y está prohibido llenar en forma permanente una vacante interina.'}
     ],norma:'Reglamento, arts. 75, 76 y 103; Estatuto, art. 18'},
    {k:'lab-otra-plaza',tema:'adjudicacion',titulo:'Otra plaza en la misma jornada',
     situacion:'Usted ya aceptó su nombramiento permanente como director. Poco después le ofrecen, además, una plaza de docente en otro centro, en su misma jornada.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'La acepto: son dos sueldos.',ok:false,porque:'Quien acepta un nombramiento permanente no puede ser nombrado en otro cargo en la misma jornada.'},
       {t:'La acepto y dejo al subdirector a cargo por las mañanas.',ok:false,porque:'El cargo de director es suyo y la norma le impide otro en la misma jornada.'},
       {t:'La rechazo: la norma no me lo permite.',ok:true,porque:'No puede ser nombrado en otro cargo en la misma jornada, ni trasladado en el mismo año lectivo, salvo un cargo obtenido legalmente por concurso o una sanción disciplinaria.'}
     ],norma:'Reglamento, art. 93'},
    {k:'lab-primer-mes',tema:'adjudicacion',titulo:'El primer mes en el puesto',
     situacion:'Usted ya es director por concurso. Tiene mil cosas que atender y nadie le ha pedido ningún papel todavía.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Atiendo el día a día y espero a que me pidan algo.',ok:false,porque:'La ley ya le pide algo: un proyecto de mejoras de calidad de los servicios, dentro de sus funciones legales.'},
       {t:'Formulo mi proyecto de mejoras de calidad y pido la asistencia que la ley me da.',ok:true,porque:'En su formulación y ejecución lo asisten la Dirección General de Evaluación de la Calidad de la Educación y la Dirección Departamental. Si no alcanza los estándares, se replantea.'},
       {t:'Copio el plan del director anterior.',ok:false,porque:'El proyecto es del docente seleccionado y se evalúa contra estándares: si no los alcanza, tendrá que replantearlo.'}
     ],norma:'Estatuto, art. 23'},
    {k:'lab-que-junta',tema:'juntas',titulo:'¿Con qué junta es?',
     situacion:'Usted quiere concursar para director de un centro de su departamento. Un colega le asegura que eso «se arregla en la capital, con la Junta Nacional», y otro le dice que espere a que la junta de su distrito llame por su cuenta.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Busco el aviso de la Junta Departamental de Selección de mi departamento.',ok:true,porque:'Los concursos para Directiva Docente corresponden, en cada departamento, a la Junta Departamental de Selección, y es la junta la que le da publicidad al concurso.'},
       {t:'Viajo a inscribirme con la Junta Nacional de Selección.',ok:false,porque:'A la Junta Nacional le corresponden los concursos para la Directiva Central y la Directiva Departamental, no los de la Directiva Docente de un centro.'},
       {t:'Espero a que la junta de mi distrito llame por su cuenta.',ok:false,porque:'La Junta Distrital solo es competente cuando, a criterio de la Junta Departamental, hace falta un concurso distrital: no llama por su cuenta.'}
     ],norma:'Reglamento, arts. 68, 69, 70 y 71'}
  ]
};
