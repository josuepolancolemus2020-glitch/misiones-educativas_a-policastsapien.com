/* ============================================================
   M.E.T.A.S · Misión Publicidad y propaganda · el bloque de su ficha
   ------------------------------------------------------------
   De aquí sale `fichas/ficha-publicidad-propaganda.html`. La arma
   `node _dev/arma-ficha.js media-publicidad-propaganda`; la ficha no se
   edita a mano. La forma del bloque está en `_privado/PLANTILLA-FICHAS.md`.

   ► ARMADA el 5 de diciembre de 2026, con su QR
     (`img/qr-mision-publicidad-propaganda.png`). La misión la enlaza
     desde Recursos. Si se cambia este bloque, se vuelve a armar y se
     miden sus hojas otra vez (`node _dev/verifica-ficha-paginas.js`).

   ► La página de la misión NO carga este archivo: el alumno no lo
     descarga. Solo lo lee el armador.

   ► SIN GRADO NI NIVEL. Es la regla de Josué del 2 de diciembre de
     2026: ni la pantalla ni la hoja dicen para qué grado o modalidad
     son. Por eso este bloque no trae `nivel` y la nota al docente manda
     a la pestaña Recursos de la misión, que es el único sitio que lo
     dice, con la página impresa y la hoja del PDF de cada apartado.

   ► LA PRÁCTICA NO ES EL EXAMEN. Cada pregunta de «Ponte a Prueba»
     ensaya un dato que el examen pregunta (`ensaya` es la `k` de ese
     dato en `contenido.js`), pero con otra pregunta:
       · el completar parte de una escena y no de la definición;
       · el verdadero o falso vuelto del revés;
       · otro mensaje inventado para cada selección;
       · pareados de aplicar: el término se une con lo que diría alguien
         en esa situación, no con su definición.
     Las 40 ensayan, una por una, las 40 del banco de las formas 1 a 30.
     Lo vigila `_dev/verifica-ficha-no-copia-examen.js`.

   ► Tres cuidados, que son los del examen:
       · la respuesta de un completar no está escrita en ningún otro
         lugar de la práctica, y cada completar tiene una sola;
       · «publicidad» y «propaganda» van solo en las opciones de la
         selección y en la Columna A de los pareados;
       · en la selección la correcta está repartida entre las letras.

   ► TODO ES NUESTRO. Los anuncios, los lemas, las marcas, los partidos
     y las personas se escribieron para la misión: no existen ni citan a
     nadie. Las definiciones son redacción nuestra, las mismas de la
     guía de la misión. La única que no es nuestra es la de
     falsificación profunda: se copia tal cual de
     `js/data/ia-conceptos.js` (lo compara
     `_dev/verifica-publicidad-propaganda.js`). Lo pendiente de fuente
     está anotado en la cabecera de `contenido.js` y, para el docente,
     en Recursos.

   ► LA HOJA 6 ES DE TRABAJO. Es lo que la misión pide entregar: el plan
     de la campaña, los renglones para el guion o la cuña y el recuadro
     para el boceto del afiche. Lleva renglones altos, para letra de
     mano, y se puede fotocopiar sola. No pide ningún dato personal: la
     firma de la campaña es un nombre inventado.
   ============================================================ */
const FICHA = {
  archivo: 'ficha-publicidad-propaganda',
  mision: 'Publicidad y propaganda',
  asignatura: 'Español',
  tema: 'En qué se distinguen la publicidad y la propaganda, las partes de un anuncio, cómo convence un mensaje, la propaganda política, los estereotipos, los medios y la lectura crítica. Con el plan de tu campaña ética',
  qr: 'qr-mision-publicidad-propaganda.png',

  estilos: `
  /* Dos textos, uno al lado del otro */
  .dos { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; text-align: left; }
  .dos > div { border-radius: 8px; padding: 6px 10px; font-size: 10pt; border: 1.5px solid var(--linea); background: #fff; }
  .dos b { display: block; font-size: 10pt; margin-bottom: 2px; color: var(--materia-osc); }
  /* Un anuncio de ejemplo: cada pieza en su renglón, con su nombre en
     negrita, y al pie la marca de que el ejemplo es nuestro */
  .dialogo { border-left: 4px solid var(--materia); background: var(--papel); border-radius: 0 8px 8px 0; padding: 5px 12px; margin: 5px 0; font-size: 10pt; break-inside: avoid; }
  .dialogo i { display: block; font-style: normal; }
  .dialogo i b { color: var(--materia-osc); }
  .dialogo small { display: block; font-size: 9pt; font-weight: 700; color: var(--gris); margin-top: 2px; }
  /* Los renglones donde el alumno escribe: altos, para letra de mano */
  .renglones { margin: 4px 0; }
  .renglones div { display: flex; align-items: flex-end; gap: 6px; height: 9mm; font-size: 9.5pt; font-weight: 700; color: var(--gris); }
  .renglones div::after { content: ''; flex: 1; border-bottom: 1.5px solid var(--gris); }
  /* El recuadro para dibujar el boceto del afiche */
  .boceto { height: 58mm; border: 1.5px dashed var(--gris); border-radius: 9px; margin: 4px 0; padding: 4px 10px; font-size: 9.5pt; font-weight: 700; color: var(--gris); break-inside: avoid; }
  @media print { .dos > div, .dialogo { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`,

  objetivos: [
    'Distinguir la <strong>publicidad</strong> de la <strong>propaganda</strong> por lo que cada una quiere de ti.',
    'Reconocer las <strong>partes de un anuncio</strong> (eslogan, imagen, color, sonido, mensaje y firma) y cómo <strong>persuade</strong> un mensaje.',
    'Leer la <strong>propaganda política</strong> con las mismas preguntas para todos.',
    'Detectar un <strong>estereotipo</strong> en un anuncio y reescribirlo con <strong>lenguaje respetuoso</strong>.',
    'Hacer una <strong>lectura crítica</strong>: ¿quién lo paga?, ¿qué quiere de mí?, ¿qué no dice?, ¿quién lo hizo y cómo lo compruebo?',
    'Crear una <strong>campaña ética</strong> con materiales sencillos: un afiche, una cuña o un guion.'
  ],

  hojas: [
    /* ───────── Hoja 1 ───────── */
    [
      { objetivos: true },
      { h2: '📣 1. Publicidad y propaganda' },
      { p: 'Cada día te llegan mensajes que alguien hizo para que <strong>compres</strong> algo, <strong>apoyes</strong> algo o <strong>hagas</strong> algo. Un <strong>anuncio</strong> es un mensaje breve que da a conocer un producto, un servicio o una idea. La publicidad y la propaganda quieren convencerte y pueden usar las mismas herramientas (una frase pegajosa, un dibujo, una melodía). Se distinguen por <strong>lo que quieren de ti</strong>.' },
      { tabla: { cab: ['', '¿Qué quiere de ti?', 'Ejemplo nuestro'], filas: [
        ['🛒 Publicidad', 'Que COMPRES un producto o PAGUES un servicio. La paga quien vende: una fábrica o la pulpería de la esquina.', '«Jugo Tamarindín, el sabor de tu recreo. Pídelo en la pulpería.»'],
        ['📢 Propaganda', 'Que APOYES una idea, una causa o a un grupo. No vende nada: pide tu voto, tu firma, tu ayuda o tu manera de pensar.', '«Cada gota cuenta. Cierra la llave mientras te enjabonas.»']
      ] } },
      { caja: 'truco', html: '🧠 <b>La pregunta que las separa:</b> ¿qué quiere este mensaje de mí? Si quiere que pagues, es publicidad. Si quiere que apoyes, es propaganda. Y si solo da un dato («Mañana no hay agua de ocho a doce»), no es ninguna de las dos: informa.' },
      { caja: 'idea', html: '💡 <b>Ojo:</b> no todos los libros trazan esta raya en el mismo lugar. Algunos llaman «publicidad institucional» o «campaña social» al mensaje de una institución que no vende nada. Si tu docente usa esos nombres, valen. La publicidad que anuncia productos para venderlos se llama <strong>comercial</strong>.' }
    ],

    /* ───────── Hoja 2 ───────── */
    [
      { h2: '🧩 2. Las partes de un anuncio', pegado: true },
      { tabla: { cab: ['', 'Qué es'], filas: [
        ['✨ Eslogan', 'La frase corta y pegajosa que resume lo que se quiere decir. Entre más corta, mejor se recuerda.'],
        ['🖼️ Imagen', 'La fotografía o el dibujo. Es lo primero que se mira.'],
        ['🎨 Color', 'El del fondo y el de las letras. Llama la atención y da un ánimo.'],
        ['🔊 Sonido', 'Lo que se oye: melodías, voces, ruidos. En la radio es casi todo.'],
        ['💬 Mensaje', 'Lo que el anuncio dice y lo que PIDE HACER: «pídelo», «únete», «cierra la llave».'],
        ['✍️ Firma', 'El nombre de quien responde por el anuncio. Suele ir al pie, a veces con un logotipo: el dibujo o las letras que identifican a una marca.']
      ] } },
      { html: `<div class="dialogo"><i><b>Imagen:</b> un bote volteado y un zancudo tachado.</i><i><b>Color:</b> fondo amarillo y letras negras, gruesas.</i><i><b>Eslogan:</b> «Barrio sin criaderos»</i><i><b>Lo que pide hacer:</b> «Voltea hoy los botes con agua.»</i><i><b>Firma:</b> Comité de salud de la colonia Las Brisas</i><small>Ejemplo nuestro. Es un afiche: por eso no tiene sonido.</small></div>` },
      { caja: 'truco', html: '🧠 <b>Un buen anuncio</b> es breve y tiene originalidad: no se parece a ningún otro. Con letras gruesas y pocas palabras se lee desde lejos.' },
      { h2: '🎯 3. La comunicación persuasiva' },
      { p: '<strong>Persuadir</strong> es convencer a alguien de pensar o de hacer algo. Lo que un mensaje busca lograr (informar, convencer, entretener) es su <strong>intención comunicativa</strong>. Un <strong>texto persuasivo</strong> es un escrito hecho para convencer a quien lo lee. En la comunicación persuasiva siempre hay:' },
      { tabla: { cab: ['', 'Qué es', 'Ejemplo nuestro'], filas: [
        ['🗣️ Emisor', 'Quien manda el mensaje y quiere convencer.', 'El taller El Tornillo Fiel.'],
        ['💬 Mensaje', 'Lo que dice, armado con sus recursos.', '«Revisamos tu moto en una hora.»'],
        ['📻 Medio', 'Por dónde llega.', 'La radio de la mañana.'],
        ['👥 Destinatario', 'La persona a quien va dirigido. También se le dice «el público».', 'Quienes van al trabajo en moto.']
      ] } }
    ],

    /* ───────── Hoja 3 ───────── */
    [
      { h2: '🧲 4. Cuatro maneras de convencer', pegado: true },
      { p: 'Para persuadir, un mensaje <strong>apela</strong> a algo de ti, es decir, le habla a una parte de ti. Los ejemplos son nuestros.' },
      { tabla: { cab: ['Apela…', 'Cómo lo hace', 'Suena así'], filas: [
        ['🧠 A la razón', 'Da un dato o una ventaja que se puede comprobar.', '«Gasta la mitad de luz.»'],
        ['❤️ A la emoción', 'Despierta un sentimiento.', '«El sabor de la casa de la abuela.»'],
        ['🤝 A la pertenencia', 'Te invita a ser parte de un grupo.', '«Todo el barrio ya vino. Solo faltas tú.»'],
        ['⏰ A la urgencia', 'Te mete prisa.', '«Solo este fin de semana.»']
      ] } },
      { caja: 'regla', html: '⚡ <b>Emocionar no es engañar.</b> El problema empieza cuando la emoción o la prisa se usan para que no pienses. Si un mensaje te apura, esa es la señal para detenerte.' },
      { h2: '🗳️ 5. La propaganda política' },
      { p: 'La <strong>propaganda política</strong> busca votos o apoyo para un partido, un movimiento o un candidato. La que pide el voto antes de una elección se llama <strong>electoral</strong>. Influye en la sociedad: puede dar a conocer lo que propone cada quien y animar a participar, y puede hacer daño cuando insulta, mete miedo o divide.' },
      { html: `<div class="dialogo"><i><b>Una manta:</b> «Con el Partido Colmena, Valle Sereno avanza.»</i><i><b>Otra manta, enfrente:</b> «Movimiento Aurora: ahora le toca a la gente.»</i><small>Ejemplo nuestro: los dos grupos y el municipio son inventados. Las dos frases suenan bien y ninguna dice qué va a hacer ni cómo.</small></div>` },
      { tabla: { cab: ['La pregunta', 'Por qué'], filas: [
        ['❓ ¿Qué propone?', 'Busca la propuesta detrás del lema y de la foto.'],
        ['🛠️ ¿Cómo lo va a lograr?', 'Una promesa sin plan ni presupuesto es solo una frase.'],
        ['🔁 ¿Lo repite o lo demuestra?', 'Que algo se repita muchas veces no lo vuelve verdad.'],
        ['⚖️ ¿Qué dice el otro lado?', 'Oye a todos con las mismas preguntas antes de decidir.']
      ] } },
      { caja: 'idea', html: '💡 Esta ficha no está a favor ni en contra de ningún partido: enseña a preguntar, y las preguntas son las mismas para todos.' }
    ],

    /* ───────── Hoja 4 ───────── */
    [
      { h2: '🚫 6. Estereotipos y lenguaje respetuoso', pegado: true },
      { p: 'Un <strong>estereotipo</strong> es una idea fija y simplificada sobre todo un grupo de personas. La <strong>discriminación</strong> es el trato de desprecio hacia alguien por el grupo al que pertenece. Un anuncio que repite un estereotipo ayuda a que ese trato parezca normal.' },
      { tabla: { cab: ['Tipo', 'Qué hace'], filas: [
        ['👫 De género', 'Reparte papeles fijos a mujeres y a hombres. Tratar como inferior a alguien por ser mujer o por ser hombre es SEXISMO.'],
        ['🌎 Étnico', 'Rebaja a un pueblo por su origen, su lengua o su aspecto. Despreciar a alguien por su origen o por el color de su piel es RACISMO.'],
        ['🕊️ Religioso', 'Ridiculiza a las personas por su fe, o las presenta como raras o peligrosas.']
      ] } },
      { html: `<div class="dos">
        <div><b>✗ Con estereotipo</b>«Aceite Doña Olla: para que ella cocine rico.»</div>
        <div><b>✓ Con respeto</b>«Aceite Doña Olla: para cocinar rico en casa.»</div>
      </div>` },
      { caja: 'truco', html: '🧠 <b>Para revisar un anuncio:</b> ¿alguien queda fuera o rebajado? Si la respuesta es sí, se reescribe. «Era broma» no lo arregla. Ayudan la <strong>tolerancia</strong> (respetar las ideas de otros aunque no se compartan) y la <strong>empatía</strong> (ponerse en el lugar de la otra persona).' },
      { h2: '📻 7. Los medios' },
      { tabla: { cab: ['Medio', 'Lo suyo'], filas: [
        ['📰 Prensa escrita', 'Periódicos y revistas que se imprimen. Se lee, y se puede volver a leer con calma.'],
        ['📻 Radio', 'Solo se oye: no se ve nada. El anuncio pasa y se va. El anuncio breve de radio se llama CUÑA.'],
        ['📺 Televisión', 'Se ve y se oye a la vez, en una pantalla, en casa.'],
        ['🌐 Internet', 'Se ve, se oye, y la gente puede contestar, comentar y compartir al instante.'],
        ['🛣️ La calle', 'Afiches, mantas, rótulos y VALLAS: anuncios muy grandes que se ven desde la carretera.']
      ] } },
      { caja: 'idea', html: '📱 <b>En las redes sociales</b>, un <strong>influenciador</strong> es una persona con muchos seguidores a la que una empresa le paga para que recomiende un producto. Si lo recomienda porque le pagaron, es publicidad, aunque parezca el consejo de un amigo. Pregúntate: «¿le pagan por recomendarlo?».' }
    ],

    /* ───────── Hoja 5 ───────── */
    [
      { h2: '🔎 8. Lectura crítica: tres preguntas', pegado: true },
      { p: 'Leer con ojo crítico no es desconfiar de todo: es <strong>preguntarle</strong> al mensaje.' },
      { tabla: { cab: ['La pregunta', 'Qué buscas', 'Con «Academia Rayo: aprende inglés en un mes. ¡Inscríbete ya!» (ejemplo nuestro)'], filas: [
        ['1. ¿Quién lo paga?', 'Quién firma y qué gana.', 'La academia.'],
        ['2. ¿Qué quiere de mí?', 'Mi dinero, mi voto, mi firma, mi tiempo, mis datos.', 'Que me inscriba y pague.'],
        ['3. ¿Qué no dice?', 'El precio completo, las condiciones, lo que puede salir mal.', 'Cuánto cuesta, cuántas horas son y qué se alcanza a aprender en un mes.']
      ] } },
      { h2: '🤖 9. Inteligencia Artificial y anuncios' },
      { p: 'Hoy una máquina puede fabricar la foto, la voz o el video de una persona que nunca dijo ni hizo eso, y no siempre trae un aviso que lo diga. <strong>Falsificación profunda:</strong> Foto, audio o video hechos con Inteligencia Artificial para que parezcan de una persona real. En inglés, deepfake. Sirven para estafar, humillar y desinformar.' },
      { caja: 'regla', html: '⚡ <b>La cuarta pregunta: ¿quién lo hizo y cómo lo compruebo?</b> 1) ¿De dónde viene: de la cuenta oficial de esa persona o reenviado sin dueño? 2) ¿Quién más lo dice? Busca el dato en otra fuente que responda. 3) ¿Qué me pide? Si pide dinero, datos o que lo reenvíes ya, detente y pregunta a una persona de confianza.' },
      { caja: 'idea', html: '📰 <b>Otro disfraz: la publicidad con forma de noticia.</b> Tiene titular y parece informar, pero nombra un producto una y otra vez y termina con «pídalo ya». No se trata de tener miedo: se trata de comprobar antes de creer y antes de compartir.' },
      { h2: '🎨 10. Crear una campaña ética' },
      { tabla: { cab: ['Paso', 'Qué se hace'], filas: [
        ['1. Idea', 'Qué quieres lograr, a quién le hablas y con qué eslogan.'],
        ['2. Boceto', 'El dibujo rápido o el primer borrador, para ensayar la idea antes del trabajo final.'],
        ['3. Prueba', 'Muéstraselo a unos compañeros y oye qué entendieron.'],
        ['4. Mejora', 'Corrige lo que no quedó claro y haz la versión final.']
      ] } },
      { caja: 'truco', html: '🤝 <b>Ética</b> quiere decir convencer sin trampa: decir la verdad, no prometer lo que no se puede cumplir, no burlarse de nadie, no copiar y decir quién firma. <b>Formatos:</b> un <strong>afiche</strong> (hoja grande, con imagen y pocas palabras, que se pega a la vista), una <strong>cuña</strong> de 20 segundos o un <strong>guion</strong> de 30 (la hoja que dice, renglón por renglón, qué se ve y qué se oye).' }
    ],

    /* ───────── Hoja 6: el trabajo del alumno ───────── */
    [
      { h2: '✒️ 11. Taller: el plan de tu campaña', pegado: true },
      { p: 'Escoge una <strong>causa de tu comunidad</strong> o inventa un <strong>emprendimiento</strong>. No escribas nombres de personas: la firma es un nombre inventado para tu equipo.' },
      { html: `<div class="renglones"><div>Causa o emprendimiento inventado:</div><div>A quién le hablo:</div><div>Qué quiero que haga:</div><div>Mi eslogan (ocho palabras o menos):</div><div>Quién firma (nombre inventado):</div></div>` },
      { h2: '🎬 12. Taller: tu cuña de 20 segundos o tu guion de 30' },
      { p: 'Escribe lo que se oye y, si es guion, también lo que se ve. Después léelo en voz alta con un reloj.' },
      { html: `<div class="renglones"><div>1.</div><div>2.</div><div>3.</div><div>4.</div><div>5.</div><div>6.</div></div>` },
      { h2: '🖼️ 13. Taller: el boceto de tu afiche' },
      { html: `<div class="boceto">Dibuja aquí, a lápiz: la imagen, el eslogan, lo que pides hacer y la firma.</div>` },
      { caja: 'idea', html: '✅ <b>Antes de entregarlo, revisa:</b> ☐ todo lo que digo es cierto · ☐ nadie queda fuera ni rebajado · ☐ el eslogan es mío · ☐ dice quién firma · ☐ lo probé con tres compañeros y lo mejoré. Te basta con papel, lápices de color y cartulina reciclada; si hay un celular, sirve para grabar.' }
    ],

    /* ───────── Hoja 7: la práctica ───────── */
    [
      { h2: '✍️ 14. ¡Ponte a Prueba! Actividades' },
      { practica: 'completar' },
      { practica: 'vf' },
      { practica: 'seleccion', hasta: 1 }
    ],

    /* ───────── Hoja 8 ───────── */
    [
      { practica: 'seleccion', desde: 2 }
    ],

    /* ───────── Hoja 9 ───────── */
    [
      { practica: 'pareados' },
      { felicitacion: true },
      { rubrica: true }
    ]
  ],

  practica: {
    completar: [
      { q: 'Doña Lupe pinta en su portón «Se venden tortillas». Lo que ella quiere lograr con ese rótulo es su ___ comunicativa.', a: 'intención', ensaya: 'cp-intencion' },
      { q: 'El comité pintó su manta con fondo amarillo y letras negras para que se viera de lejos. Escogió con cuidado el ___.', a: 'color', ensaya: 'cp-color' },
      { q: 'En el anuncio de la feria que pasa por la emisora se oye un cohete y luego una banda. Son el ___ del anuncio.', a: 'sonido', ensaya: 'cp-sonido' },
      { q: 'Para su campaña, el grado usó la emisora local, el mural y un grupo de mensajes. Usó tres ___ distintos.', a: 'medios', ensaya: 'cp-medios' },
      { q: 'Una manta pide el voto para una candidata inventada. No vende nada: su mensaje es ___.', a: 'político', ensaya: 'cp-politica' },
      { q: 'Antes de creer en un anuncio, Dania busca quién lo firma y qué se calla. Dania hace una lectura ___.', a: 'crítica', ensaya: 'cp-critica' },
      { q: '«Herramientas Roble: solo para hombres fuertes.» Ese anuncio inventado rebaja por motivo de ___.', a: 'género', ensaya: 'cp-genero' },
      { q: 'Un anuncio inventado disfraza a un actor para reírse de la ropa de un pueblo indígena. Esa burla es de tipo ___.', a: 'étnico', ensaya: 'cp-etnico' },
      { q: 'Antes de pintar la cartulina, Josselyn traza a lápiz, en una hoja, dónde irá cada cosa. Ese primer trazo es su ___.', a: 'boceto', ensaya: 'cp-boceto' },
      { q: 'En el cartel de la campaña hay un dibujo de un río con peces. Ese dibujo es la ___ del cartel.', a: 'imagen', ensaya: 'cp-imagen' }
    ],
    vf: [
      { q: 'Una campaña para cuidar el bosque no puede llevar música ni dibujos: eso es solo para los anuncios que venden.', a: false, ensaya: 'tf-mismas-herramientas' },
      { q: 'Un mensaje puede querer convencerte sin venderte nada: por ejemplo, de que cuides el agua.', a: true, ensaya: 'tf-propaganda-no-vende' },
      { q: 'Una frase de cuatro o cinco palabras se recuerda mejor que un párrafo entero.', a: true, ensaya: 'tf-frase-larga' },
      { q: 'Da lo mismo quién firma un anuncio: lo único que importa es que sea bonito.', a: false, ensaya: 'tf-quien-paga' },
      { q: 'Los mensajes de los partidos no cambian nada en lo que piensa o hace la gente.', a: false, ensaya: 'tf-influye-en-la-sociedad' },
      { q: 'Un chiste en un anuncio también puede ofender a un grupo de personas.', a: true, ensaya: 'tf-burla-en-broma' },
      { q: 'Un anuncio para la emisora puede apoyarse en una buena fotografía.', a: false, ensaya: 'tf-radio-no-se-ve' },
      { q: 'Si alguien famoso en las redes recomienda un producto, seguro lo hace solo porque le gusta.', a: false, ensaya: 'tf-recomendacion-pagada' },
      { q: 'Hoy se puede fabricar un video en el que una persona parece decir algo que nunca dijo.', a: true, ensaya: 'tf-video-real' },
      { q: 'Una campaña honrada anuncia solo lo que el producto de verdad puede hacer.', a: true, ensaya: 'tf-prometer-de-mas' }
    ],
    seleccion: [
      { q: 'Un rótulo dice: «Lavandería Burbuja: tu ropa limpia en una tarde». ¿Qué busca ese rótulo?', o: ['que firmes por una causa', 'que votes por alguien', 'que pagues por un servicio', 'solo avisar un horario'], a: 2, ensaya: 'mc-sit-galletas' },
      { q: 'Un volante dice: «Vota por la planilla Roble para el patronato. ¡Calles con luz!». ¿Qué clase de mensaje es?', o: ['publicidad', 'carta', 'noticia', 'propaganda'], a: 3, ensaya: 'mc-sit-union' },
      { q: '«Colegio sin ruido: baja la voz en los pasillos.» ¿Qué parte del mensaje te pide hacer algo?', o: ['«Colegio sin ruido»', '«baja la voz en los pasillos»', 'los dos puntos', 'ninguna de las dos'], a: 1, ensaya: 'mc-que-pide-hacer' },
      { q: 'Una tienda de útiles pasa su anuncio por la emisora justo antes de que empiecen las clases. ¿A quiénes quiere llegarles?', o: ['los locutores', 'las familias que van a comprar útiles', 'los dueños de la emisora', 'otras tiendas'], a: 1, ensaya: 'mc-sit-hojitas' },
      { q: 'Un candidato inventado promete «empleo para todos los jóvenes». ¿Cuál es la mejor pregunta para él?', o: ['«¿Con qué plan y en cuánto tiempo?»', '«¿De qué tamaño es su manta?»', '«¿Cuántas canciones tiene su campaña?»', '«¿Quién le tomó la foto?»'], a: 0, ensaya: 'mc-pregunta-a-la-promesa' },
      { q: 'Un anuncio dice: «Carritos Turbo: el regalo que todo niño varón quiere». ¿Cuál versión no deja fuera a nadie?', o: ['«Carritos Turbo: para niños valientes»', '«Carritos Turbo: los niños primero»', '«Carritos Turbo: cosa de hombres»', '«Carritos Turbo: el regalo para quien ama la velocidad»'], a: 3, ensaya: 'mc-reescribe-escoba' },
      { q: 'El grado quiere que la gente pueda responder a su campaña y pasarla a otros en el momento. ¿Dónde le conviene publicarla?', o: ['en un rótulo de madera', 'en una hoja pegada en el mural', 'en una red social', 'en el periódico impreso'], a: 2, ensaya: 'mc-donde-se-comenta' },
      { q: '«Gimnasio Titán: inscríbete gratis.» El anuncio calla que después hay que pagar cada mes. ¿Con qué pregunta se descubre?', o: ['«¿qué no dice?»', '«¿qué letra usa?»', '«¿quién sale en la foto?»', '«¿qué música tiene?»'], a: 0, ensaya: 'mc-que-no-dice' },
      { q: 'Tu equipo terminó el primer borrador de su anuncio. ¿Cómo saben si la gente lo entiende?', o: ['lo imprimen en grande', 'lo guardan hasta el día de la entrega', 'se lo leen a otro equipo y le preguntan qué entendió', 'le agregan más dibujos'], a: 2, ensaya: 'mc-probar-con-companeros' },
      { q: 'Te llega un audio de una locutora conocida (inventada): hay que depositar para «reclamar tu premio». ¿Qué haces primero?', o: ['depositas antes de que se acabe', 'lo reenvías a tu familia', 'contestas con tus datos', 'compruebas en su programa o en su cuenta oficial si ella lo dijo'], a: 3, ensaya: 'mc-foto-del-futbolista' }
    ],
    pareados: {
      intro: '<p>Une cada término con lo que diría alguien en esa situación. Las frases son nuestras.</p>',
      columnaA: 'Columna A · El término',
      columnaB: 'Columna B · Lo que alguien dice',
      anchoA: '30%',
      pares: [
        { term: 'Publicidad', def: '«Lleve tres jabones y pague dos, solo en la tienda La Esquina.»', ensaya: 'pr-publicidad' },
        { term: 'Propaganda', def: '«Firma para que arreglen el puente: es de todos.»', ensaya: 'pr-propaganda' },
        { term: 'Eslogan', def: '«Nuestra frase será: "Sembrar hoy, respirar mañana". Va al final de todo.»', ensaya: 'pr-eslogan' },
        { term: 'Estereotipo', def: '«Dicen que todos los de ese pueblo son iguales.»', ensaya: 'pr-estereotipo' },
        { term: 'Emisor', def: '«Este anuncio lo mandamos hacer nosotros, los de la panadería.»', ensaya: 'pr-emisor' },
        { term: 'Destinatario', def: '«Ese cartel está pensado para nosotros, los que vamos en bus.»', ensaya: 'pr-destinatario' },
        { term: 'Persuadir', def: '«Voy a lograr que mis vecinos quieran barrer su acera.»', ensaya: 'pr-persuadir' },
        { term: 'Cuña de radio', def: '«Tenemos veinte segundos al aire: una voz, música y un efecto.»', ensaya: 'pr-cuna' },
        { term: 'Afiche', def: '«Lo pegamos en la pared de la pulpería: un dibujo grande y cinco palabras.»', ensaya: 'pr-afiche' },
        { term: 'Discriminación', def: '«A ella no la atendieron por llevar el traje de su pueblo.»', ensaya: 'pr-discriminacion' }
      ]
    }
  },

  felicitacion: '🏅 <b>¡Felicidades! Has completado la Misión Publicidad y propaganda.</b> Ahora sabes que ningún anuncio está ahí por casualidad: distingues la publicidad de la propaganda, reconoces el eslogan, la imagen, el color y el sonido, le haces a cada mensaje sus preguntas y no dejas pasar un estereotipo. Y ya tienes el plan de tu campaña. Lo que sigue es hacerla, con honradez.',

  rubrica: {
    filas: [
      ['Copió los contenidos de este material en su cuaderno de Español.', 'Tarea en el hogar'],
      ['Resolvió la sección «Ponte a Prueba» directamente en esta ficha.', 'Tarea en el aula, un día antes del examen'],
      ['Creó su campaña ética (afiche, cuña o guion) siguiendo los cuatro pasos: idea, boceto, prueba y mejora (hoja 6).', 'Tarea en el hogar y trabajo en el aula'],
      ['Prueba impresa realizada en el aula.', 'Evaluación en el aula']
    ],
    nota: 'Recuerde que ya aprendió a sacar el promedio: sume el total del valor obtenido y divídalo entre cuatro. El resultado será su nota final. Perderá puntos si no completa el trabajo, si su letra no es legible o si escribe con faltas de ortografía.'
  },

  notaDocente: 'esta ficha está basada en el contenido interactivo de la plataforma M.E.T.A.S «Misión Publicidad y propaganda». La hoja no dice a qué año ni a qué modalidad va dirigida, para que una misma fotocopia sirva en cualquier aula: eso, los apartados del programa oficial de donde sale el contenido (con su página impresa y su hoja del PDF), lo que añadió la plataforma y lo que queda pendiente de fuente están en la misión, en la pestaña Recursos (tarjetas «Para el docente» y «Referencia curricular y bibliografía»). Todos los anuncios, los lemas, las marcas, los partidos y las personas de los ejemplos son inventados. La raya entre publicidad y propaganda es redacción de la plataforma: si usted enseña «publicidad institucional» o «campaña social», vale. La hoja 6 es de trabajo y se puede fotocopiar sola: la campaña no tiene una sola respuesta correcta. Valore que diga la verdad, que no rebaje a nadie, que el eslogan sea propio y que se haya probado y mejorado. En el completar 5 también vale «política».'
};
