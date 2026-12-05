/* ============================================================
   M.E.T.A.S · Misión «Ley Fundamental de Educación, su Reglamento
   General y el Reglamento de Centros Educativos» (D04) · el bloque de
   su ficha
   ------------------------------------------------------------
   De aquí sale `fichas/ficha-directiva-d04-ley-fundamental.html`.
   La arma `node _dev/arma-ficha.js directiva-d04-ley-fundamental`;
   la ficha no se edita a mano. La forma del bloque está en
   `_privado/PLANTILLA-FICHAS.md`.

   ► ES UNA FICHA DEL MAESTRO (`maestro: true`). La lee un docente que
     se prepara para concursar, no un alumno: lleva el candado
     (`js/solo-docente.js`), le habla de usted, no pide número de lista
     y su última hoja es una pauta para corregirse solo. No va en el
     índice público de fichas: se abre desde Recursos de la misión.

   ► LA PÁGINA DE LA MISIÓN NO CARGA ESTE ARCHIVO. Solo lo lee el armador.

   ► TRES FUENTES. «La Ley» es la Ley Fundamental de Educación, Decreto
     No. 262-2011 (15 páginas, un escaneo); «el Reglamento General» es
     el Acuerdo Ejecutivo No. 1358-SE-2014 (19 páginas); «el Reglamento
     de Centros» es el Acuerdo Ejecutivo No. 1361-SE-2014 (9 páginas).
     Los tres PDF están en `_dev/leyes/`. Cada dato lleva su norma, su
     artículo y la hoja del PDF, y se miró en la imagen de la página.
     Lo que estas normas no traen no se afirma ni se pregunta.

   ► LAS PALABRAS DEL IMPRESO NO SE ARREGLAN. «Los Centros educativos,
     se clasifican:» (con coma), «Proyecto Educativo Institucional»,
     «omitan», y los tres nombres del consejo («Consejo Escolar de
     Desarrollo», «Consejos de Desarrollo del Centro Educativo» y
     «Consejo Escolar de Desarrollo del Centro Educativo (CED)») van
     como están en el papel. Quien estudia tiene que reconocer el
     texto que le van a poner delante, no una versión igualada por
     nosotros.

   ► NO HAY ORGANIZACIÓN DEL CONSEJO DE MAESTROS, ni procedimiento del
     Gobierno Escolar, ni reglamento de sanciones: estas tres normas
     no los traen. La ficha lo dice y no pone nada en su lugar.

   ► LA PRÁCTICA NO ES EL EXAMEN. Cada pregunta de «Póngase a prueba»
     ensaya un dato que el examen pregunta (`ensaya` es la `k` de ese
     dato en `contenido.js`), pero con otra pregunta y, casi siempre,
     con otro formato: lo que el examen pide en selección aquí se
     completa, lo que pide en verdadero o falso aquí se elige, y los
     pareados unen el artículo con lo que diría alguien que lo está
     aplicando, no con su texto. Las 40 ensayan, una por una, las 40
     del banco de las formas 1 a 30. Lo vigila
     `_dev/verifica-ficha-no-copia-examen.js`.

   ► EL CENTRO Y LAS PERSONAS SON INVENTADOS. El Centro de Educación
     Básica Cerro de Tinta, la profesora Delia y el profesor Rubén no
     existen: son escenas nuestras para aplicar las normas. Es el
     mismo centro del laboratorio de la misión.

   ► LA HOJA 7 ES DE TRABAJO: el taller para mirar el centro propio
     con las normas en la mano, y la tabla donde se anota cada intento
     camino al 100 %. Lleva renglones altos, para letra de mano.
   ============================================================ */
const FICHA = {
  archivo: 'ficha-directiva-d04-ley-fundamental',
  maestro: true,
  mision: 'Ley Fundamental de Educación, su Reglamento General y el Reglamento de Centros Educativos',
  asignatura: 'Directiva Docente',
  area: 'Concurso de Directiva Docente',
  tema: 'D04. La estructura del Sistema Nacional de Educación, los tipos de centro educativo, el gobierno del centro, la gratuidad y los doscientos días de clase, según la Ley Fundamental de Educación, su Reglamento General y el Reglamento de Centros Educativos. Con un taller para mirar su centro y una práctica de 40 preguntas.',
  qr: 'qr-mision-directiva-d04-ley-fundamental.png',

  estilos: `
  /* La norma, el artículo y la página que respaldan cada dato: se leen, pero no le quitan el sitio al dato */
  .norma { font-size: 9pt; font-weight: 700; color: var(--materia-osc); }
  /* Las palabras de la norma, tal como están impresas */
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
    'Decir cómo se organiza el <strong>Sistema Nacional de Educación</strong>: tres componentes, cuatro niveles y las modalidades.',
    'Clasificar un centro con los <strong>siete criterios del artículo 7</strong> del Reglamento de Centros, con las palabras del impreso.',
    'Explicar <strong>quién gobierna el centro</strong> según cada norma, y lo que cada una deja para otro reglamento.',
    'Citar las <strong>dos frases de la gratuidad</strong>, cada una en su norma, sin que una borre a la otra.',
    'Aplicar la regla de los <strong>doscientos días</strong>: cuántos son, cuándo termina el año y quién informa.'
  ],

  hojas: [
    /* ───────── Hoja 1 ───────── */
    [
      { objetivos: true },
      { h2: '📜 1. Las tres normas de esta ficha' },
      { tabla: { cab: ['Cómo la llamamos', 'Qué es', 'Dónde se publicó', 'El PDF'], k: 'normal', filas: [
        ['La Ley', 'Ley Fundamental de Educación. Decreto No. 262-2011, del Poder Legislativo.', 'La Gaceta No. 32,754, del 22 de febrero de 2012.', '15 páginas. Es un escaneo.'],
        ['El Reglamento General', 'Reglamento General de la Ley Fundamental de Educación. Acuerdo Ejecutivo No. 1358-SE-2014.', 'La Gaceta No. 33,533, del 17 de septiembre de 2014.', '19 páginas, a dos columnas.'],
        ['El Reglamento de Centros', 'Reglamento de Centros Educativos. Acuerdo Ejecutivo No. 1361-SE-2014.', 'La misma Gaceta No. 33,533, del 17 de septiembre de 2014.', '9 páginas, a dos columnas. Pie impreso de A. 174 a A. 182.']
      ] } },
      { p: '<span class="norma">(Ley, encabezado, pág. 1; Reglamento General, encabezado, pág. 1; Reglamento de Centros, encabezado, pág. 1)</span>' },
      { p: 'Una cita completa lleva tres cosas: <strong>norma, artículo y página</strong>. Las páginas que citamos son las <strong>hojas del PDF</strong> que guarda la plataforma, no el pie de La Gaceta. En los dos reglamentos se lee primero la columna izquierda entera y después la derecha.' },
      { caja: 'truco', html: '⚠️ <b>Primero la norma, después el número.</b> Un mismo número de artículo dice cosas distintas en cada una: el artículo 7 de la Ley es la gratuidad; el artículo 7 del Reglamento de Centros es la clasificación de los centros.' }
    ],

    /* ───────── Hoja 2 ───────── */
    [
      { h2: '🧩 2. El sistema: tres componentes', pegado: true },
      { html: '<div class="cita">«ARTÍCULO 15.- El Sistema Nacional de Educación está conformado por los componentes siguientes: 1) Educación Formal; 2) Educación No Formal; y, 3) Educación Informal.» «Los tres (3) componentes son <b>interdependientes</b> y ofrecen opciones formativas diferentes y complementarias». <span class="norma">(Ley, art. 15, pág. 5)</span></div>' },
      { tabla: { cab: ['Componente', 'Lo que dice la Ley', 'Dónde'], k: 'normal', filas: [
        ['Educación Formal', '«se organiza en una secuencia regular de niveles con sujeción a pautas curriculares progresivas, conducentes a grados y títulos».', 'Ley, art. 16, pág. 5'],
        ['Educación No Formal', '«se orienta a satisfacer necesidades educativas específicas o diferentes a las que atiende la Educación Formal». Comprende: educación inicial; formación técnico profesional; educación vocacional; y educación para la satisfacción de las necesidades básicas.', 'Ley, art. 17, pág. 5; art. 25, pág. 6'],
        ['Educación Informal', '«es todo conocimiento libre y espontáneamente adquirido, proveniente de la familia, personas, entidades, medios masivos de comunicación» y otros no estructurados.', 'Ley, art. 19, pág. 5']
      ] } },
      { h2: '🪜 3. Los cuatro niveles de la Educación Formal' },
      { tabla: { cab: ['Nivel', 'Lo que dice la Ley', 'Edades de referencia', 'Dónde'], k: 'normal', filas: [
        ['Educación Pre-básica', '«es gratuita y obligatoria». Para ingresar a la básica se requiere, «donde existen condiciones de cobertura», al menos un año de pre-básica.', 'Cuatro, cinco y seis años', 'Ley, art. 21, pág. 6'],
        ['Educación Básica', '«es gratuita y obligatoria. Consta de nueve (9) años». Tres ciclos secuenciales y continuos de tres años cada uno. Cada ciclo «será evaluado como un todo».', 'De seis a catorce años', 'Ley, art. 22, pág. 6'],
        ['Educación Media', 'Para «incorporarse al mundo del trabajo y/o proseguir estudios en el nivel superior». «es gratuita y obligatoria».', 'De quince a diecisiete años', 'Ley, art. 23, pág. 6'],
        ['Educación Superior', 'Se accede después de aprobar la Educación Media. «es objeto de una ley especial».', 'La Ley no las da', 'Ley, art. 24, pág. 6']
      ] } },
      { p: 'Los cuatro niveles están enumerados en el <strong>artículo 20</strong> <span class="norma">(Ley, art. 20, pág. 6)</span>. La obligación del Estado va «al menos desde un (1) año de educación pre-básica hasta el nivel medio» <span class="norma">(Ley, art. 8, pág. 2)</span>.' },
      { h2: '🗂️ 4. Las tres palabras juntas: el Reglamento General' },
      { html: '<div class="cita">«Artículo 23. El Sistema Nacional de Educación se organiza en: a. Componentes: Educación Formal, Educación No Formal y Educación Informal; b. Niveles: Pre básica, básica, media y superior; y, c. Modalidades: Como opciones curriculares para dar respuesta a requerimientos específicos de formación.» <span class="norma">(Reglamento General, art. 23, pág. 5)</span></div>' },
      { p: 'El artículo 22 dice que el sistema «es integrador, flexible, articulado y permite a los educandos organizar su trayectoria educativa» <span class="norma">(Reglamento General, art. 22, pág. 5)</span>. Aquí las modalidades solo se ubican: cuáles son es otro tema del concurso.' }
    ],

    /* ───────── Hoja 3 ───────── */
    [
      { h2: '🏫 5. El centro educativo, base del sistema', pegado: true },
      { html: '<div class="cita">«ARTÍCULO 44.- Los Centros Educativos constituyen la base del Sistema Nacional de Educación, con la participación del personal directivo, docente, educandos, padres de familia y la comunidad en su área de influencia.» <span class="norma">(Ley, art. 44, pág. 10)</span></div>' },
      { p: 'El Reglamento de Centros dice a qué centros alcanza: establece las normas de «los centros educativos oficiales en los niveles pre básico, básico y medio» <span class="norma">(Reglamento de Centros, art. 1, pág. 1)</span>. Los no gubernamentales y los del nivel superior no universitario «serán regulados por su respectivo reglamento» <span class="norma">(Reglamento de Centros, art. 2, pág. 1)</span>.' },
      { h2: '🔢 6. El artículo 7, copiado del impreso' },
      { html: '<div class="cita">«Artículo 7. Los Centros educativos<b>,</b> se clasifican:» <span class="norma">(Reglamento de Centros, art. 7, pág. 2)</span></div>' },
      { html: `<ol class="lista">
        <li><b>«Por su Administración en:»</b> a) Oficiales; y, b) No gubernamentales.</li>
        <li><b>«Por su ubicación en:»</b> a) Urbanos; b) Urbanos en zonas vulnerables; c) Rurales en zonas con facilidades de comunicación; d) Rurales en zonas aisladas; y, e) Fronterizos</li>
        <li><b>«Por el nivel que atienden en:»</b> a) Pre básicos; b) Básicos; y, c) Medios.</li>
        <li><b>«Por su Modalidad en:»</b> a) Pre básicos con dos o tres grados; b) Pre básicos con grado obligatorio; c) Básicos con primer ciclo; d) Básicos con primero y segundo ciclo; e) Básicos con primero, segundo y tercer ciclo; f) Medios en Ciencias y Humanidades con una o más Especialidades; g) Medios Técnicos Profesionales con una o más Especialidades</li>
        <li><b>«Por la Jornada de Trabajo en:»</b> a) Matutino; b) Vespertino; c) Nocturno; d) Mixto; y, e) Jornada doble.</li>
        <li><b>«Por los educandos que atiende en:»</b> a) Masculino; b) Femenino; y, c) Mixto.</li>
        <li><b>«Por la forma de entrega en:»</b> a) Presencial; b) A distancia; c) En Casa; d) Virtual; y, e) Mixta.</li>
      </ol>` },
      { caja: 'truco', html: '✍️ <b>Así está impreso.</b> Hay una <b>coma</b> después de «Los Centros educativos». Y «Fronterizos» (numeral 2) y «Especialidades» (final del numeral 4) van <b>sin punto y coma</b>. No se añade ni se quita ningún signo.' },
      { caja: 'idea', html: '🧠 <b>Los siete, en su orden</b> (el orden es del impreso; el resumen es nuestro): quién lo administra, dónde está, qué nivel atiende, qué modalidad tiene, en qué jornada trabaja, a qué educandos atiende y cómo entrega el servicio.' },
      { h2: '🏛️ 7. Oficiales y no gubernamentales' },
      { html: '<div class="cita">«Artículo 8. Son centros oficiales los sostenidos con fondos provenientes del sistema tributario nacional, en los que la educación que se imparte es gratuita. La condición de centro oficial no excluye las aportaciones financieras provenientes de las municipalidades, padres de familia, instituciones y comunidad educativa en general.»</div>' },
      { html: '<div class="cita">«Son centros no gubernamentales los fundados y administrados por una persona natural o jurídica a quien el Estado ha conferido autorización de funcionamiento de conformidad a lo dispuesto en la Ley Fundamental de Educación, su Reglamento General y el Reglamento de Instituciones Educativas No Gubernamentales.» <span class="norma">(Reglamento de Centros, art. 8, pág. 2)</span></div>' }
    ],

    /* ───────── Hoja 4 ───────── */
    [
      { h2: '📍 8. Por su ubicación: lo que pide cada clase', pegado: true },
      { tabla: { cab: ['Clase', 'Lo que dice el impreso', 'Dónde'], k: 'normal', filas: [
        ['Urbano', 'En poblaciones con clasificación de ciudad, o que «Aún sin tener el título de ciudad» albergan «una población permanente mayor de veinte mil (20.000) habitantes».', 'Art. 9, pág. 2'],
        ['Urbano en zona vulnerable', 'En la zona urbana, con pobladores en condiciones de pobreza y alto riesgo de seguridad ciudadana, que además carecen «de tres o más» de los componentes que el artículo enumera.', 'Art. 10, págs. 2 y 3'],
        ['Rural con facilidades de comunicación', 'Se accede «por carretera pavimentada o de terracería transitable en todo tiempo».', 'Art. 11, pág. 3'],
        ['Rural en zona aislada', 'Se accede «por caminos de terracería transitables solamente en temporada seca o por caminos de herradura».', 'Art. 12, pág. 3'],
        ['En Zona Fronteriza', '«a una distancia máxima de diez (10) kilómetros, medidos en línea recta, de la línea fronteriza oficial».', 'Art. 13, pág. 3']
      ] } },
      { p: '<span class="norma">(Reglamento de Centros, arts. 9 a 13, págs. 2 y 3)</span> El artículo 7 dice «Rurales»; los artículos 11 y 12 empiezan «Centro educativo urbano en Zona Rural». Se copia cada uno como está.' },
      { h2: '⏰ 9. Jornada, educandos y forma de entrega' },
      { tabla: { cab: ['Asunto', 'Lo que dice el impreso', 'Dónde'], k: 'normal', filas: [
        ['Las jornadas', 'Matutina: de las seis de la mañana a las doce del medio día. Vespertina: de las doce a las seis de la tarde. Nocturna: de las cinco de la tarde a las diez de la noche. Mixta: combina horarios.', 'Art. 15, pág. 3'],
        ['La extendida', '«los mismos educandos asisten al centro educativo en horarios de la jornada matutina y vespertina». La lista del artículo 7 dice «Jornada doble»; este artículo, «jornada doble o extendida».', 'Art. 15, pág. 3'],
        ['Quién la aprueba', '«Las Direcciones Departamentales de Educación, aprobarán para cada centro educativo la jornada que deberá aplicar», con la propuesta de la Dirección Municipal o Distrital.', 'Art. 15, pág. 3'],
        ['Los educandos', 'Masculino y femenino: «la unicidad del sexo de los educandos que atiende». Mixtos: «educandos de ambos sexos».', 'Art. 16, pág. 3'],
        ['La forma de entrega', 'Presencial: ante la presencia de un docente. A distancia: con materiales de estudio, y asistiendo determinados días. En casa: en el hogar, con tutoría. Virtual: «mediante sistemas o formatos digitales».', 'Arts. 17 a 20, pág. 3']
      ] } },
      { p: '<span class="norma">(Reglamento de Centros, arts. 15 a 20, pág. 3)</span>' }
    ],

    /* ───────── Hoja 5 ───────── */
    [
      { h2: '🪑 10. Quién gobierna el centro', pegado: true },
      { html: '<div class="cita">«ARTÍCULO 45.- <b>La Dirección del centro educativo</b> es responsable de la gestión pedagógica y de los resultados de calidad de la acción educativa. Atiende acciones administrativas pertinentes así como la elaboración del presupuesto anual en base a las necesidades del centro escolar.» <span class="norma">(Ley, art. 45, pág. 10)</span></div>' },
      { caja: 'truco', html: '✍️ <b>Dice «La Dirección del centro educativo». No dice «el director».</b> Cuando lo cite, cítelo con sus palabras. Las trece funciones del artículo 65 del Reglamento de Centros tienen su propia ficha (D09).' },
      { tabla: { cab: ['Quién', 'Lo que dice el impreso', 'Lo que no dice', 'Dónde'], k: 'normal', filas: [
        ['Asociación de Padres de Familia y Consejo Escolar de Desarrollo', 'En cada centro educativo «deberá organizarse».', 'Cómo se integran ni cómo participan: lo deja para el Reglamento de Participación de la Comunidad Educativa.', 'Reglamento de Centros, art. 72, pág. 9'],
        ['Consejo de Maestros', 'Es una vía para «el aporte de ideas y sugerencias» del docente.', 'Quiénes lo integran, cada cuánto se reúne ni qué funciones tiene.', 'Reglamento General, art. 140, inciso c), pág. 17'],
        ['La Comunidad Educativa', 'Participa «mediante sus representantes elegidos» en la formulación y ejecución del Proyecto Educativo de Centro (PEC), con acciones de concertación y vigilancia.', 'Los pasos para formular el proyecto.', 'Reglamento General, art. 145, pág. 17'],
        ['El Gobierno Escolar', '«deberá organizarse por cada nivel y ciclo que atienda» el centro.', 'Cómo se forma ni qué hace: lo deja para el Reglamento de los Educandos.', 'Reglamento de Centros, art. 75, pág. 9']
      ] } },
      { p: 'Tres siglas del Reglamento General: <strong>CED</strong>, Consejo Escolar de Desarrollo del Centro Educativo; <strong>CODDE</strong>, Consejos Distritales de Desarrollo Educativo; <strong>COMDE</strong>, Consejo Municipal de Desarrollo Educativo <span class="norma">(Reglamento General, art. 145, pág. 17)</span>.' },
      { h2: '✍️ 11. Así está impreso' },
      { tabla: { cab: ['Dónde', 'Lo que imprime', 'Fíjese en'], k: 'normal', filas: [
        ['Reglamento de Centros, art. 72, pág. 9', '«Consejo Escolar de Desarrollo»', 'No añade «del Centro Educativo».'],
        ['Ley, art. 16, pág. 5', '«Consejos de Desarrollo del Centro Educativo»', 'No lleva «Escolar». Los impresos usan formas distintas.'],
        ['Reglamento General, arts. 140 y 145, pág. 17', '«Consejo Escolar de Desarrollo del Centro Educativo (CED)»', 'Es la forma con sigla.'],
        ['Reglamento General, art. 140, inciso c), pág. 17', '«Proyecto Educativo Institucional»', 'El artículo 145 dice «Proyecto Educativo de Centro (PEC)». No decimos si son lo mismo.'],
        ['Reglamento de Centros, art. 75, pág. 9', 'El artículo termina en una coma.', 'No tiene punto final.']
      ] } }
    ],

    /* ───────── Hoja 6 ───────── */
    [
      { h2: '💰 12. La gratuidad: dos artículos, dos frases', pegado: true },
      { html: '<div class="cita">«ARTÍCULO 7.- DE LA GRATUIDAD DE LA EDUCACIÓN. La educación ofrecida en los establecimientos oficiales es gratuita, el Estado garantiza su financiamiento. <b>Queda prohibida cualquier exigencia de contribuciones económicas o en especie por parte de los docentes o autoridades educativas.</b> La contravención a esta norma, será sancionada de acuerdo al Reglamento respectivo.» <span class="norma">(Ley, art. 7, pág. 2)</span></div>' },
      { html: '<div class="cita">«Son centros oficiales los sostenidos con fondos provenientes del sistema tributario nacional, en los que la educación que se imparte es gratuita. <b>La condición de centro oficial no excluye las aportaciones financieras provenientes de las municipalidades, padres de familia, instituciones y comunidad educativa en general.</b>» <span class="norma">(Reglamento de Centros, art. 8, pág. 2)</span></div>' },
      { caja: 'regla', html: '⚖️ <b>Una frase no borra la otra.</b> La <b>prohibición</b> está en el artículo 7 de la Ley: nadie, ni docentes ni autoridades educativas, puede <b>exigir</b>. La segunda frase del artículo 8 del Reglamento de Centros dice que ser oficial <b>«no excluye»</b> que otros <b>aporten</b>. El artículo 8 no repite la prohibición y tampoco la quita.' },
      { p: 'La Ley dice que la contravención se sanciona «de acuerdo al Reglamento respectivo», pero no dice cuál es. Es una <strong>fuente pendiente</strong>.' },
      { h2: '📅 13. Los doscientos días' },
      { html: '<div class="cita">«El año lectivo consta de, al menos, doscientos (200) días de clase u otra unidad de medida equivalente. El año lectivo no podrá darse por concluido, sino hasta completar el número de días establecidos.»</div>' },
      { html: '<div class="cita">«Las Direcciones Municipales o Distritales de Educación, en conjunto con los Consejos de Desarrollo del Centro Educativo, están obligadas a informar mensualmente sobre la cantidad de días trabajados en su respectivo Centro Educativo, a efecto que se apliquen los correctivos y, en su caso, las sanciones correspondientes conforme al Estatuto del Docente Hondureño. Cuando las autoridades educativas, <b>omitan</b> cumplir con esta disposición incurren, en responsabilidad administrativa y civil.» <span class="norma">(Ley, art. 16, pág. 5)</span></div>' },
      { tabla: { cab: ['Pregunta', 'Respuesta de la Ley'], k: 'normal', filas: [
        ['¿Cuántos días?', 'Al menos doscientos (200) días de clase, u otra unidad de medida equivalente.'],
        ['¿Cuándo termina el año?', 'No antes de completar el número de días establecidos.'],
        ['¿Quién informa y cada cuánto?', 'Las Direcciones Municipales o Distritales de Educación, en conjunto con los consejos de cada centro. Mensualmente.'],
        ['¿Y si no se informa?', 'Las autoridades educativas incurren en responsabilidad administrativa y civil.']
      ] } },
      { caja: 'truco', html: '✍️ <b>Dice «omitan», con «o»:</b> dejar de hacer. No dice «emitan».' }
    ],

    /* ───────── Hoja 7: el trabajo de quien estudia ───────── */
    [
      { h2: '🗂️ 14. Taller: mire su centro con las normas en la mano', pegado: true },
      { p: 'Escriba lo que encuentra hoy en el centro donde trabaja. Es su punto de partida, no un informe. No escriba nombres de colegas ni de alumnos.' },
      { html: `<div class="renglones"><div>Mi centro, por su administración y por su ubicación (art. 7, numerales 1 y 2):</div><div>Por el nivel que atiende y por su modalidad (numerales 3 y 4):</div><div>Por su jornada, sus educandos y su forma de entrega (numerales 5, 6 y 7):</div><div>Por qué clase de camino se llega a mi centro (arts. 11 y 12):</div><div>Lo que hoy se le pide a una familia, y si se le exige o se le invita (Ley, art. 7):</div><div>Cuántos días de clase lleva mi centro este año (Ley, art. 16):</div><div>Si hay Asociación de Padres de Familia, consejo escolar y Gobierno Escolar (arts. 72 y 75):</div></div>` },
      { h2: '📝 15. De memoria' },
      { p: 'Sin mirar las hojas 2 y 3, escriba lo que se pide. Después compare.' },
      { html: `<div class="renglones"><div>Los tres componentes:</div><div>Los cuatro niveles:</div><div>Los siete criterios del artículo 7, en su orden:</div><div>&nbsp;</div></div>` },
      { h2: '⏳ 16. Fuentes pendientes' },
      { p: 'Estas tres normas nombran otros documentos que no están entre las fuentes de la plataforma: el <strong>Reglamento de Participación de la Comunidad Educativa</strong> y la <strong>Ley de Fortalecimiento a la Educación Pública y Participación Comunitaria</strong> (Reglamento de Centros, art. 72, pág. 9); el <strong>Reglamento de los Educandos</strong> (art. 75, pág. 9); y el <strong>Reglamento de Instituciones Educativas No Gubernamentales</strong> (art. 8, pág. 2). Por eso esta ficha no dice cómo se integra cada órgano.' },
      { h2: '📈 17. Mi camino al 100 %' },
      { p: 'La meta no es pasar: es que no le falte nada. Anote aquí cada intento y lo que le quedó pendiente.' },
      { tabla: { cab: ['Intento', 'Diagnóstico (de 40)', 'Esta práctica (de 40)', 'Evaluación de la misión (%)', 'El tema que me falta'], k: false, filas: [
        ['1', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['2', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;'],
        ['3', '&nbsp;', '&nbsp;', '&nbsp;', '&nbsp;']
      ] } }
    ],

    /* ───────── Hoja 8: la práctica ───────── */
    [
      { h2: '✍️ 18. Póngase a prueba', pegado: true },
      { p: 'El centro «Cerro de Tinta», la profesora Delia y el profesor Rubén son inventados.' },
      { practica: 'completar' },
      { practica: 'vf', hasta: 6 }
    ],

    /* ───────── Hoja 9 ───────── */
    [
      { practica: 'vf', desde: 7 },
      { practica: 'seleccion', hasta: 7 }
    ],

    /* ───────── Hoja 10 ───────── */
    [
      { practica: 'seleccion', desde: 8 },
      { practica: 'pareados' },
      { felicitacion: true }
    ]
  ],

  practica: {
    completar: [
      { q: 'Un abuelo le enseña a su nieta a sembrar maíz, sin horario ni programa. La Ley llama a ese conocimiento libre y espontáneo Educación ___.', a: 'Informal', ensaya: 'mc-componente-cual' },
      { q: 'Si usted clasifica su centro con todos los numerales del artículo 7 del Reglamento de Centros, escribe ___ datos.', a: 'siete', ensaya: 'mc-cuantos-criterios' },
      { q: 'En octubre, quien dirige Cerro de Tinta reúne las necesidades del centro y prepara el ___ anual, como dice el artículo 45 de la Ley.', a: 'presupuesto', ensaya: 'mc-direccion-elabora' },
      { q: 'La Ley deja contar el año lectivo en días de clase o en otra ___ de medida equivalente.', a: 'unidad', ensaya: 'mc-otra-unidad' },
      { q: 'Cerro de Tinta lleva 190 días de clase. Para llegar al mínimo que pide la Ley le faltan ___ días.', a: 'diez', ensaya: 'pr-doscientos' },
      { q: 'El Reglamento General da una sigla de tres letras al consejo escolar de cada centro educativo: ___.', a: 'CED', ensaya: 'pr-ced' },
      { q: 'La prohibición del artículo 7 de la Ley les habla a dos: a los docentes y a las ___ educativas.', a: 'autoridades', ensaya: 'mc-prohibe-a-quienes' },
      { q: 'Las edades de referencia del nivel que sigue a la Básica van de los quince a los ___ años.', a: 'diecisiete', ensaya: 'pr-media-edades' },
      { q: 'En el impreso, entre «Los Centros educativos» y «se clasifican:» hay un signo que uno no esperaría: una ___.', a: 'coma', ensaya: 'tf-coma-art7' },
      { q: 'El profesor Rubén pregunta qué más, aparte del consejo escolar, debe organizarse en cada centro. Usted le responde: la ___ de Padres de Familia.', a: 'Asociación', ensaya: 'mc-72-asociacion' }
    ],
    vf: [
      { q: 'El número 262-2011 es el del decreto de la Ley, no el de ninguno de los dos reglamentos.', a: true, ensaya: 'cp-decreto' },
      { q: 'El Reglamento General y el Reglamento de Centros Educativos llevan el mismo número de acuerdo.', a: false, ensaya: 'cp-acuerdo-centros' },
      { q: 'Según la Ley, cada componente del sistema funciona por su lado, sin depender de los otros.', a: false, ensaya: 'cp-interdependientes' },
      { q: 'Un centro al que solo se llega por un camino de herradura está en zona rural con facilidades de comunicación.', a: false, ensaya: 'cp-herradura' },
      { q: 'Un centro que atiende solo a varones y otro que atiende solo a niñas tienen la misma característica: sus educandos son de un único sexo.', a: true, ensaya: 'cp-unicidad' },
      { q: 'Según la Ley, la Dirección del centro educativo responde solo de lo administrativo; lo pedagógico es asunto de cada docente.', a: false, ensaya: 'cp-gestion-pedagogica' },
      { q: 'Los niveles de la Educación Formal están enumerados en el mismo artículo de la Ley que los componentes del sistema.', a: false, ensaya: 'pr-art-20' },
      { q: 'El COMDE es un consejo municipal, no un consejo de un solo centro.', a: true, ensaya: 'pr-comde' },
      { q: 'Si quienes deben informar los días trabajados no lo hacen, la Ley no prevé ninguna consecuencia.', a: false, ensaya: 'pr-responsabilidad' },
      { q: 'El Reglamento General describe el sistema como flexible: no lo describe como rígido.', a: true, ensaya: 'mc-rg-integrador' }
    ],
    seleccion: [
      { q: 'La Dirección Municipal pide a Cerro de Tinta los días trabajados del mes. Según la Ley, ¿con quién informa en conjunto esa Dirección?', o: ['con la gobernación', 'con los consejos de los centros', 'con el Gobierno Escolar', 'con la alcaldía'], a: 1, ensaya: 'tf-quien-informa-dias' },
      { q: 'Una niña llega a matricularse en Básica sin haber cursado el nivel anterior, porque en su caserío no hay dónde. ¿Qué frase del artículo 21 de la Ley resuelve su caso?', o: ['«es gratuita y obligatoria»', '«a lo largo de la vida»', '«donde existen condiciones de cobertura»', '«como un todo»'], a: 2, ensaya: 'tf-un-ano-prebasica' },
      { q: 'Según el artículo 8 de la Ley, ¿hasta dónde llega la obligación del Estado de brindar la educación pública?', o: ['hasta el nivel medio', 'hasta el primer ciclo', 'hasta el nivel universitario', 'hasta donde alcance el dinero'], a: 0, ensaya: 'tf-obligatorios-hasta-medio' },
      { q: 'El dueño de un colegio no gubernamental busca en el Reglamento de Centros las normas de funcionamiento de su colegio. ¿Qué le dice el artículo 2?', o: ['que se rige por el artículo 7', 'que no necesita normas', 'que lo regula la alcaldía', 'que se regula por su respectivo reglamento'], a: 3, ensaya: 'tf-art2-no-gubernamentales' },
      { q: 'Los educandos de un centro estudian con materiales impresos y grabaciones, y asisten ciertos días ante un docente que les despeja inquietudes. ¿Qué forma de entrega es?', o: ['la presencial', 'la de en casa', 'la virtual', 'la de a distancia'], a: 3, ensaya: 'tf-distancia-asisten' },
      { q: 'La profesora Delia busca en el Reglamento General las funciones del Consejo de Maestros. ¿Qué encuentra?', o: ['una lista de diez funciones', 'solo su nombre, como vía para aportar ideas y sugerencias', 'el día en que debe reunirse', 'quién lo preside'], a: 1, ensaya: 'tf-140-no-funciones' },
      { q: '¿Cómo nombra el artículo 72 del Reglamento de Centros al consejo que manda organizar?', o: ['«Consejo de Desarrollo del Centro Educativo»', '«Consejo Escolar de Desarrollo del Centro Educativo»', '«Consejo Escolar de Desarrollo»', '«Consejo de Maestros»'], a: 2, ensaya: 'tf-72-sin-del-centro' },
      { q: 'La municipalidad ofrece pintar las aulas de Cerro de Tinta, que es un centro oficial. ¿Qué dice el artículo 8 del Reglamento de Centros?', o: ['que esa condición no excluye las aportaciones', 'que no puede recibir nada', 'que debe devolverlas al terminar el año', 'que solo valen si son en dinero'], a: 0, ensaya: 'tf-8-no-excluye' },
      { q: 'Al final del artículo 16 de la Ley, ¿qué verbo trae el impreso?', o: ['«emitan»', '«omitan»', '«admitan»', '«remitan»'], a: 1, ensaya: 'tf-omitan' },
      { q: 'Un niño de cinco años, ¿en qué nivel está por su edad de referencia?', o: ['en la educación inicial', 'en la Educación Superior', 'en la Educación Pre-básica', 'en ninguno'], a: 2, ensaya: 'pr-prebasica-edades' }
    ],
    pareados: {
      intro: '<p>Una cada artículo con lo que diría alguien que lo está aplicando o leyendo. Las frases son nuestras, no de las normas.</p>',
      columnaA: 'Columna A · El artículo',
      columnaB: 'Columna B · Lo que alguien dice',
      anchoA: '40%',
      pares: [
        { term: 'Numeral 1 del artículo 7 del Reglamento de Centros', def: '«Lo primero que anoto: quién administra el centro.»', ensaya: 'pr-administracion' },
        { term: 'Numeral 7 del artículo 7 del Reglamento de Centros', def: '«Lo último que anoto: si mis educandos vienen al aula o estudian por pantalla.»', ensaya: 'pr-forma-entrega' },
        { term: 'Artículo 11 del Reglamento de Centros', def: '«A mi aldea llega el bus todo el año: la carretera no se cierra con las lluvias.»', ensaya: 'pr-facilidades' },
        { term: 'Inciso c) del artículo 140 del Reglamento General', def: '«Yo lo copio como está: aquí el proyecto se llama Institucional.»', ensaya: 'cp-institucional' },
        { term: 'Artículo 7 de la Ley', def: '«A esta escuela la sostiene el Estado: eso está garantizado.»', ensaya: 'cp-financiamiento' },
        { term: 'Artículo 16 de la Ley', def: '«Otra vez fin de mes: toca decir cuánto se trabajó.»', ensaya: 'cp-mensualmente' },
        { term: 'Artículo 23 de la Ley', def: '«Al graduarme podré trabajar o seguir estudiando.»', ensaya: 'mc-media-proposito' },
        { term: 'Artículo 8 del Reglamento de Centros', def: '«Este colegio lo fundé yo, con autorización.»', ensaya: 'mc-no-gubernamental-funda' },
        { term: 'Artículo 15 del Reglamento de Centros', def: '«El horario de trabajo de mi centro no lo decidí yo: lo aprobó la Departamental.»', ensaya: 'mc-quien-aprueba-jornada' },
        { term: 'Artículo 22 de la Ley', def: '«Me faltan dos años para terminar los nueve.»', ensaya: 'cp-basica-nueve' }
      ]
    }
  },

  felicitacion: '🏅 <b>Ya conoce las tres normas con las palabras del impreso.</b> Sabe cómo se organiza el sistema, cómo se clasifica un centro, quién lo gobierna, qué dice la gratuidad y cuántos días tiene el año.',

  notaDocente: 'esta ficha acompaña a la misión «Ley Fundamental de Educación, su Reglamento General y el Reglamento de Centros Educativos», de las Misiones del maestro de M.E.T.A.S, y solo la ve el maestro registrado. Todo lo que afirma sale de tres fuentes, leídas página por página en diciembre de 2026: la Ley Fundamental de Educación (Decreto No. 262-2011, publicado en La Gaceta No. 32,754 del 22 de febrero de 2012), su Reglamento General (Acuerdo Ejecutivo No. 1358-SE-2014) y el Reglamento de Centros Educativos (Acuerdo Ejecutivo No. 1361-SE-2014), los dos publicados en La Gaceta No. 33,533 del 17 de septiembre de 2014. Las páginas que se citan son las hojas del PDF que guarda la plataforma, no el pie de La Gaceta. Las diferencias de redacción entre los impresos se copiaron como están. La Ley no escribe «el director»: habla de la Dirección del centro educativo. Esta ficha no dice cómo se organiza el Consejo de Maestros ni cómo se forma el Gobierno Escolar, porque estas normas no lo imprimen, y no dice si tuvieron reformas después. No sustituye a la convocatoria oficial del concurso. El centro y las personas de la práctica son inventados.'
};
