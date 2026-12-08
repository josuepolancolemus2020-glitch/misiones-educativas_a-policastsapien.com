/* ============================================================
   M.E.T.A.S · Misión «D03 · El Estatuto del Docente visto desde la
   dirección» · CONTENIDO
   ------------------------------------------------------------
   Aquí solo hay datos: lo que la misión dice, pregunta y guarda. Ni
   una función. Quien pinta las pantallas, lleva el XP y arma el examen
   es el motor compartido (js/motor-mision.js). El laboratorio, el
   diagnóstico y el panel de «qué falta para el 100 %» los pinta
   js/d03-estatuto-propio.js con los datos de aquí.

   Para corregir un dato de esta misión se toca ESTE archivo y nada más.

   ► PARA QUIÉN ES. Para el docente que se prepara para el Concurso de
     Directiva Docente. Es una Misión del maestro: se abre desde la
     Zona Docente (js/tools/formacion-docente.js, área «directiva») y
     lleva el candado de js/solo-docente.js. No está en el catálogo del
     alumno (js/data/misiones.js) ni en ninguna ruta: lo vigila
     `_dev/verifica-directiva-d03.js`. Se habla de usted. NO es el tema
     «Estatuto del Docente: sus derechos» (misiones/docente-estatuto-
     derechos/), que vive en otra área y no se toca.

   ► DE DÓNDE SALE CADA COSA. De DOS fuentes, guardadas en `_dev/leyes/`:
     · «la Ley»: el Estatuto del Docente Hondureño, Decreto No 136-97
       (`estatuto-docente-decreto-136-97.pdf`, 36 páginas);
     · «el Reglamento»: el Reglamento General del Estatuto del Docente
       Hondureño, Acuerdo Ejecutivo No. 0760-SE-99
       (`reglamento-estatuto-docente-acuerdo-0760-se-99.pdf`, 45 páginas).
     Cada dato de aquí se miró en la imagen de la página (pdftoppm), no
     solo en la capa de texto. Cada pregunta lleva en `norma` el texto,
     el artículo y la página del PDF («Ley, art. 27, pág. 13»,
     «Reglamento, art. 141, pág. 28»). La página es la hoja del PDF que
     guarda la plataforma, no la de La Gaceta. La sonda comprueba que
     cada página citada sea la de ese artículo.

   ► LAS PALABRAS DE LOS DOS TEXTOS, COMO ESTÁN IMPRESAS. No se corrigen:
     · Ley, art. 7, numeral 5: «Estar escrito en el Escalafón de la
       carrera docente». Dice «escrito», no «inscrito».
     · Reglamento, art. 63: la Directiva Docente del centro va numerada
       «4. Director, 5. Sub-Director, 6. Secretario», siguiendo la lista
       del art. 62. No se renumera.
     · Reglamento, art. 23, numeral 2: «Suspender las valores antes del
       tiempo reglamentario sin causa justificada». Dice «valores».
     · Ley, art. 29: «antes de (1) año desde un movimiento anterior, más
       que en el caso de obtener el concurso o aplicársele como medida
       diciplinaria». Falta «un» y «diciplinaria» va sin la segunda s.
     · Reglamento, art. 134: «1. Leyes; 2. Graves; 3. Muy graves». El
       art. 135 dice «Son faltas leves».
     · Reglamento, art. 138: se copia entero, con su sintaxis.
     · Reglamento: imprime DOS veces «ARTÍCULO 141». El primero repite
       las tres amonestaciones de las faltas leves. El segundo trae la
       suspensión sin salario de treinta y un días a un año y el traslado
       a un puesto de menor jerarquía, y ahí se corta: no trae un tercer
       numeral. La tercera sanción está en la Ley, art. 38. No se fusionan
       los dos 141 ni se le pone al Reglamento lo que no imprime.

   ► LA LEY Y EL REGLAMENTO NO SE IGUALAN.
     · Permuta temporal. Ley, art. 27: de uno a cuatro años; «Después de
       este término se convertirán en definitivas». Reglamento, art. 106:
       mínimo un año, prorrogables hasta un máximo de 4; al concluir, los
       permutados están obligados a reintegrarse, y si no lo hacen la
       permuta se considera definitiva. Se enseñan las dos.
     · Quién sanciona. Ley, art. 39: la leve, «la autoridad inmediata
       superior»; la grave y la muy grave, «la administración
       departamental o central de recursos humanos». Reglamento, arts. 142
       y 143: la leve, «su jefe inmediato superior»; la grave, «el
       Director Distrital»; la muy grave, «el Director Departamental o
       través de la Sub-Gerencia de Recursos Humanos Docentes».

   ► EL DIRECTOR DEL CENTRO. En los artículos de permisos y de sanciones
     que estudia esta misión, ninguno escribe «el director del centro»:
     dicen «autoridad inmediata superior», «jefe inmediato superior»,
     «Director Distrital» o «Director Departamental». Esas palabras no se
     cambian. Los casos del laboratorio aplican una regla a una situación
     de un centro y cada uno cita el artículo que lo resuelve. Los únicos
     lugares de estas páginas que nombran al director de un centro son
     la Ley, art. 70 (Juntas Distritales de Evaluación), y el Reglamento,
     arts. 63, 223 y 224.

   ► TODOS los casos y situaciones son inventados para esta misión. El
     «Centro de Educación Básica Cerro Azul» del laboratorio no existe.
     No hay ningún dato de una persona ni de un centro real.

   ► PARA EL QUE EDITE: `_dev/genera-campeonisimo.js` y
     `_dev/genera-materia.js` leen este archivo como texto y buscan
     los bancos por su declaración. Por eso en estos comentarios no se
     escribe una declaración de ejemplo.
   ============================================================ */

// ===================== TEXTOS PROPIOS DE LA MISIÓN =====================
const TEXTOS={
  titulo:'El Estatuto del Docente visto desde la dirección',
  emoji:'⚖️',
  materia:'Directiva Docente',
  confeti:['#6d28d9','#a78bfa','#b45309','#f59e0b','#fde68a'],
  impresion:{acento:'#6d28d9',fondo:'#f3eeff'},
  rutaEtiqueta:'Secuencia',
  widgetIdentifica:{paso:'Situación',fin:'🎉 ¡Todas las situaciones resueltas!'},
  tareaIdentifica:['Copie cada situación en su cuaderno. Escriba al lado qué regla la resuelve: si es de la Ley o del Reglamento, su artículo y su página.','<strong>Ejemplo:</strong> Dos docentes del mismo departamento quieren permutar. → <span style="color:var(--jade);font-weight:700;">La permuta la autoriza el Director Departamental de Educación (Reglamento, art. 107, págs. 21 y 22) y requiere la emisión del acuerdo respectivo (Reglamento, art. 114, pág. 22)</span>'],
  tareaClasifica:{instruccion:'Copie la siguiente tabla en su cuaderno y complétela con cada situación.',columnas:['Situación','¿Qué dice el texto?','Artículo y página','¿Quién decide, según el texto?','¿Qué queda escrito?']},
  diploma:['Todavía falta: vuelva a la sección Aprende y repita el diagnóstico.','Va por buen camino. Repase quién decide cada cosa según el texto.','Ya domina lo principal. Ahora vaya por los artículos que faltan.','Muy bien. Repase lo que falló hasta que no falle nada.','¡Domina el Estatuto visto desde la dirección! Siga con la próxima misión.']
};

// ===================== IDENTIDAD Y GUARDADO =====================
const SAVE_KEY='directiva_d03_estatuto_v1';
const MXP=200;
// Quince secciones con estrella: las catorce de antes y «Afianza lo
// aprendido», que la gana al terminar sus actividades. `MXP` no sube:
// ya era un tope por debajo de lo que la misión reparte, y subirlo le
// bajaría la constancia a quien ya había llegado.
const TOTAL_SECTIONS=15;

// ===================== LOGROS =====================
const ACHIEVEMENTS={
  primer_quiz:{icon:'📝',label:'Primer quiz del Estatuto superado'},
  flash_master:{icon:'🃏',label:'Todas las tarjetas de la Ley y del Reglamento exploradas'},
  clasif_pro:{icon:'🗂️',label:'Distingue lo que dice la Ley de lo que dice el Reglamento'},
  id_master:{icon:'🔍',label:'Buen ojo para la palabra exacta'},
  reto_hero:{icon:'🏆',label:'Reto de las licencias superado'},
  nivel3:{icon:'📋',label:'¡Domina los permisos! Nivel 3'},
  nivel5:{icon:'⚖️',label:'¡Domina el régimen disciplinario! Nivel 6'},
  widgets_master:{icon:'🧩',label:'Quién decide, cuántos días y qué falta es: dominado'}
};

// ===================== NIVELES =====================
const lvls=[{t:0,n:'Aspirante 🌱'},{t:25,n:'Conoce el ingreso 🚪'},{t:55,n:'Otorga permisos con la tabla 📋'},{t:90,n:'Distingue los movimientos 🔄'},{t:130,n:'Evalúa con las dos partes 📊'},{t:165,n:'Aplica el debido proceso ⚖️'},{t:190,n:'Listo para dirigir 🏛️'}];

// ===================== TARJETAS =====================
// Cada tarjeta dice si es la Ley o el Reglamento, el artículo y la página del PDF.
const fcData=[
  {w:'Ingreso a la carrera docente',a:'🚪 <strong>Cinco requisitos:</strong> ser hondureño por nacimiento; estar en el goce de los derechos civiles; acreditar la identidad y los requisitos para ocupar el puesto; estar afiliado a un colegio magisterial y solvente; y «Estar escrito en el Escalafón de la carrera docente». <em>Ley, art. 7, págs. 3 y 4.</em>'},
  {w:'«Estar escrito en el Escalafón»',a:'✍️ <strong>Así está impreso el numeral 5:</strong> dice «escrito», no «inscrito». Si se lo preguntan al pie de la letra, la palabra del impreso es «escrito». <em>Ley, art. 7, numeral 5, pág. 4.</em>'},
  {w:'Docentes de otra nacionalidad',a:'🌎 <strong>Pueden ingresar a la carrera docente siempre que en su país de origen exista reciprocidad</strong> con los docentes hondureños. Vale para los centroamericanos y para los de otra nacionalidad. <em>Ley, art. 8, pág. 4.</em>'},
  {w:'Las cinco funciones',a:'🧮 <strong>Docente en servicio estricto; Directiva-Docente; Técnica-Docente; Directiva Departamental; y Directiva Central.</strong> Para ellas se hacen el reclutamiento, la selección y el nombramiento de docentes del servicio oficial. <em>Ley, art. 16, pág. 11.</em>'},
  {w:'Concurso general',a:'🏁 <strong>Se efectúa cada año.</strong> De él sale una lista en la que la propiedad se establece exclusivamente por orden descendente de los puntajes. Tiene validez por un período no mayor de un (1) año. <em>Ley, arts. 18 y 19, pág. 11.</em>'},
  {w:'Seis meses consecutivos',a:'🪑 <strong>Quien ingresó legalmente a un puesto y lo ocupó seis (6) meses consecutivos como mínimo</strong> tiene derecho a ocupar en propiedad un puesto de igual nivel, sin cumplir nuevamente los requisitos de selección. <em>Ley, art. 20, pág. 12.</em>'},
  {w:'Directiva Docente del centro',a:'🏫 <strong>«4. Director, 5. Sub-Director, 6. Secretario».</strong> La numeración sigue la del artículo 62. En los centros del nivel primario de primera clase puede asignarse un Secretario de entre el personal docente, según la disponibilidad del centro y la presupuestaria. <em>Reglamento, art. 63, págs. 16 y 17.</em>'},
  {w:'Artículo 11 de la Ley',a:'🚫 <strong>Diez numerales con lo que se prohíbe a las autoridades</strong> de las instituciones educativas oficiales, semioficiales y privadas. Entre ellos: imponer al docente sanciones o penas que no estén tipificadas en la ley, e inducirlo a irregularidades en exámenes, calificaciones y libros de registro. <em>Ley, art. 11, págs. 6 y 7.</em>'},
  {w:'Artículo 23 del Reglamento',a:'🚫 <strong>Diecisiete prohibiciones más para las autoridades,</strong> «además de las contenidas en el artículo 11 de la Ley». Entre ellas: girar órdenes arbitrarias y autocráticas, conceder permisos por un tiempo mayor a lo estipulado y amonestar públicamente al personal bajo su responsabilidad. <em>Reglamento, art. 23, págs. 9 y 10.</em>'},
  {w:'Permisos especiales',a:'🗓️ <strong>Con goce de sueldo, desde uno (1) hasta un total de treinta (30) días en el curso del año,</strong> por una o más de las causas que enumera la Ley: enfermedad y asistencia a parientes, muerte de familiares, matrimonio, calamidad, eventos profesionales y gremiales, y trámites. <em>Ley, art. 13, numeral 8, pág. 9.</em>'},
  {w:'Tabla de permisos',a:'📋 <strong>Enfermedad del docente:</strong> hasta tres (3) días hábiles. <strong>Asistir al cónyuge o a los parientes:</strong> hasta seis (6) días calendarios prorrogables. <strong>Muerte de cónyuge, padres, hijos o hermanos:</strong> nueve (9) días calendario, más tres (3) si el sepelio es fuera del domicilio. <strong>Otros parientes:</strong> tres (3) días calendario. <strong>Matrimonio:</strong> seis (6) días hábiles en primeras nupcias y tres (3) en ulteriores. <strong>Trámites en el municipio del domicilio:</strong> dos (2) días hábiles. <em>Reglamento, art. 48, págs. 14 y 15.</em>'},
  {w:'Autoridad inmediata superior',a:'👤 <strong>Es quien califica cada caso y otorga el permiso correspondiente,</strong> tomando las medidas necesarias para asegurar la atención del educando. El artículo no escribe «el director del centro»: escribe «la autoridad inmediata superior». <em>Reglamento, art. 48, pág. 15.</em>'},
  {w:'Permuta, según la Ley',a:'🔄 <strong>Intercambio voluntario de empleos de igual nivel.</strong> Las temporales se autorizan por períodos desde uno (1) a cuatro (4) años. «Después de este término se convertirán en definitivas.» <em>Ley, art. 27, pág. 13.</em>'},
  {w:'Permuta, según el Reglamento',a:'🔁 <strong>Las temporales duran un mínimo de un año, prorrogables hasta un máximo de 4 años.</strong> Al concluir, los permutados están obligados a reintegrarse a sus puestos anteriores; de no hacerlo, la permuta se considera definitiva. No dice lo mismo que la Ley. <em>Reglamento, art. 106, pág. 21.</em>'},
  {w:'Traslado',a:'🚚 <strong>Movimiento de un docente a otro empleo de igual o menor nivel,</strong> por una de seis causas. El disciplinario se efectúa por disposición de autoridad y a un puesto inferior. El de reajuste de personal, a otro puesto de igual nivel y condiciones, de común acuerdo con el docente. <em>Ley, art. 28, pág. 13.</em>'},
  {w:'Un año entre movimientos',a:'⏱️ <strong>Una misma persona no puede ser objeto de movimiento laboral antes de un año desde un movimiento anterior,</strong> más que en el caso de obtener el concurso o aplicársele como medida disciplinaria. El impreso dice «antes de (1) año» y «diciplinaria». <em>Ley, art. 29, págs. 13 y 14.</em>'},
  {w:'Las dos partes de la evaluación',a:'📊 <strong>Institucional, 50 %:</strong> a cargo del titular de la institución educativa o dependencia donde presta sus servicios el docente. <strong>Participativa, 50 %:</strong> corresponde a las juntas de evaluación y a las comisiones de evaluación. La suma es la calificación final. <em>Reglamento, arts. 116 a 118, pág. 23.</em>'},
  {w:'Sanciones en la Ley',a:'⚖️ <strong>Leves:</strong> amonestación oral privada, escrita, y escrita con asiento en el expediente profesional. <strong>Graves:</strong> multa del 5 % al 10 % del sueldo mensual y suspensión sin salario de 8 a 30 días. <strong>Muy graves:</strong> suspensión sin salario de 31 días a un año, traslado a un puesto de menor jerarquía y destitución. <em>Ley, arts. 36 a 38, pág. 16.</em>'},
  {w:'Los dos artículos 141',a:'⚠️ <strong>El Reglamento imprime dos veces «ARTÍCULO 141».</strong> El primero da a las faltas muy graves las tres amonestaciones. El segundo trae la suspensión sin salario de treinta y un días a un año y el traslado a un puesto de menor jerarquía, y se corta ahí. La tercera sanción de las muy graves está en la Ley, art. 38, y el Reglamento no la imprime. <em>Reglamento, art. 141, pág. 28; Ley, art. 38, pág. 16.</em>'},
  {w:'Quién aplica la sanción',a:'👥 <strong>Ley:</strong> la leve, la autoridad inmediata superior; la grave y la muy grave, la administración departamental o central de recursos humanos. <strong>Reglamento:</strong> la leve, su jefe inmediato superior; la grave, el Director Distrital; la muy grave, el Director Departamental o través de la Sub-Gerencia de Recursos Humanos Docentes. <em>Ley, art. 39, pág. 16; Reglamento, arts. 142 y 143, pág. 28.</em>'},
  {w:'Audiencia de descargos',a:'🛡️ <strong>Se celebra ante la autoridad respectiva, con el docente y dos testigos nominados,</strong> uno por la dependencia administrativa y otro por el docente. Se verifica dentro de los siete (7) días hábiles siguientes a la notificación. <em>Reglamento, art. 147, pág. 28.</em>'},
  {w:'Prescripción',a:'⏳ <strong>Las faltas y sanciones prescriben en noventa (90) días</strong> a partir del conocimiento por la autoridad competente, excepto cuando tengan anexa responsabilidad civil, penal o especial. <em>Ley, art. 41, pág. 17.</em> El Reglamento da otro plazo: para la autoridad nominadora, treinta (30) días hábiles desde que tuvo conocimiento de la infracción. <em>Reglamento, art. 159, pág. 30.</em>'}
];

// ===================== QUIZ =====================
const qzData=[
  {q:'¿Cómo está impreso el numeral 5 del artículo 7 de la Ley? (Ley, art. 7, pág. 4)',o:['a) Estar inscrito en el Escalafón de la carrera docente','b) Estar escrito en el Escalafón de la carrera docente','c) Estar registrado en el Escalafón del magisterio','d) Estar anotado en el Escalafón de la carrera docente'],c:1},
  {q:'¿Con qué condición puede ingresar a la carrera docente un docente de otra nacionalidad? (Ley, art. 8, pág. 4)',o:['a) Que tenga diez años de vivir en el país','b) Que lo pida un colegio magisterial','c) Que en su país de origen exista reciprocidad con los docentes hondureños','d) Que renuncie a su nacionalidad'],c:2},
  {q:'¿Cada cuánto se efectúan los concursos generales? (Ley, art. 18, pág. 11)',o:['a) Cada año','b) Cada dos años','c) Cada cuatro años','d) Cuando lo decide cada centro'],c:0},
  {q:'¿Quiénes constituyen la Directiva Docente en un centro educativo? (Reglamento, art. 63, págs. 16 y 17)',o:['a) Director, Director Distrital y Secretario','b) Director, Coordinadores y Jefaturas','c) Director Departamental y Directores Distritales','d) Director, Sub-Director y Secretario'],c:3},
  {q:'En la tabla de permisos, ¿quién califica cada caso y otorga el permiso? (Reglamento, art. 48, pág. 15)',o:['a) La Junta de Selección','b) La autoridad inmediata superior','c) El Director Departamental','d) La sociedad de padres de familia'],c:1},
  {q:'Según la Ley, ¿qué pasa con la permuta temporal después del término de uno a cuatro años? (Ley, art. 27, pág. 13)',o:['a) Se anula','b) Se repite el concurso','c) Se convierte en definitiva','d) Pasa a ser un traslado'],c:2},
  {q:'¿Qué valor tiene la evaluación institucional del personal docente? (Reglamento, art. 116, pág. 23)',o:['a) 50 %','b) 30 %','c) 70 %','d) 100 %'],c:0},
  {q:'¿Quién impone las penas por faltas graves, según el Reglamento? (Reglamento, art. 143, pág. 28)',o:['a) El jefe inmediato superior','b) El Secretario del centro','c) La Junta Nacional de Evaluación','d) El Director Distrital'],c:3},
  {q:'¿En cuántos días prescriben las faltas y sanciones? (Ley, art. 41, pág. 17)',o:['a) Treinta días','b) Noventa días','c) Sesenta días','d) Un año'],c:1}
];

// ===================== CLASIFICA =====================
const classGroups=[
  {label:['Lo dicen estos textos','No lo dicen'],headA:'📜 Lo dice la Ley o el Reglamento',headB:'✗ Ninguno de los dos textos dice eso',colA:'sip',colB:'nop',
   words:[{w:'Para ingresar se requiere ser hondureño por nacimiento',t:'sip'},{w:'Para ingresar se requieren cinco años de experiencia',t:'nop'},{w:'El concurso general tiene validez por un período no mayor de un año',t:'sip'},{w:'El concurso general vale para siempre',t:'nop'},{w:'Se prohíbe amonestar públicamente al personal',t:'sip'},{w:'La amonestación debe hacerse frente a todo el personal',t:'nop'},{w:'Los permisos acumulados no pueden exceder de 30 días',t:'sip'},{w:'El permiso lo otorga «el director del centro», con esas palabras',t:'nop'},{w:'Todo traslado requiere la emisión del acuerdo respectivo',t:'sip'},{w:'El segundo artículo 141 del Reglamento imprime una tercera sanción',t:'nop'}]},
  {label:['Ley','Reglamento'],headA:'📘 Es de la Ley (Decreto 136-97)',headB:'📗 Es del Reglamento (Acuerdo 0760-SE-99)',colA:'ley',colB:'reg',
   words:[{w:'Después de uno a cuatro años, la permuta temporal se convierte en definitiva',t:'ley'},{w:'Al concluir la permuta temporal, obligación de reintegrarse',t:'reg'},{w:'La destitución es la tercera sanción de las faltas muy graves',t:'ley'},{w:'Dos artículos impresos con el número 141',t:'reg'},{w:'La falta grave la sanciona la administración departamental o central de recursos humanos',t:'ley'},{w:'Las penas por faltas graves las impone el Director Distrital',t:'reg'},{w:'Las faltas y sanciones prescriben en noventa (90) días',t:'ley'},{w:'Evaluación institucional 50 % y participativa 50 %',t:'reg'},{w:'Quien intencionalmente utilice la evaluación para perjudicar o favorecer será sancionado',t:'ley'},{w:'La tabla de días de cada permiso',t:'reg'}]},
  {label:['A las autoridades','A los docentes'],headA:'🏛️ Prohibido a las autoridades',headB:'👩‍🏫 Prohibido a los docentes',colA:'aut',colB:'doc',
   words:[{w:'Imponer al docente sanciones que no estén tipificadas en la ley',t:'aut'},{w:'Cobrar por servir clases privadas a sus propios alumnos',t:'doc'},{w:'Girar órdenes arbitrarias y autocráticas',t:'aut'},{w:'Usar la técnica de copias y dictado como exclusivo procedimiento de enseñanza',t:'doc'},{w:'Conceder permisos por un tiempo mayor a lo estipulado',t:'aut'},{w:'Impartir la clase en forma improvisada y de repetición memorista',t:'doc'},{w:'Amonestar públicamente al personal bajo su responsabilidad',t:'aut'},{w:'Llamar a los educandos con sobrenombres',t:'doc'},{w:'Emplear en puestos docentes a personas que no reúnan los requisitos',t:'aut'},{w:'Proporcionar al educando, previo al examen, parte o toda la prueba',t:'doc'}]},
  {label:['Falta leve','Falta grave'],headA:'🟡 Está en la lista de faltas leves',headB:'🟠 Está en la lista de faltas graves',colA:'lev',colB:'gra',
   words:[{w:'Ausentarse de su lugar de trabajo en horas hábiles sin el permiso correspondiente',t:'lev'},{w:'Negarse a concurrir a las sesiones y actos para los que fue debidamente convocado',t:'gra'},{w:'La falta de pulcritud en su persona',t:'lev'},{w:'Dictar disposiciones arbitrarias que perjudiquen el funcionamiento normal del plantel',t:'gra'},{w:'Presentarse con visible retraso al cumplimiento de sus obligaciones',t:'lev'},{w:'Ocupar a los alumnos para asuntos personales',t:'gra'},{w:'Entretenerse, en horas hábiles, en tertulias',t:'lev'},{w:'Tomarse atribuciones que no le corresponden',t:'gra'},{w:'La falta de cuidado en el inmueble, los materiales y equipos',t:'lev'},{w:'La reincidencia de una falta leve',t:'gra'}]}
];

// ===================== IDENTIFICA =====================
const idData=[
  {s:['Para','ingresar','se','requiere','estar','escrito','en','el','Escalafón.'],c:5,busca:'la palabra que el impreso pone donde uno esperaría «inscrito»'},
  {s:['El','concurso','general','se','efectúa','cada','año.'],c:6,busca:'la palabra que dice cada cuánto se hace'},
  {s:['La','permuta','es','un','intercambio','voluntario','de','empleos.'],c:5,busca:'la palabra que dice que nadie obliga a permutar'},
  {s:['El','traslado','disciplinario','se','hace','a','un','puesto','inferior.'],c:8,busca:'la palabra que dice a qué clase de puesto'},
  {s:['La','evaluación','institucional','está','a','cargo','del','titular.'],c:7,busca:'la palabra que dice quién la tiene a su cargo'},
  {s:['Se','prohíbe','amonestar','públicamente','al','personal.'],c:3,busca:'la palabra que dice cómo no se debe amonestar'},
  {s:['Según','la','Ley,','las','faltas','prescriben','en','noventa','días.'],c:7,busca:'la palabra que dice cuántos días'},
  {s:['La','audiencia','de','descargos','lleva','dos','testigos.'],c:5,busca:'la palabra que dice cuántos testigos'}
];

// ===================== COMPLETA =====================
const cmpData=[
  {s:'Para ingresar a la carrera docente se requiere ser hondureño por ___.',opts:['nacimiento','naturalización','residencia'],c:0},
  {s:'El concurso general tiene validez por un período no mayor de ___.',opts:['seis meses','un año','dos años'],c:1},
  {s:'La Directiva Docente de un centro la constituyen el Director, el Sub-Director y el ___.',opts:['Coordinador','Director Distrital','Secretario'],c:2},
  {s:'Los permisos especiales con goce de sueldo suman hasta un total de ___ días en el curso del año.',opts:['treinta','quince','sesenta'],c:0},
  {s:'La evaluación del personal tiene dos partes: la institucional y la ___.',opts:['departamental','participativa','sumativa'],c:1},
  {s:'Las penas por faltas graves, según el Reglamento, las impone el Director ___.',opts:['del centro','General','Distrital'],c:2},
  {s:'La audiencia de descargos se verifica dentro de los ___ días hábiles siguientes a la notificación.',opts:['siete','tres','quince'],c:0},
  {s:'Todo movimiento por ascenso, permuta, traslado o renuncia requiere la emisión del ___ respectivo.',opts:['oficio','acuerdo','dictamen'],c:1}
];

// ===================== WIDGETS =====================
const ordenaData=[
  {label:'Las cinco funciones, en el orden en que las escribe la Ley (Ley, art. 16, pág. 11)',steps:['Docente en servicio estricto','Directiva-Docente','Técnica-Docente','Directiva Departamental','Directiva Central']},
  {label:'Las sanciones, en el orden en que las escribe la Ley: primero las de faltas leves, después las de graves y al final las de muy graves (Ley, arts. 36 a 38, pág. 16)',steps:['Amonestación oral privada','Amonestación escrita','Amonestación escrita, con asiento en el expediente profesional','Multa del 5 % al 10 % sobre el sueldo mensual','Suspensión sin salario de 8 a 30 días','Suspensión sin salario de 31 días a un año','Traslado a un puesto de menor jerarquía','Destitución']},
  {label:'El orden estricto de prioridades del traslado que se solicita para otro departamento (Reglamento, art. 112, pág. 22)',steps:['Seguridad Personal','Enfermedad','Integración Familiar','Lugar de origen','Caso fortuito, fuerza mayor y calamidad doméstica']}
];
// «¿Quién lo hace, según el texto?»
const describeData=[
  {desc:'Califica cada caso y otorga el permiso correspondiente (Reglamento, art. 48, pág. 15).',ans:'Autoridad inmediata superior',opts:['Autoridad inmediata superior','Director Distrital','Director Departamental','Titular de la institución educativa o dependencia']},
  {desc:'Impone las penas por faltas graves (Reglamento, art. 143, pág. 28).',ans:'Director Distrital',opts:['Director Departamental','Director Distrital','Autoridad inmediata superior','Titular de la institución educativa o dependencia']},
  {desc:'Autoriza la permuta que solicitan docentes que laboran en un mismo departamento (Reglamento, art. 107, págs. 21 y 22).',ans:'Director Departamental',opts:['Titular de la institución educativa o dependencia','Autoridad inmediata superior','Director Departamental','Director Distrital']},
  {desc:'Tiene a su cargo la evaluación institucional del docente (Reglamento, art. 117, pág. 23).',ans:'Titular de la institución educativa o dependencia',opts:['Director Distrital','Director Departamental','Autoridad inmediata superior','Titular de la institución educativa o dependencia']},
  {desc:'Aplica las sanciones por falta leve (Ley, art. 39, pág. 16).',ans:'Autoridad inmediata superior',opts:['Director Departamental','Autoridad inmediata superior','Titular de la institución educativa o dependencia','Director Distrital']},
  {desc:'Impone las penas por faltas muy graves, o a través de la Sub-Gerencia de Recursos Humanos Docentes (Reglamento, art. 143, pág. 28).',ans:'Director Departamental',opts:['Director Departamental','Titular de la institución educativa o dependencia','Director Distrital','Autoridad inmediata superior']},
  {desc:'Aprueba el traslado que un docente solicita para otro departamento: es el del departamento donde solicita la ubicación (Reglamento, art. 112, pág. 22).',ans:'Director Departamental',opts:['Autoridad inmediata superior','Director Distrital','Titular de la institución educativa o dependencia','Director Departamental']},
  {desc:'Debe tomar las medidas para suplir la ausencia de la docente durante su hora de lactancia (Reglamento, art. 49, pág. 15).',ans:'Autoridad inmediata superior',opts:['Titular de la institución educativa o dependencia','Director Departamental','Autoridad inmediata superior','Director Distrital']}
];
// «¿Cuántos días da la tabla?» (Reglamento, art. 48, págs. 14 y 15)
const emparejaData=[
  {term:'Enfermedad del docente, con la simple excusa por escrito (Reglamento, art. 48, numeral 1, pág. 14)',resp:'Hasta 3 días hábiles',opts:['Hasta 3 días hábiles','Hasta 6 días calendarios','9 días calendario','2 días hábiles']},
  {term:'Asistir al cónyuge, compañero (a) de hogar o los parientes enfermos (Reglamento, art. 48, numeral 2, pág. 14)',resp:'Hasta 6 días calendarios, prorrogables',opts:['Hasta 3 días hábiles','Hasta 6 días calendarios, prorrogables','9 días calendario','30 días']},
  {term:'Muerte del cónyuge o compañero (a) de hogar, padres, hijos o hermanos (Reglamento, art. 48, numeral 3, pág. 14)',resp:'9 días calendario',opts:['3 días calendario','6 días hábiles','9 días calendario','2 días hábiles']},
  {term:'Muerte de otros parientes dentro del cuarto grado de consanguinidad o segundo de afinidad (Reglamento, art. 48, numeral 4, pág. 14)',resp:'3 días calendario',opts:['9 días calendario','6 días hábiles','2 días hábiles','3 días calendario']},
  {term:'Contraer matrimonio en primeras nupcias (Reglamento, art. 48, numeral 5, págs. 14 y 15)',resp:'6 días hábiles',opts:['6 días hábiles','3 días hábiles','9 días calendario','2 días hábiles']},
  {term:'Trámite ante institución pública o privada, en el municipio de su domicilio (Reglamento, art. 48, numeral 7, pág. 15)',resp:'2 días hábiles',opts:['6 días hábiles','2 días hábiles','3 días calendario','9 días calendario']}
];
// «¿En qué lista de faltas está?» (Reglamento, arts. 135 a 137, págs. 25 a 27)
const situacionData=[
  {term:'Presentarse con visible retraso al cumplimiento de sus obligaciones.',resp:'Faltas leves (art. 135)',opts:['Faltas leves (art. 135)','Faltas graves (art. 136)','Faltas muy graves (art. 137)']},
  {term:'Demorar sin causa justificada la entrega de informes u otros trabajos que solicite la autoridad respectiva.',resp:'Faltas graves (art. 136)',opts:['Faltas muy graves (art. 137)','Faltas graves (art. 136)','Faltas leves (art. 135)']},
  {term:'Abandonar el cargo.',resp:'Faltas muy graves (art. 137)',opts:['Faltas leves (art. 135)','Faltas graves (art. 136)','Faltas muy graves (art. 137)']},
  {term:'La reincidencia de una falta leve.',resp:'Faltas graves (art. 136)',opts:['Faltas graves (art. 136)','Faltas leves (art. 135)','Faltas muy graves (art. 137)']},
  {term:'Disponer de los fondos del centro educativo sin la debida autorización.',resp:'Faltas muy graves (art. 137)',opts:['Faltas graves (art. 136)','Faltas muy graves (art. 137)','Faltas leves (art. 135)']},
  {term:'Demorar intencionalmente el cumplimiento de las órdenes que emanen de una autoridad superior.',resp:'Faltas leves (art. 135)',opts:['Faltas muy graves (art. 137)','Faltas leves (art. 135)','Faltas graves (art. 136)']},
  {term:'La reincidencia de una falta grave.',resp:'Faltas muy graves (art. 137)',opts:['Faltas leves (art. 135)','Faltas muy graves (art. 137)','Faltas graves (art. 136)']}
];

// ===================== RETO =====================
const retoPairs=[
  {label:['Con goce de sueldo','Sin goce de sueldo'],btnA:'💵 Licencia con goce de sueldo',btnB:'🚫 Licencia sin goce de sueldo',colA:'con',colB:'sin',
   words:[{w:'Por enfermedad, por el período de incapacidad',t:'con'},{w:'Por asunto de carácter particular',t:'sin'},{w:'Por maternidad',t:'con'},{w:'Para ocupar otro puesto en el sistema educativo',t:'sin'},{w:'En caso de aborto, por el período de incapacidad',t:'con'},{w:'Para desempeñar puestos de elección popular',t:'sin'},{w:'Para estudios autorizados, con 80 % como mínimo en la evaluación anual',t:'con'},{w:'Hasta por dos años, prorrogable hasta por dos años más',t:'sin'},{w:'Para cargos directivos nacionales a tiempo completo en las organizaciones de docentes',t:'con'},{w:'Por el tiempo que duren los puestos de elección popular',t:'sin'}]},
  {label:['Causa de traslado','No es causa'],btnA:'🚚 Es causa de traslado en la Ley',btnB:'✗ La Ley no la trae',colA:'sic',colB:'noc',
   words:[{w:'A petición del docente',t:'sic'},{w:'Por decisión verbal de un directivo',t:'noc'},{w:'Por años laborados en el área rural, cuando se solicite hacia el área urbana',t:'sic'},{w:'Por pedirlo un grupo de padres',t:'noc'},{w:'Cuando se comprobare la existencia de fuerza mayor',t:'sic'},{w:'Por no asistir a una actividad gremial',t:'noc'},{w:'Cuando se resuelvan situaciones conflictivas en el centro de trabajo o la comunidad',t:'sic'},{w:'Por cumplir años en el área urbana',t:'noc'},{w:'Reajuste de personal',t:'sic'},{w:'Sanción disciplinaria firme',t:'sic'}]},
  {label:['Lo pide el artículo 7','No lo pide'],btnA:'🚪 Lo pide el artículo 7 de la Ley',btnB:'✗ El artículo 7 no lo pide',colA:'sir',colB:'nor',
   words:[{w:'Ser hondureño por nacimiento',t:'sir'},{w:'Tener cinco años de servicio',t:'nor'},{w:'Estar en el goce de los derechos civiles',t:'sir'},{w:'Ser mayor de treinta años',t:'nor'},{w:'Acreditar la identidad y los requisitos para ocupar el puesto',t:'sir'},{w:'Vivir en el municipio del centro',t:'nor'},{w:'Estar afiliado a un colegio magisterial y solvente',t:'sir'},{w:'Tener una maestría',t:'nor'},{w:'Estar escrito en el Escalafón de la carrera docente',t:'sir'},{w:'Presentar una carta de recomendación',t:'nor'}]}
];

// ===================== TAREAS =====================
const identifyTaskDB=[
  {s:'Una docente de El Salvador pregunta si puede ingresar a la carrera docente en Honduras.',type:'Ley, art. 8: puede, siempre que en su país de origen exista reciprocidad con los docentes hondureños (pág. 4)'},
  {s:'Un docente ingresó legalmente a un puesto y lleva ocho meses consecutivos en él.',type:'Ley, art. 20: tiene derecho a ocupar en propiedad un puesto de igual nivel, sin cumplir nuevamente los requisitos de selección (pág. 12)'},
  {s:'En una reunión se dice que el Director Distrital es parte de la Directiva Docente del centro.',type:'Reglamento, art. 63: la constituyen el Director, el Sub-Director y el Secretario (págs. 16 y 17). Los Directores Distritales están en la Directiva Departamental (Reglamento, art. 65, pág. 17)'},
  {s:'Una autoridad quiere llamar la atención a un docente delante de todo el personal.',type:'Reglamento, art. 23, numeral 13: se prohíbe amonestar públicamente al personal bajo su responsabilidad (pág. 9)'},
  {s:'Se pide a los docentes vender números de una rifa sin haber consultado a la sociedad de padres de familia.',type:'Ley, art. 11, numeral 5: se prohíbe imponer actividades de recaudación de fondos sin la aprobación de la respectiva sociedad de padres de familia (pág. 6)'},
  {s:'A un docente se le murió un hermano y el sepelio es fuera de su domicilio.',type:'Reglamento, art. 48, numeral 3: nueve (9) días calendario y, adicionalmente, tres (3) días calendario (pág. 14)'},
  {s:'Un docente que fue trasladado hace cinco meses pide otro traslado.',type:'Ley, art. 29: no puede ser objeto de movimiento laboral antes de un año desde el anterior, más que por obtener el concurso o como medida disciplinaria (págs. 13 y 14)'},
  {s:'Un docente cree que lo perjudicaron en su evaluación y fue notificado hace cuatro días hábiles.',type:'Reglamento, art. 120: puede solicitar revisión ante el órgano que practicó la evaluación, en el término de diez días hábiles posteriores a su notificación (pág. 23)'},
  {s:'Se quiere suspender sin salario a un docente sin haberlo escuchado.',type:'Ley, art. 39: para las faltas graves y muy graves, el procedimiento incluye siempre una audiencia de descargo (pág. 16). Reglamento, art. 147: dentro de los siete (7) días hábiles siguientes a la notificación (pág. 28)'},
  {s:'La autoridad competente conoció una falta hace cuatro meses y no inició ningún trámite.',type:'Ley, art. 41: las faltas y sanciones prescriben en noventa (90) días a partir del conocimiento por la autoridad competente (pág. 17)'}
];
const classifyTaskDB=[
  {w:'Dos docentes del mismo departamento quieren permutar',gen:'La permuta se realiza previo dictamen y aprobación de la autoridad competente',n:'Reglamento, arts. 105 y 107, págs. 21 y 22',g:'El Director Departamental de Educación',t:'El acuerdo respectivo (Reglamento, art. 114, pág. 22)'},
  {w:'Una docente pide permiso por la muerte de su padre',gen:'Nueve (9) días calendario',n:'Reglamento, art. 48, numeral 3, pág. 14',g:'La autoridad inmediata superior califica el caso y otorga el permiso',t:'La causa, los días y las medidas para atender al educando'},
  {w:'Un docente pide traslado a otro departamento por enfermedad',gen:'Se atiende por orden estricto de prioridades: la enfermedad va en segundo lugar',n:'Reglamento, art. 112, pág. 22',g:'El Director Departamental de Educación donde solicita la ubicación',t:'La comunicación a la junta de selección respectiva y el acuerdo'},
  {w:'Un docente llega con visible retraso',gen:'Está en la lista de faltas leves',n:'Reglamento, art. 135, numeral 4, pág. 25',g:'Su jefe inmediato superior (Reglamento, art. 142, pág. 28)',t:'La amonestación que corresponda, en privado'},
  {w:'A un docente se le atribuye una falta grave',gen:'Notificación por escrito de los hechos y citación a audiencia de descargos',n:'Reglamento, arts. 146 y 147, pág. 28',g:'El Director Distrital (Reglamento, art. 143, pág. 28)',t:'El oficio con lugar, fecha y hora de la audiencia'},
  {w:'Llega el momento de evaluar al personal del centro',gen:'Evaluación institucional 50 % y participativa 50 %',n:'Reglamento, arts. 116 a 118, pág. 23',g:'El titular de la institución, la institucional; las juntas y comisiones, la participativa',t:'Los resultados, en el expediente del docente (Reglamento, art. 121, pág. 23)'},
  {w:'Una docente ya usó 28 días de permisos especiales en el año',gen:'Los permisos acumulados no pueden exceder de los 30 días',n:'Reglamento, art. 48, pág. 15; Ley, art. 13, numeral 8, pág. 9',g:'La autoridad inmediata superior',t:'Los días que lleva acumulados'},
  {w:'Un docente interino lleva seis meses en una plaza que quedó vacante definitiva',gen:'Tiene derecho a que se le nombre en propiedad, si ingresó legalmente',n:'Ley, art. 13, numeral 13, pág. 9',g:'Quien nombra según la Ley, no el centro',t:'La fecha de ingreso y los meses en el puesto'}
];
const completeTaskDB=[
  {s:'El Estatuto del Docente Hondureño es el Decreto No ___.',opts:['136-97','0760-SE-99','262-2011'],ans:'136-97'},
  {s:'Los docentes de otra nacionalidad pueden ingresar si en su país de origen existe ___.',opts:['reciprocidad','un convenio de pago','una embajada'],ans:'reciprocidad'},
  {s:'En la lista del concurso general, la propiedad se establece por orden ___ de los puntajes.',opts:['descendente','alfabético','de llegada'],ans:'descendente'},
  {s:'El artículo 63 del Reglamento numera a la Directiva Docente del centro con 4, 5 y ___.',opts:['6','3','7'],ans:'6'},
  {s:'El artículo 23 del Reglamento prohíbe a las autoridades ___ públicamente al personal bajo su responsabilidad.',opts:['amonestar','felicitar','evaluar'],ans:'amonestar'},
  {s:'La ___ es un intercambio voluntario de empleos de igual nivel.',opts:['permuta','licencia','suspensión'],ans:'permuta'},
  {s:'El traslado por reajuste de personal se hace de común ___ con el docente.',opts:['acuerdo','castigo','concurso'],ans:'acuerdo'},
  {s:'El docente perjudicado en la evaluación puede solicitar revisión en ___ días hábiles.',opts:['diez','tres','treinta'],ans:'diez'},
  {s:'La multa por falta grave va del 5 % al ___ % del sueldo mensual.',opts:['10','20','50'],ans:'10'},
  {s:'Para las faltas graves y muy graves, el procedimiento incluye siempre una audiencia de ___.',opts:['descargo','conciliación','premiación'],ans:'descargo'}
];
const explainQuestions=[
  {q:'Escriba de memoria los cinco requisitos para ingresar a la carrera docente.',ans:'Ser hondureño por nacimiento; estar en el goce de los derechos civiles; acreditar la identidad y los requisitos para ocupar el puesto conforme al Estatuto y sus instrumentos operativos; estar afiliado a un colegio magisterial y solvente; y «Estar escrito en el Escalafón de la carrera docente», que es como está impreso (Ley, art. 7, págs. 3 y 4).'},
  {q:'Diga quiénes constituyen la Directiva Docente de un centro educativo y en qué se diferencia de la Directiva Departamental.',ans:'La Directiva Docente en un centro educativo está constituida por el Director, el Sub-Director y el Secretario, que el artículo numera 4, 5 y 6 (Reglamento, art. 63, págs. 16 y 17). La Directiva Departamental es otra: la constituyen el Director Departamental, los Directores Distritales y las demás que se creen para ejercer funciones estrictamente docentes (Reglamento, art. 65, pág. 17).'},
  {q:'Escriba cinco cosas que los dos textos prohíben a las autoridades de las instituciones educativas.',ans:'Por ejemplo: imponer al docente sanciones o penas que no estén tipificadas en la ley; inducirlo a irregularidades en exámenes, calificaciones y libros de registro (Ley, art. 11, pág. 6); girar órdenes arbitrarias y autocráticas; conceder permisos al personal bajo su cargo por un tiempo mayor a lo estipulado; y amonestar públicamente al personal bajo su responsabilidad (Reglamento, art. 23, pág. 9).'},
  {q:'Escriba la tabla de días de los permisos especiales y diga cuál es el tope del año.',ans:'Enfermedad del docente: hasta tres días hábiles. Asistir al cónyuge, compañero (a) de hogar o los parientes: hasta seis días calendarios, prorrogables. Muerte del cónyuge o compañero (a) de hogar, padres, hijos o hermanos: nueve días calendario, más tres si el sepelio es fuera del domicilio. Otros parientes: tres días calendario. Matrimonio: seis días hábiles en primeras nupcias y tres en ulteriores. Trámites en el municipio del domicilio: dos días hábiles. Los permisos acumulados no pueden exceder de los 30 días del numeral 8 del artículo 13 de la Ley (Reglamento, art. 48, págs. 14 y 15; Ley, art. 13, numeral 8, pág. 9).'},
  {q:'Compare lo que dice la Ley y lo que dice el Reglamento sobre la permuta temporal.',ans:'La Ley dice que pueden autorizarse permutas temporales por períodos desde uno a cuatro años y que «Después de este término se convertirán en definitivas» (Ley, art. 27, pág. 13). El Reglamento dice que las temporales tienen un mínimo de un año, prorrogables hasta un máximo de 4 años, y que al concluir los permutados están obligados a reintegrarse a sus puestos anteriores; de no hacerlo, la permuta se considera definitiva (Reglamento, art. 106, pág. 21). No dicen lo mismo y no se igualan.'},
  {q:'Explique las dos partes de la evaluación del personal docente y quién tiene a su cargo cada una.',ans:'La institucional vale 50 % y está a cargo del titular de la institución educativa o dependencia de la Secretaría de Educación en la cual presta sus servicios el docente. La participativa vale 50 % y corresponde a la Junta Nacional de Evaluación, las juntas departamentales, las Juntas Distritales y las comisiones de Evaluación. La suma de las dos es la calificación final (Reglamento, arts. 116 a 118, pág. 23).'},
  {q:'Escriba las sanciones que la Ley fija para cada clase de falta.',ans:'Faltas leves: amonestación oral privada; amonestación escrita; y amonestación escrita, con asiento en el expediente profesional (Ley, art. 36, pág. 16). Faltas graves: multa desde cinco por ciento hasta diez por ciento sobre el sueldo mensual, y suspensión sin salario desde ocho hasta treinta días (Ley, art. 37, pág. 16). Faltas muy graves: suspensión sin salario desde treinta y un días hasta un año; traslado a un puesto de menor jerarquía; y destitución (Ley, art. 38, pág. 16).'},
  {q:'¿Qué pasa con el artículo 141 del Reglamento?',ans:'Está impreso dos veces en la misma página. El primero dice que las faltas muy graves se sancionan con las tres amonestaciones, que son las de las faltas leves. El segundo trae la suspensión sin salario desde treinta y un días hasta un año y el traslado a un puesto de menor jerarquía, y se corta ahí: no imprime la destitución, que sí está en la Ley como tercera sanción de las muy graves (Reglamento, art. 141, pág. 28; Ley, art. 38, pág. 16).'}
];

// ===================== SOPA DE LETRAS =====================
// Las celdas de cada palabra están medidas: lo comprueba _dev/verifica-sopas.js.
// Van sin tilde, como en toda sopa: ESCALAFON, AMONESTACION, PRESCRIPCION.
const sopaSets=[
  {size:10,grid:[
    ['F','A','S','C','E','N','S','O','L','T'],
    ['T','A','P','D','D','T','S','L','I','R'],
    ['V','E','L','J','F','R','G','C','C','A'],
    ['P','G','P','T','U','V','P','A','E','S'],
    ['V','A','E','C','A','E','O','G','N','L'],
    ['G','P','N','T','R','B','A','T','C','A'],
    ['A','O','O','M','J','T','R','B','I','D'],
    ['C','I','I','P','L','T','L','H','A','O'],
    ['A','S','D','U','U','H','M','P','H','G'],
    ['O','F','M','P','E','R','M','U','T','A']
  ],words:[
    {w:'CONCURSO',cells:[[7,0],[6,1],[5,2],[4,3],[3,4],[2,5],[1,6],[0,7]]},
    {w:'TRASLADO',cells:[[0,9],[1,9],[2,9],[3,9],[4,9],[5,9],[6,9],[7,9]]},
    {w:'LICENCIA',cells:[[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,8],[7,8]]},
    {w:'PERMUTA',cells:[[9,3],[9,4],[9,5],[9,6],[9,7],[9,8],[9,9]]},
    {w:'ASCENSO',cells:[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7]]},
    {w:'PERMISO',cells:[[3,6],[4,5],[5,4],[6,3],[7,2],[8,1],[9,0]]},
    {w:'MULTA',cells:[[9,2],[8,3],[7,4],[6,5],[5,6]]},
    {w:'FALTA',cells:[[0,0],[1,1],[2,2],[3,3],[4,4]]}
  ]},
  {size:12,grid:[
    ['F','P','H','E','S','C','A','L','A','F','O','N'],
    ['R','E','G','L','A','M','E','N','T','O','V','O'],
    ['A','M','O','N','E','S','T','A','C','I','O','N'],
    ['N','O','I','S','N','E','P','S','U','S','R','V'],
    ['A','U','D','I','E','N','C','I','A','V','A','V'],
    ['L','G','U','I','G','A','A','S','B','P','H','L'],
    ['N','O','I','C','P','I','R','C','S','E','R','P'],
    ['O','T','U','T','A','T','S','E','L','A','N','G'],
    ['U','F','D','E','S','C','A','R','G','O','S','G'],
    ['S','U','O','T','G','G','F','I','I','P','L','M'],
    ['D','E','S','T','I','T','U','C','I','O','N','F'],
    ['L','G','R','A','V','I','T','C','E','R','I','D']
  ],words:[
    {w:'AMONESTACION',cells:[[2,0],[2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[2,7],[2,8],[2,9],[2,10],[2,11]]},
    {w:'PRESCRIPCION',cells:[[6,11],[6,10],[6,9],[6,8],[6,7],[6,6],[6,5],[6,4],[6,3],[6,2],[6,1],[6,0]]},
    {w:'DESTITUCION',cells:[[10,0],[10,1],[10,2],[10,3],[10,4],[10,5],[10,6],[10,7],[10,8],[10,9],[10,10]]},
    {w:'REGLAMENTO',cells:[[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8],[1,9]]},
    {w:'SUSPENSION',cells:[[3,9],[3,8],[3,7],[3,6],[3,5],[3,4],[3,3],[3,2],[3,1],[3,0]]},
    {w:'ESCALAFON',cells:[[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,9],[0,10],[0,11]]},
    {w:'AUDIENCIA',cells:[[4,0],[4,1],[4,2],[4,3],[4,4],[4,5],[4,6],[4,7],[4,8]]},
    {w:'DESCARGOS',cells:[[8,2],[8,3],[8,4],[8,5],[8,6],[8,7],[8,8],[8,9],[8,10]]},
    {w:'DIRECTIVA',cells:[[11,11],[11,10],[11,9],[11,8],[11,7],[11,6],[11,5],[11,4],[11,3]]},
    {w:'ESTATUTO',cells:[[7,7],[7,6],[7,5],[7,4],[7,3],[7,2],[7,1],[7,0]]}
  ]}
];

// ===================== EXAMEN CONCEPTUAL =====================
// Cuatro bancos de diez. Cada forma lleva cinco de cada uno.
//
// Reglas que vigila `_dev/verifica-examen-sin-pistas.js`:
//  · Cada pregunta trae su `k`: el dato que pide. Dos preguntas con
//    la misma `k` no pueden caer en la misma hoja; aquí no hay dos
//    iguales en todo el banco.
//  · La respuesta de una pregunta no está escrita en ninguna otra.
//    Por eso cada plazo, cada tope y cada autoridad se preguntan una
//    sola vez, y lo que se pregunta de la Ley no se repite con el
//    Reglamento.
//  · `tema`, `norma` y `estudia` no los pinta el examen: los usa el
//    panel de «qué falta para el 100 %» (js/d03-estatuto-propio.js)
//    para decir, de cada fallo, de qué tema es, en qué artículo y
//    página de la Ley o del Reglamento está y dónde se estudia. Los
//    temas son los cuatro de `temasDirectiva`.
const evalTFBank=[
  {q:'Para ingresar a la carrera docente, la Ley acepta ser hondureño por nacimiento o por naturalización.',a:false,k:'tf-nacimiento',tema:'ingr',norma:'Ley, art. 7, numeral 1, pág. 3',estudia:'Guía (Aprende): Ingreso a la carrera docente'},
  {q:'El concurso general tiene validez por un período no mayor de un año.',a:true,k:'tf-validez-concurso',tema:'ingr',norma:'Ley, art. 19, pág. 11',estudia:'Guía (Aprende): Las cinco funciones y el concurso'},
  {q:'La Directiva Docente de un centro educativo la constituyen todos los docentes con más de diez años de servicio.',a:false,k:'tf-directiva-centro',tema:'ingr',norma:'Reglamento, art. 63, págs. 16 y 17',estudia:'Guía (Aprende): Quién es la Directiva Docente del centro'},
  {q:'Las prohibiciones del artículo 11 de la Ley se dirigen a las autoridades de las instituciones educativas oficiales, semioficiales y privadas.',a:true,k:'tf-a-quien-prohibe',tema:'debe',norma:'Ley, art. 11, pág. 6',estudia:'Guía (Aprende): Lo que la Ley prohíbe a las autoridades'},
  {q:'El Reglamento permite a la autoridad amonestar al personal delante de sus compañeros, si la falta fue pública.',a:false,k:'tf-amonestar-publico',tema:'debe',norma:'Reglamento, art. 23, numeral 13, pág. 9',estudia:'Guía (Aprende): Lo que el Reglamento añade a esas prohibiciones'},
  {q:'Por la muerte del padre o de la madre del docente, la tabla concede nueve días calendario.',a:true,k:'tf-muerte-padres',tema:'debe',norma:'Reglamento, art. 48, numeral 3, pág. 14',estudia:'Guía (Aprende): La tabla de días de los permisos'},
  {q:'La permuta puede imponerse a un docente aunque no esté de acuerdo.',a:false,k:'tf-permuta-impuesta',tema:'movi',norma:'Ley, art. 27, pág. 13; Reglamento, art. 105, pág. 21',estudia:'Guía (Aprende): Permutas: dos redacciones que no dicen lo mismo'},
  {q:'Todo movimiento por ascenso, permuta, traslado o renuncia requiere la emisión del acuerdo respectivo.',a:true,k:'tf-acuerdo-respectivo',tema:'movi',norma:'Reglamento, art. 114, pág. 22',estudia:'Guía (Aprende): Vacantes y el año entre movimientos'},
  {q:'Para una falta grave, la sanción puede aplicarse sin audiencia si los hechos son evidentes.',a:false,k:'tf-audiencia-siempre',tema:'disc',norma:'Ley, art. 39, pág. 16',estudia:'Guía (Aprende): Descargos, notificación y audiencia'},
  {q:'La reincidencia de una falta leve está en la lista de faltas graves del Reglamento.',a:true,k:'tf-reincidencia-leve',tema:'disc',norma:'Reglamento, art. 136, numeral 20, pág. 26',estudia:'Guía (Aprende): Faltas: leves, graves y muy graves'}
];
const evalMCBank=[
  {q:'¿Qué palabra imprime la Ley en el último de los requisitos de ingreso, justo antes de «en el Escalafón de la carrera docente»?',o:['a) inscrito','b) escrito','c) registrado','d) clasificado'],a:1,k:'mc-escrito-escalafon',tema:'ingr',norma:'Ley, art. 7, numeral 5, pág. 4',estudia:'Guía (Aprende): Ingreso a la carrera docente'},
  {q:'¿Qué derecho da ocupar por seis meses consecutivos, como mínimo, un puesto al que se ingresó legalmente?',o:['a) Un aumento de sueldo','b) Una beca de estudios','c) Un ascenso inmediato','d) Ocupar en propiedad un puesto de igual nivel'],a:3,k:'mc-seis-meses-propiedad',tema:'ingr',norma:'Ley, art. 20, pág. 12',estudia:'Guía (Aprende): La propiedad del puesto y el nombramiento'},
  {q:'¿Con qué números lista el Reglamento a los integrantes de la Directiva Docente del centro?',o:['a) 4, 5 y 6','b) 1, 2 y 3','c) 7, 8 y 9','d) Sin números'],a:0,k:'mc-numeracion-63',tema:'ingr',norma:'Reglamento, art. 63, págs. 16 y 17',estudia:'Guía (Aprende): Quién es la Directiva Docente del centro'},
  {q:'¿Cuál de estas cosas prohíbe el Reglamento a las autoridades?',o:['a) Convocar a sesiones dentro del horario','b) Pedir la lista de asistencia','c) Conceder permisos por un tiempo mayor a lo estipulado','d) Visitar las aulas'],a:2,k:'mc-permiso-mayor',tema:'debe',norma:'Reglamento, art. 23, numeral 8, pág. 9',estudia:'Guía (Aprende): Lo que el Reglamento añade a esas prohibiciones'},
  {q:'¿Hasta por cuánto tiempo puede otorgarse el permiso por enfermedad del docente con la simple excusa por escrito?',o:['a) Hasta un día hábil','b) Hasta tres días hábiles','c) Hasta cinco días hábiles','d) Hasta diez días hábiles'],a:1,k:'mc-enfermedad-tres',tema:'debe',norma:'Reglamento, art. 48, numeral 1, pág. 14',estudia:'Guía (Aprende): La tabla de días de los permisos'},
  {q:'¿Qué debe asegurar quien otorga un permiso, según el cierre de la tabla?',o:['a) La atención del educando','b) El pago del sustituto','c) La firma de dos padres de familia','d) El aviso a la sociedad de padres'],a:0,k:'mc-atencion-educando',tema:'debe',norma:'Reglamento, art. 48, pág. 15',estudia:'Guía (Aprende): La tabla de días de los permisos'},
  {q:'¿Quién autoriza la permuta que solicitan docentes que laboran en un mismo departamento?',o:['a) El consejo de maestros','b) El titular de cada centro','c) El Secretario del centro','d) El Director Departamental de Educación'],a:3,k:'mc-permuta-quien',tema:'movi',norma:'Reglamento, art. 107, págs. 21 y 22',estudia:'Guía (Aprende): Permutas: dos redacciones que no dicen lo mismo'},
  {q:'¿A qué clase de puesto se efectúa el traslado disciplinario?',o:['a) A uno equivalente','b) A uno superior','c) A un puesto inferior','d) Al mismo cargo, en otra jornada'],a:2,k:'mc-traslado-disciplinario',tema:'movi',norma:'Ley, art. 28, pág. 13',estudia:'Guía (Aprende): Traslados'},
  {q:'¿Cuál es la primera sanción que la Ley enumera para las faltas leves?',o:['a) Amonestación oral privada','b) Multa','c) Suspensión de ocho días','d) Traslado'],a:0,k:'mc-primera-leve',tema:'disc',norma:'Ley, art. 36, pág. 16',estudia:'Guía (Aprende): Sanciones según la Ley'},
  {q:'¿Qué plazo fija el Reglamento para verificar la audiencia de descargos, contado desde la notificación?',o:['a) Tres días hábiles','b) Siete días hábiles','c) Quince días hábiles','d) Treinta días'],a:1,k:'mc-audiencia-plazo',tema:'disc',norma:'Reglamento, art. 147, pág. 28',estudia:'Guía (Aprende): Descargos, notificación y audiencia'}
];
const evalCPBank=[
  {q:'Los docentes de otra nacionalidad pueden ingresar a la carrera docente si en su país de origen existe ___ con los docentes hondureños.',a:'reciprocidad',acc:['reciprocidad'],k:'cp-reciprocidad',tema:'ingr',norma:'Ley, art. 8, pág. 4',estudia:'Guía (Aprende): Ingreso a la carrera docente'},
  {q:'En la lista del concurso general, la propiedad se establece exclusivamente por orden ___ de los puntajes.',a:'descendente',acc:['descendente','descendiente'],k:'cp-orden-descendente',tema:'ingr',norma:'Ley, art. 19, pág. 11',estudia:'Guía (Aprende): Las cinco funciones y el concurso'},
  {q:'Quien ingresa a un puesto de Directiva Docente debe formular un ___ de mejoras de calidad de los servicios.',a:'proyecto',acc:['proyecto'],k:'cp-proyecto-mejoras',tema:'ingr',norma:'Ley, art. 23, pág. 12',estudia:'Guía (Aprende): La propiedad del puesto y el nombramiento'},
  {q:'La Ley prohíbe a las autoridades imponer al docente sanciones o penas que no estén ___ en la ley.',a:'tipificadas',acc:['tipificadas','tipificada','tipificados'],k:'cp-tipificadas',tema:'debe',norma:'Ley, art. 11, numeral 4, pág. 6',estudia:'Guía (Aprende): Lo que la Ley prohíbe a las autoridades'},
  {q:'La docente tiene derecho a una hora diaria para ___ hasta que su hijo cumpla seis meses.',a:'lactancia',acc:['lactancia','la lactancia','lactar'],k:'cp-lactancia',tema:'debe',norma:'Ley, art. 13, numeral 9, pág. 9',estudia:'Guía (Aprende): Licencias con y sin goce de sueldo'},
  {q:'Se conceptúa como ___ el paso a un puesto superior que queda vacante.',a:'ascensos',acc:['ascensos','ascenso'],k:'cp-ascenso',tema:'movi',norma:'Ley, art. 26, pág. 13',estudia:'Guía (Aprende): Ascensos'},
  {q:'La evaluación que está a cargo del titular de la institución educativa se llama evaluación ___.',a:'institucional',acc:['institucional'],k:'cp-institucional',tema:'movi',norma:'Reglamento, art. 117, pág. 23',estudia:'Guía (Aprende): Evaluación del desempeño: las dos partes'},
  {q:'El expediente profesional del docente es ___ y solo pueden consultarlo quienes el Reglamento enumera.',a:'confidencial',acc:['confidencial'],k:'cp-confidencial',tema:'movi',norma:'Reglamento, art. 122, pág. 23',estudia:'Guía (Aprende): Revisión y expediente'},
  {q:'Según la Ley, las faltas y sanciones ___ en noventa días a partir del conocimiento por la autoridad competente.',a:'prescriben',acc:['prescriben','prescribirán','prescribiran','prescribe'],k:'cp-prescriben',tema:'disc',norma:'Ley, art. 41, pág. 17',estudia:'Guía (Aprende): Recursos, prescripción y responsabilidad'},
  {q:'La tercera sanción que la Ley enumera para las faltas muy graves es la ___.',a:'destitución',acc:['destitución','destitucion'],k:'cp-destitucion-ley',tema:'disc',norma:'Ley, art. 38, pág. 16',estudia:'Guía (Aprende): Sanciones según la Ley'}
];
const evalPRBank=[
  {term:'La Técnica Docente',def:'Coordinadores, Jefaturas y Asistentes',k:'pr-tecnica-docente',tema:'ingr',norma:'Reglamento, art. 64, pág. 17',estudia:'Guía (Aprende): Quién es la Directiva Docente del centro'},
  {term:'El concurso para un puesto específico',def:'Se efectúa al existir la vacante o la creación del puesto',k:'pr-concurso-especifico',tema:'ingr',norma:'Ley, art. 18, pág. 11',estudia:'Guía (Aprende): Las cinco funciones y el concurso'},
  {term:'El docente en servicio estricto',def:'Sirve clase frente al alumno',k:'pr-servicio-estricto',tema:'ingr',norma:'Reglamento, art. 62, pág. 16',estudia:'Guía (Aprende): Quién es la Directiva Docente del centro'},
  {term:'La licencia por asunto de carácter particular',def:'Sin goce de sueldo, hasta por dos años',k:'pr-licencia-particular',tema:'debe',norma:'Ley, art. 13, numeral 7, pág. 8',estudia:'Guía (Aprende): Licencias con y sin goce de sueldo'},
  {term:'El permiso para trámites en el municipio del domicilio',def:'Dos días hábiles',k:'pr-tramites',tema:'debe',norma:'Reglamento, art. 48, numeral 7, pág. 15',estudia:'Guía (Aprende): La tabla de días de los permisos'},
  {term:'El matrimonio en primeras nupcias',def:'Seis días hábiles, con la certificación del acta',k:'pr-matrimonio',tema:'debe',norma:'Reglamento, art. 48, numeral 5, págs. 14 y 15',estudia:'Guía (Aprende): La tabla de días de los permisos'},
  {term:'El segundo trimestre del año',def:'A partir de él se hace la evaluación del personal, cuando menos una vez al año',k:'pr-segundo-trimestre',tema:'movi',norma:'Reglamento, art. 115, pág. 23',estudia:'Guía (Aprende): Evaluación del desempeño: las dos partes'},
  {term:'La revisión de la evaluación',def:'Se solicita en diez días hábiles ante el órgano que la practicó',k:'pr-revision',tema:'movi',norma:'Reglamento, art. 120, pág. 23',estudia:'Guía (Aprende): Revisión y expediente'},
  {term:'La multa por falta grave',def:'Del cinco al diez por ciento del sueldo mensual',k:'pr-multa',tema:'disc',norma:'Ley, art. 37, pág. 16',estudia:'Guía (Aprende): Sanciones según la Ley'},
  {term:'El jefe inmediato superior',def:'Impone las penas por faltas leves, según el Reglamento',k:'pr-jefe-inmediato',tema:'disc',norma:'Reglamento, art. 142, pág. 28',estudia:'Guía (Aprende): Quién aplica la sanción'}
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
// `norma` dice de qué texto, artículo y página sale.
const evalTFBankNuevo=[
  {q:'Los concursos generales se efectúan cada cuatro años.',a:false,k:'tf-concurso-cada-anio',fuente:'Guía (Aprende): Las cinco funciones y el concurso',tema:'ingr',norma:'Ley, art. 18, pág. 11'},
  {q:'Son nulos los nombramientos que se efectúen al margen de lo establecido en el Estatuto, su Reglamento y el Manual correspondiente.',a:true,k:'tf-nombramientos-nulos',fuente:'Guía (Aprende): La propiedad del puesto y el nombramiento',tema:'ingr',norma:'Ley, art. 22, pág. 12'},
  {q:'En los centros del nivel primario de primera clase puede asignarse un Secretario de entre el personal docente que labora en el mismo centro.',a:true,k:'tf-secretario-primaria',fuente:'Guía (Aprende): Quién es la Directiva Docente del centro',tema:'ingr',norma:'Reglamento, art. 63, pág. 17'},
  {q:'El Reglamento prohíbe a las autoridades girar órdenes arbitrarias y autocráticas a los docentes, los alumnos y los padres de familia.',a:true,k:'tf-ordenes-arbitrarias',fuente:'Guía (Aprende): Lo que el Reglamento añade a esas prohibiciones',tema:'debe',norma:'Reglamento, art. 23, numeral 1, pág. 9'},
  {q:'La Ley permite a las autoridades imponer a los docentes actividades de recaudación de fondos sin consultar a la sociedad de padres de familia.',a:false,k:'tf-recaudacion',fuente:'Guía (Aprende): Lo que la Ley prohíbe a las autoridades',tema:'debe',norma:'Ley, art. 11, numeral 5, pág. 6'},
  {q:'Los permisos especiales acumulados en el año pueden pasar de treinta días si la autoridad lo aprueba.',a:false,k:'tf-tope-treinta',fuente:'Guía (Aprende): Permisos especiales: hasta treinta días en el año',tema:'debe',norma:'Reglamento, art. 48, pág. 15; Ley, art. 13, numeral 8, pág. 9'},
  {q:'Las solicitudes de traslado se resuelven aunque no existan plazas vacantes.',a:false,k:'tf-traslado-plazas',fuente:'Guía (Aprende): Traslados',tema:'movi',norma:'Reglamento, art. 111, pág. 22'},
  {q:'La suma de las dos partes de la evaluación de un docente constituye su calificación final.',a:true,k:'tf-suma-calificacion',fuente:'Guía (Aprende): Evaluación del desempeño: las dos partes',tema:'movi',norma:'Reglamento, art. 116, pág. 23'},
  {q:'La Ley dice que la sanción se aplica según la gravedad de la falta, sin atender al orden en que los artículos las enumeran.',a:true,k:'tf-sin-atender-orden',fuente:'Guía (Aprende): Sanciones según la Ley',tema:'disc',norma:'Ley, art. 39, pág. 16'},
  {q:'El segundo artículo 141 del Reglamento imprime tres sanciones para las faltas muy graves.',a:false,k:'tf-segundo-141',fuente:'Guía (Aprende): Los dos artículos 141 del Reglamento',tema:'disc',norma:'Reglamento, art. 141, pág. 28'}
];
const evalMCBankNuevo=[
  {q:'¿Cuántas funciones tiene la clasificación que la Ley enumera en su artículo 16?',o:['a) Tres','b) Cuatro','c) Cinco','d) Siete'],a:2,k:'mc-cuantas-funciones',fuente:'Guía (Aprende): Las cinco funciones y el concurso',tema:'ingr',norma:'Ley, art. 16, pág. 11'},
  {q:'¿Qué vigencia tiene el nombramiento para puestos de docente en servicio estricto, Directiva-Docente y Técnica-Docente?',o:['a) Permanente','b) De un año','c) De cuatro años','d) La que fije cada centro'],a:0,k:'mc-vigencia-permanente',fuente:'Guía (Aprende): La propiedad del puesto y el nombramiento',tema:'ingr',norma:'Ley, art. 23, pág. 12'},
  {q:'¿Cuál de estos es uno de los requisitos de ingreso a la carrera docente?',o:['a) Tener cinco años de experiencia','b) Ser mayor de treinta años','c) Vivir en el municipio del centro','d) Estar afiliado a un colegio magisterial y solvente'],a:3,k:'mc-afiliado-solvente',fuente:'Guía (Aprende): Ingreso a la carrera docente',tema:'ingr',norma:'Ley, art. 7, numeral 4, pág. 4'},
  {q:'¿Qué excepción admite la Ley a la prohibición de deducir o retener sumas del salario del docente sin autorización?',o:['a) Las cuotas de la cooperativa del centro','b) Las obligaciones contraídas con la organización magisterial','c) Las multas de tránsito','d) Los aportes a la sociedad de padres'],a:1,k:'mc-deducir-excepcion',fuente:'Guía (Aprende): Lo que la Ley prohíbe a las autoridades',tema:'debe',norma:'Ley, art. 11, numeral 6, pág. 6'},
  {q:'¿Para cuáles maestras fija la Ley la licencia por maternidad de cuatro semanas antes y ocho semanas después?',o:['a) Para las que tienen jornada plena','b) Para las interinas','c) Para las que llevan un año de servicio','d) Para las que laboran en el área rural'],a:3,k:'mc-maternidad-rural',fuente:'Guía (Aprende): Licencias con y sin goce de sueldo',tema:'debe',norma:'Ley, art. 13, numeral 6, pág. 8'},
  {q:'¿Qué resultado mínimo debe obtener el docente en su evaluación anual para poder realizar estudios o investigaciones autorizados por la Secretaría?',o:['a) 60 %','b) 65 %','c) 80 %','d) 95 %'],a:2,k:'mc-estudios-ochenta',fuente:'Guía (Aprende): Licencias con y sin goce de sueldo',tema:'debe',norma:'Ley, art. 13, numeral 6, pág. 8'},
  {q:'¿Qué dice la Ley que pasa con la permuta temporal después del término de uno a cuatro años?',o:['a) Se convierte en definitiva','b) Se anula','c) Se repite el concurso','d) Pasa a ser un ascenso'],a:0,k:'mc-permuta-ley-definitiva',fuente:'Guía (Aprende): Permutas: dos redacciones que no dicen lo mismo',tema:'movi',norma:'Ley, art. 27, pág. 13'},
  {q:'¿Qué va en primer lugar en el orden estricto de prioridades del traslado que se solicita para otro departamento?',o:['a) El lugar de origen','b) La seguridad personal','c) La integración familiar','d) La enfermedad'],a:1,k:'mc-prioridad-traslado',fuente:'Guía (Aprende): Traslados',tema:'movi',norma:'Reglamento, art. 112, pág. 22'},
  {q:'¿Quién impone, según el Reglamento, las penas por faltas graves?',o:['a) La sociedad de padres de familia','b) El Secretario del centro','c) El consejo de maestros','d) El Director Distrital'],a:3,k:'mc-graves-distrital',fuente:'Guía (Aprende): Quién aplica la sanción',tema:'disc',norma:'Reglamento, art. 143, pág. 28'},
  {q:'¿Con quiénes, además del docente, se celebra la audiencia de descargos?',o:['a) Con un abogado del Estado','b) Con el pleno del personal','c) Con dos testigos nominados, uno por la dependencia administrativa y otro por el docente','d) Con la sociedad de padres'],a:2,k:'mc-audiencia-testigos',fuente:'Guía (Aprende): Descargos, notificación y audiencia',tema:'disc',norma:'Reglamento, art. 147, pág. 28'}
];
const evalCPBankNuevo=[
  {q:'El Estatuto del Docente Hondureño es el Decreto No ___.',a:'136-97',acc:['136-97','136 97','136/97','136-1997'],k:'cp-decreto',fuente:'Guía (Aprende): Las dos fuentes: la Ley y su Reglamento',tema:'ingr',norma:'Ley, encabezado, pág. 1'},
  {q:'El Reglamento General del Estatuto se publicó en La Gaceta en noviembre del año ___.',a:'1999',acc:['1999'],k:'cp-reglamento-anio',fuente:'Guía (Aprende): Las dos fuentes: la Ley y su Reglamento',tema:'ingr',norma:'Reglamento, encabezado, pág. 1'},
  {q:'En la lista de la Directiva Docente del centro, quien va en segundo lugar es el ___.',a:'Sub-Director',acc:['Sub-Director','Subdirector','Sub Director','sub-director','subdirector','sub director'],k:'cp-subdirector',fuente:'Guía (Aprende): Quién es la Directiva Docente del centro',tema:'ingr',norma:'Reglamento, art. 63, pág. 16'},
  {q:'La Ley prohíbe a los docentes cobrar por servir clases ___ a sus propios alumnos.',a:'privadas',acc:['privadas','privada','particulares'],k:'cp-clases-privadas',fuente:'Guía (Aprende): Prohibiciones a los docentes',tema:'debe',norma:'Ley, art. 12, numeral 6, pág. 7'},
  {q:'Para el permiso por asistir a un pariente enfermo, la enfermedad se acredita con constancia ___.',a:'médica',acc:['médica','medica'],k:'cp-constancia-medica',fuente:'Guía (Aprende): La tabla de días de los permisos',tema:'debe',norma:'Reglamento, art. 48, numeral 2, pág. 14'},
  {q:'Según el Reglamento, las disposiciones del artículo 13 de la Ley las califica en cada caso la autoridad ___ superior.',a:'inmediata',acc:['inmediata','inmediato'],k:'cp-autoridad-inmediata',fuente:'Guía (Aprende): Permisos especiales: hasta treinta días en el año',tema:'debe',norma:'Reglamento, art. 59, pág. 16'},
  {q:'La Ley prohíbe la permuta cuando uno de los docentes está dentro de los tres años previos a la edad de ___ voluntaria.',a:'jubilación',acc:['jubilación','jubilacion'],k:'cp-jubilacion',fuente:'Guía (Aprende): Permutas: dos redacciones que no dicen lo mismo',tema:'movi',norma:'Ley, art. 27, pág. 13'},
  {q:'El reajuste de personal se realiza con los docentes de menor ___ de ingreso al centro educativo.',a:'antigüedad',acc:['antigüedad','antiguedad'],k:'cp-antiguedad',fuente:'Guía (Aprende): Traslados',tema:'movi',norma:'Reglamento, art. 110, numeral 4, pág. 22'},
  {q:'Contra la resolución que aplica una sanción grave o muy grave caben el Recurso de Apelación y el de ___.',a:'reposición',acc:['reposición','reposicion'],k:'cp-reposicion',fuente:'Guía (Aprende): Recursos, prescripción y responsabilidad',tema:'disc',norma:'Ley, art. 40, pág. 17'},
  {q:'Quien, a sabiendas, deja de aplicar el trámite por faltas y la sanción que corresponde incurre en responsabilidad ___.',a:'administrativa',acc:['administrativa'],k:'cp-responsabilidad',fuente:'Guía (Aprende): Recursos, prescripción y responsabilidad',tema:'disc',norma:'Ley, art. 42, pág. 17'}
];
const evalPRBankNuevo=[
  {term:'La prueba de conocimientos y aptitudes profesionales',def:'Parte que, al menos, incluye todo concurso de reclutamiento',k:'pr-prueba-conocimientos',fuente:'Guía (Aprende): Las cinco funciones y el concurso',tema:'ingr',norma:'Ley, art. 17, pág. 11'},
  {term:'Las Juntas de Selección',def:'Identifican y designan al docente que ocupará cada posición vacante',k:'pr-juntas-seleccion',fuente:'Guía (Aprende): La propiedad del puesto y el nombramiento',tema:'ingr',norma:'Ley, art. 22, pág. 12'},
  {term:'Cumplir las instrucciones de los superiores jerárquicos',def:'Obligación del personal, en lo relativo al desempeño de su puesto',k:'pr-instrucciones',fuente:'Guía (Aprende): Obligaciones del personal',tema:'debe',norma:'Ley, art. 9, numeral 4, pág. 4'},
  {term:'Usar copias y dictado como exclusivo procedimiento de enseñanza',def:'Prohibición a los docentes que añade el Reglamento',k:'pr-copias-dictado',fuente:'Guía (Aprende): Prohibiciones a los docentes',tema:'debe',norma:'Reglamento, art. 24, numeral 7, pág. 10'},
  {term:'La calamidad pública o doméstica',def:'Permiso por el tiempo que dure',k:'pr-calamidad',fuente:'Guía (Aprende): La tabla de días de los permisos',tema:'debe',norma:'Reglamento, art. 48, numeral 6, pág. 15'},
  {term:'La permuta',def:'Intercambio voluntario de empleos',k:'pr-permuta-define',fuente:'Guía (Aprende): Permutas: dos redacciones que no dicen lo mismo',tema:'movi',norma:'Ley, art. 27, pág. 13'},
  {term:'El expediente del docente que permuta en definitiva o es trasladado',def:'Se remite al nuevo centro educativo',k:'pr-expediente-remite',fuente:'Guía (Aprende): Revisión y expediente',tema:'movi',norma:'Reglamento, art. 121, pág. 23'},
  {term:'La evaluación participativa',def:'Corresponde a las juntas y a las comisiones',k:'pr-participativa-quien',fuente:'Guía (Aprende): Evaluación del desempeño: las dos partes',tema:'movi',norma:'Reglamento, art. 118, pág. 23'},
  {term:'La suspensión sin salario de treinta y un días a un año',def:'Sanción por falta muy grave, en la Ley',k:'pr-suspension-larga',fuente:'Guía (Aprende): Sanciones según la Ley',tema:'disc',norma:'Ley, art. 38, pág. 16'},
  {term:'Abandonar el cargo',def:'Está en la lista de faltas muy graves del Reglamento',k:'pr-abandonar',fuente:'Guía (Aprende): Faltas: leves, graves y muy graves',tema:'disc',norma:'Reglamento, art. 137, numeral 7, pág. 26'}
];

// ===================== PRUEBA DE PENSAMIENTO CRÍTICO =====================
// Los casos son sanciones que se aplicaron mal por lo mismo: de
// palabra, en público y sin el procedimiento que mandan la Ley y el
// Reglamento. Todas las situaciones son inventadas. La pauta del caso
// es la misma para los tres casos del banco: por eso tienen la misma
// forma (una autoridad que sanciona por su cuenta y un docente que no
// sabe de qué se le acusa).
// En las pautas, lo que va en MAYÚSCULAS es lo que el examinado debe
// escribir: la sonda de pistas lo lee así. Por eso «Ley» y
// «Reglamento» van como siempre y ningún artículo va en mayúsculas.
const critTextos={
  caso:'Caso de análisis: una sanción que no se aplicó como mandan la Ley y el Reglamento',
  decision:'Toma de decisiones: ¿qué hace usted?',
  decisionPregunta:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno, qué artículo de la Ley o del Reglamento lo respalda y qué haría primero.',
  decisionPreguntaHoja:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno y qué artículo de la Ley o del Reglamento lo respalda.',
  comparacionPregunta:'1. ¿Qué dice el texto de cada caso? 2. ¿En qué se parecen? 3. ¿En qué detalle está la diferencia?'
};
const critCaseBank=[
  {k:'ca-suspension-de-palabra',txt:'En un centro inventado, una autoridad se entera de que un docente faltó a sus obligaciones y, ese mismo día, le anuncia delante del personal que queda suspendido sin salario por quince días. No le entrega nada por escrito, no lo cita a ninguna audiencia y no escucha sus razones. El docente se entera de los hechos que se le atribuyen por lo que comentan sus compañeros.'},
  {k:'ca-traslado-de-palabra',txt:'En un centro inventado, tras una discusión con un padre de familia, una autoridad le dice a una docente, en plena reunión de personal, que desde el lunes queda trasladada a un puesto inferior en otra comunidad. No hay notificación escrita, ni audiencia, ni documento alguno que ordene el movimiento. La docente pregunta de qué se le acusa y nadie se lo dice.'},
  {k:'ca-multa-sin-tramite',txt:'En un centro inventado, una autoridad decide por su cuenta que se le descuente una parte del sueldo a un docente que no entregó a tiempo unos informes. Lo regaña frente a sus alumnos, no le notifica nada por escrito y no le da oportunidad de explicar por qué se atrasó. El docente ve el descuento y no sabe ante quién reclamar.'}
];
const critCaseQuestions=[
  '1. ¿Qué reglas de la Ley y del Reglamento se dejaron de cumplir?',
  '2. ¿Qué dicen los dos textos sobre lo que se hizo? Cite el artículo y la página.',
  '3. ¿A quién perjudica y por qué?',
  '4. ¿Qué haría usted si dirigiera ese centro? Proponga tres acciones, en orden.',
];
const critCaseGuides=[
  'Se dejó de lado el procedimiento: la notificación por escrito de los hechos, la citación y la audiencia de descargos. Se llamó la atención en público. Y no consta que la sanción la decidiera quien el Reglamento señala para una falta de esa clase.',
  'Para las faltas graves y muy graves, el procedimiento incluye siempre una audiencia de descargo (Ley, art. 39, pág. 16). Toda sanción se aplica una vez escuchadas las razones y descargos del inculpado (Reglamento, art. 145, pág. 28). Antes se notifican por escrito los hechos y se cita a la audiencia (Reglamento, art. 146, pág. 28), que se celebra con dos testigos dentro de los siete días hábiles siguientes a la notificación (Reglamento, art. 147, pág. 28). El Reglamento prohíbe a las autoridades amonestar públicamente al personal bajo su responsabilidad (art. 23, numeral 13, pág. 9). Las penas por faltas graves las impone el Director Distrital y las muy graves el Director Departamental o través de la Sub-Gerencia de Recursos Humanos Docentes (Reglamento, art. 143, pág. 28). Y todo movimiento por traslado requiere la emisión del acuerdo respectivo (Reglamento, art. 114, pág. 22).',
  'Al docente, porque se le sanciona sin saber de qué se le acusa y sin poder defenderse: tiene derecho a ser sancionado mediante un procedimiento legal (Ley, art. 13, numeral 14, pág. 9). Al centro, porque quien fue despedido o sancionado sin justificación tiene derecho a ser reintegrado y al pago de sus sueldos (Ley, art. 13, numeral 22, pág. 10), y la falta queda sin corregir. Y a los educandos, que pierden a su docente sin que nadie haya organizado su atención.',
  'Respuesta abierta: por ejemplo, detener lo que se hizo de palabra; poner los hechos por escrito y pasarlos a quien corresponde según la clase de falta; y cuidar que se cite al docente a la audiencia de descargos dentro del plazo.',
];
const critErrorBank=[
  {k:'er-permuta-y-movimiento',txt:'"La permuta la puede ordenar la autoridad aunque los docentes no quieran. Y un docente puede ser trasladado cada tres meses si hace falta".',g1:'la permuta es un intercambio VOLUNTARIO de empleos de igual nivel (Ley, art. 27, pág. 13).',g2:'una misma persona no puede ser objeto de movimiento laboral antes de un AÑO desde el anterior, más que por obtener el concurso o como medida disciplinaria (Ley, art. 29, págs. 13 y 14).'},
  {k:'er-evaluacion-y-revision',txt:'"La evaluación del docente la hace solo el titular del centro y vale el cien por ciento. Y si el docente no está conforme, tiene un semestre para pedir que se la revisen".',g1:'la institucional vale el CINCUENTA por ciento; la otra mitad es la participativa (Reglamento, arts. 116 a 118, pág. 23).',g2:'la revisión se solicita en DIEZ días hábiles posteriores a la notificación (Reglamento, art. 120, pág. 23).'},
  {k:'er-leve-y-prescripcion',txt:'"Por una falta leve se puede suspender al docente sin salario. Y una falta se puede sancionar aunque la autoridad competente la conozca desde hace dos años".',g1:'las sanciones por faltas leves son las tres AMONESTACIONES (Ley, art. 36, pág. 16).',g2:'las faltas y sanciones prescriben en NOVENTA días a partir del conocimiento por la autoridad competente, salvo que tengan anexa responsabilidad civil, penal o especial (Ley, art. 41, pág. 17).'}
];
const critDecisionBank=[
  'Un docente del centro que usted dirige le pide permiso porque murió su abuela, que será sepultada en otro municipio. Ya usó veinticinco días de permisos especiales en el año. Puede negarle el permiso porque «ya pidió demasiados», puede darle dos semanas porque el caso lo conmueve, o puede aplicar la tabla, contar los días que lleva acumulados y dejar organizada la atención de sus alumnos.',
  'Dos docentes de su centro discuten a gritos frente a los alumnos. Usted está convencido de que es una falta grave. Puede suspenderlos usted mismo sin salario para dar ejemplo, puede dejarlo pasar para no tener problemas, o puede poner los hechos por escrito y pasarlos a quien el Reglamento señala para esa clase de falta, cuidando que se les escuche.',
  'Una docente de su centro y un docente de otro centro del mismo departamento quieren permutar por dos años. Le piden que usted «lo arregle» con una nota firmada en los dos centros para empezar el lunes. Puede firmar la nota, puede negarse sin explicar nada, o puede orientarlos sobre quién autoriza la permuta, qué documento la respalda y qué pasa al terminar el plazo según cada texto.',
];
const critDecisionGuide='No hay una sola respuesta correcta. Se valora que quien responde diga qué gana y qué arriesga con cada camino y que cite el artículo que lo respalda (por ejemplo: por la muerte de parientes dentro del cuarto grado de consanguinidad o segundo de afinidad no comprendidos en el numeral 3, la tabla concede tres días calendario, y los permisos acumulados no pueden exceder de los 30 días, Reglamento, art. 48, págs. 14 y 15; quien califica cada caso y otorga el permiso es «la autoridad inmediata superior», Reglamento, art. 48, pág. 15, y a usted le corresponde solo si lo es para ese docente; las penas por faltas graves las impone el Director Distrital, Reglamento, art. 143, pág. 28, y siempre con audiencia de descargo, Ley, art. 39, pág. 16; y la permuta entre docentes de un mismo departamento la autoriza el Director Departamental de Educación, Reglamento, art. 107, págs. 21 y 22, con la emisión del acuerdo respectivo, Reglamento, art. 114, pág. 22).';
const critCompareBank=[
  {k:'co-permuta-ley-reglamento',a:'«Dos docentes permutaron por cuatro años. Al terminar, cada uno sigue donde está y dicen que la permuta ya es definitiva».',b:'«Dos docentes permutaron por un año. Al terminar, se les recuerda que deben volver a sus puestos anteriores».',ga:'es lo que dice la Ley: las permutas temporales se autorizan por períodos desde uno a cuatro años y después de este término se convierten en definitivas (Ley, art. 27, pág. 13).',gb:'es lo que dice el Reglamento: al concluir la permuta temporal, los permutados están obligados a reintegrarse a sus puestos anteriores; de no hacerlo, la permuta se considera definitiva (Reglamento, art. 106, pág. 21).',gr:'Se parecen en que las dos hablan de la permuta temporal, con un máximo de cuatro años. La diferencia está en lo que pasa al terminar: la Ley dice que se convierte en definitiva; el Reglamento manda reintegrarse y solo la considera definitiva si no lo hacen. Las dos redacciones no dicen lo mismo y no se igualan.'},
  {k:'co-leve-y-grave',a:'«Un docente llega una mañana con visible retraso».',b:'«Un docente se niega a concurrir a las sesiones para las que fue debidamente convocado dentro de su horario de trabajo».',ga:'está en la lista de faltas leves (Reglamento, art. 135, numeral 4, pág. 25); las penas por faltas leves las impone su jefe inmediato superior (Reglamento, art. 142, pág. 28).',gb:'está en la lista de faltas graves (Reglamento, art. 136, numeral 3, pág. 25); las penas por faltas graves las impone el Director Distrital (Reglamento, art. 143, pág. 28), con audiencia de descargo (Ley, art. 39, pág. 16).',gr:'Se parecen en que las dos son faltas que el Reglamento enumera y en que toda medida disciplinaria se aplica una vez escuchadas las razones del inculpado (Reglamento, art. 145, pág. 28). La diferencia está en la clase de falta, y con ella cambian la sanción y quién la impone.'},
  {k:'co-la-ley-y-el-141',a:'«Una hoja de estudio dice: las tres sanciones de las faltas muy graves están en el artículo 38 de la Ley».',b:'«Otra hoja de estudio dice: las tres sanciones de las faltas muy graves están en el artículo 141 del Reglamento».',ga:'es correcta: la Ley enumera tres, la suspensión sin salario de treinta y un días a un año, el traslado a un puesto de menor jerarquía y una tercera que es la más severa (Ley, art. 38, pág. 16).',gb:'no es correcta: el Reglamento imprime dos artículos con ese número; el primero repite las tres amonestaciones y el segundo trae solo la suspensión y el traslado, y se corta ahí (Reglamento, art. 141, pág. 28).',gr:'Se parecen en que las dos hablan de las faltas muy graves. La diferencia está en la fuente que citan: la Ley sí trae las tres sanciones; el Reglamento, en su segundo artículo de ese número, se corta después de la segunda y no imprime la tercera.'}
];
const critCauseBank=[
  {k:'cau-sin-reciprocidad',cause:'En el país de origen de una docente extranjera no hay trato recíproco con los docentes hondureños.',guide:'No puede ingresar a la carrera docente.'},
  {k:'cau-seis-meses',cause:'Un docente ingresó legalmente a un puesto y lo ocupó más de medio año seguido.',guide:'Tiene derecho a ocupar en propiedad un puesto de igual nivel, sin repetir la selección.'},
  {k:'cau-proyecto-bajo',cause:'Al evaluar el proyecto de mejoras de una directora, los resultados son inferiores a los estándares.',guide:'Está obligada a replantear el proyecto original o a formular uno nuevo.'},
  {k:'cau-sepelio-fuera',cause:'El hermano de un docente es sepultado fuera del domicilio del docente.',guide:'Se le conceden días calendario adicionales.'},
  {k:'cau-no-reintegrarse',cause:'Al concluir una permuta temporal, los permutados no vuelven a sus puestos anteriores.',guide:'La permuta se considera definitiva y se declara de oficio.'},
  {k:'cau-reincide-leve',cause:'Un docente reincide en una falta leve.',guide:'La reincidencia de una falta leve está en la lista de las graves.'}
];
const critEffectBank=[
  {k:'ef-licencia-automatica',effect:'Un docente trasladado goza automáticamente de licencia en su puesto de origen.',guide:'La vacante que cubrió con el traslado era temporal.'},
  {k:'ef-expediente-remitido',effect:'El expediente de una docente llega a un centro educativo nuevo.',guide:'Hubo permuta definitiva o traslado.'},
  {k:'ef-calificacion-final',effect:'Un docente recibe una sola calificación final de su evaluación.',guide:'Se sumaron la evaluación institucional y la participativa.'},
  {k:'ef-revision',effect:'El órgano que evaluó a un docente vuelve a mirar su evaluación.',guide:'El docente solicitó revisión dentro del término.'},
  {k:'ef-ya-no-sanciona',effect:'Una falta que la autoridad competente conocía ya no puede sancionarse.',guide:'Pasó el plazo y prescribió.'},
  {k:'ef-secretario',effect:'En una escuela primaria de primera clase, un docente del mismo centro hace de Secretario.',guide:'Se le asignó de acuerdo a la disponibilidad del centro y a la presupuestaria.'},
  {k:'ef-responsabilidad',effect:'A un funcionario se le deduce responsabilidad administrativa.',guide:'Dejó, a sabiendas, de aplicar el trámite por faltas.'}
];

// ===================== TEMAS =====================
// Los cuatro temas de la misión. Con ellos reparte sus preguntas el
// diagnóstico y dice el panel de «qué falta» de qué tema es cada fallo.
// `seccion` es la tarjeta de la guía de estudio donde empieza el tema;
// `normas` dice los artículos y las páginas de cada texto que abarca.
const temasDirectiva=[
  {id:'ingr',nombre:'Ingreso, concurso y Directiva Docente del centro',emoji:'🚪',seccion:'Guía (Aprende): Ingreso a la carrera docente',normas:'Ley, arts. 7, 8 y 16 a 24, págs. 3, 4, 11 y 12; Reglamento, arts. 62 a 65, págs. 16 y 17'},
  {id:'debe',nombre:'Obligaciones, prohibiciones, licencias y permisos',emoji:'📋',seccion:'Guía (Aprende): Obligaciones del personal',normas:'Ley, arts. 9 a 13, págs. 4 a 10; Reglamento, arts. 23, 24, 48, 49 y 59, págs. 9, 10 y 14 a 16'},
  {id:'movi',nombre:'Ascensos, permutas, traslados y evaluación',emoji:'🔄',seccion:'Guía (Aprende): Ascensos',normas:'Ley, arts. 26 a 31 y 70, págs. 13, 14, 25 y 26; Reglamento, arts. 102 a 122, 223 y 224, págs. 21 a 23 y 38'},
  {id:'disc',nombre:'Faltas, sanciones y procedimiento',emoji:'⚖️',seccion:'Guía (Aprende): Faltas: leves, graves y muy graves',normas:'Ley, arts. 35 a 42, págs. 15 a 17; Reglamento, arts. 134 a 148, págs. 24 a 28'}
];

// ===================== DIAGNÓSTICO DE ENTRADA =====================
// Cuarenta preguntas mixtas, diez por tema: verdadero o falso (`vf`),
// selección (`sel`) y completar (`comp`). No son las del examen: aquí
// se pregunta el dato de frente, para saber qué se trae antes de
// estudiar. Cada una dice su `tema` y su `norma` (texto, artículo y
// página); con eso el diagnóstico le dice a quien estudia qué le falta
// y dónde está.
const diagnosticoBanco=[
  // ── Tema 1 · Ingreso, concurso y Directiva Docente del centro ──
  {k:'dg-a-01',tema:'ingr',tipo:'sel',q:'¿Cuál es el primer requisito que la Ley pide para ingresar a la carrera docente?',o:['Tener título universitario','Ser hondureño por nacimiento','Vivir en el municipio del centro','Haber dirigido un centro'],a:1,norma:'Ley, art. 7, numeral 1, pág. 3'},
  {k:'dg-a-02',tema:'ingr',tipo:'sel',q:'¿Cuál de estas es una de las cinco funciones que enumera el artículo 16 de la Ley?',o:['Directiva Municipal','Docente auxiliar','Técnica-Docente','Supervisión Auxiliar'],a:2,norma:'Ley, art. 16, pág. 11'},
  {k:'dg-a-03',tema:'ingr',tipo:'sel',q:'¿Quiénes constituyen la Directiva Docente en un centro educativo?',o:['Director, Sub-Director y Secretario','Director Departamental y Directores Distritales','Coordinadores, Jefaturas y Asistentes','Director y Consejo de Maestros'],a:0,norma:'Reglamento, art. 63, págs. 16 y 17'},
  {k:'dg-a-04',tema:'ingr',tipo:'sel',q:'¿Qué debe formular quien es seleccionado para un puesto de Directiva Docente?',o:['Un reglamento interno','Un presupuesto anual','Un informe de matrícula','Un proyecto de mejoras de calidad de los servicios'],a:3,norma:'Ley, art. 23, pág. 12'},
  {k:'dg-a-05',tema:'ingr',tipo:'vf',q:'Los docentes de otra nacionalidad pueden ingresar a la carrera docente si en su país de origen existe reciprocidad con los docentes hondureños.',a:true,norma:'Ley, art. 8, pág. 4'},
  {k:'dg-a-06',tema:'ingr',tipo:'vf',q:'El concurso general tiene validez por cuatro años.',a:false,norma:'Ley, art. 19, pág. 11'},
  {k:'dg-a-07',tema:'ingr',tipo:'vf',q:'Los Directores Distritales forman parte de la Directiva Docente del centro.',a:false,norma:'Reglamento, art. 63, págs. 16 y 17; Reglamento, art. 65, pág. 17'},
  {k:'dg-a-08',tema:'ingr',tipo:'comp',q:'Los concursos generales se efectúan cada ___.',a:'año',acc:['año','ano','un año','1 año'],norma:'Ley, art. 18, pág. 11'},
  {k:'dg-a-09',tema:'ingr',tipo:'comp',q:'Quien ingresó legalmente a un puesto y lo ocupó ___ meses consecutivos como mínimo tiene derecho a ocupar en propiedad un puesto de igual nivel.',a:'seis',acc:['seis','6'],norma:'Ley, art. 20, pág. 12'},
  {k:'dg-a-10',tema:'ingr',tipo:'comp',q:'El numeral 5 del artículo 7 de la Ley está impreso así: «Estar ___ en el Escalafón de la carrera docente».',a:'escrito',acc:['escrito'],norma:'Ley, art. 7, numeral 5, pág. 4'},
  // ── Tema 2 · Obligaciones, prohibiciones, licencias y permisos ──
  {k:'dg-b-01',tema:'debe',tipo:'sel',q:'¿A quiénes se dirigen las prohibiciones del artículo 11 de la Ley?',o:['A los alumnos','A los padres de familia','A las autoridades de las instituciones educativas','A los colegios magisteriales'],a:2,norma:'Ley, art. 11, pág. 6'},
  {k:'dg-b-02',tema:'debe',tipo:'sel',q:'¿Qué prohíbe a las autoridades el numeral 13 del artículo 23 del Reglamento?',o:['Amonestar públicamente al personal bajo su responsabilidad','Revisar la planificación','Convocar a reuniones','Pedir informes'],a:0,norma:'Reglamento, art. 23, numeral 13, pág. 9'},
  {k:'dg-b-03',tema:'debe',tipo:'sel',q:'¿Cuántos días concede la tabla por la muerte del cónyuge, los padres, los hijos o los hermanos?',o:['Tres días calendario','Seis días hábiles','Quince días hábiles','Nueve días calendario'],a:3,norma:'Reglamento, art. 48, numeral 3, pág. 14'},
  {k:'dg-b-04',tema:'debe',tipo:'sel',q:'¿Quién califica cada caso y otorga el permiso, según el cierre de la tabla?',o:['La Junta de Selección','La autoridad inmediata superior','El colegio magisterial','La sociedad de padres de familia'],a:1,norma:'Reglamento, art. 48, pág. 15'},
  {k:'dg-b-05',tema:'debe',tipo:'vf',q:'Los permisos especiales con goce de sueldo llegan hasta un total de treinta días en el curso del año.',a:true,norma:'Ley, art. 13, numeral 8, pág. 9'},
  {k:'dg-b-06',tema:'debe',tipo:'vf',q:'La licencia por asunto de carácter particular es con goce de sueldo.',a:false,norma:'Ley, art. 13, numeral 7, pág. 8'},
  {k:'dg-b-07',tema:'debe',tipo:'vf',q:'El Reglamento permite a las autoridades conceder permisos por un tiempo mayor a lo estipulado, si lo creen justo.',a:false,norma:'Reglamento, art. 23, numeral 8, pág. 9'},
  {k:'dg-b-08',tema:'debe',tipo:'comp',q:'Por enfermedad del docente, con la simple excusa por escrito, el permiso puede otorgarse hasta por ___ días hábiles.',a:'tres',acc:['tres','3'],norma:'Reglamento, art. 48, numeral 1, pág. 14'},
  {k:'dg-b-09',tema:'debe',tipo:'comp',q:'Por contraer matrimonio en primeras nupcias se conceden ___ días hábiles.',a:'seis',acc:['seis','6'],norma:'Reglamento, art. 48, numeral 5, págs. 14 y 15'},
  {k:'dg-b-10',tema:'debe',tipo:'comp',q:'La docente tiene derecho a una hora diaria para lactancia hasta que su hijo cumpla ___ meses.',a:'seis',acc:['seis','6'],norma:'Ley, art. 13, numeral 9, pág. 9'},
  // ── Tema 3 · Ascensos, permutas, traslados y evaluación ──
  {k:'dg-c-01',tema:'movi',tipo:'sel',q:'¿Qué es una permuta, según la Ley?',o:['Una sanción','Un intercambio voluntario de empleos de igual nivel','Un ascenso por concurso','Una licencia sin goce de sueldo'],a:1,norma:'Ley, art. 27, pág. 13'},
  {k:'dg-c-02',tema:'movi',tipo:'sel',q:'¿Qué requiere todo movimiento por ascenso, permuta, traslado o renuncia?',o:['Una asamblea de padres','Un nuevo concurso','La emisión del acuerdo respectivo','El visto bueno del personal'],a:2,norma:'Reglamento, art. 114, pág. 22'},
  {k:'dg-c-03',tema:'movi',tipo:'sel',q:'¿Quién tiene a su cargo la evaluación institucional del docente?',o:['El titular de la institución educativa o dependencia donde presta sus servicios','La sociedad de padres de familia','El colegio magisterial','Los alumnos'],a:0,norma:'Reglamento, art. 117, pág. 23'},
  {k:'dg-c-04',tema:'movi',tipo:'sel',q:'¿En qué plazo puede el docente solicitar revisión de su evaluación?',o:['Tres días hábiles','Treinta días','Un año','Diez días hábiles posteriores a su notificación'],a:3,norma:'Reglamento, art. 120, pág. 23'},
  {k:'dg-c-05',tema:'movi',tipo:'vf',q:'El traslado disciplinario se efectúa a un puesto inferior.',a:true,norma:'Ley, art. 28, pág. 13'},
  {k:'dg-c-06',tema:'movi',tipo:'vf',q:'La Ley permite mover a un docente de puesto a los tres meses de un movimiento anterior, por cualquier motivo.',a:false,norma:'Ley, art. 29, págs. 13 y 14'},
  {k:'dg-c-07',tema:'movi',tipo:'vf',q:'El Reglamento dice que, al concluir la permuta temporal, los permutados están obligados a reintegrarse a sus puestos anteriores.',a:true,norma:'Reglamento, art. 106, pág. 21'},
  {k:'dg-c-08',tema:'movi',tipo:'comp',q:'La evaluación en forma institucional tiene un valor del ___ %.',a:'50',acc:['50','cincuenta','50 %','50%'],norma:'Reglamento, art. 116, pág. 23'},
  {k:'dg-c-09',tema:'movi',tipo:'comp',q:'La Ley manda calificar a cada miembro del personal por lo menos ___ vez en el curso de un año.',a:'una',acc:['una','1','un'],norma:'Ley, art. 31, pág. 14'},
  {k:'dg-c-10',tema:'movi',tipo:'comp',q:'La permuta entre docentes de un mismo departamento la autoriza el Director ___ de Educación.',a:'Departamental',acc:['Departamental','departamental'],norma:'Reglamento, art. 107, págs. 21 y 22'},
  // ── Tema 4 · Faltas, sanciones y procedimiento ──
  {k:'dg-d-01',tema:'disc',tipo:'sel',q:'¿Cómo clasifica la Ley las faltas?',o:['Simples y dobles','Menores y mayores','Leves, graves y muy graves','Internas y externas'],a:2,norma:'Ley, art. 35, pág. 16'},
  {k:'dg-d-02',tema:'disc',tipo:'sel',q:'¿Cuál de estas es una sanción por falta grave?',o:['Amonestación oral privada','Destitución','Traslado a un puesto de menor jerarquía','Suspensión sin salario, desde ocho hasta treinta días'],a:3,norma:'Ley, art. 37, pág. 16'},
  {k:'dg-d-03',tema:'disc',tipo:'sel',q:'¿Quién aplica las sanciones por falta leve, según la Ley?',o:['La autoridad inmediata superior','La Junta Nacional de Evaluación','El colegio magisterial','La sociedad de padres de familia'],a:0,norma:'Ley, art. 39, pág. 16'},
  {k:'dg-d-04',tema:'disc',tipo:'sel',q:'¿Quién impone las penas por faltas muy graves, según el Reglamento?',o:['El jefe inmediato superior','El Director Departamental o través de la Sub-Gerencia de Recursos Humanos Docentes','El Secretario del centro','El Director Distrital'],a:1,norma:'Reglamento, art. 143, pág. 28'},
  {k:'dg-d-05',tema:'disc',tipo:'vf',q:'La Ley incluye la destitución entre las sanciones por faltas muy graves.',a:true,norma:'Ley, art. 38, pág. 16'},
  {k:'dg-d-06',tema:'disc',tipo:'vf',q:'El Reglamento imprime un solo artículo con el número 141.',a:false,norma:'Reglamento, art. 141, pág. 28'},
  {k:'dg-d-07',tema:'disc',tipo:'vf',q:'Para una falta grave, la audiencia de descargo es opcional.',a:false,norma:'Ley, art. 39, pág. 16'},
  {k:'dg-d-08',tema:'disc',tipo:'comp',q:'Según la Ley, las faltas y sanciones prescriben en ___ días a partir del conocimiento por la autoridad competente.',a:'noventa',acc:['noventa','90'],norma:'Ley, art. 41, pág. 17'},
  {k:'dg-d-09',tema:'disc',tipo:'comp',q:'La audiencia de descargos se verifica dentro de los ___ días hábiles siguientes a la notificación.',a:'siete',acc:['siete','7'],norma:'Reglamento, art. 147, pág. 28'},
  {k:'dg-d-10',tema:'disc',tipo:'comp',q:'La multa por falta grave va desde el cinco hasta el ___ por ciento del sueldo mensual.',a:'diez',acc:['diez','10'],norma:'Ley, art. 37, pág. 16'}
];

// ===================== LABORATORIO DEL DIRECTOR =====================
// Casos de director: «¿qué hace usted si…?». En los artículos de
// permisos, movimientos y sanciones que estudia esta misión, los dos
// textos no escriben «el director del centro»: escriben «autoridad
// inmediata superior», «jefe inmediato superior», «Director Distrital»
// o «Director Departamental». Por eso ningún caso afirma una función
// del director como norma: aplica una regla a una situación de un
// centro, con las palabras del texto, y `norma` dice el artículo y la
// página que la resuelve. Una sola opción lleva `ok:true`. El «Centro
// de Educación Básica Cerro Azul» no existe: es inventado, y la misión
// lo dice.
const laboratorioDirector={
  titulo:'Aplique la Ley y el Reglamento en su centro',
  intro:'Usted dirige el Centro de Educación Básica Cerro Azul, un centro inventado. En los artículos de permisos, movimientos y sanciones que estudia esta misión, los dos textos no escriben «el director del centro» para un centro oficial: escriben «autoridad inmediata superior», «jefe inmediato superior», «Director Distrital» o «Director Departamental». Aquí usted aplica esas reglas a situaciones del centro, sin cambiarles las palabras. Lea cada caso, decida qué haría usted y compare su decisión con el artículo que lo resuelve.',
  casos:[
    {k:'lab-reciprocidad',tema:'ingr',titulo:'Ley, art. 8 · Una docente de otro país',
     situacion:'Una docente guatemalteca que vive en la comunidad le pregunta si podría ingresar a la carrera docente en Honduras.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le digo que no: la carrera docente es solo para hondureños por nacimiento, sin excepción.',ok:false,porque:'El artículo 7 pide ser hondureño por nacimiento, pero el artículo 8 abre la puerta a los docentes centroamericanos y de otra nacionalidad.'},
       {t:'Le digo que la Ley lo permite siempre que en su país de origen exista reciprocidad con los docentes hondureños, y que queda sujeta a la Constitución y a las demás leyes del país.',ok:true,porque:'Es el artículo 8 de la Ley: los docentes centroamericanos y de otra nacionalidad podrán ingresar a la carrera docente, siempre que en su país de origen exista reciprocidad con los docentes hondureños.'},
       {t:'Le digo que sí, que basta con que yo la recomiende.',ok:false,porque:'Ninguno de los dos textos pone la recomendación de un director como requisito de ingreso: lo que la Ley pide es la reciprocidad.'}
     ],norma:'Ley, art. 8, pág. 4'},
    {k:'lab-seis-meses',tema:'ingr',titulo:'Ley, art. 20 · Seis meses en el puesto',
     situacion:'Un docente que ingresó legalmente a su puesto lleva siete meses consecutivos en él. Un compañero le dice que, si quiere la propiedad, tendrá que pasar otra vez por todo el proceso de selección.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le explico que, con seis meses consecutivos como mínimo, tiene derecho a ocupar en propiedad un puesto de igual nivel sin cumplir nuevamente los requisitos de selección.',ok:true,porque:'Es el artículo 20 de la Ley, con esas palabras.'},
       {t:'Le confirmo lo del compañero: la propiedad siempre exige repetir la selección.',ok:false,porque:'El artículo 20 dice lo contrario: sin cumplir nuevamente los requisitos de selección.'},
       {t:'Le digo que la propiedad se la doy yo, con una constancia del centro.',ok:false,porque:'El nombramiento no lo hace el centro: lo efectúa la Dirección Departamental de Educación o la subgerencia de Recursos Humanos Docentes, según el caso (Ley, art. 24, pág. 12).'}
     ],norma:'Ley, art. 20, pág. 12; Ley, art. 24, pág. 12'},
    {k:'lab-directiva-centro',tema:'ingr',titulo:'Reglamento, art. 63 · ¿Quiénes son la Directiva Docente?',
     situacion:'En una reunión, un padre de familia dice que el Director Distrital «es parte de la directiva docente de esta escuela» y que por eso debe firmar las actas del centro.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le doy la razón: el Director Distrital integra la Directiva Docente del centro.',ok:false,porque:'Los Directores Distritales están en la lista de la Directiva Departamental (Reglamento, art. 65, pág. 17), no en la del centro.'},
       {t:'Le digo que la Directiva Docente del centro soy solo yo.',ok:false,porque:'El artículo 63 enumera tres: Director, Sub-Director y Secretario.'},
       {t:'Aclaro que la Directiva Docente en un centro educativo la constituyen el Director, el Sub-Director y el Secretario, y que la Directiva Departamental es otra.',ok:true,porque:'Es el artículo 63 del Reglamento, que los numera 4, 5 y 6. La Directiva Departamental está en el artículo 65.'}
     ],norma:'Reglamento, art. 63, págs. 16 y 17; Reglamento, art. 65, pág. 17'},
    {k:'lab-proyecto-mejoras',tema:'ingr',titulo:'Ley, art. 23 · El proyecto de mejoras',
     situacion:'Usted acaba de ingresar al puesto de Director. Un colega le dice que el proyecto de mejoras «es un papel que nadie revisa» y que puede dejarlo para después.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo dejo para cuando alguien lo pida.',ok:false,porque:'El artículo 23 dice que el personal seleccionado para la Directiva Docente «deberá formular» el proyecto: es un deber.'},
       {t:'Formulo el proyecto de mejoras de calidad de los servicios en el marco de mis funciones legales y busco la asistencia que la Ley señala.',ok:true,porque:'Es el artículo 23 de la Ley: en la formulación y la ejecución, el docente es asistido por la Dirección General de Evaluación de la Calidad de la Educación y la Dirección Departamental respectiva.'},
       {t:'Copio el proyecto de otro centro y lo entrego igual.',ok:false,porque:'El proyecto se evalúa por sus resultados: si son inferiores a los estándares, la Ley obliga a replantear el original o a formular uno nuevo.'}
     ],norma:'Ley, art. 23, pág. 12'},
    {k:'lab-amonestar',tema:'debe',titulo:'Reglamento, art. 23 · Llamar la atención',
     situacion:'Una docente llegó hoy con visible retraso. En la reunión de personal, varios esperan que usted le llame la atención delante de todos «para que sirva de ejemplo».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le llamo la atención frente a todo el personal.',ok:false,porque:'El numeral 13 del artículo 23 prohíbe a las autoridades amonestar públicamente al personal bajo su responsabilidad. Llamar la atención de los subalternos en público, hiriendo su dignidad, está además en la lista de faltas muy graves (Reglamento, art. 137, numeral 9, pág. 26).'},
       {t:'No digo nada, ni en público ni en privado.',ok:false,porque:'Quien, a sabiendas, deja de aplicar el trámite por faltas y la sanción que corresponda incurre en responsabilidad administrativa (Ley, art. 42, pág. 17).'},
       {t:'Hablo con ella en privado.',ok:true,porque:'Presentarse con visible retraso está en la lista de faltas leves (Reglamento, art. 135, numeral 4, pág. 25) y la primera sanción por falta leve es la amonestación oral privada (Ley, art. 36, pág. 16). La Ley dice que las sanciones por falta leve las aplica «la autoridad inmediata superior» (art. 39, pág. 16): si usted lo es para esa docente, le corresponde. Lo que el Reglamento prohíbe es amonestar públicamente. Y si la falta se repitiera, «La reincidencia de una falta leve» está en la lista de las graves (Reglamento, art. 136, numeral 20, pág. 26).'}
     ],norma:'Reglamento, art. 23, numeral 13, pág. 9; Ley, art. 36, pág. 16'},
    {k:'lab-calificaciones',tema:'debe',titulo:'Ley, art. 11 · Las calificaciones',
     situacion:'Un padre de familia influyente le pide que haga que el docente de Matemáticas le suba la nota a su hijo para que no repruebe.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Me niego y le explico al padre que la Ley y el Reglamento lo prohíben.',ok:true,porque:'La Ley prohíbe a las autoridades inducir al docente a la comisión de irregularidades en los exámenes, calificaciones y libros de registro (art. 11, numeral 2, pág. 6). El Reglamento les prohíbe alterar o exigir a los docentes que alteren las calificaciones de los alumnos (art. 23, numeral 14, pág. 9) y lo pone además en la lista de faltas muy graves (art. 137, numeral 8, pág. 26).'},
       {t:'Le pido al docente que revise la nota «con buena voluntad».',ok:false,porque:'Eso es inducir al docente a una irregularidad en las calificaciones: lo prohíbe el numeral 2 del artículo 11 de la Ley.'},
       {t:'Cambio yo mismo la nota en el cuadro.',ok:false,porque:'Alterar las calificaciones de los alumnos está prohibido a las autoridades (Reglamento, art. 23, numeral 14, pág. 9).'}
     ],norma:'Ley, art. 11, numeral 2, pág. 6; Reglamento, art. 23, numeral 14, pág. 9'},
    {k:'lab-sepelio',tema:'debe',titulo:'Reglamento, art. 48 · Permiso por duelo',
     situacion:'Un docente le avisa que murió su madre y que será sepultada en otro departamento, fuera de su domicilio. Pide permiso.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le doy tres días, que es lo que se acostumbra.',ok:false,porque:'Tres días calendario son para otros parientes (numeral 4). Por la madre, la tabla concede nueve, más tres si es sepultada fuera del domicilio.'},
       {t:'Aplico la tabla: nueve días calendario y, por ser sepultada fuera de su domicilio, tres días calendario adicionales. Dejo organizada la atención de sus alumnos.',ok:true,porque:'Es el numeral 3 de la tabla del artículo 48. El cierre del artículo dice que «la autoridad inmediata superior» califica cada caso y otorga el permiso, tomando las medidas necesarias para asegurar la atención del educando. Si usted es esa autoridad para el docente, eso le corresponde.'},
       {t:'Le digo que se tome el mes entero y después vemos.',ok:false,porque:'El Reglamento prohíbe a las autoridades conceder permisos por un tiempo mayor a lo estipulado (art. 23, numeral 8, pág. 9), y los permisos acumulados no pueden exceder de los 30 días.'}
     ],norma:'Reglamento, art. 48, numeral 3, pág. 14; Reglamento, art. 48, pág. 15'},
    {k:'lab-tope-treinta',tema:'debe',titulo:'Reglamento, art. 48 · El tope del año',
     situacion:'Una docente que ya lleva 29 días de permisos especiales este año le pide dos días hábiles para un trámite en el municipio de su domicilio.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Se los doy: para trámites la tabla da dos días hábiles.',ok:false,porque:'La tabla da dos días hábiles, pero su último párrafo pone el tope: los permisos acumulados no pueden exceder de los 30 días.'},
       {t:'Se lo niego todo porque ya pidió demasiado.',ok:false,porque:'Todavía le queda un día dentro del tope de 30.'},
       {t:'Reviso los días que lleva: con 29 acumulados, solo cabe un día más dentro del tope de 30.',ok:true,porque:'En ningún caso los permisos acumulados por estos conceptos podrán exceder de los 30 días a que se refiere el numeral 8 del artículo 13 de la Ley.'}
     ],norma:'Reglamento, art. 48, pág. 15; Ley, art. 13, numeral 8, pág. 9'},
    {k:'lab-un-anio',tema:'movi',titulo:'Ley, art. 29 · Otro traslado',
     situacion:'Un docente que llegó trasladado a su centro hace cinco meses le pide que apoye su solicitud de un nuevo traslado, porque encontró una plaza más cerca de su casa.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le explico que una misma persona no puede ser objeto de movimiento laboral antes de un año desde el anterior, salvo que obtenga el concurso o se le aplique como medida disciplinaria.',ok:true,porque:'Es el último párrafo del artículo 29 de la Ley. El impreso dice «antes de (1) año» y «diciplinaria».'},
       {t:'Firmo una nota de apoyo: si hay plaza, hay traslado.',ok:false,porque:'El artículo 29 pone un año entre un movimiento y otro.'},
       {t:'Le digo que lo arregle con el director del otro centro.',ok:false,porque:'Las solicitudes de traslado las resuelve la autoridad competente y cuando existan las plazas vacantes (Reglamento, art. 111, pág. 22); y antes de un año la Ley no lo permite.'}
     ],norma:'Ley, art. 29, págs. 13 y 14'},
    {k:'lab-permuta',tema:'movi',titulo:'Reglamento, arts. 107 y 114 · La permuta',
     situacion:'Una docente de su centro y un docente de otro centro del mismo departamento se pusieron de acuerdo para permutar. Le piden a usted una nota para empezar el lunes.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Firmo la nota junto con el director del otro centro y que empiecen.',ok:false,porque:'El artículo 107 no da esa autorización a los directores de los centros: la da el Director Departamental de Educación.'},
       {t:'Les digo que las permutas están prohibidas.',ok:false,porque:'La permuta es un derecho de los docentes (Ley, art. 13, numeral 11, pág. 9) y la Ley la define como un intercambio voluntario de empleos de igual nivel (art. 27, pág. 13).'},
       {t:'Les explico que, por ser del mismo departamento, la permuta la autoriza el Director Departamental de Educación, y que todo movimiento requiere la emisión del acuerdo respectivo.',ok:true,porque:'Reglamento, art. 107: será autorizada por el Director Departamental de Educación. Art. 105: toda permuta se realiza previo dictamen y aprobación de la autoridad competente. Art. 114: requiere la emisión del acuerdo respectivo.'}
     ],norma:'Reglamento, art. 107, págs. 21 y 22; Reglamento, art. 114, pág. 22'},
    {k:'lab-evaluacion',tema:'movi',titulo:'Reglamento, arts. 116 y 117 · Las dos partes',
     situacion:'Llega el momento de evaluar al personal. Un docente le dice: «Al final, la nota la pone usted solo».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le doy la razón: mi evaluación es la calificación final.',ok:false,porque:'La institucional vale 50 %. La otra mitad es la participativa.'},
       {t:'Le explico que la evaluación institucional, a cargo del titular de la institución, vale 50 %, y que la participativa vale el otro 50 %.',ok:true,porque:'Reglamento, art. 116: institucional 50 % y participativa 50 %; la suma es la calificación final. Art. 117: la institucional está a cargo del titular de la institución educativa o dependencia. Art. 118: la participativa corresponde a las juntas y a las comisiones de evaluación.'},
       {t:'Le digo que yo no evalúo: eso es solo de las juntas.',ok:false,porque:'La evaluación institucional está a cargo del titular de la institución educativa donde presta sus servicios el docente.'}
     ],norma:'Reglamento, arts. 116 a 118, pág. 23'},
    {k:'lab-revision',tema:'movi',titulo:'Reglamento, art. 120 · La revisión',
     situacion:'Hace seis días hábiles se notificó a una docente el resultado de su evaluación. Ella considera que la perjudicaron y le pregunta qué puede hacer.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le digo que tiene derecho a solicitar revisión ante el órgano que practicó la evaluación, y que le quedan cuatro días hábiles del término de diez.',ok:true,porque:'Reglamento, art. 120: revisión ante el órgano que practicó la evaluación, en el término de diez días hábiles posteriores a su notificación.'},
       {t:'Le digo que ya no hay nada que hacer.',ok:false,porque:'Todavía está dentro del término de diez días hábiles.'},
       {t:'Le digo que espere a la evaluación del año siguiente.',ok:false,porque:'El artículo 120 le da un derecho con plazo: si espera, el término se vence.'}
     ],norma:'Reglamento, art. 120, pág. 23'},
    {k:'lab-falta-grave',tema:'disc',titulo:'Reglamento, art. 143 · Una falta grave',
     situacion:'Un docente se niega a concurrir a las sesiones para las que fue debidamente convocado dentro de su horario de trabajo. Usted considera que es una falta grave y quiere que se sancione.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo suspendo yo mismo ocho días sin salario.',ok:false,porque:'El Reglamento dice que las penas por faltas graves las impone el Director Distrital (art. 143, pág. 28). La Ley dice que corresponde a la administración departamental o central de recursos humanos (art. 39, pág. 16).'},
       {t:'Lo dejo pasar para no tener problemas.',ok:false,porque:'Quien, a sabiendas, deja de aplicar el trámite por faltas incurre en responsabilidad administrativa (Ley, art. 42, pág. 17).'},
       {t:'Pongo los hechos por escrito y los paso a quien el Reglamento señala: las penas por faltas graves las impone el Director Distrital.',ok:true,porque:'Negarse a concurrir a las sesiones y actos está en la lista de faltas graves (Reglamento, art. 136, numeral 3, pág. 25). Reglamento, art. 143: las penas por faltas graves las impondrá el Director Distrital. Ley, art. 39: por falta grave y muy grave corresponde a la administración departamental o central de recursos humanos.'}
     ],norma:'Reglamento, art. 143, pág. 28; Ley, art. 39, pág. 16'},
    {k:'lab-audiencia',tema:'disc',titulo:'Reglamento, arts. 146 y 147 · La audiencia',
     situacion:'A un docente de su centro se le notificaron por escrito los hechos de una falta grave. Él le pregunta a usted qué viene ahora y cuándo.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le digo que la sanción llega sin más trámite.',ok:false,porque:'Para las faltas graves y muy graves, el procedimiento incluye siempre una audiencia de descargo (Ley, art. 39, pág. 16).'},
       {t:'Le explico que debe ser citado a una audiencia de descargos, con dos testigos, uno nominado por la dependencia administrativa y otro por él, dentro de los siete días hábiles siguientes a la notificación.',ok:true,porque:'Reglamento, art. 146: el mismo oficio que notifica los hechos lo cita, con lugar, fecha y hora. Art. 147: la audiencia se celebra con el docente y dos testigos nominados, dentro de los siete (7) días hábiles siguientes a la notificación.'},
       {t:'Le digo que tiene un año para defenderse.',ok:false,porque:'El plazo de la audiencia es de siete días hábiles desde la notificación.'}
     ],norma:'Reglamento, arts. 146 y 147, pág. 28'},
    {k:'lab-prescripcion',tema:'disc',titulo:'Ley, art. 41 · Noventa días',
     situacion:'Al ordenar papeles, usted encuentra que la autoridad competente conoció hace cinco meses una falta de un docente y nunca inició el trámite. La falta no tiene anexa responsabilidad civil, penal ni especial.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Pido que se sancione ahora mismo.',ok:false,porque:'Las faltas y sanciones prescriben en noventa (90) días a partir del conocimiento por la autoridad competente.'},
       {t:'Guardo el papel para usarlo cuando convenga.',ok:false,porque:'El plazo corre desde el conocimiento por la autoridad competente y ya pasó: no se guarda para después.'},
       {t:'Reconozco que la falta prescribió a los noventa días del conocimiento por la autoridad competente, y recuerdo que dejar de aplicar el trámite a sabiendas trae responsabilidad administrativa.',ok:true,porque:'Ley, art. 41: prescriben en noventa (90) días, excepto cuando tengan anexa responsabilidad civil, penal o especial. Ley, art. 42: quien a sabiendas deja de aplicar el trámite incurre en responsabilidad administrativa. El Reglamento, art. 159, da a la autoridad nominadora treinta (30) días hábiles: con cualquiera de los dos plazos, cinco meses ya pasaron.'}
     ],norma:'Ley, art. 41, pág. 17; Ley, art. 42, pág. 17; Reglamento, art. 159, pág. 30'},
    {k:'lab-dos-141',tema:'disc',titulo:'Ley, art. 38, y Reglamento, art. 141 · Las muy graves',
     situacion:'En el círculo de estudio para el concurso, un compañero asegura que las tres sanciones de las faltas muy graves «están completas en el artículo 141 del Reglamento».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Corrijo la cita: las tres sanciones de las faltas muy graves están en el artículo 38 de la Ley. El Reglamento imprime dos artículos 141: el primero repite las tres amonestaciones y el segundo trae solo la suspensión y el traslado.',ok:true,porque:'Ley, art. 38: suspensión sin salario de treinta y un días a un año, traslado a un puesto de menor jerarquía y destitución. El Reglamento imprime dos veces «ARTÍCULO 141» y el segundo se corta después del traslado: no imprime la destitución.'},
       {t:'Lo copio así en mi cuaderno.',ok:false,porque:'El Reglamento imprime dos artículos 141 y ninguno de los dos trae completas las tres sanciones de la Ley.'},
       {t:'Digo que entonces la tercera sanción no existe en ninguna parte.',ok:false,porque:'Sí existe: es el numeral 3 del artículo 38 de la Ley.'}
     ],norma:'Ley, art. 38, pág. 16; Reglamento, art. 141, pág. 28'}
  ]
};
