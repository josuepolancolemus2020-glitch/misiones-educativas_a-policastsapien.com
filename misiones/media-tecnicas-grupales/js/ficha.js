/* ============================================================
   M.E.T.A.S · Misión Técnicas grupales y entrevista · el bloque de su ficha
   ------------------------------------------------------------
   De aquí sale `fichas/ficha-tecnicas-grupales.html`. La arma
   `node _dev/arma-ficha.js media-tecnicas-grupales`; la ficha no se
   edita a mano. La forma del bloque está en `_privado/PLANTILLA-FICHAS.md`.

   ► ARMADA el 3 de diciembre de 2026, con su QR
     (`img/qr-mision-tecnicas-grupales.png`). La misión la enlaza desde
     Recursos. Si se cambia este bloque, se vuelve a armar y se miden
     sus hojas otra vez (`node _dev/verifica-ficha-paginas.js`).

   ► La página de la misión NO carga este archivo: el alumno no lo
     descarga. Solo lo lee el armador.

   ► SIN GRADO NI NIVEL. Es la regla de Josué del 2 de diciembre de
     2026: ni la pantalla ni la hoja dicen para qué grado o modalidad
     son. Por eso este bloque no trae `nivel` y la nota al docente manda
     a la pestaña Recursos de la misión, que es el único sitio que lo
     dice.

   ► LA PRÁCTICA NO ES EL EXAMEN. Cada pregunta de «Ponte a Prueba»
     ensaya un dato que el examen pregunta (`ensaya` es la `k` de ese
     dato en `contenido.js`), pero con otra pregunta:
       · el completar parte de una escena (Karla y don Julio, Luis y
         doña Marta) y no de la definición;
       · el verdadero o falso vuelto del revés;
       · otra situación para cada técnica y otras preguntas abiertas y
         cerradas;
       · pareados de aplicar: el término se une con lo que diría alguien
         en esa situación, no con su definición.
     Las 40 ensayan, una por una, las 40 del banco de las formas 1 a 30.
     Lo vigila `_dev/verifica-ficha-no-copia-examen.js`.

   ► Tres cuidados, que son los del examen:
       · la respuesta de un completar no está escrita en ningún otro
         lugar de la práctica, y cada completar tiene una sola (por eso
         el del consenso ya trae escrita la palabra «acuerdo»);
       · los nombres de las técnicas van en las opciones de la selección
         y en la Columna A de los pareados;
       · en la selección la correcta está repartida entre las letras.

   ► TODO ES NUESTRO. Los diálogos, las guías, las frases de quien
     modera y las personas que hablan (Karla, don Julio, Luis, doña
     Marta, Daniela, Kevin, Sofía) se escribieron para la misión: no
     existen ni citan a nadie. Las definiciones son redacción nuestra,
     las mismas de la guía de la misión. Lo pendiente de fuente (un
     manual de expresión oral, el diccionario de la RAE) está anotado en
     la cabecera de `contenido.js` y, para el docente, en Recursos.

   ► LA HOJA 5 ES DE TRABAJO. Es lo que la misión pide entregar: la guía
     de entrevista del alumno y el plan de su debate o de su mesa
     redonda. Lleva renglones altos, para letra de mano, y se puede
     fotocopiar sola.
   ============================================================ */
const FICHA = {
  archivo: 'ficha-tecnicas-grupales',
  mision: 'Técnicas grupales y entrevista',
  asignatura: 'Español',
  tema: 'La entrevista, el debate, la mesa redonda, el panel y el foro: para qué sirve cada una, quién hace qué, sus pasos, la cortesía y los turnos de palabra. Con tu guía de entrevista y el plan de tu debate',
  qr: 'qr-mision-tecnicas-grupales.png',

  estilos: `
  /* Dos textos, uno al lado del otro */
  .dos { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; text-align: left; }
  .dos > div { border-radius: 8px; padding: 6px 10px; font-size: 10pt; border: 1.5px solid var(--linea); background: #fff; }
  .dos b { display: block; font-size: 10pt; margin-bottom: 2px; color: var(--materia-osc); }
  /* Un diálogo: cada intervención en su renglón, con quien habla en negrita,
     y al pie la marca de que el ejemplo es nuestro */
  .dialogo { border-left: 4px solid var(--materia); background: var(--papel); border-radius: 0 8px 8px 0; padding: 5px 12px; margin: 5px 0; font-size: 10pt; break-inside: avoid; }
  .dialogo i { display: block; font-style: normal; }
  .dialogo i b { color: var(--materia-osc); }
  .dialogo small { display: block; font-size: 9pt; font-weight: 700; color: var(--gris); margin-top: 2px; }
  /* Una lista corta dentro de una caja de borde punteado: la guía de Karla */
  .historia { background: var(--papel); border: 1.5px dashed var(--linea); border-radius: 9px; padding: 6px 12px; margin: 5px 0; font-size: 10pt; break-inside: avoid; }
  .historia b { color: var(--materia-osc); }
  .historia i { display: block; font-style: normal; }
  .historia .cols { columns: 2; column-gap: 14px; margin-top: 2px; }
  .historia small { display: block; font-size: 9pt; font-weight: 700; color: var(--gris); margin-top: 2px; }
  /* Los renglones donde el alumno escribe: altos, para letra de mano */
  .renglones { margin: 4px 0; }
  .renglones div { display: flex; align-items: flex-end; gap: 6px; height: 9mm; font-size: 9.5pt; font-weight: 700; color: var(--gris); }
  .renglones div::after { content: ''; flex: 1; border-bottom: 1.5px solid var(--gris); }
  @media print { .dos > div, .dialogo, .historia { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`,

  objetivos: [
    'Reconocer la <strong>entrevista</strong>, el <strong>debate</strong>, la <strong>mesa redonda</strong>, el <strong>panel</strong> y el <strong>foro</strong>, y decir para qué sirve cada uno.',
    'Explicar qué hace quien <strong>modera</strong>, quienes <strong>participan</strong> y quienes <strong>escuchan</strong>, y seguir los <strong>pasos</strong> de una técnica grupal.',
    'Practicar la <strong>cortesía</strong> y respetar los <strong>turnos de palabra</strong> al conversar y al discutir.',
    'Ordenar las <strong>cuatro etapas</strong> de una entrevista y distinguir las <strong>preguntas abiertas</strong> de las <strong>cerradas</strong>.',
    'Preparar una <strong>guía de entrevista</strong> propia y el <strong>plan</strong> de un debate o de una mesa redonda sobre un tema de tu comunidad.'
  ],

  hojas: [
    /* ───────── Hoja 1 ───────── */
    [
      { objetivos: true },
      { h2: '👥 1. ¿Qué es una técnica grupal?' },
      { p: 'Cuando en una reunión hablan seis a la vez, no faltan ideas: falta <strong>orden</strong>. Una <strong>técnica grupal</strong> es una manera ordenada de conversar o discutir en grupo. Todas tienen cuatro cosas: un <strong>tema</strong> (de qué se habla y para qué), unos <strong>papeles</strong> (quién dirige, quiénes hablan y quiénes escuchan), unos <strong>pasos</strong> (comienzo, parte central y final) y unas <strong>normas</strong> (cortesía y turnos de palabra).' },
      { h2: '🧭 2. Cinco técnicas para hablar en orden' },
      { tabla: { cab: ['', '¿Quiénes hablan?', '¿Para qué sirve?'], filas: [
        ['🎙️ Entrevista', 'DOS: una persona pregunta y la otra responde.', 'Para conseguir información u opiniones de alguien.'],
        ['⚔️ Debate', 'DOS EQUIPOS: uno a favor y otro en contra.', 'Para oír las razones de cada lado antes de decidir.'],
        ['⭕ Mesa redonda', 'UN GRUPO PEQUEÑO, en igualdad y sin bandos.', 'Para mirar un asunto entre varios y sacar conclusiones.'],
        ['🪑 Panel', 'UNOS POCOS INVITADOS que conocen el tema.', 'Para entender un tema desde varios lados.'],
        ['🙋 Foro', 'QUIEN QUIERA DEL PÚBLICO, pidiendo la palabra.', 'Para que todos participen.']
      ] } },
      { caja: 'truco', html: '🧠 <b>Para reconocer una técnica, hazte tres preguntas:</b> ¿quiénes hablan?, ¿hay dos bandos? y ¿quién dirige?' },
      { caja: 'idea', html: '💡 <b>Otra que vas a oír: la asamblea.</b> Es una reunión de personas con un fin común que toman acuerdos entre todas, como la del patronato o la de padres de familia.' }
    ],

    /* ───────── Hoja 2 ───────── */
    [
      { h2: '⚔️ 3. El debate', pegado: true },
      { p: 'El <strong>debate</strong> es una discusión ordenada entre dos posturas contrarias. La <strong>postura</strong> es lo que un equipo piensa y defiende; el <strong>argumento</strong> es cada razón que da para defenderla; la <strong>réplica</strong> es la respuesta que un equipo da a las razones del otro. Hace falta una pregunta que se pueda contestar a favor o en contra.' },
      { html: `<div class="dialogo"><i><b>Daniela (modera):</b> Hoy debatimos si se debe permitir el teléfono en el aula. Cada equipo tiene dos minutos. Empieza el equipo a favor.</i><i><b>Kevin (a favor):</b> Creemos que sí. Con el teléfono buscamos información que el libro no trae.</i><i><b>Sofía (en contra):</b> Pensamos que no. Un mensaje basta para distraerse, y quien se distrae se pierde la explicación.</i><i><b>Daniela:</b> Gracias. Ahora la réplica. Equipo a favor, un minuto.</i><i><b>Kevin:</b> Sofía tiene razón en que distrae. Por eso proponemos usarlo solo cuando el profesor lo indique.</i><small>Ejemplo nuestro. Nadie interrumpe, y la réplica contesta la razón del otro equipo: no ataca a la persona.</small></div>` },
      { h2: '⭕ 4. La mesa redonda, el panel y el foro' },
      { tabla: { cab: ['', 'Cómo es', 'Así empieza quien modera (ejemplo nuestro)'], k: 'normal', filas: [
        ['⭕ Mesa redonda', 'Un grupo pequeño conversa sobre un tema. NADIE DEFIENDE UN BANDO: cada quien aporta lo que sabe. Se organiza por rondas: en cada ronda, todos hablan una vez.', '«Somos seis vecinos y vamos a conversar sobre la cancha del barrio. En la primera ronda, cada uno tiene dos minutos.»'],
        ['🪑 Panel', 'Varias personas que CONOCEN BIEN EL TEMA lo exponen ante un público, cada una desde su experiencia. Cada invitado es un panelista.', '«Hoy hablamos de la basura del barrio con una enfermera, un recolector y una profesora de Ciencias Naturales.»'],
        ['🙋 Foro', 'TODO EL PÚBLICO opina y pregunta, y una persona da la palabra. Suele abrirse después de una charla, una película o un panel.', '«Ya vimos el documental sobre el río. Ahora opinan ustedes. Pidan la palabra levantando la mano.»']
      ] } },
      { caja: 'regla', html: '⚡ <b>No las confundas:</b> en el debate hay <strong>dos bandos</strong> y en la mesa redonda, ninguno. En el panel hablan <strong>los invitados</strong> y en el foro, <strong>el público</strong>.' },
      { caja: 'truco', html: '🧠 <b>Una razón pesa más</b> cuando se apoya en hechos o en ejemplos que cuando solo dice «porque sí». Y no vale más por decirse más fuerte.' }
    ],

    /* ───────── Hoja 3 ───────── */
    [
      { h2: '🎭 5. Quién hace qué: los papeles', pegado: true },
      { tabla: { cab: ['', 'Qué hace'], filas: [
        ['⚖️ Moderador o moderadora', 'Presenta el tema, da la palabra, cuida el tiempo y mantiene el orden. NO TOMA PARTIDO: si apoya a un bando, deja de moderar.'],
        ['🙋 Participantes', 'Exponen, dan sus razones y escuchan. En el panel se llaman panelistas.'],
        ['📝 Secretario o secretaria', 'Anota los acuerdos de la reunión.'],
        ['👥 Público', 'Escucha y, cuando se abre la participación, pregunta u opina.']
      ] } },
      { h2: '🪜 6. Los pasos de una técnica grupal' },
      { tabla: { cab: ['', 'Qué se hace'], filas: [
        ['1. Antes', 'Se escoge el tema, se reparten los papeles, se acuerda el tiempo y CADA QUIEN AVERIGUA sobre el tema.'],
        ['2. Al comenzar', 'Quien modera presenta el tema y a los participantes, y dice las normas antes de que hable el primero.'],
        ['3. La parte central', 'Los participantes hablan por rondas, en el tiempo acordado. Después pregunta el público.'],
        ['4. Al terminar', 'Quien modera resume lo dicho, presenta las conclusiones y agradece.']
      ] } },
      { h2: '🤝 7. Cortesía y turnos de palabra' },
      { p: 'La <strong>cortesía</strong> es el trato amable y respetuoso hacia los demás. El <strong>turno de palabra</strong> es el momento en que le toca hablar a cada quien: se pide, se espera y se respeta.' },
      { tabla: { cab: ['', 'Por qué'], filas: [
        ['✋ Pide la palabra', 'Levanta la mano y espera a que te la den: así todos pueden participar.'],
        ['🤐 No interrumpas', 'Interrumpir no demuestra interés: corta la idea del otro.'],
        ['⏱️ Respeta el tiempo', 'Se acuerda antes de empezar y es igual para todos.'],
        ['💡 Discute la idea', 'Se puede criticar una idea sin ofender a quien la dijo. Burlarse nunca es válido.']
      ] } },
      { html: `<div class="dos">
        <div><b>✗ Sin respeto</b>«Eso que dices es una tontería.»</div>
        <div><b>✓ Con respeto</b>«Entiendo tu punto, pero yo lo veo de otra manera.»</div>
      </div>` },
      { caja: 'idea', html: '🗣️ <b>Así suena quien modera (frases nuestras):</b> «Tiene usted la palabra.» · «Le queda medio minuto.» · «Volvamos al asunto de hoy.» · «¿Alguien desea preguntar?»' }
    ],

    /* ───────── Hoja 4 ───────── */
    [
      { h2: '🎙️ 8. La entrevista y sus cuatro etapas', pegado: true },
      { p: 'Una <strong>entrevista</strong> es un diálogo en que una persona pregunta y otra responde, para conseguir información u opiniones. Quien pregunta es el <strong>entrevistador</strong> o la <strong>entrevistadora</strong>; quien responde, el <strong>entrevistado</strong> o la <strong>entrevistada</strong>.' },
      { tabla: { cab: ['', 'Qué se hace'], filas: [
        ['1. Preparación', 'ANTES de ver a la persona: decides para qué quieres la información, escoges a quién entrevistar, averiguas sobre el tema, escribes tus preguntas y acuerdas el día, el lugar y la hora.'],
        ['2. Apertura', 'AL LLEGAR: el saludo, la presentación (quién eres) y la explicación del propósito. Pide permiso antes de grabar.'],
        ['3. Desarrollo', 'LA ETAPA MÁS LARGA: preguntas y escuchas. Toma notas. Si una respuesta lo pide, puedes hacer una pregunta que no estaba escrita.'],
        ['4. Cierre', 'LA ÚLTIMA: preguntas si quiere agregar algo, agradeces el tiempo y te despides.']
      ] } },
      { h2: '❓ 9. Preguntas abiertas y preguntas cerradas' },
      { html: `<div class="dos">
        <div><b>💬 Pregunta abierta</b>Pide explicar, contar u opinar con libertad. Suele empezar con «¿Cómo…?», «¿Por qué…?» o «¿Qué opina de…?». Ejemplo nuestro: «¿Cómo llegó el agua al barrio?».</div>
        <div><b>☑️ Pregunta cerrada</b>Se contesta con «sí», «no» o un dato corto. Ejemplos nuestros: «¿Nació usted aquí?», «¿En qué año se fundó la junta?».</div>
      </div>` },
      { caja: 'truco', html: '🧠 <b>Las dos sirven:</b> las cerradas confirman datos y las abiertas hacen que la persona cuente. Una cerrada se puede volver abierta: de «¿Le gusta vivir aquí?» a «¿Qué es lo que más le gusta de vivir aquí?».' },
      { h2: '📝 10. La guía de entrevista' },
      { p: 'La <strong>guía de entrevista</strong> es la lista de preguntas que preparas antes y llevas escrita. También se le llama guion. Esta es la de Karla:' },
      { html: `<div class="historia"><b>Persona:</b> don Julio, presidente de la junta de agua. <b>Propósito:</b> saber cómo llegó el agua al barrio, para el periódico mural.<div class="cols"><i>1. ¿Desde qué año es usted presidente de la junta? (cerrada)</i><i>2. ¿Cómo era el barrio cuando no había agua? (abierta)</i><i>3. ¿Cómo se organizaron los vecinos para traerla? (abierta)</i><i>4. ¿Qué fue lo más difícil? (abierta)</i><i>5. ¿Cuántas familias reciben el agua hoy? (cerrada)</i><i>6. ¿Qué les diría a los jóvenes del barrio? (abierta)</i></div><small>Ejemplo nuestro. Karla y don Julio no existen.</small></div>` },
      { caja: 'idea', html: '💼 <b>La entrevista laboral</b> es la que se hace para decidir a quién se le da un empleo: allí la persona entrevistada eres tú. Llega a tiempo, escucha la pregunta completa y contesta con la verdad. Si no sabes hacer algo, dilo y di que quieres aprender.' }
    ],

    /* ───────── Hoja 5: el trabajo del alumno ───────── */
    [
      { h2: '✒️ 11. Taller: tu guía de entrevista', pegado: true },
      { p: 'Escoge a una persona de tu comunidad que sepa algo que tú quieras averiguar. Escribe <strong>seis preguntas</strong>, por lo menos <strong>cuatro abiertas</strong>, y anota al final de cada una si es abierta (A) o cerrada (C). Trátala de usted.' },
      { html: `<div class="renglones"><div>Persona:</div><div>Propósito:</div><div>1.</div><div>2.</div><div>3.</div><div>4.</div><div>5.</div><div>6.</div><div>Para cerrar, le voy a decir:</div></div>` },
      { h2: '🗓️ 12. Taller: el plan de tu debate o de tu mesa redonda' },
      { p: 'Con tu equipo, escoge un <strong>tema de tu comunidad</strong>. Si hay dos posturas contrarias, planea un <strong>debate</strong> y escribe el tema como pregunta; si quieren mirarlo entre todos, planea una <strong>mesa redonda</strong>.' },
      { html: `<div class="renglones"><div>Tema:</div><div>Técnica y por qué:</div><div>Quién modera:</div><div>Equipos o participantes:</div><div>Tiempo de cada turno:</div><div>Norma 1:</div><div>Norma 2:</div><div>Norma 3:</div><div>Cómo vamos a cerrar:</div></div>` },
      { caja: 'idea', html: '🎤 <b>Antes de hacerlo:</b> cada quien averigua sobre el tema, y quien modera ensaya cómo va a presentar, a dar la palabra y a cerrar. Después, anoten las conclusiones en el cuaderno.' }
    ],

    /* ───────── Hoja 6: la práctica ───────── */
    [
      { h2: '✍️ 13. ¡Ponte a Prueba! Actividades' },
      { practica: 'completar' },
      { practica: 'vf' },
      { practica: 'seleccion', hasta: 1 }
    ],

    /* ───────── Hoja 7 ───────── */
    [
      { practica: 'seleccion', desde: 2 }
    ],

    /* ───────── Hoja 8 ───────── */
    [
      { practica: 'pareados' },
      { felicitacion: true },
      { rubrica: true }
    ]
  ],

  practica: {
    completar: [
      { q: 'Karla le hace preguntas a don Julio para el periódico mural. En esa conversación, Karla es la ___.', a: 'entrevistadora', ensaya: 'cp-entrevistador' },
      { q: 'Don Julio contesta lo que Karla quiere saber. En esa conversación, don Julio es el ___.', a: 'entrevistado', ensaya: 'cp-entrevistado' },
      { q: 'Antes de visitar a doña Marta, Luis averigua sobre su oficio y escribe lo que le va a preguntar. Está en la etapa de ___.', a: 'preparación', ensaya: 'cp-etapa-preparacion' },
      { q: '«Buenos días, doña Marta. Soy Luis y vengo a conversar con usted sobre su oficio.» Con esas palabras empieza la etapa de ___.', a: 'apertura', ensaya: 'cp-etapa-apertura' },
      { q: 'Luis pregunta, doña Marta responde y él toma notas. Esa parte de la conversación, la que más dura, es el ___.', a: 'desarrollo', ensaya: 'cp-etapa-desarrollo' },
      { q: '«Con el teléfono buscamos información que el libro no trae.» Esa razón que da Kevin para defender lo que piensa su equipo es un ___.', a: 'argumento', ensaya: 'cp-argumento' },
      { q: 'Cuando cada parte cede un poco y al final nadie queda en contra, el grupo llegó a un ___, es decir, a un acuerdo aceptado por todos.', a: 'consenso', ensaya: 'cp-consenso' },
      { q: 'Antes de despedir al público, Óscar resume en tres ideas lo más importante que dijeron los invitados. Esas ideas finales son las ___.', a: 'conclusiones', ensaya: 'cp-conclusiones' },
      { q: 'Para no olvidar nada, Karla escribió en su cuaderno lo que le iba a preguntar a don Julio. Esa hoja es su ___.', a: 'guía', ensaya: 'cp-guia' },
      { q: 'Allan levanta la mano y espera. Cuando la profesora dice su nombre, le llegó el ___ de hablar.', a: 'turno', ensaya: 'cp-turno' }
    ],
    vf: [
      { q: 'Dejar que la otra persona termine su idea antes de contestarle es una muestra de respeto.', a: true, ensaya: 'tf-interrumpir' },
      { q: 'En una reunión ordenada, cada quien puede hablar cuando se le ocurra, sin pedir la palabra.', a: false, ensaya: 'tf-pedir-palabra' },
      { q: 'Quien dirige una discusión no toma partido por ninguno de los equipos.', a: true, ensaya: 'tf-dirige-neutral' },
      { q: 'Decirle «eso es una tontería» a un compañero es una forma respetuosa de mostrar desacuerdo.', a: false, ensaya: 'tf-idea-no-persona' },
      { q: 'Quien entrevista solo puede decir lo que lleva escrito, aunque una respuesta haya quedado a medias.', a: false, ensaya: 'tf-pregunta-no-escrita' },
      { q: 'Agradecerle su tiempo a la persona invitada forma parte del final de una entrevista.', a: true, ensaya: 'tf-dar-gracias' },
      { q: 'En una discusión ordenada, quien habla mejor tiene derecho a más minutos que los demás.', a: false, ensaya: 'tf-tiempo-igual' },
      { q: 'Una razón dicha con calma y con un ejemplo convence más que una dicha a gritos.', a: true, ensaya: 'tf-gritar' },
      { q: 'Una entrevista solo sirve para conocer la vida de personas famosas.', a: false, ensaya: 'tf-entrevista-opinion' },
      { q: 'Averiguar sobre el tema antes de la reunión ayuda a no repetir lo que ya se sabía.', a: true, ensaya: 'tf-averiguar-antes' }
    ],
    seleccion: [
      { q: 'En la aldea, un grupo de vecinos quiere que la feria se haga en la plaza y otro grupo quiere que se haga en la cancha. Cada grupo da sus razones y responde a las del otro. ¿Qué técnica es?', o: ['mesa redonda', 'debate', 'panel', 'entrevista'], a: 1, ensaya: 'mc-sit-telefono' },
      { q: 'Un caficultor, una ingeniera y un comerciante explican ante los alumnos, cada quien desde su oficio, cómo llega el café de la finca a la taza. ¿Qué técnica es?', o: ['foro', 'debate', 'entrevista', 'panel'], a: 3, ensaya: 'mc-sit-basura' },
      { q: 'Terminada la obra de teatro, el director invita a todos los asistentes a decir qué les pareció y a preguntar, y va dando la palabra a quien levanta la mano. ¿Qué técnica es?', o: ['foro', 'mesa redonda', 'panel', 'entrevista'], a: 0, ensaya: 'mc-sit-documental' },
      { q: 'Cinco madres de familia se sientan a conversar sobre la merienda escolar. Ninguna compite con las otras: cada una cuenta lo que sabe y una de ellas coordina. ¿Qué técnica es?', o: ['debate', 'foro', 'mesa redonda', 'entrevista'], a: 2, ensaya: 'mc-sit-cancha' },
      { q: 'Para una tarea, Mario visita a su abuela, le pregunta cómo era la escuela cuando ella era niña y apunta lo que le cuenta. ¿Qué técnica es?', o: ['entrevista', 'foro', 'panel', 'mesa redonda'], a: 0, ensaya: 'mc-sit-junta-agua' },
      { q: '¿Con cuál de estas preguntas va a contar más la persona?', o: ['«¿Tiene usted hermanos?»', '«¿Qué recuerda de su primer día de trabajo?»', '«¿Vive cerca del mercado?»', '«¿A qué hora abre la pulpería?»'], a: 1, ensaya: 'mc-cual-abierta' },
      { q: '¿Cuál de estas preguntas se contesta con un dato corto?', o: ['«¿Por qué le gusta su oficio?»', '«¿Cómo aprendió a hacer rosquillas?»', '«¿Qué opina de la nueva carretera?»', '«¿En qué año llegó usted al barrio?»'], a: 3, ensaya: 'mc-cual-cerrada' },
      { q: 'Wendy dirige una reunión y tres compañeros levantan la mano al mismo tiempo. ¿Qué le conviene hacer?', o: ['dejar que hablen los tres juntos', 'escoger solo a su mejor amigo', 'anotar el orden y darles la palabra uno por uno', 'pasar a otro tema'], a: 2, ensaya: 'mc-dos-a-la-vez' },
      { q: 'Luis quiere conversar con doña Marta para una tarea. ¿Qué debe decidir antes que cualquier otra cosa?', o: ['qué quiere averiguar y con qué fin', 'con qué frase se va a despedir', 'cuántos minutos va a tardar', 'dónde va a pegar las fotos'], a: 0, ensaya: 'mc-para-que-primero' },
      { q: 'Lo que pasa en una entrevista: 1) agradecer y despedirse; 2) saludar y decir quién eres; 3) preguntar y escuchar; 4) escribir las preguntas. ¿Cuál es el orden correcto?', o: ['2, 4, 3, 1', '4, 2, 3, 1', '4, 3, 2, 1', '2, 3, 4, 1'], a: 1, ensaya: 'mc-despues-del-saludo' }
    ],
    pareados: {
      intro: '<p>Une cada término con lo que diría alguien en esa situación. Las frases son nuestras.</p>',
      columnaA: 'Columna A · El término',
      columnaB: 'Columna B · Lo que alguien dice',
      anchoA: '30%',
      pares: [
        { term: 'Entrevista', def: '«Don Julio, ¿me permite hacerle unas preguntas para el periódico mural?»', ensaya: 'pr-entrevista' },
        { term: 'Debate', def: '«Nuestro equipo está en contra, y esta es la primera razón.»', ensaya: 'pr-debate' },
        { term: 'Mesa redonda', def: '«Aquí nadie compite: cada uno de los seis cuenta lo que sabe.»', ensaya: 'pr-mesa-redonda' },
        { term: 'Panel', def: '«Les presento a los tres invitados, que conocen el tema por su trabajo.»', ensaya: 'pr-panel' },
        { term: 'Foro', def: '«Ya terminó la película. Ahora opina quien quiera del público.»', ensaya: 'pr-foro' },
        { term: 'Moderador', def: '«Se le acabó el tiempo. Tiene la palabra el siguiente.»', ensaya: 'pr-moderador' },
        { term: 'Pregunta abierta', def: '«¿Cómo celebraban la Navidad cuando usted era joven?»', ensaya: 'pr-pregunta-abierta' },
        { term: 'Pregunta cerrada', def: '«¿Cuántos años tiene usted de vivir aquí?»', ensaya: 'pr-pregunta-cerrada' },
        { term: 'Cortesía', def: '«Disculpe, ¿me permite agregar algo? Muchas gracias.»', ensaya: 'pr-cortesia' },
        { term: 'Postura', def: '«Nosotros pensamos que el recreo debe durar más.»', ensaya: 'pr-postura' }
      ]
    }
  },

  felicitacion: '🏅 <b>¡Felicidades! Has completado la Misión Técnicas grupales y entrevista.</b> Ahora sabes que conversar en grupo también se aprende: reconoces una entrevista, un debate, una mesa redonda, un panel y un foro; sabes qué hace quien modera; pides la palabra y discutes la idea, no a la persona. Y ya tienes tu guía de entrevista y el plan de tu equipo. Lo que sigue es hacerlo de verdad.',

  rubrica: {
    filas: [
      ['Copió los contenidos de este material en su cuaderno de Español.', 'Tarea en el hogar'],
      ['Resolvió la sección «Ponte a Prueba» directamente en esta ficha.', 'Tarea en el aula, un día antes del examen'],
      ['Preparó su guía de entrevista y, con su equipo, el plan de un debate o de una mesa redonda sobre un tema de su comunidad (hoja 5).', 'Tarea en el hogar y trabajo en el aula'],
      ['Prueba impresa realizada en el aula.', 'Evaluación en el aula']
    ],
    nota: 'Recuerde que ya aprendió a sacar el promedio: sume el total del valor obtenido y divídalo entre cuatro. El resultado será su nota final. Perderá puntos si no completa el trabajo, si su letra no es legible o si escribe con faltas de ortografía.'
  },

  notaDocente: 'esta ficha está basada en el contenido interactivo de la plataforma M.E.T.A.S «Misión Técnicas grupales y entrevista». La hoja no dice a qué año ni a qué modalidad va dirigida, para que una misma fotocopia sirva en cualquier aula: eso, las páginas del programa oficial de donde sale el contenido y lo que queda pendiente de fuente están en la misión, en la pestaña Recursos (tarjetas «Para el docente» y «Referencia curricular y bibliografía»). Todos los diálogos, las guías y las frases de ejemplo se escribieron para la misión, y las personas que hablan en ellos no existen. La hoja 5 es de trabajo y se puede fotocopiar sola: la guía de entrevista y el plan no tienen una sola respuesta correcta. Valore que las preguntas sirvan al propósito, que la mayoría sean abiertas, que el tema sea de la comunidad y que las normas que el equipo escribió se puedan cumplir. En el completar 9 también vale «guion».'
};
