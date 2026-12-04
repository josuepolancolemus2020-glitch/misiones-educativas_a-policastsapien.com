/* ============================================================
   M.E.T.A.S · Misión «Funciones y competencias del director;
   documentación y archivo escolar» (D09) · el bloque de su ficha
   ------------------------------------------------------------
   De aquí sale `fichas/ficha-directiva-d09-funciones-archivo.html`.
   La arma `node _dev/arma-ficha.js directiva-d09-funciones-archivo`;
   la ficha no se edita a mano. La forma del bloque está en
   `_privado/PLANTILLA-FICHAS.md`.

   ► ES UNA FICHA DEL MAESTRO (`maestro: true`). La lee un docente que
     se prepara para concursar, no un alumno: lleva el candado
     (`js/solo-docente.js`), le habla de usted, no pide número de lista
     y su última hoja es una pauta para corregirse solo. No va en el
     índice público de fichas: se abre desde Recursos de la misión.

   ► LA PÁGINA DE LA MISIÓN NO CARGA ESTE ARCHIVO. Solo lo lee el armador.

   ► UNA SOLA FUENTE. «El Reglamento» es el Reglamento de Centros
     Educativos, Acuerdo Ejecutivo No. 1361-SE-2014
     (`_dev/leyes/reglamento-centros-educativos-acuerdo-1361-se-2014.pdf`,
     9 páginas). Cada dato lleva su artículo, su inciso y la hoja del
     PDF, y se miró en la imagen de la página. Lo que el Reglamento no
     trae no se afirma ni se pregunta: va en la sección 6.

   ► LAS PALABRAS DEL IMPRESO NO SE ARREGLAN. «El personal en función
     de Dirección Docente» (no «el director»), «Plan Educativo de
     Centro» (no «Proyecto»), «de acuerdos», «educativo a y centros» y
     «perfeccionamiento de recurso humano» van como están en el papel.
     Quien estudia tiene que reconocer el texto que le van a poner
     delante, no una versión corregida por nosotros.

   ► NO HAY LISTA DE LIBROS NI PERFIL DE COMPETENCIAS. El inciso k) no
     enumera los libros y el artículo 71 deja el perfil de cada puesto
     para un Manual que no está entre las fuentes. La ficha lo dice y
     no pone nada en su lugar. El taller pide a quien estudia que mire
     los libros de SU centro: eso lo ve él, no lo afirma la ficha.

   ► LA PRÁCTICA NO ES EL EXAMEN. Cada pregunta de «Póngase a prueba»
     ensaya un dato que el examen pregunta (`ensaya` es la `k` de ese
     dato en `contenido.js`), pero con otra pregunta:
       · el completar parte de una escena, no de la frase del inciso;
       · el verdadero o falso vuelto del revés;
       · la selección cambia el caso;
       · pareados de aplicar: el inciso se une con lo que diría alguien
         que lo está cumpliendo, no con su texto.
     Varios datos cambian además de formato. Las 40 ensayan, una por
     una, las 40 del banco de las formas 1 a 30. Lo vigila
     `_dev/verifica-ficha-no-copia-examen.js`.
     Para que una pregunta no le sople a otra, cuando un inciso sale en
     los pareados las demás preguntas sobre él dicen «el artículo 65» y
     no su letra.

   ► EL CENTRO Y LAS PERSONAS SON INVENTADOS. El Centro de Educación
     Básica Río de Letras, la profesora Irma y el profesor Daniel no
     existen: son escenas nuestras para aplicar el artículo. Es el
     mismo centro del laboratorio de la misión.

   ► LA HOJA 6 ES DE TRABAJO: el taller para mirar el centro propio
     con el artículo en la mano, y la tabla donde se anota cada intento
     camino al 100 %. Lleva renglones altos, para letra de mano.
   ============================================================ */
const FICHA = {
  archivo: 'ficha-directiva-d09-funciones-archivo',
  maestro: true,
  mision: 'Funciones y competencias del director; documentación y archivo escolar',
  asignatura: 'Directiva Docente',
  area: 'Concurso de Directiva Docente',
  tema: 'D09. Las trece funciones que el artículo 65 del Reglamento de Centros Educativos da al personal en función de Dirección Docente, y lo que dice de los libros de registro, la documentación oficial, el inventario y la información electrónica. Con un taller para mirar su centro y una práctica de 40 preguntas.',
  qr: 'qr-mision-directiva-d09-funciones-archivo.png',

  estilos: `
  /* El artículo y la página que respaldan cada dato: se leen, pero no le quitan el sitio al dato */
  .norma { font-size: 9pt; font-weight: 700; color: var(--materia-osc); }
  /* Las palabras del Reglamento, tal como están impresas */
  .cita { margin: 4px 0; padding: 6px 10px; border-left: 4px solid var(--materia); background: #fff; font-size: 10pt; border-radius: 0 8px 8px 0; }
  /* Listas que se leen de corrido, sin el aire de una lista de objetivos */
  .lista { margin: 3px 0 3px 22px; padding: 0; font-size: 10.5pt; }
  .lista li { margin: 2px 0; }
  /* Los renglones donde se escribe: altos, para letra de mano */
  .renglones { margin: 4px 0; }
  .renglones div { display: flex; align-items: flex-end; gap: 6px; height: 9mm; font-size: 9.5pt; font-weight: 700; color: var(--gris); }
  .renglones div::after { content: ''; flex: 1; border-bottom: 1.5px solid var(--gris); }
  @media print { .cita { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`,

  objetivos: [
    'Citar el artículo 65 <strong>con las palabras del impreso</strong>: a quién le habla y en qué página está.',
    'Decir las <strong>trece funciones</strong>, cada una con su letra y con el verbo con que empieza.',
    'Explicar qué dice el artículo sobre <strong>los libros de registro, la documentación oficial, el inventario y la información electrónica</strong>, y qué no dice.',
    'Distinguir las funciones <strong>comunes</strong> del artículo 64 de las del artículo 65.',
    'Reconocer lo que el Reglamento <strong>deja para otro documento</strong>, sin inventarlo.'
  ],

  hojas: [
    /* ───────── Hoja 1 ───────── */
    [
      { objetivos: true },
      { h2: '📜 1. La fuente: el Reglamento de Centros Educativos' },
      { tabla: { cab: ['Qué', 'Lo que dice el impreso', 'Dónde'], k: 'normal', filas: [
        ['Qué es', 'Reglamento de Centros Educativos. Secretaría de Educación, Acuerdo Ejecutivo No. 1361-SE-2014.', 'Reglamento, encabezado, pág. 1'],
        ['Dónde se publicó', 'La Gaceta No. 33,533, del 17 de septiembre de 2014, Sección A.', 'Reglamento, encabezado, pág. 1'],
        ['De qué trata', 'Regula la Sección Quinta del Capítulo I y el Título III de la Ley Fundamental de Educación, referida a los Centros Educativos. Norma el funcionamiento administrativo y técnico-pedagógico de los centros educativos oficiales en los niveles pre básico, básico y medio.', 'Reglamento, art. 1, pág. 1'],
        ['A quiénes no alcanza', 'Los centros educativos no gubernamentales y los del nivel superior no universitario «serán regulados por su respectivo reglamento».', 'Reglamento, art. 2, pág. 1'],
        ['Desde cuándo rige', '«A partir de la fecha de publicación en el Diario Oficial “La Gaceta”.» Tiene 76 artículos.', 'Reglamento, art. 76, pág. 9'],
        ['Dónde se dio', 'En la ciudad de Choluteca, a los veintiún (21) días del mes de agosto de 2013. Firman el Presidente Constitucional de la República y el Secretario de Estado en el Despacho de Educación.', 'Reglamento, firmas, pág. 9']
      ] } },
      { p: 'Las páginas que citamos son las <strong>hojas del PDF</strong> que guarda la plataforma, de la 1 a la 9. El pie impreso de La Gaceta va de A. 174 a A. 182. Cada hoja está a <strong>dos columnas</strong>: se lee primero la izquierda entera y después la derecha.' }
    ],

    /* ───────── Hoja 2 ───────── */
    [
      { h2: '🪑 2. A quién le habla el artículo 65', pegado: true },
      { html: '<div class="cita">«Artículo 65. <b>El personal en función de Dirección Docente</b>, tendrá además de las responsabilidades establecidas en el Reglamento de Carrera Docente y los reglamentos específicos de cada nivel las siguientes funciones:» <span class="norma">(Reglamento, art. 65, pág. 8, columna derecha; pie impreso A. 181)</span></div>' },
      { caja: 'truco', html: '✍️ <b>Dice «El personal en función de Dirección Docente». No dice «el director».</b> El título de este tema dice director; el artículo, no. Cuando lo cite, cítelo con sus palabras. Las funciones del artículo se suman a las de otros reglamentos, que no están entre nuestras fuentes.' },
      { h2: '🔤 3. Las trece funciones, copiadas del impreso' },
      { p: 'Van de la a) a la m). No les arreglamos nada <span class="norma">(Reglamento, art. 65, incisos a) a m), pág. 8)</span>:' },
      { html: `<ol class="lista" type="a">
        <li>«<b>Desarrollar</b> la gestión del centro educativo en aplicación a los reglamentos y manuales y la normativa que apruebe la Dirección Departamental de Educación;»</li>
        <li>«<b>Elaborar</b> el Plan Educativo de Centro con la participación de la Comunidad Educativa y darle seguimiento a su ejecución;»</li>
        <li>«<b>Orientar</b> el trabajo del personal docente y estimular el constante perfeccionamiento de recurso humano bajo su responsabilidad;»</li>
        <li>«<b>Distribuir</b> el recurso humano en función docente de acuerdos a las necesidades técnico pedagógico del centro educativo a y centros educativos en redes;»</li>
        <li>«<b>Organizar</b> las jornadas laborales del centro educativo y centros educativos en redes, asignando los docentes que habrán de atenderlas;»</li>
        <li>«<b>Mantener y fomentar</b> las buenas relaciones entre los docentes, padres de familia, autoridades superiores y la comunidad en general;»</li>
        <li>«<b>Dar</b> acompañamiento a la labor docente y conducirla hacia el cumplimiento de los objetivos establecidos en los planes y programas de estudio;»</li>
        <li>«<b>Procurar</b> la proyección social de la institución hacia la comunidad;»</li>
        <li>«<b>Coordinar</b> el proceso de evaluación permanente de los educandos;»</li>
        <li>«<b>Alimentar</b> la información electrónica del centro de conformidad a lo dispuesto en el Sistema Nacional de Información Educativa;»</li>
        <li>«<b>Llevar</b> los libros de registro y demás documentación oficial del establecimiento y responsabilizarse por su uso;»</li>
        <li>«<b>Mantener</b> actualizado el inventario y responder por los bienes del establecimiento; y,»</li>
        <li>«<b>Participar</b> en la evaluación del desempeño docente en aplicación al Reglamento de Evaluación Docente y el Manual de Evaluación del Desempeño Docente.»</li>
      </ol>` },
      { caja: 'idea', html: '🧠 <b>Para recordarlas</b> (el orden es del impreso; la agrupación es nuestra): de la a) a la e), <b>gestión, plan y personal</b>; de la f) a la i), <b>relaciones, acompañamiento y evaluación de los educandos</b>; j), k) y l), <b>datos, papeles y bienes</b>; y la m), <b>el desempeño docente</b>.' }
    ],

    /* ───────── Hoja 3 ───────── */
    [
      { h2: '🏫 4. Gestión, plan y personal: incisos a) a e)', pegado: true },
      { tabla: { cab: ['Inciso', 'Lo que manda', 'Fíjese en'], k: 'normal', filas: [
        ['a)', 'Desarrollar la gestión del centro educativo.', 'No es a criterio propio: es «en aplicación a los reglamentos y manuales y la normativa que apruebe la Dirección Departamental de Educación».'],
        ['b)', 'Elaborar el Plan Educativo de Centro.', 'Dos partes: se elabora «con la participación de la Comunidad Educativa» y después hay que «darle seguimiento a su ejecución». No usa ninguna sigla.'],
        ['c)', 'Orientar el trabajo del personal docente.', 'Y estimular «el constante perfeccionamiento de recurso humano bajo su responsabilidad».'],
        ['d)', 'Distribuir el recurso humano en función docente.', 'El criterio son las necesidades técnico pedagógicas del centro y de los centros en redes.'],
        ['e)', 'Organizar las jornadas laborales.', 'Del centro y de los centros en redes, «asignando los docentes que habrán de atenderlas».']
      ] } },
      { p: '<span class="norma">(Reglamento, art. 65, incisos a) a e), pág. 8)</span>' },
      { h2: '🧭 5. Relaciones, acompañamiento y evaluación: incisos f) a i) y m)' },
      { tabla: { cab: ['Inciso', 'Lo que manda', 'Fíjese en'], k: 'normal', filas: [
        ['f)', 'Mantener y fomentar las buenas relaciones.', 'Nombra cuatro grupos: los docentes, los padres de familia, las autoridades superiores y la comunidad en general.'],
        ['g)', 'Dar acompañamiento a la labor docente.', 'Y conducirla «hacia el cumplimiento de los objetivos establecidos en los planes y programas de estudio».'],
        ['h)', 'Procurar la proyección social.', 'De «la institución» hacia la comunidad.'],
        ['i)', 'Coordinar el proceso de evaluación de los educandos.', 'La palabra es «permanente»: no es de una sola vez.'],
        ['m)', 'Participar en la evaluación del desempeño docente.', 'El verbo es participar, no dirigir. Es «en aplicación al Reglamento de Evaluación Docente y el Manual de Evaluación del Desempeño Docente», que no están entre nuestras fuentes.']
      ] } },
      { p: '<span class="norma">(Reglamento, art. 65, incisos f) a i) y m), pág. 8)</span>' },
      { caja: 'truco', html: '🔎 <b>Dos evaluaciones, dos verbos.</b> La de los educandos se <b>coordina</b> (inciso i). En la del desempeño docente se <b>participa</b> (inciso m).' }
    ],

    /* ───────── Hoja 4 ───────── */
    [
      { h2: '🗄️ 6. Datos, papeles y bienes: incisos j), k) y l)', pegado: true },
      { p: 'Estos tres incisos son lo que el título del tema llama «documentación y archivo escolar». Lea las dos columnas: lo que el impreso dice y lo que no dice.' },
      { tabla: { cab: ['Inciso', 'Lo que dice', 'Lo que no dice'], k: 'normal', filas: [
        ['j) Datos', '«Alimentar la información electrónica del centro de conformidad a lo dispuesto en el Sistema Nacional de Información Educativa».', 'No escribe la sigla de ninguna plataforma. No dice cada cuánto ni con qué pasos.'],
        ['k) Papeles', '«Llevar los libros de registro y demás documentación oficial del establecimiento y responsabilizarse por su uso».', 'No enumera los libros. No usa la palabra «archivo». No dice quién los revisa ni por cuántos años se guardan.'],
        ['l) Bienes', '«Mantener actualizado el inventario y responder por los bienes del establecimiento».', 'No dice cada cuánto se actualiza ni en qué formato.']
      ] } },
      { p: '<span class="norma">(Reglamento, art. 65, incisos j), k) y l), pág. 8)</span>' },
      { caja: 'regla', html: '📌 <b>Cada inciso manda dos cosas.</b> El k): <b>llevar</b> los libros y la documentación, y <b>responsabilizarse</b> por su uso. El l): <b>mantener actualizado</b> el inventario, y <b>responder</b> por los bienes. No basta con tenerlos.' },
      { caja: 'truco', html: '⏳ <b>Fuentes pendientes.</b> La lista concreta de los libros de registro y el perfil de quien dirige no están en este Reglamento. El artículo 71 deja «el perfil, los requisitos y las funciones específicas de cada puesto docente y administrativo» y el régimen salarial para el Manual de Clasificación de Puestos y Salarios Docentes y Administrativos <span class="norma">(Reglamento, art. 71, pág. 9)</span>, que no está entre nuestras fuentes. Por eso esta ficha no trae una lista de libros ni una lista de competencias: serían inventadas.' },
      { h2: '✍️ 7. Así está impreso' },
      { tabla: { cab: ['Dónde', 'Lo que imprime', 'Lo que uno esperaría'], k: 'normal', filas: [
        ['Inciso b)', '«Plan Educativo de Centro»', '«Proyecto». El artículo 61 sí escribe «Proyecto Educativo de Centro (PEC)» (págs. 7 y 8). No decimos si son lo mismo.'],
        ['Inciso c)', '«perfeccionamiento de recurso humano»', '«del recurso humano»'],
        ['Inciso d)', '«de acuerdos a las necesidades técnico pedagógico»', '«de acuerdo», sin «s»'],
        ['Inciso d)', '«del centro educativo a y centros educativos en redes»', 'sin la «a» que sobra'],
        ['Incisos h), k) y l)', '«la institución» y «el establecimiento»', '«el centro educativo», como en los demás']
      ] } }
    ],

    /* ───────── Hoja 5 ───────── */
    [
      { h2: '🇭🇳 8. Las funciones comunes del artículo 64', pegado: true },
      { p: 'Está en la misma página, en la columna izquierda. <strong>No es solo de la dirección:</strong> le habla al «personal en función docente, dirección docente, y orientación pedagógica». Además de las funciones «comunes a todos» que están en otros documentos, les da <strong>ocho funciones específicas</strong> <span class="norma">(Reglamento, art. 64, pág. 8)</span>:' },
      { html: `<ol class="lista" type="a">
        <li>«Inculcar en los educandos y los miembros de la comunidad, sentimientos de respeto, honra y amor a la patria y sus símbolos;»</li>
        <li>«Desarrollar sentimientos positivos para la defensa y conservación de la integridad territorial;»</li>
        <li>«Desarrollar conocimiento de la historia nacional y de las relaciones del país con los países con quien tiene frontera;»</li>
        <li>«Enseñar con toda dedicación la letra, música y significación patriótica del Himno Nacional;»</li>
        <li>«Identificar a los educandos con el resto del país mediante el estudio de sus condiciones económicas, sociales, históricas, culturales y ambientales;»</li>
        <li>«Fomentar el rescate del patrimonio cultural como parte de la adecuación curricular;»</li>
        <li>«Lograr que los educandos y la comunidad local, conozcan los principios que orientan la Constitución de la República, la integración de los poderes del Estado y las declaraciones de garantías y derechos; y,»</li>
        <li>«Organizar comités cívicos permanentes con participación de los educandos y miembros de la comunidad.»</li>
      </ol>` },
      { tabla: { cab: ['Qué', 'Artículo 64', 'Artículo 65'], k: 'normal', filas: [
        ['A quién le habla', 'Al personal en función docente, dirección docente, y orientación pedagógica.', 'Al personal en función de Dirección Docente.'],
        ['Cuántas funciones', 'Ocho, de la a) a la h).', 'Trece, de la a) a la m).'],
        ['De qué tratan', 'De la patria, la historia, el Himno Nacional, el patrimonio, la Constitución y los comités cívicos.', 'De la gestión, el personal, las relaciones, la evaluación, los datos, los papeles y los bienes.']
      ] } },
      { h2: '📎 9. Lo que el Reglamento deja para otro documento' },
      { tabla: { cab: ['Artículo', 'Qué deja', 'Para qué documento'], k: 'normal', filas: [
        ['Art. 70, pág. 9', 'Los deberes, derechos y prohibiciones del personal en función docente.', 'El Reglamento de Carrera Docente y el Estatuto del Docente Hondureño y su Reglamento General.'],
        ['Art. 71, pág. 9', 'El perfil, los requisitos, las funciones específicas de cada puesto y el régimen salarial.', 'El Manual de Clasificación de Puestos y Salarios Docentes y Administrativos.'],
        ['Art. 75, pág. 9', 'El Gobierno Escolar, que debe organizarse por cada nivel y ciclo.', 'El Reglamento de los Educandos.']
      ] } },
      { h2: '🏘️ 10. Tres artículos vecinos' },
      { p: 'Después del artículo 65 empieza el Título IV, «Disposiciones Generales». El <strong>artículo 66</strong> habla de administrar el desarrollo curricular y nombra, entre otras instancias, a las Direcciones de los centros educativos <span class="norma">(págs. 8 y 9)</span>. El <strong>artículo 72</strong> manda que en cada centro se organicen la Asociación de Padres de Familia y el Consejo Escolar de Desarrollo <span class="norma">(pág. 9)</span>. El <strong>artículo 75</strong> manda organizar el Gobierno Escolar <span class="norma">(pág. 9)</span>. Ninguno de los tres dice quién lo organiza, y esta ficha no le añade un responsable.' }
    ],

    /* ───────── Hoja 6: el trabajo de quien estudia ───────── */
    [
      { h2: '🗂️ 11. Taller: mire su centro con el artículo en la mano', pegado: true },
      { p: 'Escriba lo que encuentra hoy en el centro donde trabaja y el inciso con que lo compararía. Es su punto de partida, no un informe. No escriba nombres de colegas ni de alumnos.' },
      { html: `<div class="renglones"><div>Quién alimenta hoy la información electrónica de mi centro (inciso j):</div><div>Los libros de registro que he visto en mi centro (el inciso k no los enumera):</div><div>Dónde están esos libros y quién los usa:</div><div>Cuándo se actualizó por última vez el inventario (inciso l):</div><div>Un bien del centro que no está anotado:</div><div>Cómo se decide hoy quién atiende cada jornada (inciso e):</div><div>La última vez que alguien acompañó mi clase (inciso g):</div><div>Una duda que el artículo 65 no resuelve y dónde la buscaría:</div></div>` },
      { h2: '📝 12. De memoria' },
      { p: 'Sin mirar la hoja 2, escriba el verbo con que empieza cada inciso. Después compare.' },
      { html: `<div class="renglones"><div>a) &nbsp; b) &nbsp; c) &nbsp; d):</div><div>e) &nbsp; f) &nbsp; g) &nbsp; h):</div><div>i) &nbsp; j) &nbsp; k) &nbsp; l) &nbsp; m):</div></div>` },
      { h2: '📈 13. Mi camino al 100 %' },
      { p: 'La meta no es pasar: es que no le falte nada. Anote aquí cada intento y lo que le quedó pendiente.' },
      { tabla: { cab: ['Intento', 'Diagnóstico (de 40)', 'Esta práctica (de 40)', 'Evaluación de la misión (%)', 'El tema que me falta'], k: false, filas: [
        ['1', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['2', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['3', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;']
      ] } }
    ],

    /* ───────── Hoja 7: la práctica ───────── */
    [
      { h2: '✍️ 14. Póngase a prueba', pegado: true },
      { p: 'El centro «Río de Letras», la profesora Irma y el profesor Daniel son inventados.' },
      { practica: 'completar' },
      { practica: 'vf', hasta: 6 }
    ],

    /* ───────── Hoja 8 ───────── */
    [
      { practica: 'vf', desde: 7 },
      { practica: 'seleccion', hasta: 7 }
    ],

    /* ───────── Hoja 9 ───────── */
    [
      { practica: 'seleccion', desde: 8 },
      { practica: 'pareados' },
      { felicitacion: true }
    ]
  ],

  practica: {
    completar: [
      { q: 'Usted busca el reglamento en una lista de acuerdos ejecutivos del año 2014. Lo reconoce por su número: ___-SE-2014.', a: '1361', ensaya: 'cp-acuerdo' },
      { q: 'Lo que manda elaborar el inciso b) quedó listo en febrero. En junio, quien dirige revisa cómo va su ejecución: el inciso llama a eso darle ___.', a: 'seguimiento', ensaya: 'cp-seguimiento' },
      { q: 'El profesor Daniel se inscribe en un curso para enseñar mejor y quien dirige lo anima. El artículo 65 tiene una palabra para ese mejorar constante: ___.', a: 'perfeccionamiento', ensaya: 'cp-perfeccionamiento' },
      { q: 'Río de Letras organiza una feria de lectura abierta al barrio. Con eso procura lo que el inciso h) llama ___ social.', a: 'proyección', ensaya: 'cp-proyeccion' },
      { q: 'El artículo 65 no deja los datos electrónicos al gusto de cada quien: manda seguir lo dispuesto en el «___ Nacional de Información Educativa».', a: 'Sistema', ensaya: 'cp-sistema' },
      { q: 'Un libro de registro apareció rayado. Quien dirige no puede decir «no es asunto mío»: el inciso k) le manda ___ por su uso.', a: 'responsabilizarse', ensaya: 'cp-responsabilizarse' },
      { q: 'Si se cuentan las letras de los incisos del artículo 65, de la a) a la m), salen ___.', a: 'trece', ensaya: 'mc-cuantas-65' },
      { q: 'Un compañero copia el inciso b) como «Proyecto Educativo de Centro». Usted lo corrige con la palabra del impreso: «___ Educativo de Centro».', a: 'Plan', ensaya: 'mc-palabra-plan' },
      { q: 'La hoja del PDF donde están los artículos 64 y 65 lleva impreso al pie «A. ___».', a: '181', ensaya: 'pr-pie-181' },
      { q: 'La profesora Irma lleva a sus clases las leyendas del pueblo. Con eso rescata el patrimonio cultural, que el artículo 64 pone como parte de la adecuación ___.', a: 'curricular', ensaya: 'mc-patrimonio-adecuacion' }
    ],
    vf: [
      { q: 'Las funciones del artículo 64 también las cumple una docente de aula, no solo quien dirige.', a: true, ensaya: 'tf-64-comunes' },
      { q: 'El reglamento empezó a regir un año después de publicarse en La Gaceta.', a: false, ensaya: 'tf-vigencia' },
      { q: 'Lo que manda elaborar el inciso b) puede hacerlo quien dirige a solas: el inciso no pide la participación de nadie.', a: false, ensaya: 'tf-participacion-comunidad' },
      { q: 'En el inciso d), el impreso dice «de acuerdo a las necesidades», sin ninguna errata.', a: false, ensaya: 'tf-de-acuerdos' },
      { q: 'Al hablar de las buenas relaciones, el artículo 65 deja fuera a las autoridades superiores: solo nombra a docentes y padres de familia.', a: false, ensaya: 'tf-relaciones-cuatro' },
      { q: 'El artículo 65 no escribe la sigla de ninguna plataforma.', a: true, ensaya: 'tf-no-sigla' },
      { q: 'El inciso k) nombra los libros de registro en general, sin decir cuáles son.', a: true, ensaya: 'tf-no-lista' },
      { q: 'La palabra «archivo» está en el título de este tema, pero no en el artículo 65.', a: true, ensaya: 'tf-no-archivo' },
      { q: 'La sigla «PEC» aparece en el artículo 61, no en el inciso b) del artículo 65.', a: true, ensaya: 'tf-no-sigla-pec' },
      { q: 'El artículo 65 está en la columna izquierda de la página 9 del PDF.', a: false, ensaya: 'tf-pagina-columna' }
    ],
    seleccion: [
      { q: 'En una hoja de estudio se lee: «Artículo 65. El director tendrá las siguientes funciones». ¿Qué hay que corregir?', o: ['nada: así está impreso', 'el número del artículo', '«el director»: el impreso dice «El personal en función de Dirección Docente»', '«funciones»: el impreso dice «atribuciones»'], a: 2, ensaya: 'mc-a-quien' },
      { q: 'Llega al centro una normativa nueva para la gestión. Según el artículo 65, ¿quién tuvo que aprobarla?', o: ['la Dirección Departamental de Educación', 'la asamblea de docentes', 'el Gobierno Escolar', 'la alcaldía'], a: 0, ensaya: 'mc-quien-aprueba-normativa' },
      { q: 'Río de Letras abre una jornada por la tarde. Además de organizarla, ¿qué manda el artículo 65?', o: ['pedir permiso a los padres de familia', 'asignar los docentes que habrán de atenderla', 'cerrar la jornada de la mañana', 'contratar personal por cuenta propia'], a: 1, ensaya: 'mc-jornadas-asignar' },
      { q: 'Quien dirige acompaña la clase del profesor Daniel. Según el inciso g), ¿hacia qué debe conducir esa labor?', o: ['hacia un mejor salario', 'hacia el orden del aula', 'hacia la fama del centro', 'hacia el cumplimiento de los objetivos establecidos'], a: 3, ensaya: 'mc-labor-objetivos' },
      { q: 'Toca evaluar el desempeño de los docentes. Según el inciso m), ¿qué papel tiene quien dirige?', o: ['participa en la evaluación', 'la hace a solas', 'no interviene', 'solo firma el resultado'], a: 0, ensaya: 'mc-desempeno-verbo' },
      { q: 'Un colega busca en el Reglamento de Centros Educativos el perfil del puesto al que aspira y no lo encuentra. ¿Por qué?', o: ['porque esa página falta en el PDF', 'porque el artículo 71 lo deja para un Manual', 'porque está en el artículo 64', 'porque ningún documento lo trae'], a: 1, ensaya: 'mc-perfil-manual' },
      { q: 'La profesora Irma dice que lo de enseñar historia patria y organizar comités cívicos son «tareas generales de cualquier docente». Usted busca en el impreso el adjetivo que les pone el Reglamento. ¿Cuál encuentra?', o: ['«generales»', '«básicas»', '«transitorias»', '«específicas»'], a: 3, ensaya: 'mc-64-especificas' },
      { q: 'En un acto cívico, la profesora Irma enseña «con toda dedicación» una letra y una música, como pide el artículo 64. ¿De qué son?', o: ['de una canción de moda', 'de una ronda infantil', 'del himno de Honduras', 'de la marcha del centro'], a: 2, ensaya: 'cp-himno' },
      { q: 'Un docente propone evaluar a los educandos solo al final del año. ¿Qué palabra del inciso i) lo contradice?', o: ['«voluntaria»', '«permanente»', '«anual»', '«escrita»'], a: 1, ensaya: 'cp-permanente' },
      { q: '¿De qué recurso humano habla el artículo 65 cuando manda estimular que mejore?', o: ['del que está bajo la responsabilidad de quien dirige', 'del de todo el departamento', 'del de los centros no gubernamentales', 'del que ya se jubiló'], a: 0, ensaya: 'cp-bajo-responsabilidad' }
    ],
    pareados: {
      intro: '<p>Una cada inciso o artículo con lo que diría alguien que lo está cumpliendo o leyendo. Las frases son nuestras, no del Reglamento.</p>',
      columnaA: 'Columna A · El inciso o el artículo',
      columnaB: 'Columna B · Lo que alguien dice',
      anchoA: '34%',
      pares: [
        { term: 'Inciso a)', def: '«Este centro se maneja aplicando los reglamentos, no a mi gusto.»', ensaya: 'pr-inciso-a' },
        { term: 'Inciso c)', def: '«Vengo a orientar su trabajo, profesora, no a regañarla.»', ensaya: 'pr-inciso-c' },
        { term: 'Inciso e)', def: '«Ya está decidido quiénes dan clases en la tarde.»', ensaya: 'pr-inciso-e' },
        { term: 'Inciso f)', def: '«Siéntense los dos: de aquí nadie se va peleado.»', ensaya: 'pr-inciso-f' },
        { term: 'Inciso j)', def: '«Hoy cargo los datos del centro en la computadora.»', ensaya: 'pr-inciso-j' },
        { term: 'Inciso l)', def: '«Anoté las sillas que llegaron ayer.»', ensaya: 'pr-inciso-l' },
        { term: 'El artículo 64', def: '«Niños, de pie: a los símbolos de la patria se les honra.»', ensaya: 'pr-patria-simbolos' },
        { term: 'El artículo 70', def: '«Mis deberes, mis derechos y lo que tengo prohibido están en otros textos, no aquí.»', ensaya: 'pr-art-70' },
        { term: 'El artículo 1', def: '«Aquí dice para qué centros es: los oficiales de pre básica, básica y media.»', ensaya: 'pr-art-1' },
        { term: 'El primer párrafo del artículo 65', def: '«Además de estas funciones, me tocan las del reglamento de mi nivel.»', ensaya: 'cp-cada-nivel' }
      ]
    }
  },

  felicitacion: '🏅 <b>Ya conoce el artículo 65, inciso por inciso y con las palabras del impreso.</b> Sabe a quién le habla, qué manda sobre los libros, la documentación, el inventario y la información electrónica, y qué no dice.',

  notaDocente: 'esta ficha acompaña a la misión «Funciones y competencias del director; documentación y archivo escolar», de las Misiones del maestro de M.E.T.A.S, y solo la ve el maestro registrado. Todo lo que afirma sale de una fuente, leída página por página en diciembre de 2026: el Reglamento de Centros Educativos (Acuerdo Ejecutivo No. 1361-SE-2014, publicado en La Gaceta No. 33,533 del 17 de septiembre de 2014). Las páginas que se citan son las hojas del PDF que guarda la plataforma, no el pie de La Gaceta. Las palabras del impreso que parecen error se copiaron como están. El artículo 65 no escribe «el director»: le habla al personal en función de Dirección Docente. Esta ficha no trae una lista de libros de registro ni un perfil de competencias, porque el Reglamento no los imprime, y no dice si el Reglamento tuvo reformas después. No sustituye a la convocatoria oficial del concurso. El centro y las personas de la práctica son inventados.'
};
