/* ============================================================
   M.E.T.A.S · Misión «D13 · Currículo Nacional Básico y estructura
   del sistema» · CONTENIDO
   ------------------------------------------------------------
   Aquí solo hay datos: lo que la misión dice, pregunta y guarda. Ni
   una función. Quien pinta las pantallas, lleva el XP y arma el examen
   es el motor compartido (js/motor-mision.js). El laboratorio, el
   diagnóstico y el panel de «qué falta para el 100 %» los pinta
   js/d13-cnb-propio.js con los datos de aquí.

   Para corregir un dato de esta misión se toca ESTE archivo y nada más.

   ► PARA QUIÉN ES. Para el docente que se prepara para el Concurso de
     Directiva Docente. Es una Misión del maestro: se abre desde la
     Zona Docente (js/tools/formacion-docente.js, área «directiva») y
     lleva el candado de js/solo-docente.js. No está en el catálogo del
     alumno (js/data/misiones.js) ni en ninguna ruta: lo vigila
     `_dev/verifica-directiva-d13.js`. Se habla de usted.

   ► DE DÓNDE SALE CADA COSA. De UN documento, guardado en
     `_dev/dcnb-pdf/cnb-2003-completo.pdf`: el «Currículo Nacional
     Básico CNB» de la Secretaría de Educación, Subsecretaría Técnico
     Pedagógica, Dirección General de Currículo, Tegucigalpa, «Año
     2003». Son 69 hojas tamaño carta y nueve capítulos. NO es la
     «Versión Sintetizada» de 2004 (`cnb-sintetizado.pdf`, 15 páginas),
     que es la que usa la misión «CNB, DCNB y programación».
     Cada dato se miró en la imagen de la página (pdftoppm). Cada
     pregunta lleva en `norma` el apartado, la página impresa y la hoja
     del PDF: «CNB, 2.5, pág. 17 impresa, hoja 18 del PDF». En este PDF
     la hoja es el número impreso más uno. La sonda comprueba que cada
     página citada sea la de ese apartado.
     Dos apoyos, y solo para lo que se dice:
     · la Versión Sintetizada, para avisar en qué cambia la redacción;
     · la Ley Fundamental de Educación, artículo 90, numeral 1) (hoja
       15 de `_dev/leyes/ley-fundamental-educacion-decreto-262-2011.pdf`,
       un escaneo), para avisar que la «Ley Orgánica de Educación» que
       cita el fundamento legal del CNB quedó derogada, con las
       excepciones que ese numeral imprime.

   ► LAS PALABRAS DEL IMPRESO, COMO ESTÁN. No se corrigen:
     · 2.1: «ciclos y/o modalidades». La sintetizada dice «ciclos y
       modalidades».
     · 2.2, inciso d): «Vygoysky». En una cita va así; en palabras de la
       misión se escribe Vygotsky.
     · 2.2, inciso e): «Jackes Dellors», entre dos guiones cortos. Las
       referencias bibliográficas (hoja 68) escriben «Delors Jacques.
       (1996)».
     · 2.3, inciso a): «para que pueda realizar -por decisión propia-».
       La sintetizada dice «puedan». Inciso c): «una cultura de»; la
       sintetizada imprime «una cultural de».
     · 2.9.1: «en base a las normativas». Es cita: no se arregla. La
       sonda de ortografía la deja pasar solo en esta misión y solo
       dentro de esas palabras.
     · Cap. 3: «Educación Pre Básica», partida y con espacios de más.
     · 3.1 dice «0 – 3 años Primer Ciclo»; la tabla de 3.1.1 imprime
       «1 a 3 Años de Edad» bajo columnas que empiezan en «0 -1». La
       misión dice que el impreso trae las dos cifras y no las iguala.
     · 5.6.1: «Educación Física» en el primer ciclo y «Educación Física
       y Deportes» en el segundo.
     · La hoja 68, la de las referencias bibliográficas, no lleva
       número impreso. Por la cuenta es la 67 (la hoja 67 lleva el 66).

   ► LO QUE NO ESTÁ EN EL CNB NO SE AFIRMA. El PDF no imprime el
     acuerdo que lo aprobó. La misión no dice si hay un CNB posterior a
     la Ley Fundamental de Educación de 2011. No cita la Constitución
     más allá de lo que el CNB imprime. No mezcla el CNB de 2003 con
     los documentos de Educación Media de 2025, que son «Versión
     Preliminar». Todo eso va como fuente pendiente.

   ► LO QUE ES DE OTRA MISIÓN NO SE REPITE. La tabla del DCNB, la
     expectativa de logro, la programación, el SINECE y la adecuación
     para la diversidad son de «CNB, DCNB y programación» y de «Leer
     una expectativa de logro», que son la lectura previa. Los tres
     componentes y los niveles según la Ley y su Reglamento General son
     de D04. El PEC es de D08: la lista de 9.1 no se enseña aquí. Las
     teorías del aprendizaje son de D15 y la Constitución, de D02.

   ► TODOS los casos y situaciones son inventados para esta misión. El
     «Centro de Educación Básica Loma de Tiza» del laboratorio no
     existe. No hay ningún dato de una persona ni de un centro real.

   ► PARA EL QUE EDITE: `_dev/genera-campeonisimo.js` y
     `_dev/genera-materia.js` leen este archivo como texto y buscan
     los bancos por su declaración. Por eso en estos comentarios no se
     escribe una declaración de ejemplo.
   ============================================================ */

// ===================== TEXTOS DE LA MISIÓN =====================
const TEXTOS={
  titulo:'Currículo Nacional Básico y estructura del sistema',
  emoji:'📘',
  materia:'Directiva Docente',
  confeti:['#6d28d9','#a78bfa','#b45309','#f59e0b','#fde68a'],
  impresion:{acento:'#6d28d9',fondo:'#f3eeff'},
  rutaEtiqueta:'Secuencia',
  widgetIdentifica:{paso:'Situación',fin:'🎉 ¡Todas las situaciones resueltas!'},
  tareaIdentifica:['Copie cada situación en su cuaderno. Escriba al lado qué apartado del CNB la resuelve, con sus palabras impresas, su página impresa y su hoja del PDF.','<strong>Ejemplo:</strong> Un colega dice que los ejes transversales son asignaturas. → <span style="color:var(--jade);font-weight:700;">«no son áreas curriculares propiamente dichas» (CNB, 3.3, pág. 26 impresa, hoja 27 del PDF)</span>'],
  tareaClasifica:{instruccion:'Copie la siguiente tabla en su cuaderno y complétela con cada situación.',columnas:['Situación','¿Qué dice el CNB?','Apartado, página impresa y hoja','¿A quién nombra el texto?','¿Qué queda escrito?']},
  diploma:['Todavía falta: vuelva a la sección Aprende y repita el diagnóstico.','Va por buen camino. Repase los fundamentos, los principios y las políticas.','Ya domina lo principal. Ahora vaya por las palabras exactas del impreso.','Muy bien. Repase lo que falló hasta que no falle nada.','¡Domina el Currículo Nacional Básico completo! Siga con la próxima misión.']
};

// ===================== IDENTIDAD Y GUARDADO =====================
const SAVE_KEY='directiva_d13_cnb_v1';
const MXP=200;
const TOTAL_SECTIONS=14;

// ===================== LOGROS =====================
const ACHIEVEMENTS={
  primer_quiz:{icon:'📝',label:'Primer quiz del CNB completo superado'},
  flash_master:{icon:'🃏',label:'Todas las tarjetas del CNB exploradas'},
  clasif_pro:{icon:'🗂️',label:'Distingue el CNB completo de la versión sintetizada'},
  id_master:{icon:'🔍',label:'Buen ojo para la palabra exacta'},
  reto_hero:{icon:'🏆',label:'Reto del CNB superado'},
  nivel3:{icon:'🧭',label:'¡Domina los principios y las políticas! Nivel 3'},
  nivel5:{icon:'📏',label:'¡Domina los ejes y los estándares! Nivel 6'},
  widgets_master:{icon:'🧩',label:'Orden, apartado y principio: dominado'}
};

// ===================== NIVELES =====================
const lvls=[{t:0,n:'Aspirante 🌱'},{t:25,n:'Conoce el documento 📘'},{t:55,n:'Sabe en qué se funda 🧱'},{t:90,n:'Tiene claro el rumbo 🧭'},{t:130,n:'Concreta en su centro 🪜'},{t:165,n:'Dirige con estándares 📏'},{t:190,n:'Listo para dirigir 🏛️'}];

// ===================== TARJETAS =====================
// Cada tarjeta dice el apartado del CNB, la página impresa y la hoja del PDF.
const fcData=[
  {w:'El documento de esta misión',a:'📘 <strong>El «Currículo Nacional Básico CNB» completo,</strong> de la Secretaría de Educación, Subsecretaría Técnico Pedagógica, Dirección General de Currículo. Dice «Tegucigalpa, M.D.C. Honduras, C.A.» y «Año 2003». Tiene 69 hojas y nueve capítulos. No es la Versión Sintetizada de 15 páginas. <em>CNB, portada interior, hoja 2 del PDF.</em>'},
  {w:'¿Qué es el CNB?',a:'🧱 <strong>«es el instrumento normativo que establece las capacidades, competencias, conceptos, destrezas, habilidades y actitudes</strong> que debe lograr todo sujeto del Sistema Educativo Nacional en los niveles, ciclos y/o modalidades que rectora la Secretaría de Educación.» <em>CNB, 2.1, pág. 13 impresa, hoja 14 del PDF.</em>'},
  {w:'¿Con qué instrumentos se operativiza el CNB?',a:'🛠️ <strong>Con dos:</strong> a) la matriz fundamental del CNB; y b) los planes y programas de estudio de cada grado o curso de educación prebásica, básica y media. <em>CNB, 2.1, pág. 13 impresa, hoja 14 del PDF.</em>'},
  {w:'Los nueve fundamentos curriculares',a:'🏛️ <strong>En este orden:</strong> a) legales; b) filosóficos; c) antropológicos; d) psicológicos; e) pedagógicos; f) epistemológicos; g) tecnológicos; h) sociológicos; i) ecológicos. <em>CNB, 2.2, págs. 13 a 15 impresas, hojas 14 a 16 del PDF.</em>'},
  {w:'El fundamento legal y su aviso',a:'⚖️ <strong>El CNB de 2003 cita la Constitución (capítulo VIII) y la «Ley Orgánica de Educación».</strong> Esa ley quedó derogada después por la Ley Fundamental de Educación, salvo las excepciones que su artículo imprime. Se estudia el fundamento como está impreso, sin tomar esos artículos como norma vigente. <em>CNB, 2.2, inciso a), págs. 13 y 14 impresas, hojas 14 y 15 del PDF; Ley Fundamental de Educación, art. 90, numeral 1), hoja 15 del PDF.</em>'},
  {w:'Los cuatro pilares',a:'🏗️ <strong>El “saber conocer”, el “saber hacer”, el “saber ser”, y el “saber convivir”.</strong> Están en el fundamento pedagógico, que escribe «Jackes Dellors». Son los únicos pilares que nombra el CNB. <em>CNB, 2.2, inciso e), pág. 15 impresa, hoja 16 del PDF.</em>'},
  {w:'Los fines de la educación nacional',a:'🎯 <strong>Cuatro, de la a) a la d).</strong> El primero empieza: «Formar de manera integral al hondureño y a la hondureña, para que pueda realizar -por decisión propia- su proyecto de vida». El último: «Fomentar, enaltecer y conservar los valores de la hondureñidad.» <em>CNB, 2.3, pág. 16 impresa, hoja 17 del PDF.</em>'},
  {w:'Los objetivos del CNB',a:'🎯 <strong>Once, de la a) a la k).</strong> La Versión Sintetizada trae solo cuatro: resume. El que en el completo es el f) allá es el d). <em>CNB, 2.4, pág. 16 impresa, hoja 17 del PDF; Versión Sintetizada, apartado 8, págs. 8 y 9.</em>'},
  {w:'Los doce principios',a:'🧭 <strong>Calidad, Equidad, Identidad, Autonomía, Unidad, Participación, Universalidad, Integralidad, Interdisciplinariedad, Flexibilidad, Relevancia e Inclusividad.</strong> El completo define los doce; la sintetizada solo cuatro. <em>CNB, 2.5, págs. 16 y 17 impresas, hojas 17 y 18 del PDF.</em>'},
  {w:'Principio de Autonomía',a:'🏘️ <strong>«las comunidades educativas participan en la selección de elementos de la cultura local, regional y nacional</strong> para integrarlos en el desarrollo curricular.» <em>CNB, 2.5, inciso d), pág. 17 impresa, hoja 18 del PDF.</em>'},
  {w:'Principio de Inclusividad',a:'🤝 <strong>«Pretende atender con todos los servicios regulares y derechos del Sistema Educativo Nacional sin discriminación alguna,</strong> a las poblaciones en situación de vulnerabilidad, de exclusión y con necesidades educativas especiales, personas adultas y poblaciones étnicas.» <em>CNB, 2.5, inciso l), pág. 17 impresa, hoja 18 del PDF.</em>'},
  {w:'Las seis políticas',a:'🏗️ <strong>2.6.1 Correlación intersectorial; 2.6.2 Atención a la diversidad; 2.6.3 Equidad de Género; 2.6.4 Reducción de la pobreza; 2.6.5 Desarrollo profesional docente; 2.6.6 Altos niveles de desempeño.</strong> <em>CNB, 2.6, págs. 18 y 19 impresas, hojas 19 y 20 del PDF.</em>'},
  {w:'Correlación intersectorial',a:'🔗 <strong>«Involucra otros servicios del Estado para el fortalecimiento y desarrollo de la educación».</strong> Nombra cinco sectores: Salud, Ambiente, Cultura, Educación Superior y Obras públicas. <em>CNB, 2.6.1, pág. 18 impresa, hoja 19 del PDF.</em>'},
  {w:'Los tres ámbitos de concreción',a:'🪜 <strong>«El CNB se concreta en tres ámbitos que son:»</strong> Nacional; Departamental o regional; Local e institucional. En el tercero se comparte la responsabilidad con las ADEL, «por medio del Proyecto Educativo de Centro y el Plan Educativo de Aula». <em>CNB, 2.9, pág. 20 impresa, hoja 21 del PDF.</em>'},
  {w:'La adecuación en el ámbito local e institucional',a:'🎚️ <strong>Cinco pasos, de la a. a la e.:</strong> análisis de la institución educativa; análisis del contexto sociocultural; determinación de las necesidades, intereses y expectativas; análisis de los documentos curriculares oficiales; y tratamiento metodológico de la información obtenida. <em>CNB, 2.11.2, pág. 21 impresa, hoja 22 del PDF.</em>'},
  {w:'Los cuatro elementos de la estructura',a:'🧩 <strong>«los niveles educativos, las áreas curriculares, los ejes transversales y los estándares educativos».</strong> <em>CNB, cap. 3, pág. 23 impresa, hoja 24 del PDF.</em>'},
  {w:'La obligatoriedad, según el CNB',a:'📌 <strong>«La obligatoriedad del CNB comprende desde el último año del II Ciclo de Educación Pre Básica y los 3 ciclos (9 años) de Educación Básica.»</strong> El impreso parte la palabra «Pre Básica». <em>CNB, cap. 3, pág. 23 impresa, hoja 24 del PDF.</em>'},
  {w:'Los ejes transversales',a:'🧵 <strong>«representan los elementos actitudinales que orientan los aprendizajes; no son áreas curriculares propiamente dichas.»</strong> Son tres: Identidad, Trabajo y Democracia participativa. Se concretan «en el aula, en el momento del aprendizaje». <em>CNB, 3.3, págs. 26 y 27 impresas, hojas 27 y 28 del PDF.</em>'},
  {w:'¿Qué es un estándar?',a:'📏 <strong>«Un estándar es tanto una meta como una medida de progreso hacia esa meta.»</strong> El CNB les da catorce utilidades, de la a. a la n. La última: «Propician prácticas de rendición de cuentas». <em>CNB, 3.4, pág. 27 impresa, hoja 28 del PDF; CNB, 3.4.1, págs. 27 y 28 impresas, hojas 28 y 29 del PDF.</em>'},
  {w:'La Dirección del centro en la ejecución curricular',a:'🪑 <strong>«La Dirección del centro educativo tiene la responsabilidad directa de la gestión educativa, del liderazgo académico y del cumplimiento escolar.»</strong> <em>CNB, cap. 9, pág. 63 impresa, hoja 64 del PDF.</em>'}
];

// ===================== QUIZ =====================
const qzData=[
  {q:'¿Qué clase de instrumento es el CNB? (CNB, 2.1, pág. 13 impresa, hoja 14 del PDF)',o:['a) Un instrumento optativo','b) El instrumento normativo','c) Un instrumento de consulta','d) Un instrumento estadístico'],c:1},
  {q:'¿Cuántos fundamentos curriculares tiene el CNB? (CNB, 2.2, págs. 13 a 15 impresas, hojas 14 a 16 del PDF)',o:['a) Cuatro','b) Seis','c) Nueve','d) Doce'],c:2},
  {q:'¿En qué fundamento están los cuatro pilares de la educación? (CNB, 2.2, inciso e), pág. 15 impresa, hoja 16 del PDF)',o:['a) En el pedagógico','b) En el legal','c) En el ecológico','d) En el tecnológico'],c:0},
  {q:'¿Cuántos objetivos trae el CNB completo? (CNB, 2.4, pág. 16 impresa, hoja 17 del PDF)',o:['a) Cuatro','b) Seis','c) Nueve','d) Once'],c:3},
  {q:'¿Qué principio dice que las comunidades educativas participan en la selección de elementos de la cultura local? (CNB, 2.5, inciso d), pág. 17 impresa, hoja 18 del PDF)',o:['a) Unidad','b) Autonomía','c) Relevancia','d) Calidad'],c:1},
  {q:'¿Cuál es la primera de las seis políticas? (CNB, 2.6.1, pág. 18 impresa, hoja 19 del PDF)',o:['a) Equidad de Género','b) Reducción de la pobreza','c) Correlación intersectorial','d) Altos niveles de desempeño'],c:2},
  {q:'¿En cuántos ámbitos se concreta el CNB? (CNB, 2.9, pág. 20 impresa, hoja 21 del PDF)',o:['a) En tres','b) En dos','c) En cinco','d) En nueve'],c:0},
  {q:'¿Qué representan los ejes transversales? (CNB, 3.3, pág. 26 impresa, hoja 27 del PDF)',o:['a) Las asignaturas optativas','b) Los bloques de contenido','c) Los programas de estudio','d) Los elementos actitudinales que orientan los aprendizajes'],c:3},
  {q:'¿De qué tiene responsabilidad directa la Dirección del centro educativo? (CNB, cap. 9, pág. 63 impresa, hoja 64 del PDF)',o:['a) De establecer la normativa nacional','b) De adecuar la normativa en el departamento','c) De la gestión educativa, del liderazgo académico y del cumplimiento escolar','d) De la formación inicial de docentes'],c:2}
];

// ===================== CLASIFICA =====================
const classGroups=[
  {label:['Principios','Políticas'],headA:'🧭 Principios (CNB, 2.5)',headB:'🏗️ Políticas (CNB, 2.6)',colA:'pri',colB:'pol',
   words:[{w:'Calidad',t:'pri'},{w:'Correlación intersectorial',t:'pol'},{w:'Autonomía',t:'pri'},{w:'Atención a la diversidad',t:'pol'},{w:'Flexibilidad',t:'pri'},{w:'Reducción de la pobreza',t:'pol'},{w:'Inclusividad',t:'pri'},{w:'Desarrollo profesional docente',t:'pol'},{w:'Interdisciplinariedad',t:'pri'},{w:'Altos niveles de desempeño',t:'pol'}]},
  {label:['CNB completo de 2003','Versión Sintetizada'],headA:'📘 CNB completo de 2003',headB:'📄 Versión Sintetizada',colA:'com',colB:'sin',
   words:[{w:'«ciclos y/o modalidades»',t:'com'},{w:'«ciclos y modalidades»',t:'sin'},{w:'Once objetivos',t:'com'},{w:'Cuatro objetivos',t:'sin'},{w:'Define los doce principios',t:'com'},{w:'Define cuatro principios',t:'sin'},{w:'Seis políticas con número',t:'com'},{w:'Lista cuatro políticas',t:'sin'},{w:'«para que pueda realizar»',t:'com'},{w:'«para que puedan realizar»',t:'sin'}]},
  {label:['Ejes transversales','Áreas curriculares'],headA:'🧵 Ejes transversales (CNB, 3.3)',headB:'📚 Áreas curriculares (CNB, 5.1)',colA:'eje',colB:'are',
   words:[{w:'Identidad',t:'eje'},{w:'Comunicación',t:'are'},{w:'Trabajo',t:'eje'},{w:'Matemática',t:'are'},{w:'Democracia participativa',t:'eje'},{w:'Ciencias Sociales',t:'are'},{w:'Elementos actitudinales que orientan los aprendizajes',t:'eje'},{w:'Ciencias Naturales',t:'are'},{w:'Se concretan en el aula, en el momento del aprendizaje',t:'eje'},{w:'Educación Física',t:'are'}]},
  {label:['Está impreso','Fuente pendiente'],headA:'📘 Lo imprime el CNB de 2003',headB:'⏳ Fuente pendiente: aquí no está',colA:'imp',colB:'pen',
   words:[{w:'Que el CNB es el instrumento normativo',t:'imp'},{w:'El acuerdo que aprobó el CNB de 2003',t:'pen'},{w:'Que los fundamentos curriculares son nueve',t:'imp'},{w:'Si existe un CNB posterior a la Ley Fundamental de 2011',t:'pen'},{w:'Que el CNB se concreta en tres ámbitos',t:'imp'},{w:'La vigencia de los documentos de Educación Media de 2025',t:'pen'},{w:'Que la Dirección del centro responde por la gestión educativa',t:'imp'},{w:'Los artículos de la Constitución que el CNB no cita',t:'pen'},{w:'Que un estándar es una meta y una medida de progreso',t:'imp'},{w:'La convocatoria y el temario del concurso de 2027',t:'pen'}]}
];

// ===================== IDENTIFICA =====================
const idData=[
  {s:['El','CNB','es','el','instrumento','normativo','del','Sistema','Educativo','Nacional.'],c:5,busca:'la palabra que dice de qué clase es el instrumento'},
  {s:['En','los','niveles,','ciclos','y/o','modalidades','que','rectora','la','Secretaría.'],c:4,busca:'lo que el completo pone entre «ciclos» y «modalidades»'},
  {s:['Planteamientos','de','Piaget,','Bruner','y','Vygoysky.'],c:5,busca:'el nombre que el impreso escribe con una letra cambiada'},
  {s:['Para','que','pueda','realizar','-por','decisión','propia-','su','proyecto','de','vida.'],c:2,busca:'el verbo que la sintetizada escribe en plural'},
  {s:['El','CNB','se','concreta','en','tres','ámbitos.'],c:5,busca:'la palabra que dice cuántos ámbitos'},
  {s:['Los','ejes','transversales','no','son','áreas','curriculares','propiamente','dichas.'],c:5,busca:'lo que los ejes transversales no son'},
  {s:['Un','estándar','es','tanto','una','meta','como','una','medida','de','progreso.'],c:8,busca:'la segunda cosa que es un estándar'},
  {s:['La','Dirección','tiene','la','responsabilidad','directa','del','liderazgo','académico.'],c:8,busca:'la palabra que dice de qué clase es el liderazgo'}
];

// ===================== COMPLETA =====================
const cmpData=[
  {s:'El CNB es el instrumento ___ del Sistema Educativo Nacional.',opts:['optativo','normativo','estadístico'],c:1},
  {s:'Los fundamentos curriculares del CNB son ___.',opts:['nueve','siete','cuatro'],c:0},
  {s:'El CNB completo trae ___ objetivos.',opts:['cuatro','seis','once'],c:2},
  {s:'El CNB asume ___ principios básicos.',opts:['doce','diez','seis'],c:0},
  {s:'Las políticas para la transformación de la educación nacional son ___.',opts:['cuatro','seis','nueve'],c:1},
  {s:'El CNB se concreta en ___ ámbitos.',opts:['dos','cuatro','tres'],c:2},
  {s:'El CNB define ___ ejes transversales.',opts:['cinco','tres','cuatro'],c:1},
  {s:'El CNB da a los estándares educativos ___ utilidades.',opts:['catorce','diez','doce'],c:0}
];

// ===================== WIDGETS =====================
const ordenaData=[
  {label:'Los nueve fundamentos curriculares, en el orden en que los imprime el CNB (CNB, 2.2, págs. 13 a 15 impresas, hojas 14 a 16 del PDF)',steps:['Fundamentos legales','Fundamentos filosóficos','Fundamentos antropológicos','Fundamentos psicológicos','Fundamentos pedagógicos','Fundamentos epistemológicos','Fundamentos tecnológicos','Fundamentos sociológicos','Fundamentos ecológicos']},
  {label:'Las seis políticas para la transformación de la educación nacional, en su orden (CNB, 2.6, págs. 18 y 19 impresas, hojas 19 y 20 del PDF)',steps:['Correlación intersectorial','Atención a la diversidad','Equidad de Género','Reducción de la pobreza','Desarrollo profesional docente','Altos niveles de desempeño']},
  {label:'Los cinco pasos de la adecuación curricular en el ámbito local e institucional, en su orden (CNB, 2.11.2, pág. 21 impresa, hoja 22 del PDF)',steps:['Análisis de la institución educativa','Análisis del contexto sociocultural','Determinación de las necesidades, intereses y expectativas','Análisis de los documentos curriculares oficiales','Tratamiento metodológico de la información obtenida']}
];
// «¿Qué apartado lo resuelve?»
const describeData=[
  {desc:'Un docente dice que el CNB es solo una sugerencia.',ans:'CNB, 2.1, pág. 13 impresa, hoja 14 del PDF',opts:['CNB, 2.1, pág. 13 impresa, hoja 14 del PDF','CNB, 3.3, pág. 26 impresa, hoja 27 del PDF','CNB, 2.6.1, pág. 18 impresa, hoja 19 del PDF','CNB, 5.1, pág. 34 impresa, hoja 35 del PDF']},
  {desc:'La comunidad quiere que el centro integre elementos de la cultura local en el desarrollo curricular.',ans:'CNB, 2.5, inciso d), pág. 17 impresa, hoja 18 del PDF',opts:['CNB, 2.3, pág. 16 impresa, hoja 17 del PDF','CNB, 2.5, inciso d), pág. 17 impresa, hoja 18 del PDF','CNB, 3.4, pág. 27 impresa, hoja 28 del PDF','CNB, 2.8, pág. 20 impresa, hoja 21 del PDF']},
  {desc:'El centro de salud ofrece controles periódicos de la salud a los escolares.',ans:'CNB, 2.6.1, pág. 18 impresa, hoja 19 del PDF',opts:['CNB, 2.6.4, pág. 18 impresa, hoja 19 del PDF','CNB, 2.9, pág. 20 impresa, hoja 21 del PDF','CNB, 2.6.1, pág. 18 impresa, hoja 19 del PDF','CNB, 6.6, pág. 48 impresa, hoja 49 del PDF']},
  {desc:'Hay que hacer la adecuación curricular del centro y nadie sabe por dónde empezar.',ans:'CNB, 2.11.2, pág. 21 impresa, hoja 22 del PDF',opts:['CNB, 2.2, págs. 13 a 15 impresas, hojas 14 a 16 del PDF','CNB, 3.1.3, pág. 25 impresa, hoja 26 del PDF','CNB, 2.4, pág. 16 impresa, hoja 17 del PDF','CNB, 2.11.2, pág. 21 impresa, hoja 22 del PDF']},
  {desc:'Alguien propone abrir una clase aparte que se llame «Identidad».',ans:'CNB, 3.3, pág. 26 impresa, hoja 27 del PDF',opts:['CNB, 3.3, pág. 26 impresa, hoja 27 del PDF','CNB, 2.10, pág. 21 impresa, hoja 22 del PDF','CNB, cap. 9, pág. 63 impresa, hoja 64 del PDF','CNB, 2.6.5, pág. 18 impresa, hoja 19 del PDF']},
  {desc:'El centro va a fijar sus metas de trabajo del año.',ans:'CNB, 3.4.2, pág. 28 impresa, hoja 29 del PDF',opts:['CNB, 2.1, pág. 13 impresa, hoja 14 del PDF','CNB, 3.4.2, pág. 28 impresa, hoja 29 del PDF','CNB, 2.11.3, pág. 22 impresa, hoja 23 del PDF','CNB, 5.6.1, pág. 37 impresa, hoja 38 del PDF']},
  {desc:'Preguntan quién responde en el centro por el liderazgo académico.',ans:'CNB, cap. 9, pág. 63 impresa, hoja 64 del PDF',opts:['CNB, 2.8, pág. 20 impresa, hoja 21 del PDF','CNB, 2.9, pág. 20 impresa, hoja 21 del PDF','CNB, cap. 9, pág. 63 impresa, hoja 64 del PDF','CNB, cap. 3, pág. 23 impresa, hoja 24 del PDF']},
  {desc:'Una familia pregunta cuántos años dura el Bachillerato Técnico Profesional.',ans:'CNB, 3.1.3, pág. 25 impresa, hoja 26 del PDF',opts:['CNB, 3.1.1, pág. 24 impresa, hoja 25 del PDF','CNB, 2.6.2, pág. 18 impresa, hoja 19 del PDF','CNB, 3.4.1, págs. 27 y 28 impresas, hojas 28 y 29 del PDF','CNB, 3.1.3, pág. 25 impresa, hoja 26 del PDF']}
];
// «¿Qué principio es?» (CNB, 2.5, pág. 17 impresa, hoja 18 del PDF)
const emparejaData=[
  {term:'«articula coherentemente los elementos curriculares alrededor de propósitos comunes» (CNB, 2.5, pág. 17 impresa, hoja 18 del PDF)',resp:'Unidad',opts:['Unidad','Calidad','Relevancia','Flexibilidad']},
  {term:'«construye y reconstruye permanentemente las experiencias pedagógicas» (CNB, 2.5, pág. 17 impresa, hoja 18 del PDF)',resp:'Flexibilidad',opts:['Equidad','Flexibilidad','Universalidad','Identidad']},
  {term:'«Concibe al hondureño y hondureña en formación como un ser holístico» (CNB, 2.5, pág. 17 impresa, hoja 18 del PDF)',resp:'Integralidad',opts:['Participación','Inclusividad','Integralidad','Autonomía']},
  {term:'«define las áreas curriculares acorde a los avances científicos y tecnológicos» (CNB, 2.5, pág. 17 impresa, hoja 18 del PDF)',resp:'Universalidad',opts:['Calidad','Unidad','Interdisciplinariedad','Universalidad']},
  {term:'«incorpora a todos los actores y actoras en el proceso de desarrollo curricular» (CNB, 2.5, pág. 17 impresa, hoja 18 del PDF)',resp:'Participación',opts:['Participación','Autonomía','Equidad','Relevancia']},
  {term:'«de manera que se facilite la búsqueda de soluciones a problemas reales» (CNB, 2.5, pág. 17 impresa, hoja 18 del PDF)',resp:'Relevancia',opts:['Integralidad','Relevancia','Identidad','Flexibilidad']}
];
// «¿Dónde está?»: en el CNB completo, en la Versión Sintetizada, en la
// Ley Fundamental de Educación o en ninguno de los tres.
const situacionData=[
  {term:'«en los niveles, ciclos y/o modalidades que rectora la Secretaría de Educación»',resp:'CNB completo de 2003',opts:['CNB completo de 2003','Versión Sintetizada','Ley Fundamental de Educación, art. 90','No está en estas fuentes']},
  {term:'«Fomentar una cultural de responsabilidad, tolerancia, solidaridad»',resp:'Versión Sintetizada',opts:['Ley Fundamental de Educación, art. 90','Versión Sintetizada','No está en estas fuentes','CNB completo de 2003']},
  {term:'«Quedan derogadas las siguientes Leyes y disposiciones»',resp:'Ley Fundamental de Educación, art. 90',opts:['CNB completo de 2003','No está en estas fuentes','Ley Fundamental de Educación, art. 90','Versión Sintetizada']},
  {term:'El número y la fecha del acuerdo que aprobó el CNB.',resp:'No está en estas fuentes',opts:['Versión Sintetizada','CNB completo de 2003','Ley Fundamental de Educación, art. 90','No está en estas fuentes']},
  {term:'«El CNB se concreta en tres ámbitos que son:»',resp:'CNB completo de 2003',opts:['Versión Sintetizada','CNB completo de 2003','No está en estas fuentes','Ley Fundamental de Educación, art. 90']},
  {term:'Los once objetivos, de la a) a la k).',resp:'CNB completo de 2003',opts:['CNB completo de 2003','Ley Fundamental de Educación, art. 90','Versión Sintetizada','No está en estas fuentes']},
  {term:'Un quinto pilar de la educación, además de los cuatro.',resp:'No está en estas fuentes',opts:['Ley Fundamental de Educación, art. 90','No está en estas fuentes','CNB completo de 2003','Versión Sintetizada']}
];

// ===================== RETO =====================
const retoPairs=[
  {label:['Principios','Políticas'],btnA:'🧭 Principio',btnB:'🏗️ Política',colA:'pri',colB:'pol',
   words:[{w:'Equidad',t:'pri'},{w:'Equidad de Género',t:'pol'},{w:'Identidad',t:'pri'},{w:'Correlación intersectorial',t:'pol'},{w:'Unidad',t:'pri'},{w:'Atención a la diversidad',t:'pol'},{w:'Universalidad',t:'pri'},{w:'Reducción de la pobreza',t:'pol'},{w:'Relevancia',t:'pri'},{w:'Altos niveles de desempeño',t:'pol'}]},
  {label:['Fundamentos','Ejes transversales'],btnA:'🏛️ Fundamento',btnB:'🧵 Eje transversal',colA:'fun',colB:'eje',
   words:[{w:'Legales',t:'fun'},{w:'Identidad',t:'eje'},{w:'Filosóficos',t:'fun'},{w:'Trabajo',t:'eje'},{w:'Antropológicos',t:'fun'},{w:'Democracia participativa',t:'eje'},{w:'Epistemológicos',t:'fun'},{w:'No son áreas curriculares',t:'eje'},{w:'Ecológicos',t:'fun'},{w:'Elementos actitudinales',t:'eje'}]},
  {label:['Así está impreso','No es lo impreso'],btnA:'📘 Así está impreso',btnB:'✗ El impreso no dice eso',colA:'sii',colB:'noi',
   words:[{w:'«ciclos y/o modalidades», en el CNB completo',t:'sii'},{w:'«ciclos y modalidades», en el CNB completo',t:'noi'},{w:'«Vygoysky», en el fundamento psicológico',t:'sii'},{w:'«Vygotsky», en el fundamento psicológico',t:'noi'},{w:'«Jackes Dellors», en el fundamento pedagógico',t:'sii'},{w:'«Jacques Delors», en el fundamento pedagógico',t:'noi'},{w:'«para que pueda realizar», en el fin a) del completo',t:'sii'},{w:'«para que puedan realizar», en el fin a) del completo',t:'noi'},{w:'«Educación Pre Básica», partida, en el capítulo 3',t:'sii'},{w:'«1 a 3 Años de Edad», en el texto del apartado 3.1',t:'noi'}]}
];

// ===================== TAREAS =====================
const identifyTaskDB=[
  {s:'Un colega dice que el CNB «no obliga a nada».',type:'El CNB «es el instrumento normativo que establece las capacidades, competencias, conceptos, destrezas, habilidades y actitudes que debe lograr todo sujeto del Sistema Educativo Nacional» (CNB, 2.1, pág. 13 impresa, hoja 14 del PDF)'},
  {s:'Alguien pregunta con qué documentos se pone a trabajar el CNB.',type:'«El CNB se operativiza a través de los siguientes instrumentos:» la matriz fundamental del CNB y los planes y programas de estudio de cada grado o curso (CNB, 2.1, pág. 13 impresa, hoja 14 del PDF)'},
  {s:'En una charla se dice que el CNB habla de «seis pilares».',type:'El CNB nombra cuatro: el “saber conocer”, el “saber hacer”, el “saber ser”, y el “saber convivir” (CNB, 2.2, inciso e), pág. 15 impresa, hoja 16 del PDF)'},
  {s:'La comunidad pide que la historia del pueblo entre a las clases.',type:'Principio de Autonomía: «las comunidades educativas participan en la selección de elementos de la cultura local, regional y nacional para integrarlos en el desarrollo curricular» (CNB, 2.5, inciso d), pág. 17 impresa, hoja 18 del PDF)'},
  {s:'Una persona adulta quiere estudiar y alguien duda de que el sistema deba atenderla.',type:'Principio de Inclusividad: atender «sin discriminación alguna, a las poblaciones en situación de vulnerabilidad, de exclusión y con necesidades educativas especiales, personas adultas y poblaciones étnicas» (CNB, 2.5, inciso l), pág. 17 impresa, hoja 18 del PDF)'},
  {s:'La alcaldía ofrece reparar el techo y alguien dice que eso no tiene que ver con el currículo.',type:'Correlación intersectorial, sector Obras públicas: «(construcción de centros educativos, reparación y mantenimiento de escuelas)» (CNB, 2.6.1, pág. 18 impresa, hoja 19 del PDF)'},
  {s:'Un docente cree que adecuar el currículo es tarea solo del nivel central.',type:'«El CNB se concreta en tres ámbitos que son:» Nacional; Departamental o regional; Local e institucional (CNB, 2.9, pág. 20 impresa, hoja 21 del PDF)'},
  {s:'Se propone dar los ejes transversales como una asignatura con su hora.',type:'Los ejes transversales «no son áreas curriculares propiamente dichas» y su abordaje se concretiza «en el aula, en el momento del aprendizaje» (CNB, 3.3, pág. 26 impresa, hoja 27 del PDF)'},
  {s:'En la reunión de inicio de año nadie sabe con qué fijar las metas del centro.',type:'«Las instituciones pueden usar los estándares para guiar su visión, para determinar metas de trabajo anuales y para evaluar el impacto de su labor» (CNB, 3.4.2, pág. 28 impresa, hoja 29 del PDF)'},
  {s:'Un padre pregunta quién responde en el centro por la gestión educativa.',type:'«La Dirección del centro educativo tiene la responsabilidad directa de la gestión educativa, del liderazgo académico y del cumplimiento escolar» (CNB, cap. 9, pág. 63 impresa, hoja 64 del PDF)'}
];
const classifyTaskDB=[
  {w:'Un docente trata el CNB como un folleto de consulta',gen:'El CNB es el instrumento normativo que establece lo que debe lograr todo sujeto del Sistema Educativo Nacional',n:'CNB, 2.1, pág. 13 impresa, hoja 14 del PDF',g:'A todo sujeto del Sistema Educativo Nacional y a la Secretaría de Educación, que rectora',t:'Que es normativo y con qué dos instrumentos se operativiza'},
  {w:'En una hoja de estudio se cita la Ley Orgánica de Educación como norma vigente',gen:'El fundamento legal del CNB de 2003 la cita; la Ley Fundamental de Educación la derogó, con las excepciones que imprime',n:'CNB, 2.2, inciso a), págs. 13 y 14 impresas, hojas 14 y 15 del PDF; Ley Fundamental de Educación, art. 90, numeral 1), hoja 15 del PDF',g:'A la Constitución de la República y a la Ley Orgánica de Educación',t:'Que el fundamento se estudia como está impreso, con el aviso de la derogación'},
  {w:'La comunidad propone integrar sus fiestas y sus oficios a las clases',gen:'Las comunidades educativas participan en la selección de elementos de la cultura local, regional y nacional',n:'CNB, 2.5, inciso d), pág. 17 impresa, hoja 18 del PDF',g:'A las comunidades educativas',t:'Qué elementos se eligieron y cómo se integran al desarrollo curricular'},
  {w:'Una brigada de salud ofrece higiene escolar y controles',gen:'La correlación intersectorial involucra otros servicios del Estado; nombra Salud, Ambiente, Cultura, Educación Superior y Obras públicas',n:'CNB, 2.6.1, pág. 18 impresa, hoja 19 del PDF',g:'A otros servicios del Estado',t:'Con qué sector se coordinó y para qué'},
  {w:'Se va a adecuar el currículo sin mirar a la comunidad',gen:'El segundo paso es el análisis del contexto sociocultural a través del diagnóstico socioeconómico y cultural de la comunidad',n:'CNB, 2.11.2, pág. 21 impresa, hoja 22 del PDF',g:'A la institución educativa, al alumnado y a la comunidad',t:'El diagnóstico y las necesidades, intereses y expectativas que salieron de él'},
  {w:'Un docente quiere «dar» la democracia participativa los viernes',gen:'Los ejes transversales no son áreas curriculares propiamente dichas; se concretan en el aula, en el momento del aprendizaje',n:'CNB, 3.3, pág. 26 impresa, hoja 27 del PDF',g:'A cada una de las áreas curriculares',t:'Cómo se aborda el eje dentro de cada área'},
  {w:'El centro debe rendir cuentas de sus resultados',gen:'La rendición de cuentas implica establecer objetivos y hacer responsable de los resultados a quienes corresponde',n:'CNB, 3.4.2, pág. 28 impresa, hoja 29 del PDF',g:'A alumnos/as, padres y madres de familia, docentes, directores/as de los centros educativos y funcionarios/as del nivel central',t:'Los objetivos, los resultados y quién responde por cada uno'},
  {w:'Preguntan quién pone en práctica los lineamientos en el centro',gen:'El Centro Educativo pone en práctica los lineamientos nacionales, departamentales y distritales',n:'CNB, cap. 9, pág. 63 impresa, hoja 64 del PDF',g:'Al Centro Educativo, a su Dirección y al equipo directivo y docente',t:'Que la Dirección tiene la responsabilidad directa de la gestión educativa'}
];
const completeTaskDB=[
  {s:'La portada interior del CNB completo dice «Año ___».',opts:['2003','2011','1998'],ans:'2003'},
  {s:'El CNB completo tiene ___ capítulos.',opts:['nueve','seis','quince'],ans:'nueve'},
  {s:'El CNB se operativiza a través de ___ instrumentos.',opts:['dos','tres','cinco'],ans:'dos'},
  {s:'Los fines de la educación nacional son ___.',opts:['cuatro','seis','once'],ans:'cuatro'},
  {s:'El último de los doce principios es la ___.',opts:['Inclusividad','Calidad','Unidad'],ans:'Inclusividad'},
  {s:'La política de correlación intersectorial nombra ___ sectores.',opts:['cinco','tres','nueve'],ans:'cinco'},
  {s:'El perfil del y la docente tiene ___ rasgos.',opts:['nueve','cinco','doce'],ans:'nueve'},
  {s:'En la estructura del CNB se consideran ___ elementos importantes.',opts:['cuatro','tres','seis'],ans:'cuatro'},
  {s:'El Bachillerato Científico Humanista dura ___ años.',opts:['dos','tres','cuatro'],ans:'dos'},
  {s:'En este PDF, la hoja es el número impreso más ___.',opts:['uno','dos','cinco'],ans:'uno'}
];
const explainQuestions=[
  {q:'Copie de memoria qué es el CNB y con qué dos instrumentos se operativiza.',ans:'«El Currículo Nacional Básico (CNB) es el instrumento normativo que establece las capacidades, competencias, conceptos, destrezas, habilidades y actitudes que debe lograr todo sujeto del Sistema Educativo Nacional en los niveles, ciclos y/o modalidades que rectora la Secretaría de Educación.» Se operativiza con: a) la matriz fundamental del CNB; b) los planes y programas de estudio de cada grado o curso de educación prebásica, básica y media (CNB, 2.1, pág. 13 impresa, hoja 14 del PDF).'},
  {q:'Escriba los nueve fundamentos curriculares en su orden. Diga qué leyes cita el fundamento legal y qué aviso hay que hacer hoy.',ans:'a) legales; b) filosóficos; c) antropológicos; d) psicológicos; e) pedagógicos; f) epistemológicos; g) tecnológicos; h) sociológicos; i) ecológicos (CNB, 2.2, págs. 13 a 15 impresas, hojas 14 a 16 del PDF). El legal cita la Constitución de la República, capítulo VIII (arts. 151, 153, 157, 158 y 159), y la Ley Orgánica de Educación (arts. 1 y 13). El aviso: el CNB es de 2003 y la Ley Fundamental de Educación derogó después la Ley Orgánica de Educación, con las excepciones que su artículo imprime (Ley Fundamental de Educación, art. 90, numeral 1), hoja 15 del PDF).'},
  {q:'Escriba los doce principios en su orden y copie la definición de dos de ellos.',ans:'a) Calidad; b) Equidad; c) Identidad; d) Autonomía; e) Unidad; f) Participación; g) Universalidad; h) Integralidad; i) Interdisciplinariedad; j) Flexibilidad; k) Relevancia; l) Inclusividad (CNB, 2.5, pág. 17 impresa, hoja 18 del PDF). Las definiciones son respuesta abierta: se valora que sean las del impreso, sin arreglarles nada.'},
  {q:'Escriba las seis políticas en su orden y diga qué sectores nombra la primera.',ans:'2.6.1 Correlación intersectorial; 2.6.2 Atención a la diversidad; 2.6.3 Equidad de Género; 2.6.4 Reducción de la pobreza; 2.6.5 Desarrollo profesional docente; 2.6.6 Altos niveles de desempeño (CNB, 2.6, págs. 18 y 19 impresas, hojas 19 y 20 del PDF). La primera nombra cinco sectores: Salud, Ambiente, Cultura, Educación Superior y Obras públicas (CNB, 2.6.1, pág. 18 impresa, hoja 19 del PDF).'},
  {q:'Explique en qué tres ámbitos se concreta el CNB y qué le toca al ámbito donde está su centro.',ans:'Nacional; Departamental o regional; Local e institucional. En el tercero «se comparte la responsabilidad de la educación con las asociaciones de Desarrollo Educativo Local (ADEL), por medio del Proyecto Educativo de Centro y el Plan Educativo de Aula» (CNB, 2.9, pág. 20 impresa, hoja 21 del PDF). Lo que le toca a su centro es respuesta abierta: se valora que nombre los cinco pasos del apartado 2.11.2 (CNB, 2.11.2, pág. 21 impresa, hoja 22 del PDF).'},
  {q:'Copie la definición de los ejes transversales y diga dónde se concreta su abordaje.',ans:'«Los ejes transversales representan los elementos actitudinales que orientan los aprendizajes; no son áreas curriculares propiamente dichas.» Su abordaje «se concretiza en el nivel más desconcentrado, es decir, en el aula, en el momento del aprendizaje». Son tres: Identidad, Trabajo y Democracia participativa (CNB, 3.3, págs. 26 y 27 impresas, hojas 27 y 28 del PDF).'},
  {q:'¿Qué dice el CNB de la rendición de cuentas y a quiénes nombra?',ans:'«La rendición de cuentas implica establecer objetivos y hacer responsable de los resultados a quienes corresponde: alumnos/as, padres y madres de familia, docentes, directores/as de los centros educativos y funcionarios/as del nivel central.» Y la última utilidad de los estándares dice: «Propician prácticas de rendición de cuentas; o, en su defecto, la deducción de responsabilidades por resultados» (CNB, 3.4.1, inciso n), pág. 28 impresa, hoja 29 del PDF; CNB, 3.4.2, pág. 28 impresa, hoja 29 del PDF).'},
  {q:'Planee, en cinco renglones, cómo empezaría usted la adecuación curricular en su centro.',ans:'Respuesta abierta. Se valora que siga los cinco pasos en su orden: análisis de la institución educativa; análisis del contexto sociocultural con el diagnóstico de la comunidad; determinación de las necesidades, intereses y expectativas; análisis de los documentos curriculares oficiales; y tratamiento metodológico de la información obtenida (CNB, 2.11.2, pág. 21 impresa, hoja 22 del PDF). Y que cuente con las y los docentes, que «son actores claves en el proceso» (CNB, 2.11.2, págs. 21 y 22 impresas, hojas 22 y 23 del PDF).'}
];

// ===================== SOPA DE LETRAS =====================
// Las celdas de cada palabra están medidas: lo comprueba _dev/verifica-sopas.js.
// Van sin tilde, como en toda sopa: CURRICULO.
const sopaSets=[
  {size:10,grid:[
    ['O','L','U','C','I','R','R','U','C','S'],
    ['C','S','B','A','R','E','A','S','O','S'],
    ['A','U','A','B','F','B','A','I','N','S'],
    ['L','C','C','C','S','I','P','R','N','E'],
    ['I','T','E','I','I','I','N','P','M','R'],
    ['D','M','L','P','C','T','T','E','S','A'],
    ['A','N','G','N','L','R','I','E','S','L'],
    ['D','C','I','T','I','B','J','L','E','I'],
    ['T','R','R','D','D','E','O','A','O','P'],
    ['P','U','I','L','G','D','T','O','P','P']
  ],words:[
    {w:'PRINCIPIOS',cells:[[9,0],[8,1],[7,2],[6,3],[5,4],[4,5],[3,6],[2,7],[1,8],[0,9]]},
    {w:'CURRICULO',cells:[[0,8],[0,7],[0,6],[0,5],[0,4],[0,3],[0,2],[0,1],[0,0]]},
    {w:'POLITICAS',cells:[[9,9],[8,8],[7,7],[6,6],[5,5],[4,4],[3,3],[2,2],[1,1]]},
    {w:'PILARES',cells:[[8,9],[7,9],[6,9],[5,9],[4,9],[3,9],[2,9]]},
    {w:'CALIDAD',cells:[[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0]]},
    {w:'FINES',cells:[[2,4],[3,5],[4,6],[5,7],[6,8]]},
    {w:'AREAS',cells:[[1,3],[1,4],[1,5],[1,6],[1,7]]},
    {w:'EJES',cells:[[8,5],[7,6],[6,7],[5,8]]}
  ]},
  {size:12,grid:[
    ['D','L','D','E','S','U','O','L','E','R','A','F'],
    ['G','A','A','N','Q','P','B','S','M','E','D','U'],
    ['A','S','D','O','B','U','N','U','T','S','E','N'],
    ['U','R','I','I','P','G','I','A','O','T','C','D'],
    ['T','E','V','C','L','E','E','D','E','A','U','A'],
    ['O','V','I','E','E','I','U','N','A','N','A','M'],
    ['N','S','S','R','S','O','B','C','M','D','C','E'],
    ['O','N','U','C','I','I','P','I','C','A','I','N'],
    ['M','A','L','N','L','C','D','O','X','R','O','T'],
    ['I','R','C','O','M','L','D','C','R','E','N','O'],
    ['A','T','N','C','M','I','M','M','P','S','L','S'],
    ['T','O','I','D','E','N','T','I','D','A','D','F']
  ],words:[
    {w:'FLEXIBILIDAD',cells:[[11,11],[10,10],[9,9],[8,8],[7,7],[6,6],[5,5],[4,4],[3,3],[2,2],[1,1],[0,0]]},
    {w:'INCLUSIVIDAD',cells:[[11,2],[10,2],[9,2],[8,2],[7,2],[6,2],[5,2],[4,2],[3,2],[2,2],[1,2],[0,2]]},
    {w:'FUNDAMENTOS',cells:[[0,11],[1,11],[2,11],[3,11],[4,11],[5,11],[6,11],[7,11],[8,11],[9,11],[10,11]]},
    {w:'TRANSVERSAL',cells:[[10,1],[9,1],[8,1],[7,1],[6,1],[5,1],[4,1],[3,1],[2,1],[1,1],[0,1]]},
    {w:'ADECUACION',cells:[[0,10],[1,10],[2,10],[3,10],[4,10],[5,10],[6,10],[7,10],[8,10],[9,10]]},
    {w:'CONCRECION',cells:[[10,3],[9,3],[8,3],[7,3],[6,3],[5,3],[4,3],[3,3],[2,3],[1,3]]},
    {w:'ESTANDARES',cells:[[1,9],[2,9],[3,9],[4,9],[5,9],[6,9],[7,9],[8,9],[9,9],[10,9]]},
    {w:'AUTONOMIA',cells:[[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],[10,0]]},
    {w:'IDENTIDAD',cells:[[11,2],[11,3],[11,4],[11,5],[11,6],[11,7],[11,8],[11,9],[11,10]]},
    {w:'EQUIDAD',cells:[[0,3],[1,4],[2,5],[3,6],[4,7],[5,8],[6,9]]}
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
//    una sola vez y por un solo lado: el año de la portada, por
//    ejemplo, se pide en un completar y por eso ninguna otra
//    pregunta dice «el CNB de» con su año: dicen «el CNB completo».
//  · `tema`, `norma` y `estudia` no los pinta el examen: los usa el
//    panel de «qué falta para el 100 %» (js/d13-cnb-propio.js) para
//    decir, de cada fallo, de qué tema es, en qué apartado, página
//    impresa y hoja está y dónde se estudia. Los temas son los
//    cuatro de `temasDirectiva`.
const evalTFBank=[
  {q:'En el CNB completo, la definición del currículo dice «ciclos y/o modalidades».',a:true,k:'tf-y-o-modalidades',tema:'nat',norma:'CNB, 2.1, pág. 13 impresa, hoja 14 del PDF',estudia:'Guía (Aprende): Qué es el CNB y con qué se opera'},
  {q:'El fundamento legal del CNB completo cita la Ley Fundamental de Educación.',a:false,k:'tf-legal-no-cita-lfe',tema:'nat',norma:'CNB, 2.2, inciso a), págs. 13 y 14 impresas, hojas 14 y 15 del PDF',estudia:'Guía (Aprende): El fundamento legal, con su aviso'},
  {q:'El concepto de «andamiaje de los aprendizajes» está en el fundamento psicológico.',a:true,k:'tf-andamiaje',tema:'nat',norma:'CNB, 2.2, inciso d), págs. 14 y 15 impresas, hojas 15 y 16 del PDF',estudia:'Guía (Aprende): Fundamentos psicológicos y pedagógicos: los cuatro pilares'},
  {q:'En el CNB completo, el primer fin dice «para que pueda realizar», con el verbo en singular.',a:true,k:'tf-pueda',tema:'rumbo',norma:'CNB, 2.3, pág. 16 impresa, hoja 17 del PDF',estudia:'Guía (Aprende): Los cuatro fines de la educación nacional'},
  {q:'La Versión Sintetizada trae la misma cantidad de objetivos que el CNB completo.',a:false,k:'tf-sintetizada-menos-objetivos',tema:'rumbo',norma:'CNB, 2.4, pág. 16 impresa, hoja 17 del PDF; Versión Sintetizada, apartado 8, págs. 8 y 9',estudia:'Guía (Aprende): Los once objetivos del CNB'},
  {q:'La Versión Sintetizada define, uno por uno, todos los principios que nombra.',a:false,k:'tf-sintetizada-define-pocos',tema:'rumbo',norma:'CNB, 2.5, pág. 17 impresa, hoja 18 del PDF; Versión Sintetizada, apartado 7, págs. 7 y 8',estudia:'Guía (Aprende): Los doce principios'},
  {q:'Según el CNB, las y los docentes son actores claves en el proceso de adecuación curricular.',a:true,k:'tf-docentes-claves',tema:'concr',norma:'CNB, 2.11.2, pág. 22 impresa, hoja 23 del PDF',estudia:'Guía (Aprende): La adecuación curricular'},
  {q:'Según el CNB, en la adecuación curricular participan también el alumnado y la familia.',a:true,k:'tf-participan-alumnado-y-familia',tema:'concr',norma:'CNB, 2.9, pág. 20 impresa, hoja 21 del PDF',estudia:'Guía (Aprende): Los tres ámbitos de concreción'},
  {q:'Según el CNB, su obligatoriedad comprende también la Educación Media.',a:false,k:'tf-obligatoriedad-sin-media',tema:'estr',norma:'CNB, cap. 3, pág. 23 impresa, hoja 24 del PDF',estudia:'Guía (Aprende): Los cuatro elementos y la obligatoriedad'},
  {q:'En el esquema de las áreas de Educación Básica, el Idioma Extranjero aparece desde el I Ciclo.',a:false,k:'tf-idioma-extranjero',tema:'estr',norma:'CNB, 5.1, pág. 34 impresa, hoja 35 del PDF',estudia:'Guía (Aprende): Las áreas de Educación Básica'}
];
const evalMCBank=[
  {q:'¿Cuál de estos es un instrumento con que se operativiza el CNB?',o:['a) El calendario escolar','b) La matriz fundamental del CNB','c) El reglamento interno','d) El libro de registro'],a:1,k:'mc-matriz-fundamental',tema:'nat',norma:'CNB, 2.1, pág. 13 impresa, hoja 14 del PDF',estudia:'Guía (Aprende): Qué es el CNB y con qué se opera'},
  {q:'¿En cuál de los fundamentos curriculares están los cuatro pilares de la educación?',o:['a) En el filosófico','b) En el ecológico','c) En el tecnológico','d) En el pedagógico'],a:3,k:'mc-pilares-donde',tema:'nat',norma:'CNB, 2.2, inciso e), pág. 15 impresa, hoja 16 del PDF',estudia:'Guía (Aprende): Fundamentos psicológicos y pedagógicos: los cuatro pilares'},
  {q:'¿Qué artículo de la Ley Fundamental de Educación derogó la Ley Orgánica de Educación?',o:['a) El artículo 90','b) El artículo 7','c) El artículo 20','d) El artículo 45'],a:0,k:'mc-articulo-90',tema:'nat',norma:'Ley Fundamental de Educación, art. 90, numeral 1), hoja 15 del PDF',estudia:'Guía (Aprende): El fundamento legal, con su aviso'},
  {q:'¿Qué principio dice que las comunidades educativas participan en la selección de elementos de la cultura local, regional y nacional?',o:['a) Participación','b) Calidad','c) Autonomía','d) Interdisciplinariedad'],a:2,k:'mc-autonomia',tema:'rumbo',norma:'CNB, 2.5, inciso d), pág. 17 impresa, hoja 18 del PDF',estudia:'Guía (Aprende): Los doce principios'},
  {q:'¿Qué política «Involucra otros servicios del Estado para el fortalecimiento y desarrollo de la educación»?',o:['a) Reducción de la pobreza','b) Correlación intersectorial','c) Equidad de Género','d) Atención a la diversidad'],a:1,k:'mc-correlacion',tema:'rumbo',norma:'CNB, 2.6.1, pág. 18 impresa, hoja 19 del PDF',estudia:'Guía (Aprende): Las seis políticas'},
  {q:'¿Con qué empieza la adecuación curricular que hace cada centro, según el apartado 2.11.2?',o:['a) Con el análisis de la propia institución','b) Con la compra de textos','c) Con la elaboración del horario','d) Con la entrega de calificaciones'],a:0,k:'mc-primer-paso-local',tema:'concr',norma:'CNB, 2.11.2, pág. 21 impresa, hoja 22 del PDF',estudia:'Guía (Aprende): La adecuación curricular'},
  {q:'Según el capítulo 9, ¿quién es el responsable de establecer la normativa y orientación nacional?',o:['a) La Dirección Distrital','b) El Centro Educativo','c) La Dirección Departamental de Educación','d) El nivel central de la Secretaría de Educación'],a:3,k:'mc-nivel-central',tema:'concr',norma:'CNB, cap. 9, pág. 63 impresa, hoja 64 del PDF',estudia:'Guía (Aprende): Quién hace qué en la ejecución curricular'},
  {q:'¿Qué representan los ejes transversales, según el CNB?',o:['a) Las asignaturas optativas','b) Los bloques de contenido','c) Los elementos actitudinales que orientan los aprendizajes','d) Los programas de estudio'],a:2,k:'mc-ejes-actitudinales',tema:'estr',norma:'CNB, 3.3, pág. 26 impresa, hoja 27 del PDF',estudia:'Guía (Aprende): Los ejes transversales'},
  {q:'¿Cuántos años dura el Bachillerato Científico Humanista, según el CNB?',o:['a) Un año','b) Cuatro años','c) Cinco años','d) Dos años'],a:3,k:'mc-bch-dos',tema:'estr',norma:'CNB, 3.1.3, pág. 25 impresa, hoja 26 del PDF',estudia:'Guía (Aprende): Niveles y modalidades: la mirada del CNB completo'},
  {q:'¿Para determinar qué pueden usar los estándares las instituciones, según el CNB?',o:['a) Sus metas de trabajo anuales','b) El salario docente','c) El precio de la matrícula','d) El color del uniforme'],a:0,k:'mc-metas-anuales',tema:'estr',norma:'CNB, 3.4.2, pág. 28 impresa, hoja 29 del PDF',estudia:'Guía (Aprende): Los estándares educativos, para dirigir'}
];
const evalCPBank=[
  {q:'El CNB es el instrumento ___ que establece las capacidades, competencias, conceptos, destrezas, habilidades y actitudes que debe lograr todo sujeto del Sistema Educativo Nacional.',a:'normativo',acc:['normativo'],k:'cp-normativo',tema:'nat',norma:'CNB, 2.1, pág. 13 impresa, hoja 14 del PDF',estudia:'Guía (Aprende): Qué es el CNB y con qué se opera'},
  {q:'La portada interior del CNB completo dice «Año ___».',a:'2003',acc:['2003'],k:'cp-ano-portada',tema:'nat',norma:'CNB, portada interior, hoja 2 del PDF',estudia:'Guía (Aprende): El documento: el CNB completo'},
  {q:'Los pilares que nombra el CNB son el “saber conocer”, el “saber hacer”, el “saber ser”, y el “saber ___”.',a:'convivir',acc:['convivir'],k:'cp-convivir',tema:'nat',norma:'CNB, 2.2, inciso e), pág. 15 impresa, hoja 16 del PDF',estudia:'Guía (Aprende): Fundamentos psicológicos y pedagógicos: los cuatro pilares'},
  {q:'El último fin de la educación nacional es «Fomentar, enaltecer y conservar los valores de la ___».',a:'hondureñidad',acc:['hondureñidad','hondurenidad'],k:'cp-hondurenidad',tema:'rumbo',norma:'CNB, 2.3, pág. 16 impresa, hoja 17 del PDF',estudia:'Guía (Aprende): Los cuatro fines de la educación nacional'},
  {q:'La política de Equidad de Género propone el fortalecimiento de un modelo ___.',a:'coeducativo',acc:['coeducativo'],k:'cp-coeducativo',tema:'rumbo',norma:'CNB, 2.6.3, pág. 18 impresa, hoja 19 del PDF',estudia:'Guía (Aprende): Las seis políticas'},
  {q:'El CNB asume ___ principios básicos.',a:'doce',acc:['doce','12'],k:'cp-doce-principios',tema:'rumbo',norma:'CNB, 2.5, págs. 16 y 17 impresas, hojas 17 y 18 del PDF',estudia:'Guía (Aprende): Los doce principios'},
  {q:'El CNB se concreta en ___ ámbitos.',a:'tres',acc:['tres','3'],k:'cp-tres-ambitos',tema:'concr',norma:'CNB, 2.9, pág. 20 impresa, hoja 21 del PDF',estudia:'Guía (Aprende): Los tres ámbitos de concreción'},
  {q:'La Dirección del centro educativo tiene la responsabilidad directa de la gestión educativa, del liderazgo ___ y del cumplimiento escolar.',a:'académico',acc:['academico','académico'],k:'cp-liderazgo-academico',tema:'concr',norma:'CNB, cap. 9, pág. 63 impresa, hoja 64 del PDF',estudia:'Guía (Aprende): Quién hace qué en la ejecución curricular'},
  {q:'El abordaje de los ejes transversales se concretiza en el nivel más desconcentrado, es decir, en el ___.',a:'aula',acc:['aula','el aula'],k:'cp-ejes-en-el-aula',tema:'estr',norma:'CNB, 3.3, pág. 26 impresa, hoja 27 del PDF',estudia:'Guía (Aprende): Los ejes transversales'},
  {q:'En la estructuración del CNB se han considerado ___ elementos importantes.',a:'cuatro',acc:['cuatro','4'],k:'cp-cuatro-elementos',tema:'estr',norma:'CNB, cap. 3, pág. 23 impresa, hoja 24 del PDF',estudia:'Guía (Aprende): Los cuatro elementos y la obligatoriedad'}
];
const evalPRBank=[
  {term:'Fundamentos antropológicos',def:'Reconocen la pluriculturalidad y el multilingüismo de la nacionalidad hondureña',k:'pr-antropologicos',tema:'nat',norma:'CNB, 2.2, inciso c), pág. 14 impresa, hoja 15 del PDF',estudia:'Guía (Aprende): Los nueve fundamentos curriculares'},
  {term:'Fundamentos epistemológicos',def:'Asumen el conocimiento como construido por el sujeto y no solamente transferido por otros',k:'pr-epistemologicos',tema:'nat',norma:'CNB, 2.2, inciso f), pág. 15 impresa, hoja 16 del PDF',estudia:'Guía (Aprende): Los nueve fundamentos curriculares'},
  {term:'Fundamentos ecológicos',def:'Promueven una cultura de equilibrio entre la naturaleza, la persona y la sociedad',k:'pr-ecologicos',tema:'nat',norma:'CNB, 2.2, inciso i), pág. 15 impresa, hoja 16 del PDF',estudia:'Guía (Aprende): Los nueve fundamentos curriculares'},
  {term:'Inclusividad',def:'Atender sin discriminación alguna a las poblaciones en situación de vulnerabilidad y de exclusión',k:'pr-inclusividad',tema:'rumbo',norma:'CNB, 2.5, inciso l), pág. 17 impresa, hoja 18 del PDF',estudia:'Guía (Aprende): Los doce principios'},
  {term:'Flexibilidad',def:'Construye y reconstruye permanentemente las experiencias pedagógicas',k:'pr-flexibilidad',tema:'rumbo',norma:'CNB, 2.5, inciso j), pág. 17 impresa, hoja 18 del PDF',estudia:'Guía (Aprende): Los doce principios'},
  {term:'Obras públicas',def:'Construcción de centros educativos, reparación y mantenimiento de escuelas',k:'pr-obras-publicas',tema:'rumbo',norma:'CNB, 2.6.1, pág. 18 impresa, hoja 19 del PDF',estudia:'Guía (Aprende): Las seis políticas'},
  {term:'Caracterización socioeducativa, económica y cultural',def:'Con ella empiezan las estrategias del departamento o de la región',k:'pr-caracterizacion',tema:'concr',norma:'CNB, 2.11.1, pág. 21 impresa, hoja 22 del PDF',estudia:'Guía (Aprende): La adecuación curricular'},
  {term:'Sentido ético',def:'El perfil docente lo pide claro, en el ejercicio profesional y en la vida personal',k:'pr-sentido-etico',tema:'concr',norma:'CNB, 2.8, inciso f), pág. 20 impresa, hoja 21 del PDF',estudia:'Guía (Aprende): El perfil del y la Docente'},
  {term:'Trabajo',def:'Eje que elimina la separación artificial entre lo manual y lo intelectual, entre la teoría y la práctica',k:'pr-eje-trabajo',tema:'estr',norma:'CNB, 3.3.2, pág. 26 impresa, hoja 27 del PDF',estudia:'Guía (Aprende): Los ejes transversales'},
  {term:'Democracia participativa',def:'Eje entendido como cultura, como expresión de la vida cotidiana, como espacio para vivir y aprender juntos',k:'pr-eje-democracia',tema:'estr',norma:'CNB, 3.3.3, pág. 27 impresa, hoja 28 del PDF',estudia:'Guía (Aprende): Los ejes transversales'}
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
// `norma` dice de qué apartado, página impresa y hoja sale.
const evalTFBankNuevo=[
  {q:'En el fundamento psicológico, el impreso escribe «Vygoysky».',a:true,k:'tf-vygoysky',fuente:'Guía (Aprende): Fundamentos psicológicos y pedagógicos: los cuatro pilares',tema:'nat',norma:'CNB, 2.2, inciso d), pág. 15 impresa, hoja 16 del PDF'},
  {q:'El CNB completo se operativiza a través de un solo instrumento.',a:false,k:'tf-dos-instrumentos',fuente:'Guía (Aprende): Qué es el CNB y con qué se opera',tema:'nat',norma:'CNB, 2.1, pág. 13 impresa, hoja 14 del PDF'},
  {q:'Las referencias bibliográficas del CNB escriben «Delors Jacques. (1996)».',a:true,k:'tf-delors-bibliografia',fuente:'Guía (Aprende): Fundamentos psicológicos y pedagógicos: los cuatro pilares',tema:'nat',norma:'CNB, referencias bibliográficas, hoja 68 del PDF'},
  {q:'En el CNB completo, el fin c) dice «Fomentar una cultural de responsabilidad».',a:false,k:'tf-cultura-no-cultural',fuente:'Guía (Aprende): Los cuatro fines de la educación nacional',tema:'rumbo',norma:'CNB, 2.3, pág. 16 impresa, hoja 17 del PDF; Versión Sintetizada, apartado 2, pág. 4'},
  {q:'La política de Atención a la diversidad nombra tres dimensiones: educación de jóvenes y adultos, educación intercultural bilingüe y educación especial.',a:true,k:'tf-diversidad-dimensiones',fuente:'Guía (Aprende): Las seis políticas',tema:'rumbo',norma:'CNB, 2.6.2, pág. 18 impresa, hoja 19 del PDF'},
  {q:'El objetivo que en el CNB completo lleva la letra f) es el d) de la Versión Sintetizada.',a:true,k:'tf-f-es-d',fuente:'Guía (Aprende): Los once objetivos del CNB',tema:'rumbo',norma:'CNB, 2.4, pág. 16 impresa, hoja 17 del PDF; Versión Sintetizada, apartado 8, pág. 9'},
  {q:'El CNB enumera ocho objetivos de la adecuación curricular.',a:false,k:'tf-objetivos-adecuacion',fuente:'Guía (Aprende): La adecuación curricular',tema:'concr',norma:'CNB, 2.10, pág. 21 impresa, hoja 22 del PDF'},
  {q:'Según el CNB, la concreción curricular se logra a través de la adecuación curricular.',a:true,k:'tf-concrecion-por-adecuacion',fuente:'Guía (Aprende): Los tres ámbitos de concreción',tema:'concr',norma:'CNB, 2.9, pág. 20 impresa, hoja 21 del PDF'},
  {q:'La tabla de la Educación Prebásica imprime «1 a 3 Años de Edad» bajo el I Ciclo.',a:true,k:'tf-tabla-prebasica',fuente:'Guía (Aprende): Niveles y modalidades: la mirada del CNB completo',tema:'estr',norma:'CNB, 3.1.1, pág. 24 impresa, hoja 25 del PDF'},
  {q:'En la página impresa 34, la Educación Técnica va en línea continua, igual que las demás áreas.',a:false,k:'tf-tecnica-punteada',fuente:'Guía (Aprende): Las áreas de Educación Básica',tema:'estr',norma:'CNB, 5.1, pág. 34 impresa, hoja 35 del PDF'}
];
const evalMCBankNuevo=[
  {q:'¿Cuál es el primero de los fundamentos curriculares, en el orden del CNB?',o:['a) Los filosóficos','b) Los psicológicos','c) Los legales','d) Los sociológicos'],a:2,k:'mc-primer-fundamento',fuente:'Guía (Aprende): Los nueve fundamentos curriculares',tema:'nat',norma:'CNB, 2.2, inciso a), pág. 13 impresa, hoja 14 del PDF'},
  {q:'¿Qué capítulo de la Constitución de la República cita el CNB en sus fundamentos?',o:['a) El capítulo VIII','b) El capítulo I','c) El capítulo III','d) El capítulo XII'],a:0,k:'mc-capitulo-viii',fuente:'Guía (Aprende): El fundamento legal, con su aviso',tema:'nat',norma:'CNB, 2.2, inciso a), pág. 13 impresa, hoja 14 del PDF'},
  {q:'¿En qué decreto estaba contenida la Ley Orgánica de Educación?',o:['a) En el Decreto No. 262-2011','b) En el Decreto No. 79','c) En el Decreto No. 136-97','d) En el Decreto No. 142-89'],a:1,k:'mc-decreto-79',fuente:'Guía (Aprende): El fundamento legal, con su aviso',tema:'nat',norma:'Ley Fundamental de Educación, art. 90, numeral 1), hoja 15 del PDF'},
  {q:'¿Qué principio «Concibe al hondureño y hondureña en formación como un ser holístico»?',o:['a) Equidad','b) Calidad','c) Participación','d) Integralidad'],a:3,k:'mc-integralidad',fuente:'Guía (Aprende): Los doce principios',tema:'rumbo',norma:'CNB, 2.5, inciso h), pág. 17 impresa, hoja 18 del PDF'},
  {q:'¿Cuántas políticas para la transformación de la educación nacional numera el CNB completo?',o:['a) Dos','b) Seis','c) Ocho','d) Diez'],a:1,k:'mc-seis-politicas',fuente:'Guía (Aprende): Las seis políticas',tema:'rumbo',norma:'CNB, 2.6, págs. 18 y 19 impresas, hojas 19 y 20 del PDF'},
  {q:'¿Qué sigla da el CNB a las asociaciones con que se comparte la responsabilidad de la educación en el ámbito de cada comunidad?',o:['a) ADEL','b) PEC','c) FONAC','d) DCNB'],a:0,k:'mc-adel',fuente:'Guía (Aprende): Los tres ámbitos de concreción',tema:'concr',norma:'CNB, 2.9, pág. 20 impresa, hoja 21 del PDF'},
  {q:'¿Cuál es la primera etapa del proceso participativo de adecuación curricular?',o:['a) La elaboración de la estrategia educativa','b) La firma del acta','c) La exploración inicial de la comunidad','d) La entrega de calificaciones'],a:2,k:'mc-exploracion-inicial',fuente:'Guía (Aprende): La adecuación curricular',tema:'concr',norma:'CNB, 2.11.3, pág. 22 impresa, hoja 23 del PDF'},
  {q:'Según el capítulo 9, ¿qué hace el centro con los lineamientos nacionales, departamentales y distritales?',o:['a) Los redacta','b) Los aprueba','c) Los archiva','d) Los pone en práctica'],a:3,k:'mc-pone-en-practica',fuente:'Guía (Aprende): Quién hace qué en la ejecución curricular',tema:'concr',norma:'CNB, cap. 9, pág. 63 impresa, hoja 64 del PDF'},
  {q:'¿Cuántas utilidades de los estándares educativos enumera el CNB?',o:['a) Catorce','b) Ocho','c) Diez','d) Veinte'],a:0,k:'mc-catorce-utilidades',fuente:'Guía (Aprende): Los estándares educativos, para dirigir',tema:'estr',norma:'CNB, 3.4.1, págs. 27 y 28 impresas, hojas 28 y 29 del PDF'},
  {q:'¿Cómo aparece Tecnología en el III Ciclo, según el esquema de las áreas?',o:['a) No aparece','b) Entre paréntesis, bajo Ciencias Naturales','c) En recuadro aparte','d) Dentro de Matemática'],a:2,k:'mc-tecnologia-aparte',fuente:'Guía (Aprende): Las áreas de Educación Básica',tema:'estr',norma:'CNB, 5.1, pág. 34 impresa, hoja 35 del PDF'}
];
const evalCPBankNuevo=[
  {q:'Los fundamentos curriculares del CNB son ___.',a:'nueve',acc:['nueve','9'],k:'cp-nueve-fundamentos',fuente:'Guía (Aprende): Los nueve fundamentos curriculares',tema:'nat',norma:'CNB, 2.2, págs. 13 a 15 impresas, hojas 14 a 16 del PDF'},
  {q:'El CNB dice que los pilares de la educación están plasmados en el documento «La educación encierra un ___».',a:'tesoro',acc:['tesoro'],k:'cp-tesoro',fuente:'Guía (Aprende): Fundamentos psicológicos y pedagógicos: los cuatro pilares',tema:'nat',norma:'CNB, 2.2, inciso e), pág. 15 impresa, hoja 16 del PDF'},
  {q:'En este PDF, la página impresa 13 es la hoja ___.',a:'14',acc:['14','catorce'],k:'cp-hoja-14',fuente:'Guía (Aprende): El documento: el CNB completo',tema:'nat',norma:'CNB, 2.1, pág. 13 impresa, hoja 14 del PDF'},
  {q:'El objetivo j) del CNB habla de una administración y gestión educativa ___ y eficiente.',a:'descentralizada',acc:['descentralizada'],k:'cp-descentralizada',fuente:'Guía (Aprende): Los once objetivos del CNB',tema:'rumbo',norma:'CNB, 2.4, pág. 16 impresa, hoja 17 del PDF'},
  {q:'La política 2.6.6 se llama «Altos niveles de ___».',a:'desempeño',acc:['desempeño','desempeno'],k:'cp-desempeno',fuente:'Guía (Aprende): Las seis políticas',tema:'rumbo',norma:'CNB, 2.6.6, pág. 19 impresa, hoja 20 del PDF'},
  {q:'El principio de Participación posibilita el protagonismo profesional del ___ y la expresión de la comunidad educativa.',a:'profesorado',acc:['profesorado'],k:'cp-profesorado',fuente:'Guía (Aprende): Los doce principios',tema:'rumbo',norma:'CNB, 2.5, inciso f), pág. 17 impresa, hoja 18 del PDF'},
  {q:'En la adecuación local, el contexto de la comunidad se analiza a través del ___ socioeconómico y cultural.',a:'diagnóstico',acc:['diagnostico','diagnóstico'],k:'cp-diagnostico',fuente:'Guía (Aprende): La adecuación curricular',tema:'concr',norma:'CNB, 2.11.2, pág. 21 impresa, hoja 22 del PDF'},
  {q:'Una etapa del proceso participativo es la elaboración de un ___ comunal o mapa.',a:'croquis',acc:['croquis'],k:'cp-croquis',fuente:'Guía (Aprende): La adecuación curricular',tema:'concr',norma:'CNB, 2.11.3, pág. 22 impresa, hoja 23 del PDF'},
  {q:'En el segundo ciclo, el CNB nombra el área «Educación Física y ___».',a:'Deportes',acc:['deportes','deporte'],k:'cp-deportes',fuente:'Guía (Aprende): Las áreas de Educación Básica',tema:'estr',norma:'CNB, 5.6.1, pág. 37 impresa, hoja 38 del PDF'},
  {q:'En el esquema de las áreas, Matemática lleva entre paréntesis la palabra ___.',a:'Informática',acc:['informatica','informática'],k:'cp-informatica',fuente:'Guía (Aprende): Las áreas de Educación Básica',tema:'estr',norma:'CNB, 5.1, pág. 34 impresa, hoja 35 del PDF'}
];
const evalPRBankNuevo=[
  {term:'Fundamentos filosóficos',def:'Ven la realización del ser humano y el desarrollo de sus potencialidades como el fin último de la educación',k:'pr-filosoficos',fuente:'Guía (Aprende): Los nueve fundamentos curriculares',tema:'nat',norma:'CNB, 2.2, inciso b), pág. 14 impresa, hoja 15 del PDF'},
  {term:'Fundamentos sociológicos',def:'Piden un currículo en íntima relación con las necesidades sociales, para no provocar ruptura entre el mundo real y la escuela',k:'pr-sociologicos',fuente:'Guía (Aprende): Los nueve fundamentos curriculares',tema:'nat',norma:'CNB, 2.2, inciso h), pág. 15 impresa, hoja 16 del PDF'},
  {term:'Fundamentos tecnológicos',def:'Permiten el uso de instrumentos que faciliten la formación de competencias y la inserción en el mundo actual y futuro',k:'pr-tecnologicos',fuente:'Guía (Aprende): Los nueve fundamentos curriculares',tema:'nat',norma:'CNB, 2.2, inciso g), pág. 15 impresa, hoja 16 del PDF'},
  {term:'Unidad',def:'Articula coherentemente los elementos curriculares alrededor de propósitos comunes',k:'pr-unidad',fuente:'Guía (Aprende): Los doce principios',tema:'rumbo',norma:'CNB, 2.5, inciso e), pág. 17 impresa, hoja 18 del PDF'},
  {term:'Universalidad',def:'Define las áreas curriculares acorde a los avances científicos y tecnológicos',k:'pr-universalidad',fuente:'Guía (Aprende): Los doce principios',tema:'rumbo',norma:'CNB, 2.5, inciso g), pág. 17 impresa, hoja 18 del PDF'},
  {term:'Relevancia',def:'Facilita la búsqueda de soluciones a problemas reales para contribuir al desarrollo nacional',k:'pr-relevancia',fuente:'Guía (Aprende): Los doce principios',tema:'rumbo',norma:'CNB, 2.5, inciso k), pág. 17 impresa, hoja 18 del PDF'},
  {term:'Nacional',def:'Ámbito que aplica los elementos establecidos en el marco general del CNB',k:'pr-ambito-nacional',fuente:'Guía (Aprende): Los tres ámbitos de concreción',tema:'concr',norma:'CNB, 2.9, pág. 20 impresa, hoja 21 del PDF'},
  {term:'Sesiones de retroalimentación',def:'En ellas se analiza la información obtenida',k:'pr-sesiones',fuente:'Guía (Aprende): La adecuación curricular',tema:'concr',norma:'CNB, 2.11.3, pág. 22 impresa, hoja 23 del PDF'},
  {term:'Identidad',def:'Eje que es factor de pertenencia a determinados grupos sociales y que se inspira en los valores del pasado histórico',k:'pr-eje-identidad',fuente:'Guía (Aprende): Los ejes transversales',tema:'estr',norma:'CNB, 3.3.1, pág. 26 impresa, hoja 27 del PDF'},
  {term:'Doble finalidad',def:'La tiene el Bachillerato Técnico Profesional: el mundo laboral y los estudios superiores',k:'pr-doble-finalidad',fuente:'Guía (Aprende): Niveles y modalidades: la mirada del CNB completo',tema:'estr',norma:'CNB, 6.6, pág. 48 impresa, hoja 49 del PDF'}
];

// ===================== PRUEBA DE PENSAMIENTO CRÍTICO =====================
// Los casos son centros que «adecuan» el currículo sin mirar a su
// comunidad: las estrategias del apartado 2.11. Todas las situaciones
// son inventadas. La pauta del caso es la misma para los tres casos
// del banco: por eso tienen la misma forma (una adecuación que llega
// hecha, una comunidad que nadie exploró y docentes y familias que no
// participan).
// Para que ninguna pregunta le sople a otra, cada banco trabaja
// apartados distintos: el caso, la adecuación curricular; los
// errores, cuántos fundamentos, pilares, objetivos, principios,
// políticas y utilidades hay; la comparación, las dos versiones del
// documento, los ejes frente a las áreas y las dos cifras de un mismo
// ciclo; las causas y los efectos, lo que una cosa trae según el
// impreso.
// En las pautas de errores, lo que va en MAYÚSCULAS es lo que el
// examinado debe escribir: la sonda de pistas lo lee así. Por eso en
// esas pautas, y en las de la comparación, la cita no lleva siglas:
// dice «apartado 2.2 del documento completo» y «hoja 14», sin las
// tres letras del currículo ni las del formato del archivo.
const critTextos={
  caso:'Caso de análisis: un centro que adecua el currículo sin mirar a su comunidad',
  decision:'Toma de decisiones: ¿qué hace usted?',
  decisionPregunta:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno, qué apartado del CNB lo respalda y qué haría primero.',
  decisionPreguntaHoja:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno y qué apartado del CNB lo respalda.',
  comparacionPregunta:'1. ¿Qué dice el texto de cada caso? 2. ¿En qué se parecen? 3. ¿En qué detalle está la diferencia?'
};
const critCaseBank=[
  {k:'ca-plan-copiado',txt:'En un centro inventado, quien dirige entrega a los docentes, ya hecha, la adecuación curricular del año: la copió de un centro de otro departamento. Nadie recorrió la comunidad ni preguntó qué necesita el alumnado, y a las familias no se les invitó a nada.'},
  {k:'ca-adecuacion-de-escritorio',txt:'En un centro inventado, quienes dirigen redactan la adecuación curricular en una tarde, en la oficina, sin haber salido a conocer la comunidad. Los docentes la reciben cuando ya está impresa y a las familias solo se les pide firmar.'},
  {k:'ca-misma-de-hace-anos',txt:'En un centro inventado se usa la misma adecuación curricular desde hace años, aunque la comunidad cambió: llegaron familias nuevas y cerró el taller donde trabajaban muchos padres. Nadie ha vuelto a recorrer la comunidad, y ni docentes ni familias participan en revisarla.'}
];
const critCaseQuestions=[
  '1. ¿Qué estrategias de la adecuación curricular del CNB se dejaron de aplicar?',
  '2. ¿Qué dice cada apartado? Cite el apartado, la página impresa y la hoja.',
  '3. ¿A quién perjudica y por qué?',
  '4. ¿Qué haría usted si dirigiera ese centro? Proponga tres acciones, en orden.',
];
const critCaseGuides=[
  'Se dejaron de aplicar las estrategias del ámbito local e institucional: el análisis de la institución educativa, el análisis del contexto sociocultural a través del diagnóstico socioeconómico y cultural de la comunidad y la determinación de las necesidades, intereses y expectativas del alumnado y de la comunidad. Tampoco se siguieron las estrategias para la participación ciudadana, que empiezan por la exploración inicial de la comunidad.',
  'Apartado 2.11.2: «b. Análisis del contexto sociocultural a través del diagnóstico socioeconómico y cultural de la comunidad» y «c. Determinación de las necesidades, intereses y expectativas del alumnado y de la comunidad; para sustentar en ello el planteamiento de objetivos, selección de contenidos, definición de actividades, etc.» (CNB, 2.11.2, pág. 21 impresa, hoja 22 del PDF). Y su cierre: «El proceso de adecuación curricular debe realizarse con diferentes grados de participación de las y los alumnos y de los miembros de la comunidad; las y los docentes son actores claves en el proceso» (CNB, 2.11.2, pág. 22 impresa, hoja 23 del PDF).',
  'Respuesta razonada: por ejemplo, al alumnado, porque dos objetivos de la adecuación son «Brindar una oferta educativa pertinente con las características socioculturales económicas de los grupos poblacionales a los cuales va dirigida» y «Centrar el proceso curricular en el alumnado y su contexto» (CNB, 2.10, pág. 21 impresa, hoja 22 del PDF); a la comunidad, que no participa; y a los docentes, que el CNB llama actores claves y aquí quedaron fuera.',
  'Respuesta abierta: por ejemplo, empezar por la exploración inicial de la comunidad; seguir con el croquis comunal o mapa, el informe sobre lo observado y las sesiones de retroalimentación; y terminar con la determinación, jerarquización y tratamiento de necesidades y expectativas y con la elaboración de la estrategia educativa y seguimiento (CNB, 2.11.3, pág. 22 impresa, hoja 23 del PDF). El CNB no dice cuánto dura cada etapa ni quién firma el resultado: eso no se inventa.',
];
const critErrorBank=[
  {k:'er-fundamentos-y-pilares',txt:'"El currículo nacional tiene siete fundamentos curriculares. Y su fundamento pedagógico se basa en seis pilares de la educación".',g1:'tiene NUEVE fundamentos curriculares: legales, filosóficos, antropológicos, psicológicos, pedagógicos, epistemológicos, tecnológicos, sociológicos y ecológicos (apartado 2.2 del documento completo, págs. 13 a 15 impresas, hojas 14 a 16).',g2:'se basa en CUATRO pilares: el “saber conocer”, el “saber hacer”, el “saber ser”, y el “saber convivir” (apartado 2.2, inciso e), pág. 15 impresa, hoja 16).'},
  {k:'er-objetivos-y-principios',txt:'"El documento completo del currículo nacional trae cinco objetivos. Y asume ocho principios básicos".',g1:'trae ONCE objetivos, de la a) a la k) (apartado 2.4, pág. 16 impresa, hoja 17).',g2:'asume DOCE principios básicos, de la a) a la l), y los define uno por uno (apartado 2.5, pág. 17 impresa, hoja 18).'},
  {k:'er-politicas-y-utilidades',txt:'"El documento completo del currículo nacional numera tres políticas para la transformación de la educación. Y enumera diez utilidades de los estándares educativos".',g1:'numera SEIS políticas, de la 2.6.1 a la 2.6.6 (apartado 2.6, págs. 18 y 19 impresas, hojas 19 y 20).',g2:'enumera CATORCE utilidades, de la a. a la n. (apartado 3.4.1, págs. 27 y 28 impresas, hojas 28 y 29).'}
];
const critDecisionBank=[
  'Un grupo de madres y padres de familia le propone que el centro trabaje en clase las fiestas, los oficios y la historia de la comunidad. Puede decirles que el currículo es nacional y no se le agrega nada, puede cambiar los programas por lo que cada quien pida, o puede abrir un espacio para que la comunidad educativa participe en escoger qué se integra al desarrollo curricular.',
  'Los resultados de su centro en las pruebas de fin de año salieron bajos. Puede guardar el informe, puede buscar a un docente a quien culpar, o puede fijar con su equipo metas de trabajo para el año que viene y dar cuenta de los resultados a quienes corresponde.',
  'Un docente le pide una hora semanal en el horario para «dar la identidad, el trabajo y la democracia» como una asignatura más. Puede darle la hora, puede decirle que eso no se trabaja, o puede pedir que cada docente lo aborde dentro de su clase.',
];
const critDecisionGuide='No hay una sola respuesta correcta. Se valora que quien responde diga qué gana y qué arriesga con cada camino y que cite el apartado que lo respalda (por ejemplo: «Autonomía: las comunidades educativas participan en la selección de elementos de la cultura local, regional y nacional para integrarlos en el desarrollo curricular», CNB, 2.5, inciso d), pág. 17 impresa, hoja 18 del PDF; «Las instituciones pueden usar los estándares para guiar su visión, para determinar metas de trabajo anuales y para evaluar el impacto de su labor y la de sus alumnos y alumnas en la comunidad», CNB, 3.4.2, pág. 28 impresa, hoja 29 del PDF; y «Los ejes transversales representan los elementos actitudinales que orientan los aprendizajes; no son áreas curriculares propiamente dichas», CNB, 3.3, pág. 26 impresa, hoja 27 del PDF). Si un camino depende de una norma que no está en el CNB, se dice que es una fuente pendiente y no se inventa.';
const critCompareBank=[
  {k:'co-completo-y-sintetizada',a:'«Una hoja de estudio copia el primer fin de la educación nacional del documento completo, con el verbo como está impreso».',b:'«Otra hoja copia el mismo fin de la versión resumida del documento, con el verbo como está impreso, que no es igual».',ga:'dice «para que pueda realizar», con el verbo en singular (apartado 2.3 del documento completo, pág. 16 impresa, hoja 17).',gb:'dice «para que puedan realizar», con el verbo en plural (apartado 2 de la versión sintetizada, pág. 4).',gr:'Se parecen en que las dos copian el mismo fin y en que las dos copian el impreso sin cambiarlo. La diferencia está en una letra: «pueda» en el CNB completo y «puedan» en la Versión Sintetizada. Quien cita dice de cuál de los dos documentos copia; esta misión estudia el completo.'},
  {k:'co-eje-y-area',a:'«En un centro, el respeto al trabajo y la práctica de la democracia se viven dentro de todas las clases, sin hora propia».',b:'«En el mismo centro, Matemática y Comunicación ordenan, sistematizan y planifican la acción pedagógica».',ga:'son ejes transversales: elementos actitudinales que orientan los aprendizajes y que no son áreas curriculares propiamente dichas (apartado 3.3, pág. 26 impresa, hoja 27).',gb:'son áreas curriculares: un campo más amplio que la asignatura (apartado 3.2, pág. 26 impresa, hoja 27).',gr:'Se parecen en que los ejes y las áreas son dos de los cuatro elementos de la estructura del CNB y en que los dos se trabajan en el aula. La diferencia está en lo que son: las áreas agrupan contenidos; los ejes son actitudinales, no son áreas y se abordan dentro de cada una de ellas.'},
  {k:'co-texto-y-tabla',a:'«Una hoja de estudio copia del texto las edades del primer tramo de la Educación Prebásica».',b:'«Otra hoja copia las edades del mismo tramo del rótulo de la tabla, que imprime otra cifra».',ga:'el texto dice «0 – 3 años» (apartado 3.1, pág. 23 impresa, hoja 24).',gb:'el rótulo de la tabla dice «1 a 3», aunque sus casillas empiezan en «0 -1» (apartado 3.1.1, pág. 24 impresa, hoja 25).',gr:'Se parecen en que las dos hablan del I Ciclo de la Educación Prebásica y en que las dos copian el impreso sin cambiarlo. La diferencia está en la primera cifra: cero en el texto, uno en el rótulo de la tabla. El impreso no dice cuál de las dos es la errata, y esta misión tampoco lo afirma: se citan las dos, cada una con su página.'}
];
const critCauseBank=[
  {k:'cau-tercer-ciclo',cause:'Se establece el tercer ciclo de la Educación Básica.',guide:'Se produce un «desgaste gradual» del Ciclo Común de Cultura General y del Ciclo Básico Técnico de la Media.'},
  {k:'cau-curriculo-lejos',cause:'Se propone un currículo sin relación con las necesidades sociales.',guide:'Se provoca una ruptura entre el mundo real y la escuela.'},
  {k:'cau-ultimo-ano-prebasica',cause:'Una niña de cinco años entra al último año de la Prebásica.',guide:'Al Estado le corresponde su atención obligatoria.'},
  {k:'cau-criterios-iguales',cause:'Los mismos criterios de evaluación se aplican a todos por igual.',guide:'Se puede comparar el rendimiento entre instituciones o departamentos.'},
  {k:'cau-cientifico-humanista',cause:'Llega la modalidad Científico Humanista.',guide:'El Bachillerato en Ciencias y Letras queda sustituido.'},
  {k:'cau-formacion-dual',cause:'El centro educativo y la empresa privada se integran, coordinadamente.',guide:'Se prepara el recurso humano que demanda la sociedad: es un proceso de formación dual.'}
];
const critEffectBank=[
  {k:'ef-normativa-adecuada',effect:'En un departamento, la normativa nacional llega adecuada y alguien dirige su aplicación.',guide:'La Dirección Departamental de Educación hizo su parte, con la asesoría de la Dirección General de Currículo.'},
  {k:'ef-supervision-orientada',effect:'En un distrito, alguien capacita, opera la información y orienta la supervisión de la gestión curricular.',guide:'Es la tarea de la Dirección Distrital.'},
  {k:'ef-pec-estructurado',effect:'Los componentes del Proyecto Educativo de Centro se estructuran, desarrollan, gestionan, monitorean y controlan de acuerdo con el contexto propio.',guide:'Es responsabilidad del equipo directivo y docente.'},
  {k:'ef-incentivos',effect:'Hay claros incentivos que estimulan el desempeño de docentes y estudiantado.',guide:'Los estándares son una base importante para establecerlos.'},
  {k:'ef-salud-escolar',effect:'En una escuela hay controles periódicos de la salud y alimentación escolar.',guide:'La política de correlación intersectorial involucra al sector Salud.'},
  {k:'ef-poblaciones-atendidas',effect:'Personas adultas y poblaciones étnicas reciben todos los servicios regulares del Sistema Educativo Nacional, sin discriminación alguna.',guide:'Se cumple el principio de Inclusividad.'},
  {k:'ef-docente-actualizado',effect:'Una docente sabe en qué materia está al día y en cuáles debe continuar mejorando su conocimiento y su práctica.',guide:'Usó los estándares como guía.'}
];

// ===================== TEMAS =====================
// Los cuatro temas de la misión. Con ellos reparte sus preguntas el
// diagnóstico y dice el panel de «qué falta» de qué tema es cada fallo.
// `seccion` es la tarjeta de la guía de estudio donde empieza el tema;
// `normas` dice los apartados, las páginas impresas y las hojas que
// abarca.
const temasDirectiva=[
  {id:'nat',nombre:'Qué es el CNB y en qué se funda',emoji:'🧱',seccion:'Guía (Aprende): Qué es el CNB y con qué se opera',normas:'CNB, portada interior, hoja 2 del PDF; CNB, 2.1 y 2.2, págs. 13 a 15 impresas, hojas 14 a 16 del PDF; Ley Fundamental de Educación, art. 90, numeral 1), hoja 15 del PDF'},
  {id:'rumbo',nombre:'Fines, objetivos, principios y políticas',emoji:'🎯',seccion:'Guía (Aprende): Los cuatro fines de la educación nacional',normas:'CNB, 2.3 a 2.6, págs. 16 a 19 impresas, hojas 17 a 20 del PDF'},
  {id:'concr',nombre:'Concreción, adecuación y quién hace qué',emoji:'🪜',seccion:'Guía (Aprende): Los tres ámbitos de concreción',normas:'CNB, 2.8 a 2.11, págs. 20 a 22 impresas, hojas 21 a 23 del PDF; CNB, cap. 9, pág. 63 impresa, hoja 64 del PDF'},
  {id:'estr',nombre:'Estructura: niveles, áreas, ejes y estándares',emoji:'🧩',seccion:'Guía (Aprende): Los cuatro elementos y la obligatoriedad',normas:'CNB, cap. 3, págs. 23 a 28 impresas, hojas 24 a 29 del PDF; CNB, 5.1, pág. 34 impresa, hoja 35 del PDF; CNB, 5.6.1, pág. 37 impresa, hoja 38 del PDF; CNB, 6.6, pág. 48 impresa, hoja 49 del PDF'}
];

// ===================== DIAGNÓSTICO DE ENTRADA =====================
// Cuarenta preguntas mixtas, diez por tema: verdadero o falso (`vf`),
// selección (`sel`) y completar (`comp`). No son las del examen: aquí
// se pregunta el dato de frente, para saber qué se trae antes de
// estudiar. Cada una dice su `tema` y su `norma` (apartado, página
// impresa y hoja); con eso el diagnóstico le dice a quien estudia qué
// le falta y dónde está.
const diagnosticoBanco=[
  // ── Tema 1 · Qué es el CNB y en qué se funda ──
  {k:'dg-a-01',tema:'nat',tipo:'sel',q:'¿Qué es el CNB, según su apartado 2.1?',o:['Un libro de texto','El instrumento normativo que establece lo que debe lograr todo sujeto del Sistema Educativo Nacional','Un reglamento de evaluación','Un plan de clase'],a:1,norma:'CNB, 2.1, pág. 13 impresa, hoja 14 del PDF'},
  {k:'dg-a-02',tema:'nat',tipo:'sel',q:'¿Cuántos fundamentos curriculares tiene el CNB?',o:['Cinco','Siete','Doce','Nueve'],a:3,norma:'CNB, 2.2, págs. 13 a 15 impresas, hojas 14 a 16 del PDF'},
  {k:'dg-a-03',tema:'nat',tipo:'sel',q:'¿Cuántos pilares de la educación nombra el fundamento pedagógico?',o:['Cuatro','Tres','Seis','Ocho'],a:0,norma:'CNB, 2.2, inciso e), pág. 15 impresa, hoja 16 del PDF'},
  {k:'dg-a-04',tema:'nat',tipo:'sel',q:'¿Qué ley, que el CNB cita en su fundamento legal, fue derogada después?',o:['La Constitución de la República','La Ley de Educación Superior','La Ley Orgánica de Educación','La Ley de Igualdad de Oportunidades para la Mujer'],a:2,norma:'CNB, 2.2, inciso a), pág. 13 impresa, hoja 14 del PDF; Ley Fundamental de Educación, art. 90, numeral 1), hoja 15 del PDF'},
  {k:'dg-a-05',tema:'nat',tipo:'vf',q:'El CNB se operativiza a través de la matriz fundamental y de los planes y programas de estudio.',a:true,norma:'CNB, 2.1, pág. 13 impresa, hoja 14 del PDF'},
  {k:'dg-a-06',tema:'nat',tipo:'vf',q:'La portada interior del CNB completo dice «Año 2003».',a:true,norma:'CNB, portada interior, hoja 2 del PDF'},
  {k:'dg-a-07',tema:'nat',tipo:'vf',q:'El fundamento ecológico es el primero de la lista de fundamentos.',a:false,norma:'CNB, 2.2, págs. 13 a 15 impresas, hojas 14 a 16 del PDF'},
  {k:'dg-a-08',tema:'nat',tipo:'comp',q:'El fundamento psicológico cita los planteamientos de Piaget, ___ y «Vygoysky».',a:'Bruner',acc:['bruner'],norma:'CNB, 2.2, inciso d), págs. 14 y 15 impresas, hojas 15 y 16 del PDF'},
  {k:'dg-a-09',tema:'nat',tipo:'comp',q:'El apartado 2.1 del CNB está en la página impresa ___.',a:'13',acc:['13','trece'],norma:'CNB, 2.1, pág. 13 impresa, hoja 14 del PDF'},
  {k:'dg-a-10',tema:'nat',tipo:'comp',q:'Los fundamentos que reconocen la pluriculturalidad y el multilingüismo son los ___.',a:'antropológicos',acc:['antropologicos','antropológicos','antropologico','antropológico'],norma:'CNB, 2.2, inciso c), pág. 14 impresa, hoja 15 del PDF'},
  // ── Tema 2 · Fines, objetivos, principios y políticas ──
  {k:'dg-b-01',tema:'rumbo',tipo:'sel',q:'¿Cuántos fines de la educación nacional trae el CNB?',o:['Cuatro','Seis','Nueve','Once'],a:0,norma:'CNB, 2.3, pág. 16 impresa, hoja 17 del PDF'},
  {k:'dg-b-02',tema:'rumbo',tipo:'sel',q:'¿Cuántos objetivos tiene el CNB completo?',o:['Cuatro','Seis','Once','Doce'],a:2,norma:'CNB, 2.4, pág. 16 impresa, hoja 17 del PDF'},
  {k:'dg-b-03',tema:'rumbo',tipo:'sel',q:'¿Qué principio «incorpora a todos los actores y actoras en el proceso de desarrollo curricular»?',o:['Calidad','Participación','Unidad','Flexibilidad'],a:1,norma:'CNB, 2.5, inciso f), pág. 17 impresa, hoja 18 del PDF'},
  {k:'dg-b-04',tema:'rumbo',tipo:'sel',q:'¿Cuál es la primera política que numera el CNB completo?',o:['Reducción de la pobreza','Equidad de Género','Atención a la diversidad','Correlación intersectorial'],a:3,norma:'CNB, 2.6.1, pág. 18 impresa, hoja 19 del PDF'},
  {k:'dg-b-05',tema:'rumbo',tipo:'vf',q:'El objetivo b) del CNB es «Propiciar la integración y la articulación del Sistema Educativo Nacional».',a:true,norma:'CNB, 2.4, pág. 16 impresa, hoja 17 del PDF'},
  {k:'dg-b-06',tema:'rumbo',tipo:'vf',q:'La política de Reducción de la pobreza entiende que el factor educativo es clave para mejorar la calidad de vida de la población.',a:true,norma:'CNB, 2.6.4, pág. 18 impresa, hoja 19 del PDF'},
  {k:'dg-b-07',tema:'rumbo',tipo:'vf',q:'El principio de Equidad no dice nada de las relaciones de género.',a:false,norma:'CNB, 2.5, inciso b), pág. 17 impresa, hoja 18 del PDF'},
  {k:'dg-b-08',tema:'rumbo',tipo:'comp',q:'La política 2.6.5 se llama «Desarrollo ___ docente».',a:'profesional',acc:['profesional'],norma:'CNB, 2.6.5, pág. 18 impresa, hoja 19 del PDF'},
  {k:'dg-b-09',tema:'rumbo',tipo:'comp',q:'Los doce principios, definidos uno por uno, están en la página impresa ___.',a:'17',acc:['17','diecisiete'],norma:'CNB, 2.5, pág. 17 impresa, hoja 18 del PDF'},
  {k:'dg-b-10',tema:'rumbo',tipo:'comp',q:'El principio de ___ identifica las experiencias de aprendizaje integradas desde la filosofía, la psicología, la pedagogía, la lingüística, la sociología y otras disciplinas científicas.',a:'Interdisciplinariedad',acc:['interdisciplinariedad'],norma:'CNB, 2.5, inciso i), pág. 17 impresa, hoja 18 del PDF'},
  // ── Tema 3 · Concreción, adecuación y quién hace qué ──
  {k:'dg-c-01',tema:'concr',tipo:'sel',q:'¿En cuántos ámbitos se concreta el CNB?',o:['Dos','Tres','Cuatro','Cinco'],a:1,norma:'CNB, 2.9, pág. 20 impresa, hoja 21 del PDF'},
  {k:'dg-c-02',tema:'concr',tipo:'sel',q:'En el ámbito local e institucional, ¿por medio de qué se comparte la responsabilidad de la educación?',o:['Del Proyecto Educativo de Centro y el Plan Educativo de Aula','Del calendario escolar','Del libro de texto','Del boletín de calificaciones'],a:0,norma:'CNB, 2.9, pág. 20 impresa, hoja 21 del PDF'},
  {k:'dg-c-03',tema:'concr',tipo:'sel',q:'¿Cuántos rasgos enumera el Perfil del y la Docente?',o:['Cinco','Siete','Doce','Nueve'],a:3,norma:'CNB, 2.8, pág. 20 impresa, hoja 21 del PDF'},
  {k:'dg-c-04',tema:'concr',tipo:'sel',q:'Según el capítulo 9, ¿quién tiene la responsabilidad directa de la gestión educativa?',o:['La Dirección Distrital','El nivel central','La Dirección del centro educativo','La Dirección Departamental de Educación'],a:2,norma:'CNB, cap. 9, pág. 63 impresa, hoja 64 del PDF'},
  {k:'dg-c-05',tema:'concr',tipo:'vf',q:'El CNB enumera cinco objetivos de la adecuación curricular.',a:true,norma:'CNB, 2.10, pág. 21 impresa, hoja 22 del PDF'},
  {k:'dg-c-06',tema:'concr',tipo:'vf',q:'El Perfil del y la Docente pide «un espíritu de innovación e investigación».',a:true,norma:'CNB, 2.8, inciso c), pág. 20 impresa, hoja 21 del PDF'},
  {k:'dg-c-07',tema:'concr',tipo:'vf',q:'Según el CNB, la adecuación curricular se hace sin participación de la comunidad.',a:false,norma:'CNB, 2.11.2, pág. 22 impresa, hoja 23 del PDF'},
  {k:'dg-c-08',tema:'concr',tipo:'comp',q:'La sigla ADEL quiere decir asociaciones de Desarrollo Educativo ___.',a:'Local',acc:['local'],norma:'CNB, 2.9, pág. 20 impresa, hoja 21 del PDF'},
  {k:'dg-c-09',tema:'concr',tipo:'comp',q:'El capítulo 9 del CNB empieza en la página impresa ___.',a:'63',acc:['63','sesenta y tres'],norma:'CNB, cap. 9, pág. 63 impresa, hoja 64 del PDF'},
  {k:'dg-c-10',tema:'concr',tipo:'comp',q:'La última etapa del proceso participativo es la elaboración de la estrategia educativa y ___.',a:'seguimiento',acc:['seguimiento'],norma:'CNB, 2.11.3, pág. 22 impresa, hoja 23 del PDF'},
  // ── Tema 4 · Estructura: niveles, áreas, ejes y estándares ──
  {k:'dg-d-01',tema:'estr',tipo:'sel',q:'¿Cuántos elementos importantes se consideraron en la estructuración del CNB?',o:['Dos','Tres','Cuatro','Seis'],a:2,norma:'CNB, cap. 3, pág. 23 impresa, hoja 24 del PDF'},
  {k:'dg-d-02',tema:'estr',tipo:'sel',q:'¿Cuáles son los ejes transversales del CNB?',o:['Identidad, Trabajo y Democracia participativa','Calidad, Equidad y Unidad','Salud, Ambiente y Cultura','Comunicación, Matemática y Tecnología'],a:0,norma:'CNB, 3.3, págs. 26 y 27 impresas, hojas 27 y 28 del PDF'},
  {k:'dg-d-03',tema:'estr',tipo:'sel',q:'¿Cuántos años dura el Bachillerato Técnico Profesional?',o:['Uno','Dos','Cuatro','Tres'],a:3,norma:'CNB, 3.1.3, pág. 25 impresa, hoja 26 del PDF'},
  {k:'dg-d-04',tema:'estr',tipo:'sel',q:'¿Qué son los estándares, según el CNB?',o:['Las calificaciones de cada parcial','Declaraciones claras, exigentes y consistentes sobre lo que se espera que aprendan las y los alumnos','Los horarios del centro','Las listas de útiles'],a:1,norma:'CNB, 3.4, pág. 27 impresa, hoja 28 del PDF'},
  {k:'dg-d-05',tema:'estr',tipo:'vf',q:'Los ejes transversales no son áreas curriculares propiamente dichas.',a:true,norma:'CNB, 3.3, pág. 26 impresa, hoja 27 del PDF'},
  {k:'dg-d-06',tema:'estr',tipo:'vf',q:'Las áreas curriculares son un campo más amplio que la asignatura.',a:true,norma:'CNB, 3.2, pág. 26 impresa, hoja 27 del PDF'},
  {k:'dg-d-07',tema:'estr',tipo:'vf',q:'El CNB completo dice que el sistema educativo hondureño comprende tres niveles.',a:false,norma:'CNB, 3.1, pág. 23 impresa, hoja 24 del PDF'},
  {k:'dg-d-08',tema:'estr',tipo:'comp',q:'La Educación Básica se organiza en ___ ciclos de tres años cada uno.',a:'tres',acc:['tres','3'],norma:'CNB, 3.1.2, pág. 24 impresa, hoja 25 del PDF'},
  {k:'dg-d-09',tema:'estr',tipo:'comp',q:'El Bachillerato en Ciencias y Letras será sustituido por la modalidad Científico ___.',a:'Humanista',acc:['humanista'],norma:'CNB, 3.1.3, pág. 25 impresa, hoja 26 del PDF'},
  {k:'dg-d-10',tema:'estr',tipo:'comp',q:'El esquema de las áreas de Educación Básica está en la página impresa ___.',a:'34',acc:['34','treinta y cuatro'],norma:'CNB, 5.1, pág. 34 impresa, hoja 35 del PDF'}
];

// ===================== LABORATORIO DEL DIRECTOR =====================
// Casos de director: «¿qué hace usted si…?». Cada uno se resuelve con
// un apartado del CNB completo, y `norma` dice el apartado, la página
// impresa y la hoja. Ninguna opción correcta afirma más de lo que el
// impreso dice: cuando el CNB no resuelve algo (cuál de dos cifras es
// la errata, qué ley rige hoy), la opción correcta lo dice así. Una
// sola opción lleva `ok:true`. El «Centro de Educación Básica Loma de
// Tiza» no existe: es inventado, y la misión lo dice.
const laboratorioDirector={
  titulo:'Aplique el CNB en su centro',
  intro:'Usted dirige el Centro de Educación Básica Loma de Tiza, un centro inventado. El CNB completo no escribe «el director»: en su capítulo 9 habla de «La Dirección del centro educativo» y, al tratar los estándares, de «directores/as de los centros educativos». Aquí usted aplica el CNB a situaciones del centro, sin cambiarle las palabras. Lea cada caso, decida qué haría usted y compare su decisión con el apartado que lo resuelve.',
  casos:[
    // ── Tema 1 · Qué es el CNB y en qué se funda ──
    {k:'lab-instrumento',tema:'nat',titulo:'CNB, 2.1 · Un instrumento normativo',
     situacion:'Un docente recién llegado le dice en la sala de maestros que el CNB «es una sugerencia, y cada quien enseña lo que quiere».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le doy la razón: es un documento de consulta.',ok:false,porque:'El CNB no se llama a sí mismo documento de consulta: se llama instrumento normativo.'},
       {t:'Le leo cómo se define: es el instrumento normativo que establece las capacidades, competencias, conceptos, destrezas, habilidades y actitudes que debe lograr todo sujeto del Sistema Educativo Nacional.',ok:true,porque:'Es el apartado 2.1: «El Currículo Nacional Básico (CNB) es el instrumento normativo que establece las capacidades, competencias, conceptos, destrezas, habilidades y actitudes que debe lograr todo sujeto del Sistema Educativo Nacional en los niveles, ciclos y/o modalidades que rectora la Secretaría de Educación».'},
       {t:'Le digo que el CNB es el horario del centro.',ok:false,porque:'La definición no habla del horario de un centro: habla de lo que debe lograr todo sujeto del sistema.'}
     ],norma:'CNB, 2.1, pág. 13 impresa, hoja 14 del PDF'},
    {k:'lab-instrumentos',tema:'nat',titulo:'CNB, 2.1 · Con qué se opera',
     situacion:'Una docente le pregunta dónde está «el detalle» de las competencias y los contenidos que le toca trabajar con su grupo.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le digo que cada docente lo decide a su gusto.',ok:false,porque:'El CNB no lo deja al gusto: nombra los dos instrumentos con que se operativiza.'},
       {t:'Le digo que todo el detalle está en la matriz fundamental.',ok:false,porque:'La matriz fundamental desarrolla «la estructura curricular más general de niveles y ciclos». El mayor detalle está en el otro instrumento.'},
       {t:'La remito a los planes y programas de estudio: son los documentos que contienen en mayor detalle las competencias y los bloques de contenido, organizados en expectativas de logro y contenidos.',ok:true,porque:'Es el inciso b) del apartado 2.1: «Los planes y programas de estudio de cada grado o curso de educación prebásica, básica y media: son los documentos que contienen en mayor detalle las competencias de grado, curso o ciclo por área curricular, los bloques de contenido con sus correspondientes competencias y/o estándares educativos, están organizados en expectativas de logro, contenidos conceptuales, actitudinales y procedimentales».'}
     ],norma:'CNB, 2.1, pág. 13 impresa, hoja 14 del PDF'},
    {k:'lab-ley-organica',tema:'nat',titulo:'CNB, 2.2 a) · La ley que el CNB cita',
     situacion:'En el círculo de estudio para el concurso, un compañero escribe en su resumen: «La Ley Orgánica de Educación es la ley vigente, porque el CNB la cita en su fundamento legal».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le aviso que el CNB completo la cita porque es de 2003, y que la Ley Fundamental de Educación la derogó en su artículo 90, numeral 1), con excepción de tres capítulos y un artículo.',ok:true,porque:'El CNB dice «normativas legales vigentes, establecidas en la Constitución de la República, Ley Orgánica de Educación, reglamentos educativos, y otras leyes nacionales e internacionales». Y la Ley Fundamental de Educación dice: «Quedan derogadas las siguientes Leyes y disposiciones: 1) La Ley Orgánica de Educación contenida en el Decreto No.79 del Congreso Nacional de fecha 14 de Noviembre de 1966 y sus reformas; con excepción de los Capítulos XIII “De las Bibliotecas”, XIV “De los Archivos Nacionales” y XV “De los Monumentos Arqueológicos e Históricos”, del Título VI “ Del Régimen Educativo” y el Artículo 150 de la misma Ley».'},
       {t:'Lo dejo así: si el CNB la cita, sigue vigente.',ok:false,porque:'Que un documento de 2003 la cite no la mantiene vigente: la derogó una ley posterior.'},
       {t:'Le digo que tache todo el fundamento legal, porque ya no vale nada.',ok:false,porque:'El fundamento legal también cita la Constitución de la República, y el artículo 90 no habla de ella. El fundamento se estudia entero, con su aviso.'}
     ],norma:'CNB, 2.2, inciso a), págs. 13 y 14 impresas, hojas 14 y 15 del PDF; Ley Fundamental de Educación, art. 90, numeral 1), hoja 15 del PDF'},
    {k:'lab-pilares',tema:'nat',titulo:'CNB, 2.2 e) · Los cuatro pilares',
     situacion:'En la sala de maestros hay un cartel que dice «Los seis pilares de la educación, según el CNB».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo dejo: mientras más pilares, mejor.',ok:false,porque:'El cartel dice «según el CNB», y el CNB no nombra seis.'},
       {t:'Pido corregirlo: el CNB nombra cuatro pilares, el “saber conocer”, el “saber hacer”, el “saber ser” y el “saber convivir”.',ok:true,porque:'Es el fundamento pedagógico: «su aprendizaje se basa en -los cuatro pilares de la educación propuestos por la comisión presidida por Jackes Dellors y plasmados en el documento La educación encierra un tesoro- el “saber conocer”, el “saber hacer”, el “saber ser”, y el “saber convivir”».'},
       {t:'Pido cambiarlo por «Los nueve pilares».',ok:false,porque:'Nueve son los fundamentos curriculares, no los pilares.'}
     ],norma:'CNB, 2.2, inciso e), pág. 15 impresa, hoja 16 del PDF'},
    {k:'lab-vygoysky',tema:'nat',titulo:'CNB, 2.2 d) · Un apellido como está impreso',
     situacion:'Una docente prepara una hoja de estudio y copia entre comillas el fundamento psicológico. Le pregunta si escribe el apellido como está impreso o como ella lo conoce.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le digo que lo corrija dentro de la cita, sin avisar.',ok:false,porque:'Una cita entre comillas se copia como está. Si se cambia una letra sin decirlo, ya no es la cita.'},
       {t:'Le digo que quite el apellido para no tener problemas.',ok:false,porque:'Quitar un nombre de una cita también es cambiarla.'},
       {t:'Le digo que dentro de la cita lo copie como está, «Vygoysky», y que cuando escriba con sus palabras ponga Vygotsky.',ok:true,porque:'El impreso dice: «Fundamentado en planteamientos de Piaget, Bruner y Vygoysky». Pasa lo mismo en el fundamento pedagógico, que escribe «Jackes Dellors», mientras las referencias bibliográficas del mismo documento escriben «Delors Jacques. (1996)».'}
     ],norma:'CNB, 2.2, incisos d) y e), págs. 14 y 15 impresas, hojas 15 y 16 del PDF; CNB, referencias bibliográficas, hoja 68 del PDF'},
    // ── Tema 2 · Fines, objetivos, principios y políticas ──
    {k:'lab-autonomia',tema:'rumbo',titulo:'CNB, 2.5 d) · Autonomía',
     situacion:'Varias familias le proponen que en clase se trabajen la historia de la aldea, sus oficios y sus fiestas. Un docente responde que «el currículo es nacional y no se le puede meter nada de aquí».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Abro el espacio para que la comunidad educativa participe en escoger qué elementos de la cultura local se integran al desarrollo curricular.',ok:true,porque:'Es el principio de Autonomía: «las comunidades educativas participan en la selección de elementos de la cultura local, regional y nacional para integrarlos en el desarrollo curricular».'},
       {t:'Le doy la razón al docente y cierro el tema.',ok:false,porque:'El CNB no cierra el currículo a lo local: uno de sus doce principios dice lo contrario.'},
       {t:'Cambio los programas de estudio por lo que las familias pidan.',ok:false,porque:'El principio habla de integrar elementos al desarrollo curricular, no de cambiar los programas.'}
     ],norma:'CNB, 2.5, inciso d), pág. 17 impresa, hoja 18 del PDF'},
    {k:'lab-inclusividad',tema:'rumbo',titulo:'CNB, 2.5 l) · Inclusividad',
     situacion:'Una madre solicita lugar para su hijo, que tiene necesidades educativas especiales. Un docente le dice a usted: «Aquí no hay cómo atenderlo; que busque otro centro».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le digo a la madre que busque otro centro.',ok:false,porque:'El principio de Inclusividad dice lo contrario: atender sin discriminación alguna.'},
       {t:'Lo recibo, pero sin los servicios que reciben los demás.',ok:false,porque:'El principio dice «con todos los servicios regulares y derechos del Sistema Educativo Nacional».'},
       {t:'Le recuerdo al docente el principio de Inclusividad: atender con todos los servicios regulares y derechos del sistema, sin discriminación alguna.',ok:true,porque:'Es el inciso l): «Inclusividad: Pretende atender con todos los servicios regulares y derechos del Sistema Educativo Nacional sin discriminación alguna, a las poblaciones en situación de vulnerabilidad, de exclusión y con necesidades educativas especiales, personas adultas y poblaciones étnicas». Cómo se hace esa atención, paso por paso, no está en este apartado.'}
     ],norma:'CNB, 2.5, inciso l), pág. 17 impresa, hoja 18 del PDF'},
    {k:'lab-correlacion',tema:'rumbo',titulo:'CNB, 2.6.1 · Correlación intersectorial',
     situacion:'El centro de salud de la comunidad ofrece hacer controles periódicos de la salud al alumnado. Un docente opina que «eso no es asunto de educación».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Rechazo la oferta: la salud no es tema del centro.',ok:false,porque:'La primera política del CNB nombra a Salud entre los sectores que se involucran con la educación.'},
       {t:'Coordino con el centro de salud: la política de correlación intersectorial involucra otros servicios del Estado, y Salud es el primero que nombra.',ok:true,porque:'Es el apartado 2.6.1: «Involucra otros servicios del Estado para el fortalecimiento y desarrollo de la educación; en particular los siguientes sectores: a) Salud: (higiene escolar, controles periódicos de la salud, alimentación escolar; salud, sexual y reproductiva y seguro de salud para escolares)».'},
       {t:'Acepto, pero solo si pagan por usar las aulas.',ok:false,porque:'El apartado no habla de pagos: habla de involucrar otros servicios del Estado para fortalecer la educación.'}
     ],norma:'CNB, 2.6.1, pág. 18 impresa, hoja 19 del PDF'},
    {k:'lab-once-objetivos',tema:'rumbo',titulo:'CNB, 2.4 · Once objetivos, no cuatro',
     situacion:'Un compañero estudia los objetivos del CNB solo con la Versión Sintetizada y asegura: «Son cuatro; ya me los sé».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le digo que está bien: las dos versiones dicen lo mismo.',ok:false,porque:'No dicen lo mismo: la Versión Sintetizada trae cuatro objetivos y el CNB completo, once.'},
       {t:'Le digo que la Versión Sintetizada está equivocada y que la tire.',ok:false,porque:'No está equivocada: es un resumen. Lo que cambia es la cuenta, y quien estudia tiene que saber de cuál documento habla.'},
       {t:'Le muestro que el CNB completo trae once objetivos, de la a) a la k), y que la Versión Sintetizada trae cuatro: conviene saber las dos cuentas y de qué documento sale cada una.',ok:true,porque:'El apartado 2.4 del CNB completo enumera once objetivos, de la a) a la k). La Versión Sintetizada, en su apartado 8, trae cuatro; su d. es el f) del completo: «Fortalecer y estimular la participación de las y los diferentes actores educativos y miembros de la comunidad en los procesos educativos».'}
     ],norma:'CNB, 2.4, pág. 16 impresa, hoja 17 del PDF; Versión Sintetizada, apartado 8, págs. 8 y 9'},
    {k:'lab-estereotipos',tema:'rumbo',titulo:'CNB, 2.6.3 · Equidad de Género',
     situacion:'En una jornada de limpieza, un docente reparte las tareas así: «Las niñas barren y los varones cargan».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Converso con el docente: la política de Equidad de Género persigue eliminar los estereotipos masculinos y femeninos presentes en el proceso de enseñanza y aprendizaje.',ok:true,porque:'Es el apartado 2.6.3: «Persigue eliminar los estereotipos masculinos y femeninos presentes en los diferentes elementos del proceso enseñanza-aprendizaje, reconocer las capacidades y potencialidades de cada persona en su particularidad como hombres y mujeres».'},
       {t:'No digo nada: siempre se ha hecho así.',ok:false,porque:'La costumbre no es argumento frente a una política escrita del CNB.'},
       {t:'Invierto el reparto: que solo carguen las niñas y solo barran los varones.',ok:false,porque:'Eso cambia un estereotipo por otro. La política propone un modelo coeducativo, con igualdad de oportunidades.'}
     ],norma:'CNB, 2.6.3, pág. 18 impresa, hoja 19 del PDF'},
    // ── Tema 3 · Concreción, adecuación y quién hace qué ──
    {k:'lab-ambitos',tema:'concr',titulo:'CNB, 2.9 · Los tres ámbitos',
     situacion:'En una reunión, un docente afirma que adecuar el currículo «es asunto de Tegucigalpa; al centro solo le toca obedecer».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le doy la razón: el centro no concreta nada.',ok:false,porque:'El CNB se concreta en tres ámbitos, y el tercero es el local e institucional.'},
       {t:'Le explico que el CNB se concreta en tres ámbitos y que en el local e institucional la responsabilidad se comparte por medio del Proyecto Educativo de Centro y el Plan Educativo de Aula.',ok:true,porque:'Es el apartado 2.9: «2.9.3 Local e institucional: porque se comparte la responsabilidad de la educación con las asociaciones de Desarrollo Educativo Local (ADEL), por medio del Proyecto Educativo de Centro y el Plan Educativo de Aula». Cómo se elabora el Proyecto Educativo de Centro se estudia en otra misión.'},
       {t:'Le digo que el único ámbito es el departamental.',ok:false,porque:'El departamental o regional es uno de los tres; los otros son el nacional y el local e institucional.'}
     ],norma:'CNB, 2.9, pág. 20 impresa, hoja 21 del PDF'},
    {k:'lab-pasos-local',tema:'concr',titulo:'CNB, 2.11.2 · Por dónde se empieza',
     situacion:'El equipo docente quiere empezar la adecuación curricular del centro escogiendo de una vez los contenidos y las actividades.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Dejo que empiecen por los contenidos: es lo más rápido.',ok:false,porque:'En el CNB, la selección de contenidos se sustenta en las necesidades, intereses y expectativas, que se determinan antes.'},
       {t:'Les pido copiar la adecuación de otro centro.',ok:false,porque:'Las estrategias del ámbito local empiezan por analizar la institución propia y su comunidad.'},
       {t:'Propongo seguir el orden del CNB: primero el análisis de la institución educativa y del contexto sociocultural, y con eso determinar necesidades, intereses y expectativas.',ok:true,porque:'Es el apartado 2.11.2: «a. Análisis de la institución educativa; para ubicarla en el contexto sociocultural. b. Análisis del contexto sociocultural a través del diagnóstico socioeconómico y cultural de la comunidad. c. Determinación de las necesidades, intereses y expectativas del alumnado y de la comunidad; para sustentar en ello el planteamiento de objetivos, selección de contenidos, definición de actividades, etc.». Siguen el análisis de los documentos curriculares oficiales y el tratamiento metodológico de la información.'}
     ],norma:'CNB, 2.11.2, pág. 21 impresa, hoja 22 del PDF'},
    {k:'lab-etapas',tema:'concr',titulo:'CNB, 2.11.3 · Las etapas con la comunidad',
     situacion:'Para que la comunidad participe en la adecuación, un miembro del equipo propone convocar una sola asamblea y salir de ella con la estrategia educativa lista.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Propongo seguir las etapas del CNB: exploración inicial de la comunidad, croquis comunal o mapa e informe, sesiones de retroalimentación, determinación de necesidades y expectativas, y al final la estrategia educativa y su seguimiento.',ok:true,porque:'Es el apartado 2.11.3, inciso b: «Exploración inicial de la comunidad. Elaboración de un croquis comunal o mapa y de un informe sobre lo observado. Sesiones de retroalimentación para analizar la información obtenida. Determinación, jerarquización y tratamiento de necesidades y expectativas de la institución y/o comunidad. Elaboración de la estrategia educativa y seguimiento».'},
       {t:'Acepto: con una asamblea basta.',ok:false,porque:'El CNB enumera cinco etapas, y la estrategia educativa es la última, no la primera.'},
       {t:'Hago yo la estrategia y la presento ya terminada.',ok:false,porque:'Eso no es un proceso participativo. El CNB sugiere incentivar a la comunidad para que se incorpore al proceso.'}
     ],norma:'CNB, 2.11.3, pág. 22 impresa, hoja 23 del PDF'},
    {k:'lab-perfil-docente',tema:'concr',titulo:'CNB, 2.8 · El perfil del y la Docente',
     situacion:'Usted invita al personal a una jornada de actualización. Un docente responde: «Yo ya me gradué; no necesito más cursos».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo excuso: quien ya se graduó no necesita actualizarse.',ok:false,porque:'El perfil docente del CNB pide lo contrario en su inciso b).'},
       {t:'Converso con él y le leo el perfil: el profesorado debe evidenciar una gran disponibilidad para la formación continua y para la actualización de conocimientos.',ok:true,porque:'Es el inciso b) del apartado 2.8: «Posee una gran disponibilidad para la formación continua, y para la actualización de conocimientos, desarrollo de habilidades, destrezas y actitudes». El perfil enumera nueve rasgos, de la a) a la i).'},
       {t:'Le digo que el CNB no habla de los docentes.',ok:false,porque:'Sí habla: el apartado 2.8 se llama «Perfil del y la Docente».'}
     ],norma:'CNB, 2.8, inciso b), pág. 20 impresa, hoja 21 del PDF'},
    {k:'lab-direccion',tema:'concr',titulo:'CNB, cap. 9 · La responsabilidad de la Dirección',
     situacion:'Un colega le asegura que el liderazgo académico del centro «le toca a la Dirección Distrital», y que la Dirección del centro solo firma papeles.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le doy la razón y dejo lo académico a la Dirección Distrital.',ok:false,porque:'El capítulo 9 da a la Dirección Distrital otra tarea: capacitar, operar la información y orientar la supervisión de la gestión curricular.'},
       {t:'Le digo que el liderazgo académico es de cada docente por separado.',ok:false,porque:'El capítulo 9 nombra a la Dirección del centro; al equipo directivo y docente le da la responsabilidad sobre los componentes del Proyecto Educativo de Centro.'},
       {t:'Le leo el capítulo 9: la Dirección del centro educativo tiene la responsabilidad directa de la gestión educativa, del liderazgo académico y del cumplimiento escolar.',ok:true,porque:'Es el capítulo 9: «La Dirección del centro educativo tiene la responsabilidad directa de la gestión educativa, del liderazgo académico y del cumplimiento escolar. El equipo directivo y docente del Centro tiene la responsabilidad de estructurar, desarrollar, gestionar, monitorear y controlar los diversos componentes del PEC, de acuerdo a su propio contexto».'}
     ],norma:'CNB, cap. 9, pág. 63 impresa, hoja 64 del PDF'},
    // ── Tema 4 · Estructura: niveles, áreas, ejes y estándares ──
    {k:'lab-obligatoriedad',tema:'estr',titulo:'CNB, cap. 3 · Hasta dónde llega la obligatoriedad',
     situacion:'En el círculo de estudio le preguntan qué tramo del sistema abarca «la obligatoriedad del CNB», con las palabras del propio CNB.',
     pregunta:'¿Qué responde usted?',
     opciones:[
       {t:'Que abarca desde el último año del II Ciclo de Educación Prebásica y los tres ciclos, nueve años, de Educación Básica.',ok:true,porque:'Es el capítulo 3: «La obligatoriedad del CNB comprende desde el último año del II Ciclo de Educación Pre Básica y los 3 ciclos (9 años) de Educación Básica». El impreso parte la palabra «Pre Básica» en dos. Esto es lo que dice el CNB completo; lo que dice la Ley Fundamental de Educación sobre cada nivel se estudia en la misión D04.'},
       {t:'Que abarca solo la Educación Básica.',ok:false,porque:'El CNB incluye también el último año del II Ciclo de Educación Prebásica.'},
       {t:'Que abarca toda la Educación Prebásica, desde el nacimiento.',ok:false,porque:'El CNB dice «desde el último año del II Ciclo», no toda la Prebásica.'}
     ],norma:'CNB, cap. 3, pág. 23 impresa, hoja 24 del PDF'},
    {k:'lab-prebasica-cifras',tema:'estr',titulo:'CNB, 3.1 y 3.1.1 · Dos cifras para un mismo ciclo',
     situacion:'Una docente encuentra en el CNB dos cifras para las edades del I Ciclo de la Educación Prebásica: una en el texto y otra en el rótulo de la tabla. Le pregunta cuál pone en su resumen.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le digo que ponga la que le parezca más lógica.',ok:false,porque:'Escoger una sin decirlo es corregir el impreso por cuenta propia.'},
       {t:'Le digo que cite las dos, cada una con su página: el texto dice «0 – 3 años Primer Ciclo» y el rótulo de la tabla dice «1 a 3 Años de Edad».',ok:true,porque:'El apartado 3.1 dice: «compuesta por dos Ciclos (0 – 3 años Primer Ciclo y 3 – 6 el Segundo Ciclo)». La tabla del apartado 3.1.1 imprime «1 a 3 Años de Edad» bajo el I Ciclo, aunque sus casillas empiezan en «0 -1». El CNB no dice cuál es la errata.'},
       {t:'Le digo que no mencione las edades.',ok:false,porque:'Callar el dato no lo resuelve: lo honesto es citar las dos cifras y decir dónde está cada una.'}
     ],norma:'CNB, 3.1, pág. 23 impresa, hoja 24 del PDF; CNB, 3.1.1, pág. 24 impresa, hoja 25 del PDF'},
    {k:'lab-ejes',tema:'estr',titulo:'CNB, 3.3 · Los ejes no son áreas',
     situacion:'Al armar el horario, un docente le pide una hora semanal para «la clase de ejes transversales».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le doy la hora: los ejes son un área más.',ok:false,porque:'El CNB dice que los ejes transversales «no son áreas curriculares propiamente dichas».'},
       {t:'Le digo que los ejes no se trabajan en este centro.',ok:false,porque:'Los ejes son uno de los cuatro elementos de la estructura del CNB: se trabajan, pero dentro de las áreas.'},
       {t:'Le explico que los ejes no son áreas: su abordaje se concretiza en cada una de las áreas, en el aula, en el momento del aprendizaje.',ok:true,porque:'Es el apartado 3.3: «Los ejes transversales representan los elementos actitudinales que orientan los aprendizajes; no son áreas curriculares propiamente dichas». Y sigue: «El abordaje de los ejes transversales en cada una de las áreas curriculares se concretiza en el nivel más desconcentrado, es decir, en el aula, en el momento del aprendizaje».'}
     ],norma:'CNB, 3.3, pág. 26 impresa, hoja 27 del PDF'},
    {k:'lab-estandares',tema:'estr',titulo:'CNB, 3.4.2 · Estándares para dirigir',
     situacion:'Los resultados del centro salieron bajos. Un docente propone «no mostrárselos a nadie» y seguir igual el año que viene.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Guardo los resultados: así nadie reclama.',ok:false,porque:'El CNB habla de rendición de cuentas, que es lo contrario de guardar los resultados.'},
       {t:'Uso los estándares para fijar con el equipo metas de trabajo anuales y doy cuenta de los resultados: la rendición de cuentas nombra también a quienes dirigen los centros.',ok:true,porque:'Es el apartado 3.4.2: «La rendición de cuentas implica establecer objetivos y hacer responsable de los resultados a quienes corresponde: alumnos/as, padres y madres de familia, docentes, directores/as de los centros educativos y funcionarios/as del nivel central». Y: «Las instituciones pueden usar los estándares para guiar su visión, para determinar metas de trabajo anuales y para evaluar el impacto de su labor y la de sus alumnos y alumnas en la comunidad».'},
       {t:'Responsabilizo solo a los docentes.',ok:false,porque:'El apartado nombra a cinco: alumnos/as, padres y madres de familia, docentes, directores/as de los centros educativos y funcionarios/as del nivel central.'}
     ],norma:'CNB, 3.4.2, pág. 28 impresa, hoja 29 del PDF'},
    {k:'lab-tecnologia',tema:'estr',titulo:'CNB, 5.1 · Tecnología en el esquema de las áreas',
     situacion:'Un docente del III Ciclo le pregunta si, en el esquema de las áreas de Educación Básica, Tecnología va dentro de Ciencias Naturales también en su ciclo.',
     pregunta:'¿Qué responde usted?',
     opciones:[
       {t:'Que sí: en los tres ciclos va dentro de Ciencias Naturales.',ok:false,porque:'En el esquema eso pasa en el I y en el II Ciclo, no en el III.'},
       {t:'Que Tecnología no aparece en el esquema.',ok:false,porque:'Aparece en los tres ciclos: entre paréntesis en dos de ellos y en recuadro propio en el otro.'},
       {t:'Que en el esquema del III Ciclo Tecnología tiene recuadro aparte, y que debajo hay otro recuadro, de línea punteada, que dice Educación Técnica.',ok:true,porque:'En el esquema del apartado 5.1, el I y el II Ciclo escriben «(Tecnología)» entre paréntesis bajo Ciencias Naturales. En el III Ciclo hay recuadros aparte para Ciencias Naturales, Educación Física y Tecnología, y uno más, de línea punteada, para Educación Técnica. El esquema no explica por qué ese recuadro va punteado.'}
     ],norma:'CNB, 5.1, pág. 34 impresa, hoja 35 del PDF'}
  ]
};
