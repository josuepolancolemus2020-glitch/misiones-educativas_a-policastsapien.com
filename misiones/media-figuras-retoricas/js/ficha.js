/* ============================================================
   M.E.T.A.S · Misión Figuras retóricas en la poesía · el bloque de su ficha
   ------------------------------------------------------------
   De aquí sale `fichas/ficha-figuras-retoricas.html`. La arma
   `node _dev/arma-ficha.js media-figuras-retoricas`; la ficha no se
   edita a mano. La forma del bloque está en `_privado/PLANTILLA-FICHAS.md`.

   ► ARMADA el 2 de diciembre de 2026, con su QR
     (`img/qr-mision-figuras-retoricas.png`). La misión la enlaza desde
     Recursos. Si se cambia este bloque, se vuelve a armar y se miden
     sus hojas otra vez (`node _dev/verifica-ficha-paginas.js`).

   ► La página de la misión NO carga este archivo: el alumno no lo
     descarga. Solo lo lee el armador.

   ► SIN GRADO NI NIVEL. Es la regla de Josué del 2 de diciembre de
     2026: ni la pantalla ni la hoja dicen para qué grado o modalidad
     son. Por eso este bloque no trae `nivel` (el armador lo deja
     pasar y no imprime «Nivel:») y la nota al docente manda a la
     pestaña Recursos de la misión, que es el único sitio que lo dice.

   ► LA PRÁCTICA NO ES EL EXAMEN. Cada pregunta de «Ponte a Prueba»
     ensaya un dato que el examen pregunta (`ensaya` es la `k` de ese
     dato en `contenido.js`), pero con otra pregunta:
       · otro verso u otra frase para la misma figura;
       · el verdadero o falso vuelto del revés;
       · pareados de aplicar: el nombre de la figura se une con el verso
         de un poema corto donde está, no con su definición.
     Las 40 ensayan, una por una, las 40 del banco de las formas 1 a 30.
     Lo vigila `_dev/verifica-ficha-no-copia-examen.js`.

   ► Tres cuidados, que son los del examen:
       · los nombres de las figuras van solo en las opciones de la
         selección y en la Columna A de los pareados: ningún enunciado
         nombra una figura junto a su ejemplo;
       · la respuesta de un completar no está escrita en ningún otro
         lugar de la práctica, y cada completar tiene una sola;
       · en la selección la correcta está repartida entre las letras.

   ► LOS VERSOS. Los que llevan autor son de dominio público y están
     cotejados, uno por uno, en `_dev/fuentes-poemas/figuras-retoricas.json`
     (los del Himno, en `js/data/himno.js`). Lo que dice «ejemplo
     nuestro», y toda frase sin autor, se escribió para la misión; el
     poema «Día de mercado» de los pareados también. Lo comprueba
     `_dev/verifica-figuras-retoricas.js`.

   ► Las definiciones son redacción nuestra, las mismas de la guía de la
     misión. Lo pendiente de fuente (el diccionario de la RAE, un manual
     de retórica) está anotado en la cabecera de `contenido.js` y, para
     el docente, en Recursos.
   ============================================================ */
const FICHA = {
  archivo: 'ficha-figuras-retoricas',
  mision: 'Figuras retóricas en la poesía',
  asignatura: 'Español',
  tema: 'Símil, metáfora, personificación, hipérbole, antítesis, ironía, pregunta retórica, anáfora, hipérbaton, epíteto, aliteración y onomatopeya, en versos de poetas de nuestra lengua y en los tuyos',
  qr: 'qr-mision-figuras-retoricas.png',

  estilos: `
  /* Dos textos, uno al lado del otro */
  .dos { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; text-align: left; }
  .dos > div { border-radius: 8px; padding: 7px 10px; font-size: 10pt; border: 1.5px solid var(--linea); background: #fff; }
  .dos b { display: block; font-size: 10pt; margin-bottom: 2px; color: var(--materia-osc); }
  /* El verso citado: cada verso en su renglón y, debajo, quién lo escribió */
  .cita { border-left: 4px solid var(--materia); background: var(--papel); border-radius: 0 8px 8px 0; padding: 5px 12px; margin: 5px 0; font-size: 10.5pt; break-inside: avoid; }
  .cita i { display: block; font-style: normal; font-weight: 700; }
  .cita small { display: block; font-size: 9pt; font-weight: 700; color: var(--gris); }
  .cita span { display: block; margin-top: 2px; }
  /* El poema de los pareados */
  .historia { background: var(--papel); border: 1.5px dashed var(--linea); border-radius: 9px; padding: 7px 12px; margin: 6px 0; font-size: 10.5pt; break-inside: avoid; }
  .historia b { color: var(--materia-osc); }
  .historia i { display: block; font-style: normal; }
  .historia .poema { columns: 2; column-gap: 14px; margin-top: 3px; }
  /* Los renglones donde se escribe el poema: altos, para letra de mano */
  .renglones { margin: 6px 0; }
  .renglones div { display: flex; align-items: flex-end; gap: 6px; height: 9.5mm; font-size: 9pt; color: var(--gris); }
  .renglones div::after { content: ''; flex: 1; border-bottom: 1.5px solid var(--gris); }
  @media print { .dos > div, .cita, .historia { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }`,

  objetivos: [
    'Distinguir el <strong>sentido literal</strong> del <strong>sentido figurado</strong> de un verso o de una frase de todos los días.',
    'Reconocer en un poema el <strong>símil</strong>, la <strong>metáfora</strong>, la <strong>personificación</strong>, la <strong>hipérbole</strong> y la <strong>antítesis</strong>, y decir qué dan a entender.',
    'Reconocer la <strong>anáfora</strong>, el <strong>hipérbaton</strong>, el <strong>epíteto</strong>, la <strong>aliteración</strong> y la <strong>onomatopeya</strong>.',
    'Entender una <strong>ironía</strong> y una <strong>pregunta retórica</strong> cuando alguien las usa al conversar.',
    'Escribir un <strong>poema breve</strong> propio con tres figuras distintas, y leerlo en voz alta.'
  ],

  hojas: [
    /* ───────── Hoja 1 ───────── */
    [
      { objetivos: true },
      { h2: '🌹 1. ¿Qué es una figura retórica?' },
      { p: 'Una <strong>figura retórica</strong> es una manera de usar las palabras que <strong>se aparta de la forma más directa</strong> de decir algo, para darle fuerza o belleza. No es solo cosa de poetas: las usas todos los días.' },
      { html: `<div class="dos">
        <div><b>📘 Sentido literal</b>Lo que las palabras dicen <strong>al pie de la letra</strong>. «El hielo está frío».</div>
        <div><b>🌹 Sentido figurado</b>Lo que las palabras <strong>dan a entender</strong>. «La noticia me dejó helado»: me sorprendió mucho.</div>
      </div>` },
      { h2: '🔗 2. Símil y metáfora' },
      { tabla: { cab: ['', 'Qué hace', 'Ejemplo'], filas: [
        ['🔗 Símil o comparación', 'Relaciona dos cosas que se parecen con una PALABRA DE ENLACE: «como», «cual», «igual que», «parece».', '«El mar como un vasto cristal azogado» (Rubén Darío, «Sinfonía en gris mayor»).'],
        ['✨ Metáfora', 'Llama a una cosa CON EL NOMBRE DE OTRA a la que se parece, sin palabra de enlace.', '«Tu bandera es un lampo de cielo» (Himno Nacional de Honduras). Un lampo es un resplandor.']
      ] } },
      { caja: 'truco', html: '🧠 <b>El truco:</b> quita la palabra de enlace y el símil se vuelve metáfora. De «Tu abuela es fuerte como un roble» a «Tu abuela es un roble». Y no hacen falta palabras difíciles: una buena metáfora se escribe con palabras de todos los días.' },
      { caja: 'hn', html: '🇭🇳 <b>¿Símil o metáfora? Un poeta hondureño:</b> «la vieja luna / como un mágico espejo entre las olas brilla» (Juan Ramón Molina, «Pesca de sirenas»). Búscale la palabra de enlace.' }
    ],

    /* ───────── Hoja 2 ───────── */
    [
      { h2: '🧍 3. Personificación', pegado: true },
      { p: 'La <strong>personificación</strong>, que también se llama <strong>prosopopeya</strong>, presenta cosas, animales o ideas que <strong>actúan o sienten como personas</strong>.' },
      { html: `<div class="cita"><i>y en un vaso olvidada se desmaya una flor.</i><small>Rubén Darío, «Sonatina»</small><span>La flor «se desmaya», como una persona triste. Ejemplo nuestro: «La lluvia toca la ventana y pide permiso para entrar».</span></div>` },
      { h2: '🎈 4. Hipérbole' },
      { p: 'La <strong>hipérbole</strong> <strong>exagera a propósito</strong>, agrandando o achicando, para dar fuerza a lo que se dice. No es una mentira: nadie la toma al pie de la letra.' },
      { html: `<div class="cita"><i>Por una mirada, un mundo;</i><i>por una sonrisa, un cielo;</i><i>por un beso... ¡yo no sé</i><i>qué te diera por un beso!</i><small>Gustavo Adolfo Bécquer, Rima XXIII</small><span>Nadie puede regalar un mundo ni un cielo: el poeta exagera para decir cuánto quiere.</span></div>` },
      { html: `<div class="dos">
        <div><b>⬆️ Agranda</b>«Te llamé mil veces», «tardó un siglo en llegar». Y un verso famoso: «Érase un hombre a una nariz pegado» (Francisco de Quevedo, «A una nariz»).</div>
        <div><b>⬇️ Achica</b>«Es más pequeño que una hormiga», «no tengo ni un centavo», «vive a dos pasos de aquí».</div>
      </div>` },
      { h2: '⚖️ 5. Antítesis' },
      { p: 'La <strong>antítesis</strong> pone juntas dos palabras o ideas <strong>opuestas</strong>, para que cada una resalte a la otra.' },
      { html: `<div class="cita"><i>Cuando quiero llorar, no lloro...</i><i>y a veces lloro sin querer...</i><small>Rubén Darío, «Canción de otoño en primavera»</small><span>Querer llorar y no poder; llorar sin querer. Ejemplo nuestro: «Tanto ruido en la calle y tanto silencio en mi casa».</span></div>` },
      { h2: '🙃 6. Ironía y pregunta retórica' },
      { tabla: { cab: ['', 'Qué hace', 'Ejemplo'], filas: [
        ['🙃 Ironía', 'Da a entender LO CONTRARIO de lo que dice. La delatan el tono de voz y la situación.', '«¡Qué puntual!», dicho a quien llega una hora tarde. (Ejemplo nuestro.)'],
        ['❓ Pregunta retórica', 'Pregunta que NO ESPERA RESPUESTA: afirma algo con más fuerza o hace pensar.', '«¿Qué es poesía? ¿Y tú me lo preguntas?» (Gustavo Adolfo Bécquer, Rima XXI).']
      ] } },
      { caja: 'truco', html: '⚠️ <b>Cuidado al escribir:</b> sin el tono de voz, una ironía se puede leer al pie de la letra. Antes de mandarla en un mensaje, piénsalo dos veces.' }
    ],

    /* ───────── Hoja 3 ───────── */
    [
      { h2: '🧱 7. Anáfora, hipérbaton y epíteto', pegado: true },
      { tabla: { cab: ['', 'Qué hace', 'Ejemplo'], filas: [
        ['🔁 Anáfora', 'Repite una o varias palabras AL COMIENZO de versos o frases seguidas. Insiste en una idea y da ritmo.', '«que ha perdido la risa, que ha perdido el color» (Rubén Darío, «Sonatina»).'],
        ['🔀 Hipérbaton', 'CAMBIA EL ORDEN habitual de las palabras de la oración. Dice lo mismo, pero suena distinto.', '«Del salón en el ángulo oscuro» (Gustavo Adolfo Bécquer, Rima VII): en el ángulo oscuro del salón.'],
        ['🎨 Epíteto', 'Adjetivo que RESALTA UNA CUALIDAD que el sustantivo ya tiene. Suele ir delante.', '«la verde hierba, el fresco viento» (Garcilaso de la Vega, Égloga I).']
      ] } },
      { html: `<div class="dos">
        <div><b>🔀 Como lo escribió el poeta</b>«Volverán las oscuras golondrinas / en tu balcón sus nidos a colgar» (Gustavo Adolfo Bécquer, Rima LIII).</div>
        <div><b>➡️ En el orden habitual</b>Las oscuras golondrinas volverán a colgar sus nidos en tu balcón.</div>
      </div>` },
      { caja: 'truco', html: '🧠 <b>Para entender un verso difícil:</b> búscale el verbo y el sujeto, y escríbelo en el orden habitual.' },
      { caja: 'idea', html: '💡 <b>¿Epíteto o no?</b> «La blanca nieve»: la nieve ya es blanca, el adjetivo solo lo subraya. «La camisa rota»: no todas las camisas están rotas, aquí el adjetivo da un dato nuevo y no es epíteto.' },
      { h2: '🎶 8. Aliteración y onomatopeya' },
      { tabla: { cab: ['', 'Qué hace', 'Ejemplo'], filas: [
        ['🎶 Aliteración', 'Repite UN MISMO SONIDO en palabras cercanas. Se nota mejor al leer en voz alta.', '«bajo el ala aleve del leve abanico» (Rubén Darío, «Era un aire suave»).'],
        ['🔔 Onomatopeya', 'PALABRA que imita un sonido.', 'Tictac, quiquiriquí, guau, miau, zas. «¡Aserrín! / ¡Aserrán!» (José Asunción Silva, «Los maderos de San Juan») suena a serrucho.']
      ] } },
      { caja: 'regla', html: '⚡ <b>No las confundas:</b> la onomatopeya es <strong>una palabra</strong> que imita un sonido; la aliteración es <strong>un sonido repetido</strong> en varias palabras.' }
    ],

    /* ───────── Hoja 4 ───────── */
    [
      { h2: '🔎 9. Un poema, muchas figuras', pegado: true },
      { p: 'Un mismo verso puede tener más de una figura a la vez. Así empieza un poema muy conocido:' },
      { html: `<div class="cita"><i>La princesa está triste... ¿qué tendrá la princesa?</i><i>Los suspiros se escapan de su boca de fresa,</i><i>que ha perdido la risa, que ha perdido el color.</i><small>Rubén Darío, «Sonatina»</small></div>` },
      { tabla: { cab: ['Figura', '¿Dónde se nota?', '¿Qué da a entender?'], k: 'normal', filas: [
        ['✨ Metáfora', '«boca de fresa»', 'Que la boca es roja y delicada.'],
        ['🔁 Anáfora', '«que ha perdido..., que ha perdido...»', 'Insiste en todo lo que la princesa perdió.'],
        ['🎶 Aliteración', 'La s del segundo verso', 'Suena como un suspiro.']
      ] } },
      { caja: 'regla', html: '⚡ <b>Tres preguntas para analizar una figura:</b> 1) ¿Qué dice al pie de la letra? 2) ¿Qué da a entender? 3) ¿En qué palabras exactas se nota?' },
      { h2: '✒️ 10. Taller: escribe tu poema' },
      { p: 'Escribe un poema de <strong>ocho versos</strong> sobre un lugar, una persona o un momento de tu vida. No hace falta que rime. Usa <strong>por lo menos tres figuras distintas</strong>, subráyalas y escribe al margen el nombre de cada una.' },
      { html: `<div class="renglones"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div><div>7</div><div>8</div><div>Las figuras que usé:</div></div>` },
      { caja: 'idea', html: '🎤 <b>Antes de entregarlo:</b> léelo en voz alta y corrige lo que no suene bien. Después léeselo a alguien y pregúntale qué entendió. <strong>Declamar</strong> es decir un poema en voz alta, con entonación y sentimiento.' }
    ],

    /* ───────── Hoja 5: la práctica ───────── */
    [
      { h2: '✍️ 11. ¡Ponte a Prueba! Actividades' },
      { practica: 'completar' },
      { practica: 'vf' },
      { practica: 'seleccion', hasta: 2 }
    ],

    /* ───────── Hoja 6 ───────── */
    [
      { practica: 'seleccion', desde: 3 }
    ],

    /* ───────── Hoja 7 ───────── */
    [
      { practica: 'pareados' },
      { felicitacion: true },
      { rubrica: true }
    ]
  ],

  practica: {
    completar: [
      { q: '«Tengo un millón de tareas». Con esa exageración solo se quiere decir que las tareas son ___.', a: 'muchas', ensaya: 'cp-mil-anos' },
      { q: 'La palabra «quiquiriquí» imita el canto del ___.', a: 'gallo', ensaya: 'cp-tictac' },
      { q: '«Mi mamá me mima». El sonido que más se repite en esa frase es el de la letra ___.', a: 'm', ensaya: 'cp-sola-sin-sueno' },
      { q: '«La lluvia baila sobre el techo». La acción de persona que se le da a la lluvia es ___.', a: 'bailar', ensaya: 'cp-milpa-reza' },
      { q: '«Hoy no llovió, / hoy no hubo clases, / hoy no vino nadie». La palabra que se repite al comienzo de cada verso es ___.', a: 'hoy', ensaya: 'cp-sin-ti' },
      { q: 'En «la oscura noche cubrió el pueblo», el adjetivo que solo resalta algo que la noche ya tiene es ___.', a: 'oscura', ensaya: 'cp-frio-hielo' },
      { q: '«Unos ríen y otros lloran». A «unos» se opone «otros», y a «ríen» se opone ___.', a: 'lloran', ensaya: 'cp-callaba-canto' },
      { q: 'En «Mi perro es veloz como el viento», lo que tienen en común el perro y el viento es que los dos son ___.', a: 'veloces', ensaya: 'cp-voz-miel' },
      { q: '«La nieve de tu cabeza, abuelo» es una manera de nombrar las ___.', a: 'canas', ensaya: 'cp-perlas-dientes' },
      { q: 'En «Tengo un cerro de ropa por lavar», la palabra que agranda la cantidad de ropa es ___.', a: 'cerro', ensaya: 'cp-mar-lagrimas' }
    ],
    vf: [
      { q: 'En las conversaciones de todos los días también se usan figuras retóricas.', a: true, ensaya: 'tf-solo-poemas' },
      { q: 'En un verso solo cabe una figura retórica: nunca hay dos juntas.', a: false, ensaya: 'tf-varias-a-la-vez' },
      { q: 'Quien dice «me comería un caballo» no miente: exagera para que se note cuánta hambre tiene.', a: true, ensaya: 'tf-vaca-entera' },
      { q: 'Leer un poema en silencio es la mejor manera de apreciar sus sonidos repetidos.', a: false, ensaya: 'tf-sonidos-voz-alta' },
      { q: 'En «la camisa rota», el adjetivo da un dato nuevo: no todas las camisas están rotas.', a: true, ensaya: 'tf-blanca-nieve' },
      { q: 'En «¡Pum!, sonó el portazo» hay una palabra que imita un sonido.', a: true, ensaya: 'tf-viento-peina' },
      { q: 'Quien hace una pregunta retórica no espera que le contesten.', a: true, ensaya: 'tf-pregunta-retorica' },
      { q: 'Si a un verso se le cambian de lugar las palabras, siempre cambia lo que dice.', a: false, ensaya: 'tf-orden-mismo-sentido' },
      { q: 'En «El sol se despide del pueblo» se le da al sol una acción de persona.', a: true, ensaya: 'tf-lloran-nubes' },
      { q: 'En «Canta como un zorzal» se juntan dos ideas opuestas.', a: false, ensaya: 'tf-corre-venado' }
    ],
    seleccion: [
      { q: '«Tu cuarto es una selva». ¿Qué figura retórica hay ahí?', o: ['símil', 'metáfora', 'anáfora', 'epíteto'], a: 1, ensaya: 'mc-manos-palomas' },
      { q: '«El río se queja de tanta basura». ¿Qué figura retórica hay ahí?', o: ['hipérbaton', 'antítesis', 'personificación', 'onomatopeya'], a: 2, ensaya: 'mc-luna-penas' },
      { q: '«No he dormido en un siglo». ¿Qué figura retórica hay ahí?', o: ['hipérbole', 'epíteto', 'aliteración', 'anáfora'], a: 0, ensaya: 'mc-eternidad' },
      { q: 'Llueve a cántaros y alguien dice: «¡Qué bonito día para tender la ropa!». ¿Qué quiere decir en realidad?', o: ['Que el día está muy feo', 'Que la ropa ya se secó', 'Que le gusta mojarse', 'Que no sabe qué hora es'], a: 0, ensaya: 'mc-ironia-que-hace' },
      { q: '«Mi abuelo es fuerte como un roble». ¿Cuál de estas versiones dice lo mismo sin palabra de enlace?', o: ['«Mi abuelo parece un roble»', '«Mi abuelo es igual que un roble»', '«Mi abuelo es muy fuerte»', '«Mi abuelo es un roble»'], a: 3, ensaya: 'mc-ojos-luceros' },
      { q: '«En la loma pasta el ganado». ¿Cuál es el orden habitual de esas palabras?', o: ['«El ganado pasta en la loma»', '«Pasta en el ganado la loma»', '«La loma pasta en el ganado»', '«En el ganado la loma pasta»'], a: 0, ensaya: 'mc-orden-zanate' },
      { q: '«Tu casa queda cerca, pero tu corazón queda lejos». ¿Qué figura retórica hay ahí?', o: ['aliteración', 'onomatopeya', 'antítesis', 'epíteto'], a: 2, ensaya: 'mc-enciende-apaga' },
      { q: '«Nunca llegas a tiempo, / nunca avisas, / nunca te disculpas». ¿Qué figura retórica hay ahí?', o: ['metáfora', 'anáfora', 'hipérbaton', 'símil'], a: 1, ensaya: 'mc-aqui-abuelo' },
      { q: 'Un papá le dice a su hijo: «¿Te parece bonito llegar a esta hora?». ¿Qué quiere dar a entender?', o: ['Que no sabe qué hora es', 'Que le gusta que llegue tarde', 'Que llegó demasiado tarde', 'Que él también quiere salir'], a: 2, ensaya: 'mc-acaso-avise' },
      { q: '«Pepe pela papas para Paco». ¿Qué figura retórica se oye ahí?', o: ['hipérbole', 'símil', 'antítesis', 'aliteración'], a: 3, ensaya: 'mc-ruge-ronco' }
    ],
    /* Pareados de aplicar: el nombre se une con el verso del poema donde
       está la figura. El examen lo une con su definición. */
    pareados: {
      intro: '<div class="historia"><b>Lee este poema, «Día de mercado» (ejemplo nuestro):</b><div class="poema"><i>El mercado es un panal.</i><i>Los mangos brillan como soles</i><i>y los tomates se sonrojan en su canasto.</i><i>Papas, piñas, pepinos y pimientos.</i><i>Todo se vende, todo se regatea.</i><i>Del cafetal bajan los cargadores.</i><i>¡Clin, clin!, caen las monedas.</i><i>Los gritos se oyen hasta la luna.</i><i>Entra vacía la canasta y sale llena,</i><i>y se acaba la blanca leche de doña Lupe.</i></div></div><p>Une cada figura con las palabras del poema donde está.</p>',
      columnaA: 'Columna A',
      columnaB: 'Columna B: lo que dice el poema',
      anchoA: '30%',
      pares: [
        { term: 'Símil', def: '«brillan como soles»', ensaya: 'pr-simil' },
        { term: 'Metáfora', def: '«El mercado es un panal»', ensaya: 'pr-metafora' },
        { term: 'Personificación', def: '«los tomates se sonrojan»', ensaya: 'pr-personificacion' },
        { term: 'Hipérbole', def: '«Los gritos se oyen hasta la luna»', ensaya: 'pr-hiperbole' },
        { term: 'Antítesis', def: '«Entra vacía la canasta y sale llena»', ensaya: 'pr-antitesis' },
        { term: 'Anáfora', def: '«Todo se vende, todo se regatea»', ensaya: 'pr-anafora' },
        { term: 'Hipérbaton', def: '«Del cafetal bajan los cargadores»', ensaya: 'pr-hiperbaton' },
        { term: 'Epíteto', def: '«la blanca leche»', ensaya: 'pr-epiteto' },
        { term: 'Aliteración', def: '«Papas, piñas, pepinos y pimientos»', ensaya: 'pr-aliteracion' },
        { term: 'Onomatopeya', def: '«¡Clin, clin!»', ensaya: 'pr-onomatopeya' }
      ]
    }
  },

  felicitacion: '🏅 <b>¡Felicidades! Has completado la Misión Figuras retóricas en la poesía.</b> Ahora sabes que un verso dice más de lo que dice: lees lo que afirma al pie de la letra y lo que da a entender. Reconoces un símil, una metáfora, una personificación y una hipérbole; oyes una aliteración; deshaces un hipérbaton para entender el verso. Y ya escribiste un poema tuyo. Guárdalo: es el primero.',

  rubrica: {
    filas: [
      ['Copió los contenidos de este material en su cuaderno de Español.', 'Tarea en el hogar'],
      ['Resolvió la sección «Ponte a Prueba» directamente en esta ficha.', 'Tarea en el aula, un día antes del examen'],
      ['Escribió su poema de ocho versos con tres figuras distintas, subrayadas y con su nombre, y lo leyó en voz alta.', 'Tarea en el hogar y lectura en el aula'],
      ['Prueba impresa realizada en el aula.', 'Evaluación en el aula']
    ],
    nota: 'Recuerde que ya aprendió a sacar el promedio: sume el total del valor obtenido y divídalo entre cuatro. El resultado será su nota final. Perderá puntos si no completa el trabajo, si su letra no es legible o si escribe con faltas de ortografía.'
  },

  notaDocente: 'esta ficha está basada en el contenido interactivo de la plataforma M.E.T.A.S «Misión Figuras retóricas en la poesía». La hoja no dice a qué año ni a qué modalidad va dirigida, para que una misma fotocopia sirva en cualquier aula: eso, las páginas del programa oficial de donde sale el contenido y lo que queda pendiente de fuente están en la misión, en la pestaña Recursos (tarjetas «Para el docente» y «Referencia curricular y bibliografía»). Los versos que llevan autor son de dominio público y se cotejaron uno por uno; lo que dice «ejemplo nuestro», y el poema «Día de mercado», se escribieron para la misión. El poema del taller (hoja 4) no tiene una sola respuesta correcta: valora que las tres figuras estén bien usadas y bien nombradas, y que el alumno hable de algo que conoce. En el pareado 8, «la blanca leche» es epíteto porque la leche ya es blanca; si un alumno propone otra figura para un verso y la sabe explicar, vale la pena discutirlo en clase.'
};
