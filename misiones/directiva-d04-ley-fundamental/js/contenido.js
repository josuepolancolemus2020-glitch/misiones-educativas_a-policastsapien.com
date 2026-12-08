/* ============================================================
   M.E.T.A.S · Misión «D04 · Ley Fundamental de Educación, su
   Reglamento General y el Reglamento de Centros Educativos»
   · CONTENIDO
   ------------------------------------------------------------
   Aquí solo hay datos: lo que la misión dice, pregunta y guarda. Ni
   una función. Quien pinta las pantallas, lleva el XP y arma el examen
   es el motor compartido (js/motor-mision.js). El laboratorio, el
   diagnóstico y el panel de «qué falta para el 100 %» los pinta
   js/d04-ley-fundamental-propio.js con los datos de aquí.

   Para corregir un dato de esta misión se toca ESTE archivo y nada más.

   ► PARA QUIÉN ES. Para el docente que se prepara para el Concurso de
     Directiva Docente. Es una Misión del maestro: se abre desde la
     Zona Docente (js/tools/formacion-docente.js, área «directiva») y
     lleva el candado de js/solo-docente.js. No está en el catálogo del
     alumno (js/data/misiones.js) ni en ninguna ruta: lo vigila
     `_dev/verifica-directiva-d04.js`. Se habla de usted.

   ► DE DÓNDE SALE CADA COSA. De TRES normas, guardadas en `_dev/leyes/`:
     · «la Ley»: Ley Fundamental de Educación, Decreto No. 262-2011, La
       Gaceta No. 32,754 del 22 de febrero de 2012
       (`ley-fundamental-educacion-decreto-262-2011.pdf`, 15 páginas).
       Es un ESCANEO sin capa de texto: se lee en la imagen.
     · «el Reglamento General»: Reglamento General de la Ley Fundamental
       de Educación, Acuerdo Ejecutivo No. 1358-SE-2014, La Gaceta No.
       33,533 del 17 de septiembre de 2014
       (`reglamento-general-lfe-acuerdo-1358-se-2014.pdf`, 19 páginas).
     · «el Reglamento de Centros»: Reglamento de Centros Educativos,
       Acuerdo Ejecutivo No. 1361-SE-2014, la misma Gaceta
       (`reglamento-centros-educativos-acuerdo-1361-se-2014.pdf`, 9
       páginas; el pie impreso va de A. 174 a A. 182).
     Cada dato se miró en la imagen de la página (pdftoppm), no en la
     capa de texto, que mezcla las dos columnas. Cada pregunta lleva en
     `norma` la norma, el artículo y la página del PDF («Ley, art. 16,
     pág. 5»). La página es la hoja del PDF, no el pie de La Gaceta. La
     sonda comprueba que cada página citada sea la de ese artículo.

   ► LAS PALABRAS DEL IMPRESO, COMO ESTÁN. No se corrigen:
     · Reglamento de Centros, art. 7: «Los Centros educativos, se
       clasifican:», con coma. En el numeral 2, inciso e), «Fronterizos»
       y en el numeral 4, inciso g), «Especialidades» van sin punto y
       coma.
     · Reglamento General, art. 140, inciso c): «Proyecto Educativo
       Institucional». El art. 145 del mismo reglamento escribe
       «Proyecto Educativo de Centro (PEC)». La misión no dice si son
       lo mismo.
     · El consejo del centro tiene tres escrituras: «Consejo Escolar de
       Desarrollo» (Reglamento de Centros, art. 72), «Consejos de
       Desarrollo del Centro Educativo» (Ley, art. 16) y «Consejo
       Escolar de Desarrollo del Centro Educativo (CED)» (Reglamento
       General, arts. 140 y 145). Cada una se cita donde está.
     · Ley, art. 16: «omitan», no «emitan».
     · Reglamento de Centros, art. 7, numeral 5: «Jornada doble»; el
       art. 15 define la «Jornada extendida» y después escribe «jornada
       doble o extendida». Los arts. 11 y 12 escriben «Centro educativo
       urbano en Zona Rural»; el art. 7 escribe «Rurales».

   ► LO QUE NO ESTÁ EN LAS TRES NORMAS NO SE AFIRMA. El inciso c) del
     art. 140 nombra el Consejo de Maestros como vía por la que el
     docente aporta ideas y sugerencias: no dice cómo se integra ni
     qué funciones tiene, y la misión no lo inventa. El gobierno
     escolar de los educandos (Reglamento de Centros, art. 75) y la
     participación de la comunidad (art. 72) se regulan en reglamentos
     que no están entre las fuentes: van como fuente pendiente.

   ► LO QUE ES DE OTRA MISIÓN NO SE REPITE. Las trece funciones del
     art. 65 del Reglamento de Centros son de D09. El PEC, el POA y el
     PCC son de D08. La participación comunitaria amplia es de D11. El
     currículo es de D13. Los manuales del SACE son de D10. La misión
     «La Ley Fundamental de Educación en el aula» mira la Ley desde el
     aula; esta, desde la dirección.

   ► LA GRATUIDAD TIENE DOS ARTÍCULOS Y NO DICEN LO MISMO. La
     prohibición de exigir contribuciones está en la Ley, art. 7. El
     Reglamento de Centros, art. 8, dice que el centro oficial es
     gratuito y que esa condición «no excluye las aportaciones
     financieras». Se enseñan las dos frases, cada una con su artículo.

   ► TODOS los casos y situaciones son inventados para esta misión. El
     «Centro de Educación Básica Cerro de Tinta» del laboratorio no
     existe. No hay ningún dato de una persona ni de un centro real.

   ► PARA EL QUE EDITE: `_dev/genera-campeonisimo.js` y
     `_dev/genera-materia.js` leen este archivo como texto y buscan
     los bancos por su declaración. Por eso en estos comentarios no se
     escribe una declaración de ejemplo.
   ============================================================ */

// ===================== TEXTOS DE LA MISIÓN =====================
const TEXTOS={
  titulo:'Ley Fundamental de Educación, su Reglamento General y el Reglamento de Centros Educativos',
  emoji:'🏛️',
  materia:'Directiva Docente',
  confeti:['#6d28d9','#a78bfa','#b45309','#f59e0b','#fde68a'],
  impresion:{acento:'#6d28d9',fondo:'#f3eeff'},
  rutaEtiqueta:'Secuencia',
  widgetIdentifica:{paso:'Situación',fin:'🎉 ¡Todas las situaciones resueltas!'},
  tareaIdentifica:['Copie cada situación en su cuaderno. Escriba al lado qué norma y qué artículo la resuelven, con sus palabras impresas y su página.','<strong>Ejemplo:</strong> En un centro oficial piden una cuota para matricular. → <span style="color:var(--jade);font-weight:700;">«Queda prohibida cualquier exigencia de contribuciones económicas o en especie por parte de los docentes o autoridades educativas» (Ley, art. 7, pág. 2)</span>'],
  tareaClasifica:{instruccion:'Copie la siguiente tabla en su cuaderno y complétela con cada situación.',columnas:['Situación','¿Qué dice la norma?','Norma, artículo y página','¿A quién nombra el texto?','¿Qué queda escrito?']},
  diploma:['Todavía falta: vuelva a la sección Aprende y repita el diagnóstico.','Va por buen camino. Repase los componentes, los niveles y las siete clasificaciones.','Ya domina lo principal. Ahora vaya por las palabras exactas del impreso.','Muy bien. Repase lo que falló hasta que no falle nada.','¡Domina la Ley, su Reglamento General y el Reglamento de Centros! Siga con la próxima misión.']
};

// ===================== IDENTIDAD Y GUARDADO =====================
const SAVE_KEY='directiva_d04_ley_fundamental_v1';
const MXP=200;
// Quince secciones con estrella: las catorce de antes y «Afianza lo
// aprendido», que la gana al terminar sus actividades. `MXP` no sube:
// ya era un tope por debajo de lo que la misión reparte, y subirlo le
// bajaría la constancia a quien ya había llegado.
const TOTAL_SECTIONS=15;

// ===================== LOGROS =====================
const ACHIEVEMENTS={
  primer_quiz:{icon:'📝',label:'Primer quiz de las tres normas superado'},
  flash_master:{icon:'🃏',label:'Todas las tarjetas de las tres normas exploradas'},
  clasif_pro:{icon:'🗂️',label:'Distingue lo que dice cada norma de lo que queda pendiente'},
  id_master:{icon:'🔍',label:'Buen ojo para la palabra exacta'},
  reto_hero:{icon:'🏆',label:'Reto de las tres normas superado'},
  nivel3:{icon:'🏫',label:'¡Domina la estructura y los tipos de centro! Nivel 3'},
  nivel5:{icon:'📅',label:'¡Domina la gratuidad y los doscientos días! Nivel 6'},
  widgets_master:{icon:'🧩',label:'Orden, artículo y clasificación: dominado'}
};

// ===================== NIVELES =====================
const lvls=[{t:0,n:'Aspirante 🌱'},{t:25,n:'Conoce las tres normas 📜'},{t:55,n:'Ubica el sistema 🧩'},{t:90,n:'Clasifica su centro 🏫'},{t:130,n:'Sabe quién gobierna 🤝'},{t:165,n:'Cuida la gratuidad 🎁'},{t:190,n:'Listo para dirigir 🏛️'}];

// ===================== TARJETAS =====================
// Cada tarjeta dice la norma, el artículo y la página del PDF.
const fcData=[
  {w:'Las tres normas de esta misión',a:'📜 <strong>La Ley Fundamental de Educación</strong> (Decreto No. 262-2011, La Gaceta No. 32,754 del 22 de febrero de 2012), su <strong>Reglamento General</strong> (Acuerdo Ejecutivo No. 1358-SE-2014) y el <strong>Reglamento de Centros Educativos</strong> (Acuerdo Ejecutivo No. 1361-SE-2014). Los dos reglamentos salieron en La Gaceta No. 33,533 del 17 de septiembre de 2014. <em>Ley, encabezado, pág. 1; Reglamento General, encabezado, pág. 1; Reglamento de Centros, encabezado, pág. 1.</em>'},
  {w:'¿Qué conforma el Sistema Nacional de Educación?',a:'🧩 <strong>Tres componentes:</strong> «1) Educación Formal; 2) Educación No Formal; y, 3) Educación Informal.» Son interdependientes y ofrecen opciones formativas diferentes y complementarias. <em>Ley, art. 15, pág. 5.</em>'},
  {w:'Educación No Formal',a:'🛠️ <strong>Se orienta a satisfacer necesidades educativas específicas o diferentes</strong> a las que atiende la Educación Formal. Comprende: educación inicial, formación técnico profesional, educación vocacional y educación para la satisfacción de las necesidades básicas. <em>Ley, arts. 17 y 25, págs. 5 y 6.</em>'},
  {w:'Educación Informal',a:'🌱 <strong>«Es todo conocimiento libre y espontáneamente adquirido»,</strong> proveniente de la familia, personas, entidades, medios masivos de comunicación y otros no estructurados. Se desarrolla a lo largo de la vida. <em>Ley, art. 19, pág. 5.</em>'},
  {w:'Los niveles de la Educación Formal',a:'🪜 <strong>Cuatro:</strong> «1) Educación Pre-básica; 2) Educación Básica; 3) Educación Media; y, 4) Educación Superior.» <em>Ley, art. 20, pág. 6.</em>'},
  {w:'Educación Pre-básica',a:'🧸 <strong>Es gratuita y obligatoria.</strong> Su cobertura corresponde a educandos entre las edades de referencia de cuatro (4), cinco (5) y seis (6) años. Para ingresar a la básica se requiere, donde existen condiciones de cobertura, haber cursado al menos un (1) año de pre-básica. <em>Ley, art. 21, pág. 6.</em>'},
  {w:'Educación Básica',a:'📘 <strong>Es gratuita y obligatoria. Consta de nueve (9) años,</strong> con edades de referencia desde los seis (6) a los catorce (14) años, y se divide en tres (3) ciclos secuenciales y continuos de tres (3) años cada uno. Además de la evaluación anual, cada ciclo será evaluado como un todo. <em>Ley, art. 22, pág. 6.</em>'},
  {w:'Educación Media',a:'🎓 <strong>Es gratuita y obligatoria.</strong> Ofrece la experiencia formativa para incorporarse al mundo del trabajo y/o proseguir estudios en el nivel superior. Comprende las edades de referencia entre los quince (15) a los diecisiete (17) años. <em>Ley, art. 23, pág. 6.</em>'},
  {w:'¿En qué se organiza el sistema, según el Reglamento General?',a:'🗂️ <strong>En componentes, niveles y modalidades.</strong> «a. Componentes: Educación Formal, Educación No Formal y Educación Informal; b. Niveles: Pre básica, básica, media y superior; y, c. Modalidades: Como opciones curriculares para dar respuesta a requerimientos específicos de formación.» <em>Reglamento General, art. 23, pág. 5.</em>'},
  {w:'¿Qué es el centro educativo para el sistema?',a:'🏫 <strong>Su base.</strong> «Los Centros Educativos constituyen la base del Sistema Nacional de Educación, con la participación del personal directivo, docente, educandos, padres de familia y la comunidad en su área de influencia.» <em>Ley, art. 44, pág. 10.</em>'},
  {w:'¿Con cuántos criterios clasifica los centros el artículo 7?',a:'🔢 <strong>Con siete:</strong> por su Administración, por su ubicación, por el nivel que atienden, por su Modalidad, por la Jornada de Trabajo, por los educandos que atiende y por la forma de entrega. El artículo empieza así, con su coma: «Los Centros educativos, se clasifican:». <em>Reglamento de Centros, art. 7, pág. 2.</em>'},
  {w:'Centro oficial',a:'🏛️ <strong>«Son centros oficiales los sostenidos con fondos provenientes del sistema tributario nacional,</strong> en los que la educación que se imparte es gratuita.» <em>Reglamento de Centros, art. 8, pág. 2.</em>'},
  {w:'Centro no gubernamental',a:'🏢 <strong>El fundado y administrado por una persona natural o jurídica</strong> a quien el Estado ha conferido autorización de funcionamiento. <em>Reglamento de Centros, art. 8, pág. 2.</em>'},
  {w:'Los centros, por su ubicación',a:'📍 <strong>Cinco clases:</strong> urbanos; urbanos en zonas vulnerables; rurales en zonas con facilidades de comunicación; rurales en zonas aisladas; y fronterizos. <em>Reglamento de Centros, art. 7, numeral 2, pág. 2.</em>'},
  {w:'Centro en Zona Fronteriza',a:'🧭 <strong>El que se encuentra a una distancia máxima de diez (10) kilómetros,</strong> medidos en línea recta, de la línea fronteriza oficial del Estado de Honduras con las Repúblicas de Nicaragua, El Salvador y Guatemala. <em>Reglamento de Centros, art. 13, pág. 3.</em>'},
  {w:'La Dirección del centro educativo',a:'🪑 <strong>«Es responsable de la gestión pedagógica y de los resultados de calidad de la acción educativa.</strong> Atiende acciones administrativas pertinentes así como la elaboración del presupuesto anual en base a las necesidades del centro escolar.» <em>Ley, art. 45, pág. 10.</em>'},
  {w:'¿Qué debe organizarse en cada centro educativo?',a:'🤝 <strong>«La Asociación de Padres de Familia, y el Consejo Escolar de Desarrollo».</strong> Su participación se regula en otro reglamento, que es fuente pendiente. Este artículo no añade «del Centro Educativo» al nombre del consejo. <em>Reglamento de Centros, art. 72, pág. 9.</em>'},
  {w:'El Consejo de Maestros',a:'👩‍🏫 <strong>Es una de las vías por las que el docente aporta ideas y sugerencias</strong> para mejorar el proceso educativo. El inciso lo nombra; no dice cómo se integra ni qué funciones tiene. <em>Reglamento General, art. 140, inciso c), pág. 17.</em>'},
  {w:'La gratuidad',a:'🎁 <strong>«La educación ofrecida en los establecimientos oficiales es gratuita, el Estado garantiza su financiamiento. Queda prohibida cualquier exigencia de contribuciones económicas o en especie</strong> por parte de los docentes o autoridades educativas.» El Reglamento de Centros añade que la condición de centro oficial no excluye las aportaciones financieras. <em>Ley, art. 7, pág. 2; Reglamento de Centros, art. 8, pág. 2.</em>'},
  {w:'Los doscientos días',a:'📅 <strong>«El año lectivo consta de, al menos, doscientos (200) días de clase</strong> u otra unidad de medida equivalente. El año lectivo no podrá darse por concluido, sino hasta completar el número de días establecidos.» Los días trabajados se informan mensualmente. <em>Ley, art. 16, pág. 5.</em>'}
];

// ===================== QUIZ =====================
const qzData=[
  {q:'¿Cuáles son los tres componentes del Sistema Nacional de Educación? (Ley, art. 15, pág. 5)',o:['a) Pre-básica, Básica y Media','b) Educación Formal, Educación No Formal y Educación Informal','c) Oficial, no gubernamental y mixta','d) Presencial, a distancia y virtual'],c:1},
  {q:'¿De cuántos años consta la Educación Básica? (Ley, art. 22, pág. 6)',o:['a) Seis','b) Doce','c) Nueve','d) Tres'],c:2},
  {q:'¿Con cuántos criterios clasifica los centros el artículo 7? (Reglamento de Centros, art. 7, pág. 2)',o:['a) Con siete','b) Con cinco','c) Con tres','d) Con diez'],c:0},
  {q:'¿Con qué fondos se sostienen los centros oficiales? (Reglamento de Centros, art. 8, pág. 2)',o:['a) Con las cuotas de los padres de familia','b) Con donaciones de empresas','c) Con la venta de la tienda escolar','d) Con fondos provenientes del sistema tributario nacional'],c:3},
  {q:'¿De qué es responsable la Dirección del centro educativo? (Ley, art. 45, pág. 10)',o:['a) De nombrar a los docentes','b) De la gestión pedagógica y de los resultados de calidad de la acción educativa','c) De aprobar las leyes educativas','d) De pagar los salarios'],c:1},
  {q:'¿Qué manda organizar el artículo 72 en cada centro educativo? (Reglamento de Centros, art. 72, pág. 9)',o:['a) La Junta de Selección','b) El Consejo Municipal de Desarrollo Educativo','c) La Asociación de Padres de Familia, y el Consejo Escolar de Desarrollo','d) La Dirección Distrital'],c:2},
  {q:'¿Cuál es la primera vía que nombra el inciso c) para que el docente aporte ideas y sugerencias? (Reglamento General, art. 140, inciso c), pág. 17)',o:['a) El Consejo de Maestros','b) La Asociación de Padres de Familia','c) El Gobierno Escolar','d) La Dirección Departamental'],c:0},
  {q:'¿Qué prohíbe el artículo 7 de la Ley? (Ley, art. 7, pág. 2)',o:['a) Las aportaciones de las municipalidades','b) La matrícula en centros no gubernamentales','c) Las clases en jornada nocturna','d) Cualquier exigencia de contribuciones económicas o en especie por parte de los docentes o autoridades educativas'],c:3},
  {q:'¿Cada cuánto se informa la cantidad de días trabajados? (Ley, art. 16, pág. 5)',o:['a) Cada semana','b) Cada año','c) Mensualmente','d) Cada parcial'],c:2}
];

// ===================== CLASIFICA =====================
const classGroups=[
  {label:['Educación Formal','Educación No Formal'],headA:'🎓 Educación Formal (Ley, arts. 16 y 20)',headB:'🛠️ Educación No Formal (Ley, arts. 17 y 25)',colA:'for',colB:'nof',
   words:[{w:'Educación Pre-básica',t:'for'},{w:'Educación inicial',t:'nof'},{w:'Educación Básica',t:'for'},{w:'Formación técnico profesional',t:'nof'},{w:'Educación Media',t:'for'},{w:'Educación vocacional',t:'nof'},{w:'Educación Superior',t:'for'},{w:'Educación para la satisfacción de las necesidades básicas',t:'nof'},{w:'Secuencia regular de niveles, conducentes a grados y títulos',t:'for'},{w:'Necesidades educativas específicas o diferentes',t:'nof'}]},
  {label:['Por su ubicación','Por la forma de entrega'],headA:'📍 Por su ubicación (numeral 2)',headB:'📦 Por la forma de entrega (numeral 7)',colA:'ubi',colB:'ent',
   words:[{w:'Urbanos',t:'ubi'},{w:'Presencial',t:'ent'},{w:'Urbanos en zonas vulnerables',t:'ubi'},{w:'A distancia',t:'ent'},{w:'Rurales en zonas con facilidades de comunicación',t:'ubi'},{w:'En Casa',t:'ent'},{w:'Rurales en zonas aisladas',t:'ubi'},{w:'Virtual',t:'ent'},{w:'Fronterizos',t:'ubi'},{w:'Mixta',t:'ent'}]},
  {label:['Ley, artículo 7','Reglamento de Centros, artículo 8'],headA:'📜 Ley, artículo 7',headB:'🏫 Reglamento de Centros, artículo 8',colA:'ley',colB:'reg',
   words:[{w:'El Estado garantiza su financiamiento',t:'ley'},{w:'Los centros oficiales se sostienen con fondos del sistema tributario nacional',t:'reg'},{w:'Queda prohibida cualquier exigencia de contribuciones económicas o en especie',t:'ley'},{w:'La condición de centro oficial no excluye las aportaciones financieras',t:'reg'},{w:'La prohibición nombra a los docentes o autoridades educativas',t:'ley'},{w:'Las aportaciones pueden venir de las municipalidades',t:'reg'},{w:'La contravención será sancionada de acuerdo al Reglamento respectivo',t:'ley'},{w:'Los centros no gubernamentales los funda una persona natural o jurídica',t:'reg'},{w:'Habla de «los establecimientos oficiales»',t:'ley'},{w:'El Estado confiere la autorización de funcionamiento',t:'reg'}]},
  {label:['Está impreso','Fuente pendiente'],headA:'📜 Lo imprimen estas tres normas',headB:'⏳ Fuente pendiente: aquí no está',colA:'imp',colB:'pen',
   words:[{w:'Que la Dirección del centro educativo es responsable de la gestión pedagógica',t:'imp'},{w:'Cómo se integra el Consejo de Maestros y qué funciones tiene',t:'pen'},{w:'Que en cada centro debe organizarse el Consejo Escolar de Desarrollo',t:'imp'},{w:'Cómo se forma y cómo trabaja el Consejo Escolar de Desarrollo',t:'pen'},{w:'Que el docente aporta ideas y sugerencias a través del Consejo de Maestros',t:'imp'},{w:'Las reglas del Gobierno Escolar de los educandos',t:'pen'},{w:'Que el año lectivo consta de, al menos, doscientos días de clase',t:'imp'},{w:'La sanción concreta por exigir una contribución',t:'pen'},{w:'Que el Gobierno Escolar se organiza por cada nivel y ciclo que atienda el centro',t:'imp'},{w:'La convocatoria y el temario del concurso de 2027',t:'pen'}]}
];

// ===================== IDENTIFICA =====================
const idData=[
  {s:['La','Dirección','del','centro','educativo','es','responsable','de','la','gestión','pedagógica.'],c:10,busca:'la palabra que dice de qué clase es la gestión'},
  {s:['El','año','lectivo','consta','de,','al','menos,','doscientos','días','de','clase.'],c:7,busca:'la palabra que dice cuántos días'},
  {s:['Queda','prohibida','cualquier','exigencia','de','contribuciones','económicas','o','en','especie.'],c:1,busca:'la palabra que dice que no se permite'},
  {s:['La','condición','de','centro','oficial','no','excluye','las','aportaciones','financieras.'],c:6,busca:'el verbo que va después de «no»'},
  {s:['Los','tres','componentes','son','interdependientes','y','ofrecen','opciones','formativas','diferentes','y','complementarias.'],c:4,busca:'la palabra que dice que cada componente depende de los otros'},
  {s:['Deberá','organizarse','la','Asociación','de','Padres','de','Familia,','y','el','Consejo','Escolar','de','Desarrollo.'],c:11,busca:'la palabra que el artículo 72 pone entre «Consejo» y «de Desarrollo»'},
  {s:['Llevará','a','la','práctica','el','Proyecto','Educativo','Institucional.'],c:7,busca:'la palabra que el impreso pone donde uno esperaría «de Centro»'},
  {s:['Cuando','las','autoridades','educativas,','omitan','cumplir','con','esta','disposición.'],c:4,busca:'el verbo que dice que no se cumplió'}
];

// ===================== COMPLETA =====================
const cmpData=[
  {s:'La Ley dice que el Sistema Nacional de Educación está conformado por ___ componentes.',opts:['dos','tres','cuatro'],c:1},
  {s:'La Educación Básica consta de ___ años.',opts:['nueve','seis','doce'],c:0},
  {s:'El artículo 7 del Reglamento de Centros clasifica los centros con ___ criterios.',opts:['cinco','seis','siete'],c:2},
  {s:'Los centros oficiales se sostienen con fondos del sistema ___ nacional.',opts:['tributario','bancario','municipal'],c:0},
  {s:'La Dirección del centro educativo es responsable de la gestión ___.',opts:['financiera','pedagógica','comunitaria'],c:1},
  {s:'El artículo 72 manda organizar el Consejo ___ de Desarrollo.',opts:['Municipal','Distrital','Escolar'],c:2},
  {s:'El año lectivo consta de, al menos, ___ días de clase.',opts:['ciento ochenta','doscientos','doscientos veinte'],c:1},
  {s:'La cantidad de días trabajados se informa ___.',opts:['mensualmente','cada semana','una vez al año'],c:0}
];

// ===================== WIDGETS =====================
const ordenaData=[
  {label:'Los cuatro niveles de la Educación Formal, en el orden en que los imprime la Ley (Ley, art. 20, pág. 6)',steps:['Educación Pre-básica','Educación Básica','Educación Media','Educación Superior']},
  {label:'Los siete criterios con que el artículo 7 clasifica los centros, en su orden (Reglamento de Centros, art. 7, pág. 2)',steps:['Por su Administración','Por su ubicación','Por el nivel que atienden','Por su Modalidad','Por la Jornada de Trabajo','Por los educandos que atiende','Por la forma de entrega']},
  {label:'Las cinco clases de centro por su ubicación, en su orden (Reglamento de Centros, art. 7, numeral 2, pág. 2)',steps:['Urbanos','Urbanos en zonas vulnerables','Rurales en zonas con facilidades de comunicación','Rurales en zonas aisladas','Fronterizos']}
];
// «¿Qué artículo lo resuelve?»
const describeData=[
  {desc:'En un centro oficial, alguien quiere exigir una cuota para matricular.',ans:'Ley, art. 7, pág. 2',opts:['Ley, art. 7, pág. 2','Ley, art. 16, pág. 5','Reglamento de Centros, art. 7, pág. 2','Reglamento General, art. 23, pág. 5']},
  {desc:'Faltan tres semanas de clase y alguien propone dar por concluido el año lectivo.',ans:'Ley, art. 16, pág. 5',opts:['Ley, art. 45, pág. 10','Ley, art. 16, pág. 5','Reglamento de Centros, art. 8, pág. 2','Ley, art. 20, pág. 6']},
  {desc:'Hay que decir en un informe si al centro solo se llega por un camino de herradura.',ans:'Reglamento de Centros, art. 12, pág. 3',opts:['Reglamento de Centros, art. 9, pág. 2','Reglamento de Centros, art. 13, pág. 3','Reglamento de Centros, art. 12, pág. 3','Ley, art. 15, pág. 5']},
  {desc:'Le piden a usted el presupuesto anual del centro.',ans:'Ley, art. 45, pág. 10',opts:['Reglamento General, art. 145, pág. 17','Ley, art. 7, pág. 2','Reglamento de Centros, art. 72, pág. 9','Ley, art. 45, pág. 10']},
  {desc:'Preguntan si en el centro debe haber Asociación de Padres de Familia.',ans:'Reglamento de Centros, art. 72, pág. 9',opts:['Reglamento de Centros, art. 72, pág. 9','Reglamento de Centros, art. 75, pág. 9','Ley, art. 44, pág. 10','Reglamento General, art. 23, pág. 5']},
  {desc:'Una docente quiere saber por qué vías puede aportar ideas y sugerencias.',ans:'Reglamento General, art. 140, pág. 17',opts:['Ley, art. 45, pág. 10','Reglamento General, art. 140, pág. 17','Reglamento de Centros, art. 8, pág. 2','Ley, art. 19, pág. 5']},
  {desc:'Alguien pregunta en cuántos niveles se organiza la Educación Formal.',ans:'Ley, art. 20, pág. 6',opts:['Ley, art. 15, pág. 5','Reglamento de Centros, art. 7, pág. 2','Ley, art. 20, pág. 6','Ley, art. 25, pág. 6']},
  {desc:'La alcaldía ofrece un aporte en dinero a un centro oficial.',ans:'Reglamento de Centros, art. 8, pág. 2',opts:['Ley, art. 16, pág. 5','Reglamento de Centros, art. 15, pág. 3','Reglamento General, art. 147, pág. 17','Reglamento de Centros, art. 8, pág. 2']}
];
// «¿De qué clasificación es?» (Reglamento de Centros, art. 7, pág. 2)
const emparejaData=[
  {term:'Nocturno (Reglamento de Centros, art. 7, pág. 2)',resp:'Por la Jornada de Trabajo',opts:['Por la Jornada de Trabajo','Por su ubicación','Por su Modalidad','Por la forma de entrega']},
  {term:'Fronterizos (Reglamento de Centros, art. 7, pág. 2)',resp:'Por su ubicación',opts:['Por su Administración','Por su ubicación','Por el nivel que atienden','Por la Jornada de Trabajo']},
  {term:'No gubernamentales (Reglamento de Centros, art. 7, pág. 2)',resp:'Por su Administración',opts:['Por la forma de entrega','Por los educandos que atiende','Por su Administración','Por su Modalidad']},
  {term:'En Casa (Reglamento de Centros, art. 7, pág. 2)',resp:'Por la forma de entrega',opts:['Por su ubicación','Por la Jornada de Trabajo','Por el nivel que atienden','Por la forma de entrega']},
  {term:'Femenino (Reglamento de Centros, art. 7, pág. 2)',resp:'Por los educandos que atiende',opts:['Por los educandos que atiende','Por su Administración','Por la forma de entrega','Por su Modalidad']},
  {term:'Básicos con primero y segundo ciclo (Reglamento de Centros, art. 7, pág. 2)',resp:'Por su Modalidad',opts:['Por el nivel que atienden','Por su Modalidad','Por su ubicación','Por los educandos que atiende']}
];
// «¿En cuál de las tres normas está?»
const situacionData=[
  {term:'El año lectivo consta de, al menos, doscientos (200) días de clase.',resp:'Ley Fundamental de Educación',opts:['Ley Fundamental de Educación','Reglamento General','Reglamento de Centros','No está en estas tres normas']},
  {term:'Los Centros educativos, se clasifican por su Administración, por su ubicación y por otros cinco criterios.',resp:'Reglamento de Centros',opts:['Reglamento General','Reglamento de Centros','No está en estas tres normas','Ley Fundamental de Educación']},
  {term:'El docente aporta ideas y sugerencias a través del Consejo de Maestros.',resp:'Reglamento General',opts:['Reglamento de Centros','Ley Fundamental de Educación','Reglamento General','No está en estas tres normas']},
  {term:'El Consejo de Maestros se integra con todos los docentes y se reúne una vez al mes.',resp:'No está en estas tres normas',opts:['Ley Fundamental de Educación','Reglamento General','Reglamento de Centros','No está en estas tres normas']},
  {term:'La Dirección del centro educativo es responsable de la gestión pedagógica.',resp:'Ley Fundamental de Educación',opts:['Reglamento de Centros','Ley Fundamental de Educación','No está en estas tres normas','Reglamento General']},
  {term:'La condición de centro oficial no excluye las aportaciones financieras.',resp:'Reglamento de Centros',opts:['Reglamento de Centros','Reglamento General','Ley Fundamental de Educación','No está en estas tres normas']},
  {term:'El monto de la sanción por exigir una contribución en un centro oficial.',resp:'No está en estas tres normas',opts:['Reglamento General','No está en estas tres normas','Ley Fundamental de Educación','Reglamento de Centros']}
];

// ===================== RETO =====================
const retoPairs=[
  {label:['Educación Formal','Educación No Formal'],btnA:'🎓 Educación Formal',btnB:'🛠️ Educación No Formal',colA:'for',colB:'nof',
   words:[{w:'Educación Pre-básica',t:'for'},{w:'Educación inicial',t:'nof'},{w:'Educación Básica',t:'for'},{w:'Formación técnico profesional',t:'nof'},{w:'Educación Media',t:'for'},{w:'Educación vocacional',t:'nof'},{w:'Educación Superior',t:'for'},{w:'Satisfacción de las necesidades básicas',t:'nof'},{w:'Grados y títulos',t:'for'},{w:'Promoción comunitaria',t:'nof'}]},
  {label:['Ley, artículo 7','Reglamento de Centros, artículo 8'],btnA:'📜 Ley, artículo 7',btnB:'🏫 Reglamento de Centros, artículo 8',colA:'ley',colB:'reg',
   words:[{w:'Queda prohibida cualquier exigencia',t:'ley'},{w:'Fondos del sistema tributario nacional',t:'reg'},{w:'El Estado garantiza su financiamiento',t:'ley'},{w:'No excluye las aportaciones financieras',t:'reg'},{w:'Contribuciones económicas o en especie',t:'ley'},{w:'Aportaciones de las municipalidades',t:'reg'},{w:'Docentes o autoridades educativas',t:'ley'},{w:'Centros no gubernamentales',t:'reg'},{w:'Sanción de acuerdo al Reglamento respectivo',t:'ley'},{w:'Autorización de funcionamiento',t:'reg'}]},
  {label:['Así está impreso','No es lo impreso'],btnA:'📜 Así está impreso',btnB:'✗ El impreso no dice eso',colA:'sii',colB:'noi',
   words:[{w:'«Los Centros educativos, se clasifican:», con coma',t:'sii'},{w:'«Los Centros educativos se clasifican:», sin coma',t:'noi'},{w:'«Proyecto Educativo Institucional», en el artículo 140',t:'sii'},{w:'«Proyecto Educativo de Centro», en el artículo 140',t:'noi'},{w:'«omitan cumplir con esta disposición»',t:'sii'},{w:'«emitan cumplir con esta disposición»',t:'noi'},{w:'«Consejo Escolar de Desarrollo», en el artículo 72',t:'sii'},{w:'«Consejo Escolar de Desarrollo del Centro Educativo», en el artículo 72',t:'noi'},{w:'«Consejos de Desarrollo del Centro Educativo», en el artículo 16',t:'sii'},{w:'«Consejos Escolares de Desarrollo», en el artículo 16',t:'noi'}]}
];

// ===================== TAREAS =====================
const identifyTaskDB=[
  {s:'En un centro oficial, un docente pide a cada familia una resma de papel como condición para recibir al alumno.',type:'«Queda prohibida cualquier exigencia de contribuciones económicas o en especie por parte de los docentes o autoridades educativas» (Ley, art. 7, pág. 2)'},
  {s:'La municipalidad ofrece pagar la pintura de un centro oficial y alguien dice que eso está prohibido.',type:'«La condición de centro oficial no excluye las aportaciones financieras provenientes de las municipalidades, padres de familia, instituciones y comunidad educativa en general» (Reglamento de Centros, art. 8, pág. 2)'},
  {s:'A mitad de noviembre el centro lleva 185 días de clase y se propone cerrar el año.',type:'«El año lectivo no podrá darse por concluido, sino hasta completar el número de días establecidos», que son, al menos, doscientos (200) (Ley, art. 16, pág. 5)'},
  {s:'Nadie sabe cada cuánto hay que informar los días trabajados.',type:'Se informa «mensualmente sobre la cantidad de días trabajados en su respectivo Centro Educativo» (Ley, art. 16, pág. 5)'},
  {s:'Un colega dice que el Sistema Nacional de Educación es solo la escuela.',type:'El sistema «está conformado por los componentes siguientes: 1) Educación Formal; 2) Educación No Formal; y, 3) Educación Informal» (Ley, art. 15, pág. 5)'},
  {s:'Hay que llenar una ficha que pregunta la clase del centro por su ubicación, y el centro está a seis kilómetros de la frontera.',type:'Centro en Zona Fronteriza: el que está «a una distancia máxima de diez (10) kilómetros, medidos en línea recta», de la línea fronteriza oficial (Reglamento de Centros, art. 13, pág. 3)'},
  {s:'Alguien pregunta quién responde por los resultados de calidad del centro.',type:'«La Dirección del centro educativo es responsable de la gestión pedagógica y de los resultados de calidad de la acción educativa» (Ley, art. 45, pág. 10)'},
  {s:'En el centro no hay Asociación de Padres de Familia ni consejo.',type:'«En cada centro educativo deberá organizarse la Asociación de Padres de Familia, y el Consejo Escolar de Desarrollo» (Reglamento de Centros, art. 72, pág. 9)'},
  {s:'Un docente tiene una idea para mejorar el proceso educativo y no sabe dónde presentarla.',type:'El docente mejora el proceso educativo «mediante el aporte de ideas y sugerencias a través del Consejo de Maestros» y de los consejos que nombra el inciso (Reglamento General, art. 140, inciso c), pág. 17)'},
  {s:'Preguntan cuántos años dura la Educación Básica y cómo se divide.',type:'«Consta de nueve (9) años» y «se divide en tres (3) ciclos secuenciales y continuos de tres (3) años cada uno» (Ley, art. 22, pág. 6)'}
];
const classifyTaskDB=[
  {w:'En un centro oficial se pide una cuota para entregar las calificaciones',gen:'Queda prohibida cualquier exigencia de contribuciones económicas o en especie',n:'Ley, art. 7, pág. 2',g:'A los docentes o autoridades educativas',t:'Que la cuota no se exige y por qué'},
  {w:'Una empresa dona pupitres a un centro oficial',gen:'La condición de centro oficial no excluye las aportaciones financieras de municipalidades, padres de familia, instituciones y comunidad educativa',n:'Reglamento de Centros, art. 8, pág. 2',g:'A las municipalidades, padres de familia, instituciones y comunidad educativa en general',t:'Qué se recibió y de quién, sin que nadie quedara obligado a darlo'},
  {w:'El año va a cerrar con 190 días de clase',gen:'El año lectivo no podrá darse por concluido, sino hasta completar el número de días establecidos',n:'Ley, art. 16, pág. 5',g:'A las Direcciones Municipales o Distritales de Educación, en conjunto con los Consejos de Desarrollo del Centro Educativo, que informan cada mes',t:'Los días trabajados de cada mes y los que faltan'},
  {w:'Hay que decir de qué clase es el centro por su jornada',gen:'Por la Jornada de Trabajo los centros son: matutino, vespertino, nocturno, mixto y jornada doble',n:'Reglamento de Centros, art. 7, numeral 5, pág. 2',g:'A los centros educativos',t:'La jornada que aprobó la Dirección Departamental de Educación'},
  {w:'Preguntan quién elabora el presupuesto anual del centro',gen:'La Dirección atiende acciones administrativas pertinentes así como la elaboración del presupuesto anual en base a las necesidades del centro escolar',n:'Ley, art. 45, pág. 10',g:'A la Dirección del centro educativo',t:'El presupuesto y las necesidades que lo explican'},
  {w:'El centro no tiene Consejo Escolar de Desarrollo',gen:'En cada centro educativo deberá organizarse la Asociación de Padres de Familia, y el Consejo Escolar de Desarrollo',n:'Reglamento de Centros, art. 72, pág. 9',g:'El artículo no dice quién lo organiza: dice que debe organizarse',t:'Que su participación la regula un reglamento que es fuente pendiente'},
  {w:'Alguien pide «las funciones del Consejo de Maestros»',gen:'El inciso c) lo nombra como vía por la que el docente aporta ideas y sugerencias',n:'Reglamento General, art. 140, inciso c), pág. 17',g:'Al docente',t:'Que estas tres normas no dicen cómo se integra ni qué funciones tiene'},
  {w:'Una familia pregunta desde qué edad es la Educación Básica',gen:'La educación básica consta de nueve años, con edades de referencia desde los seis a los catorce años',n:'Ley, art. 22, pág. 6',g:'A los educandos de ese nivel',t:'Que son edades de referencia'}
];
const completeTaskDB=[
  {s:'La Ley Fundamental de Educación es el Decreto No. ___.',opts:['262-2011','136-97','73-96'],ans:'262-2011'},
  {s:'El Reglamento General de la Ley es el Acuerdo Ejecutivo No. ___.',opts:['1358-SE-2014','1361-SE-2014','0158-SE-2025'],ans:'1358-SE-2014'},
  {s:'El Reglamento de Centros Educativos es el Acuerdo Ejecutivo No. ___.',opts:['1361-SE-2014','1358-SE-2014','0760-SE-99'],ans:'1361-SE-2014'},
  {s:'El Sistema Nacional de Educación tiene ___ componentes.',opts:['tres','cuatro','siete'],ans:'tres'},
  {s:'La Educación Formal se organiza en ___ niveles.',opts:['cuatro','tres','cinco'],ans:'cuatro'},
  {s:'El artículo 7 del Reglamento de Centros clasifica los centros con ___ criterios.',opts:['siete','cinco','nueve'],ans:'siete'},
  {s:'La Dirección del centro educativo atiende la elaboración del ___ anual.',opts:['presupuesto','calendario','inventario'],ans:'presupuesto'},
  {s:'El artículo 72 manda organizar la Asociación de Padres de Familia, y el Consejo ___ de Desarrollo.',opts:['Escolar','Municipal','Distrital'],ans:'Escolar'},
  {s:'En los establecimientos oficiales, la educación es ___.',opts:['gratuita','opcional','mixta'],ans:'gratuita'},
  {s:'El año lectivo consta de, al menos, ___ días de clase.',opts:['doscientos','ciento ochenta','doscientos cincuenta'],ans:'doscientos'}
];
const explainQuestions=[
  {q:'Escriba de memoria los tres componentes del Sistema Nacional de Educación y los cuatro niveles de la Educación Formal.',ans:'Componentes: Educación Formal, Educación No Formal y Educación Informal (Ley, art. 15, pág. 5). Niveles: Educación Pre-básica, Educación Básica, Educación Media y Educación Superior (Ley, art. 20, pág. 6). El Reglamento General añade las modalidades, «como opciones curriculares para dar respuesta a requerimientos específicos de formación» (Reglamento General, art. 23, pág. 5).'},
  {q:'Escriba los siete criterios con que el artículo 7 clasifica los centros, en su orden, y clasifique con ellos el centro donde usted trabaja.',ans:'1. Por su Administración; 2. Por su ubicación; 3. Por el nivel que atienden; 4. Por su Modalidad; 5. Por la Jornada de Trabajo; 6. Por los educandos que atiende; 7. Por la forma de entrega (Reglamento de Centros, art. 7, pág. 2). La clasificación de su centro es respuesta abierta: se valora que use las palabras del impreso.'},
  {q:'Explique qué dice la Ley sobre la gratuidad y qué añade el Reglamento de Centros. Diga por qué no son la misma frase.',ans:'La Ley dice que la educación ofrecida en los establecimientos oficiales es gratuita, que el Estado garantiza su financiamiento y que «Queda prohibida cualquier exigencia de contribuciones económicas o en especie por parte de los docentes o autoridades educativas» (Ley, art. 7, pág. 2). El Reglamento de Centros dice que los centros oficiales son gratuitos y que esa condición «no excluye las aportaciones financieras provenientes de las municipalidades, padres de familia, instituciones y comunidad educativa en general» (Reglamento de Centros, art. 8, pág. 2). No son la misma frase: una prohíbe exigir; la otra dice que el centro puede recibir aportaciones.'},
  {q:'Copie lo que dice la Ley sobre los doscientos días y señale quién informa, cada cuánto y qué pasa si no se informa.',ans:'«El año lectivo consta de, al menos, doscientos (200) días de clase u otra unidad de medida equivalente. El año lectivo no podrá darse por concluido, sino hasta completar el número de días establecidos.» Informan las Direcciones Municipales o Distritales de Educación, en conjunto con los Consejos de Desarrollo del Centro Educativo, mensualmente. Cuando las autoridades educativas omitan cumplir, incurren en responsabilidad administrativa y civil (Ley, art. 16, pág. 5).'},
  {q:'¿Qué dice la Ley de la Dirección del centro educativo? Cópielo y subraye las cuatro cosas de que habla.',ans:'«La Dirección del centro educativo es responsable de la gestión pedagógica y de los resultados de calidad de la acción educativa. Atiende acciones administrativas pertinentes así como la elaboración del presupuesto anual en base a las necesidades del centro escolar.» Las cuatro: la gestión pedagógica, los resultados de calidad, las acciones administrativas pertinentes y el presupuesto anual (Ley, art. 45, pág. 10).'},
  {q:'¿Qué dicen estas tres normas del Consejo de Maestros y qué no dicen?',ans:'El Reglamento General lo nombra como una vía por la que el docente mejora el proceso educativo «mediante el aporte de ideas y sugerencias» (Reglamento General, art. 140, inciso c), pág. 17). No dicen cómo se integra, quién lo preside, cada cuánto se reúne ni qué funciones tiene: eso es fuente pendiente.'},
  {q:'El consejo del centro aparece con tres nombres en estas normas. Cópielos, cada uno con su artículo.',ans:'«Consejo Escolar de Desarrollo» (Reglamento de Centros, art. 72, pág. 9); «Consejos de Desarrollo del Centro Educativo» (Ley, art. 16, pág. 5); y «Consejo Escolar de Desarrollo del Centro Educativo (CED)» (Reglamento General, arts. 140 y 145, pág. 17). La misión cita cada uno como está y no los iguala.'},
  {q:'Planee, en cinco renglones, cómo llevaría usted la cuenta de los días de clase de su centro durante el año.',ans:'Respuesta abierta. Se valora que cuente los días trabajados de cada mes, que tenga a la vista los doscientos (200) que pide la Ley como mínimo, que no dé el año por concluido antes de completarlos y que recuerde que el informe mensual es de las Direcciones Municipales o Distritales de Educación, en conjunto con los Consejos de Desarrollo del Centro Educativo (Ley, art. 16, pág. 5).'}
];

// ===================== SOPA DE LETRAS =====================
// Las celdas de cada palabra están medidas: lo comprueba _dev/verifica-sopas.js.
// Van sin tilde, como en toda sopa: DIRECCION.
const sopaSets=[
  {size:10,grid:[
    ['B','H','C','A','M','E','T','S','I','S'],
    ['E','N','L','F','O','R','M','A','L','A'],
    ['O','M','E','N','F','A','L','T','T','D'],
    ['R','B','T','L','I','E','D','I','H','A'],
    ['T','T','M','U','C','V','U','M','S','N'],
    ['N','S','S','T','I','T','E','D','H','R'],
    ['E','M','I','C','A','T','A','L','M','O'],
    ['C','V','S','R','L','C','U','S','E','J'],
    ['O','L','G','P','H','H','C','C','E','S'],
    ['U','L','O','E','U','L','D','O','I','T']
  ],words:[
    {w:'GRATUITA',cells:[[8,2],[7,3],[6,4],[5,5],[4,6],[3,7],[2,8],[1,9]]},
    {w:'JORNADAS',cells:[[7,9],[6,9],[5,9],[4,9],[3,9],[2,9],[1,9],[0,9]]},
    {w:'OFICIAL',cells:[[1,4],[2,4],[3,4],[4,4],[5,4],[6,4],[7,4]]},
    {w:'SISTEMA',cells:[[0,9],[0,8],[0,7],[0,6],[0,5],[0,4],[0,3]]},
    {w:'NIVELES',cells:[[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9]]},
    {w:'LECTIVO',cells:[[2,6],[3,5],[4,4],[5,3],[6,2],[7,1],[8,0]]},
    {w:'FORMAL',cells:[[1,3],[1,4],[1,5],[1,6],[1,7],[1,8]]},
    {w:'CENTRO',cells:[[7,0],[6,0],[5,0],[4,0],[3,0],[2,0]]}
  ]},
  {size:12,grid:[
    ['B','M','O','D','A','L','I','D','A','D','E','S'],
    ['O','N','I','T','R','E','P','S','E','V','D','E'],
    ['D','S','M','M','F','A','R','B','E','G','U','T'],
    ['D','D','O','C','R','A','O','C','H','M','P','N'],
    ['A','A','I','T','O','R','O','N','A','I','O','E'],
    ['D','D','P','A','N','I','L','E','B','O','U','N'],
    ['I','I','N','U','T','E','S','O','S','I','R','O'],
    ['U','N','G','H','E','T','I','E','H','L','S','P'],
    ['T','U','D','I','R','E','C','C','I','O','N','M'],
    ['A','M','T','O','I','I','N','G','S','I','L','O'],
    ['R','O','S','U','Z','L','A','G','M','O','I','C'],
    ['G','C','C','S','O','D','N','A','C','U','D','E']
  ],words:[
    {w:'COMPONENTES',cells:[[10,11],[9,11],[8,11],[7,11],[6,11],[5,11],[4,11],[3,11],[2,11],[1,11],[0,11]]},
    {w:'MODALIDADES',cells:[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,9],[0,10],[0,11]]},
    {w:'FRONTERIZO',cells:[[2,4],[3,4],[4,4],[5,4],[6,4],[7,4],[8,4],[9,4],[10,4],[11,4]]},
    {w:'DOSCIENTOS',cells:[[11,10],[10,9],[9,8],[8,7],[7,6],[6,5],[5,4],[4,3],[3,2],[2,1]]},
    {w:'VESPERTINO',cells:[[1,9],[1,8],[1,7],[1,6],[1,5],[1,4],[1,3],[1,2],[1,1],[1,0]]},
    {w:'DIRECCION',cells:[[8,2],[8,3],[8,4],[8,5],[8,6],[8,7],[8,8],[8,9],[8,10]]},
    {w:'EDUCANDOS',cells:[[11,11],[11,10],[11,9],[11,8],[11,7],[11,6],[11,5],[11,4],[11,3]]},
    {w:'GRATUIDAD',cells:[[11,0],[10,0],[9,0],[8,0],[7,0],[6,0],[5,0],[4,0],[3,0]]},
    {w:'COMUNIDAD',cells:[[11,1],[10,1],[9,1],[8,1],[7,1],[6,1],[5,1],[4,1],[3,1]]},
    {w:'MAESTROS',cells:[[3,9],[4,8],[5,7],[6,6],[7,5],[8,4],[9,3],[10,2]]}
  ]}
];

// ===================== EXAMEN CONCEPTUAL =====================
// Cuatro bancos de diez. Cada forma lleva cinco de cada uno.
//
// Reglas que vigila `_dev/verifica-examen-sin-pistas.js`:
//  · Cada pregunta trae su `k`: el dato que pide. Dos preguntas con
//    la misma `k` no pueden caer en la misma hoja; aquí no hay dos
//    iguales en todo el banco.
//  · La respuesta de una pregunta no está escrita en ninguna otra,
//    tampoco como opción equivocada. Por eso cada dato se pregunta
//    una sola vez y por un solo lado: el consejo del centro, por
//    ejemplo, no se pide con su nombre en ninguna selección, porque
//    su nombre está escrito en los verdaderos o falsos que comparan
//    cómo lo imprime cada norma.
//  · Los pareados de «Artículo N» no repiten ese número en otra
//    pregunta del mismo dato.
//  · `tema`, `norma` y `estudia` no los pinta el examen: los usa el
//    panel de «qué falta para el 100 %»
//    (js/d04-ley-fundamental-propio.js) para decir, de cada fallo,
//    de qué tema es, en qué norma, artículo y página está y dónde se
//    estudia. Los temas son los cuatro de `temasDirectiva`.
const evalTFBank=[
  {q:'Según la Ley, informar los días trabajados en cada centro les toca a las Direcciones Departamentales de Educación, sin los consejos de los centros.',a:false,k:'tf-quien-informa-dias',tema:'grat',norma:'Ley, art. 16, pág. 5',estudia:'Guía (Aprende): Los doscientos días'},
  {q:'Para ingresar a la educación básica se requiere, donde existen condiciones de cobertura, haber cursado al menos un año de educación pre-básica.',a:true,k:'tf-un-ano-prebasica',tema:'sist',norma:'Ley, art. 21, pág. 6',estudia:'Guía (Aprende): Los cuatro niveles de la Educación Formal'},
  {q:'Según la Ley, el Estado está obligado a brindar la educación pública hasta el nivel superior.',a:false,k:'tf-obligatorios-hasta-medio',tema:'sist',norma:'Ley, art. 8, pág. 2',estudia:'Guía (Aprende): Los cuatro niveles de la Educación Formal'},
  {q:'En el impreso, el artículo 7 del Reglamento de Centros lleva una coma después de «Los Centros educativos».',a:true,k:'tf-coma-art7',tema:'tipo',norma:'Reglamento de Centros, art. 7, pág. 2',estudia:'Guía (Aprende): Las siete clasificaciones del artículo 7'},
  {q:'El funcionamiento de los centros educativos no gubernamentales se regula por su respectivo reglamento, no por el Reglamento de Centros.',a:true,k:'tf-art2-no-gubernamentales',tema:'tipo',norma:'Reglamento de Centros, art. 2, pág. 1',estudia:'Guía (Aprende): El centro educativo, base del sistema'},
  {q:'Según el Reglamento de Centros, en los centros educativos a distancia los educandos nunca asisten a un espacio físico.',a:false,k:'tf-distancia-asisten',tema:'tipo',norma:'Reglamento de Centros, art. 18, pág. 3',estudia:'Guía (Aprende): Jornada, educandos y forma de entrega'},
  {q:'El artículo 140 del Reglamento General trae la lista de funciones de cada órgano que nombra en su inciso c).',a:false,k:'tf-140-no-funciones',tema:'gob',norma:'Reglamento General, art. 140, inciso c), pág. 17',estudia:'Guía (Aprende): El Consejo de Maestros'},
  {q:'El artículo 72 del Reglamento de Centros nombra al consejo que manda organizar sin las palabras «del Centro Educativo».',a:true,k:'tf-72-sin-del-centro',tema:'gob',norma:'Reglamento de Centros, art. 72, pág. 9',estudia:'Guía (Aprende): Asociación de Padres de Familia y Consejo Escolar de Desarrollo'},
  {q:'El artículo 8 del Reglamento de Centros prohíbe que un centro oficial reciba aportaciones financieras de las municipalidades.',a:false,k:'tf-8-no-excluye',tema:'grat',norma:'Reglamento de Centros, art. 8, pág. 2',estudia:'Guía (Aprende): La gratuidad: dos artículos, dos frases'},
  {q:'En el artículo 16 de la Ley, el impreso dice «omitan», con «o».',a:true,k:'tf-omitan',tema:'grat',norma:'Ley, art. 16, pág. 5',estudia:'Guía (Aprende): Los doscientos días'}
];
const evalMCBank=[
  {q:'¿Cuál de estos es uno de los componentes que la Ley da al Sistema Nacional de Educación?',o:['a) La Educación Media','b) La Educación Informal','c) La Educación Virtual','d) La Educación Técnica'],a:1,k:'mc-componente-cual',tema:'sist',norma:'Ley, art. 15, pág. 5',estudia:'Guía (Aprende): El Sistema Nacional de Educación y sus tres componentes'},
  {q:'Según el artículo 22 del Reglamento General, ¿cómo es el Sistema Nacional de Educación?',o:['a) Rígido y uniforme','b) Selectivo y gradual','c) Cerrado y único','d) Integrador, flexible y articulado'],a:3,k:'mc-rg-integrador',tema:'sist',norma:'Reglamento General, art. 22, pág. 5',estudia:'Guía (Aprende): Componentes, niveles y modalidades: el Reglamento General'},
  {q:'Según la Ley, ¿para qué ofrece la Educación Media su experiencia formativa?',o:['a) Para incorporarse al mundo del trabajo y/o proseguir estudios en el nivel superior','b) Para la adaptación total en el contexto escolar y comunitario','c) Para satisfacer necesidades educativas específicas','d) Para obtener un grado universitario'],a:0,k:'mc-media-proposito',tema:'sist',norma:'Ley, art. 23, pág. 6',estudia:'Guía (Aprende): Los cuatro niveles de la Educación Formal'},
  {q:'¿Con cuántos criterios numerados clasifica los centros el artículo 7 del Reglamento de Centros?',o:['a) Con cuatro','b) Con cinco','c) Con siete','d) Con nueve'],a:2,k:'mc-cuantos-criterios',tema:'tipo',norma:'Reglamento de Centros, art. 7, pág. 2',estudia:'Guía (Aprende): Las siete clasificaciones del artículo 7'},
  {q:'Según el Reglamento de Centros, ¿quién funda y administra un centro no gubernamental?',o:['a) Una persona natural o jurídica','b) La municipalidad','c) La Secretaría de Educación','d) El Congreso Nacional'],a:0,k:'mc-no-gubernamental-funda',tema:'tipo',norma:'Reglamento de Centros, art. 8, pág. 2',estudia:'Guía (Aprende): Centros oficiales y centros no gubernamentales'},
  {q:'Según el Reglamento de Centros, ¿qué aprueban las Direcciones Departamentales de Educación para cada centro educativo?',o:['a) El color del uniforme','b) La jornada que deberá aplicar','c) La lista de útiles','d) El nombre del centro'],a:1,k:'mc-quien-aprueba-jornada',tema:'tipo',norma:'Reglamento de Centros, art. 15, pág. 3',estudia:'Guía (Aprende): Jornada, educandos y forma de entrega'},
  {q:'Según la Ley, ¿qué elabora la Dirección del centro educativo, atendiendo a las necesidades del centro escolar?',o:['a) El calendario cívico','b) El reglamento interno','c) El presupuesto anual','d) El currículo del nivel'],a:2,k:'mc-direccion-elabora',tema:'gob',norma:'Ley, art. 45, pág. 10',estudia:'Guía (Aprende): La Dirección del centro educativo'},
  {q:'Según el Reglamento de Centros, ¿qué debe organizarse en cada centro educativo junto con el consejo escolar?',o:['a) La Junta de Selección','b) El Comité de Disciplina','c) La Sociedad de Exalumnos','d) La Asociación de Padres de Familia'],a:3,k:'mc-72-asociacion',tema:'gob',norma:'Reglamento de Centros, art. 72, pág. 9',estudia:'Guía (Aprende): Asociación de Padres de Familia y Consejo Escolar de Desarrollo'},
  {q:'En la Ley, ¿de parte de quiénes queda prohibida cualquier exigencia de contribuciones?',o:['a) De los vecinos del centro','b) De los docentes o autoridades educativas','c) De las municipalidades','d) De las instituciones'],a:1,k:'mc-prohibe-a-quienes',tema:'grat',norma:'Ley, art. 7, pág. 2',estudia:'Guía (Aprende): La gratuidad: dos artículos, dos frases'},
  {q:'Según la Ley, ¿en qué más, aparte de días de clase, puede medirse el año lectivo?',o:['a) En semanas del calendario cívico','b) En meses del año fiscal','c) En otra unidad de medida equivalente','d) En nada más'],a:2,k:'mc-otra-unidad',tema:'grat',norma:'Ley, art. 16, pág. 5',estudia:'Guía (Aprende): Los doscientos días'}
];
const evalCPBank=[
  {q:'La Ley Fundamental de Educación es el Decreto No. ___.',a:'262-2011',acc:['262-2011','262 2011','262-11','262'],k:'cp-decreto',tema:'sist',norma:'Ley, encabezado, pág. 1',estudia:'Guía (Aprende): Las tres normas de esta misión'},
  {q:'La Ley dice que los componentes del Sistema Nacional de Educación son ___ entre sí.',a:'interdependientes',acc:['interdependientes','interdependiente'],k:'cp-interdependientes',tema:'sist',norma:'Ley, art. 15, pág. 5',estudia:'Guía (Aprende): El Sistema Nacional de Educación y sus tres componentes'},
  {q:'Según la Ley, la Educación Básica consta de ___ años.',a:'nueve',acc:['nueve','9','nueve (9)'],k:'cp-basica-nueve',tema:'sist',norma:'Ley, art. 22, pág. 6',estudia:'Guía (Aprende): Los cuatro niveles de la Educación Formal'},
  {q:'El Reglamento de Centros Educativos es el Acuerdo Ejecutivo No. ___.',a:'1361-SE-2014',acc:['1361-SE-2014','1361-se-2014','1361 SE 2014','1361 se 2014','1361'],k:'cp-acuerdo-centros',tema:'tipo',norma:'Reglamento de Centros, encabezado, pág. 1',estudia:'Guía (Aprende): Las tres normas de esta misión'},
  {q:'A un centro en zona rural aislada se accede por caminos de terracería transitables solamente en temporada seca o por caminos de ___.',a:'herradura',acc:['herradura'],k:'cp-herradura',tema:'tipo',norma:'Reglamento de Centros, art. 12, pág. 3',estudia:'Guía (Aprende): Por su ubicación: de urbano a fronterizo'},
  {q:'La característica de los centros educativos masculino y femenino es la ___ del sexo de los educandos que atiende.',a:'unicidad',acc:['unicidad'],k:'cp-unicidad',tema:'tipo',norma:'Reglamento de Centros, art. 16, pág. 3',estudia:'Guía (Aprende): Jornada, educandos y forma de entrega'},
  {q:'La Ley hace a la Dirección del centro educativo responsable de la gestión ___ y de los resultados de calidad de la acción educativa.',a:'pedagógica',acc:['pedagogica','pedagógica'],k:'cp-gestion-pedagogica',tema:'gob',norma:'Ley, art. 45, pág. 10',estudia:'Guía (Aprende): La Dirección del centro educativo'},
  {q:'En el inciso c) del artículo 140 del Reglamento General, el impreso dice «Proyecto Educativo ___».',a:'Institucional',acc:['institucional'],k:'cp-institucional',tema:'gob',norma:'Reglamento General, art. 140, inciso c), pág. 17',estudia:'Guía (Aprende): El Consejo de Maestros'},
  {q:'Según el artículo 7 de la Ley, el Estado garantiza su ___.',a:'financiamiento',acc:['financiamiento'],k:'cp-financiamiento',tema:'grat',norma:'Ley, art. 7, pág. 2',estudia:'Guía (Aprende): La gratuidad: dos artículos, dos frases'},
  {q:'La cantidad de días trabajados en cada centro educativo se informa ___.',a:'mensualmente',acc:['mensualmente','cada mes','mensual'],k:'cp-mensualmente',tema:'grat',norma:'Ley, art. 16, pág. 5',estudia:'Guía (Aprende): Los doscientos días'}
];
const evalPRBank=[
  {term:'Cuatro, cinco y seis',def:'Edades de referencia de la Educación Pre-básica',k:'pr-prebasica-edades',tema:'sist',norma:'Ley, art. 21, pág. 6',estudia:'Guía (Aprende): Los cuatro niveles de la Educación Formal'},
  {term:'Quince a diecisiete',def:'Edades de referencia de la Educación Media',k:'pr-media-edades',tema:'sist',norma:'Ley, art. 23, pág. 6',estudia:'Guía (Aprende): Los cuatro niveles de la Educación Formal'},
  {term:'Artículo 20 de la Ley',def:'Enumera los niveles de la Educación Formal',k:'pr-art-20',tema:'sist',norma:'Ley, art. 20, pág. 6',estudia:'Guía (Aprende): Los cuatro niveles de la Educación Formal'},
  {term:'Por su Administración',def:'Oficiales y no gubernamentales',k:'pr-administracion',tema:'tipo',norma:'Reglamento de Centros, art. 7, numeral 1, pág. 2',estudia:'Guía (Aprende): Las siete clasificaciones del artículo 7'},
  {term:'Por la forma de entrega',def:'Presencial, a distancia, en casa, virtual y mixta',k:'pr-forma-entrega',tema:'tipo',norma:'Reglamento de Centros, art. 7, numeral 7, pág. 2',estudia:'Guía (Aprende): Las siete clasificaciones del artículo 7'},
  {term:'Carretera pavimentada o de terracería transitable en todo tiempo',def:'Así se llega a un centro con facilidades de comunicación',k:'pr-facilidades',tema:'tipo',norma:'Reglamento de Centros, art. 11, pág. 3',estudia:'Guía (Aprende): Por su ubicación: de urbano a fronterizo'},
  {term:'CED',def:'Consejo Escolar de Desarrollo del Centro Educativo',k:'pr-ced',tema:'gob',norma:'Reglamento General, art. 145, pág. 17',estudia:'Guía (Aprende): Asociación de Padres de Familia y Consejo Escolar de Desarrollo'},
  {term:'COMDE',def:'Consejo Municipal de Desarrollo Educativo',k:'pr-comde',tema:'gob',norma:'Reglamento General, art. 145, pág. 17',estudia:'Guía (Aprende): Asociación de Padres de Familia y Consejo Escolar de Desarrollo'},
  {term:'Doscientos',def:'Días de clase que tiene, al menos, el año lectivo',k:'pr-doscientos',tema:'grat',norma:'Ley, art. 16, pág. 5',estudia:'Guía (Aprende): Los doscientos días'},
  {term:'Responsabilidad administrativa y civil',def:'En ella incurre quien deja de informar los días trabajados',k:'pr-responsabilidad',tema:'grat',norma:'Ley, art. 16, pág. 5',estudia:'Guía (Aprende): Los doscientos días'}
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
// `norma` dice de qué norma, artículo y página sale.
const evalTFBankNuevo=[
  {q:'Según la Ley, la Educación Formal y la No Formal se ofrecen de manera presencial, a distancia o mixta.',a:true,k:'tf-formal-noformal-ofrecen',fuente:'Guía (Aprende): El Sistema Nacional de Educación y sus tres componentes',tema:'sist',norma:'Ley, art. 18, pág. 5'},
  {q:'Además de la evaluación anual, cada ciclo de la Educación Básica será evaluado como un todo.',a:true,k:'tf-ciclo-como-un-todo',fuente:'Guía (Aprende): Los cuatro niveles de la Educación Formal',tema:'sist',norma:'Ley, art. 22, pág. 6'},
  {q:'El Reglamento General dice que el Sistema Nacional de Educación permite a los educandos organizar su trayectoria educativa.',a:true,k:'tf-trayectoria',fuente:'Guía (Aprende): Componentes, niveles y modalidades: el Reglamento General',tema:'sist',norma:'Reglamento General, art. 22, pág. 5'},
  {q:'Por el nivel que atienden, el artículo 7 del Reglamento de Centros nombra también centros superiores.',a:false,k:'tf-nivel-sin-superiores',fuente:'Guía (Aprende): Las siete clasificaciones del artículo 7',tema:'tipo',norma:'Reglamento de Centros, art. 7, numeral 3, pág. 2'},
  {q:'El artículo 15 del Reglamento de Centros define una jornada «extendida», palabra que la lista de clasificaciones no usa.',a:true,k:'tf-extendida-no-en-lista',fuente:'Guía (Aprende): Jornada, educandos y forma de entrega',tema:'tipo',norma:'Reglamento de Centros, art. 15, pág. 3; Reglamento de Centros, art. 7, numeral 5, pág. 2'},
  {q:'En el artículo 7 del Reglamento de Centros, «Fronterizos» va seguido de punto y coma.',a:false,k:'tf-fronterizos-sin-punto-y-coma',fuente:'Guía (Aprende): Las siete clasificaciones del artículo 7',tema:'tipo',norma:'Reglamento de Centros, art. 7, numeral 2, pág. 2'},
  {q:'Según la Ley, la Dirección del centro educativo atiende acciones administrativas pertinentes.',a:true,k:'tf-acciones-administrativas',fuente:'Guía (Aprende): La Dirección del centro educativo',tema:'gob',norma:'Ley, art. 45, pág. 10'},
  {q:'El artículo 75 del Reglamento de Centros manda organizar el Gobierno Escolar por cada nivel y ciclo que atienda el centro.',a:true,k:'tf-gobierno-escolar-nivel-ciclo',fuente:'Guía (Aprende): El Gobierno Escolar de los educandos',tema:'gob',norma:'Reglamento de Centros, art. 75, pág. 9'},
  {q:'Según la Ley, el año lectivo puede darse por concluido antes de completar el número de días establecidos, si así lo acuerda el centro.',a:false,k:'tf-no-concluir',fuente:'Guía (Aprende): Los doscientos días',tema:'grat',norma:'Ley, art. 16, pág. 5'},
  {q:'El artículo 16 de la Ley escribe «Consejos Escolares de Desarrollo», con la palabra «Escolares».',a:false,k:'tf-16-sin-escolar',fuente:'Guía (Aprende): Los doscientos días',tema:'grat',norma:'Ley, art. 16, pág. 5'}
];
const evalMCBankNuevo=[
  {q:'¿En qué fecha se publicó la Ley Fundamental de Educación en La Gaceta?',o:['a) El 17 de septiembre de 2014','b) El 27 de febrero de 2025','c) El 22 de febrero de 2012','d) El 21 de agosto de 2013'],a:2,k:'mc-fecha-gaceta-ley',fuente:'Guía (Aprende): Las tres normas de esta misión',tema:'sist',norma:'Ley, encabezado, pág. 1'},
  {q:'¿Cuál de estas forma parte de lo que comprende la Educación No Formal, según la Ley?',o:['a) La educación vocacional','b) La educación básica','c) La educación universitaria','d) La educación pre-básica'],a:0,k:'mc-no-formal-comprende',fuente:'Guía (Aprende): El Sistema Nacional de Educación y sus tres componentes',tema:'sist',norma:'Ley, art. 25, pág. 6'},
  {q:'Según el Reglamento General, ¿qué son las modalidades?',o:['a) Los horarios de cada centro','b) Opciones curriculares para dar respuesta a requerimientos específicos de formación','c) Las jornadas de trabajo de cada centro','d) Los ciclos de la Educación Básica'],a:1,k:'mc-rg-modalidades',fuente:'Guía (Aprende): Componentes, niveles y modalidades: el Reglamento General',tema:'sist',norma:'Reglamento General, art. 23, pág. 5'},
  {q:'Para que un centro sea «urbano en zona vulnerable», ¿de cuántos de los componentes que enumera el artículo 10 del Reglamento de Centros deben carecer sus pobladores?',o:['a) De uno solo','b) De todos','c) De la mitad','d) De tres o más'],a:3,k:'mc-vulnerable-carecer',fuente:'Guía (Aprende): Por su ubicación: de urbano a fronterizo',tema:'tipo',norma:'Reglamento de Centros, art. 10, págs. 2 y 3'},
  {q:'Según el Reglamento de Centros, ¿entre qué horas se realiza la Jornada Matutina?',o:['a) Entre las seis de la mañana y las doce del medio día','b) Entre las siete de la mañana y la una de la tarde','c) Entre las ocho de la mañana y las dos de la tarde','d) Entre las cinco de la mañana y las once de la mañana'],a:0,k:'mc-matutina-horas',fuente:'Guía (Aprende): Jornada, educandos y forma de entrega',tema:'tipo',norma:'Reglamento de Centros, art. 15, pág. 3'},
  {q:'¿Cómo se realiza todo el proceso de aprendizaje en los centros educativos virtuales?',o:['a) Con materiales impresos en papel','b) Mediante sistemas o formatos digitales','c) Ante la presencia de un docente','d) Por radio'],a:1,k:'mc-virtuales',fuente:'Guía (Aprende): Jornada, educandos y forma de entrega',tema:'tipo',norma:'Reglamento de Centros, art. 20, pág. 3'},
  {q:'¿Qué órgano nombra primero el inciso c) del artículo 140 del Reglamento General como vía para el aporte de ideas y sugerencias del docente?',o:['a) El Consejo de Maestros','b) El Gobierno Escolar','c) La Junta de Selección','d) La Sociedad de Exalumnos'],a:0,k:'mc-maestros-via',fuente:'Guía (Aprende): El Consejo de Maestros',tema:'gob',norma:'Reglamento General, art. 140, inciso c), pág. 17'},
  {q:'¿A quiénes nombra el artículo 147 del Reglamento General entre quienes conforman la Comunidad Educativa, y que el artículo 44 de la Ley no menciona?',o:['a) A los educandos','b) A la comunidad','c) A los ex alumnos','d) Al personal directivo'],a:2,k:'mc-147-ex-alumnos',fuente:'Guía (Aprende): Asociación de Padres de Familia y Consejo Escolar de Desarrollo',tema:'gob',norma:'Reglamento General, art. 147, pág. 17; Ley, art. 44, pág. 10'},
  {q:'Según el artículo 145 del Reglamento General, ¿por medio de quiénes participa la Comunidad Educativa?',o:['a) Por quien dirige el centro, en nombre de todos','b) Por sorteo entre los vecinos','c) Por designación de la alcaldía','d) Por sus representantes elegidos'],a:3,k:'mc-145-representantes',fuente:'Guía (Aprende): Asociación de Padres de Familia y Consejo Escolar de Desarrollo',tema:'gob',norma:'Reglamento General, art. 145, pág. 17'},
  {q:'Según la Ley, ¿de acuerdo con qué será sancionada la contravención a la gratuidad?',o:['a) Con el Código Penal','b) Con el Reglamento respectivo','c) Con el Código de Trabajo','d) Con la Ley de Municipalidades'],a:1,k:'mc-sancion-reglamento',fuente:'Guía (Aprende): La gratuidad: dos artículos, dos frases',tema:'grat',norma:'Ley, art. 7, pág. 2'}
];
const evalCPBankNuevo=[
  {q:'El Reglamento General y el Reglamento de Centros Educativos se publicaron en La Gaceta No. ___.',a:'33,533',acc:['33,533','33533','33.533','33 533'],k:'cp-gaceta-reglamentos',fuente:'Guía (Aprende): Las tres normas de esta misión',tema:'sist',norma:'Reglamento General, encabezado, pág. 1; Reglamento de Centros, encabezado, pág. 1'},
  {q:'La Educación Formal se organiza en una secuencia regular de niveles, conducentes a grados y ___.',a:'títulos',acc:['titulos','títulos','titulo','título'],k:'cp-titulos',fuente:'Guía (Aprende): Los cuatro niveles de la Educación Formal',tema:'sist',norma:'Ley, art. 16, pág. 5'},
  {q:'La Ley dice que la educación universitaria o superior es objeto de una ley ___.',a:'especial',acc:['especial'],k:'cp-ley-especial',fuente:'Guía (Aprende): Los cuatro niveles de la Educación Formal',tema:'sist',norma:'Ley, art. 24, pág. 6'},
  {q:'Centro educativo urbano es también el de una población que, sin tener el rango de ciudad, alberga una población permanente mayor de ___ habitantes.',a:'veinte mil',acc:['veinte mil','20000','20.000','20,000','20 000','veinte mil (20.000)'],k:'cp-veinte-mil',fuente:'Guía (Aprende): Por su ubicación: de urbano a fronterizo',tema:'tipo',norma:'Reglamento de Centros, art. 9, pág. 2'},
  {q:'Un centro educativo en Zona Fronteriza está a una distancia máxima de ___ kilómetros de la línea fronteriza oficial.',a:'diez',acc:['diez','10','diez (10)'],k:'cp-diez-km',fuente:'Guía (Aprende): Por su ubicación: de urbano a fronterizo',tema:'tipo',norma:'Reglamento de Centros, art. 13, pág. 3'},
  {q:'Por los educandos que atiende, el artículo 7 del Reglamento de Centros nombra tres clases de centro: masculino, femenino y ___.',a:'mixto',acc:['mixto','mixtos'],k:'cp-mixto',fuente:'Guía (Aprende): Las siete clasificaciones del artículo 7',tema:'tipo',norma:'Reglamento de Centros, art. 7, numeral 6, pág. 2'},
  {q:'Según el artículo 145 del Reglamento General, la Comunidad Educativa realiza acciones de concertación y ___ del proceso educativo.',a:'vigilancia',acc:['vigilancia'],k:'cp-vigilancia',fuente:'Guía (Aprende): Asociación de Padres de Familia y Consejo Escolar de Desarrollo',tema:'gob',norma:'Reglamento General, art. 145, pág. 17'},
  {q:'El artículo 72 del Reglamento de Centros nombra también la Ley de ___ a la Educación Pública y Participación Comunitaria.',a:'Fortalecimiento',acc:['fortalecimiento'],k:'cp-fortalecimiento',fuente:'Guía (Aprende): Asociación de Padres de Familia y Consejo Escolar de Desarrollo',tema:'gob',norma:'Reglamento de Centros, art. 72, pág. 9'},
  {q:'La Ley prohíbe cualquier exigencia de contribuciones económicas o en ___.',a:'especie',acc:['especie','especies'],k:'cp-especie',fuente:'Guía (Aprende): La gratuidad: dos artículos, dos frases',tema:'grat',norma:'Ley, art. 7, pág. 2'},
  {q:'Los días trabajados se informan para que se apliquen los ___ y, en su caso, las sanciones correspondientes.',a:'correctivos',acc:['correctivos','correctivo'],k:'cp-correctivos',fuente:'Guía (Aprende): Los doscientos días',tema:'grat',norma:'Ley, art. 16, pág. 5'}
];
const evalPRBankNuevo=[
  {term:'Artículo 15 de la Ley',def:'Dice qué componentes conforman el Sistema Nacional de Educación',k:'pr-art-15',fuente:'Guía (Aprende): El Sistema Nacional de Educación y sus tres componentes',tema:'sist',norma:'Ley, art. 15, pág. 5'},
  {term:'Artículo 23 del Reglamento General',def:'Organiza el sistema en componentes, niveles y modalidades',k:'pr-art-23',fuente:'Guía (Aprende): Componentes, niveles y modalidades: el Reglamento General',tema:'sist',norma:'Reglamento General, art. 23, pág. 5'},
  {term:'Educación inicial',def:'Primera de las cuatro que comprende la Educación No Formal',k:'pr-inicial',fuente:'Guía (Aprende): El Sistema Nacional de Educación y sus tres componentes',tema:'sist',norma:'Ley, art. 25, pág. 6'},
  {term:'Por su ubicación',def:'Cinco clases, de urbanos a fronterizos',k:'pr-ubicacion',fuente:'Guía (Aprende): Por su ubicación: de urbano a fronterizo',tema:'tipo',norma:'Reglamento de Centros, art. 7, numeral 2, pág. 2'},
  {term:'Por el nivel que atienden',def:'Pre básicos, básicos y medios',k:'pr-por-nivel',fuente:'Guía (Aprende): Las siete clasificaciones del artículo 7',tema:'tipo',norma:'Reglamento de Centros, art. 7, numeral 3, pág. 2'},
  {term:'Artículo 1 del Reglamento de Centros',def:'Dice a qué centros alcanza ese reglamento',k:'pr-art-1',fuente:'Guía (Aprende): El centro educativo, base del sistema',tema:'tipo',norma:'Reglamento de Centros, art. 1, pág. 1'},
  {term:'CODDE',def:'Consejos Distritales de Desarrollo Educativo',k:'pr-codde',fuente:'Guía (Aprende): Asociación de Padres de Familia y Consejo Escolar de Desarrollo',tema:'gob',norma:'Reglamento General, art. 145, pág. 17'},
  {term:'Artículo 44 de la Ley',def:'Dice que los centros educativos son la base del sistema',k:'pr-art-44',fuente:'Guía (Aprende): El centro educativo, base del sistema',tema:'gob',norma:'Ley, art. 44, pág. 10'},
  {term:'Artículo 3 del Reglamento de Centros',def:'Llama centro educativo a todo espacio, físico o virtual, en el que se generan aprendizajes',k:'pr-art-3',fuente:'Guía (Aprende): El centro educativo, base del sistema',tema:'gob',norma:'Reglamento de Centros, art. 3, pág. 1'},
  {term:'Página 2 de la Ley',def:'Allí está el artículo de la gratuidad',k:'pr-pagina-2',fuente:'Guía (Aprende): La gratuidad: dos artículos, dos frases',tema:'grat',norma:'Ley, art. 7, pág. 2'}
];

// ===================== PRUEBA DE PENSAMIENTO CRÍTICO =====================
// Los casos son centros oficiales donde se cobró y se cerró el año
// antes de tiempo: los artículos 7 y 16 de la Ley. Todas las
// situaciones son inventadas. La pauta del caso es la misma para los
// tres casos del banco: por eso tienen la misma forma (algo que se
// exige a las familias, un año que se cierra antes y días trabajados
// que nadie informa).
// Para que ninguna pregunta le sople a otra, cada banco trabaja
// artículos distintos: el caso, la gratuidad y el año lectivo; los
// errores, cuántos componentes, niveles, años y criterios hay; la
// comparación, las dos frases de la gratuidad y los nombres del
// consejo; las causas y los efectos, los tipos de centro y el gobierno
// del centro.
// En las pautas, lo que va en MAYÚSCULAS es lo que el examinado debe
// escribir: la sonda de pistas lo lee así. Por eso ningún artículo ni
// ninguna sigla va en mayúsculas dentro de una pauta de errores.
const critTextos={
  caso:'Caso de análisis: un centro oficial que cobra y que cierra el año antes de tiempo',
  decision:'Toma de decisiones: ¿qué hace usted?',
  decisionPregunta:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno, qué artículo de estas tres normas lo respalda y qué haría primero.',
  decisionPreguntaHoja:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno y qué artículo de estas tres normas lo respalda.',
  comparacionPregunta:'1. ¿Qué dice el texto de cada caso? 2. ¿En qué se parecen? 3. ¿En qué detalle está la diferencia?'
};
const critCaseBank=[
  {k:'ca-cuota-y-cierre',txt:'En un centro oficial inventado, a cada familia se le pide una cuota en dinero para matricular a sus hijos, y a quien no la paga no se le recibe. En noviembre, quien dirige da por terminado el año aunque faltan varias semanas de clases, y en todo el año nadie informó cuántos días se trabajaron.'},
  {k:'ca-papel-y-pintura',txt:'En un centro oficial inventado, un docente pide a cada educando una resma de papel y un galón de pintura como condición para darle sus calificaciones. El centro perdió muchos días por actividades que no eran de clase, cerró el año con los que llevaba y de los días trabajados no hay un solo informe.'},
  {k:'ca-rifa-forzosa',txt:'En un centro oficial inventado, las autoridades del centro mandan que cada familia compre boletos de una rifa; a quien no los compra no se le da la constancia de su hijo. El año se cerró un mes antes «porque ya se vio todo» y los informes de días trabajados nunca se hicieron.'}
];
const critCaseQuestions=[
  '1. ¿Qué disposiciones de la Ley Fundamental de Educación se dejaron de cumplir?',
  '2. ¿Qué dice cada artículo? Cite la norma, el artículo y la página.',
  '3. ¿A quién perjudica y por qué?',
  '4. ¿Qué haría usted si dirigiera ese centro? Proponga tres acciones, en orden.',
];
const critCaseGuides=[
  'Se dejaron de cumplir dos artículos de la Ley: el de la gratuidad, que prohíbe cualquier exigencia de contribuciones económicas o en especie por parte de los docentes o autoridades educativas; y el del año lectivo, que pide al menos doscientos días de clase, no deja darlo por concluido antes de completarlos y obliga a informar mensualmente los días trabajados.',
  'Artículo 7: «La educación ofrecida en los establecimientos oficiales es gratuita, el Estado garantiza su financiamiento. Queda prohibida cualquier exigencia de contribuciones económicas o en especie por parte de los docentes o autoridades educativas. La contravención a esta norma, será sancionada de acuerdo al Reglamento respectivo» (Ley, art. 7, pág. 2). Artículo 16: «El año lectivo consta de, al menos, doscientos (200) días de clase u otra unidad de medida equivalente. El año lectivo no podrá darse por concluido, sino hasta completar el número de días establecidos» (Ley, art. 16, pág. 5).',
  'Respuesta razonada: por ejemplo, a los educandos, que pierden días de clase y a quienes se les condiciona un servicio que la Ley llama gratuito; a sus familias, a quienes se les exige lo que la Ley prohíbe exigir; y a las autoridades educativas, que incurren en responsabilidad administrativa y civil cuando omiten informar los días trabajados (Ley, arts. 7 y 16, págs. 2 y 5).',
  'Respuesta abierta: por ejemplo, suspender de inmediato toda exigencia y entregar lo que se condicionó; contar los días de clase que faltan para llegar a doscientos y no cerrar el año antes; y llevar la cuenta de los días trabajados para que se informe cada mes. El artículo 8 del Reglamento de Centros dice que la condición de centro oficial no excluye las aportaciones financieras de las municipalidades, padres de familia, instituciones y comunidad educativa en general (Reglamento de Centros, art. 8, pág. 2): lo que la Ley prohíbe es exigirlas. Con qué reglamento se sanciona, la Ley no lo dice: escribe «el Reglamento respectivo». Es una fuente pendiente.',
];
const critErrorBank=[
  {k:'er-componentes-y-niveles',txt:'"El Sistema Nacional de Educación está conformado por dos componentes. Y la Educación Formal se organiza en seis niveles".',g1:'está conformado por TRES componentes: Educación Formal, Educación No Formal y Educación Informal (Ley, art. 15, pág. 5).',g2:'se organiza en CUATRO niveles: Pre-básica, Básica, Media y Superior (Ley, art. 20, pág. 6).'},
  {k:'er-basica-y-media',txt:'"La Educación Básica consta de seis años. Y las edades de referencia de la Educación Media van de los doce a los catorce años".',g1:'consta de NUEVE años, en ciclos secuenciales y continuos (Ley, art. 22, pág. 6).',g2:'van de los QUINCE a los DIECISIETE años (Ley, art. 23, pág. 6).'},
  {k:'er-criterios-y-ultimo',txt:'"El artículo 7 del Reglamento de Centros clasifica los centros con cinco criterios. Y el último criterio es la jornada de trabajo".',g1:'los clasifica con SIETE criterios numerados (Reglamento de Centros, art. 7, pág. 2).',g2:'el último, el numeral 7, es la forma de ENTREGA; la jornada de trabajo es el numeral 5 (Reglamento de Centros, art. 7, numerales 5 y 7, pág. 2).'}
];
const critDecisionBank=[
  'La Asociación de Padres de Familia de su centro le propone fijar un aporte en dinero para arreglar el techo, y que a quien no lo dé no se le reciba la matrícula. Puede aceptar la propuesta tal cual, puede rechazar toda ayuda de las familias, o puede separar las dos cosas: lo que nadie puede exigir y lo que una familia o una institución quiera aportar por su voluntad.',
  'Falta un mes para terminar el año y su centro lleva menos días de clase de los que debería. Puede cerrar en la fecha de siempre y no decir nada, puede anotar como trabajados días que no lo fueron, o puede decir cuántos días lleva de verdad y organizar con los docentes cómo completar los que faltan.',
  'Un grupo de vecinos le pide abrir en su centro un turno para jóvenes que trabajan de día. Puede abrirlo usted por su cuenta la semana que viene, puede decirles que eso es imposible, o puede llevar la solicitud por el camino que la norma señala para que se apruebe el horario de trabajo del centro.',
];
const critDecisionGuide='No hay una sola respuesta correcta. Se valora que quien responde diga qué gana y qué arriesga con cada camino y que cite el artículo que lo respalda (por ejemplo: «Queda prohibida cualquier exigencia de contribuciones económicas o en especie por parte de los docentes o autoridades educativas», Ley, art. 7, pág. 2, junto con «La condición de centro oficial no excluye las aportaciones financieras provenientes de las municipalidades, padres de familia, instituciones y comunidad educativa en general», Reglamento de Centros, art. 8, pág. 2; «El año lectivo no podrá darse por concluido, sino hasta completar el número de días establecidos», Ley, art. 16, pág. 5; y «Las Direcciones Departamentales de Educación, aprobarán para cada centro educativo la jornada que deberá aplicar, para ello contará con la propuesta elevada a su consideración por la respectiva Dirección Municipal o Distrital de Educación», Reglamento de Centros, art. 15, pág. 3). Estas tres normas no dicen cómo se recibe un aporte voluntario ni cómo se reponen los días: dicen qué está prohibido, cuántos días son y quién aprueba.';
const critCompareBank=[
  {k:'co-exigir-y-aportar',a:'«En un centro oficial, la municipalidad regala pupitres y una empresa del barrio paga la pintura de las aulas, sin que nadie se lo pida».',b:'«En otro centro oficial, un docente le dice a cada familia que sin su contribución no habrá calificaciones».',ga:'cabe en la segunda frase del artículo 8: la condición de centro oficial no excluye las aportaciones (Reglamento de Centros, art. 8, pág. 2).',gb:'es lo que la Ley prohíbe: cualquier exigencia de contribuciones por parte de los docentes o autoridades educativas (Ley, art. 7, pág. 2).',gr:'Se parecen en que en los dos centros entra al centro algo que no viene del presupuesto del Estado. La diferencia está en un verbo: aportar no es exigir. La prohibición está en el artículo 7 de la Ley y le habla a docentes y autoridades educativas; el artículo 8 del Reglamento de Centros no la borra ni la repite: dice que el centro sigue siendo oficial aunque reciba aportaciones.'},
  {k:'co-nombres-del-consejo',a:'«Una hoja de estudio copia el artículo 72 del Reglamento de Centros con el nombre que el impreso da al consejo».',b:'«Otra hoja copia el artículo 16 de la Ley con el nombre que el impreso da a los consejos, que es otro».',ga:'el artículo 72 dice «Consejo Escolar de Desarrollo» (Reglamento de Centros, art. 72, pág. 9).',gb:'el artículo 16 dice «Consejos de Desarrollo del Centro Educativo» (Ley, art. 16, pág. 5).',gr:'Se parecen en que las dos nombran un consejo del centro y en que las dos copian el impreso sin cambiarlo. La diferencia está en las palabras: una forma trae «Escolar» y no trae «del Centro Educativo»; la otra, al revés. El Reglamento General usa una tercera forma, con sigla: «Consejo Escolar de Desarrollo del Centro Educativo (CED)» (Reglamento General, arts. 140 y 145, pág. 17). Los impresos usan formas distintas y esta misión no las iguala por su cuenta.'},
  {k:'co-proyecto-dos-nombres',a:'«Una hoja de estudio copia el inciso c) del artículo 140 del Reglamento General con las palabras del impreso».',b:'«Otra hoja copia el artículo 145 del mismo reglamento con las palabras del impreso, que son otras».',ga:'el inciso c) dice «Proyecto Educativo Institucional» (Reglamento General, art. 140, inciso c), pág. 17).',gb:'el artículo 145 dice «Proyecto Educativo de Centro (PEC)» (Reglamento General, art. 145, pág. 17).',gr:'Se parecen en que las dos nombran un proyecto del centro, en la misma página del mismo reglamento, y en que las dos copian el impreso sin cambiarlo. La diferencia está en el nombre: «Institucional» en el artículo 140 y «de Centro (PEC)» en el artículo 145. El reglamento no dice si son lo mismo, y esta misión tampoco lo afirma.'}
];
const critCauseBank=[
  {k:'cau-ocho-kilometros',cause:'Un centro queda a ocho kilómetros, en línea recta, de la línea fronteriza con Nicaragua.',guide:'Por su ubicación, es un centro en Zona Fronteriza.'},
  {k:'cau-camino-de-verano',cause:'A una aldea solo se llega por un camino de tierra que se cierra con las lluvias.',guide:'Su centro está en zona rural aislada.'},
  {k:'cau-solo-ninas',cause:'Un centro atiende únicamente a niñas.',guide:'Por los educandos que atiende, es femenino.'},
  {k:'cau-todo-digital',cause:'En un centro, todo el proceso de aprendizaje se hace mediante sistemas o formatos digitales.',guide:'Por la forma en que da el servicio, es virtual.'},
  {k:'cau-persona-natural',cause:'Una persona natural funda y administra un centro con autorización del Estado.',guide:'Ese centro es no gubernamental.'},
  {k:'cau-docente-con-idea',cause:'Una docente tiene una sugerencia para mejorar el proceso educativo.',guide:'Puede aportarla a través del Consejo de Maestros.'}
];
const critEffectBank=[
  {k:'ef-tutor-en-el-hogar',effect:'Un educando aprende en su hogar, con la tutoría de su madre.',guide:'Su centro educativo es de los llamados «en casa».'},
  {k:'ef-presupuesto-hecho',effect:'El centro tiene listo su presupuesto anual, hecho a partir de sus necesidades.',guide:'La Dirección del centro educativo lo elaboró.'},
  {k:'ef-gobierno-por-ciclo',effect:'En el centro hay un Gobierno Escolar por cada nivel y ciclo que atiende.',guide:'El Reglamento de Centros manda organizarlo así.'},
  {k:'ef-representantes',effect:'Los padres de familia tienen representantes en la gestión de la educación.',guide:'La Comunidad Educativa participa por medio de sus representantes elegidos.'},
  {k:'ef-sabados-y-domingos',effect:'Los educandos de un centro asisten sobre todo los fines de semana y estudian con materiales impresos y grabaciones.',guide:'Es un centro educativo a distancia.'},
  {k:'ef-manana-y-tarde',effect:'Los mismos educandos asisten al centro por la mañana y por la tarde.',guide:'El centro aplica la jornada extendida.'},
  {k:'ef-otro-reglamento',effect:'A un centro no gubernamental no se le aplica el Reglamento de Centros Educativos.',guide:'Su funcionamiento lo regula su respectivo reglamento.'}
];

// ===================== TEMAS =====================
// Los cuatro temas de la misión. Con ellos reparte sus preguntas el
// diagnóstico y dice el panel de «qué falta» de qué tema es cada fallo.
// `seccion` es la tarjeta de la guía de estudio donde empieza el tema;
// `normas` dice los artículos y las páginas que abarca.
const temasDirectiva=[
  {id:'sist',nombre:'El sistema: componentes, niveles y modalidades',emoji:'🧩',seccion:'Guía (Aprende): El Sistema Nacional de Educación y sus tres componentes',normas:'Ley, encabezado y arts. 8 y 15 a 25, págs. 1, 2, 5 y 6; Reglamento General, encabezado y arts. 22 a 25, págs. 1 y 5'},
  {id:'tipo',nombre:'Los tipos de centro educativo',emoji:'🏫',seccion:'Guía (Aprende): Las siete clasificaciones del artículo 7',normas:'Reglamento de Centros, encabezado y arts. 1, 2 y 7 a 20, págs. 1 a 3'},
  {id:'gob',nombre:'El gobierno del centro',emoji:'🧭',seccion:'Guía (Aprende): La Dirección del centro educativo',normas:'Ley, arts. 44 y 45, pág. 10; Reglamento General, arts. 140, 145 y 147, pág. 17; Reglamento de Centros, arts. 3, 72 y 75, págs. 1 y 9'},
  {id:'grat',nombre:'La gratuidad y los doscientos días',emoji:'📅',seccion:'Guía (Aprende): La gratuidad: dos artículos, dos frases',normas:'Ley, arts. 7 y 16, págs. 2 y 5; Reglamento de Centros, art. 8, pág. 2'}
];

// ===================== DIAGNÓSTICO DE ENTRADA =====================
// Cuarenta preguntas mixtas, diez por tema: verdadero o falso (`vf`),
// selección (`sel`) y completar (`comp`). No son las del examen: aquí
// se pregunta el dato de frente, para saber qué se trae antes de
// estudiar. Cada una dice su `tema` y su `norma` (norma, artículo y
// página); con eso el diagnóstico le dice a quien estudia qué le falta
// y dónde está.
const diagnosticoBanco=[
  // ── Tema 1 · El sistema: componentes, niveles y modalidades ──
  {k:'dg-a-01',tema:'sist',tipo:'sel',q:'¿Cuántos componentes conforman el Sistema Nacional de Educación?',o:['Dos','Tres','Cuatro','Cinco'],a:1,norma:'Ley, art. 15, pág. 5'},
  {k:'dg-a-02',tema:'sist',tipo:'sel',q:'¿Cuántos niveles tiene la Educación Formal?',o:['Tres','Cinco','Seis','Cuatro'],a:3,norma:'Ley, art. 20, pág. 6'},
  {k:'dg-a-03',tema:'sist',tipo:'sel',q:'¿Qué es la Educación Informal, según la Ley?',o:['Todo conocimiento libre y espontáneamente adquirido','La que se da los fines de semana','La que no entrega título','La que ofrecen los centros no gubernamentales'],a:0,norma:'Ley, art. 19, pág. 5'},
  {k:'dg-a-04',tema:'sist',tipo:'sel',q:'¿Qué artículo del Reglamento General organiza el sistema en componentes, niveles y modalidades?',o:['El artículo 7','El artículo 145','El artículo 23','El artículo 72'],a:2,norma:'Reglamento General, art. 23, pág. 5'},
  {k:'dg-a-05',tema:'sist',tipo:'vf',q:'La Educación Media es gratuita y obligatoria.',a:true,norma:'Ley, art. 23, pág. 6'},
  {k:'dg-a-06',tema:'sist',tipo:'vf',q:'La Educación Superior es uno de los niveles de la Educación Formal.',a:true,norma:'Ley, art. 20, pág. 6'},
  {k:'dg-a-07',tema:'sist',tipo:'vf',q:'La Educación No Formal es uno de los niveles de la Educación Formal.',a:false,norma:'Ley, arts. 15 y 20, págs. 5 y 6'},
  {k:'dg-a-08',tema:'sist',tipo:'comp',q:'La Educación Básica se divide en ___ ciclos.',a:'tres',acc:['tres','3'],norma:'Ley, art. 22, pág. 6'},
  {k:'dg-a-09',tema:'sist',tipo:'comp',q:'Las edades de referencia de la Educación Básica van de los seis a los ___ años.',a:'catorce',acc:['catorce','14'],norma:'Ley, art. 22, pág. 6'},
  {k:'dg-a-10',tema:'sist',tipo:'comp',q:'La Ley Fundamental de Educación se publicó en La Gaceta el 22 de ___ de 2012.',a:'febrero',acc:['febrero'],norma:'Ley, encabezado, pág. 1'},
  // ── Tema 2 · Los tipos de centro educativo ──
  {k:'dg-b-01',tema:'tipo',tipo:'sel',q:'¿Qué artículo del Reglamento de Centros clasifica los centros educativos?',o:['El artículo 7','El artículo 16','El artículo 45','El artículo 72'],a:0,norma:'Reglamento de Centros, art. 7, pág. 2'},
  {k:'dg-b-02',tema:'tipo',tipo:'sel',q:'Por su administración, ¿cómo se clasifican los centros?',o:['En públicos y privados','En urbanos y rurales','En oficiales y no gubernamentales','En presenciales y virtuales'],a:2,norma:'Reglamento de Centros, art. 7, numeral 1, pág. 2'},
  {k:'dg-b-03',tema:'tipo',tipo:'sel',q:'¿Cuál de estas clases de centro está en la clasificación «por su ubicación»?',o:['Vespertino','Femenino','Virtual','Fronterizos'],a:3,norma:'Reglamento de Centros, art. 7, numeral 2, pág. 2'},
  {k:'dg-b-04',tema:'tipo',tipo:'sel',q:'¿En qué jornada asisten los mismos educandos por la mañana y por la tarde?',o:['En la nocturna','En la extendida','En la mixta','En la matutina'],a:1,norma:'Reglamento de Centros, art. 15, pág. 3'},
  {k:'dg-b-05',tema:'tipo',tipo:'vf',q:'Por la forma de entrega, un centro puede ser «en casa».',a:true,norma:'Reglamento de Centros, art. 7, numeral 7, pág. 2'},
  {k:'dg-b-06',tema:'tipo',tipo:'vf',q:'Los centros mixtos atienden población de educandos de ambos sexos.',a:true,norma:'Reglamento de Centros, art. 16, pág. 3'},
  {k:'dg-b-07',tema:'tipo',tipo:'vf',q:'La Jornada Nocturna se realiza entre las seis de la mañana y las doce del medio día.',a:false,norma:'Reglamento de Centros, art. 15, pág. 3'},
  {k:'dg-b-08',tema:'tipo',tipo:'comp',q:'El artículo 7 del Reglamento de Centros tiene ___ numerales.',a:'siete',acc:['siete','7'],norma:'Reglamento de Centros, art. 7, pág. 2'},
  {k:'dg-b-09',tema:'tipo',tipo:'comp',q:'El artículo 7 del Reglamento de Centros está en la página ___ del PDF.',a:'2',acc:['2','dos'],norma:'Reglamento de Centros, art. 7, pág. 2'},
  {k:'dg-b-10',tema:'tipo',tipo:'comp',q:'Son centros ___ los sostenidos con fondos provenientes del sistema tributario nacional.',a:'oficiales',acc:['oficiales','oficial'],norma:'Reglamento de Centros, art. 8, pág. 2'},
  // ── Tema 3 · El gobierno del centro ──
  {k:'dg-c-01',tema:'gob',tipo:'sel',q:'¿Qué artículo de la Ley habla de la Dirección del centro educativo?',o:['El artículo 7','El artículo 16','El artículo 20','El artículo 45'],a:3,norma:'Ley, art. 45, pág. 10'},
  {k:'dg-c-02',tema:'gob',tipo:'sel',q:'¿Qué manda organizar en cada centro el artículo 72 del Reglamento de Centros?',o:['La Asociación de Padres de Familia y el Consejo Escolar de Desarrollo','El Consejo de Maestros y la Junta de Selección','El Gobierno Escolar y el comité de disciplina','La tienda escolar y la biblioteca'],a:0,norma:'Reglamento de Centros, art. 72, pág. 9'},
  {k:'dg-c-03',tema:'gob',tipo:'sel',q:'¿En qué norma se nombra al Consejo de Maestros como vía para el aporte de ideas y sugerencias?',o:['En la Ley, artículo 16','En el Reglamento General, artículo 140','En el Reglamento de Centros, artículo 7','En la Ley, artículo 7'],a:1,norma:'Reglamento General, art. 140, inciso c), pág. 17'},
  {k:'dg-c-04',tema:'gob',tipo:'sel',q:'¿Qué manda organizar el artículo 75 del Reglamento de Centros?',o:['La Asociación de Padres de Familia','El Consejo de Maestros','El Gobierno Escolar','El inventario'],a:2,norma:'Reglamento de Centros, art. 75, pág. 9'},
  {k:'dg-c-05',tema:'gob',tipo:'vf',q:'La Ley dice que los centros educativos constituyen la base del Sistema Nacional de Educación.',a:true,norma:'Ley, art. 44, pág. 10'},
  {k:'dg-c-06',tema:'gob',tipo:'vf',q:'El artículo 72 del Reglamento de Centros escribe «Consejo Escolar de Desarrollo», sin «del Centro Educativo».',a:true,norma:'Reglamento de Centros, art. 72, pág. 9'},
  {k:'dg-c-07',tema:'gob',tipo:'vf',q:'El artículo 140 del Reglamento General describe cómo se organiza el Consejo de Maestros.',a:false,norma:'Reglamento General, art. 140, inciso c), pág. 17'},
  {k:'dg-c-08',tema:'gob',tipo:'comp',q:'La sigla CED quiere decir Consejo Escolar de ___ del Centro Educativo.',a:'Desarrollo',acc:['desarrollo'],norma:'Reglamento General, art. 145, pág. 17'},
  {k:'dg-c-09',tema:'gob',tipo:'comp',q:'El artículo 145 del Reglamento General dice «Proyecto Educativo de ___ (PEC)».',a:'Centro',acc:['centro'],norma:'Reglamento General, art. 145, pág. 17'},
  {k:'dg-c-10',tema:'gob',tipo:'comp',q:'Los artículos 44 y 45 de la Ley están en la página ___ del PDF.',a:'10',acc:['10','diez'],norma:'Ley, arts. 44 y 45, pág. 10'},
  // ── Tema 4 · La gratuidad y los doscientos días ──
  {k:'dg-d-01',tema:'grat',tipo:'sel',q:'¿Qué artículo de la Ley trata de la gratuidad de la educación?',o:['El artículo 15','El artículo 45','El artículo 7','El artículo 20'],a:2,norma:'Ley, art. 7, pág. 2'},
  {k:'dg-d-02',tema:'grat',tipo:'sel',q:'¿Cuántos días de clase tiene, al menos, el año lectivo?',o:['Doscientos','Ciento ochenta','Doscientos veinte','Ciento sesenta'],a:0,norma:'Ley, art. 16, pág. 5'},
  {k:'dg-d-03',tema:'grat',tipo:'sel',q:'¿Qué prohíbe la Ley a los docentes o autoridades educativas?',o:['Recibir donaciones de una institución','Cualquier exigencia de contribuciones económicas o en especie','Trabajar con la municipalidad','Organizar a los padres de familia'],a:1,norma:'Ley, art. 7, pág. 2'},
  {k:'dg-d-04',tema:'grat',tipo:'sel',q:'¿Qué artículo del Reglamento de Centros dice que la condición de centro oficial no excluye las aportaciones financieras?',o:['El artículo 72','El artículo 7','El artículo 15','El artículo 8'],a:3,norma:'Reglamento de Centros, art. 8, pág. 2'},
  {k:'dg-d-05',tema:'grat',tipo:'vf',q:'La educación ofrecida en los establecimientos oficiales es gratuita.',a:true,norma:'Ley, art. 7, pág. 2'},
  {k:'dg-d-06',tema:'grat',tipo:'vf',q:'El año lectivo puede medirse también en otra unidad de medida equivalente a los días de clase.',a:true,norma:'Ley, art. 16, pág. 5'},
  {k:'dg-d-07',tema:'grat',tipo:'vf',q:'La prohibición de exigir contribuciones está escrita en el artículo 8 del Reglamento de Centros.',a:false,norma:'Ley, art. 7, pág. 2; Reglamento de Centros, art. 8, pág. 2'},
  {k:'dg-d-08',tema:'grat',tipo:'comp',q:'El artículo 16 de la Ley está en la página ___ del PDF.',a:'5',acc:['5','cinco'],norma:'Ley, art. 16, pág. 5'},
  {k:'dg-d-09',tema:'grat',tipo:'comp',q:'Las sanciones por los días no trabajados se aplican conforme al ___ del Docente Hondureño.',a:'Estatuto',acc:['estatuto'],norma:'Ley, art. 16, pág. 5'},
  {k:'dg-d-10',tema:'grat',tipo:'comp',q:'Cuando las autoridades educativas omiten informar los días trabajados, incurren en responsabilidad administrativa y ___.',a:'civil',acc:['civil'],norma:'Ley, art. 16, pág. 5'}
];

// ===================== LABORATORIO DEL DIRECTOR =====================
// Casos de director: «¿qué hace usted si…?». Cada uno se resuelve con
// un artículo de las tres normas, y `norma` dice la norma, el artículo
// y la página. Ninguna opción correcta afirma más de lo que el impreso
// dice: cuando el artículo no resuelve algo (cómo se organiza el
// Consejo de Maestros, con qué reglamento se sanciona un cobro, cómo
// se forma el Gobierno Escolar), la opción correcta lo dice así. Una
// sola opción lleva `ok:true`. El «Centro de Educación Básica Cerro de
// Tinta» no existe: es inventado, y la misión lo dice.
const laboratorioDirector={
  titulo:'Aplique las tres normas en su centro',
  intro:'Usted dirige el Centro de Educación Básica Cerro de Tinta, un centro inventado. La Ley Fundamental de Educación no escribe «el director»: habla de «La Dirección del centro educativo». Aquí usted aplica la Ley, su Reglamento General y el Reglamento de Centros Educativos a situaciones del centro, sin cambiarles las palabras. Lea cada caso, decida qué haría usted y compare su decisión con el artículo que lo resuelve.',
  casos:[
    {k:'lab-componentes',tema:'sist',titulo:'Ley, art. 15 · Los tres componentes',
     situacion:'En una reunión, un padre de familia le dice que el taller de costura que da una organización del barrio «no es educación, porque no da título».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le doy la razón: solo es educación lo que pasa en el aula.',ok:false,porque:'La Ley no dice eso. El Sistema Nacional de Educación tiene tres componentes y la Educación Formal es solo uno.'},
       {t:'Le explico que el Sistema Nacional de Educación tiene tres componentes: Educación Formal, Educación No Formal y Educación Informal, y que la No Formal desarrolla programas para la formación y la capacitación.',ok:true,porque:'Es el artículo 15 de la Ley: «1) Educación Formal; 2) Educación No Formal; y, 3) Educación Informal». Y el artículo 17 dice que la Educación No Formal «Desarrolla programas y acciones educativas para la formación, la capacitación y la formación artística, reconversión productiva y laboral, la promoción comunitaria y el mejoramiento de las condiciones de vida».'},
       {t:'Le digo que eso es Educación Informal.',ok:false,porque:'La Educación Informal es «todo conocimiento libre y espontáneamente adquirido» (Ley, art. 19). Un taller con programa no es eso.'}
     ],norma:'Ley, arts. 15 y 17, pág. 5'},
    {k:'lab-niveles',tema:'sist',titulo:'Ley, art. 20 · Niveles y componentes no son lo mismo',
     situacion:'En el círculo de estudio para el concurso, un compañero escribe en su resumen: «Los niveles del sistema son tres: formal, no formal e informal».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo dejo así: es cuestión de palabras.',ok:false,porque:'No es cuestión de palabras: la Ley llama componentes a unos y niveles a otros, y en un examen se preguntan por separado.'},
       {t:'Le digo que los niveles son tres, pero otros: primaria, secundaria y universidad.',ok:false,porque:'La Ley no usa esas palabras. Los niveles de la Educación Formal son cuatro: Pre-básica, Básica, Media y Superior.'},
       {t:'Le corrijo: esos tres son los componentes. Los niveles son de la Educación Formal y son cuatro: Pre-básica, Básica, Media y Superior.',ok:true,porque:'Los componentes están en el artículo 15 de la Ley (pág. 5) y los niveles en el artículo 20 (pág. 6). El artículo 23 del Reglamento General los pone juntos: componentes, niveles y modalidades.'}
     ],norma:'Ley, arts. 15 y 20, págs. 5 y 6; Reglamento General, art. 23, pág. 5'},
    {k:'lab-prebasica',tema:'sist',titulo:'Ley, art. 21 · El año de Pre-básica',
     situacion:'Llega una madre a matricular a su hijo de seis años en el primer año de Básica. El niño no cursó Pre-básica: en su aldea no hay ningún centro que la ofrezca.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Leo el artículo completo: el año de Pre-básica se requiere «donde existen condiciones de cobertura». En su aldea no las hay.',ok:true,porque:'Es el artículo 21 de la Ley: «Para ingresar a la educación básica se requiere, donde existen condiciones de cobertura, haber cursado al menos un (1) año de educación pre-básica». La condición está escrita en el mismo artículo.'},
       {t:'Lo rechazo: sin Pre-básica nadie entra.',ok:false,porque:'El artículo 21 no dice «nadie»: dice «donde existen condiciones de cobertura».'},
       {t:'Le digo que la Pre-básica no es obligatoria.',ok:false,porque:'El artículo 21 dice que la Educación Pre-básica «es gratuita y obligatoria».'}
     ],norma:'Ley, art. 21, pág. 6'},
    {k:'lab-ciclos',tema:'sist',titulo:'Ley, art. 22 · Nueve años, tres ciclos',
     situacion:'Un docente recién llegado le pregunta cuántos años tiene la Educación Básica y si los ciclos se evalúan.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le digo que son seis años y que solo hay evaluación anual.',ok:false,porque:'La Ley dice nueve años, y añade una evaluación de cada ciclo.'},
       {t:'Le digo que son nueve años en dos ciclos.',ok:false,porque:'Son tres ciclos secuenciales y continuos de tres años cada uno.'},
       {t:'Le digo que consta de nueve años, en tres ciclos de tres años cada uno, y que además de la evaluación anual cada ciclo será evaluado como un todo.',ok:true,porque:'Es el artículo 22 de la Ley: «Consta de nueve (9) años, con edades de referencia desde los seis (6) a los catorce (14) años y se divide en tres (3) ciclos secuenciales y continuos de tres (3) años cada uno. Además de la evaluación anual, cada ciclo será evaluado como un todo».'}
     ],norma:'Ley, art. 22, pág. 6'},
    {k:'lab-clasificar',tema:'tipo',titulo:'Reglamento de Centros, art. 7 · Clasifique su centro',
     situacion:'La Dirección Municipal le pide llenar un formulario con la clasificación de su centro «según el reglamento». El centro es del Estado, queda en una aldea a la que se llega todo el año por carretera de terracería, atiende los tres ciclos de Básica, trabaja por la mañana, recibe niñas y niños y da clases con el docente presente.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Escribo solo «escuela pública rural».',ok:false,porque:'El artículo 7 no usa «pública» y no clasifica con un solo criterio: usa siete.'},
       {t:'Lo clasifico con los siete criterios del artículo 7: oficial; rural en zona con facilidades de comunicación; básico; básico con primero, segundo y tercer ciclo; matutino; mixto; y presencial.',ok:true,porque:'Son los siete numerales del artículo 7 del Reglamento de Centros: administración, ubicación, nivel, modalidad, jornada de trabajo, educandos que atiende y forma de entrega.'},
       {t:'Lo clasifico solo por su ubicación y por su jornada, que es lo que importa.',ok:false,porque:'El artículo 7 trae siete criterios numerados y ninguno sobra.'}
     ],norma:'Reglamento de Centros, art. 7, pág. 2'},
    {k:'lab-frontera',tema:'tipo',titulo:'Reglamento de Centros, art. 13 · ¿Es fronterizo?',
     situacion:'Un docente le dice que el centro es «fronterizo» porque está en un departamento que colinda con El Salvador. El centro queda a treinta kilómetros, en línea recta, de la línea fronteriza.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo anoto como fronterizo: el departamento colinda con otro país.',ok:false,porque:'El artículo 13 no habla de departamentos: mide la distancia a la línea fronteriza.'},
       {t:'Le digo que eso lo decide cada centro.',ok:false,porque:'No lo decide el centro: el artículo 13 da la medida.'},
       {t:'Reviso el artículo 13: es centro en Zona Fronteriza el que está a una distancia máxima de diez kilómetros, medidos en línea recta, de la línea fronteriza oficial. A treinta kilómetros, no lo es.',ok:true,porque:'Es el artículo 13 del Reglamento de Centros: «a una distancia máxima de diez (10) kilómetros, medidos en línea recta, de la línea fronteriza oficial del Estado de Honduras con las Repúblicas de Nicaragua, El Salvador y Guatemala».'}
     ],norma:'Reglamento de Centros, art. 13, pág. 3'},
    {k:'lab-camino',tema:'tipo',titulo:'Reglamento de Centros, arts. 11 y 12 · El camino decide',
     situacion:'A un centro vecino, del que le piden opinión, solo se llega por un camino de herradura. Alguien propone anotarlo como «rural con facilidades de comunicación» porque «queda cerca».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo anoto en zona rural aislada: a esos centros se accede por caminos de terracería transitables solamente en temporada seca o por caminos de herradura.',ok:true,porque:'Es el artículo 12 del Reglamento de Centros. El artículo 11 pide, para las facilidades de comunicación, «carretera pavimentada o de terracería transitable en todo tiempo». El impreso de los dos artículos empieza «Centro educativo urbano en Zona Rural», aunque el artículo 7 dice «Rurales»: la misión lo dice y no lo corrige.'},
       {t:'Acepto: si queda cerca, tiene facilidades de comunicación.',ok:false,porque:'El reglamento no mide la cercanía: dice por qué clase de camino se llega.'},
       {t:'Lo anoto como urbano en zona vulnerable.',ok:false,porque:'Esa clase es de la zona urbana y tiene sus propias condiciones (art. 10).'}
     ],norma:'Reglamento de Centros, arts. 11 y 12, pág. 3'},
    {k:'lab-jornada',tema:'tipo',titulo:'Reglamento de Centros, art. 15 · ¿Quién aprueba la jornada?',
     situacion:'Los docentes le proponen pasar el centro a jornada extendida desde el lunes próximo. Dicen que basta con que usted lo firme.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo firmo y empezamos el lunes.',ok:false,porque:'La jornada que aplica cada centro no la aprueba la Dirección del centro.'},
       {t:'Les explico que la jornada la aprueba la Dirección Departamental de Educación, con la propuesta que le eleva la Dirección Municipal o Distrital, y preparo la solicitud por ese camino.',ok:true,porque:'Es el artículo 15 del Reglamento de Centros: «Las Direcciones Departamentales de Educación, aprobarán para cada centro educativo la jornada que deberá aplicar, para ello contará con la propuesta elevada a su consideración por la respectiva Dirección Municipal o Distrital de Educación».'},
       {t:'Lo someto a votación de los padres de familia y lo que salga se aplica.',ok:false,porque:'El artículo 15 no deja la aprobación a una votación: nombra a la Dirección Departamental.'}
     ],norma:'Reglamento de Centros, art. 15, pág. 3'},
    {k:'lab-no-gubernamental',tema:'tipo',titulo:'Reglamento de Centros, arts. 1, 2 y 8 · ¿A quién alcanza?',
     situacion:'La directora de un colegio no gubernamental vecino le pide «el artículo del Reglamento de Centros Educativos» que regula el funcionamiento de su colegio.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le doy el artículo 7 y le digo que con eso basta.',ok:false,porque:'El artículo 7 la clasifica («No gubernamentales»), pero no regula su funcionamiento.'},
       {t:'Le digo que su colegio no está en ninguna norma.',ok:false,porque:'Sí está: el artículo 8 dice qué es un centro no gubernamental y el artículo 2 dice quién lo regula.'},
       {t:'Le explico que este reglamento establece las normas de los centros oficiales de los niveles pre básico, básico y medio, y que el funcionamiento de los no gubernamentales se regula por su respectivo reglamento.',ok:true,porque:'Son los artículos 1 y 2 del Reglamento de Centros (pág. 1). El artículo 8 nombra el Reglamento de Instituciones Educativas No Gubernamentales (pág. 2), que no está entre las fuentes de esta misión: queda como fuente pendiente.'}
     ],norma:'Reglamento de Centros, arts. 1 y 2, pág. 1; Reglamento de Centros, art. 8, pág. 2'},
    {k:'lab-direccion',tema:'gob',titulo:'Ley, art. 45 · De qué responde la Dirección',
     situacion:'Los resultados de aprendizaje del centro bajaron. En el Consejo de Maestros alguien dice que «eso es asunto de cada docente; la dirección está para los papeles».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Asumo lo que dice la Ley: la Dirección del centro educativo es responsable de la gestión pedagógica y de los resultados de calidad de la acción educativa.',ok:true,porque:'Es el artículo 45 de la Ley: «La Dirección del centro educativo es responsable de la gestión pedagógica y de los resultados de calidad de la acción educativa. Atiende acciones administrativas pertinentes así como la elaboración del presupuesto anual en base a las necesidades del centro escolar».'},
       {t:'Le doy la razón: la dirección solo atiende lo administrativo.',ok:false,porque:'El artículo 45 nombra primero la gestión pedagógica y los resultados de calidad; lo administrativo viene después.'},
       {t:'Digo que los resultados son responsabilidad de los padres de familia.',ok:false,porque:'El artículo 45 no nombra a los padres de familia: nombra a la Dirección del centro educativo.'}
     ],norma:'Ley, art. 45, pág. 10'},
    {k:'lab-presupuesto',tema:'gob',titulo:'Ley, art. 45 · El presupuesto anual',
     situacion:'Se acerca el fin de año y nadie ha preparado el presupuesto del centro para el año siguiente. Un docente opina que «eso lo manda hecho la Departamental».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Espero a que llegue hecho.',ok:false,porque:'La Ley pone la elaboración del presupuesto anual entre lo que atiende la Dirección del centro.'},
       {t:'Lo elaboro con base en las necesidades del centro: es parte de lo que atiende la Dirección.',ok:true,porque:'Es el artículo 45 de la Ley: la Dirección «Atiende acciones administrativas pertinentes así como la elaboración del presupuesto anual en base a las necesidades del centro escolar».'},
       {t:'Le pido a la Asociación de Padres de Familia que lo haga y lo firme.',ok:false,porque:'El artículo 45 no encarga el presupuesto a la Asociación: lo pone en la Dirección del centro educativo.'}
     ],norma:'Ley, art. 45, pág. 10'},
    {k:'lab-ced',tema:'gob',titulo:'Reglamento de Centros, art. 72 · Lo que debe organizarse',
     situacion:'Usted llega a dirigir el centro y encuentra que no hay Asociación de Padres de Familia ni Consejo Escolar de Desarrollo. Le dicen que «aquí nunca han hecho falta».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo dejo así: si nunca han hecho falta, no se organizan.',ok:false,porque:'El artículo 72 no lo deja a la costumbre: dice «deberá organizarse».'},
       {t:'Organizo solo la Asociación de Padres de Familia.',ok:false,porque:'El artículo 72 nombra dos: la Asociación de Padres de Familia y el Consejo Escolar de Desarrollo.'},
       {t:'Promuevo que se organicen los dos: el artículo 72 dice que en cada centro educativo deberá organizarse la Asociación de Padres de Familia y el Consejo Escolar de Desarrollo.',ok:true,porque:'Es el artículo 72 del Reglamento de Centros. Cómo participan lo deja para el Reglamento de Participación de la Comunidad Educativa, que no está entre las fuentes de esta misión: queda como fuente pendiente.'}
     ],norma:'Reglamento de Centros, art. 72, pág. 9'},
    {k:'lab-consejo-maestros',tema:'gob',titulo:'Reglamento General, art. 140 · El Consejo de Maestros',
     situacion:'Una docente le pide «el artículo que dice cómo se integra el Consejo de Maestros, cada cuánto se reúne y qué funciones tiene».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le dicto de memoria cómo se integra y cada cuánto se reúne.',ok:false,porque:'Ninguna de las tres normas de esta misión lo dice. Lo que no está en la fuente no se afirma.'},
       {t:'Le muestro lo único que estas normas dicen: el inciso c) del artículo 140 del Reglamento General lo nombra como una vía para el aporte de ideas y sugerencias del docente. Su organización no está aquí.',ok:true,porque:'El inciso c) dice que el docente «mejorará permanentemente el proceso educativo mediante el aporte de ideas y sugerencias a través del Consejo de Maestros; Consejo Escolar de Desarrollo del Centro Educativo (CED); Consejos Distritales de Desarrollo Educativo (CODDE); y el Consejo Municipal de Desarrollo Educativo (COMDE)». No trae su integración ni sus funciones.'},
       {t:'Le digo que el Consejo de Maestros no existe en ninguna norma.',ok:false,porque:'Sí se nombra: en el inciso c) del artículo 140 del Reglamento General.'}
     ],norma:'Reglamento General, art. 140, inciso c), pág. 17'},
    {k:'lab-comunidad',tema:'gob',titulo:'Reglamento General, art. 145 · La comunidad participa',
     situacion:'Toca formular el proyecto del centro. Un docente propone hacerlo «entre nosotros, sin padres ni vecinos, para terminar rápido».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Acepto: así se termina antes.',ok:false,porque:'El artículo 145 dice que la Comunidad Educativa participa en la formulación y ejecución del Proyecto Educativo de Centro (PEC).'},
       {t:'Invito solo a los padres que piensan como yo.',ok:false,porque:'El artículo 145 dice que la comunidad participa «mediante sus representantes elegidos», no escogidos por quien dirige.'},
       {t:'Convoco a la Comunidad Educativa por medio de sus representantes elegidos: el artículo 145 dice que participa en la formulación y ejecución del Proyecto Educativo de Centro (PEC).',ok:true,porque:'Es el artículo 145 del Reglamento General: la Comunidad Educativa «participa de manera organizada, mediante formas de convivencia democrática, en la formulación y ejecución del Proyecto Educativo de Centro (PEC)» y «Lo hace mediante sus representantes elegidos conforme a normas legales y éticas pertinentes». Cómo se hace el proyecto es tema de otra misión de este concurso.'}
     ],norma:'Reglamento General, art. 145, pág. 17'},
    {k:'lab-gobierno-escolar',tema:'gob',titulo:'Reglamento de Centros, art. 75 · El Gobierno Escolar',
     situacion:'Los educandos del tercer ciclo le piden organizar su Gobierno Escolar y quieren saber «cómo dice el reglamento que se forma».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Les explico que el artículo 75 manda organizarlo por cada nivel y ciclo que atienda el centro, y que la manera de hacerlo la deja para el Reglamento de los Educandos.',ok:true,porque:'Es el artículo 75 del Reglamento de Centros: «En cada centro educativo deberá organizarse por cada nivel y ciclo que atienda,» el Gobierno Escolar «que se regulará por el Reglamento de los Educandos derivado de la Ley Fundamental de Educación». Ese reglamento no está entre las fuentes de esta misión: queda como fuente pendiente.'},
       {t:'Les digo que el Gobierno Escolar no es obligatorio.',ok:false,porque:'El artículo 75 dice «deberá organizarse».'},
       {t:'Les invento un procedimiento y les digo que es el del reglamento.',ok:false,porque:'El artículo 75 no trae el procedimiento: lo deja para otro reglamento. Lo que no está en la fuente no se afirma.'}
     ],norma:'Reglamento de Centros, art. 75, pág. 9'},
    {k:'lab-cobro',tema:'grat',titulo:'Ley, art. 7 · La cuota que se exige',
     situacion:'En la matrícula, una docente pide a cada familia cien lempiras «para materiales» y anuncia que no entregará la boleta a quien no pague.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'La dejo: es poco dinero y es para el centro.',ok:false,porque:'La Ley no mide el monto ni el destino: prohíbe «cualquier exigencia».'},
       {t:'Detengo el cobro: la Ley prohíbe cualquier exigencia de contribuciones económicas o en especie por parte de los docentes o autoridades educativas.',ok:true,porque:'Es el artículo 7 de la Ley: «Queda prohibida cualquier exigencia de contribuciones económicas o en especie por parte de los docentes o autoridades educativas. La contravención a esta norma, será sancionada de acuerdo al Reglamento respectivo». La Ley no dice cuál es ese reglamento: queda como fuente pendiente.'},
       {t:'Le pido que cobre en útiles en vez de dinero.',ok:false,porque:'El artículo 7 prohíbe las contribuciones «económicas o en especie»: los útiles exigidos también están prohibidos.'}
     ],norma:'Ley, art. 7, pág. 2'},
    {k:'lab-aporte',tema:'grat',titulo:'Reglamento de Centros, art. 8 · La ayuda que se ofrece',
     situacion:'La municipalidad ofrece pagar la reparación del techo del centro y una institución ofrece donar libros. Un docente le advierte: «No podemos recibir nada: la educación es gratuita».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Rechazo todo: un centro oficial no puede recibir nada.',ok:false,porque:'El artículo 8 del Reglamento de Centros dice lo contrario en su segunda frase.'},
       {t:'Lo recibo y, de paso, fijo una cuota a cada familia para completar la obra.',ok:false,porque:'Recibir una aportación no autoriza a exigir otra: la prohibición del artículo 7 de la Ley sigue en pie.'},
       {t:'Le leo las dos frases: la educación es gratuita y nadie puede exigir contribuciones, pero la condición de centro oficial no excluye las aportaciones financieras de las municipalidades, padres de familia, instituciones y comunidad educativa en general.',ok:true,porque:'El artículo 8 del Reglamento de Centros dice: «La condición de centro oficial no excluye las aportaciones financieras provenientes de las municipalidades, padres de familia, instituciones y comunidad educativa en general». La prohibición de exigir está en el artículo 7 de la Ley. Una frase no borra la otra.'}
     ],norma:'Reglamento de Centros, art. 8, pág. 2; Ley, art. 7, pág. 2'},
    {k:'lab-dias',tema:'grat',titulo:'Ley, art. 16 · Los doscientos días',
     situacion:'A mediados de noviembre el centro lleva ciento ochenta y cinco días de clase. Varios docentes proponen cerrar el año «porque ya se cubrió el programa».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Cierro: el programa ya se cubrió.',ok:false,porque:'El artículo 16 no mide el programa: mide los días.'},
       {t:'Cierro y anoto doscientos días en el informe.',ok:false,porque:'Eso es informar algo que no pasó. El artículo 16 manda informar la cantidad de días trabajados.'},
       {t:'No cierro: el año lectivo no podrá darse por concluido sino hasta completar el número de días establecidos, que son al menos doscientos.',ok:true,porque:'Es el artículo 16 de la Ley: «El año lectivo consta de, al menos, doscientos (200) días de clase u otra unidad de medida equivalente. El año lectivo no podrá darse por concluido, sino hasta completar el número de días establecidos».'}
     ],norma:'Ley, art. 16, pág. 5'},
    {k:'lab-informe',tema:'grat',titulo:'Ley, art. 16 · El informe de cada mes',
     situacion:'La Dirección Municipal le pide, como cada mes, la cantidad de días trabajados en el centro. Un compañero le aconseja «no mandar nada este mes, porque hubo muchos días perdidos».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Entrego la cantidad real de días trabajados: la Ley obliga a informarla mensualmente para que se apliquen los correctivos.',ok:true,porque:'Es el artículo 16 de la Ley: las Direcciones Municipales o Distritales de Educación, «en conjunto con los Consejos de Desarrollo del Centro Educativo, están obligadas a informar mensualmente sobre la cantidad de días trabajados en su respectivo Centro Educativo, a efecto que se apliquen los correctivos». Y termina: «Cuando las autoridades educativas, omitan cumplir con esta disposición incurren, en responsabilidad administrativa y civil». El impreso dice «omitan».'},
       {t:'No mando nada: así nadie se entera.',ok:false,porque:'Dejar de informar tiene consecuencia escrita: responsabilidad administrativa y civil.'},
       {t:'Mando el número del mes pasado.',ok:false,porque:'El artículo 16 pide la cantidad de días trabajados, no una cifra repetida.'}
     ],norma:'Ley, art. 16, pág. 5'}
  ]
};
