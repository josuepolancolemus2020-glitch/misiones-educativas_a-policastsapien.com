/* ============================================================
   M.E.T.A.S · Misión «D14 · Evaluación de los aprendizajes y
   Acuerdo 0158-SE-2025» · CONTENIDO
   ------------------------------------------------------------
   Aquí solo hay datos: lo que la misión dice, pregunta y guarda. Ni
   una función. Quien pinta las pantallas, lleva el XP y arma el examen
   es el motor compartido (js/motor-mision.js). El laboratorio, el
   diagnóstico y el panel de «qué falta para el 100 %» los pinta
   js/d14-evaluacion-0158-propio.js con los datos de aquí.

   Para corregir un dato de esta misión se toca ESTE archivo y nada más.

   ► PARA QUIÉN ES. Para el docente que se prepara para el Concurso de
     Directiva Docente. Es una Misión del maestro: se abre desde la
     Zona Docente (js/tools/formacion-docente.js, área «directiva») y
     lleva el candado de js/solo-docente.js. No está en el catálogo del
     alumno (js/data/misiones.js) ni en ninguna ruta: lo vigila
     `_dev/verifica-directiva-d14.js`. Se habla de usted.

   ► DE DÓNDE SALE CADA COSA. De UNA sola fuente, guardada en
     `_dev/leyes/acuerdo-0158-se-2025-evaluacion-ponderacion.pdf`: el
     Acuerdo No. 0158-SE-2025 de la Secretaría de Educación, fechado en
     Tegucigalpa, M.D.C., el 06 de febrero de 2025 y publicado en La
     Gaceta núm. 36,777 del jueves 27 de febrero de 2025, Sección A,
     páginas A. 1 a A. 8. Cada dato de aquí se miró en la imagen de la
     página, no en la capa de texto: las tablas del original son
     imágenes y la capa de texto las trae revueltas.
     Cada pregunta lleva en `norma` el punto, el numeral y la página de
     La Gaceta («Acuerdo 0158-SE-2025, TERCERO, B, numeral 1, pág. 4»).
     La página es la de la Sección A («A. 4»), que coincide con la hoja
     del PDF. La sonda comprueba que cada página citada sea de la parte
     que se nombra.

   ► SOLO EL ACUERDO. La página 8 trae en su columna derecha el Acuerdo
     SEDS 1057-2024, que es de otra Secretaría y NO es fuente. Tampoco
     se cita aquí el texto de los artículos 137 y 159 del Reglamento
     General de la Ley Fundamental de Educación más allá de lo que el
     propio acuerdo copia en sus considerandos.

   ► LAS PALABRAS DEL ACUERDO, COMO ESTÁN IMPRESAS.
     · En Básica la nota mínima se exige «en cada una de las áreas
       curriculares y los campos de conocimiento» (B, numeral 2). En
       Media, «en cada uno de los espacios curriculares del plan de
       estudio» (C, numeral 3). No se cambian una por otra.
     · «En inicio», «En proceso» y «Logro previsto» son la escala de
       Prebásica (A, numeral 3). «Excelente», «Avanzado», «Básico» e
       «Inicial» son los niveles de desempeño de Básica y Media
       (CUARTO). No se mezclan.
     · Los rangos del CUARTO van en números enteros: 91 a 100, 80 a 90,
       70 a 79 y «Hasta 69». El acuerdo no dice a qué nivel va una nota
       con decimales, y la misión tampoco lo dice.
     · La tabla de la formación específica (C, numeral 2) da 60 puntos
       a taller o laboratorio, 10 a extra aula, 10 a valores y
       actitudes y 20 al examen. «Actividades de taller/laboratorio*»
       lleva un asterisco sin nota al pie en la página.
     · «De cumplimiento obligatorio para el año escolar 2025»: así se
       enseña. La misión no dice si sigue vigente después.

   ► EL DIRECTOR. El acuerdo no trae un artículo que diga qué supervisa
     el director en la evaluación: solo manda transcribirse a las
     Direcciones de Centros Educativos. Los casos del laboratorio
     aplican las reglas del acuerdo a situaciones de un centro y cada
     uno cita el numeral que lo resuelve. Ninguno afirma como norma una
     función del director.

   ► TODOS los casos y situaciones son inventados para esta misión. El
     «Centro Educativo Valle de Luz» del laboratorio no existe. No hay
     ningún dato de una persona ni de un centro real.

   ► PARA EL QUE EDITE: `_dev/genera-campeonisimo.js` y
     `_dev/genera-materia.js` leen este archivo como texto y buscan
     los bancos por su declaración. Por eso en estos comentarios no se
     escribe una declaración de ejemplo.
   ============================================================ */

// ===================== TEXTOS PROPIOS DE LA MISIÓN =====================
const TEXTOS={
  titulo:'Evaluación de los aprendizajes y Acuerdo 0158-SE-2025',
  emoji:'📝',
  materia:'Directiva Docente',
  confeti:['#6d28d9','#a78bfa','#b45309','#f59e0b','#fde68a'],
  impresion:{acento:'#6d28d9',fondo:'#f3eeff'},
  rutaEtiqueta:'Secuencia',
  widgetIdentifica:{paso:'Situación',fin:'🎉 ¡Todas las situaciones resueltas!'},
  tareaIdentifica:['Copie cada situación en su cuaderno. Escriba al lado qué regla del acuerdo la resuelve, con su numeral y su página.','<strong>Ejemplo:</strong> Un educando de Básica termina el año con 68 puntos en un área curricular. → <span style="color:var(--jade);font-weight:700;">No alcanzó la nota mínima de 70: recuperación, una vez al finalizar el año escolar (TERCERO, B, numerales 2 y 9, págs. 4 y 5)</span>'],
  tareaClasifica:{instruccion:'Copie la siguiente tabla en su cuaderno y complétela con cada situación.',columnas:['Situación','¿Qué dice el acuerdo?','Numeral y página','¿A quién se aplica?','¿Qué queda escrito?']},
  diploma:['Todavía falta: vuelva a la sección Aprende y repita el diagnóstico.','Va por buen camino. Repase las tablas de ponderación de cada nivel.','Ya domina lo principal. Ahora vaya por los puntos que faltan.','Muy bien. Repase lo que falló hasta que no falle nada.','¡Domina el Acuerdo 0158-SE-2025! Siga con la próxima misión.']
};

// ===================== IDENTIDAD Y GUARDADO =====================
const SAVE_KEY='directiva_d14_evaluacion_0158_v1';
const MXP=200;
// Quince secciones con estrella: las catorce de antes y «Afianza lo
// aprendido», que la gana al terminar sus actividades. `MXP` no sube:
// ya era un tope por debajo de lo que la misión reparte, y subirlo le
// bajaría la constancia a quien ya había llegado.
const TOTAL_SECTIONS=15;

// ===================== LOGROS =====================
const ACHIEVEMENTS={
  primer_quiz:{icon:'📝',label:'Primer quiz del Acuerdo 0158-SE-2025 superado'},
  flash_master:{icon:'🃏',label:'Todas las tarjetas del acuerdo exploradas'},
  clasif_pro:{icon:'🗂️',label:'Distingue lo que dice el acuerdo de lo que no dice'},
  id_master:{icon:'🔍',label:'Buen ojo para la palabra exacta'},
  reto_hero:{icon:'🏆',label:'Reto de las escalas superado'},
  nivel3:{icon:'🧒',label:'¡Domina Prebásica! Nivel 3'},
  nivel5:{icon:'🎓',label:'¡Domina Media! Nivel 6'},
  widgets_master:{icon:'🧩',label:'Puntos, niveles e instrumentos dominados'}
};

// ===================== NIVELES =====================
const lvls=[{t:0,n:'Aspirante 🌱'},{t:25,n:'Conoce el acuerdo 📜'},{t:55,n:'Evalúa en Prebásica 🧒'},{t:90,n:'Pondera en Básica 📊'},{t:130,n:'Pondera en Media 🛠️'},{t:165,n:'Ubica cada nota 🎯'},{t:190,n:'Listo para dirigir 🏛️'}];

// ===================== TARJETAS =====================
// Cada tarjeta dice el punto, el numeral y la página de La Gaceta.
const fcData=[
  {w:'Acuerdo 0158-SE-2025',a:'📜 <strong>Aprueba la Evaluación y Ponderación Progresiva de los Aprendizajes</strong> para los niveles de Educación Prebásica, Básica y Media, en centros educativos gubernamentales y no gubernamentales. De cumplimiento obligatorio para el año escolar 2025. <em>Acuerdo 0158-SE-2025, PRIMERO, pág. 2.</em>'},
  {w:'Función diagnóstica',a:'🔎 <strong>Se realiza al inicio y durante el proceso</strong> de desarrollo de actividades educativas. Indaga acerca de los conocimientos previos y factores asociados al aprendizaje del educando para articularlos con los nuevos y asegurar aprendizajes significativos. <em>Acuerdo 0158-SE-2025, SEGUNDO, pág. 2.</em>'},
  {w:'Función formativa',a:'🔁 <strong>Se aplica continuamente</strong> a lo largo del proceso enseñanza-aprendizaje. Contribuye a la adaptación de los procesos didácticos según los progresos y necesidades de aprendizaje, y se espera que el educando se autoevalúe. <em>Acuerdo 0158-SE-2025, SEGUNDO, págs. 2 y 3.</em>'},
  {w:'Función sumativa',a:'🏁 <strong>Se realiza al término de un proceso, grado, ciclo o nivel,</strong> con el propósito principal de certificar el alcance de los aprendizajes enunciados en las expectativas de logro o competencias de las Áreas Curriculares y Campos de Conocimiento. <em>Acuerdo 0158-SE-2025, SEGUNDO, pág. 3.</em>'},
  {w:'Evaluación en Prebásica',a:'🧒 <strong>De manera cualitativa,</strong> integrando criterios pedagógicos de las tres áreas de desarrollo: Personal y social, relación con el entorno, la comunicación y la representación. El propósito: verificar y favorecer el desarrollo integral de niños y niñas. <em>Acuerdo 0158-SE-2025, TERCERO, A, numeral 1, pág. 3.</em>'},
  {w:'Escala de Prebásica',a:'🪜 <strong>En inicio, En proceso y Logro previsto.</strong> Es la escala de valoración del nivel de desarrollo que usa la rúbrica de verificación de aprendizajes que elabora el docente. <em>Acuerdo 0158-SE-2025, TERCERO, A, numeral 3, pág. 4.</em>'},
  {w:'Pruebas formativas',a:'🎲 <strong>Son para 3° grado de Prebásica.</strong> Verifican trimestralmente el nivel de logro y avances. Se usan de forma natural o lúdica, para cuidar las emociones de la niña y el niño. <em>Acuerdo 0158-SE-2025, TERCERO, A, numeral 2, pág. 3.</em>'},
  {w:'Informe pedagógico',a:'📄 <strong>Al finalizar el año escolar, para cada grado de Prebásica,</strong> el docente lo elabora y lo entrega al padre, madre o tutor. Describe las competencias, habilidades, destrezas y conocimientos de las áreas de desarrollo logradas por el educando. <em>Acuerdo 0158-SE-2025, TERCERO, A, numeral 4, pág. 4.</em>'},
  {w:'Tabla Progresiva de Básica',a:'📊 <strong>I Ciclo:</strong> 45, 10, 10 y 5 de acumulativo, y 30 de exámenes. <strong>II Ciclo:</strong> 35, 10, 10 y 5, y 40 de exámenes. <strong>III Ciclo:</strong> 25, 10, 10 y 5, y 50 de exámenes. Siempre suman 100. <em>Acuerdo 0158-SE-2025, TERCERO, B, numeral 1, pág. 4.</em>'},
  {w:'Nota mínima',a:'✅ <strong>Setenta (70) puntos.</strong> En Básica, en cada una de las áreas curriculares y los campos de conocimiento. En Media, en cada uno de los espacios curriculares del plan de estudio. <em>Acuerdo 0158-SE-2025, TERCERO, B, numeral 2, pág. 4; TERCERO, C, numeral 3, pág. 6.</em>'},
  {w:'Talleres vocacionales',a:'🔧 <strong>III Ciclo Básico con orientación técnica:</strong> actividades de taller/laboratorio 30, actividades extra aula 10, valores y actitudes 10 y examen escrito/práctico 50. Total: 100. <em>Acuerdo 0158-SE-2025, TERCERO, B, numeral 7, pág. 5.</em>'},
  {w:'Recuperación',a:'♻️ <strong>Se realiza una vez (1) al finalizar el año escolar.</strong> Es aplicable a los educandos que no alcanzaron la nota mínima de aprobación (70 puntos). <em>Acuerdo 0158-SE-2025, TERCERO, B, numeral 9, pág. 5; TERCERO, C, numeral 6, pág. 6.</em>'},
  {w:'Materia retrasada',a:'⏳ <strong>En Básica:</strong> los educandos del III ciclo pueden cursar un área curricular o campo de conocimiento en carácter de retrasada. <strong>En Media:</strong> pueden ser promovidos al grado subsiguiente con un (1) espacio curricular en carácter de retrasada. En los dos casos, de forma gratuita. <em>Acuerdo 0158-SE-2025, TERCERO, B, numeral 10, pág. 5; TERCERO, C, numeral 7, pág. 6.</em>'},
  {w:'Tablas de Media',a:'🛠️ <strong>Formación de fundamento y formación orientada:</strong> actividades de aula 35, extra aula 10, valores y actitudes 5 y examen 50. <strong>Formación específica de la jornada extendida:</strong> taller/laboratorio 60, extra aula 10, valores y actitudes 10 y examen 20. <em>Acuerdo 0158-SE-2025, TERCERO, C, numeral 1, págs. 5 y 6; TERCERO, C, numeral 2, pág. 6.</em>'},
  {w:'Último año de bachillerato',a:'🎓 <strong>Hasta tres (3) espacios curriculares reprobados</strong> después de la recuperación: se completa la trayectoria educativa el año siguiente, en un periodo de 20 semanas lectivas (6 meses). <strong>Cuatro (4) o más:</strong> se cursan de forma anual. <em>Acuerdo 0158-SE-2025, TERCERO, C, numeral 8, pág. 7.</em>'},
  {w:'Requisitos de egreso',a:'🎖️ <strong>Plan de Estudio, Evaluación del Himno Nacional, Seminario-Taller de la Cátedra Morazánica, Trabajo Educativo Social (TES) y Práctica Profesional (aplicable a BTP).</strong> Se aprueban previo a la obtención del título. <em>Acuerdo 0158-SE-2025, TERCERO, C, numeral 9, pág. 7.</em>'},
  {w:'Niveles de desempeño',a:'🎯 <strong>En Básica y Media:</strong> 91 a 100, Excelente. 80 a 90, Avanzado. 70 a 79, Básico. Hasta 69, Inicial. <em>Acuerdo 0158-SE-2025, CUARTO, pág. 7.</em>'},
  {w:'Derogación y vigencia',a:'🗓️ <strong>Deroga el Acuerdo No. 0668-SE-2022</strong> y todo lo relacionado con evaluación de aprendizajes establecido en el Acuerdo No. 2943-SE-2024. Entra en vigencia a partir de su publicación en el Diario Oficial «La Gaceta». <em>Acuerdo 0158-SE-2025, SEXTO, pág. 8; SÉPTIMO, pág. 8.</em>'}
];

// ===================== QUIZ =====================
const qzData=[
  {q:'¿Qué aprueba el Acuerdo 0158-SE-2025? (PRIMERO, pág. 2)',o:['a) El calendario escolar de cada año','b) La Evaluación y Ponderación Progresiva de los Aprendizajes','c) El reglamento de la carrera docente','d) El plan de estudio de Media'],c:1},
  {q:'¿Qué función de la evaluación se aplica continuamente a lo largo del proceso enseñanza-aprendizaje? (SEGUNDO, págs. 2 y 3)',o:['a) La diagnóstica','b) La sumativa','c) La formativa','d) La selectiva'],c:2},
  {q:'¿De qué manera se evalúa en Prebásica? (TERCERO, A, numeral 1, pág. 3)',o:['a) De manera cualitativa','b) Con nota de cero a cien','c) Con un examen escrito cada mes','d) Solo con tareas para la casa'],c:0},
  {q:'¿Cuál es la escala de valoración de la rúbrica de Prebásica? (TERCERO, A, numeral 3, pág. 4)',o:['a) Excelente, Avanzado, Básico e Inicial','b) Aprobado y reprobado','c) Bueno, muy bueno y sobresaliente','d) En inicio, En proceso y Logro previsto'],c:3},
  {q:'En el I Ciclo de Básica, ¿cuántos puntos valen las actividades de aula? (TERCERO, B, numeral 1, pág. 4)',o:['a) 25','b) 45','c) 35','d) 30'],c:1},
  {q:'¿Cuál es la nota mínima para aprobación en Básica y en Media? (TERCERO, B, numeral 2, pág. 4; TERCERO, C, numeral 3, pág. 6)',o:['a) 60 puntos','b) 65 puntos','c) 70 puntos','d) 80 puntos'],c:2},
  {q:'En la formación específica de la jornada extendida, ¿cuántos puntos vale el examen escrito o práctico? (TERCERO, C, numeral 2, pág. 6)',o:['a) 20','b) 30','c) 40','d) 50'],c:0},
  {q:'En el último año de bachillerato, ¿hasta cuántos espacios curriculares reprobados se pueden completar el año siguiente en 20 semanas lectivas? (TERCERO, C, numeral 8, pág. 7)',o:['a) Hasta uno','b) Hasta dos','c) Hasta cinco','d) Hasta tres'],c:3},
  {q:'¿Qué nivel de desempeño va de 80 a 90 puntos? (CUARTO, pág. 7)',o:['a) Excelente','b) Avanzado','c) Básico','d) Inicial'],c:1}
];

// ===================== CLASIFICA =====================
const classGroups=[
  {label:['Lo dice el acuerdo','No lo dice'],headA:'📜 Lo dice el Acuerdo 0158-SE-2025',headB:'✗ El acuerdo no dice eso',colA:'sip',colB:'nop',
   words:[{w:'Alcanza a centros gubernamentales y no gubernamentales',t:'sip'},{w:'Es solo para los centros del Estado',t:'nop'},{w:'En Prebásica se evalúa de manera cualitativa',t:'sip'},{w:'En Prebásica la nota mínima es de 70 puntos',t:'nop'},{w:'La recuperación se realiza una vez al finalizar el año escolar',t:'sip'},{w:'La recuperación se repite cada mes',t:'nop'},{w:'La materia retrasada se cursa de forma gratuita',t:'sip'},{w:'Una nota con decimales se redondea hacia arriba',t:'nop'},{w:'Deroga el Acuerdo No. 0668-SE-2022',t:'sip'},{w:'Trae un artículo con lo que supervisa el director',t:'nop'}]},
  {label:['Prebásica','Básica y Media'],headA:'🧒 Es de Prebásica',headB:'📊 Es de Básica y Media',colA:'pre',colB:'bym',
   words:[{w:'Evaluación cualitativa',t:'pre'},{w:'Tabla Progresiva de Evaluación y Ponderación',t:'bym'},{w:'Rúbrica de verificación de aprendizajes',t:'pre'},{w:'Nota mínima de 70 puntos',t:'bym'},{w:'Escala En inicio, En proceso y Logro previsto',t:'pre'},{w:'Niveles Excelente, Avanzado, Básico e Inicial',t:'bym'},{w:'Informe pedagógico al padre, madre o tutor',t:'pre'},{w:'Recuperación al finalizar el año escolar',t:'bym'},{w:'Registro anecdótico',t:'pre'},{w:'Materia retrasada',t:'bym'}]},
  {label:['Formativa','Sumativa'],headA:'🔁 Es de la función formativa',headB:'🏁 Es de la función sumativa',colA:'frm',colB:'sum',
   words:[{w:'Se aplica continuamente',t:'frm'},{w:'Se realiza al término de un proceso',t:'sum'},{w:'Contribuye a adaptar los procesos didácticos',t:'frm'},{w:'Su propósito principal es certificar',t:'sum'},{w:'Se espera que el educando se autoevalúe',t:'frm'},{w:'Llega al término de un grado',t:'sum'},{w:'Mira los progresos y necesidades que se observan',t:'frm'},{w:'Llega al término de un ciclo o nivel',t:'sum'},{w:'Identifica posibles acciones de mejora',t:'frm'},{w:'Mira las expectativas de logro o competencias',t:'sum'}]},
  {label:['Básica','Media'],headA:'📊 Es de Básica',headB:'🛠️ Es de Media',colA:'bas',colB:'med',
   words:[{w:'Áreas curriculares y campos de conocimiento',t:'bas'},{w:'Espacios curriculares del plan de estudio',t:'med'},{w:'Tabla con tres ciclos',t:'bas'},{w:'Formación de fundamento',t:'med'},{w:'Expresiones artísticas, deportivas y humanísticas: 5 puntos',t:'bas'},{w:'Formación específica de la jornada extendida',t:'med'},{w:'Exámenes de 30 puntos',t:'bas'},{w:'Requisitos de egreso',t:'med'},{w:'Talleres vocacionales con orientación técnica',t:'bas'},{w:'Examen de 20 puntos',t:'med'}]}
];

// ===================== IDENTIFICA =====================
const idData=[
  {s:['En','Prebásica','se','evalúa','de','manera','cualitativa.'],c:6,busca:'la palabra que dice que no se evalúa con puntos'},
  {s:['La','función','formativa','se','aplica','continuamente.'],c:5,busca:'la palabra que dice cada cuánto se aplica'},
  {s:['La','función','sumativa','busca','certificar','el','alcance','de','los','aprendizajes.'],c:4,busca:'la palabra que dice el propósito principal'},
  {s:['La','recuperación','se','realiza','una','vez','al','finalizar','el','año','escolar.'],c:7,busca:'la palabra que dice en qué momento del año'},
  {s:['La','materia','retrasada','se','cursa','de','forma','gratuita.'],c:7,busca:'la palabra que dice que no se paga'},
  {s:['Las','pruebas','formativas','se','usan','de','forma','natural','o','lúdica.'],c:9,busca:'la palabra que dice que se hacen como un juego'},
  {s:['Con','cuatro','o','más','espacios','reprobados,','se','cursan','de','forma','anual.'],c:10,busca:'la palabra que dice cuánto dura'},
  {s:['El','informe','pedagógico','se','entrega','al','padre,','madre','o','tutor.'],c:2,busca:'la palabra que dice de qué clase es el informe'}
];

// ===================== COMPLETA =====================
const cmpData=[
  {s:'La evaluación se fundamenta en las funciones diagnóstica, formativa y ___.',opts:['sumativa','correctiva','selectiva'],c:0},
  {s:'En Prebásica se evalúa de manera ___.',opts:['numérica','cualitativa','comparativa'],c:1},
  {s:'En el II Ciclo de Básica, los exámenes valen ___ puntos.',opts:['30','50','40'],c:2},
  {s:'La nota mínima para aprobación es de ___ puntos.',opts:['70','60','80'],c:0},
  {s:'El nivel de desempeño que va de 70 a 79 puntos se llama ___.',opts:['Inicial','Básico','Avanzado'],c:1},
  {s:'La recuperación se realiza ___ al finalizar el año escolar.',opts:['dos veces','tres veces','una vez'],c:2},
  {s:'En Media, la nota mínima se exige en cada uno de los ___ curriculares del plan de estudio.',opts:['espacios','ciclos','talleres'],c:0},
  {s:'El punto SEXTO deroga el Acuerdo No. ___.',opts:['0158-SE-2024','0668-SE-2022','0668-SE-2025'],c:1}
];

// ===================== WIDGETS =====================
const ordenaData=[
  {label:'Los siete puntos del acuerdo, del PRIMERO al SÉPTIMO (Acuerdo 0158-SE-2025, págs. 2 a 8)',steps:['Aprueba la evaluación y ponderación progresiva de los aprendizajes','Las tres funciones de la evaluación','Disposiciones específicas por nivel educativo','Niveles de desempeño en Educación Básica y Media','Disposiciones finales','Deroga el Acuerdo No. 0668-SE-2022','Entra en vigencia a partir de su publicación']},
  {label:'Los niveles de desempeño de Básica y Media, del más bajo al más alto (CUARTO, pág. 7)',steps:['Inicial','Básico','Avanzado','Excelente']},
  {label:'Del examen que vale menos puntos al que vale más (TERCERO, B, numeral 1, pág. 4; TERCERO, C, numeral 2, pág. 6)',steps:['Formación específica de la jornada extendida, en Media','I Ciclo de Básica','II Ciclo de Básica','III Ciclo de Básica']}
];
// «¿De qué nivel educativo es?»
const describeData=[
  {desc:'El docente elabora una rúbrica de verificación de aprendizajes con la escala En inicio, En proceso y Logro previsto.',ans:'Prebásica',opts:['Prebásica','Básica','Media','Básica y Media']},
  {desc:'La Tabla Progresiva cambia según el ciclo: los exámenes valen 30, 40 o 50 puntos.',ans:'Básica',opts:['Media','Básica','Prebásica','Básica y Media']},
  {desc:'Previo a la obtención del título hay que aprobar cinco requisitos de egreso.',ans:'Media',opts:['Básica y Media','Prebásica','Media','Básica']},
  {desc:'La nota mínima para aprobación de los educandos es de setenta (70) puntos.',ans:'Básica y Media',opts:['Básica','Media','Prebásica','Básica y Media']},
  {desc:'Al finalizar el año escolar se entrega al padre, madre o tutor un informe pedagógico.',ans:'Prebásica',opts:['Básica y Media','Prebásica','Básica','Media']},
  {desc:'Los educandos del III ciclo pueden cursar un área curricular o campo de conocimiento en carácter de retrasada.',ans:'Básica',opts:['Básica','Prebásica','Básica y Media','Media']},
  {desc:'Con hasta tres espacios curriculares reprobados en el último año, la trayectoria se completa en 20 semanas lectivas.',ans:'Media',opts:['Prebásica','Básica y Media','Básica','Media']},
  {desc:'Los niveles de desempeño son Excelente, Avanzado, Básico e Inicial.',ans:'Básica y Media',opts:['Media','Básica y Media','Prebásica','Básica']}
];
// «¿Cuántos puntos vale?»
const emparejaData=[
  {term:'Actividades de aula en el I Ciclo de Básica (Acuerdo 0158-SE-2025, TERCERO, B, numeral 1, pág. 4)',resp:'45 puntos',opts:['45 puntos','35 puntos','25 puntos','60 puntos']},
  {term:'Exámenes escritos/prácticos en el II Ciclo de Básica (TERCERO, B, numeral 1, pág. 4)',resp:'40 puntos',opts:['30 puntos','40 puntos','50 puntos','20 puntos']},
  {term:'Actividades de taller/laboratorio en los talleres vocacionales del III Ciclo Básico con orientación técnica (TERCERO, B, numeral 7, pág. 5)',resp:'30 puntos',opts:['60 puntos','45 puntos','30 puntos','25 puntos']},
  {term:'Valores y actitudes en la formación de fundamento de Media (TERCERO, C, numeral 1, pág. 6)',resp:'5 puntos',opts:['10 puntos','15 puntos','20 puntos','5 puntos']},
  {term:'Actividades de taller/laboratorio en la formación específica de la jornada extendida (TERCERO, C, numeral 2, pág. 6)',resp:'60 puntos',opts:['60 puntos','30 puntos','35 puntos','50 puntos']}
];
// «¿Qué técnica o instrumento de Prebásica es?» (TERCERO, A, numeral 2, pág. 3)
const situacionData=[
  {term:'Se registra las acciones de comportamiento de la niña y el niño ante situaciones o durante algún momento especial.',resp:'Cuaderno de trabajo',opts:['Cuaderno de trabajo','Rúbrica','Diálogos evaluativos','Pruebas formativas']},
  {term:'Textos escritos o grabados con breves descripciones de incidentes, anécdotas, ocurridas en el aula, en grupo o individual.',resp:'Registro anecdótico',opts:['Carpeta, expediente o portafolio','Registro anecdótico','Rúbrica','Cuaderno de trabajo']},
  {term:'Se utiliza para obtener información acerca de cómo se desenvuelven los niños y las niñas en distintas situaciones a lo largo de la jornada pedagógica.',resp:'Observación en actividades de seguimiento',opts:['Diálogos evaluativos','Registro anecdótico','Observación en actividades de seguimiento','Pruebas formativas']},
  {term:'Conjunto de evidencias organizadas por el docente acerca de cómo ocurre el proceso de desarrollo de la niña y el niño.',resp:'Carpeta, expediente o portafolio',opts:['Cuaderno de trabajo','Rúbrica','Observación en actividades de seguimiento','Carpeta, expediente o portafolio']},
  {term:'Conversación que ocurre durante el proceso de enseñanza aprendizaje, al término de una actividad o experiencia de evaluación.',resp:'Diálogos evaluativos',opts:['Diálogos evaluativos','Pruebas formativas','Registro anecdótico','Carpeta, expediente o portafolio']},
  {term:'Describe los criterios a evaluar en cada actividad de aprendizaje.',resp:'Rúbrica',opts:['Observación en actividades de seguimiento','Rúbrica','Cuaderno de trabajo','Diálogos evaluativos']}
];

// ===================== RETO =====================
const retoPairs=[
  {label:['Prebásica','Básica y Media'],btnA:'🧒 Es de la escala de Prebásica',btnB:'🎯 Es de los niveles de Básica y Media',colA:'pre',colB:'bym',
   words:[{w:'En inicio',t:'pre'},{w:'Excelente',t:'bym'},{w:'En proceso',t:'pre'},{w:'Avanzado',t:'bym'},{w:'Logro previsto',t:'pre'},{w:'Básico',t:'bym'},{w:'Atención personalizada por el docente o educadora y la familia',t:'pre'},{w:'Inicial',t:'bym'},{w:'Logro de los aprendizajes en el tiempo programado',t:'pre'},{w:'Requiere reforzamiento constante',t:'bym'}]},
  {label:['Diagnóstica','Sumativa'],btnA:'🔎 Es de la función diagnóstica',btnB:'🏁 Es de la función sumativa',colA:'dia',colB:'sum',
   words:[{w:'Al inicio y durante el proceso',t:'dia'},{w:'Al término de un proceso',t:'sum'},{w:'Conocimientos previos',t:'dia'},{w:'Certificar el alcance de los aprendizajes',t:'sum'},{w:'Factores asociados al aprendizaje',t:'dia'},{w:'Al término de un grado',t:'sum'},{w:'Articular lo previo con lo nuevo',t:'dia'},{w:'Al término de un ciclo o nivel',t:'sum'},{w:'Asegurar aprendizajes significativos',t:'dia'},{w:'Expectativas de logro o competencias',t:'sum'}]},
  {label:['Sí es requisito','No lo pide'],btnA:'🎖️ Es requisito de egreso',btnB:'✗ El acuerdo no lo pide',colA:'sir',colB:'nor',
   words:[{w:'Plan de Estudio',t:'sir'},{w:'Examen de admisión a la universidad',t:'nor'},{w:'Evaluación del Himno Nacional',t:'sir'},{w:'Tesis de grado',t:'nor'},{w:'Seminario-Taller de la Cátedra Morazánica',t:'sir'},{w:'Curso de computación',t:'nor'},{w:'Trabajo Educativo Social (TES)',t:'sir'},{w:'Cuota de graduación',t:'nor'},{w:'Práctica Profesional (aplicable a BTP)',t:'sir'},{w:'Viaje de fin de curso',t:'nor'}]}
];

// ===================== TAREAS =====================
const identifyTaskDB=[
  {s:'Un colegio privado dice que el acuerdo de evaluación no lo alcanza.',type:'PRIMERO: alcanza a centros educativos gubernamentales y no gubernamentales (Acuerdo 0158-SE-2025, pág. 2)'},
  {s:'Un docente solo evalúa con el examen del final.',type:'SEGUNDO: la evaluación se fundamenta en las funciones Diagnóstica, Formativa y Sumativa (págs. 2 y 3)'},
  {s:'Una familia de Prebásica pide la nota de su hijo en puntos.',type:'TERCERO, A, numeral 1: en Prebásica se evalúa de manera cualitativa (pág. 3)'},
  {s:'Una docente de 3° grado de Prebásica aplica su prueba formativa con tiempo medido y en silencio.',type:'TERCERO, A, numeral 2: de forma natural o lúdica, para cuidar las emociones (pág. 3)'},
  {s:'En 2° grado de Básica, un docente da 50 puntos al examen.',type:'TERCERO, B, numeral 1: en el I Ciclo los exámenes valen 30 puntos (pág. 4)'},
  {s:'Un educando de Básica termina el año con 69 puntos en un área curricular.',type:'TERCERO, B, numerales 2 y 9: no alcanzó la nota mínima de 70; recuperación, una vez al finalizar el año escolar (págs. 4 y 5)'},
  {s:'A una familia le quieren cobrar por la materia retrasada de su hijo de 9° grado.',type:'TERCERO, B, numeral 10: se cursa de forma gratuita (pág. 5)'},
  {s:'En el taller de la formación específica, el examen vale 50 puntos.',type:'TERCERO, C, numeral 2: taller/laboratorio 60, extra aula 10, valores y actitudes 10 y examen 20 (pág. 6)'},
  {s:'Una educanda del último año de bachillerato reprobó dos espacios curriculares después de la recuperación.',type:'TERCERO, C, numeral 8: completa su trayectoria el año siguiente, en 20 semanas lectivas (pág. 7)'},
  {s:'Un cuadro de notas pone 90 puntos en el nivel Excelente.',type:'CUARTO: 80 a 90 es Avanzado; Excelente va de 91 a 100 (pág. 7)'}
];
const classifyTaskDB=[
  {w:'Un docente usa las tablas del acuerdo de 2022',gen:'Ese acuerdo quedó derogado',n:'SEXTO, pág. 8',g:'A los tres niveles',t:'El plan de evaluación rehecho con el Acuerdo 0158-SE-2025'},
  {w:'En Prebásica se entrega solo un número a la familia',gen:'Se entrega un informe pedagógico',n:'TERCERO, A, numeral 4, pág. 4',g:'A cada grado de Prebásica',t:'Las competencias, habilidades, destrezas y conocimientos logrados'},
  {w:'En 6° grado el examen vale 50 puntos',gen:'En el II Ciclo los exámenes valen 40 puntos',n:'TERCERO, B, numeral 1, pág. 4',g:'A 4°, 5° y 6° grado',t:'El registro con 35, 10, 10, 5 y 40'},
  {w:'Un educando no alcanzó 70 en un campo de conocimiento',gen:'Le corresponde la recuperación',n:'TERCERO, B, numeral 9, pág. 5',g:'A quienes no alcanzaron la nota mínima',t:'La fecha de la recuperación, al finalizar el año escolar'},
  {w:'Un taller vocacional del III Ciclo evalúa solo con examen',gen:'Taller/laboratorio 30, extra aula 10, valores y actitudes 10 y examen 50',n:'TERCERO, B, numeral 7, pág. 5',g:'Al III Ciclo Básico con orientación técnica',t:'Los procedimientos y proyectos del taller'},
  {w:'Un educando de Undécimo grado reprobó un espacio curricular',gen:'Puede ser promovido y llevarlo en carácter de retrasada, de forma gratuita',n:'TERCERO, C, numeral 7, pág. 6',g:'A los educandos de Media',t:'El espacio curricular que lleva pendiente'},
  {w:'Una educanda del último año reprobó cuatro espacios curriculares',gen:'Debe cursarlos de forma anual',n:'TERCERO, C, numeral 8, pág. 7',g:'Al último año de bachillerato',t:'Los espacios curriculares que va a cursar'},
  {w:'Un educando con 79 puntos aparece como Avanzado',gen:'De 70 a 79 puntos es Básico',n:'CUARTO, pág. 7',g:'A Básica y Media',t:'El nivel de desempeño corregido'}
];
const completeTaskDB=[
  {s:'El acuerdo es de cumplimiento ___ para el año escolar 2025.',opts:['obligatorio','opcional','experimental'],ans:'obligatorio'},
  {s:'La función ___ indaga acerca de los conocimientos previos.',opts:['diagnóstica','sumativa','formativa'],ans:'diagnóstica'},
  {s:'La función sumativa tiene el propósito principal de ___ el alcance de los aprendizajes.',opts:['certificar','castigar','comparar'],ans:'certificar'},
  {s:'En Prebásica, el docente elabora una ___ de verificación de aprendizajes.',opts:['rúbrica','boleta','libreta'],ans:'rúbrica'},
  {s:'En el III Ciclo de Básica, los exámenes valen ___ puntos.',opts:['50','40','30'],ans:'50'},
  {s:'En Básica, la nota mínima se exige en cada una de las áreas curriculares y los campos de ___.',opts:['conocimiento','desarrollo','estudio'],ans:'conocimiento'},
  {s:'La materia retrasada se cursa de forma ___.',opts:['gratuita','pagada','opcional'],ans:'gratuita'},
  {s:'En la formación de fundamento de Media, valores y actitudes vale ___ puntos.',opts:['5','10','15'],ans:'5'},
  {s:'La Práctica Profesional es un requisito de egreso aplicable a ___.',opts:['BTP','Prebásica','el I Ciclo'],ans:'BTP'},
  {s:'El nivel de desempeño «Hasta 69» se llama ___.',opts:['Inicial','Básico','En inicio'],ans:'Inicial'}
];
const explainQuestions=[
  {q:'Escriba de memoria las tres funciones de la evaluación y diga cuándo se realiza cada una.',ans:'Diagnóstica: al inicio y durante el proceso de desarrollo de actividades educativas. Formativa: continuamente, a lo largo del proceso enseñanza-aprendizaje. Sumativa: al término de un proceso, grado, ciclo o nivel (Acuerdo 0158-SE-2025, SEGUNDO, págs. 2 y 3).'},
  {q:'Explique cómo se evalúa en Prebásica y con qué escala registra el docente los logros.',ans:'De manera cualitativa, integrando criterios pedagógicos de las tres áreas de desarrollo. El docente elabora una rúbrica de verificación de aprendizajes y usa la escala En inicio, En proceso y Logro previsto (Acuerdo 0158-SE-2025, TERCERO, A, numerales 1 y 3, págs. 3 y 4).'},
  {q:'Escriba la Tabla Progresiva de los tres ciclos de Básica.',ans:'I Ciclo (1°, 2° y 3°): actividades de aula 45, extra aula 10, valores y actitudes 10, expresiones artísticas, deportivas y humanísticas 5, y exámenes 30. II Ciclo (4°, 5° y 6°): 35, 10, 10, 5 y 40. III Ciclo (7°, 8° y 9°): 25, 10, 10, 5 y 50. Cada fila suma 100 (Acuerdo 0158-SE-2025, TERCERO, B, numeral 1, pág. 4).'},
  {q:'¿Qué dice el acuerdo de la recuperación?',ans:'Que se realiza una vez (1) al finalizar el año escolar y que es aplicable a los educandos que no alcanzaron la nota mínima de aprobación, de 70 puntos (Acuerdo 0158-SE-2025, TERCERO, B, numeral 9, pág. 5; TERCERO, C, numeral 6, pág. 6).'},
  {q:'Compare la materia retrasada de Básica con la de Media.',ans:'En Básica, los educandos del III ciclo pueden cursar un área curricular o campo de conocimiento en carácter de retrasada. En Media, los educandos pueden ser promovidos al grado subsiguiente con un (1) espacio curricular en carácter de retrasada. En los dos niveles es gratuita y se usan las Tablas Progresivas de Evaluación y Ponderación vigentes (Acuerdo 0158-SE-2025, TERCERO, B, numeral 10, pág. 5; TERCERO, C, numeral 7, pág. 6).'},
  {q:'Escriba las dos tablas de ponderación de Media y diga a qué formación se aplica cada una.',ans:'Formación de fundamento del Décimo grado y Undécimo grado de Bachillerato en Ciencias y Humanidades, y formación orientada del Bachillerato Técnico Profesional: actividades de aula 35, extra aula 10, valores y actitudes 5 y examen 50. Formación específica de la jornada extendida: taller/laboratorio 60, extra aula 10, valores y actitudes 10 y examen 20 (Acuerdo 0158-SE-2025, TERCERO, C, numeral 1, págs. 5 y 6; TERCERO, C, numeral 2, pág. 6).'},
  {q:'¿Qué pasa con el educando del último año de bachillerato que reprueba espacios curriculares después de la recuperación?',ans:'Si reprobó hasta tres (3), puede completar su trayectoria educativa el año siguiente, en un periodo de 20 semanas lectivas (6 meses). Si reprobó cuatro (4) o más, debe cursarlos de forma anual (Acuerdo 0158-SE-2025, TERCERO, C, numeral 8, pág. 7).'},
  {q:'Escriba los cuatro niveles de desempeño de Básica y Media con su rango de puntos.',ans:'91 a 100, Excelente. 80 a 90, Avanzado. 70 a 79, Básico. Hasta 69, Inicial. Los rangos están en números enteros: el acuerdo no dice a qué nivel va una nota con decimales (Acuerdo 0158-SE-2025, CUARTO, pág. 7).'}
];

// ===================== SOPA DE LETRAS =====================
// Las celdas de cada palabra están medidas: lo comprueba _dev/verifica-sopas.js.
// Van sin tilde, como en toda sopa: RUBRICA, DIAGNOSTICA, BASICO.
const sopaSets=[
  {size:10,grid:[
    ['D','N','H','T','A','L','L','E','R','A'],
    ['F','M','V','P','H','E','L','U','V','J'],
    ['O','L','A','J','A','L','I','I','R','J'],
    ['R','E','A','R','J','R','T','G','J','F'],
    ['M','X','J','C','U','A','C','H','R','C'],
    ['A','A','F','B','M','B','B','I','I','I'],
    ['T','M','D','U','F','D','R','I','A','C'],
    ['I','E','S','H','B','G','O','I','C','L'],
    ['V','N','E','G','R','E','S','O','C','O'],
    ['A','T','D','I','G','I','R','S','I','A']
  ],words:[
    {w:'FORMATIVA',cells:[[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0]]},
    {w:'SUMATIVA',cells:[[7,2],[6,3],[5,4],[4,5],[3,6],[2,7],[1,8],[0,9]]},
    {w:'RUBRICA',cells:[[3,3],[4,4],[5,5],[6,6],[7,7],[8,8],[9,9]]},
    {w:'PARCIAL',cells:[[1,3],[2,4],[3,5],[4,6],[5,7],[6,8],[7,9]]},
    {w:'EXAMEN',cells:[[3,1],[4,1],[5,1],[6,1],[7,1],[8,1]]},
    {w:'EGRESO',cells:[[8,2],[8,3],[8,4],[8,5],[8,6],[8,7]]},
    {w:'TALLER',cells:[[0,3],[0,4],[0,5],[0,6],[0,7],[0,8]]},
    {w:'CICLO',cells:[[4,9],[5,9],[6,9],[7,9],[8,9]]}
  ]},
  {size:12,grid:[
    ['B','D','I','A','G','N','O','S','T','I','C','A'],
    ['R','E','C','U','P','E','R','A','C','I','O','N'],
    ['I','O','R','O','B','S','T','G','U','U','N','N'],
    ['N','C','U','A','L','I','T','A','T','I','V','A'],
    ['I','E','E','X','C','E','L','E','N','T','E','L'],
    ['C','U','B','A','S','I','C','O','P','D','A','N'],
    ['I','O','R','E','T','R','A','S','A','D','A','P'],
    ['A','I','O','C','B','U','I','R','B','F','D','O'],
    ['L','P','O','R','T','A','F','O','L','I','O','G'],
    ['B','N','B','A','V','A','N','Z','A','D','O','N'],
    ['R','P','O','N','D','E','R','A','C','I','O','N'],
    ['C','D','J','N','M','L','A','H','D','U','F','P']
  ],words:[
    {w:'RECUPERACION',cells:[[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8],[1,9],[1,10],[1,11]]},
    {w:'DIAGNOSTICA',cells:[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,9],[0,10],[0,11]]},
    {w:'PONDERACION',cells:[[10,1],[10,2],[10,3],[10,4],[10,5],[10,6],[10,7],[10,8],[10,9],[10,10],[10,11]]},
    {w:'CUALITATIVA',cells:[[3,1],[3,2],[3,3],[3,4],[3,5],[3,6],[3,7],[3,8],[3,9],[3,10],[3,11]]},
    {w:'PORTAFOLIO',cells:[[8,1],[8,2],[8,3],[8,4],[8,5],[8,6],[8,7],[8,8],[8,9],[8,10]]},
    {w:'RETRASADA',cells:[[6,2],[6,3],[6,4],[6,5],[6,6],[6,7],[6,8],[6,9],[6,10]]},
    {w:'EXCELENTE',cells:[[4,2],[4,3],[4,4],[4,5],[4,6],[4,7],[4,8],[4,9],[4,10]]},
    {w:'AVANZADO',cells:[[9,3],[9,4],[9,5],[9,6],[9,7],[9,8],[9,9],[9,10]]},
    {w:'INICIAL',cells:[[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0]]},
    {w:'BASICO',cells:[[5,2],[5,3],[5,4],[5,5],[5,6],[5,7]]}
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
//    Por eso los puntos de las tablas se preguntan una sola vez cada
//    uno, y los distractores con números (25, 30, 35) son valores que
//    ninguna otra pregunta pide.
//  · `tema`, `norma` y `estudia` no los pinta el examen: los usa el
//    panel de «qué falta para el 100 %»
//    (js/d14-evaluacion-0158-propio.js) para decir, de cada fallo, de
//    qué tema es, en qué numeral y página del acuerdo está y dónde se
//    estudia. Los temas son los cuatro de `temasDirectiva`.
const evalTFBank=[
  {q:'El Acuerdo 0158-SE-2025 se aprobó solo para los centros educativos gubernamentales: los no gubernamentales quedan fuera.',a:false,k:'tf-no-gubernamentales',tema:'base',norma:'Acuerdo 0158-SE-2025, PRIMERO, pág. 2',estudia:'Guía (Aprende): Qué es el Acuerdo 0158-SE-2025'},
  {q:'El acuerdo entró en vigencia a partir de su publicación en el Diario Oficial «La Gaceta».',a:true,k:'tf-vigencia-publicacion',tema:'base',norma:'Acuerdo 0158-SE-2025, SÉPTIMO, pág. 8',estudia:'Guía (Aprende): Disposiciones finales, derogación y vigencia'},
  {q:'En la función formativa se espera que el educando se autoevalúe y reflexione sobre el nivel de aprendizajes alcanzado.',a:true,k:'tf-autoevalua',tema:'base',norma:'Acuerdo 0158-SE-2025, SEGUNDO, págs. 2 y 3',estudia:'Guía (Aprende): Las tres funciones de la evaluación'},
  {q:'La escala de valoración que usa la rúbrica de Prebásica tiene cuatro niveles de desarrollo.',a:false,k:'tf-preb-tres-niveles',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 3, pág. 4',estudia:'Guía (Aprende): Prebásica: la rúbrica y su escala de valoración'},
  {q:'El informe pedagógico de Prebásica se elabora y se entrega al finalizar el año escolar, para cada grado.',a:true,k:'tf-informe-cada-grado',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 4, pág. 4',estudia:'Guía (Aprende): Prebásica: el informe pedagógico'},
  {q:'En la Tabla Progresiva de Básica, las actividades extra aula valen lo mismo en los tres ciclos.',a:true,k:'tf-extra-aula-igual',tema:'basi',norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 1, pág. 4',estudia:'Guía (Aprende): Básica: la Tabla Progresiva por ciclo'},
  {q:'Según el acuerdo, la recuperación de Básica se realiza dos veces: una a mitad del año escolar y otra al final.',a:false,k:'tf-recuperacion-veces',tema:'basi',norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 9, pág. 5',estudia:'Guía (Aprende): Básica: recuperación y materia retrasada'},
  {q:'Con 80 puntos, un educando queda un nivel de desempeño por debajo de Avanzado.',a:false,k:'tf-ochenta-avanzado',tema:'basi',norma:'Acuerdo 0158-SE-2025, CUARTO, pág. 7',estudia:'Guía (Aprende): Los niveles de desempeño en Básica y Media'},
  {q:'En Media, lo que se lleva en carácter de retrasada se cursa pagando una cuota.',a:false,k:'tf-retrasada-media-gratuita',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 7, pág. 6',estudia:'Guía (Aprende): Media: recuperación y materia retrasada'},
  {q:'La Práctica Profesional es un requisito de egreso que el acuerdo señala como aplicable a BTP.',a:true,k:'tf-practica-btp',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 9, pág. 7',estudia:'Guía (Aprende): Media: los requisitos de egreso'}
];
const evalMCBank=[
  {q:'¿Cuál de estas NO es una de las funciones en que se fundamenta la evaluación de los aprendizajes?',o:['a) La punitiva','b) La diagnóstica','c) La formativa','d) La sumativa'],a:0,k:'mc-funcion-que-no',tema:'base',norma:'Acuerdo 0158-SE-2025, SEGUNDO, pág. 2',estudia:'Guía (Aprende): Las tres funciones de la evaluación'},
  {q:'¿Qué acuerdo quedó derogado por completo?',o:['a) El 2943-SE-2024','b) El 0668-SE-2022','c) El 0158-SE-2024','d) Ninguno'],a:1,k:'mc-deroga',tema:'base',norma:'Acuerdo 0158-SE-2025, SEXTO, pág. 8',estudia:'Guía (Aprende): Disposiciones finales, derogación y vigencia'},
  {q:'¿Cuál de estas es una de las tres áreas de desarrollo que el acuerdo nombra para evaluar en Prebásica?',o:['a) La motricidad fina','b) El razonamiento lógico','c) La relación con el entorno','d) La lectura temprana'],a:2,k:'mc-areas-desarrollo',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 1, pág. 3',estudia:'Guía (Aprende): Prebásica: se evalúa de manera cualitativa'},
  {q:'Las pruebas formativas para 3° grado de Prebásica verifican el nivel de logro y los avances. ¿Cada cuánto?',o:['a) Semanalmente','b) Mensualmente','c) Semestralmente','d) Trimestralmente'],a:3,k:'mc-pruebas-trimestre',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 2, pág. 3',estudia:'Guía (Aprende): Prebásica: técnicas e instrumentos'},
  {q:'En la escala de Prebásica, ¿qué nivel de desarrollo corresponde a la niña o el niño que evidencia avances en el logro de los aprendizajes previstos?',o:['a) En proceso','b) En inicio','c) Logro previsto','d) Logro destacado'],a:0,k:'mc-en-proceso',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 3, pág. 4',estudia:'Guía (Aprende): Prebásica: la rúbrica y su escala de valoración'},
  {q:'En Básica, ¿dónde se exige la nota mínima de aprobación?',o:['a) En el promedio general del grado','b) En cada una de las áreas curriculares y los campos de conocimiento','c) Solo en Español y Matemáticas','d) En la mitad más una de las áreas'],a:1,k:'mc-minima-basica-donde',tema:'basi',norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 2, pág. 4',estudia:'Guía (Aprende): Básica: nota mínima y evaluación parcial'},
  {q:'En el III Ciclo de Básica, ¿cuántos puntos valen los exámenes escritos/prácticos?',o:['a) 25','b) 30','c) 50','d) 35'],a:2,k:'mc-tercer-ciclo-examen',tema:'basi',norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 1, pág. 4',estudia:'Guía (Aprende): Básica: la Tabla Progresiva por ciclo'},
  {q:'En la formación específica de la jornada extendida, ¿cuántos puntos valen las actividades de taller/laboratorio?',o:['a) 60','b) 30','c) 35','d) 25'],a:0,k:'mc-especifica-taller',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 2, pág. 6',estudia:'Guía (Aprende): Media: las dos tablas de ponderación'},
  {q:'Después de la recuperación, un educando del último año de bachillerato puede completar su trayectoria educativa el año siguiente, en un periodo más corto que el año. ¿Hasta cuántos espacios curriculares puede haber reprobado?',o:['a) Hasta uno','b) Hasta dos','c) Hasta cinco','d) Hasta tres'],a:3,k:'mc-ultimo-hasta-tres',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 8, pág. 7',estudia:'Guía (Aprende): Media: el último año de bachillerato'},
  {q:'¿Cuál de estos NO está entre los requisitos de egreso que se aprueban previo a la obtención del título?',o:['a) El Trabajo Educativo Social','b) Un examen de admisión a la universidad','c) El Seminario-Taller de la Cátedra Morazánica','d) La Evaluación del Himno Nacional'],a:1,k:'mc-egreso-que-no',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 9, pág. 7',estudia:'Guía (Aprende): Media: los requisitos de egreso'}
];
const evalCPBank=[
  {q:'Para el año escolar que nombra, el acuerdo es de cumplimiento ___.',a:'obligatorio',acc:['obligatorio','obligatoria'],k:'cp-obligatorio',tema:'base',norma:'Acuerdo 0158-SE-2025, PRIMERO, pág. 2',estudia:'Guía (Aprende): Qué es el Acuerdo 0158-SE-2025'},
  {q:'La función diagnóstica indaga acerca de los conocimientos ___ del educando.',a:'previos',acc:['previos','previo'],k:'cp-diagnostica-previos',tema:'base',norma:'Acuerdo 0158-SE-2025, SEGUNDO, pág. 2',estudia:'Guía (Aprende): Las tres funciones de la evaluación'},
  {q:'La función sumativa tiene el propósito principal de ___ el alcance de los aprendizajes.',a:'certificar',acc:['certificar','certifica'],k:'cp-sumativa-certificar',tema:'base',norma:'Acuerdo 0158-SE-2025, SEGUNDO, pág. 3',estudia:'Guía (Aprende): Las tres funciones de la evaluación'},
  {q:'Las pruebas formativas de Prebásica se usan de forma natural o ___, para cuidar las emociones de la niña y el niño.',a:'lúdica',acc:['lúdica','ludica','lúdico','ludico'],k:'cp-ludica',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 2, pág. 3',estudia:'Guía (Aprende): Prebásica: técnicas e instrumentos'},
  {q:'En Prebásica, el docente elabora una ___ de verificación de aprendizajes para registrar los logros alcanzados.',a:'rúbrica',acc:['rúbrica','rubrica'],k:'cp-rubrica-verificacion',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 3, pág. 4',estudia:'Guía (Aprende): Prebásica: la rúbrica y su escala de valoración'},
  {q:'En el I Ciclo de Básica, las actividades de aula valen ___ puntos.',a:'45',acc:['45','cuarenta y cinco'],k:'cp-primer-ciclo-aula',tema:'basi',norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 1, pág. 4',estudia:'Guía (Aprende): Básica: la Tabla Progresiva por ciclo'},
  {q:'La nota mínima para aprobación de los educandos es de ___ puntos.',a:'70',acc:['70','setenta'],k:'cp-nota-minima',tema:'basi',norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 2, pág. 4; TERCERO, C, numeral 3, pág. 6',estudia:'Guía (Aprende): Básica: nota mínima y evaluación parcial'},
  {q:'En el III Ciclo de Básica los educandos profundizan en sus habilidades y alcanzan un mayor grado de ___.',a:'autonomía',acc:['autonomía','autonomia'],k:'cp-autonomia',tema:'basi',norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 6, pág. 5',estudia:'Guía (Aprende): Básica: qué se evalúa en cada ciclo'},
  {q:'El periodo en que se completa la trayectoria educativa, el año siguiente al último de bachillerato, es de ___ semanas lectivas.',a:'20',acc:['20','veinte'],k:'cp-semanas-lectivas',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 8, pág. 7',estudia:'Guía (Aprende): Media: el último año de bachillerato'},
  {q:'En la educación técnica profesional, las competencias y la cualificación profesional deben garantizar al educando su inserción al campo ___.',a:'laboral',acc:['laboral'],k:'cp-insercion-laboral',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 4, pág. 6',estudia:'Guía (Aprende): Media: nota mínima, competencias y evaluación parcial'}
];
const evalPRBank=[
  {term:'El artículo 157 de la Constitución',def:'La Secretaría organiza, dirige, supervisa y evalúa la educación',k:'pr-art-157',tema:'base',norma:'Acuerdo 0158-SE-2025, CONSIDERANDO (1), pág. 1',estudia:'Guía (Aprende): Los considerandos: en qué se apoya el acuerdo'},
  {term:'La Dirección General de Currículo y Evaluación',def:'Responsable, a través de las Subdirecciones, de emitir el instructivo',k:'pr-quien-instructivo',tema:'base',norma:'Acuerdo 0158-SE-2025, QUINTO, numeral 1, pág. 7',estudia:'Guía (Aprende): Disposiciones finales, derogación y vigencia'},
  {term:'El registro anecdótico',def:'Textos escritos o grabados con breves descripciones de incidentes o anécdotas',k:'pr-registro-anecdotico',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 2, pág. 3',estudia:'Guía (Aprende): Prebásica: técnicas e instrumentos'},
  {term:'La carpeta, expediente o portafolio',def:'Conjunto de evidencias organizadas por el docente',k:'pr-portafolio',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 2, pág. 3',estudia:'Guía (Aprende): Prebásica: técnicas e instrumentos'},
  {term:'Los diálogos evaluativos',def:'Conversación al término de una actividad o experiencia',k:'pr-dialogos',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 2, pág. 3',estudia:'Guía (Aprende): Prebásica: técnicas e instrumentos'},
  {term:'El nivel de desempeño Excelente',def:'Aplica lo aprendido a situaciones variadas y supera lo esperado',k:'pr-excelente-descripcion',tema:'basi',norma:'Acuerdo 0158-SE-2025, CUARTO, pág. 7',estudia:'Guía (Aprende): Los niveles de desempeño en Básica y Media'},
  {term:'El nivel de desempeño Inicial',def:'Las evidencias demuestran debilidad y requiere reforzamiento constante',k:'pr-inicial-descripcion',tema:'basi',norma:'Acuerdo 0158-SE-2025, CUARTO, pág. 7',estudia:'Guía (Aprende): Los niveles de desempeño en Básica y Media'},
  {term:'La sigla TES',def:'Trabajo Educativo Social',k:'pr-tes',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 9, pág. 7',estudia:'Guía (Aprende): Media: los requisitos de egreso'},
  {term:'La materia retrasada del nivel medio',def:'Permite ser promovido al grado subsiguiente',k:'pr-retrasada-media',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 7, pág. 6',estudia:'Guía (Aprende): Media: recuperación y materia retrasada'},
  {term:'El enfoque de evaluación basado en competencias',def:'Taller y laboratorio mediante procedimientos y proyectos',k:'pr-enfoque-competencias',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 4, pág. 6',estudia:'Guía (Aprende): Media: nota mínima, competencias y evaluación parcial'}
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
// `norma` dice de qué punto, numeral y página del acuerdo sale.
const evalTFBankNuevo=[
  {q:'El acuerdo dice que la evaluación de los aprendizajes se realizará con fundamento en cuatro funciones.',a:false,k:'tf-cuantas-funciones',fuente:'Guía (Aprende): Las tres funciones de la evaluación',tema:'base',norma:'Acuerdo 0158-SE-2025, SEGUNDO, pág. 2'},
  {q:'Una vez publicado el acuerdo y emitido el instructivo, se llevan a cabo jornadas de inducción departamental.',a:true,k:'tf-induccion',fuente:'Guía (Aprende): Disposiciones finales, derogación y vigencia',tema:'base',norma:'Acuerdo 0158-SE-2025, QUINTO, numeral 2, pág. 8'},
  {q:'La función diagnóstica se realiza únicamente el primer día de clases.',a:false,k:'tf-diagnostica-durante',fuente:'Guía (Aprende): Las tres funciones de la evaluación',tema:'base',norma:'Acuerdo 0158-SE-2025, SEGUNDO, pág. 2'},
  {q:'En la escala de Prebásica, los dos niveles de desarrollo que no llegan al logro previsto requieren una atención personalizada por el docente o educadora y la familia.',a:true,k:'tf-atencion-personalizada',fuente:'Guía (Aprende): Prebásica: la rúbrica y su escala de valoración',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 3, pág. 4'},
  {q:'En Prebásica, el cuaderno de trabajo sirve para registrar las acciones de comportamiento de la niña y el niño ante situaciones o durante algún momento especial.',a:true,k:'tf-cuaderno',fuente:'Guía (Aprende): Prebásica: técnicas e instrumentos',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 2, pág. 3'},
  {q:'Una nota de 90 puntos está dentro del nivel de desempeño Avanzado.',a:true,k:'tf-noventa-avanzado',fuente:'Guía (Aprende): Los niveles de desempeño en Básica y Media',tema:'basi',norma:'Acuerdo 0158-SE-2025, CUARTO, pág. 7'},
  {q:'La tabla de los talleres con orientación técnica del III Ciclo trae una columna de expresiones artísticas, deportivas y humanísticas.',a:false,k:'tf-talleres-sin-expresiones',fuente:'Guía (Aprende): Básica: talleres vocacionales y educación técnica',tema:'basi',norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 7, pág. 5'},
  {q:'En el II Ciclo de Básica, las habilidades se evidencian mediante evaluaciones teóricas y/o prácticas.',a:true,k:'tf-segundo-ciclo-teoricas',fuente:'Guía (Aprende): Básica: qué se evalúa en cada ciclo',tema:'basi',norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 5, pág. 5'},
  {q:'Los requisitos de egreso se pueden cumplir después de recibir el título de bachillerato.',a:false,k:'tf-egreso-previo',fuente:'Guía (Aprende): Media: los requisitos de egreso',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 9, pág. 7'},
  {q:'En Media, la nota mínima de aprobación se exige sobre el promedio de todo el plan de estudio.',a:false,k:'tf-minima-media-donde',fuente:'Guía (Aprende): Media: nota mínima, competencias y evaluación parcial',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 3, pág. 6'}
];
const evalMCBankNuevo=[
  {q:'El acuerdo lleva una fecha y La Gaceta que lo publica lleva otra. ¿Cuál es la de la publicación?',o:['a) El jueves 27 de febrero de 2025','b) El 06 de febrero de 2025','c) El jueves 27 de marzo de 2025','d) El 06 de enero de 2025'],a:0,k:'mc-fecha-publicacion',fuente:'Guía (Aprende): Qué es el Acuerdo 0158-SE-2025',tema:'base',norma:'Acuerdo 0158-SE-2025, encabezado, pág. 1'},
  {q:'El considerando que cita el artículo 137 dice cómo es la evaluación de los aprendizajes. ¿Cuál de estas características NO está en su lista?',o:['a) Permanente','b) Competitiva','c) Flexible','d) Participativa'],a:1,k:'mc-caracteristica-que-no',fuente:'Guía (Aprende): Los considerandos: en qué se apoya el acuerdo',tema:'base',norma:'Acuerdo 0158-SE-2025, CONSIDERANDO (2), pág. 1'},
  {q:'¿Con qué propósito se evalúa en Prebásica?',o:['a) Para ordenar al grupo por rendimiento','b) Para decidir quién repite el grado','c) Para verificar y favorecer el desarrollo integral','d) Para asignar una nota de cero a cien'],a:2,k:'mc-preb-proposito',fuente:'Guía (Aprende): Prebásica: se evalúa de manera cualitativa',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 1, pág. 3'},
  {q:'¿Qué técnica o instrumento se utiliza para obtener información acerca de cómo se desenvuelven los niños y las niñas a lo largo de la jornada pedagógica?',o:['a) La rúbrica','b) El registro anecdótico','c) El cuaderno de trabajo','d) La observación en actividades de seguimiento'],a:3,k:'mc-observacion',fuente:'Guía (Aprende): Prebásica: técnicas e instrumentos',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 2, pág. 3'},
  {q:'¿A quién entrega el docente de Prebásica el informe pedagógico?',o:['a) Al padre, madre o tutor','b) A la autoridad municipal','c) Al docente del grado siguiente','d) A los compañeros del educando'],a:0,k:'mc-informe-a-quien',fuente:'Guía (Aprende): Prebásica: el informe pedagógico',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 4, pág. 4'},
  {q:'Un educando obtiene 79 puntos. ¿En qué nivel de desempeño queda según la tabla del acuerdo?',o:['a) Inicial','b) Básico','c) Avanzado','d) Excelente'],a:1,k:'mc-setenta-y-nueve',fuente:'Guía (Aprende): Los niveles de desempeño en Básica y Media',tema:'basi',norma:'Acuerdo 0158-SE-2025, CUARTO, pág. 7'},
  {q:'En la Tabla Progresiva de Básica, ¿qué pasa con el valor de los exámenes al pasar de un ciclo al siguiente?',o:['a) Se queda igual','b) Baja diez puntos','c) Sube diez puntos','d) Sube solo en el último'],a:2,k:'mc-examen-sube',fuente:'Guía (Aprende): Básica: la Tabla Progresiva por ciclo',tema:'basi',norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 1, pág. 4'},
  {q:'En la tabla de la formación específica de la jornada extendida, ¿cuántos puntos vale el examen escrito/práctico?',o:['a) 30','b) 25','c) 35','d) 20'],a:3,k:'mc-especifica-examen',fuente:'Guía (Aprende): Media: las dos tablas de ponderación',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 2, pág. 6'},
  {q:'¿Qué orientaciones del Bachillerato en Ciencias y Humanidades nombra el acuerdo al hablar de la formación específica?',o:['a) Deportes y Arte','b) Música y Militar','c) Informática y Turismo','d) Salud y Agricultura'],a:1,k:'mc-orientaciones',fuente:'Guía (Aprende): Media: las dos tablas de ponderación',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 2, pág. 6'},
  {q:'El educando del último año de bachillerato que reprueba más espacios curriculares de los que el acuerdo permite completar en el periodo corto, ¿cómo debe cursarlos?',o:['a) En un curso de vacaciones','b) Por tutorías los sábados','c) De forma anual','d) En línea'],a:2,k:'mc-anual',fuente:'Guía (Aprende): Media: el último año de bachillerato',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 8, pág. 7'}
];
const evalCPBankNuevo=[
  {q:'En el caso de los educandos con necesidades educativas especiales, la evaluación se realiza de acuerdo a las ___ curriculares correspondientes.',a:'adaptaciones',acc:['adaptaciones','adaptación','adaptacion'],k:'cp-adaptaciones',fuente:'Guía (Aprende): Los considerandos: en qué se apoya el acuerdo',tema:'base',norma:'Acuerdo 0158-SE-2025, CONSIDERANDO (2), pág. 1'},
  {q:'La función formativa se aplica ___ a lo largo del proceso enseñanza-aprendizaje.',a:'continuamente',acc:['continuamente','de forma continua','continua'],k:'cp-continuamente',fuente:'Guía (Aprende): Las tres funciones de la evaluación',tema:'base',norma:'Acuerdo 0158-SE-2025, SEGUNDO, págs. 2 y 3'},
  {q:'El instructivo que apoya la aplicación del acuerdo debía emitirse en el mes de ___.',a:'marzo',acc:['marzo'],k:'cp-marzo',fuente:'Guía (Aprende): Disposiciones finales, derogación y vigencia',tema:'base',norma:'Acuerdo 0158-SE-2025, QUINTO, numeral 1, pág. 7'},
  {q:'En Prebásica, el acuerdo manda evaluar de manera ___.',a:'cualitativa',acc:['cualitativa','cualitativo'],k:'cp-cualitativa',fuente:'Guía (Aprende): Prebásica: se evalúa de manera cualitativa',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 1, pág. 3'},
  {q:'La rúbrica, como instrumento de Prebásica, describe los ___ a evaluar en cada actividad de aprendizaje.',a:'criterios',acc:['criterios','criterio'],k:'cp-rubrica-criterios',fuente:'Guía (Aprende): Prebásica: técnicas e instrumentos',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 2, pág. 3'},
  {q:'En el II Ciclo de Básica, los exámenes escritos/prácticos valen ___ puntos.',a:'40',acc:['40','cuarenta'],k:'cp-segundo-ciclo-examen',fuente:'Guía (Aprende): Básica: la Tabla Progresiva por ciclo',tema:'basi',norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 1, pág. 4'},
  {q:'En la educación técnica de Básica, las actividades de taller/laboratorio se realizan con el fin de desarrollar las competencias ___ en los educandos.',a:'vocacionales',acc:['vocacionales','vocacional'],k:'cp-vocacionales',fuente:'Guía (Aprende): Básica: talleres vocacionales y educación técnica',tema:'basi',norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 8, pág. 5'},
  {q:'El nivel de desempeño más alto empieza en ___ puntos.',a:'91',acc:['91','noventa y uno'],k:'cp-excelente-desde',fuente:'Guía (Aprende): Los niveles de desempeño en Básica y Media',tema:'basi',norma:'Acuerdo 0158-SE-2025, CUARTO, pág. 7'},
  {q:'En la tabla de la formación de fundamento del Décimo y Undécimo grado, valores y actitudes vale ___ puntos.',a:'5',acc:['5','cinco'],k:'cp-fundamento-valores',fuente:'Guía (Aprende): Media: las dos tablas de ponderación',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 1, págs. 5 y 6'},
  {q:'La cualificación profesional debe permitir al educando continuar estudios en el Nivel de Educación ___.',a:'Superior',acc:['Superior','superior'],k:'cp-educacion-superior',fuente:'Guía (Aprende): Media: nota mínima, competencias y evaluación parcial',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 4, pág. 6'}
];
const evalPRBankNuevo=[
  {term:'El artículo 159 que cita el tercer considerando',def:'Manda emitir las medidas académico-administrativas que regulen el proceso',k:'pr-art-159',fuente:'Guía (Aprende): Los considerandos: en qué se apoya el acuerdo',tema:'base',norma:'Acuerdo 0158-SE-2025, CONSIDERANDO (3), págs. 1 y 2'},
  {term:'La actualización iniciada en el año 2022',def:'Busca avanzar en la mejora continua de la calidad',k:'pr-actualizacion',fuente:'Guía (Aprende): Los considerandos: en qué se apoya el acuerdo',tema:'base',norma:'Acuerdo 0158-SE-2025, CONSIDERANDO (5), pág. 2'},
  {term:'El nivel de desarrollo «En inicio»',def:'Está empezando o presenta dificultades',k:'pr-en-inicio',fuente:'Guía (Aprende): Prebásica: la rúbrica y su escala de valoración',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 3, pág. 4'},
  {term:'El informe pedagógico',def:'Describe competencias, habilidades, destrezas y conocimientos logrados',k:'pr-informe-describe',fuente:'Guía (Aprende): Prebásica: el informe pedagógico',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 4, pág. 4'},
  {term:'La información que proveen las niñas y los niños',def:'Dibujos, gráficos, pinturas y fotografías, entre otros',k:'pr-portafolio-ninos',fuente:'Guía (Aprende): Prebásica: técnicas e instrumentos',tema:'preb',norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 2, pág. 3'},
  {term:'La materia retrasada del nivel básico',def:'Es para los educandos del III ciclo',k:'pr-retrasada-basica',fuente:'Guía (Aprende): Básica: recuperación y materia retrasada',tema:'basi',norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 10, pág. 5'},
  {term:'El proceso de evaluación parcial',def:'Exámenes aplicables según la naturaleza de lo que se evalúa',k:'pr-evaluacion-parcial',fuente:'Guía (Aprende): Básica: nota mínima y evaluación parcial',tema:'basi',norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 3, pág. 4'},
  {term:'El Decreto 266-2013',def:'Reforma el artículo 28 de la Ley General de la Administración Pública',k:'pr-decreto',fuente:'Guía (Aprende): Los considerandos: en qué se apoya el acuerdo',tema:'base',norma:'Acuerdo 0158-SE-2025, POR TANTO, pág. 2'},
  {term:'El Duodécimo grado',def:'Solo lo nombra la tabla de la jornada extendida',k:'pr-duodecimo',fuente:'Guía (Aprende): Media: las dos tablas de ponderación',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 2, pág. 6'},
  {term:'Los requisitos de egreso',def:'Son cinco en la lista del acuerdo',k:'pr-egreso-cinco',fuente:'Guía (Aprende): Media: los requisitos de egreso',tema:'medi',norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 9, pág. 7'}
];

// ===================== PRUEBA DE PENSAMIENTO CRÍTICO =====================
// Los casos son evaluaciones que se hicieron mal por lo mismo: sin las
// tres funciones y sin la forma de registrar que el acuerdo manda para
// cada nivel. Todas las situaciones son inventadas. La pauta del caso
// es la misma para los tres casos del banco: por eso tienen la misma
// forma (un docente que evalúa con una sola cosa y una familia o un
// educando que paga las consecuencias).
// En las pautas, los puntos del acuerdo van en minúscula («punto
// tercero»): la sonda de pistas lee las MAYÚSCULAS como la respuesta
// que el examinado debe escribir.
const critTextos={
  caso:'Caso de análisis: una evaluación que no se hizo como manda el acuerdo',
  decision:'Toma de decisiones: ¿qué hace usted?',
  decisionPregunta:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno, qué numeral del acuerdo lo respalda y qué haría primero.',
  decisionPreguntaHoja:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno y qué numeral del acuerdo lo respalda.',
  comparacionPregunta:'1. ¿Qué dice el acuerdo de cada caso? 2. ¿En qué se parecen? 3. ¿En qué detalle está la diferencia?'
};
const critCaseBank=[
  {k:'ca-solo-examen',txt:'En un centro inventado, un docente de cuarto grado pone toda la calificación del periodo en una sola prueba escrita. No averigua qué sabían sus alumnos al empezar, no ajusta sus clases según lo que observa y no toma en cuenta las actividades de aula ni los valores y actitudes. Cuando termina el curso, la mitad del grupo no aprueba y nadie sabe en qué momento se quedaron atrás.'},
  {k:'ca-prebasica-numeros',txt:'En un jardín inventado, una docente califica a sus niños con números de cero a cien y los ordena del primero al último en un cartel. Aplica una prueba escrita cada mes, en silencio y con tiempo medido. A las familias les entrega solo el número. Varios niños lloran antes de cada prueba y las familias no saben qué habilidades lograron.'},
  {k:'ca-taller-teorico',txt:'En un bachillerato técnico inventado, el instructor del taller de la formación específica califica con una prueba escrita que vale casi todo. Los educandos casi no hacen proyectos ni procedimientos en el taller, y nadie revisa cómo van durante el proceso. Al graduarse, varios dicen que no saben usar las herramientas de su especialidad.'}
];
const critCaseQuestions=[
  '1. ¿Qué reglas del acuerdo se dejaron de cumplir?',
  '2. ¿Qué dice el acuerdo sobre lo que se hizo? Cite el punto, el numeral y la página.',
  '3. ¿A quién perjudica y por qué?',
  '4. ¿Qué haría usted si dirigiera ese centro? Proponga tres acciones, en orden.',
];
const critCaseGuides=[
  'Se dejó de lado lo que el acuerdo manda de principio a fin: que la evaluación cumpla las tres funciones (diagnóstica, formativa y sumativa) y que se registre con la forma propia de cada nivel: cualitativa en Prebásica y con la Tabla Progresiva de Evaluación y Ponderación en Básica y Media, donde el examen es solo una parte del total.',
  'La evaluación se fundamenta en las funciones diagnóstica, formativa y sumativa (punto segundo, págs. 2 y 3). En Prebásica se evalúa de manera cualitativa y las pruebas formativas se usan de forma natural o lúdica (punto tercero, A, numerales 1 y 2, pág. 3). En Básica, la Tabla Progresiva reparte los 100 puntos entre lo acumulativo y los exámenes (punto tercero, B, numeral 1, pág. 4). En la formación específica de Media, las actividades de taller/laboratorio valen 60 puntos y el examen 20 (punto tercero, C, numeral 2, pág. 6).',
  'A los educandos, porque se les certifica con una sola parte de lo que el acuerdo manda valorar y nadie corrige a tiempo lo que no aprendieron; y a las familias, que no reciben información de los logros y las dificultades.',
  'Respuesta abierta: por ejemplo, revisar con el docente el numeral que corresponde a su nivel, rehacer el registro con la tabla o la escala que manda el acuerdo, y acordar cómo se hará la evaluación diagnóstica y la formativa desde el siguiente periodo.',
];
const critErrorBank=[
  {k:'er-niveles-y-minima',txt:'"En Básica y Media hay tres niveles de desempeño. Y para aprobar basta con sesenta puntos".',g1:'son CUATRO niveles de desempeño (punto cuarto, pág. 7).',g2:'la nota mínima es de SETENTA puntos (punto tercero, B, numeral 2, pág. 4, y C, numeral 3, pág. 6).'},
  {k:'er-prebasica-y-recuperacion',txt:'"En Prebásica se califica con puntos, igual que en Básica. Y la recuperación se hace todos los meses".',g1:'en Prebásica se evalúa de manera CUALITATIVA (punto tercero, A, numeral 1, pág. 3).',g2:'la recuperación se realiza una sola VEZ, al FINALIZAR el año escolar (punto tercero, B, numeral 9, pág. 5).'},
  {k:'er-ciclo-y-egreso',txt:'"En el III Ciclo de Básica los exámenes valen treinta puntos. Y para graduarse de bachiller basta con aprobar el plan de estudio".',g1:'ahí los exámenes valen CINCUENTA puntos; treinta es del primer ciclo (punto tercero, B, numeral 1, pág. 4).',g2:'los requisitos de egreso son CINCO, y el plan de estudio es solo el primero (punto tercero, C, numeral 9, pág. 7).'}
];
const critDecisionBank=[
  'Faltan pocos días para cerrar el año y un docente del II Ciclo le muestra que nunca anotó valores y actitudes ni actividades extra aula: solo tiene exámenes. Puede pedirle que reparta esos puntos por igual a todos, puede aceptar la calificación solo con exámenes, o puede pedirle que reúna las evidencias que sí existen y complete lo anotado con la ponderación que manda el acuerdo, dejando constancia de lo que faltó.',
  'La familia de un educando del último año de bachillerato, con tres espacios curriculares reprobados después de la recuperación, le pide que «le ayude» para que se gradúe con sus compañeros. Puede pedir a los docentes que suban las calificaciones, puede negarse sin explicar nada, o puede explicar el camino que da el acuerdo para completar la trayectoria el año siguiente y acompañar a la familia en ese plan.',
  'Las docentes de Prebásica le piden cambiar la escala de la rúbrica por números «porque las familias la entienden mejor». Puede autorizar el cambio, puede prohibir que se hable del tema, o puede mantener la escala del acuerdo y organizar con ellas una reunión para explicar a las familias qué significa cada nivel de desarrollo.',
];
const critDecisionGuide='No hay una sola respuesta correcta. Se valora que quien responde diga qué gana y qué arriesga con cada camino y que cite el numeral del acuerdo que lo respalda (por ejemplo: la Tabla Progresiva de Básica reparte los 100 puntos entre lo acumulativo y los exámenes, punto tercero, B, numeral 1, pág. 4; quien reprueba hasta tres espacios curriculares en el último año de bachillerato puede completar su trayectoria el año siguiente en 20 semanas lectivas, punto tercero, C, numeral 8, pág. 7; y en Prebásica se evalúa de manera cualitativa, con la escala En inicio, En proceso y Logro previsto, punto tercero, A, numerales 1 y 3, págs. 3 y 4).';
const critCompareBank=[
  {k:'co-diagnostica-sumativa',a:'«Al empezar una unidad, una docente pregunta a sus alumnos qué saben del tema y lo apunta para planear sus clases».',b:'«Al cerrar el grado, la misma docente deja asentado el resultado final de cada alumno».',ga:'es la función diagnóstica: indaga los conocimientos previos para articularlos con los nuevos (punto segundo, pág. 2).',gb:'es la función sumativa: se realiza al término de un proceso, grado, ciclo o nivel para certificar el alcance de los aprendizajes (punto segundo, pág. 3).',gr:'Se parecen en que las dos son funciones de la evaluación que manda el acuerdo y las dos recogen información del educando. La diferencia está en el momento y el propósito: la primera mira lo que se trae, para planear; la segunda certifica lo alcanzado.'},
  {k:'co-escala-y-niveles',a:'«En la hoja de una niña del jardín dice: En proceso».',b:'«En la hoja de un muchacho de séptimo grado dice: 74 puntos».',ga:'es la escala de valoración del nivel de desarrollo, la del primer nivel educativo, que no usa puntos (punto tercero, A, numeral 3, pág. 4).',gb:'cae en el tercero de los niveles de desempeño contando desde arriba, el que va de 70 a 79 puntos (punto cuarto, pág. 7).',gr:'Se parecen en que las dos dicen en qué punto del aprendizaje está el educando. La diferencia está en el nivel educativo: En inicio, En proceso y Logro previsto son de Prebásica; Excelente, Avanzado, Básico e Inicial son de Básica y Media. No se mezclan.'},
  {k:'co-dos-retrasadas',a:'«Un educando de noveno grado cursa un área curricular en carácter de retrasada».',b:'«Un educando de undécimo grado fue promovido con un espacio curricular en carácter de retrasada».',ga:'es la materia retrasada del nivel básico: para educandos del tercer ciclo, con un área curricular o campo de conocimiento (punto tercero, B, numeral 10, pág. 5).',gb:'es la materia retrasada del nivel medio: promoción al grado subsiguiente con un (1) espacio curricular (punto tercero, C, numeral 7, pág. 6).',gr:'Se parecen en que las dos son gratuitas y usan las Tablas Progresivas de Evaluación y Ponderación vigentes. La diferencia está en la palabra que usa el acuerdo: área curricular o campo de conocimiento en Básica; espacio curricular en Media.'}
];
const critCauseBank=[
  {k:'cau-sin-diagnostica',cause:'Un docente empieza el curso sin averiguar qué saben ya sus alumnos.',guide:'No puede articular los conocimientos previos con los nuevos ni asegurar aprendizajes significativos.'},
  {k:'cau-sin-formativa',cause:'En un grado nadie mira cómo van los alumnos hasta la última prueba.',guide:'Los procesos didácticos no se adaptan a los progresos y necesidades que se observan.'},
  {k:'cau-prueba-tensa',cause:'A un grupo de pequeños de tercer grado del jardín se le aplica una prueba con tensión y sin juego.',guide:'No se cuidan las emociones de la niña y el niño.'},
  {k:'cau-bajo-la-minima',cause:'Un educando de sexto grado termina por debajo de lo que se pide para aprobar un área curricular.',guide:'Le corresponde la recuperación.'},
  {k:'cau-demasiados-reprobados',cause:'En el último año de bachillerato, alguien reprueba más de lo que cabe en el periodo corto.',guide:'Debe cursarlos de forma anual.'},
  {k:'cau-falta-requisito',cause:'Un bachiller en ciernes aprueba todas sus clases pero no cumple el Trabajo Educativo Social.',guide:'Todavía no puede obtener su título.'}
];
const critEffectBank=[
  {k:'ef-informe',effect:'Una familia del jardín sabe con detalle qué destrezas logró su hija.',guide:'El docente elaboró y entregó el informe pedagógico.'},
  {k:'ef-segundo-mas-alto',effect:'En un cuadro, un educando aparece en el segundo nivel de desempeño más alto.',guide:'Obtuvo entre 80 y 90 puntos.'},
  {k:'ef-campo-laboral',effect:'Los egresados de un bachillerato técnico se insertan con facilidad en el campo laboral.',guide:'Desarrollaron sus competencias y su cualificación profesional.'},
  {k:'ef-misma-reparticion',effect:'Dos docentes del mismo ciclo reparten los cien puntos de la misma manera.',guide:'Ambos aplican la Tabla Progresiva de Evaluación y Ponderación.'},
  {k:'ef-sin-pagar',effect:'Una familia no pagó nada por la materia que su hijo llevó pendiente.',guide:'El acuerdo dice que la retrasada es gratuita.'},
  {k:'ef-se-autoevalua',effect:'Una educanda reconoce sola sus errores y propone cómo mejorar.',guide:'La evaluación formativa espera que el educando se autoevalúe.'},
  {k:'ef-lineamientos-iguales',effect:'En todo un departamento, los nuevos lineamientos se entienden de la misma forma.',guide:'Hubo jornadas de inducción departamental.'}
];

// ===================== TEMAS =====================
// Los cuatro temas de la misión. Con ellos reparte sus preguntas el
// diagnóstico y dice el panel de «qué falta» de qué tema es cada fallo.
// `seccion` es la tarjeta de la guía de estudio donde empieza el tema;
// `normas` dice los puntos y las páginas del acuerdo que abarca.
const temasDirectiva=[
  {id:'base',nombre:'El acuerdo: base, funciones y disposiciones finales',emoji:'📜',seccion:'Guía (Aprende): Qué es el Acuerdo 0158-SE-2025',normas:'considerandos, págs. 1 y 2; PRIMERO, pág. 2; SEGUNDO, págs. 2 y 3; QUINTO, págs. 7 y 8; SEXTO, pág. 8; SÉPTIMO, pág. 8'},
  {id:'preb',nombre:'Prebásica: evaluación cualitativa',emoji:'🧒',seccion:'Guía (Aprende): Prebásica: se evalúa de manera cualitativa',normas:'TERCERO, A, numerales 1 a 4, págs. 3 y 4'},
  {id:'basi',nombre:'Básica: ponderación, aprobación y niveles de desempeño',emoji:'📊',seccion:'Guía (Aprende): Básica: la Tabla Progresiva por ciclo',normas:'TERCERO, B, numerales 1 a 10, págs. 4 y 5; CUARTO, pág. 7'},
  {id:'medi',nombre:'Media: ponderación, último año y egreso',emoji:'🎓',seccion:'Guía (Aprende): Media: las dos tablas de ponderación',normas:'TERCERO, C, numerales 1 a 9, págs. 5 a 7; CUARTO, pág. 7'}
];

// ===================== DIAGNÓSTICO DE ENTRADA =====================
// Cuarenta preguntas mixtas, diez por tema: verdadero o falso (`vf`),
// selección (`sel`) y completar (`comp`). No son las del examen: aquí
// se pregunta el dato de frente, para saber qué se trae antes de
// estudiar. Cada una dice su `tema` y su `norma` (punto, numeral y
// página del acuerdo); con eso el diagnóstico le dice a quien estudia
// qué le falta y dónde está.
const diagnosticoBanco=[
  // ── Tema 1 · El acuerdo: base, funciones y disposiciones finales ──
  {k:'dg-a-01',tema:'base',tipo:'sel',q:'¿Qué aprueba el punto PRIMERO del acuerdo?',o:['El calendario escolar','La Evaluación y Ponderación Progresiva de los Aprendizajes','El reglamento de la carrera docente','El plan de estudio de Media'],a:1,norma:'Acuerdo 0158-SE-2025, PRIMERO, pág. 2'},
  {k:'dg-a-02',tema:'base',tipo:'sel',q:'¿A qué centros educativos alcanza el acuerdo?',o:['Solo a los gubernamentales','Solo a los no gubernamentales','A los gubernamentales y a los no gubernamentales','Solo a los de jornada extendida'],a:2,norma:'Acuerdo 0158-SE-2025, PRIMERO, pág. 2'},
  {k:'dg-a-03',tema:'base',tipo:'sel',q:'¿En qué funciones se fundamenta la evaluación de los aprendizajes?',o:['Diagnóstica, Formativa y Sumativa','Oral, escrita y práctica','Interna, externa y mixta','Individual, grupal y colectiva'],a:0,norma:'Acuerdo 0158-SE-2025, SEGUNDO, pág. 2'},
  {k:'dg-a-04',tema:'base',tipo:'sel',q:'¿Qué acuerdo deroga por completo el punto SEXTO?',o:['El No. 2943-SE-2024','El No. 0158-SE-2024','Ninguno','El No. 0668-SE-2022'],a:3,norma:'Acuerdo 0158-SE-2025, SEXTO, pág. 8'},
  {k:'dg-a-05',tema:'base',tipo:'vf',q:'El acuerdo se declara de cumplimiento obligatorio para el año escolar 2025.',a:true,norma:'Acuerdo 0158-SE-2025, PRIMERO, pág. 2'},
  {k:'dg-a-06',tema:'base',tipo:'vf',q:'La función sumativa es la que indaga los conocimientos previos del educando.',a:false,norma:'Acuerdo 0158-SE-2025, SEGUNDO, págs. 2 y 3'},
  {k:'dg-a-07',tema:'base',tipo:'vf',q:'El acuerdo entra en vigencia un año después de su publicación en el Diario Oficial «La Gaceta».',a:false,norma:'Acuerdo 0158-SE-2025, SÉPTIMO, pág. 8'},
  {k:'dg-a-08',tema:'base',tipo:'comp',q:'La función que se aplica continuamente a lo largo del proceso enseñanza-aprendizaje es la ___.',a:'formativa',acc:['formativa','función formativa','la formativa'],norma:'Acuerdo 0158-SE-2025, SEGUNDO, págs. 2 y 3'},
  {k:'dg-a-09',tema:'base',tipo:'comp',q:'El instructivo de evaluación de los aprendizajes se emite en el mes de ___.',a:'marzo',acc:['marzo'],norma:'Acuerdo 0158-SE-2025, QUINTO, numeral 1, pág. 7'},
  {k:'dg-a-10',tema:'base',tipo:'comp',q:'El primer considerando cita el Artículo No. ___ de la Constitución de la República de Honduras.',a:'157',acc:['157'],norma:'Acuerdo 0158-SE-2025, CONSIDERANDO (1), pág. 1'},

  // ── Tema 2 · Prebásica ──
  {k:'dg-p-01',tema:'preb',tipo:'sel',q:'¿De qué manera se evalúa en Prebásica?',o:['Con nota de cero a cien','De manera cualitativa','Con exámenes escritos cada mes','Solo con tareas para la casa'],a:1,norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 1, pág. 3'},
  {k:'dg-p-02',tema:'preb',tipo:'sel',q:'¿Cuántas áreas de desarrollo integra la evaluación de Prebásica?',o:['Dos','Cuatro','Cinco','Tres'],a:3,norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 1, pág. 3'},
  {k:'dg-p-03',tema:'preb',tipo:'sel',q:'¿Cuál es la escala de valoración de la rúbrica de Prebásica?',o:['En inicio, En proceso y Logro previsto','Excelente, Avanzado, Básico e Inicial','Aprobado y reprobado','Bueno, muy bueno y sobresaliente'],a:0,norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 3, pág. 4'},
  {k:'dg-p-04',tema:'preb',tipo:'sel',q:'¿Qué documento entrega el docente al padre, madre o tutor al finalizar el año escolar?',o:['La rúbrica','El cuaderno de trabajo','El informe pedagógico','El registro anecdótico'],a:2,norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 4, pág. 4'},
  {k:'dg-p-05',tema:'preb',tipo:'vf',q:'Las pruebas formativas de Prebásica son para 3° grado y verifican trimestralmente el nivel de logro y avances.',a:true,norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 2, pág. 3'},
  {k:'dg-p-06',tema:'preb',tipo:'vf',q:'En Prebásica, el acuerdo manda registrar los logros con una tabla de puntos que suma 100.',a:false,norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 1, pág. 3'},
  {k:'dg-p-07',tema:'preb',tipo:'vf',q:'El registro anecdótico recoge breves descripciones de incidentes y anécdotas ocurridas en el aula, en grupo o individual.',a:true,norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 2, pág. 3'},
  {k:'dg-p-08',tema:'preb',tipo:'comp',q:'El nivel de desarrollo de quien evidencia el logro de los aprendizajes previstos en el tiempo programado se llama Logro ___.',a:'previsto',acc:['previsto','logro previsto'],norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 3, pág. 4'},
  {k:'dg-p-09',tema:'preb',tipo:'comp',q:'Las pruebas formativas se usan de forma natural o lúdica, para cuidar las ___ de la niña y el niño.',a:'emociones',acc:['emociones','emoción','emocion'],norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 2, pág. 3'},
  {k:'dg-p-10',tema:'preb',tipo:'comp',q:'El instrumento que describe los criterios a evaluar en cada actividad de aprendizaje se llama ___.',a:'rúbrica',acc:['rúbrica','rubrica','la rúbrica','la rubrica'],norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 2, pág. 3'},

  // ── Tema 3 · Básica y los niveles de desempeño ──
  {k:'dg-b-01',tema:'basi',tipo:'sel',q:'En el I Ciclo de Básica, ¿cuántos puntos valen los exámenes escritos/prácticos?',o:['30','40','50','20'],a:0,norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 1, pág. 4'},
  {k:'dg-b-02',tema:'basi',tipo:'sel',q:'¿Cuál es la nota mínima para aprobación en Básica?',o:['50 puntos','60 puntos','70 puntos','80 puntos'],a:2,norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 2, pág. 4'},
  {k:'dg-b-03',tema:'basi',tipo:'sel',q:'¿Cuántas veces se realiza la recuperación?',o:['Tres veces al año','Una vez, al finalizar el año escolar','Dos veces al año','Las que decida cada centro'],a:1,norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 9, pág. 5'},
  {k:'dg-b-04',tema:'basi',tipo:'sel',q:'¿A qué nivel de desempeño corresponde el rango de 80 a 90 puntos?',o:['Excelente','Básico','Inicial','Avanzado'],a:3,norma:'Acuerdo 0158-SE-2025, CUARTO, pág. 7'},
  {k:'dg-b-05',tema:'basi',tipo:'vf',q:'En el III Ciclo de Básica, los exámenes escritos/prácticos valen 50 puntos.',a:true,norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 1, pág. 4'},
  {k:'dg-b-06',tema:'basi',tipo:'vf',q:'En Básica, la materia retrasada es para los educandos de cualquiera de los tres ciclos.',a:false,norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 10, pág. 5'},
  {k:'dg-b-07',tema:'basi',tipo:'vf',q:'En Básica, las actividades extra aula valen más puntos en el III Ciclo que en el I Ciclo.',a:false,norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 1, pág. 4'},
  {k:'dg-b-08',tema:'basi',tipo:'comp',q:'En el II Ciclo de Básica, las actividades de aula valen ___ puntos.',a:'35',acc:['35','treinta y cinco'],norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 1, pág. 4'},
  {k:'dg-b-09',tema:'basi',tipo:'comp',q:'El nivel de desempeño que va de 91 a 100 puntos se llama ___.',a:'Excelente',acc:['excelente'],norma:'Acuerdo 0158-SE-2025, CUARTO, pág. 7'},
  {k:'dg-b-10',tema:'basi',tipo:'comp',q:'En los talleres vocacionales del III Ciclo Básico con orientación técnica, las actividades de taller/laboratorio valen ___ puntos.',a:'30',acc:['30','treinta'],norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 7, pág. 5'},

  // ── Tema 4 · Media ──
  {k:'dg-m-01',tema:'medi',tipo:'sel',q:'En la formación de fundamento del Décimo y Undécimo grado, ¿cuántos puntos vale el examen escrito/práctico?',o:['20','30','40','50'],a:3,norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 1, págs. 5 y 6'},
  {k:'dg-m-02',tema:'medi',tipo:'sel',q:'¿Cuál es la dimensión de más peso en la tabla de la formación específica de la jornada extendida?',o:['Las actividades de taller/laboratorio','El examen escrito/práctico','Las actividades extra aula','Los valores y actitudes'],a:0,norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 2, pág. 6'},
  {k:'dg-m-03',tema:'medi',tipo:'sel',q:'En Media, ¿con cuántos espacios curriculares en carácter de retrasada se puede ser promovido al grado subsiguiente?',o:['Con ninguno','Con uno','Con dos','Con tres'],a:1,norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 7, pág. 6'},
  {k:'dg-m-04',tema:'medi',tipo:'sel',q:'¿Cuál de estos es un requisito de egreso?',o:['Un examen de admisión','Una tesis de grado','El Trabajo Educativo Social (TES)','Un curso de computación'],a:2,norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 9, pág. 7'},
  {k:'dg-m-05',tema:'medi',tipo:'vf',q:'En Media, la nota mínima es de setenta (70) puntos en cada uno de los espacios curriculares del plan de estudio.',a:true,norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 3, pág. 6'},
  {k:'dg-m-06',tema:'medi',tipo:'vf',q:'El educando del último año de bachillerato que reprueba cuatro o más espacios curriculares puede completarlos en 20 semanas lectivas.',a:false,norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 8, pág. 7'},
  {k:'dg-m-07',tema:'medi',tipo:'vf',q:'La Práctica Profesional es un requisito de egreso aplicable a BTP.',a:true,norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 9, pág. 7'},
  {k:'dg-m-08',tema:'medi',tipo:'comp',q:'Quien reprobó hasta tres espacios curriculares en el último año de bachillerato puede completar su trayectoria educativa en un periodo de ___ semanas lectivas.',a:'20',acc:['20','veinte'],norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 8, pág. 7'},
  {k:'dg-m-09',tema:'medi',tipo:'comp',q:'En la formación específica de la jornada extendida, valores y actitudes vale ___ puntos.',a:'10',acc:['10','diez'],norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 2, pág. 6'},
  {k:'dg-m-10',tema:'medi',tipo:'comp',q:'Entre los requisitos de egreso está el Seminario-Taller de la Cátedra ___.',a:'Morazánica',acc:['morazánica','morazanica'],norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 9, pág. 7'}
];

// ===================== LABORATORIO DEL DIRECTOR =====================
// Casos de director: «¿qué hace usted si…?». El acuerdo NO trae un
// artículo que diga qué supervisa el director en la evaluación; por eso
// ningún caso afirma una función del director como norma. En cada caso
// se aplica una regla del acuerdo a una situación de un centro, y
// `norma` dice el numeral y la página que la resuelve. Una sola opción
// lleva `ok:true`. El «Centro Educativo Valle de Luz» no existe: es
// inventado, y la misión lo dice.
const laboratorioDirector={
  titulo:'Aplique el acuerdo en su centro',
  intro:'Usted dirige el Centro Educativo Valle de Luz, un centro inventado que atiende de Prebásica a Media. El acuerdo no trae un artículo que diga qué supervisa el director en la evaluación: aquí usted aplica sus reglas a situaciones del centro. Lea cada caso, decida qué haría usted y compare su decisión con el numeral del acuerdo que lo resuelve.',
  casos:[
    {k:'lab-alcance',tema:'base',titulo:'PRIMERO · ¿A quién alcanza?',
     situacion:'Una docente que viene de un colegio privado le dice que allá le aseguraron que el acuerdo de evaluación era solo para los centros del Estado.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le doy la razón: cada centro privado decide su propia ponderación.',ok:false,porque:'El punto PRIMERO aprueba la evaluación y ponderación para centros educativos gubernamentales y no gubernamentales.'},
       {t:'Le muestro el punto PRIMERO: el acuerdo alcanza a los centros gubernamentales y a los no gubernamentales.',ok:true,porque:'El PRIMERO lo aprueba para los niveles de Prebásica, Básica y Media, en sus diferentes modalidades de entrega y centros educativos gubernamentales y no gubernamentales.'},
       {t:'Le digo que el acuerdo solo se aplica en Básica.',ok:false,porque:'El PRIMERO nombra los tres niveles: Educación Prebásica, Básica y Media.'}
     ],norma:'Acuerdo 0158-SE-2025, PRIMERO, pág. 2'},
    {k:'lab-derogado',tema:'base',titulo:'SEXTO · El acuerdo de antes',
     situacion:'Un docente le entrega su plan de evaluación armado con el Acuerdo No. 0668-SE-2022, «porque así lo ha hecho siempre».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le pido que lo rehaga con el Acuerdo 0158-SE-2025: el otro quedó derogado.',ok:true,porque:'El punto SEXTO deroga el Acuerdo No. 0668-SE-2022 y todo lo relacionado con evaluación de aprendizajes establecido en el Acuerdo No. 2943-SE-2024.'},
       {t:'Lo acepto: los dos acuerdos valen a la vez.',ok:false,porque:'No valen a la vez: el SEXTO deroga el Acuerdo No. 0668-SE-2022.'},
       {t:'Le digo que escoja el acuerdo que más convenga a sus alumnos.',ok:false,porque:'No se escoge: el Acuerdo No. 0668-SE-2022 quedó derogado por el punto SEXTO.'}
     ],norma:'Acuerdo 0158-SE-2025, SEXTO, pág. 8'},
    {k:'lab-funciones',tema:'base',titulo:'SEGUNDO · Solo con el examen',
     situacion:'En un grado de su centro solo se evalúa con el examen de cada parcial. Nadie averigua qué saben los educandos al empezar ni revisa cómo van durante el proceso.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo dejo así: la única evaluación que cuenta es la del final.',ok:false,porque:'El SEGUNDO fundamenta la evaluación en tres funciones, no en una: Diagnóstica, Formativa y Sumativa.'},
       {t:'Elimino los exámenes y dejo solo la autoevaluación.',ok:false,porque:'La función sumativa certifica el alcance de los aprendizajes, y las tablas del TERCERO dan puntos a los exámenes escritos/prácticos.'},
       {t:'Pido que la evaluación cumpla las tres funciones: diagnóstica al inicio y durante el proceso, formativa continuamente y sumativa al término.',ok:true,porque:'El SEGUNDO manda que la evaluación de los aprendizajes se realice con fundamento en las funciones Diagnóstica, Formativa y Sumativa.'}
     ],norma:'Acuerdo 0158-SE-2025, SEGUNDO, págs. 2 y 3'},
    {k:'lab-preb-escala',tema:'preb',titulo:'Prebásica · «Deme la nota»',
     situacion:'Una familia de Prebásica le pide «la nota de cero a cien» de su hija, para compararla con la de un primo.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Explico que en Prebásica se evalúa de manera cualitativa y que la rúbrica usa la escala En inicio, En proceso y Logro previsto.',ok:true,porque:'El numeral 1 manda evaluar de manera cualitativa, y el numeral 3 da la escala de valoración del nivel de desarrollo: En inicio, En proceso y Logro previsto.'},
       {t:'Pido a la docente que convierta la escala a puntos.',ok:false,porque:'En Prebásica el acuerdo no trae tabla de puntos: manda evaluar de manera cualitativa.'},
       {t:'Le digo que la niña está en el nivel Avanzado.',ok:false,porque:'Excelente, Avanzado, Básico e Inicial son los niveles de desempeño de Básica y Media (punto CUARTO). La escala de Prebásica es otra.'}
     ],norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 1, pág. 3; TERCERO, A, numeral 3, pág. 4'},
    {k:'lab-preb-prueba',tema:'preb',titulo:'Prebásica · La prueba del trimestre',
     situacion:'La docente de 3° grado de Prebásica quiere aplicar su prueba formativa del trimestre con los niños en fila, en silencio y con tiempo medido.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'La apoyo: una prueba seria los prepara para lo que viene.',ok:false,porque:'El acuerdo pide utilizarla de forma natural o lúdica, para cuidar las emociones de la niña y el niño.'},
       {t:'Le pido que la aplique de forma natural o lúdica, para cuidar las emociones de la niña y el niño.',ok:true,porque:'Así lo dice la tabla de técnicas e instrumentos del numeral 2 de Prebásica: las pruebas formativas para 3° grado verifican trimestralmente el nivel de logro y avances, y se utilizan de forma natural o lúdica.'},
       {t:'Le pido que suspenda las pruebas formativas: en Prebásica no existen.',ok:false,porque:'Sí existen: están en la tabla de técnicas e instrumentos, para 3° grado.'}
     ],norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 2, pág. 3'},
    {k:'lab-preb-informe',tema:'preb',titulo:'Prebásica · Fin de año',
     situacion:'Termina el año escolar. Una docente de Prebásica propone entregar a las familias una felicitación general, igual para todos.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Acepto: en Prebásica no hace falta entregar nada más.',ok:false,porque:'El numeral 4 pide un informe pedagógico al finalizar el año escolar, para cada grado.'},
       {t:'Pido una boleta con puntos por área.',ok:false,porque:'En Prebásica se evalúa de manera cualitativa; lo que se entrega es el informe pedagógico.'},
       {t:'Pido el informe pedagógico de cada educando, para entregarlo al padre, madre o tutor.',ok:true,porque:'Es el numeral 4 de Prebásica: al finalizar el año escolar para cada grado, el docente elabora y entrega al padre, madre o tutor el informe pedagógico que describe las competencias, habilidades, destrezas y conocimientos de las áreas de desarrollo logradas por el educando.'}
     ],norma:'Acuerdo 0158-SE-2025, TERCERO, A, numeral 4, pág. 4'},
    {k:'lab-basi-tabla',tema:'basi',titulo:'Básica · El registro de 5° grado',
     situacion:'Al revisar el registro de un docente de 5° grado, usted ve que el examen vale 60 puntos y todo lo demás 40.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le pido ajustarlo a la Tabla Progresiva del II Ciclo: actividades de aula 35, extra aula 10, valores y actitudes 10, expresiones artísticas, deportivas y humanísticas 5 y exámenes 40.',ok:true,porque:'Es la fila del II Ciclo (4°, 5° y 6°) de la Tabla Progresiva de Evaluación y Ponderación, que está en el numeral 1 de Básica: 35, 10, 10 y 5 de acumulativo, y 40 de exámenes escritos/prácticos.'},
       {t:'Lo dejo: cada docente pondera según su criterio.',ok:false,porque:'El numeral 1 dice que los logros se registran conforme a la Tabla Progresiva de Evaluación y Ponderación.'},
       {t:'Le pido usar 50 puntos de examen.',ok:false,porque:'Los 50 puntos de exámenes son del III Ciclo (7°, 8° y 9°). En el II Ciclo son 40.'}
     ],norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 1, pág. 4'},
    {k:'lab-basi-68',tema:'basi',titulo:'Básica · Terminó con 68',
     situacion:'Un educando de 8° grado termina el año con 68 puntos en un área curricular. El docente le propone a usted «redondearlo» a 70.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Acepto: 68 se redondea a 70.',ok:false,porque:'La nota mínima es de setenta (70) puntos, y el acuerdo no trae ninguna regla de redondeo.'},
       {t:'Explico que no alcanzó la nota mínima de 70 y que le corresponde la recuperación, una vez al finalizar el año escolar.',ok:true,porque:'Según el numeral 2 de Básica, la nota mínima para aprobación es de setenta (70) puntos en cada una de las áreas curriculares y los campos de conocimiento. Según el numeral 9, la recuperación se realiza una vez (1) al finalizar el año escolar, para quienes no la alcanzaron.'},
       {t:'Le doy tres oportunidades de recuperación.',ok:false,porque:'El numeral 9 dice que la recuperación se realiza una vez (1) al finalizar el año escolar.'}
     ],norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 2, pág. 4; TERCERO, B, numeral 9, pág. 5'},
    {k:'lab-basi-retrasada',tema:'basi',titulo:'Básica · La materia retrasada',
     situacion:'Un educando del III Ciclo va a cursar un área curricular en carácter de retrasada. La familia le pregunta cuánto tiene que pagar.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Cobro la cuota que fije el personal docente.',ok:false,porque:'El numeral 10 dice que se cursa de forma gratuita.'},
       {t:'Le digo que en Básica no existe la materia retrasada.',ok:false,porque:'Sí existe: es para los educandos del III ciclo, con un área curricular o campo de conocimiento.'},
       {t:'Respondo que es gratuita y que se evalúa con las Tablas Progresivas de Evaluación y Ponderación vigentes.',ok:true,porque:'Es el numeral 10 de Básica: los educandos del III ciclo podrán cursar un área curricular o campo de conocimiento en carácter de retrasada de forma gratuita, utilizando las Tablas Progresivas de Evaluación y Ponderación vigentes.'}
     ],norma:'Acuerdo 0158-SE-2025, TERCERO, B, numeral 10, pág. 5'},
    {k:'lab-niveles-90',tema:'basi',titulo:'CUARTO · El borde de los 90',
     situacion:'En el cuadro de un docente, un educando con 90 puntos aparece en el nivel de desempeño Excelente.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Pido corregirlo: la tabla pone de 80 a 90 en Avanzado; Excelente va de 91 a 100.',ok:true,porque:'La tabla del CUARTO dice: 91 a 100, Excelente; 80 a 90, Avanzado; 70 a 79, Básico; Hasta 69, Inicial.'},
       {t:'Lo dejo: con 90 ya es Excelente.',ok:false,porque:'Excelente empieza en 91. El rango de 80 a 90 es Avanzado.'},
       {t:'Pido pasarlo a Básico.',ok:false,porque:'Básico va de 70 a 79. Con 90 puntos el nivel es Avanzado.'}
     ],norma:'Acuerdo 0158-SE-2025, CUARTO, pág. 7'},
    {k:'lab-decimales',tema:'basi',titulo:'CUARTO · Una nota con decimales',
     situacion:'Un docente le pregunta en qué nivel de desempeño va un promedio de 79.5 puntos.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le digo que el acuerdo manda redondear hacia arriba: Avanzado.',ok:false,porque:'El acuerdo no dice eso: la tabla del CUARTO trae los rangos en números enteros y no habla de decimales.'},
       {t:'Le digo que la tabla trae los rangos en números enteros y no resuelve los decimales; lo consultamos antes de decidir y dejamos por escrito lo que se resuelva.',ok:true,porque:'El CUARTO imprime «70 a 79» y «80 a 90», sin decimales: el acuerdo no resuelve este caso. El QUINTO anuncia un instructivo que apoya su aplicación; ese instructivo no está entre las fuentes de esta misión.'},
       {t:'Le digo que el acuerdo manda quitar los decimales: Básico.',ok:false,porque:'El acuerdo tampoco dice eso: no trae ninguna regla para los decimales.'}
     ],norma:'Acuerdo 0158-SE-2025, CUARTO, pág. 7; QUINTO, numeral 1, pág. 7'},
    {k:'lab-media-especifica',tema:'medi',titulo:'Media · El taller de la jornada extendida',
     situacion:'En el Bachillerato Técnico Profesional de jornada extendida, el instructor evalúa la formación específica con un examen de 50 puntos.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo dejo: 50 puntos de examen es la tabla de toda Media.',ok:false,porque:'Esa es la tabla de la formación de fundamento y la formación orientada (numeral 1). La formación específica tiene la suya.'},
       {t:'Le pido que el examen valga 30, como en el I Ciclo.',ok:false,porque:'Los 30 puntos son de los exámenes del I Ciclo de Básica, no de Media.'},
       {t:'Le pido usar la tabla de la formación específica: taller/laboratorio 60, extra aula 10, valores y actitudes 10 y examen 20.',ok:true,porque:'La tabla del numeral 2 da 60 puntos a las actividades de taller/laboratorio, 10 a las actividades extra aula, 10 a valores y actitudes y 20 al examen escrito/práctico.'}
     ],norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 2, pág. 6'},
    {k:'lab-media-ultimo',tema:'medi',titulo:'Media · Tres espacios en el último año',
     situacion:'Después de la recuperación, una educanda del último año de bachillerato quedó con tres espacios curriculares reprobados. La familia teme que repita todo el año.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le digo que debe cursarlos de forma anual.',ok:false,porque:'Eso es para quien reprueba cuatro (4) o más espacios curriculares.'},
       {t:'Explico que puede completar su trayectoria educativa el año siguiente, en un periodo de 20 semanas lectivas (6 meses).',ok:true,porque:'El numeral 8 lo dice para quienes cursan el último año de Bachillerato en las modalidades de Científico Humanista y Técnico Profesional y, después de la recuperación, hayan reprobado hasta tres (3) espacios curriculares.'},
       {t:'Le entrego el título y que los apruebe después.',ok:false,porque:'El Plan de Estudio es el primero de los requisitos de egreso, que se aprueban previo a la obtención del título (numeral 9).'}
     ],norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 8, pág. 7'},
    {k:'lab-media-egreso',tema:'medi',titulo:'Media · Antes del título',
     situacion:'Un educando del Bachillerato en Ciencias y Humanidades aprobó su plan de estudio y pide su título. En su expediente no consta el Trabajo Educativo Social.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Reviso los requisitos de egreso: le falta el TES. De la Práctica Profesional, el acuerdo dice que es aplicable a BTP.',ok:true,porque:'Los requisitos de egreso, que están en el numeral 9 de Media, son: Plan de Estudio, Evaluación del Himno Nacional, Seminario-Taller de la Cátedra Morazánica, Trabajo Educativo Social (TES) y Práctica Profesional (aplicable a BTP).'},
       {t:'Le exijo también la Práctica Profesional.',ok:false,porque:'El acuerdo la señala como aplicable a BTP.'},
       {t:'Tramito el título: con el plan de estudio aprobado basta.',ok:false,porque:'Previo a la obtención del título se deben aprobar todos los requisitos de egreso que le corresponden, y el TES es uno de ellos.'}
     ],norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 9, pág. 7'},
    {k:'lab-media-retrasada',tema:'medi',titulo:'Media · Un espacio pendiente',
     situacion:'Después de la recuperación, un educando de Décimo grado quedó con un espacio curricular reprobado.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo hago repetir el grado completo.',ok:false,porque:'El numeral 7 permite la promoción al grado subsiguiente con un (1) espacio curricular en carácter de retrasada.'},
       {t:'Lo promuevo y doy el espacio por aprobado.',ok:false,porque:'No se da por aprobado: lo lleva en carácter de retrasada.'},
       {t:'Puede ser promovido al grado subsiguiente y llevar ese espacio curricular en carácter de retrasada, de forma gratuita.',ok:true,porque:'Es el numeral 7 de Media: los educandos del nivel de Educación Media podrán ser promovidos al grado subsiguiente con un (1) espacio curricular en carácter de retrasada de forma gratuita, utilizando las Tablas Progresivas de Evaluación y Ponderación vigentes.'}
     ],norma:'Acuerdo 0158-SE-2025, TERCERO, C, numeral 7, pág. 6'}
  ]
};
