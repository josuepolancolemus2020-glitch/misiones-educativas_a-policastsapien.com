/* ============================================================
   M.E.T.A.S · Misión «D09 · Funciones y competencias del director;
   documentación y archivo escolar» · CONTENIDO
   ------------------------------------------------------------
   Aquí solo hay datos: lo que la misión dice, pregunta y guarda. Ni
   una función. Quien pinta las pantallas, lleva el XP y arma el examen
   es el motor compartido (js/motor-mision.js). El laboratorio, el
   diagnóstico y el panel de «qué falta para el 100 %» los pinta
   js/d09-funciones-archivo-propio.js con los datos de aquí.

   Para corregir un dato de esta misión se toca ESTE archivo y nada más.

   ► PARA QUIÉN ES. Para el docente que se prepara para el Concurso de
     Directiva Docente. Es una Misión del maestro: se abre desde la
     Zona Docente (js/tools/formacion-docente.js, área «directiva») y
     lleva el candado de js/solo-docente.js. No está en el catálogo del
     alumno (js/data/misiones.js) ni en ninguna ruta: lo vigila
     `_dev/verifica-directiva-d09.js`. Se habla de usted.

   ► DE DÓNDE SALE CADA COSA. De UNA sola fuente, guardada en
     `_dev/leyes/`: el Reglamento de Centros Educativos, Acuerdo
     Ejecutivo No. 1361-SE-2014, La Gaceta No. 33,533 del 17 de
     septiembre de 2014
     (`reglamento-centros-educativos-acuerdo-1361-se-2014.pdf`, 9
     páginas; el pie impreso va de A. 174 a A. 182). Aquí se le llama
     «el Reglamento». Cada dato se miró en la imagen de la página
     (pdftoppm), no en la capa de texto, que mezcla las dos columnas.
     Cada pregunta lleva en `norma` el artículo, el inciso y la página
     del PDF («Reglamento, art. 65, inciso k), pág. 8»). La página es la
     hoja del PDF, no el pie de La Gaceta. La sonda comprueba que cada
     página citada sea la de ese artículo.

   ► A QUIÉN LE DA LAS FUNCIONES EL ARTÍCULO 65. Dice «El personal en
     función de Dirección Docente». No dice «el director». El título de
     la misión dice director porque así se llama el tema en la lista que
     sigue esta serie; la cita
     dice Dirección Docente y no se cambia.

   ► LAS PALABRAS DEL ARTÍCULO 65, COMO ESTÁN IMPRESAS. No se corrigen:
     · inciso b): «Plan Educativo de Centro». No dice «Proyecto». El
       artículo 61, en esa misma página, sí escribe «Proyecto Educativo
       de Centro (PEC)». La misión no dice si son lo mismo.
     · inciso c): «perfeccionamiento de recurso humano», sin «del».
     · inciso d): «de acuerdos a las necesidades técnico pedagógico del
       centro educativo a y centros educativos en redes». Dice
       «acuerdos», y sobra una «a».
     · inciso j): «Sistema Nacional de Información Educativa». No
       escribe la sigla de ninguna plataforma.
     · inciso k): «los libros de registro y demás documentación oficial
       del establecimiento». No enumera cuáles son los libros.

   ► LO QUE NO ESTÁ EN LA FUENTE NO SE AFIRMA. El artículo 65 no usa la
     palabra «archivo», no trae una lista de libros y no imprime un
     perfil de competencias. El artículo 71 deja el perfil, los
     requisitos y las funciones específicas de cada puesto para el
     Manual de Clasificación de Puestos y Salarios Docentes y
     Administrativos, que no está entre las fuentes de la plataforma.
     Todo eso va como fuente pendiente.

   ► EL ARTÍCULO 64 ES COMÚN A TRES. Sus ocho funciones específicas son
     para el personal en función docente, dirección docente y
     orientación pedagógica. No son las de gestión ni las de
     documentación, y no son solo de la dirección.

   ► TODOS los casos y situaciones son inventados para esta misión. El
     «Centro de Educación Básica Río de Letras» del laboratorio no
     existe. No hay ningún dato de una persona ni de un centro real.

   ► PARA EL QUE EDITE: `_dev/genera-campeonisimo.js` y
     `_dev/genera-materia.js` leen este archivo como texto y buscan
     los bancos por su declaración. Por eso en estos comentarios no se
     escribe una declaración de ejemplo.
   ============================================================ */

// ===================== TEXTOS DE LA MISIÓN =====================
const TEXTOS={
  titulo:'Funciones y competencias del director; documentación y archivo escolar',
  emoji:'🗄️',
  materia:'Directiva Docente',
  confeti:['#6d28d9','#a78bfa','#b45309','#f59e0b','#fde68a'],
  impresion:{acento:'#6d28d9',fondo:'#f3eeff'},
  rutaEtiqueta:'Secuencia',
  widgetIdentifica:{paso:'Situación',fin:'🎉 ¡Todas las situaciones resueltas!'},
  tareaIdentifica:['Copie cada situación en su cuaderno. Escriba al lado qué inciso del artículo 65 la resuelve, con sus palabras impresas y su página.','<strong>Ejemplo:</strong> Llega una donación de sillas al centro. → <span style="color:var(--jade);font-weight:700;">Inciso l): «Mantener actualizado el inventario y responder por los bienes del establecimiento» (Reglamento, art. 65, inciso l), pág. 8)</span>'],
  tareaClasifica:{instruccion:'Copie la siguiente tabla en su cuaderno y complétela con cada situación.',columnas:['Situación','¿Qué dice el inciso?','Artículo, inciso y página','¿A quién se lo da el texto?','¿Qué queda escrito?']},
  diploma:['Todavía falta: vuelva a la sección Aprende y repita el diagnóstico.','Va por buen camino. Repase los trece incisos con su letra.','Ya domina lo principal. Ahora vaya por las palabras exactas del impreso.','Muy bien. Repase lo que falló hasta que no falle nada.','¡Domina el artículo 65 con sus trece funciones! Siga con la próxima misión.']
};

// ===================== IDENTIDAD Y GUARDADO =====================
const SAVE_KEY='directiva_d09_funciones_archivo_v1';
const MXP=200;
// Quince secciones con estrella: las catorce de antes y «Afianza lo
// aprendido», que la gana al terminar sus actividades. `MXP` no sube:
// ya era un tope por debajo de lo que la misión reparte, y subirlo le
// bajaría la constancia a quien ya había llegado.
const TOTAL_SECTIONS=15;

// ===================== LOGROS =====================
const ACHIEVEMENTS={
  primer_quiz:{icon:'📝',label:'Primer quiz del artículo 65 superado'},
  flash_master:{icon:'🃏',label:'Todas las tarjetas del artículo 65 exploradas'},
  clasif_pro:{icon:'🗂️',label:'Distingue lo que el artículo dice de lo que no dice'},
  id_master:{icon:'🔍',label:'Buen ojo para la palabra exacta'},
  reto_hero:{icon:'🏆',label:'Reto de los artículos 64 y 65 superado'},
  nivel3:{icon:'📚',label:'¡Domina la gestión y el personal! Nivel 3'},
  nivel5:{icon:'🗄️',label:'¡Domina la documentación y el inventario! Nivel 6'},
  widgets_master:{icon:'🧩',label:'Inciso, verbo y artículo: dominado'}
};

// ===================== NIVELES =====================
const lvls=[{t:0,n:'Aspirante 🌱'},{t:25,n:'Conoce la fuente 📜'},{t:55,n:'Ordena la gestión 🏫'},{t:90,n:'Acompaña y coordina 🧭'},{t:130,n:'Lleva los libros 📚'},{t:165,n:'Responde por los bienes 📦'},{t:190,n:'Listo para dirigir 🏛️'}];

// ===================== TARJETAS =====================
// Cada tarjeta dice el artículo, el inciso y la página del PDF.
const fcData=[
  {w:'La fuente',a:'📜 <strong>Reglamento de Centros Educativos.</strong> Acuerdo Ejecutivo No. 1361-SE-2014, publicado en La Gaceta No. 33,533 del 17 de septiembre de 2014. Tiene 76 artículos. <em>Reglamento, encabezado, pág. 1; Reglamento, art. 76, pág. 9.</em>'},
  {w:'¿A quién le da las funciones el artículo 65?',a:'🪑 <strong>A «El personal en función de Dirección Docente».</strong> Esas son las palabras del impreso. No dice «el director». <em>Reglamento, art. 65, pág. 8.</em>'},
  {w:'¿Cuántas funciones trae el artículo 65?',a:'🔤 <strong>Trece,</strong> de la a) a la m). Se suman a las responsabilidades del Reglamento de Carrera Docente y de los reglamentos específicos de cada nivel. <em>Reglamento, art. 65, pág. 8.</em>'},
  {w:'Inciso a)',a:'🏫 <strong>«Desarrollar la gestión del centro educativo</strong> en aplicación a los reglamentos y manuales y la normativa que apruebe la Dirección Departamental de Educación». <em>Reglamento, art. 65, inciso a), pág. 8.</em>'},
  {w:'Inciso b)',a:'🗺️ <strong>«Elaborar el Plan Educativo de Centro</strong> con la participación de la Comunidad Educativa y darle seguimiento a su ejecución». Dice «Plan», no «Proyecto». <em>Reglamento, art. 65, inciso b), pág. 8.</em>'},
  {w:'Inciso c)',a:'🌱 <strong>«Orientar el trabajo del personal docente</strong> y estimular el constante perfeccionamiento de recurso humano bajo su responsabilidad». <em>Reglamento, art. 65, inciso c), pág. 8.</em>'},
  {w:'Inciso d)',a:'👥 <strong>«Distribuir el recurso humano en función docente</strong> de acuerdos a las necesidades técnico pedagógico del centro educativo a y centros educativos en redes». Así está impreso, con «acuerdos» y con una «a» que sobra. <em>Reglamento, art. 65, inciso d), pág. 8.</em>'},
  {w:'Inciso e)',a:'🕗 <strong>«Organizar las jornadas laborales</strong> del centro educativo y centros educativos en redes, asignando los docentes que habrán de atenderlas». <em>Reglamento, art. 65, inciso e), pág. 8.</em>'},
  {w:'Inciso f)',a:'🤝 <strong>«Mantener y fomentar las buenas relaciones</strong> entre los docentes, padres de familia, autoridades superiores y la comunidad en general». <em>Reglamento, art. 65, inciso f), pág. 8.</em>'},
  {w:'Inciso g)',a:'🧭 <strong>«Dar acompañamiento a la labor docente</strong> y conducirla hacia el cumplimiento de los objetivos establecidos en los planes y programas de estudio». <em>Reglamento, art. 65, inciso g), pág. 8.</em>'},
  {w:'Inciso h)',a:'🌍 <strong>«Procurar la proyección social</strong> de la institución hacia la comunidad». <em>Reglamento, art. 65, inciso h), pág. 8.</em>'},
  {w:'Inciso i)',a:'📝 <strong>«Coordinar el proceso de evaluación permanente</strong> de los educandos». <em>Reglamento, art. 65, inciso i), pág. 8.</em>'},
  {w:'Inciso j)',a:'💻 <strong>«Alimentar la información electrónica del centro</strong> de conformidad a lo dispuesto en el Sistema Nacional de Información Educativa». El inciso no escribe la sigla de ninguna plataforma. <em>Reglamento, art. 65, inciso j), pág. 8.</em>'},
  {w:'Inciso k)',a:'📚 <strong>«Llevar los libros de registro y demás documentación oficial del establecimiento</strong> y responsabilizarse por su uso». No enumera cuáles son los libros. <em>Reglamento, art. 65, inciso k), pág. 8.</em>'},
  {w:'Inciso l)',a:'📦 <strong>«Mantener actualizado el inventario</strong> y responder por los bienes del establecimiento». <em>Reglamento, art. 65, inciso l), pág. 8.</em>'},
  {w:'Inciso m)',a:'📊 <strong>«Participar en la evaluación del desempeño docente</strong> en aplicación al Reglamento de Evaluación Docente y el Manual de Evaluación del Desempeño Docente». <em>Reglamento, art. 65, inciso m), pág. 8.</em>'},
  {w:'Las funciones del artículo 64',a:'🇭🇳 <strong>Ocho funciones específicas, comunes a tres:</strong> el personal en función docente, dirección docente y orientación pedagógica. Son de sentido patrio. No son las de gestión ni las de documentación. <em>Reglamento, art. 64, pág. 8.</em>'},
  {w:'¿Dónde está el perfil de cada puesto?',a:'📎 <strong>No está en este reglamento.</strong> El artículo 71 lo deja, con los requisitos y las funciones específicas de cada puesto, para el Manual de Clasificación de Puestos y Salarios Docentes y Administrativos. Es una fuente pendiente. <em>Reglamento, art. 71, pág. 9.</em>'},
  {w:'¿Qué libros hay que llevar?',a:'❓ <strong>El artículo 65 no lo dice.</strong> Nombra «los libros de registro y demás documentación oficial», sin enumerarlos. La lista concreta es una fuente pendiente. <em>Reglamento, art. 65, inciso k), pág. 8.</em>'},
  {w:'¿Dice «archivo» el artículo 65?',a:'🗄️ <strong>No.</strong> La palabra «archivo» es del título de este tema. El artículo habla de libros de registro, documentación oficial, inventario, bienes e información electrónica. <em>Reglamento, art. 65, incisos j), k) y l), pág. 8.</em>'}
];

// ===================== QUIZ =====================
const qzData=[
  {q:'¿Con qué palabras empieza el artículo 65? (Reglamento, art. 65, pág. 8)',o:['a) El director del centro educativo','b) El personal en función de Dirección Docente','c) La autoridad inmediata superior','d) El Consejo de Maestros'],c:1},
  {q:'¿Qué palabra imprime el inciso b) antes de «Educativo de Centro»? (Reglamento, art. 65, inciso b), pág. 8)',o:['a) Proyecto','b) Programa','c) Plan','d) Presupuesto'],c:2},
  {q:'¿Qué inciso manda «Llevar los libros de registro y demás documentación oficial del establecimiento»? (Reglamento, art. 65, pág. 8)',o:['a) El inciso k)','b) El inciso j)','c) El inciso l)','d) El inciso m)'],c:0},
  {q:'Según el inciso l), ¿por qué hay que responder? (Reglamento, art. 65, inciso l), pág. 8)',o:['a) Por las notas de los educandos','b) Por la asistencia de los docentes','c) Por el aseo del centro','d) Por los bienes del establecimiento'],c:3},
  {q:'¿A lo dispuesto en qué se ajusta la información electrónica del centro? (Reglamento, art. 65, inciso j), pág. 8)',o:['a) En el reglamento interno del centro','b) En el Sistema Nacional de Información Educativa','c) En el plan de cada docente','d) En la costumbre de la comunidad'],c:1},
  {q:'¿Cuáles son los dos verbos del inciso f)? (Reglamento, art. 65, inciso f), pág. 8)',o:['a) Vigilar y corregir','b) Organizar y asignar','c) Mantener y fomentar','d) Orientar y estimular'],c:2},
  {q:'¿Para quiénes son las funciones específicas del artículo 64? (Reglamento, art. 64, pág. 8)',o:['a) Para el personal en función docente, dirección docente y orientación pedagógica','b) Solo para quien dirige el centro','c) Solo para los docentes de Ciencias Sociales','d) Para los padres de familia'],c:0},
  {q:'¿Dónde deja el reglamento el perfil y los requisitos de cada puesto? (Reglamento, art. 71, pág. 9)',o:['a) En el artículo 65','b) En el artículo 64','c) En el reglamento interno de cada centro','d) En el Manual de Clasificación de Puestos y Salarios Docentes y Administrativos'],c:3},
  {q:'En el inciso d), ¿cómo está impreso? (Reglamento, art. 65, inciso d), pág. 8)',o:['a) «de acuerdo a las necesidades»','b) «conforme a las necesidades»','c) «de acuerdos a las necesidades»','d) «según las necesidades»'],c:2}
];

// ===================== CLASIFICA =====================
const classGroups=[
  {label:['Lo dice el artículo 65','No lo dice'],headA:'📜 Lo dice el artículo 65',headB:'✗ El artículo 65 no dice eso',colA:'sip',colB:'nop',
   words:[{w:'Llevar los libros de registro y demás documentación oficial',t:'sip'},{w:'Llevar el libro de matrícula y el libro de actas, con esos nombres',t:'nop'},{w:'Alimentar la información electrónica del centro',t:'sip'},{w:'Subir las notas a una plataforma que el inciso nombra con su sigla',t:'nop'},{w:'Elaborar el Plan Educativo de Centro',t:'sip'},{w:'Elaborar el «Proyecto Educativo de Centro», con esa palabra',t:'nop'},{w:'Mantener actualizado el inventario',t:'sip'},{w:'Guardar cada documento durante cinco años',t:'nop'},{w:'Coordinar el proceso de evaluación permanente de los educandos',t:'sip'},{w:'Cumplir un perfil de competencias impreso en el artículo',t:'nop'}]},
  {label:['Artículo 64','Artículo 65'],headA:'🇭🇳 Artículo 64: comunes a los tres',headB:'🪑 Artículo 65: Dirección Docente',colA:'a64',colB:'a65',
   words:[{w:'Enseñar la letra, música y significación patriótica del Himno Nacional',t:'a64'},{w:'Organizar las jornadas laborales',t:'a65'},{w:'Organizar comités cívicos permanentes',t:'a64'},{w:'Responder por los bienes del establecimiento',t:'a65'},{w:'Fomentar el rescate del patrimonio cultural',t:'a64'},{w:'Procurar la proyección social de la institución',t:'a65'},{w:'Inculcar respeto, honra y amor a la patria y sus símbolos',t:'a64'},{w:'Participar en la evaluación del desempeño docente',t:'a65'},{w:'Desarrollar conocimiento de la historia nacional',t:'a64'},{w:'Distribuir el recurso humano en función docente',t:'a65'}]},
  {label:['Datos, papeles y bienes','Personas y enseñanza'],headA:'🗄️ Incisos j), k) y l)',headB:'👥 Los otros incisos',colA:'doc',colB:'per',
   words:[{w:'Alimentar la información electrónica del centro',t:'doc'},{w:'Orientar el trabajo del personal docente',t:'per'},{w:'Llevar los libros de registro',t:'doc'},{w:'Dar acompañamiento a la labor docente',t:'per'},{w:'Responsabilizarse por el uso de la documentación oficial',t:'doc'},{w:'Mantener y fomentar las buenas relaciones',t:'per'},{w:'Mantener actualizado el inventario',t:'doc'},{w:'Coordinar la evaluación permanente de los educandos',t:'per'},{w:'Responder por los bienes del establecimiento',t:'doc'},{w:'Estimular el constante perfeccionamiento',t:'per'}]},
  {label:['Está impreso','Fuente pendiente'],headA:'📜 Lo imprime este reglamento',headB:'⏳ Fuente pendiente: aquí no está',colA:'imp',colB:'pen',
   words:[{w:'Las trece funciones del personal en función de Dirección Docente',t:'imp'},{w:'La lista de los libros de registro, uno por uno',t:'pen'},{w:'Las ocho funciones específicas del artículo 64',t:'imp'},{w:'El perfil de cada puesto docente y administrativo',t:'pen'},{w:'Que la gestión se desarrolla en aplicación a los reglamentos y manuales',t:'imp'},{w:'El contenido del Manual de Evaluación del Desempeño Docente',t:'pen'},{w:'Que el inventario se mantiene actualizado',t:'imp'},{w:'El plazo para guardar cada documento',t:'pen'},{w:'Que la información electrónica sigue lo dispuesto en el Sistema Nacional de Información Educativa',t:'imp'},{w:'El temario oficial del concurso de 2027',t:'pen'}]}
];

// ===================== IDENTIFICA =====================
const idData=[
  {s:['El','personal','en','función','de','Dirección','Docente','tendrá','las','siguientes','funciones.'],c:5,busca:'la palabra que el impreso pone donde muchos dicen «director»'},
  {s:['Elaborar','el','Plan','Educativo','de','Centro','con','la','participación','de','la','Comunidad','Educativa.'],c:2,busca:'la palabra que el impreso pone donde uno esperaría «Proyecto»'},
  {s:['Llevar','los','libros','de','registro','y','demás','documentación','oficial.'],c:0,busca:'el verbo con que empieza el inciso k)'},
  {s:['Mantener','actualizado','el','inventario','y','responder','por','los','bienes.'],c:1,busca:'la palabra que dice cómo debe estar el inventario'},
  {s:['Alimentar','la','información','electrónica','del','centro.'],c:3,busca:'la palabra que dice de qué clase es la información'},
  {s:['Coordinar','el','proceso','de','evaluación','permanente','de','los','educandos.'],c:5,busca:'la palabra que dice que la evaluación no es de una sola vez'},
  {s:['Organizar','las','jornadas','laborales','asignando','los','docentes','que','habrán','de','atenderlas.'],c:4,busca:'la palabra que dice qué se hace con los docentes'},
  {s:['Procurar','la','proyección','social','de','la','institución','hacia','la','comunidad.'],c:6,busca:'la palabra con que el inciso h) nombra al centro'}
];

// ===================== COMPLETA =====================
const cmpData=[
  {s:'El artículo 65 da sus funciones al personal en función de ___.',opts:['Dirección Docente','Orientación Pedagógica','Supervisión Distrital'],c:0},
  {s:'El inciso b) manda elaborar el ___ Educativo de Centro.',opts:['Proyecto','Plan','Programa'],c:1},
  {s:'El inciso k) manda llevar los libros de registro y demás documentación ___ del establecimiento.',opts:['privada','antigua','oficial'],c:2},
  {s:'El inciso l) manda mantener ___ el inventario.',opts:['actualizado','guardado','firmado'],c:0},
  {s:'El inciso j) manda ___ la información electrónica del centro.',opts:['revisar','alimentar','imprimir'],c:1},
  {s:'El inciso i) manda coordinar el proceso de evaluación ___ de los educandos.',opts:['final','mensual','permanente'],c:2},
  {s:'El artículo 65 enumera ___ funciones, de la a) a la m).',opts:['ocho','trece','quince'],c:1},
  {s:'El artículo 71 deja el perfil de cada puesto para un ___.',opts:['acuerdo municipal','reglamento interno','Manual'],c:2}
];

// ===================== WIDGETS =====================
const ordenaData=[
  {label:'Los cinco primeros incisos, de la a) a la e), en el orden en que los imprime el artículo 65 (Reglamento, art. 65, incisos a) a e), pág. 8)',steps:['Desarrollar la gestión del centro educativo','Elaborar el Plan Educativo de Centro','Orientar el trabajo del personal docente','Distribuir el recurso humano en función docente','Organizar las jornadas laborales']},
  {label:'Los incisos de la f) a la i), en su orden (Reglamento, art. 65, incisos f) a i), pág. 8)',steps:['Mantener y fomentar las buenas relaciones','Dar acompañamiento a la labor docente','Procurar la proyección social de la institución','Coordinar el proceso de evaluación permanente de los educandos']},
  {label:'Los cuatro últimos incisos, de la j) a la m), en su orden (Reglamento, art. 65, incisos j) a m), pág. 8)',steps:['Alimentar la información electrónica del centro','Llevar los libros de registro y demás documentación oficial','Mantener actualizado el inventario','Participar en la evaluación del desempeño docente']}
];
// «¿Qué inciso lo resuelve?»
const describeData=[
  {desc:'Llega una donación de computadoras y hay que anotarla (Reglamento, art. 65, pág. 8).',ans:'Inciso l)',opts:['Inciso l)','Inciso k)','Inciso j)','Inciso a)']},
  {desc:'Hay que decidir qué docentes atienden la jornada de la tarde (Reglamento, art. 65, pág. 8).',ans:'Inciso e)',opts:['Inciso d)','Inciso e)','Inciso c)','Inciso i)']},
  {desc:'Se pide cargar los datos del centro en el sistema electrónico (Reglamento, art. 65, pág. 8).',ans:'Inciso j)',opts:['Inciso k)','Inciso m)','Inciso j)','Inciso h)']},
  {desc:'Alguien quiere llevarse a su casa un libro de registro del centro (Reglamento, art. 65, pág. 8).',ans:'Inciso k)',opts:['Inciso l)','Inciso j)','Inciso b)','Inciso k)']},
  {desc:'Dos docentes y un grupo de padres de familia están enfrentados (Reglamento, art. 65, pág. 8).',ans:'Inciso f)',opts:['Inciso f)','Inciso g)','Inciso h)','Inciso c)']},
  {desc:'Una docente nueva necesita que alguien acompañe su trabajo en el aula (Reglamento, art. 65, pág. 8).',ans:'Inciso g)',opts:['Inciso i)','Inciso g)','Inciso m)','Inciso e)']},
  {desc:'La comunidad invita al centro a una feria (Reglamento, art. 65, pág. 8).',ans:'Inciso h)',opts:['Inciso f)','Inciso b)','Inciso h)','Inciso a)']},
  {desc:'Toca planificar el centro con la Comunidad Educativa y revisar cómo va la ejecución (Reglamento, art. 65, pág. 8).',ans:'Inciso b)',opts:['Inciso a)','Inciso d)','Inciso i)','Inciso b)']}
];
// «¿Con qué verbo empieza?» (Reglamento, art. 65, pág. 8)
const emparejaData=[
  {term:'…la información electrónica del centro (Reglamento, art. 65, inciso j), pág. 8)',resp:'Alimentar',opts:['Alimentar','Llevar','Coordinar','Procurar']},
  {term:'…los libros de registro y demás documentación oficial del establecimiento (Reglamento, art. 65, inciso k), pág. 8)',resp:'Llevar',opts:['Elaborar','Llevar','Distribuir','Alimentar']},
  {term:'…la proyección social de la institución hacia la comunidad (Reglamento, art. 65, inciso h), pág. 8)',resp:'Procurar',opts:['Organizar','Coordinar','Procurar','Orientar']},
  {term:'…el recurso humano en función docente (Reglamento, art. 65, inciso d), pág. 8)',resp:'Distribuir',opts:['Orientar','Organizar','Participar','Distribuir']},
  {term:'…en la evaluación del desempeño docente (Reglamento, art. 65, inciso m), pág. 8)',resp:'Participar',opts:['Participar','Coordinar','Desarrollar','Procurar']},
  {term:'…el proceso de evaluación permanente de los educandos (Reglamento, art. 65, inciso i), pág. 8)',resp:'Coordinar',opts:['Elaborar','Coordinar','Llevar','Distribuir']}
];
// «¿Artículo 64, artículo 65 o no está?» (Reglamento, arts. 64 y 65, pág. 8)
const situacionData=[
  {term:'Mantener actualizado el inventario.',resp:'Artículo 65 (Dirección Docente)',opts:['Artículo 65 (Dirección Docente)','Artículo 64 (comunes a los tres)','No está en estos dos artículos']},
  {term:'Organizar comités cívicos permanentes con participación de los educandos y miembros de la comunidad.',resp:'Artículo 64 (comunes a los tres)',opts:['No está en estos dos artículos','Artículo 64 (comunes a los tres)','Artículo 65 (Dirección Docente)']},
  {term:'Llevar el libro de matrícula y el libro de actas, con esos nombres.',resp:'No está en estos dos artículos',opts:['Artículo 65 (Dirección Docente)','Artículo 64 (comunes a los tres)','No está en estos dos artículos']},
  {term:'Dar acompañamiento a la labor docente.',resp:'Artículo 65 (Dirección Docente)',opts:['Artículo 64 (comunes a los tres)','Artículo 65 (Dirección Docente)','No está en estos dos artículos']},
  {term:'Fomentar el rescate del patrimonio cultural como parte de la adecuación curricular.',resp:'Artículo 64 (comunes a los tres)',opts:['Artículo 64 (comunes a los tres)','No está en estos dos artículos','Artículo 65 (Dirección Docente)']},
  {term:'El perfil y los requisitos de cada puesto.',resp:'No está en estos dos artículos',opts:['No está en estos dos artículos','Artículo 65 (Dirección Docente)','Artículo 64 (comunes a los tres)']},
  {term:'Alimentar la información electrónica del centro.',resp:'Artículo 65 (Dirección Docente)',opts:['Artículo 64 (comunes a los tres)','No está en estos dos artículos','Artículo 65 (Dirección Docente)']}
];

// ===================== RETO =====================
const retoPairs=[
  {label:['Artículo 64','Artículo 65'],btnA:'🇭🇳 Artículo 64: comunes a los tres',btnB:'🪑 Artículo 65: Dirección Docente',colA:'a64',colB:'a65',
   words:[{w:'Enseñar el Himno Nacional',t:'a64'},{w:'Llevar los libros de registro',t:'a65'},{w:'Organizar comités cívicos permanentes',t:'a64'},{w:'Mantener actualizado el inventario',t:'a65'},{w:'Inculcar amor a la patria y sus símbolos',t:'a64'},{w:'Organizar las jornadas laborales',t:'a65'},{w:'Fomentar el rescate del patrimonio cultural',t:'a64'},{w:'Alimentar la información electrónica',t:'a65'},{w:'Defensa y conservación de la integridad territorial',t:'a64'},{w:'Elaborar el Plan Educativo de Centro',t:'a65'}]},
  {label:['Así está impreso','No es lo impreso'],btnA:'📜 Así está impreso',btnB:'✗ El impreso no dice eso',colA:'sii',colB:'noi',
   words:[{w:'«El personal en función de Dirección Docente»',t:'sii'},{w:'«El director del centro educativo»',t:'noi'},{w:'«Plan Educativo de Centro»',t:'sii'},{w:'«Proyecto Educativo de Centro», en el inciso b)',t:'noi'},{w:'«de acuerdos a las necesidades»',t:'sii'},{w:'«de acuerdo a las necesidades»',t:'noi'},{w:'«Sistema Nacional de Información Educativa»',t:'sii'},{w:'La sigla de una plataforma, en el inciso j)',t:'noi'},{w:'«los libros de registro y demás documentación oficial»',t:'sii'},{w:'«el libro de matrícula y el libro de actas»',t:'noi'}]},
  {label:['Datos, papeles y bienes','Personas y enseñanza'],btnA:'🗄️ Incisos j), k) y l)',btnB:'👥 Otro inciso',colA:'doc',colB:'per',
   words:[{w:'Información electrónica del centro',t:'doc'},{w:'Jornadas laborales',t:'per'},{w:'Libros de registro',t:'doc'},{w:'Buenas relaciones',t:'per'},{w:'Documentación oficial del establecimiento',t:'doc'},{w:'Labor docente',t:'per'},{w:'Inventario',t:'doc'},{w:'Proyección social',t:'per'},{w:'Bienes del establecimiento',t:'doc'},{w:'Evaluación del desempeño docente',t:'per'}]}
];

// ===================== TAREAS =====================
const identifyTaskDB=[
  {s:'Un colega propone manejar el centro «como siempre se ha hecho», sin mirar ningún reglamento.',type:'Inciso a): la gestión se desarrolla «en aplicación a los reglamentos y manuales y la normativa que apruebe la Dirección Departamental de Educación» (Reglamento, art. 65, inciso a), pág. 8)'},
  {s:'Se quiere escribir la planificación del centro en una tarde, sin llamar a nadie.',type:'Inciso b): se elabora «con la participación de la Comunidad Educativa» y hay que «darle seguimiento a su ejecución» (Reglamento, art. 65, inciso b), pág. 8)'},
  {s:'Una docente recién llegada pide orientación para su trabajo.',type:'Inciso c): «Orientar el trabajo del personal docente y estimular el constante perfeccionamiento» (Reglamento, art. 65, inciso c), pág. 8)'},
  {s:'Hay que decidir qué docente atiende cada sección.',type:'Inciso d): distribuir el recurso humano en función docente según las necesidades técnico pedagógicas; el impreso dice «de acuerdos» (Reglamento, art. 65, inciso d), pág. 8)'},
  {s:'El centro abre una jornada nueva y faltan docentes que la atiendan.',type:'Inciso e): «Organizar las jornadas laborales», «asignando los docentes que habrán de atenderlas» (Reglamento, art. 65, inciso e), pág. 8)'},
  {s:'Un grupo de padres de familia y un docente dejaron de hablarse.',type:'Inciso f): «Mantener y fomentar las buenas relaciones» entre los docentes, padres de familia, autoridades superiores y la comunidad en general (Reglamento, art. 65, inciso f), pág. 8)'},
  {s:'Cada docente evalúa por su cuenta y nadie coordina.',type:'Inciso i): «Coordinar el proceso de evaluación permanente de los educandos» (Reglamento, art. 65, inciso i), pág. 8)'},
  {s:'Los datos del centro no se han cargado en el sistema electrónico.',type:'Inciso j): «Alimentar la información electrónica del centro de conformidad a lo dispuesto en el Sistema Nacional de Información Educativa» (Reglamento, art. 65, inciso j), pág. 8)'},
  {s:'Un libro de registro del centro aparece en la casa de un docente.',type:'Inciso k): llevar los libros de registro y demás documentación oficial «y responsabilizarse por su uso» (Reglamento, art. 65, inciso k), pág. 8)'},
  {s:'El inventario tiene tres años sin tocarse.',type:'Inciso l): «Mantener actualizado el inventario y responder por los bienes del establecimiento» (Reglamento, art. 65, inciso l), pág. 8)'}
];
const classifyTaskDB=[
  {w:'Llega una donación de pupitres',gen:'Mantener actualizado el inventario y responder por los bienes del establecimiento',n:'Reglamento, art. 65, inciso l), pág. 8',g:'Al personal en función de Dirección Docente',t:'La anotación de los pupitres en el inventario'},
  {w:'Un libro de registro salió del centro sin control',gen:'Llevar los libros de registro y demás documentación oficial y responsabilizarse por su uso',n:'Reglamento, art. 65, inciso k), pág. 8',g:'Al personal en función de Dirección Docente',t:'Quién lo tuvo, cuándo volvió y cómo se usará en adelante'},
  {w:'Los datos del centro están atrasados en el sistema electrónico',gen:'Alimentar la información electrónica del centro de conformidad a lo dispuesto en el Sistema Nacional de Información Educativa',n:'Reglamento, art. 65, inciso j), pág. 8',g:'Al personal en función de Dirección Docente',t:'La fecha en que la información quedó al día'},
  {w:'Hay que repartir a los docentes entre las secciones',gen:'Distribuir el recurso humano en función docente según las necesidades técnico pedagógicas',n:'Reglamento, art. 65, inciso d), pág. 8',g:'Al personal en función de Dirección Docente',t:'La distribución y la necesidad que la explica'},
  {w:'Se abre una jornada nueva',gen:'Organizar las jornadas laborales, asignando los docentes que habrán de atenderlas',n:'Reglamento, art. 65, inciso e), pág. 8',g:'Al personal en función de Dirección Docente',t:'La jornada y los docentes asignados'},
  {w:'Hay que enseñar el Himno Nacional',gen:'Enseñar con toda dedicación la letra, música y significación patriótica del Himno Nacional',n:'Reglamento, art. 64, inciso d), pág. 8',g:'Al personal en función docente, dirección docente y orientación pedagógica',t:'La actividad en que se enseñó'},
  {w:'Alguien pide «el perfil del puesto según el Reglamento de Centros»',gen:'El perfil, los requisitos y las funciones específicas de cada puesto se establecerán en un Manual',n:'Reglamento, art. 71, pág. 9',g:'El artículo no lo da a nadie: lo deja para el Manual de Clasificación de Puestos y Salarios Docentes y Administrativos',t:'Que es una fuente pendiente'},
  {w:'Toca evaluar el desempeño de los docentes',gen:'Participar en la evaluación del desempeño docente',n:'Reglamento, art. 65, inciso m), pág. 8',g:'Al personal en función de Dirección Docente',t:'La participación, según el Reglamento de Evaluación Docente y el Manual que nombra el inciso'}
];
const completeTaskDB=[
  {s:'El Reglamento de Centros Educativos es el Acuerdo Ejecutivo No. ___.',opts:['1361-SE-2014','0760-SE-99','0158-SE-2025'],ans:'1361-SE-2014'},
  {s:'El artículo 65 da sus funciones a «El personal en función de ___».',opts:['Dirección Docente','Supervisión Docente','Dirección Distrital'],ans:'Dirección Docente'},
  {s:'El inciso a) habla de la normativa que apruebe la Dirección ___ de Educación.',opts:['Departamental','Municipal','Distrital'],ans:'Departamental'},
  {s:'El inciso b) dice «___ Educativo de Centro».',opts:['Plan','Proyecto','Programa'],ans:'Plan'},
  {s:'El inciso e) manda organizar las ___ laborales.',opts:['jornadas','comisiones','vacaciones'],ans:'jornadas'},
  {s:'El inciso g) manda dar ___ a la labor docente.',opts:['acompañamiento','calificación','permiso'],ans:'acompañamiento'},
  {s:'El inciso j) remite al Sistema Nacional de ___ Educativa.',opts:['Información','Evaluación','Supervisión'],ans:'Información'},
  {s:'El inciso k) manda llevar los ___ de registro.',opts:['libros','sellos','carnés'],ans:'libros'},
  {s:'El inciso l) manda responder por los ___ del establecimiento.',opts:['bienes','horarios','permisos'],ans:'bienes'},
  {s:'El artículo 64 enumera ___ funciones específicas.',opts:['ocho','trece','cinco'],ans:'ocho'}
];
const explainQuestions=[
  {q:'Escriba de memoria las trece funciones del artículo 65, cada una con su letra.',ans:'a) Desarrollar la gestión del centro educativo; b) elaborar el Plan Educativo de Centro y darle seguimiento; c) orientar el trabajo del personal docente y estimular su perfeccionamiento; d) distribuir el recurso humano en función docente; e) organizar las jornadas laborales; f) mantener y fomentar las buenas relaciones; g) dar acompañamiento a la labor docente; h) procurar la proyección social de la institución; i) coordinar el proceso de evaluación permanente de los educandos; j) alimentar la información electrónica del centro; k) llevar los libros de registro y demás documentación oficial; l) mantener actualizado el inventario y responder por los bienes; m) participar en la evaluación del desempeño docente (Reglamento, art. 65, pág. 8).'},
  {q:'¿A quién le da las funciones el artículo 65? Copie las palabras del impreso y diga por qué importa no cambiarlas.',ans:'A «El personal en función de Dirección Docente» (Reglamento, art. 65, pág. 8). Importa porque una pregunta al pie de la letra pide esas palabras, y porque el artículo no escribe «el director».'},
  {q:'Explique qué dice el artículo 65 sobre la documentación y qué no dice.',ans:'Dice que hay que llevar los libros de registro y demás documentación oficial del establecimiento y responsabilizarse por su uso (inciso k), mantener actualizado el inventario y responder por los bienes (inciso l) y alimentar la información electrónica del centro según el Sistema Nacional de Información Educativa (inciso j). No enumera los libros, no usa la palabra «archivo» y no da plazos (Reglamento, art. 65, incisos j), k) y l), pág. 8).'},
  {q:'Copie el inciso d) como está impreso y señale sus dos erratas.',ans:'«Distribuir el recurso humano en función docente de acuerdos a las necesidades técnico pedagógico del centro educativo a y centros educativos en redes». Dice «de acuerdos», con «s», y sobra la «a» que va antes de «y centros educativos en redes» (Reglamento, art. 65, inciso d), pág. 8).'},
  {q:'¿Qué diferencia hay entre las funciones del artículo 64 y las del artículo 65?',ans:'Las del artículo 64 son ocho funciones específicas de sentido patrio y son comunes al personal en función docente, dirección docente y orientación pedagógica. Las del artículo 65 son trece y son del personal en función de Dirección Docente: gestión, personal, relaciones, evaluación, información, documentación e inventario (Reglamento, arts. 64 y 65, pág. 8).'},
  {q:'¿Por qué esta misión no enseña un perfil de competencias de quien dirige?',ans:'Porque el reglamento no lo imprime. El artículo 71 dice que el perfil, los requisitos y las funciones específicas de cada puesto docente y administrativo se establecerán en el Manual de Clasificación de Puestos y Salarios Docentes y Administrativos, que no está entre las fuentes de la plataforma (Reglamento, art. 71, pág. 9).'},
  {q:'¿Qué palabra usa el inciso b) y por qué no se cambia?',ans:'Dice «Plan Educativo de Centro» (Reglamento, art. 65, inciso b), pág. 8). El artículo 61, en la misma página, escribe «Proyecto Educativo de Centro (PEC)» (Reglamento, art. 61, págs. 7 y 8). La misión copia cada palabra donde está y no dice si son lo mismo.'},
  {q:'Planee, en cinco renglones, cómo recibiría usted la documentación de un centro al llegar a dirigirlo.',ans:'Respuesta abierta. Se valora que revise los libros de registro y la documentación oficial y deje dicho quién los usa (Reglamento, art. 65, inciso k), pág. 8), que compare el inventario con los bienes que hay (inciso l), pág. 8) y que revise si la información electrónica está al día (inciso j), pág. 8), sin inventar una lista de libros que el artículo no trae.'}
];

// ===================== SOPA DE LETRAS =====================
// Las celdas de cada palabra están medidas: lo comprueba _dev/verifica-sopas.js.
// Van sin tilde, como en toda sopa: GESTION, INFORMACION, EVALUACION.
const sopaSets=[
  {size:10,grid:[
    ['G','O','I','S','R','A','T','N','U','D'],
    ['R','E','I','V','R','E','D','E','S','S'],
    ['S','N','S','N','T','H','L','I','O','A'],
    ['E','R','G','T','C','H','M','F','R','D'],
    ['N','C','H','U','I','I','U','T','B','A'],
    ['E','P','T','T','P','O','S','E','I','N'],
    ['I','V','H','P','G','R','N','O','L','R'],
    ['B','O','R','T','S','I','G','E','R','O'],
    ['B','G','N','A','L','P','A','U','E','J'],
    ['D','L','U','B','B','T','B','O','L','G']
  ],words:[
    {w:'REGISTRO',cells:[[7,8],[7,7],[7,6],[7,5],[7,4],[7,3],[7,2],[7,1]]},
    {w:'JORNADAS',cells:[[8,9],[7,9],[6,9],[5,9],[4,9],[3,9],[2,9],[1,9]]},
    {w:'GESTION',cells:[[0,0],[1,1],[2,2],[3,3],[4,4],[5,5],[6,6]]},
    {w:'LIBROS',cells:[[6,8],[5,8],[4,8],[3,8],[2,8],[1,8]]},
    {w:'BIENES',cells:[[7,0],[6,0],[5,0],[4,0],[3,0],[2,0]]},
    {w:'INCISO',cells:[[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]]},
    {w:'REDES',cells:[[1,4],[1,5],[1,6],[1,7],[1,8]]},
    {w:'PLAN',cells:[[8,5],[8,4],[8,3],[8,2]]}
  ]},
  {size:12,grid:[
    ['N','O','I','C','A','M','R','O','F','N','I','T'],
    ['E','V','S','E','N','O','I','C','N','U','F','O'],
    ['G','H','F','A','B','T','O','N','N','H','L','H'],
    ['S','H','I','N','V','E','N','T','A','R','I','O'],
    ['O','T','N','E','M','A','L','G','E','R','V','D'],
    ['D','P','L','R','M','G','T','A','T','S','L','O'],
    ['N','U','U','M','B','R','H','H','R','N','E','C'],
    ['A','E','A','F','S','A','L','C','A','J','M','E'],
    ['C','N','O','I','C','C','E','R','I','D','L','N'],
    ['U','E','V','A','L','U','A','C','I','O','N','T'],
    ['D','N','O','I','C','C','E','Y','O','R','P','E'],
    ['E','D','A','D','I','N','U','M','O','C','N','C']
  ],words:[
    {w:'INFORMACION',cells:[[0,10],[0,9],[0,8],[0,7],[0,6],[0,5],[0,4],[0,3],[0,2],[0,1],[0,0]]},
    {w:'INVENTARIO',cells:[[3,2],[3,3],[3,4],[3,5],[3,6],[3,7],[3,8],[3,9],[3,10],[3,11]]},
    {w:'EVALUACION',cells:[[9,1],[9,2],[9,3],[9,4],[9,5],[9,6],[9,7],[9,8],[9,9],[9,10]]},
    {w:'PROYECCION',cells:[[10,10],[10,9],[10,8],[10,7],[10,6],[10,5],[10,4],[10,3],[10,2],[10,1]]},
    {w:'REGLAMENTO',cells:[[4,9],[4,8],[4,7],[4,6],[4,5],[4,4],[4,3],[4,2],[4,1],[4,0]]},
    {w:'COMUNIDAD',cells:[[11,9],[11,8],[11,7],[11,6],[11,5],[11,4],[11,3],[11,2],[11,1]]},
    {w:'DIRECCION',cells:[[8,9],[8,8],[8,7],[8,6],[8,5],[8,4],[8,3],[8,2],[8,1]]},
    {w:'EDUCANDOS',cells:[[11,0],[10,0],[9,0],[8,0],[7,0],[6,0],[5,0],[4,0],[3,0]]},
    {w:'FUNCIONES',cells:[[1,10],[1,9],[1,8],[1,7],[1,6],[1,5],[1,4],[1,3],[1,2]]},
    {w:'DOCENTE',cells:[[4,11],[5,11],[6,11],[7,11],[8,11],[9,11],[10,11]]}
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
//    El artículo 65 es corto: por eso cada inciso se pregunta por un
//    lado distinto (su letra, su verbo o una palabra) y lo que se
//    pide en un completar no se escribe en ninguna otra pregunta, ni
//    como opción equivocada.
//  · Los pareados de «Inciso x)» no llevan la letra en ninguna otra
//    pregunta del mismo dato: por eso varias preguntas dicen «Según el
//    artículo 65» y no «Según el inciso…».
//  · `tema`, `norma` y `estudia` no los pinta el examen: los usa el
//    panel de «qué falta para el 100 %»
//    (js/d09-funciones-archivo-propio.js) para decir, de cada fallo,
//    de qué tema es, en qué artículo, inciso y página está y dónde se
//    estudia. Los temas son los cuatro de `temasDirectiva`.
const evalTFBank=[
  {q:'Las funciones del artículo 64 las cumple solamente quien dirige el centro.',a:false,k:'tf-64-comunes',tema:'quien',norma:'Reglamento, art. 64, pág. 8',estudia:'Guía (Aprende): Las funciones comunes del artículo 64'},
  {q:'El reglamento entró en vigencia a partir de la fecha de su publicación en el Diario Oficial «La Gaceta».',a:true,k:'tf-vigencia',tema:'quien',norma:'Reglamento, art. 76, pág. 9',estudia:'Guía (Aprende): La fuente: el Reglamento de Centros Educativos'},
  {q:'Según el inciso b), lo que allí se elabora se hace con la participación de la Comunidad Educativa.',a:true,k:'tf-participacion-comunidad',tema:'gest',norma:'Reglamento, art. 65, inciso b), pág. 8',estudia:'Guía (Aprende): Gestión y plan: incisos a) y b)'},
  {q:'En el inciso d), el impreso dice «de acuerdos», con una «s» al final.',a:true,k:'tf-de-acuerdos',tema:'gest',norma:'Reglamento, art. 65, inciso d), pág. 8',estudia:'Guía (Aprende): El personal y las jornadas: incisos c), d) y e)'},
  {q:'El inciso f) nombra cuatro grupos: los docentes, los padres de familia, las autoridades superiores y la comunidad en general.',a:true,k:'tf-relaciones-cuatro',tema:'acom',norma:'Reglamento, art. 65, inciso f), pág. 8',estudia:'Guía (Aprende): Relaciones y proyección: incisos f) y h)'},
  {q:'El inciso j) escribe la sigla de una plataforma.',a:false,k:'tf-no-sigla',tema:'arch',norma:'Reglamento, art. 65, inciso j), pág. 8',estudia:'Guía (Aprende): La información electrónica: inciso j)'},
  {q:'El inciso k) trae la lista, uno por uno, de lo que manda llevar.',a:false,k:'tf-no-lista',tema:'arch',norma:'Reglamento, art. 65, inciso k), pág. 8',estudia:'Guía (Aprende): Libros de registro y documentación oficial: inciso k)'},
  {q:'El artículo 65 usa la palabra «archivo».',a:false,k:'tf-no-archivo',tema:'arch',norma:'Reglamento, art. 65, pág. 8',estudia:'Guía (Aprende): Libros de registro y documentación oficial: inciso k)'},
  {q:'El inciso b) usa la sigla «PEC».',a:false,k:'tf-no-sigla-pec',tema:'gest',norma:'Reglamento, art. 65, inciso b), pág. 8',estudia:'Guía (Aprende): Gestión y plan: incisos a) y b)'},
  {q:'El artículo 65 está en la página 8 del PDF, en la columna derecha.',a:true,k:'tf-pagina-columna',tema:'quien',norma:'Reglamento, art. 65, pág. 8',estudia:'Guía (Aprende): A quién le da las funciones el artículo 65'}
];
const evalMCBank=[
  {q:'¿A quién da el artículo 65 sus funciones, con las palabras del impreso?',o:['a) Al director del centro educativo','b) Al personal en función de Dirección Docente','c) Al Consejo de Maestros','d) A la autoridad inmediata superior'],a:1,k:'mc-a-quien',tema:'quien',norma:'Reglamento, art. 65, pág. 8',estudia:'Guía (Aprende): A quién le da las funciones el artículo 65'},
  {q:'¿Cuántas funciones enumera el artículo 65?',o:['a) Ocho','b) Diez','c) Doce','d) Trece'],a:3,k:'mc-cuantas-65',tema:'quien',norma:'Reglamento, art. 65, pág. 8',estudia:'Guía (Aprende): Las trece funciones, de la a) a la m)'},
  {q:'Según el artículo 65, ¿quién aprueba la normativa con que se desarrolla la gestión del centro?',o:['a) La Dirección Departamental de Educación','b) La Dirección Municipal de Educación','c) La Dirección Distrital de Educación','d) El Consejo de Maestros'],a:0,k:'mc-quien-aprueba-normativa',tema:'gest',norma:'Reglamento, art. 65, inciso a), pág. 8',estudia:'Guía (Aprende): Gestión y plan: incisos a) y b)'},
  {q:'¿Qué palabra imprime el inciso b) justo antes de «Educativo de Centro»?',o:['a) Proyecto','b) Pacto','c) Plan','d) Presupuesto'],a:2,k:'mc-palabra-plan',tema:'gest',norma:'Reglamento, art. 65, inciso b), pág. 8',estudia:'Guía (Aprende): Gestión y plan: incisos a) y b)'},
  {q:'Según el artículo 65, al organizar las jornadas laborales, ¿qué se hace con los docentes?',o:['a) Se les evalúa uno por uno','b) Se asigna a los que habrán de atenderlas','c) Se les traslada a otro centro','d) Se les pide un informe diario'],a:1,k:'mc-jornadas-asignar',tema:'gest',norma:'Reglamento, art. 65, inciso e), pág. 8',estudia:'Guía (Aprende): El personal y las jornadas: incisos c), d) y e)'},
  {q:'Según el inciso g), ¿a qué se conduce la labor docente?',o:['a) Al cumplimiento de los objetivos establecidos en los planes y programas de estudio','b) A la aprobación de todos los educandos','c) Al ahorro de recursos del centro','d) A la asistencia a los actos públicos'],a:0,k:'mc-labor-objetivos',tema:'acom',norma:'Reglamento, art. 65, inciso g), pág. 8',estudia:'Guía (Aprende): Acompañamiento y evaluación: incisos g), i) y m)'},
  {q:'¿Con qué verbo empieza el inciso del artículo 65 que trata del desempeño docente?',o:['a) Dirigir','b) Aprobar','c) Calificar','d) Participar'],a:3,k:'mc-desempeno-verbo',tema:'acom',norma:'Reglamento, art. 65, inciso m), pág. 8',estudia:'Guía (Aprende): Acompañamiento y evaluación: incisos g), i) y m)'},
  {q:'Según el artículo 64, ¿de qué forma parte el rescate del patrimonio cultural?',o:['a) De las actividades de fin de año','b) De la clase de Educación Física','c) De la adecuación curricular','d) De las reuniones de padres de familia'],a:2,k:'mc-patrimonio-adecuacion',tema:'quien',norma:'Reglamento, art. 64, inciso f), pág. 8',estudia:'Guía (Aprende): Las funciones comunes del artículo 64'},
  {q:'¿Dónde dice el reglamento que se establecerán el perfil, los requisitos y las funciones específicas de cada puesto docente y administrativo?',o:['a) En el Manual de Clasificación de Puestos y Salarios Docentes y Administrativos','b) En el artículo 65 del mismo reglamento','c) En el reglamento interno de cada centro','d) En el Reglamento de los Educandos'],a:0,k:'mc-perfil-manual',tema:'quien',norma:'Reglamento, art. 71, pág. 9',estudia:'Guía (Aprende): Lo que el reglamento deja para otro documento'},
  {q:'¿Cómo llama el artículo 64 a las funciones que enumera?',o:['a) Funciones comunes','b) Funciones patrias','c) Funciones de gestión','d) Funciones específicas'],a:3,k:'mc-64-especificas',tema:'quien',norma:'Reglamento, art. 64, pág. 8',estudia:'Guía (Aprende): Las funciones comunes del artículo 64'}
];
const evalCPBank=[
  {q:'El Reglamento de Centros Educativos es el Acuerdo Ejecutivo No. ___.',a:'1361-SE-2014',acc:['1361-SE-2014','1361-se-2014','1361 SE 2014','1361 se 2014','1361'],k:'cp-acuerdo',tema:'quien',norma:'Reglamento, encabezado, pág. 1',estudia:'Guía (Aprende): La fuente: el Reglamento de Centros Educativos'},
  {q:'El artículo 65 dice que sus funciones se suman a lo establecido en otro reglamento y en los reglamentos específicos de cada ___.',a:'nivel',acc:['nivel','niveles'],k:'cp-cada-nivel',tema:'quien',norma:'Reglamento, art. 65, pág. 8',estudia:'Guía (Aprende): A quién le da las funciones el artículo 65'},
  {q:'El artículo 64 manda enseñar con toda dedicación la letra, música y significación patriótica del ___ Nacional.',a:'Himno',acc:['himno'],k:'cp-himno',tema:'quien',norma:'Reglamento, art. 64, inciso d), pág. 8',estudia:'Guía (Aprende): Las funciones comunes del artículo 64'},
  {q:'Según el inciso b), después de elaborar hay que darle ___ a su ejecución.',a:'seguimiento',acc:['seguimiento'],k:'cp-seguimiento',tema:'gest',norma:'Reglamento, art. 65, inciso b), pág. 8',estudia:'Guía (Aprende): Gestión y plan: incisos a) y b)'},
  {q:'El inciso c) manda estimular el constante ___ del recurso humano.',a:'perfeccionamiento',acc:['perfeccionamiento'],k:'cp-perfeccionamiento',tema:'gest',norma:'Reglamento, art. 65, inciso c), pág. 8',estudia:'Guía (Aprende): El personal y las jornadas: incisos c), d) y e)'},
  {q:'El inciso c) habla del recurso humano que está bajo su ___.',a:'responsabilidad',acc:['responsabilidad'],k:'cp-bajo-responsabilidad',tema:'gest',norma:'Reglamento, art. 65, inciso c), pág. 8',estudia:'Guía (Aprende): El personal y las jornadas: incisos c), d) y e)'},
  {q:'El inciso h) manda procurar la ___ social hacia la comunidad.',a:'proyección',acc:['proyeccion','proyección'],k:'cp-proyeccion',tema:'acom',norma:'Reglamento, art. 65, inciso h), pág. 8',estudia:'Guía (Aprende): Relaciones y proyección: incisos f) y h)'},
  {q:'El artículo 65 manda coordinar el proceso de evaluación ___ de los educandos.',a:'permanente',acc:['permanente'],k:'cp-permanente',tema:'acom',norma:'Reglamento, art. 65, inciso i), pág. 8',estudia:'Guía (Aprende): Acompañamiento y evaluación: incisos g), i) y m)'},
  {q:'El artículo 65 pide que la información electrónica del centro siga lo dispuesto en el ___ Nacional de Información Educativa.',a:'Sistema',acc:['sistema'],k:'cp-sistema',tema:'arch',norma:'Reglamento, art. 65, inciso j), pág. 8',estudia:'Guía (Aprende): La información electrónica: inciso j)'},
  {q:'El inciso k) termina mandando ___ por su uso.',a:'responsabilizarse',acc:['responsabilizarse','responsabilizarse por su uso'],k:'cp-responsabilizarse',tema:'arch',norma:'Reglamento, art. 65, inciso k), pág. 8',estudia:'Guía (Aprende): Libros de registro y documentación oficial: inciso k)'}
];
const evalPRBank=[
  {term:'Inciso a)',def:'Desarrollar la gestión del centro educativo',k:'pr-inciso-a',tema:'gest',norma:'Reglamento, art. 65, inciso a), pág. 8',estudia:'Guía (Aprende): Gestión y plan: incisos a) y b)'},
  {term:'Inciso c)',def:'Orientar el trabajo del personal docente',k:'pr-inciso-c',tema:'gest',norma:'Reglamento, art. 65, inciso c), pág. 8',estudia:'Guía (Aprende): El personal y las jornadas: incisos c), d) y e)'},
  {term:'Inciso f)',def:'Mantener y fomentar las buenas relaciones',k:'pr-inciso-f',tema:'acom',norma:'Reglamento, art. 65, inciso f), pág. 8',estudia:'Guía (Aprende): Relaciones y proyección: incisos f) y h)'},
  {term:'Inciso j)',def:'Alimentar la información electrónica del centro',k:'pr-inciso-j',tema:'arch',norma:'Reglamento, art. 65, inciso j), pág. 8',estudia:'Guía (Aprende): La información electrónica: inciso j)'},
  {term:'Inciso l)',def:'Mantener actualizado el inventario',k:'pr-inciso-l',tema:'arch',norma:'Reglamento, art. 65, inciso l), pág. 8',estudia:'Guía (Aprende): Inventario y bienes: inciso l)'},
  {term:'Inciso e)',def:'Organizar las jornadas laborales',k:'pr-inciso-e',tema:'gest',norma:'Reglamento, art. 65, inciso e), pág. 8',estudia:'Guía (Aprende): El personal y las jornadas: incisos c), d) y e)'},
  {term:'Respeto, honra y amor',def:'Sentimientos hacia la patria y sus símbolos',k:'pr-patria-simbolos',tema:'quien',norma:'Reglamento, art. 64, inciso a), pág. 8',estudia:'Guía (Aprende): Las funciones comunes del artículo 64'},
  {term:'El artículo 70',def:'Trata de los deberes, derechos y prohibiciones del personal en función docente',k:'pr-art-70',tema:'quien',norma:'Reglamento, art. 70, pág. 9',estudia:'Guía (Aprende): Lo que el reglamento deja para otro documento'},
  {term:'A. 181',def:'Pie impreso de la hoja donde está el artículo 65',k:'pr-pie-181',tema:'quien',norma:'Reglamento, art. 65, pág. 8',estudia:'Guía (Aprende): A quién le da las funciones el artículo 65'},
  {term:'El artículo 1',def:'Dice qué parte de la Ley Fundamental de Educación regula este reglamento',k:'pr-art-1',tema:'quien',norma:'Reglamento, art. 1, pág. 1',estudia:'Guía (Aprende): La fuente: el Reglamento de Centros Educativos'}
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
// `norma` dice de qué artículo, inciso y página sale.
const evalTFBankNuevo=[
  {q:'El reglamento regula también el funcionamiento de los centros educativos no gubernamentales.',a:false,k:'tf-art2-no-gubernamentales',fuente:'Guía (Aprende): La fuente: el Reglamento de Centros Educativos',tema:'quien',norma:'Reglamento, art. 2, pág. 1'},
  {q:'Según el artículo 65, la gestión del centro se desarrolla según el criterio personal de quien lo dirige.',a:false,k:'tf-gestion-reglamentos',fuente:'Guía (Aprende): Gestión y plan: incisos a) y b)',tema:'gest',norma:'Reglamento, art. 65, inciso a), pág. 8'},
  {q:'En el inciso d), el impreso dice «del centro educativo a y centros educativos en redes», con una «a» que sobra.',a:true,k:'tf-a-que-sobra',fuente:'Guía (Aprende): El personal y las jornadas: incisos c), d) y e)',tema:'gest',norma:'Reglamento, art. 65, inciso d), pág. 8'},
  {q:'El reglamento lleva dos firmas: la del Presidente y la de un Secretario de Estado.',a:true,k:'tf-dos-firmas',fuente:'Guía (Aprende): La fuente: el Reglamento de Centros Educativos',tema:'quien',norma:'Reglamento, firmas, pág. 9'},
  {q:'El inciso h) nombra al centro con la palabra «institución».',a:true,k:'tf-institucion',fuente:'Guía (Aprende): Relaciones y proyección: incisos f) y h)',tema:'acom',norma:'Reglamento, art. 65, inciso h), pág. 8'},
  {q:'Las «Disposiciones Generales» del reglamento empiezan en el artículo 66.',a:true,k:'tf-disposiciones-66',fuente:'Guía (Aprende): Tres artículos vecinos: 66, 72 y 75',tema:'quien',norma:'Reglamento, art. 66, págs. 8 y 9'},
  {q:'El inciso e) habla solo del centro educativo: no nombra a los centros educativos en redes.',a:false,k:'tf-e-redes',fuente:'Guía (Aprende): El personal y las jornadas: incisos c), d) y e)',tema:'gest',norma:'Reglamento, art. 65, inciso e), pág. 8'},
  {q:'El artículo 61, que termina en la misma página que el 65, escribe «Proyecto Educativo de Centro (PEC)».',a:true,k:'tf-art61-proyecto',fuente:'Guía (Aprende): Gestión y plan: incisos a) y b)',tema:'gest',norma:'Reglamento, art. 61, págs. 7 y 8'},
  {q:'El artículo 65 dice quién revisa los papeles del centro y cada cuánto.',a:false,k:'tf-no-revision',fuente:'Guía (Aprende): Libros de registro y documentación oficial: inciso k)',tema:'arch',norma:'Reglamento, art. 65, pág. 8'},
  {q:'El artículo 65 fija por cuántos años se guardan los papeles del centro.',a:false,k:'tf-no-plazo',fuente:'Guía (Aprende): Libros de registro y documentación oficial: inciso k)',tema:'arch',norma:'Reglamento, art. 65, pág. 8'}
];
const evalMCBankNuevo=[
  {q:'¿En qué fecha se publicó el reglamento en La Gaceta?',o:['a) El 22 de febrero de 2012','b) El 1 de febrero de 2014','c) El 17 de septiembre de 2014','d) El 27 de febrero de 2025'],a:2,k:'mc-fecha-gaceta',fuente:'Guía (Aprende): La fuente: el Reglamento de Centros Educativos',tema:'quien',norma:'Reglamento, encabezado, pág. 1'},
  {q:'¿Cuántos artículos tiene el Reglamento de Centros Educativos?',o:['a) 65','b) 76','c) 101','d) 229'],a:1,k:'mc-cuantos-articulos',fuente:'Guía (Aprende): La fuente: el Reglamento de Centros Educativos',tema:'quien',norma:'Reglamento, art. 76, pág. 9'},
  {q:'¿Cuántas funciones trae la lista del artículo 64?',o:['a) Ocho','b) Cinco','c) Diez','d) Trece'],a:0,k:'mc-cuantas-64',fuente:'Guía (Aprende): Las funciones comunes del artículo 64',tema:'quien',norma:'Reglamento, art. 64, pág. 8'},
  {q:'¿Dónde están contemplados los deberes, derechos y prohibiciones del personal en función docente de los centros educativos?',o:['a) En el Código de Trabajo','b) En el reglamento interno de cada centro','c) En la Ley de Municipalidades','d) En el Reglamento de Carrera Docente y en el Estatuto del Docente Hondureño'],a:3,k:'mc-deberes-donde',fuente:'Guía (Aprende): Lo que el reglamento deja para otro documento',tema:'quien',norma:'Reglamento, art. 70, pág. 9'},
  {q:'Según el artículo 65, ¿de acuerdo con qué se distribuye el recurso humano en función docente?',o:['a) Con la antigüedad de cada docente','b) Con las necesidades «técnico pedagógico» del centro','c) Con la preferencia de cada docente','d) Con el orden alfabético de los apellidos'],a:1,k:'mc-necesidades',fuente:'Guía (Aprende): El personal y las jornadas: incisos c), d) y e)',tema:'gest',norma:'Reglamento, art. 65, inciso d), pág. 8'},
  {q:'Según el artículo 72, ¿qué debe organizarse en cada centro educativo, además de la Asociación de Padres de Familia?',o:['a) El Consejo Escolar de Desarrollo','b) La Junta de Selección','c) El Comité de Disciplina','d) La Sociedad de Exalumnos'],a:0,k:'mc-consejo-escolar',fuente:'Guía (Aprende): Tres artículos vecinos: 66, 72 y 75',tema:'quien',norma:'Reglamento, art. 72, pág. 9'},
  {q:'¿Qué nombra primero el inciso k)?',o:['a) Los libros de texto','b) Los libros contables','c) Los libros de registro','d) Los libros de la biblioteca'],a:2,k:'mc-libros-registro',fuente:'Guía (Aprende): Libros de registro y documentación oficial: inciso k)',tema:'arch',norma:'Reglamento, art. 65, inciso k), pág. 8'},
  {q:'¿Qué tres incisos del artículo 65 se ocupan de los datos, los papeles y las pertenencias del centro?',o:['a) Los incisos a), b) y c)','b) Los incisos f), g) y h)','c) Los incisos d), e) y f)','d) Los incisos j), k) y l)'],a:3,k:'mc-tres-incisos',fuente:'Guía (Aprende): Libros de registro y documentación oficial: inciso k)',tema:'arch',norma:'Reglamento, art. 65, incisos j), k) y l), pág. 8'},
  {q:'¿Bajo el nombre de qué Secretaría aparece el acuerdo en La Gaceta?',o:['a) Secretaría de Finanzas','b) Secretaría de Educación','c) Secretaría de Gobernación','d) Secretaría de Seguridad'],a:1,k:'mc-secretaria',fuente:'Guía (Aprende): La fuente: el Reglamento de Centros Educativos',tema:'quien',norma:'Reglamento, encabezado, pág. 1'},
  {q:'¿Con qué palabra nombran al centro los incisos k) y l)?',o:['a) plantel','b) local','c) instituto','d) establecimiento'],a:3,k:'mc-establecimiento',fuente:'Guía (Aprende): Inventario y bienes: inciso l)',tema:'arch',norma:'Reglamento, art. 65, incisos k) y l), pág. 8'}
];
const evalCPBankNuevo=[
  {q:'El reglamento se publicó en La Gaceta No. ___.',a:'33,533',acc:['33,533','33533','33.533','33 533'],k:'cp-gaceta-numero',fuente:'Guía (Aprende): La fuente: el Reglamento de Centros Educativos',tema:'quien',norma:'Reglamento, encabezado, pág. 1'},
  {q:'El artículo 64 habla de sentimientos positivos para la defensa y conservación de la integridad ___.',a:'territorial',acc:['territorial'],k:'cp-territorial',fuente:'Guía (Aprende): Las funciones comunes del artículo 64',tema:'quien',norma:'Reglamento, art. 64, inciso b), pág. 8'},
  {q:'El artículo 64 manda organizar comités ___ con participación de la comunidad.',a:'cívicos',acc:['civicos','cívicos'],k:'cp-comites-civicos',fuente:'Guía (Aprende): Las funciones comunes del artículo 64',tema:'quien',norma:'Reglamento, art. 64, inciso h), pág. 8'},
  {q:'El acuerdo se dio en la ciudad de ___, a los veintiún días del mes de agosto de 2013.',a:'Choluteca',acc:['choluteca'],k:'cp-choluteca',fuente:'Guía (Aprende): La fuente: el Reglamento de Centros Educativos',tema:'quien',norma:'Reglamento, firmas, pág. 9'},
  {q:'El inciso g) manda dar ___ a la labor docente.',a:'acompañamiento',acc:['acompañamiento','acompanamiento'],k:'cp-acompanamiento',fuente:'Guía (Aprende): Acompañamiento y evaluación: incisos g), i) y m)',tema:'acom',norma:'Reglamento, art. 65, inciso g), pág. 8'},
  {q:'Además de ciertos libros, el inciso k) manda llevar la demás ___ oficial.',a:'documentación',acc:['documentacion','documentación'],k:'cp-documentacion',fuente:'Guía (Aprende): Libros de registro y documentación oficial: inciso k)',tema:'arch',norma:'Reglamento, art. 65, inciso k), pág. 8'},
  {q:'Según el inciso l), además de lo que manda mantener al día, hay que responder por los ___.',a:'bienes',acc:['bienes','los bienes'],k:'cp-bienes',fuente:'Guía (Aprende): Inventario y bienes: inciso l)',tema:'arch',norma:'Reglamento, art. 65, inciso l), pág. 8'},
  {q:'El artículo 64 pide que se conozca la integración de los ___ del Estado.',a:'poderes',acc:['poderes','poder'],k:'cp-poderes',fuente:'Guía (Aprende): Las funciones comunes del artículo 64',tema:'quien',norma:'Reglamento, art. 64, inciso g), pág. 8'},
  {q:'El artículo 71 también deja para otro documento el régimen ___.',a:'salarial',acc:['salarial'],k:'cp-regimen-salarial',fuente:'Guía (Aprende): Lo que el reglamento deja para otro documento',tema:'quien',norma:'Reglamento, art. 71, pág. 9'},
  {q:'El artículo 1 nombra tres: pre básico, básico y ___.',a:'medio',acc:['medio','media'],k:'cp-art1-medio',fuente:'Guía (Aprende): La fuente: el Reglamento de Centros Educativos',tema:'quien',norma:'Reglamento, art. 1, pág. 1'}
];
const evalPRBankNuevo=[
  {term:'Inciso d)',def:'Distribuir el recurso humano en función docente',k:'pr-inciso-d',fuente:'Guía (Aprende): El personal y las jornadas: incisos c), d) y e)',tema:'gest',norma:'Reglamento, art. 65, inciso d), pág. 8'},
  {term:'Inciso i)',def:'Coordinar el proceso de evaluación de los educandos',k:'pr-inciso-i',fuente:'Guía (Aprende): Acompañamiento y evaluación: incisos g), i) y m)',tema:'acom',norma:'Reglamento, art. 65, inciso i), pág. 8'},
  {term:'Inciso m)',def:'Trata de la evaluación del desempeño docente',k:'pr-inciso-m',fuente:'Guía (Aprende): Acompañamiento y evaluación: incisos g), i) y m)',tema:'acom',norma:'Reglamento, art. 65, inciso m), pág. 8'},
  {term:'El artículo 66',def:'Habla de administrar lo curricular',k:'pr-art-66',fuente:'Guía (Aprende): Tres artículos vecinos: 66, 72 y 75',tema:'quien',norma:'Reglamento, art. 66, págs. 8 y 9'},
  {term:'El artículo 75',def:'Manda organizar el Gobierno Escolar',k:'pr-art-75',fuente:'Guía (Aprende): Tres artículos vecinos: 66, 72 y 75',tema:'quien',norma:'Reglamento, art. 75, pág. 9'},
  {term:'Condiciones económicas, sociales, históricas, culturales y ambientales',def:'Su estudio identifica a los educandos con el resto del país',k:'pr-condiciones',fuente:'Guía (Aprende): Las funciones comunes del artículo 64',tema:'quien',norma:'Reglamento, art. 64, inciso e), pág. 8'},
  {term:'El artículo 3',def:'Dice de qué es base el Centro Educativo',k:'pr-art-3',fuente:'Guía (Aprende): La fuente: el Reglamento de Centros Educativos',tema:'quien',norma:'Reglamento, art. 3, pág. 1'},
  {term:'A. 182',def:'Pie impreso de la última hoja, donde están las firmas',k:'pr-pie-182',fuente:'Guía (Aprende): La fuente: el Reglamento de Centros Educativos',tema:'quien',norma:'Reglamento, firmas, pág. 9'},
  {term:'La Constitución de la República',def:'Educandos y comunidad local deben conocer los principios que la orientan',k:'pr-constitucion',fuente:'Guía (Aprende): Las funciones comunes del artículo 64',tema:'quien',norma:'Reglamento, art. 64, inciso g), pág. 8'},
  {term:'La historia nacional',def:'Su conocimiento se desarrolla junto con el de las relaciones con los países fronterizos',k:'pr-historia',fuente:'Guía (Aprende): Las funciones comunes del artículo 64',tema:'quien',norma:'Reglamento, art. 64, inciso c), pág. 8'}
];

// ===================== PRUEBA DE PENSAMIENTO CRÍTICO =====================
// Los casos son centros donde se descuidaron las tres funciones de
// datos, papeles y bienes: los incisos j), k) y l). Todas las
// situaciones son inventadas. La pauta del caso es la misma para los
// tres casos del banco: por eso tienen la misma forma (información
// electrónica sin alimentar, libros de registro sin dueño e inventario
// viejo).
// Para que ninguna pregunta le sople a otra, cada banco trabaja
// incisos distintos: el caso, j), k) y l); los errores, cuántas son,
// el inciso b), el m) y el artículo 64; las causas y los efectos, los
// demás incisos y los artículos vecinos.
// En las pautas, lo que va en MAYÚSCULAS es lo que el examinado debe
// escribir: la sonda de pistas lo lee así. Por eso ningún artículo va
// en mayúsculas.
const critTextos={
  caso:'Caso de análisis: un centro que descuidó sus datos, sus papeles y sus bienes',
  decision:'Toma de decisiones: ¿qué hace usted?',
  decisionPregunta:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno, qué inciso del artículo 65 lo respalda y qué haría primero.',
  decisionPreguntaHoja:'¿Qué camino escoge usted? Diga qué gana y qué arriesga con cada uno y qué inciso del artículo 65 lo respalda.',
  comparacionPregunta:'1. ¿Qué dice el texto de cada caso? 2. ¿En qué se parecen? 3. ¿En qué detalle está la diferencia?'
};
const critCaseBank=[
  {k:'ca-libros-de-mano-en-mano',txt:'En un centro inventado, quien dirige deja que los libros de registro anden de mano en mano: uno está en casa de un docente y de otro nadie sabe dónde quedó. El inventario no se toca desde hace varios años y una computadora que llegó en donación no aparece en él. La información electrónica del centro la llena cada quien como entiende.'},
  {k:'ca-inventario-viejo',txt:'En un centro inventado llegan pupitres y nadie los anota. Cuando se pide el inventario, quien dirige entrega una hoja de hace varios años. La documentación oficial está repartida en cajas sin orden, los libros de registro los usa cualquiera sin avisar y la información electrónica del centro lleva meses sin alimentarse.'},
  {k:'ca-informacion-vacia',txt:'En un centro inventado, la información electrónica del centro está vacía porque quien dirige dice que «eso es trabajo de otro». Los libros de registro los lleva una persona que no forma parte del centro, y varios bienes del establecimiento se prestaron sin dejar nada escrito en el inventario.'}
];
const critCaseQuestions=[
  '1. ¿Qué funciones del artículo 65 se dejaron de cumplir?',
  '2. ¿Qué dice cada inciso? Cite el artículo, el inciso y la página.',
  '3. ¿A quién perjudica y por qué?',
  '4. ¿Qué haría usted si dirigiera ese centro? Proponga tres acciones, en orden.',
];
const critCaseGuides=[
  'Se dejaron de cumplir tres: alimentar la información electrónica del centro; llevar los libros de registro y la demás documentación oficial, respondiendo por su uso; y mantener actualizado el inventario, respondiendo por los bienes.',
  'Inciso j): «Alimentar la información electrónica del centro de conformidad a lo dispuesto en el Sistema Nacional de Información Educativa». Inciso k): «Llevar los libros de registro y demás documentación oficial del establecimiento y responsabilizarse por su uso». Inciso l): «Mantener actualizado el inventario y responder por los bienes del establecimiento». Los tres están en el artículo 65 (Reglamento, art. 65, incisos j), k) y l), pág. 8) y los tres le hablan al personal en función de Dirección Docente.',
  'Respuesta razonada: por ejemplo, a los educandos y a sus familias, cuyos datos están en esos libros y en esa información; al centro, que no puede dar cuenta de lo que tiene; y a quien dirige, porque el artículo 65 le manda responsabilizarse por el uso de los libros y responder por los bienes (Reglamento, art. 65, incisos k) y l), pág. 8).',
  'Respuesta abierta: por ejemplo, reunir los libros de registro y la documentación oficial y dejar claro quién los usa; poner al día el inventario con lo que hay en el centro; y alimentar la información electrónica como lo dispone el Sistema Nacional de Información Educativa. El artículo 65 no dice cómo se hace cada cosa ni trae la lista de los libros: eso se busca en otra fuente.',
];
const critErrorBank=[
  {k:'er-cuantas-y-ultima',txt:'"El artículo 65 enumera diez funciones. Y la última manda repartir la merienda".',g1:'enumera TRECE, de la a) a la m) (Reglamento, art. 65, pág. 8).',g2:'la última, la m), manda participar en la evaluación del DESEMPEÑO docente (Reglamento, art. 65, inciso m), pág. 8).'},
  {k:'er-plan-solo-y-guardado',txt:'"El inciso b) manda elaborar el plan sin consultar a nadie. Y una vez elaborado, ya no hay que hacer nada más con él".',g1:'se elabora con la PARTICIPACIÓN de la Comunidad Educativa (Reglamento, art. 65, inciso b), pág. 8).',g2:'hay que darle SEGUIMIENTO a su ejecución (Reglamento, art. 65, inciso b), pág. 8).'},
  {k:'er-64-de-quien-y-cuantas',txt:'"Las funciones del artículo 64 son solo de quien da clases y de quien dirige. Y son doce".',g1:'son también del personal en ORIENTACIÓN pedagógica (Reglamento, art. 64, pág. 8).',g2:'son OCHO funciones específicas, de la a) a la h) (Reglamento, art. 64, pág. 8).'}
];
const critDecisionBank=[
  'Un docente de su centro le pide llevarse a casa, durante las vacaciones, uno de los libros de registro para adelantar trabajo. Puede prestárselo sin más porque es de confianza, puede negarse sin dar razones, o puede decidir pensando en que usted es quien se responsabiliza por el uso de esos libros y dejar escrito quién lo tiene y hasta cuándo.',
  'Dos docentes de su centro dejaron de hablarse y varios padres de familia ya tomaron partido. Puede no meterse porque «es un asunto personal», puede darle la razón a uno de los dos, o puede reunirlos y trabajar para recuperar el trato entre todos.',
  'El centro recibe en donación varias computadoras y no hay tiempo para nada. Puede entregarlas a las aulas y anotarlas «cuando se pueda», puede guardarlas bajo llave sin usarlas, o puede anotarlas primero en el inventario y entregarlas dejando escrito quién cuida cada una.',
];
const critDecisionGuide='No hay una sola respuesta correcta. Se valora que quien responde diga qué gana y qué arriesga con cada camino y que cite el inciso que lo respalda (por ejemplo: «Llevar los libros de registro y demás documentación oficial del establecimiento y responsabilizarse por su uso», Reglamento, art. 65, inciso k), pág. 8; «Mantener y fomentar las buenas relaciones entre los docentes, padres de familia, autoridades superiores y la comunidad en general», Reglamento, art. 65, inciso f), pág. 8; y «Mantener actualizado el inventario y responder por los bienes del establecimiento», Reglamento, art. 65, inciso l), pág. 8). El artículo 65 no dice si un libro puede salir del centro ni cómo se anota una donación: dice quién responde.';
const critCompareBank=[
  {k:'co-64-y-65',a:'«Una hoja de estudio dice: enseñar el himno y organizar comités cívicos es función de quienes dan clases, de quienes dirigen y de quienes orientan».',b:'«Otra hoja de estudio dice: llevar los libros de registro es función de quien dirige».',ga:'es correcta: son funciones del artículo 64, que es común a las tres funciones (Reglamento, art. 64, incisos d) y h), pág. 8).',gb:'es correcta: es el inciso k) del artículo 65, que solo le habla a una de las tres (Reglamento, art. 65, inciso k), pág. 8).',gr:'Se parecen en que las dos son funciones que el reglamento enumera en la misma página. La diferencia está en a quién se las da: el artículo 64, a tres funciones a la vez; el artículo 65, solo al personal en función de Dirección Docente.'},
  {k:'co-plan-y-proyecto',a:'«Una hoja de estudio copia el inciso b) con la palabra que trae el impreso».',b:'«Otra hoja copia el final del artículo 61 con la palabra que trae el impreso, que es otra».',ga:'el inciso b) dice «Plan Educativo de Centro» (Reglamento, art. 65, inciso b), pág. 8).',gb:'el artículo 61 dice «Proyecto Educativo de Centro (PEC)» (Reglamento, art. 61, págs. 7 y 8).',gr:'Se parecen en que las dos nombran un documento del centro y en que las dos copian el impreso sin cambiarlo. La diferencia está en una palabra: «Plan» en el artículo 65 y «Proyecto» en el artículo 61. El reglamento no dice si son lo mismo, y esta misión tampoco lo afirma.'},
  {k:'co-k-y-l',a:'«En un centro, los libros de registro están al día, pero nadie sabe cuántos pupitres hay».',b:'«En otro centro, cada pupitre está anotado, pero los libros de registro están incompletos».',ga:'se cumple el inciso k), el de los libros y la documentación oficial, y falta el inciso l), el del inventario y los bienes (Reglamento, art. 65, incisos k) y l), pág. 8).',gb:'se cumple el inciso l) y falta el inciso k) (Reglamento, art. 65, incisos k) y l), pág. 8).',gr:'Se parecen en que en los dos centros se cumple una función y se descuida otra. La diferencia está en cuál: son dos incisos distintos y los dos obligan. Llevar los papeles no reemplaza al inventario, ni al revés.'}
];
const critCauseBank=[
  {k:'cau-docente-nueva',cause:'Llega al centro una docente que nunca ha dado clases.',guide:'Toca orientar su trabajo y estimular su perfeccionamiento.'},
  {k:'cau-jornada-nueva',cause:'El centro abre una jornada más por la tarde.',guide:'Hay que organizarla y asignar a quienes habrán de atenderla.'},
  {k:'cau-normativa-nueva',cause:'La Dirección Departamental de Educación aprueba una normativa nueva.',guide:'La gestión del centro se desarrolla aplicándola.'},
  {k:'cau-barrio-invita',cause:'El barrio pide que el centro se sume a sus actividades.',guide:'Se procura la proyección social de la institución hacia la comunidad.'},
  {k:'cau-cada-quien-califica',cause:'Cada docente califica a sus alumnos por su lado y en fechas distintas.',guide:'Hace falta coordinar el proceso de evaluación permanente de los educandos.'},
  {k:'cau-requisitos-puesto',cause:'Alguien pregunta qué requisitos pide un puesto administrativo del centro.',guide:'Este reglamento no los imprime: los deja para otro documento.'}
];
const critEffectBank=[
  {k:'ef-labor-encaminada',effect:'En las aulas se trabaja hacia el cumplimiento de los objetivos establecidos.',guide:'La labor docente recibió acompañamiento.'},
  {k:'ef-buen-trato',effect:'Docentes, padres de familia y autoridades superiores se tratan con respeto.',guide:'Se mantuvieron y fomentaron las buenas relaciones.'},
  {k:'ef-cada-aula',effect:'Cada aula tiene al docente que más le sirve al centro.',guide:'El recurso humano se distribuyó según las necesidades técnico pedagógicas.'},
  {k:'ef-gobierno-escolar',effect:'En el centro hay un Gobierno Escolar por cada ciclo que atiende.',guide:'El reglamento manda organizarlo así.'},
  {k:'ef-asociacion-y-consejo',effect:'El centro tiene Asociación de Padres de Familia y Consejo Escolar de Desarrollo.',guide:'El reglamento manda que se organicen en cada centro educativo.'},
  {k:'ef-no-gubernamental',effect:'A un centro no gubernamental no se le aplica este reglamento.',guide:'Su funcionamiento lo regula su respectivo reglamento.'},
  {k:'ef-vigencia',effect:'El reglamento empezó a regir el 17 de septiembre de 2014.',guide:'Ese día se publicó en el Diario Oficial.'}
];

// ===================== TEMAS =====================
// Los cuatro temas de la misión. Con ellos reparte sus preguntas el
// diagnóstico y dice el panel de «qué falta» de qué tema es cada fallo.
// `seccion` es la tarjeta de la guía de estudio donde empieza el tema;
// `normas` dice los artículos y las páginas que abarca.
const temasDirectiva=[
  {id:'quien',nombre:'El reglamento, a quién le habla y lo que deja para otros documentos',emoji:'📜',seccion:'Guía (Aprende): La fuente: el Reglamento de Centros Educativos',normas:'Reglamento, encabezado y arts. 1, 2, 64, 65, 66, 70, 71, 72, 75 y 76, págs. 1, 8 y 9'},
  {id:'gest',nombre:'Gestión, plan y personal: incisos a) a e)',emoji:'🏫',seccion:'Guía (Aprende): Gestión y plan: incisos a) y b)',normas:'Reglamento, art. 65, incisos a) a e), pág. 8; Reglamento, art. 61, págs. 7 y 8'},
  {id:'acom',nombre:'Relaciones, acompañamiento y evaluación: incisos f) a i) y m)',emoji:'🧭',seccion:'Guía (Aprende): Relaciones y proyección: incisos f) y h)',normas:'Reglamento, art. 65, incisos f) a i) y m), pág. 8'},
  {id:'arch',nombre:'Información, documentación e inventario: incisos j), k) y l)',emoji:'🗄️',seccion:'Guía (Aprende): La información electrónica: inciso j)',normas:'Reglamento, art. 65, incisos j), k) y l), pág. 8'}
];

// ===================== DIAGNÓSTICO DE ENTRADA =====================
// Cuarenta preguntas mixtas, diez por tema: verdadero o falso (`vf`),
// selección (`sel`) y completar (`comp`). No son las del examen: aquí
// se pregunta el dato de frente, para saber qué se trae antes de
// estudiar. Cada una dice su `tema` y su `norma` (artículo, inciso y
// página); con eso el diagnóstico le dice a quien estudia qué le falta
// y dónde está.
const diagnosticoBanco=[
  // ── Tema 1 · El reglamento, a quién le habla y lo que deja para otros documentos ──
  {k:'dg-a-01',tema:'quien',tipo:'sel',q:'¿Qué reglamento trae las funciones que estudia esta misión?',o:['El Reglamento de Centros Educativos','El Reglamento de Carrera Docente','El Reglamento de los Educandos','El Reglamento de Participación de la Comunidad Educativa'],a:0,norma:'Reglamento, encabezado, pág. 1'},
  {k:'dg-a-02',tema:'quien',tipo:'sel',q:'¿Con qué palabras empieza el artículo 65?',o:['«La autoridad inmediata superior»','«El Consejo de Maestros»','«El personal en función de Dirección Docente»','«El titular del centro educativo»'],a:2,norma:'Reglamento, art. 65, pág. 8'},
  {k:'dg-a-03',tema:'quien',tipo:'sel',q:'¿A quiénes da el artículo 64 sus funciones?',o:['Solo al personal en función docente','Solo a la Dirección Docente','A los padres de familia','Al personal en función docente, dirección docente y orientación pedagógica'],a:3,norma:'Reglamento, art. 64, pág. 8'},
  {k:'dg-a-04',tema:'quien',tipo:'sel',q:'¿Qué deja el artículo 71 para el Manual de Clasificación de Puestos y Salarios Docentes y Administrativos?',o:['El calendario escolar','El perfil, los requisitos y las funciones específicas de cada puesto','El horario de clases','La lista de útiles'],a:1,norma:'Reglamento, art. 71, pág. 9'},
  {k:'dg-a-05',tema:'quien',tipo:'vf',q:'El artículo 65 no imprime un perfil de competencias: lo que trae son funciones, en incisos.',a:true,norma:'Reglamento, art. 65, pág. 8'},
  {k:'dg-a-06',tema:'quien',tipo:'vf',q:'El Reglamento de Centros Educativos tiene 76 artículos.',a:true,norma:'Reglamento, art. 76, pág. 9'},
  {k:'dg-a-07',tema:'quien',tipo:'vf',q:'Las funciones del artículo 64 son solo para la Dirección Docente.',a:false,norma:'Reglamento, art. 64, pág. 8'},
  {k:'dg-a-08',tema:'quien',tipo:'comp',q:'El artículo 65 está en la página ___ del PDF.',a:'8',acc:['8','ocho'],norma:'Reglamento, art. 65, pág. 8'},
  {k:'dg-a-09',tema:'quien',tipo:'comp',q:'El artículo 64 enumera ___ funciones específicas.',a:'ocho',acc:['ocho','8'],norma:'Reglamento, art. 64, pág. 8'},
  {k:'dg-a-10',tema:'quien',tipo:'comp',q:'El reglamento se publicó en La Gaceta el 17 de ___ de 2014.',a:'septiembre',acc:['septiembre','setiembre'],norma:'Reglamento, encabezado, pág. 1'},
  // ── Tema 2 · Gestión, plan y personal: incisos a) a e) ──
  {k:'dg-b-01',tema:'gest',tipo:'sel',q:'¿Con qué verbo empieza el inciso a)?',o:['Elaborar','Desarrollar','Orientar','Distribuir'],a:1,norma:'Reglamento, art. 65, inciso a), pág. 8'},
  {k:'dg-b-02',tema:'gest',tipo:'sel',q:'¿Qué manda elaborar el inciso b)?',o:['El Plan Educativo de Centro','El presupuesto anual','El calendario de exámenes','El horario de clases'],a:0,norma:'Reglamento, art. 65, inciso b), pág. 8'},
  {k:'dg-b-03',tema:'gest',tipo:'sel',q:'¿Qué manda distribuir el inciso d)?',o:['Los libros de texto','La merienda escolar','Las aulas','El recurso humano en función docente'],a:3,norma:'Reglamento, art. 65, inciso d), pág. 8'},
  {k:'dg-b-04',tema:'gest',tipo:'sel',q:'¿Qué manda organizar el inciso e)?',o:['Los comités cívicos','El Gobierno Escolar','Las jornadas laborales','La Asociación de Padres de Familia'],a:2,norma:'Reglamento, art. 65, inciso e), pág. 8'},
  {k:'dg-b-05',tema:'gest',tipo:'vf',q:'El inciso b) dice «Plan Educativo de Centro»: no dice «Proyecto».',a:true,norma:'Reglamento, art. 65, inciso b), pág. 8'},
  {k:'dg-b-06',tema:'gest',tipo:'vf',q:'El inciso a) habla de aplicar reglamentos y manuales.',a:true,norma:'Reglamento, art. 65, inciso a), pág. 8'},
  {k:'dg-b-07',tema:'gest',tipo:'vf',q:'El inciso c) manda sancionar al personal docente.',a:false,norma:'Reglamento, art. 65, inciso c), pág. 8'},
  {k:'dg-b-08',tema:'gest',tipo:'comp',q:'El inciso b) manda elaborar con la participación de la Comunidad ___.',a:'Educativa',acc:['educativa'],norma:'Reglamento, art. 65, inciso b), pág. 8'},
  {k:'dg-b-09',tema:'gest',tipo:'comp',q:'El inciso c) manda ___ el trabajo del personal docente.',a:'orientar',acc:['orientar'],norma:'Reglamento, art. 65, inciso c), pág. 8'},
  {k:'dg-b-10',tema:'gest',tipo:'comp',q:'Los incisos d) y e) nombran al centro educativo y a los centros educativos en ___.',a:'redes',acc:['redes','red'],norma:'Reglamento, art. 65, incisos d) y e), pág. 8'},
  // ── Tema 3 · Relaciones, acompañamiento y evaluación: incisos f) a i) y m) ──
  {k:'dg-c-01',tema:'acom',tipo:'sel',q:'¿Qué manda mantener y fomentar el inciso f)?',o:['Las buenas relaciones','El inventario','La disciplina','Las jornadas laborales'],a:0,norma:'Reglamento, art. 65, inciso f), pág. 8'},
  {k:'dg-c-02',tema:'acom',tipo:'sel',q:'¿Qué manda dar el inciso g) a la labor docente?',o:['Supervisión','Calificación','Sanción','Acompañamiento'],a:3,norma:'Reglamento, art. 65, inciso g), pág. 8'},
  {k:'dg-c-03',tema:'acom',tipo:'sel',q:'¿De quiénes es la evaluación permanente que manda coordinar el inciso i)?',o:['De los docentes','De los educandos','De los padres de familia','De las autoridades superiores'],a:1,norma:'Reglamento, art. 65, inciso i), pág. 8'},
  {k:'dg-c-04',tema:'acom',tipo:'sel',q:'¿En qué evaluación manda participar el inciso m)?',o:['En la de los educandos','En la del centro','En la del desempeño docente','En la de los libros de texto'],a:2,norma:'Reglamento, art. 65, inciso m), pág. 8'},
  {k:'dg-c-05',tema:'acom',tipo:'vf',q:'El inciso h) manda procurar la proyección social de la institución hacia la comunidad.',a:true,norma:'Reglamento, art. 65, inciso h), pág. 8'},
  {k:'dg-c-06',tema:'acom',tipo:'vf',q:'El inciso f) nombra solo a los docentes.',a:false,norma:'Reglamento, art. 65, inciso f), pág. 8'},
  {k:'dg-c-07',tema:'acom',tipo:'vf',q:'El inciso i) manda coordinar la evaluación de los educandos una vez al año.',a:false,norma:'Reglamento, art. 65, inciso i), pág. 8'},
  {k:'dg-c-08',tema:'acom',tipo:'comp',q:'El inciso h) manda procurar la proyección ___ de la institución.',a:'social',acc:['social'],norma:'Reglamento, art. 65, inciso h), pág. 8'},
  {k:'dg-c-09',tema:'acom',tipo:'comp',q:'El inciso g) manda conducir la labor docente hacia el cumplimiento de los ___ establecidos en los planes y programas de estudio.',a:'objetivos',acc:['objetivos','objetivo'],norma:'Reglamento, art. 65, inciso g), pág. 8'},
  {k:'dg-c-10',tema:'acom',tipo:'comp',q:'El inciso m) cita el Reglamento de Evaluación Docente y el ___ de Evaluación del Desempeño Docente.',a:'Manual',acc:['manual'],norma:'Reglamento, art. 65, inciso m), pág. 8'},
  // ── Tema 4 · Información, documentación e inventario: incisos j), k) y l) ──
  {k:'dg-d-01',tema:'arch',tipo:'sel',q:'¿Qué manda alimentar el inciso j)?',o:['La biblioteca del centro','La merienda escolar','La información electrónica del centro','El huerto escolar'],a:2,norma:'Reglamento, art. 65, inciso j), pág. 8'},
  {k:'dg-d-02',tema:'arch',tipo:'sel',q:'¿Qué manda llevar el inciso k)?',o:['Los libros de registro y demás documentación oficial del establecimiento','Las cuentas de la tienda escolar','El control de los uniformes','La correspondencia de los padres de familia'],a:0,norma:'Reglamento, art. 65, inciso k), pág. 8'},
  {k:'dg-d-03',tema:'arch',tipo:'sel',q:'¿Qué manda mantener actualizado el inciso l)?',o:['El mural del centro','El inventario','El horario de clases','El directorio telefónico'],a:1,norma:'Reglamento, art. 65, inciso l), pág. 8'},
  {k:'dg-d-04',tema:'arch',tipo:'sel',q:'¿Cuál de estas palabras no aparece en el artículo 65?',o:['«registro»','«inventario»','«documentación»','«archivo»'],a:3,norma:'Reglamento, art. 65, pág. 8'},
  {k:'dg-d-05',tema:'arch',tipo:'vf',q:'El inciso k) enumera uno por uno los libros de registro.',a:false,norma:'Reglamento, art. 65, inciso k), pág. 8'},
  {k:'dg-d-06',tema:'arch',tipo:'vf',q:'El inciso j) da el nombre de una plataforma con su sigla.',a:false,norma:'Reglamento, art. 65, inciso j), pág. 8'},
  {k:'dg-d-07',tema:'arch',tipo:'vf',q:'El inciso l) manda responder por los bienes del establecimiento.',a:true,norma:'Reglamento, art. 65, inciso l), pág. 8'},
  {k:'dg-d-08',tema:'arch',tipo:'comp',q:'El inciso j) dice «Sistema Nacional de ___ Educativa».',a:'Información',acc:['informacion','información'],norma:'Reglamento, art. 65, inciso j), pág. 8'},
  {k:'dg-d-09',tema:'arch',tipo:'comp',q:'El inciso k) manda llevar los libros de ___.',a:'registro',acc:['registro','registros'],norma:'Reglamento, art. 65, inciso k), pág. 8'},
  {k:'dg-d-10',tema:'arch',tipo:'comp',q:'El inciso l) manda mantener actualizado el ___.',a:'inventario',acc:['inventario'],norma:'Reglamento, art. 65, inciso l), pág. 8'}
];

// ===================== LABORATORIO DEL DIRECTOR =====================
// Casos de director: «¿qué hace usted si…?». Cada uno se resuelve con
// un inciso del artículo 65, con el artículo 64 o con el 71, y `norma`
// dice el artículo, el inciso y la página. Ninguna opción correcta
// afirma más de lo que el impreso dice: cuando el artículo no resuelve
// algo (si un libro puede salir del centro, cuáles son los libros), la
// opción correcta lo dice así. Una sola opción lleva `ok:true`. El
// «Centro de Educación Básica Río de Letras» no existe: es inventado,
// y la misión lo dice.
const laboratorioDirector={
  titulo:'Aplique el artículo 65 en su centro',
  intro:'Usted dirige el Centro de Educación Básica Río de Letras, un centro inventado. El artículo 65 del Reglamento de Centros Educativos no escribe «el director»: le habla a «El personal en función de Dirección Docente». Aquí usted aplica sus trece incisos a situaciones del centro, sin cambiarles las palabras. Lea cada caso, decida qué haría usted y compare su decisión con el inciso que lo resuelve.',
  casos:[
    {k:'lab-quien',tema:'quien',titulo:'Art. 65 · ¿A quién le habla el artículo?',
     situacion:'En el círculo de estudio para el concurso, una compañera prepara una hoja que empieza así: «Artículo 65. El director tendrá las siguientes funciones». Le pide a usted que la revise.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'La dejo así: es lo mismo.',ok:false,porque:'El impreso no dice «el director»: dice «El personal en función de Dirección Docente». En un concurso, la cita se copia como está.'},
       {t:'Corrijo la cita: el artículo dice «El personal en función de Dirección Docente, tendrá además de las responsabilidades establecidas en el Reglamento de Carrera Docente y los reglamentos específicos de cada nivel las siguientes funciones».',ok:true,porque:'Son las palabras del artículo 65, en la página 8 del PDF, columna derecha.'},
       {t:'Le digo que el artículo le habla al Consejo de Maestros.',ok:false,porque:'El artículo 65 no nombra al Consejo de Maestros: nombra al personal en función de Dirección Docente.'}
     ],norma:'Reglamento, art. 65, pág. 8'},
    {k:'lab-comunes',tema:'quien',titulo:'Art. 64 · Las funciones comunes',
     situacion:'Una docente nueva le dice que enseñar el Himno Nacional y organizar comités cívicos «son cosas de la dirección» y que a ella no le tocan.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le muestro el artículo 64: esas funciones son del personal en función docente, dirección docente y orientación pedagógica. Nos tocan a los tres.',ok:true,porque:'El artículo 64 da sus ocho funciones específicas al personal en función docente, dirección docente, y orientación pedagógica. Entre ellas: «Enseñar con toda dedicación la letra, música y significación patriótica del Himno Nacional» (inciso d) y «Organizar comités cívicos permanentes con participación de los educandos y miembros de la comunidad» (inciso h).'},
       {t:'Le doy la razón: están en el artículo 65.',ok:false,porque:'No están en el artículo 65. Están en el artículo 64, que es común a las tres funciones.'},
       {t:'Le digo que solo le tocan a ella, porque es quien da clases.',ok:false,porque:'El artículo 64 nombra a las tres funciones, no solo a la docente.'}
     ],norma:'Reglamento, art. 64, pág. 8'},
    {k:'lab-perfil',tema:'quien',titulo:'Art. 71 · El perfil del puesto',
     situacion:'Un compañero que también concursa le pide «la lista de competencias del director que trae el Reglamento de Centros Educativos».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le dicto de memoria una lista de competencias.',ok:false,porque:'El reglamento no imprime ninguna lista de competencias. Lo que no está en la fuente no se afirma.'},
       {t:'Le digo que están en el artículo 65.',ok:false,porque:'El artículo 65 no trae un perfil de competencias ni escribe «el director»: trae trece funciones para el personal en función de Dirección Docente.'},
       {t:'Le explico que este reglamento no la trae: el artículo 71 deja el perfil, los requisitos y las funciones específicas de cada puesto para el Manual de Clasificación de Puestos y Salarios Docentes y Administrativos.',ok:true,porque:'Es el artículo 71, en la página 9. Ese Manual no está entre las fuentes de esta misión: queda como fuente pendiente.'}
     ],norma:'Reglamento, art. 71, pág. 9'},
    {k:'lab-normativa',tema:'gest',titulo:'Art. 65, inciso a) · La gestión y la normativa',
     situacion:'Un grupo de padres de familia le propone que el centro se maneje «con reglas propias», sin mirar lo que apruebe la Dirección Departamental de Educación.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Acepto: cada centro pone sus reglas como quiera.',ok:false,porque:'El inciso a) dice que la gestión se desarrolla en aplicación a los reglamentos y manuales y la normativa que apruebe la Dirección Departamental de Educación.'},
       {t:'Les explico que la gestión del centro se desarrolla en aplicación a los reglamentos y manuales y a la normativa que apruebe la Dirección Departamental de Educación.',ok:true,porque:'Es el inciso a) del artículo 65: «Desarrollar la gestión del centro educativo en aplicación a los reglamentos y manuales y la normativa que apruebe la Dirección Departamental de Educación».'},
       {t:'Les digo que eso lo decide la Asociación de Padres de Familia.',ok:false,porque:'El inciso a) no nombra a la Asociación de Padres de Familia: nombra la normativa que apruebe la Dirección Departamental de Educación.'}
     ],norma:'Reglamento, art. 65, inciso a), pág. 8'},
    {k:'lab-plan',tema:'gest',titulo:'Art. 65, inciso b) · Elaborar y dar seguimiento',
     situacion:'Para ahorrar tiempo, alguien le sugiere que usted redacte a solas el plan del centro durante las vacaciones y lo guarde hasta el año siguiente.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo elaboro con la participación de la Comunidad Educativa y le doy seguimiento a su ejecución.',ok:true,porque:'Es el inciso b) del artículo 65: «Elaborar el Plan Educativo de Centro con la participación de la Comunidad Educativa y darle seguimiento a su ejecución». El impreso dice «Plan».'},
       {t:'Lo redacto a solas: es más rápido.',ok:false,porque:'El inciso b) pide la participación de la Comunidad Educativa.'},
       {t:'Lo elaboro con todos y lo guardo: con tenerlo basta.',ok:false,porque:'El inciso b) no termina en elaborar: manda darle seguimiento a su ejecución.'}
     ],norma:'Reglamento, art. 65, inciso b), pág. 8'},
    {k:'lab-perfeccionamiento',tema:'gest',titulo:'Art. 65, inciso c) · Orientar y estimular',
     situacion:'Una docente recién llegada al centro tiene dificultades para planificar sus clases. Otro docente le sugiere a usted que «la deje sola, que aprenda con el tiempo».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'La dejo sola.',ok:false,porque:'El inciso c) manda orientar el trabajo del personal docente.'},
       {t:'Le llamo la atención delante de sus compañeros.',ok:false,porque:'El artículo 65 no manda eso. El inciso c) habla de orientar y de estimular el perfeccionamiento.'},
       {t:'Oriento su trabajo y estimulo que siga perfeccionándose.',ok:true,porque:'Es el inciso c): «Orientar el trabajo del personal docente y estimular el constante perfeccionamiento de recurso humano bajo su responsabilidad».'}
     ],norma:'Reglamento, art. 65, inciso c), pág. 8'},
    {k:'lab-distribuir',tema:'gest',titulo:'Art. 65, inciso d) · Distribuir al personal',
     situacion:'Al empezar el año hay que decidir qué docente atiende cada aula. Dos docentes le piden la misma «porque siempre la han tenido».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Se la doy a quien la pidió primero.',ok:false,porque:'El inciso d) no habla del orden de las solicitudes: habla de las necesidades del centro.'},
       {t:'Distribuyo al personal de acuerdo con las necesidades técnico pedagógicas del centro.',ok:true,porque:'Es el inciso d). Así está impreso: «Distribuir el recurso humano en función docente de acuerdos a las necesidades técnico pedagógico del centro educativo a y centros educativos en redes».'},
       {t:'Lo decido por sorteo.',ok:false,porque:'El inciso d) da el criterio: las necesidades del centro.'}
     ],norma:'Reglamento, art. 65, inciso d), pág. 8'},
    {k:'lab-jornadas',tema:'gest',titulo:'Art. 65, inciso e) · Las jornadas',
     situacion:'El centro atiende dos jornadas. Falta una semana para empezar las clases y nadie ha dicho qué docentes atenderán la de la tarde.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Organizo las jornadas laborales y asigno a los docentes que habrán de atenderlas.',ok:true,porque:'Es el inciso e): «Organizar las jornadas laborales del centro educativo y centros educativos en redes, asignando los docentes que habrán de atenderlas».'},
       {t:'Espero a que los docentes se pongan de acuerdo entre ellos.',ok:false,porque:'El inciso e) pone esa función en la Dirección Docente: organizar las jornadas y asignar a los docentes.'},
       {t:'Cierro la jornada de la tarde.',ok:false,porque:'El artículo 65 no dice eso. El inciso e) manda organizar las jornadas, no suprimirlas.'}
     ],norma:'Reglamento, art. 65, inciso e), pág. 8'},
    {k:'lab-relaciones',tema:'acom',titulo:'Art. 65, inciso f) · Las buenas relaciones',
     situacion:'Dos docentes dejaron de hablarse después de una reunión, y varios padres de familia ya tomaron partido.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'No me meto: es un asunto personal.',ok:false,porque:'El inciso f) manda mantener y fomentar las buenas relaciones.'},
       {t:'Me ocupo de mantener y fomentar las buenas relaciones entre los docentes, los padres de familia, las autoridades superiores y la comunidad en general.',ok:true,porque:'Es el inciso f) del artículo 65, que nombra a esos cuatro grupos.'},
       {t:'Les pido a los padres de familia que escojan a quién apoyar.',ok:false,porque:'Eso las rompe más. El inciso f) habla de fomentarlas, también con los padres de familia.'}
     ],norma:'Reglamento, art. 65, inciso f), pág. 8'},
    {k:'lab-acompanamiento',tema:'acom',titulo:'Art. 65, inciso g) · Acompañar la labor docente',
     situacion:'Lleva usted tres meses sin entrar a un aula. Un docente le dice que así está bien, que «cada quien sabe lo suyo».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Sigo igual.',ok:false,porque:'El inciso g) manda dar acompañamiento a la labor docente.'},
       {t:'Entro a las aulas solo para buscar errores.',ok:false,porque:'El inciso g) no habla de buscar errores: habla de acompañar y de conducir la labor hacia los objetivos de los planes y programas de estudio.'},
       {t:'Doy acompañamiento a la labor docente y la conduzco hacia el cumplimiento de los objetivos establecidos en los planes y programas de estudio.',ok:true,porque:'Es el inciso g), con esas palabras.'}
     ],norma:'Reglamento, art. 65, inciso g), pág. 8'},
    {k:'lab-proyeccion',tema:'acom',titulo:'Art. 65, inciso h) · La proyección social',
     situacion:'La comunidad invita al centro a una jornada de limpieza del barrio. Un docente opina que «el centro no tiene por qué salir de sus paredes».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Procuro que la institución se proyecte hacia la comunidad y organizo la participación del centro.',ok:true,porque:'Es el inciso h): «Procurar la proyección social de la institución hacia la comunidad».'},
       {t:'Rechazo la invitación: no es asunto del centro.',ok:false,porque:'El inciso h) pone la proyección social hacia la comunidad entre las funciones de la Dirección Docente.'},
       {t:'Digo que eso les toca solo a los padres de familia.',ok:false,porque:'El inciso h) no dice eso: la función es del personal en función de Dirección Docente.'}
     ],norma:'Reglamento, art. 65, inciso h), pág. 8'},
    {k:'lab-evaluacion-educandos',tema:'acom',titulo:'Art. 65, inciso i) · La evaluación de los educandos',
     situacion:'Cada docente del centro evalúa a su manera y en fechas distintas, y nadie pone de acuerdo el proceso.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Lo dejo así: la evaluación es asunto de cada docente.',ok:false,porque:'El inciso i) manda coordinar el proceso.'},
       {t:'Coordino el proceso de evaluación permanente de los educandos.',ok:true,porque:'Es el inciso i), con esas palabras.'},
       {t:'Mando hacer una sola evaluación al final del año.',ok:false,porque:'El inciso i) dice «permanente».'}
     ],norma:'Reglamento, art. 65, inciso i), pág. 8'},
    {k:'lab-desempeno',tema:'acom',titulo:'Art. 65, inciso m) · El desempeño docente',
     situacion:'Se acerca la evaluación del desempeño docente. Un compañero le dice que usted puede calificar a cada docente «como le parezca».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Califico como me parezca.',ok:false,porque:'El inciso m) dice que se participa en aplicación al Reglamento de Evaluación Docente y el Manual de Evaluación del Desempeño Docente.'},
       {t:'No participo: no me corresponde.',ok:false,porque:'El inciso m) pone esa participación entre las funciones de la Dirección Docente.'},
       {t:'Participo en la evaluación del desempeño docente en aplicación al Reglamento de Evaluación Docente y el Manual de Evaluación del Desempeño Docente.',ok:true,porque:'Es el inciso m), el último del artículo 65. Esos dos documentos no están entre las fuentes de esta misión: aquí solo se dice que el inciso los nombra.'}
     ],norma:'Reglamento, art. 65, inciso m), pág. 8'},
    {k:'lab-informacion',tema:'arch',titulo:'Art. 65, inciso j) · La información electrónica',
     situacion:'Un docente le dice que la información electrónica del centro «se llena como cada quien entienda». Otro la llama con la sigla de una plataforma y asegura que así la nombra el artículo 65.',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Alimento la información electrónica del centro de conformidad a lo dispuesto en el Sistema Nacional de Información Educativa, y aclaro que el inciso no escribe ninguna sigla.',ok:true,porque:'Es el inciso j): «Alimentar la información electrónica del centro de conformidad a lo dispuesto en el Sistema Nacional de Información Educativa». El artículo 65 nombra ese Sistema y nada más.'},
       {t:'La lleno como me parezca.',ok:false,porque:'El inciso j) dice «de conformidad a lo dispuesto en el Sistema Nacional de Información Educativa».'},
       {t:'Dejo que nadie la alimente hasta que llegue una orden.',ok:false,porque:'Alimentarla es una función que el inciso j) da a la Dirección Docente.'}
     ],norma:'Reglamento, art. 65, inciso j), pág. 8'},
    {k:'lab-libros',tema:'arch',titulo:'Art. 65, inciso k) · Los libros de registro',
     situacion:'Un docente le pide llevarse a su casa, por unas semanas, uno de los libros de registro del centro «para adelantar trabajo».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Se lo presto sin más: es de confianza.',ok:false,porque:'Quien se responsabiliza por el uso de esos libros es la Dirección Docente: no se decide «sin más».'},
       {t:'Recuerdo que a mí me toca llevar los libros de registro y la demás documentación oficial del establecimiento y responsabilizarme por su uso, y decido cuidando eso.',ok:true,porque:'Es el inciso k): «Llevar los libros de registro y demás documentación oficial del establecimiento y responsabilizarse por su uso». El inciso no dice dónde se guardan ni si pueden salir del centro: dice quién responde por su uso.'},
       {t:'Le digo que el artículo 65 prohíbe sacar los libros del centro.',ok:false,porque:'El artículo 65 no imprime esa prohibición. Lo que dice es que la Dirección Docente los lleva y se responsabiliza por su uso.'}
     ],norma:'Reglamento, art. 65, inciso k), pág. 8'},
    {k:'lab-lista-libros',tema:'arch',titulo:'Art. 65, inciso k) · ¿Cuáles libros?',
     situacion:'Para estudiar, un compañero le pide «la lista oficial de los libros que debe llevar un centro, según el artículo 65».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Le dicto una lista de memoria.',ok:false,porque:'El inciso k) no enumera los libros. Una lista que no sale de la fuente no se afirma.'},
       {t:'Le digo que el inciso trae cinco libros con su nombre.',ok:false,porque:'El inciso no trae ninguno por su nombre.'},
       {t:'Le digo que el inciso k) dice «los libros de registro y demás documentación oficial del establecimiento», sin enumerarlos, y que la lista concreta hay que buscarla en otra fuente.',ok:true,porque:'Así está impreso. La lista concreta de libros queda como fuente pendiente en esta misión.'}
     ],norma:'Reglamento, art. 65, inciso k), pág. 8'},
    {k:'lab-inventario',tema:'arch',titulo:'Art. 65, inciso l) · El inventario y los bienes',
     situacion:'El centro recibe en donación diez pupitres y una computadora. Le dicen que no hace falta anotarlos «porque fueron regalados».',
     pregunta:'¿Qué hace usted?',
     opciones:[
       {t:'Los anoto: mantengo actualizado el inventario y respondo por los bienes del establecimiento.',ok:true,porque:'Es el inciso l): «Mantener actualizado el inventario y responder por los bienes del establecimiento».'},
       {t:'No los anoto: lo regalado no cuenta.',ok:false,porque:'El inciso l) no hace esa diferencia: habla de los bienes del establecimiento.'},
       {t:'Los reparto entre los docentes para que cada quien cuide lo suyo.',ok:false,porque:'Quien responde por los bienes del establecimiento es la Dirección Docente, y para eso el inventario se mantiene actualizado.'}
     ],norma:'Reglamento, art. 65, inciso l), pág. 8'}
  ]
};
