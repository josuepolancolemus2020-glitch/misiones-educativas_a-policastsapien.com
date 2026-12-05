/* ============================================================
   M.E.T.A.S · Misión Publicidad y propaganda · CONTENIDO
   ------------------------------------------------------------
   Aquí solo hay datos: lo que la misión dice, pregunta y guarda. Ni
   una función. Quien pinta las pantallas, lleva el XP y arma el examen
   es el motor compartido (js/motor-mision.js).

   Para corregir un dato de esta misión se toca ESTE archivo y nada más.

   ► PARA QUIÉN ES. Español de Educación Media (11.º, BCH y BTP). Cada
     pregunta del examen dice su `grado` y, en `curriculo`, el apartado
     del programa de donde sale, con la página impresa y la hoja del
     PDF. ⚠️ Eso es para el docente: ni la pantalla del alumno ni la
     ficha dicen grado, nivel ni modalidad (regla de Josué del 2 de
     diciembre de 2026). Lo curricular se lee solo en la pestaña
     Recursos, en las tarjetas cuyo id empieza por «docente-». Lo vigila
     `_dev/verifica-sin-marcas-de-grado-espanol-iii.js`.

   ► DE DÓNDE SALE CADA COSA (todo está en `_dev/dcnb-pdf/` y se miró
     en la imagen de la página, no solo en el texto extraído):
     · BCH = `cnb-media-bch-ciencias-y-humanidades.pdf`. Es la «Versión
       Preliminar 2025»: lo dice el pie de cada página. En este PDF la
       hoja es la página impresa más 101. Español de 11.º:
         pág. 8 impresa, hoja 109: «CE1.3. Elabora y realiza
           entrevistas, debates, propagandas publicitarias, con
           personas de su comunidad, compañeros y docentes».
         pág. 9 impresa, hoja 110: conceptual de la Unidad I, «Los
           estereotipos discriminatorios de tipo étnico, género o
           religioso».
         pág. 10 impresa, hoja 111: procedimentales de la Unidad I,
           «Causas más comunes de discriminación (étnica y Grupal)» y
           «Publicidad y propaganda»; de la Unidad IV, «Procesos de la
           comunicación persuasiva», «Propaganda política y su
           influencia en la sociedad» y «Elementos que se conjugan al
           realizar una imagen (color, sonido, mensaje)»;
           actitudinales, «Tolerancia y respeto por la opinión ajena»,
           «Cortesía» y «Análisis y comprensión de la información».
         pág. 11 impresa, hoja 112: actitudinal «Empatía»; contenidos
           a distancia, «El texto persuasivo» y «La prensa».
     · BTP Administración = `cnb-media-btp-administracion-empresas-2025.pdf`
       (aquí la página impresa y la hoja son el mismo número). Español
       de 11.º: pág. 95, «CE3.2 Interpreta textos persuasivos y la
       influencia positiva y negativa que estos proporcionan a la
       sociedad, elaborando y presentando ejemplos de publicidad para
       empresas creadas por el alumno» y «CE3.3 Emite juicios críticos
       sobre los mensajes que percibe a través de los distintos medios
       de comunicación social (prensa, radio, televisión, entre
       otros)»; pág. 96, «El texto persuasivo»; pág. 97, «Publicidad y
       Propaganda», «Proceso de la comunicación persuasiva.»,
       «Propaganda política y su influencia en la sociedad» y
       «Valoración del lenguaje en la producción de textos
       publicitarios».
     · BTP Sistematización = `cnb-media-btp-sistematizacion-informatica-12-2025.pdf`
       (sus páginas no llevan número impreso: se cita solo la hoja).
       El mismo programa: CE3.2 y CE3.3 en la hoja 97; «El texto
       persuasivo» y «Publicidad y Propaganda» en la hoja 98; «Proceso
       de la comunicación persuasiva.» y «Propaganda política y su
       influencia en la sociedad» en la hoja 99.
     · DCNEB de III Ciclo = `dcneb-basica-iii-ciclo.pdf`. Solo de apoyo,
       para las características del anuncio, y dicho con palabras
       nuestras: Comunicación de 7.º, pág. 98 impresa, hoja 94
       («estereotipo de género, sexismo y racismo»); de 8.º, pág. 134
       impresa, hoja 130 («originalidad, brevedad, expresividad,
       innovación y el eslogan», los recursos de la publicidad gráfica
       y auditiva, y la publicidad «comercial o institucional»); de
       9.º, pág. 173 impresa, hoja 169 («La publicidad en la radio,
       periódico, internet, el cine y la TV.»).
     · TODOS los anuncios, lemas, marcas, partidos, personas y casos
       son inventados para esta misión. La guía y la ficha lo dicen
       («Ejemplo nuestro»); en el examen lo dice el `curriculo` de la
       pregunta. No hay ninguna marca, persona, partido ni centro
       real, ni ninguna cifra.

   ► REDACCIÓN NUESTRA (no hay fuente en `_dev/`; se escribió clara y
     no es cita de nadie). PENDIENTE DE COTEJAR con el libro de texto
     oficial de Español de Media o con un manual, cuando haya uno:
     · LA RAYA entre publicidad y propaganda. Aquí: la publicidad
       busca que compres un producto o pagues un servicio; la
       propaganda busca que apoyes una idea, una causa o a un grupo
       (política, social o religiosa). El programa nombra las dos y no
       define ninguna. No se consultó el Diccionario de la lengua
       española. Unos libros llaman «publicidad institucional» o
       «campaña social» al mensaje de una institución que no vende: el
       examen usa casos que no dejan duda y la guía avisa de esa zona
       gris.
     · Las definiciones de eslogan, emisor, destinatario, intención,
       persuadir, texto persuasivo, estereotipo, discriminación,
       racismo, sexismo, tolerancia, empatía, afiche, cuña, guion,
       boceto, valla, logotipo y firma.
     · Las tres preguntas de la lectura crítica («¿quién lo paga?»,
       «¿qué quiere de mí?», «¿qué no dice?») y los cuatro pasos de la
       campaña (idea, boceto, prueba, mejora).

   ► AÑADIDO (no está en el programa; se anuncia en el PR y en la
     tarjeta de referencia de la pestaña Recursos):
     · Las cuatro apelaciones: a la razón, a la emoción, a la
       pertenencia y a la urgencia. El nombre es nuestro.
     · Las redes sociales y los influenciadores.
     · La Inteligencia Artificial en los anuncios (la falsificación
       profunda y la publicidad disfrazada de noticia). La definición
       no se repite aquí: es la de `js/data/ia-conceptos.js`. No hay
       cifras ni casos reales.

   ► LO QUE SE DEJÓ FUERA:
     · La entrevista, el debate, la mesa redonda y el panel, que el
       CE1.3 nombra junto a la propaganda: son la misión de técnicas
       grupales.
     · El género periodístico (la noticia, el reportaje, el
       editorial): aquí la prensa es solo un medio donde hay anuncios.
     · Las leyes de publicidad y de protección al consumidor de
       Honduras: no están en `_dev/leyes/`.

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
  titulo:'Publicidad y propaganda',
  emoji:'📣',
  materia:'Español',
  confeti:['#b5179e','#e056c1','#d97706','#f59e0b','#fde68a'],
  impresion:{acento:'#c49000',fondo:'#fef9e7'},
  rutaEtiqueta:'Secuencia',
  widgetIdentifica:{paso:'Parte',fin:'🎉 ¡Todos los recursos reconocidos!'},
  tareaIdentifica:['Copia cada mensaje en tu cuaderno. Escribe al lado si es publicidad o propaganda y por qué.','<strong>Ejemplo:</strong> «Tenis Zancada: corre más, paga menos.» → <span style="color:var(--jade);font-weight:700;">Publicidad: quiere que compres</span>'],
  tareaClasifica:{instruccion:'Copia la siguiente tabla en tu cuaderno y complétala con cada mensaje. Todos son inventados.',columnas:['Mensaje','¿Qué es?','¿Quién lo emite?','¿A quién le habla?','¿Qué quiere lograr?']},
  diploma:['¡Sigue practicando: cada anuncio que veas es un ejercicio!','¡Muy buen trabajo!','¡Ya distingues la publicidad de la propaganda!','¡Sabes preguntarle a un mensaje qué quiere de ti!','¡Ya puedes leer cualquier anuncio con lupa y crear una campaña honrada!']
};

// ===================== IDENTIDAD Y GUARDADO =====================
const SAVE_KEY='publicidad_propaganda_v1';
const MXP=200;
const TOTAL_SECTIONS=13;

// ===================== LOGROS =====================
const ACHIEVEMENTS={
  primer_quiz:{icon:'📣',label:'Primer quiz de los mensajes superado'},
  flash_master:{icon:'🃏',label:'Todas las tarjetas de la misión exploradas'},
  clasif_pro:{icon:'🗂️',label:'Clasificador de mensajes y de recursos'},
  id_master:{icon:'🔍',label:'Buen ojo para las partes de un anuncio'},
  reto_hero:{icon:'🏆',label:'Héroe del reto de los mensajes'},
  nivel3:{icon:'🧩',label:'¡Reconoce los recursos! Nivel 3'},
  nivel5:{icon:'🔎',label:'¡Lee con lupa! Nivel 6'},
  widgets_master:{icon:'🧩',label:'Widgets de los mensajes dominados'}
};

// ===================== NIVELES =====================
const lvls=[{t:0,n:'Espectador 🌱'},{t:25,n:'Curioso 👀'},{t:55,n:'Reconoce los recursos 🧩'},{t:90,n:'Sabe quién habla 🎯'},{t:130,n:'Detecta estereotipos 🚫'},{t:165,n:'Lee con lupa 🔎'},{t:190,n:'Crea con honradez 🏆'}];

// ===================== TARJETAS =====================
// Todos los ejemplos son nuestros, escritos para esta misión: ninguna
// marca, partido, persona ni lugar de los que se nombran existe.
const fcData=[
  {w:'Publicidad',a:'🛒 Mensaje que busca que <strong>compres un producto o pagues un servicio</strong>. Lo paga quien vende.'},
  {w:'Propaganda',a:'📢 Mensaje que busca que <strong>apoyes una idea, una causa o a un grupo</strong>. No vende un producto.'},
  {w:'Persuadir',a:'🧲 <strong>Convencer</strong> a alguien de pensar o de hacer algo.'},
  {w:'Anuncio',a:'📣 Mensaje breve que da a conocer un producto, un servicio o una idea para convencer.'},
  {w:'Eslogan',a:'💬 <strong>Frase corta y pegajosa</strong> que resume lo que se quiere decir. Ejemplo nuestro: «Cada gota cuenta».'},
  {w:'Recursos de un anuncio',a:'🎨 Con lo que se arma: <strong>eslogan, imagen, color, sonido y mensaje</strong>.'},
  {w:'Emisor',a:'🗣️ Quien <strong>manda el mensaje</strong> y quiere convencer: una empresa, un partido, una institución, una persona.'},
  {w:'Público o destinatario',a:'👥 Las personas <strong>a quienes va dirigido</strong> el mensaje.'},
  {w:'Intención',a:'🎯 Lo que el emisor <strong>quiere lograr</strong>: que compres, que apoyes, que cambies una costumbre.'},
  {w:'Texto persuasivo',a:'📝 Escrito hecho para <strong>convencer</strong> a quien lo lee: trae una idea, razones y un llamado a hacer algo.'},
  {w:'Propaganda política',a:'🗳️ La que busca <strong>apoyo o votos</strong> para un partido, una persona o un gobierno.'},
  {w:'Estereotipo',a:'🚫 <strong>Idea fija y simplificada</strong> sobre todo un grupo de personas. Ejemplo nuestro: «cocinar es cosa de mujeres».'},
  {w:'Lectura crítica',a:'🔎 Leer preguntando: <strong>¿quién lo paga?, ¿qué quiere de mí?, ¿qué no dice?</strong>'},
  {w:'Campaña',a:'📅 Conjunto de mensajes que se organizan para lograr <strong>una misma meta</strong>.'}
];

// ===================== QUIZ =====================
const qzData=[
  {q:'Un rótulo dice: «Tenis Zancada: corre más, paga menos». Eso es…',o:['a) propaganda','b) publicidad','c) una noticia','d) un aviso que solo informa'],c:1},
  {q:'¿Qué tienen en común la publicidad y la propaganda?',o:['a) Las dos venden productos','b) Las dos piden votos','c) Las dos quieren convencer','d) Las dos son noticias'],c:2},
  {q:'«Cada gota cuenta» es la frase corta y pegajosa de una campaña. Esa frase es su…',o:['a) eslogan','b) imagen','c) emisor','d) boceto'],c:0},
  {q:'Una junta de agua le pide a los vecinos que cierren la llave. ¿Quién es el emisor?',o:['a) Los vecinos','b) La llave','c) El agua','d) La junta de agua'],c:3},
  {q:'Un cartel pide apoyar a una candidata inventada en las elecciones del municipio. Eso es…',o:['a) publicidad comercial','b) propaganda política','c) una receta','d) un texto que solo informa'],c:1},
  {q:'Un anuncio dice que «las máquinas son cosa de hombres». ¿Qué trae ese anuncio?',o:['a) Un eslogan respetuoso','b) Una noticia','c) Un estereotipo de género','d) Un dato comprobado'],c:2},
  {q:'¿Qué recurso NO puede usar un anuncio de radio?',o:['a) El color','b) La música','c) La voz','d) Los efectos de sonido'],c:0},
  {q:'¿Cuál de estas preguntas es de lectura crítica?',o:['a) «¿Cuántas letras tiene?»','b) «¿Es bonito?»','c) «¿Lo vi ayer?»','d) «¿Qué no dice este mensaje?»'],c:3},
  {q:'Tu equipo ya tiene el boceto de su afiche. ¿Qué paso sigue?',o:['a) Tirarlo y empezar otro tema','b) Probarlo con compañeros y oír qué entendieron','c) Copiar un anuncio famoso','d) Entregarlo sin revisarlo'],c:1}
];

// ===================== CLASIFICA =====================
const classGroups=[
  {label:['Publicidad','Propaganda'],headA:'🛒 Publicidad (quiere que compres)',headB:'📢 Propaganda (quiere que apoyes)',colA:'pub',colB:'pro',words:[{w:'«Jugo Tamarindín, el sabor de tu recreo.»',t:'pub'},{w:'«Este domingo, apoya al Movimiento Aurora.»',t:'pro'},{w:'«Champú Brillasol: tu cabello, tu luz.»',t:'pub'},{w:'«Únete a la marcha por el río limpio.»',t:'pro'},{w:'«Tenis Zancada: corre más, paga menos.»',t:'pub'},{w:'«Con el Partido Colmena, Valle Sereno avanza.»',t:'pro'},{w:'«Pan de casa, horneado cada mañana. ¡Pídelo!»',t:'pub'},{w:'«Defendamos el bosque: firma la petición.»',t:'pro'},{w:'«Dos recargas por el precio de una.»',t:'pub'},{w:'«Súmate a la causa: ningún niño sin escuela.»',t:'pro'}]},
  {label:['Se ve','Se oye'],headA:'👁️ Recurso gráfico (se ve)',headB:'👂 Recurso auditivo (se oye)',colA:'ver',colB:'oir',words:[{w:'El color del fondo',t:'ver'},{w:'Una canción pegajosa',t:'oir'},{w:'Una fotografía',t:'ver'},{w:'La voz alegre de quien locuta',t:'oir'},{w:'El tamaño de las letras',t:'ver'},{w:'El ruido de una botella que se abre',t:'oir'},{w:'El dibujo de una mascota',t:'ver'},{w:'Un silencio antes de la frase final',t:'oir'},{w:'El espacio en blanco alrededor del título',t:'ver'},{w:'El canto de un gallo',t:'oir'}]},
  {label:['Respeta','Discrimina'],headA:'✓ Respeta a todas las personas',headB:'✗ Repite un estereotipo o discrimina',colA:'res',colB:'dis',words:[{w:'«El detergente que toda casa necesita.»',t:'res'},{w:'«El detergente que toda ama de casa necesita.»',t:'dis'},{w:'«Herramientas para quien quiere construir.»',t:'res'},{w:'«Herramientas solo para hombres de verdad.»',t:'dis'},{w:'Mostrar a un pueblo indígena con respeto',t:'res'},{w:'Imitar en burla el habla de un pueblo indígena',t:'dis'},{w:'«Abierto para todas las familias.»',t:'res'},{w:'«Aquí no atendemos a los de esa religión.»',t:'dis'},{w:'«Juguetes para quien quiera jugar.»',t:'res'},{w:'«Muñecas para ellas, carros para ellos.»',t:'dis'}]},
  {label:['Ética','No ética'],headA:'✓ Campaña ética',headB:'✗ Campaña que no es ética',colA:'eti',colB:'noe',words:[{w:'Decir solo lo que es cierto',t:'eti'},{w:'Prometer lo que el producto no cumple',t:'noe'},{w:'Respetar a todas las personas',t:'eti'},{w:'Burlarse de un grupo para hacer reír',t:'noe'},{w:'Decir quién firma el mensaje',t:'eti'},{w:'Esconder quién paga el anuncio',t:'noe'},{w:'Crear un eslogan propio',t:'eti'},{w:'Copiar la frase de otra campaña',t:'noe'},{w:'Avisar si una imagen se hizo con IA',t:'eti'},{w:'Inventar un dato para asustar',t:'noe'}]}
];

// ===================== IDENTIFICA =====================
const idData=[
  {s:['Compra','hoy','tus','tenis','Zancada.'],c:0,busca:'la palabra que pide hacer algo'},
  {s:['Este','domingo,','apoya','al','Movimiento','Aurora.'],c:5,busca:'el nombre de quien pide el apoyo'},
  {s:['¡Solo','por','hoy,','dos','por','uno!'],c:2,busca:'la palabra que mete prisa'},
  {s:['El','afiche','usa','un','fondo','amarillo','brillante.'],c:5,busca:'el color'},
  {s:['La','cuña','empieza','con','una','marimba','alegre.'],c:5,busca:'el instrumento que pone el sonido'},
  {s:['Todos','en','tu','barrio','ya','lo','usan.'],c:0,busca:'la palabra que dice que nadie se queda fuera'},
  {s:['Este','video','lo','pagó','la','tienda','Zancada.'],c:6,busca:'quién paga el mensaje'},
  {s:['Un','buen','eslogan','es','breve','y','original.'],c:4,busca:'la cualidad de decir mucho con pocas palabras'}
];

// ===================== COMPLETA =====================
const cmpData=[
  {s:'La publicidad busca que ___ un producto o un servicio.',opts:['compres','regales','escondas'],c:0},
  {s:'La propaganda busca que ___ una idea, una causa o a un grupo.',opts:['pagues','apoyes','vendas'],c:1},
  {s:'La frase corta y pegajosa de un anuncio es el ___.',opts:['boceto','emisor','eslogan'],c:2},
  {s:'Quien manda el mensaje y quiere convencer es el ___.',opts:['emisor','público','color'],c:0},
  {s:'En la radio, un anuncio convence con la voz, la música y los ___ de sonido.',opts:['colores','efectos','dibujos'],c:1},
  {s:'La idea fija y simplificada sobre todo un grupo de personas es un ___.',opts:['eslogan','afiche','estereotipo'],c:2},
  {s:'Preguntar «¿quién lo paga?» es parte de una lectura ___.',opts:['crítica','rápida','distraída'],c:0},
  {s:'Antes del afiche final se hace un dibujo de prueba: el ___.',opts:['eslogan','boceto','público'],c:1}
];

// ===================== WIDGETS =====================
const ordenaData=[
  {label:'Los pasos para crear una campaña',steps:['Escoger la causa y el público','Pensar la idea y el eslogan','Hacer el boceto','Probarlo con compañeros','Mejorarlo y presentarlo']},
  {label:'El camino de un mensaje persuasivo',steps:['Alguien quiere convencer: el emisor','Escoge a quién hablarle: su público','Arma el mensaje con sus recursos','Lo difunde por un medio','El público decide qué hacer']},
  {label:'Una cuña de radio de 20 segundos (ejemplo nuestro)',steps:['Un sonido que llama la atención','La voz presenta el problema','La voz dice qué hacer','El eslogan','Quién firma el mensaje']}
];
const describeData=[
  {desc:'En el afiche, arriba y en letras grandes, se lee: «Cada gota cuenta».',ans:'Eslogan',opts:['Eslogan','Imagen','Color','Sonido']},
  {desc:'El afiche muestra el dibujo de una mano que cierra una llave.',ans:'Imagen',opts:['Sonido','Imagen','Eslogan','Firma']},
  {desc:'El fondo del afiche es azul claro y las letras son blancas.',ans:'Color',opts:['Eslogan','Firma','Color','Sonido']},
  {desc:'La cuña empieza con el chorro de una llave abierta y una marimba.',ans:'Sonido',opts:['Imagen','Color','Firma','Sonido']},
  {desc:'Al pie del afiche dice: «Junta de Agua de la colonia Las Brisas».',ans:'Firma',opts:['Firma','Eslogan','Imagen','Color']},
  {desc:'La voz de la cuña repite al final: «Tamarindín, el sabor de tu recreo».',ans:'Eslogan',opts:['Color','Eslogan','Imagen','Firma']},
  {desc:'En el rótulo, una niña sonríe con un vaso de jugo en la mano.',ans:'Imagen',opts:['Sonido','Firma','Imagen','Eslogan']},
  {desc:'El anuncio pide: «Cierra la llave mientras te enjabonas».',ans:'Mensaje',opts:['Color','Sonido','Imagen','Mensaje']}
];
const emparejaData=[
  {term:'«Rinde el doble: con una bolsa lavas veinte cargas.»',resp:'A la razón',opts:['A la razón','A la emoción','A la pertenencia','A la urgencia']},
  {term:'«Porque tu abuela merece el mejor abrazo.»',resp:'A la emoción',opts:['A la urgencia','A la emoción','A la razón','A la pertenencia']},
  {term:'«Todos en tu barrio ya lo usan. ¿Y tú?»',resp:'A la pertenencia',opts:['A la razón','A la urgencia','A la pertenencia','A la emoción']},
  {term:'«¡Últimas unidades! Se acaban hoy.»',resp:'A la urgencia',opts:['A la emoción','A la pertenencia','A la razón','A la urgencia']},
  {term:'«Dura tres años y trae garantía escrita.»',resp:'A la razón',opts:['A la razón','A la urgencia','A la emoción','A la pertenencia']}
];
const situacionData=[
  {term:'Quieres que tu mensaje se quede a la vista y la gente pueda volver a leerlo con calma.',resp:'Un afiche o un anuncio impreso',opts:['Un afiche o un anuncio impreso','Una cuña de radio','Un grito en el recreo','Un mensaje de voz']},
  {term:'Quieres llegarle a los vecinos mientras trabajan, aunque no estén mirando nada.',resp:'Una cuña de radio o de altoparlante',opts:['Un afiche','Una cuña de radio o de altoparlante','Un volante','Un rótulo']},
  {term:'Quieres mostrar, paso a paso y con movimiento, cómo se lava bien un tanque de agua.',resp:'Un video corto',opts:['Una cuña de radio','Un afiche','Un video corto','Un eslogan']},
  {term:'Quieres que la gente pueda comentar tu mensaje y pasárselo a otros al instante.',resp:'Una publicación en internet',opts:['Un afiche','Un periódico mural','Una cuña de radio','Una publicación en internet']},
  {term:'No hay electricidad ni señal, y solo tienes cartulina reciclada y marcadores.',resp:'Un afiche hecho a mano',opts:['Un afiche hecho a mano','Un video','Una cuña grabada','Una publicación en internet']},
  {term:'Muchas personas de tu comunidad no leen con facilidad y quieres que nadie se quede sin el mensaje.',resp:'Un mensaje que se oye',opts:['Un volante con mucho texto','Un mensaje que se oye','Una carta larga','Un afiche sin imagen']}
];

// ===================== RETO =====================
const retoPairs=[
  {label:['Publicidad','Propaganda'],btnA:'🛒 Publicidad',btnB:'📢 Propaganda',colA:'pub',colB:'pro',words:[{w:'«Llévese dos, pague uno.»',t:'pub'},{w:'«Vota por la planilla del Movimiento Aurora.»',t:'pro'},{w:'«El jabón que cuida tus manos.»',t:'pub'},{w:'«Únete a la causa del río limpio.»',t:'pro'},{w:'«Recargas al instante en la pulpería.»',t:'pub'},{w:'«Con el Partido Colmena ganamos todos.»',t:'pro'},{w:'«Zapatos nuevos para el regreso a clases.»',t:'pub'},{w:'«Firma: queremos más árboles en el parque.»',t:'pro'},{w:'«Pida su pan caliente a domicilio.»',t:'pub'},{w:'«Apoya la consulta de tu comunidad.»',t:'pro'}]},
  {label:['Se ve','Se oye'],btnA:'👁️ Se ve',btnB:'👂 Se oye',colA:'ver',colB:'oir',words:[{w:'El color',t:'ver'},{w:'La música',t:'oir'},{w:'La fotografía',t:'ver'},{w:'La voz',t:'oir'},{w:'El dibujo',t:'ver'},{w:'El efecto de sonido',t:'oir'},{w:'El tipo de letra',t:'ver'},{w:'El silencio',t:'oir'},{w:'El espacio en blanco',t:'ver'},{w:'La tonada',t:'oir'}]},
  {label:['Informa','Persuade'],btnA:'ℹ️ Solo informa',btnB:'🧲 Quiere convencer',colA:'inf',colB:'per',words:[{w:'«Mañana no hay agua de 8 a 12.»',t:'inf'},{w:'«¡Cámbiate ya al jabón Espumita!»',t:'per'},{w:'«La biblioteca abre a las 7.»',t:'inf'},{w:'«Apoya a nuestra candidata.»',t:'per'},{w:'«El bus sale del parque.»',t:'inf'},{w:'«No te quedes sin tus tenis nuevos.»',t:'per'},{w:'«La reunión es el sábado.»',t:'inf'},{w:'«Únete: el río te necesita.»',t:'per'},{w:'«Hoy se vacuna en el centro de salud.»',t:'inf'},{w:'«Prueba el pan que todos prefieren.»',t:'per'}]}
];

// ===================== TAREAS =====================
const identifyTaskDB=[
  {s:'«Jugo Tamarindín, el sabor de tu recreo. Pídelo en la pulpería.»',type:'Publicidad: quiere que compres un producto'},
  {s:'«Este domingo, apoya al Movimiento Aurora.»',type:'Propaganda: pide apoyo para un grupo'},
  {s:'«Champú Brillasol: tu cabello, tu luz.»',type:'Publicidad: quiere que compres un producto'},
  {s:'«Únete a la marcha por el río limpio.»',type:'Propaganda: pide que te sumes a una causa'},
  {s:'«Taller mecánico El Tornillo Fiel: revisamos tu moto en una hora.»',type:'Publicidad: ofrece un servicio que se paga'},
  {s:'«Con el Partido Colmena, Valle Sereno avanza.»',type:'Propaganda: pide apoyo para un partido'},
  {s:'«Pan de casa, horneado cada mañana. ¡Pídelo!»',type:'Publicidad: quiere que compres un producto'},
  {s:'«Defendamos el bosque: firma la petición.»',type:'Propaganda: pide apoyo para una idea'},
  {s:'«Dos recargas por el precio de una, solo en la tienda La Esquina.»',type:'Publicidad: quiere que compres'},
  {s:'«Súmate a la causa: ningún niño sin escuela.»',type:'Propaganda: pide que apoyes una causa'}
];
const classifyTaskDB=[
  {w:'«Jugo Tamarindín, el sabor de tu recreo.»',gen:'Publicidad',n:'La empresa que vende el jugo',g:'A los estudiantes',t:'Que compren el jugo'},
  {w:'«Este domingo, apoya al Movimiento Aurora.»',gen:'Propaganda política',n:'El Movimiento Aurora',g:'A los vecinos que votan',t:'Que apoyen a ese grupo'},
  {w:'«Barrio sin criaderos: voltea hoy los botes con agua.»',gen:'Propaganda (campaña de una causa)',n:'El comité de salud del barrio',g:'A los vecinos',t:'Que cambien una costumbre'},
  {w:'«Tenis Zancada: corre más, paga menos.»',gen:'Publicidad',n:'La tienda Zancada',g:'A quienes hacen deporte',t:'Que compren los tenis'},
  {w:'«Con el Partido Colmena, Valle Sereno avanza.»',gen:'Propaganda política',n:'El Partido Colmena',g:'A los vecinos que votan',t:'Que apoyen a ese partido'},
  {w:'«Pan de casa, horneado cada mañana.»',gen:'Publicidad',n:'El emprendimiento de un grado',g:'A las familias del barrio',t:'Que compren el pan'},
  {w:'«Únete a la marcha por el río limpio.»',gen:'Propaganda',n:'Un grupo de vecinos',g:'A toda la comunidad',t:'Que se sumen a la causa'},
  {w:'«Champú Brillasol: tu cabello, tu luz.»',gen:'Publicidad',n:'La empresa que lo fabrica',g:'A quienes cuidan su cabello',t:'Que compren el champú'}
];
const completeTaskDB=[
  {s:'El mensaje que busca que compres un producto es la ___.',opts:['publicidad','propaganda','noticia'],ans:'publicidad'},
  {s:'El mensaje que busca que apoyes una idea o a un grupo es la ___.',opts:['receta','propaganda','publicidad'],ans:'propaganda'},
  {s:'La frase corta y pegajosa que resume un anuncio es el ___.',opts:['emisor','boceto','eslogan'],ans:'eslogan'},
  {s:'Quien manda el mensaje es el ___.',opts:['emisor','público','medio'],ans:'emisor'},
  {s:'Las personas a quienes va dirigido el mensaje son el ___.',opts:['eslogan','público','color'],ans:'público'},
  {s:'Convencer a alguien de pensar o de hacer algo es ___.',opts:['informar','copiar','persuadir'],ans:'persuadir'},
  {s:'La idea fija y simplificada sobre un grupo de personas es un ___.',opts:['estereotipo','afiche','recurso'],ans:'estereotipo'},
  {s:'El anuncio breve que solo se escucha es la ___ de radio.',opts:['valla','cuña','imagen'],ans:'cuña'},
  {s:'Preguntarle a un mensaje quién lo paga y qué no dice es hacer una lectura ___.',opts:['veloz','en voz alta','crítica'],ans:'crítica'},
  {s:'El dibujo de prueba que se hace antes del afiche final es el ___.',opts:['boceto','eslogan','medio'],ans:'boceto'}
];
const explainQuestions=[
  {q:'Explica con tus palabras en qué se parecen y en qué se diferencian la publicidad y la propaganda. Inventa un ejemplo de cada una.',ans:'Se parecen en que las dos quieren convencer y usan los mismos recursos (eslogan, imagen, color, sonido). Se diferencian en lo que buscan: la publicidad, que compres un producto o un servicio; la propaganda, que apoyes una idea, una causa o a un grupo. Los ejemplos son abiertos.'},
  {q:'Busca un anuncio en la calle, en la radio o en un empaque. Sin copiar la marca, describe su eslogan, su imagen, sus colores o sonidos y lo que pide hacer.',ans:'Respuesta abierta. Se valora que el alumno separe cada recurso (eslogan, imagen, color o sonido y mensaje) y diga a quién le habla el anuncio.'},
  {q:'Hazle las tres preguntas de la lectura crítica a un anuncio que hayas visto: ¿quién lo paga?, ¿qué quiere de mí?, ¿qué no dice?',ans:'Respuesta abierta. Se valora que identifique al emisor, la intención (vender o conseguir apoyo) y al menos un dato que el anuncio calla, como el precio completo o las condiciones.'},
  {q:'Reescribe estos dos anuncios inventados sin el estereotipo: «El detergente que toda ama de casa necesita» y «Herramientas solo para hombres de verdad».',ans:'Respuesta abierta. Ejemplos: «El detergente que toda casa necesita» y «Herramientas para quien quiere construir». Se valora que el producto se siga anunciando y que nadie quede fuera ni rebajado.'},
  {q:'Un candidato inventado promete: «Con nosotros, agua todos los días». Escribe cuatro preguntas que le harías antes de creerle.',ans:'Respuesta abierta. Ejemplos: ¿cómo piensa lograrlo?, ¿con qué dinero?, ¿en cuánto tiempo?, ¿qué han dicho quienes conocen el problema? Se valora que las preguntas pidan pruebas y no ataquen a la persona.'},
  {q:'Escribe el plan de una campaña para una causa de tu comunidad: el público, lo que quieres que haga, el eslogan, el formato (afiche, cuña de radio de 20 segundos o guion de 30 segundos) y tres normas éticas.',ans:'Respuesta abierta. Se valora que el público esté claro, que el mensaje pida una sola acción, que el eslogan sea breve y propio, y que las normas cuiden la verdad y el respeto.'},
  {q:'Explica por qué un mismo mensaje no se arma igual para un afiche que para una cuña de radio.',ans:'Porque el afiche se ve y la cuña solo se oye: el afiche usa imagen, color y pocas palabras escritas; la cuña usa voz, música y efectos de sonido, y tiene que repetir lo importante porque pasa y se va.'},
  {q:'Te llega un video en el que una persona conocida anuncia un sorteo. Escribe qué harías para saber si es real antes de compartirlo.',ans:'Respuesta abierta. Se valora que busque la fuente original (la cuenta o el canal oficial de esa persona), que pregunte quién lo hizo y que no lo comparta ni dé sus datos mientras no lo compruebe.'}
];

// ===================== SOPA DE LETRAS =====================
// Las celdas de cada palabra están medidas: lo comprueba _dev/verifica-sopas.js.
const sopaSets=[
  {size:10,grid:[
    ['T','P','S','O','N','I','D','O','S','D'],
    ['B','U','M','E','N','S','A','J','E','Q'],
    ['D','B','N','B','H','F','Z','T','T','O'],
    ['I','L','E','S','L','O','G','A','N','J'],
    ['Q','I','A','C','E','L','N','P','I','C'],
    ['H','C','N','F','O','F','S','N','M','T'],
    ['M','I','T','A','I','L','B','O','A','U'],
    ['V','D','V','P','R','C','O','C','G','S'],
    ['U','A','C','Z','L','U','H','R','E','R'],
    ['L','D','M','B','S','H','V','E','N','N']
  ],words:[
    {w:'PUBLICIDAD',cells:[[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1]]},
    {w:'ESLOGAN',cells:[[3,2],[3,3],[3,4],[3,5],[3,6],[3,7],[3,8]]},
    {w:'IMAGEN',cells:[[4,8],[5,8],[6,8],[7,8],[8,8],[9,8]]},
    {w:'COLOR',cells:[[4,3],[5,4],[6,5],[7,6],[8,7]]},
    {w:'SONIDO',cells:[[0,2],[0,3],[0,4],[0,5],[0,6],[0,7]]},
    {w:'MENSAJE',cells:[[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8]]},
    {w:'AFICHE',cells:[[4,2],[5,3],[6,4],[7,5],[8,6],[9,7]]}
  ]},
  {size:12,grid:[
    ['J','C','L','M','E','Z','A','D','Z','Q','N','C'],
    ['P','E','S','T','E','R','E','O','T','I','P','O'],
    ['P','E','H','C','A','N','U','N','C','I','O','N'],
    ['C','R','R','P','U','B','L','I','C','O','Z','C'],
    ['E','O','O','S','F','P','H','J','E','I','V','S'],
    ['H','M','O','P','U','F','U','Q','N','Z','O','Q'],
    ['P','U','I','Q','A','A','R','A','D','I','O','T'],
    ['M','R','S','S','E','G','D','B','G','E','D','M'],
    ['P','A','E','B','O','L','A','I','B','O','H','P'],
    ['H','V','E','N','H','R','F','N','R','U','A','I'],
    ['M','V','V','P','S','U','M','G','D','Q','G','T'],
    ['M','T','P','Z','A','A','F','T','U','A','J','B']
  ],words:[
    {w:'ESTEREOTIPO',cells:[[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8],[1,9],[1,10],[1,11]]},
    {w:'PROPAGANDA',cells:[[2,0],[3,1],[4,2],[5,3],[6,4],[7,5],[8,6],[9,7],[10,8],[11,9]]},
    {w:'PERSUADIR',cells:[[1,0],[2,1],[3,2],[4,3],[5,4],[6,5],[7,6],[8,7],[9,8]]},
    {w:'ANUNCIO',cells:[[2,4],[2,5],[2,6],[2,7],[2,8],[2,9],[2,10]]},
    {w:'PUBLICO',cells:[[3,3],[3,4],[3,5],[3,6],[3,7],[3,8],[3,9]]},
    {w:'EMISOR',cells:[[4,0],[5,1],[6,2],[7,3],[8,4],[9,5]]},
    {w:'PRENSA',cells:[[6,0],[7,1],[8,2],[9,3],[10,4],[11,5]]},
    {w:'RADIO',cells:[[6,6],[6,7],[6,8],[6,9],[6,10]]}
  ]}
];

// ===================== EXAMEN CONCEPTUAL =====================
// Reglas con que se escribió (las mide _dev/verifica-examen-sin-pistas.js):
//  · UN DATO, UNA PREGUNTA. Lo que se define en los pareados (publicidad,
//    propaganda, eslogan, estereotipo, emisor, destinatario, persuadir,
//    cuña, afiche, discriminación) no se vuelve a preguntar con otras
//    palabras.
//  · Ninguna otra pregunta escribe juntos el nombre de un pareado y lo que
//    lo distingue: eso regalaría el pareado. Por eso las preguntas de
//    aplicación CUENTAN un mensaje y dejan los nombres en las opciones de
//    la selección, donde no se sabe cuál vale; y por eso el examen dice
//    «la frase que resume un anuncio», «un cartel» o «a quiénes les habla»
//    en vez del nombre.
//  · Las respuestas del completar (intención, color, sonido, medios,
//    política, crítica, género, étnico, boceto, imagen…) no se escriben en
//    ninguna otra pregunta.
//  · Cada mensaje inventado sale en una sola pregunta, y ninguno es de los
//    que la misión usa en las actividades.
//  · El completar tiene UNA respuesta. `acc` guarda maneras de escribir
//    esa misma respuesta (con artículo, sin tilde, en femenino).
//  · `estudia` dice en qué tarjeta de la guía o en qué actividad se
//    enseña. `grado` y `curriculo` son para el docente: la pantalla no
//    los pinta. `curriculo` cita el apartado del programa con la página
//    impresa y la hoja del PDF.
const evalTFBank=[
  {q:'La publicidad y la propaganda pueden usar las mismas herramientas para convencer: una frase pegajosa, un dibujo llamativo, una melodía.',a:true,k:'tf-mismas-herramientas',estudia:'Guía (Aprende): Publicidad y propaganda',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF), y procedimental de la Unidad I «Publicidad y propaganda» (pág. 10 impresa, hoja 111 del PDF); «Publicidad y Propaganda» (BTP en Administración de Empresas, pág. 97, hoja 97 del PDF) · la raya entre publicidad y propaganda es redacción nuestra, pendiente de fuente'},
  {q:'La propaganda siempre intenta venderte un producto.',a:false,k:'tf-propaganda-no-vende',estudia:'Guía (Aprende): Publicidad y propaganda',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF), y procedimental de la Unidad I «Publicidad y propaganda» (pág. 10 impresa, hoja 111 del PDF); «Publicidad y Propaganda» (BTP en Administración de Empresas, pág. 97, hoja 97 del PDF) · la raya entre publicidad y propaganda es redacción nuestra, pendiente de fuente'},
  {q:'La frase que resume un anuncio funciona mejor cuando es larga y difícil de recordar.',a:false,k:'tf-frase-larga',estudia:'Guía (Aprende): Las partes de un anuncio',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Elementos que se conjugan al realizar una imagen (color, sonido, mensaje)» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 8.º (pág. 134 impresa, hoja 130 del PDF), «originalidad, brevedad, expresividad, innovación y el eslogan» y los recursos de la publicidad gráfica y auditiva'},
  {q:'Saber quién paga un mensaje ayuda a entender qué busca.',a:true,k:'tf-quien-paga',estudia:'Guía (Aprende): Lectura crítica: tres preguntas',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: actitudinal «Análisis y comprensión de la información» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF); CE3.3 del BTP en Administración de Empresas, «Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'La propaganda política influye en la sociedad: puede animar a la gente a participar y también puede dividirla.',a:true,k:'tf-influye-en-la-sociedad',estudia:'Guía (Aprende): La propaganda política',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Propaganda política y su influencia en la sociedad» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF; BTP en Administración de Empresas, pág. 97, hoja 97 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Un anuncio que se burla de la fe de un grupo no discrimina si lo hace en broma.',a:false,k:'tf-burla-en-broma',estudia:'Guía (Aprende): Estereotipos y discriminación en los anuncios',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: conceptual de la Unidad I «Los estereotipos discriminatorios de tipo étnico, género o religioso» (BCH en Ciencias y Humanidades, pág. 9 impresa, hoja 110 del PDF) y procedimental «Causas más comunes de discriminación (étnica y Grupal)» (pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 7.º (pág. 98 impresa, hoja 94 del PDF), «estereotipo de género, sexismo y racismo»'},
  {q:'El mismo mensaje se arma distinto para la radio que para un periódico, porque en la radio no se ve nada.',a:true,k:'tf-radio-no-se-ve',estudia:'Guía (Aprende): Los medios: prensa, radio, televisión e internet',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: contenido a distancia «La prensa» (BCH en Ciencias y Humanidades, pág. 11 impresa, hoja 112 del PDF); CE3.3 del BTP en Administración de Empresas, «Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)» (pág. 95, hoja 95 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 9.º (pág. 173 impresa, hoja 169 del PDF), «La publicidad en la radio, periódico, internet, el cine y la TV.»'},
  {q:'Cuando una persona famosa de las redes recomienda un producto porque le pagaron, eso es publicidad, aunque parezca el consejo de un amigo.',a:true,k:'tf-recomendacion-pagada',estudia:'Guía (Aprende): Redes sociales e influenciadores',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: contenido a distancia «La prensa» (BCH en Ciencias y Humanidades, pág. 11 impresa, hoja 112 del PDF); CE3.3 del BTP en Administración de Empresas, «Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)» (pág. 95, hoja 95 del PDF) · AÑADIDO: las redes sociales y los influenciadores no están en el programa'},
  {q:'Si un video muestra la cara y la voz de una persona conocida, ya no hace falta comprobar nada: tiene que ser real.',a:false,k:'tf-video-real',estudia:'Guía (Aprende): Inteligencia Artificial y anuncios',grado:'11.º',curriculo:'AÑADIDO: la Inteligencia Artificial en los anuncios no está en el programa. Se apoya en el actitudinal «Análisis y comprensión de la información» (CNB de Media, Español de 11.º, BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF)'},
  {q:'En una campaña ética se vale prometer lo que el producto no puede cumplir, con tal de vender más.',a:false,k:'tf-prometer-de-mas',estudia:'Guía (Aprende): Crear una campaña ética',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF); CE3.2 del BTP en Administración de Empresas, «elaborando y presentando ejemplos de publicidad para empresas creadas por el alumno» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'}
];
const evalMCBank=[
  {q:'En una emisora suena: «¡Galletas Crocantina, el antojo de tu tarde! Llévalas en la pulpería». ¿Qué clase de mensaje es?',o:['a) propaganda','b) noticia','c) publicidad','d) aviso que solo informa'],a:2,k:'mc-sit-galletas',estudia:'Guía (Aprende): Publicidad y propaganda · Actividad Laboratorio: ¿publicidad o propaganda?',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF), y procedimental de la Unidad I «Publicidad y propaganda» (pág. 10 impresa, hoja 111 del PDF); «Publicidad y Propaganda» (BTP en Administración de Empresas, pág. 97, hoja 97 del PDF) · ejemplo inventado para esta misión'},
  {q:'En un poste hay un cartel: «Este domingo, apoya a la Unión Colibrí. ¡Valle Sereno merece más!». ¿Qué clase de mensaje es?',o:['a) propaganda','b) publicidad','c) receta','d) noticia'],a:0,k:'mc-sit-union',estudia:'Guía (Aprende): Publicidad y propaganda · Guía (Aprende): La propaganda política',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Propaganda política y su influencia en la sociedad» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF; BTP en Administración de Empresas, pág. 97, hoja 97 del PDF) · caso inventado: los partidos, las personas y el municipio no existen'},
  {q:'«Mercado limpio: deposita la cáscara en el barril.» ¿Qué parte de este mensaje dice lo que hay que hacer?',o:['a) «Mercado limpio»','b) «deposita la cáscara en el barril»','c) los dos puntos','d) ninguna de las dos'],a:1,k:'mc-que-pide-hacer',estudia:'Guía (Aprende): Las partes de un anuncio · Actividad Laboratorio: encuentra los recursos',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Elementos que se conjugan al realizar una imagen (color, sonido, mensaje)» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 8.º (pág. 134 impresa, hoja 130 del PDF), «originalidad, brevedad, expresividad, innovación y el eslogan» y los recursos de la publicidad gráfica y auditiva · ejemplo inventado para esta misión'},
  {q:'Una panadería reparte hojitas en el portón de un colegio, a la hora de la salida. ¿A quiénes les habla ese mensaje?',o:['a) a la panadería','b) a quien imprimió las hojitas','c) a los panaderos','d) a los estudiantes'],a:3,k:'mc-sit-hojitas',estudia:'Guía (Aprende): La comunicación persuasiva',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Procesos de la comunicación persuasiva» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) y contenido a distancia «El texto persuasivo» (pág. 11 impresa, hoja 112 del PDF); CE3.2 del BTP en Administración de Empresas, «Interpreta textos persuasivos y la influencia positiva y negativa que estos proporcionan a la sociedad» (pág. 95, hoja 95 del PDF) · ejemplo inventado para esta misión'},
  {q:'En Valle Sereno, una hoja de campaña dice: «Con Nora, calles pavimentadas en un año». ¿Qué le conviene preguntarse a quien la lee?',o:['a) «¿cómo piensa lograrlo y con qué dinero?»','b) «¿de qué tamaño es la hoja?»','c) «¿quién imprime más hojas?»','d) «¿cuál candidato sonríe más?»'],a:0,k:'mc-pregunta-a-la-promesa',estudia:'Guía (Aprende): La propaganda política',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Propaganda política y su influencia en la sociedad» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF; BTP en Administración de Empresas, pág. 97, hoja 97 del PDF) · caso inventado: los partidos, las personas y el municipio no existen'},
  {q:'Un anuncio dice: «La escoba que toda ama de casa quiere». ¿Cuál versión anuncia lo mismo sin repartirle el oficio a nadie?',o:['a) «La escoba para la mujer moderna»','b) «La escoba que mamá merece»','c) «La escoba que toda casa quiere»','d) «La escoba de las buenas esposas»'],a:2,k:'mc-reescribe-escoba',estudia:'Guía (Aprende): Estereotipos y discriminación en los anuncios · Actividad Laboratorio: detecta el estereotipo',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: conceptual de la Unidad I «Los estereotipos discriminatorios de tipo étnico, género o religioso» (BCH en Ciencias y Humanidades, pág. 9 impresa, hoja 110 del PDF) y procedimental «Causas más comunes de discriminación (étnica y Grupal)» (pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 7.º (pág. 98 impresa, hoja 94 del PDF), «estereotipo de género, sexismo y racismo» · ejemplo inventado para esta misión'},
  {q:'¿Dónde puede la gente contestar, comentar y compartir un anuncio al instante?',o:['a) en el periódico impreso','b) en internet','c) en una emisora','d) en un rótulo pintado en la pared'],a:1,k:'mc-donde-se-comenta',estudia:'Guía (Aprende): Los medios: prensa, radio, televisión e internet',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: contenido a distancia «La prensa» (BCH en Ciencias y Humanidades, pág. 11 impresa, hoja 112 del PDF); CE3.3 del BTP en Administración de Empresas, «Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)» (pág. 95, hoja 95 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 9.º (pág. 173 impresa, hoja 169 del PDF), «La publicidad en la radio, periódico, internet, el cine y la TV.»'},
  {q:'Un anuncio dice: «¡Llévate el teléfono Pulso pagando muy poco cada mes!» y no menciona cuántos meses hay que pagar. ¿Qué pregunta destapa ese vacío?',o:['a) «¿quién sale en la foto?»','b) «¿qué canción tiene?»','c) «¿qué letra usa?»','d) «¿qué no dice?»'],a:3,k:'mc-que-no-dice',estudia:'Guía (Aprende): Lectura crítica: tres preguntas · Actividad Laboratorio: pregúntale al mensaje',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: actitudinal «Análisis y comprensión de la información» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF); CE3.3 del BTP en Administración de Empresas, «Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)» (pág. 95, hoja 95 del PDF) · ejemplo inventado para esta misión'},
  {q:'Ya tienes el dibujo inicial de tu cartel. Antes de hacer el definitivo, ¿qué paso te ayuda a saber si se entiende?',o:['a) guardarlo sin enseñarlo','b) mostrárselo a unos compañeros y oír qué entendieron','c) hacerlo más grande','d) calcar un anuncio famoso'],a:1,k:'mc-probar-con-companeros',estudia:'Guía (Aprende): Crear una campaña ética',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF); CE3.2 del BTP en Administración de Empresas, «elaborando y presentando ejemplos de publicidad para empresas creadas por el alumno» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Te llega una foto en la que un futbolista famoso (inventado) sostiene un rótulo que ofrece becas «solo hoy». ¿Qué conviene hacer primero?',o:['a) buscar si la cuenta oficial del futbolista la publicó','b) compartirla rápido para no perder la beca','c) dar tus datos para participar','d) creerla, porque se le ve la cara'],a:0,k:'mc-foto-del-futbolista',estudia:'Guía (Aprende): Inteligencia Artificial y anuncios',grado:'11.º',curriculo:'AÑADIDO: la Inteligencia Artificial en los anuncios no está en el programa. Se apoya en el actitudinal «Análisis y comprensión de la información» (CNB de Media, Español de 11.º, BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF)'}
];
const evalCPBank=[
  {q:'El propósito de un mensaje (informar, convencer, entretener) se llama ___ comunicativa.',a:'intención',acc:['intención','intencion','la intención','la intencion'],k:'cp-intencion',estudia:'Guía (Aprende): La comunicación persuasiva',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Procesos de la comunicación persuasiva» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) y contenido a distancia «El texto persuasivo» (pág. 11 impresa, hoja 112 del PDF); CE3.2 del BTP en Administración de Empresas, «Interpreta textos persuasivos y la influencia positiva y negativa que estos proporcionan a la sociedad» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'En un anuncio impreso, el amarillo del fondo y el verde de las letras son el recurso llamado ___.',a:'color',acc:['color','el color','colores'],k:'cp-color',estudia:'Guía (Aprende): Las partes de un anuncio',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Elementos que se conjugan al realizar una imagen (color, sonido, mensaje)» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 8.º (pág. 134 impresa, hoja 130 del PDF), «originalidad, brevedad, expresividad, innovación y el eslogan» y los recursos de la publicidad gráfica y auditiva'},
  {q:'Lo que se oye en un anuncio (melodías, voces, ruidos) es el recurso llamado ___.',a:'sonido',acc:['sonido','el sonido','sonidos'],k:'cp-sonido',estudia:'Guía (Aprende): Las partes de un anuncio',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Elementos que se conjugan al realizar una imagen (color, sonido, mensaje)» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 8.º (pág. 134 impresa, hoja 130 del PDF), «originalidad, brevedad, expresividad, innovación y el eslogan» y los recursos de la publicidad gráfica y auditiva'},
  {q:'Un periódico, una emisora y una página de internet son tres ___ de comunicación.',a:'medios',acc:['medios','medio','los medios'],k:'cp-medios',estudia:'Guía (Aprende): Los medios: prensa, radio, televisión e internet',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: contenido a distancia «La prensa» (BCH en Ciencias y Humanidades, pág. 11 impresa, hoja 112 del PDF); CE3.3 del BTP en Administración de Empresas, «Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)» (pág. 95, hoja 95 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 9.º (pág. 173 impresa, hoja 169 del PDF), «La publicidad en la radio, periódico, internet, el cine y la TV.»'},
  {q:'La propaganda que busca votos o apoyo para un partido o un candidato se llama propaganda ___.',a:'política',acc:['política','politica'],k:'cp-politica',estudia:'Guía (Aprende): La propaganda política',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Propaganda política y su influencia en la sociedad» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF; BTP en Administración de Empresas, pág. 97, hoja 97 del PDF)'},
  {q:'Preguntarse quién paga un mensaje, qué quiere y qué calla es hacer una lectura ___.',a:'crítica',acc:['crítica','critica'],k:'cp-critica',estudia:'Guía (Aprende): Lectura crítica: tres preguntas',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: actitudinal «Análisis y comprensión de la información» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF); CE3.3 del BTP en Administración de Empresas, «Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Un anuncio que da por hecho que cocinar es solo cosa de mujeres reparte los oficios según el ___ de las personas.',a:'género',acc:['género','genero'],k:'cp-genero',estudia:'Guía (Aprende): Estereotipos y discriminación en los anuncios',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: conceptual de la Unidad I «Los estereotipos discriminatorios de tipo étnico, género o religioso» (BCH en Ciencias y Humanidades, pág. 9 impresa, hoja 110 del PDF) y procedimental «Causas más comunes de discriminación (étnica y Grupal)» (pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 7.º (pág. 98 impresa, hoja 94 del PDF), «estereotipo de género, sexismo y racismo» · ejemplo inventado para esta misión'},
  {q:'Hacer chiste en un anuncio de la manera de hablar de un pueblo indígena o afrohondureño es un trato injusto de tipo ___.',a:'étnico',acc:['étnico','etnico','étnica','etnica'],k:'cp-etnico',estudia:'Guía (Aprende): Estereotipos y discriminación en los anuncios',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: conceptual de la Unidad I «Los estereotipos discriminatorios de tipo étnico, género o religioso» (BCH en Ciencias y Humanidades, pág. 9 impresa, hoja 110 del PDF) y procedimental «Causas más comunes de discriminación (étnica y Grupal)» (pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 7.º (pág. 98 impresa, hoja 94 del PDF), «estereotipo de género, sexismo y racismo»'},
  {q:'El dibujo rápido que se hace para ensayar una idea antes del trabajo final se llama ___.',a:'boceto',acc:['boceto','el boceto','bosquejo'],k:'cp-boceto',estudia:'Guía (Aprende): Crear una campaña ética',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF); CE3.2 del BTP en Administración de Empresas, «elaborando y presentando ejemplos de publicidad para empresas creadas por el alumno» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'La fotografía o el dibujo de un anuncio es el recurso llamado ___.',a:'imagen',acc:['imagen','la imagen','imágenes','imagenes'],k:'cp-imagen',estudia:'Guía (Aprende): Las partes de un anuncio',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Elementos que se conjugan al realizar una imagen (color, sonido, mensaje)» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 8.º (pág. 134 impresa, hoja 130 del PDF), «originalidad, brevedad, expresividad, innovación y el eslogan» y los recursos de la publicidad gráfica y auditiva'}
];
const evalPRBank=[
  {term:'Publicidad',def:'Busca que compres un producto o pagues un servicio',k:'pr-publicidad',estudia:'Guía (Aprende): Publicidad y propaganda',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF), y procedimental de la Unidad I «Publicidad y propaganda» (pág. 10 impresa, hoja 111 del PDF); «Publicidad y Propaganda» (BTP en Administración de Empresas, pág. 97, hoja 97 del PDF) · la raya entre publicidad y propaganda es redacción nuestra, pendiente de fuente'},
  {term:'Propaganda',def:'Busca que apoyes una idea, una causa o a un grupo',k:'pr-propaganda',estudia:'Guía (Aprende): Publicidad y propaganda',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF), y procedimental de la Unidad I «Publicidad y propaganda» (pág. 10 impresa, hoja 111 del PDF); «Publicidad y Propaganda» (BTP en Administración de Empresas, pág. 97, hoja 97 del PDF) · la raya entre publicidad y propaganda es redacción nuestra, pendiente de fuente'},
  {term:'Eslogan',def:'Frase corta y pegajosa que resume lo que se quiere decir',k:'pr-eslogan',estudia:'Guía (Aprende): Las partes de un anuncio',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Elementos que se conjugan al realizar una imagen (color, sonido, mensaje)» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 8.º (pág. 134 impresa, hoja 130 del PDF), «originalidad, brevedad, expresividad, innovación y el eslogan» y los recursos de la publicidad gráfica y auditiva'},
  {term:'Estereotipo',def:'Idea fija y simplificada sobre todo un grupo de personas',k:'pr-estereotipo',estudia:'Guía (Aprende): Estereotipos y discriminación en los anuncios',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: conceptual de la Unidad I «Los estereotipos discriminatorios de tipo étnico, género o religioso» (BCH en Ciencias y Humanidades, pág. 9 impresa, hoja 110 del PDF) y procedimental «Causas más comunes de discriminación (étnica y Grupal)» (pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 7.º (pág. 98 impresa, hoja 94 del PDF), «estereotipo de género, sexismo y racismo» · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Emisor',def:'Quien manda el mensaje y quiere convencer',k:'pr-emisor',estudia:'Guía (Aprende): La comunicación persuasiva',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Procesos de la comunicación persuasiva» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) y contenido a distancia «El texto persuasivo» (pág. 11 impresa, hoja 112 del PDF); CE3.2 del BTP en Administración de Empresas, «Interpreta textos persuasivos y la influencia positiva y negativa que estos proporcionan a la sociedad» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Destinatario',def:'La persona a quien va dirigido el mensaje',k:'pr-destinatario',estudia:'Guía (Aprende): La comunicación persuasiva',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Procesos de la comunicación persuasiva» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) y contenido a distancia «El texto persuasivo» (pág. 11 impresa, hoja 112 del PDF); CE3.2 del BTP en Administración de Empresas, «Interpreta textos persuasivos y la influencia positiva y negativa que estos proporcionan a la sociedad» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Persuadir',def:'Convencer a alguien de pensar o de hacer algo',k:'pr-persuadir',estudia:'Guía (Aprende): La comunicación persuasiva',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Procesos de la comunicación persuasiva» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) y contenido a distancia «El texto persuasivo» (pág. 11 impresa, hoja 112 del PDF); CE3.2 del BTP en Administración de Empresas, «Interpreta textos persuasivos y la influencia positiva y negativa que estos proporcionan a la sociedad» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Cuña de radio',def:'Anuncio breve que solo se escucha',k:'pr-cuna',estudia:'Guía (Aprende): Los medios: prensa, radio, televisión e internet · Guía (Aprende): Crear una campaña ética',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: contenido a distancia «La prensa» (BCH en Ciencias y Humanidades, pág. 11 impresa, hoja 112 del PDF); CE3.3 del BTP en Administración de Empresas, «Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)» (pág. 95, hoja 95 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 9.º (pág. 173 impresa, hoja 169 del PDF), «La publicidad en la radio, periódico, internet, el cine y la TV.» · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Afiche',def:'Hoja grande, con imagen y pocas palabras, que se pega a la vista',k:'pr-afiche',estudia:'Guía (Aprende): Crear una campaña ética',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF); CE3.2 del BTP en Administración de Empresas, «elaborando y presentando ejemplos de publicidad para empresas creadas por el alumno» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Discriminación',def:'Trato de desprecio hacia alguien por el grupo al que pertenece',k:'pr-discriminacion',estudia:'Guía (Aprende): Estereotipos y discriminación en los anuncios',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: conceptual de la Unidad I «Los estereotipos discriminatorios de tipo étnico, género o religioso» (BCH en Ciencias y Humanidades, pág. 9 impresa, hoja 110 del PDF) y procedimental «Causas más comunes de discriminación (étnica y Grupal)» (pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 7.º (pág. 98 impresa, hoja 94 del PDF), «estereotipo de género, sexismo y racismo» · la redacción es nuestra: el programa nombra el contenido y no lo define'}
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
// dice de qué apartado y de qué página del programa sale el contenido.
// Los pareados «Falsificación profunda» y «Verificar» copian la definición
// corta de js/data/ia-conceptos.js: si allá cambia, se cambia aquí (lo
// compara _dev/verifica-publicidad-propaganda.js).
/* El ORDEN de este banco es a propósito: decide qué preguntas caen juntas en
   las formas 31 a 50, y con este ninguna hoja sale con las cinco respuestas
   iguales (lo mide _dev/verifica-conceptual-banco-grande.js). Si agregas o
   mueves una, vuelve a correr esa sonda. */
const evalTFBankNuevo=[
  {q:'Solo las grandes empresas hacen publicidad: una pulpería de barrio no puede anunciarse.',a:false,k:'tf-solo-grandes',fuente:'Guía (Aprende): Publicidad y propaganda',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF), y procedimental de la Unidad I «Publicidad y propaganda» (pág. 10 impresa, hoja 111 del PDF); «Publicidad y Propaganda» (BTP en Administración de Empresas, pág. 97, hoja 97 del PDF)'},
  {q:'Un aviso que solo dice «Mañana no habrá clases por fumigación» busca informar, no convencer.',a:true,k:'tf-aviso-informa',fuente:'Guía (Aprende): La comunicación persuasiva · Actividad Laboratorio: ¿publicidad o propaganda?',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Procesos de la comunicación persuasiva» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) y contenido a distancia «El texto persuasivo» (pág. 11 impresa, hoja 112 del PDF); CE3.2 del BTP en Administración de Empresas, «Interpreta textos persuasivos y la influencia positiva y negativa que estos proporcionan a la sociedad» (pág. 95, hoja 95 del PDF) · ejemplo inventado para esta misión'},
  {q:'Para que tu campaña quede mejor, lo correcto es copiar la frase de un anuncio famoso.',a:false,k:'tf-no-copiar',fuente:'Guía (Aprende): Crear una campaña ética',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF); CE3.2 del BTP en Administración de Empresas, «elaborando y presentando ejemplos de publicidad para empresas creadas por el alumno» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'La propaganda electoral puede servir para conocer lo que propone cada quien antes de elegir.',a:true,k:'tf-electoral-sirve',fuente:'Guía (Aprende): La propaganda política',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Propaganda política y su influencia en la sociedad» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF; BTP en Administración de Empresas, pág. 97, hoja 97 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Una campaña ética dice la verdad aunque eso la haga menos espectacular.',a:true,k:'tf-etica-verdad',fuente:'Guía (Aprende): Crear una campaña ética',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF); CE3.2 del BTP en Administración de Empresas, «elaborando y presentando ejemplos de publicidad para empresas creadas por el alumno» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Una imagen hecha con Inteligencia Artificial siempre trae un aviso que lo dice.',a:false,k:'tf-ia-sin-aviso',fuente:'Guía (Aprende): Inteligencia Artificial y anuncios',grado:'11.º',curriculo:'AÑADIDO: la Inteligencia Artificial en los anuncios no está en el programa. Se apoya en el actitudinal «Análisis y comprensión de la información» (CNB de Media, Español de 11.º, BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF)'},
  {q:'Un anuncio del periódico se puede volver a leer con calma; uno de la radio pasa y se va.',a:true,k:'tf-releer',fuente:'Guía (Aprende): Los medios: prensa, radio, televisión e internet',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: contenido a distancia «La prensa» (BCH en Ciencias y Humanidades, pág. 11 impresa, hoja 112 del PDF); CE3.3 del BTP en Administración de Empresas, «Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)» (pág. 95, hoja 95 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 9.º (pág. 173 impresa, hoja 169 del PDF), «La publicidad en la radio, periódico, internet, el cine y la TV.»'},
  {q:'Que un mensaje se repita muchas veces demuestra que lo que dice es verdad.',a:false,k:'tf-repetir-no-prueba',fuente:'Guía (Aprende): La propaganda política',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Propaganda política y su influencia en la sociedad» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF; BTP en Administración de Empresas, pág. 97, hoja 97 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Todo mensaje que emociona es un engaño.',a:false,k:'tf-emocion-no-es-engano',fuente:'Guía (Aprende): Cuatro maneras de convencer',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Procesos de la comunicación persuasiva» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) y contenido a distancia «El texto persuasivo» (pág. 11 impresa, hoja 112 del PDF); CE3.2 del BTP en Administración de Empresas, «Interpreta textos persuasivos y la influencia positiva y negativa que estos proporcionan a la sociedad» (pág. 95, hoja 95 del PDF) · AÑADIDO: las cuatro apelaciones (a la razón, a la emoción, a la pertenencia y a la urgencia) no están en el programa; el nombre es nuestro'},
  {q:'Presentar a quienes practican otra fe como personas raras o peligrosas es un trato injusto hacia ellas.',a:true,k:'tf-otra-fe',fuente:'Guía (Aprende): Estereotipos y discriminación en los anuncios',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: conceptual de la Unidad I «Los estereotipos discriminatorios de tipo étnico, género o religioso» (BCH en Ciencias y Humanidades, pág. 9 impresa, hoja 110 del PDF) y procedimental «Causas más comunes de discriminación (étnica y Grupal)» (pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 7.º (pág. 98 impresa, hoja 94 del PDF), «estereotipo de género, sexismo y racismo»'}
];
const evalMCBankNuevo=[
  {q:'En un rótulo se lee: «Mochilas Caminante: aguantan todo el año. Búscalas en el mercado». ¿Qué clase de mensaje es?',o:['a) propaganda','b) publicidad','c) noticia','d) carta'],a:1,k:'mc-sit-mochilas',fuente:'Guía (Aprende): Publicidad y propaganda · Actividad Laboratorio: ¿publicidad o propaganda?',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF), y procedimental de la Unidad I «Publicidad y propaganda» (pág. 10 impresa, hoja 111 del PDF); «Publicidad y Propaganda» (BTP en Administración de Empresas, pág. 97, hoja 97 del PDF) · ejemplo inventado para esta misión'},
  {q:'Un grupo de vecinos reparte hojas que dicen: «Únete a la siembra de cien árboles. ¡Cuidemos la montaña!». ¿Qué clase de mensaje es?',o:['a) publicidad','b) receta','c) propaganda','d) noticia'],a:2,k:'mc-sit-arboles',fuente:'Guía (Aprende): Publicidad y propaganda · Actividad Laboratorio: ¿publicidad o propaganda?',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF), y procedimental de la Unidad I «Publicidad y propaganda» (pág. 10 impresa, hoja 111 del PDF); «Publicidad y Propaganda» (BTP en Administración de Empresas, pág. 97, hoja 97 del PDF) · la raya entre publicidad y propaganda es redacción nuestra, pendiente de fuente'},
  {q:'En un cartel, ¿qué ayuda a que el mensaje se lea desde lejos?',o:['a) letras gruesas y un mensaje breve','b) un párrafo largo y detallado','c) letra pequeña y apretada','d) muchos dibujos encimados'],a:0,k:'mc-se-lee-de-lejos',fuente:'Guía (Aprende): Las partes de un anuncio',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Elementos que se conjugan al realizar una imagen (color, sonido, mensaje)» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 8.º (pág. 134 impresa, hoja 130 del PDF), «originalidad, brevedad, expresividad, innovación y el eslogan» y los recursos de la publicidad gráfica y auditiva'},
  {q:'«¡Últimas unidades! Se acaban hoy.» ¿A qué apela este anuncio?',o:['a) a la razón','b) a la pertenencia','c) a la emoción','d) a la urgencia'],a:3,k:'mc-apela-urgencia',fuente:'Guía (Aprende): Cuatro maneras de convencer · Actividad «¿A qué apela?»',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Procesos de la comunicación persuasiva» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) y contenido a distancia «El texto persuasivo» (pág. 11 impresa, hoja 112 del PDF); CE3.2 del BTP en Administración de Empresas, «Interpreta textos persuasivos y la influencia positiva y negativa que estos proporcionan a la sociedad» (pág. 95, hoja 95 del PDF) · AÑADIDO: las cuatro apelaciones (a la razón, a la emoción, a la pertenencia y a la urgencia) no están en el programa; el nombre es nuestro'},
  {q:'«Los jóvenes de tu barrio ya la usan. ¿Y tú?» ¿Qué busca despertar esta frase?',o:['a) curiosidad por un dato','b) miedo a una multa','c) ganas de ser parte del grupo','d) lástima por alguien'],a:2,k:'mc-ser-parte-del-grupo',fuente:'Guía (Aprende): Cuatro maneras de convencer · Actividad «¿A qué apela?»',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Procesos de la comunicación persuasiva» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) y contenido a distancia «El texto persuasivo» (pág. 11 impresa, hoja 112 del PDF); CE3.2 del BTP en Administración de Empresas, «Interpreta textos persuasivos y la influencia positiva y negativa que estos proporcionan a la sociedad» (pág. 95, hoja 95 del PDF) · AÑADIDO: las cuatro apelaciones (a la razón, a la emoción, a la pertenencia y a la urgencia) no están en el programa; el nombre es nuestro'},
  {q:'¿Qué señal te ayuda a reconocer que un cartel es propaganda electoral?',o:['a) que trae el precio de un producto','b) que pide el voto para una persona o un grupo','c) que anuncia una rebaja','d) que da una receta'],a:1,k:'mc-senal-electoral',fuente:'Guía (Aprende): La propaganda política',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Propaganda política y su influencia en la sociedad» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF; BTP en Administración de Empresas, pág. 97, hoja 97 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Un anuncio de teléfonos muestra a una familia indígena que no entiende el aparato, para hacer reír. ¿Qué cambio quita la burla y conserva la idea de que es fácil de usar?',o:['a) mostrar a otra familia indígena más confundida','b) poner a la misma familia con otra ropa','c) quitar el teléfono del anuncio','d) mostrar a personas distintas usándolo sin dificultad'],a:3,k:'mc-reescribe-telefono',fuente:'Guía (Aprende): Estereotipos y discriminación en los anuncios · Actividad Laboratorio: detecta el estereotipo',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: conceptual de la Unidad I «Los estereotipos discriminatorios de tipo étnico, género o religioso» (BCH en Ciencias y Humanidades, pág. 9 impresa, hoja 110 del PDF) y procedimental «Causas más comunes de discriminación (étnica y Grupal)» (pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 7.º (pág. 98 impresa, hoja 94 del PDF), «estereotipo de género, sexismo y racismo» · ejemplo inventado para esta misión'},
  {q:'Una creadora de videos (inventada) dice: «Amo estos audífonos Trueno, cómprenlos con mi código». ¿Qué pregunta te toca hacerte?',o:['a) «¿le pagan por recomendarlos?»','b) «¿cuántos seguidores tiene?»','c) «¿qué canción usa?»','d) «¿dónde grabó el video?»'],a:0,k:'mc-le-pagan',fuente:'Guía (Aprende): Redes sociales e influenciadores · Guía (Aprende): Lectura crítica: tres preguntas',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: contenido a distancia «La prensa» (BCH en Ciencias y Humanidades, pág. 11 impresa, hoja 112 del PDF); CE3.3 del BTP en Administración de Empresas, «Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)» (pág. 95, hoja 95 del PDF) · AÑADIDO: las redes sociales y los influenciadores no están en el programa'},
  {q:'Quieres avisar de la jornada de limpieza a los vecinos que no leen con facilidad. ¿Qué formato te conviene?',o:['a) un afiche con mucho texto','b) una carta larga','c) una cuña para el altoparlante de la comunidad','d) un correo electrónico'],a:2,k:'mc-formato-altoparlante',fuente:'Guía (Aprende): Los medios: prensa, radio, televisión e internet · Actividad «¿Qué formato te conviene?»',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF); CE3.2 del BTP en Administración de Empresas, «elaborando y presentando ejemplos de publicidad para empresas creadas por el alumno» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Una página con titular de noticia termina así: «Pídalo ya al número que aparece abajo». ¿Qué es lo más probable?',o:['a) que sea un anuncio con forma de noticia','b) que sea un cuento','c) que sea una ley','d) que sea una carta personal'],a:0,k:'mc-noticia-disfrazada',fuente:'Guía (Aprende): Inteligencia Artificial y anuncios',grado:'11.º',curriculo:'AÑADIDO: la Inteligencia Artificial en los anuncios no está en el programa. Se apoya en el actitudinal «Análisis y comprensión de la información» (CNB de Media, Español de 11.º, BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF)'}
];
const evalCPBankNuevo=[
  {q:'Un anuncio que ridiculiza a las personas por su fe comete una burla de tipo ___.',a:'religioso',acc:['religioso','religiosa'],k:'cp-religioso',fuente:'Guía (Aprende): Estereotipos y discriminación en los anuncios',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: conceptual de la Unidad I «Los estereotipos discriminatorios de tipo étnico, género o religioso» (BCH en Ciencias y Humanidades, pág. 9 impresa, hoja 110 del PDF) y procedimental «Causas más comunes de discriminación (étnica y Grupal)» (pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 7.º (pág. 98 impresa, hoja 94 del PDF), «estereotipo de género, sexismo y racismo»'},
  {q:'Los periódicos y las revistas que se imprimen forman lo que se llama la ___ escrita.',a:'prensa',acc:['prensa','la prensa'],k:'cp-prensa',fuente:'Guía (Aprende): Los medios: prensa, radio, televisión e internet',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: contenido a distancia «La prensa» (BCH en Ciencias y Humanidades, pág. 11 impresa, hoja 112 del PDF); CE3.3 del BTP en Administración de Empresas, «Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)» (pág. 95, hoja 95 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 9.º (pág. 173 impresa, hoja 169 del PDF), «La publicidad en la radio, periódico, internet, el cine y la TV.»'},
  {q:'Un anuncio que no se parece a ningún otro tiene la cualidad llamada ___.',a:'originalidad',acc:['originalidad','la originalidad'],k:'cp-originalidad',fuente:'Guía (Aprende): Las partes de un anuncio',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Elementos que se conjugan al realizar una imagen (color, sonido, mensaje)» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 8.º (pág. 134 impresa, hoja 130 del PDF), «originalidad, brevedad, expresividad, innovación y el eslogan» y los recursos de la publicidad gráfica y auditiva'},
  {q:'La hoja que dice, renglón por renglón, qué se ve y qué se oye en un video de 30 segundos se llama ___.',a:'guion',acc:['guion','el guion'],k:'cp-guion',fuente:'Guía (Aprende): Crear una campaña ética',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF); CE3.2 del BTP en Administración de Empresas, «elaborando y presentando ejemplos de publicidad para empresas creadas por el alumno» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'Un lenguaje que no se burla de nadie ni rebaja a ningún grupo es un lenguaje de ___.',a:'respeto',acc:['respeto','respetuoso'],k:'cp-respeto',fuente:'Guía (Aprende): Estereotipos y discriminación en los anuncios',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) y «Empatía» (pág. 11 impresa, hoja 112 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'La persona con muchos seguidores en las redes a la que una empresa le paga por recomendar un producto se llama ___.',a:'influenciador',acc:['influenciador','influenciadora','influencer'],k:'cp-influenciador',fuente:'Guía (Aprende): Redes sociales e influenciadores',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: contenido a distancia «La prensa» (BCH en Ciencias y Humanidades, pág. 11 impresa, hoja 112 del PDF); CE3.3 del BTP en Administración de Empresas, «Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)» (pág. 95, hoja 95 del PDF) · AÑADIDO: las redes sociales y los influenciadores no están en el programa'},
  {q:'Corregir lo que no quedó claro y hacer la versión final es la última etapa de una campaña: la ___.',a:'mejora',acc:['mejora','la mejora','mejorar'],k:'cp-mejora',fuente:'Guía (Aprende): Crear una campaña ética',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF); CE3.2 del BTP en Administración de Empresas, «elaborando y presentando ejemplos de publicidad para empresas creadas por el alumno» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {q:'El medio que se ve y se oye a la vez en una pantalla, en casa, es la ___.',a:'televisión',acc:['televisión','television','la televisión','la television','tele'],k:'cp-television',fuente:'Guía (Aprende): Los medios: prensa, radio, televisión e internet',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: contenido a distancia «La prensa» (BCH en Ciencias y Humanidades, pág. 11 impresa, hoja 112 del PDF); CE3.3 del BTP en Administración de Empresas, «Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)» (pág. 95, hoja 95 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 9.º (pág. 173 impresa, hoja 169 del PDF), «La publicidad en la radio, periódico, internet, el cine y la TV.»'},
  {q:'La publicidad que anuncia productos para venderlos se llama publicidad ___.',a:'comercial',acc:['comercial'],k:'cp-comercial',fuente:'Guía (Aprende): Publicidad y propaganda',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF), y procedimental de la Unidad I «Publicidad y propaganda» (pág. 10 impresa, hoja 111 del PDF); «Publicidad y Propaganda» (BTP en Administración de Empresas, pág. 97, hoja 97 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 8.º (pág. 134 impresa, hoja 130 del PDF), «publicidad según su objetivo: comercial o institucional»'},
  {q:'El nombre de quien responde por un anuncio, que suele ir al pie, es la ___.',a:'firma',acc:['firma','la firma'],k:'cp-firma',fuente:'Guía (Aprende): Las partes de un anuncio · Actividad Laboratorio: encuentra los recursos',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: actitudinal «Análisis y comprensión de la información» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF); CE3.3 del BTP en Administración de Empresas, «Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'}
];
const evalPRBankNuevo=[
  {term:'Texto persuasivo',def:'Escrito hecho para convencer a quien lo lee',k:'pr-texto-persuasivo',fuente:'Guía (Aprende): La comunicación persuasiva',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Procesos de la comunicación persuasiva» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) y contenido a distancia «El texto persuasivo» (pág. 11 impresa, hoja 112 del PDF); CE3.2 del BTP en Administración de Empresas, «Interpreta textos persuasivos y la influencia positiva y negativa que estos proporcionan a la sociedad» (pág. 95, hoja 95 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Valla',def:'Anuncio muy grande que se ve desde la carretera',k:'pr-valla',fuente:'Guía (Aprende): Los medios: prensa, radio, televisión e internet',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: contenido a distancia «La prensa» (BCH en Ciencias y Humanidades, pág. 11 impresa, hoja 112 del PDF); CE3.3 del BTP en Administración de Empresas, «Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)» (pág. 95, hoja 95 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 9.º (pág. 173 impresa, hoja 169 del PDF), «La publicidad en la radio, periódico, internet, el cine y la TV.» · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Logotipo',def:'Dibujo o letras que identifican a una marca',k:'pr-logotipo',fuente:'Guía (Aprende): Las partes de un anuncio',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: procedimental de la Unidad IV «Elementos que se conjugan al realizar una imagen (color, sonido, mensaje)» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 8.º (pág. 134 impresa, hoja 130 del PDF), «originalidad, brevedad, expresividad, innovación y el eslogan» y los recursos de la publicidad gráfica y auditiva · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Racismo',def:'Despreciar a alguien por su origen o por el color de su piel',k:'pr-racismo',fuente:'Guía (Aprende): Estereotipos y discriminación en los anuncios',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: conceptual de la Unidad I «Los estereotipos discriminatorios de tipo étnico, género o religioso» (BCH en Ciencias y Humanidades, pág. 9 impresa, hoja 110 del PDF) y procedimental «Causas más comunes de discriminación (étnica y Grupal)» (pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 7.º (pág. 98 impresa, hoja 94 del PDF), «estereotipo de género, sexismo y racismo» · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Sexismo',def:'Tratar como inferior a alguien por ser mujer o por ser hombre',k:'pr-sexismo',fuente:'Guía (Aprende): Estereotipos y discriminación en los anuncios',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: conceptual de la Unidad I «Los estereotipos discriminatorios de tipo étnico, género o religioso» (BCH en Ciencias y Humanidades, pág. 9 impresa, hoja 110 del PDF) y procedimental «Causas más comunes de discriminación (étnica y Grupal)» (pág. 10 impresa, hoja 111 del PDF) · apoyo: DCNEB de III Ciclo, Comunicación de 7.º (pág. 98 impresa, hoja 94 del PDF), «estereotipo de género, sexismo y racismo» · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Tolerancia',def:'Respetar las ideas de otros aunque no se compartan',k:'pr-tolerancia',fuente:'Guía (Aprende): Estereotipos y discriminación en los anuncios',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) y «Empatía» (pág. 11 impresa, hoja 112 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Empatía',def:'Ponerse en el lugar de la otra persona',k:'pr-empatia',fuente:'Guía (Aprende): Estereotipos y discriminación en los anuncios',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: actitudinales «Tolerancia y respeto por la opinión ajena» y «Cortesía» (BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) y «Empatía» (pág. 11 impresa, hoja 112 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'},
  {term:'Falsificación profunda',def:'Foto, voz o video fabricados que parecen reales',k:'pr-falsificacion-profunda',fuente:'Guía (Aprende): Inteligencia Artificial y anuncios',grado:'11.º',curriculo:'AÑADIDO: la Inteligencia Artificial en los anuncios no está en el programa. Se apoya en el actitudinal «Análisis y comprensión de la información» (CNB de Media, Español de 11.º, BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) · la definición es la del vocabulario de Inteligencia Artificial de la plataforma (js/data/ia-conceptos.js)'},
  {term:'Verificar',def:'Comprobar el dato en una fuente que responde',k:'pr-verificar',fuente:'Guía (Aprende): Inteligencia Artificial y anuncios',grado:'11.º',curriculo:'AÑADIDO: la Inteligencia Artificial en los anuncios no está en el programa. Se apoya en el actitudinal «Análisis y comprensión de la información» (CNB de Media, Español de 11.º, BCH en Ciencias y Humanidades, pág. 10 impresa, hoja 111 del PDF) · la definición es la del vocabulario de Inteligencia Artificial de la plataforma (js/data/ia-conceptos.js)'},
  {term:'Anuncio',def:'Mensaje breve que da a conocer un producto, un servicio o una idea',k:'pr-anuncio',fuente:'Guía (Aprende): Publicidad y propaganda',grado:'11.º',curriculo:'CNB de Media, Español de 11.º: CE1.3, «Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes» (BCH en Ciencias y Humanidades, pág. 8 impresa, hoja 109 del PDF), y procedimental de la Unidad I «Publicidad y propaganda» (pág. 10 impresa, hoja 111 del PDF); «Publicidad y Propaganda» (BTP en Administración de Empresas, pág. 97, hoja 97 del PDF) · la redacción es nuestra: el programa nombra el contenido y no lo define'}
];

// ===================== PRUEBA DE PENSAMIENTO CRÍTICO =====================
// Los dos casos son anuncios inventados que fallan en lo mismo: repiten
// un estereotipo de género, meten prisa, presionan con «todos ya» y
// callan el precio. Por eso la pauta del caso sirve para los dos.
// En las comparaciones y en las decisiones no hay partidos: la propaganda
// política solo aparece en un efecto, con un municipio inventado y sin
// tomar partido.
const critTextos={
  caso:'Caso de análisis: un anuncio para mirar con lupa',
  decision:'Toma de decisiones: ¿qué conviene hacer?',
  decisionPregunta:'¿Cuál de las dos opciones escogerías tú? Di qué se gana y qué se pierde con cada una, a quién le llega el mensaje y qué norma ética cuidarías.',
  decisionPreguntaHoja:'¿Cuál escogerías tú? Di qué se gana y qué se pierde con cada una y qué norma ética cuidarías.',
  comparacionPregunta:'1. ¿Qué es cada uno: publicidad o propaganda? 2. ¿En qué se parecen? 3. ¿En qué detalle se nota la diferencia?'
};
const critCaseBank=[
  {k:'ca-bebida',txt:'Un anuncio inventado de la bebida Fuerzón dice: «Solo los hombres de verdad toman Fuerzón. ¡Últimas botellas, compra hoy! Todos tus amigos ya la tienen». El anuncio no dice qué contiene la bebida ni cuánto cuesta.'},
  {k:'ca-academia',txt:'Un volante inventado de la academia Triunfa dice: «Las muchachas listas aprenden corte y confección, no mecánica. ¡Solo quedan cinco cupos, inscríbete hoy! Todas tus vecinas ya vinieron». El volante no dice cuánto cuesta el curso ni cuánto dura.'}
];
const critCaseQuestions=[
  '1. ¿Qué quiere este mensaje de quien lo lee, y quién lo paga?',
  '2. ¿Qué estereotipo repite?',
  '3. ¿Con qué frases presiona para que decidas sin pensar?',
  '4. ¿Qué no dice? Reescríbelo sin estereotipo y sin presión.'
];
const critCaseGuides=[
  'Quiere que el lector pague por lo que ofrece: es publicidad, y la paga quien vende.',
  'Un estereotipo de género: reparte lo que «deben» hacer los hombres o las mujeres.',
  'Con la prisa («hoy», «últimas», «solo quedan») y con la presión del grupo («todos ya», «todas ya»).',
  'No dice el precio ni lo que de verdad ofrece. La reescritura es abierta: se valora que siga anunciando lo mismo, que no deje fuera ni rebaje a nadie y que dé los datos que faltan.'
];
const critErrorBank=[
  {k:'er-vender-apoyar',txt:'"La propaganda es el mensaje que busca vender un producto. Y la publicidad es la que pide el voto para un partido".',g1:'la que busca vender un producto o un servicio es la publicidad.',g2:'la que pide apoyo para una idea, una causa o un grupo es la propaganda.'},
  {k:'er-eslogan-radio',txt:'"El eslogan es el dibujo que acompaña a un anuncio. Y en la radio, los anuncios convencen sobre todo con sus colores".',g1:'el eslogan es la frase corta que resume el mensaje; el dibujo es la imagen.',g2:'en la radio no se ve nada: se convence con la voz, la música y los efectos de sonido.'}
];
const critDecisionBank=[
  'Tu grado quiere que el barrio separe la basura. Tienen una cartulina reciclada, marcadores y permiso para usar dos minutos el altoparlante de la comunidad. Dudan entre hacer un afiche para la pulpería o una cuña de 20 segundos para el altoparlante. Solo alcanza el tiempo para una de las dos.',
  'Tu equipo inventó un emprendimiento: una venta de pan de casa. Para anunciarlo, un compañero propone escribir «el mejor pan del país, recomendado por los médicos», aunque ningún médico lo ha dicho. Otra compañera propone decir solo lo que es cierto: «pan de casa, horneado cada mañana». Hay que escoger una de las dos frases.'
];
const critDecisionGuide='No hay una sola respuesta correcta. Se valora que el alumno diga qué se gana y qué se pierde con cada opción (por ejemplo: el afiche se queda a la vista y se puede volver a leer, pero solo lo ve quien pasa; la cuña llega a quien no lee, pero pasa y se va; exagerar llama la atención, pero es engañar y se pierde la confianza), que piense a quién le llega el mensaje y que nombre al menos una norma ética: decir la verdad, respetar a todos, no copiar.';
const critCompareBank=[
  {k:'co-helados-biblioteca',a:'«Un rótulo dice: "Helados Copito, frescura en cada cucharada. Pídelos en el parque"».',b:'«Otro rótulo dice: "Firma por la biblioteca del barrio. Que nadie se quede sin leer"».',ga:'es publicidad: busca que compres un producto.',gb:'es propaganda: busca que apoyes una causa.',gr:'Los dos quieren convencer con una frase corta y fácil de recordar. Se diferencian en lo que piden: uno, una compra; el otro, un apoyo.'},
  {k:'co-puente-zapateria',a:'«En la cancha, una manta dice: "Súmate al comité que pide el puente peatonal. Reunión el sábado, a las ocho"».',b:'«En la misma cancha, otra manta dice: "Zapatería El Paso: estrena hoy, paga en dos partes. Frente al parque"».',ga:'es propaganda: busca que te sumes a una causa.',gb:'es publicidad: busca que compres un producto.',gr:'Las dos usan una manta, pocas palabras y un llamado a hacer algo. Se diferencian en que la primera no vende nada y la segunda sí.'}
];
const critCauseBank=[
  {k:'cau-sin-publico',cause:'Un equipo hace su afiche sin pensar a quién le va a hablar.',guide:'El afiche no le llega a nadie en particular: usa palabras o dibujos que la gente no entiende o que no le interesan.'},
  {k:'cau-rebaja-falsa',cause:'Una tienda inventada anuncia una rebaja que no existe.',guide:'Los clientes llegan, descubren el engaño y dejan de confiar en esa tienda.'},
  {k:'cau-reenviar',cause:'Una persona reenvía un video dudoso sin comprobar de dónde salió.',guide:'El video falso se riega, más gente lo cree y después cuesta mucho desmentirlo.'},
  {k:'cau-juguetes',cause:'Un anuncio de juguetes muestra siempre a las niñas cocinando y a los niños construyendo.',guide:'Quien lo ve muchas veces puede creer que cada oficio es solo para unos, y eso limita lo que cada quien se atreve a soñar.'},
  {k:'cau-ensenar-boceto',cause:'Antes de pintar el cartel final, un equipo enseña su boceto a otro grado y anota lo que no se entendió.',guide:'Corrigen a tiempo y el cartel final se entiende mejor.'}
];
const critEffectBank=[
  {k:'ef-tonada',effect:'Semanas después, medio barrio todavía tararea la tonada de un anuncio.',guide:'La melodía era pegajosa y el anuncio se repitió muchas veces.'},
  {k:'ef-nadie-leyo',effect:'Casi nadie leyó el cartel de la jornada de limpieza.',guide:'Tenía demasiado texto en letra pequeña y ninguna imagen que llamara la atención.'},
  {k:'ef-voltean-botes',effect:'Después de la campaña «Barrio sin criaderos», más vecinos voltearon sus botes y sus llantas.',guide:'El mensaje decía con claridad qué paso tocaba y por qué, y se repitió toda la semana por la radio comunitaria.'},
  {k:'ef-piden-disculpas',effect:'Una empresa inventada retiró su anuncio y pidió disculpas.',guide:'El anuncio se burlaba de un grupo de personas y la gente reclamó.'},
  {k:'ef-se-arrepintio',effect:'Marcos compró un teléfono que no necesitaba y a los dos días se arrepintió.',guide:'Le metieron prisa («se acaban hoy») y él no se detuvo a pensar ni a comparar.'},
  {k:'ef-preguntas-al-foro',effect:'En Valle Sereno, un municipio inventado, los vecinos llegaron al foro con preguntas concretas para los dos candidatos.',guide:'Leyeron la propaganda de los dos lados con ojo crítico: buscaron qué proponía cada uno y cómo pensaba cumplirlo.'},
  {k:'ef-clientes-vuelven',effect:'El puesto de jugos de un grupo de estudiantes ganó clientes que vuelven cada semana.',guide:'Su anuncio no infló nada y el jugo salió tal como lo anunciaban.'}
];

// ===================== LABORATORIO =====================
// «El taller del mensaje». Cinco paneles; el guion está en
// js/publicidad-propaganda-propio.js. Nada de lo que el alumno escribe se
// guarda ni sale del aparato, y en ningún sitio se le pide un dato
// personal. Al fallar, el panel no dice la respuesta: dice en qué fijarse
// (las `pista`). El porqué se lee solo al acertar.
//
// PANEL 1, ¿publicidad, propaganda o solo informa? `mensajes` trae el
// mensaje, lo que es (`es`, el id de `clases`) y por qué.
//
// PANEL 2, encuentra los recursos. Cada anuncio se muestra en `partes`
// sin rótulo; el panel pide una por una las de `pide` y el alumno toca.
//
// PANEL 3, detecta el estereotipo. Primero dice de qué tipo es; luego
// escoge, entre tres versiones, la que anuncia lo mismo con respeto.
// `vigila` son las palabras del estereotipo: si el alumno escribe su
// propia versión, el revisor solo mira si siguen ahí y cuenta palabras.
//
// PANEL 4, pregúntale al mensaje. Cada caso trae una de las preguntas de
// la lectura crítica y tres respuestas.
//
// PANEL 5, tu plan de campaña ética. Lo escribe el alumno. El revisor
// cuenta (palabras del eslogan, palabras del texto, normas marcadas) y
// no pone nota. `plan.lista` es lo que revisa él mismo.
const laboratorioMensaje={
  clases:[
    {id:'publicidad',nombre:'Publicidad',breve:'quiere que compres o pagues'},
    {id:'propaganda',nombre:'Propaganda',breve:'quiere que apoyes una idea, una causa o a un grupo'},
    {id:'informa',nombre:'Solo informa',breve:'da un dato y no busca convencerte'}
  ],
  pistaClase:'Fíjate en lo que el mensaje quiere de ti: ¿que pagues por algo, que apoyes algo o solo que te enteres?',
  mensajes:[
    {txt:'«Librería El Lápiz: forramos tus cuadernos mientras esperas. Frente a la escuela.»',es:'publicidad',porque:'Quiere que pagues por un servicio: forrar los cuadernos.'},
    {txt:'«Vecino: el camión de la basura pasará el martes y no el lunes.»',es:'informa',porque:'Da un dato para que te enteres. No te pide comprar ni apoyar nada.'},
    {txt:'«Di no al maltrato animal. Firma hoy la petición del barrio.»',es:'propaganda',porque:'Quiere que apoyes una causa con tu firma. No vende nada.'},
    {txt:'«Vota por la planilla Semilla para el gobierno estudiantil. ¡Recreos con deporte para todos!»',es:'propaganda',porque:'Pide tu voto para un grupo: es propaganda electoral, en pequeño.'},
    {txt:'«Baleadas El Comal Feliz: las de siempre, ahora con servicio a domicilio.»',es:'publicidad',porque:'Quiere que compres un producto: las baleadas.'},
    {txt:'«La reunión de padres de familia será el viernes a las dos de la tarde.»',es:'informa',porque:'Solo avisa el día y la hora. No intenta convencer.'},
    {txt:'«Cuidar el bosque es cuidar el agua. Súmate a la brigada contra incendios.»',es:'propaganda',porque:'Defiende una idea y pide que te sumes a una causa.'},
    {txt:'«Barbería El Buen Corte: martes, dos cortes por el precio de uno.»',es:'publicidad',porque:'Quiere que pagues por un servicio, y te tienta con una oferta.'},
    {txt:'«Con el Partido Colmena, Valle Sereno avanza. Este domingo, marca la colmena.»',es:'propaganda',porque:'Pide el voto para un partido: es propaganda política. El partido y el municipio son inventados.'},
    {txt:'«Estrena tu bicicleta Viento: llévatela hoy y págala en cuotas.»',es:'publicidad',porque:'Quiere que compres un producto: la bicicleta.'}
  ],
  recursos:[
    {id:'eslogan',nombre:'el eslogan',pide:'Toca el eslogan.',pista:'El eslogan es la frase corta que podrías repetir de memoria. No te manda a hacer nada: se te queda pegada.'},
    {id:'imagen',nombre:'la imagen',pide:'Toca la imagen.',pista:'La imagen es lo que se dibuja o se fotografía. Busca la parte que describe lo que se ve.'},
    {id:'color',nombre:'el color',pide:'Toca el color.',pista:'Busca la parte que habla del fondo y de las letras, no de lo que está dibujado.'},
    {id:'sonido',nombre:'el sonido',pide:'Toca el sonido.',pista:'El sonido es lo que se oye además de las palabras: la música y los efectos.'},
    {id:'llamado',nombre:'lo que pide hacer',pide:'Toca lo que el anuncio te pide hacer.',pista:'Busca la parte que te da una orden o una invitación: suele empezar con un verbo.'},
    {id:'firma',nombre:'la firma',pide:'Toca la firma: quién responde por el anuncio.',pista:'La firma suele ir al final y es un nombre, no una frase que convence.'}
  ],
  anuncios:[
    {titulo:'Afiche de una campaña del barrio',nota:'Ejemplo nuestro: la junta y la colonia son inventadas.',partes:[{txt:'Se ve: una gota de agua con cara sonriente que cae en un balde.',es:'imagen'},{txt:'Fondo celeste y letras blancas, grandes.',es:'color'},{txt:'«Cada gota cuenta»',es:'eslogan'},{txt:'«Cierra la llave mientras te enjabonas.»',es:'llamado'},{txt:'Junta de Agua de la colonia Las Brisas',es:'firma'}],pide:['eslogan','imagen','llamado','firma','color']},
    {titulo:'Cuña de radio de un refresco',nota:'Ejemplo nuestro: el producto es inventado.',partes:[{txt:'Se oye: un timbre de recreo, risas y una tonada alegre de marimba.',es:'sonido'},{txt:'Voz: «¡Tamarindín, el sabor de tu recreo!»',es:'eslogan'},{txt:'Voz: «Pídelo en la pulpería.»',es:'llamado'},{txt:'Voz: «Es un producto de Refrescos Tamarindín.»',es:'firma'}],pide:['sonido','eslogan','firma','llamado']},
    {titulo:'Rótulo de una tienda',nota:'Ejemplo nuestro: la tienda es inventada.',partes:[{txt:'«Corre más, paga menos»',es:'eslogan'},{txt:'Se ve: un par de tenis que deja una estela, como si volara.',es:'imagen'},{txt:'Fondo negro y letras anaranjadas.',es:'color'},{txt:'«Pruébatelos hoy, frente al parque.»',es:'llamado'},{txt:'Tienda Zancada',es:'firma'}],pide:['color','llamado','eslogan','imagen','firma']}
  ],
  tipos:[
    {id:'genero',nombre:'De género',breve:'reparte papeles a mujeres y a hombres'},
    {id:'etnico',nombre:'Étnico',breve:'rebaja a un pueblo por su origen'},
    {id:'religioso',nombre:'Religioso',breve:'rebaja a alguien por su fe'},
    {id:'ninguno',nombre:'Ninguno',breve:'no rebaja a nadie'}
  ],
  pistaTipo:'Fíjate en a quién deja mal parado el mensaje, o a quién le reparte un papel fijo: ¿por ser mujer u hombre, por su pueblo de origen, por su fe? Si no rebaja a nadie, no hay estereotipo.',
  pistaVersion:'Fíjate si la nueva versión todavía reparte papeles o deja a alguien fuera. La buena anuncia lo mismo y le habla a todos.',
  estereotipos:[
    {txt:'«Cuadernos Lince: letra bonita para las niñas, cuentas rápidas para los niños.»',tipo:'genero',porque:'Reparte un talento a las niñas y otro a los niños, como si no pudieran tener los dos.',vigila:['para las niñas','para los niños'],versiones:[{txt:'«Cuadernos Lince: letra bonita para ellas, cuentas rápidas para ellos.»',ok:false},{txt:'«Cuadernos Lince: para tu letra bonita y tus cuentas rápidas.»',ok:true},{txt:'«Cuadernos Lince: los niños también pueden tener letra bonita, a veces.»',ok:false}]},
    {txt:'Un anuncio de radio de la ferretería El Clavo imita en burla la manera de hablar de un pueblo indígena, para decir que «hasta ellos» entienden sus precios.',tipo:'etnico',porque:'Usa a un pueblo como chiste y lo trata como si entendiera menos.',vigila:['hasta ellos'],versiones:[{txt:'Dejar la imitación, pero más corta.',ok:false},{txt:'Cambiar la imitación por la de otro pueblo.',ok:false},{txt:'Decir con voz clara: «Ferretería El Clavo: precios fáciles de entender para todos».',ok:true}]},
    {txt:'«Pulpería La Esquina: pan caliente desde las seis de la mañana. Los esperamos.»',tipo:'ninguno',porque:'Anuncia su pan y su horario. No rebaja ni deja fuera a nadie: no hay nada que reescribir.',vigila:[],versiones:[]},
    {txt:'Un volante de la librería Página Nueva dice: «No seas como los de esa iglesia, que no leen nada».',tipo:'religioso',porque:'Se burla de un grupo de personas por su fe para vender libros.',vigila:['esa iglesia'],versiones:[{txt:'«En Página Nueva hay un libro para cada lector. Ven a buscar el tuyo.»',ok:true},{txt:'«No seas como los de la otra iglesia, que tampoco leen.»',ok:false},{txt:'«Los de esa iglesia también pueden venir, si quieren aprender.»',ok:false}]},
    {txt:'«Juguetería Trompo: cocinitas para ellas, herramientas para ellos.»',tipo:'genero',porque:'Decide con qué debe jugar cada quien según sea niña o niño.',vigila:['para ellas','para ellos'],versiones:[{txt:'«Juguetería Trompo: las niñas también pueden mirar las herramientas.»',ok:false},{txt:'«Juguetería Trompo: muñecas para ellas, carritos para ellos.»',ok:false},{txt:'«Juguetería Trompo: cocinitas y herramientas para quien quiera jugar.»',ok:true}]},
    {txt:'Un afiche de turismo muestra a las personas de un pueblo afrohondureño solo bailando, como si no hicieran nada más.',tipo:'etnico',porque:'Reduce a todo un pueblo a una sola imagen, aunque sea una imagen alegre.',vigila:['solo bailando'],versiones:[{txt:'Mostrarlas también en sus oficios y estudios: maestras, pescadores, médicas, estudiantes.',ok:true},{txt:'Mostrarlas bailando con trajes más vistosos.',ok:false},{txt:'Quitarlas del afiche para no tener problemas.',ok:false}]}
  ],
  preguntas:[
    {mensaje:'Una revista publica «Diez consejos para dormir mejor». Ocho de los diez mencionan el colchón Nubecita.',pregunta:'¿Quién lo paga, lo más probable?',opciones:[{txt:'Los lectores de la revista',ok:false},{txt:'Quien fabrica el colchón Nubecita',ok:true},{txt:'Nadie: es un consejo desinteresado',ok:false}],pista:'Fíjate en qué nombre se repite una y otra vez, y pregúntate a quién le conviene.',porque:'Cuando un «consejo» repite el nombre de un producto, casi siempre lo paga quien lo vende.'},
    {mensaje:'«Si de verdad quieres a tu barrio, firma hoy la hoja del Movimiento Aurora.»',pregunta:'¿Qué quiere de mí?',opciones:[{txt:'Que compre una hoja',ok:false},{txt:'Que me entere de una noticia',ok:false},{txt:'Mi firma, es decir, mi apoyo a ese grupo',ok:true}],pista:'Fíjate en el verbo que te da la orden: ahí está lo que el mensaje espera de ti.',porque:'Pide una firma. Y fíjate en la trampa: da a entender que quien no firma no quiere a su barrio. El movimiento es inventado.'},
    {mensaje:'«Crema Lunita: piel perfecta en tres días.»',pregunta:'¿Qué no dice?',opciones:[{txt:'De qué está hecha, a quién le sirve y cuánto cuesta',ok:true},{txt:'Cómo se llama la crema',ok:false},{txt:'Cuántos días promete',ok:false}],pista:'Repasa lo que sí dice (el nombre, la promesa, el plazo) y busca lo que te haría falta saber antes de pagar.',porque:'Promete mucho y calla lo que necesitas para decidir: ingredientes, precio y si le sirve a toda piel.'},
    {mensaje:'Te llega un audio con la voz de un locutor conocido que ofrece duplicar tu dinero «si lo envías hoy».',pregunta:'¿Quién lo hizo y cómo lo compruebo?',opciones:[{txt:'Lo hizo el locutor: se le reconoce la voz',ok:false},{txt:'No se sabe quién lo hizo: busco si el locutor lo dijo en su programa o en su cuenta oficial',ok:true},{txt:'No importa quién lo hizo si la oferta es buena',ok:false}],pista:'Una voz se puede fabricar. Fíjate por dónde te llegó el audio y si hay un sitio donde el dueño de esa voz responda por él.',porque:'Reconocer la voz ya no basta. Se comprueba en una fuente que responde: su programa o su cuenta oficial. Y nadie duplica dinero.'},
    {mensaje:'Una página con aspecto de noticiero titula «Descubren la bebida que quita el cansancio». Al final hay un botón que dice «Comprar».',pregunta:'¿Quién lo paga, lo más probable?',opciones:[{txt:'Un periodista que investigó',ok:false},{txt:'Los científicos que la descubrieron',ok:false},{txt:'Quien vende la bebida',ok:true}],pista:'Fíjate en lo que hay al final de la página: una noticia de verdad no termina así.',porque:'Es publicidad con disfraz de noticia: informa poco y termina vendiendo.'},
    {mensaje:'«Plan Pulso: internet ilimitado*.» El asterisco lleva a un renglón diminuto al pie.',pregunta:'¿Qué no dice, a simple vista?',opciones:[{txt:'El nombre del plan',ok:false},{txt:'Las condiciones que esconde la letra pequeña',ok:true},{txt:'Que se trata de internet',ok:false}],pista:'Fíjate en el asterisco: ¿adónde te manda?',porque:'Lo importante está en la letra pequeña: hasta dónde llega de verdad lo «ilimitado».'}
  ],
  plan:{
    tipos:[{id:'causa',nombre:'Una causa de mi comunidad',breve:'no vende nada: pide un cambio',pide:'Escribe qué quieres que cambie en tu comunidad.'},{id:'emprendimiento',nombre:'Un emprendimiento inventado',breve:'un producto o servicio que imaginas',pide:'Escribe qué producto o servicio inventado vas a anunciar.'}],
    formatos:[{id:'afiche',nombre:'Afiche',breve:'se ve: imagen y pocas palabras',pide:'Describe tu afiche: qué se ve, qué colores usas y qué palabras lleva.',tope:30,aviso:'Un afiche se lee de pasada: entre menos palabras, mejor.'},{id:'cuna',nombre:'Cuña de radio de 20 segundos',breve:'solo se oye',pide:'Escribe lo que dice la voz y, entre paréntesis, lo que se oye de fondo.',tope:0,aviso:'Léela en voz alta con un reloj: tiene que caber en 20 segundos sin correr.'},{id:'guion',nombre:'Guion de 30 segundos',breve:'se ve y se oye',pide:'Escribe, renglón por renglón, qué se ve y qué se oye.',tope:0,aviso:'Actúalo con un reloj: tiene que caber en 30 segundos sin correr.'}],
    palabrasEslogan:8,
    normas:['Digo la verdad: no prometo lo que no se puede cumplir.','No me burlo de nadie ni rebajo a ningún grupo.','No copio el eslogan ni la imagen de otro.','Digo quién firma el mensaje.','No meto prisa ni miedo para convencer.','No uso el nombre, la foto ni la voz de nadie sin su permiso.'],
    pasos:['Idea: qué quieres lograr, a quién le hablas y con qué eslogan.','Boceto: el dibujo rápido del afiche o el primer borrador del texto.','Prueba: enséñalo a tres compañeros y anota qué entendieron.','Mejora: corrige lo que no se entendió y haz la versión final.'],
    materiales:'Te basta con papel, lápices de color y cartulina reciclada. Si hay un celular, sirve para grabar la cuña o el video; si no, se lee o se actúa en vivo.',
    lista:['Se entiende qué quiero que haga la gente.','Sé a quién le hablo.','Mi eslogan es corto y es mío.','Todo lo que digo es cierto.','Nadie queda fuera ni rebajado.','Dice quién firma.','Lo probé con mis compañeros y lo mejoré.']
  }
};
