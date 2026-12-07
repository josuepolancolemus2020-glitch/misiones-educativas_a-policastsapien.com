/* ============================================================
   M.E.T.A.S · Misión D08 · PEC, PCC, POA y planificación
   estratégica · CONTENIDO
   ------------------------------------------------------------
   Aquí solo hay datos: lo que la misión dice, pregunta y guarda. Ni
   una función. Quien pinta las pantallas, lleva el XP y arma el examen
   es el motor compartido (js/motor-mision.js). El laboratorio, el
   diagnóstico y el panel de «qué falta para el 100 %» los pinta
   js/d08-pec-poa-pcc-propio.js con los datos de aquí.

   Para corregir un dato de esta misión se toca ESTE archivo y nada más.

   ► PARA QUIÉN ES. Para el docente que se prepara para el Concurso de
     Directiva Docente. Es una Misión del maestro: se abre desde la
     Zona Docente (js/tools/formacion-docente.js, área «directiva») y
     lleva el candado de js/solo-docente.js. No está en el catálogo del
     alumno (js/data/misiones.js) ni en ninguna ruta: lo vigila
     `_dev/verifica-directiva-d08.js`. Se habla de usted.

   ► DE DÓNDE SALE CADA COSA. De cuatro reglamentos, publicados en La
     Gaceta 33,533 del 17 de septiembre de 2014 y guardados en
     `_dev/leyes/`:
     · REGLAMENTO DE GESTIÓN = reglamento-gestion-educacion-acuerdo-1370-se-2014.pdf.
       Reglamento de la Gestión de la Educación, Acuerdo Ejecutivo
       1370-SE-2014.
     · REGLAMENTO GENERAL = reglamento-general-lfe-acuerdo-1358-se-2014.pdf.
       Reglamento General de la Ley Fundamental de Educación, Acuerdo
       Ejecutivo 1358-SE-2014.
     · REGLAMENTO DE CENTROS = reglamento-centros-educativos-acuerdo-1361-se-2014.pdf.
       Reglamento de Centros Educativos, Acuerdo Ejecutivo 1361-SE-2014.
     · REGLAMENTO DE FINANCIAMIENTO = reglamento-financiamiento-educacion-publica-acuerdo-1369-se-2014.pdf.
       Reglamento de Financiamiento de la Educación Pública, Acuerdo
       Ejecutivo 1369-SE-2014. Entra como cuarta fuente porque es el
       que define el POA y dice quién aprueba el plan del centro.
     Cada pregunta lleva en `norma` la norma y el artículo de donde
     sale, y la sonda comprueba que ese artículo esté en la lista de
     Recursos. El PDF es el que acredita.

   ► CADA ARTÍCULO, CON SUS PALABRAS. Los reglamentos no nombran igual
     las mismas cosas, y ninguno dice que sean lo mismo. Por eso:
     · «Plan Anual de Trabajo» (Reglamento General, art. 97) NO se
       escribe POA. «Plan Operativo Anual (POA)» es del Reglamento de
       Gestión y del de Financiamiento.
     · «Plan Educativo de Centro» (Reglamento de Centros, art. 65) NO
       se cambia por «Proyecto». «Proyecto Educativo de Centro (PEC)»
       es de los otros tres.
     · «Proyecto Educativo Institucional» es del Reglamento General,
       art. 140.

   ► LO QUE NO ESTÁ EN `_dev/leyes/` Y POR ESO NO SE AFIRMA (fuentes
     pendientes; la lista que lee el docente está en Recursos):
     · Las partes internas del PEC más allá de los cinco aspectos del
       artículo 98 (FODA, misión, visión, indicadores), las del POA de
       un centro y las del PCC.
     · La guía del PEC, la Guía Paso a Paso, el Instructivo de
       Planificación y Presupuesto y la Matriz de Planificación: la
       norma los nombra y no los trae.
     · Fechas y plazos para entregar el PEC o el plan del año.
     · La Ley Fundamental de Educación: el PDF es una imagen sin texto
       y no se cita ningún artículo suyo.

   ► TODOS los casos y situaciones son inventados para esta misión.
     No hay ningún dato de una persona ni de un centro real.

   ► PARA EL QUE EDITE: `_dev/genera-campeonisimo.js` y
     `_dev/genera-materia.js` leen este archivo como texto y buscan
     los bancos por su declaración. Por eso en estos comentarios no se
     escribe una declaración de ejemplo.
   ============================================================ */

// ===================== TEXTOS PROPIOS DE LA MISIÓN =====================
const TEXTOS={
  titulo:'PEC, PCC, POA y planificación estratégica',
  emoji:'🗂️',
  materia:'Directiva Docente',
  confeti:['#6d28d9','#a78bfa','#b45309','#f59e0b','#fde68a'],
  impresion:{acento:'#6d28d9',fondo:'#f3eeff'},
  rutaEtiqueta:'Secuencia',
  widgetIdentifica:{paso:'Situación',fin:'🎉 ¡Todas las situaciones resueltas!'},
  tareaIdentifica:['Copie cada situación en su cuaderno. Escriba al lado qué reglamento y qué artículo la resuelve.','<strong>Ejemplo:</strong> El director termina el plan y presupuesto del centro y pregunta quién lo aprueba. → <span style="color:var(--jade);font-weight:700;">Reglamento de Financiamiento, art. 28</span>'],
  tareaClasifica:{instruccion:'Copie la siguiente tabla en su cuaderno y complétela con cada situación.',columnas:['Situación','¿Qué manda la norma?','Artículo','¿Quién actúa?','¿Dónde queda escrito?']},
  diploma:['Todavía falta: vuelva a la guía y repita el diagnóstico.','Va por buen camino. Repase las dos listas de herramientas.','Ya domina lo principal. Ahora vaya por los puntos que faltan.','Muy bien. Repase lo que falló hasta que no falle nada.','¡Domina las herramientas de planificación del centro! Siga con la próxima misión.']
};

// ===================== IDENTIDAD Y GUARDADO =====================
const SAVE_KEY='directiva_d08_pec_poa_pcc_v1';
const MXP=200;
// Quince secciones con estrella: las catorce de antes y «Afianza lo
// aprendido», que la gana al terminar sus actividades. `MXP` no sube:
// ya era un tope por debajo de lo que la misión reparte, y subirlo le
// bajaría la constancia a quien ya había llegado.
const TOTAL_SECTIONS=15;

// ===================== LOGROS =====================
const ACHIEVEMENTS={
  primer_quiz:{icon:'🗂️',label:'Primer quiz de planificación superado'},
  flash_master:{icon:'🃏',label:'Todas las tarjetas de planificación exploradas'},
  clasif_pro:{icon:'🗂️',label:'Distingue lo que dice la norma de lo pendiente'},
  id_master:{icon:'🔍',label:'Buen ojo para la palabra exacta'},
  reto_hero:{icon:'🏆',label:'Reto del artículo 98 superado'},
  nivel3:{icon:'🧰',label:'¡Conoce las herramientas! Nivel 3'},
  nivel5:{icon:'🗣️',label:'¡Rinde cuentas! Nivel 6'},
  widgets_master:{icon:'🧩',label:'Artículos y responsables dominados'}
};

// ===================== NIVELES =====================
const lvls=[{t:0,n:'Aspirante 🌱'},{t:25,n:'Lee la norma 📖'},{t:55,n:'Conoce las herramientas 🧰'},{t:90,n:'Arma el PEC 📘'},{t:130,n:'Planifica el año 📅'},{t:165,n:'Rinde cuentas 🗣️'},{t:190,n:'Listo para dirigir 🏛️'}];

// ===================== TARJETAS =====================
// Cada tarjeta dice su norma y su artículo, con las palabras de ese artículo.
const fcData=[
  {w:'PEC',a:'📘 <strong>Proyecto Educativo de Centro.</strong> Cada establecimiento debe elaborarlo y ponerlo en práctica, con el fin de lograr la formación integral del educando. <em>Reglamento General, art. 98.</em>'},
  {w:'POA',a:'📅 <strong>Plan Operativo Anual.</strong> La expresión, para un ejercicio fiscal, de la planificación estratégica: objetivos, actividades, metas y la estimación de los recursos. <em>Reglamento de Financiamiento, art. 6.</em>'},
  {w:'PCC',a:'📚 <strong>Proyecto Curricular de Centro.</strong> Herramienta de gestión del centro. Los proyectos específicos llevan énfasis en él. La norma no dice qué partes lleva: es fuente pendiente. <em>Reglamento de Gestión, arts. 3 y 26.</em>'},
  {w:'Herramientas de gestión del centro',a:'🧰 El <strong>PEC</strong>, el <strong>POA</strong>, el <strong>PCC</strong>, el <strong>Reglamento Interno del Centro</strong> y otros que se definan. En ellas van la planificación, la organización, la dirección, la ejecución y el control. <em>Reglamento de Gestión, art. 26.</em>'},
  {w:'Los ocho instrumentos de gestión',a:'📋 Plan de gestión por resultados plurianual, Presupuesto por resultados Anual, <strong>Plan Anual de Trabajo</strong>, PEC, Reglamento Interno, Proyecto Curricular de Centro, Cuadro de distribución de horas y de secciones e Informe Anual de Gestión por Resultados. <em>Reglamento General, art. 97.</em>'},
  {w:'Lo que especifica el PEC',a:'📘 Entre otros aspectos: <strong>principios y fines</strong>, <strong>recursos docentes y didácticos</strong>, <strong>estrategia pedagógica</strong>, <strong>reglamento para docentes y estudiantes</strong> y <strong>sistema de gestión</strong>. <em>Reglamento General, art. 98.</em>'},
  {w:'Concreto, factible y evaluable',a:'✅ Así debe ser el PEC, que responde a situaciones y necesidades de los educandos, de la comunidad local, de la región y del país. <em>Reglamento General, art. 98.</em>'},
  {w:'Plan Educativo de Centro',a:'✍️ Con esas palabras lo escribe el artículo de las funciones de la <strong>Dirección Docente</strong>: lo elabora con la participación de la Comunidad Educativa y le da seguimiento a su ejecución. <em>Reglamento de Centros, art. 65.</em>'},
  {w:'Plan Anual de Trabajo',a:'🔤 Así llama al plan de cada año la lista de los ocho instrumentos de gestión. Ese artículo <strong>no escribe «POA»</strong>. <em>Reglamento General, art. 97.</em>'},
  {w:'Reforzamiento',a:'🔁 El período que recibe quien no logró las competencias y los estándares del ciclo. El PEC debe contemplar <strong>el procedimiento</strong> para desarrollarlo. <em>Reglamento General, art. 49.</em>'},
  {w:'Ingresos propios del centro',a:'💰 Se destinan, <strong>preferentemente</strong>, a proyectos de inversión específicos o a actividades de desarrollo educativo consideradas en el PEC. Son independientes del presupuesto asignado y se informa sobre su ejecución. <em>Reglamento General, art. 111.</em>'},
  {w:'Plan Estratégico Institucional (PEI)',a:'🧭 El documento que concibe las acciones estratégicas del <strong>período de Gobierno</strong>. Es el marco de referencia para formular el POA de cada ejercicio fiscal. <em>Reglamento de Financiamiento, art. 6.</em>'},
  {w:'Quién aprueba el plan del centro',a:'🪜 El plan y presupuesto del centro educativo lo revisa y aprueba la <strong>Dirección Distrital o Municipal</strong> que corresponda. <em>Reglamento de Financiamiento, art. 28.</em>'},
  {w:'Gestión por resultados',a:'📈 El enfoque centrado en generar cambios y resultados <strong>observables y medibles</strong> en los educandos. El presupuesto es parte de ella. <em>Reglamento de Gestión, art. 9; Reglamento General, art. 102.</em>'}
];

// ===================== QUIZ =====================
const qzData=[
  {q:'¿Qué herramientas de planificación nombra el Reglamento de Gestión para una gestión integral efectiva? (Reglamento de Gestión, art. 3)',o:['a) Solo el horario y el calendario','b) El PEC, el POA y proyectos específicos con énfasis en el PCC','c) El libro de actas y el inventario','d) Ninguna: las deja a cada centro'],c:1},
  {q:'¿Cuál de estos NO es uno de los cinco procesos que van en las herramientas de gestión del centro? (Reglamento de Gestión, art. 26)',o:['a) Planificación','b) Organización','c) Publicidad','d) Control'],c:2},
  {q:'La lista de los ocho instrumentos de gestión, ¿cómo llama al plan de cada año? (Reglamento General, art. 97)',o:['a) Plan Anual de Trabajo','b) Plan Operativo Anual','c) Plan de Clase','d) Plan de Nación'],c:0},
  {q:'¿Qué debe especificar el PEC, entre otros aspectos? (Reglamento General, art. 98)',o:['a) El salario de cada docente','b) El nombre de los proveedores','c) La lista de feriados','d) Los principios y fines del establecimiento'],c:3},
  {q:'Usted dirige un centro. ¿Con quién elabora el Plan Educativo de Centro? (Reglamento de Centros, art. 65)',o:['a) Con nadie: es tarea personal','b) Con la participación de la Comunidad Educativa','c) Solo con el subdirector','d) Con una empresa consultora'],c:1},
  {q:'Tres educandos no lograron las competencias del ciclo. ¿Qué debe contemplar el PEC para ellos? (Reglamento General, art. 49)',o:['a) El procedimiento para su reforzamiento','b) Su traslado a otro centro','c) Una multa para sus padres','d) Nada: no es asunto del PEC'],c:0},
  {q:'¿Quién revisa y aprueba el plan y presupuesto del centro educativo? (Reglamento de Financiamiento, art. 28)',o:['a) El Congreso Nacional','b) La Secretaría de Finanzas','c) La Dirección Distrital o Municipal','d) El propio director'],c:2},
  {q:'¿De dónde parte la planificación operativa anual de todos los niveles de la Secretaría? (Reglamento de Financiamiento, art. 28)',o:['a) Del despacho del Secretario','b) Del presupuesto del año pasado','c) De lo que sobre del presupuesto','d) Del centro educativo, a partir del PEC'],c:3},
  {q:'El PEC está terminado. ¿Qué le toca ahora a la Dirección Docente? (Reglamento de Centros, art. 65)',o:['a) Guardarlo bajo llave','b) Darle seguimiento a su ejecución','c) Enviarlo al Congreso','d) Esperar la próxima visita'],c:1}
];

// ===================== CLASIFICA =====================
const classGroups=[
  {label:['Lo dice la norma','Pendiente'],headA:'📜 Lo dice la norma que tenemos',headB:'⏳ Pendiente: no está en esa norma',colA:'nor',colB:'pen',
   words:[{w:'El PEC es concreto, factible y evaluable',t:'nor'},{w:'Los pasos para elaborar el PEC',t:'pen'},{w:'El PEC contempla el procedimiento de reforzamiento',t:'nor'},{w:'Las partes que lleva el PCC',t:'pen'},{w:'El plan del centro lo aprueba la Distrital o Municipal',t:'nor'},{w:'El formato del POA de un centro',t:'pen'},{w:'El centro tiene ocho instrumentos de gestión',t:'nor'},{w:'Cada cuánto se renueva el PEC',t:'pen'},{w:'La Dirección Docente elabora el Plan Educativo de Centro',t:'nor'},{w:'El temario del concurso de 2027',t:'pen'}]},
  {label:['Centro','Otro nivel'],headA:'🏫 Es del nivel del centro educativo',headB:'🏢 Es de otro nivel de planificación',colA:'cen',colB:'otr',
   words:[{w:'Director del Centro Educativo',t:'cen'},{w:'Director Departamental de Educación',t:'otr'},{w:'Consejo Escolar de Desarrollo (CED)',t:'cen'},{w:'COMDE y CODDE',t:'otr'},{w:'Proyecto Educativo de Centro',t:'cen'},{w:'Plan Estratégico Institucional (PEI)',t:'otr'},{w:'Proyecto Curricular de Centro',t:'cen'},{w:'Lineamientos de la Secretaría de Finanzas',t:'otr'},{w:'Reglamento Interno del Centro',t:'cen'},{w:'Guía Paso a Paso para la Planificación Estratégica y Operativa',t:'otr'}]},
  {label:['PEC','POA'],headA:'📘 Lo dice la norma del PEC',headB:'📅 Lo dice la norma del POA',colA:'pec',colB:'poa',
   words:[{w:'Especifica los principios y fines del establecimiento',t:'pec'},{w:'Es la expresión de la planificación estratégica para un ejercicio fiscal',t:'poa'},{w:'Contempla el procedimiento de reforzamiento',t:'pec'},{w:'Incluye la estimación de los recursos requeridos',t:'poa'},{w:'Responde a necesidades de los educandos y de la comunidad local',t:'pec'},{w:'Tiene objetivos específicos, actividades y proyectos a ejecutar',t:'poa'},{w:'En su formulación participa la Comunidad Educativa',t:'pec'},{w:'Su marco de referencia es el Plan Estratégico Institucional',t:'poa'},{w:'Refleja los horarios diferenciados que se aprueben',t:'pec'},{w:'Su seguimiento entra en el sistema que diseña la UPEG',t:'poa'}]},
  {label:['Centro','Secretaría'],headA:'🏫 Le toca al centro educativo',headB:'🏛️ Le toca a la Secretaría de Educación',colA:'cen',colB:'sec',
   words:[{w:'Elaborar y poner en práctica su PEC',t:'cen'},{w:'Definir el modelo unificado de planificación',t:'sec'},{w:'Organizar el Consejo Escolar de Desarrollo',t:'cen'},{w:'Consolidar los planes y presupuestos de todos los niveles',t:'sec'},{w:'Promover las estructuras de participación comunitaria',t:'cen'},{w:'Contar con el Sistema de Monitoreo y Evaluación',t:'sec'},{w:'Organizar el Gobierno Escolar por nivel y ciclo',t:'cen'},{w:'Normar y reglamentar todos los procesos de la educación',t:'sec'},{w:'Informar sobre la ejecución de sus ingresos propios',t:'cen'},{w:'Cargar su plan y presupuesto en el SIAFI',t:'sec'}]}
];

// ===================== IDENTIFICA =====================
// `c` es la posición de la palabra que hay que tocar, contando desde cero.
const idData=[
  {s:['El','PEC','es','concreto,','factible','y','evaluable.'],c:6,busca:'la palabra que dice que se puede comprobar si se cumplió'},
  {s:['PEC,','POA','y','PCC','son','herramientas','de','gestión.'],c:3,busca:'la sigla del Proyecto Curricular de Centro'},
  {s:['Los','instrumentos','de','gestión','del','centro','son','ocho.'],c:7,busca:'cuántos instrumentos enumera el Reglamento General'},
  {s:['Los','instrumentos','guardan','coherencia','entre','ellos.'],c:3,busca:'lo que los instrumentos deben guardar entre ellos'},
  {s:['El','director','elabora','el','plan','con','la','comunidad.'],c:7,busca:'con quién se elabora el plan'},
  {s:['El','plan','de','la','Distrital','lo','aprueba','la','Departamental.'],c:8,busca:'quién revisa y aprueba'},
  {s:['El','PEC','contempla','el','procedimiento','de','reforzamiento.'],c:6,busca:'lo que se organiza para quien no logró las competencias del ciclo'},
  {s:['El','POA','se','formula','para','un','ejercicio','fiscal.'],c:1,busca:'la sigla del plan que se hace para un ejercicio fiscal'}
];

// ===================== COMPLETA =====================
const cmpData=[
  {s:'La sigla PEC quiere decir Proyecto ___ de Centro.',opts:['Educativo','Económico','Estratégico'],c:0},
  {s:'La sigla POA quiere decir Plan ___ Anual.',opts:['Oficial','Operativo','Ordinario'],c:1},
  {s:'El PEC es concreto, ___ y evaluable.',opts:['flexible','firmado','factible'],c:2},
  {s:'La Dirección Docente elabora el ___ Educativo de Centro, según el Reglamento de Centros.',opts:['Plan','Proyecto','Programa'],c:0},
  {s:'El artículo 97 del Reglamento General dice Plan Anual de ___.',opts:['Mejora','Trabajo','Operaciones'],c:1},
  {s:'El PEC debe contemplar el procedimiento de ___.',opts:['matrícula','sanciones','reforzamiento'],c:2},
  {s:'El plan y presupuesto del centro lo aprueba la Dirección ___ o Municipal.',opts:['Distrital','Nacional','General'],c:0},
  {s:'Los instrumentos de gestión guardan ___ entre ellos.',opts:['distancia','coherencia','reserva'],c:1}
];

// ===================== WIDGETS =====================
// «Ponlo en orden»: los pasos van escritos en el orden correcto; el motor los baraja.
const ordenaData=[
  {label:'De abajo hacia arriba: quién aprueba el plan y presupuesto de quién (Reglamento de Financiamiento, art. 28)',steps:['El centro educativo presenta su plan y presupuesto','Lo revisa y aprueba la Dirección Distrital o Municipal','El de esta lo revisa y aprueba la Dirección Departamental','El de la Departamental lo revisa y aprueba la Secretaría de Educación','El de la Secretaría se carga en el SIAFI y va al Congreso Nacional']},
  {label:'Los cinco procesos que van en las herramientas de gestión, en el orden en que los nombra la norma (Reglamento de Gestión, art. 26)',steps:['Planificación','Organización','Dirección','Ejecución','Control']},
  {label:'Lo que se hace con el PEC (Reglamento General, art. 114)',steps:['Elaborarlo','Ejecutarlo','Evaluarlo']}
];
// «¿De qué herramienta se habla?»: lo que dice la norma, y de cuál lo dice.
const describeData=[
  {desc:'Especifica los principios y fines del establecimiento, sus recursos, su estrategia pedagógica, el reglamento para docentes y estudiantes y su sistema de gestión.',ans:'PEC',opts:['PEC','POA','PEI','PER']},
  {desc:'Es la expresión, para un ejercicio fiscal, de la planificación estratégica, con objetivos, actividades, metas y la estimación de los recursos.',ans:'POA',opts:['PCC','POA','PEC','PER']},
  {desc:'Los proyectos específicos del centro llevan énfasis en esta herramienta. La norma no dice qué partes lleva.',ans:'PCC',opts:['PEI','PEC','PCC','POA']},
  {desc:'Concibe las acciones estratégicas a desarrollar en el período de Gobierno y es el marco de referencia para formular el plan de cada ejercicio fiscal.',ans:'PEI',opts:['PEC','PCC','PER','PEI']},
  {desc:'Es el proyecto educativo que se elabora para una red de centros.',ans:'PER',opts:['PER','PEI','POA','PCC']},
  {desc:'Debe contemplar el procedimiento para el reforzamiento de quienes no lograron las competencias del ciclo.',ans:'PEC',opts:['POA','PEC','PEI','PCC']},
  {desc:'Su seguimiento, junto con el de la Planificación Estratégica y el de los presupuestos, entra en el sistema que diseña la UPEG.',ans:'POA',opts:['PER','PCC','POA','PEC']},
  {desc:'Las necesidades de infraestructura que el centro deja plasmadas en él se toman en cuenta al determinar el presupuesto.',ans:'PEC',opts:['PEI','POA','PER','PEC']}
];
// «¿Quién lo revisa y aprueba?»: el orden jerárquico del artículo 28.
const emparejaData=[
  {term:'El plan y presupuesto del centro educativo (Reglamento de Financiamiento, art. 28)',resp:'La Dirección Distrital o Municipal',opts:['La Dirección Distrital o Municipal','La Dirección Departamental','La Secretaría de Educación','El Congreso Nacional']},
  {term:'El plan y presupuesto de la Dirección Distrital o Municipal (Reglamento de Financiamiento, art. 28)',resp:'La Dirección Departamental',opts:['El centro educativo','La Dirección Departamental','La Secretaría de Finanzas','El Congreso Nacional']},
  {term:'El plan y presupuesto de la Dirección Departamental (Reglamento de Financiamiento, art. 28)',resp:'La Secretaría de Educación',opts:['La Dirección Distrital o Municipal','El Congreso Nacional','La Secretaría de Educación','El Consejo Escolar de Desarrollo']},
  {term:'El plan y presupuesto de la Secretaría de Educación: lo revisa y lo somete al Congreso (Reglamento de Financiamiento, art. 28)',resp:'La Secretaría de Finanzas',opts:['La Dirección Departamental','La UPEG','El Tribunal Superior de Cuentas','La Secretaría de Finanzas']},
  {term:'El plan y presupuesto que la Secretaría de Finanzas somete a discusión y aprobación (Reglamento de Financiamiento, art. 28)',resp:'El Congreso Nacional',opts:['El Congreso Nacional','La Dirección Departamental','El centro educativo','La UPEG']}
];
// «¿Qué artículo lo dice?»: de las palabras de la norma a su artículo.
const situacionData=[
  {term:'Dice «Plan Educativo de Centro» y lo pone entre las funciones de la Dirección Docente.',resp:'Reglamento de Centros, art. 65',opts:['Reglamento de Centros, art. 65','Reglamento General, art. 98','Reglamento de Gestión, art. 26','Reglamento de Financiamiento, art. 28']},
  {term:'Dice «Plan Anual de Trabajo» en una lista de ocho instrumentos de gestión.',resp:'Reglamento General, art. 97',opts:['Reglamento de Financiamiento, art. 6','Reglamento General, art. 97','Reglamento de Centros, art. 65','Reglamento de Gestión, art. 39']},
  {term:'Nombra juntos el PEC, el POA, el PCC y el Reglamento Interno como herramientas de gestión del centro.',resp:'Reglamento de Gestión, art. 26',opts:['Reglamento General, art. 97','Reglamento de Centros, art. 65','Reglamento de Gestión, art. 26','Reglamento de Financiamiento, art. 25']},
  {term:'Dice qué debe especificar el PEC y que es concreto, factible y evaluable.',resp:'Reglamento General, art. 98',opts:['Reglamento de Gestión, art. 3','Reglamento de Financiamiento, art. 16','Reglamento de Centros, art. 61','Reglamento General, art. 98']},
  {term:'Define el Plan Operativo Anual como la expresión, para un ejercicio fiscal, de la planificación estratégica.',resp:'Reglamento de Financiamiento, art. 6',opts:['Reglamento de Financiamiento, art. 6','Reglamento General, art. 114','Reglamento de Gestión, art. 9','Reglamento de Centros, art. 72']},
  {term:'Dice que la planificación operativa anual se fundamenta en la del centro educativo, a partir del PEC.',resp:'Reglamento de Financiamiento, art. 28',opts:['Reglamento General, art. 49','Reglamento de Financiamiento, art. 28','Reglamento de Gestión, art. 4','Reglamento General, art. 145']}
];

// ===================== RETO FINAL =====================
const retoPairs=[
  {label:['Lo nombra','No lo nombra'],btnA:'✓ Lo nombra el artículo 98',btnB:'✗ No lo nombra',colA:'sip',colB:'nop',
   words:[{w:'Principios y fines del establecimiento',t:'sip'},{w:'Análisis FODA',t:'nop'},{w:'Estrategia pedagógica',t:'sip'},{w:'Misión y visión',t:'nop'},{w:'Recursos docentes y didácticos',t:'sip'},{w:'Árbol de problemas',t:'nop'},{w:'Reglamento para docentes y estudiantes',t:'sip'},{w:'Cronograma de barras',t:'nop'},{w:'Sistema de gestión',t:'sip'},{w:'Lema del centro',t:'nop'}]},
  {label:['Proceso','Característica'],btnA:'⚙️ Proceso de gestión',btnB:'✨ Característica',colA:'pro',colB:'car',
   words:[{w:'Pedagógico',t:'pro'},{w:'Descentralizada',t:'car'},{w:'Administrativo',t:'pro'},{w:'Simplificada',t:'car'},{w:'Económico-financiero',t:'pro'},{w:'Eficiente',t:'car'},{w:'Comunitario',t:'pro'},{w:'Eficaz',t:'car'},{w:'Flexible',t:'car'},{w:'Pertinente',t:'car'}]},
  {label:['Dirección Docente','No es suya'],btnA:'✓ Función de la Dirección Docente',btnB:'✗ No es suya',colA:'sip',colB:'nop',
   words:[{w:'Elaborar el Plan Educativo de Centro',t:'sip'},{w:'Aprobar el plan y presupuesto del propio centro',t:'nop'},{w:'Dar acompañamiento a la labor docente',t:'sip'},{w:'Someter el presupuesto al Congreso Nacional',t:'nop'},{w:'Llevar los libros de registro',t:'sip'},{w:'Diseñar el Sistema de Monitoreo y Evaluación',t:'nop'},{w:'Mantener actualizado el inventario',t:'sip'},{w:'Definir el modelo unificado de planificación',t:'nop'},{w:'Coordinar la evaluación permanente de los educandos',t:'sip'},{w:'Cargar el presupuesto en el SIAFI',t:'nop'}]}
];

// ===================== GENERADOR DE TAREAS =====================
// Situaciones inventadas. El tipo dice qué artículo la resuelve.
const identifyTaskDB=[
  {s:'Una directora nueva pregunta si puede hacer el PEC ella sola para ganar tiempo.',type:'Con la participación de la Comunidad Educativa: Reglamento de Centros, art. 65'},
  {s:'Un docente quiere saber qué aspectos debe especificar el PEC.',type:'Los cinco aspectos, entre otros: Reglamento General, art. 98'},
  {s:'En un centro, cuatro educandos no lograron las competencias del ciclo.',type:'Período de reforzamiento, con su procedimiento en el PEC: Reglamento General, art. 49'},
  {s:'A un centro de zona rural le aprueban un horario diferenciado.',type:'Debe reflejarse en el PEC: Reglamento General, art. 54'},
  {s:'La caseta del centro deja dinero y nadie sabe en qué usarlo.',type:'Ingresos propios: Reglamento General, art. 111'},
  {s:'El director termina el plan y presupuesto del año y no sabe a quién enviarlo.',type:'Lo revisa y aprueba la Dirección Distrital o Municipal: Reglamento de Financiamiento, art. 28'},
  {s:'El Reglamento Interno de un centro contradice lo que propone su PEC.',type:'Los instrumentos guardan coherencia entre ellos: Reglamento General, art. 97'},
  {s:'Un padre dice que el techo dañado «no va en el PEC».',type:'Las necesidades de infraestructura plasmadas en el PEC: Reglamento de Financiamiento, art. 16'},
  {s:'El consejo del centro pide un informe de lo que se hizo con los recursos.',type:'Rendición de cuentas: Reglamento de Gestión, arts. 21 y 22'},
  {s:'En un centro que atiende dos niveles preguntan cuántos gobiernos escolares debe haber.',type:'Uno por cada nivel y ciclo que atienda: Reglamento de Centros, art. 75'}
];
const classifyTaskDB=[
  {w:'El centro no tiene PEC',gen:'Elaborarlo y ponerlo en práctica',n:'Reglamento General, art. 98; Reglamento de Centros, art. 65',g:'La Dirección Docente, con la Comunidad Educativa',t:'En el PEC'},
  {w:'Hay educandos que no lograron las competencias del ciclo',gen:'Darles un período de reforzamiento',n:'Reglamento General, art. 49',g:'El centro educativo',t:'El procedimiento, en el PEC'},
  {w:'Se aprueba un horario diferenciado para el centro',gen:'Reflejarlo en el proyecto del centro',n:'Reglamento General, art. 54',g:'El centro educativo',t:'En el PEC'},
  {w:'El centro genera ingresos propios',gen:'Destinarlos de preferencia a lo considerado en el PEC e informar',n:'Reglamento General, art. 111',g:'El centro educativo',t:'En los informes de ejecución'},
  {w:'El centro termina su plan y presupuesto del año',gen:'Enviarlo a revisión y aprobación',n:'Reglamento de Financiamiento, art. 28',g:'La Dirección Distrital o Municipal',t:'En el plan y presupuesto anual'},
  {w:'Dos aulas necesitan reparación',gen:'Dejar plasmada la necesidad',n:'Reglamento de Financiamiento, art. 16',g:'El centro educativo',t:'En el PEC'},
  {w:'Dos instrumentos del centro se contradicen',gen:'Ponerlos de acuerdo: guardan coherencia entre ellos',n:'Reglamento General, art. 97',g:'El centro, con la participación de los consejos',t:'En los instrumentos de gestión'},
  {w:'La comunidad pide saber qué se hizo en el año',gen:'Rendir cuentas',n:'Reglamento de Gestión, arts. 21 y 22',g:'Cada instancia, en su ámbito',t:'La norma no dice en qué documento'}
];
const completeTaskDB=[
  {s:'El centro educativo es la primera y principal instancia de ___.',opts:['gestión','pago','archivo'],ans:'gestión'},
  {s:'La sigla PCC quiere decir Proyecto ___ de Centro.',opts:['Comunal','Curricular','Central'],ans:'Curricular'},
  {s:'El Reglamento General enumera ___ instrumentos de gestión del centro.',opts:['tres','cinco','ocho'],ans:'ocho'},
  {s:'El PEC especifica, entre otros aspectos, la estrategia ___.',opts:['pedagógica','comercial','deportiva'],ans:'pedagógica'},
  {s:'El PEC responde a necesidades de los educandos, de la comunidad local, de la región y del ___.',opts:['director','país','distrito'],ans:'país'},
  {s:'La Comunidad Educativa participa en la formulación y en la ___ del PEC.',opts:['venta','censura','ejecución'],ans:'ejecución'},
  {s:'El POA es la expresión de la planificación estratégica para un ejercicio ___.',opts:['fiscal','físico','escolar'],ans:'fiscal'},
  {s:'El marco de referencia para formular el POA es el Plan ___ Institucional.',opts:['Económico','Estratégico','Escolar'],ans:'Estratégico'},
  {s:'La gestión por resultados busca cambios observables y ___.',opts:['secretos','rápidos','medibles'],ans:'medibles'},
  {s:'En cada centro se deberá organizar el Consejo Escolar de ___.',opts:['Desarrollo','Disciplina','Deportes'],ans:'Desarrollo'}
];
const explainQuestions=[
  {q:'Explique con sus palabras la diferencia entre la lista del artículo 26 del Reglamento de Gestión y la del artículo 97 del Reglamento General.',ans:'La del Reglamento de Gestión, art. 26, nombra las herramientas de gestión del centro: PEC, POA, PCC, Reglamento Interno del Centro y otros que se definan. La del Reglamento General, art. 97, enumera ocho instrumentos de gestión y llama al plan de cada año «Plan Anual de Trabajo», sin la sigla POA.'},
  {q:'Escriba de memoria los cinco aspectos que el PEC debe especificar y las tres palabras que dicen cómo debe ser. Ponga el artículo.',ans:'Principios y fines del establecimiento, recursos docentes y didácticos disponibles y necesarios, estrategia pedagógica, reglamento para docentes y estudiantes y sistema de gestión. Debe ser concreto, factible y evaluable (Reglamento General, art. 98).'},
  {q:'Un colega afirma que «el artículo 98 manda que el PEC lleve FODA, misión y visión». Respóndale con la norma.',ans:'El Reglamento General, art. 98, nombra cinco aspectos «entre otros» y no menciona FODA, misión ni visión. Que la lista esté abierta no autoriza a atribuirle lo que no dice. Las partes internas estarían en la guía del PEC, que es fuente pendiente.'},
  {q:'Explique quién elabora el PEC y qué papel tiene la Comunidad Educativa. Cite los dos artículos.',ans:'El personal en función de Dirección Docente elabora el Plan Educativo de Centro con la participación de la Comunidad Educativa y le da seguimiento a su ejecución (Reglamento de Centros, art. 65). La Comunidad Educativa participa de manera organizada en la formulación y en la ejecución del PEC, por medio de sus representantes (Reglamento General, art. 145).'},
  {q:'Escriba, en orden, quién revisa y aprueba el plan y presupuesto desde el centro hasta el Congreso Nacional.',ans:'El del centro, la Dirección Distrital o Municipal; el de esta, la Dirección Departamental; el de la Departamental, la Secretaría de Educación; el de la Secretaría se carga en el SIAFI y la Secretaría de Finanzas lo somete al Congreso Nacional (Reglamento de Financiamiento, art. 28).'},
  {q:'¿Por qué no se puede decir, con estas normas, que «Plan Anual de Trabajo» y «POA» son lo mismo?',ans:'Porque ningún artículo lo dice. El Reglamento General, art. 97, escribe «Plan Anual de Trabajo»; el Reglamento de Gestión, art. 26, y el Reglamento de Financiamiento, art. 6, escriben «Plan Operativo Anual (POA)». Aquí cada uno se cita con sus palabras.'},
  {q:'Haga una lista de lo que usted NO sabe todavía del PEC porque no está en los cuatro reglamentos, y diga dónde lo buscaría.',ans:'Respuesta abierta. Por ejemplo: los pasos para elaborarlo, sus partes internas, cada cuánto se renueva y el formato. Se buscan en la guía oficial del PEC que nombran el Reglamento de Financiamiento, art. 27, y el Reglamento de Centros, art. 61.'},
  {q:'Escriba su plan de estudio para llegar al 100 %: qué tema le preocupa más y qué hará esta semana.',ans:'Respuesta abierta. Se valora que nombre los cuatro temas de la misión, que distinga lo que ya domina de lo que le falta según el diagnóstico y que ponga acciones con fecha.'}
];

// ===================== SOPA DE LETRAS =====================
// Las celdas de cada palabra están medidas: lo comprueba _dev/verifica-sopas.js.
// Van sin tilde, como en toda sopa: GESTION, ESTRATEGICA.
const sopaSets=[
  {size:10,grid:[
    ['C','U','R','R','I','C','U','L','A','R'],
    ['M','B','C','G','A','H','O','B','A','N'],
    ['P','J','O','T','N','P','P','R','C','H'],
    ['V','E','Z','Q','U','R','E','F','E','G'],
    ['U','U','G','E','A','O','R','P','N','E'],
    ['R','P','M','S','L','Y','A','I','T','S'],
    ['P','L','D','R','Q','E','T','J','R','T'],
    ['O','A','J','L','Q','C','I','G','O','I'],
    ['I','N','O','G','Z','T','V','N','L','O'],
    ['U','S','M','V','P','O','O','P','A','N']
  ],words:[
    {w:'CURRICULAR',cells:[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,9]]},
    {w:'OPERATIVO',cells:[[1,6],[2,6],[3,6],[4,6],[5,6],[6,6],[7,6],[8,6],[9,6]]},
    {w:'PROYECTO',cells:[[2,5],[3,5],[4,5],[5,5],[6,5],[7,5],[8,5],[9,5]]},
    {w:'GESTION',cells:[[3,9],[4,9],[5,9],[6,9],[7,9],[8,9],[9,9]]},
    {w:'CENTRO',cells:[[2,8],[3,8],[4,8],[5,8],[6,8],[7,8]]},
    {w:'ANUAL',cells:[[1,4],[2,4],[3,4],[4,4],[5,4]]},
    {w:'PLAN',cells:[[5,1],[6,1],[7,1],[8,1]]}
  ]},
  {size:12,grid:[
    ['E','V','C','O','N','C','R','E','T','O','N','S'],
    ['S','C','Q','R','F','D','P','E','P','B','U','N'],
    ['T','O','I','U','A','T','N','A','R','J','C','T'],
    ['R','H','V','S','C','G','E','Z','E','A','O','Z'],
    ['A','E','F','M','T','U','V','J','S','P','M','Q'],
    ['T','R','T','L','I','F','A','F','U','I','U','I'],
    ['E','E','Q','T','B','I','L','C','P','Q','N','J'],
    ['G','N','P','S','L','D','U','U','U','R','I','L'],
    ['I','C','J','H','E','C','A','G','E','J','D','F'],
    ['C','I','Q','B','T','Z','B','Q','S','A','A','O'],
    ['A','A','U','D','S','H','L','H','T','D','D','S'],
    ['I','A','J','I','L','T','E','G','O','Q','B','N']
  ],words:[
    {w:'ESTRATEGICA',cells:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],[10,0]]},
    {w:'PRESUPUESTO',cells:[[1,8],[2,8],[3,8],[4,8],[5,8],[6,8],[7,8],[8,8],[9,8],[10,8],[11,8]]},
    {w:'COHERENCIA',cells:[[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[10,1]]},
    {w:'COMUNIDAD',cells:[[2,10],[3,10],[4,10],[5,10],[6,10],[7,10],[8,10],[9,10],[10,10]]},
    {w:'EVALUABLE',cells:[[3,6],[4,6],[5,6],[6,6],[7,6],[8,6],[9,6],[10,6],[11,6]]},
    {w:'FACTIBLE',cells:[[1,4],[2,4],[3,4],[4,4],[5,4],[6,4],[7,4],[8,4]]},
    {w:'CONCRETO',cells:[[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,9]]}
  ]}
];

// ===================== EXAMEN CONCEPTUAL =====================
// Reglas con que se escribió (las mide _dev/verifica-examen-sin-pistas.js):
//  · UN DATO, UNA PREGUNTA. Cada dato de la norma sale en una sola
//    pregunta de los ocho bancos: por eso ninguna regala otra.
//  · PREGUNTAS OPERATIVAS donde se puede: ponen a quien estudia en la
//    dirección de un centro y le piden lo que manda la norma. Las
//    situaciones son inventadas.
//  · Las respuestas del completar no se escriben en ninguna otra
//    pregunta. `acc` guarda maneras de escribir esa misma respuesta.
//  · Cada artículo, con sus palabras: «Plan Anual de Trabajo» y «Plan
//    Educativo de Centro» no se cambian por las siglas.
//  · `tema`, `norma` y `estudia` no los pinta el examen: los usa el
//    panel de «qué falta para el 100 %» (js/d08-pec-poa-pcc-propio.js)
//    para decir, de cada fallo, de qué tema es, qué artículo lo dice y
//    dónde se estudia. Los temas son los cuatro de `temasDirectiva`.
const evalTFBank=[
  {q:'El Reglamento de Gestión cierra la lista de herramientas de planificación del centro: fuera del PEC, el POA y el PCC no admite ninguna otra.',a:false,k:'tf-otras-herramientas',tema:'herramientas',norma:'Reglamento de Gestión, arts. 3 y 26',estudia:'Guía (Aprende): Las herramientas del centro'},
  {q:'Elaborar el PEC es optativo: cada establecimiento educativo decide si lo hace.',a:false,k:'tf-pec-obligatorio',tema:'pec',norma:'Reglamento General, art. 98',estudia:'Guía (Aprende): Qué es el PEC y qué debe especificar'},
  {q:'El artículo que dice qué especifica el PEC nombra ciertos aspectos «entre otros»: la lista que da no está cerrada.',a:true,k:'tf-lista-abierta',tema:'pec',norma:'Reglamento General, art. 98',estudia:'Guía (Aprende): Qué es el PEC y qué debe especificar'},
  {q:'Los ingresos propios que genera un centro oficial se descuentan del monto que la Hacienda Pública le asigna para gastos corrientes.',a:false,k:'tf-ingresos-independientes',tema:'pec',norma:'Reglamento General, art. 111',estudia:'Guía (Aprende): Lo que otras normas mandan llevar al PEC'},
  {q:'El centro educativo es la primera y principal instancia de gestión.',a:true,k:'tf-primera-instancia',tema:'herramientas',norma:'Reglamento de Gestión, arts. 26 y 39; Reglamento General, art. 93',estudia:'Guía (Aprende): Las herramientas del centro'},
  {q:'La planificación operativa de cada año se arma primero en el despacho del Secretario y después baja a los centros educativos.',a:false,k:'tf-parte-del-centro',tema:'planes',norma:'Reglamento de Financiamiento, art. 28',estudia:'Guía (Aprende): El POA y el plan de cada año'},
  {q:'El plan y presupuesto de la Secretaría de Educación se somete al Congreso para su discusión y aprobación.',a:true,k:'tf-congreso',tema:'planes',norma:'Reglamento de Financiamiento, art. 28',estudia:'Guía (Aprende): El POA y el plan de cada año'},
  {q:'La Secretaría, en todas sus instancias, está obligada a rendir cuentas solo a la Presidencia de la República.',a:false,k:'tf-rendir-cuentas',tema:'gestion',norma:'Reglamento de Gestión, art. 22',estudia:'Guía (Aprende): La gestión por resultados y la rendición de cuentas'},
  {q:'Organizar en cada centro educativo su Consejo de Desarrollo no es optativo: el Reglamento de Gestión dice «se deberá».',a:true,k:'tf-consejo-escolar',tema:'gestion',norma:'Reglamento de Gestión, art. 15; Reglamento de Centros, art. 72',estudia:'Guía (Aprende): El centro educativo y los procesos de gestión'},
  {q:'Entre las funciones de la Dirección Docente está llevar los libros de registro del establecimiento y responsabilizarse por su uso.',a:true,k:'tf-libros-registro',tema:'gestion',norma:'Reglamento de Centros, art. 65',estudia:'Guía (Aprende): Las funciones de la Dirección Docente'}
];
const evalMCBank=[
  {q:'Usted asume la dirección de un centro que no tiene su plan educativo. Según el Reglamento de Centros, ¿a quién le toca elaborar ese plan?',o:['a) A una empresa consultora','b) Al personal en función de Dirección Docente','c) A cada docente, por su cuenta','d) A la alcaldía'],a:1,k:'mc-quien-elabora',tema:'pec',norma:'Reglamento de Centros, art. 65',estudia:'Guía (Aprende): Quién elabora el PEC'},
  {q:'Usted terminó el plan y presupuesto de su centro para el año que viene. ¿Quién lo revisa y aprueba?',o:['a) El Consejo de Maestros','b) El Tribunal Superior de Cuentas','c) La Dirección Distrital o Municipal que corresponda','d) El gremio magisterial'],a:2,k:'mc-aprueba-centro',tema:'planes',norma:'Reglamento de Financiamiento, art. 28',estudia:'Guía (Aprende): El POA y el plan de cada año'},
  {q:'¿Cuál de estos aspectos nombra el Reglamento General entre los que debe especificar el PEC?',o:['a) La estrategia pedagógica','b) El análisis FODA','c) El organigrama de la Secretaría','d) El menú de la merienda'],a:0,k:'mc-que-especifica',tema:'pec',norma:'Reglamento General, art. 98',estudia:'Guía (Aprende): Qué es el PEC y qué debe especificar'},
  {q:'Según el Reglamento General, ¿cómo debe ser el PEC?',o:['a) Extenso, técnico y reservado','b) Igual en todos los centros del país','c) Breve, vistoso y firmado','d) Concreto, factible y evaluable'],a:3,k:'mc-como-debe-ser',tema:'pec',norma:'Reglamento General, art. 98',estudia:'Guía (Aprende): Qué es el PEC y qué debe especificar'},
  {q:'El Reglamento de Financiamiento define el POA. ¿Qué dice que es?',o:['a) El horario de clases de cada grupo','b) La expresión, para un ejercicio fiscal, de la planificación estratégica de las entidades públicas','c) El acta de la primera reunión del año','d) La lista de útiles'],a:1,k:'mc-poa-definicion',tema:'planes',norma:'Reglamento de Financiamiento, art. 6',estudia:'Guía (Aprende): El POA y el plan de cada año'},
  {q:'Su centro oficial genera ingresos propios. ¿A qué se destinan preferentemente?',o:['a) A inversiones o a actividades de desarrollo educativo consideradas en su PEC','b) A completar salarios','c) A lo que decida quien los recaudó','d) A la celebración de fin de año'],a:0,k:'mc-ingresos-destino',tema:'pec',norma:'Reglamento General, art. 111',estudia:'Guía (Aprende): Lo que otras normas mandan llevar al PEC'},
  {q:'¿Qué procesos manda el Reglamento de Gestión incorporar en las herramientas de gestión del centro?',o:['a) Matrícula, asistencia y notas','b) Compras, pagos y auditoría','c) Planificación, organización, dirección, ejecución y control','d) Lectura, escritura y cálculo'],a:2,k:'mc-cinco-procesos',tema:'herramientas',norma:'Reglamento de Gestión, art. 26',estudia:'Guía (Aprende): Las herramientas del centro'},
  {q:'¿Qué documento es el marco de referencia para formular el POA de cada año?',o:['a) El registro de asistencia','b) El libro de actas','c) El calendario cívico','d) El Plan Estratégico Institucional (PEI)'],a:3,k:'mc-pei-marco',tema:'planes',norma:'Reglamento de Financiamiento, art. 6',estudia:'Guía (Aprende): La planificación estratégica'},
  {q:'¿Cuál de estos grupos forma parte de la Comunidad Educativa, según el Reglamento General?',o:['a) Los ex alumnos','b) Los proveedores','c) Los diputados','d) Los turistas'],a:0,k:'mc-comunidad-forman',tema:'pec',norma:'Reglamento General, art. 147',estudia:'Guía (Aprende): Quién elabora el PEC'},
  {q:'El Reglamento de Gestión pone la capacitación en el marco de un sistema. ¿Cuál?',o:['a) El Tribunal Superior de Cuentas','b) El SINAFOD','c) El Instituto de Acceso a la Información Pública','d) El Consejo Nacional Anticorrupción'],a:1,k:'mc-sinafod',tema:'gestion',norma:'Reglamento de Gestión, art. 25',estudia:'Guía (Aprende): El centro educativo y los procesos de gestión'}
];
const evalCPBank=[
  {q:'Los instrumentos de gestión del centro guardan ___ entre ellos.',a:'coherencia',acc:['coherencia','la coherencia'],k:'cp-coherencia',tema:'herramientas',norma:'Reglamento General, art. 97',estudia:'Guía (Aprende): Los ocho instrumentos de gestión'},
  {q:'El PEC debe contemplar el procedimiento para desarrollar el período de ___ de quienes no lograron las competencias y los estándares del ciclo anterior.',a:'reforzamiento',acc:['reforzamiento','refuerzo','el reforzamiento'],k:'cp-reforzamiento',tema:'pec',norma:'Reglamento General, art. 49',estudia:'Guía (Aprende): Lo que otras normas mandan llevar al PEC'},
  {q:'Entre los instrumentos de gestión del centro está el Cuadro de distribución de horas y de ___.',a:'secciones',acc:['secciones','sección','seccion'],k:'cp-cuadro-secciones',tema:'herramientas',norma:'Reglamento General, art. 97',estudia:'Guía (Aprende): Los ocho instrumentos de gestión'},
  {q:'La lista de instrumentos de gestión del Reglamento General no escribe «POA»: dice «Plan Anual de ___».',a:'Trabajo',acc:['trabajo'],k:'cp-plan-anual-trabajo',tema:'herramientas',norma:'Reglamento General, art. 97',estudia:'Guía (Aprende): Cada norma lo nombra a su manera'},
  {q:'Según el Reglamento de Centros, al Plan Educativo de Centro no basta con escribirlo: hay que darle ___ mientras se lleva a la práctica.',a:'seguimiento',acc:['seguimiento','el seguimiento'],k:'cp-seguimiento',tema:'pec',norma:'Reglamento de Centros, art. 65',estudia:'Guía (Aprende): Quién elabora el PEC'},
  {q:'En el proceso comunitario de la gestión, la Comunidad Educativa se constituye como ___ de la calidad de la educación.',a:'veedora',acc:['veedora','veedor','la veedora'],k:'cp-veedora',tema:'gestion',norma:'Reglamento de Gestión, art. 23',estudia:'Guía (Aprende): El centro educativo y los procesos de gestión'},
  {q:'El plan y presupuesto de la Secretaría de Educación se carga en un sistema de administración financiera cuya sigla es ___.',a:'SIAFI',acc:['siafi','el siafi'],k:'cp-siafi',tema:'planes',norma:'Reglamento de Financiamiento, art. 28',estudia:'Guía (Aprende): El POA y el plan de cada año'},
  {q:'La gestión por resultados busca generar cambios y resultados observables y ___.',a:'medibles',acc:['medibles','medible'],k:'cp-medibles',tema:'planes',norma:'Reglamento de Gestión, art. 9',estudia:'Guía (Aprende): La gestión por resultados y la rendición de cuentas'},
  {q:'La Dirección Docente mantiene actualizado el ___ y responde por los bienes del establecimiento.',a:'inventario',acc:['inventario','el inventario'],k:'cp-inventario',tema:'gestion',norma:'Reglamento de Centros, art. 65',estudia:'Guía (Aprende): Las funciones de la Dirección Docente'},
  {q:'Los estímulos pensados para los centros cuyo PEC se valora como excelente se canalizan a la atención de poblaciones en condiciones de ___.',a:'pobreza',acc:['pobreza','la pobreza'],k:'cp-pobreza',tema:'pec',norma:'Reglamento General, art. 98',estudia:'Guía (Aprende): Qué es el PEC y qué debe especificar'}
];
const evalPRBank=[
  {term:'PEC',def:'Especifica los principios y fines del establecimiento',k:'pr-pec-principios',tema:'pec',norma:'Reglamento General, art. 98',estudia:'Guía (Aprende): Qué es el PEC y qué debe especificar'},
  {term:'PER',def:'Proyecto educativo que se elabora para una red',k:'pr-per',tema:'herramientas',norma:'Reglamento de Centros, art. 61; Reglamento de Gestión, art. 39',estudia:'Guía (Aprende): Lo que otras normas mandan llevar al PEC'},
  {term:'UPEG',def:'Responde por el diseño del Sistema de Monitoreo y Evaluación',k:'pr-upeg',tema:'planes',norma:'Reglamento de Gestión, art. 14',estudia:'Guía (Aprende): La gestión por resultados y la rendición de cuentas'},
  {term:'CED',def:'Estructura de apoyo del director en la planificación',k:'pr-ced-apoyo',tema:'planes',norma:'Reglamento de Financiamiento, art. 25',estudia:'Guía (Aprende): La planificación estratégica'},
  {term:'Eficaz',def:'Característica de la gestión: la medida en que se alcanzan las metas y los objetivos planificados',k:'pr-eficaz',tema:'gestion',norma:'Reglamento de Gestión, art. 4',estudia:'Guía (Aprende): El centro educativo y los procesos de gestión'},
  {term:'Simplificada',def:'Característica de la gestión: reducir, agilizar y dar transparencia',k:'pr-simplificada',tema:'gestion',norma:'Reglamento de Gestión, art. 4',estudia:'Guía (Aprende): El centro educativo y los procesos de gestión'},
  {term:'SINASE',def:'En su marco se regulan la supervisión y el acompañamiento docente',k:'pr-sinase',tema:'gestion',norma:'Reglamento de Gestión, art. 25',estudia:'Guía (Aprende): El centro educativo y los procesos de gestión'},
  {term:'Flexible',def:'Característica de la gestión: diversidad de medios, apoyos y tiempos',k:'pr-flexible',tema:'gestion',norma:'Reglamento de Gestión, art. 4',estudia:'Guía (Aprende): El centro educativo y los procesos de gestión'},
  {term:'Presupuesto de Autogestión',def:'Fondos adquiridos por gestiones propias ante organismos públicos o privados',k:'pr-autogestion',tema:'planes',norma:'Reglamento de Financiamiento, art. 6',estudia:'Guía (Aprende): La planificación estratégica'},
  {term:'Gobierno Escolar',def:'Se organiza por cada nivel y ciclo que se atienda',k:'pr-gobierno-escolar',tema:'gestion',norma:'Reglamento de Centros, art. 75',estudia:'Guía (Aprende): Las funciones de la Dirección Docente'}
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
const evalTFBankNuevo=[
  {q:'El Reglamento de Gestión detalla, una por una, las partes que debe llevar el PCC.',a:false,k:'tf-pcc-solo-nombre',fuente:'Guía (Aprende): Las herramientas del centro',tema:'herramientas',norma:'Reglamento de Gestión, arts. 3 y 26'},
  {q:'El artículo de las funciones de la Dirección Docente no usa la palabra «Proyecto»: dice «Plan Educativo de Centro».',a:true,k:'tf-plan-no-proyecto',fuente:'Guía (Aprende): Cada norma lo nombra a su manera',tema:'herramientas',norma:'Reglamento de Centros, art. 65'},
  {q:'El PEC responde únicamente a lo que necesita el personal del centro.',a:false,k:'tf-a-quien-responde',fuente:'Guía (Aprende): Qué es el PEC y qué debe especificar',tema:'pec',norma:'Reglamento General, art. 98'},
  {q:'Cuando se aprueban horarios diferenciados para la población que el centro atiende, esas acciones deben reflejarse en el PEC.',a:true,k:'tf-acciones-reflejadas',fuente:'Guía (Aprende): Lo que otras normas mandan llevar al PEC',tema:'pec',norma:'Reglamento General, art. 54'},
  {q:'Al determinar el presupuesto anual de infraestructura no cuenta lo que cada centro dejó plasmado en su PEC.',a:false,k:'tf-infraestructura',fuente:'Guía (Aprende): Lo que otras normas mandan llevar al PEC',tema:'pec',norma:'Reglamento de Financiamiento, art. 16'},
  {q:'Para elaborar el Plan Operativo y Presupuesto Anual se aplican, entre otros, un instructivo y una matriz de planificación.',a:true,k:'tf-instructivo-matriz',fuente:'Guía (Aprende): El POA y el plan de cada año',tema:'planes',norma:'Reglamento de Financiamiento, art. 28'},
  {q:'En el cuadro de responsables de la planificación, quien responde por el centro educativo es el Director Departamental.',a:false,k:'tf-responsable-centro',fuente:'Guía (Aprende): La planificación estratégica',tema:'planes',norma:'Reglamento de Financiamiento, art. 25'},
  {q:'El proceso de gestión del Sistema Nacional de Educación se inicia en la Secretaría y finaliza en el centro educativo.',a:false,k:'tf-donde-inicia',fuente:'Guía (Aprende): El centro educativo y los procesos de gestión',tema:'gestion',norma:'Reglamento General, art. 100'},
  {q:'La Dirección Docente participa en la evaluación del desempeño docente.',a:true,k:'tf-desempeno',fuente:'Guía (Aprende): Las funciones de la Dirección Docente',tema:'gestion',norma:'Reglamento de Centros, art. 65'},
  {q:'Organizar las jornadas laborales del centro y asignar a los docentes que las atienden le corresponde a la Dirección Docente.',a:true,k:'tf-jornadas',fuente:'Guía (Aprende): Las funciones de la Dirección Docente',tema:'gestion',norma:'Reglamento de Centros, art. 65'}
];
const evalMCBankNuevo=[
  {q:'¿Cuántos instrumentos de gestión del centro enumera el Reglamento General?',o:['a) Tres','b) Cinco','c) Ocho','d) Doce'],a:2,k:'mc-ocho-instrumentos',fuente:'Guía (Aprende): Los ocho instrumentos de gestión',tema:'herramientas',norma:'Reglamento General, art. 97'},
  {q:'El Reglamento de Gestión habla de «proyectos específicos» como herramienta de planificación. ¿En cuál pone el énfasis?',o:['a) En el PCC','b) En el huerto escolar','c) En la banda marcial','d) En el kiosco'],a:0,k:'mc-enfasis-pcc',fuente:'Guía (Aprende): Las herramientas del centro',tema:'herramientas',norma:'Reglamento de Gestión, art. 3'},
  {q:'¿Con qué fin manda el Reglamento General que cada establecimiento elabore y ponga en práctica su PEC?',o:['a) Para conseguir más plazas','b) Para lograr la formación integral del educando','c) Para llenar un requisito de archivo','d) Para competir con otros centros'],a:1,k:'mc-fin-del-pec',fuente:'Guía (Aprende): Qué es el PEC y qué debe especificar',tema:'pec',norma:'Reglamento General, art. 98'},
  {q:'¿En qué participa la Comunidad Educativa respecto del PEC?',o:['a) Solo en firmarlo cuando ya está hecho','b) En nada: es asunto de quien dirige','c) Solo en pagarlo','d) En su formulación y en su ejecución'],a:3,k:'mc-comunidad-participa',fuente:'Guía (Aprende): Quién elabora el PEC',tema:'pec',norma:'Reglamento General, art. 145'},
  {q:'En el cuadro de herramientas de gestión del Reglamento de Financiamiento, ¿cuál corresponde al centro educativo?',o:['a) La Guía para la Elaboración del PEC','b) El manual de formulación presupuestaria','c) La Ley de Municipalidades','d) El Código Civil'],a:0,k:'mc-guia-del-pec',fuente:'Guía (Aprende): La planificación estratégica',tema:'pec',norma:'Reglamento de Financiamiento, art. 27'},
  {q:'Para usar con eficiencia los recursos, ¿qué tres cosas hay que hacer con el PEC, según el Reglamento General?',o:['a) Copiarlo, archivarlo y olvidarlo','b) Elaborarlo, ejecutarlo y evaluarlo','c) Imprimirlo, firmarlo y sellarlo','d) Leerlo, resumirlo y exponerlo'],a:1,k:'mc-elaborar-ejecutar-evaluar',fuente:'Guía (Aprende): Lo que otras normas mandan llevar al PEC',tema:'pec',norma:'Reglamento General, art. 114'},
  {q:'¿Qué instancia de la Secretaría consolida los planes y presupuestos que se generan desde los centros educativos?',o:['a) Cada docente, por su cuenta','b) El consejo de maestros','c) El nivel central','d) La alcaldía'],a:2,k:'mc-quien-consolida',fuente:'Guía (Aprende): La planificación estratégica',tema:'planes',norma:'Reglamento de Gestión, art. 11'},
  {q:'¿Hacia dónde se orientan las decisiones que se toman en el centro educativo, según el Reglamento de Gestión?',o:['a) A gastar todo lo asignado','b) A cumplir con las visitas','c) A quedar bien con las autoridades','d) A mejorar el aprendizaje'],a:3,k:'mc-decisiones-aprendizaje',fuente:'Guía (Aprende): Las herramientas del centro',tema:'herramientas',norma:'Reglamento de Gestión, art. 39'},
  {q:'¿Qué relación debe mantener la dirección de un centro con la cabeza de la Secretaría, en Tegucigalpa?',o:['a) Ninguna: el centro es autónomo','b) Técnico-normativa y técnico-pedagógica','c) Solo de pago de salarios','d) Solo por medio de la prensa'],a:1,k:'mc-relacion-nivel-central',fuente:'Guía (Aprende): Las funciones de la Dirección Docente',tema:'gestion',norma:'Reglamento de Gestión, art. 6'},
  {q:'La dirección de un centro responde por los recursos financieros con que se compran bienes y servicios. ¿Con el apoyo de quién?',o:['a) De nadie: lo hace sola','b) De la banca privada','c) De las instancias de participación comunitaria','d) De los proveedores'],a:2,k:'mc-apoyo-recursos',fuente:'Guía (Aprende): Las funciones de la Dirección Docente',tema:'gestion',norma:'Reglamento de Gestión, art. 35'}
];
const evalCPBankNuevo=[
  {q:'El Reglamento de Gestión se propone desarrollar herramientas de planificación estratégicas, operativas y ___.',a:'tecnológicas',acc:['tecnológicas','tecnologicas','tecnológica','tecnologica'],k:'cp-tecnologicas',fuente:'Guía (Aprende): Las herramientas del centro',tema:'herramientas',norma:'Reglamento de Gestión, art. 3'},
  {q:'Además del PEC, el POA y el PCC, el Reglamento de Gestión nombra entre las herramientas del centro su Reglamento ___.',a:'Interno',acc:['interno','interno del centro'],k:'cp-reglamento-interno',fuente:'Guía (Aprende): Las herramientas del centro',tema:'herramientas',norma:'Reglamento de Gestión, art. 26'},
  {q:'El PEC especifica los recursos docentes y ___ disponibles y necesarios.',a:'didácticos',acc:['didácticos','didacticos','didáctico','didactico'],k:'cp-didacticos',fuente:'Guía (Aprende): Qué es el PEC y qué debe especificar',tema:'pec',norma:'Reglamento General, art. 98'},
  {q:'El PEC especifica el reglamento para docentes y ___.',a:'estudiantes',acc:['estudiantes','estudiante','los estudiantes'],k:'cp-estudiantes',fuente:'Guía (Aprende): Qué es el PEC y qué debe especificar',tema:'pec',norma:'Reglamento General, art. 98'},
  {q:'El POA incluye la ___ de los recursos requeridos.',a:'estimación',acc:['estimación','estimacion','la estimación'],k:'cp-estimacion',fuente:'Guía (Aprende): El POA y el plan de cada año',tema:'planes',norma:'Reglamento de Financiamiento, art. 6'},
  {q:'En el distrito o municipio, las estructuras de apoyo de la planificación son los CODDE y el ___.',a:'COMDE',acc:['comde','el comde'],k:'cp-comde',fuente:'Guía (Aprende): La planificación estratégica',tema:'planes',norma:'Reglamento de Financiamiento, art. 25'},
  {q:'Para el Reglamento de Financiamiento, los resultados son cambios que se pueden observar en los educandos y en su ___ inmediato.',a:'entorno',acc:['entorno','el entorno'],k:'cp-entorno',fuente:'Guía (Aprende): La gestión por resultados y la rendición de cuentas',tema:'planes',norma:'Reglamento de Financiamiento, art. 6'},
  {q:'La función fundamental del centro educativo empieza por el logro de aprendizajes ___.',a:'relevantes',acc:['relevantes','relevante'],k:'cp-relevantes',fuente:'Guía (Aprende): El centro educativo y los procesos de gestión',tema:'gestion',norma:'Reglamento General, art. 93'},
  {q:'La Dirección Docente procura la proyección ___ de la institución hacia la comunidad.',a:'social',acc:['social'],k:'cp-proyeccion-social',fuente:'Guía (Aprende): Las funciones de la Dirección Docente',tema:'gestion',norma:'Reglamento de Centros, art. 65'},
  {q:'La gestión educativa debe estar libre de ___ políticas partidarias y gremiales.',a:'injerencias',acc:['injerencias','injerencia','las injerencias'],k:'cp-injerencias',fuente:'Guía (Aprende): El centro educativo y los procesos de gestión',tema:'gestion',norma:'Reglamento de Gestión, art. 4'}
];
const evalPRBankNuevo=[
  {term:'DCNB',def:'El Reglamento de Gestión lo nombra entre las herramientas que se aplican en el centro, junto a los estándares',k:'pr-dcnb',fuente:'Guía (Aprende): Las herramientas del centro',tema:'herramientas',norma:'Reglamento de Gestión, art. 39'},
  {term:'Institucional',def:'Con esa palabra, y no «de Centro», llama un artículo al proyecto educativo que el docente lleva a la práctica',k:'pr-proyecto-institucional',fuente:'Guía (Aprende): Cada norma lo nombra a su manera',tema:'herramientas',norma:'Reglamento General, art. 140'},
  {term:'Eficiente',def:'Característica de la gestión: relación entre lo esperado y lo logrado, con uso óptimo de los recursos',k:'pr-eficiente',fuente:'Guía (Aprende): El centro educativo y los procesos de gestión',tema:'gestion',norma:'Reglamento de Gestión, art. 4'},
  {term:'Participativa',def:'Característica de la gestión: la sociedad se involucra desde el diagnóstico hasta la evaluación',k:'pr-participativa',fuente:'Guía (Aprende): El centro educativo y los procesos de gestión',tema:'gestion',norma:'Reglamento de Gestión, art. 4'},
  {term:'Sociedad de Padres y Madres de Familia',def:'El Reglamento de Gestión dice que en los centros «se podrá» organizar',k:'pr-sociedad-padres',fuente:'Guía (Aprende): El centro educativo y los procesos de gestión',tema:'gestion',norma:'Reglamento de Gestión, art. 15'},
  {term:'IAIP',def:'Instancia externa para la transparencia, junto al TSC y al CNA',k:'pr-iaip',fuente:'Guía (Aprende): La gestión por resultados y la rendición de cuentas',tema:'gestion',norma:'Reglamento de Gestión, art. 19'},
  {term:'Asociación de Padres de Familia',def:'El Reglamento de Centros manda organizarla en cada centro',k:'pr-asociacion-padres',fuente:'Guía (Aprende): Quién elabora el PEC',tema:'gestion',norma:'Reglamento de Centros, art. 72'},
  {term:'Presupuesto Plurianual',def:'Instrumento de política estratégica de gastos del Estado para el mediano plazo',k:'pr-plurianual',fuente:'Guía (Aprende): La planificación estratégica',tema:'planes',norma:'Reglamento de Financiamiento, art. 6'},
  {term:'Modelo unificado',def:'Lo define la Secretaría para planificar por resultados, con manuales de procedimientos',k:'pr-modelo-unificado',fuente:'Guía (Aprende): La planificación estratégica',tema:'planes',norma:'Reglamento de Gestión, art. 12'},
  {term:'Pertinente',def:'Característica de la gestión: se apropia de la idiosincrasia y de los avances científicos',k:'pr-pertinente',fuente:'Guía (Aprende): El centro educativo y los procesos de gestión',tema:'gestion',norma:'Reglamento de Gestión, art. 4'}
];

// ===================== PRUEBA DE PENSAMIENTO CRÍTICO =====================
// Los casos son proyectos de centro que se hicieron mal por lo mismo:
// sin la comunidad, sin mirar a sus educandos o sin volver a ellos
// después. Todas las situaciones son inventadas. La pauta del caso es
// la misma para los tres casos del banco: por eso tienen la misma
// forma (un centro, una dirección que se salta lo que manda la norma
// y una comunidad que queda fuera).
const critTextos={
  caso:'Caso de análisis: un PEC que no se hizo como manda la norma',
  decision:'Toma de decisiones: ¿qué hace usted?',
  decisionPregunta:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno, qué artículo lo respalda y qué haría primero.',
  decisionPreguntaHoja:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno y qué artículo lo respalda.',
  comparacionPregunta:'1. ¿Qué dice la norma de cada caso? 2. ¿En qué se parecen? 3. ¿En qué detalle está la diferencia?'
};
const critCaseBank=[
  {k:'ca-pec-a-solas',txt:'Un director nuevo encuentra que su centro no tiene PEC. Para cumplir con una visita, lo redacta él solo en dos noches, sin reunir a nadie. El documento habla de un centro de ciudad con laboratorio, pero el suyo es rural y no tiene luz. Los padres de familia se enteran de que «ya hay PEC» por un rótulo en la puerta.'},
  {k:'ca-pec-copiado',txt:'Una directora recibe por mensaje el PEC de un centro de otra región y le cambia el nombre. El documento no dice nada de los educandos que cada año faltan durante la corta de café, ni de qué se hará con quienes terminan el ciclo sin lograr las competencias. El consejo del centro nunca lo vio.'},
  {k:'ca-pec-engavetado',txt:'En un centro se elaboró el PEC con los padres y los docentes hace cuatro años. Desde entonces está en una gaveta: el plan de cada año se copia del anterior, nadie vuelve a mirarlo y nunca se revisó si se cumplía. Cuando llega una docente nueva, nadie sabe explicarle qué propone.'}
];
const critCaseQuestions=[
  '1. ¿Qué mandatos de la norma sobre el PEC se dejaron de cumplir?',
  '2. ¿Qué dice la norma sobre lo que se hizo? Cite el artículo.',
  '3. ¿A quién perjudica y por qué?',
  '4. ¿Qué haría usted si llegara a dirigir ese centro? Proponga tres acciones, en orden.',
];
const critCaseGuides=[
  'Se dejó de lado lo que la norma manda para el PEC: que se elabore con la participación de la Comunidad Educativa, que responda a las necesidades de sus educandos y de su comunidad local, y que se ponga en práctica, se le dé seguimiento y se evalúe.',
  'El PEC se elabora y se pone en práctica, responde a necesidades propias y es concreto, factible y evaluable (Reglamento General, art. 98); la Dirección Docente lo elabora con la Comunidad Educativa y le da seguimiento (Reglamento de Centros, art. 65); y la comunidad participa en su formulación y en su ejecución (Reglamento General, art. 145).',
  'A los educandos, porque el centro planifica sin mirar sus necesidades; y a la comunidad educativa, que quedó fuera de un proyecto en el que la norma le da parte.',
  'Respuesta abierta: por ejemplo, convocar a la Comunidad Educativa y a sus consejos, revisar el PEC contra los cinco aspectos que debe especificar (Reglamento General, art. 98) y contra lo que mandan otros artículos (Reglamento General, arts. 49 y 54), y fijar cómo se le dará seguimiento y cómo se evaluará.',
];
const critErrorBank=[
  {k:'er-cinco-y-aprueba',txt:'"El Reglamento General enumera cinco instrumentos de gestión del centro. Y el plan y presupuesto del centro lo aprueba el propio director".',g1:'la lista trae OCHO instrumentos de gestión (Reglamento General, art. 97).',g2:'lo revisa y aprueba la dirección DISTRITAL o MUNICIPAL que corresponda (Reglamento de Financiamiento, art. 28).'},
  {k:'er-optativo-y-extenso',txt:'"El PEC es optativo: lo hace el centro que quiere. Y basta con que sea extenso y elegante".',g1:'es OBLIGATORIO: cada establecimiento debe elaborarlo y ponerlo en práctica (Reglamento General, art. 98).',g2:'la norma pide que sea concreto, FACTIBLE y EVALUABLE (Reglamento General, art. 98).'},
  {k:'er-termina-y-descuentan',txt:'"La dirección elabora el plan educativo del centro y ahí termina su función. Y lo que el centro gana por su cuenta se le descuenta de lo que le asigna el Estado".',g1:'además de elaborarlo, le da SEGUIMIENTO a su ejecución (Reglamento de Centros, art. 65).',g2:'los ingresos propios son INDEPENDIENTES del monto que se le asigna (Reglamento General, art. 111).'}
];
const critDecisionBank=[
  'Usted llega en febrero a dirigir un centro sin PEC. La visita de supervisión es en tres semanas. Puede redactarlo usted solo para tenerlo a tiempo, puede copiar el de un centro vecino, o puede convocar a padres, docentes y educandos y presentar en la visita el avance real.',
  'El PEC de su centro se elaboró con los padres y los docentes, pero propone más de lo que el centro puede hacer con lo que tiene. Puede dejarlo así porque «se ve ambicioso», puede recortarlo usted solo, o puede revisarlo con los consejos hasta que se pueda cumplir y comprobar.',
  'La caseta de su centro deja dinero cada mes. El comité de padres quiere usarlo en una celebración; varios docentes, en reparar los pupitres, que es una necesidad escrita en el PEC. Usted puede dejar que decida la mayoría, puede decidir usted solo, o puede llevar la decisión a lo que dice la norma e informar de lo gastado.',
];
const critDecisionGuide='No hay una sola respuesta correcta. Se valora que quien responde diga qué gana y qué arriesga con cada camino y que cite la norma que lo respalda (por ejemplo: el Plan Educativo de Centro se elabora con la participación de la Comunidad Educativa, Reglamento de Centros, art. 65; el PEC responde a las necesidades de sus educandos y de su comunidad local y es concreto, factible y evaluable, Reglamento General, art. 98; los ingresos propios se destinan preferentemente a lo considerado en el PEC y se informa sobre su ejecución, Reglamento General, art. 111; y cada instancia rinde cuentas, Reglamento de Gestión, arts. 21 y 22).';
const critCompareBank=[
  {k:'co-direccion-docente',a:'«La directora reúne a padres, docentes y educandos para escribir el documento que orientará al centro, y después revisa cada trimestre cómo va».',b:'«Un docente toma lo que ese documento dice, lo aplica en su aula y propone mejoras en el consejo de maestros».',ga:'es función de quien dirige: elaborar ese plan con la comunidad y darle seguimiento (art. 65 del reglamento de centros educativos).',gb:'es lo que le toca a cada docente: llevar el proyecto a la práctica y aportar ideas (art. 140 del reglamento de la ley).',gr:'Se parecen en que los dos trabajan sobre el mismo proyecto del centro. La diferencia está en el papel: la dirección lo elabora con la comunidad y le da seguimiento; el docente lo lleva a la práctica.'},
  {k:'co-pec-poa',a:'«Un documento del centro dice cuáles son sus principios y fines, con qué recursos cuenta y cuál es su estrategia pedagógica».',b:'«Un documento dice, para un solo ejercicio fiscal, qué objetivos, actividades y metas hay, y estima los recursos que se requieren».',ga:'es el proyecto educativo del centro: esos son aspectos que debe especificar (art. 98 del reglamento de la ley).',gb:'es el plan operativo anual, como lo define el art. 6 del reglamento de financiamiento.',gr:'Se parecen en que los dos son herramientas de planificación. La diferencia está en lo que cada uno contiene: el primero, los principios, los recursos, la estrategia y el sistema de gestión del centro; el segundo, lo que se hará en un ejercicio fiscal y la estimación de los recursos.'},
  {k:'co-debera-podra',a:'«En un centro se organiza el consejo escolar de desarrollo».',b:'«En el mismo centro, los padres deciden organizar además una sociedad de padres y madres de familia».',ga:'es obligatorio: la norma dice que en cada centro se deberá organizar (art. 15 del reglamento de gestión).',gb:'es optativo: la norma dice que se podrá organizar (art. 15 del reglamento de gestión).',gr:'Se parecen en que las dos son formas de participación de la comunidad en el centro. La diferencia está en el verbo de la norma: «se deberá» para el consejo y «se podrá» para la sociedad.'}
];
const critCauseBank=[
  {k:'cau-no-logra-ciclo',cause:'Un educando termina el ciclo sin lograr las competencias y los estándares establecidos.',guide:'No continúa al ciclo que sigue y recibe un período de reforzamiento con atención personalizada.'},
  {k:'cau-horario-aprobado',cause:'Para un centro de zona cafetalera se aprueba un horario diferenciado.',guide:'Esa acción debe quedar reflejada en su proyecto educativo.'},
  {k:'cau-pec-excelente',cause:'El proyecto educativo de un centro es valorado como excelente.',guide:'La norma prevé estímulos, que se canalizan a poblaciones en condiciones de pobreza.'},
  {k:'cau-plan-secretaria',cause:'La Secretaría de Educación termina su plan y presupuesto.',guide:'Se carga en el sistema de administración financiera y Finanzas lo somete al Congreso.'},
  {k:'cau-necesidad-aulas',cause:'Un centro deja plasmado en su proyecto educativo que hay que reparar dos aulas.',guide:'Eso se toma en cuenta al determinar el presupuesto anual de infraestructura.'},
  {k:'cau-sin-coherencia',cause:'El reglamento interno de un centro contradice lo que propone su proyecto educativo.',guide:'Los instrumentos dejan de guardar coherencia entre ellos, que es lo que se pide.'}
];
const critEffectBank=[
  {k:'ef-plan-devuelto',effect:'A un director le devolvieron el plan del año de su centro con observaciones.',guide:'Lo revisó la oficina distrital o municipal, que es la que lo aprueba.'},
  {k:'ef-padres-conocen',effect:'Las familias de un centro pueden explicar qué propone su proyecto educativo.',guide:'Participaron en su formulación por medio de sus representantes.'},
  {k:'ef-mismo-procedimiento',effect:'En un centro, todos los docentes atienden igual a quienes no alcanzaron lo esperado al cerrar el ciclo.',guide:'El procedimiento de reforzamiento quedó escrito en el proyecto educativo.'},
  {k:'ef-pupitres',effect:'Con lo que dejó la venta de comida se repararon los pupitres, y todos supieron cuánto se gastó.',guide:'Los ingresos propios se destinaron a lo considerado en el proyecto educativo y se informó.'},
  {k:'ef-informe',effect:'Al cerrar el año, la comunidad de un centro recibió un informe de lo logrado.',guide:'La dirección rindió cuentas de lo sucedido en su ámbito.'},
  {k:'ef-idea-docente',effect:'Una docente propuso un cambio al proyecto del centro y su idea se discutió.',guide:'Aportó por medio del consejo de maestros, como la norma prevé.'},
  {k:'ef-dos-gobiernos',effect:'En un centro que atiende dos niveles hay dos gobiernos escolares.',guide:'Se organiza uno por cada nivel y ciclo que el centro atiende.'}
];

// ===================== TEMAS =====================
// Los cuatro temas de la misión. Con ellos reparte sus preguntas el
// diagnóstico y dice el panel de «qué falta» de qué tema es cada fallo.
// `seccion` es la tarjeta de la guía donde se estudia.
const temasDirectiva=[
  {id:'herramientas',nombre:'Las herramientas de planificación del centro',emoji:'🧰',seccion:'Guía (Aprende): Las herramientas del centro',normas:'Reglamento de Gestión, arts. 3, 26 y 39; Reglamento General, art. 97'},
  {id:'pec',nombre:'El PEC: qué especifica y quién lo elabora',emoji:'📘',seccion:'Guía (Aprende): Qué es el PEC y qué debe especificar',normas:'Reglamento General, arts. 49, 54, 98, 111 y 145; Reglamento de Centros, art. 65'},
  {id:'planes',nombre:'El POA y la planificación estratégica',emoji:'📅',seccion:'Guía (Aprende): El POA y el plan de cada año',normas:'Reglamento de Financiamiento, arts. 6 y 25 a 28; Reglamento de Gestión, arts. 9 a 14'},
  {id:'gestion',nombre:'La gestión del centro y la Dirección Docente',emoji:'🧑‍💼',seccion:'Guía (Aprende): Las funciones de la Dirección Docente',normas:'Reglamento de Centros, arts. 65, 72 y 75; Reglamento de Gestión, arts. 4, 15, 22, 23 y 35'}
];

// ===================== DIAGNÓSTICO DE ENTRADA =====================
// Cuarenta preguntas mixtas, diez por tema: verdadero o falso (`vf`),
// selección (`sel`) y completar (`comp`). No son las del examen: aquí
// se pregunta el dato de frente, para saber qué se trae antes de
// estudiar. Cada una dice su `tema` y su `norma`; con eso el diagnóstico
// le dice a quien estudia qué le falta y dónde está.
const diagnosticoBanco=[
  // ── Tema 1 · Las herramientas de planificación del centro ──
  {k:'dg-h-01',tema:'herramientas',tipo:'sel',q:'¿Qué quiere decir la sigla PEC?',o:['Plan Estratégico Comunal','Proyecto Educativo de Centro','Programa de Evaluación Continua','Presupuesto Escolar Consolidado'],a:1,norma:'Reglamento de Gestión, art. 26'},
  {k:'dg-h-02',tema:'herramientas',tipo:'sel',q:'¿Qué quiere decir la sigla POA?',o:['Plan Operativo Anual','Proyecto de Orientación Académica','Programa Oficial de Aula','Plan de Organización Administrativa'],a:0,norma:'Reglamento de Gestión, art. 26'},
  {k:'dg-h-03',tema:'herramientas',tipo:'comp',q:'La sigla PCC quiere decir Proyecto ___ de Centro.',a:'Curricular',acc:['curricular'],norma:'Reglamento de Gestión, art. 26'},
  {k:'dg-h-04',tema:'herramientas',tipo:'vf',q:'El centro educativo es la primera y principal instancia de gestión del Sistema Nacional de Educación.',a:true,norma:'Reglamento de Gestión, art. 26'},
  {k:'dg-h-05',tema:'herramientas',tipo:'sel',q:'El Reglamento General trae una lista de instrumentos de gestión del centro. ¿Cuántos son?',o:['Tres','Cinco','Ocho','Diez'],a:2,norma:'Reglamento General, art. 97'},
  {k:'dg-h-06',tema:'herramientas',tipo:'vf',q:'La lista de instrumentos de gestión del Reglamento General usa la sigla POA.',a:false,norma:'Reglamento General, art. 97'},
  {k:'dg-h-07',tema:'herramientas',tipo:'comp',q:'Los instrumentos de gestión guardan ___ entre ellos.',a:'coherencia',acc:['coherencia','la coherencia'],norma:'Reglamento General, art. 97'},
  {k:'dg-h-08',tema:'herramientas',tipo:'sel',q:'¿Cuál de estas NO está entre las herramientas de gestión que el Reglamento de Gestión nombra para el centro?',o:['El PEC','El POA','El PCC','El Plan Estratégico Institucional'],a:3,norma:'Reglamento de Gestión, art. 26'},
  {k:'dg-h-09',tema:'herramientas',tipo:'vf',q:'Los reglamentos explican, parte por parte, qué debe llevar el PCC.',a:false,norma:'Reglamento de Gestión, art. 3'},
  {k:'dg-h-10',tema:'herramientas',tipo:'sel',q:'¿Con qué palabras nombra el Reglamento de Centros lo que elabora la Dirección Docente?',o:['Proyecto Educativo de Centro','Plan Educativo de Centro','Plan Operativo Anual','Proyecto Curricular de Centro'],a:1,norma:'Reglamento de Centros, art. 65'},
  // ── Tema 2 · El PEC ──
  {k:'dg-p-01',tema:'pec',tipo:'vf',q:'Cada establecimiento educativo debe elaborar y poner en práctica un PEC.',a:true,norma:'Reglamento General, art. 98'},
  {k:'dg-p-02',tema:'pec',tipo:'comp',q:'Entre los aspectos que el PEC debe especificar está la estrategia ___.',a:'pedagógica',acc:['pedagógica','pedagogica'],norma:'Reglamento General, art. 98'},
  {k:'dg-p-03',tema:'pec',tipo:'comp',q:'El PEC es concreto, factible y ___.',a:'evaluable',acc:['evaluable'],norma:'Reglamento General, art. 98'},
  {k:'dg-p-04',tema:'pec',tipo:'sel',q:'¿A qué responde el PEC?',o:['A lo que pida el director','A la costumbre','A las metas de otro centro','A situaciones y necesidades de los educandos, la comunidad local, la región y el país'],a:3,norma:'Reglamento General, art. 98'},
  {k:'dg-p-05',tema:'pec',tipo:'vf',q:'El artículo que dice qué especifica el PEC nombra un análisis FODA.',a:false,norma:'Reglamento General, art. 98'},
  {k:'dg-p-06',tema:'pec',tipo:'comp',q:'El PEC debe contemplar el procedimiento para desarrollar el período de ___.',a:'reforzamiento',acc:['reforzamiento','refuerzo','el reforzamiento'],norma:'Reglamento General, art. 49'},
  {k:'dg-p-07',tema:'pec',tipo:'sel',q:'¿Quién elabora el Plan Educativo de Centro?',o:['La Dirección Departamental','El personal en función de Dirección Docente, con la participación de la Comunidad Educativa','Una comisión del Congreso','Cada docente por separado'],a:1,norma:'Reglamento de Centros, art. 65'},
  {k:'dg-p-08',tema:'pec',tipo:'vf',q:'La Comunidad Educativa participa en la formulación y en la ejecución del PEC.',a:true,norma:'Reglamento General, art. 145'},
  {k:'dg-p-09',tema:'pec',tipo:'sel',q:'¿A qué se destinan preferentemente los ingresos propios de un centro oficial?',o:['A gastos personales','A lo que se decida cada mes','A proyectos de inversión o actividades de desarrollo educativo consideradas en el PEC','A la Dirección Distrital'],a:2,norma:'Reglamento General, art. 111'},
  {k:'dg-p-10',tema:'pec',tipo:'vf',q:'Las necesidades de infraestructura plasmadas en el PEC se toman en cuenta al determinar el presupuesto anual de infraestructura.',a:true,norma:'Reglamento de Financiamiento, art. 16'},
  // ── Tema 3 · El POA y la planificación estratégica ──
  {k:'dg-l-01',tema:'planes',tipo:'sel',q:'Según el Reglamento de Financiamiento, el POA es la expresión de la planificación estratégica para…',o:['un período de Gobierno','un ejercicio fiscal','una década','un trimestre'],a:1,norma:'Reglamento de Financiamiento, art. 6'},
  {k:'dg-l-02',tema:'planes',tipo:'vf',q:'El Plan Estratégico Institucional es el marco de referencia para formular el POA.',a:true,norma:'Reglamento de Financiamiento, art. 6'},
  {k:'dg-l-03',tema:'planes',tipo:'sel',q:'¿Quién revisa y aprueba el plan y presupuesto del centro educativo?',o:['La Dirección Distrital o Municipal','El Congreso Nacional','La Secretaría de Finanzas','El Consejo de Maestros'],a:0,norma:'Reglamento de Financiamiento, art. 28'},
  {k:'dg-l-04',tema:'planes',tipo:'sel',q:'¿Quién revisa y aprueba el plan y presupuesto de la Dirección Distrital o Municipal?',o:['El centro educativo','La Secretaría de Finanzas','La Dirección Departamental de Educación','El Tribunal Superior de Cuentas'],a:2,norma:'Reglamento de Financiamiento, art. 28'},
  {k:'dg-l-05',tema:'planes',tipo:'comp',q:'El plan y presupuesto de la Secretaría se carga en el sistema cuya sigla es ___.',a:'SIAFI',acc:['siafi','el siafi'],norma:'Reglamento de Financiamiento, art. 28'},
  {k:'dg-l-06',tema:'planes',tipo:'vf',q:'La planificación operativa anual se fundamenta en la planificación y presupuestación del centro educativo, a partir del PEC.',a:true,norma:'Reglamento de Financiamiento, art. 28'},
  {k:'dg-l-07',tema:'planes',tipo:'sel',q:'En el nivel de planificación del centro educativo, ¿quién es el responsable?',o:['El Director Departamental','El Secretario de Estado','El Director Distrital','El Director del Centro Educativo'],a:3,norma:'Reglamento de Financiamiento, art. 25'},
  {k:'dg-l-08',tema:'planes',tipo:'comp',q:'La gestión por resultados busca cambios y resultados observables y ___.',a:'medibles',acc:['medibles','medible'],norma:'Reglamento de Gestión, art. 9'},
  {k:'dg-l-09',tema:'planes',tipo:'sel',q:'¿Qué unidad responde por el Sistema de Monitoreo y Evaluación de la Gestión por Resultados?',o:['La UPEG','El CED','El COMDE','La SEFIN'],a:0,norma:'Reglamento de Gestión, art. 14'},
  {k:'dg-l-10',tema:'planes',tipo:'vf',q:'El Plan Estratégico Institucional se concibe para un solo ejercicio fiscal.',a:false,norma:'Reglamento de Financiamiento, art. 6'},
  // ── Tema 4 · La gestión del centro y la Dirección Docente ──
  {k:'dg-g-01',tema:'gestion',tipo:'sel',q:'¿Cuántas características de la gestión educativa enumera el Reglamento de Gestión?',o:['Cuatro','Seis','Ocho','Doce'],a:2,norma:'Reglamento de Gestión, art. 4'},
  {k:'dg-g-02',tema:'gestion',tipo:'sel',q:'¿Cuál de estos es uno de los cuatro procesos de la gestión educativa?',o:['El deportivo','El comunitario','El turístico','El electoral'],a:1,norma:'Reglamento de Gestión, art. 23'},
  {k:'dg-g-03',tema:'gestion',tipo:'comp',q:'En el proceso comunitario, la Comunidad Educativa se constituye como ___ de la calidad de la educación.',a:'veedora',acc:['veedora','veedor','la veedora'],norma:'Reglamento de Gestión, art. 23'},
  {k:'dg-g-04',tema:'gestion',tipo:'vf',q:'El proceso de gestión del Sistema Nacional de Educación se inicia en el centro educativo.',a:true,norma:'Reglamento General, art. 100'},
  {k:'dg-g-05',tema:'gestion',tipo:'vf',q:'Aprobar el plan y presupuesto del propio centro es función de la Dirección Docente.',a:false,norma:'Reglamento de Financiamiento, art. 28'},
  {k:'dg-g-06',tema:'gestion',tipo:'sel',q:'¿Qué consejo se deberá organizar en cada centro educativo?',o:['El Consejo Escolar de Desarrollo','El Consejo Nacional de Educación','El Consejo de Ministros','El Consejo Regional'],a:0,norma:'Reglamento de Gestión, art. 15'},
  {k:'dg-g-07',tema:'gestion',tipo:'vf',q:'La Secretaría solo rinde cuentas al Congreso Nacional.',a:false,norma:'Reglamento de Gestión, art. 22'},
  {k:'dg-g-08',tema:'gestion',tipo:'sel',q:'¿Con qué apoyo responden las direcciones de los centros por los recursos financieros para comprar bienes y servicios?',o:['Con el de la banca','Con el de las instancias de participación comunitaria','Con el de los proveedores','Con ninguno'],a:1,norma:'Reglamento de Gestión, art. 35'},
  {k:'dg-g-09',tema:'gestion',tipo:'comp',q:'Quien dirige un centro responde por sus bienes y mantiene actualizado el ___.',a:'inventario',acc:['inventario','el inventario'],norma:'Reglamento de Centros, art. 65'},
  {k:'dg-g-10',tema:'gestion',tipo:'vf',q:'La gestión «eficaz» es la que reduce y agiliza los procesos.',a:false,norma:'Reglamento de Gestión, art. 4'}
];

// ===================== LABORATORIO · ARME EL PEC DE UN CENTRO =====================
// Caso guiado: quien estudia asume la dirección de un centro inventado
// que no tiene PEC y lo va armando, decisión por decisión, solo con lo
// que la norma nombra. Cada opción lleva su razón, y cada caso el
// artículo que lo resuelve. Solo una opción lleva `ok:true`.
const laboratorioDirector={
  titulo:'Arme el PEC de un centro',
  intro:'Usted acaba de asumir la dirección del Centro Las Lomas, un centro inventado que no tiene PEC. Lea cada caso, decida qué haría usted y compare su decisión con lo que manda la norma.',
  casos:[
    {k:'lab-quien',tema:'pec',titulo:'1. La carpeta vacía',
     situacion:'En la gaveta de la dirección hay una carpeta que dice «PEC» y está vacía. El subdirector le ofrece hacerlo él solo el fin de semana, «para salir del paso».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Acepto: lo importante es tener el documento.',ok:false,porque:'La norma no pide un documento hecho por una sola persona: pide que se elabore con la participación de la Comunidad Educativa.'},
       {t:'Convoco a la Comunidad Educativa y lo elaboramos con su participación.',ok:true,porque:'Elaborar el Plan Educativo de Centro con la participación de la Comunidad Educativa es función de la Dirección Docente, y la comunidad participa en su formulación por medio de sus representantes.'},
       {t:'Espero a que la Dirección Departamental me lo envíe hecho.',ok:false,porque:'Ningún artículo dice que el PEC llegue hecho de fuera: cada establecimiento debe elaborar el suyo.'}
     ],norma:'Reglamento de Centros, art. 65; Reglamento General, arts. 98 y 145'},
    {k:'lab-copia',tema:'pec',titulo:'2. El PEC del centro vecino',
     situacion:'Un colega le pasa en una memoria el PEC de un centro de la ciudad, «que ya está aprobado», y le sugiere cambiarle el nombre.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'No lo copio: parto de las situaciones y necesidades de mis educandos y de mi comunidad.',ok:true,porque:'El PEC responde a situaciones y necesidades de los educandos, de la comunidad local, de la región y del país. El de otro centro responde a otra comunidad.'},
       {t:'Lo copio y le cambio el nombre del centro.',ok:false,porque:'Un PEC copiado no responde a las necesidades de sus educandos ni de su comunidad local, que es lo que el artículo pide.'},
       {t:'Lo copio, pero solo la parte de la estrategia pedagógica.',ok:false,porque:'La estrategia pedagógica es uno de los aspectos que el PEC de su centro debe especificar: no se toma prestada de otra población.'}
     ],norma:'Reglamento General, art. 98'},
    {k:'lab-aspectos',tema:'pec',titulo:'3. El índice',
     situacion:'En la primera reunión, una docente pregunta: «¿Y qué tiene que llevar el PEC? Yo he oído que FODA, misión y visión».',
     pregunta:'¿Qué le responde usted?',
     opciones:[
       {t:'Que lleva FODA, misión y visión, porque así lo manda el Reglamento General.',ok:false,porque:'El artículo que dice qué especifica el PEC no nombra FODA, misión ni visión. No se le puede atribuir lo que no dice.'},
       {t:'Que cada quien ponga lo que le parezca.',ok:false,porque:'La norma sí nombra cinco aspectos que el PEC debe especificar: no queda al gusto de cada quien.'},
       {t:'Le leo los cinco aspectos que nombra la norma y le digo que lo demás lo buscaremos en la guía oficial del PEC.',ok:true,porque:'La norma nombra, «entre otros aspectos», los principios y fines, los recursos docentes y didácticos, la estrategia pedagógica, el reglamento para docentes y estudiantes y el sistema de gestión. Lo demás estaría en la guía, que la norma nombra y no trae.'}
     ],norma:'Reglamento General, art. 98; Reglamento de Financiamiento, art. 27'},
    {k:'lab-reforzamiento',tema:'pec',titulo:'4. Seis que no lograron el ciclo',
     situacion:'Al terminar el ciclo, seis educandos no lograron las competencias. Una docente propone «pasarlos y ya».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Los paso al siguiente ciclo para no tener problemas.',ok:false,porque:'Ningún educando puede continuar al siguiente ciclo si no ha logrado las competencias y los estándares del anterior.'},
       {t:'Organizo su período de reforzamiento y dejo escrito el procedimiento en el PEC.',ok:true,porque:'Quien está en esa situación tiene un período de reforzamiento con atención personalizada, y el PEC debe contemplar el procedimiento para desarrollarlo.'},
       {t:'Dejo que cada docente lo resuelva como pueda, sin escribir nada.',ok:false,porque:'El procedimiento no queda a la improvisación: la norma manda que el PEC lo contemple.'}
     ],norma:'Reglamento General, art. 49'},
    {k:'lab-horario',tema:'pec',titulo:'5. El horario de la corta',
     situacion:'Las Lomas está en zona cafetalera. Para la época de corta se aprobó un horario diferenciado. Un padre pregunta dónde está escrito eso.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo reflejo en el PEC del centro.',ok:true,porque:'Las acciones que se aprueben según el medio y la población atendida, como los horarios diferenciados, deben reflejarse en el PEC.'},
       {t:'Basta con avisarlo de palabra en la reunión.',ok:false,porque:'La norma manda que quede reflejado en el PEC, no solo que se avise.'},
       {t:'Lo anoto solo en mi agenda personal.',ok:false,porque:'Una agenda personal no es instrumento de gestión del centro. La acción aprobada debe reflejarse en el PEC.'}
     ],norma:'Reglamento General, art. 54'},
    {k:'lab-ingresos',tema:'pec',titulo:'6. El dinero de la caseta',
     situacion:'La caseta del centro deja ingresos. Un grupo propone usarlos en la fiesta de fin de año; otro, en lo que diga el PEC.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Los uso en lo que decida la mayoría ese día.',ok:false,porque:'La norma les pone un destino preferente: no quedan a la decisión del momento.'},
       {t:'Los guardo sin informar a nadie, porque no vienen del presupuesto.',ok:false,porque:'Son independientes del presupuesto asignado, pero se informa regularmente sobre su ejecución.'},
       {t:'Los destino, de preferencia, a lo considerado en el PEC, e informo.',ok:true,porque:'Los ingresos propios de los centros oficiales se destinan preferentemente a proyectos de inversión específicos o a actividades de desarrollo educativo consideradas en su PEC, y se informa regularmente sobre su ejecución.'}
     ],norma:'Reglamento General, art. 111'},
    {k:'lab-techo',tema:'pec',titulo:'7. El techo de dos aulas',
     situacion:'El techo de dos aulas está por caerse. Un padre dice: «Eso no va en el PEC; eso es otra cosa».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Dejo plasmada esa necesidad en el PEC.',ok:true,porque:'El presupuesto anual de infraestructura se determina tomando en cuenta las necesidades plasmadas en el PEC de cada centro.'},
       {t:'No la escribo: el PEC es solo para lo pedagógico.',ok:false,porque:'La norma habla de necesidades de infraestructura plasmadas en el PEC.'},
       {t:'Espero a que alguien la note en una visita.',ok:false,porque:'La vía que la norma nombra es el PEC del centro, no la casualidad de una visita.'}
     ],norma:'Reglamento de Financiamiento, art. 16'},
    {k:'lab-coherencia',tema:'herramientas',titulo:'8. Papeles que se contradicen',
     situacion:'Al revisar los papeles, usted nota que el Reglamento Interno prohíbe lo que el PEC propone, y que el Plan Anual de Trabajo no menciona nada del PEC.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Los dejo así: cada documento es independiente.',ok:false,porque:'La norma dice lo contrario: los instrumentos de gestión guardan coherencia entre ellos.'},
       {t:'Reviso los instrumentos con los consejos hasta que guarden coherencia entre ellos.',ok:true,porque:'Los instrumentos de gestión guardan coherencia entre ellos y se formulan, ejecutan y evalúan con la participación de los consejos, según el caso.'},
       {t:'Elimino el Reglamento Interno para que no estorbe.',ok:false,porque:'El Reglamento Interno es uno de los ocho instrumentos de gestión del centro: no se elimina, se pone de acuerdo con los demás.'}
     ],norma:'Reglamento General, art. 97'},
    {k:'lab-aprueba',tema:'planes',titulo:'9. ¿A dónde va el plan del año?',
     situacion:'Con el PEC como base, usted terminó el plan y presupuesto del centro para el año que viene. La secretaria pregunta a dónde se envía.',
     pregunta:'¿Qué le responde usted?',
     opciones:[
       {t:'Directo a la Secretaría de Educación.',ok:false,porque:'La Secretaría revisa y aprueba el de la Dirección Departamental, no el de cada centro.'},
       {t:'A nadie: lo aprueba el propio centro.',ok:false,porque:'La norma pone un orden jerárquico de aprobación, y el primer escalón está fuera del centro.'},
       {t:'A la Dirección Distrital o Municipal que corresponde, que lo revisa y aprueba.',ok:true,porque:'El plan y presupuesto del centro educativo lo revisa y aprueba la Dirección Distrital o Municipal que corresponda.'}
     ],norma:'Reglamento de Financiamiento, art. 28'},
    {k:'lab-gaveta',tema:'pec',titulo:'10. Tres meses después',
     situacion:'El PEC de Las Lomas quedó terminado, con la participación de la comunidad. Pasan tres meses y nadie lo ha vuelto a abrir.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Nada: ya se cumplió con elaborarlo.',ok:false,porque:'La norma no pide solo elaborarlo: pide ponerlo en práctica y evaluarlo.'},
       {t:'Le doy seguimiento a su ejecución y preparo cómo se va a evaluar.',ok:true,porque:'La Dirección Docente le da seguimiento a la ejecución del Plan Educativo de Centro. El PEC se elabora, se ejecuta y se evalúa, y por eso debe ser evaluable.'},
       {t:'Lo vuelvo a ver cuando lo pidan en una supervisión.',ok:false,porque:'El seguimiento a su ejecución es función de la Dirección Docente, no de quien llegue de visita.'}
     ],norma:'Reglamento de Centros, art. 65; Reglamento General, arts. 98 y 114'},
    {k:'lab-cuentas',tema:'gestion',titulo:'11. El informe que pide el consejo',
     situacion:'Al final del año, el Consejo Escolar de Desarrollo le pide un informe de lo que se hizo con los recursos.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Rindo cuentas: es responsabilidad de cada instancia en su ámbito.',ok:true,porque:'Cada instancia responde por la rendición de cuentas de lo que sucede en su ámbito, y la Secretaría, en todas sus instancias, rinde cuentas a la comunidad educativa y a la Nación.'},
       {t:'Les digo que eso solo se informa a la Dirección Departamental.',ok:false,porque:'La rendición de cuentas es también ante la comunidad educativa.'},
       {t:'Les pido que confíen y no entrego nada.',ok:false,porque:'La norma no deja la rendición de cuentas a la confianza: la hace obligación.'}
     ],norma:'Reglamento de Gestión, arts. 21 y 22'}
  ]
};
