/* ============================================================
   M.E.T.A.S · Misión Figuras retóricas en la poesía · CONTENIDO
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
       (Versión Preliminar 2025). Español de 10.º: p. 11, «CE1.6. Aplica
       las figuras retóricas en conversaciones cotidianas y en el ámbito
       profesional, identificándolos en textos poéticos y líricos»;
       p. 13, conceptual «Decir el discurso: Los registros y los
       procedimientos retóricos»; p. 14, procedimental «El registro y
       los procedimientos retóricos»; p. 15, actitudinales
       «Participación en eventos discursivos (oratoria, declamación)» y
       «Valoración del significado de las figuras retóricas en diversos
       textos». Español de 11.º: p. 110, Unidad III «Género lírico,
       épico y dramático»; p. 111, «Elementos de fondo y forma sobre
       poesía», «Modernismo en Honduras, principales representantes» y
       «Análisis del Himno Nacional».
     · BTP = `_dev/dcnb-pdf/cnb-media-btp-administracion-empresas-2025.pdf`.
       Español de 10.º: p. 12, CE1.6 (el mismo texto); p. 14, los
       procedimientos retóricos; p. 15, los dos actitudinales. Español de
       11.º: p. 95, CE4.4 y CE4.5; p. 96, «Conceptos elementales sobre
       poesía»; p. 98, «Sensibilidad en la interpretación de poemas».
       En `cnb-media-btp-sistematizacion-informatica-12-2025.pdf`, el
       CE1.6 está en la p. 11 y el actitudinal en la p. 14.
     · El currículo NOMBRA las figuras retóricas y no dice cuáles ni las
       define. La lista de esta misión (símil o comparación, metáfora,
       personificación o prosopopeya, hipérbole, antítesis, anáfora,
       hipérbaton, epíteto, aliteración y onomatopeya, más la ironía y
       la pregunta retórica) es decisión nuestra. Las dos últimas se
       agregaron porque el CE1.6 pide aplicarlas «en conversaciones
       cotidianas», y son las que más se usan al hablar.
     · LOS VERSOS. Cada verso con autor está copiado de una edición que
       ya es de dominio público, cotejado en es.wikisource.org el 2 de
       diciembre de 2026 y anotado en
       `_dev/fuentes-poemas/figuras-retoricas.json`, con su texto de
       origen al lado. Se moderniza la ortografía («á colgar» pasa a «a
       colgar») y se quita la mayúscula con que las ediciones viejas
       abren cada verso. Los del Himno Nacional salen de
       `js/data/himno.js`. Lo comprueba `_dev/verifica-figuras-retoricas.js`.
     · Todo verso o frase SIN autor es un ejemplo escrito para esta
       misión. La guía, el laboratorio y la ficha lo dicen («ejemplo
       nuestro»); en el examen lo dice el `curriculo` de la pregunta.

   ► REDACCIÓN NUESTRA (no hay definición en `_dev/`: ni el DLE ni un
     manual de retórica están entre las fuentes; se escribió clara y no
     es cita de nadie). PENDIENTE DE COTEJAR con el Diccionario de la
     lengua española (dle.rae.es) cuando se pueda consultar:
     · «Figura retórica»: manera de usar las palabras que se aparta de
       la forma más directa de decir algo, para darle fuerza o belleza.
     · «Símil» o «comparación»: relaciona dos cosas que se parecen con
       una palabra de enlace («como», «cual», «igual que», «parece»).
     · «Metáfora»: llama a una cosa con el nombre de otra a la que se
       parece, sin palabra de enlace.
     · «Personificación» o «prosopopeya»: presenta cosas, animales o
       ideas que actúan o sienten como personas.
     · «Hipérbole»: exagera a propósito, agrandando o achicando.
     · «Antítesis»: pone juntas dos palabras o ideas opuestas.
     · «Ironía»: da a entender lo contrario de lo que se dice.
     · «Pregunta retórica»: pregunta que no espera respuesta.
     · «Anáfora»: repite una o varias palabras al comienzo de versos o
       frases seguidas.
     · «Hipérbaton»: cambia el orden habitual de las palabras.
     · «Epíteto»: adjetivo que resalta una cualidad que el sustantivo
       ya tiene.
     · «Aliteración»: repite un mismo sonido en palabras cercanas.
     · «Onomatopeya»: palabra que imita un sonido.
     · Los tres grupos (de sentido, de construcción y de sonido) son una
       manera nuestra de ordenarlas para estudiar. Los manuales las
       agrupan de varias formas; el examen no pregunta por los grupos.

   ► LO QUE SE DEJÓ FUERA:
     · La métrica, la rima y el análisis del Himno Nacional (CE4.5 del
       BTP de 11.º): son otra misión.
     · El Romanticismo y el Modernismo como movimientos (11.º): aquí
       Bécquer y Darío son solo los autores de los versos.
     · Figuras menos frecuentes (sinestesia, polisíndeton, paradoja,
       elipsis…). «Cuando quiero llorar, no lloro» se trata como
       antítesis; un manual podría llamarla paradoja.
     · Gabriela Mistral: murió en 1957 y no se pudo confirmar que su
       obra esté en dominio público en Honduras. No se cita ningún verso
       suyo.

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
  titulo:'Figuras retóricas en la poesía',
  emoji:'🌹',
  materia:'Español',
  confeti:['#0f766e','#4ba89f','#d97706','#f59e0b','#fde68a'],
  impresion:{acento:'#c49000',fondo:'#fef9e7'},
  rutaEtiqueta:'Secuencia',
  widgetIdentifica:{paso:'Verso',fin:'🎉 ¡Todos los versos resueltos!'},
  tareaIdentifica:['Copia cada verso o frase en tu cuaderno, subraya las palabras donde está la figura y escribe al lado su nombre.','<strong>Ejemplo:</strong> Tus ojos son dos luceros. → <span style="color:var(--jade);font-weight:700;">Metáfora: llama «luceros» a los ojos</span>'],
  tareaClasifica:{instruccion:'Copia la siguiente tabla en tu cuaderno y complétala con cada verso o frase.',columnas:['Verso o frase','Figura','¿En qué palabras se nota?','Al pie de la letra dice…','Da a entender…']},
  diploma:['¡Sigue leyendo versos en voz alta!','¡Muy buen trabajo!','¡Ya reconoces las figuras en un poema!','¡Sabes leer lo que un verso da a entender!','¡Ya escribes con figuras propias!']
};

// ===================== IDENTIDAD Y GUARDADO =====================
const SAVE_KEY='figuras_retoricas_v1';
const MXP=200;
const TOTAL_SECTIONS=13;

// ===================== LOGROS =====================
const ACHIEVEMENTS={
  primer_quiz:{icon:'🌹',label:'Primer quiz de las figuras superado'},
  flash_master:{icon:'🃏',label:'Todas las tarjetas de las figuras exploradas'},
  clasif_pro:{icon:'🗂️',label:'Clasificador de figuras'},
  id_master:{icon:'🔍',label:'Cazador de figuras en el verso'},
  reto_hero:{icon:'🏆',label:'Héroe del reto de las figuras'},
  nivel3:{icon:'🔎',label:'¡Cazador de imágenes! Nivel 3'},
  nivel5:{icon:'🥇',label:'¡Poeta! Nivel 6'},
  widgets_master:{icon:'🧩',label:'Widgets de las figuras dominados'}
};

// ===================== NIVELES =====================
const lvls=[{t:0,n:'Aprendiz 🌱'},{t:25,n:'Lector 👓'},{t:55,n:'Cazador de imágenes 🔎'},{t:90,n:'Oído fino 👂'},{t:130,n:'Intérprete 🎭'},{t:165,n:'Poeta ✒️'},{t:190,n:'Voz propia 🏆'}];

// ===================== TARJETAS =====================
const fcData=[
  {w:'Figura retórica',a:'🌹 Manera de usar las palabras que <strong>se aparta de la forma más directa</strong> de decir algo, para darle fuerza o belleza. No es solo cosa de poetas: «me muero de sueño» ya es una.'},
  {w:'Sentido literal y sentido figurado',a:'📘 El <strong>literal</strong> es lo que las palabras dicen al pie de la letra. El <strong>figurado</strong> es lo que dan a entender. «Tiene un corazón de piedra»: nadie piensa en una roca.'},
  {w:'Símil o comparación',a:'🔗 Relaciona dos cosas que se parecen con una <strong>palabra de enlace</strong>: «como», «cual», «igual que», «parece». Ejemplo nuestro: «Tu voz es dulce como la miel».'},
  {w:'Metáfora',a:'✨ Llama a una cosa <strong>con el nombre de otra</strong> a la que se parece, sin palabra de enlace. «Tu bandera es un lampo de cielo» (Himno Nacional de Honduras).'},
  {w:'Personificación o prosopopeya',a:'🧍 Presenta cosas, animales o ideas que <strong>actúan o sienten como personas</strong>. «Y en un vaso olvidada se desmaya una flor» (Rubén Darío, «Sonatina»).'},
  {w:'Hipérbole',a:'🎈 <strong>Exagera a propósito</strong>, agrandando o achicando, para dar fuerza. Nadie la toma al pie de la letra. «Érase un hombre a una nariz pegado» (Francisco de Quevedo, «A una nariz»).'},
  {w:'Antítesis',a:'⚖️ Pone juntas dos palabras o ideas <strong>opuestas</strong> para que resalten. «Cuando quiero llorar, no lloro... / y a veces lloro sin querer...» (Rubén Darío, «Canción de otoño en primavera»).'},
  {w:'Ironía',a:'🙃 Da a entender <strong>lo contrario de lo que dice</strong>. El tono y la situación la delatan. Ejemplo nuestro: «¡Qué puntual!», a quien llega una hora tarde.'},
  {w:'Pregunta retórica',a:'❓ Pregunta que <strong>no espera respuesta</strong>: afirma algo con más fuerza o hace pensar. «¿Qué es poesía? ¿Y tú me lo preguntas?» (Gustavo Adolfo Bécquer, Rima XXI).'},
  {w:'Anáfora',a:'🔁 Repite una o varias palabras <strong>al comienzo</strong> de versos o frases seguidas. «Que ha perdido la risa, que ha perdido el color» (Rubén Darío, «Sonatina»).'},
  {w:'Hipérbaton',a:'🔀 <strong>Cambia el orden habitual</strong> de las palabras. «Del salón en el ángulo oscuro» (Gustavo Adolfo Bécquer, Rima VII): en el ángulo oscuro del salón.'},
  {w:'Epíteto',a:'🎨 Adjetivo que <strong>resalta una cualidad que el sustantivo ya tiene</strong>; suele ir delante. Ejemplos nuestros: «la blanca nieve», «el frío hielo».'},
  {w:'Aliteración',a:'🎶 Repite <strong>un mismo sonido</strong> en palabras cercanas. «Bajo el ala aleve del leve abanico» (Rubén Darío, «Era un aire suave»): léelo en voz alta y escucha qué sonido se repite.'},
  {w:'Onomatopeya',a:'🔔 Palabra que <strong>imita un sonido</strong>: «tictac», «quiquiriquí», «zas». «¡Aserrín! / ¡Aserrán!» (José Asunción Silva, «Los maderos de San Juan») suena a serrucho.'},
];

// ===================== QUIZ =====================
const qzData=[
  {q:'«Estoy que me caigo de sueño» es…',o:['a) una mentira','b) una figura retórica de todos los días','c) un error de gramática','d) una onomatopeya'],c:1},
  {q:'¿Qué palabra convierte «Tus manos son seda» en un símil?',o:['a) como','b) muy','c) seda','d) son'],c:0},
  {q:'«La luna nos mira desde el cerro» es una personificación porque…',o:['a) exagera el tamaño de la luna','b) repite un sonido','c) la luna hace algo propio de una persona','d) cambia el orden de las palabras'],c:2},
  {q:'¿Cuál de estas frases es una hipérbole?',o:['a) «Hoy llovió dos horas»','b) «El río suena»','c) «La verde hierba»','d) «Te lo dije un millón de veces»'],c:3},
  {q:'En «¡Pum!, se cerró la puerta», la palabra «pum» es…',o:['a) un epíteto','b) una onomatopeya','c) una antítesis','d) un símil'],c:1},
  {q:'«Volverán... Volverán... Volverán...» al comienzo de tres estrofas es…',o:['a) una anáfora','b) una ironía','c) un hipérbaton','d) una metáfora'],c:0},
  {q:'¿Cuál es el orden habitual de «De tu jardín las tapias a escalar»?',o:['a) «Las tapias de escalar a tu jardín»','b) «Tu jardín a escalar de las tapias»','c) «A escalar las tapias de tu jardín»','d) «A tu jardín de las tapias escalar»'],c:2},
  {q:'Llueve a cántaros y alguien dice: «¡Qué lindo día para ir a la playa!». Eso es…',o:['a) un epíteto','b) una anáfora','c) una onomatopeya','d) una ironía'],c:3},
  {q:'«Reír llorando» junta dos ideas opuestas. Esa figura se llama…',o:['a) aliteración','b) símil','c) antítesis','d) pregunta retórica'],c:2},
];

// ===================== CLASIFICA =====================
// Cuatro parejas que se suelen confundir. La primera es la del currículo:
// distinguir lo que se dice de lo que se da a entender.
const classGroups=[
  {label:['Símil','Metáfora'],headA:'🔗 Símil (lleva palabra de enlace)',headB:'✨ Metáfora (sin palabra de enlace)',colA:'sim',colB:'met',
   words:[{w:'«Corre como venado»',t:'sim'},{w:'«Tus ojos son luceros»',t:'met'},{w:'«Duerme igual que un tronco»',t:'sim'},{w:'«El tiempo es oro»',t:'met'},{w:'«Parece una hormiga de tanto trabajar»',t:'sim'},{w:'«Las perlas de tu boca»',t:'met'},{w:'«Blanco cual la espuma»',t:'sim'},{w:'«Mi cuarto es un horno»',t:'met'},{w:'«Canta como un zorzal»',t:'sim'},{w:'«Esa niña es un sol»',t:'met'}]},
  {label:['Literal','Figurado'],headA:'📘 Al pie de la letra',headB:'🌹 Da a entender algo más',colA:'lit',colB:'fig',
   words:[{w:'«El hielo está frío»',t:'lit'},{w:'«Me dejó helado la noticia»',t:'fig'},{w:'«El río lleva agua»',t:'lit'},{w:'«Lloré un río»',t:'fig'},{w:'«La piedra pesa dos libras»',t:'lit'},{w:'«Tiene un corazón de piedra»',t:'fig'},{w:'«Las nubes tapan el sol»',t:'lit'},{w:'«Anda en las nubes»',t:'fig'},{w:'«El gallo canta al amanecer»',t:'lit'},{w:'«Se cree el gallo del barrio»',t:'fig'}]},
  {label:['Hipérbole','Personificación'],headA:'🎈 Exagera (hipérbole)',headB:'🧍 Actúa como persona (personificación)',colA:'hip',colB:'per',
   words:[{w:'«Te llamé mil veces»',t:'hip'},{w:'«El viento peina los maizales»',t:'per'},{w:'«Me muero de risa»',t:'hip'},{w:'«La lluvia toca la ventana»',t:'per'},{w:'«Pesa una tonelada»',t:'hip'},{w:'«El sol se asoma tímido»',t:'per'},{w:'«No cabe ni un alfiler»',t:'hip'},{w:'«La noche guarda secretos»',t:'per'},{w:'«Tardó un siglo en llegar»',t:'hip'},{w:'«El río le canta al pueblo»',t:'per'}]},
  {label:['Sonido','Sentido'],headA:'🎶 Juega con el sonido',headB:'💭 Juega con el sentido',colA:'son',colB:'sen',
   words:[{w:'«Tictac, tictac»',t:'son'},{w:'«Tus manos son seda»',t:'sen'},{w:'«Ruge ronco el río entre las rocas»',t:'son'},{w:'«Tardó un siglo»',t:'sen'},{w:'«¡Zas!»',t:'son'},{w:'«La luna nos mira»',t:'sen'},{w:'«Sola, sin sueño, suspira la selva»',t:'son'},{w:'«Reír llorando»',t:'sen'},{w:'«Quiquiriquí»',t:'son'},{w:'«¡Qué puntual!», al que llega tarde',t:'sen'}]},
];

// ===================== IDENTIFICA =====================
// «Toca la palabra»: en cada frase hay una sola palabra que cumple lo
// que se pide. Todas las frases son ejemplos nuestros.
const idData=[
  {s:['Tu','voz','es','dulce','como','la','miel.'],c:4,busca:'la palabra de enlace del símil'},
  {s:['Cayó','la','blanca','nieve','sobre','el','cerro.'],c:2,busca:'el epíteto'},
  {s:['De','pronto,','¡zas!,','se','apagó','la','luz.'],c:2,busca:'la onomatopeya'},
  {s:['Esta','mochila','pesa','una','tonelada.'],c:4,busca:'la palabra que exagera'},
  {s:['La','lluvia','canta','sobre','el','techo.'],c:2,busca:'la acción de persona que se le da a la lluvia'},
  {s:['Ayer','reía;','hoy','lloro.'],c:3,busca:'la palabra que se opone a «reía»'},
  {s:['El','reloj','repite','su','tictac','toda','la','noche.'],c:4,busca:'la onomatopeya'},
  {s:['Pisamos','la','verde','hierba','del','potrero.'],c:2,busca:'el epíteto'},
];

// ===================== COMPLETA =====================
// «Completa el verso»: la figura que se pide decide la palabra.
const cmpData=[
  {s:'Símil: «Tu risa suena ___ una campana».',opts:['como','sin','bajo'],c:0},
  {s:'Metáfora: «Tus ojos ___ dos luceros».',opts:['parecen','son','miran'],c:1},
  {s:'Personificación: «El viento ___ entre los pinos».',opts:['sopla','pasa','susurra secretos'],c:2},
  {s:'Hipérbole: «Tengo tanta sed que me bebería ___».',opts:['un vaso de agua','el río entero','un refresco'],c:1},
  {s:'Antítesis: «Hace frío afuera y ___ adentro».',opts:['calor','viento','sueño'],c:0},
  {s:'Anáfora: «Aquí nací, / ___ crecí, / aquí me quedo».',opts:['luego','allá','aquí'],c:2},
  {s:'Epíteto: «Se hundió en la ___ noche».',opts:['larga','oscura','última'],c:1},
  {s:'Onomatopeya: «El gallo cantó: ___».',opts:['quiquiriquí','muy temprano','tres veces'],c:0},
];

// ===================== WIDGETS =====================
// Widget 1: ordenar. Tres son hipérbatos que se deshacen: el alumno pone
// las piezas en el orden habitual de la oración.
const ordenaData=[
  {label:'Orden habitual de «Del río a la orilla canta el zanate» (ejemplo nuestro)',steps:['El zanate','canta','a la orilla','del río']},
  {label:'Orden habitual de «Volverán las oscuras golondrinas / en tu balcón sus nidos a colgar» (Gustavo Adolfo Bécquer, Rima LIII)',steps:['Las oscuras golondrinas','volverán','a colgar','sus nidos','en tu balcón']},
  {label:'Orden habitual de «Del salón en el ángulo oscuro» (Gustavo Adolfo Bécquer, Rima VII)',steps:['En el ángulo','oscuro','del salón']},
  {label:'Para escribir tu poema',steps:['Elige un tema que conozcas bien','Anota lo que ves, oyes y sientes de ese tema','Escribe los versos','Revisa qué figuras puedes agregar o mejorar','Léelo en voz alta y corrige lo que no suene bien']},
];
// Widget 2: «¿qué figura es?». Verso o frase y cuatro nombres.
const describeData=[
  {desc:'«El mar como un vasto cristal azogado» (Rubén Darío, «Sinfonía en gris mayor»)',ans:'Símil',opts:['Símil','Metáfora','Anáfora','Onomatopeya']},
  {desc:'«Tu bandera es un lampo de cielo» (Himno Nacional de Honduras)',ans:'Metáfora',opts:['Símil','Metáfora','Hipérbaton','Aliteración']},
  {desc:'«Y están tristes las flores por la flor de la corte» (Rubén Darío, «Sonatina»)',ans:'Personificación',opts:['Hipérbole','Epíteto','Personificación','Ironía']},
  {desc:'«Por una mirada, un mundo; / por una sonrisa, un cielo» (Gustavo Adolfo Bécquer, Rima XXIII)',ans:'Hipérbole',opts:['Hipérbole','Onomatopeya','Epíteto','Ironía']},
  {desc:'«¡Ya viene el cortejo! / ¡Ya viene el cortejo! Ya se oyen los claros clarines» (Rubén Darío, «Marcha triunfal»): fíjate en cómo empieza cada frase',ans:'Anáfora',opts:['Antítesis','Anáfora','Símil','Ironía']},
  {desc:'«Del salón en el ángulo oscuro, / de su dueño tal vez olvidada» (Gustavo Adolfo Bécquer, Rima VII)',ans:'Hipérbaton',opts:['Onomatopeya','Hipérbole','Ironía','Hipérbaton']},
  {desc:'«¡Aserrín! / ¡Aserrán!» (José Asunción Silva, «Los maderos de San Juan»)',ans:'Onomatopeya',opts:['Onomatopeya','Antítesis','Epíteto','Símil']},
  {desc:'«Cuando quiero llorar, no lloro... / y a veces lloro sin querer...» (Rubén Darío, «Canción de otoño en primavera»)',ans:'Antítesis',opts:['Epíteto','Onomatopeya','Antítesis','Símil']},
];
// Widget 3: «¿qué quiere decir?». Figuras de la conversación de todos los
// días (CE1.6): se lee lo que dan a entender. Todas son de uso común.
const emparejaData=[
  {term:'«Me muero de hambre»',resp:'Tengo muchas ganas de comer',opts:['Tengo muchas ganas de comer','Estoy muy enfermo','No he comido en un año','Ya no quiero comer']},
  {term:'«Ese muchacho es un lince»',resp:'Es muy listo',opts:['Es muy listo','Tiene bigotes','Vive en el monte','Corre de noche']},
  {term:'«¡Qué temprano!», a quien llega una hora tarde',resp:'Llegaste tarde',opts:['Llegaste tarde','Llegaste antes que nadie','Gracias por madrugar','Es de mañana']},
  {term:'«¿Acaso soy tu sirviente?»',resp:'No te voy a servir',opts:['No te voy a servir','Quiero saber cuál es mi trabajo','Sí, lo soy','Dime cuánto pagas']},
  {term:'«Las paredes oyen»',resp:'Alguien puede estar escuchando',opts:['Alguien puede estar escuchando','La casa tiene orejas','Hay mucho ruido','Las paredes son delgadas']},
];
// Widget 4: «¿qué figura te sirve?». El alumno decide como quien escribe.
const situacionData=[
  {term:'Quieres que tu verso suene como la lluvia: vas a repetir muchas veces el sonido de la l.',resp:'Aliteración',opts:['Aliteración','Antítesis','Ironía','Epíteto']},
  {term:'Quieres decir que tu abuela es fuerte, y la vas a llamar «roble» sin usar «como».',resp:'Metáfora',opts:['Metáfora','Símil','Onomatopeya','Anáfora']},
  {term:'Quieres insistir en una idea: tres versos seguidos van a empezar con «Aquí».',resp:'Anáfora',opts:['Anáfora','Hipérbole','Personificación','Hipérbaton']},
  {term:'Quieres que se oiga la puerta del cuento: vas a escribir «ñiii».',resp:'Onomatopeya',opts:['Onomatopeya','Epíteto','Antítesis','Símil']},
  {term:'Quieres que el río de tu poema hable y se enoje.',resp:'Personificación',opts:['Personificación','Hipérbole','Hipérbaton','Ironía']},
  {term:'Quieres mostrar cuánto esperaste: dirás que fueron «mil años».',resp:'Hipérbole',opts:['Hipérbole','Anáfora','Epíteto','Onomatopeya']},
];

// ===================== RETO =====================
const retoPairs=[
  {label:['Símil','Metáfora'],btnA:'🔗 Símil',btnB:'✨ Metáfora',colA:'sim',colB:'met',
   words:[{w:'«Fuerte como un roble»',t:'sim'},{w:'«Mi abuela es un roble»',t:'met'},{w:'«Brilla como el sol»',t:'sim'},{w:'«Eres mi sol»',t:'met'},{w:'«Parece un ángel»',t:'sim'},{w:'«Ese niño es un ángel»',t:'met'},{w:'«Lento cual tortuga»',t:'sim'},{w:'«El bus es una tortuga»',t:'met'},{w:'«Llora igual que un niño»',t:'sim'},{w:'«La vida es un viaje»',t:'met'}]},
  {label:['Literal','Figurado'],btnA:'📘 Literal',btnB:'🌹 Figurado',colA:'lit',colB:'fig',
   words:[{w:'«La olla está caliente»',t:'lit'},{w:'«Me hierve la sangre»',t:'fig'},{w:'«El perro ladra»',t:'lit'},{w:'«Llueve a cántaros»',t:'fig'},{w:'«La mesa tiene cuatro patas»',t:'lit'},{w:'«Metí la pata»',t:'fig'},{w:'«El niño duerme»',t:'lit'},{w:'«La ciudad duerme»',t:'fig'},{w:'«Compré un espejo»',t:'lit'},{w:'«El lago es un espejo»',t:'fig'}]},
  {label:['Sonido','Sentido'],btnA:'🎶 Sonido',btnB:'💭 Sentido',colA:'son',colB:'sen',
   words:[{w:'«Guau»',t:'son'},{w:'«Tardó un siglo»',t:'sen'},{w:'«Miau»',t:'son'},{w:'«El viento canta»',t:'sen'},{w:'«Toc, toc»',t:'son'},{w:'«Tus ojos son luceros»',t:'sen'},{w:'«Achís»',t:'son'},{w:'«Reír llorando»',t:'sen'},{w:'«Rápido ruedan las ruedas»',t:'son'},{w:'«Corre como venado»',t:'sen'}]},
];

// ===================== GENERADOR DE TAREAS =====================
// Todos los versos y frases de las tareas son ejemplos nuestros.
const identifyTaskDB=[
  {s:'El sol se asoma tímido entre los pinos.',type:'Personificación: el sol «se asoma tímido»'},
  {s:'Tus manos son dos palomas.',type:'Metáfora: llama «palomas» a las manos'},
  {s:'Duerme como un tronco.',type:'Símil: lleva la palabra de enlace «como»'},
  {s:'Te lo he dicho mil veces.',type:'Hipérbole: «mil veces»'},
  {s:'Aquí nací, aquí crecí, aquí me quedo.',type:'Anáfora: repite «aquí» al comienzo'},
  {s:'Ruge ronco el río entre las rocas.',type:'Aliteración: repite el sonido de la r'},
  {s:'Del cerro en la falda duerme mi pueblo.',type:'Hipérbaton: mi pueblo duerme en la falda del cerro'},
  {s:'Cayó la blanca nieve.',type:'Epíteto: «blanca»'},
  {s:'Ayer reía; hoy lloro.',type:'Antítesis: reía y lloro, ayer y hoy'},
  {s:'¡Zas!, se fue la luz.',type:'Onomatopeya: «zas»'},
];
const classifyTaskDB=[
  {w:'«Mi abuela es un roble»',gen:'Metáfora',n:'«es un roble»',g:'Que la abuela es un árbol',t:'Que es fuerte y resistente'},
  {w:'«Me muero de sueño»',gen:'Hipérbole',n:'«me muero»',g:'Que está a punto de morir',t:'Que tiene muchísimo sueño'},
  {w:'«La lluvia toca la ventana»',gen:'Personificación',n:'«toca»',g:'Que la lluvia tiene manos',t:'Que las gotas golpean el vidrio'},
  {w:'«Corre como venado»',gen:'Símil',n:'«como venado»',g:'Que corre igual que ese animal',t:'Que corre muy rápido'},
  {w:'«¡Qué puntual!», al que llega tarde',gen:'Ironía',n:'«puntual»',g:'Que llegó a tiempo',t:'Que llegó tarde'},
  {w:'«¿Quién no quiere a su madre?»',gen:'Pregunta retórica',n:'Toda la pregunta',g:'Que se pregunta quién no la quiere',t:'Que todos quieren a su madre'},
  {w:'«Tiene un corazón de piedra»',gen:'Metáfora',n:'«de piedra»',g:'Que su corazón es una roca',t:'Que no se conmueve'},
  {w:'«Tardó un siglo en llegar»',gen:'Hipérbole',n:'«un siglo»',g:'Que tardó cien años',t:'Que tardó mucho'},
];
const completeTaskDB=[
  {s:'La figura que relaciona dos cosas con «como» es el ___.',opts:['símil','epíteto','hipérbaton'],ans:'símil'},
  {s:'La figura que llama a una cosa con el nombre de otra es la ___.',opts:['anáfora','metáfora','onomatopeya'],ans:'metáfora'},
  {s:'La figura que exagera a propósito es la ___.',opts:['hipérbole','antítesis','aliteración'],ans:'hipérbole'},
  {s:'La figura que hace actuar a las cosas como personas es la ___.',opts:['ironía','anáfora','personificación'],ans:'personificación'},
  {s:'La figura que repite palabras al comienzo de los versos es la ___.',opts:['anáfora','metáfora','hipérbole'],ans:'anáfora'},
  {s:'La figura que cambia el orden habitual de las palabras es el ___.',opts:['símil','hipérbaton','epíteto'],ans:'hipérbaton'},
  {s:'La palabra que imita un sonido es una ___.',opts:['antítesis','ironía','onomatopeya'],ans:'onomatopeya'},
  {s:'La figura que junta dos ideas opuestas es la ___.',opts:['aliteración','antítesis','personificación'],ans:'antítesis'},
];
// «Explicar y crear»: aquí está el componente creativo de las tareas. La
// respuesta es abierta; la pauta dice qué se valora.
const explainQuestions=[
  {q:'Escribe un poema de ocho versos sobre un lugar de tu comunidad. Usa al menos tres figuras distintas, subráyalas y escribe al margen el nombre de cada una.',ans:'Respuesta abierta. Se valora que las tres figuras estén bien usadas y bien nombradas, que el poema hable de un lugar real y que se pueda leer en voz alta sin tropiezos.'},
  {q:'Anota cinco figuras retóricas que oigas hoy en tu casa, en la calle o en una canción. Escribe qué figura es cada una y qué quiere decir.',ans:'Respuesta abierta. Ejemplos: «me muero de hambre» (hipérbole: tengo mucha hambre), «es un sol» (metáfora: es muy buena persona). Se valora que diga qué da a entender cada una.'},
  {q:'Escribe el mismo mensaje de dos maneras: una al pie de la letra y otra con una figura retórica. Explica qué gana y qué arriesga la segunda.',ans:'Respuesta abierta. Ejemplo: «Hace mucho calor» y «Este cuarto es un horno». La segunda llama la atención y se recuerda; arriesga que alguien la tome al pie de la letra.'},
  {q:'Convierte en metáfora estos tres símiles: «Tus ojos son como luceros», «El bus va como una tortuga» y «Mi hermano es como un torbellino».',ans:'«Tus ojos son luceros» (o «los luceros de tus ojos»), «El bus es una tortuga», «Mi hermano es un torbellino». Se quita la palabra de enlace.'},
  {q:'Pasa a su orden habitual el verso «Del cerro en la falda duerme mi pueblo» y explica qué gana el verso con el orden cambiado.',ans:'«Mi pueblo duerme en la falda del cerro». Con el hipérbaton, lo último que se oye es «mi pueblo»: queda resaltado, y el verso suena distinto.'},
  {q:'Escribe cuatro versos que empiecen con las mismas palabras (una anáfora) para pedir algo que tu comunidad necesita.',ans:'Respuesta abierta. Ejemplo: «Queremos agua en la llave, / queremos luz en la calle, / queremos libros en el aula, / queremos que nadie falte». Se valora que la repetición esté al comienzo.'},
  {q:'Elige una estrofa de un poema o de una canción que te guste. Cópiala, nombra dos figuras que tenga y explica qué da a entender cada una.',ans:'Respuesta abierta. Se valora que copie la estrofa con su autor, que las figuras estén bien nombradas y que explique lo que dan a entender, no solo lo que dicen.'},
  {q:'Escribe dos versos con aliteración que imiten un sonido de tu barrio (la lluvia, un tren, el viento, una moto). Di qué sonido repetiste.',ans:'Respuesta abierta. Ejemplo: «Ruge ronco el río entre las rocas» (repite la r). Se valora que el sonido repetido se note al leerlo en voz alta.'},
];

// ===================== SOPA DE LETRAS =====================
const sopaSets=[
  {size:10,grid:[
    ['A','H','J','H','F','H','C','T','E','A'],
    ['J','N','I','R','Q','L','P','J','P','N'],
    ['U','C','T','P','D','R','O','F','I','A'],
    ['L','E','Q','I','E','O','B','Z','T','F'],
    ['C','S','T','L','T','R','L','M','E','O'],
    ['U','Q','T','P','C','E','B','C','T','R'],
    ['I','Q','Z','C','B','J','S','O','O','A'],
    ['V','T','S','I','M','I','L','I','L','Z'],
    ['I','R','O','N','I','A','P','J','S','E'],
    ['M','E','T','A','F','O','R','A','N','Z']
  ],words:[
    {w:'METAFORA',cells:[[9,0],[9,1],[9,2],[9,3],[9,4],[9,5],[9,6],[9,7]]},
    {w:'SIMIL',cells:[[7,2],[7,3],[7,4],[7,5],[7,6]]},
    {w:'HIPERBOLE',cells:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9]]},
    {w:'ANAFORA',cells:[[0,9],[1,9],[2,9],[3,9],[4,9],[5,9],[6,9]]},
    {w:'EPITETO',cells:[[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,8]]},
    {w:'IRONIA',cells:[[8,0],[8,1],[8,2],[8,3],[8,4],[8,5]]},
    {w:'ANTITESIS',cells:[[0,0],[1,1],[2,2],[3,3],[4,4],[5,5],[6,6],[7,7],[8,8]]}
  ]},
  {size:12,grid:[
    ['C','O','M','P','A','R','A','C','I','O','N','N'],
    ['C','A','P','Z','P','A','G','A','G','B','O','V'],
    ['H','Q','R','N','O','N','O','L','C','T','N','E'],
    ['I','V','O','G','E','Z','I','I','L','C','O','R'],
    ['P','J','S','L','M','A','O','T','D','E','M','S'],
    ['E','H','O','D','A','A','B','E','P','Q','A','O'],
    ['R','F','P','Z','S','G','P','R','R','G','T','E'],
    ['B','O','O','V','N','D','N','A','O','G','O','A'],
    ['A','I','P','T','J','A','G','C','F','N','P','U'],
    ['T','V','E','T','D','B','E','I','G','P','E','I'],
    ['O','A','Y','U','L','J','N','O','C','C','Y','C'],
    ['N','G','A','T','V','H','A','N','U','M','A','M']
  ],words:[
    {w:'ALITERACION',cells:[[1,7],[2,7],[3,7],[4,7],[5,7],[6,7],[7,7],[8,7],[9,7],[10,7],[11,7]]},
    {w:'ONOMATOPEYA',cells:[[1,10],[2,10],[3,10],[4,10],[5,10],[6,10],[7,10],[8,10],[9,10],[10,10],[11,10]]},
    {w:'HIPERBATON',cells:[[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],[10,0],[11,0]]},
    {w:'PROSOPOPEYA',cells:[[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[7,2],[8,2],[9,2],[10,2],[11,2]]},
    {w:'COMPARACION',cells:[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,9],[0,10]]},
    {w:'VERSO',cells:[[1,11],[2,11],[3,11],[4,11],[5,11]]},
    {w:'POEMA',cells:[[1,4],[2,4],[3,4],[4,4],[5,4]]}
  ]}
];

// ===================== EXAMEN CONCEPTUAL =====================
// UN DATO, UNA PREGUNTA. Cada forma saca cinco de cada banco y pueden caer
// juntas cualesquiera, así que ninguna pregunta pide un dato que otra ya pide
// (su `k` no se repite) y ninguna respuesta aparece escrita en otra pregunta,
// tampoco como opción equivocada. Lo comprueba
// `_dev/verifica-examen-sin-pistas.js`.
//
// ⚠️ CÓMO SE CUIDÓ ESO AQUÍ, donde todo el examen habla de trece nombres:
//  · La DEFINICIÓN de cada figura se pregunta una sola vez. Las diez del
//    encargo, en los pareados; la ironía, en una selección; la pregunta
//    retórica, en un verdadero o falso.
//  · Ninguna otra pregunta escribe juntos el nombre de una figura y un
//    ejemplo suyo: eso le regalaría el pareado a quien lo viera. Por eso
//    las preguntas de aplicación DESCRIBEN lo que pasa en el verso («la
//    acción de persona», «el adjetivo que solo resalta…») o dejan los
//    nombres en las opciones de una selección, donde no se sabe cuál vale.
//    La excepción es el verdadero o falso que es FALSO: nombrar una figura
//    que no es no enseña cuál sí es.
//  · Cada verso o frase de ejemplo sale en una sola pregunta. Los versos
//    con autor van en el banco grande, con su `fuente`; los del banco de
//    siempre son ejemplos nuestros.
//  · El completar tiene UNA respuesta: una palabra que está en el verso o
//    que sale de él. `acc` guarda maneras de escribir esa misma respuesta.
//  · El examen no pregunta por los tres grupos (sentido, construcción y
//    sonido): son una manera nuestra de ordenar, no un dato.
const evalTFBank=[
  {q:'Las figuras retóricas solo aparecen en los poemas: en una conversación de todos los días no se usan.',a:false,k:'tf-solo-poemas',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · el CE1.6 las pide «en conversaciones cotidianas y en el ámbito profesional»'},
  {q:'Un mismo verso puede tener más de una figura retórica a la vez.',a:true,k:'tf-varias-a-la-vez',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Elementos de fondo y forma sobre poesía» (BCH, p. 111) y «Sensibilidad en la interpretación de poemas» (BTP, p. 98) · afirmación nuestra, que la guía muestra con una estrofa de «Sonatina»'},
  {q:'Quien dice «tengo tanta hambre que me comería una vaca entera» quiere engañar a quien lo escucha.',a:false,k:'tf-vaca-entera',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · que la exageración a propósito no busca engañar es redacción nuestra'},
  {q:'La repetición de sonidos de un verso se aprecia mejor cuando se lee en voz alta.',a:true,k:'tf-sonidos-voz-alta',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · p. 15, «Participación en eventos discursivos (oratoria, declamación)» · afirmación nuestra'},
  {q:'En «la blanca nieve», el adjetivo dice algo que el sustantivo ya daba a entender.',a:true,k:'tf-blanca-nieve',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de epíteto es redacción nuestra'},
  {q:'En «El viento peina los maizales» hay una palabra que imita un sonido.',a:false,k:'tf-viento-peina',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio (es una personificación) · las definiciones son redacción nuestra'},
  {q:'La pregunta retórica se hace para que la otra persona conteste con un dato.',a:false,k:'tf-pregunta-retorica',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición de pregunta retórica es redacción nuestra'},
  {q:'Un verso con las palabras cambiadas de lugar puede decir lo mismo que en su orden habitual.',a:true,k:'tf-orden-mismo-sentido',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición de hipérbaton es redacción nuestra'},
  {q:'En «Lloran las nubes sobre el cerro» se les da a las nubes una acción de persona.',a:true,k:'tf-lloran-nubes',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de personificación es redacción nuestra'},
  {q:'En «Corre como un venado» se juntan dos ideas opuestas.',a:false,k:'tf-corre-venado',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio (es un símil) · las definiciones son redacción nuestra'}
];
const evalMCBank=[
  {q:'¿Qué figura retórica hay en «Tus manos son palomas que vuelan sobre el telar»?',o:['a) símil','b) metáfora','c) hipérbaton','d) anáfora'],a:1,k:'mc-manos-palomas',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de metáfora es redacción nuestra'},
  {q:'¿Qué figura retórica hay en «La luna le cuenta sus penas a la laguna»?',o:['a) personificación','b) hipérbole','c) epíteto','d) antítesis'],a:0,k:'mc-luna-penas',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de personificación es redacción nuestra'},
  {q:'¿Qué figura retórica hay en «Te esperé una eternidad en la parada del bus»?',o:['a) aliteración','b) personificación','c) hipérbole','d) epíteto'],a:2,k:'mc-eternidad',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio de una conversación cotidiana · la definición de hipérbole es redacción nuestra'},
  {q:'¿En qué consiste la ironía?',o:['a) Imita un ruido con una palabra','b) Repite la primera palabra de cada verso','c) Cambia de lugar las palabras','d) Da a entender lo contrario de lo que dice'],a:3,k:'mc-ironia-que-hace',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición de ironía es redacción nuestra'},
  {q:'«Sus ojos brillan como luceros». ¿Cuál de estas versiones dice lo mismo sin palabra de enlace, llamando a los ojos con el nombre de otra cosa?',o:['a) «Sus ojos brillan igual que luceros»','b) «Sus ojos parecen luceros»','c) «Sus ojos son luceros»','d) «Sus ojos brillan muchísimo»'],a:2,k:'mc-ojos-luceros',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · las definiciones de símil y de metáfora son redacción nuestra'},
  {q:'«Del río a la orilla canta el zanate». ¿Cuál es el orden habitual de esas palabras?',o:['a) «El zanate canta a la orilla del río»','b) «Canta del río el zanate a la orilla»','c) «A la orilla el zanate del río canta»','d) «El río canta a la orilla del zanate»'],a:0,k:'mc-orden-zanate',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de hipérbaton es redacción nuestra'},
  {q:'¿Qué figura retórica hay en «Tu risa enciende lo que tu silencio apaga»?',o:['a) onomatopeya','b) antítesis','c) aliteración','d) epíteto'],a:1,k:'mc-enciende-apaga',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de antítesis es redacción nuestra'},
  {q:'«Aquí nació mi abuelo, / aquí sembró su milpa, / aquí lo espera el cerro». ¿Qué figura retórica forma la repetición de «aquí»?',o:['a) hipérbole','b) hipérbaton','c) metáfora','d) anáfora'],a:3,k:'mc-aqui-abuelo',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de anáfora es redacción nuestra'},
  {q:'Una maestra dice: «¿Acaso no les avisé que hoy había prueba?». ¿Qué quiere dar a entender?',o:['a) Que no recuerda si avisó','b) Que sí avisó, y a tiempo','c) Que la prueba cambió de día','d) Que quiere saber quién faltó'],a:1,k:'mc-acaso-avise',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio de una conversación cotidiana · la definición de pregunta retórica es redacción nuestra'},
  {q:'¿Qué figura retórica hay en «Ruge ronco el río entre las rocas»?',o:['a) aliteración','b) antítesis','c) ironía','d) metáfora'],a:0,k:'mc-ruge-ronco',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de aliteración es redacción nuestra'}
];
const evalCPBank=[
  {q:'«Ese examen duró mil años». Con esa exageración solo se quiere decir que el examen fue muy ___.',a:'largo',acc:['largo','muy largo','extenso'],k:'cp-mil-anos',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio de una conversación cotidiana · la definición de hipérbole es redacción nuestra'},
  {q:'La palabra «tictac» imita el sonido de un ___.',a:'reloj',acc:['reloj','un reloj'],k:'cp-tictac',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · «tictac» es de uso común; no se afirma cómo la define el DLE (pendiente de cotejar) · la definición de onomatopeya es redacción nuestra'},
  {q:'«Sola, sin sueño, suspira la selva». El sonido que más se repite en ese verso es el de la letra ___.',a:'s',acc:['s','S','la s','ese'],k:'cp-sola-sin-sueno',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de aliteración es redacción nuestra'},
  {q:'«La milpa reza bajo la lluvia». La acción de persona que se le da a la milpa es ___.',a:'rezar',acc:['rezar','reza','rezar bajo la lluvia'],k:'cp-milpa-reza',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de personificación es redacción nuestra'},
  {q:'«Sin ti la fiesta se apaga, / sin ti enmudece el tambor». Las dos palabras que se repiten al comienzo de cada verso son ___.',a:'sin ti',acc:['sin ti','Sin ti','sin ti,'],k:'cp-sin-ti',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de anáfora es redacción nuestra'},
  {q:'En «sobre el frío hielo resbalaba», el adjetivo que solo resalta algo que el hielo ya tiene es ___.',a:'frío',acc:['frío','frio'],k:'cp-frio-hielo',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de epíteto es redacción nuestra'},
  {q:'«Ayer callaba; hoy canto». A «ayer» se opone «hoy», y a «callaba» se opone ___.',a:'canto',acc:['canto'],k:'cp-callaba-canto',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de antítesis es redacción nuestra'},
  {q:'En «Tu voz es dulce como la miel», lo que tienen en común la voz y la miel es que las dos son ___.',a:'dulces',acc:['dulces','dulce'],k:'cp-voz-miel',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de símil es redacción nuestra'},
  {q:'«Las perlas de tu boca» es una manera de nombrar los ___.',a:'dientes',acc:['dientes','los dientes'],k:'cp-perlas-dientes',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio (una imagen de uso tradicional) · la definición de metáfora es redacción nuestra'},
  {q:'En «Lloré un mar de lágrimas», la palabra que agranda la cantidad de lágrimas es ___.',a:'mar',acc:['mar','un mar'],k:'cp-mar-lagrimas',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio de una conversación cotidiana · la definición de hipérbole es redacción nuestra'}
];
const evalPRBank=[
  {term:'Símil',def:'Relaciona cosas parecidas mediante una palabra de enlace',k:'pr-simil',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición es redacción nuestra, pendiente de cotejar con el DLE'},
  {term:'Metáfora',def:'Llama a una cosa con el nombre de otra a la que se parece',k:'pr-metafora',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición es redacción nuestra, pendiente de cotejar con el DLE'},
  {term:'Personificación',def:'Presenta cosas, animales o ideas que actúan o sienten como personas',k:'pr-personificacion',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición es redacción nuestra, pendiente de cotejar con el DLE'},
  {term:'Hipérbole',def:'Exagera a propósito para dar fuerza a lo que se dice',k:'pr-hiperbole',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición es redacción nuestra, pendiente de cotejar con el DLE'},
  {term:'Antítesis',def:'Pone juntas palabras o ideas de significado opuesto',k:'pr-antitesis',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición es redacción nuestra, pendiente de cotejar con el DLE'},
  {term:'Anáfora',def:'Repite una o varias palabras al comienzo de versos seguidos',k:'pr-anafora',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición es redacción nuestra, pendiente de cotejar con el DLE'},
  {term:'Hipérbaton',def:'Cambia el orden habitual de las palabras de la oración',k:'pr-hiperbaton',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición es redacción nuestra, pendiente de cotejar con el DLE'},
  {term:'Epíteto',def:'Adjetivo que resalta una cualidad que el sustantivo ya tiene',k:'pr-epiteto',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición es redacción nuestra, pendiente de cotejar con el DLE'},
  {term:'Aliteración',def:'Repite un mismo sonido en palabras cercanas',k:'pr-aliteracion',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición es redacción nuestra, pendiente de cotejar con el DLE'},
  {term:'Onomatopeya',def:'Palabra que imita un sonido',k:'pr-onomatopeya',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición es redacción nuestra, pendiente de cotejar con el DLE'}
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
// Aquí están los versos con autor. `fuente` dice dónde lo enseña la misión
// (la guía o una actividad): es la que pide
// `_dev/verifica-conceptual-banco-grande.js`. `curriculo` dice de qué
// página del programa sale el contenido y de qué obra sale el verso.
// ⚠️ El orden del verdadero o falso está puesto para que ninguna forma
// nueva salga con las cinco respuestas iguales.
/* El ORDEN de este banco es a propósito: decide qué preguntas caen juntas en
   las formas 31 a 50, y con este ninguna hoja sale con las cinco respuestas
   iguales (lo mide _dev/verifica-conceptual-banco-grande.js). Si agregas o
   mueves una, vuelve a correr esa sonda. */
const evalTFBankNuevo=[
  {q:'En «Tu bandera es un lampo de cielo» (Himno Nacional de Honduras), la bandera se relaciona con el resplandor por medio de la palabra «como».',a:false,k:'tf-himno-lampo',fuente:'Guía (Aprende): Símil y metáfora · Actividad «¿Qué figura es?» 2',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Análisis del Himno Nacional» (BCH, p. 111) · el verso, de js/data/himno.js (letra de Augusto C. Coello)'},
  {q:'En «Los suspiros se escapan de su boca de fresa» (Rubén Darío, «Sonatina»), la repetición del sonido de la s recuerda el soplo de un suspiro.',a:true,k:'tf-sonatina-suspiros',fuente:'Guía (Aprende): Un poema, muchas figuras · Actividad Laboratorio: caza la figura',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Elementos de fondo y forma sobre poesía» (BCH, p. 111) y «Sensibilidad en la interpretación de poemas» (BTP, p. 98) · verso de Rubén Darío, «Sonatina» (Prosas profanas), cotejado en es.wikisource.org (_dev/fuentes-poemas/figuras-retoricas.json) · que la s recuerda un suspiro es una lectura nuestra'},
  {q:'Exagerar a propósito sirve solo para agrandar las cosas: nunca se usa para achicarlas.',a:false,k:'tf-exagerar-achicar',fuente:'Guía (Aprende): Hipérbole',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · que la hipérbole agranda o achica es redacción nuestra, pendiente de cotejar con el DLE'},
  {q:'Una ironía se entiende gracias al tono de voz y a la situación en que se dice.',a:true,k:'tf-ironia-tono',fuente:'Guía (Aprende): Ironía y pregunta retórica',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · afirmación nuestra'},
  {q:'En «Volverán las oscuras golondrinas / en tu balcón sus nidos a colgar» (Gustavo Adolfo Bécquer, Rima LIII), las palabras siguen el orden habitual de una oración.',a:false,k:'tf-becquer-orden',fuente:'Guía (Aprende): Hipérbaton · Actividad «Ponlo en orden» 2',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Elementos de fondo y forma sobre poesía» (BCH, p. 111) y «Sensibilidad en la interpretación de poemas» (BTP, p. 98) · versos de Gustavo Adolfo Bécquer, Rima LIII (Rimas, edición de 1885), cotejados en es.wikisource.org (_dev/fuentes-poemas/figuras-retoricas.json)'},
  {q:'En la Rima LIII de Gustavo Adolfo Bécquer, «volverán» y «no volverán» dicen lo mismo con otras palabras.',a:false,k:'tf-becquer-volveran',fuente:'Guía (Aprende): Antítesis',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Elementos de fondo y forma sobre poesía» (BCH, p. 111) y «Sensibilidad en la interpretación de poemas» (BTP, p. 98) · versos de Gustavo Adolfo Bécquer, Rima LIII (Rimas, edición de 1885), cotejados en es.wikisource.org (_dev/fuentes-poemas/figuras-retoricas.json)'},
  {q:'En «y en un vaso olvidada se desmaya una flor» (Rubén Darío, «Sonatina»), la flor hace algo propio de una persona.',a:true,k:'tf-sonatina-flor',fuente:'Guía (Aprende): Personificación · Actividad Laboratorio: caza la figura',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Elementos de fondo y forma sobre poesía» (BCH, p. 111) y «Sensibilidad en la interpretación de poemas» (BTP, p. 98) · verso de Rubén Darío, «Sonatina» (Prosas profanas), cotejado en es.wikisource.org (_dev/fuentes-poemas/figuras-retoricas.json)'},
  {q:'Las palabras «guau», «miau» y «quiquiriquí» imitan sonidos de animales.',a:true,k:'tf-guau-miau',fuente:'Guía (Aprende): Onomatopeya',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · son de uso común; no se afirma cómo las define el DLE (pendiente de cotejar)'},
  {q:'En «El mar como un vasto cristal azogado» (Rubén Darío, «Sinfonía en gris mayor»), el poeta relaciona el mar con un cristal porque se parecen.',a:true,k:'tf-dario-mar-cristal',fuente:'Guía (Aprende): Símil y metáfora · Actividad «¿Qué figura es?» 1',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Elementos de fondo y forma sobre poesía» (BCH, p. 111) y «Sensibilidad en la interpretación de poemas» (BTP, p. 98) · verso de Rubén Darío, «Sinfonía en gris mayor» (Prosas profanas), cotejado en es.wikisource.org (_dev/fuentes-poemas/figuras-retoricas.json)'},
  {q:'Una buena imagen poética solo se logra con palabras difíciles o antiguas.',a:false,k:'tf-metafora-palabras',fuente:'Guía (Aprende): Símil y metáfora · Actividad Laboratorio: arma tu verso',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · afirmación nuestra'}
];
const evalMCBankNuevo=[
  {q:'«Que ha perdido la risa, que ha perdido el color» (Rubén Darío, «Sonatina»). ¿Qué figura retórica hay en ese verso?',o:['a) anáfora','b) hipérbaton','c) onomatopeya','d) personificación'],a:0,k:'mc-sonatina-perdido',fuente:'Guía (Aprende): Anáfora · Actividad Laboratorio: caza la figura',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Elementos de fondo y forma sobre poesía» (BCH, p. 111) y «Sensibilidad en la interpretación de poemas» (BTP, p. 98) · verso de Rubén Darío, «Sonatina» (Prosas profanas), cotejado en es.wikisource.org (_dev/fuentes-poemas/figuras-retoricas.json)'},
  {q:'Rubén Darío escribe que la princesa de «Sonatina» tiene «boca de fresa». Con esa imagen da a entender que su boca es…',o:['a) grande y ruidosa','b) pálida y fría','c) roja y delicada','d) seria y callada'],a:2,k:'mc-boca-fresa',fuente:'Guía (Aprende): Símil y metáfora · Guía (Aprende): Un poema, muchas figuras',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Elementos de fondo y forma sobre poesía» (BCH, p. 111) y «Sensibilidad en la interpretación de poemas» (BTP, p. 98) · verso de Rubén Darío, «Sonatina» (Prosas profanas), cotejado en es.wikisource.org (_dev/fuentes-poemas/figuras-retoricas.json) · lo que da a entender la imagen es una lectura nuestra'},
  {q:'«como un ave de negro plumaje» (Himno Nacional de Honduras). ¿Qué figura retórica hay en ese verso?',o:['a) metáfora','b) símil','c) personificación','d) aliteración'],a:1,k:'mc-himno-ave',fuente:'Guía (Aprende): Símil y metáfora',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Análisis del Himno Nacional» (BCH, p. 111) · el verso, de js/data/himno.js (letra de Augusto C. Coello)'},
  {q:'«India virgen y hermosa dormías / de tus mares al canto sonoro» (Himno Nacional de Honduras). ¿Cuál es el orden habitual del segundo verso?',o:['a) «al canto sonoro de tus mares»','b) «de tus cantos al mar sonoro»','c) «sonoro de tus mares al canto»','d) «al mar de tus cantos sonoros»'],a:0,k:'mc-himno-orden',fuente:'Guía (Aprende): Hipérbaton',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Análisis del Himno Nacional» (BCH, p. 111) · el verso, de js/data/himno.js (letra de Augusto C. Coello)'},
  {q:'«cuyas gotas mirábamos temblar / y caer, como lágrimas del día» (Gustavo Adolfo Bécquer, Rima LIII). ¿Con qué relaciona el poeta las gotas de rocío?',o:['a) con perlas','b) con lágrimas','c) con estrellas','d) con cristales'],a:1,k:'mc-becquer-gotas',fuente:'Guía (Aprende): Símil y metáfora · Actividad Laboratorio: caza la figura',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Elementos de fondo y forma sobre poesía» (BCH, p. 111) y «Sensibilidad en la interpretación de poemas» (BTP, p. 98) · versos de Gustavo Adolfo Bécquer, Rima LIII (Rimas, edición de 1885), cotejados en es.wikisource.org (_dev/fuentes-poemas/figuras-retoricas.json)'},
  {q:'Tu hermano deja el cuarto hecho un desastre y tu mamá exclama: «¡Qué ordenado te quedó!». ¿Qué figura retórica usa ella?',o:['a) epíteto','b) personificación','c) hipérbaton','d) ironía'],a:3,k:'mc-ironia-cuarto',fuente:'Guía (Aprende): Ironía y pregunta retórica · Actividad «¿Qué quiere decir?» 3',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio de una conversación cotidiana · la definición de ironía es redacción nuestra'},
  {q:'Alguien dice: «¿Quién no ha llorado alguna vez?». ¿Qué quiere dar a entender?',o:['a) Que nadie llora nunca','b) Que solo lloran los niños','c) Que no se sabe quién lloró','d) Que todos hemos llorado'],a:3,k:'mc-quien-no-ha-llorado',fuente:'Guía (Aprende): Ironía y pregunta retórica · Actividad «¿Qué quiere decir?» 4',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio de una conversación cotidiana · la definición de pregunta retórica es redacción nuestra'},
  {q:'¿En cuál de estos grupos de palabras el adjetivo solo resalta algo que el sustantivo ya tiene?',o:['a) «la casa vecina»','b) «la mansa oveja»','c) «la camisa rota»','d) «el perro flaco»'],a:1,k:'mc-mansa-oveja',fuente:'Guía (Aprende): Epíteto · Actividad Identifica 2 y 8',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplos propios · la definición de epíteto es redacción nuestra'},
  {q:'¿Cuál de estas oraciones lleva una palabra que imita un sonido?',o:['a) «El trueno sonó muy fuerte»','b) «Los perros ladraron toda la noche»','c) «De pronto, ¡zas!, se cayó la silla»','d) «La campana llamó a misa»'],a:2,k:'mc-zas',fuente:'Guía (Aprende): Onomatopeya · Actividad Identifica 3 y 7',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplos propios · la definición de onomatopeya es redacción nuestra'},
  {q:'En la Rima LIII, Gustavo Adolfo Bécquer empieza tres estrofas con la misma palabra. ¿Qué consigue con esa repetición?',o:['a) Acortar el poema','b) Ocultar de qué habla','c) Insistir en la idea y darle ritmo','d) Cambiar el orden de las palabras'],a:2,k:'mc-becquer-repeticion',fuente:'Guía (Aprende): Anáfora',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Elementos de fondo y forma sobre poesía» (BCH, p. 111) y «Sensibilidad en la interpretación de poemas» (BTP, p. 98) · versos de Gustavo Adolfo Bécquer, Rima LIII (Rimas, edición de 1885), cotejados en es.wikisource.org (_dev/fuentes-poemas/figuras-retoricas.json) · para qué sirve la repetición es una lectura nuestra'}
];
const evalCPBankNuevo=[
  {q:'La personificación tiene otro nombre, que también empieza con p: ___.',a:'prosopopeya',acc:['prosopopeya','la prosopopeya'],k:'cp-prosopopeya',fuente:'Guía (Aprende): Personificación',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · los dos nombres son de uso común en los manuales; pendiente de cotejar con el DLE'},
  {q:'«Del salón en el ángulo oscuro» (Gustavo Adolfo Bécquer, Rima VII). En su orden habitual, el verso diría: «En el ___ oscuro del salón».',a:'ángulo',acc:['ángulo','angulo'],k:'cp-becquer-angulo',fuente:'Guía (Aprende): Hipérbaton · Actividad «Ponlo en orden» 3',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Elementos de fondo y forma sobre poesía» (BCH, p. 111) y «Sensibilidad en la interpretación de poemas» (BTP, p. 98) · verso de Gustavo Adolfo Bécquer, Rima VII (Rimas, edición de 1885), cotejado en es.wikisource.org (_dev/fuentes-poemas/figuras-retoricas.json)'},
  {q:'«Lo que el sol enseña, la sombra lo esconde». A «sol» se opone «sombra», y a «enseña» se opone ___.',a:'esconde',acc:['esconde'],k:'cp-ensena-esconde',fuente:'Guía (Aprende): Antítesis',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de antítesis es redacción nuestra'},
  {q:'En «bajo el ala aleve del leve abanico» (Rubén Darío, «Era un aire suave»), el sonido que más se repite es el de la letra ___.',a:'l',acc:['l','L','la l','ele'],k:'cp-dario-ala-aleve',fuente:'Guía (Aprende): Aliteración',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Elementos de fondo y forma sobre poesía» (BCH, p. 111) y «Sensibilidad en la interpretación de poemas» (BTP, p. 98) · verso de Rubén Darío, «Era un aire suave» (Prosas profanas), cotejado en es.wikisource.org (_dev/fuentes-poemas/figuras-retoricas.json)'},
  {q:'«Y están tristes las flores por la flor de la corte» (Rubén Darío, «Sonatina»). El sentimiento de persona que el poeta les da a las flores es la ___.',a:'tristeza',acc:['tristeza','la tristeza'],k:'cp-sonatina-flores',fuente:'Guía (Aprende): Personificación · Actividad «¿Qué figura es?» 3',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Elementos de fondo y forma sobre poesía» (BCH, p. 111) y «Sensibilidad en la interpretación de poemas» (BTP, p. 98) · verso de Rubén Darío, «Sonatina» (Prosas profanas), cotejado en es.wikisource.org (_dev/fuentes-poemas/figuras-retoricas.json)'},
  {q:'«Por la vereda bajaba la tarde». El sujeto de esa oración, que quedó al final, es «la ___».',a:'tarde',acc:['tarde','la tarde'],k:'cp-vereda-tarde',fuente:'Guía (Aprende): Hipérbaton',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de hipérbaton es redacción nuestra'},
  {q:'«¡Ya viene el cortejo! Ya se oyen los claros clarines» (Rubén Darío, «Marcha triunfal»). «Claros» y «clarines» empiezan con las mismas tres letras: ___.',a:'cla',acc:['cla','CLA','c-l-a','c, l, a'],k:'cp-dario-claros-clarines',fuente:'Guía (Aprende): Aliteración · Actividad «¿Qué figura es?» 5',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Elementos de fondo y forma sobre poesía» (BCH, p. 111) y «Sensibilidad en la interpretación de poemas» (BTP, p. 98) · verso de Rubén Darío, «Marcha triunfal» (Cantos de vida y esperanza), cotejado en es.wikisource.org (_dev/fuentes-poemas/figuras-retoricas.json)'},
  {q:'«Esta mochila pesa una tonelada». La palabra que exagera el peso es ___.',a:'tonelada',acc:['tonelada','una tonelada'],k:'cp-tonelada',fuente:'Guía (Aprende): «Tu mochila pesa una tonelada» · Actividad Identifica 4',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio de una conversación cotidiana · la definición de hipérbole es redacción nuestra'},
  {q:'«La noche tiende su manto de estrellas». La cosa a la que se le da una acción de persona es la ___.',a:'noche',acc:['noche','la noche'],k:'cp-noche-manto',fuente:'Guía (Aprende): Personificación',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · ejemplo propio · la definición de personificación es redacción nuestra'},
  {q:'«Cuando quiero llorar, no lloro... / y a veces lloro sin querer...» (Rubén Darío, «Canción de otoño en primavera»). El verbo que el poeta afirma y niega en esos versos es ___.',a:'llorar',acc:['llorar','lloro'],k:'cp-dario-llorar',fuente:'Guía (Aprende): Antítesis · Actividad «¿Qué figura es?» 8',grado:'10.º y 11.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · Español de 11.º: «Elementos de fondo y forma sobre poesía» (BCH, p. 111) y «Sensibilidad en la interpretación de poemas» (BTP, p. 98) · versos de Rubén Darío, «Canción de otoño en primavera» (Cantos de vida y esperanza), cotejados en es.wikisource.org (_dev/fuentes-poemas/figuras-retoricas.json)'}
];
const evalPRBankNuevo=[
  {term:'Figura retórica',def:'Manera de decir que se aparta de la más directa para dar fuerza o belleza',k:'pr-figura-retorica',fuente:'Guía (Aprende): ¿Qué es una figura retórica?',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición es redacción nuestra, pendiente de cotejar con el DLE'},
  {term:'Sentido literal',def:'Lo que las palabras dicen al pie de la letra',k:'pr-sentido-literal',fuente:'Guía (Aprende): ¿Qué es una figura retórica? · Actividad Clasifica: Al pie de la letra',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición es redacción nuestra'},
  {term:'Sentido figurado',def:'Lo que las palabras dan a entender más allá de lo que dicen',k:'pr-sentido-figurado',fuente:'Guía (Aprende): ¿Qué es una figura retórica? · Actividad Clasifica: Da a entender algo más',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · la definición es redacción nuestra'},
  {term:'Declamar',def:'Decir un poema en voz alta, con entonación y sentimiento',k:'pr-declamar',fuente:'Guía (Aprende): Un poema, muchas figuras',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: actitudinal «Participación en eventos discursivos (oratoria, declamación)» (BCH y BTP, p. 15) · la definición es redacción nuestra, pendiente de cotejar con el DLE'},
  {term:'«Toc, toc»',def:'Golpes en una puerta',k:'pr-toc-toc',fuente:'Guía (Aprende): Onomatopeya',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · onomatopeya de uso común; no se afirma cómo la define el DLE (pendiente de cotejar)'},
  {term:'«Achís»',def:'Un estornudo',k:'pr-achis',fuente:'Guía (Aprende): Onomatopeya',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · onomatopeya de uso común; no se afirma cómo la define el DLE (pendiente de cotejar)'},
  {term:'«Din, don»',def:'Una campana que suena',k:'pr-din-don',fuente:'Guía (Aprende): Onomatopeya',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · onomatopeya de uso común; no se afirma cómo la define el DLE (pendiente de cotejar)'},
  {term:'«Tiene un corazón de piedra»',def:'No se conmueve con nada',k:'pr-corazon-piedra',fuente:'Guía (Aprende): ¿Qué es una figura retórica? · Actividad Clasifica: Da a entender algo más',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · expresión de uso común en la conversación cotidiana'},
  {term:'«Me muero de sueño»',def:'Necesito dormir ya',k:'pr-muero-sueno',fuente:'Guía (Aprende): Hipérbole',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · expresión de uso común en la conversación cotidiana'},
  {term:'«Anda en las nubes»',def:'Está distraído',k:'pr-anda-nubes',fuente:'Guía (Aprende): ¿Qué es una figura retórica? · Actividad Clasifica: Da a entender algo más',grado:'10.º',curriculo:'CNB de Media, Español de 10.º: CE1.6 (BCH en Ciencias y Humanidades, p. 11; BTP en Administración de Empresas, p. 12) y actitudinal «Valoración del significado de las figuras retóricas en diversos textos» (p. 15) · expresión de uso común en la conversación cotidiana'}
];

// ===================== PRUEBA DE PENSAMIENTO CRÍTICO =====================
// Los casos son malentendidos de verdad: una ironía escrita, sin tono de
// voz que la delate, que alguien lee al pie de la letra. Todas las
// situaciones son inventadas. La pauta del caso es la misma para los dos
// casos del banco: por eso tienen la misma forma (un mensaje escrito, un
// lector que lo toma al pie de la letra y un tropiezo).
const critTextos={
  caso:'Caso de análisis: un mensaje que se leyó al pie de la letra',
  decision:'Toma de decisiones: ¿con figura o sin figura?',
  decisionPregunta:'¿Cuál de los dos textos pondrías tú? Di qué figura retórica usa el segundo, qué gana el mensaje con ella y qué arriesga, pensando en quién lo va a leer.',
  decisionPreguntaHoja:'¿Cuál pondrías tú? Di qué figura usa el segundo, qué gana con ella y qué arriesga.',
  comparacionPregunta:'1. ¿Cuál de los dos textos usa figuras retóricas y cuáles son? 2. ¿Para qué sirve cada texto? 3. ¿En qué palabras se nota la diferencia?'
};
const critCaseBank=[
  {k:'ca-chat-tarea',txt:'En el chat del curso, Allan escribe: «Qué alegría, otra tarea para el fin de semana. Me encanta». Dunia, que es nueva y no lo conoce, le contesta: «¡Qué bueno que te guste! Yo te paso dos más para que practiques». Allan se molesta, le responde mal y dejan de hablarse esa tarde.'},
  {k:'ca-cartel-patio',txt:'El comité de aseo pega en el pasillo un cartel que dice: «Felicidades a los que dejan el patio tan bonito». Lo acompañaba una foto del patio lleno de basura, pero la foto se despegó. Los alumnos de primer ingreso leen el cartel, creen que los están felicitando y siguen dejando la basura en el suelo.'},
];
const critCaseQuestions=[
  '1. ¿Qué figura retórica usó quien escribió el mensaje y qué quería decir en realidad?',
  '2. ¿Por qué quien lo leyó entendió otra cosa?',
  '3. ¿Qué pasó por ese malentendido?',
  '4. Escribe el mensaje otra vez, de modo que se entienda lo que de verdad quería decir.',
];
const critCaseGuides=[
  'Usó la ironía: escribió lo contrario de lo que pensaba.',
  'A la ironía la delatan el tono de voz y la situación. Por escrito, o cuando falta lo que la acompañaba, eso se pierde y el mensaje se lee al pie de la letra.',
  'El mensaje no logró lo que buscaba y, además, causó un problema nuevo.',
  'Respuesta abierta: basta decirlo de forma directa, o dejar una señal clara de que no se habla en serio.',
];
const critErrorBank=[
  {k:'er-simil-metafora',txt:'"La metáfora siempre lleva la palabra «como». Y el símil es una exageración muy grande, como cuando alguien dice que esperó mil años".',
   g1:'la que lleva una palabra de enlace, como «como» o «cual», es el símil; la metáfora no la lleva.',
   g2:'la exageración a propósito es la hipérbole, no el símil.'},
  {k:'er-anafora-epiteto',txt:'"La anáfora repite un sonido dentro de las palabras. Y un epíteto es cualquier adjetivo que sirve para insultar".',
   g1:'la anáfora repite palabras enteras al comienzo de los versos; repetir un sonido es aliteración.',
   g2:'el epíteto es un adjetivo que resalta una cualidad propia del sustantivo, como en «blanca nieve»; no es un insulto.'},
];
const critDecisionBank=[
  'Vas a escribir el cartel de la campaña de reciclaje de tu centro educativo. Tienes dos borradores: «Por favor, deposite la basura en su lugar» y «El planeta no es un basurero: no lo trates como si lo fuera».',
  'Tu tía vende baleadas y te pide un rótulo para su puesto. Dudas entre «Se venden baleadas» y «Baleadas que hacen llorar de alegría hasta al más serio».',
];
const critDecisionGuide='No hay una sola respuesta correcta. Se valora que el alumno reconozca la figura del segundo texto (una imagen que llama al planeta con otro nombre, o una exageración), que diga qué gana el mensaje con ella (llama la atención y se recuerda) y qué arriesga (que alguien lo tome al pie de la letra, o que no sea el tono que conviene), y que decida pensando en quién lo va a leer.';
const critCompareBank=[
  {k:'co-rio',a:'«El río se desbordó de madrugada y el agua entró en las casas de la orilla».',b:'«El río, cansado de su cama, salió de madrugada a caminar por las casas».',
   ga:'informa con las palabras en su sentido directo: no usa figuras.',
   gb:'usa la personificación: el río se cansa, tiene cama y camina, como una persona.',
   gr:'Los dos cuentan lo mismo. El primero sirve para avisar o para una noticia; el segundo, para un poema o un cuento. Se nota en «cansado», «cama» y «caminar».'},
  {k:'co-abuela',a:'«Mi abuela tiene ochenta años, el pelo blanco y muchas arrugas».',b:'«Mi abuela lleva ochenta inviernos en el pelo y un mapa de caminos en la cara».',
   ga:'describe con palabras directas, sin figuras.',
   gb:'usa metáforas: los inviernos son las canas y el mapa de caminos, las arrugas.',
   gr:'Los dos describen a la misma persona. El primero da los datos; el segundo hace ver y sentir. Se nota en «inviernos» y en «mapa de caminos».'},
];
const critCauseBank=[
  {k:'cau-lee-de-prisa',cause:'Un alumno lee ante el grado un poema lleno de sonidos repetidos, pero lo hace de prisa y entre dientes.',guide:'El juego de sonidos se pierde: quien escucha no llega a notarlo.'},
  {k:'cau-nina-asando',cause:'Una niña de cinco años oye a su papá decir «me estoy asando» y lo toma al pie de la letra.',guide:'Se asusta o no entiende, porque todavía no reconoce la exageración: él solo tenía mucho calor.'},
  {k:'cau-muchas-figuras',cause:'Una alumna mete tres o cuatro figuras distintas en cada verso de su poema.',guide:'El poema queda recargado y cuesta seguirlo: las figuras se estorban unas a otras.'},
  {k:'cau-desorden',cause:'Un poeta cambia tanto de lugar las palabras de una oración que ya no se sabe cuál es el sujeto.',guide:'El lector se pierde y tiene que releer varias veces para entender.'},
  {k:'cau-rotulo-pan',cause:'Una pulpería cambia su rótulo de «Se vende pan» por «Pan que abraza por las mañanas».',guide:'La gente se fija más en el rótulo y lo recuerda, porque la imagen sorprende.'},
];
const critEffectBank=[
  {k:'ef-acto-civico',effect:'El poema que Dariela dijo en el acto cívico emocionó a varias madres.',guide:'Escogió imágenes que tocan los sentimientos y lo dijo con buena entonación.'},
  {k:'ef-excursion',effect:'Toda la clase se rio cuando el profesor, viendo el aguacero, dijo: «Lindo día para una excursión».',guide:'Todos veían el aguacero: la situación dejaba claro que quería decir lo contrario.'},
  {k:'ef-de-memoria',effect:'Años después, Óscar aún se sabe de memoria un poema cuyas estrofas empiezan todas igual.',guide:'La repetición al comienzo da ritmo y ayuda a que el texto se grabe.'},
  {k:'ef-suena-viento',effect:'Al oír un verso, los alumnos dijeron que «sonaba a viento».',guide:'El poeta repitió a propósito sonidos suaves, como la s y la f.'},
  {k:'ef-escuela-sucia',effect:'Nadie levantó la mano cuando la directora dijo: «¿Quién quiere una escuela sucia?».',guide:'No era una pregunta para contestar: con ella afirmaba que todos la prefieren limpia.'},
  {k:'ef-verso-antiguo',effect:'Keyla entendió por fin un verso antiguo después de escribirlo de otra manera en su cuaderno.',guide:'Lo pasó al orden habitual: sujeto, verbo y complementos.'},
  {k:'ef-casa-abandonada',effect:'Un cuento de miedo logró que los lectores «oyeran» la casa abandonada.',guide:'El autor usó palabras que imitan ruidos, como «crac» y «ñiii».'},
];

// ===================== LABORATORIO =====================
// «El taller de versos». Tres paneles; el guion está en
// js/figuras-retoricas-propio.js.
//
// PANEL 1, caza la figura. El alumno elige un verso, marca las figuras
// que cree que tiene y comprueba. `figuras` trae SOLO las que este taller
// señala en ese verso, con las palabras donde se notan. De las demás el
// taller no dice «no hay»: dice que no la marcó, y manda a discutirla en
// clase. Un verso admite más de una lectura y aquí no hay un manual con
// qué zanjarla.
//
// `autor` y `obra` vacíos = ejemplo nuestro. Los que llevan autor están en
// `_dev/fuentes-poemas/figuras-retoricas.json` (o en js/data/himno.js).
//
// PANEL 2, arma tu verso. Con un tema y una figura, el taller ofrece
// piezas y el alumno arma el verso tocando. `moldes` dice cómo se arma
// cada figura: `enlace` va entre el tema y la pieza; `piezas`, por tema.
//
// PANEL 3, tu poema. Lo escribe el alumno. `revisor` son las marcas que
// una máquina alcanza a ver (una palabra de enlace, una onomatopeya de la
// lista); `lista`, lo que revisa él mismo.
const tallerVersos={
  figuras:[
    {id:'simil',nombre:'Símil',breve:'relaciona con «como»'},
    {id:'metafora',nombre:'Metáfora',breve:'una cosa es otra'},
    {id:'personificacion',nombre:'Personificación',breve:'actúa como persona'},
    {id:'hiperbole',nombre:'Hipérbole',breve:'exagera'},
    {id:'antitesis',nombre:'Antítesis',breve:'ideas opuestas'},
    {id:'ironia',nombre:'Ironía',breve:'dice lo contrario'},
    {id:'pregunta',nombre:'Pregunta retórica',breve:'no espera respuesta'},
    {id:'anafora',nombre:'Anáfora',breve:'repite al comienzo'},
    {id:'hiperbaton',nombre:'Hipérbaton',breve:'cambia el orden'},
    {id:'epiteto',nombre:'Epíteto',breve:'adjetivo que resalta'},
    {id:'aliteracion',nombre:'Aliteración',breve:'repite un sonido'},
    {id:'onomatopeya',nombre:'Onomatopeya',breve:'imita un sonido'}
  ],
  versos:[
    {id:'sonatina-1',corto:'La princesa está triste',lineas:['La princesa está triste... ¿qué tendrá la princesa?','Los suspiros se escapan de su boca de fresa,','que ha perdido la risa, que ha perdido el color.'],autor:'Rubén Darío',obra:'«Sonatina»',
     figuras:{metafora:'«boca de fresa»: llama a la boca con el nombre de una fruta roja y delicada.',anafora:'«que ha perdido la risa, que ha perdido el color»: repite «que ha perdido» al comienzo de cada mitad del verso.',aliteracion:'«Los suspiros se escapan de su boca de fresa»: la s, repetida, suena como un suspiro.'}},
    {id:'sonatina-2',corto:'Se desmaya una flor',lineas:['La princesa está pálida en su silla de oro,','está mudo el teclado de su clave sonoro;','y en un vaso olvidada se desmaya una flor.'],autor:'Rubén Darío',obra:'«Sonatina»',
     figuras:{personificacion:'«se desmaya una flor» y «está mudo el teclado»: la flor y el teclado hacen lo que hace una persona.',hiperbaton:'«y en un vaso olvidada se desmaya una flor»: en el orden habitual sería «y una flor olvidada se desmaya en un vaso».'}},
    {id:'rima53-1',corto:'Volverán las oscuras golondrinas',lineas:['Volverán las oscuras golondrinas','en tu balcón sus nidos a colgar,','y, otra vez, con el ala a sus cristales','jugando llamarán.'],autor:'Gustavo Adolfo Bécquer',obra:'Rima LIII',
     figuras:{hiperbaton:'En el orden habitual: «Las oscuras golondrinas volverán a colgar sus nidos en tu balcón».',epiteto:'«oscuras golondrinas»: el adjetivo va delante y resalta un color que esas aves ya tienen.',personificacion:'«jugando llamarán»: las golondrinas juegan y llaman a la ventana, como quien visita.'}},
    {id:'rima53-2',corto:'Como lágrimas del día',lineas:['pero aquellas, cuajadas de rocío,','cuyas gotas mirábamos temblar','y caer, como lágrimas del día...','esas... ¡no volverán!'],autor:'Gustavo Adolfo Bécquer',obra:'Rima LIII',
     figuras:{simil:'«como lágrimas del día»: relaciona las gotas de rocío con lágrimas, y lleva «como».',personificacion:'«lágrimas del día»: el día llora, como una persona.',antitesis:'«¡no volverán!» se opone al «Volverán» con que abre el poema: unas cosas regresan y otras no.'}},
    {id:'himno-india',corto:'India virgen y hermosa dormías',lineas:['India virgen y hermosa dormías','de tus mares al canto sonoro,'],autor:'Himno Nacional de Honduras',obra:'letra de Augusto C. Coello',
     figuras:{hiperbaton:'«de tus mares al canto sonoro»: en el orden habitual, «al canto sonoro de tus mares».',personificacion:'La tierra hondureña «dormía», y los mares cantan: hacen lo que hace una persona.',metafora:'Llama «India virgen» a la tierra hondureña de antes de la llegada de los europeos.'}},
    {id:'sonatina-alba',corto:'Más brillante que el alba',lineas:['... más brillante que el alba, más hermoso que Abril!'],autor:'Rubén Darío',obra:'«Sonatina»',
     figuras:{hiperbole:'Nadie brilla más que el amanecer: el poeta exagera a propósito para pintar al príncipe soñado.',anafora:'Repite «más» al comienzo de cada mitad del verso.'}},
    {id:'marcha-clarines',corto:'Los claros clarines',lineas:['¡Ya viene el cortejo!','¡Ya viene el cortejo! Ya se oyen los claros clarines.'],autor:'Rubén Darío',obra:'«Marcha triunfal»',
     figuras:{anafora:'«Ya viene... Ya viene... Ya se oyen...»: repite «ya» al comienzo de cada frase.',aliteracion:'«claros clarines»: repite el sonido «cla», que suena a trompeta.',epiteto:'«claros clarines»: el adjetivo va delante y resalta el sonido limpio que ese instrumento ya tiene.'}},
    {id:'becquer-poesia',corto:'¿Qué es poesía?',lineas:['¿Qué es poesía? ¿Y tú me lo preguntas?','Poesía... eres tú.'],autor:'Gustavo Adolfo Bécquer',obra:'Rima XXI',
     figuras:{pregunta:'«¿Y tú me lo preguntas?» no espera respuesta: da a entender que ella debería saberlo mejor que nadie.',metafora:'«Poesía... eres tú»: llama «poesía» a la persona amada, sin palabra de enlace.'}},
    {id:'egloga-por-ti',corto:'Por ti la verde hierba',lineas:['Por ti el silencio de la selva umbrosa,','por ti la esquividad y apartamiento','del solitario monte me agradaba;','por ti la verde hierba, el fresco viento,'],autor:'Garcilaso de la Vega',obra:'Égloga I',
     figuras:{anafora:'Tres versos empiezan con «por ti»: todo lo que al pastor le gustaba, le gustaba por ella.',epiteto:'«verde hierba», «fresco viento», «solitario monte»: adjetivos que resaltan lo que la hierba, el viento y el monte ya tienen.',hiperbaton:'«del solitario monte me agradaba»: el verbo queda al final. En el orden habitual, «me agradaba el silencio de la selva».'}},
    {id:'molina-luna',corto:'La vieja luna',lineas:['Péscame una sirena, pescador sin fortuna,','que yaces pensativo del mar junto a la orilla.','Propicio es el momento, porque la vieja luna','como un mágico espejo entre las olas brilla.'],autor:'Juan Ramón Molina',obra:'«Pesca de sirenas»',
     figuras:{simil:'«la vieja luna / como un mágico espejo»: relaciona la luna con un espejo, y lleva «como».',hiperbaton:'«del mar junto a la orilla»: en el orden habitual, «junto a la orilla del mar». Y «entre las olas brilla»: el verbo va al final.'}},
    {id:'propio-reloj',corto:'Tictac, me regaña el reloj',lineas:['¡Tictac, tictac!, me regaña el reloj:','ya es tarde otra vez.'],autor:'',obra:'',
     figuras:{onomatopeya:'«Tictac» imita el sonido del reloj.',personificacion:'«me regaña el reloj»: el reloj regaña, como una persona.'}},
    {id:'propio-ruido',corto:'Tanto ruido, tanto silencio',lineas:['Tanto ruido en la calle','y tanto silencio en mi casa.'],autor:'',obra:'',
     figuras:{antitesis:'«ruido» y «silencio», «calle» y «casa»: junta ideas opuestas.'}},
    {id:'propio-sombrilla',corto:'¡Qué gran idea!',lineas:['¡Qué gran idea salir sin sombrilla','justo el día del aguacero!'],autor:'',obra:'',
     figuras:{ironia:'Dice «gran idea» y da a entender lo contrario: fue una mala idea. La situación (el aguacero) lo delata.'}},
    {id:'propio-rio',corto:'Ruge ronco el río',lineas:['Ruge ronco el río entre las rocas.'],autor:'',obra:'',
     figuras:{aliteracion:'Repite el sonido de la r, que suena como el agua golpeando las piedras.'}}
  ],
  noMarcada:'En este taller no la marcamos en estos versos. Si tú la ves, anota en qué palabras y discútelo en clase: un verso admite más de una lectura.',
  temas:[
    {id:'rio',txt:'El río'},
    {id:'abuela',txt:'Mi abuela'},
    {id:'lluvia',txt:'La lluvia'},
    {id:'noche',txt:'La noche'},
    {id:'mercado',txt:'El mercado'}
  ],
  moldes:[
    {figura:'simil',pide:'Elige con qué lo relacionas. El taller pone la palabra de enlace.',enlace:' es como ',
     piezas:{rio:['un espejo que camina','una canción larga'],abuela:['un roble','un fogón encendido'],lluvia:['un tambor lejano','una cortina de vidrio'],noche:['un pozo sin fondo','una cobija inmensa'],mercado:['un hormiguero','una fiesta de colores']},
     explica:'Lleva la palabra de enlace «como»: es un símil.'},
    {figura:'metafora',pide:'Elige qué nombre nuevo le das. Aquí no hay palabra de enlace.',enlace:' es ',
     piezas:{rio:['un espejo que camina','una canción larga'],abuela:['un roble','un fogón encendido'],lluvia:['un tambor lejano','una cortina de vidrio'],noche:['un pozo sin fondo','una cobija inmensa'],mercado:['un hormiguero','una fiesta de colores']},
     explica:'Ya no dice «como»: una cosa ES la otra. Es una metáfora.'},
    {figura:'personificacion',pide:'Elige qué hace, como si fuera una persona.',enlace:' ',
     piezas:{rio:['le cuenta chismes a las piedras','se despierta de mal humor'],abuela:['conversa con sus plantas','regaña al fogón'],lluvia:['toca la puerta sin permiso','llora sobre el techo'],noche:['guarda los secretos del barrio','camina de puntillas'],mercado:['bosteza de madrugada','grita sus precios']},
     explica:'Hace algo propio de una persona sin serlo: es una personificación.',
     salvo:{abuela:'Tu abuela ya es una persona: que converse o regañe no es personificación. Elige otro tema y verás aparecer la figura.'}},
    {figura:'hiperbole',pide:'Elige una exageración.',enlace:' ',
     piezas:{rio:['se lleva el mundo entero cuando crece','suena hasta en la luna'],abuela:['cocina para mil nietos','tiene mil años de paciencia'],lluvia:['cayó durante un siglo','vació el cielo entero'],noche:['duró mil años','no se acaba nunca'],mercado:['tiene todas las frutas del mundo','no cabe ni un alfiler']},
     explica:'Exagera a propósito, y nadie lo toma al pie de la letra: es una hipérbole.'},
    {figura:'antitesis',pide:'Elige un par de opuestos.',enlace:' ',
     piezas:{rio:['da la vida y la quita','es manso de día y bravo de noche'],abuela:['calla con la boca y habla con los ojos','es pequeña de cuerpo y grande de corazón'],lluvia:['alegra la milpa y entristece la fiesta','llega de pronto y se va despacio'],noche:['esconde las casas y enseña las estrellas','es larga para el enfermo y corta para el que sueña'],mercado:['abre con frío y cierra con calor','llena la canasta y vacía la bolsa']},
     explica:'Junta dos ideas opuestas: es una antítesis.'},
    {figura:'anafora',pide:'Elige cómo sigue. El taller repite el comienzo en el segundo verso.',enlace:' ',
     piezas:{rio:['baja cantando','baja y no vuelve'],abuela:['madruga','no descansa'],lluvia:['llega sin avisar','moja el camino'],noche:['llega despacio','lo cubre todo'],mercado:['despierta temprano','huele a fruta']},
     segunda:{rio:'trae noticias del cerro',abuela:'enciende el fogón',lluvia:'se queda a dormir',noche:'enciende las estrellas',mercado:'no se calla nunca'},
     explica:'Los dos versos empiezan con las mismas palabras: es una anáfora.'}
  ],
  revisor:{
    enlaces:['como','cual','igual que','parece','parecen'],
    onomatopeyas:['tictac','tic tac','quiquiriquí','guau','miau','zas','pum','toc','achís','din','crac','glu','ñiii','muu','pío'],
    minimo:4
  },
  lista:[
    'Usé al menos tres figuras distintas.',
    'Subrayé cada figura y le puse su nombre.',
    'Hablo de algo que conozco de verdad.',
    'Lo leí en voz alta y corregí lo que no sonaba bien.',
    'Se lo leí a alguien y le pregunté qué entendió.'
  ]
};
