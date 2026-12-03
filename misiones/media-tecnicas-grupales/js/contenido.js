/* ============================================================
   M.E.T.A.S · Misión Técnicas grupales y entrevista · CONTENIDO
   ------------------------------------------------------------
   Aquí solo hay datos: lo que la misión dice, pregunta y guarda. Ni
   una función. Quien pinta las pantallas, lleva el XP y arma el examen
   es el motor compartido (js/motor-mision.js).

   Para corregir un dato de esta misión se toca ESTE archivo y nada más.

   ► PARA QUIÉN ES. Español de Educación Media: la usan los dos años
     del Bachillerato (10.º y 11.º, BCH y BTP). Cada pregunta del examen
     dice su `grado` y, en `curriculo`, la página del programa de donde
     sale. ⚠️ Esos grados son para el docente: ni la pantalla del alumno
     ni la ficha dicen grado ni nivel (regla de Josué del 2 de diciembre
     de 2026). Lo curricular se lee solo en la pestaña Recursos, en las
     tarjetas cuyo id empieza por «docente-». Lo vigila
     `_dev/verifica-sin-marcas-de-grado-espanol-iii.js`.

   ► DE DÓNDE SALE CADA COSA (todo está en `_dev/`):
     · BCH = `_dev/dcnb-pdf/cnb-media-bch-ciencias-y-humanidades.pdf`
       (Versión Preliminar 2025). Español de 11.º: p. 109, «CE1.3.
       Elabora y realiza entrevistas, debates, propagandas
       publicitarias, con personas de su comunidad, compañeros y
       docentes»; p. 110, conceptual «Técnicas grupales» y «CE3.4-
       Organiza y participa en conversatorios sobre la lectura de las
       obras de escritores hondureños»; p. 111, procedimentales «La
       entrevista» y «El debate, mesa redonda y el panel», y
       actitudinales «Tolerancia y respeto por la opinión ajena» y
       «Cortesía»; p. 112, «Disposición para seguir reglas y normas de
       trabajo» y «Plenarias y conversatorios». Español de 10.º: p. 11,
       «CE1.4. Ejercita estrategias discursivas como: escuchar,
       argumentar, negociar y consensuar ideas a través de las
       diferentes formas de intercambio»; p. 14, «El contrato
       comunicativo y los ejes de relación interpersonal (La persona
       social, la cortesía)»; p. 15, «Respeto a sus interlocutores en
       la práctica del discurso oral» y «Emisión de juicios de
       pensamiento propio y respeta el pensamiento divergente»; p. 16,
       «Formas de expresión oral (debates, entrevistas, foros, etc.)».
     · BTP = `_dev/dcnb-pdf/cnb-media-btp-administracion-empresas-2025.pdf`.
       Español de 11.º: p. 94, «CE1.4 Conoce los elementos de una
       entrevista para el ámbito laboral y social» y «CE1.6 Aplica las
       diferentes técnicas grupales en el desarrollo de temas
       previamente investigados»; p. 96, «La entrevista laboral»,
       «Técnicas grupales» y «Elementos y comportamiento en la
       entrevista»; p. 97, «El debate, la mesa redonda y el panel.» y
       «Participación ordenada en las discusiones»; p. 98, «Planifica y
       realiza entrevistas locales y/o nacionales». Español de 10.º:
       p. 12, el CE1.4; p. 14, la cortesía; p. 15, el respeto a los
       interlocutores; p. 16, las formas de expresión oral. En
       `cnb-media-btp-sistematizacion-informatica-12-2025.pdf` el mismo
       programa corre unas páginas: CE1.4 y CE1.6 de 11.º en la p. 96 y
       «El debate, la mesa redonda y el panel.» en la p. 98.
     · El programa de Media NOMBRA la entrevista, el debate, la mesa
       redonda, el panel y el foro, y no define ninguno. Las únicas
       definiciones que hay en `_dev/` son las del DCNEB de III Ciclo
       (`_dev/dcnb-pdf/dcneb-basica-iii-ciclo.pdf`, p. 85 del PDF), que
       las da para la Básica: debate, «conversación ordenada y metódica
       acerca de un tema específico»; mesa redonda, «diálogo sostenido
       por un grupo reducido de personas»; foro, «discusión de un tema,
       por parte de un público y con la dirección de una persona
       designada»; panel, «reunión de especialistas o personas bien
       informadas acerca de determinado tema, quienes aportan puntos de
       vista divergentes»; asamblea, la que «reúne a personas vinculadas
       por un propósito común». En la misma página están los pasos de
       la entrevista («Definen el propósito de la entrevista»,
       «Seleccionan las personas a entrevistar», «Elaboran la guía o
       guion de la entrevista», «Definen el momento de su realización»)
       y el «uso correcto de turnos de intercambio». La p. 158 pide
       abrir con la «presentación de los expositores» y las
       «indicaciones de las normas a seguir», y cerrar con una síntesis.
       Aquí se dicen con palabras nuestras, sin comillas.
     · TODOS los ejemplos, situaciones y diálogos son inventados para
       esta misión. La guía y la ficha lo dicen («ejemplo nuestro»); en
       el examen lo dice el `curriculo` de la pregunta. No hay ninguna
       cita de autor, ningún dato de una persona real ni ninguna cifra.

   ► REDACCIÓN NUESTRA (no hay fuente en `_dev/`; se escribió clara y
     no es cita de nadie). PENDIENTE DE COTEJAR con un manual de
     comunicación oral o con el libro de texto oficial cuando haya uno:
     · «Entrevista»: diálogo en que una persona pregunta y otra
       responde, para conseguir información u opiniones.
     · Los nombres de las cuatro etapas de la entrevista (preparación,
       apertura, desarrollo y cierre). El DCNEB da los pasos, no los
       nombres.
     · «Pregunta abierta» y «pregunta cerrada».
     · Que el debate enfrente dos posturas («a favor y en contra») y
       que la mesa redonda no tenga bandos: es la manera más común de
       distinguirlas en la escuela, pero los manuales no trazan todos
       la misma raya entre mesa redonda y panel.
     · «Moderador» (el DCNEB dice «coordinador»), «panelista»,
       «secretario o relator», «jurado», «réplica», «ronda»,
       «consenso», «postura» y «argumento», tal como se explican aquí.
     · Las normas de cortesía y de turnos, y los consejos para la
       entrevista laboral: el programa pide el contenido y no da la
       lista.
     · El conversatorio, la plenaria y el simposio se nombran en la
       guía con una línea cada uno y quedan FUERA del examen: el
       programa los nombra y no hay con qué acreditar una definición.

   ► LO QUE SE DEJÓ FUERA:
     · La oratoria, la declamación y la exposición oral con guion
       (10.º y 11.º): son otra misión.
     · La publicidad y la propaganda, que el CE1.3 nombra junto a la
       entrevista y el debate: son otra misión.
     · La hoja de vida y la carta de solicitud de empleo (BTP de 11.º).
     · El reportaje y la entrevista escrita como texto periodístico:
       aquí la entrevista es la conversación, no el texto que se
       publica después.

   ⚠️ El orden de cada banco del examen no se cambia una vez aprobado:
   decide qué preguntas caen en cada forma. Esta misión nació con sus 50
   formas y todavía no tiene nada congelado (espera el visto bueno).

   Va como declaraciones de JavaScript y no como un archivo .json porque
   los guiones de la página leen SAVE_KEY, xp y done en cuanto carga, y
   Campeonísimo busca el banco de selección múltiple por su declaración.
   Por eso mismo, en estos comentarios no se escribe una declaración de
   ejemplo: el lector la tomaría por la de verdad.
   ============================================================ */

// ===================== TEXTOS PROPIOS DE LA MISIÓN =====================
const TEXTOS={
  titulo:'Técnicas grupales y entrevista',
  emoji:'🎙️',
  materia:'Español',
  confeti:['#0f766e','#4ba89f','#d97706','#f59e0b','#fde68a'],
  impresion:{acento:'#c49000',fondo:'#fef9e7'},
  rutaEtiqueta:'Secuencia',
  widgetIdentifica:{paso:'Situación',fin:'🎉 ¡Todas las situaciones resueltas!'},
  tareaIdentifica:['Copia cada pregunta en tu cuaderno. Escribe al lado si es abierta o cerrada y por qué.','<strong>Ejemplo:</strong> ¿Cómo llegó el agua al barrio? → <span style="color:var(--jade);font-weight:700;">Abierta: pide contar</span>'],
  tareaClasifica:{instruccion:'Copia la siguiente tabla en tu cuaderno y complétala con cada situación.',columnas:['Situación','Técnica','¿Quién dirige?','¿Quiénes hablan?','¿Para qué sirve?']},
  diploma:['¡Sigue practicando: hablando se entiende la gente!','¡Muy buen trabajo!','¡Ya reconoces cada técnica!','¡Sabes preguntar y sabes escuchar!','¡Ya puedes dirigir una conversación con orden y respeto!']
};

// ===================== IDENTIDAD Y GUARDADO =====================
const SAVE_KEY='tecnicas_grupales_v1';
const MXP=200;
const TOTAL_SECTIONS=13;

// ===================== LOGROS =====================
const ACHIEVEMENTS={
  primer_quiz:{icon:'🎙️',label:'Primer quiz de las técnicas superado'},
  flash_master:{icon:'🃏',label:'Todas las tarjetas de las técnicas exploradas'},
  clasif_pro:{icon:'🗂️',label:'Clasificador de preguntas y de normas'},
  id_master:{icon:'🔍',label:'Buen ojo para los papeles de cada quien'},
  reto_hero:{icon:'🏆',label:'Héroe del reto de las técnicas'},
  nivel3:{icon:'❓',label:'¡Preguntón curioso! Nivel 3'},
  nivel5:{icon:'⚖️',label:'¡Sabe moderar! Nivel 6'},
  widgets_master:{icon:'🧩',label:'Widgets de las técnicas dominados'}
};

// ===================== NIVELES =====================
const lvls=[{t:0,n:'Oyente 🌱'},{t:25,n:'Participante 🙋'},{t:55,n:'Preguntón curioso ❓'},{t:90,n:'Sabe entrevistar 🎙️'},{t:130,n:'Sabe exponer 🪑'},{t:165,n:'Sabe moderar ⚖️'},{t:190,n:'Voz de la comunidad 🏆'}];

// ===================== TARJETAS =====================
// Todos los ejemplos son nuestros, escritos para esta misión.
const fcData=[
  {w:'Técnica grupal',a:'👥 Manera <strong>ordenada</strong> de conversar o discutir en grupo: tiene un tema, papeles repartidos, pasos y normas.'},
  {w:'Entrevista',a:'🎙️ Diálogo en que <strong>una persona pregunta y otra responde</strong>, para conseguir información u opiniones.'},
  {w:'Debate',a:'⚔️ Discusión ordenada entre <strong>dos posturas contrarias</strong>: una a favor y otra en contra. Cada una se defiende con argumentos.'},
  {w:'Mesa redonda',a:'⭕ Un <strong>grupo pequeño</strong> conversa sobre un tema. Nadie defiende un bando: cada quien aporta lo que sabe, en igualdad.'},
  {w:'Panel',a:'🪑 Varias personas que <strong>conocen bien un tema</strong> lo exponen ante un público, cada una desde su experiencia.'},
  {w:'Foro',a:'🙋 <strong>Todo el público</strong> opina y pregunta sobre un tema, con una persona que dirige y da la palabra.'},
  {w:'Moderador o moderadora',a:'⚖️ Presenta el tema, <strong>da la palabra</strong>, cuida el tiempo y el orden. No toma partido.'},
  {w:'Panelista',a:'🧑‍🏫 Cada persona invitada que <strong>expone en un panel</strong>.'},
  {w:'Entrevistador y entrevistado',a:'🎤 El entrevistador <strong>hace las preguntas</strong>; el entrevistado <strong>las responde</strong>.'},
  {w:'Guía de entrevista',a:'📝 La <strong>lista de preguntas</strong> que se prepara antes de la entrevista y se lleva escrita.'},
  {w:'Pregunta abierta',a:'💬 Pide <strong>explicar, contar u opinar</strong>. Ejemplo nuestro: «¿Cómo llegó el agua al barrio?».'},
  {w:'Pregunta cerrada',a:'☑️ Se contesta con <strong>«sí», «no» o un dato corto</strong>. Ejemplo nuestro: «¿Nació usted aquí?».'},
  {w:'Turno de palabra',a:'✋ El momento en que <strong>le toca hablar</strong> a cada quien. Se pide, se espera y se respeta.'},
  {w:'Consenso',a:'🤝 El <strong>acuerdo que todos aceptan</strong> después de escucharse y discutir.'}
];

// ===================== QUIZ =====================
const qzData=[
  {q:'Vas a preguntarle a la enfermera del centro de salud cómo prevenir el dengue y a anotar lo que conteste. Eso es…',o:['a) un debate','b) una entrevista','c) un foro','d) un panel'],c:1},
  {q:'¿Qué hace diferente al debate de las otras técnicas?',o:['a) Que nadie lo dirige','b) Que solo habla una persona','c) Que se enfrentan dos posturas contrarias','d) Que no necesita preparación'],c:2},
  {q:'¿Quién da la palabra y cuida el tiempo en una mesa redonda?',o:['a) Quien modera','b) El público','c) El entrevistado','d) El último que llegó'],c:0},
  {q:'«¿Cómo empezó usted a tejer sombreros?» es una pregunta…',o:['a) cerrada, porque es corta','b) cerrada, porque lleva signos','c) abierta, porque es difícil','d) abierta, porque pide contar'],c:3},
  {q:'¿En qué etapa de la entrevista se escriben las preguntas?',o:['a) En la apertura','b) En la preparación','c) En el desarrollo','d) En el cierre'],c:1},
  {q:'En un panel, las personas que exponen son…',o:['a) todas las del público','b) dos equipos contrarios','c) invitadas que conocen bien el tema','d) las que piden la palabra primero'],c:2},
  {q:'Tu compañero dice algo con lo que no estás de acuerdo. Lo correcto es…',o:['a) esperar tu turno y dar tus razones','b) interrumpirlo de inmediato','c) reírte para que se calle','d) salirte del salón'],c:0},
  {q:'¿Cuál es el orden de las etapas de una entrevista?',o:['a) Apertura, preparación, cierre, desarrollo','b) Desarrollo, apertura, preparación, cierre','c) Cierre, desarrollo, apertura, preparación','d) Preparación, apertura, desarrollo, cierre'],c:3},
  {q:'En un foro, ¿quiénes pueden opinar y preguntar?',o:['a) Solo los especialistas','b) Todas las personas presentes, pidiendo la palabra','c) Solo quien dirige','d) Nadie: solo se escucha'],c:1}
];

// ===================== CLASIFICA =====================
const classGroups=[
  {label:['Abierta','Cerrada'],headA:'💬 Abierta (pide contar o explicar)',headB:'☑️ Cerrada (sí, no o un dato corto)',colA:'abi',colB:'cer',
   words:[{w:'«¿Cómo llegó el agua al barrio?»',t:'abi'},{w:'«¿Tiene hijos en la escuela?»',t:'cer'},{w:'«¿Por qué escogió ese oficio?»',t:'abi'},{w:'«¿En qué año nació?»',t:'cer'},{w:'«¿Qué opina del nuevo parque?»',t:'abi'},{w:'«¿Vive cerca de aquí?»',t:'cer'},{w:'«¿Qué recuerda de su primer día de trabajo?»',t:'abi'},{w:'«¿Cuántos nietos tiene?»',t:'cer'},{w:'«¿Cómo se prepara una buena tortilla?»',t:'abi'},{w:'«¿Le gusta el café?»',t:'cer'}]},
  {label:['Ayuda','Estorba'],headA:'✓ Ayuda a la conversación',headB:'✗ Estorba la conversación',colA:'ayu',colB:'est',
   words:[{w:'Pedir la palabra',t:'ayu'},{w:'Hablar encima de otro',t:'est'},{w:'Mirar a quien habla',t:'ayu'},{w:'Burlarse de una opinión',t:'est'},{w:'Respetar el tiempo acordado',t:'ayu'},{w:'Revisar el teléfono mientras otro habla',t:'est'},{w:'Dar razones',t:'ayu'},{w:'Levantar la voz para imponerse',t:'est'},{w:'Agradecer la participación',t:'ayu'},{w:'Salirse del tema',t:'est'}]},
  {label:['Antes','Durante'],headA:'📝 Antes de la entrevista (preparación)',headB:'🎙️ Durante la entrevista',colA:'ant',colB:'dur',
   words:[{w:'Definir para qué se hace',t:'ant'},{w:'Saludar y presentarse',t:'dur'},{w:'Escoger a la persona',t:'ant'},{w:'Hacer las preguntas de la guía',t:'dur'},{w:'Averiguar sobre el tema',t:'ant'},{w:'Escuchar con atención',t:'dur'},{w:'Escribir la guía de preguntas',t:'ant'},{w:'Tomar notas de las respuestas',t:'dur'},{w:'Acordar el día, la hora y el lugar',t:'ant'},{w:'Agradecer y despedirse',t:'dur'}]},
  {label:['Modera','Participa'],headA:'⚖️ Le toca a quien modera',headB:'🙋 Le toca a quien participa',colA:'mod',colB:'par',
   words:[{w:'Presentar el tema',t:'mod'},{w:'Dar sus razones',t:'par'},{w:'Dar la palabra',t:'mod'},{w:'Pedir la palabra',t:'par'},{w:'Avisar que el tiempo se acaba',t:'mod'},{w:'Escuchar a los demás',t:'par'},{w:'Recordar las normas',t:'mod'},{w:'Preparar lo que va a decir',t:'par'},{w:'Resumir las conclusiones',t:'mod'},{w:'Respetar su turno',t:'par'}]}
];

// ===================== IDENTIFICA =====================
// `c` es la posición de la palabra que hay que tocar, contando desde cero.
const idData=[
  {s:['¿Cómo','aprendió','usted','a','hacer','rosquillas?'],c:0,busca:'la palabra que vuelve abierta la pregunta'},
  {s:['Karla','entrevistó','ayer','a','doña','Marta.'],c:5,busca:'el nombre de la entrevistada'},
  {s:['Daniela','dio','la','palabra','a','cada','participante.'],c:0,busca:'quién modera'},
  {s:['La','enfermera','explicó','el','dengue','ante','el','público.'],c:1,busca:'quién es la panelista'},
  {s:['Primero','saludó,','luego','preguntó','y','al','final','agradeció.'],c:7,busca:'la acción que pertenece al cierre'},
  {s:['Levanta','la','mano','y','espera','tu','turno.'],c:6,busca:'lo que se respeta para no hablar encima de otro'},
  {s:['Después','de','discutir,','todos','aceptaron','el','mismo','acuerdo.'],c:7,busca:'la palabra que nombra el consenso'},
  {s:['Antes','de','la','entrevista,','Karla','escribió','su','guía.'],c:7,busca:'lo que se prepara con las preguntas'}
];

// ===================== COMPLETA =====================
const cmpData=[
  {s:'En una entrevista, una persona pregunta y otra ___.',opts:['responde','vota','modera'],c:0},
  {s:'En un debate se enfrentan dos posturas ___.',opts:['iguales','contrarias','secretas'],c:1},
  {s:'En el panel exponen personas que ___ bien el tema.',opts:['ignoran','temen','conocen'],c:2},
  {s:'En el foro participa todo el ___.',opts:['público','jurado','equipo ganador'],c:0},
  {s:'Quien modera da la ___ y cuida el tiempo.',opts:['nota','palabra','razón'],c:1},
  {s:'Una pregunta ___ se contesta con «sí» o «no».',opts:['abierta','larga','cerrada'],c:2},
  {s:'La guía de preguntas se escribe en la etapa de ___.',opts:['preparación','cierre','desarrollo'],c:0},
  {s:'La entrevista termina con el ___: agradecer y despedirse.',opts:['saludo','cierre','tema'],c:1}
];

// ===================== WIDGETS =====================
// «Ponlo en orden»: los pasos van escritos en el orden correcto; el motor los baraja.
const ordenaData=[
  {label:'Las cuatro etapas de una entrevista',steps:['Preparación','Apertura','Desarrollo','Cierre']},
  {label:'Lo que hizo Karla para entrevistar a don Julio (ejemplo nuestro)',steps:['Decidió qué quería averiguar','Escribió su guía de preguntas','Saludó y explicó para qué era la entrevista','Hizo las preguntas y escuchó','Agradeció y se despidió']},
  {label:'Los pasos de una mesa redonda',steps:['Escoger el tema y repartir los papeles','Presentar el tema y a los participantes','Primera ronda: cada quien expone','Preguntas del público','Conclusiones']}
];
// «¿Qué técnica es?»: situaciones inventadas para esta misión.
const describeData=[
  {desc:'Dos equipos discuten si conviene alargar el recreo. Uno defiende que sí y el otro que no.',ans:'Debate',opts:['Debate','Panel','Foro','Entrevista']},
  {desc:'Un alumno le pregunta a la directora por la historia del centro y graba lo que ella contesta.',ans:'Entrevista',opts:['Mesa redonda','Entrevista','Debate','Foro']},
  {desc:'Un bombero, una doctora y un maestro explican ante el grado qué hacer en un temblor.',ans:'Panel',opts:['Foro','Debate','Panel','Entrevista']},
  {desc:'Terminada la película, todo el salón opina y pregunta mientras una alumna da la palabra.',ans:'Foro',opts:['Panel','Mesa redonda','Entrevista','Foro']},
  {desc:'Cinco compañeros conversan en círculo sobre un cuento que todos leyeron. No hay bandos.',ans:'Mesa redonda',opts:['Mesa redonda','Debate','Panel','Foro']},
  {desc:'Un equipo afirma que las redes sociales unen a la gente; el otro, que la separan. Cada uno responde al contrario.',ans:'Debate',opts:['Foro','Debate','Entrevista','Mesa redonda']},
  {desc:'Una joven que busca empleo contesta las preguntas de la dueña de la panadería.',ans:'Entrevista',opts:['Panel','Foro','Entrevista','Debate']},
  {desc:'Tres mujeres que dirigen cooperativas cuentan, una por una, cómo empezaron. Luego el público pregunta.',ans:'Panel',opts:['Debate','Mesa redonda','Entrevista','Panel']}
];
// «¿Para qué lo dice?»: frases inventadas de quien modera o entrevista.
const emparejaData=[
  {term:'«Tiene la palabra Daniela.»',resp:'Para dar el turno',opts:['Para dar el turno','Para cerrar la actividad','Para presentar el tema','Para pedir un ejemplo']},
  {term:'«Le quedan treinta segundos.»',resp:'Para avisar del tiempo',opts:['Para dar la bienvenida','Para avisar del tiempo','Para cambiar de tema','Para pedir permiso']},
  {term:'«Volvamos al tema, por favor.»',resp:'Para que la conversación no se desvíe',opts:['Para despedirse','Para dar el turno','Para que la conversación no se desvíe','Para agradecer']},
  {term:'«¿Podría darme un ejemplo?»',resp:'Para pedir una aclaración',opts:['Para saludar','Para avisar del tiempo','Para cerrar la entrevista','Para pedir una aclaración']},
  {term:'«Muchas gracias por su tiempo.»',resp:'Para cerrar con cortesía',opts:['Para cerrar con cortesía','Para abrir la entrevista','Para pedir la palabra','Para presentar a los invitados']}
];
// «¿Qué técnica te sirve?»: de la necesidad a la técnica.
const situacionData=[
  {term:'Quieres saber cómo era tu aldea hace cincuenta años y conoces a una señora que lo recuerda todo.',resp:'Entrevista',opts:['Entrevista','Debate','Foro','Panel']},
  {term:'Tu grado está dividido: la mitad quiere uniforme deportivo los viernes y la otra mitad no. Quieren oír las razones de cada lado.',resp:'Debate',opts:['Panel','Debate','Entrevista','Mesa redonda']},
  {term:'Quieren que tres personas que saben del tema expliquen el cuidado del agua a todo el centro.',resp:'Panel',opts:['Debate','Entrevista','Panel','Foro']},
  {term:'Después de una charla, quieres que todos los presentes puedan opinar y preguntar.',resp:'Foro',opts:['Mesa redonda','Entrevista','Debate','Foro']},
  {term:'Seis compañeros leyeron sobre el reciclaje y quieren compartir lo que averiguó cada uno, sin competir.',resp:'Mesa redonda',opts:['Mesa redonda','Debate','Foro','Entrevista']},
  {term:'Necesitas la opinión del alcalde auxiliar sobre el camino dañado, dicha con sus propias palabras.',resp:'Entrevista',opts:['Foro','Entrevista','Panel','Debate']}
];

// ===================== RETO FINAL =====================
const retoPairs=[
  {label:['Abierta','Cerrada'],btnA:'💬 Abierta',btnB:'☑️ Cerrada',colA:'abi',colB:'cer',
   words:[{w:'«¿Cómo fue su niñez?»',t:'abi'},{w:'«¿Nació aquí?»',t:'cer'},{w:'«¿Por qué se vino a vivir acá?»',t:'abi'},{w:'«¿Cuántos años tiene?»',t:'cer'},{w:'«¿Qué les diría a los jóvenes?»',t:'abi'},{w:'«¿Sabe leer música?»',t:'cer'},{w:'«¿Cómo se hace el pan de casa?»',t:'abi'},{w:'«¿A qué hora abre?»',t:'cer'},{w:'«¿Qué opina del transporte?»',t:'abi'},{w:'«¿Trabaja los domingos?»',t:'cer'}]},
  {label:['Debate','Mesa redonda'],btnA:'⚔️ Debate',btnB:'⭕ Mesa redonda',colA:'deb',colB:'mes',
   words:[{w:'Hay dos bandos',t:'deb'},{w:'Nadie representa un bando',t:'mes'},{w:'A favor y en contra',t:'deb'},{w:'Todos comparten lo que saben',t:'mes'},{w:'Un equipo responde al otro',t:'deb'},{w:'Grupo pequeño en igualdad',t:'mes'},{w:'Cada equipo defiende su postura',t:'deb'},{w:'Se conversa, no se compite',t:'mes'},{w:'Réplica al equipo contrario',t:'deb'},{w:'Cada quien aporta un punto de vista',t:'mes'}]},
  {label:['Panel','Foro'],btnA:'🪑 Panel',btnB:'🙋 Foro',colA:'pan',colB:'for',
   words:[{w:'Exponen invitados que conocen el tema',t:'pan'},{w:'Opina todo el público',t:'for'},{w:'Cada invitado habla desde su experiencia',t:'pan'},{w:'Cualquiera puede pedir la palabra',t:'for'},{w:'Pocos exponen, muchos escuchan',t:'pan'},{w:'Muchos participan',t:'for'},{w:'Tres panelistas y quien modera',t:'pan'},{w:'El público es el protagonista',t:'for'},{w:'Se escoge a quién invitar',t:'pan'},{w:'Se abre después de una charla o una película',t:'for'}]}
];

// ===================== GENERADOR DE TAREAS =====================
const identifyTaskDB=[
  {s:'¿Cómo era la escuela cuando usted estudiaba?',type:'Abierta: pide contar'},
  {s:'¿Tiene usted huerto en su casa?',type:'Cerrada: se contesta con «sí» o «no»'},
  {s:'¿Por qué decidió abrir su pulpería?',type:'Abierta: pide explicar una razón'},
  {s:'¿Cuántos años lleva viviendo en la colonia?',type:'Cerrada: se contesta con un dato corto'},
  {s:'¿Qué opina del estado de la calle principal?',type:'Abierta: pide una opinión'},
  {s:'¿Nació usted en este municipio?',type:'Cerrada: se contesta con «sí» o «no»'},
  {s:'¿Qué consejo les daría a los jóvenes que buscan su primer empleo?',type:'Abierta: pide opinar con libertad'},
  {s:'¿A qué hora abre el centro de salud?',type:'Cerrada: se contesta con un dato corto'},
  {s:'¿Cómo se organiza la feria patronal?',type:'Abierta: pide explicar'},
  {s:'¿Le gusta su trabajo?',type:'Cerrada: se contesta con «sí» o «no»'}
];
const classifyTaskDB=[
  {w:'Dos equipos discuten si el recreo debe durar más',gen:'Debate',n:'Quien modera',g:'Los dos equipos, uno a favor y otro en contra',t:'Para oír las razones de cada lado'},
  {w:'Karla le pregunta a don Julio por la junta de agua',gen:'Entrevista',n:'La entrevistadora',g:'La entrevistadora y el entrevistado',t:'Para conseguir información'},
  {w:'Una enfermera, un bombero y una maestra explican qué hacer en una inundación',gen:'Panel',n:'Quien modera',g:'Los panelistas, y al final el público pregunta',t:'Para conocer un tema desde varias experiencias'},
  {w:'Después de la película, todo el grado opina',gen:'Foro',n:'Quien modera',g:'Cualquier persona del público',t:'Para que todos opinen y pregunten'},
  {w:'Seis alumnos conversan sobre un cuento que leyeron',gen:'Mesa redonda',n:'Quien modera o coordina',g:'Los seis, en igualdad',t:'Para compartir lo que sabe cada uno'},
  {w:'La dueña de una tienda conversa con quien busca empleo',gen:'Entrevista (laboral)',n:'La dueña, que entrevista',g:'La dueña y la persona aspirante',t:'Para decidir a quién contratar'},
  {w:'Un grupo defiende el uniforme y otro lo rechaza',gen:'Debate',n:'Quien modera',g:'Los dos grupos, con réplica',t:'Para comparar dos posturas contrarias'},
  {w:'Tres agricultores cuentan cómo cuidan el suelo',gen:'Panel',n:'Quien modera',g:'Los tres invitados',t:'Para aprender de quienes conocen el tema'}
];
const completeTaskDB=[
  {s:'La técnica en la que una persona pregunta y otra responde es la ___.',opts:['entrevista','mesa redonda','asamblea'],ans:'entrevista'},
  {s:'La técnica en la que se enfrentan dos posturas contrarias es el ___.',opts:['foro','debate','panel'],ans:'debate'},
  {s:'La persona que da la palabra y cuida el tiempo es quien ___.',opts:['modera','expone','pregunta'],ans:'modera'},
  {s:'Cada invitado que expone en un panel se llama ___.',opts:['jurado','secretario','panelista'],ans:'panelista'},
  {s:'La primera etapa de la entrevista es la ___.',opts:['apertura','preparación','despedida'],ans:'preparación'},
  {s:'El saludo y la presentación pertenecen a la etapa de ___.',opts:['apertura','desarrollo','cierre'],ans:'apertura'},
  {s:'Una pregunta que pide contar o explicar es una pregunta ___.',opts:['cerrada','abierta','corta'],ans:'abierta'},
  {s:'Una pregunta que se contesta con «sí» o «no» es una pregunta ___.',opts:['abierta','larga','cerrada'],ans:'cerrada'},
  {s:'Para hablar sin atropellar a nadie hay que esperar el ___ de palabra.',opts:['turno','premio','tema'],ans:'turno'},
  {s:'El acuerdo que todos aceptan después de discutir es el ___.',opts:['desorden','argumento','consenso'],ans:'consenso'}
];
const explainQuestions=[
  {q:'Escoge a una persona de tu comunidad a quien te gustaría entrevistar. Escribe para qué la entrevistarías y una guía de ocho preguntas: al menos cinco abiertas.',ans:'Respuesta abierta. Se valora que el propósito esté claro, que las preguntas sirvan para ese propósito, que la mayoría pidan contar o explicar y que la guía empiece con un saludo y termine con un agradecimiento.'},
  {q:'Piensa en un asunto de tu comunidad sobre el que la gente no opina igual. Escribe el plan de un debate: la pregunta que se discute, los dos equipos, quién modera, el tiempo de cada turno y tres normas.',ans:'Respuesta abierta. Se valora que la pregunta permita estar a favor o en contra, que los papeles y los tiempos estén repartidos y que las normas cuiden el respeto y los turnos de palabra.'},
  {q:'Explica con tus palabras en qué se diferencia un debate de una mesa redonda. Da un ejemplo de tema para cada uno.',ans:'En el debate hay dos posturas contrarias y cada equipo defiende la suya; en la mesa redonda nadie defiende un bando: un grupo pequeño comparte lo que sabe. Los ejemplos son abiertos.'},
  {q:'Explica en qué se diferencia un panel de un foro.',ans:'En el panel exponen pocas personas invitadas que conocen bien el tema; en el foro puede opinar y preguntar todo el público, pidiendo la palabra.'},
  {q:'Convierte estas tres preguntas cerradas en abiertas: «¿Le gusta su oficio?», «¿Hay agua todos los días?», «¿Estudió usted aquí?».',ans:'Respuesta abierta. Ejemplos: «¿Qué es lo que más le gusta de su oficio?», «¿Cómo hacen cuando no llega el agua?», «¿Qué recuerda de sus años de estudiante?».'},
  {q:'Escribe cinco normas de cortesía para una discusión en tu grado y explica para qué sirve cada una.',ans:'Respuesta abierta. Ejemplos: pedir la palabra (para no hablar encima de otro), respetar el tiempo (para que todos alcancen a hablar), escuchar sin burlarse, discutir la idea y no a la persona, agradecer.'},
  {q:'Cuenta qué le toca hacer a quien modera en cada momento de una mesa redonda: al comenzar, durante la conversación y al terminar.',ans:'Al comenzar presenta el tema, a los participantes y las normas. Durante la conversación da la palabra, cuida el tiempo y evita que se desvíen. Al terminar resume y presenta las conclusiones.'},
  {q:'Imagina que te entrevistan para tu primer empleo. Escribe tres cosas que harías antes de la entrevista y tres que cuidarías durante ella.',ans:'Respuesta abierta. Ejemplos: antes, averiguar sobre el lugar, preparar lo que vas a decir de ti y llegar a tiempo; durante, saludar, escuchar la pregunta completa y contestar con sinceridad.'}
];

// ===================== SOPA DE LETRAS =====================
// Las celdas de cada palabra están medidas: lo comprueba _dev/verifica-sopas.js.
const sopaSets=[
  {size:10,grid:[
    ['V','C','I','R','M','F','M','H','S','S'],
    ['F','O','R','O','C','I','E','R','R','E'],
    ['R','L','V','D','H','U','G','H','N','H'],
    ['T','G','R','E','Q','M','A','A','I','Q'],
    ['U','I','G','B','U','M','P','M','M','C'],
    ['R','H','D','A','H','Q','G','L','G','Q'],
    ['N','U','U','T','A','Q','V','M','V','C'],
    ['O','Z','D','E','N','P','A','N','E','L'],
    ['G','Q','F','O','G','U','I','A','V','L'],
    ['E','N','T','R','E','V','I','S','T','A']
  ],words:[
    {w:'ENTREVISTA',cells:[[9,0],[9,1],[9,2],[9,3],[9,4],[9,5],[9,6],[9,7],[9,8],[9,9]]},
    {w:'DEBATE',cells:[[2,3],[3,3],[4,3],[5,3],[6,3],[7,3]]},
    {w:'PANEL',cells:[[7,5],[7,6],[7,7],[7,8],[7,9]]},
    {w:'FORO',cells:[[1,0],[1,1],[1,2],[1,3]]},
    {w:'TURNO',cells:[[3,0],[4,0],[5,0],[6,0],[7,0]]},
    {w:'GUIA',cells:[[8,4],[8,5],[8,6],[8,7]]},
    {w:'CIERRE',cells:[[1,4],[1,5],[1,6],[1,7],[1,8],[1,9]]}
  ]},
  {size:12,grid:[
    ['A','R','G','U','M','E','N','T','O','Q','N','N'],
    ['O','C','T','V','G','Z','I','P','L','C','J','L'],
    ['A','O','D','E','H','D','A','A','M','B','P','Q'],
    ['R','F','Z','S','G','P','R','N','O','A','G','E'],
    ['E','O','V','N','D','N','O','E','D','P','G','A'],
    ['P','I','T','J','A','G','F','L','E','E','N','U'],
    ['L','V','T','D','B','E','G','I','R','R','P','I'],
    ['I','A','U','L','J','N','C','S','A','T','C','C'],
    ['C','G','T','V','H','A','U','T','D','U','M','M'],
    ['A','U','P','E','T','Q','T','A','O','R','E','N'],
    ['P','U','B','L','I','C','O','F','R','A','V','E'],
    ['J','H','U','H','C','O','R','T','E','S','I','A']
  ],words:[
    {w:'MODERADOR',cells:[[2,8],[3,8],[4,8],[5,8],[6,8],[7,8],[8,8],[9,8],[10,8]]},
    {w:'PANELISTA',cells:[[1,7],[2,7],[3,7],[4,7],[5,7],[6,7],[7,7],[8,7],[9,7]]},
    {w:'APERTURA',cells:[[3,9],[4,9],[5,9],[6,9],[7,9],[8,9],[9,9],[10,9]]},
    {w:'ARGUMENTO',cells:[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8]]},
    {w:'CORTESIA',cells:[[11,4],[11,5],[11,6],[11,7],[11,8],[11,9],[11,10],[11,11]]},
    {w:'PUBLICO',cells:[[10,0],[10,1],[10,2],[10,3],[10,4],[10,5],[10,6]]},
    {w:'REPLICA',cells:[[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0]]}
  ]}
];

// ===================== EXAMEN CONCEPTUAL =====================
// Reglas con que se escribió (las mide _dev/verifica-examen-sin-pistas.js):
//  · UN DATO, UNA PREGUNTA. Lo que se define en los pareados (las cinco
//    técnicas, quien modera, la pregunta abierta y la cerrada) no se
//    vuelve a preguntar con otras palabras.
//  · Ninguna otra pregunta escribe juntos el nombre de una técnica y lo
//    que la distingue: eso regalaría el pareado. Por eso las preguntas de
//    aplicación CUENTAN una situación y dejan los nombres en las opciones
//    de la selección, donde no se sabe cuál vale. La excepción es el
//    verdadero o falso que es FALSO: decir lo que una técnica no es no
//    enseña lo que sí es.
//  · Las respuestas del completar (entrevistador, entrevistado, las
//    etapas, guía, turno, argumento, consenso…) no se escriben en ninguna
//    otra pregunta. Por eso el examen dice «quien entrevista», «la
//    persona invitada» o «las preguntas que preparó».
//  · Cada situación sale en una sola pregunta, y todas son inventadas.
//  · El completar tiene UNA respuesta. `acc` guarda maneras de escribir
//    esa misma respuesta (con artículo, sin tilde, en femenino).
//  · `grado` y `curriculo` son para el docente: la pantalla no los pinta.
const evalTFBank=[
  {q:'Interrumpir a quien está hablando es una buena manera de demostrar que el tema te interesa.',a:false,k:'tf-interrumpir',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «El contrato comunicativo y los ejes de relación interpersonal (La persona social, la cortesía)» (BCH y BTP en Administración de Empresas, p. 14); Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH, p. 111) y «Participación ordenada en las discusiones» (BTP, p. 97) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Levantar la mano y esperar a que te den la palabra ayuda a que todos puedan participar.',a:true,k:'tf-pedir-palabra',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «El contrato comunicativo y los ejes de relación interpersonal (La persona social, la cortesía)» (BCH y BTP en Administración de Empresas, p. 14); Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH, p. 111) y «Participación ordenada en las discusiones» (BTP, p. 97) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Quien dirige una discusión en grupo debe apoyar a uno de los bandos para que gane más rápido.',a:false,k:'tf-dirige-neutral',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'En una discusión se puede criticar una idea sin ofender a la persona que la dijo.',a:true,k:'tf-idea-no-persona',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «El contrato comunicativo y los ejes de relación interpersonal (La persona social, la cortesía)» (BCH y BTP en Administración de Empresas, p. 14); Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH, p. 111) y «Participación ordenada en las discusiones» (BTP, p. 97) · Español de 10.º: «Emisión de juicios de pensamiento propio y respeta el pensamiento divergente» (p. 15)'},
  {q:'Durante una entrevista se puede hacer una pregunta que no estaba escrita, si la respuesta anterior lo pide.',a:true,k:'tf-pregunta-no-escrita',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Al terminar una entrevista ya no hace falta dar las gracias, porque la conversación se acabó.',a:false,k:'tf-dar-gracias',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · «Cortesía» (BCH, p. 111) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'En una discusión ordenada, el tiempo para hablar se acuerda antes de empezar y es igual para todos.',a:true,k:'tf-tiempo-igual',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «El contrato comunicativo y los ejes de relación interpersonal (La persona social, la cortesía)» (BCH y BTP en Administración de Empresas, p. 14); Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH, p. 111) y «Participación ordenada en las discusiones» (BTP, p. 97) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Una razón vale más cuando se dice gritando.',a:false,k:'tf-gritar',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.4, «escuchar, argumentar, negociar y consensuar ideas» (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12), y actitudinal «Respeto a sus interlocutores en la práctica del discurso oral» (p. 15) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Una entrevista puede servir para conocer la opinión de un vecino sobre una noticia.',a:true,k:'tf-entrevista-opinion',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · el DCNEB de III Ciclo (p. 85 del PDF) da ese propósito: «conocer la opinión de un miembro de la comunidad en relación a una noticia de actualidad»'},
  {q:'Una técnica grupal sale mejor si nadie averigua nada del tema antes, para que todo sea espontáneo.',a:false,k:'tf-averiguar-antes',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · «desarrollo de temas previamente investigados» (CE1.6 del BTP, p. 94)'}
];
const evalMCBank=[
  {q:'En la clase, un equipo defiende que se permita usar el teléfono en el aula y otro equipo defiende que se prohíba. Cada uno da sus razones y contesta las del otro. ¿Qué técnica es?',o:['a) panel','b) foro','c) debate','d) entrevista'],a:2,k:'mc-sit-telefono',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · situación inventada para esta misión'},
  {q:'Una enfermera, un recolector de basura y una maestra de Ciencias explican ante el grado, cada quien desde su trabajo, qué pasa con la basura del barrio. ¿Qué técnica es?',o:['a) panel','b) debate','c) entrevista','d) mesa redonda'],a:0,k:'mc-sit-basura',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · situación inventada para esta misión'},
  {q:'Después de ver un documental sobre el río, todos los alumnos del salón opinan y preguntan, mientras una compañera va dando la palabra. ¿Qué técnica es?',o:['a) mesa redonda','b) foro','c) entrevista','d) panel'],a:1,k:'mc-sit-documental',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «Formas de expresión oral (debates, entrevistas, foros, etc.)» (BCH y BTP en Administración de Empresas, p. 16); Español de 11.º: conceptual «Técnicas grupales» (BCH, p. 110; BTP, p. 96) · situación inventada para esta misión'},
  {q:'Seis vecinos se sientan a conversar sobre qué hacer con la cancha del barrio. Ninguno llega a defender un bando: cada quien aporta lo que sabe y una vecina coordina. ¿Qué técnica es?',o:['a) debate','b) entrevista','c) foro','d) mesa redonda'],a:3,k:'mc-sit-cancha',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · situación inventada para esta misión'},
  {q:'Para el periódico mural, Karla le hace diez preguntas al presidente de la junta de agua y anota lo que él responde. ¿Qué técnica es?',o:['a) entrevista','b) foro','c) panel','d) debate'],a:0,k:'mc-sit-junta-agua',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · situación inventada para esta misión'},
  {q:'¿Cuál de estas preguntas es abierta?',o:['a) «¿Vive usted en este barrio?»','b) «¿Cuántos hijos tiene?»','c) «¿Cómo se organizaron para traer el agua al barrio?»','d) «¿Trabaja usted los sábados?»'],a:2,k:'mc-cual-abierta',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'¿Cuál de estas preguntas es cerrada?',o:['a) «¿Qué opina del nuevo horario de buses?»','b) «¿Nació usted en esta aldea?»','c) «¿Por qué decidió ser maestra?»','d) «¿De qué manera celebraban antes la feria?»'],a:1,k:'mc-cual-cerrada',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Daniela dirige un foro y dos compañeros empiezan a hablar al mismo tiempo. ¿Qué le conviene hacer?',o:['a) dejar que siga el que hable más fuerte','b) indicar quién habla ahora y quién le sigue','c) dar por terminada la actividad','d) contestar ella por los dos'],a:1,k:'mc-dos-a-la-vez',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «El contrato comunicativo y los ejes de relación interpersonal (La persona social, la cortesía)» (BCH y BTP en Administración de Empresas, p. 14); Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH, p. 111) y «Participación ordenada en las discusiones» (BTP, p. 97) · situación inventada para esta misión'},
  {q:'Antes de escribir las preguntas de una entrevista, lo primero que hay que tener claro es…',o:['a) para qué se quiere la información','b) cuánto va a durar','c) qué ropa se va a llevar','d) cuántas personas van a escuchar'],a:0,k:'mc-para-que-primero',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · el DCNEB de III Ciclo (p. 85 del PDF) pone primero: «Definen el propósito de la entrevista»'},
  {q:'Karla ya saludó a don Julio y le explicó para qué quiere entrevistarlo. ¿Qué le toca hacer enseguida?',o:['a) agradecerle y despedirse','b) escoger a quién va a entrevistar','c) redactar las preguntas','d) hacerle las preguntas que preparó'],a:3,k:'mc-despues-del-saludo',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · situación inventada para esta misión · el nombre de las cuatro etapas es redacción nuestra'}
];
const evalCPBank=[
  {q:'En una entrevista, quien hace las preguntas recibe el nombre de ___.',a:'entrevistador',acc:['entrevistador','entrevistadora','el entrevistador','la entrevistadora'],k:'cp-entrevistador',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'En una entrevista, la persona que contesta las preguntas es el ___.',a:'entrevistado',acc:['entrevistado','entrevistada','el entrevistado','la entrevistada'],k:'cp-entrevistado',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Escoger a la persona, averiguar sobre el tema y escribir las preguntas son tareas de la etapa de ___.',a:'preparación',acc:['preparación','preparacion','la preparación','la preparacion'],k:'cp-etapa-preparacion',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · el nombre de las cuatro etapas es redacción nuestra; los pasos siguen los del DCNEB de III Ciclo (p. 85 del PDF)'},
  {q:'El saludo, la presentación y la explicación del propósito forman la etapa de ___.',a:'apertura',acc:['apertura','la apertura'],k:'cp-etapa-apertura',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · el nombre de las cuatro etapas es redacción nuestra'},
  {q:'La etapa más larga de la entrevista, en la que se pregunta y se escucha, se llama ___.',a:'desarrollo',acc:['desarrollo','el desarrollo'],k:'cp-etapa-desarrollo',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · el nombre de las cuatro etapas es redacción nuestra'},
  {q:'En un debate, cada razón que se da para defender lo que se piensa es un ___.',a:'argumento',acc:['argumento','un argumento','argumentos'],k:'cp-argumento',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.4, «escuchar, argumentar, negociar y consensuar ideas» (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12), y actitudinal «Respeto a sus interlocutores en la práctica del discurso oral» (p. 15) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'El acuerdo que todos los participantes aceptan después de discutir se llama ___.',a:'consenso',acc:['consenso','el consenso','un consenso'],k:'cp-consenso',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.4, «escuchar, argumentar, negociar y consensuar ideas» (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12), y actitudinal «Respeto a sus interlocutores en la práctica del discurso oral» (p. 15) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Al terminar una mesa redonda, quien la dirige resume lo dicho y presenta las ___.',a:'conclusiones',acc:['conclusiones','conclusión','conclusion','las conclusiones'],k:'cp-conclusiones',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · el DCNEB de III Ciclo (p. 158 del PDF) pide cerrar con una síntesis de quien coordina'},
  {q:'La lista de preguntas que se lleva escrita a una entrevista se llama ___ de entrevista.',a:'guía',acc:['guía','guia','guion','la guía','la guia'],k:'cp-guia',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · el DCNEB de III Ciclo (p. 85 del PDF) la llama «la guía o guion de la entrevista»'},
  {q:'Cada participante habla cuando le llega su ___ de palabra.',a:'turno',acc:['turno','el turno'],k:'cp-turno',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «El contrato comunicativo y los ejes de relación interpersonal (La persona social, la cortesía)» (BCH y BTP en Administración de Empresas, p. 14); Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH, p. 111) y «Participación ordenada en las discusiones» (BTP, p. 97) · el DCNEB de III Ciclo (p. 85 del PDF) pide el «uso correcto de turnos de intercambio»'}
];
const evalPRBank=[
  {term:'Entrevista',def:'Diálogo en que una persona pregunta y otra responde',k:'pr-entrevista',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Debate',def:'Discusión ordenada entre quienes están a favor y en contra de algo',k:'pr-debate',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · el DCNEB de III Ciclo (p. 85 del PDF) lo define como «conversación ordenada y metódica acerca de un tema específico»; lo de «a favor y en contra» es redacción nuestra'},
  {term:'Mesa redonda',def:'Conversación de un grupo pequeño que comparte lo que sabe, sin bandos',k:'pr-mesa-redonda',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · el DCNEB de III Ciclo (p. 85 del PDF) la define como «diálogo sostenido por un grupo reducido de personas»; «sin bandos» es redacción nuestra'},
  {term:'Panel',def:'Varios conocedores exponen un tema, cada uno desde su experiencia',k:'pr-panel',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · la definición sigue la que da el DCNEB de III Ciclo para la Básica (p. 85 del PDF), dicha con nuestras palabras'},
  {term:'Foro',def:'Todo el público opina y pregunta, dirigido por una persona',k:'pr-foro',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «Formas de expresión oral (debates, entrevistas, foros, etc.)» (BCH y BTP en Administración de Empresas, p. 16); Español de 11.º: conceptual «Técnicas grupales» (BCH, p. 110; BTP, p. 96) · la definición sigue la que da el DCNEB de III Ciclo para la Básica (p. 85 del PDF), dicha con nuestras palabras'},
  {term:'Moderador',def:'Da la palabra, cuida el tiempo y mantiene el orden',k:'pr-moderador',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · el DCNEB de III Ciclo (p. 85 del PDF) lo llama «coordinador»; la descripción es redacción nuestra'},
  {term:'Pregunta abierta',def:'Pide explicar, contar u opinar con libertad',k:'pr-pregunta-abierta',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Pregunta cerrada',def:'Se contesta con «sí», «no» o un dato corto',k:'pr-pregunta-cerrada',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Cortesía',def:'Trato amable y respetuoso hacia los demás',k:'pr-cortesia',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «El contrato comunicativo y los ejes de relación interpersonal (La persona social, la cortesía)» (BCH y BTP en Administración de Empresas, p. 14); Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH, p. 111) y «Participación ordenada en las discusiones» (BTP, p. 97) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Postura',def:'Lo que alguien piensa y defiende sobre un asunto',k:'pr-postura',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.4, «escuchar, argumentar, negociar y consensuar ideas» (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12), y actitudinal «Respeto a sus interlocutores en la práctica del discurso oral» (p. 15) · la redacción es nuestra: el programa nombra el contenido y no lo define'}
];

// ══════════ Formas deterministas v1 ══════════
// Las formas 1 a 30 salen de los cuatro bancos de arriba. No se sube este
// número para ofrecer más formas: las 31 a 50 salen del banco grande de abajo.
const EVAL_FORMAS = 30;

// ===================== EXAMEN CONCEPTUAL · BANCO GRANDE =====================
// Preguntas para las formas 31 a 50. Cada una de esas formas lleva, por
// sección, tres de aquí y dos del banco de arriba; las reparte el motor
// (js/motor-misiones.js) sin que dos formas lleven el mismo conjunto.
// Valen las mismas reglas de arriba, y contra los dos bancos a la vez.
//
// `fuente` dice dónde lo enseña la misión (la guía o una actividad): es
// la que pide `_dev/verifica-conceptual-banco-grande.js`. `curriculo`
// dice de qué página del programa sale el contenido.
/* El ORDEN de este banco es a propósito: decide qué preguntas caen juntas en
   las formas 31 a 50, y con este ninguna hoja sale con las cinco respuestas
   iguales (lo mide _dev/verifica-conceptual-banco-grande.js). Si agregas o
   mueves una, vuelve a correr esa sonda. */
const evalTFBankNuevo=[
  {q:'Una razón pesa más cuando se apoya en hechos o ejemplos que cuando solo dice «porque sí».',a:true,k:'tf-razon-con-hechos',fuente:'Guía (Aprende): El debate',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.4, «escuchar, argumentar, negociar y consensuar ideas» (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12), y actitudinal «Respeto a sus interlocutores en la práctica del discurso oral» (p. 15) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Las reglas de una discusión en grupo se dicen al comenzar, antes de que hable el primer participante.',a:true,k:'tf-reglas-al-comenzar',fuente:'Guía (Aprende): Los pasos de una técnica grupal',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · el DCNEB de III Ciclo (p. 158 del PDF) pone al inicio las «indicaciones de las normas a seguir en el desarrollo del evento»'},
  {q:'En un foro solo hablan los especialistas invitados: los demás asistentes se limitan a escuchar.',a:false,k:'tf-foro-solo-invitados',fuente:'Guía (Aprende): El foro',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «Formas de expresión oral (debates, entrevistas, foros, etc.)» (BCH y BTP en Administración de Empresas, p. 16); Español de 11.º: conceptual «Técnicas grupales» (BCH, p. 110; BTP, p. 96) · la definición sigue la que da el DCNEB de III Ciclo para la Básica (p. 85 del PDF), dicha con nuestras palabras'},
  {q:'Tomar notas durante la entrevista ayuda a no cambiar después lo que la persona dijo.',a:true,k:'tf-tomar-notas',fuente:'Guía (Aprende): Las cuatro etapas de la entrevista',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Cuando el tiempo se acaba, quien está hablando puede seguir hasta que termine todas sus ideas.',a:false,k:'tf-tiempo-se-acaba',fuente:'Guía (Aprende): Cortesía y turnos de palabra',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «El contrato comunicativo y los ejes de relación interpersonal (La persona social, la cortesía)» (BCH y BTP en Administración de Empresas, p. 14); Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH, p. 111) y «Participación ordenada en las discusiones» (BTP, p. 97) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Mirar a quien habla y guardar el teléfono son señales de que se le está escuchando.',a:true,k:'tf-senales-escucha',fuente:'Guía (Aprende): Cortesía y turnos de palabra · Actividad Clasifica: Ayuda a la conversación',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.4, «escuchar, argumentar, negociar y consensuar ideas» (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12), y actitudinal «Respeto a sus interlocutores en la práctica del discurso oral» (p. 15) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Quien entrevista debe discutirle a la persona invitada cada respuesta que no comparte.',a:false,k:'tf-no-discutir',fuente:'Guía (Aprende): Las cuatro etapas de la entrevista',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Burlarse de una opinión distinta es válido cuando la mayoría piensa igual que uno.',a:false,k:'tf-burla',fuente:'Guía (Aprende): Cortesía y turnos de palabra',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «El contrato comunicativo y los ejes de relación interpersonal (La persona social, la cortesía)» (BCH y BTP en Administración de Empresas, p. 14); Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH, p. 111) y «Participación ordenada en las discusiones» (BTP, p. 97) · Español de 10.º: «Emisión de juicios de pensamiento propio y respeta el pensamiento divergente» (p. 15)'},
  {q:'Llegar tarde a la cita con quien ofrece un empleo causa buena impresión, porque demuestra que uno está ocupado.',a:false,k:'tf-empleo-tarde',fuente:'Guía (Aprende): La entrevista laboral',grado:'11.º',curriculo:'CNB de Media, Español de 11.º del BTP en Administración de Empresas: CE1.4, «Conoce los elementos de una entrevista para el ámbito laboral y social» (p. 94), «La entrevista laboral» y «Elementos y comportamiento en la entrevista» (p. 96) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Una misma entrevista puede combinar preguntas abiertas y preguntas cerradas.',a:true,k:'tf-combinar',fuente:'Guía (Aprende): Preguntas abiertas y preguntas cerradas',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · la redacción es nuestra: el programa nombra el contenido y no lo define'}
];
const evalMCBankNuevo=[
  {q:'En el acto del Día del Estudiante, un grupo sostiene que las tareas para la casa ayudan a aprender y otro grupo sostiene que no. Cada grupo contesta las razones del otro. ¿Qué técnica es?',o:['a) foro','b) debate','c) panel','d) mesa redonda'],a:1,k:'mc-sit-tareas',fuente:'Guía (Aprende): El debate · Actividad «¿Qué técnica es?»',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · situación inventada para esta misión'},
  {q:'Para la feria de oficios, el centro invita a una agrónoma, un contador y una costurera, que cuentan uno por uno cómo es su trabajo. Después contestan lo que el grado quiere saber. ¿Qué técnica es?',o:['a) entrevista','b) mesa redonda','c) panel','d) debate'],a:2,k:'mc-sit-oficios',fuente:'Guía (Aprende): El panel · Actividad «¿Qué técnica es?»',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · situación inventada para esta misión'},
  {q:'Al terminar la charla sobre el dengue, la maestra invita a todos: cualquiera de los ochenta alumnos del salón de actos puede dar su opinión o plantear una duda, y ella va dando la palabra. ¿Qué técnica es?',o:['a) foro','b) panel','c) entrevista','d) debate'],a:0,k:'mc-sit-dengue',fuente:'Guía (Aprende): El foro · Actividad «¿Qué técnica es?»',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «Formas de expresión oral (debates, entrevistas, foros, etc.)» (BCH y BTP en Administración de Empresas, p. 16); Español de 11.º: conceptual «Técnicas grupales» (BCH, p. 110; BTP, p. 96) · situación inventada para esta misión'},
  {q:'Cinco alumnas que leyeron el mismo cuento se sientan en círculo a conversar sobre él. Cada una dice cómo lo entendió, se escuchan y una de ellas coordina. ¿Qué técnica es?',o:['a) debate','b) foro','c) panel','d) mesa redonda'],a:3,k:'mc-sit-cuento',fuente:'Guía (Aprende): La mesa redonda · Actividad «¿Qué técnica es?»',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · situación inventada para esta misión'},
  {q:'Antes de contratar a un ayudante, la dueña de una ferretería conversa a solas con cada aspirante: le pregunta por sus estudios y su experiencia, y escucha lo que contesta. ¿Qué técnica es?',o:['a) panel','b) foro','c) entrevista','d) mesa redonda'],a:2,k:'mc-sit-ferreteria',fuente:'Guía (Aprende): La entrevista laboral',grado:'11.º',curriculo:'CNB de Media, Español de 11.º del BTP en Administración de Empresas: CE1.4, «Conoce los elementos de una entrevista para el ámbito laboral y social» (p. 94), «La entrevista laboral» y «Elementos y comportamiento en la entrevista» (p. 96) · situación inventada para esta misión'},
  {q:'¿Cuál de estas opciones convierte la pregunta cerrada «¿Le gusta vivir aquí?» en una pregunta abierta?',o:['a) «¿Le gusta vivir aquí, sí o no?»','b) «¿Qué es lo que más le gusta de vivir aquí?»','c) «¿Vive aquí?»','d) «¿Le gusta o le disgusta vivir aquí?»'],a:1,k:'mc-convertir-abierta',fuente:'Guía (Aprende): Preguntas abiertas y preguntas cerradas · Actividad Laboratorio: ¿abierta o cerrada?',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Quieres que doña Marta cuente cómo se fundó el caserío. ¿Qué pregunta le va a sacar más recuerdos?',o:['a) «¿Vivió siempre en el caserío?»','b) «¿El caserío es antiguo?»','c) «¿Había escuela?»','d) «¿Cómo era la vida en el caserío cuando era niña?»'],a:3,k:'mc-pregunta-rinde',fuente:'Guía (Aprende): Preguntas abiertas y preguntas cerradas · Actividad Laboratorio: tu guía de entrevista',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · situación inventada para esta misión'},
  {q:'¿Con qué empieza un panel bien llevado?',o:['a) con la presentación del tema y de los invitados','b) con la opinión de quien modera','c) con las dudas de los asistentes','d) con el reparto de las notas'],a:0,k:'mc-comenzar-presentar',fuente:'Guía (Aprende): Los pasos de una técnica grupal',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · el DCNEB de III Ciclo (p. 158 del PDF) pone al inicio la «presentación de los expositores»'},
  {q:'¿Cuál de estas frases expresa un desacuerdo sin faltar al respeto?',o:['a) «Eso que dices es una tontería.»','b) «Tú nunca entiendes nada.»','c) «Entiendo tu punto, pero yo lo veo de otra manera.»','d) «Mejor cállate y deja hablar a los que saben.»'],a:2,k:'mc-desacuerdo-respeto',fuente:'Guía (Aprende): Cortesía y turnos de palabra',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «El contrato comunicativo y los ejes de relación interpersonal (La persona social, la cortesía)» (BCH y BTP en Administración de Empresas, p. 14); Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH, p. 111) y «Participación ordenada en las discusiones» (BTP, p. 97) · frases inventadas para esta misión'},
  {q:'Buscas empleo en una tienda y, en la entrevista, te preguntan si manejas la caja registradora. Nunca la has usado. ¿Cuál es la mejor respuesta?',o:['a) «Todavía no la sé usar, pero tengo ganas de aprenderla.»','b) «La domino desde hace años.»','c) quedarte en silencio','d) cambiar de tema'],a:0,k:'mc-empleo-sinceridad',fuente:'Guía (Aprende): La entrevista laboral',grado:'11.º',curriculo:'CNB de Media, Español de 11.º del BTP en Administración de Empresas: CE1.4, «Conoce los elementos de una entrevista para el ámbito laboral y social» (p. 94), «La entrevista laboral» y «Elementos y comportamiento en la entrevista» (p. 96) · la redacción es nuestra: el programa nombra el contenido y no lo define'}
];
const evalCPBankNuevo=[
  {q:'Agradecer el tiempo y despedirse corresponden a la última etapa de la entrevista: el ___.',a:'cierre',acc:['cierre','el cierre'],k:'cp-etapa-cierre',fuente:'Guía (Aprende): Las cuatro etapas de la entrevista · Actividad Laboratorio: ordena la entrevista',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · el nombre de las cuatro etapas es redacción nuestra'},
  {q:'La persona que anota los acuerdos de una reunión recibe el nombre de ___.',a:'secretario',acc:['secretario','secretaria','el secretario','la secretaria','relator','relatora'],k:'cp-secretario',fuente:'Guía (Aprende): Quién hace qué: los papeles',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'En un debate, la respuesta que un equipo da a las razones del otro se llama ___.',a:'réplica',acc:['réplica','replica','la réplica','la replica'],k:'cp-replica',fuente:'Guía (Aprende): El debate',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'En una mesa redonda ningún participante vale más que otro: todos hablan en ___ de condiciones.',a:'igualdad',acc:['igualdad'],k:'cp-igualdad',fuente:'Guía (Aprende): La mesa redonda',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'La persona a quien entrevistas te da datos que no tenías: por eso se dice que es tu ___ de información.',a:'fuente',acc:['fuente','la fuente'],k:'cp-fuente',fuente:'Guía (Aprende): ¿Qué es una entrevista?',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'La entrevista que se hace para decidir a quién se le da un empleo se llama entrevista ___.',a:'laboral',acc:['laboral','de trabajo','de empleo'],k:'cp-laboral',fuente:'Guía (Aprende): La entrevista laboral',grado:'11.º',curriculo:'CNB de Media, Español de 11.º del BTP en Administración de Empresas: CE1.4, «Conoce los elementos de una entrevista para el ámbito laboral y social» (p. 94), «La entrevista laboral» y «Elementos y comportamiento en la entrevista» (p. 96)'},
  {q:'El día, el lugar y la ___ de la entrevista se acuerdan de antemano con la persona.',a:'hora',acc:['hora','la hora'],k:'cp-hora',fuente:'Guía (Aprende): Las cuatro etapas de la entrevista',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · el DCNEB de III Ciclo (p. 85 del PDF): «Definen el momento de su realización»'},
  {q:'Ceder cada parte en algo para encontrar un punto medio entre dos propuestas se llama ___.',a:'negociar',acc:['negociar','negociación','negociacion','la negociación'],k:'cp-negociar',fuente:'Guía (Aprende): Cortesía y turnos de palabra',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.4, «escuchar, argumentar, negociar y consensuar ideas» (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12), y actitudinal «Respeto a sus interlocutores en la práctica del discurso oral» (p. 15) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'En un debate escolar, el grupo de personas que decide qué equipo razonó mejor es el ___.',a:'jurado',acc:['jurado','el jurado'],k:'cp-jurado',fuente:'Guía (Aprende): Quién hace qué: los papeles',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Cada vuelta en la que todos los participantes de una mesa redonda hablan una vez se llama ___.',a:'ronda',acc:['ronda','una ronda','la ronda'],k:'cp-ronda',fuente:'Guía (Aprende): La mesa redonda',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · la redacción es nuestra: el programa nombra el contenido y no lo define'}
];
const evalPRBankNuevo=[
  {term:'Asamblea',def:'Reunión de personas con un fin común que toman acuerdos entre todas',k:'pr-asamblea',fuente:'Guía (Aprende): ¿Cuál es cuál?',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «Formas de expresión oral (debates, entrevistas, foros, etc.)» (BCH y BTP en Administración de Empresas, p. 16); Español de 11.º: conceptual «Técnicas grupales» (BCH, p. 110; BTP, p. 96) · la definición sigue la que da el DCNEB de III Ciclo para la Básica (p. 85 del PDF), dicha con nuestras palabras'},
  {term:'Panelista',def:'Cada invitado que expone en un panel',k:'pr-panelista',fuente:'Guía (Aprende): El panel · Guía (Aprende): Quién hace qué: los papeles',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'«Tiene usted la palabra.»',def:'Ceder el uso de la voz',k:'pr-frase-ceder',fuente:'Guía (Aprende): Cortesía y turnos de palabra · Actividad «¿Para qué lo dice?»',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «El contrato comunicativo y los ejes de relación interpersonal (La persona social, la cortesía)» (BCH y BTP en Administración de Empresas, p. 14); Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH, p. 111) y «Participación ordenada en las discusiones» (BTP, p. 97) · frase inventada para esta misión'},
  {term:'«Le queda medio minuto.»',def:'Avisar que el tiempo se acaba',k:'pr-frase-tiempo',fuente:'Guía (Aprende): Cortesía y turnos de palabra · Actividad «¿Para qué lo dice?»',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «El contrato comunicativo y los ejes de relación interpersonal (La persona social, la cortesía)» (BCH y BTP en Administración de Empresas, p. 14); Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH, p. 111) y «Participación ordenada en las discusiones» (BTP, p. 97) · frase inventada para esta misión'},
  {term:'«Volvamos al asunto de hoy.»',def:'Evitar que la conversación se desvíe',k:'pr-frase-volver',fuente:'Guía (Aprende): Cortesía y turnos de palabra · Actividad «¿Para qué lo dice?»',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: «El contrato comunicativo y los ejes de relación interpersonal (La persona social, la cortesía)» (BCH y BTP en Administración de Empresas, p. 14); Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH, p. 111) y «Participación ordenada en las discusiones» (BTP, p. 97) · frase inventada para esta misión'},
  {term:'«Resumo lo que se dijo.»',def:'Cerrar con una síntesis',k:'pr-frase-sintesis',fuente:'Guía (Aprende): Los pasos de una técnica grupal',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · frase inventada para esta misión'},
  {term:'«¿Podría darme un ejemplo?»',def:'Pedir una aclaración',k:'pr-frase-aclaracion',fuente:'Guía (Aprende): Una entrevista de ejemplo · Actividad «¿Para qué lo dice?»',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · frase inventada para esta misión'},
  {term:'«¿Alguien desea preguntar?»',def:'Abrir la participación de los asistentes',k:'pr-frase-abrir',fuente:'Guía (Aprende): Los pasos de una técnica grupal',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · frase inventada para esta misión'},
  {term:'«Les presento a nuestras invitadas.»',def:'Dar a conocer a quienes van a exponer',k:'pr-frase-presentar',fuente:'Guía (Aprende): El panel',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, p. 109), y contenidos «La entrevista» y «El debate, mesa redonda y el panel» (p. 111); CE1.4 y CE1.6 (BTP en Administración de Empresas, p. 94) y «El debate, la mesa redonda y el panel.» (p. 97) · frase inventada para esta misión'},
  {term:'«¿Me permite grabar la conversación?»',def:'Pedir permiso para registrar las respuestas',k:'pr-frase-grabar',fuente:'Guía (Aprende): Las cuatro etapas de la entrevista · Guía (Aprende): Una entrevista de ejemplo',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3 (BCH en Ciencias y Humanidades, p. 109) y procedimental «La entrevista» (p. 111); CE1.4 (BTP en Administración de Empresas, p. 94) y «Planifica y realiza entrevistas locales y/o nacionales» (p. 98) · frase inventada para esta misión'}
];

// ===================== PRUEBA DE PENSAMIENTO CRÍTICO =====================
// Los casos son reuniones que salen mal por lo mismo: nadie modera y no
// hay normas. Todas las situaciones son inventadas. La pauta del caso es
// la misma para los dos casos del banco: por eso tienen la misma forma
// (una reunión sin quien dirija, turnos atropellados y ningún acuerdo).
const critTextos={
  caso:'Caso de análisis: una reunión que se salió de las manos',
  decision:'Toma de decisiones: ¿qué conviene organizar?',
  decisionPregunta:'¿Cuál de las dos opciones escogerías tú? Di qué se gana y qué se pierde con cada una, quién dirigiría la actividad y qué norma pondrías para que salga bien.',
  decisionPreguntaHoja:'¿Cuál escogerías tú? Di qué se gana y qué se pierde con cada una y qué norma pondrías.',
  comparacionPregunta:'1. ¿Qué técnica es cada una? 2. ¿En qué se parecen? 3. ¿En qué detalle se nota la diferencia?'
};
const critCaseBank=[
  {k:'ca-cancha',txt:'Los vecinos de una colonia se reúnen para decidir qué hacer con la cancha. Nadie dirige la reunión: tres personas hablan a la vez, un señor habla veinte minutos seguidos y dos vecinas se van molestas porque no las dejaron terminar. Al final de la tarde no hay ningún acuerdo.'},
  {k:'ca-graduacion',txt:'El comité de graduación se junta para escoger el lugar de la fiesta. Nadie da la palabra: los que hablan más fuerte repiten lo mismo, a una compañera no la dejan acabar ninguna frase y otro se dedica a burlarse de cada propuesta. Cuando suena el timbre, no han decidido nada.'}
];
const critCaseQuestions=[
  '1. ¿Qué normas de una discusión en grupo se rompieron?',
  '2. ¿Qué papel hizo falta y qué habría hecho esa persona?',
  '3. ¿Qué pasó por el desorden?',
  '4. Propón tres normas para que la próxima reunión sí termine con un acuerdo.',
];
const critCaseGuides=[
  'No se respetaron los turnos de palabra ni el tiempo, y no hubo respeto por quien hablaba.',
  'Faltó quien moderara: alguien que diera la palabra, cuidara el tiempo y mantuviera el orden.',
  'Hubo personas que no pudieron opinar, otras se molestaron y el grupo no llegó a decidir nada.',
  'Respuesta abierta: por ejemplo, pedir la palabra, dar a todos el mismo tiempo y discutir las ideas sin burlas.',
];
const critErrorBank=[
  {k:'er-debate-foro',txt:'"En un debate todos piensan lo mismo, por eso no hace falta dar razones. Y el foro es una reunión en la que solo hablan los invitados que saben del tema".',g1:'en el debate hay dos posturas contrarias y cada una se defiende con argumentos.',g2:'en el foro puede opinar todo el público; donde exponen los invitados que conocen el tema es en el panel.'},
  {k:'er-guia-cerrada',txt:'"La guía de entrevista se escribe cuando la entrevista ya terminó. Y una pregunta cerrada es la que pide contar una historia larga".',g1:'la guía se escribe antes, en la preparación.',g2:'la cerrada se contesta con «sí», «no» o un dato corto; la que pide contar es la abierta.'}
];
const critDecisionBank=[
  'En tu colonia hay un solar vacío. Unos vecinos quieren hacer una cancha y otros, un huerto. El patronato te pide organizar una actividad para que se escuchen las dos propuestas antes de votar. Dudas entre un debate y una mesa redonda.',
  'Tu grado quiere saber cómo era la comunidad hace cincuenta años. Pueden entrevistar durante una hora a una sola persona mayor, o invitar a tres personas mayores a un panel de veinte minutos. Solo hay tiempo para una de las dos cosas.',
];
const critDecisionGuide='No hay una sola respuesta correcta. Se valora que el alumno diga qué se gana y qué se pierde con cada opción (por ejemplo: el debate deja claras las razones de cada lado, pero puede enfrentar a los vecinos; la entrevista da mucho detalle de una sola voz; el panel da varias voces con menos detalle), que nombre quién dirigiría la actividad y que proponga al menos una norma para que salga bien.';
const critCompareBank=[
  {k:'co-uniforme',a:'«Dos equipos de tres alumnos discuten si el uniforme debe ser obligatorio. Uno dice que sí y el otro que no; cada equipo habla tres minutos y luego le contesta al otro».',b:'«Seis alumnos conversan sobre el uniforme: cada quien cuenta lo que sabe y lo que piensa, nadie representa un bando y una compañera coordina».',ga:'es un debate: hay dos posturas contrarias y cada equipo defiende la suya.',gb:'es una mesa redonda: un grupo pequeño conversa en igualdad, sin bandos.',gr:'Las dos tratan el mismo tema, con orden y con alguien que dirige. Se diferencian en que en la primera se enfrentan dos bandos y en la segunda nadie defiende un lado.'},
  {k:'co-dengue',a:'«Una doctora, un inspector de salud y una madre de familia explican el dengue ante el grado, cada uno desde lo que conoce».',b:'«Terminada la charla, cualquier alumno puede levantar la mano para opinar o preguntar, y la maestra va dando la palabra».',ga:'es un panel: exponen personas que conocen bien el tema, cada una desde su experiencia.',gb:'es un foro: participa todo el público, dirigido por una persona.',gr:'En las dos hay un público y alguien que dirige. Se diferencian en quién habla: en la primera, unos pocos invitados; en la segunda, cualquiera de los presentes.'}
];
const critCauseBank=[
  {k:'cau-sin-preguntas',cause:'Un alumno llega a entrevistar a la directora sin haber escrito ni pensado ninguna pregunta.',guide:'La conversación se queda corta o se desvía: se le olvida lo importante y desaprovecha el rato que ella le dio.'},
  {k:'cau-los-mismos',cause:'En un foro, quien dirige deja que los mismos tres alumnos hablen una y otra vez.',guide:'Los demás se quedan sin participar y se pierden opiniones distintas.'},
  {k:'cau-solo-si-no',cause:'Una alumna prepara para su entrevista solo preguntas que se contestan con «sí» o «no».',guide:'Recibe respuestas muy breves y casi ninguna explicación: su trabajo queda pobre.'},
  {k:'cau-burla-equipo',cause:'En un debate, un equipo se burla del otro en vez de contestar sus razones.',guide:'Los ánimos se calientan, se deja de hablar del asunto y ese equipo pierde credibilidad.'},
  {k:'cau-investigan',cause:'Antes de la mesa redonda, cada participante averigua una parte distinta del tema.',guide:'La conversación resulta más rica: cada uno aporta algo que los demás no sabían.'}
];
const critEffectBank=[
  {k:'ef-dona-marta',effect:'Doña Marta habló con gusto durante media hora y contó historias que nadie conocía.',guide:'Quien la entrevistó le hizo preguntas abiertas, la escuchó con atención y no la interrumpió.'},
  {k:'ef-termino-a-tiempo',effect:'El debate del grado terminó a la hora prevista y todos los oradores alcanzaron a hablar.',guide:'Se acordó de antemano cuánto duraba cada turno y quien moderaba lo hizo cumplir.'},
  {k:'ef-mismo-plan',effect:'Al final de la reunión, todos los vecinos apoyaron el mismo plan.',guide:'Escucharon las propuestas, cada parte cedió en algo y llegaron a un consenso.'},
  {k:'ef-tres-lados',effect:'El público del panel entendió el problema del agua desde tres lados distintos.',guide:'Los panelistas tenían experiencias diferentes y cada uno explicó lo que conocía.'},
  {k:'ef-acepto-grabar',effect:'Un señor aceptó sin molestarse que grabaran lo que iba a contar.',guide:'Le pidieron permiso primero y le explicaron para qué se usaría la grabación.'},
  {k:'ef-nadie-ofendido',effect:'Nadie salió ofendido de la discusión, aunque hubo opiniones muy opuestas.',guide:'Se discutieron las ideas con respeto, sin atacar a las personas.'},
  {k:'ef-informe-fiel',effect:'Una semana después, el equipo escribió su informe sin dudas sobre lo que había dicho la señora.',guide:'Tomaron notas mientras ella respondía y las ordenaron ese mismo día.'}
];

// ===================== LABORATORIO =====================
// «El taller de la palabra». Cinco paneles; el guion está en
// js/tecnicas-grupales-propio.js. Nada de lo que el alumno escribe se
// guarda ni sale del aparato.
//
// PANEL 1, ¿qué técnica es? `situaciones` trae la situación, la técnica
// (`es`, el id de `tecnicas`) y por qué. Van en orden fijo.
//
// PANEL 2, ordena la entrevista. El alumno sube y baja acciones con dos
// botones (sin arrastrar). Se da por bueno cuando las ETAPAS quedan en
// orden; dos acciones de la misma etapa pueden ir en cualquier orden
// entre sí, porque en la vida real también pueden.
//
// PANEL 3, ¿abierta o cerrada? `preguntas`, con su tipo y su porqué.
//
// PANEL 4, tu guía de entrevista. La escribe el alumno. El revisor
// cuenta las preguntas y dice cuáles SUELEN ser abiertas por la manera
// en que empiezan (`guia.abre`); no pone nota. `guia.lista` es lo que
// revisa él mismo.
//
// PANEL 5, tu plan de debate o de mesa redonda sobre un tema de su
// comunidad. `plan.normas` son normas para escoger; `plan.lista`, lo que
// revisa antes de copiarlo al cuaderno.
const laboratorioOral={
  tecnicas:[
    {id:'entrevista',nombre:'Entrevista',breve:'uno pregunta, otro responde'},
    {id:'debate',nombre:'Debate',breve:'dos posturas contrarias'},
    {id:'mesa',nombre:'Mesa redonda',breve:'grupo pequeño, sin bandos'},
    {id:'panel',nombre:'Panel',breve:'exponen quienes conocen el tema'},
    {id:'foro',nombre:'Foro',breve:'opina todo el público'}
  ],
  situaciones:[
    {txt:'En el salón, un equipo defiende que el recreo dure más y otro equipo defiende que quede igual. Cada equipo habla tres minutos y después le contesta al otro.',es:'debate',porque:'Hay dos posturas contrarias, una a favor y otra en contra, y cada equipo defiende la suya.'},
    {txt:'Para su tarea, Óscar visita a la partera de la aldea, le hace las preguntas que llevaba escritas y anota lo que ella le cuenta.',es:'entrevista',porque:'Una persona pregunta y la otra responde: Óscar quiere conseguir información.'},
    {txt:'Una doctora, un bombero y una maestra explican ante todo el centro qué hacer durante un temblor. Cada quien habla desde su trabajo.',es:'panel',porque:'Exponen pocas personas invitadas que conocen bien el tema, cada una desde su experiencia.'},
    {txt:'Terminada la charla sobre el reciclaje, la profesora dice: «Ahora opinen ustedes». Quien quiere, levanta la mano, y ella va dando la palabra.',es:'foro',porque:'Puede opinar y preguntar todo el público, con una persona que dirige.'},
    {txt:'Seis compañeros que investigaron sobre el río se sientan en círculo. Cada quien cuenta lo que averiguó, se escuchan y una compañera coordina. Nadie defiende un bando.',es:'mesa',porque:'Es un grupo pequeño que conversa en igualdad y comparte lo que sabe, sin bandos.'},
    {txt:'El dueño de un taller conversa con un muchacho que busca empleo: le pregunta qué sabe hacer y en qué horario puede trabajar.',es:'entrevista',porque:'Uno pregunta y el otro responde. Es una entrevista laboral: sirve para decidir a quién contratar.'},
    {txt:'Un grupo sostiene que los celulares ayudan a estudiar; el otro, que distraen. Hay tiempo de réplica y un jurado escucha.',es:'debate',porque:'Se enfrentan dos posturas contrarias, con réplica entre los equipos.'},
    {txt:'Tres abuelos del barrio están invitados a contar, uno por uno, cómo se celebraba antes la feria. Después el grado les hace preguntas.',es:'panel',porque:'Exponen tres invitados que conocen el tema por experiencia; el público pregunta al final.'}
  ],
  etapas:[
    {id:'preparacion',nombre:'Preparación'},
    {id:'apertura',nombre:'Apertura'},
    {id:'desarrollo',nombre:'Desarrollo'},
    {id:'cierre',nombre:'Cierre'}
  ],
  ordena:[
    {
      titulo:'Karla entrevista a don Julio, presidente de la junta de agua (ejemplo nuestro)',
      pasos:[
        {txt:'Decide qué quiere averiguar: cómo llegó el agua al barrio.',etapa:'preparacion'},
        {txt:'Escribe su guía de preguntas y acuerda con don Julio el día y la hora.',etapa:'preparacion'},
        {txt:'Saluda, dice quién es y explica para qué es la entrevista.',etapa:'apertura'},
        {txt:'Pide permiso para tomar notas y grabar.',etapa:'apertura'},
        {txt:'Hace las preguntas de su guía y escucha sin interrumpir.',etapa:'desarrollo'},
        {txt:'Pide un ejemplo cuando una respuesta queda corta.',etapa:'desarrollo'},
        {txt:'Pregunta si don Julio quiere agregar algo más.',etapa:'cierre'},
        {txt:'Agradece el tiempo y se despide.',etapa:'cierre'}
      ],
      desorden:[4,7,0,2,6,1,5,3]
    },
    {
      titulo:'Un equipo entrevista a la enfermera del centro de salud (ejemplo nuestro)',
      pasos:[
        {txt:'El equipo define el propósito: saber cómo se previene el dengue.',etapa:'preparacion'},
        {txt:'Averigua un poco del tema y redacta las preguntas.',etapa:'preparacion'},
        {txt:'Da los buenos días y presenta a cada integrante.',etapa:'apertura'},
        {txt:'Cuenta en qué se va a usar lo que ella diga.',etapa:'apertura'},
        {txt:'Pregunta, escucha y anota las respuestas.',etapa:'desarrollo'},
        {txt:'Hace una pregunta nueva que salió de una respuesta.',etapa:'desarrollo'},
        {txt:'Lee en voz alta un dato para confirmar que lo anotó bien.',etapa:'cierre'},
        {txt:'Da las gracias y se despide con cortesía.',etapa:'cierre'}
      ],
      desorden:[5,2,7,0,4,6,1,3]
    }
  ],
  preguntas:[
    {txt:'¿Cómo llegó el agua al barrio?',tipo:'abierta',porque:'Pide contar una historia: no se puede contestar con una sola palabra.'},
    {txt:'¿Es usted el presidente de la junta de agua?',tipo:'cerrada',porque:'Se contesta con «sí» o «no».'},
    {txt:'¿Por qué aceptó ese cargo?',tipo:'abierta',porque:'Pide explicar una razón.'},
    {txt:'¿Cuántas familias reciben el agua?',tipo:'cerrada',porque:'Se contesta con un dato corto: un número.'},
    {txt:'¿Qué opina de quienes desperdician el agua?',tipo:'abierta',porque:'Pide una opinión.'},
    {txt:'¿En qué año se fundó la junta?',tipo:'cerrada',porque:'Se contesta con un dato corto: un año.'},
    {txt:'¿Qué fue lo más difícil de todo el proyecto?',tipo:'abierta',porque:'Pide escoger y explicar.'},
    {txt:'¿Hay agua todos los días?',tipo:'cerrada',porque:'Se contesta con «sí» o «no».'},
    {txt:'¿Qué le diría a un joven que quiere ayudar en la junta?',tipo:'abierta',porque:'Pide opinar con libertad.'},
    {txt:'¿La reunión es este sábado?',tipo:'cerrada',porque:'Se contesta con «sí» o «no».'}
  ],
  guia:{
    abre:['cómo','como','por qué','por que','para qué','para que','qué opina','que opina','qué piensa','que piensa','qué recuerda','que recuerda','qué significa','que significa','qué fue','que fue','qué le','que le','qué les','que les','qué es lo','que es lo','de qué manera','de que manera','cuénteme','cuenteme','cuéntenos','cuentenos','explique','describa'],
    minimo:6,
    lista:['Sé para qué hago la entrevista y lo escribí en una oración.','Mis preguntas sirven para ese propósito.','La mayoría de mis preguntas piden contar, explicar u opinar.','Empiezo con un saludo y explico para qué es la entrevista.','Trato a la persona de usted y pido permiso antes de grabar.','Termino dando las gracias.']
  },
  plan:{
    tecnicas:[
      {id:'debate',nombre:'Debate',breve:'dos equipos, a favor y en contra',pide:'Escribe el tema como una pregunta que se pueda contestar a favor o en contra.'},
      {id:'mesa',nombre:'Mesa redonda',breve:'un grupo pequeño, sin bandos',pide:'Escribe el tema sobre el que van a conversar.'}
    ],
    pasos:{
      debate:['Apertura: quien modera presenta la pregunta, los dos equipos y las normas.','Primera ronda: cada equipo expone sus argumentos.','Réplica: cada equipo contesta las razones del otro.','Preguntas del público.','Cierre: cada equipo resume su postura y quien modera agradece y despide.'],
      mesa:['Apertura: quien modera presenta el tema, a los participantes y las normas.','Primera ronda: cada participante expone lo que sabe.','Segunda ronda: comentan lo que dijeron los demás.','Preguntas del público.','Cierre: quien modera resume y presenta las conclusiones.']
    },
    tiempos:['1 minuto','2 minutos','3 minutos'],
    normas:['Pedir la palabra levantando la mano.','Hablar solo en el turno propio.','Respetar el tiempo acordado.','Discutir la idea, no a la persona.','Escuchar sin burlas ni gestos.','Dar razones, no gritos.'],
    lista:['El tema es de mi comunidad y le importa a mi grado.','Si es debate, la pregunta permite estar a favor o en contra.','Cada papel tiene nombre y apellido.','Todos tienen el mismo tiempo para hablar.','Escogí al menos tres normas.','Hay un momento para las conclusiones.']
  }
};
