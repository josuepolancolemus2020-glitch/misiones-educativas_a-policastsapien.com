#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · «Afianza lo aprendido»: el motor y los datos, leídos
   ------------------------------------------------------------
   «Afianza lo aprendido» es la sección final de las misiones del
   Concurso de Directiva Docente: 16 actividades de asimilación hechas
   con el contenido de la misión. El motor vive en js/afianza/ (un
   núcleo, una pieza por tipo y la tolerancia a faltas) y cada misión
   trae solo sus datos y sus dibujos.

   ► UNA TABLA, NO UNA SONDA POR MISIÓN. Las misiones que ya estrenaron
     la sección están en MISIONES, abajo: su carpeta, su página, su
     llave, su variable de datos, su contenedor, su guion propio, sus
     temas, sus normas (con la lista de Recursos que declara cada una
     y con su modelo de cita: por artículos, por artículos con su
     página, por puntos y numerales, por apartados o por los pasos y
     las partes de una guía), lo que tiene pendiente de fuente y sus
     dibujos. Todo lo que es de
     una misión se comprueba para cada una; lo que es del motor, una
     vez. Para pasar otra misión se añade su fila: no se copia la sonda.

   Esta sonda no abre el navegador: carga el motor y los datos en una
   caja y los lee. Lo que solo se ve tocando (que se resuelva con el
   dedo, que quepa en 360 px, que el porqué quede a la vista) lo miran
   las partes de verifica-afianza-navegador (_dev/afianza-navegador/).

   1. EL MOTOR: los 16 tipos, cada uno con su pieza en su archivo; el
      núcleo no sabe nada de ninguna misión ni de leyes; con datos que
      no cuadran se lanza un error y no se pinta nada.
   2. LOS DATOS DE CADA MISIÓN: una actividad por tipo, en dos tandas
      de ocho, cada ítem con su porqué, cada actividad con su tema.
   3. ⚠️ CADA PORQUÉ LLEVA SU NORMA, y lo que se cita (en los datos y
      en los dibujos) es de lo que la misión ya usa: lo que lista su
      pestaña Recursos. Cada misión dice su modelo de cita. Con
      reglamentos se cita por artículo («Reglamento, art. 77») y se
      exige que el artículo esté en la lista de su norma. Con un
      acuerdo, que no tiene artículos, se cita por punto, letra y
      numeral («Acuerdo 0158-SE-2025, TERCERO, B, numeral 2») y se
      exige que el punto esté en la lista y el numeral dentro de su
      rango. Con una ley y su reglamento que la misión lista en
      Recursos por artículos y páginas, la cita lleva norma y artículo
      («Ley, art. 36», «Reglamento, art. 48») y se exige que el
      artículo esté en un tramo de la lista de su norma. La página se
      queda en Recursos: fuera de ahí, una cita con página o una página
      suelta es roja. Si la misión además cita por inciso
      («Reglamento, art. 65, inciso k)»), se exige que el
      inciso exista en su artículo y que lo que el porqué copia entre
      comillas esté en ese inciso, tal como lo imprime la guía de la
      misión. Con un documento que no tiene artículos sino apartados
      numerados (un currículo), se cita por apartado, capítulo o inciso
      («CNB, 2.9.1», «CNB, cap. 9», «CNB, 2.5, inciso a)») y se exige
      que al apartado lo cubra una línea de Recursos, la suya o la de
      su apartado padre, que el inciso exista y que lo que el porqué
      copia entre comillas esté en ese apartado, donde la página lo
      imprime con su número delante. Con una guía que no tiene
      artículos ni apartados numerados, se cita por paso o por parte
      («Guía del PEC (2008), Paso 4», «Guía del PEC (2008), Paso 2;
      Anexo»), con «Paso» en mayúscula, y se exige que la parte exista,
      que la nombre una línea de Recursos y que lo que el porqué copia
      entre comillas esté, tal cual, en la página de la misión. Lo
      pendiente de fuente oficial solo sale en la pantalla de
      información, marcado como no afirmado.
   4. ⚠️ SIN NOTA. Los textos fijos del motor no llevan cifras,
      porcentajes ni palabras que califiquen; los datos no felicitan ni
      regañan. Tampoco hay rayas largas, ni marcas de grado, ni tuteo.
      El nombre de un nivel de desempeño («Excelente») no es un elogio:
      pasa solo en la misión que lo declara y solo entre comillas.
   5. LA SOPA Y EL CRUCIGRAMA SON COHERENTES: cada palabra en su sitio,
      cada palabra de la sopa una sola vez, y en el crucigrama toda
      corrida de dos letras o más es una palabra de la lista.
   6. ⚠️ EL PUZZLE DE AGUJERO SIEMPRE TIENE SOLUCIÓN: se mezcla con
      movimientos legales. Se prueba con cientos de mezclas.
   7. LOS PUNTOS Y EL GUARDADO: llaves de XP únicas y distintas de las
      que ya usa la misión, anotadas antes de pagar; una sola llave de
      guardado con {ok, total, hecha}; el resumen por tema suma bien.
   8. LA TOLERANCIA A FALTAS: las pruebas del encargo de cada misión
      («ponderasion» vale, «sueldos» no; «8» y «ocho» valen, «80» no…).
   9. SE TOCA Y SE LEE: nada de arrastre en el motor, sin CSS externo,
      con foco visible, modo oscuro y movimiento reducido; y los
      dibujos de cada misión son propios y se leen.
  10. LOS TRES CAMPOS DE DIBUJO (el de la tarjeta de la memoria, los de
      la primera columna de la asociación y la escena de la
      identificación) son opcionales: sin ellos todo cuadra como antes,
      y con ellos se exige que sean .svg, uno por elemento y con texto.
  11. LA SECCIÓN ESTÁ EN LAS MISIONES DE LA TABLA Y SOLO AHÍ: su
      pestaña, su sitio al final, sus guiones en orden; ya la tienen
      todas las del Concurso de Directiva, ninguna otra misión la carga
      y el motor compartido no sabe de ella.

   Al final se ensaya: se rompe cada regla a propósito sobre una copia
   en memoria y se comprueba que sale roja.

   Uso: node _dev/verifica-afianza.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const RAIZ = path.resolve(__dirname, '..');
const MOTOR = 'js/afianza';
const HOJA = 'css/afianza.css';
const TIPOS = ['puzzle-doble', 'puzzle-intercambio', 'puzzle-agujero', 'asociacion-simple', 'asociacion-compleja', 'memoria',
  'completar-texto', 'rellenar-huecos', 'identificar-elementos', 'ordenar-elementos', 'respuesta-escrita', 'sopa-letras',
  'crucigrama', 'exploracion', 'identificacion', 'pantalla-informacion'];
/* Las dos que solo se completan: se miran, no se aciertan. */
const SOLO_SE_COMPLETAN = ['exploracion', 'pantalla-informacion'];
/* Los motores que comparten todas las misiones: esta sección no los toca. */
const COMPARTIDOS = ['js/motor-mision.js', 'js/motor-interactivo.js'];

/* Las partes de una guía no se copian en la tabla de abajo: se leen de
   la tabla PARTES de la sonda propia de su misión, que las sacó del
   impreso hoja por hoja. Esa sonda corre entera al cargarse, así que no
   se pide con require: se lee su texto y se evalúa solo la tabla. Si la
   tabla cambia de nombre o de forma, se dice y no se sigue. */
function partesDeSonda(archivo) {
  const tabla = /^const PARTES = (\{[\s\S]*?\n\});/m.exec(fs.readFileSync(path.join(__dirname, archivo), 'utf8'));
  if (!tabla) throw new Error('no se encontró la tabla PARTES en _dev/' + archivo);
  return Object.keys(vm.runInNewContext('(' + tabla[1] + ')'));
}

/* ══════════════════════════════════════════════════════════════
   LAS MISIONES QUE YA ESTRENARON LA SECCIÓN: todas las del Concurso
   de Directiva. Si otra misión la estrena, se anota aquí su fila.

   · normas: el nombre con que la misión cita cada norma y el id de la
     lista de su pestaña Recursos que dice qué artículos usa de ella.
     Es el modelo de cita por artículos.
   · acuerdo: el otro modelo, para una norma que no tiene artículos.
     Lleva el nombre con que se cita, el id de la lista de Recursos
     que trae sus puntos, numerales y páginas, y `aparte`: lo que se
     cita sin ser un punto (la orden de transcripción), que solo vale
     si una línea de esa lista lo nombra.
   · articulosConPagina: el tercer modelo, para normas que la misión
     lista por artículos CON su página. En `normas`, el nombre con que
     se cita cada una y el id de su lista de Recursos, que trae tramos
     como «arts. 16 a 19, pág. 11»; en `aparte`, lo que se cita sin ser
     un artículo (el encabezado, las firmas), que solo vale si la lista
     de esa norma lo trae.
     Lo que sigue es opcional, y la misión que no lo declara se lee
     como siempre:
     · `incisos`: por norma, la última letra de cada artículo que se
       cita por inciso ({ 'Reglamento': { 64: 'h', 65: 'm' } }). Con eso
       se leen «art. 65, inciso k)», «incisos j), k) y l)» e «incisos
       a) a m)», y se exige que cada letra exista en su artículo. Va por
       norma porque el mismo número de artículo es otro en cada una.
     · `numerales`: por norma, cuántos numerales tiene cada artículo
       que se cita por numeral ({ 'Reglamento de Centros': { 7: 7 } }).
       Con eso se leen también «numerales 1 a 7» (el primero antes que
       el último) y «numerales 2 y 4», y se exige que cada numeral
       exista en su artículo. Sin `numerales` solo se lee «numeral N»,
       como siempre, y no se le pone tope.
     · `listasDeIncisos`: por norma, el id de la lista de la página
       donde la misión copia, uno por uno, los incisos de cada artículo.
       De ahí se lee lo impreso: lo que un porqué copia entre « y »
       cuando cita un solo inciso tiene que estar en ese inciso.
     · `incisosSueltos`: lo mismo para un inciso que la página copia
       solo, sin su lista: por norma, artículo y letra, el id de la
       tarjeta que lo trae en su párrafo `cita-guia`.
     · `listasDeNumerales`: por norma, el id de la lista de la página
       que copia, uno por uno, los numerales de un artículo. Lo que un
       porqué copia entre « y » cuando cita un solo numeral tiene que
       estar en ese numeral, y también la letra que señala («es la d)
       del numeral 2», o el paso «d) Mixto.» de una secuencia).
     · `lineas`: las formas de línea de su lista de Recursos que se
       salen de «art. N, pág. N»: 'lista' («arts. 1, 2 y 3»), 'título'
       («Título III y art. 64»), 'firmas' («art. 76 y firmas»),
       'columna' («, columna izquierda» al final) e 'inciso' («art.
       140, inciso c)»: una línea así solo deja citar ese inciso, no el
       artículo entero). El rango («arts. 15 a 19») y la pareja
       («arts. 7 y 8») se leen siempre.
     · `minimos`: cuántos tramos y cuántas citas tiene que haber, por
       lo menos, para dar por leída la misión (por defecto 20 y 60).
   · apartados: el cuarto modelo, para un documento que no tiene
     artículos sino apartados numerados. Lleva `documento`, el nombre
     con que se cita («CNB»); `lista`, el id de la lista de Recursos que
     trae una línea por apartado con sus páginas; `aparte`, lo que se
     cita sin ser un apartado (la portada interior), que solo vale si
     esa lista lo trae; `subapartados`, cuántos hijos tiene cada
     apartado que cubre a los suyos ({ '2.9': 3 }: 2.9.1, 2.9.2 y
     2.9.3); `incisos`, la última letra de cada apartado que se cita
     por inciso; `apoyos`, la lista de Recursos de los otros documentos
     y las formas enteras con que se citan; `rotulos`, cuántos apartados
     tiene que imprimir la página con su número delante para comparar
     con ellos lo que un porqué copia entre comillas; y `minimos`,
     cuántas líneas y cuántas citas hacen falta para dar por leída la
     misión (por defecto 20 y 60).
   · guia: el quinto modelo, para una guía que no tiene artículos ni
     apartados numerados y se cita por paso o por parte. Lleva
     `documento`, el nombre con que se cita, con su año («Guía del PEC
     (2008)»); `lista`, el id de la lista de Recursos que trae una línea
     por parte con sus páginas («Paso 4, págs. 27 a 29»); `partes`, las
     partes que tiene la guía, con la forma de las claves de la tabla
     PARTES de la sonda propia de la misión ('paso 1'… 'paso 7',
     'Introducción', 'Glosario'…), que se leen de esa sonda y no se
     copian aquí; y `minimos`, cuántas citas hacen falta para dar por
     leída la misión (por defecto 60). En la cita el paso va con
     mayúscula («Paso 4»): la minúscula solo es la forma de la clave.
     Una misión lleva uno solo de los cinco: `normas`, `acuerdo`,
     `articulosConPagina`, `apartados` o `guia`.
   · palabrasDelCrucigrama: cuántas palabras tiene que traer, por lo
     menos, el crucigrama de la misión para darlo por leído. Por defecto
     seis; solo lo declara la misión cuyo crucigrama trae menos.
   · nombresDeNivel: palabras que en esa misión son el nombre de un
     nivel de desempeño y no un elogio. Solo pasan entre « y »; sin
     comillas, o en otra misión, siguen saliendo rojas.
   · pendiente: lo que no tiene fuente oficial; solo puede salir en el
     bloque «pendiente» de la pantalla de información.
   · avisados: ⚠️ AVISADOS, NO CORREGIDOS. Los datos se copian tal
     cual, y el encargo pide no arreglar por cuenta propia lo que no
     cuadre, sino avisarlo. Aquí va lo avisado, con su razón, para que
     la sonda lo diga en cada corrida en vez de callarlo. Esta lista
     solo baja: si el dato se arregla, la sonda pide quitar su línea.
   · tolerancia: las pruebas del encargo. En «vale», la respuesta, el
     número de la pregunta escrita (desde cero) y si debe valer; en
     «hueco», lo escrito, el número del hueco y si debe valer.
   · dibujos: los de 360 por 300, los de 96 por 96 sin texto y el
     retrato. Con `etiquetados`, cada dibujo lleva role="img" y su
     aria-label; con `campos`, la misión usa los tres campos de dibujo;
     con `retratoDe`, el retrato es copia exacta del de esa misión;
     con `nota`, el ancho y el alto de cada nota del dibujo de la
     exploración (por defecto 100 por 94).
   ══════════════════════════════════════════════════════════════ */
const MISIONES = [
  {
    id: 'D01', carpeta: 'directiva-d01-concurso', pagina: 'd01-concurso.html', propio: 'd01-concurso-propio.js',
    llave: 'afianza_d01_v1', datos: 'AFIANZA_D01', caja: 'afianzaD01',
    temas: ['juntas', 'clases', 'partes', 'adjudicacion'],
    normas: { 'Reglamento': 'normas-reglamento', 'Estatuto': 'normas-estatuto' },
    pendiente: /2027|lector electr[oó]nico|temario/i, pendienteDice: 'el temario y la fecha de 2027, el lector electrónico',
    avisados: {
      'Estatuto, art. 17': 'lo cita el porqué de CONCURSO en el crucigrama. El artículo dice eso en el PDF, pero D01 no lo usa en ninguna otra parte y su pestaña Recursos no lo lista.'
    },
    tolerancia: {
      dice: '«ponderasion» vale y «sueldos» no; «director departamenal» vale y «junta departamental» no; «veinte» y «20» valen y «21» no',
      vale: [['ponderasion', 0, true], ['Tabla de Ponderación de Méritos', 0, true], ['sueldos', 0, false], ['tabla', 0, false],
        ['director departamenal', 1, true], ['El Director Departamental de Educación', 1, true], ['junta departamental', 1, false], ['el director', 1, false], ['la junta y el director departamental', 1, false],
        ['veinte', 2, true], ['20', 2, true], ['20 días hábiles', 2, true], ['21', 2, false], ['200', 2, false], ['', 2, false]],
      hueco: [['lectibo', '5', true], ['Lectivo.', '5', true], ['electivo', '5', true], ['escolar', '5', false],
        ['tres', '2', true], ['3', '2', true], ['4', '2', false], ['trece', '2', false], ['por escrito', '1', true], ['', '1', false]]
    },
    dibujos: { grandes: ['d01-despacho.svg'], chicos: [], retrato: 'd01-marta.svg', dice: 'el despacho de 360 por 300 y el retrato' }
  },
  {
    id: 'D03', carpeta: 'directiva-d03-estatuto', pagina: 'd03-estatuto.html', propio: 'd03-estatuto-propio.js',
    llave: 'afianza_d03_v1', datos: 'AFIANZA_D03', caja: 'afianzaD03',
    temas: ['ingr', 'debe', 'movi', 'disc'],
    articulosConPagina: { normas: { 'Ley': 'paginas-ley', 'Reglamento': 'paginas-reglamento' }, aparte: ['encabezado', 'firmas'] },
    pendiente: /2027|temario|reformas?\b|siguen? vigentes?|prevalece|Manual de Puestos|C[oó]digo de [EÉ]tica|Manual de Evaluaci[oó]n/i,
    pendienteDice: 'el temario de 2027, las reformas y qué artículos siguen vigentes, qué redacción prevalece y el Manual de Puestos y Salarios',
    avisados: {},
    tolerancia: {
      dice: '«30» y «treinta» valen y «31» y «300» no; «90» y «noventa» valen y «30» y «treinta» no; «9» y «nueve» valen y «12» y «3» no; «boluntarios», «cuatro», «4», «menor», «año», «ano» y «acuerdo» valen y «obligatorios», «5», «tres», «mayor», «mes» y «decreto» no',
      vale: [['30', 0, true], ['treinta', 0, true], ['Treinta días', 0, true], ['trenta', 0, true], ['31', 0, false], ['300', 0, false], ['', 0, false],
        ['90', 1, true], ['noventa', 1, true], ['Noventa días', 1, true], ['nobenta', 1, true], ['30', 1, false], ['treinta', 1, false], ['900', 1, false],
        ['9', 2, true], ['nueve', 2, true], ['Nueve días calendario', 2, true], ['nuebe', 2, true], ['12', 2, false], ['3', 2, false], ['doce', 2, false], ['', 2, false]],
      hueco: [['boluntarios', '1', true], ['Voluntarios.', '1', true], ['obligatorios', '1', false], ['cuatro', '2', true], ['4', '2', true], ['5', '2', false], ['tres', '2', false],
        ['menor', '3', true], ['mayor', '3', false], ['año', '4', true], ['ano', '4', true], ['mes', '4', false], ['acuerdo', '5', true], ['Acuerdo.', '5', true], ['decreto', '5', false], ['', '1', false]]
    },
    dibujos: {
      grandes: ['d03-cartelera.svg', 'd03-tablero.svg'], retrato: 'd03-marta.svg', retratoDe: ['D01', 'd01-marta.svg'], etiquetados: true, campos: true,
      chicos: ['d03-m-concurso.svg', 'd03-m-propiedad.svg', 'd03-m-licencia.svg', 'd03-m-revision.svg', 'd03-m-audiencia.svg', 'd03-m-prescripcion.svg',
        'd03-a-servicio.svg', 'd03-a-directiva.svg', 'd03-a-tecnica.svg', 'd03-a-departamental.svg'],
      dice: 'la cartelera y el tablero de 360 por 300, diez dibujos de 96 por 96 sin texto y el retrato'
    }
  },
  {
    id: 'D04', carpeta: 'directiva-d04-ley-fundamental', pagina: 'd04-ley-fundamental.html', propio: 'd04-ley-fundamental-propio.js',
    llave: 'afianza_d04_v1', datos: 'AFIANZA_D04', caja: 'afianzaD04',
    temas: ['sist', 'tipo', 'gob', 'grat'],
    /* Tres fuentes, cada una con su lista de Recursos, citadas por
       artículo, por numeral o por inciso, y página. El mismo número de
       artículo es otro en cada norma: por eso los incisos y los
       numerales van por norma. Su lista trae dieciséis tramos, dos de
       ellos con tres artículos seguidos y uno que solo lista un inciso
       (el c) del artículo 140 del Reglamento General). */
    articulosConPagina: {
      normas: { 'Ley': 'paginas-ley', 'Reglamento General': 'paginas-reglamento-general', 'Reglamento de Centros': 'paginas-reglamento-centros' }, aparte: ['encabezado'],
      incisos: { 'Reglamento General': { 23: 'c', 140: 'c' }, 'Reglamento de Centros': { 9: 'b', 10: 'i' } },
      numerales: { 'Ley': { 15: 3, 20: 4, 25: 4 }, 'Reglamento de Centros': { 7: 7 } },
      /* Lo impreso que la página copia con un sitio fijo: los siete
         numerales del artículo 7 y el inciso c) del artículo 140. */
      listasDeNumerales: { 'Reglamento de Centros': { 7: 'siete-clasificaciones' } },
      incisosSueltos: { 'Reglamento General': { 140: { c: 'consejo-de-maestros' } } },
      lineas: ['lista', 'inciso'], minimos: { tramos: 16, citas: 120 }
    },
    pendiente: /2027|temario|reformas?\b|siguen? vigentes?/i,
    pendienteDice: 'el temario de 2027, las reformas y qué artículos siguen vigentes',
    avisados: {},
    tolerancia: {
      dice: '«200» y «doscientos» valen y «180», «20», «cien» y «trescientos» no; «la gestión pedagógica» y «los resultados de calidad» valen y la matrícula y el presupuesto anual no; «Reglamento de los Educandos» vale y el de Participación de la Comunidad Educativa y el Reglamento General no; «Gratuíta.», «proibida», «clace», «mensualmete» y «sivil» valen y «pagada», «permitida», «trabajo», «anualmente» y «penal» no',
      vale: [['200', 0, true], ['doscientos', 0, true], ['Doscientos días', 0, true], ['dosientos', 0, true], ['Son dosientos', 0, true], ['al menos 200 días de clase', 0, true], ['180', 0, false], ['20', 0, false], ['cien', 0, false], ['trescientos', 0, false], ['', 0, false],
        ['de la gestión pedagógica', 1, true], ['la jestion pedagojica', 1, true], ['de los resultados de calidad', 1, true], ['De la gestión pedagógica y de los resultados de calidad de la acción educativa', 1, true], ['de la matrícula', 1, false], ['del presupuesto anual', 1, false], ['', 1, false],
        ['Reglamento de los Educandos', 2, true], ['al reglamento de los educandoz', 2, true], ['en el de los educandos', 2, true], ['Reglamento de Participación de la Comunidad Educativa', 2, false], ['el Reglamento General', 2, false], ['', 2, false]],
      hueco: [['gratuita', '1', true], ['Gratuíta.', '1', true], ['gratuta', '1', true], ['pagada', '1', false], ['prohibida', '2', true], ['proibida', '2', true], ['permitida', '2', false], ['clase', '3', true], ['clases', '3', true], ['clace', '3', true], ['trabajo', '3', false],
        ['mensualmente', '4', true], ['mensualmete', '4', true], ['anualmente', '4', false], ['civil', '5', true], ['sivil', '5', true], ['Civil.', '5', true], ['penal', '5', false], ['', '1', false]]
    },
    dibujos: {
      grandes: ['d04-centro.svg', 'd04-cartelera.svg'], retrato: 'd04-marta.svg', retratoDe: ['D01', 'd01-marta.svg'], etiquetados: true, campos: true,
      /* Las puertas de la fachada son más chicas que las notas de las
         otras misiones: 96 por 80. */
      nota: [96, 80],
      chicos: ['d04-m-prebasica.svg', 'd04-m-basica.svg', 'd04-m-media.svg', 'd04-m-superior.svg', 'd04-m-noformal.svg', 'd04-m-informal.svg',
        'd04-a-urbano.svg', 'd04-a-carretera.svg', 'd04-a-herradura.svg', 'd04-a-frontera.svg'],
      dice: 'la fachada del centro y la cartelera de 360 por 300, diez dibujos de 96 por 96 sin texto, los tres puzzles y el retrato'
    }
  },
  {
    id: 'D08', carpeta: 'directiva-d08-pec-poa-pcc', pagina: 'd08-pec-poa-pcc.html', propio: 'd08-pec-poa-pcc-propio.js',
    llave: 'afianza_d08_v1', datos: 'AFIANZA_D08', caja: 'afianzaD08',
    temas: ['herramientas', 'pec', 'planes', 'gestion'],
    normas: { 'Reglamento de Gestión': 'normas-gestion', 'Reglamento General': 'normas-general', 'Reglamento de Centros': 'normas-centros', 'Reglamento de Financiamiento': 'normas-financiamiento' },
    pendiente: /2027|temario|gu[ií]a del PEC|formato del POA|qu[eé] lleva el PCC/i, pendienteDice: 'el temario de 2027, la guía del PEC, el formato del POA y qué lleva el PCC',
    avisados: {},
    tolerancia: {
      dice: '«8» y «ocho» valen y «9» y «80» no; «direccion distrtal» vale y «departamental» no; «plan educatibo de centro» vale y «proyecto» no',
      vale: [['8', 0, true], ['ocho', 0, true], ['Son ocho instrumentos', 0, true], ['9', 0, false], ['80', 0, false], ['nueve', 0, false], ['', 0, false],
        ['la direccion distrtal', 1, true], ['La Dirección Municipal', 1, true], ['la direccion departamental', 1, false], ['la distrital y la departamental', 1, false], ['el director', 1, false],
        ['plan educatibo de centro', 2, true], ['Plan Educativo de Centro', 2, true], ['proyecto educativo de centro', 2, false], ['plan de centro', 2, false]],
      hueco: [['concrto', '1', true], ['Evaluable.', '2', true], ['lokal', '3', true], ['nacional', '3', false], ['reforsamiento', '4', true],
        ['educatiba', '5', true], ['factible', '1', false], ['educacion', '5', false], ['', '1', false]]
    },
    dibujos: {
      grandes: ['d08-mural.svg', 'd08-estante.svg'], retrato: 'd08-marta.svg', retratoDe: ['D01', 'd01-marta.svg'], etiquetados: true, campos: true,
      chicos: ['d08-m-principios.svg', 'd08-m-recursos.svg', 'd08-m-estrategia.svg', 'd08-m-reglamento.svg', 'd08-m-gestion.svg', 'd08-m-cfe.svg',
        'd08-a-centro.svg', 'd08-a-distrito.svg', 'd08-a-departamento.svg', 'd08-a-central.svg'],
      dice: 'el mural y el estante de 360 por 300, diez dibujos de 96 por 96 sin texto y el retrato'
    }
  },
  {
    id: 'D09', carpeta: 'directiva-d09-funciones-archivo', pagina: 'd09-funciones-archivo.html', propio: 'd09-funciones-archivo-propio.js',
    llave: 'afianza_d09_v1', datos: 'AFIANZA_D09', caja: 'afianzaD09',
    temas: ['quien', 'gest', 'acom', 'arch'],
    /* Una sola fuente, citada por artículo, inciso y página. Su lista
       de Recursos trae líneas con título, con firmas, con columna y
       con tres artículos seguidos, y tiene nueve tramos, no veinte. */
    articulosConPagina: {
      normas: { 'Reglamento': 'paginas-reglamento' }, aparte: ['encabezado'],
      incisos: { 'Reglamento': { 64: 'h', 65: 'm' } }, listasDeIncisos: { 'Reglamento': { 64: 'ocho-funciones', 65: 'trece-funciones' } },
      lineas: ['lista', 'título', 'firmas', 'columna'], minimos: { tramos: 9, citas: 100 }
    },
    pendiente: /2027|temario|reformas?\b|siguen? vigentes?|competencias?\b/i,
    pendienteDice: 'el temario de 2027, las reformas y qué artículos siguen vigentes, y el perfil de competencias que el art. 71 deja a un Manual',
    avisados: {},
    tolerancia: {
      dice: '«13» y «trece» valen y «12», «8» y «ocho» no; «sistema nacional» y «Sistema Nacional de Información Educativa» valen y la Dirección Departamental no; «manual de puestos» y «Manual de Clasificación de Puestos y Salarios» valen; «alimetar», «imformacion», «rejistro», «Uso.» e «imbentario» valen y «actualizar», «matricula» y «cuidado» no',
      vale: [['13', 0, true], ['trece', 0, true], ['Trece funciones', 0, true], ['trese', 0, true], ['Son trece, de la a) a la m)', 0, true], ['trece, no ocho', 0, true], ['12', 0, false], ['ocho', 0, false], ['8', 0, false], ['doce', 0, false], ['tres', 0, false], ['', 0, false],
        ['Sistema Nacional de Información Educativa', 1, true], ['el sistema nasional', 1, true], ['de conformidad a lo dispuesto en el sistema nacional de informacion educativa', 1, true], ['la Dirección Departamental', 1, false], ['el reglamento', 1, false], ['', 1, false],
        ['Manual de Clasificación de Puestos y Salarios', 2, true], ['en el manual de puestos', 2, true], ['manual de clasificasion', 2, true], ['En el Manual de Clasificación de Puestos y Salarios Docentes y Administrativos, no en el artículo 65', 2, true], ['en el artículo 65', 2, false], ['Reglamento de Carrera Docente', 2, false], ['el manual', 2, false], ['', 2, false]],
      hueco: [['alimentar', '1', true], ['Alimentar.', '1', true], ['alimetar', '1', true], ['actualizar', '1', false], ['cargar', '1', false], ['información', '2', true], ['imformacion', '2', true], ['educacion', '2', false],
        ['registro', '3', true], ['rejistro', '3', true], ['registros', '3', true], ['matricula', '3', false], ['uso', '4', true], ['Uso.', '4', true], ['cuidado', '4', false], ['inventario', '5', true], ['imbentario', '5', true], ['archivo', '5', false], ['', '1', false]]
    },
    dibujos: {
      grandes: ['d09-archivero.svg', 'd09-mesa.svg'], retrato: 'd09-marta.svg', retratoDe: ['D01', 'd01-marta.svg'], etiquetados: true, campos: true,
      /* Los cajones del archivero son más anchos y más bajos que las notas
         de las otras misiones: 128 por 68. */
      nota: [128, 68],
      chicos: ['d09-m-orientar.svg', 'd09-m-relaciones.svg', 'd09-m-acompanar.svg', 'd09-m-proyeccion.svg', 'd09-m-evaluacion.svg', 'd09-m-desempeno.svg',
        'd09-a-himno.svg', 'd09-a-territorio.svg', 'd09-a-patrimonio.svg', 'd09-a-comites.svg'],
      dice: 'el archivero y la mesa de 360 por 300, diez dibujos de 96 por 96 sin texto, los tres puzzles y el retrato'
    }
  },
  {
    id: 'D13', carpeta: 'directiva-d13-cnb', pagina: 'd13-cnb.html', propio: 'd13-cnb-propio.js',
    llave: 'afianza_d13_v1', datos: 'AFIANZA_D13', caja: 'afianzaD13',
    temas: ['nat', 'rumbo', 'concr', 'estr'],
    /* Un solo documento, citado por apartado, capítulo o inciso, sin
       página, y dos apoyos con su propia lista de Recursos. Los hijos de
       cada apartado y la última letra de cada lista de incisos son los
       que trae la sonda propia de la misión (TABLA e INCISOS de
       _dev/verifica-directiva-d13.js), que los leyó en la imagen de
       cada página. La página imprime con su número delante doce
       apartados: los tres ámbitos, los tres ejes y las seis políticas. */
    apartados: {
      documento: 'CNB', lista: 'paginas-cnb', aparte: ['portada interior'],
      subapartados: { '2.6': 6, '2.9': 3, '2.11': 3, '3.1': 4, '3.3': 3, '3.4': 3 },
      incisos: { '2.2': 'i', '2.4': 'k', '2.5': 'l', '2.8': 'i', '3.4.1': 'n' },
      apoyos: { lista: 'paginas-apoyo', formas: ['Versión Sintetizada, apartado \\d', 'Ley Fundamental de Educación, art\\. 90, numeral 1\\)'] },
      rotulos: 12, minimos: { citas: 130 }
    },
    pendiente: /2027|temario|CNB posterior|siguen? vigentes?/i,
    pendienteDice: 'el temario de 2027, un CNB posterior y qué partes siguen vigentes',
    avisados: {},
    tolerancia: {
      dice: '«de la gestión educativa», «del liderazgo académico» y «del cumplimiento escolar» valen y la normativa y la supervisión no (rechaza); «11» y «once» valen y «4», «cuatro», «12» y «doce» no (rechaza); «en el aula» vale y el horario, las horas y la asignatura no (rechaza); «Nuebe.», «Educatibos», «asignatuar», «Aula.» y «medyda» valen y «seis», «curriculares», «materia», «hora» y «meta» no',
      vale: [['de la gestión educativa', 0, true], ['la jestion educatiba', 0, true], ['del liderazgo académico', 0, true], ['del cumplimiento escolar', 0, true], ['De la gestión educativa, del liderazgo académico y del cumplimiento escolar', 0, true], ['de la normativa nacional', 0, false], ['de la supervisión de la gestión educativa', 0, false], ['de la gestión curricular', 0, false], ['', 0, false],
        ['11', 1, true], ['once', 1, true], ['Once objetivos', 1, true], ['onze', 1, true], ['4', 1, false], ['cuatro', 1, false], ['once o cuatro', 1, false], ['12', 1, false], ['doce', 1, false], ['once o doce', 1, false], ['nueve', 1, false], ['', 1, false],
        ['en el aula', 2, true], ['En el aula, en el momento del aprendizaje', 2, true], ['en la aula', 2, true], ['en el alua', 2, true], ['en el horario', 2, false], ['en dos horas a la semana', 2, false], ['en una asignatura', 2, false], ['en el aula y en el horario', 2, false], ['en el departamento', 2, false], ['', 2, false]],
      hueco: [['9', '1', true], ['nueve', '1', true], ['Nuebe.', '1', true], ['6', '1', false], ['seis', '1', false], ['doce', '1', false], ['educativos', '2', true], ['Educatibos', '2', true], ['curriculares', '2', false],
        ['asignatura', '3', true], ['asignatuar', '3', true], ['Asignaturas', '3', true], ['materia', '3', false], ['aula', '4', true], ['Aula.', '4', true], ['aulas', '4', true], ['hora', '4', false], ['casa', '4', false], ['medida', '5', true], ['medda', '5', true], ['medyda', '5', true], ['meta', '5', false], ['nota', '5', false], ['', '1', false]]
    },
    dibujos: {
      grandes: ['d13-ejecucion.svg', 'd13-cartelera.svg'], retrato: 'd13-marta.svg', retratoDe: ['D01', 'd01-marta.svg'], etiquetados: true, campos: true,
      /* Las notas del esquema de quién hace qué miden lo mismo que las
         puertas de D04: 96 por 80. */
      nota: [96, 80],
      chicos: ['d13-a-prebasica.svg', 'd13-a-basica.svg', 'd13-a-media.svg', 'd13-a-superior.svg', 'd13-m-correlacion.svg', 'd13-m-diversidad.svg', 'd13-m-genero.svg', 'd13-m-pobreza.svg', 'd13-m-docente.svg', 'd13-m-desempeno.svg'],
      dice: 'el esquema de quién hace qué y la cartelera de 360 por 300, diez dibujos de 96 por 96 sin texto, los tres puzzles y el retrato'
    }
  },
  {
    id: 'D14', carpeta: 'directiva-d14-evaluacion-0158', pagina: 'd14-evaluacion-0158.html', propio: 'd14-evaluacion-0158-propio.js',
    llave: 'afianza_d14_v1', datos: 'AFIANZA_D14', caja: 'afianzaD14',
    temas: ['base', 'preb', 'basi', 'medi'],
    acuerdo: { nombre: 'Acuerdo 0158-SE-2025', lista: 'paginas-acuerdo', aparte: ['transcripción'] },
    /* «instructivo» no es pendiente: el acuerdo sí dice que se emite en
       marzo. Lo pendiente es su texto, que nadie afirma. */
    pendiente: /2027|temario|cu[aá]ntos parciales|(?:dos|tres|cuatro|cinco|seis|\d+) parciales|con decimales|nota se registra|sigue vigente/i,
    pendienteDice: 'el temario de 2027, cuántos parciales hay, las notas con decimales, qué nota se registra después de la recuperación y si sigue vigente',
    nombresDeNivel: ['Excelente'],
    avisados: {},
    tolerancia: {
      dice: '«70» y «setenta» valen y «60» y «700» no; «una vez» vale y «dos veces» no; «20», «veinte semanas» y «6 meses» valen y «21» no; «formatiba», «termino», «final», «sertificar», «autoevalue» y «recuperasion» valen y «sumativa», «inicio» y «reforzamiento» no',
      vale: [['70', 0, true], ['setenta', 0, true], ['Setenta puntos', 0, true], ['setnta', 0, true], ['60', 0, false], ['700', 0, false], ['', 0, false],
        ['una vez', 1, true], ['1', 1, true], ['Una vez al finalizar el año', 1, true], ['dos', 1, false], ['2', 1, false], ['dos veces', 1, false],
        ['20', 2, true], ['veinte semanas', 2, true], ['6 meses', 2, true], ['seis meces', 2, true], ['21', 2, false], ['anual', 2, false], ['', 2, false]],
      hueco: [['formatiba', '1', true], ['Formativa.', '1', true], ['sumativa', '1', false], ['termino', '2', true], ['final', '2', true], ['inicio', '2', false],
        ['sertificar', '3', true], ['autoevalue', '4', true], ['recuperasion', '5', true], ['reforzamiento', '5', false], ['', '1', false]]
    },
    dibujos: {
      grandes: ['d14-cartelera.svg', 'd14-archivo.svg'], retrato: 'd14-marta.svg', retratoDe: ['D01', 'd01-marta.svg'], etiquetados: true, campos: true,
      chicos: ['d14-m-inicio.svg', 'd14-m-proceso.svg', 'd14-m-logro.svg', 'd14-m-inicial.svg', 'd14-m-basico.svg', 'd14-m-avanzado.svg',
        'd14-a-registro.svg', 'd14-a-portafolio.svg', 'd14-a-dialogo.svg', 'd14-a-rubrica.svg'],
      dice: 'la cartelera y el archivo de 360 por 300, diez dibujos de 96 por 96 sin texto y el retrato'
    }
  },
  {
    /* La misión de la guía del PEC no tiene número en el concurso: su
       id es 'PEC', y sus llaves, afianza_pec_*. */
    id: 'PEC', carpeta: 'directiva-pec-guia-2008', pagina: 'pec-guia-2008.html', propio: 'pec-guia-2008-propio.js',
    llave: 'afianza_pec_v1', datos: 'AFIANZA_PEC', caja: 'afianzaPEC',
    temas: ['base', 'diag', 'rumbo', 'oper'],
    /* Un solo documento, sin artículos ni apartados numerados: se cita
       por paso o por parte, sin página. Las partes son las de la tabla
       PARTES de la sonda propia de la misión, leídas de su archivo. */
    guia: { documento: 'Guía del PEC (2008)', lista: 'paginas-guia', partes: partesDeSonda('verifica-directiva-pec-guia-2008.js'), minimos: { citas: 100 } },
    /* Su crucigrama trae cinco palabras y no ocho: se le quitaron tres
       para que los cuatro temas pesaran parejo. */
    palabrasDelCrucigrama: 5,
    pendiente: /2027|temario|edición más reciente|siguen? vigentes?|guías? del (PCC|PES|PAS)/i,
    pendienteDice: 'el temario de 2027, una edición más reciente de la guía, si sus metas siguen vigentes y las guías del PCC, del PES y del PAS',
    avisados: {},
    tolerancia: {
      dice: '«3 a 5», «tres a cinco» y sus mezclas valen y «5 a 10» no (rechaza); «mensual», «mensuales», «mensualmente» y «cada mes» valen y «anual» y «semanal» no (rechaza); «3» y «tres» valen y «5», «6» y «7» no (rechaza); «factibel», «comunida», «Seis.», «negosiables» y «conpromisos» valen y «posible», «escuela», «siete», «cambiables» y «objetivos» no',
      vale: [['3 a 5 años', 0, true], ['de tres a cinco años', 0, true], ['3 a cinco', 0, true], ['Para un período de 3 a 5 años, aunque se revisa cada año', 0, true], ['tres a sinco', 0, true], ['5 a 10 años', 0, false], ['cinco a diez', 0, false], ['3 años', 0, false], ['un año', 0, false], ['', 0, false],
        /* El caso que solo frena la lista «rechaza»: «5 a 10 años» ya no
           pasa por las claves (le falta el 3); esta respuesta trae el 3 y
           el 5, y además el 10. Sin «rechaza», pasaría. */
        ['de 3 a 5 o de 5 a 10 años', 0, false],
        ['cada mes', 1, true], ['mensualmente', 1, true], ['Con reuniones mensuales', 1, true], ['mensaul', 1, true], ['cada año', 1, false], ['anual', 1, false], ['semanal', 1, false], ['cada semana', 1, false], ['', 1, false],
        ['3', 2, true], ['tres', 2, true], ['En tres equipos', 2, true], ['5', 2, false], ['seis', 2, false], ['siete equipos', 2, false], ['2', 2, false], ['', 2, false]],
      hueco: [['factible', '1', true], ['factibel', '1', true], ['Factible.', '1', true], ['posible', '1', false], ['comunidad', '2', true], ['comunida', '2', true], ['escuela', '2', false],
        ['6', '3', true], ['seis', '3', true], ['Seis.', '3', true], ['5', '3', false], ['siete', '3', false], ['negociables', '4', true], ['negosiables', '4', true], ['negociable', '4', true], ['cambiables', '4', false],
        ['compromisos', '5', true], ['compromiso', '5', true], ['conpromisos', '5', true], ['objetivos', '5', false],
        ['energia', '6', true], ['Energía.', '6', true], ['fuerza', '6', false], ['identidad', '7', true], ['identida', '7', true], ['señas', '7', false], ['sello', '8', true], ['selo', '8', true], ['marca', '8', false], ['generales', '9', true], ['jenerales', '9', true], ['estratégicos', '9', false], ['', '1', false],
        /* Dos letras seguidas cambiadas de lugar cuentan como una sola
           falta: la sonda del navegador teclea «generlaes» en el último
           hueco y cuenta con que valga. */
        ['comrpomisos', '5', true], ['generlaes', '9', true]]
    },
    dibujos: {
      grandes: ['pec-plenaria.svg', 'pec-archivo.svg'], retrato: 'pec-marta.svg', retratoDe: ['D01', 'd01-marta.svg'], etiquetados: true, campos: true,
      /* Las notas de la cartelera de la plenaria miden lo mismo que las
         puertas de D04 y las notas de D13: 96 por 80. */
      nota: [96, 80],
      chicos: ['pec-a-vision.svg', 'pec-a-mision.svg', 'pec-a-principios.svg', 'pec-a-estrategia.svg', 'pec-m-historia.svg', 'pec-m-administrativa.svg', 'pec-m-pedagogica.svg', 'pec-m-convivencial.svg', 'pec-m-organizativa.svg', 'pec-m-comunitaria.svg'],
      dice: 'la cartelera de la plenaria y el archivo de 360 por 300, diez dibujos de 96 por 96 sin texto, los tres puzzles y el retrato'
    }
  }
];
const mision = id => MISIONES.find(m => m.id === id);
/* «D01, D03, D04… y PEC»: la tabla dicha de corrido. */
const enLista = (xs, y) => xs.length > 1 ? xs.slice(0, -1).join(', ') + ' ' + y + ' ' + xs[xs.length - 1] : String(xs[0] || '');

/* Las dos rayas que no se escriben en lo que se lee. Van por su número
   para que este archivo tampoco las lleve. */
const RAYAS = new RegExp('[' + String.fromCharCode(8212) + String.fromCharCode(8211) + ']');
/* Formas que solo existen hablando de tú, y órdenes de tú al empezar una
   instrucción. Las misiones que estrenan la sección son del maestro. */
const TUTEO = /\b(tú|tu|tus|ti|te|contigo|tienes|puedes|debes|quieres|sabes|haz|has|eres|estás|vas|elige|pulsa|ganaste|lograste|obtuviste|fíjate)\b/i;
const TUTEO_ORDEN = /(^|[.:»!?] )(Toca|Escribe|Elige|Marca|Ordena|Completa|Busca|Arma|Lee|Mira|Prueba|Intenta|Sigue|Vuelve|Recarga|Encuentra|Forma|Responde) /;
/* Palabras que califican. En los textos fijos del motor no puede ir
   ninguna; en los datos sí se habla de «puntaje» y de «calificación»,
   porque es lo que dice la norma del concurso, así que ahí solo se
   buscan las que felicitan o regañan a quien estudia. */
const CALIFICA = /(^|[^a-záéíóúñ])(notas?|calificaci[oó]n|calificad[oa]|puntajes?|punteo|puntos?|aciertos?|acert[oó]|correct[oa]s?|incorrect[oa]s?|aprobad[oa]|reprobad[oa]|excelente|sobresaliente|insuficiente|deficiente|muy bien|perfecto|bravo|felicidades|felicitaciones)(?![a-záéíóúñ])/i;
const ELOGIO = /(^|[^a-záéíóúñ])(excelente|sobresaliente|insuficiente|deficiente|muy bien|muy mal|bravo|genial|felicidades|felicitaciones|incorrect[oa]s?|respuesta correcta|acert[oó]|fall[oó]|su nota|su puntaje|su calificaci[oó]n)(?![a-záéíóúñ])/i;
const GRADO = /\d\s?[º°]|\b(primer|segundo|tercer|cuarto|quinto|sexto|séptimo|octavo|noveno) grado\b/i;

/* ── herramientas ────────────────────────────────────────────── */
const lee = rel => fs.readFileSync(path.join(RAIZ, rel), 'utf8');
const sinEtiquetas = s => String(s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const sinComentariosHtml = s => s.replace(/<!--[\s\S]*?-->/g, '');
const sinComentariosJs = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
const sinComentariosCss = s => s.replace(/\/\*[\s\S]*?\*\//g, '');
const rango = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

/* Todas las cadenas de un dato, con la ruta de cada una. */
function cadenas(v, ruta, saco) {
  saco = saco || [];
  if (typeof v === 'string') saco.push({ ruta: ruta || '', txt: v });
  else if (Array.isArray(v)) v.forEach((x, i) => cadenas(x, ruta + '[' + i + ']', saco));
  else if (v && typeof v === 'object') Object.keys(v).forEach(k => cadenas(v[k], ruta + '.' + k, saco));
  return saco;
}

/* El trozo de página de un elemento con id, hasta que cierra su etiqueta. */
function bloque(html, id, etiqueta) {
  const abre = new RegExp('<' + etiqueta + '\\b[^>]*\\bid="' + id + '"[^>]*>', 'i').exec(html);
  if (!abre) return null;
  const re = new RegExp('<(/?)' + etiqueta + '\\b[^>]*>', 'gi');
  re.lastIndex = abre.index + abre[0].length;
  let hondo = 1, m;
  while ((m = re.exec(html))) {
    hondo += m[1] ? -1 : 1;
    if (!hondo) return html.slice(abre.index, m.index + m[0].length);
  }
  return null;
}

/* Los números de artículo de un tramo: «77, 78 y 89», «71 a 89», «76
   numeral 2, y 77». Un numeral no es un artículo y no se cuenta. */
function numeros(tramo) {
  const out = [];
  tramo.replace(/,? numeral(?:es)? \d+(?: y \d+)*/g, '').split(/, y |, | y /).forEach(t => {
    const r = /^(\d+) a (\d+)$/.exec(t.trim()), u = /^(\d+)$/.exec(t.trim());
    if (r) rango(+r[1], +r[2]).forEach(n => out.push(n));
    else if (u) out.push(+u[1]);
  });
  return out;
}
/* Las citas con su norma: «Reglamento, arts. 91 y 92; Estatuto, art. 23»
   en una misión, «Reglamento de Gestión, arts. 11 y 12» en otra. Los
   nombres son los de la misión que se está mirando. La coma puede
   faltar: en un dibujo la norma y el artículo van en renglones seguidos
   («Reglamento General» y debajo «art. 140»), y es la misma cita. */
const ARTS = 'arts?\\. (\\d+(?:(?: numeral(?:es)? \\d+(?: y \\d+)*)?(?:, y |, | y | a )\\d+)*)';
function citas(texto, nombres) {
  const out = [], re = new RegExp('(' + nombres.join('|') + '),? ' + ARTS, 'g');
  let m;
  while ((m = re.exec(String(texto)))) numeros(m[2]).forEach(n => out.push({ norma: m[1], n }));
  return out;
}
/* Los artículos que se nombran sin decir la norma (en la etiqueta de una
   pieza, «75 % art. 78», en un dibujo o en la nota de dónde salió cada
   dato). */
function sueltos(texto, nombres) {
  const out = [], re = new RegExp('(' + nombres.join('|') + ')?,? ?\\b' + ARTS, 'g');
  let m;
  while ((m = re.exec(String(texto)))) if (!m[1]) numeros(m[2]).forEach(n => out.push(n));
  return out;
}
/* Los artículos que la pestaña Recursos de la misión dice que usa, norma
   por norma: «Art. 26», «Arts. 19, 21 y 22», «Arts. 9 a 14». */
function declarados(pagina, normas) {
  const out = {};
  Object.keys(normas).forEach(norma => {
    const ul = bloque(pagina, normas[norma], 'ul') || '', set = new Set();
    (ul.match(/<strong>Arts?\.[^<]*<\/strong>/g) || []).forEach(s => citas(norma + ', ' + sinEtiquetas(s).replace(/^A/, 'a').replace(/:$/, ''), [norma]).forEach(c => set.add(c.n)));
    out[norma] = set;
  });
  return out;
}

/* ══════════════════════════════════════════════════════════════
   EL OTRO MODELO DE CITA: UNA NORMA SIN ARTÍCULOS. Un acuerdo no se
   cita por artículo sino por punto (PRIMERO… SÉPTIMO), letra y numeral:
   «Acuerdo 0158-SE-2025, TERCERO, B, numeral 2», «…, SEGUNDO», «…,
   CONSIDERANDO (2)», y varias seguidas con punto y coma. La página no
   va en la cita: solo la lista de Recursos la trae. Lo permitido sale
   de esa lista, que trae una línea por punto con su rango de numerales
   y sus páginas («TERCERO, B, numerales 1 a 10, págs. 4 y 5»).
   ══════════════════════════════════════════════════════════════ */
/* «pág. 4», «págs. 2 y 3» o «págs. 5 a 7». Devuelve null si el singular
   o el plural no cuadran con las páginas que siguen. */
function paginas(forma, a, une, b) {
  if ((forma === 'págs') !== (b !== undefined)) return null;
  if (b === undefined) return [+a];
  if (+b <= +a) return null;
  return une === 'a' ? rango(+a, +b) : [+a, +b];
}
/* Las líneas de la lista de Recursos. Una línea puede traer dos tramos
   («CONSIDERANDO (1) a (5), págs. 1 y 2, y POR TANTO, pág. 2») o dos
   puntos con las mismas páginas («SEXTO y SÉPTIMO, pág. 8»). `cuerpo`
   es lo que la línea dice después: ahí se nombra lo que va aparte. */
function lineasDelAcuerdo(pagina, idLista) {
  const ul = bloque(pagina, idLista, 'ul') || '', lineas = [];
  (ul.match(/<li>[\s\S]*?<\/li>/g) || []).forEach(li => {
    const cab = /<strong>([^<]*):<\/strong>/.exec(li);
    if (!cab) { lineas.push({ mal: sinEtiquetas(li).slice(0, 40) }); return; }
    const cuerpo = sinEtiquetas(li.slice(cab.index + cab[0].length));
    cab[1].split(', y ').forEach(tramo => {
      const m = /^([A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñ ]*?)(?:, ([A-Z]))?(?:, numerales? (\d+)(?: (y|a) (\d+))?| \((\d+)\) a \((\d+)\))?, (págs?)\. (\d+)(?: (y|a) (\d+))?$/.exec(tramo.trim());
      const pags = m && paginas(m[8], m[9], m[10], m[11]);
      if (!pags) { lineas.push({ mal: tramo.trim() }); return; }
      const numerales = m[3] ? (m[5] ? (m[4] === 'a' ? rango(+m[3], +m[5]) : [+m[3], +m[5]]) : [+m[3]]) : m[6] ? rango(+m[6], +m[7]) : null;
      lineas.push({ puntos: m[1].split(' y '), letra: m[2] || null, numerales, entreParentesis: !!m[6], paginas: pags, cuerpo });
    });
  });
  return lineas;
}
/* Las citas de un texto: desde el nombre de la norma, una pieza detrás
   de otra separadas por punto y coma. Lo que empieza como cita y no se
   deja leer entero sale como `mal`: una cita a medias no es una cita.
   La página se deja leer para poder decir que sobra: fuera de Recursos
   una cita que la trae está mal. */
const PIEZA = /([A-Za-zÁÉÍÓÚÑáéíóúñ]+(?: [A-ZÁÉÍÓÚÑ]+)*)(?:, ([A-Z]))?(?:, numeral (\d+)| \((\d+)\))?(?:, (págs?)\. (\d+)(?: (y|a) (\d+))?)?/y;
function citasDeAcuerdo(texto, nombre) {
  const out = [], marca = nombre + ', ';
  texto = String(texto);
  let i = texto.indexOf(marca);
  while (i >= 0) {
    let p = i + marca.length;
    for (;;) {
      PIEZA.lastIndex = p;
      const m = PIEZA.exec(texto);
      if (!m) { out.push({ mal: texto.slice(p, p + 40) }); break; }
      out.push({ punto: m[1], letra: m[2] || null, numeral: m[3] ? +m[3] : m[4] ? +m[4] : null, entreParentesis: !!m[4], conPagina: !!m[5], dice: m[0] });
      p = PIEZA.lastIndex;
      if (texto.slice(p, p + 2) === '; ') { p += 2; continue; }
      /* Tras la última pieza se cierra el paréntesis o se acaba el texto. */
      if (p < texto.length && texto[p] !== ')') out.push({ mal: texto.slice(Math.max(0, p - 24), p + 16) });
      break;
    }
    i = texto.indexOf(marca, p);
  }
  return out;
}
/* En un dibujo la cita va sin el nombre de la norma y a veces partida
   en renglones: «SEGUNDO», o «B, numeral 7». La letra sola es de un
   punto si solo uno de la lista lleva letras. Un numeral sin punto ni
   letra no dice de dónde es. Y una página ya no va: si un dibujo trae
   una, sale como `mal`. */
function citasDeDibujo(texto, lineas) {
  const puntos = [...new Set([].concat.apply([], lineas.map(l => l.puntos)))].sort((a, b) => b.length - a.length), out = [];
  const re = new RegExp('(?:\\b(' + puntos.join('|') + ')\\b(?:,? |$))?(?:\\b([A-Z]), )?(?:numeral (\\d+))?', 'g');
  let m;
  texto = String(texto);
  while ((m = re.exec(texto))) {
    if (!m[0]) { re.lastIndex++; continue; }
    /* Lo que se lee tiene que terminar en un punto o en un numeral: «B, »
       solo, sin numeral detrás, es la letra de un rótulo. */
    if (!m[1] && !m[3]) continue;
    const conLetra = [...new Set(lineas.filter(l => l.letra && l.letra === m[2]).map(l => l.puntos[0]))];
    const punto = m[1] || (conLetra.length === 1 ? conLetra[0] : null);
    if (!punto) { out.push({ mal: m[0] + ' (un numeral sin su punto)' }); continue; }
    out.push({ punto, letra: m[2] || null, numeral: m[3] ? +m[3] : null, entreParentesis: false, conPagina: false, dice: m[0].replace(/,? +$/, '') });
  }
  (texto.match(/(?<![\p{L}])págs?\. \d+/gu) || []).forEach(p => out.push({ mal: p + ' (fuera de Recursos una cita no lleva página)' }));
  return out;
}
/* Por qué una cita no cuadra con la lista de Recursos; '' si cuadra. */
function fueraDelAcuerdo(c, lineas, aparte) {
  if (c.mal) return 'cita mal escrita: «' + c.mal + '»';
  if (c.conPagina) return c.dice + ': fuera de Recursos una cita no lleva página';
  let suyas = lineas.filter(l => l.puntos.indexOf(c.punto) >= 0);
  /* Lo que va aparte no es un punto: vale si una línea lo nombra. No
     lleva letra ni numeral. */
  if (!suyas.length && aparte.indexOf(c.punto) >= 0 && !c.letra && c.numeral === null) suyas = lineas.filter(l => l.cuerpo.indexOf(c.punto) >= 0);
  if (!suyas.length) return c.dice + ': ese punto no está en la lista';
  if (c.letra) { suyas = suyas.filter(l => l.letra === c.letra); if (!suyas.length) return c.dice + ': esa letra no está en la lista'; }
  if (c.numeral !== null) {
    /* Con numeral hace falta la letra donde el punto las lleva: «TERCERO,
       numeral 2» no dice de qué nivel es. */
    suyas = suyas.filter(l => l.numerales && l.entreParentesis === c.entreParentesis && l.numerales.indexOf(c.numeral) >= 0 && (c.letra || !l.letra));
    if (!suyas.length) return c.dice + ': ese numeral no está en el rango de su línea';
  }
  return '';
}

/* ══════════════════════════════════════════════════════════════
   EL TERCER MODELO DE CITA: ARTÍCULOS CON SU PÁGINA EN RECURSOS. Una
   ley y su reglamento que la misión lista en Recursos por artículos y
   páginas del PDF. Fuera de Recursos la cita lleva norma y artículo, y
   no página: «Ley, art. 36», «Reglamento, art. 48», «Ley, arts. 36 a
   39», «Reglamento, arts. 121 y 122», «Ley, art. 13, numeral 6»,
   «Ley, encabezado», y varias seguidas con punto y coma, repitiendo la
   norma en cada una. Lo permitido sale de la lista de Recursos de cada
   norma, que trae tramos con sus páginas: «Ley, arts. 16 a 19, pág. 11,
   y arts. 20 a 24, pág. 12» o «Reglamento, art. 23, págs. 9 y 10; art.
   24, pág. 10».
   ══════════════════════════════════════════════════════════════ */
/* Los tramos de las listas de Recursos, norma por norma. Un tramo es
   un artículo, dos, un rango o algo de lo que va aparte, con sus
   páginas. Lo que no se deja leer sale en `mal`. */
function tramosConPagina(pagina, N) {
  const tramos = [], mal = [], aparte = N.aparte || [];
  /* Las formas de línea que solo lee la misión que las declara en
     `lineas`: sin esa lista, la expresión es la de siempre, letra por
     letra. Lo que se salta (el título, las firmas, la columna) no se
     vuelve citable: solo deja leer el artículo y su página. */
  const F = {}; (N.lineas || []).forEach(f => { F[f] = true; });
  /* Con 'inciso', una línea puede listar un solo inciso de un artículo
     («art. 140, inciso c), pág. 17»): su tramo lleva la letra, y solo
     deja citar ese inciso. */
  const re = new RegExp('^' + (F['título'] ? '(?:Título [IVXLC]+ y )?' : '') + '(?:art\\. (?<art>\\d+)' + (F.inciso ? '(?:, inciso (?<inciso>[a-z])\\))?' : '') + '|arts\\. (?<primeros>\\d+' + (F.lista ? '(?:, \\d+)*' : '') + ') (?<une>y|a) (?<ultimo>\\d+)' + (aparte.length ? '|(?<aparte>' + aparte.join('|') + ')' : '|(?<aparte>\\b\\B)') + ')'
    + (F.firmas ? '(?: y firmas)?' : '') + ', (?<forma>págs?)\\. (?<pagA>\\d+)(?: (?<pagUne>y|a) (?<pagB>\\d+))?' + (F.columna ? '(?:, columna (?:izquierda|derecha))?' : '') + '$');
  /* «arts. 1, 2 y 3»: los de la lista y el último. Con «a» no hay lista. */
  const varios = (primeros, une, ultimo) => {
    const ns = primeros.split(', ').map(Number);
    if (une === 'a') return ns.length === 1 ? rango(ns[0], +ultimo) : [];
    return ns.concat(+ultimo);
  };
  Object.keys(N.normas).forEach(norma => {
    const ul = bloque(pagina, N.normas[norma], 'ul') || '';
    ul.split(/<li\b[^>]*>/).slice(1).forEach(li => {
      const cab = /^\s*<strong>([^<]*):<\/strong>/.exec(li);
      if (!cab || cab[1].indexOf(norma + ', ') !== 0) { mal.push(sinEtiquetas(li).slice(0, 40)); return; }
      cab[1].slice(norma.length + 2).split(/; |, y /).forEach(tramo => {
        const m = re.exec(tramo.trim()), g = m && m.groups, pags = g && paginas(g.forma, g.pagA, g.pagUne, g.pagB);
        const arts = g && (g.art ? [+g.art] : g.primeros ? varios(g.primeros, g.une, g.ultimo) : null);
        if (!pags || (arts && !arts.length)) { mal.push(norma + ', ' + tramo.trim()); return; }
        tramos.push({ norma, arts, aparte: g.aparte || null, paginas: pags, inciso: g.inciso || null });
      });
    });
  });
  return { tramos, mal };
}
/* Las citas de un texto. Solo se lee «Ley, » o «Reglamento, » cuando
   lo que sigue es un artículo o algo de lo que va aparte: «la Ley, que
   es de 1997» o «Ley de Procedimiento» no son citas. Lo que empieza
   como cita y no se deja leer entero sale como `mal`. La página se deja
   leer para poder decir que sobra: fuera de Recursos una cita que la
   trae está mal. En un dibujo la cita va partida en renglones y detrás viene el renglón de otra
   celda: ahí no se mira cómo cierra.
   Si la misión declara `incisos`, detrás de un artículo solo puede ir
   su inciso («art. 65, inciso k)»), varios («incisos j), k) y l)») o
   un rango («incisos a) a m)», la primera letra antes que la última).
   Sin `incisos`, un inciso no se deja leer y la cita sale mal escrita,
   como siempre.
   Si declara `numerales`, además de «numeral 6» se leen varios
   («numerales 2 y 4», «numerales 5, 6 y 7») y un rango («numerales 1 a
   7», el primero antes que el último). Sin `numerales` solo se lee
   «numeral N», como siempre.
   Los nombres de las normas se leen enteros y del más largo al más
   corto: «Reglamento General, art. 23» es del Reglamento General, y no
   del «Reglamento» a secas de otra misión. */
const letrasEntre = (a, b) => rango(a.charCodeAt(0), b.charCodeAt(0)).map(n => String.fromCharCode(n));
function citasConPagina(texto, N, enDibujo) {
  const nombres = Object.keys(N.normas).sort((p, q) => q.length - p.length), aparte = N.aparte || [], out = [];
  const empieza = '(' + nombres.join('|') + '), (?=arts?\\. ' + aparte.map(w => '|' + w + '(?![A-Za-zÁÉÍÓÚÑáéíóúñ])').join('') + ')';
  const ancla = new RegExp('(?<![A-Za-zÁÉÍÓÚÑáéíóúñ])' + empieza, 'g'), sigue = new RegExp(empieza, 'y');
  const conInciso = N.incisos ? '|, inciso (?<inciso>[a-z])\\)|, incisos (?<incisos>[a-z]\\)(?:, [a-z]\\))*) (?<uneIncisos>y|a) (?<ultimoInciso>[a-z])\\)' : '';
  const conNumerales = N.numerales ? '|, numerales (?<numerales>\\d+(?:, \\d+)*) (?<uneNumerales>y|a) (?<ultimoNumeral>\\d+)' : '';
  const pieza = new RegExp('(?:art\\. (?<art>\\d+)(?:, numeral (?<numeral>\\d+)' + conNumerales + conInciso + ')?|arts\\. (?<lista>\\d+(?:(?:, | y | a )\\d+)+)' + (aparte.length ? '|(?<aparte>' + aparte.join('|') + ')' : '|(?<aparte>\\b\\B)') + ')(?:, (?<forma>págs?)\\. (?<pagA>\\d+)(?: (?<pagUne>y|a) (?<pagB>\\d+))?)?', 'y');
  /* Las piezas de una misma norma van juntas: «Ley, arts. 37 y 38»,
     «Reglamento, arts. 143 y 145 a 147», «Ley, art. 13, numeral 8, y
     arts. 7, 16, 20 y 29», «Reglamento, encabezado y art. 76». Detrás de
     una pieza, la que sigue de la misma norma va tras «, y », «, » o «y». */
  const otra = new RegExp('(?:, y |, | y )(?=arts?\\. \\d' + aparte.map(w => '|' + w + '(?![A-Za-zÁÉÍÓÚÑáéíóúñ])').join('') + ')', 'y');
  /* «7, 16, 20 y 29» o «143 y 145 a 147»: los de la lista, y cada rango
     entero. En un rango, el primero va antes que el último. */
  const deLista = lista => {
    const t = lista.split(/(, | y | a )/), ns = [+t[0]];
    for (let k = 1; k < t.length; k += 2) {
      const n = +t[k + 1], antes = ns[ns.length - 1];
      if (t[k] === ' a ') { if (n <= antes) return null; rango(antes + 1, n).forEach(x => ns.push(x)); } else ns.push(n);
    }
    return ns;
  };
  texto = String(texto);
  let a;
  while ((a = ancla.exec(texto))) {
    let p = ancla.lastIndex, bien = true;
    for (;;) {
      pieza.lastIndex = p;
      const m = pieza.exec(texto), g = m && m.groups, arts = g && (g.art ? [+g.art] : g.lista ? deLista(g.lista) : null);
      if (!m || (g.lista && !arts)) { out.push({ mal: texto.slice(a.index, Math.max(p, a.index) + 40) }); bien = false; break; }
      /* Los incisos de la cita, uno por uno. En un rango, la primera letra
         va antes que la última. */
      let incisos = null;
      if (g.inciso) incisos = [g.inciso];
      else if (g.incisos) {
        const primeros = g.incisos.match(/[a-z](?=\))/g);
        if (g.uneIncisos === 'a') incisos = primeros.length === 1 && primeros[0] < g.ultimoInciso ? letrasEntre(primeros[0], g.ultimoInciso) : [];
        else incisos = primeros.concat(g.ultimoInciso);
        if (!incisos.length) { out.push({ mal: texto.slice(a.index, p + 48) + ' (en un rango de incisos, la primera letra va antes que la última)' }); bien = false; break; }
      }
      /* Los numerales de la cita, uno por uno. En un rango, el primero va
         antes que el último. */
      let numerales = g.numeral ? [+g.numeral] : null;
      if (g.numerales) {
        const primeros = g.numerales.split(', ').map(Number);
        if (g.uneNumerales === 'a') numerales = primeros.length === 1 && primeros[0] < +g.ultimoNumeral ? rango(primeros[0], +g.ultimoNumeral) : [];
        else numerales = primeros.concat(+g.ultimoNumeral);
        if (!numerales.length) { out.push({ mal: texto.slice(a.index, p + 56) + ' (en un rango de numerales, el primero va antes que el último)' }); bien = false; break; }
      }
      out.push({ norma: a[1], arts, numeral: g.numeral ? +g.numeral : null, numerales, incisos, aparte: g.aparte || null,
        conPagina: !!g.forma, dice: a[1] + ', ' + m[0] });
      p = pieza.lastIndex;
      otra.lastIndex = p;
      if (!otra.test(texto)) break;
      p = otra.lastIndex;
    }
    if (!bien) continue;
    ancla.lastIndex = p;
    if (enDibujo) continue;
    /* Tras una cita viene otra, con su norma delante, o se cierra el
       paréntesis o se acaba el texto. */
    if (texto.slice(p, p + 2) === '; ') { sigue.lastIndex = p + 2; if (!sigue.test(texto)) out.push({ mal: texto.slice(Math.max(0, p - 24), p + 24) + ' (cada cita repite su norma)' }); }
    else if (p < texto.length && texto[p] !== ')') out.push({ mal: texto.slice(Math.max(0, p - 24), p + 16) });
  }
  return out;
}
/* Por qué una cita no cuadra con las listas de Recursos; '' si cuadra.
   Cada artículo citado tiene que estar en un tramo de la lista de su
   norma, y la cita no lleva página: esa queda en Recursos. */
function fueraDeRecursos(c, tramos, N) {
  if (c.mal) return 'cita mal escrita: «' + c.mal + '»';
  /* Un inciso citado existe: su artículo es de los que la misión dice
     que tienen incisos, y su letra no pasa de la última de ese artículo. */
  if (c.incisos) {
    const ultima = (((N && N.incisos) || {})[c.norma] || {})[c.arts[0]];
    if (!ultima) return c.dice + ': la misión no dice que el artículo ' + c.arts[0] + ' tenga incisos';
    const demas = c.incisos.filter(l => l > ultima);
    if (demas.length) return c.dice + ': el artículo ' + c.arts[0] + ' no tiene inciso ' + demas[0] + ') (llega a la ' + ultima + '))';
  }
  /* Y un numeral citado, también, en la misión que dice cuántos tiene
     cada artículo: va del 1 al último de ese artículo en esa norma. */
  if (c.numerales && N && N.numerales) {
    const ultimo = (N.numerales[c.norma] || {})[c.arts[0]];
    if (!ultimo) return c.dice + ': la misión no dice que el artículo ' + c.arts[0] + ' tenga numerales';
    const demas = c.numerales.filter(n => n < 1 || n > ultimo);
    if (demas.length) return c.dice + ': el artículo ' + c.arts[0] + ' no tiene numeral ' + demas[0] + ' (llega al ' + ultimo + ')';
  }
  if (c.conPagina) return c.dice + ': fuera de Recursos una cita no lleva página';
  const suyos = tramos.filter(t => t.norma === c.norma);
  if (c.aparte) {
    if (!suyos.some(t => t.aparte === c.aparte)) return c.dice + ': la lista de esa norma no lo trae';
  } else {
    for (const n of c.arts) {
      const enLista = suyos.filter(y => y.arts && y.arts.indexOf(n) >= 0);
      if (!enLista.length) return c.dice + ': el artículo ' + n + ' no está en la lista de esa norma';
      /* Una línea de Recursos con inciso solo cubre ese inciso: ni el
         artículo entero ni el inciso de al lado. */
      const cubierto = c.incisos ? c.incisos.every(l => enLista.some(y => !y.inciso || y.inciso === l)) : enLista.some(y => !y.inciso);
      if (!cubierto) return c.dice + ': del artículo ' + n + ', la lista de esa norma solo trae el inciso ' + [...new Set(enLista.map(y => y.inciso + ')'))].join(', ');
    }
  }
  return '';
}

/* Los incisos tal como la misión los copia en su guía: una lista por
   artículo, un `<li>` por inciso, cada uno entre « y ». Si una lista no
   está, o no trae tantos incisos como letras dice la tabla, sale en
   `mal`: sin lo impreso no se puede comparar nada. Van por norma:
   `de[norma][artículo][letra]`.
   Dos formas más, para la misión que las declara:
   · `incisosSueltos`: un inciso que la página copia solo, en el párrafo
     `cita-guia` de una tarjeta, entre « y » y empezando por su letra
     («c. Llevará a la práctica…»).
   · `listasDeNumerales`: una lista con un `<li>` por numeral, tantos
     como dice la tabla. Quedan en `num[norma][artículo][numeral]`. */
function incisosImpresos(pagina, N) {
  const de = {}, num = {}, mal = [];
  const pon = (saco, norma, art) => { saco[norma] = saco[norma] || {}; return (saco[norma][art] = saco[norma][art] || {}); };
  Object.keys(N.listasDeIncisos || {}).forEach(norma => Object.keys(N.listasDeIncisos[norma]).forEach(art => {
    const id = N.listasDeIncisos[norma][art];
    const ol = bloque(pagina, id, 'ol') || '';
    const lis = ol.split(/<li\b[^>]*>/).slice(1).map(li => sinEtiquetas(li.split('</li>')[0]));
    const ultima = ((N.incisos || {})[norma] || {})[art];
    if (!ultima || lis.length !== ultima.charCodeAt(0) - 96 || !lis.every(t => /^«[^«»]{12,}»$/.test(t))) { mal.push('la lista «' + id + '» de la página no trae, uno por uno y entre comillas, los incisos del artículo ' + art + ' (' + lis.length + ')'); return; }
    const suyos = pon(de, norma, art);
    lis.forEach((t, i) => { suyos[String.fromCharCode(97 + i)] = t.slice(1, -1); });
  }));
  Object.keys(N.incisosSueltos || {}).forEach(norma => Object.keys(N.incisosSueltos[norma]).forEach(art => Object.keys(N.incisosSueltos[norma][art]).forEach(letra => {
    const id = N.incisosSueltos[norma][art][letra];
    const cita = /<p class="cita-guia">([\s\S]*?)<\/p>/.exec(bloque(pagina, id, 'div') || ''), dice = cita ? sinEtiquetas(cita[1]) : '';
    const ultima = ((N.incisos || {})[norma] || {})[art];
    if (!ultima || letra > ultima || !new RegExp('^«' + letra + '\\. [^«»]{12,}»$').test(dice)) { mal.push('la tarjeta «' + id + '» de la página no trae, entre comillas y con su letra, el inciso ' + letra + ') del artículo ' + art); return; }
    pon(de, norma, art)[letra] = dice.slice(1, -1);
  })));
  Object.keys(N.listasDeNumerales || {}).forEach(norma => Object.keys(N.listasDeNumerales[norma]).forEach(art => {
    const id = N.listasDeNumerales[norma][art];
    const ol = bloque(pagina, id, 'ol') || '';
    const lis = ol.split(/<li\b[^>]*>/).slice(1).map(li => sinEtiquetas(li.split('</li>')[0]));
    const ultimo = ((N.numerales || {})[norma] || {})[art];
    if (!ultimo || lis.length !== ultimo || !lis.every(t => t.length >= 12)) { mal.push('la lista «' + id + '» de la página no trae, uno por uno, los numerales del artículo ' + art + ' (' + lis.length + ')'); return; }
    const suyos = pon(num, norma, art);
    lis.forEach((t, i) => { suyos[i + 1] = t; });
  }));
  return { de, num, mal };
}
/* Lo que un texto copia entre « y », si son dos palabras o más: una
   sola («permanente») es una palabra que se nombra, no una cita. El
   punto o la coma con que cierra la frase no son del impreso. */
const textuales = t => (String(t).match(/«[^«»]+»/g) || []).map(q => q.slice(1, -1).trim().replace(/[.,;:]+$/, '')).filter(q => q.split(/\s+/).length >= 2);

/* ══════════════════════════════════════════════════════════════
   EL CUARTO MODELO DE CITA: UN DOCUMENTO POR APARTADOS. Un currículo
   no tiene artículos: se cita por apartado («CNB, 2.9.1»), por capítulo
   («CNB, cap. 9»), por inciso («CNB, 2.5, inciso a)», «CNB, 2.2,
   incisos d) y e)») o por algo que va aparte («CNB, portada interior»),
   y varias seguidas van con punto y coma, repitiendo siempre el
   documento («CNB, 2.6; Versión Sintetizada, apartado 3»). La página no
   va en la cita: solo las listas de Recursos la traen. Lo permitido
   sale de esas listas: una línea por apartado, que empieza por la misma
   cita y sigue con sus páginas («CNB, 2.9, pág. 20 impresa, hoja 21 del
   PDF»). Un apartado de tres cifras lo cubre su propia línea o la de su
   apartado padre (a 2.9.1 lo cubre 2.9), siempre que el padre tenga ese
   hijo. Los apoyos (otro documento del que la misión solo cita un par
   de sitios) tienen su propia lista, y ahí la cita entera tiene que ser
   el arranque de una línea.
   ══════════════════════════════════════════════════════════════ */
const APARTADO = '(?:cap\\. \\d+|\\d\\.\\d{1,2}(?:\\.\\d)?)';
const literal = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/* Las líneas de las dos listas de Recursos. De la del documento queda
   lo que cada línea nombra (un apartado, un capítulo o unas palabras,
   como «portada interior»); de la de apoyos, la cita entera. Lo que no
   se deja leer sale en `mal`. */
function lineasDeApartados(pagina, N) {
  const propias = new Set(), apoyos = new Set(), mal = [];
  const cabezas = id => (bloque(pagina, id, 'ul') || '').split(/<li\b[^>]*>/).slice(1).map(li => { const c = /^\s*<strong>([^<]*):<\/strong>/.exec(li); return c ? c[1] : '¿' + sinEtiquetas(li).slice(0, 40); });
  const propia = new RegExp('^' + literal(N.documento) + ', (' + APARTADO + '|[a-záéíóúñ]+(?: [a-záéíóúñ]+)*)(?:, págs?\\. \\d+(?: (?:y|a) \\d+)? impresas?)?, hojas? \\d+(?: (?:y|a) \\d+)? del PDF$');
  cabezas(N.lista).forEach(c => { const m = propia.exec(c); if (m) propias.add(m[1]); else mal.push(c); });
  if (N.apoyos) {
    const formas = N.apoyos.formas.map(f => new RegExp('^' + f + '$'));
    cabezas(N.apoyos.lista).forEach(c => {
      const m = /^(.+?), (?:hojas? \d+(?: (?:y|a) \d+)? del PDF|págs?\. \d+(?: (?:y|a) \d+)?)$/.exec(c);
      if (m && formas.some(f => f.test(m[1]))) apoyos.add(m[1]); else mal.push(c);
    });
  }
  return { propias, apoyos, mal };
}
/* Las citas de un texto. Solo se lee «CNB, » cuando lo que sigue es un
   apartado, un capítulo o algo de lo que va aparte: «el CNB, con sus
   palabras» no es una cita. Lo que empieza como cita y no se deja leer
   entero sale como `mal`. La página se deja leer para poder decir que
   sobra. Cada cita guarda dónde empieza y dónde acaba: así se puede
   mirar después lo que queda suelto fuera de ellas. En un dibujo la
   cita va en su renglón y detrás viene el de otra celda: ahí no se mira
   cómo cierra. */
function citasDeApartados(texto, N, enDibujo) {
  const aparte = N.aparte || [], formas = N.apoyos ? N.apoyos.formas : [], out = [];
  const docsDeApoyo = [...new Set(formas.map(f => f.split(', ')[0]))];
  const sinLetra = '(?![A-Za-zÁÉÍÓÚÑáéíóúñ])';
  const empieza = '(?:(?<propio>' + literal(N.documento) + '), (?=cap\\. \\d|\\d\\.\\d' + aparte.map(w => '|' + literal(w) + sinLetra).join('') + ')'
    + (docsDeApoyo.length ? '|(?<apoyo>' + docsDeApoyo.join('|') + '), (?=apartado \\d|arts?\\. \\d)' : '') + ')';
  const ancla = new RegExp('(?<![A-Za-zÁÉÍÓÚÑáéíóúñ])' + empieza, 'g'), sigue = new RegExp(empieza, 'y');
  const pieza = new RegExp('(?:(?<ap>' + APARTADO + ')(?:, inciso (?<inciso>[a-z])\\)|, incisos (?<incisos>[a-z]\\)(?:, [a-z]\\))*) (?<une>y|a) (?<ultimo>[a-z])\\))?'
    + (aparte.length ? '|(?<aparte>' + aparte.map(literal).join('|') + ')' : '|(?<aparte>\\b\\B)') + ')', 'y');
  const deApoyo = formas.map(f => new RegExp(f, 'y'));
  const conPagina = /, (?:págs?\.|hojas?) \d+[^;)]*/y;
  texto = String(texto);
  let a;
  while ((a = ancla.exec(texto))) {
    const g0 = a.groups;
    let p, cita;
    if (g0.apoyo) {
      const m = deApoyo.map(f => { f.lastIndex = a.index; return f.exec(texto); }).filter(Boolean)[0];
      if (!m) { out.push({ mal: texto.slice(a.index, a.index + 60) }); continue; }
      p = a.index + m[0].length;
      cita = { apoyo: m[0], dice: m[0] };
    } else {
      pieza.lastIndex = ancla.lastIndex;
      const m = pieza.exec(texto), g = m && m.groups;
      if (!m) { out.push({ mal: texto.slice(a.index, a.index + 40) }); continue; }
      /* Los incisos de la cita, uno por uno. En un rango, la primera letra
         va antes que la última. */
      let incisos = null;
      if (g.inciso) incisos = [g.inciso];
      else if (g.incisos) {
        const primeros = g.incisos.match(/[a-z](?=\))/g);
        if (g.une === 'a') incisos = primeros.length === 1 && primeros[0] < g.ultimo ? letrasEntre(primeros[0], g.ultimo) : [];
        else incisos = primeros.concat(g.ultimo);
        if (!incisos.length) { out.push({ mal: texto.slice(a.index, pieza.lastIndex) + ' (en un rango de incisos, la primera letra va antes que la última)' }); continue; }
      }
      p = pieza.lastIndex;
      cita = { ap: g.ap || null, aparte: g.aparte || null, incisos, dice: g0.propio + ', ' + m[0] };
    }
    conPagina.lastIndex = p;
    const pag = conPagina.exec(texto);
    if (pag) { cita.conPagina = true; cita.dice += pag[0]; p = conPagina.lastIndex; }
    cita.desde = a.index; cita.hasta = p;
    out.push(cita);
    ancla.lastIndex = p;
    if (enDibujo) continue;
    /* Tras una cita viene otra, con su documento delante, o se cierra el
       paréntesis o se acaba el texto. */
    if (texto.slice(p, p + 2) === '; ') { sigue.lastIndex = p + 2; if (!sigue.test(texto)) out.push({ mal: texto.slice(Math.max(0, p - 24), p + 24) + ' (cada cita repite su documento)' }); }
    else if (p < texto.length && texto[p] !== ')') out.push({ mal: texto.slice(Math.max(0, p - 24), p + 16) });
  }
  return out;
}
/* Por qué un apartado no está cubierto por las listas de Recursos; ''
   si lo está. Lo cubre su línea o la de su apartado padre, y el padre
   solo cubre a los hijos que la misión dice que tiene. */
function sinCubrir(ap, L, N) {
  if (L.propias.has(ap)) return '';
  const h = /^(\d\.\d{1,2})\.(\d)$/.exec(ap);
  if (!h || !L.propias.has(h[1])) return 'ninguna línea de Recursos cubre el apartado ' + ap + ', ni la suya ni la de su apartado padre';
  const hijos = (N.subapartados || {})[h[1]];
  if (!hijos) return 'la misión no dice que el apartado ' + h[1] + ' tenga subapartados';
  if (+h[2] < 1 || +h[2] > hijos) return 'el apartado ' + h[1] + ' no tiene ' + ap + ' (llega al ' + h[1] + '.' + hijos + ')';
  return '';
}
/* Por qué una cita no cuadra con las listas de Recursos; '' si cuadra. */
function fueraDeApartados(c, L, N) {
  if (c.mal) return 'cita mal escrita: «' + c.mal + '»';
  if (c.conPagina) return c.dice + ': fuera de Recursos una cita no lleva página';
  if (c.apoyo) return L.apoyos.has(c.apoyo) ? '' : c.dice + ': la lista de apoyos de Recursos no lo trae';
  if (c.aparte) return L.propias.has(c.aparte) ? '' : c.dice + ': la lista de Recursos no lo trae';
  const falta = sinCubrir(c.ap, L, N);
  if (falta) return c.dice + ': ' + falta;
  if (c.incisos) {
    const ultima = (N.incisos || {})[c.ap];
    if (!ultima) return c.dice + ': la misión no dice que el apartado ' + c.ap + ' tenga incisos';
    const demas = c.incisos.filter(l => l > ultima);
    if (demas.length) return c.dice + ': el apartado ' + c.ap + ' no tiene inciso ' + demas[0] + ') (llega a la ' + ultima + '))';
  }
  return '';
}
/* Lo que la página imprime de cada apartado de tres cifras, donde lo
   trae con su número delante: en una ficha («2.9.1 Nacional» y debajo
   su texto) o en la fila de una tabla («2.6.4 Reducción de la pobreza»
   y en la celda de al lado su texto). */
function apartadosImpresos(pagina) {
  const de = {}, pon = (ap, t) => { de[ap] = (de[ap] ? de[ap] + ' ' : '') + sinEtiquetas(t); };
  let m;
  const ficha = /<div class="t-art">(\d\.\d{1,2}\.\d) [^<]*<\/div><div class="t-info">([\s\S]*?)<\/div>/g;
  while ((m = ficha.exec(pagina))) pon(m[1], m[2]);
  const fila = /<tr><td><strong>(\d\.\d{1,2}\.\d) [^<]*<\/strong><\/td><td>([\s\S]*?)<\/td>/g;
  while ((m = fila.exec(pagina))) pon(m[1], m[2]);
  return de;
}

/* ══════════════════════════════════════════════════════════════
   EL QUINTO MODELO DE CITA: UNA GUÍA POR PASOS Y PARTES. Una guía
   metodológica no tiene artículos ni apartados numerados: se cita por
   paso («Guía del PEC (2008), Paso 4») o por parte («Guía del PEC
   (2008), Introducción»), y varias partes seguidas van con punto y
   coma, sin repetir el documento («Guía del PEC (2008), Paso 2;
   Anexo»). La página no va en la cita: solo la lista de Recursos la
   trae, con una línea por parte («Paso 4, págs. 27 a 29») o dos partes
   en una («Introducción, pág. 03, y Presentación, pág. 05»). En la
   cita, «Paso» va con mayúscula; la tabla de partes guarda sus claves
   en minúscula ('paso 4'), y antes de buscar en ella se pasa la parte
   a esa forma. En el dibujo de un puzzle la cita es la parte sola
   («Paso 7»), en el último renglón de cada pieza de abajo.
   ══════════════════════════════════════════════════════════════ */
/* La clave de una parte en la tabla, y la forma en que se cita. */
const claveDeParte = p => String(p).replace(/^[Pp]asos? /, 'paso ');
const parteEnCita = p => String(p).replace(/^paso /, 'Paso ');
/* Una parte, leída con manga ancha (una palabra y, si lo lleva, su
   número): así una que no existe o que va en minúscula se deja leer y
   se puede decir qué le pasa. */
const PARTE = '[A-Za-zÁÉÍÓÚÑáéíóúñ]+(?: \\d+)?';
/* Las partes que nombra la lista de Recursos. Lo que no se deja leer, o
   nombra algo que la guía no tiene, sale en `mal`. */
function lineasDeGuia(pagina, N) {
  const nombradas = new Set(), mal = [], existen = N.partes.map(parteEnCita);
  const tramo = new RegExp('^(' + PARTE + '), (págs?)\\. (\\d+)(?: (y|a) (\\d+))?$');
  (bloque(pagina, N.lista, 'ul') || '').split(/<li\b[^>]*>/).slice(1).forEach(li => {
    const cab = /^\s*<strong>([^<]*):<\/strong>/.exec(li);
    if (!cab) { mal.push(sinEtiquetas(li).slice(0, 40)); return; }
    cab[1].split(', y ').forEach(t => {
      const m = tramo.exec(t.trim());
      if (!m || !paginas(m[2], m[3], m[4], m[5])) { mal.push(t.trim()); return; }
      if (existen.indexOf(m[1]) < 0) { mal.push(t.trim() + ' (no es una parte de la guía)'); return; }
      nombradas.add(m[1]);
    });
  });
  return { nombradas, mal };
}
/* Las citas de un texto: desde el nombre del documento, una parte
   detrás de otra separadas por punto y coma. El nombre corto («Guía del
   PEC») no anda suelto: donde sale, o sigue con su año y su parte, o
   está mal. Lo que empieza como cita y no se deja leer entero sale como
   `mal`. La página se deja leer para poder decir que sobra. Cada cita
   guarda dónde empieza y dónde acaba: así se mira después lo que queda
   suelto fuera de ellas. */
function citasDeGuia(texto, N, enDibujo) {
  const out = [], corto = N.documento.replace(/ \(\d{4}\)$/, ''), cola = N.documento.slice(corto.length) + ', ';
  const ancla = new RegExp('(?<![A-Za-zÁÉÍÓÚÑáéíóúñ])' + literal(corto), 'g'), pieza = new RegExp(PARTE, 'y'), conPagina = /, (?:págs?\.|hojas?) \d+(?: (?:y|a) \d+)?/y;
  texto = String(texto);
  let a;
  while ((a = ancla.exec(texto))) {
    let p = ancla.lastIndex, bien = true;
    if (texto.slice(p, p + cola.length) !== cola) { out.push({ mal: texto.slice(a.index, a.index + 40) + ' («' + corto + '» no anda suelto: o va en una cita, con su año y su parte, o no va)' }); continue; }
    p += cola.length;
    const cita = { partes: [], desde: a.index };
    for (;;) {
      pieza.lastIndex = p;
      const m = pieza.exec(texto);
      if (!m) { out.push({ mal: texto.slice(a.index, p + 24) }); bien = false; break; }
      p = pieza.lastIndex;
      conPagina.lastIndex = p;
      const pag = conPagina.exec(texto);
      if (pag) p = conPagina.lastIndex;
      cita.partes.push({ nombre: m[0], conPagina: !!pag });
      if (texto.slice(p, p + 2) !== '; ') break;
      p += 2;
    }
    if (!bien) continue;
    cita.hasta = p; cita.dice = texto.slice(a.index, p);
    out.push(cita);
    ancla.lastIndex = p;
    /* Tras la última parte se cierra el paréntesis o se acaba el texto:
       dos partes unidas con una coma no son una cita. */
    if (!enDibujo && p < texto.length && texto[p] !== ')') out.push({ mal: texto.slice(Math.max(0, p - 30), p + 16) + ' (las partes van separadas con punto y coma, y tras la última se cierra la cita)' });
  }
  return out;
}
/* Por qué una cita no cuadra con la guía o con la lista de Recursos; una
   lista vacía si cuadra. */
function fueraDeGuia(c, L, N) {
  if (c.mal) return ['cita mal escrita: «' + c.mal + '»'];
  const existen = N.partes.map(parteEnCita), out = [];
  c.partes.forEach(q => {
    if (q.conPagina) out.push(c.dice + ': fuera de Recursos una cita no lleva página');
    if (existen.indexOf(q.nombre) >= 0) { if (!L.nombradas.has(q.nombre)) out.push(c.dice + ': ninguna línea de Recursos nombra «' + q.nombre + '»'); return; }
    /* «paso 4» es la clave de la tabla, no la forma de citar. */
    const clave = claveDeParte(q.nombre);
    out.push(c.dice + (N.partes.indexOf(clave) >= 0 ? ': en una cita se escribe «' + parteEnCita(clave) + '», con mayúscula y en singular' : ': la guía no tiene «' + q.nombre + '»'));
  });
  return out;
}
/* El último renglón de cada pieza de abajo del dibujo de un puzzle, de
   izquierda a derecha. Las celdas miden 114 y empiezan en 3, 123 y 243:
   el texto de cada una va centrado 57 más allá, y los renglones de la
   fila de abajo quedan por debajo de 123. */
function renglonesDeAbajo(svg) {
  return [3, 123, 243].map(x => {
    const re = new RegExp('<text x="' + (x + 57) + '" y="(\\d+)"[^>]*>([^<]*)</text>', 'g');
    let m, ultimo = null;
    while ((m = re.exec(svg))) if (+m[1] > 123 && (!ultimo || +m[1] > ultimo.y)) ultimo = { y: +m[1], txt: m[2].trim() };
    return ultimo ? ultimo.txt : '';
  });
}
/* Lo que la página imprime fuera de Recursos, sin etiquetas. Las de
   dentro de una frase (negritas, cursivas) se quitan sin dejar hueco:
   si no, «<strong>años</strong>,» queda «años ,» y una cita al pie de
   la letra deja de encontrarse. */
function impresoFueraDeRecursos(pagina) {
  const recursos = bloque(pagina, 's-recursos', 'div');
  return sinEtiquetas((recursos ? pagina.split(recursos).join(' ') : pagina).replace(/<script\b[\s\S]*?<\/script>/gi, ' ').replace(/<\/?(?:strong|b|em|i|span|a)\b[^>]*>/gi, ''));
}

/* Los dibujos que piden los datos: el de los puzzles y la exploración,
   los de las tarjetas de la memoria, los de la primera columna de la
   asociación, la escena de la identificación y el retrato. */
function dibujosDe(acts, per) {
  const out = [];
  acts.forEach(act => {
    const it = act.items || {};
    if (typeof it.imagen === 'string') out.push(it.imagen);
    (Array.isArray(it.pares) ? it.pares : []).forEach(p => { ['ia', 'ib'].forEach(k => { if (p && p[k]) out.push(String(p[k])); }); });
    (Array.isArray(it.imagenes_izquierda) ? it.imagenes_izquierda : []).forEach(r => { if (r) out.push(String(r)); });
    if (it.escena && it.escena.imagen) out.push(String(it.escena.imagen));
  });
  if (per && per.retrato) out.push(per.retrato);
  return out;
}

/* Los ítems de una actividad que deben traer su porqué. Va escrito aquí
   aparte, y no se le pregunta a la pieza: si la pieza se olvida de uno,
   se nota. */
function itemsDe(act) {
  const it = act.items || {}, hue = t => (String(t).match(/\{\d+\}/g) || []).map(m => m.slice(1, -1));
  switch (act.tipo) {
    case 'puzzle-doble': case 'puzzle-intercambio': return (it.piezas || []).map(p => String(p.id));
    case 'puzzle-agujero': return rango(1, it.columnas || 0).map(c => 'col' + c);
    case 'asociacion-simple': return (it.izquierda || []).map((_, i) => String(i));
    case 'asociacion-compleja': return (it.origenes || []).map((_, i) => String(i));
    case 'memoria': return (it.pares || []).map((_, i) => String(i));
    case 'exploracion': return (it.puntos || []).map(p => p.id);
    case 'identificacion': return (it.tarjetas || []).map(t => t.id);
    case 'completar-texto': case 'rellenar-huecos': return hue(it.texto);
    case 'identificar-elementos': return (it.texto || []).filter(x => x && typeof x === 'object').map(x => x.t);
    case 'ordenar-elementos': case 'respuesta-escrita': return (Array.isArray(it) ? it : []).map((_, i) => String(i));
    case 'sopa-letras': case 'crucigrama': return (it.palabras || []).map(p => p.palabra);
    case 'pantalla-informacion': return ['general'];
    default: return [];
  }
}
/* Donde tiene que estar la norma de un ítem: en su porqué o, en las dos
   de solo mirar, en la fuente de su tarjeta. */
const porquesDe = (act, id) => { const p = (act.porque || {})[id]; return Array.isArray(p) ? p : [p]; };
function normaDe(act, id) {
  let t = porquesDe(act, id).join(' ');
  if (act.tipo === 'exploracion') t += ' ' + (((act.items.puntos || []).find(p => p.id === id) || {}).fuente || '');
  if (act.tipo === 'pantalla-informacion') t += ' ' + (act.items.bloques || []).map(b => b.fuente).join(' ');
  return t;
}
/* Lo que se lee en la pantalla de una actividad. La nota de dónde salió
   cada dato (`fuente` de la actividad) y las notas de las respuestas son
   para quien mantiene la misión: no se pintan. */
function visibles(act) {
  const v = cadenas({ titulo: act.titulo, enunciado: act.enunciado, cierre: act.cierre, items: act.items, porque: act.porque }, act.tipo);
  return v.filter(c => !/\.(imagen|mezcla|k|direccion)$/.test(c.ruta));
}

/* ── la sopa: cada palabra, las veces que aparece en las ocho direcciones ── */
function vecesEnSopa(filas, palabra) {
  const n = filas.length, dirs = [[0, 1], [1, 0], [1, 1], [1, -1], [0, -1], [-1, 0], [-1, -1], [-1, 1]];
  let veces = 0;
  for (let f = 0; f < n; f++) for (let c = 0; c < n; c++) for (const [df, dc] of dirs) {
    let k = 0;
    while (k < palabra.length) { const ff = f + df * k, cc = c + dc * k; if (ff < 0 || cc < 0 || ff >= n || cc >= n || filas[ff][cc] !== palabra[k]) break; k++; }
    if (k === palabra.length) veces++;
  }
  return veces;
}
/* ── el crucigrama: todas las corridas de dos letras o más ── */
function corridas(filas) {
  const out = [], alto = filas.length, ancho = alto ? filas[0].length : 0, letra = (f, c) => f >= 0 && c >= 0 && f < alto && c < ancho && filas[f][c] !== '.';
  for (let f = 0; f < alto; f++) for (let c = 0; c < ancho; c++) {
    if (!letra(f, c)) continue;
    if (!letra(f, c - 1) && letra(f, c + 1)) { let w = '', k = c; while (letra(f, k)) w += filas[f][k++]; out.push('horizontal|' + f + '|' + c + '|' + w); }
    if (!letra(f - 1, c) && letra(f + 1, c)) { let w = '', k = f; while (letra(k, c)) w += filas[k++][c]; out.push('vertical|' + f + '|' + c + '|' + w); }
  }
  return out;
}
/* ── el puzzle de agujero: todos los cuadros a los que se llega deslizando ── */
function alcanzables(filas, columnas, hueco, vecinas) {
  const n = filas * columnas, meta = rango(0, n - 1).map(l => l === hueco ? -1 : l);
  const vistos = new Set([meta.join(',')]), cola = [meta];
  while (cola.length) {
    const e = cola.shift(), h = e.indexOf(-1);
    for (const v of vecinas(h, filas, columnas)) { const s = e.slice(); s[h] = s[v]; s[v] = -1; const k = s.join(','); if (!vistos.has(k)) { vistos.add(k); cola.push(s); } }
  }
  return { vistos, meta: meta.join(',') };
}
/* Un azar que se repite: la sonda tiene que dar lo mismo cada vez. */
function azarFijo(semilla) {
  let s = semilla >>> 0;
  /* Se toman los bits altos: los bajos de esta cuenta se repiten enseguida. */
  return n => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return (s >>> 16) % n; };
}

/* ── el motor y los datos de una misión, en una caja ─────────── */
function montaMotor(a, m) {
  const errores = [], piezas = {}, guardado = {};
  const caja = {
    console, crypto: require('crypto').webcrypto,
    localStorage: { getItem: k => Object.prototype.hasOwnProperty.call(guardado, k) ? guardado[k] : null, setItem: (k, v) => { guardado[k] = String(v); } },
    document: { addEventListener() {}, querySelector: () => null, getElementById: () => null },
    matchMedia: () => ({ matches: false })
  };
  caja.window = caja;
  vm.createContext(caja);
  const corre = (nombre, src) => { try { vm.runInContext(src, caja, { filename: nombre }); } catch (e) { errores.push(nombre + ': ' + e.message); } };
  if (a.motor['tolerancia.js']) corre('tolerancia.js', a.motor['tolerancia.js']);
  if (a.motor['nucleo.js']) corre('nucleo.js', a.motor['nucleo.js']);
  /* Se apunta qué registra cada archivo, sin cambiar lo que hace el núcleo. */
  let archivo = '';
  if (caja.MetasAfianza) {
    const registrar = caja.MetasAfianza.registrar;
    caja.MetasAfianza.registrar = (tipo, pieza) => { piezas[tipo] = { pieza, archivo }; return registrar(tipo, pieza); };
  }
  Object.keys(a.motor).filter(f => f !== 'tolerancia.js' && f !== 'nucleo.js').sort().forEach(f => { archivo = f; corre(f, a.motor[f]); });
  corre(m.id + ' afianza-datos.js', a.de[m.id].datos);
  return { caja, piezas, errores, guardado, M: caja.MetasAfianza, Tol: caja.MetasAfianzaTolerancia, acts: Array.isArray(caja[m.datos]) ? caja[m.datos] : [], meta: caja[m.datos + '_META'] || {} };
}

/* La parte 3 para una misión que cita un acuerdo. Lo que comprueba es
   lo mismo que con artículos (cada porqué con su norma, y todo lo
   citado dentro de lo que Recursos declara), leído con su modelo. */
function revisaAcuerdo(x, m, filas) {
  const acts = x.acts, N = m.acuerdo, aparte = N.aparte || [];
  const todasLasLineas = lineasDelAcuerdo(x.pagina, N.lista), lineas = todasLasLineas.filter(l => !l.mal);
  /* Sin la página detrás, «Acuerdo 0158-SE-2025, en su parte…» se deja
     leer como si «en» fuera un punto: cuenta como norma solo la cita
     cuyo punto está en la lista. */
  const lleva = t => String(t).indexOf(N.nombre + ', ') >= 0 && citasDeAcuerdo(t, N.nombre).some(c => !c.mal && !fueraDelAcuerdo(c, lineas, aparte));
  const sinNorma = [];
  acts.forEach(act => {
    itemsDe(act).forEach(id => {
      /* En una secuencia cada paso trae el suyo, y cada uno dice su norma. */
      const trozos = act.tipo === 'ordenar-elementos' ? porquesDe(act, id) : [normaDe(act, id)];
      if (!trozos.every(lleva)) sinNorma.push(act.tipo + ' · ' + id);
    });
    /* En las dos de solo mirar la cita va en la fuente de cada tarjeta:
       cada una lleva la suya, no basta con que la lleve la de al lado. */
    if (act.tipo === 'exploracion') (act.items.puntos || []).forEach(p => { if (!lleva(p.fuente || '')) sinNorma.push('exploracion · la fuente de «' + p.id + '»'); });
    if (act.tipo === 'pantalla-informacion') (act.items.bloques || []).forEach((b, i) => { if (b.pendiente !== true && !lleva(b.fuente || '')) sinNorma.push('pantalla-informacion · la fuente del bloque ' + (i + 1)); });
  });
  x.ok(acts.length && !sinNorma.length, 'cada porqué lleva «' + N.nombre + ', » con su punto, sin página, y también la fuente de cada punto de la exploración y de cada bloque firme de la pantalla de información', sinNorma);
  /* La lista de Recursos da el rango de la línea entera («TERCERO, B,
     numerales 1 a 10»): que un numeral caiga en el rango no dice que la
     misión lo haya leído. Lo dice cada pregunta de contenido.js
     («TERCERO, B, numeral 2»): un numeral citado aquí es uno que la
     misión ya cita allí. */
  const yaDichas = {}, clave = c => [c.punto, c.letra || '', c.entreParentesis ? '(' + c.numeral + ')' : c.numeral].join(', '), noDicho = [];
  citasDeAcuerdo(x.d.contenido, N.nombre).forEach(c => { if (!c.mal && !c.conPagina && c.numeral !== null) yaDichas[clave(c)] = true; });
  const suNumeral = y => {
    if (y.mal || y.conPagina || y.numeral === null) return;
    if (!yaDichas[clave(y)]) noDicho.push(y.dice + ': la misión no cita ese numeral en sus preguntas');
  };
  const fuera = new Set();
  let citadas = 0;
  cadenas(acts, '').forEach(c => {
    const suyas = citasDeAcuerdo(c.txt, N.nombre);
    suyas.forEach(y => { citadas++; const f = fueraDelAcuerdo(y, lineas, aparte); if (f) fuera.add(f); else suNumeral(y); });
    /* Una página no anda suelta: fuera de Recursos no va, ni en una cita
       ni fuera de ella. */
    if (/(?<![\p{L}])págs?\./u.test(c.txt) && !suyas.some(y => y.conPagina)) fuera.add((c.ruta || 'datos') + ': nombra una página, y fuera de Recursos no va');
  });
  /* Los dibujos también hablan: un puzzle lleva su punto y su numeral. */
  Object.keys(x.d.svg).forEach(n => citasDeDibujo(sinEtiquetas(x.d.svg[n]), lineas).forEach(y => { citadas++; const f = fueraDelAcuerdo(y, lineas, aparte); if (f) fuera.add(n + ' · ' + f); else suNumeral(y); }));
  const sinNombrar = aparte.filter(w => !lineas.some(l => l.cuerpo.indexOf(w) >= 0)).map(w => '«' + w + '»: ninguna línea de la lista lo nombra');
  const nuevos = [...fuera].filter(y => !m.avisados[y]).concat(todasLasLineas.filter(l => l.mal).map(l => 'una línea de Recursos no se deja leer: «' + l.mal + '»'), sinNombrar);
  const yaNo = Object.keys(m.avisados).filter(y => !fuera.has(y));
  x.ok(lineas.length >= 8 && citadas > 40 && !nuevos.length, 'todas las citas de las actividades y de sus dibujos nombran un punto (y letra) de la lista de Recursos de ' + m.id + ', con el numeral dentro de su rango y sin página' + (fuera.size - [...fuera].filter(y => !m.avisados[y]).length ? ' (menos ' + (fuera.size - [...fuera].filter(y => !m.avisados[y]).length) + ' ya avisado, abajo)' : ''), nuevos.length ? nuevos : citadas);
  x.ok(Object.keys(yaDichas).length >= 12 && !noDicho.length, 'y cada numeral que cita, ' + m.id + ' ya lo cita en sus preguntas: la lista de Recursos solo da el rango de la línea entera', noDicho.length ? noDicho : Object.keys(yaDichas).length);
  x.ok(!yaNo.length, 'la lista de lo avisado y sin corregir solo trae lo que sigue pendiente', yaNo);
  Object.keys(m.avisados).filter(y => fuera.has(y)).forEach(y => filas.push({ aviso: m.id + ' · ' + y + ': ' + m.avisados[y] }));
  /* El acuerdo no tiene artículos: un «art.» aquí es una cita de otra
     norma que se coló, o una copia de otra misión. */
  const conArt = cadenas([acts, x.meta], '').filter(c => /\barts?\./i.test(c.txt)).map(c => c.ruta).concat(Object.keys(x.d.svg).filter(n => /\barts?\./i.test(x.d.svg[n])));
  x.ok(!conArt.length, 'y en ' + m.id + ' no aparece «art.», ni en los datos ni en los dibujos: el acuerdo no tiene artículos', conArt);
}

/* La parte 3 para una misión que lista en Recursos artículos con su
   página y los cita sin ella. Es lo
   mismo que en los otros dos modelos (cada porqué con su norma, y todo
   lo citado dentro de lo que Recursos declara), leído con el suyo. */
function revisaConPagina(x, m, filas) {
  const acts = x.acts, N = m.articulosConPagina, nombres = Object.keys(N.normas);
  const L = tramosConPagina(x.pagina, N), tramos = L.tramos;
  const min = Object.assign({ tramos: 20, citas: 60 }, N.minimos);
  const lleva = t => citasConPagina(t, N).some(c => !c.mal && !c.conPagina);
  const sinNorma = [];
  acts.forEach(act => {
    itemsDe(act).forEach(id => {
      /* En una secuencia cada paso trae el suyo, y cada uno dice su norma. */
      const trozos = act.tipo === 'ordenar-elementos' ? porquesDe(act, id) : [normaDe(act, id)];
      if (!trozos.every(lleva)) sinNorma.push(act.tipo + ' · ' + id);
    });
    /* En las dos de solo mirar la cita va en la fuente de cada tarjeta:
       cada una lleva la suya, no basta con que la lleve la de al lado. */
    if (act.tipo === 'exploracion') (act.items.puntos || []).forEach(p => { if (!lleva(p.fuente || '')) sinNorma.push('exploracion · la fuente de «' + p.id + '»'); });
    if (act.tipo === 'pantalla-informacion') (act.items.bloques || []).forEach((b, i) => { if (b.pendiente !== true && !lleva(b.fuente || '')) sinNorma.push('pantalla-informacion · la fuente del bloque ' + (i + 1)); });
  });
  x.ok(acts.length && !sinNorma.length, 'cada porqué lleva ' + nombres.map(n => '«' + n + ', »').join(' o ') + ' con su artículo, sin página, y también la fuente de cada punto de la exploración y de cada bloque firme de la pantalla de información', sinNorma);
  /* La lista de Recursos da el artículo entero («Ley, art. 13»), no
     cada numeral: que el artículo esté no dice que la misión haya leído
     ese numeral. Lo dice la misión donde lo enseña y donde lo pregunta
     («Ley, art. 13, numerales 6 y 7»): un numeral citado aquí es uno que
     la misión ya cita allí. */
  const yaDichas = {}, noDicho = [], noDichoNumeral = [], citadosPorInciso = new Set();
  const reNumeral = new RegExp('(' + nombres.join('|') + '), art\\. (\\d+), numeral(?:es)? (\\d+)(?: y (\\d+))?', 'g');
  /* La misión que declara `numerales` los lee con su propio lector de
     citas, que también entiende «numerales 1 a 7» y «numerales 5, 6 y
     7»; las demás, con la expresión de siempre. */
  if (N.numerales) [sinEtiquetas(x.pagina), x.d.contenido].forEach(t => citasConPagina(t, N, true).forEach(c => {
    if (!c.mal && c.numerales) c.numerales.forEach(n => { yaDichas[c.norma + ', art. ' + c.arts[0] + ', numeral ' + n] = true; });
  }));
  else [sinEtiquetas(x.pagina), x.d.contenido].forEach(t => {
    let r;
    while ((r = reNumeral.exec(t))) [r[3], r[4]].filter(Boolean).forEach(n => { yaDichas[r[1] + ', art. ' + r[2] + ', numeral ' + n] = true; });
  });
  /* Con incisos es igual: la lista de Recursos da el artículo entero, y
     cada inciso lo cita la misión donde lo enseña y donde lo pregunta. */
  const incisoYaDicho = {};
  if (N.incisos) [sinEtiquetas(x.pagina), x.d.contenido].forEach(t => citasConPagina(t, N, true).forEach(c => {
    if (!c.mal && c.incisos) c.incisos.forEach(l => { incisoYaDicho[c.norma + ', art. ' + c.arts[0] + ', inciso ' + l + ')'] = true; });
  }));
  const suNumeral = y => {
    if (y.incisos) citadosPorInciso.add(y.norma + ', art. ' + y.arts[0]);
    (y.incisos || []).forEach(l => {
      if (!incisoYaDicho[y.norma + ', art. ' + y.arts[0] + ', inciso ' + l + ')']) noDicho.push(y.dice + ': la misión no cita el inciso ' + l + ') en su página ni en sus preguntas');
    });
    if (N.numerales) {
      (y.numerales || []).forEach(n => {
        if (!yaDichas[y.norma + ', art. ' + y.arts[0] + ', numeral ' + n]) noDichoNumeral.push(y.dice + ': la misión no cita el numeral ' + n + ' en su página ni en sus preguntas');
      });
      return;
    }
    if (y.numeral === null) return;
    if (!yaDichas[y.norma + ', art. ' + y.arts[0] + ', numeral ' + y.numeral]) noDicho.push(y.dice + ': la misión no cita ese numeral en su página ni en sus preguntas');
  };
  /* La letra de un inciso que se nombra de pasada («el inciso k) no
     enumera…») también tiene que existir: ninguna pasa de la última del
     artículo más largo. */
  const porNorma = tabla => [].concat(...Object.keys(tabla || {}).map(norma => Object.keys(tabla[norma]).map(art => tabla[norma][art])));
  const ultimaLetra = N.incisos ? porNorma(N.incisos).sort().pop() : '';
  /* Con los numerales es igual, en la misión que dice cuántos tiene
     cada artículo: el numeral que se nombra de pasada («el numeral 5»,
     «del numeral 1 al 7») no pasa del último del artículo que más tiene. */
  const ultimoNumeral = N.numerales ? Math.max(...porNorma(N.numerales)) : 0;
  const numeralSuelto = (ruta, txt) => {
    if (!N.numerales) return;
    (txt.match(/\bnumeral(?:es)? \d+(?:(?:, | y | a | al )\d+)*/gi) || []).forEach(t => (t.match(/\d+/g) || []).forEach(n => { if (+n < 1 || +n > ultimoNumeral) fuera.add(ruta + ': nombra el numeral ' + n + ', que no existe'); }));
  };
  const incisoSuelto = (ruta, txt) => {
    if (!N.incisos) return;
    (txt.match(/\bincisos? [a-z]\)(?:(?:, | y | a )[a-z]\))*/gi) || []).forEach(t => (t.match(/[a-z](?=\))/g) || []).forEach(l => { if (l > ultimaLetra) fuera.add(ruta + ': nombra el inciso ' + l + '), que no existe'); }));
  };
  const fuera = new Set();
  let citadas = 0;
  const mira = (ruta, txt, enDibujo) => {
    const suyas = citasConPagina(txt, N, enDibujo), buenas = suyas.filter(y => !y.mal);
    suyas.forEach(y => { citadas++; const f = fueraDeRecursos(y, tramos, N); if (f) fuera.add((enDibujo ? ruta + ' · ' : '') + f); else suNumeral(y); });
    /* Una página no va fuera de Recursos, ni en una cita ni suelta; y un
       «art.» no anda suelto: o va en una cita, o no va. */
    if (/(?<![\p{L}])págs?\./u.test(txt) && !suyas.some(y => y.conPagina)) fuera.add(ruta + ': nombra una página, y fuera de Recursos no va');
    if ((txt.match(/\barts?\./gi) || []).length !== buenas.filter(y => y.arts).length) fuera.add(ruta + ': nombra un «art.» fuera de una cita');
    incisoSuelto(ruta, txt);
    numeralSuelto(ruta, txt);
  };
  acts.forEach(act => cadenas(act, act.tipo).forEach(c => mira(c.ruta, c.txt, false)));
  cadenas(x.meta, 'meta').forEach(c => mira(c.ruta, c.txt, false));
  /* Los dibujos también hablan: un puzzle lleva su norma y su artículo. */
  Object.keys(x.d.svg).forEach(n => mira(n, sinEtiquetas(x.d.svg[n]), true));
  const nuevos = [...fuera].filter(y => !m.avisados[y]).concat(L.mal.map(l => 'una línea de Recursos no se deja leer: «' + l + '»'));
  const yaNo = Object.keys(m.avisados).filter(y => !fuera.has(y)), yaAvisado = fuera.size - [...fuera].filter(y => !m.avisados[y]).length;
  x.ok(tramos.length >= min.tramos && nombres.every(n => tramos.some(t => t.norma === n && t.arts)) && citadas > min.citas && !nuevos.length,
    'todas las citas de las actividades y de sus dibujos nombran un artículo que está en un tramo de la lista de Recursos de su norma en ' + m.id + ', sin página, y ni una página ni un «art.» andan sueltos'
    + (N.incisos ? '; cada inciso citado existe en su artículo' : '')
    + (N.numerales ? '; cada numeral citado existe en su artículo' : '') + (yaAvisado ? ' (menos ' + yaAvisado + ' ya avisado, abajo)' : ''), nuevos.length ? nuevos : citadas);
  if (N.incisos) {
    /* Para dar por leída la página hacen falta tantos incisos citados
       como artículos citan por inciso las actividades: los dos de D09;
       en D04, el único que se cita así. */
    x.ok(Object.keys(incisoYaDicho).length >= Math.max(1, citadosPorInciso.size) && !noDicho.length, 'y cada inciso que cita, ' + m.id + ' ya lo cita en su página o en sus preguntas: la lista de Recursos solo da el artículo entero', noDicho.length ? noDicho : Object.keys(incisoYaDicho).length);
    /* Lo que atrapa un dato citado con el inciso de al lado: cuando un
       porqué cita UN solo inciso, lo que copia entre comillas tiene que
       estar en ese inciso, leído de la lista impresa de la propia página. */
    const impresos = incisosImpresos(x.pagina, N), movidas = [];
    let comparadas = 0;
    const unaSola = txt => { const cs = citasConPagina(txt, N).filter(c => !c.mal); return cs.length === 1 ? cs[0] : null; };
    const enSuInciso = (ruta, txt) => {
      const c = unaSola(txt);
      if (!c || !c.incisos || c.incisos.length !== 1) return;
      const art = c.arts[0], letra = c.incisos[0], impreso = ((impresos.de[c.norma] || {})[art] || {})[letra];
      textuales(txt).forEach(q => { comparadas++; if (!impreso || impreso.indexOf(q) < 0) movidas.push(ruta + ': «' + q + '» no está en el inciso ' + letra + ') del artículo ' + art); });
    };
    /* Con numerales es lo mismo, donde la página copia el artículo
       numeral por numeral. Y como ahí el porqué no suele copiar una
       frase sino señalar una letra, también se mira la letra: en «es la
       d) del numeral 2», el ítem es la d) de ese numeral; y en el paso
       de una secuencia, «2. Por su ubicación.» abre el numeral 2 y «d)
       Mixto.» es la d) del numeral que el paso cita. */
    const literal = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const enSuNumeral = (ruta, txt, id) => {
      const c = unaSola(txt);
      if (!c || !c.numerales || c.numerales.length !== 1) return;
      const art = c.arts[0], n = c.numerales[0], lista = (impresos.num[c.norma] || {})[art];
      if (!lista) return;
      const impreso = lista[n] || '';
      const esLaLetra = (letra, nombre) => new RegExp('(?:^|[ »])' + letra + '\\) ' + literal(nombre) + '(?=[;.]|$)').test(impreso);
      textuales(txt).forEach(q => { comparadas++; if (impreso.indexOf(q) < 0) movidas.push(ruta + ': «' + q + '» no está en el numeral ' + n + ' del artículo ' + art); });
      const senala = /es la ([a-z])\) del numeral (\d+)/.exec(txt), abre = /^(\d+)\. ([^.(«»]+)\. \(/.exec(txt), paso = /^([a-z])\) ([^.(«»]+)\. \(/.exec(txt);
      if (senala) { comparadas++; if (+senala[2] !== n || !esLaLetra(senala[1], id)) movidas.push(ruta + ': «' + id + '» no es la ' + senala[1] + ') del numeral ' + senala[2] + ' del artículo ' + art + ', o no es el numeral que cita'); }
      if (abre) { comparadas++; if (+abre[1] !== n || impreso.indexOf('«' + abre[2] + ' en:»') !== 0) movidas.push(ruta + ': «' + abre[2] + '» no abre el numeral ' + abre[1] + ' del artículo ' + art + ', o no es el numeral que cita'); }
      if (paso) { comparadas++; if (!esLaLetra(paso[1], paso[2])) movidas.push(ruta + ': «' + paso[2] + '» no es la ' + paso[1] + ') del numeral ' + n + ' del artículo ' + art); }
    };
    acts.forEach(act => {
      itemsDe(act).forEach(id => porquesDe(act, id).forEach(p => { enSuInciso(act.tipo + ' · ' + id, String(p || '')); enSuNumeral(act.tipo + ' · ' + id, String(p || ''), id); }));
      if (act.tipo === 'exploracion') (act.items.puntos || []).forEach(p => enSuInciso('exploracion · el texto de «' + p.id + '»', String(p.texto || '') + ' (' + String(p.fuente || '') + ')'));
    });
    x.ok(!impresos.mal.length && comparadas >= 20 && !movidas.length, 'y cuando un porqué cita un solo inciso' + (N.listasDeNumerales ? ' o un solo numeral' : '') + ', lo que copia entre comillas (dos palabras o más) está en ese inciso' + (N.listasDeNumerales ? ' o en ese numeral, y la letra que señala («es la d) del numeral 2», «d) Mixto.») es la de ese numeral' : '')
      + ', tal como lo imprime la ' + (N.listasDeNumerales || N.incisosSueltos ? '' : 'lista de la ') + 'propia página de ' + m.id, impresos.mal.concat(movidas).length ? impresos.mal.concat(movidas) : comparadas);
  }
  /* La fila de los numerales: la de siempre en la misión que no cita
     incisos, y también en la que declara cuántos numerales tiene cada
     artículo. */
  if (!N.incisos || N.numerales)
  x.ok(Object.keys(yaDichas).length >= 6 && !(N.numerales ? noDichoNumeral : noDicho).length, 'y cada numeral que cita, ' + m.id + ' ya lo cita en su página o en sus preguntas: la lista de Recursos solo da el artículo entero', (N.numerales ? noDichoNumeral : noDicho).length ? (N.numerales ? noDichoNumeral : noDicho) : Object.keys(yaDichas).length);
  x.ok(!yaNo.length, 'la lista de lo avisado y sin corregir solo trae lo que sigue pendiente', yaNo);
  Object.keys(m.avisados).filter(y => fuera.has(y)).forEach(y => filas.push({ aviso: m.id + ' · ' + y + ': ' + m.avisados[y] }));
}

/* La parte 3 para una misión que cita un documento por apartados. Es
   lo mismo que en los otros tres modelos (cada porqué con su cita, y
   todo lo citado dentro de lo que Recursos declara), leído con el suyo. */
function revisaApartados(x, m, filas) {
  const acts = x.acts, N = m.apartados, L = lineasDeApartados(x.pagina, N);
  const min = Object.assign({ lineas: 20, citas: 60 }, N.minimos);
  const lleva = t => citasDeApartados(t, N).some(c => !c.mal && !c.conPagina);
  const sinNorma = [];
  acts.forEach(act => {
    itemsDe(act).forEach(id => {
      /* En una secuencia cada paso trae el suyo, y cada uno dice su cita. */
      const trozos = act.tipo === 'ordenar-elementos' ? porquesDe(act, id) : [normaDe(act, id)];
      if (!trozos.every(lleva)) sinNorma.push(act.tipo + ' · ' + id);
    });
    /* En las dos de solo mirar la cita va en la fuente de cada tarjeta:
       cada una lleva la suya, no basta con que la lleve la de al lado. */
    if (act.tipo === 'exploracion') (act.items.puntos || []).forEach(p => { if (!lleva(p.fuente || '')) sinNorma.push('exploracion · la fuente de «' + p.id + '»'); });
    if (act.tipo === 'pantalla-informacion') (act.items.bloques || []).forEach((b, i) => { if (b.pendiente !== true && !lleva(b.fuente || '')) sinNorma.push('pantalla-informacion · la fuente del bloque ' + (i + 1)); });
  });
  x.ok(acts.length && !sinNorma.length, 'cada porqué lleva «' + N.documento + ', » con su apartado (o la cita de un apoyo), sin página, y también la fuente de cada punto de la exploración y de cada bloque firme de la pantalla de información', sinNorma);
  /* Lo que se nombra de pasada, fuera de una cita («en el orden del
     apartado 2.9», «es el 2.9.1», «el a) del 2.5», «su numeral 1)»),
     también tiene que existir: el apartado, cubierto por Recursos; la
     letra, dentro de las de su apartado; y el numeral y el apartado de
     una cifra, entre los que traen las líneas de los apoyos. */
  const ultimaLetra = Object.keys(N.incisos || {}).map(ap => N.incisos[ap]).sort().pop() || '';
  const deApoyo = re => new Set([].concat(...[...L.apoyos].map(c => (c.match(re) || []).map(t => t.replace(/\D/g, '')))));
  const numeralesDeApoyo = deApoyo(/numeral \d+/g), apartadosDeApoyo = deApoyo(/apartado \d+/g);
  const fuera = new Set();
  let citadas = 0;
  const mira = (ruta, txt, enDibujo) => {
    const suyas = citasDeApartados(txt, N, enDibujo);
    /* Se cuenta lo que cada cita nombra y aquí se comprueba: su apartado
       (o su apoyo, o lo que va aparte) y, si lo lleva, su inciso. */
    suyas.forEach(y => { citadas += y.incisos ? 2 : 1; const f = fueraDeApartados(y, L, N); if (f) fuera.add((enDibujo ? ruta + ' · ' : '') + f); });
    /* El texto sin sus citas: lo que queda es lo que anda suelto. */
    let resto = txt;
    suyas.filter(y => !y.mal).sort((p, q) => q.desde - p.desde).forEach(y => { resto = resto.slice(0, y.desde) + '§' + resto.slice(y.hasta); });
    /* Una página no va fuera de Recursos, ni en una cita ni suelta; y un
       «art.» tampoco anda suelto: o va en una cita, o no va. */
    if (/(?<![\p{L}])(?:págs?\.|hojas?(?![\p{L}]))|del PDF/u.test(resto)) fuera.add(ruta + ': nombra una página o una hoja, y fuera de Recursos no va');
    if (/\barts?\./i.test(resto)) fuera.add(ruta + ': nombra un «art.» fuera de una cita');
    (resto.match(/(?<![\d.,])(?:cap\. \d+|\d\.\d{1,2}(?:\.\d)?)(?!\d)/g) || []).forEach(ap => { const f = sinCubrir(ap, L, N); if (f) fuera.add(ruta + ': nombra de pasada el ' + ap + ', y ' + f); });
    (resto.match(/\bincisos? [a-z]\)(?:(?:, | y | a )[a-z]\))*/gi) || []).forEach(t => (t.match(/[a-z](?=\))/g) || []).forEach(l => { if (l > ultimaLetra) fuera.add(ruta + ': nombra el inciso ' + l + '), que no existe'); }));
    const delApartado = /\b(?:el|la) ([a-z])\)(?:, [^.;()]*?)? del (\d\.\d{1,2}(?:\.\d)?)(?!\d)/g;
    let r;
    while ((r = delApartado.exec(resto))) { const ultima = (N.incisos || {})[r[2]]; if (!ultima || r[1] > ultima) fuera.add(ruta + ': nombra el ' + r[1] + ') del ' + r[2] + ', que no existe'); }
    (resto.match(/\bnumeral(?:es)? \d+/gi) || []).forEach(t => { const n = t.replace(/\D/g, ''); if (!numeralesDeApoyo.has(n)) fuera.add(ruta + ': nombra el numeral ' + n + ', que ninguna línea de Recursos trae'); });
    (resto.match(/\bapartado \d(?!\d|\.\d)/gi) || []).forEach(t => { const n = t.replace(/\D/g, ''); if (!apartadosDeApoyo.has(n)) fuera.add(ruta + ': nombra el apartado ' + n + ', que ninguna línea de Recursos trae'); });
  };
  acts.forEach(act => cadenas(act, act.tipo).forEach(c => mira(c.ruta, c.txt, false)));
  cadenas(x.meta, 'meta').forEach(c => mira(c.ruta, c.txt, false));
  /* Los dibujos también hablan: un puzzle lleva su documento y su apartado. */
  Object.keys(x.d.svg).forEach(n => mira(n, sinEtiquetas(x.d.svg[n]), true));
  const nuevos = [...fuera].filter(y => !m.avisados[y]).concat(L.mal.map(l => 'una línea de Recursos no se deja leer: «' + l + '»'));
  const yaNo = Object.keys(m.avisados).filter(y => !fuera.has(y)), yaAvisado = fuera.size - [...fuera].filter(y => !m.avisados[y]).length;
  x.ok(L.propias.size >= min.lineas && (!N.apoyos || L.apoyos.size > 0) && citadas > min.citas && !nuevos.length,
    'todas las citas de las actividades y de sus dibujos nombran un apartado que cubre una línea de la lista de Recursos de ' + m.id + ', la suya o la de su apartado padre, sin página; cada inciso citado existe en su apartado'
    + (N.apoyos ? '; cada cita de un apoyo es el arranque de una línea de su lista' : '') + '; y ni una página, ni un «art.», ni un apartado, un inciso o un numeral que no exista andan sueltos' + (yaAvisado ? ' (menos ' + yaAvisado + ' ya avisado, abajo)' : ''), nuevos.length ? nuevos : citadas);
  /* Lo que atrapa un dato citado con el apartado de al lado: cuando un
     porqué cita UN solo apartado de los que la página imprime con su
     número delante, lo que copia entre comillas tiene que estar en ese
     apartado, leído de la propia página. */
  if (N.rotulos) {
    const impresos = apartadosImpresos(x.pagina), movidas = [];
    let comparadas = 0;
    const enSuApartado = (ruta, txt) => {
      const cs = citasDeApartados(txt, N).filter(c => !c.mal);
      if (cs.length !== 1 || !cs[0].ap || cs[0].incisos || !impresos[cs[0].ap]) return;
      textuales(txt).forEach(q => { comparadas++; if (impresos[cs[0].ap].indexOf(q) < 0) movidas.push(ruta + ': «' + q + '» no está en el apartado ' + cs[0].ap); });
    };
    acts.forEach(act => {
      itemsDe(act).forEach(id => porquesDe(act, id).forEach(p => enSuApartado(act.tipo + ' · ' + id, String(p || ''))));
      if (act.tipo === 'exploracion') (act.items.puntos || []).forEach(p => enSuApartado('exploracion · el texto de «' + p.id + '»', String(p.texto || '') + ' (' + String(p.fuente || '') + ')'));
    });
    const rotulados = Object.keys(impresos).length;
    x.ok(rotulados >= N.rotulos && comparadas >= N.rotulos && !movidas.length, 'y cuando un porqué cita un solo apartado de los que la página de ' + m.id + ' imprime con su número delante, lo que copia entre comillas (dos palabras o más) está en ese apartado, tal como lo imprime la propia página',
      movidas.length ? movidas : rotulados < N.rotulos ? 'la página solo imprime ' + rotulados + ' apartados con su número delante' : comparadas);
  }
  x.ok(!yaNo.length, 'la lista de lo avisado y sin corregir solo trae lo que sigue pendiente', yaNo);
  Object.keys(m.avisados).filter(y => fuera.has(y)).forEach(y => filas.push({ aviso: m.id + ' · ' + y + ': ' + m.avisados[y] }));
}

/* Lo que no es de una guía: un artículo o una norma de otra misión. El
   «Reglamento de Convivencia» sí es suyo: es un instrumento que la
   guía enseña a escribir. */
const OTRA_NORMA = /(?<![\p{L}])(?:arts?\.|art[ií]culos?(?![\p{L}])|Reglamento (?:General|de (?:la )?Gesti[oó]n|de Centros|de Financiamiento|de (?:la )?Carrera Docente)|Ley Fundamental|Estatuto del Docente|Acuerdo \d)/u;

/* La parte 3 para una misión que cita una guía por pasos y partes. Es
   lo mismo que en los otros cuatro modelos (cada porqué con su cita, y
   todo lo citado dentro de lo que Recursos declara), leído con el suyo. */
function revisaGuia(x, m, filas) {
  const acts = x.acts, N = m.guia, L = lineasDeGuia(x.pagina, N);
  const min = Object.assign({ citas: 60 }, N.minimos);
  const existen = N.partes.map(parteEnCita), corto = N.documento.replace(/ \(\d{4}\)$/, ''), anio = (/\((\d{4})\)$/.exec(N.documento) || [])[1];
  const lleva = t => citasDeGuia(t, N).some(c => !c.mal && c.partes.every(q => !q.conPagina && existen.indexOf(q.nombre) >= 0));
  const sinNorma = [];
  acts.forEach(act => {
    itemsDe(act).forEach(id => {
      /* En una secuencia cada paso trae el suyo, y cada uno dice su cita. */
      const trozos = act.tipo === 'ordenar-elementos' ? porquesDe(act, id) : [normaDe(act, id)];
      if (!trozos.every(lleva)) sinNorma.push(act.tipo + ' · ' + id);
    });
    /* En las dos de solo mirar la cita va en la fuente de cada tarjeta:
       cada una lleva la suya, no basta con que la lleve la de al lado. */
    if (act.tipo === 'exploracion') (act.items.puntos || []).forEach(p => { if (!lleva(p.fuente || '')) sinNorma.push('exploracion · la fuente de «' + p.id + '»'); });
    if (act.tipo === 'pantalla-informacion') (act.items.bloques || []).forEach((b, i) => { if (b.pendiente !== true && !lleva(b.fuente || '')) sinNorma.push('pantalla-informacion · la fuente del bloque ' + (i + 1)); });
  });
  x.ok(acts.length && !sinNorma.length, 'cada porqué lleva «' + N.documento + ', » con su paso o su parte, sin página, y también la fuente de cada punto de la exploración y de cada bloque firme de la pantalla de información', sinNorma);
  const fuera = new Set();
  let citadas = 0;
  const mira = (ruta, txt, enDibujo) => {
    const suyas = citasDeGuia(txt, N, enDibujo);
    /* Se cuenta lo que cada cita nombra y aquí se comprueba: sus partes. */
    suyas.forEach(y => { citadas += y.mal ? 1 : y.partes.length; fueraDeGuia(y, L, N).forEach(f => fuera.add((enDibujo ? ruta + ' · ' : '') + f)); });
    /* El texto sin sus citas: lo que queda es lo que anda suelto. */
    let resto = txt;
    suyas.filter(y => !y.mal).sort((p, q) => q.desde - p.desde).forEach(y => { resto = resto.slice(0, y.desde) + '§' + resto.slice(y.hasta); });
    /* Una página no va fuera de Recursos, ni en una cita ni suelta. */
    if (/(?<![\p{L}])(?:págs?\.|páginas?(?![\p{L}])|hojas?(?![\p{L}]))|del PDF/u.test(resto)) fuera.add(ruta + ': nombra una página o una hoja, y fuera de Recursos no va');
    /* El paso que se nombra de pasada («el Paso 2», «los Pasos 4 a 7»,
       «del Paso 3 al 7») también tiene que existir, y va con mayúscula. */
    (resto.match(/(?<![\p{L}])[Pp]asos? \d+(?:(?:, | y | a | al (?:[Pp]aso )?)\d+)*/gu) || []).forEach(t => {
      if (/^p/.test(t)) fuera.add(ruta + ': escribe «' + t + '», y el paso va con mayúscula');
      (t.match(/\d+/g) || []).forEach(n => { if (N.partes.indexOf('paso ' + n) < 0) fuera.add(ruta + ': nombra el Paso ' + n + ', que la guía no tiene'); });
    });
    if (OTRA_NORMA.test(resto)) fuera.add(ruta + ': nombra un artículo u otra norma, y esta misión solo cita su guía');
    /* El único año que se afirma es el de la guía. El que es de lo
       pendiente (el del temario) lo vigila su propia fila, más abajo. */
    (resto.match(/(?<!\d)(?:19|20)\d\d(?!\d)/g) || []).forEach(n => { if (n !== anio && !m.pendiente.test(n)) fuera.add(ruta + ': nombra el año ' + n + ', y el único que se afirma es el de la guía (' + anio + ')'); });
  };
  acts.forEach(act => cadenas(act, act.tipo).forEach(c => mira(c.ruta, c.txt, false)));
  cadenas(x.meta, 'meta').forEach(c => mira(c.ruta, c.txt, false));
  /* Los dibujos también hablan. En el de un puzzle la cita es la parte
     sola, en el último renglón de cada pieza de abajo: tiene que ser una
     parte que exista, que Recursos nombre y que cite un porqué de esa
     pieza (en el puzzle de agujero, el de su columna). */
  Object.keys(x.d.svg).forEach(n => {
    mira(n, sinEtiquetas(x.d.svg[n]), true);
    if (!/puzzle/.test(n)) return;
    const act = acts.find(y => y.items && y.items.imagen === 'img/' + n), pos = act && act.respuestas ? act.respuestas.posiciones || {} : {};
    renglonesDeAbajo(x.d.svg[n]).forEach((parte, c) => {
      const donde = n + ' · la pieza de abajo de la columna ' + (c + 1);
      citadas++;
      if (existen.indexOf(parte) < 0) { fuera.add(donde + ': su último renglón («' + parte + '») no es una parte de la guía, sola y con mayúscula'); return; }
      if (!L.nombradas.has(parte)) { fuera.add(donde + ': ninguna línea de Recursos nombra «' + parte + '»'); return; }
      const id = Object.keys(pos).find(k => pos[k][0] === 1 && pos[k][1] === c);
      const suyos = !act ? [] : act.tipo === 'puzzle-agujero' ? porquesDe(act, 'col' + (c + 1)) : porquesDe(act, id);
      const citan = [].concat(...suyos.map(p => [].concat(...citasDeGuia(String(p || ''), N).filter(y => !y.mal).map(y => y.partes.map(q => q.nombre)))));
      if (citan.indexOf(parte) < 0) fuera.add(donde + ': dice «' + parte + '», y ningún porqué de su pieza cita esa parte');
    });
  });
  const nuevos = [...fuera].filter(y => !m.avisados[y]).concat(L.mal.map(l => 'una línea de Recursos no se deja leer: «' + l + '»'));
  const yaNo = Object.keys(m.avisados).filter(y => !fuera.has(y)), yaAvisado = fuera.size - [...fuera].filter(y => !m.avisados[y]).length;
  x.ok(N.partes.length >= 5 && L.nombradas.size >= 5 && citadas > min.citas && !nuevos.length,
    'todas las citas de las actividades nombran una parte de la guía que existe y que nombra una línea de la lista de Recursos de ' + m.id + ' (un «Paso N», con mayúscula, o una parte por su nombre), sin página y separadas con punto y coma; en el dibujo de cada puzzle, el último renglón de cada pieza de abajo es la parte sola que cita un porqué de su pieza'
    + '; y ni una página, ni una hoja, ni un «' + corto + '» suelto, ni un paso que no exista, ni un artículo u otra norma, ni un año que no sea el de la guía andan sueltos' + (yaAvisado ? ' (menos ' + yaAvisado + ' ya avisado, abajo)' : ''), nuevos.length ? nuevos : citadas);
  /* Lo que atrapa un dato copiado con otras palabras: lo que un porqué
     pone entre comillas tiene que estar, tal cual, en la página de la
     misión, fuera de Recursos. Lo único que se perdona es la mayúscula
     de la primera letra: lo que el porqué copia a media frase («una
     forma posible») puede abrir la frase en la página («Una forma
     posible es…»). */
  const impreso = impresoFueraDeRecursos(x.pagina), noImpresas = [];
  let comparadas = 0;
  const estaImpreso = q => impreso.indexOf(q) >= 0 || impreso.indexOf(q.charAt(0).toUpperCase() + q.slice(1)) >= 0;
  const enLaPagina = (ruta, txt) => textuales(txt).forEach(q => { comparadas++; if (!estaImpreso(q)) noImpresas.push(ruta + ': «' + q + '» no está en la página de la misión'); });
  acts.forEach(act => {
    itemsDe(act).forEach(id => porquesDe(act, id).forEach(p => enLaPagina(act.tipo + ' · ' + id, String(p || ''))));
    if (act.tipo === 'exploracion') (act.items.puntos || []).forEach(p => enLaPagina('exploracion · el texto de «' + p.id + '»', String(p.texto || '')));
    if (act.tipo === 'pantalla-informacion') (act.items.bloques || []).forEach((b, i) => { if (b.pendiente !== true) enLaPagina('pantalla-informacion · el texto del bloque ' + (i + 1), String(b.texto || '')); });
  });
  x.ok(impreso.length > 2000 && comparadas >= 30 && !noImpresas.length, 'y lo que un porqué copia entre comillas (dos palabras o más) está, tal cual, en la página de ' + m.id + ', fuera de Recursos', noImpresas.length ? noImpresas : comparadas);
  x.ok(!yaNo.length, 'la lista de lo avisado y sin corregir solo trae lo que sigue pendiente', yaNo);
  Object.keys(m.avisados).filter(y => fuera.has(y)).forEach(y => filas.push({ aviso: m.id + ' · ' + y + ': ' + m.avisados[y] }));
}

/* ══════════════════════════════════════════════════════════════
   La revisión. Recibe los textos (los de verdad, o una copia rota en el
   ensayo) y devuelve la lista de lo que comprobó, con su resultado.
   Lo que es del motor se mira una vez; lo que es de una misión, una vez
   por cada misión de la tabla, con su nombre delante.
   ══════════════════════════════════════════════════════════════ */
function revisa(a) {
  const filas = [];
  const ok = (bien, txt, extra) => filas.push({ bien: !!bien, txt, extra });
  const titulo = t => filas.push({ titulo: t });

  /* Lo de cada misión, cargado una sola vez: el motor con sus datos en
     su caja y sus textos ya sin comentarios. */
  const X = {};
  MISIONES.forEach(m => {
    const d = a.de[m.id], K = montaMotor(a, m);
    X[m.id] = { m, d, K, M: K.M, acts: K.acts, meta: K.meta, de: t => K.acts.find(x => x.tipo === t),
      pagina: sinComentariosHtml(d.pagina), propio: sinComentariosJs(d.propio),
      ok: (bien, txt, extra) => ok(bien, m.id + ' · ' + txt, extra) };
  });
  const cada = hacer => MISIONES.forEach(m => hacer(X[m.id], m));
  /* El motor es el mismo en todas las cajas: para mirarlo basta la primera. */
  const K = X[MISIONES[0].id].K, M = K.M;
  const codigo = {};
  Object.keys(a.motor).forEach(f => { codigo[f] = sinComentariosJs(a.motor[f]); });
  const todoElMotor = Object.keys(codigo).map(f => codigo[f]).join('\n');
  const nucleo = codigo['nucleo.js'] || '';
  const hoja = sinComentariosCss(a.hoja);

  /* ── 1 · el motor ──────────────────────────────────────────── */
  titulo('1 · El motor reutilizable: un núcleo y una pieza por tipo');
  const esperados = ['nucleo.js', 'tolerancia.js'].concat(TIPOS.map(t => t + '.js')).sort();
  ok(Object.keys(a.motor).sort().join() === esperados.join(), 'js/afianza/ trae el núcleo, la tolerancia y un archivo por cada uno de los 16 tipos', Object.keys(a.motor).filter(f => esperados.indexOf(f) < 0).concat(esperados.filter(f => !a.motor[f])));
  ok(!K.errores.length && M && typeof M.registrar === 'function' && typeof M.montar === 'function', 'el motor carga sin errores y ofrece MetasAfianza.registrar y MetasAfianza.montar', K.errores);
  const malRegistradas = TIPOS.filter(t => !K.piezas[t] || K.piezas[t].archivo !== t + '.js' || typeof K.piezas[t].pieza.montar !== 'function' || typeof K.piezas[t].pieza.validar !== 'function');
  ok(!malRegistradas.length && Object.keys(K.piezas).length === TIPOS.length && M && M.tipos().length === TIPOS.length, 'cada tipo tiene su pieza registrada, y cada pieza está en el archivo de su nombre', malRegistradas);
  const sabe = Object.keys(codigo).filter(f => /d[01]\d|directiva|reglamento|estatuto|acuerdo|gaceta|concurso|marta|pinares|afianza_d/i.test(codigo[f]) || /\b(PEC|POA|PCC)\b/.test(codigo[f]));
  ok(!sabe.length, 'el motor no sabe nada de ninguna misión ni de leyes: todo eso llega en los datos', sabe);
  /* Con datos que no cuadran: error, y ni una sola cosa pintada. */
  cada(x => {
    const noLanza = [];
    let pintadas = 0;
    const lienzo = { closest: () => null, appendChild() { pintadas++; }, insertBefore() { pintadas++; }, set innerHTML(v) { pintadas++; }, set textContent(v) { pintadas++; } };
    x.acts.forEach(act => {
      const rota = JSON.parse(JSON.stringify(act)); rota.porque = {};
      let lanzo = false;
      try { x.M.montar(lienzo, rota, {}); } catch (e) { lanzo = !/createElement|document|is not a function/.test(e.message); }
      if (!lanzo) noLanza.push(act.tipo);
    });
    x.ok(x.M && x.acts.length && !noLanza.length && !pintadas, 'con datos que no cuadran, montar lanza un error y no pinta nada', noLanza.length ? noLanza : pintadas);
  });

  /* ── 2 · los datos de cada misión ──────────────────────────── */
  titulo('2 · Los datos de cada misión: 16 actividades en dos tandas');
  cada((x, m) => {
    const acts = x.acts, meta = x.meta;
    const tiposDatos = acts.map(t => t.tipo);
    x.ok(acts.length === 16 && TIPOS.every(t => tiposDatos.filter(y => y === t).length === 1), 'hay una actividad de cada uno de los 16 tipos, sin repetir', tiposDatos);
    const noCuadran = [];
    acts.forEach(act => { try { x.M.validar(act); } catch (e) { noCuadran.push(e.message); } });
    x.ok(x.M && acts.length && !noCuadran.length, 'los datos de cada actividad cuadran con lo que pide su pieza', noCuadran);
    const tandas = x.tandas = meta.tandas || [];
    const enTandas = [].concat.apply([], tandas.map(t => t.tipos || []));
    x.ok(tandas.length === 2 && tandas.every(t => (t.tipos || []).length === 8 && t.titulo && t.apertura) && enTandas.slice().sort().join() === TIPOS.slice().sort().join()
      && acts.every(y => tandas[y.tanda - 1] && tandas[y.tanda - 1].tipos.indexOf(y.tipo) >= 0), 'van en dos tandas de ocho, cada actividad en la suya', tandas.map(t => (t.tipos || []).length));
    const sinPorque = [];
    acts.forEach(act => { const ids = itemsDe(act); if (!ids.length) sinPorque.push(act.tipo + ': sin ítems'); ids.forEach(id => { if (!porquesDe(act, id).every(p => typeof p === 'string' && p.trim().length >= 12)) sinPorque.push(act.tipo + ' · ' + id); }); });
    x.ok(acts.length && !sinPorque.length, 'cada ítem trae su porqué', sinPorque);
    const sinTema = acts.filter(y => m.temas.indexOf(y.tema) < 0).map(y => y.tipo);
    x.ok(acts.length && !sinTema.length && m.temas.every(t => acts.some(y => y.tema === t)), 'cada actividad es de uno de los cuatro temas de la misión, y los cuatro tienen actividades', sinTema);
    const malCuenta = acts.filter(y => (SOLO_SE_COMPLETAN.indexOf(y.tipo) >= 0) !== (y.cuenta === false) || (y.cuenta ? !(y.aciertos_max > 0) : y.aciertos_max !== 0)).map(y => y.tipo);
    x.ok(acts.length && !malCuenta.length, 'cuentan todas menos las dos que solo se miran (la exploración y la pantalla de información)', malCuenta);
    const per = x.per = meta.personaje || {};
    x.ok(/Marta/.test(per.nombre || '') && /Los Pinares/.test(per.presentacion || '') && /inventad/.test(per.aviso || ''), 'el personaje es la profesora Marta, del centro «Los Pinares», y se dice que son inventados');
    const dibujos = dibujosDe(acts, per);
    const sinDibujo = dibujos.filter(r => !x.d.svg[r.replace(/^img\//, '')]);
    x.ok(dibujos.length >= 5 && !sinDibujo.length, 'los dibujos que piden los datos están en la carpeta de la misión', sinDibujo);
  });

  /* ── 3 · normas y artículos ────────────────────────────────── */
  titulo('3 · Cada porqué con su norma, y solo lo que la misión ya usa: artículos (con su página solo en Recursos), puntos y numerales, apartados e incisos, o los pasos y las partes de una guía');
  cada((x, m) => {
    const acts = x.acts;
    /* Cada misión, con su modelo de cita. Lo pendiente, abajo, es igual
       para los cinco: solo cambia cómo se sabe que un texto cita la norma. */
    let citaLaNorma;
    if (m.acuerdo) {
      revisaAcuerdo(x, m, filas);
      citaLaNorma = t => String(t).indexOf(m.acuerdo.nombre) >= 0;
    } else if (m.articulosConPagina) {
      revisaConPagina(x, m, filas);
      citaLaNorma = t => citasConPagina(t, m.articulosConPagina).length > 0;
    } else if (m.apartados) {
      revisaApartados(x, m, filas);
      citaLaNorma = t => citasDeApartados(t, m.apartados).length > 0;
    } else if (m.guia) {
      revisaGuia(x, m, filas);
      citaLaNorma = t => citasDeGuia(t, m.guia).length > 0;
    } else {
    const nombres = Object.keys(m.normas), hayNorma = new RegExp(nombres.join('|'));
    citaLaNorma = t => citas(t, nombres).length > 0;
    const sinNorma = [];
    acts.forEach(act => itemsDe(act).forEach(id => {
      /* En una secuencia cada paso trae el suyo, y cada uno dice su norma. */
      const trozos = act.tipo === 'ordenar-elementos' ? porquesDe(act, id) : [normaDe(act, id)];
      if (!trozos.every(t => hayNorma.test(t) && (!/\bart/.test(t) || citas(t, nombres).length))) sinNorma.push(act.tipo + ' · ' + id);
    }));
    x.ok(acts.length && !sinNorma.length, 'cada porqué dice su norma, y donde afirma algo de un artículo lo cita entero («' + nombres[0] + ', art. N»)', sinNorma);
    const usa = declarados(x.pagina, m.normas), fuera = new Set();
    const enAlguna = n => nombres.some(nb => usa[nb].has(n));
    /* Los dibujos también hablan: un puzzle lleva sus artículos escritos. */
    const todas = cadenas(acts, '').concat(Object.keys(x.d.svg).map(n => ({ ruta: n, txt: sinEtiquetas(x.d.svg[n]) })));
    let citadas = 0;
    todas.forEach(c => {
      citas(c.txt, nombres).forEach(y => { citadas++; if (!usa[y.norma].has(y.n)) fuera.add(y.norma + ', art. ' + y.n); });
      sueltos(c.txt, nombres).forEach(n => { citadas++; if (!enAlguna(n)) fuera.add('art. ' + n); });
    });
    const declaradosEnTotal = nombres.reduce((s, nb) => s + usa[nb].size, 0);
    const nuevos = [...fuera].filter(y => !m.avisados[y]), yaNo = Object.keys(m.avisados).filter(y => !fuera.has(y));
    x.ok(nombres.every(nb => usa[nb].size > 0) && declaradosEnTotal > 20 && citadas > 40 && !nuevos.length, 'todos los artículos que citan las actividades y sus dibujos están entre los que la pestaña Recursos dice que usa ' + m.id + (fuera.size - nuevos.length ? ' (menos ' + (fuera.size - nuevos.length) + ' ya avisado, abajo)' : ''), nuevos);
    x.ok(!yaNo.length, 'la lista de lo avisado y sin corregir solo trae lo que sigue pendiente', yaNo);
    Object.keys(m.avisados).filter(y => fuera.has(y)).forEach(y => filas.push({ aviso: m.id + ' · ' + y + ': ' + m.avisados[y] }));
    }
    /* Lo que no tiene fuente oficial: solo en la pantalla de información. */
    const info = x.de('pantalla-informacion'), bloques = info && info.items ? info.items.bloques || [] : [];
    const afirmado = [];
    acts.forEach(act => visibles(act).forEach(c => { if (m.pendiente.test(c.txt)) afirmado.push(c.ruta); }));
    const pendientes = bloques.filter(b => b.pendiente === true);
    const soloAhi = afirmado.every(r => { const p = /^pantalla-informacion\.items\.bloques\[(\d+)\]/.exec(r); return p && bloques[+p[1]] && bloques[+p[1]].pendiente === true; });
    x.ok(pendientes.length >= 1 && afirmado.length >= 1 && soloAhi && pendientes.every(b => /^Pendiente de fuente oficial$/.test(b.fuente) && !citaLaNorma(b.fuente)),
      'lo pendiente de fuente oficial (' + m.pendienteDice + ') solo sale en la pantalla de información, en un bloque marcado como pendiente', afirmado);
  });
  ok(/noAfirmado: 'No afirmado'/.test(codigo['pantalla-informacion.js'] || '') && /pendiente/.test(codigo['pantalla-informacion.js'] || '') && /T\.noAfirmado/.test(codigo['pantalla-informacion.js'] || ''), 'y la pieza le pone a ese bloque el sello «No afirmado»');

  /* ── 4 · sin nota, sin rayas, de usted ─────────────────────── */
  titulo('4 · Sin nota, sin rayas largas, sin grados y de usted');
  /* Los textos fijos: los del núcleo y los de cada pieza. El aviso de XP
     es el de toda la misión (sale fuera de la actividad), y no entra. */
  const fijos = [];
  if (M) Object.keys(M.textos || {}).forEach(k => { if (k !== 'xp') fijos.push({ ruta: 'núcleo.' + k, txt: String(M.textos[k]) }); });
  Object.keys(K.piezas).forEach(t => cadenas(K.piezas[t].pieza.textos || {}, t).forEach(c => fijos.push(c)));
  const conNota = fijos.filter(c => /\d|%/.test(c.txt) || CALIFICA.test(c.txt)).map(c => c.ruta + ': «' + c.txt + '»');
  ok(fijos.length > 60 && TIPOS.every(t => K.piezas[t] && K.piezas[t].pieza.textos) && !conNota.length, 'los textos fijos del motor no llevan cifras, porcentajes ni palabras que califiquen', conNota.length ? conNota : fijos.length);
  /* El núcleo sí nombra el tope en sus mensajes de error; lo que él pinta
     lo miran, tocando, las partes de verifica-afianza-navegador. */
  const cuentaEnPantalla = Object.keys(codigo).filter(f => f !== 'nucleo.js').filter(f => /aciertos_max\s*\+\s*['"]|['"]\s*\+\s*(?:act\.)?aciertos_max|st\.resueltos\)\.length\s*\+\s*['"]/.test(codigo[f]));
  ok(!cuentaEnPantalla.length, 'y ninguna pieza escribe en la pantalla cuántos ítems salieron', cuentaEnPantalla);
  cada((x, m) => {
    const acts = x.acts, per = x.per;
    const vis = [].concat.apply([], acts.map(visibles)).concat(cadenas({ tandas: x.tandas, nombre: per.nombre, presentacion: per.presentacion, aviso: per.aviso }, 'meta'));
    /* El nombre de un nivel de desempeño no califica a quien estudia. Se
       deja pasar solo en la misión que lo declara y solo entre « y »:
       sin comillas vuelve a ser un elogio, y sale rojo. Si la misión
       deja de nombrarlo, la excepción sobra y también se dice. */
    const niveles = m.nombresDeNivel || [], sinNiveles = t => niveles.reduce((s, n) => s.split('«' + n + '»').join('«»'), t);
    const elogios = vis.filter(c => ELOGIO.test(sinNiveles(c.txt))).map(c => c.ruta).concat(niveles.filter(n => !vis.some(c => c.txt.indexOf('«' + n + '»') >= 0)).map(n => 'ya no se nombra «' + n + '»: su excepción sobra'));
    x.ok(vis.length > 200 && !elogios.length, 'los textos de las actividades no felicitan ni regañan: explican' + (niveles.length ? ' (' + niveles.map(n => '«' + n + '»').join(', ') + ' solo pasa entre comillas: es el nombre de un nivel de desempeño)' : ''), elogios.length ? elogios : vis.length);
    const conRaya = cadenas([acts, x.meta], '').concat(fijos).filter(c => RAYAS.test(c.txt)).map(c => c.ruta);
    const rayaEnDibujo = Object.keys(x.d.svg).filter(n => RAYAS.test(x.d.svg[n]));
    x.ok(!conRaya.length && !rayaEnDibujo.length, 'ni una raya larga ni una semirraya, en los datos, en el motor ni en los dibujos', conRaya.concat(rayaEnDibujo));
    const conGrado = vis.concat(fijos).filter(c => GRADO.test(c.txt)).map(c => c.ruta);
    x.ok(!conGrado.length, 'sin marcas de grado', conGrado);
    /* Las órdenes de tú se escriben igual que una tercera persona («vuelve a
       la lista»), y la norma está llena de ellas: solo se buscan en los
       textos del motor, que son instrucciones. */
    const deTu = vis.concat(fijos).filter(c => TUTEO.test(c.txt)).concat(fijos.filter(c => TUTEO_ORDEN.test(c.txt))).map(c => c.ruta + ': «' + c.txt.slice(0, 50) + '»');
    x.ok(!deTu.length, 'se habla de usted, en el motor y en los datos', deTu);
  });

  /* ── 5 · sopa y crucigrama ─────────────────────────────────── */
  titulo('5 · La sopa de letras y el crucigrama son coherentes');
  cada((x, m) => {
    /* Cuántas palabras hacen falta para dar por leído el crucigrama: seis,
       salvo en la misión que declara que el suyo trae menos. */
    const minCrucigrama = m.palabrasDelCrucigrama || 6;
    const sopa = x.de('sopa-letras'), S = sopa && sopa.items ? sopa.items : {}, cuad = S.cuadricula || [], pos = sopa && sopa.respuestas ? sopa.respuestas.posiciones || {} : {};
    x.ok(cuad.length === S.tamano && cuad.length > 0 && cuad.every(f => typeof f === 'string' && f.length === S.tamano && /^[A-Z]+$/.test(f)), 'la sopa es un cuadro de letras mayúsculas sin tildes, del tamaño que dice', S.tamano);
    const malSitio = [], repetidas = [];
    (S.palabras || []).forEach(p => {
      const w = p.palabra, d = pos[w];
      if (!d) { malSitio.push(w + ': sin posición'); return; }
      const df = Math.sign(d.fin[0] - d.inicio[0]), dc = Math.sign(d.fin[1] - d.inicio[1]);
      const largo = Math.max(Math.abs(d.fin[0] - d.inicio[0]), Math.abs(d.fin[1] - d.inicio[1])) + 1;
      let leida = '';
      for (let k = 0; k < largo; k++) leida += (cuad[d.inicio[0] + df * k] || '')[d.inicio[1] + dc * k] || '?';
      /* Solo hacia la derecha, hacia abajo o en diagonal abajo-derecha. */
      const derecha = df === 0 && dc === 1, abajo = df === 1 && dc === 0, diagonal = df === 1 && dc === 1 && d.fin[0] - d.inicio[0] === d.fin[1] - d.inicio[1];
      if (leida !== w || !(derecha || abajo || diagonal)) malSitio.push(w + ': se lee «' + leida + '»');
      const veces = vecesEnSopa(cuad, w);
      if (veces !== 1) repetidas.push(w + ': ' + veces + ' veces');
    });
    x.ok((S.palabras || []).length >= 6 && !malSitio.length, 'cada palabra de la sopa está donde dicen las respuestas, hacia la derecha, hacia abajo o en diagonal', malSitio);
    x.ok((S.palabras || []).length >= 6 && !repetidas.length, 'y cada palabra aparece una sola vez en toda la cuadrícula, se lea hacia donde se lea', repetidas);
    const cru = x.de('crucigrama'), C = cru && cru.items ? cru.items : {}, cc = C.cuadricula || [];
    x.ok(cc.length === C.filas && cc.length > 0 && cc.every(f => typeof f === 'string' && f.length === C.columnas && /^[A-Z.]+$/.test(f)), 'el crucigrama es un cuadro de letras sin tildes y casillas vacías, del tamaño que dice');
    const declaradas = (C.palabras || []).map(p => p.direccion + '|' + p.fila + '|' + p.columna + '|' + p.palabra);
    const halladas = corridas(cc);
    const sobran = halladas.filter(y => declaradas.indexOf(y) < 0), faltan = declaradas.filter(y => halladas.indexOf(y) < 0);
    x.ok(declaradas.length >= minCrucigrama && !faltan.length, 'cada palabra del crucigrama está en su sitio, con las letras de la cuadrícula', faltan.length ? faltan : declaradas.length + ' palabras');
    x.ok(halladas.length >= minCrucigrama && !sobran.length, 'y toda corrida de dos letras o más es una palabra de la lista: no quedan letras pegadas que no dicen nada', sobran);
    const nums = (C.palabras || []).map(p => p.numero), sinPista = (S.palabras || []).concat(C.palabras || []).filter(p => typeof p.pista !== 'string' || p.pista.length < 8 || new RegExp(p.palabra, 'i').test(p.pista)).map(p => p.palabra);
    x.ok(new Set(nums).size === nums.length && nums.length > 0 && !sinPista.length, 'cada palabra lleva su número y su pista, y la pista no dice la palabra', sinPista);
  });

  /* ── 6 · el puzzle de agujero ──────────────────────────────── */
  titulo('6 · El puzzle de agujero siempre tiene solución');
  cada(x => {
    const ag = x.de('puzzle-agujero'), pz = x.K.piezas['puzzle-agujero'] ? x.K.piezas['puzzle-agujero'].pieza : {};
    const I = ag && ag.items ? ag.items : {};
    const hueco = Array.isArray(I.hueco) ? I.hueco[0] * I.columnas + I.hueco[1] : -1;
    const oculta = (I.piezas || []).filter(p => p.oculta), dondeOculta = oculta.length === 1 && ag.respuestas.posiciones[oculta[0].id];
    x.ok(I.filas === 2 && I.columnas === 3 && dondeOculta && dondeOculta[0] === I.hueco[0] && dondeOculta[1] === I.hueco[1], 'es de 2 por 3 y el hueco es el sitio de la pieza que se retira');
    let sinSolucion = [], armados = 0, distintos = new Set(), mezclas = 0;
    if (typeof pz.mezclar === 'function' && typeof pz.vecinas === 'function' && hueco >= 0) {
      const A = alcanzables(I.filas, I.columnas, hueco, pz.vecinas);
      for (let s = 1; s <= 400; s++) {
        let e;
        try { e = pz.mezclar(I.filas, I.columnas, hueco, azarFijo(s * 7919)); } catch (err) { sinSolucion.push('semilla ' + s + ': ' + err.message); continue; }
        const k = Array.from(e).join(',');
        mezclas++; distintos.add(k);
        if (!A.vistos.has(k)) sinSolucion.push(k);
        if (k === A.meta) armados++;
      }
    }
    x.ok(mezclas === 400 && !sinSolucion.length, 'en 400 mezclas, todas se pueden armar deslizando', sinSolucion.slice(0, 3));
    x.ok(mezclas === 400 && !armados && distintos.size > 40, 'ninguna sale ya armada y no sale siempre la misma', { armados, distintas: distintos.size });
  });
  ok(/mezclar\(P\.filas, P\.columnas, hueco, ctx\.azar\)/.test(codigo['puzzle-agujero.js'] || '') && !/barajar|desordenar/.test(codigo['puzzle-agujero.js'] || ''), 'la pieza usa esa mezcla de movimientos legales y nunca un reparto al azar');
  ok(/verModelo: '[^']*Ver el modelo'/.test(codigo['puzzle-agujero.js'] || ''), 'y trae su botón «Ver el modelo»');

  /* ── 7 · los puntos y el guardado ──────────────────────────── */
  titulo('7 · Los puntos se pagan una vez y el avance se guarda en una sola llave');
  const iAnota = nucleo.indexOf('w.add(act.xp_clave)'), iPaga = nucleo.indexOf("llamar('pts'");
  ok(iAnota > 0 && iPaga > iAnota && /!\(w && w\.has\(act\.xp_clave\)\)/.test(nucleo), 'la llave se anota antes de llamar a pts(), y con la llave ya anotada no se vuelve a pagar');
  const guardan = (todoElMotor.match(/localStorage\.setItem\(/g) || []).length;
  ok(guardan === 1 && /localStorage\.setItem\(llave, JSON\.stringify\(o\)\)/.test(nucleo) && /o\[tipo\] = \{ ok: Math\.min\(total, Math\.max\(antes, ok\)\), total: total, hecha: true \};/.test(nucleo),
    'el motor guarda en una sola llave, la que le da la misión, y de cada actividad solo {ok, total, hecha} con el mejor intento', guardan);
  const todasLasLlaves = [].concat.apply([], MISIONES.map(m => X[m.id].acts.map(y => y.xp_clave)));
  cada((x, m) => {
    const acts = x.acts, claves = acts.map(y => y.xp_clave);
    const yaUsadas = claves.filter(c => /^(route|neuron|neuro|enfer|crit|form|lab|diag)_/.test(c) || x.d.contenido.indexOf(c) >= 0 || x.propio.indexOf(c) >= 0 || Object.keys(a.compartidos).some(f => a.compartidos[f].indexOf(c) >= 0)
      || todasLasLlaves.filter(y => y === c).length > 1);
    x.ok(claves.length === 16 && new Set(claves).size === 16 && claves.every(c => new RegExp('^afianza_' + m.id.toLowerCase() + '_[a-z_]+$').test(c)) && !yaUsadas.length, 'las 16 llaves de XP son únicas, propias de la sección, y ninguna es de las que ya usa ' + m.id, yaUsadas);
    x.ok(new RegExp("DD_LLAVE_AFIANZA\\s*=\\s*'" + m.llave + "'").test(x.propio) && /llave:\s*DD_LLAVE_AFIANZA/.test(x.propio), 'guarda en ' + m.llave);
    /* El resumen por tema, con un avance de mentira: es lo que suma el panel. */
    let resumen = null, bienSumado = false;
    if (x.M && acts.length === 16) {
      const g = {};
      acts.forEach((y, i) => { if (i % 2 === 0) g[y.tipo] = { ok: Math.max(0, y.aciertos_max - (i % 4 === 0 ? 1 : 0)), total: y.aciertos_max, hecha: true }; });
      x.K.guardado[m.llave] = JSON.stringify(g);
      try { resumen = x.M.resumenPorTema(acts, m.llave); } catch (e) { resumen = null; }
      bienSumado = !!resumen && m.temas.every(t => {
        const suyas = acts.filter(y => y.tema === t), hechas = suyas.filter(y => g[y.tipo]), r = resumen[t];
        return r && r.actividades === suyas.length && r.hechas === hechas.length && r.pendientes.length === suyas.length - hechas.length
          && r.ok === hechas.filter(y => y.cuenta).reduce((s, y) => s + g[y.tipo].ok, 0) && r.total === hechas.filter(y => y.cuenta).reduce((s, y) => s + y.aciertos_max, 0)
          && r.flojas.length === hechas.filter(y => y.cuenta && g[y.tipo].ok < y.aciertos_max).length;
      });
    }
    x.ok(bienSumado, 'el resumen por tema suma lo acertado a la primera de las actividades hechas, y dice cuáles faltan y cuáles conviene repetir', resumen);
    x.ok(/MetasAfianza\.resumenPorTema\(/.test(x.propio) && /Tema para repasar primero/.test(x.propio) && /ddAfianzaPorTema\(\)/.test(x.propio), 'y el panel de «qué falta para el 100 %» de ' + m.id + ' lo usa para decir qué tema repasar');
    const pestanas = x.pestanas = (x.pagina.match(/<button class="nav-t[^>]*data-s="[^"]+"/g) || []).map(s => /data-s="([^"]+)"/.exec(s)[1]);
    const total = /const TOTAL_SECTIONS=(\d+);/.exec(x.d.contenido);
    x.ok(total && +total[1] === pestanas.filter(s => s !== 's-recursos').length && pestanas.indexOf('s-afianza') >= 0, 'el total de secciones de ' + m.id + ' cuenta la nueva: son todas las pestañas menos Recursos', total && total[1]);
  });

  /* ── 8 · la tolerancia a faltas ────────────────────────────── */
  titulo('8 · La tolerancia a faltas de la respuesta escrita y de los huecos');
  const Tol = K.Tol || {};
  const prueba = (f, casos) => { try { return casos.filter(c => f(c) !== c[c.length - 1]).map(c => JSON.stringify(c)); } catch (e) { return ['reventó: ' + e.message]; } };
  const mNorm = prueba(c => Tol.norm(c[0]), [['  Ponderación  DE Méritos. ', 'ponderacion de meritos'], ['¿Veinte días?', 'veinte dias'], ['Güiro', 'guiro']]);
  ok(typeof Tol.norm === 'function' && !mNorm.length, 'se normaliza: minúsculas, sin tildes ni diéresis, sin signos y con los espacios recogidos', mNorm);
  const mDist = prueba(c => Tol.dist(c[0], c[1]), [['ponderacion', 'ponderasion', 1], ['departamental', 'departamenal', 1], ['lsita', 'lista', 1], ['tres', 'tres', 0], ['junta', 'jnuat', 2]])
    .concat(prueba(c => Tol.maxD(c[0]), [['20', 0], ['8', 0], ['tres', 1], ['dos', 0], ['lectivo', 1], ['escritos', 2], ['ponderacion', 2]]));
  ok(typeof Tol.dist === 'function' && !mDist.length, 'la distancia cuenta 1 por letra cambiada, quitada o cruzada con su vecina, y se perdona 0, 1 o 2 según el largo de la palabra', mDist);
  cada((x, m) => {
    /* Los casos de cada misión, contra sus propias preguntas y huecos. */
    const escrita = x.de('respuesta-escrita'), preguntas = escrita && Array.isArray(escrita.items) ? escrita.items : [];
    const huecos = (x.de('rellenar-huecos') || { respuestas: {} }).respuestas.huecos || {};
    const mVale = prueba(c => Tol.vale(c[0], c[1]), m.tolerancia.vale.map(c => [c[0], preguntas[c[1]] || {}, c[2]]));
    x.ok(typeof Tol.vale === 'function' && preguntas.length === 4 && m.tolerancia.vale.length >= 12 && !mVale.length, 'las pruebas del encargo: ' + m.tolerancia.dice, mVale);
    const mHueco = prueba(c => Tol.valeHueco(c[0], c[1]), m.tolerancia.hueco.map(c => [c[0], huecos[c[1]], c[2]]));
    x.ok(typeof Tol.valeHueco === 'function' && m.tolerancia.hueco.length >= 8 && !mHueco.length, 'un hueco perdona una falta en la palabra, pero no otra palabra ni otro número', mHueco);
    x.ok(preguntas.filter(p => p.abierta).length === 1 && /autoevalua|Dije lo mismo/.test(codigo['respuesta-escrita.js'] || '') && /Tol\.vale\(/.test(codigo['respuesta-escrita.js'] || '') && /Tol\.valeHueco\(/.test(codigo['rellenar-huecos.js'] || ''),
      'las dos piezas que se escriben usan esa tolerancia, y la pregunta abierta la valora quien la responde, contra el modelo');
  });

  /* ── 9 · se toca y se lee ──────────────────────────────────── */
  titulo('9 · Se resuelve tocando, sin CSS de fuera, con foco, oscuro y movimiento reducido');
  const arrastre = Object.keys(codigo).filter(f => /draggable|dragstart|dragover|ondrop|'drop'|pointermove|touchmove|mousemove/.test(codigo[f]));
  ok(!arrastre.length, 'en el motor no hay arrastre: todo responde al toque (y al teclado)', arrastre);
  const sinToque = TIPOS.filter(t => !/addEventListener\('click'/.test(codigo[t + '.js'] || ''));
  ok(!sinToque.length, 'cada pieza atiende el toque en sus botones', sinToque);
  ok(!/Math\.random/.test(todoElMotor) && /crypto\.getRandomValues/.test(nucleo), 'el azar sale de crypto, no de Math.random');
  ok(/'aria-live': 'polite'/.test(nucleo) && /role: 'status'/.test(nucleo), 'el porqué va en una región viva: quien oye la pantalla lo escucha');
  ok(!/@import|url\(\s*['"]?(https?:)?\/\//.test(hoja) && !/https?:\/\//.test(hoja), 'css/afianza.css no trae nada de fuera');
  ok(/:focus-visible\s*\{[^}]*outline:\s*3px solid/.test(hoja), 'el foco se ve');
  ok(/\[data-theme="dark"\]/.test(hoja) && /@media \(prefers-color-scheme: dark\)/.test(hoja), 'tiene modo oscuro, con el interruptor de la misión y con el del aparato');
  ok(/@media \(prefers-reduced-motion: reduce\)/.test(hoja), 'respeta «movimiento reducido»');
  ok(/min-height:\s*44px/.test(hoja) && /@media print\s*\{\s*\.af-raiz\s*\{\s*display:\s*none/.test(hoja), 'los botones nacen con 44 px de alto y la sección no sale en la hoja impresa');
  const sinRaiz = hoja.replace(/@media[^{]*\{/g, '').split('}').map(r => r.split('{')[0].trim()).filter(Boolean).filter(sel => /^[.#a-z\[]/i.test(sel) && sel.split(',').some(s => !/\.af-|^\s*(from|to|\d+%)\s*$/.test(s)));
  ok(!sinRaiz.length, 'y sus reglas solo tocan lo de la sección: ninguna se escapa al resto de la misión', sinRaiz.slice(0, 4));
  cada((x, m) => {
    const svg = x.d.svg, malDibujo = [], D = m.dibujos;
    Object.keys(svg).forEach(n => {
      const s = svg[n];
      if (/<script|href="https?:|url\(\s*['"]?https?:|<image/.test(s)) malDibujo.push(n + ': trae algo de fuera');
      (s.match(/font-size="[\d.]+"/g) || []).forEach(p => { if (parseFloat(p.slice(11)) < 11) malDibujo.push(n + ': letra de ' + p.slice(11, -1) + ' px'); });
      /* La letra del aparato, sin bajar ninguna: Arial, y que lo diga
         cada texto. Y ligero: un dibujo de 15 KB ya no lo es. */
      const letras = (s.match(/<text\b[^>]*>/g) || []);
      if (letras.some(t => !/font-family="Arial\b/.test(t)) && !/<svg [^>]*font-family="Arial\b/.test(s)) malDibujo.push(n + ': un texto no va en Arial');
      if (Buffer.byteLength(s) >= 15 * 1024) malDibujo.push(n + ': pesa 15 KB o más');
      if (/puzzle/.test(n)) {
        if (!/viewBox="0 0 360 240"/.test(s)) malDibujo.push(n + ': no mide 360 por 240');
        const celdas = (s.match(/<rect [^>]*width="114" height="114" rx="14"[^>]*stroke-width="3"/g) || []).length;
        if (celdas !== 6) malDibujo.push(n + ': ' + celdas + ' celdas de 114 por 114');
      }
      /* Donde se pidió: cada dibujo dice qué es a quien no lo ve. */
      if (D.etiquetados && !/^<svg [^>]*role="img"[^>]*aria-label="[^"]{6,}"/.test(s)) malDibujo.push(n + ': sin role="img" o sin aria-label');
    });
    D.grandes.forEach(n => { if (!/viewBox="0 0 360 300"/.test(svg[n] || '')) malDibujo.push(n + ': falta o no mide 360 por 300'); });
    D.chicos.forEach(n => { const s = svg[n] || ''; if (!/viewBox="0 0 96 96"/.test(s) || /<text/.test(s) || Buffer.byteLength(s) >= 1024) malDibujo.push(n + ': falta, no mide 96 por 96, lleva texto o pesa 1 KB o más'); });
    if (!svg[D.retrato]) malDibujo.push(D.retrato + ': falta el retrato');
    /* El personaje es el mismo en las misiones que lo comparten: su
       retrato no se redibuja, se copia. */
    if (D.retratoDe && svg[D.retrato] !== X[D.retratoDe[0]].d.svg[D.retratoDe[1]]) malDibujo.push(D.retrato + ': no es copia exacta de ' + D.retratoDe[1]);
    x.ok(Object.keys(svg).filter(n => /puzzle/.test(n)).length === 3 && !malDibujo.length, 'los dibujos de ' + m.id + ' son propios: tres puzzles de 360 por 240 con seis celdas, ' + D.dice + ', todos ligeros y con su letra en Arial de 11 px o más', malDibujo);
  });

  /* ── 10 · los tres campos de dibujo ────────────────────────── */
  titulo('10 · Los dibujos de la memoria, de la asociación y de la escena son opcionales y se validan');
  /* De molde, las actividades de la primera misión, que no trae ninguno
     de los tres campos: así se prueba el motor y no los datos de nadie. */
  const molde = t => JSON.parse(JSON.stringify(X[MISIONES[0].id].de(t) || {}));
  const cuadra = act => { try { M.validar(act); return true; } catch (e) { return false; } };
  const con = (t, pone) => { const act = molde(t); try { pone(act.items || {}); } catch (e) { return false; } return cuadra(act); };
  const sinCampos = ['memoria', 'asociacion-simple', 'identificacion'].filter(t => { const it = molde(t).items || {}; return !cuadra(molde(t)) || it.imagenes_izquierda !== undefined || it.escena !== undefined || (it.pares || []).some(p => p.ia !== undefined || p.ib !== undefined); });
  ok(M && !sinCampos.length, 'sin los tres campos todo sigue como antes: los datos de ' + MISIONES[0].id + ' no traen ninguno y cuadran', sinCampos);
  const ESCENA = { imagen: 'img/x.svg', ancho: 360, alto: 300, alt: 'Un dibujo.' };
  const buenos = [
    con('memoria', it => { it.pares.forEach(p => { p.ia = 'img/x.svg'; }); it.pares[0].ib = 'img/y.svg'; }),
    con('asociacion-simple', it => { it.imagenes_izquierda = it.izquierda.map((_, i) => i ? 'img/x.svg' : null); }),
    con('identificacion', it => { it.escena = Object.assign({}, ESCENA); })];
  ok(M && buenos.every(Boolean), 'con los tres campos bien puestos (dibujos .svg, uno por elemento, la escena con sus medidas y su texto) los datos cuadran', buenos);
  const cuelaMemoria = [['ia .png', it => { it.pares[0].ia = 'img/x.png'; }], ['ib .jpg', it => { it.pares[1].ib = 'img/x.jpg'; }], ['ia que no es texto', it => { it.pares[0].ia = 7; }], ['.svg a medias', it => { it.pares[0].ia = 'img/x.svg.png'; }]].filter(c => con('memoria', c[1])).map(c => c[0]);
  ok(M && !cuelaMemoria.length, 'la memoria no acepta un dibujo que no sea .svg: lanza un error y no se pinta', cuelaMemoria);
  const cuelaAsociacion = [['uno de menos', it => { it.imagenes_izquierda = it.izquierda.slice(1).map(() => 'img/x.svg'); }], ['uno de más', it => { it.imagenes_izquierda = it.izquierda.concat(['']).map(() => 'img/x.svg'); }],
    ['un .png', it => { it.imagenes_izquierda = it.izquierda.map((_, i) => i ? 'img/x.svg' : 'img/x.png'); }], ['no es una lista', it => { it.imagenes_izquierda = 'img/x.svg'; }]].filter(c => con('asociacion-simple', c[1])).map(c => c[0]);
  ok(M && !cuelaAsociacion.length, 'la asociación no acepta dibujos que no sean uno por elemento de la primera columna, ni uno que no sea .svg', cuelaAsociacion);
  const cuelaEscena = [['un .png', it => { it.escena = Object.assign({}, ESCENA, { imagen: 'img/x.png' }); }], ['sin texto', it => { it.escena = Object.assign({}, ESCENA, { alt: ' ' }); }], ['sin ancho', it => { it.escena = Object.assign({}, ESCENA, { ancho: 0 }); }],
    ['sin alto', it => { it.escena = { imagen: 'img/x.svg', ancho: 360, alt: 'Un dibujo.' }; }], ['solo la ruta', it => { it.escena = 'img/x.svg'; }]].filter(c => con('identificacion', c[1])).map(c => c[0]);
  ok(M && !cuelaEscena.length, 'la identificación no acepta una escena sin .svg, sin medidas o sin el texto que la describe', cuelaEscena);
  const cMem = codigo['memoria.js'] || '', cAso = codigo['asociacion-simple.js'] || '', cIde = codigo['identificacion.js'] || '';
  ok(/'af-carta-dibujo', src: ctx\.ruta\(c\.dibujo\), alt: ''/.test(cMem) && /if \(si\) c\.b\.insertBefore\(c\.im, t\); else if \(c\.im\.parentNode\) c\.im\.parentNode\.removeChild\(c\.im\)/.test(cMem)
    && /'af-ficha-dibujo', src: ctx\.ruta\(dibujo\), alt: ''/.test(cAso) && /alt: it\.escena\.alt/.test(cIde),
    'el dibujo de una tarjeta solo va con ella boca arriba; el de la tarjeta y el del botón son de adorno (alt vacío) y la escena lleva su texto');
  ok(/c\.im\.onerror = /.test(cMem) && /im\.onerror = [^\n]*trazar\(\)/.test(cAso) && /dibujo\.onerror = [^\n]*T\.sinEscena/.test(cIde), 'si un dibujo no carga queda el texto: la tarjeta y el botón siguen igual, y la escena lo dice');
  ok(/\.af-raiz \.af-carta-dibujo\s*\{[^}]*width:\s*48px/.test(hoja) && /\.af-raiz \.af-ficha-dibujo\s*\{[^}]*width:\s*44px/.test(hoja) && /\.af-raiz \.af-escena img\s*\{[^}]*width:\s*100%/.test(hoja)
    && /\[data-theme="dark"\] \.af-raiz \.af-carta-dibujo/.test(hoja) && /\[data-theme="dark"\] \.af-raiz \.af-escena img/.test(hoja), 'la hoja les da su tamaño (48 px en la tarjeta, 44 px en el botón, la escena al ancho de la caja) y su modo oscuro');
  cada((x, m) => {
    if (!m.dibujos.campos) return;
    const mem = x.de('memoria'), aso = x.de('asociacion-simple'), ide = x.de('identificacion'), exp = x.de('exploracion'), svg = x.d.svg;
    const pares = mem && mem.items ? mem.items.pares || [] : [], izq = aso && aso.items ? aso.items : {}, I = ide && ide.items ? ide.items : {}, E = exp && exp.items ? exp.items : {};
    x.ok(pares.length > 0 && pares.every(p => typeof p.ia === 'string') && Array.isArray(izq.imagenes_izquierda) && izq.imagenes_izquierda.length === (izq.izquierda || []).length && izq.imagenes_izquierda.every(r => typeof r === 'string') && I.escena && typeof I.escena.imagen === 'string',
      'usa los tres: cada pareja de la memoria con su dibujo, uno por elemento en la asociación y la escena en la identificación');
    /* La letra del dibujo es la de la tarjeta: si no, el dibujo engaña. */
    const escena = svg[String((I.escena || {}).imagen || '').replace(/^img\//, '')] || '', letras = (escena.match(/>([A-Z])<\/text>/g) || []).map(s => s.charAt(1));
    x.ok((I.tarjetas || []).length > 0 && letras.slice().sort().join() === (I.tarjetas || []).map(t => t.id).sort().join() && (I.escena || {}).ancho === 360 && (I.escena || {}).alto === 300, 'cada letra del dibujo de la escena es la de una tarjeta, y están todas', letras);
    /* Y cada punto de la exploración cae sobre su nota, con su nombre.
       Un nombre que no cabe en una nota de 100 px va partido en renglones
       seguidos («Proyecto de» y debajo «mejoras»): unidos con un espacio
       son el nombre. Con un solo renglón es lo de siempre. */
    const mural = svg[String(E.imagen || '').replace(/^img\//, '')] || '';
    const conNombre = (nota, nombre) => { const r = (nota.match(/>[^<>]+<\/text>/g) || []).map(t => t.slice(1, -7)); return r.some((_, i) => r.slice(i).some((__, j) => r.slice(i, i + j + 1).join(' ') === nombre)); };
    /* La nota mide 100 por 94 salvo que la misión diga otra medida. */
    const [anchoNota, altoNota] = m.dibujos.nota || [100, 94];
    const sinNota = (E.puntos || []).filter(p => { const nota = new RegExp('<rect x="' + (p.x - anchoNota / 2) + '" y="' + (p.y - altoNota / 2) + '" width="' + anchoNota + '" height="' + altoNota + '"[^\\n]*').exec(mural); return !nota || !conNombre(nota[0], p.etiqueta); }).map(p => p.id);
    x.ok((E.puntos || []).length > 0 && !sinNota.length, 'cada punto de la exploración cae en el centro de su nota, que lleva su nombre', sinNota);
  });

  /* ── 11 · en cada misión que la estrena, al final, y solo ahí ─ */
  titulo('11 · La sección está al final de ' + enLista(MISIONES.map(m => m.id), 'y de') + ', y en ninguna otra misión');
  cada((x, m) => {
    const pagina = x.pagina, propio = x.propio, pestanas = x.pestanas;
    const guiones = (pagina.match(/<script src="[^"]+"/g) || []).map(s => s.slice(13, -1));
    const enOrden = ['../../js/motor-mision.js', 'js/contenido.js', '../../js/afianza/tolerancia.js', '../../js/afianza/nucleo.js'].concat(TIPOS.map(t => '../../js/afianza/' + t + '.js'), ['js/afianza-datos.js', 'js/' + m.propio]);
    const lugares = enOrden.map(g => guiones.findIndex(s => s.split('?')[0] === g));
    const piezasTrasNucleo = TIPOS.every(t => { const i = guiones.findIndex(s => s.split('?')[0] === '../../js/afianza/' + t + '.js'); return i > lugares[3] && i < lugares[lugares.length - 2]; });
    x.ok(lugares.every(i => i >= 0) && lugares[0] < lugares[1] && lugares[1] < lugares[2] && lugares[2] < lugares[3] && piezasTrasNucleo && lugares[lugares.length - 2] < lugares[lugares.length - 1],
      'carga la tolerancia, el núcleo, las 16 piezas, sus datos y su guion propio, en ese orden', enOrden.filter((g, i) => lugares[i] < 0));
    const sinSello = guiones.filter(s => /afianza/.test(s) && !/\?v=\d+$/.test(s));
    x.ok(/<link rel="stylesheet" href="\.\.\/\.\.\/css\/afianza\.css\?v=\d+">/.test(pagina) && !sinSello.length, 'y su hoja de estilos, todo con su sello de versión', sinSello);
    const iEval = pagina.indexOf('id="s-evaluacion"'), iAf = pagina.indexOf('id="s-afianza"'), iRec = pagina.indexOf('id="s-recursos"');
    const seccion = iAf > 0 && iRec > iAf ? pagina.slice(iAf, iRec) : '';
    x.ok(iEval > 0 && iAf > iEval && iRec > iAf && pestanas.indexOf('s-afianza') === pestanas.indexOf('s-evaluacion') + 1 && new RegExp('id="' + m.caja + '"').test(seccion) && /Afianza lo aprendido/.test(seccion),
      'la sección «Afianza lo aprendido» va después de Evaluación, con su pestaña, y es la última de estudio');
    const evaluacion = iEval > 0 && iAf > iEval ? pagina.slice(iEval, iAf) : '';
    x.ok(/onclick="go\('s-afianza'\)"/.test(evaluacion.slice(evaluacion.lastIndexOf('next-sec-btn'))) && /onclick="openDiploma\(\)"/.test(seccion), 'la flecha del final de Evaluación lleva a ella, y la suya abre la constancia');
    x.ok(/MetasAfianza\.montarSeccion\(/.test(propio) && new RegExp('window\\.' + m.datos + '\\b').test(propio) && new RegExp("getElementById\\('" + m.caja + "'\\)").test(propio) && /seccion:\s*'s-afianza'/.test(propio) && /Esta sección no cargó/.test(propio),
      'el guion de ' + m.id + ' la monta con sus datos, y si algo no carga lo dice en vez de dejar un hueco');
  });
  const CON_AFIANZA = MISIONES.map(m => m.carpeta);
  const cargan = Object.keys(a.misiones).filter(c => /js\/afianza\/|css\/afianza\.css|afianza-datos/.test(a.misiones[c])).sort();
  ok(Object.keys(a.misiones).length > 60 && cargan.join() === CON_AFIANZA.slice().sort().join(), 'ninguna otra misión carga la sección: son ' + enLista(MISIONES.map(m => m.id), 'y') + ', todas las del Concurso de Directiva', cargan);
  const metido = Object.keys(a.compartidos).filter(f => /afianza/i.test(a.compartidos[f]));
  ok(Object.keys(a.compartidos).length === COMPARTIDOS.length && !metido.length, 'el motor compartido (motor-mision y motor-interactivo) no sabe de la sección', metido);
  /* Y en la rama: un cambio que toca la sección no toca además el motor
     compartido ni otra misión, sea o no del concurso: cuenta cualquier
     carpeta de misiones/ y cualquier ficha que no sea de una misión con
     la sección. Solo se puede mirar con git y con la rama main a mano;
     si no, se dice. */
  const T = a.tocados, deLaSeccion = f => /^js\/afianza\/|^css\/afianza\.css$|\/afianza-datos\.js$/.test(f);
  const ajenos = T.lista.filter(f => COMPARTIDOS.indexOf(f) >= 0 || (/^misiones\/[^/]+\//.test(f) && CON_AFIANZA.indexOf(f.split('/')[1]) < 0)
    || (/^fichas\/ficha-[^/]+\.html$/.test(f) && !CON_AFIANZA.some(c => f === 'fichas/ficha-' + c + '.html')));
  ok(!(T.lista.some(deLaSeccion) && ajenos.length), 'el cambio que trae la sección no toca el motor compartido ni otra misión' + (T.pudo ? '' : ' (sin la rama main a mano no se pudo comparar)'), ajenos);

  return filas;
}

/* ── lo que hay de verdad en el repositorio ──────────────────── */
function tocadosEnGit() {
  const git = (...args) => execFileSync('git', args, { cwd: RAIZ, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  try {
    const base = git('merge-base', 'origin/main', 'HEAD');
    const lista = git('diff', '--name-only', base).split('\n').concat(git('ls-files', '--others', '--exclude-standard').split('\n')).filter(Boolean);
    return { pudo: true, lista };
  } catch (e) { return { pudo: false, lista: [] }; }
}
function deVerdad() {
  const motor = {}, misiones = {}, compartidos = {}, de = {};
  fs.readdirSync(path.join(RAIZ, MOTOR)).filter(f => /\.js$/.test(f)).forEach(f => { motor[f] = lee(MOTOR + '/' + f); });
  /* De cada misión, sus páginas: es ahí donde se carga (o no) la sección. */
  fs.readdirSync(path.join(RAIZ, 'misiones')).forEach(m => {
    const dir = path.join(RAIZ, 'misiones', m);
    if (!fs.statSync(dir).isDirectory()) return;
    misiones[m] = fs.readdirSync(dir).filter(f => /\.html$/.test(f)).map(f => lee('misiones/' + m + '/' + f)).join('\n') + (fs.existsSync(path.join(dir, 'js', 'afianza-datos.js')) ? '\nafianza-datos' : '');
  });
  COMPARTIDOS.forEach(f => { compartidos[f] = lee(f); });
  /* Y lo propio de cada misión de la tabla: sus dibujos, sus datos, su
     página, su contenido y su guion. `variable` es el nombre con que sus
     datos se cuelgan de window: lo usa el ensayo para romperlos. */
  MISIONES.forEach(m => {
    const carpeta = 'misiones/' + m.carpeta, svg = {}, img = path.join(RAIZ, carpeta, 'img');
    if (fs.existsSync(img)) fs.readdirSync(img).filter(f => /\.svg$/.test(f)).forEach(f => { svg[f] = lee(carpeta + '/img/' + f); });
    de[m.id] = { variable: m.datos, svg, datos: lee(carpeta + '/js/afianza-datos.js'), pagina: lee(carpeta + '/' + m.pagina), contenido: lee(carpeta + '/js/contenido.js'), propio: lee(carpeta + '/js/' + m.propio) };
  });
  return { motor, misiones, compartidos, hoja: lee(HOJA), de, tocados: tocadosEnGit() };
}
const copia = a => JSON.parse(JSON.stringify(a));

/* ══════════════════════════════════════════════════════════════
   El ensayo: cada regla, rota a propósito.
   ══════════════════════════════════════════════════════════════ */
function cambia(txt, de, a) {
  if (typeof de === 'string' ? !txt.includes(de) : !de.test(txt)) throw new Error('el ensayo no encontró qué romper: ' + de);
  return txt.replace(de, a);
}
/* Rompe los datos ya cargados de una misión: se añade al final de su
   archivo de datos un trozo que los cambia, como si se hubieran escrito
   mal. `d` es lo propio de esa misión (a.de.D01, a.de.D08…). */
const enDatos = (d, js) => { d.datos += '\n;(function(A, M){ var de = function(t){ return A.filter(function(x){ return x.tipo === t; })[0]; };\n' + js + '\n})(window.' + d.variable + ', window.' + d.variable + '_META);'; };
const RAYA = String.fromCharCode(8212);
/* Las dos filas que más ensayos de D04 tienen que poner rojas. */
const R_D04 = /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D04/;
const R_IMPRESO_D04 = /D04 · y cuando un porqué cita un solo inciso o un solo numeral/;
/* Y las dos de D13. */
const R_D13 = /nombran un apartado que cubre una línea de la lista de Recursos de D13/;
const R_IMPRESO_D13 = /D13 · y cuando un porqué cita un solo apartado/;
/* Y las tres del PEC. */
const R_PEC = /nombran una parte de la guía que existe y que nombra una línea de la lista de Recursos de PEC/;
const R_LLEVA_PEC = /PEC · cada porqué lleva «Guía del PEC \(2008\), »/;
const R_IMPRESO_PEC = /PEC · y lo que un porqué copia entre comillas/;

/* Cada ensayo: qué se rompe, la fila que debe ponerse roja y cómo se
   rompe. `a` es todo (el motor, la hoja, las páginas, lo tocado en la
   rama) y `d`, lo propio de la misión del ensayo: D01 si no se dice
   otra en el cuarto lugar. */
const ENSAYOS = [
  ['se borra el archivo de una pieza', /un archivo por cada uno de los 16 tipos/, (a, d) => { delete a.motor['memoria.js']; }],
  ['una pieza se registra con el nombre de otra', /cada tipo tiene su pieza registrada/, (a, d) => { a.motor['memoria.js'] = cambia(a.motor['memoria.js'], "MetasAfianza.registrar('memoria'", "MetasAfianza.registrar('identificacion'"); }],
  ['una pieza tiene un error de sintaxis', /carga sin errores/, (a, d) => { a.motor['crucigrama.js'] += '\n}'; }],
  ['el núcleo aprende una ley', /no sabe nada de ninguna misión ni de leyes/, (a, d) => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], "si: 'Así es.'", "si: 'Así es, dice el Reglamento.'"); }],
  ['una pieza deja de comprobar sus datos', /lanza un error y no pinta nada/, (a, d) => { a.motor['memoria.js'] = cambia(a.motor['memoria.js'], /validar: function \(act, exigir\) \{/, 'validar: function (act, exigir) { return 6;'); }],
  ['falta la actividad de un tipo', /una actividad de cada uno de los 16 tipos/, (a, d) => { enDatos(d, "A.splice(A.indexOf(de('memoria')), 1);"); }],
  ['una actividad declara más aciertos de los que tiene', /cuadran con lo que pide su pieza/, (a, d) => { enDatos(d, "de('memoria').aciertos_max = 7;"); }],
  ['una tanda se queda con siete', /dos tandas de ocho/, (a, d) => { enDatos(d, 'M.tandas[1].tipos.pop();'); }],
  ['un ítem pierde su porqué', /cada ítem trae su porqué/, (a, d) => { enDatos(d, "delete de('sopa-letras').porque.DESIERTO;"); }],
  ['una actividad se queda sin tema', /uno de los cuatro temas/, (a, d) => { enDatos(d, "de('memoria').tema = 'repaso';"); }],
  ['la exploración empieza a contar', /las dos que solo se miran/, (a, d) => { enDatos(d, "de('exploracion').cuenta = true; de('exploracion').aciertos_max = 6;"); }],
  ['se calla que el personaje es inventado', /se dice que son inventados/, (a, d) => { enDatos(d, "M.personaje.aviso = 'La directora Marta.';"); }],
  ['falta el dibujo de un puzzle', /los dibujos que piden los datos/, (a, d) => { delete d.svg['d01-puzzle-juntas.svg']; }],
  ['un porqué afirma sin decir la norma', /cada porqué dice su norma/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Porque así se hace siempre en los concursos.';"); }],
  ['un porqué cita un artículo a medias', /lo cita entero/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Lo dice el Reglamento en su art. 73, claramente.';"); }],
  ['se cita un artículo que D01 no usa', /dice que usa D01/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo manda la norma. (Reglamento, art. 140)';"); }],
  ['la etiqueta de una pieza nombra un artículo que D01 no usa', /dice que usa D01/, (a, d) => { enDatos(d, "de('puzzle-agujero').items.piezas[3].etiqueta = '75 % art. 178';"); }],
  ['el temario de 2027 se afirma en otra actividad', /solo sale en la pantalla de información/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Con esto ya domina el temario del concurso.';"); }],
  ['el bloque pendiente pasa por dato firme', /solo sale en la pantalla de información/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[2].pendiente = false;"); }],
  ['la pieza deja de sellar lo no afirmado', /el sello «No afirmado»/, (a, d) => { a.motor['pantalla-informacion.js'] = cambia(a.motor['pantalla-informacion.js'], /T\.noAfirmado/g, "''"); }],
  ['el núcleo dice cuántas van', /no llevan cifras, porcentajes ni palabras que califiquen/, (a, d) => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], "hecha: 'Hecha'", "hecha: 'Hecha: 6 de 6'"); }],
  ['una pieza celebra con «Excelente»', /no llevan cifras, porcentajes ni palabras que califiquen/, (a, d) => { a.motor['memoria.js'] = cambia(a.motor['memoria.js'], "noPareja: 'No son pareja.'", "noPareja: 'No son pareja.', bien: 'Excelente.'"); }],
  ['una pieza escribe el conteo en la pantalla', /escribe en la pantalla cuántos ítems/, (a, d) => { a.motor['memoria.js'] += "\nfunction afResumen(act) { return 'Lleva ' + act.aciertos_max + ' parejas'; }"; }],
  ['un cierre felicita con nota', /no felicitan ni regañan/, (a, d) => { enDatos(d, "de('memoria').cierre = '¡Excelente! Encontró todas.';"); }],
  ['se cuela una raya larga en un porqué', /ni una raya larga/, (a, d) => { enDatos(d, "de('memoria').porque[1] += ' " + RAYA + " y nada más.';"); }],
  ['un enunciado nombra un grado', /sin marcas de grado/, (a, d) => { enDatos(d, "de('memoria').enunciado += ' Como en 6º.';"); }],
  ['un texto del motor habla de tú', /se habla de usted/, (a, d) => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], "otraVez: 'Puede probar otra vez.'", "otraVez: 'Puedes probar otra vez.'"); }],
  ['una letra de la sopa se cambia', /está donde dicen las respuestas/, (a, d) => { enDatos(d, "var c = de('sopa-letras').items.cuadricula; c[8] = c[8].replace('DESIERTO', 'DESIERTA');"); }],
  ['una palabra de la sopa va al revés', /está donde dicen las respuestas/, (a, d) => { enDatos(d, "var c = de('sopa-letras').items.cuadricula; c[4] = c[4].replace('ESTATUTO', 'OTUTATSE'); var p = de('sopa-letras').respuestas.posiciones.ESTATUTO; var t = p.inicio; p.inicio = p.fin; p.fin = t;"); }],
  ['una palabra de la sopa sale dos veces', /una sola vez en toda la cuadrícula/, (a, d) => { enDatos(d, "var c = de('sopa-letras').items.cuadricula; c[6] = 'DESIERTO' + c[6].slice(8);"); }],
  ['una palabra del crucigrama no cuadra con la cuadrícula', /cada palabra del crucigrama está en su sitio/, (a, d) => { enDatos(d, "de('crucigrama').items.palabras[2].palabra = 'MARZO';"); }],
  ['en el crucigrama quedan dos letras pegadas que no son palabra', /toda corrida de dos letras o más/, (a, d) => { enDatos(d, "var c = de('crucigrama').items.cuadricula; c[9] = c[9].slice(0, 9) + 'S'; c[8] = c[8].slice(0, 9) + 'E';"); }],
  ['una pista dice la palabra', /la pista no dice la palabra/, (a, d) => { enDatos(d, "de('crucigrama').items.palabras[2].pista = 'El mes de enero.';"); }],
  ['el hueco no es el de la pieza que se retira', /el hueco es el sitio de la pieza que se retira/, (a, d) => { enDatos(d, "de('puzzle-agujero').items.hueco = [0, 0];"); }],
  ['el puzzle de agujero se reparte al azar', /todas se pueden armar deslizando/, (a, d) => { a.motor['puzzle-agujero.js'] = cambia(a.motor['puzzle-agujero.js'], 'return en;\n  }', 'var t = en[0]; en[0] = en[1]; en[1] = t; if (en[0] === -1 || en[1] === -1) { t = en[3]; en[3] = en[4]; en[4] = t; }\n    return en;\n  }'); }],
  ['la mezcla no mueve nada', /ninguna sale ya armada/, (a, d) => { a.motor['puzzle-agujero.js'] = cambia(a.motor['puzzle-agujero.js'], 'for (i = 0; i < pasos || resuelto(); i++) {', 'for (i = 0; i < 0; i++) {'); }],
  ['la pieza deja de usar la mezcla legal', /nunca un reparto al azar/, (a, d) => { a.motor['puzzle-agujero.js'] = cambia(a.motor['puzzle-agujero.js'], 'var en = mezclar(P.filas, P.columnas, hueco, ctx.azar);', 'var en = ctx.desordenar(n).map(function (x) { return x === hueco ? -1 : x; });'); }],
  ['dos actividades comparten la llave de XP', /llaves de XP son únicas/, (a, d) => { enDatos(d, "de('memoria').xp_clave = de('crucigrama').xp_clave;"); }],
  ['una llave de XP es de las del motor de la misión', /ninguna es de las que ya usa D01/, (a, d) => { enDatos(d, "de('memoria').xp_clave = 'route_0';"); }],
  ['la llave se anota después de pagar', /se anota antes de llamar a pts/, (a, d) => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], 'if (w) w.add(act.xp_clave);', '').replace("llamar('pts', [puntos]);", "llamar('pts', [puntos]); if (w) w.add(act.xp_clave);"); }],
  ['una pieza guarda por su cuenta', /guarda en una sola llave/, (a, d) => { a.motor['memoria.js'] += "\nfunction afApunta(n) { localStorage.setItem('afianza_memoria', n); }"; }],
  ['se guarda el último intento en vez del mejor', /con el mejor intento/, (a, d) => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], 'ok: Math.min(total, Math.max(antes, ok))', 'ok: Math.min(total, ok)'); }],
  ['D01 guarda en otra llave', /D01 · guarda en afianza_d01_v1/, (a, d) => { d.propio = cambia(d.propio, "'afianza_d01_v1'", "'METAS_ADMIN_V1'"); }],
  ['el resumen cuenta las actividades sin hacer', /el resumen por tema suma/, (a, d) => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], 'if (!d || !d.hecha) { t.pendientes.push(a.titulo); return; }', 'if (!d || !d.hecha) { t.pendientes.push(a.titulo); t.total += a.aciertos_max; return; }'); }],
  ['el panel deja de usar el resumen', /para decir qué tema repasar/, (a, d) => { d.propio = cambia(d.propio, /MetasAfianza\.resumenPorTema\(/g, 'MetasAfianza.leer('); }],
  ['el total de secciones se queda en el de antes', /cuenta la nueva/, (a, d) => { d.contenido = cambia(d.contenido, /const TOTAL_SECTIONS=\d+;/, 'const TOTAL_SECTIONS=14;'); }],
  ['la tolerancia perdona de más', /las pruebas del encargo/, (a, d) => { a.motor['tolerancia.js'] = cambia(a.motor['tolerancia.js'], /function maxD\(w\) \{ return [^}]*\}/, 'function maxD(w) { return 3; }'); }],
  ['la tolerancia deja de perdonar', /las pruebas del encargo/, (a, d) => { a.motor['tolerancia.js'] = cambia(a.motor['tolerancia.js'], /function maxD\(w\) \{ return [^}]*\}/, 'function maxD(w) { return 0; }'); }],
  ['se dejan de mirar las palabras que se rechazan', /las pruebas del encargo/, (a, d) => { a.motor['tolerancia.js'] = cambia(a.motor['tolerancia.js'], "if ((it.rechaza || []).some(function (w) { return hay(t, norm(w)); })) return false;", ''); }],
  ['las tildes dejan de quitarse', /se normaliza/, (a, d) => { a.motor['tolerancia.js'] = cambia(a.motor['tolerancia.js'], /\.normalize\('NFD'\)/, ''); }],
  ['una transposición cuenta dos', /cruzada con su vecina/, (a, d) => { a.motor['tolerancia.js'] = cambia(a.motor['tolerancia.js'], /function dist\(a, b\) \{/, "function dist(a, b) { if (a === 'lsita') return 2;"); }],
  ['un hueco acepta otro número', /no otra palabra ni otro número/, (a, d) => { a.motor['tolerancia.js'] = cambia(a.motor['tolerancia.js'], /function valeHueco\(resp, aceptadas\) \{/, 'function valeHueco(resp, aceptadas) { if (/^\\d+$/.test(String(resp))) return true;'); }],
  ['la pregunta abierta se corrige sola', /la valora quien la responde/, (a, d) => { enDatos(d, "de('respuesta-escrita').items[3].abierta = false; de('respuesta-escrita').items[3].claves = [['no']];"); }],
  ['una pieza se pone a escuchar el arrastre', /no hay arrastre/, (a, d) => { a.motor['puzzle-doble.js'] += "\ndocument.addEventListener('dragstart', function () {});"; }],
  ['una pieza deja de atender el toque', /atiende el toque/, (a, d) => { a.motor['sopa-letras.js'] = cambia(a.motor['sopa-letras.js'], /addEventListener\('click'/g, "addEventListener('pointerup'"); }],
  ['se baraja con Math.random', /el azar sale de crypto/, (a, d) => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], 'return a[0] % n;', 'return Math.floor(Math.random() * n);'); }],
  ['el porqué deja de anunciarse', /región viva/, (a, d) => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], "role: 'status', 'aria-live': 'polite', ", ''); }],
  ['la hoja trae una letra de fuera', /no trae nada de fuera/, (a, d) => { a.hoja = "@import url('https://fonts.googleapis.com/css2?family=Nunito');\n" + a.hoja; }],
  ['se quita el foco visible', /el foco se ve/, (a, d) => { a.hoja = cambia(a.hoja, /outline:\s*3px solid var\(--af-foco\)/, 'outline: none'); }],
  ['se quita el modo oscuro', /tiene modo oscuro/, (a, d) => { a.hoja = cambia(a.hoja, /\[data-theme="dark"\]/g, '[data-theme="noche"]'); }],
  ['se quita el movimiento reducido', /movimiento reducido/, (a, d) => { a.hoja = cambia(a.hoja, '@media (prefers-reduced-motion: reduce)', '@media (min-width: 9999px)'); }],
  ['una regla de la hoja se escapa a toda la misión', /ninguna se escapa/, (a, d) => { a.hoja += '\nbutton { min-height: 60px; }'; }],
  ['un dibujo trae letra de 9 px', /su letra en Arial de 11 px o más/, (a, d) => { d.svg['d01-puzzle-camino.svg'] = cambia(d.svg['d01-puzzle-camino.svg'], 'font-size="12"', 'font-size="9"'); }],
  ['un puzzle pierde una celda', /seis celdas/, (a, d) => { d.svg['d01-puzzle-juntas.svg'] = cambia(d.svg['d01-puzzle-juntas.svg'], 'width="114" height="114" rx="14"', 'width="110" height="110" rx="14"'); }],
  ['los datos se cargan antes que el motor', /en ese orden/, (a, d) => { const s = /<script src="js\/afianza-datos\.js\?v=\d+"><\/script>\n?/.exec(d.pagina); d.pagina = cambia(d.pagina, s[0], '').replace(/(<script src="js\/contenido\.js\?v=\d+"><\/script>)/, s[0] + '$1'); }],
  ['D01 no carga una pieza', /en ese orden/, (a, d) => { d.pagina = cambia(d.pagina, /<script src="\.\.\/\.\.\/js\/afianza\/crucigrama\.js\?v=\d+"><\/script>/, ''); }],
  ['la hoja de estilos va sin sello', /con su sello de versión/, (a, d) => { d.pagina = cambia(d.pagina, /css\/afianza\.css\?v=\d+/, 'css/afianza.css'); }],
  ['la sección se pone antes de Evaluación', /después de Evaluación/, (a, d) => { d.pagina = cambia(d.pagina, 'id="s-evaluacion"', 'id="s-x"').replace('id="s-afianza"', 'id="s-evaluacion"').replace('id="s-x"', 'id="s-afianza"'); }],
  ['la flecha de Evaluación se la salta', /lleva a ella/, (a, d) => { d.pagina = cambia(d.pagina, /onclick="go\('s-afianza'\)">\s*<span class="nsb-icon">/, m => m.replace("go('s-afianza')", 'openDiploma()')); }],
  ['el guion de D01 no avisa si no carga', /lo dice en vez de dejar un hueco/, (a, d) => { d.propio = cambia(d.propio, /Esta sección no cargó/g, ''); }],
  ['otra misión carga la sección sin anotarse', /ninguna otra misión carga la sección/, (a, d) => { if (!a.misiones['docente-cnb-dcnb-programacion']) throw new Error('falta la misión del ensayo'); a.misiones['docente-cnb-dcnb-programacion'] += '<script src="../../js/afianza/nucleo.js"></script>'; }],
  ['el motor compartido aprende de la sección', /no sabe de la sección/, (a, d) => { a.compartidos['js/motor-mision.js'] += '\nif (window.MetasAfianza) MetasAfianza.montarSeccion();'; }],
  ['el cambio toca además el motor compartido', /no toca el motor compartido/, (a, d) => { a.tocados = { pudo: true, lista: ['js/afianza/nucleo.js', 'js/motor-mision.js'] }; }],
  ['el cambio toca además otra misión', /ni otra misión/, (a, d) => { a.tocados = { pudo: true, lista: ['css/afianza.css', 'misiones/docente-cnb-dcnb-programacion/js/contenido.js'] }; }],
  ['el cambio toca además la ficha de otra misión', /ni otra misión/, (a, d) => { a.tocados = { pudo: true, lista: ['css/afianza.css', 'fichas/ficha-docente-cnb-dcnb-programacion.html'] }; }],
  /* ── los tres campos de dibujo, y D08, que los estrena ── */
  ['la memoria deja de exigir que el dibujo sea .svg', /la memoria no acepta un dibujo que no sea \.svg/, a => { a.motor['memoria.js'] = cambia(a.motor['memoria.js'], "typeof x === 'string' && /\\.svg$/.test(x)", "typeof x === 'string'"); }],
  ['la asociación deja de contar sus dibujos', /uno por elemento de la primera columna/, a => { a.motor['asociacion-simple.js'] = cambia(a.motor['asociacion-simple.js'], 'im.length === n && ', ''); }],
  ['la asociación acepta un dibujo que no es .svg', /uno por elemento de la primera columna/, a => { a.motor['asociacion-simple.js'] = cambia(a.motor['asociacion-simple.js'], "(typeof x === 'string' && /\\.svg$/.test(x))", "typeof x === 'string'"); }],
  ['la escena se acepta sin su texto', /sin el texto que la describe/, a => { a.motor['identificacion.js'] = cambia(a.motor['identificacion.js'], " && typeof es.alt === 'string' && es.alt.trim().length > 0", ''); }],
  ['la escena se acepta sin ser .svg', /sin el texto que la describe/, a => { a.motor['identificacion.js'] = cambia(a.motor['identificacion.js'], " && /\\.svg$/.test(es.imagen)", ''); }],
  ['los campos de dibujo se vuelven obligatorios', /sin los tres campos todo sigue como antes/, a => { a.motor['asociacion-simple.js'] = cambia(a.motor['asociacion-simple.js'], 'exigir(im == null || (', 'exigir(('); }],
  ['el dibujo de la memoria se ve con la tarjeta boca abajo', /solo va con ella boca arriba/, a => { a.motor['memoria.js'] = cambia(a.motor['memoria.js'], 'if (si) c.b.insertBefore(c.im, t); else if (c.im.parentNode) c.im.parentNode.removeChild(c.im);', 'c.b.insertBefore(c.im, t);'); }],
  ['el dibujo de un botón pasa a nombrarlo él', /son de adorno \(alt vacío\)/, a => { a.motor['asociacion-simple.js'] = cambia(a.motor['asociacion-simple.js'], "src: ctx.ruta(dibujo), alt: ''", 'src: ctx.ruta(dibujo), alt: texto'); }],
  ['un dibujo que no carga deja la escena en blanco', /si un dibujo no carga queda el texto/, a => { a.motor['identificacion.js'] = cambia(a.motor['identificacion.js'], /dibujo\.onerror = [^\n]*\n/, '\n'); }],
  ['la hoja deja de darle tamaño al dibujo de la tarjeta', /la hoja les da su tamaño/, a => { a.hoja = cambia(a.hoja, /\.af-raiz \.af-carta-dibujo\{[^}]*\}/, ''); }],
  ['una tarjeta de D08 trae un dibujo que no es .svg', /D08 · los datos de cada actividad cuadran/, (a, d) => { enDatos(d, "de('memoria').items.pares[0].ia = 'img/d08-m-principios.png';"); }, 'D08'],
  ['a la asociación de D08 le falta un dibujo', /D08 · los datos de cada actividad cuadran/, (a, d) => { enDatos(d, "de('asociacion-simple').items.imagenes_izquierda.pop();"); }, 'D08'],
  ['la escena de D08 pierde el texto que la describe', /D08 · los datos de cada actividad cuadran/, (a, d) => { enDatos(d, "delete de('identificacion').items.escena.alt;"); }, 'D08'],
  ['D08 pide un dibujo que no está en su carpeta', /D08 · los dibujos que piden los datos/, (a, d) => { delete d.svg['d08-a-central.svg']; }, 'D08'],
  ['D08 deja de usar el dibujo de la escena', /D08 · usa los tres/, (a, d) => { enDatos(d, "delete de('identificacion').items.escena;"); }, 'D08'],
  ['una carpeta del estante lleva una letra que no es de ninguna tarjeta', /D08 · cada letra del dibujo de la escena/, (a, d) => { d.svg['d08-estante.svg'] = cambia(d.svg['d08-estante.svg'], '>H</text>', '>J</text>'); }, 'D08'],
  ['un punto de la exploración de D08 cae fuera de su nota', /D08 · cada punto de la exploración cae/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[0].x = 90;"); }, 'D08'],
  ['D08 cita un artículo que su Recursos no lista', /dice que usa D08/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo manda la norma. (Reglamento General, art. 99)';"); }, 'D08'],
  ['D08 cita un artículo de otro de sus reglamentos', /dice que usa D08/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo manda la norma. (Reglamento de Centros, art. 98)';"); }, 'D08'],
  ['D08 cita con el nombre corto de otra misión', /D08 · cada porqué dice su norma/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo manda la norma. (Reglamento, art. 98)';"); }, 'D08'],
  ['un dibujo de D08 nombra un artículo que Recursos no lista', /dice que usa D08/, (a, d) => { d.svg['d08-puzzle-nombres.svg'] = cambia(d.svg['d08-puzzle-nombres.svg'], '>art. 140<', '>art. 141<'); }, 'D08'],
  ['Recursos de D08 deja de listar un artículo que se cita', /dice que usa D08/, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Art. 65:</strong>', '<li><strong>Art. 64:</strong>'); }, 'D08'],
  ['la guía del PEC se da por cierta fuera de su bloque', /D08 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta ya tiene la guía del PEC y sigue sus pasos.';"); }, 'D08'],
  ['qué lleva el PCC se afirma en un porqué', /D08 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('identificacion').porque.C += ' Ya se sabe qué lleva el PCC.';"); }, 'D08'],
  ['el bloque pendiente de D08 pasa por dato firme', /D08 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[3].pendiente = false;"); }, 'D08'],
  ['una llave de XP de D08 lleva el nombre de D01', /ninguna es de las que ya usa D08/, (a, d) => { enDatos(d, "de('memoria').xp_clave = 'afianza_d01_memoria';"); }, 'D08'],
  ['D08 guarda en la llave de D01', /D08 · guarda en afianza_d08_v1/, (a, d) => { d.propio = cambia(d.propio, "'afianza_d08_v1'", "'afianza_d01_v1'"); }, 'D08'],
  ['el total de secciones de D08 se queda en el de antes', /D08 cuenta la nueva/, (a, d) => { d.contenido = cambia(d.contenido, /const TOTAL_SECTIONS=\d+;/, 'const TOTAL_SECTIONS=14;'); }, 'D08'],
  ['la tolerancia de D08 acepta «80» por «8»', /D08 · las pruebas del encargo/, (a, d) => { enDatos(d, "de('respuesta-escrita').items[0].claves.push(['80']);"); }, 'D08'],
  ['un dibujo pequeño de D08 lleva texto', /los dibujos de D08 son propios/, (a, d) => { d.svg['d08-m-cfe.svg'] = cambia(d.svg['d08-m-cfe.svg'], '</svg>', '<text x="8" y="90" font-size="11">PEC</text></svg>'); }, 'D08'],
  ['el mural de D08 cambia de medida', /los dibujos de D08 son propios/, (a, d) => { d.svg['d08-mural.svg'] = cambia(d.svg['d08-mural.svg'], 'viewBox="0 0 360 300"', 'viewBox="0 0 360 280"'); }, 'D08'],
  ['un dibujo de D08 pierde su aria-label', /los dibujos de D08 son propios/, (a, d) => { d.svg['d08-estante.svg'] = cambia(d.svg['d08-estante.svg'], / aria-label="[^"]*"/, ''); }, 'D08'],
  ['un dibujo de D08 trae una letra de fuera', /los dibujos de D08 son propios/, (a, d) => { d.svg['d08-mural.svg'] = cambia(d.svg['d08-mural.svg'], '</svg>', '<style>@import url("https://fonts.googleapis.com/css2?family=Nunito");</style></svg>'); }, 'D08'],
  ['falta el retrato de Marta en D08', /los dibujos de D08 son propios/, (a, d) => { delete d.svg['d08-marta.svg']; }, 'D08'],
  ['el retrato de Marta en D08 deja de ser el de D01', /los dibujos de D08 son propios/, (a, d) => { d.svg['d08-marta.svg'] = cambia(d.svg['d08-marta.svg'], '</svg>', '<circle cx="4" cy="4" r="2"/></svg>'); }, 'D08'],
  ['un dibujo de D08 cambia de letra', /los dibujos de D08 son propios/, (a, d) => { d.svg['d08-mural.svg'] = cambia(d.svg['d08-mural.svg'], 'font-family="Arial, Helvetica, sans-serif"', 'font-family="Georgia, serif"'); }, 'D08'],
  ['un dibujo de D08 engorda hasta 15 KB', /los dibujos de D08 son propios/, (a, d) => { d.svg['d08-estante.svg'] = cambia(d.svg['d08-estante.svg'], '</svg>', '<!-- ' + 'relleno '.repeat(1400) + '--></svg>'); }, 'D08'],
  ['D08 deja de cargar una pieza', /D08 · carga la tolerancia/, (a, d) => { d.pagina = cambia(d.pagina, /<script src="\.\.\/\.\.\/js\/afianza\/memoria\.js\?v=\d+"><\/script>/, ''); }, 'D08'],
  ['D08 carga sus datos después de su guion', /D08 · carga la tolerancia/, (a, d) => { const s = /  <script src="js\/afianza-datos\.js\?v=\d+"><\/script>\n/.exec(d.pagina); d.pagina = cambia(d.pagina, s[0], '').replace(/(  <script src="js\/d08-pec-poa-pcc-propio\.js\?v=\d+"><\/script>\n)/, '$1' + s[0]); }, 'D08'],
  ['D08 monta la sección en la caja de D01', /el guion de D08 la monta/, (a, d) => { d.propio = cambia(d.propio, "getElementById('afianzaD08')", "getElementById('afianzaD01')"); }, 'D08'],
  ['D08 pierde la sección y sigue en la tabla', /ninguna otra misión carga la sección/, a => { a.misiones['directiva-d08-pec-poa-pcc'] = 'sin nada'; }],
  /* ── D14: las citas por punto y numeral, sin página, y «Excelente» ── */
  ['D14 cita un numeral que no existe', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo manda el acuerdo. (Acuerdo 0158-SE-2025, TERCERO, B, numeral 11)';"); }, 'D14'],
  ['D14 vuelve a dar la página en una cita', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { enDatos(d, "de('memoria').porque[3] = 'Así lo manda el acuerdo. (Acuerdo 0158-SE-2025, CUARTO, pág. 7)';"); }, 'D14'],
  ['D14 cita un punto que el acuerdo no tiene', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { enDatos(d, "de('memoria').porque[3] = 'Así lo manda el acuerdo. (Acuerdo 0158-SE-2025, OCTAVO)';"); }, 'D14'],
  ['D14 cita una letra que el punto TERCERO no tiene', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo manda el acuerdo. (Acuerdo 0158-SE-2025, TERCERO, D, numeral 1)';"); }, 'D14'],
  ['D14 cita un numeral del punto TERCERO sin decir la letra', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo manda el acuerdo. (Acuerdo 0158-SE-2025, TERCERO, numeral 3)';"); }, 'D14'],
  ['D14 cita un considerando que no existe', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { enDatos(d, "de('rellenar-huecos').porque['5'] = 'Lo dice un considerando. (Acuerdo 0158-SE-2025, CONSIDERANDO (6))';"); }, 'D14'],
  ['en D14 la segunda cita de una fila no cuadra', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo manda el acuerdo. (Acuerdo 0158-SE-2025, TERCERO, A, numeral 3; TERCERO, C, numeral 10)';"); }, 'D14'],
  ['D14 le pone letra a un punto que no la lleva', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo manda el acuerdo. (Acuerdo 0158-SE-2025, SEGUNDO, B)';"); }, 'D14'],
  ['D14 nombra una página fuera de una cita', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Véase también la pág. 6.';"); }, 'D14'],
  ['la orden de transcripción se cita con un numeral', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[5].fuente = 'Acuerdo 0158-SE-2025, SÉPTIMO; transcripción, numeral 1';"); }, 'D14'],
  ['Recursos de D14 deja de nombrar la orden de transcripción', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { d.pagina = cambia(d.pagina, 'la orden de transcripción y las firmas', 'las firmas'); }, 'D14'],
  ['Recursos de D14 deja de listar un numeral que se cita', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>TERCERO, B, numerales 1 a 10, págs. 4 y 5:</strong>', '<li><strong>TERCERO, B, numerales 1 a 8, págs. 4 y 5:</strong>'); }, 'D14'],
  ['Recursos de D14 cambia un punto por otro', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>CUARTO, pág. 7:</strong>', '<li><strong>OCTAVO, pág. 7:</strong>'); }, 'D14'],
  ['un dibujo de D14 vuelve a llevar página', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { d.svg['d14-puzzle-tablas.svg'] = cambia(d.svg['d14-puzzle-tablas.svg'], '>B, numeral 7<', '>B, numeral 7, pág. 5<'); }, 'D14'],
  ['un dibujo de D14 lleva un numeral que no existe', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { d.svg['d14-puzzle-tablas.svg'] = cambia(d.svg['d14-puzzle-tablas.svg'], '>B, numeral 7<', '>B, numeral 12<'); }, 'D14'],
  ['un dibujo de D14 lleva un numeral sin su punto', /nombran un punto \(y letra\) de la lista de Recursos de D14/, (a, d) => { d.svg['d14-puzzle-tablas.svg'] = cambia(d.svg['d14-puzzle-tablas.svg'], '>B, numeral 7<', '>numeral 7<'); }, 'D14'],
  ['D14 cita un numeral de su línea que sus preguntas no usan', /y cada numeral que cita, D14 ya lo cita en sus preguntas/, (a, d) => { enDatos(d, "de('completar-texto').porque['1'] = 'Setenta puntos. (Acuerdo 0158-SE-2025, TERCERO, B, numeral 4)';"); }, 'D14'],
  ['un dibujo de D14 cita un numeral de su línea que sus preguntas no usan', /y cada numeral que cita, D14 ya lo cita en sus preguntas/, (a, d) => { d.svg['d14-puzzle-tablas.svg'] = cambia(d.svg['d14-puzzle-tablas.svg'], '>B, numeral 7<', '>B, numeral 4<'); }, 'D14'],
  ['D14 cita un numeral que sus preguntas no usan', /y cada numeral que cita, D14 ya lo cita en sus preguntas/, (a, d) => { d.contenido = cambia(d.contenido, /TERCERO, C, numeral 8(?!\d)/g, 'TERCERO, C'); }, 'D14'],
  ['un porqué de D14 va sin «Acuerdo 0158-SE-2025»', /D14 · cada porqué lleva «Acuerdo 0158-SE-2025, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Porque así se evalúa en el jardín de niños, y así se ha hecho siempre.';"); }, 'D14'],
  ['un porqué de D14 nombra el acuerdo sin punto', /D14 · cada porqué lleva «Acuerdo 0158-SE-2025, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Lo dice el Acuerdo 0158-SE-2025, en su parte de Prebásica.';"); }, 'D14'],
  ['un paso de la secuencia de D14 pierde su cita', /D14 · cada porqué lleva «Acuerdo 0158-SE-2025, »/, (a, d) => { enDatos(d, "de('ordenar-elementos').porque[1][2] = 'TERCERO: disposiciones específicas por nivel.';"); }, 'D14'],
  ['un punto de la exploración de D14 pierde su fuente', /D14 · cada porqué lleva «Acuerdo 0158-SE-2025, »/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[2].fuente = 'El punto PRIMERO';"); }, 'D14'],
  ['un bloque firme de la pantalla de D14 pierde su fuente', /D14 · cada porqué lleva «Acuerdo 0158-SE-2025, »/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[1].fuente = 'Las tablas del acuerdo';"); }, 'D14'],
  ['en D14 se cuela una cita por artículo', /en D14 no aparece «art\.»/, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Véase el Reglamento General, art. 137.';"); }, 'D14'],
  ['un dibujo de D14 nombra un artículo', /en D14 no aparece «art\.»/, (a, d) => { d.svg['d14-puzzle-funciones.svg'] = cambia(d.svg['d14-puzzle-funciones.svg'], '>SEGUNDO</text>', '>SEGUNDO, art. 2</text>'); }, 'D14'],
  ['en D14 se afirma cuántos parciales hay', /D14 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta ya lo sabe: hay tres parciales.';"); }, 'D14'],
  ['en D14 se da por vigente después de 2025', /D14 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('sopa-letras').cierre = 'Marta cierra la sopa: el acuerdo sigue vigente en 2026.';"); }, 'D14'],
  ['en D14 un porqué dice qué nota se registra tras la recuperación', /D14 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('identificacion').porque.G += ' Después, la nota se registra tal cual.';"); }, 'D14'],
  ['el bloque pendiente de D14 pasa por dato firme', /D14 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[3].pendiente = false;"); }, 'D14'],
  ['el bloque pendiente de D14 cita el acuerdo como fuente', /D14 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[3].fuente = 'Acuerdo 0158-SE-2025, QUINTO, numeral 1';"); }, 'D14'],
  ['en D14 «Excelente» va sin comillas en un porqué', /D14 · los textos de las actividades no felicitan ni regañan/, (a, d) => { enDatos(d, "var p = de('ordenar-elementos').porque[0]; p[3] = p[3].replace('«Excelente»: de 91', 'Excelente: de 91');"); }, 'D14'],
  ['en D14 un cierre felicita con «Excelente» sin comillas', /D14 · los textos de las actividades no felicitan ni regañan/, (a, d) => { enDatos(d, "de('memoria').cierre = '¡Excelente! Encontró las seis parejas.';"); }, 'D14'],
  ['D14 deja de nombrar el nivel «Excelente» y conserva su excepción', /D14 · los textos de las actividades no felicitan ni regañan/, (a, d) => { enDatos(d, "A.forEach(function (x) { var t = JSON.parse(JSON.stringify(x).split('«Excelente»').join('«Alto»')); Object.keys(t).forEach(function (k) { x[k] = t[k]; }); });"); }, 'D14'],
  ['otra misión usa «Excelente» entre comillas', /D08 · los textos de las actividades no felicitan ni regañan/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta llegó al nivel «Excelente».';"); }, 'D08'],
  ['una llave de XP de D14 lleva el nombre de D08', /ninguna es de las que ya usa D14/, (a, d) => { enDatos(d, "de('memoria').xp_clave = 'afianza_d08_memoria';"); }, 'D14'],
  ['D14 guarda en la llave de D08', /D14 · guarda en afianza_d14_v1/, (a, d) => { d.propio = cambia(d.propio, "'afianza_d14_v1'", "'afianza_d08_v1'"); }, 'D14'],
  ['el total de secciones de D14 se queda en el de antes', /D14 cuenta la nueva/, (a, d) => { d.contenido = cambia(d.contenido, /const TOTAL_SECTIONS=\d+;/, 'const TOTAL_SECTIONS=14;'); }, 'D14'],
  ['la tolerancia de D14 acepta «700» por «70»', /D14 · las pruebas del encargo/, (a, d) => { enDatos(d, "de('respuesta-escrita').items[0].claves.push(['700']);"); }, 'D14'],
  ['D14 deja de rechazar «60»', /D14 · las pruebas del encargo/, (a, d) => { enDatos(d, "de('respuesta-escrita').items[0].rechaza = []; de('respuesta-escrita').items[0].claves.push(['60']);"); }, 'D14'],
  ['un hueco de D14 acepta «inicio» por «término»', /D14 · un hueco perdona una falta/, (a, d) => { enDatos(d, "de('rellenar-huecos').respuestas.huecos['2'].push('inicio');"); }, 'D14'],
  ['un dibujo pequeño de D14 lleva texto', /los dibujos de D14 son propios/, (a, d) => { d.svg['d14-m-logro.svg'] = cambia(d.svg['d14-m-logro.svg'], '</svg>', '<text x="8" y="90" font-size="11" font-family="Arial, Helvetica, sans-serif">Logro</text></svg>'); }, 'D14'],
  ['la cartelera de D14 cambia de medida', /los dibujos de D14 son propios/, (a, d) => { d.svg['d14-cartelera.svg'] = cambia(d.svg['d14-cartelera.svg'], 'viewBox="0 0 360 300"', 'viewBox="0 0 360 280"'); }, 'D14'],
  ['un puzzle de D14 pierde una celda', /los dibujos de D14 son propios/, (a, d) => { d.svg['d14-puzzle-tabla.svg'] = cambia(d.svg['d14-puzzle-tabla.svg'], 'width="114" height="114" rx="14"', 'width="110" height="110" rx="14"'); }, 'D14'],
  ['un dibujo de D14 pierde su aria-label', /los dibujos de D14 son propios/, (a, d) => { d.svg['d14-archivo.svg'] = cambia(d.svg['d14-archivo.svg'], / aria-label="[^"]*"/, ''); }, 'D14'],
  ['un dibujo de D14 trae letra de 9 px', /los dibujos de D14 son propios/, (a, d) => { d.svg['d14-archivo.svg'] = cambia(d.svg['d14-archivo.svg'], 'font-size="11"', 'font-size="9"'); }, 'D14'],
  ['un dibujo de D14 cambia de letra', /los dibujos de D14 son propios/, (a, d) => { d.svg['d14-cartelera.svg'] = cambia(d.svg['d14-cartelera.svg'], 'font-family="Arial, Helvetica, sans-serif"', 'font-family="Georgia, serif"'); }, 'D14'],
  ['el retrato de Marta en D14 deja de ser el de D01', /los dibujos de D14 son propios/, (a, d) => { d.svg['d14-marta.svg'] = cambia(d.svg['d14-marta.svg'], '</svg>', '<circle cx="4" cy="4" r="2"/></svg>'); }, 'D14'],
  ['D14 pide un dibujo que no está en su carpeta', /D14 · los dibujos que piden los datos/, (a, d) => { delete d.svg['d14-a-rubrica.svg']; }, 'D14'],
  ['D14 deja de usar los dibujos de la asociación', /D14 · usa los tres/, (a, d) => { enDatos(d, "delete de('asociacion-simple').items.imagenes_izquierda;"); }, 'D14'],
  ['una carpeta del archivo de D14 lleva una letra que no es de ninguna tarjeta', /D14 · cada letra del dibujo de la escena/, (a, d) => { d.svg['d14-archivo.svg'] = cambia(d.svg['d14-archivo.svg'], '>H</text>', '>J</text>'); }, 'D14'],
  ['una nota de la cartelera de D14 se corre de su punto', /D14 · cada punto de la exploración cae/, (a, d) => { d.svg['d14-cartelera.svg'] = cambia(d.svg['d14-cartelera.svg'], '<rect x="12" y="58" width="100" height="94"', '<rect x="12" y="59" width="100" height="94"'); }, 'D14'],
  ['una nota de la cartelera de D14 cambia de nombre', /D14 · cada punto de la exploración cae/, (a, d) => { d.svg['d14-cartelera.svg'] = cambia(d.svg['d14-cartelera.svg'], '>Deroga</text>', '>Anula</text>'); }, 'D14'],
  ['D14 deja de cargar una pieza', /D14 · carga la tolerancia/, (a, d) => { d.pagina = cambia(d.pagina, /<script src="\.\.\/\.\.\/js\/afianza\/memoria\.js\?v=\d+"><\/script>/, ''); }, 'D14'],
  ['D14 carga sus datos después de su guion', /D14 · carga la tolerancia/, (a, d) => { const s = /  <script src="js\/afianza-datos\.js\?v=\d+"><\/script>\n/.exec(d.pagina); d.pagina = cambia(d.pagina, s[0], '').replace(/(  <script src="js\/d14-evaluacion-0158-propio\.js\?v=\d+"><\/script>\n)/, '$1' + s[0]); }, 'D14'],
  ['la pestaña de Afianza de D14 no va después de Evaluación', /D14 · la sección «Afianza lo aprendido» va después de Evaluación/, (a, d) => { const b = /  <button class="nav-t"[^\n]*data-s="s-afianza"[^\n]*\n/.exec(d.pagina); d.pagina = cambia(d.pagina, b[0], '').replace(/(  <button class="nav-t"[^\n]*data-s="s-tareas"[^\n]*\n)/, b[0] + '$1'); }, 'D14'],
  ['la flecha de Evaluación de D14 se salta la sección', /D14 · la flecha del final de Evaluación lleva a ella/, (a, d) => { d.pagina = cambia(d.pagina, /onclick="go\('s-afianza'\)">\s*<span class="nsb-icon">/, t => t.replace("go('s-afianza')", 'openDiploma()')); }, 'D14'],
  ['D14 monta la sección en la caja de D08', /el guion de D14 la monta/, (a, d) => { d.propio = cambia(d.propio, "getElementById('afianzaD14')", "getElementById('afianzaD08')"); }, 'D14'],
  ['el panel de D14 deja de usar el resumen', /D14 lo usa para decir qué tema repasar/, (a, d) => { d.propio = cambia(d.propio, /MetasAfianza\.resumenPorTema\(/g, 'MetasAfianza.leer('); }, 'D14'],
  ['D14 pierde la sección y sigue en la tabla', /ninguna otra misión carga la sección/, a => { a.misiones['directiva-d14-evaluacion-0158'] = 'sin nada'; }],
  ['el motor aprende el nombre de un acuerdo', /no sabe nada de ninguna misión ni de leyes/, a => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], "si: 'Así es.'", "si: 'Así es, dice el Acuerdo.'"); }],
  /* ── D03: las citas por artículo, sin página, en dos normas ── */
  ['D03 cita un artículo que su Recursos no lista', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Ley, art. 25)';"); }, 'D03'],
  ['D03 vuelve a dar la página en una cita', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('memoria').porque[4] = 'Así lo dice el texto. (Reglamento, art. 143, pág. 28)';"); }, 'D03'],
  ['D03 cita un artículo de la Ley con el nombre del Reglamento', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento, art. 36)';"); }, 'D03'],
  ['D03 cita un rango de artículos que se sale de su tramo', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Ley, arts. 36 a 43)';"); }, 'D03'],
  ['D03 cita un rango de artículos al revés', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Ley, arts. 39 a 36)';"); }, 'D03'],
  ['D03 cita un artículo sin su norma', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (art. 36)';"); }, 'D03'],
  ['en D03 la segunda cita de una fila va sin su norma', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Ley, art. 36; art. 37)';"); }, 'D03'],
  ['en D03 la segunda cita de una fila no cuadra', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Ley, art. 36; Reglamento, art. 150)';"); }, 'D03'],
  ['D03 cita con el nombre de una norma de otra misión', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento General, art. 48)';"); }, 'D03'],
  ['D03 escribe «arts.» con un solo artículo', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Ley, arts. 36)';"); }, 'D03'],
  ['D03 nombra una página fuera de una cita', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Véase también la pág. 9.';"); }, 'D03'],
  ['D03 nombra un «art.» fuera de una cita', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Lo repite el art. 37.';"); }, 'D03'],
  ['D03 le pone numeral al encabezado de la Ley', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[0].fuente = 'Ley, encabezado, numeral 1; Ley, firmas';"); }, 'D03'],
  ['D03 cita las firmas del Reglamento, que su lista no trae', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[1].fuente = 'Reglamento, encabezado; Reglamento, firmas';"); }, 'D03'],
  ['Recursos de D03 deja de listar un artículo que se cita', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Ley, arts. 26 a 29, págs. 13 y 14:</strong>', '<li><strong>Ley, arts. 26 a 28, págs. 13 y 14:</strong>'); }, 'D03'],
  ['Recursos de D03 cambia un artículo por otro', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Reglamento, art. 48, págs. 14 y 15;', '<li><strong>Reglamento, art. 47, págs. 14 y 15;'); }, 'D03'],
  ['una línea de Recursos de D03 no se deja leer', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Ley, art. 14, pág. 10:</strong>', '<li><strong>Ley, art. 14, en la pág. 10:</strong>'); }, 'D03'],
  ['una línea de la lista de la Ley de D03 pasa a decir «Reglamento»', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Ley, art. 14, pág. 10:</strong>', '<li><strong>Reglamento, art. 14, pág. 10:</strong>'); }, 'D03'],
  ['un dibujo de D03 vuelve a llevar página', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { d.svg['d03-puzzle-sanciones.svg'] = cambia(d.svg['d03-puzzle-sanciones.svg'], '>Ley, art. 36<', '>Ley, art. 36, pág. 16<'); }, 'D03'],
  ['un dibujo de D03 nombra un artículo que Recursos no lista', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { d.svg['d03-puzzle-sanciones.svg'] = cambia(d.svg['d03-puzzle-sanciones.svg'], '>Ley, art. 36<', '>Ley, art. 34<'); }, 'D03'],
  ['un dibujo de D03 lleva un artículo sin su norma', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { d.svg['d03-puzzle-permutas.svg'] = cambia(d.svg['d03-puzzle-permutas.svg'], '>Reglamento,<', '>Así dice,<'); }, 'D03'],
  ['D03 cita un numeral que la misión no enseña', /y cada numeral que cita, D03 ya lo cita/, (a, d) => { enDatos(d, "de('respuesta-escrita').porque[0] = 'Hasta treinta (30) días en el curso del año. (Ley, art. 13, numeral 3)';"); }, 'D03'],
  ['D03 cita un numeral que la misión no cita', /y cada numeral que cita, D03 ya lo cita/, (a, d) => { enDatos(d, "de('memoria').porque[2] = 'Así lo dice el texto. (Ley, art. 13, numeral 30)';"); }, 'D03'],
  ['un porqué de D03 va sin «Ley, » ni «Reglamento, »', /D03 · cada porqué lleva «Ley, » o «Reglamento, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Porque así se ha hecho siempre en los concursos de cada año.';"); }, 'D03'],
  ['un porqué de D03 nombra la Ley sin artículo', /D03 · cada porqué lleva «Ley, » o «Reglamento, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Lo dice la Ley, en su capítulo de los concursos, con toda claridad.';"); }, 'D03'],
  ['un paso de la secuencia de D03 pierde su cita', /D03 · cada porqué lleva «Ley, » o «Reglamento, »/, (a, d) => { enDatos(d, "de('ordenar-elementos').porque[1][2] = '3. Integración Familiar, que va en tercer lugar.';"); }, 'D03'],
  ['un punto de la exploración de D03 pierde su fuente', /D03 · cada porqué lleva «Ley, » o «Reglamento, »/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[3].fuente = 'El artículo 23 de la Ley';"); }, 'D03'],
  ['un bloque firme de la pantalla de D03 pierde su fuente', /D03 · cada porqué lleva «Ley, » o «Reglamento, »/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[1].fuente = 'Las sanciones de la Ley';"); }, 'D03'],
  ['en D03 un cierre afirma que la Ley tuvo reformas', /D03 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta lo recuerda: la Ley tuvo reformas.';"); }, 'D03'],
  ['en D03 un porqué dice qué redacción prevalece', /D03 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('identificacion').porque.G += ' Cuando no coinciden, prevalece la Ley.';"); }, 'D03'],
  ['en D03 se da por leído el Manual de Puestos y Salarios', /D03 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('sopa-letras').cierre = 'Marta abre el Manual de Puestos y Salarios y lee las funciones del director.';"); }, 'D03'],
  ['el bloque pendiente de D03 pasa por dato firme', /D03 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[3].pendiente = false;"); }, 'D03'],
  ['el bloque pendiente de D03 cita la Ley como fuente', /D03 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[3].fuente = 'Ley, art. 14';"); }, 'D03'],
  ['un porqué de D03 califica con «Excelente»', /D03 · los textos de las actividades no felicitan ni regañan/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Excelente: un año. (Ley, arts. 18 y 19)';"); }, 'D03'],
  ['D03 usa «Excelente» entre comillas, que solo pasa en D14', /D03 · los textos de las actividades no felicitan ni regañan/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta llegó al nivel «Excelente».';"); }, 'D03'],
  ['una llave de XP de D03 lleva el nombre de D14', /ninguna es de las que ya usa D03/, (a, d) => { enDatos(d, "de('memoria').xp_clave = 'afianza_d14_memoria';"); }, 'D03'],
  ['D03 guarda en la llave de D14', /D03 · guarda en afianza_d03_v1/, (a, d) => { d.propio = cambia(d.propio, "'afianza_d03_v1'", "'afianza_d14_v1'"); }, 'D03'],
  ['el total de secciones de D03 se queda en el de antes', /D03 cuenta la nueva/, (a, d) => { d.contenido = cambia(d.contenido, /const TOTAL_SECTIONS=\d+;/, 'const TOTAL_SECTIONS=14;'); }, 'D03'],
  ['la tolerancia de D03 acepta «300» por «30»', /D03 · las pruebas del encargo/, (a, d) => { enDatos(d, "de('respuesta-escrita').items[0].claves.push(['300']);"); }, 'D03'],
  ['D03 deja de rechazar «treinta» donde la Ley dice noventa', /D03 · las pruebas del encargo/, (a, d) => { enDatos(d, "de('respuesta-escrita').items[1].rechaza = []; de('respuesta-escrita').items[1].claves.push(['treinta']);"); }, 'D03'],
  ['un hueco de D03 acepta «mayor» por «menor»', /D03 · un hueco perdona una falta/, (a, d) => { enDatos(d, "de('rellenar-huecos').respuestas.huecos['3'].push('mayor');"); }, 'D03'],
  ['un dibujo pequeño de D03 lleva texto', /los dibujos de D03 son propios/, (a, d) => { d.svg['d03-m-licencia.svg'] = cambia(d.svg['d03-m-licencia.svg'], '</svg>', '<text x="8" y="90" font-size="11" font-family="Arial, Helvetica, sans-serif">Dos</text></svg>'); }, 'D03'],
  ['un dibujo pequeño de D03 pasa de 1 KB', /los dibujos de D03 son propios/, (a, d) => { d.svg['d03-m-concurso.svg'] = cambia(d.svg['d03-m-concurso.svg'], '</svg>', '<!-- ' + 'relleno '.repeat(60) + '--></svg>'); }, 'D03'],
  ['el tablero de D03 cambia de medida', /los dibujos de D03 son propios/, (a, d) => { d.svg['d03-tablero.svg'] = cambia(d.svg['d03-tablero.svg'], 'viewBox="0 0 360 300"', 'viewBox="0 0 360 280"'); }, 'D03'],
  ['un puzzle de D03 pierde una celda', /los dibujos de D03 son propios/, (a, d) => { d.svg['d03-puzzle-permisos.svg'] = cambia(d.svg['d03-puzzle-permisos.svg'], 'width="114" height="114" rx="14"', 'width="110" height="110" rx="14"'); }, 'D03'],
  ['un dibujo de D03 pierde su aria-label', /los dibujos de D03 son propios/, (a, d) => { d.svg['d03-tablero.svg'] = cambia(d.svg['d03-tablero.svg'], / aria-label="[^"]*"/, ''); }, 'D03'],
  ['un dibujo de D03 trae letra de 9 px', /los dibujos de D03 son propios/, (a, d) => { d.svg['d03-tablero.svg'] = cambia(d.svg['d03-tablero.svg'], /font-size="1[1-4]"/, 'font-size="9"'); }, 'D03'],
  ['un dibujo de D03 cambia de letra', /los dibujos de D03 son propios/, (a, d) => { d.svg['d03-cartelera.svg'] = cambia(d.svg['d03-cartelera.svg'], 'font-family="Arial, Helvetica, sans-serif"', 'font-family="Georgia, serif"'); }, 'D03'],
  ['el retrato de Marta en D03 deja de ser el de D01', /los dibujos de D03 son propios/, (a, d) => { d.svg['d03-marta.svg'] = cambia(d.svg['d03-marta.svg'], '</svg>', '<circle cx="4" cy="4" r="2"/></svg>'); }, 'D03'],
  ['D03 pide un dibujo que no está en su carpeta', /D03 · los dibujos que piden los datos/, (a, d) => { delete d.svg['d03-a-tecnica.svg']; }, 'D03'],
  ['D03 deja de usar los dibujos de la memoria', /D03 · usa los tres/, (a, d) => { enDatos(d, "de('memoria').items.pares.forEach(function (p) { delete p.ia; });"); }, 'D03'],
  ['una tarjeta del tablero de D03 lleva una letra que no es de ninguna tarjeta', /D03 · cada letra del dibujo de la escena/, (a, d) => { d.svg['d03-tablero.svg'] = cambia(d.svg['d03-tablero.svg'], '>H</text>', '>J</text>'); }, 'D03'],
  ['una nota de la cartelera de D03 se corre de su punto', /D03 · cada punto de la exploración cae/, (a, d) => { d.svg['d03-cartelera.svg'] = cambia(d.svg['d03-cartelera.svg'], '<rect x="12" y="58" width="100" height="94"', '<rect x="12" y="59" width="100" height="94"'); }, 'D03'],
  ['una nota de la cartelera de D03 cambia de nombre', /D03 · cada punto de la exploración cae/, (a, d) => { d.svg['d03-cartelera.svg'] = cambia(d.svg['d03-cartelera.svg'], '>Expediente</text>', '>Archivo</text>'); }, 'D03'],
  ['el nombre en dos renglones de una nota de D03 cambia en el segundo', /D03 · cada punto de la exploración cae/, (a, d) => { d.svg['d03-cartelera.svg'] = cambia(d.svg['d03-cartelera.svg'], '>mejoras</text>', '>cambios</text>'); }, 'D03'],
  ['el nombre en dos renglones de una nota de D03 pierde el primero', /D03 · cada punto de la exploración cae/, (a, d) => { d.svg['d03-cartelera.svg'] = cambia(d.svg['d03-cartelera.svg'], '>Proyecto de</text>', '>Plan de</text>'); }, 'D03'],
  ['D03 deja de cargar una pieza', /D03 · carga la tolerancia/, (a, d) => { d.pagina = cambia(d.pagina, /<script src="\.\.\/\.\.\/js\/afianza\/memoria\.js\?v=\d+"><\/script>/, ''); }, 'D03'],
  ['D03 carga sus datos después de su guion', /D03 · carga la tolerancia/, (a, d) => { const s = /  <script src="js\/afianza-datos\.js\?v=\d+"><\/script>\n/.exec(d.pagina); d.pagina = cambia(d.pagina, s[0], '').replace(/(  <script src="js\/d03-estatuto-propio\.js\?v=\d+"><\/script>\n)/, '$1' + s[0]); }, 'D03'],
  ['la pestaña de Afianza de D03 no va después de Evaluación', /D03 · la sección «Afianza lo aprendido» va después de Evaluación/, (a, d) => { const b = /  <button class="nav-t"[^\n]*data-s="s-afianza"[^\n]*\n/.exec(d.pagina); d.pagina = cambia(d.pagina, b[0], '').replace(/(  <button class="nav-t"[^\n]*data-s="s-tareas"[^\n]*\n)/, b[0] + '$1'); }, 'D03'],
  ['la flecha de Evaluación de D03 se salta la sección', /D03 · la flecha del final de Evaluación lleva a ella/, (a, d) => { d.pagina = cambia(d.pagina, /onclick="go\('s-afianza'\)">\s*<span class="nsb-icon">/, t => t.replace("go('s-afianza')", 'openDiploma()')); }, 'D03'],
  ['D03 monta la sección en la caja de D14', /el guion de D03 la monta/, (a, d) => { d.propio = cambia(d.propio, "getElementById('afianzaD03')", "getElementById('afianzaD14')"); }, 'D03'],
  ['el panel de D03 deja de usar el resumen', /D03 lo usa para decir qué tema repasar/, (a, d) => { d.propio = cambia(d.propio, /MetasAfianza\.resumenPorTema\(/g, 'MetasAfianza.leer('); }, 'D03'],
  ['D03 pierde la sección y sigue en la tabla', /ninguna otra misión carga la sección/, a => { a.misiones['directiva-d03-estatuto'] = 'sin nada'; }],
  ['D09 cita un artículo que su Recursos no lista', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento, art. 67)';"); }, 'D09'],
  ['D09 vuelve a dar la página en una cita', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento, art. 71, pág. 9)';"); }, 'D09'],
  ['D09 cita un inciso que el artículo 65 no tiene', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento, art. 65, inciso n))';"); }, 'D09'],
  ['D09 cita un inciso que el artículo 64 no tiene', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('asociacion-simple').porque[0] = 'Así lo dice el texto. (Reglamento, art. 64, inciso k))';"); }, 'D09'],
  ['D09 cita un inciso de un artículo que no tiene incisos', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento, art. 71, inciso a))';"); }, 'D09'],
  ['D09 cita un rango de incisos al revés', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento, art. 65, incisos m) a a))';"); }, 'D09'],
  ['D09 cita un rango de incisos que se pasa de la última letra', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento, art. 65, incisos j) a p))';"); }, 'D09'],
  ['D09 cita con el nombre de una norma de otra misión', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('completar-texto').porque['4'] = 'Así lo dice el texto. (Reglamento General, art. 61)';"); }, 'D09'],
  ['D09 junta dos citas sin repetir «Reglamento, »', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[1].fuente = 'Reglamento, art. 64; art. 65';"); }, 'D09'],
  ['D09 nombra una página fuera de una cita', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Véase también la pág. 9.';"); }, 'D09'],
  ['D09 nombra un «art.» fuera de una cita', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Lo repite el art. 66.';"); }, 'D09'],
  ['D09 nombra un inciso con su página fuera de una cita', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Véase el inciso d), pág. 8.';"); }, 'D09'],
  ['D09 nombra de pasada un inciso que no existe', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta separa las tarjetas y repasa el inciso p).';"); }, 'D09'],
  ['D09 le pone inciso al encabezado', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[0].fuente = 'Reglamento, encabezado, inciso a); Reglamento, art. 76';"); }, 'D09'],
  ['D09 cita las firmas, que no van aparte en su tabla', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[0].fuente = 'Reglamento, encabezado; Reglamento, firmas';"); }, 'D09'],
  ['Recursos de D09 deja de listar un artículo que se cita', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Reglamento, arts. 70 y 71, pág. 9:</strong>', '<li><strong>Reglamento, art. 70, pág. 9:</strong>'); }, 'D09'],
  ['Recursos de D09 cambia un artículo por otro', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Reglamento, art. 61, págs. 7 y 8:</strong>', '<li><strong>Reglamento, art. 62, págs. 7 y 8:</strong>'); }, 'D09'],
  ['una línea de Recursos de D09 no se deja leer', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Reglamento, art. 65, pág. 8, columna derecha:</strong>', '<li><strong>Reglamento, art. 65, pág. 8, a la derecha:</strong>'); }, 'D09'],
  ['la lista de tres artículos de Recursos de D09 se escribe como rango con coma', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Reglamento, arts. 1, 2 y 3, pág. 1:</strong>', '<li><strong>Reglamento, arts. 1, 2 a 3, pág. 1:</strong>'); }, 'D09'],
  ['un dibujo de D09 vuelve a llevar página', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { d.svg['d09-puzzle-articulos.svg'] = cambia(d.svg['d09-puzzle-articulos.svg'], '>art. 71<', '>art. 71, pág. 9<'); }, 'D09'],
  ['un dibujo de D09 nombra un inciso que no existe', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { d.svg['d09-puzzle-datos.svg'] = cambia(d.svg['d09-puzzle-datos.svg'], '>art. 65, inciso j)<', '>art. 65, inciso p)<'); }, 'D09'],
  ['un dibujo de D09 nombra un artículo que Recursos no lista', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { d.svg['d09-puzzle-articulos.svg'] = cambia(d.svg['d09-puzzle-articulos.svg'], '>art. 71<', '>art. 67<'); }, 'D09'],
  ['un dibujo de D09 lleva un artículo sin su norma', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { d.svg['d09-puzzle-gestion.svg'] = cambia(d.svg['d09-puzzle-gestion.svg'], '>Reglamento,<', '>Así dice,<'); }, 'D09'],
  ['D09 deja de citar en su página y en sus preguntas los incisos del artículo 64', /y cada inciso que cita, D09 ya lo cita/, (a, d) => { d.pagina = cambia(d.pagina, /Reglamento, art\. 64, incisos? [a-z]\)(?:(?:, | y | a )[a-z]\))*/g, 'Reglamento, art. 64'); d.contenido = cambia(d.contenido, /Reglamento, art\. 64, incisos? [a-z]\)(?:(?:, | y | a )[a-z]\))*/g, 'Reglamento, art. 64'); }, 'D09'],
  ['D09 copia un inciso y lo cita con la letra de otro', /D09 · y cuando un porqué cita un solo inciso/, (a, d) => { enDatos(d, "de('memoria').porque[1] = 'Inciso g): «Mantener y fomentar las buenas relaciones entre los docentes». (Reglamento, art. 65, inciso g))';"); }, 'D09'],
  ['D09 le arregla una errata al impreso', /D09 · y cuando un porqué cita un solo inciso/, (a, d) => { enDatos(d, "de('puzzle-agujero').porque.col2 = 'Inciso d): «Distribuir el recurso humano en función docente de acuerdo a las necesidades». (Reglamento, art. 65, inciso d))';"); }, 'D09'],
  ['D09 copia un inciso del artículo 64 con otra letra', /D09 · y cuando un porqué cita un solo inciso/, (a, d) => { enDatos(d, "de('asociacion-simple').porque[0] = 'Inciso f): «Enseñar con toda dedicación la letra». (Reglamento, art. 64, inciso f))';"); }, 'D09'],
  ['la guía de D09 pierde un inciso de su lista de trece', /D09 · y cuando un porqué cita un solo inciso/, (a, d) => { d.pagina = cambia(d.pagina, /      <li>«Coordinar el proceso de evaluación permanente de los educandos;»<\/li>\n/, ''); }, 'D09'],
  ['la guía de D09 cambia una palabra de un inciso', /D09 · y cuando un porqué cita un solo inciso/, (a, d) => { d.pagina = cambia(d.pagina, '<li>«Alimentar la información electrónica del centro', '<li>«Actualizar la información electrónica del centro'); }, 'D09'],
  ['la lista de los ocho incisos de D09 cambia de id', /D09 · y cuando un porqué cita un solo inciso/, (a, d) => { d.pagina = cambia(d.pagina, 'id="ocho-funciones"', 'id="las-ocho"'); }, 'D09'],
  ['un porqué de D09 va sin «Reglamento, »', /D09 · cada porqué lleva «Reglamento, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Porque así se ha hecho siempre en los centros de cada municipio.';"); }, 'D09'],
  ['un porqué de D09 nombra el Reglamento sin artículo', /D09 · cada porqué lleva «Reglamento, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Lo dice el Reglamento, en su título de las funciones, con toda claridad.';"); }, 'D09'],
  ['un paso de la secuencia de D09 pierde su cita', /D09 · cada porqué lleva «Reglamento, »/, (a, d) => { enDatos(d, "de('ordenar-elementos').porque[1][2] = 'k) Llevar los libros de registro, que va en tercer lugar.';"); }, 'D09'],
  ['un punto de la exploración de D09 pierde su fuente', /D09 · cada porqué lleva «Reglamento, »/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[3].fuente = 'El inciso k) del artículo 65';"); }, 'D09'],
  ['un bloque firme de la pantalla de D09 pierde su fuente', /D09 · cada porqué lleva «Reglamento, »/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[1].fuente = 'Los incisos del artículo 65';"); }, 'D09'],
  ['en D09 un cierre afirma que el Reglamento tuvo reformas', /D09 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta lo recuerda: el Reglamento tuvo reformas.';"); }, 'D09'],
  ['en D09 un porqué afirma las competencias de quien dirige', /D09 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('identificacion').porque.G += ' Esas son las competencias de quien dirige.';"); }, 'D09'],
  ['en D09 un cierre da por sabido el temario', /D09 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('sopa-letras').cierre = 'Marta cierra la sopa: todo esto entra en el temario.';"); }, 'D09'],
  ['el bloque pendiente de D09 pasa por dato firme', /D09 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[3].pendiente = false;"); }, 'D09'],
  ['el bloque pendiente de D09 cita el Reglamento como fuente', /D09 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[3].fuente = 'Reglamento, art. 71';"); }, 'D09'],
  ['un porqué de D09 califica con «Excelente»', /D09 · los textos de las actividades no felicitan ni regañan/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Excelente: orientar y estimular. (Reglamento, art. 65, inciso c))';"); }, 'D09'],
  ['D09 usa «Excelente» entre comillas, que solo pasa en D14', /D09 · los textos de las actividades no felicitan ni regañan/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta llegó al nivel «Excelente».';"); }, 'D09'],
  ['un enunciado de D09 lleva una marca de grado', /D09 · sin marcas de grado/, (a, d) => { enDatos(d, "de('memoria').enunciado += ' Es para sexto grado.';"); }, 'D09'],
  ['un cierre de D09 tutea', /D09 · se habla de usted/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta separa las tarjetas: ya puedes seguir.';"); }, 'D09'],
  ['una llave de XP de D09 lleva el nombre de D03', /ninguna es de las que ya usa D09/, (a, d) => { enDatos(d, "de('memoria').xp_clave = 'afianza_d03_memoria';"); }, 'D09'],
  ['D09 guarda en la llave de D03', /D09 · guarda en afianza_d09_v1/, (a, d) => { d.propio = cambia(d.propio, "'afianza_d09_v1'", "'afianza_d03_v1'"); }, 'D09'],
  ['el total de secciones de D09 se queda en el de antes', /D09 cuenta la nueva/, (a, d) => { d.contenido = cambia(d.contenido, /const TOTAL_SECTIONS=\d+;/, 'const TOTAL_SECTIONS=14;'); }, 'D09'],
  ['la tolerancia de D09 acepta «ocho» por «trece»', /D09 · las pruebas del encargo/, (a, d) => { enDatos(d, "de('respuesta-escrita').items[0].claves.push(['ocho']);"); }, 'D09'],
  ['D09 acepta «el manual» a secas', /D09 · las pruebas del encargo/, (a, d) => { enDatos(d, "de('respuesta-escrita').items[2].claves.push(['manual']);"); }, 'D09'],
  ['un hueco de D09 acepta «archivo» por «inventario»', /D09 · un hueco perdona una falta/, (a, d) => { enDatos(d, "de('rellenar-huecos').respuestas.huecos['5'].push('archivo');"); }, 'D09'],
  ['un dibujo pequeño de D09 lleva texto', /los dibujos de D09 son propios/, (a, d) => { d.svg['d09-m-orientar.svg'] = cambia(d.svg['d09-m-orientar.svg'], '</svg>', '<text x="8" y="90" font-size="11" font-family="Arial, Helvetica, sans-serif">Norte</text></svg>'); }, 'D09'],
  ['un dibujo pequeño de D09 pasa de 1 KB', /los dibujos de D09 son propios/, (a, d) => { d.svg['d09-a-comites.svg'] = cambia(d.svg['d09-a-comites.svg'], '</svg>', '<!-- ' + 'relleno '.repeat(60) + '--></svg>'); }, 'D09'],
  ['la mesa de D09 cambia de medida', /los dibujos de D09 son propios/, (a, d) => { d.svg['d09-mesa.svg'] = cambia(d.svg['d09-mesa.svg'], 'viewBox="0 0 360 300"', 'viewBox="0 0 360 280"'); }, 'D09'],
  ['un puzzle de D09 pierde una celda', /los dibujos de D09 son propios/, (a, d) => { d.svg['d09-puzzle-datos.svg'] = cambia(d.svg['d09-puzzle-datos.svg'], 'width="114" height="114" rx="14"', 'width="110" height="110" rx="14"'); }, 'D09'],
  ['un dibujo de D09 pierde su aria-label', /los dibujos de D09 son propios/, (a, d) => { d.svg['d09-mesa.svg'] = cambia(d.svg['d09-mesa.svg'], / aria-label="[^"]*"/, ''); }, 'D09'],
  ['un dibujo de D09 trae letra de 9 px', /los dibujos de D09 son propios/, (a, d) => { d.svg['d09-mesa.svg'] = cambia(d.svg['d09-mesa.svg'], 'font-size="16"', 'font-size="9"'); }, 'D09'],
  ['un dibujo de D09 deja de decir su letra en la raíz', /los dibujos de D09 son propios/, (a, d) => { d.svg['d09-archivero.svg'] = cambia(d.svg['d09-archivero.svg'], ' font-family="Arial, Helvetica, sans-serif"', ''); }, 'D09'],
  ['un dibujo de D09 cambia de letra', /los dibujos de D09 son propios/, (a, d) => { d.svg['d09-archivero.svg'] = cambia(d.svg['d09-archivero.svg'], 'font-family="Arial, Helvetica, sans-serif"', 'font-family="Georgia, serif"'); }, 'D09'],
  ['el retrato de Marta en D09 deja de ser el de D01', /los dibujos de D09 son propios/, (a, d) => { d.svg['d09-marta.svg'] = cambia(d.svg['d09-marta.svg'], '</svg>', '<circle cx="4" cy="4" r="2"/></svg>'); }, 'D09'],
  ['D09 pide un dibujo que no está en su carpeta', /D09 · los dibujos que piden los datos/, (a, d) => { delete d.svg['d09-a-himno.svg']; }, 'D09'],
  ['D09 deja de usar los dibujos de la memoria', /D09 · usa los tres/, (a, d) => { enDatos(d, "de('memoria').items.pares.forEach(function (p) { delete p.ia; });"); }, 'D09'],
  ['una tarjeta de la mesa de D09 lleva una letra que no es de ninguna tarjeta', /D09 · cada letra del dibujo de la escena/, (a, d) => { d.svg['d09-mesa.svg'] = cambia(d.svg['d09-mesa.svg'], '>H</text>', '>J</text>'); }, 'D09'],
  ['un cajón del archivero de D09 se corre de su punto', /D09 · cada punto de la exploración cae/, (a, d) => { d.svg['d09-archivero.svg'] = cambia(d.svg['d09-archivero.svg'], '<rect x="46" y="48" width="128" height="68"', '<rect x="46" y="49" width="128" height="68"'); }, 'D09'],
  ['un cajón del archivero de D09 cambia de nombre', /D09 · cada punto de la exploración cae/, (a, d) => { d.svg['d09-archivero.svg'] = cambia(d.svg['d09-archivero.svg'], '>La fuente</text>', '>El origen</text>'); }, 'D09'],
  ['el nombre en dos renglones de un cajón de D09 cambia en el segundo', /D09 · cada punto de la exploración cae/, (a, d) => { d.svg['d09-archivero.svg'] = cambia(d.svg['d09-archivero.svg'], '>electrónica</text>', '>digital</text>'); }, 'D09'],
  ['un punto de la exploración de D09 se sale del centro de su cajón', /D09 · cada punto de la exploración cae/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[0].x = 100;"); }, 'D09'],
  ['D09 deja de cargar una pieza', /D09 · carga la tolerancia/, (a, d) => { d.pagina = cambia(d.pagina, /<script src="\.\.\/\.\.\/js\/afianza\/memoria\.js\?v=\d+"><\/script>/, ''); }, 'D09'],
  ['D09 carga sus datos después de su guion', /D09 · carga la tolerancia/, (a, d) => { const s = /  <script src="js\/afianza-datos\.js\?v=\d+"><\/script>\n/.exec(d.pagina); d.pagina = cambia(d.pagina, s[0], '').replace(/(  <script src="js\/d09-funciones-archivo-propio\.js\?v=\d+"><\/script>\n)/, '$1' + s[0]); }, 'D09'],
  ['la hoja de estilos de D09 va sin sello', /D09 · y su hoja de estilos/, (a, d) => { d.pagina = cambia(d.pagina, /css\/afianza\.css\?v=\d+/, 'css/afianza.css'); }, 'D09'],
  ['la pestaña de Afianza de D09 no va después de Evaluación', /D09 · la sección «Afianza lo aprendido» va después de Evaluación/, (a, d) => { const b = /  <button class="nav-t"[^\n]*data-s="s-afianza"[^\n]*\n/.exec(d.pagina); d.pagina = cambia(d.pagina, b[0], '').replace(/(  <button class="nav-t"[^\n]*data-s="s-tareas"[^\n]*\n)/, b[0] + '$1'); }, 'D09'],
  ['la flecha de Evaluación de D09 se salta la sección', /D09 · la flecha del final de Evaluación lleva a ella/, (a, d) => { d.pagina = cambia(d.pagina, /onclick="go\('s-afianza'\)">\s*<span class="nsb-icon">/, t => t.replace("go('s-afianza')", 'openDiploma()')); }, 'D09'],
  ['D09 monta la sección en la caja de D03', /el guion de D09 la monta/, (a, d) => { d.propio = cambia(d.propio, "getElementById('afianzaD09')", "getElementById('afianzaD03')"); }, 'D09'],
  ['el panel de D09 deja de usar el resumen', /D09 lo usa para decir qué tema repasar/, (a, d) => { d.propio = cambia(d.propio, /MetasAfianza\.resumenPorTema\(/g, 'MetasAfianza.leer('); }, 'D09'],
  ['D09 pierde la sección y sigue en la tabla', /ninguna otra misión carga la sección/, a => { a.misiones['directiva-d09-funciones-archivo'] = 'sin nada'; }],
  /* Lo que D09 estrena (los incisos y las formas de línea de su lista)
     solo lo lee la misión que lo declara: D03 sigue leyendo como antes. */
  ['D03 cita un inciso, que su modelo no lee', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Ley, art. 36, inciso a))';"); }, 'D03'],
  ['una línea de Recursos de D03 se escribe con «y firmas», que solo lee D09', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Ley, art. 14, pág. 10:</strong>', '<li><strong>Ley, art. 14 y firmas, pág. 10:</strong>'); }, 'D03'],
  ['una línea de Recursos de D03 se escribe con columna, que solo lee D09', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Ley, art. 14, pág. 10:</strong>', '<li><strong>Ley, art. 14, pág. 10, columna izquierda:</strong>'); }, 'D03'],
  ['una nota de la cartelera de D03 toma la medida de los cajones de D09', /D03 · cada punto de la exploración cae/, (a, d) => { d.svg['d03-cartelera.svg'] = cambia(d.svg['d03-cartelera.svg'], /width="100" height="94"/, 'width="128" height="68"'); }, 'D03'],
  /* ── D04: tres normas, numerales, incisos por norma y una línea de
     Recursos que solo lista un inciso ── */
  ['D04 cita un artículo que su Recursos no lista', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento General, art. 25)';"); }, 'D04'],
  ['D04 vuelve a dar la página en una cita', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Ley, art. 16, pág. 5)';"); }, 'D04'],
  ['D04 cita un artículo con la norma de otro', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento General, art. 72)';"); }, 'D04'],
  ['D04 cita con el «Reglamento» a secas de D09, que aquí no es ninguna norma', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento, art. 72)';"); }, 'D04'],
  ['D04 cita un numeral que el artículo 7 no tiene', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento de Centros, art. 7, numeral 8)';"); }, 'D04'],
  ['D04 cita un rango de numerales al revés', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento de Centros, art. 7, numerales 7 a 1)';"); }, 'D04'],
  ['D04 cita un rango de numerales que se pasa del último', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento de Centros, art. 7, numerales 5 a 9)';"); }, 'D04'],
  ['D04 cita un numeral de un artículo que no tiene numerales', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Ley, art. 16, numeral 2)';"); }, 'D04'],
  ['D04 le da al Reglamento General el artículo 7 con su numeral, que es del Reglamento de Centros', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento General, art. 7, numeral 2)';"); }, 'D04'],
  ['D04 cita un inciso que el artículo 140 no tiene', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento General, art. 140, inciso d))';"); }, 'D04'],
  ['D04 cita un inciso de un artículo que no tiene incisos', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento de Centros, art. 72, inciso a))';"); }, 'D04'],
  ['D04 le da a la Ley un inciso del artículo 23, que solo los tiene en el Reglamento General', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Ley, art. 23, inciso a))';"); }, 'D04'],
  ['D04 cita el inciso de al lado del que lista su Recursos', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento General, art. 140, inciso a))';"); }, 'D04'],
  ['D04 cita entero el artículo del que su Recursos solo lista un inciso', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento General, art. 140)';"); }, 'D04'],
  ['D04 junta dos citas sin repetir la norma', R_D04, (a, d) => { enDatos(d, "de('exploracion').items.puntos[1].fuente = 'Reglamento de Centros, art. 72; art. 75';"); }, 'D04'],
  ['D04 cita un rango de artículos que se sale de su tramo', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Ley, arts. 44 a 46)';"); }, 'D04'],
  ['D04 nombra una página fuera de una cita', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Véase también la pág. 9.';"); }, 'D04'],
  ['D04 nombra un «art.» fuera de una cita', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Lo repite el art. 17.';"); }, 'D04'],
  ['D04 nombra un numeral con su página fuera de una cita', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Véase el numeral 2, pág. 2.';"); }, 'D04'],
  ['D04 nombra un inciso con su página fuera de una cita', R_D04, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Véase el inciso c), pág. 17.';"); }, 'D04'],
  ['D04 nombra de pasada un numeral que no existe', R_D04, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta separa las tarjetas y repasa el numeral 9.';"); }, 'D04'],
  ['D04 nombra de pasada un inciso que no existe', R_D04, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta separa las tarjetas y repasa el inciso p).';"); }, 'D04'],
  ['D04 le pone numeral al encabezado', R_D04, (a, d) => { enDatos(d, "de('exploracion').items.puntos[0].fuente = 'Ley, encabezado, numeral 1; Ley, art. 45';"); }, 'D04'],
  ['Recursos de D04 deja de listar un artículo que se cita', R_D04, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Reglamento de Centros, arts. 72 y 75, pág. 9:</strong>', '<li><strong>Reglamento de Centros, art. 72, pág. 9:</strong>'); }, 'D04'],
  ['Recursos de D04 cambia un artículo por otro', R_D04, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Ley, arts. 44 y 45, pág. 10:</strong>', '<li><strong>Ley, arts. 43 y 44, pág. 10:</strong>'); }, 'D04'],
  ['Recursos de D04 lista otro inciso del artículo 140', R_D04, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Reglamento General, art. 140, inciso c), pág. 17:</strong>', '<li><strong>Reglamento General, art. 140, inciso b), pág. 17:</strong>'); }, 'D04'],
  ['una línea de Recursos de D04 no se deja leer', R_D04, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Reglamento de Centros, art. 7, pág. 2:</strong>', '<li><strong>Reglamento de Centros, art. 7, en la pág. 2:</strong>'); }, 'D04'],
  ['la lista de tres artículos de Recursos de D04 se escribe como rango con coma', R_D04, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Reglamento General, arts. 22, 23 y 24, pág. 5:</strong>', '<li><strong>Reglamento General, arts. 22, 23 a 24, pág. 5:</strong>'); }, 'D04'],
  ['una línea de Recursos de D04 va en la lista de otra norma', R_D04, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Reglamento General, arts. 145 y 147, pág. 17:</strong>', '<li><strong>Reglamento de Centros, arts. 145 y 147, pág. 17:</strong>'); }, 'D04'],
  ['un dibujo de D04 vuelve a llevar página', R_D04, (a, d) => { d.svg['d04-puzzle-gobierno.svg'] = cambia(d.svg['d04-puzzle-gobierno.svg'], '>art. 45<', '>art. 45, pág. 10<'); }, 'D04'],
  ['un dibujo de D04 nombra un artículo que Recursos no lista', R_D04, (a, d) => { d.svg['d04-puzzle-componentes.svg'] = cambia(d.svg['d04-puzzle-componentes.svg'], '>art. 17<', '>art. 14<'); }, 'D04'],
  ['un dibujo de D04 le da un artículo a otra norma', R_D04, (a, d) => { d.svg['d04-puzzle-gobierno.svg'] = cambia(d.svg['d04-puzzle-gobierno.svg'], '>Centros, art. 72<', '>Centros, art. 45<'); }, 'D04'],
  ['un dibujo de D04 lleva un artículo sin su norma', R_D04, (a, d) => { d.svg['d04-puzzle-dias.svg'] = cambia(d.svg['d04-puzzle-dias.svg'], '>Ley,<', '>Así dice,<'); }, 'D04'],
  ['D04 deja de citar en su página y en sus preguntas los numerales del artículo 7', /y cada numeral que cita, D04 ya lo cita/, (a, d) => { d.pagina = cambia(d.pagina, /Reglamento de Centros, art\. 7, numerales? \d+(?:(?:, | y | a )\d+)*/g, 'Reglamento de Centros, art. 7'); d.contenido = cambia(d.contenido, /Reglamento de Centros, art\. 7, numerales? \d+(?:(?:, | y | a )\d+)*/g, 'Reglamento de Centros, art. 7'); }, 'D04'],
  ['D04 deja de citar en su página y en sus preguntas el inciso c) del artículo 140', /y cada inciso que cita, D04 ya lo cita/, (a, d) => { d.pagina = cambia(d.pagina, /Reglamento General, art\. 140, inciso c\)/g, 'Reglamento General, art. 140'); d.contenido = cambia(d.contenido, /Reglamento General, art\. 140, inciso c\)/g, 'Reglamento General, art. 140'); }, 'D04'],
  ['D04 señala una letra que no es la de ese numeral', R_IMPRESO_D04, (a, d) => { enDatos(d, "de('identificar-elementos').porque['Virtual'] = 'Por la forma de entrega: es la e) del numeral 7. (Reglamento de Centros, art. 7, numeral 7)';"); }, 'D04'],
  ['D04 señala un numeral y cita otro', R_IMPRESO_D04, (a, d) => { enDatos(d, "de('identificar-elementos').porque['Urbanos'] = 'Por su ubicación: es la a) del numeral 2. (Reglamento de Centros, art. 7, numeral 5)';"); }, 'D04'],
  ['un paso de la secuencia de D04 lleva la letra de otro', R_IMPRESO_D04, (a, d) => { enDatos(d, "de('ordenar-elementos').porque[1][2] = 'd) Nocturno. (Reglamento de Centros, art. 7, numeral 5)';"); }, 'D04'],
  ['un paso de la secuencia de D04 abre un numeral que no es el suyo', R_IMPRESO_D04, (a, d) => { enDatos(d, "de('ordenar-elementos').porque[0][1] = '3. Por su ubicación. (Reglamento de Centros, art. 7, numeral 3)';"); }, 'D04'],
  ['D04 copia un numeral con otras palabras', R_IMPRESO_D04, (a, d) => { enDatos(d, "de('identificar-elementos').porque['Urbanos'] = 'Por su ubicación: «Urbanos en zonas seguras» va en el numeral 2. (Reglamento de Centros, art. 7, numeral 2)';"); }, 'D04'],
  ['D04 copia el inciso c) con otras palabras', R_IMPRESO_D04, (a, d) => { enDatos(d, "de('sopa-letras').porque.MAESTROS = 'El inciso c) lo nombra como vía: «mediante el aporte de ideas a través del Consejo de Maestros». (Reglamento General, art. 140, inciso c))';"); }, 'D04'],
  ['la lista de las siete clasificaciones de D04 pierde un numeral', R_IMPRESO_D04, (a, d) => { d.pagina = cambia(d.pagina, /      <li><strong>«Por los educandos que atiende en:»<\/strong>[^\n]*<\/li>\n/, ''); }, 'D04'],
  ['la lista de las siete clasificaciones de D04 cambia de id', R_IMPRESO_D04, (a, d) => { d.pagina = cambia(d.pagina, 'id="siete-clasificaciones"', 'id="las-siete"'); }, 'D04'],
  ['la guía de D04 cambia dos letras del numeral 5', R_IMPRESO_D04, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>«Por la Jornada de Trabajo en:»</strong> a) Matutino; b) Vespertino; c) Nocturno; d) Mixto;', '<li><strong>«Por la Jornada de Trabajo en:»</strong> a) Matutino; b) Vespertino; c) Mixto; d) Nocturno;'); }, 'D04'],
  ['la tarjeta del Consejo de Maestros de D04 cambia una palabra del inciso c)', R_IMPRESO_D04, (a, d) => { d.pagina = cambia(d.pagina, 'mediante el aporte de ideas y sugerencias a través del Consejo de Maestros; Consejo Escolar', 'mediante la entrega de ideas y sugerencias a través del Consejo de Maestros; Consejo Escolar'); }, 'D04'],
  ['la tarjeta del Consejo de Maestros de D04 cambia de id', R_IMPRESO_D04, (a, d) => { d.pagina = cambia(d.pagina, 'id="consejo-de-maestros"', 'id="el-consejo"'); }, 'D04'],
  ['un porqué de D04 va sin su norma', /D04 · cada porqué lleva «Ley, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Porque así se ha hecho siempre en los centros de cada municipio.';"); }, 'D04'],
  ['un porqué de D04 nombra la Ley sin artículo', /D04 · cada porqué lleva «Ley, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Lo dice la Ley, en su capítulo de los niveles, con toda claridad.';"); }, 'D04'],
  ['un paso de la secuencia de D04 pierde su cita', /D04 · cada porqué lleva «Ley, »/, (a, d) => { enDatos(d, "de('ordenar-elementos').porque[1][2] = 'c) Nocturno, que va en tercer lugar.';"); }, 'D04'],
  ['un punto de la exploración de D04 pierde su fuente', /D04 · cada porqué lleva «Ley, »/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[3].fuente = 'El inciso c) del artículo 140';"); }, 'D04'],
  ['un bloque firme de la pantalla de D04 pierde su fuente', /D04 · cada porqué lleva «Ley, »/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[1].fuente = 'Las dos frases de la gratuidad';"); }, 'D04'],
  ['en D04 un cierre afirma que la Ley tuvo reformas', /D04 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta lo recuerda: la Ley tuvo reformas.';"); }, 'D04'],
  ['en D04 un porqué afirma que un artículo sigue vigente', /D04 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('identificacion').porque.G += ' Ese artículo sigue vigente.';"); }, 'D04'],
  ['en D04 un cierre da por sabido el temario', /D04 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('sopa-letras').cierre = 'Marta cierra la sopa: todo esto entra en el temario.';"); }, 'D04'],
  ['el bloque pendiente de D04 pasa por dato firme', /D04 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[3].pendiente = false;"); }, 'D04'],
  ['el bloque pendiente de D04 cita la Ley como fuente', /D04 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[3].fuente = 'Ley, art. 7';"); }, 'D04'],
  ['un porqué de D04 califica con «Excelente»', /D04 · los textos de las actividades no felicitan ni regañan/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Excelente: cuatro, cinco y seis años. (Ley, art. 21)';"); }, 'D04'],
  ['D04 usa «Excelente» entre comillas, que solo pasa en D14', /D04 · los textos de las actividades no felicitan ni regañan/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta llegó al nivel «Excelente».';"); }, 'D04'],
  ['un enunciado de D04 lleva una marca de grado', /D04 · sin marcas de grado/, (a, d) => { enDatos(d, "de('memoria').enunciado += ' Es para sexto grado.';"); }, 'D04'],
  ['un cierre de D04 tutea', /D04 · se habla de usted/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta separa las tarjetas: ya puedes seguir.';"); }, 'D04'],
  ['una llave de XP de D04 lleva el nombre de D09', /ninguna es de las que ya usa D04/, (a, d) => { enDatos(d, "de('memoria').xp_clave = 'afianza_d09_memoria';"); }, 'D04'],
  ['D04 guarda en la llave de D09', /D04 · guarda en afianza_d04_v1/, (a, d) => { d.propio = cambia(d.propio, "'afianza_d04_v1'", "'afianza_d09_v1'"); }, 'D04'],
  ['el total de secciones de D04 se queda en el de antes', /D04 cuenta la nueva/, (a, d) => { d.contenido = cambia(d.contenido, /const TOTAL_SECTIONS=\d+;/, 'const TOTAL_SECTIONS=14;'); }, 'D04'],
  ['la tolerancia de D04 acepta «cien» por «doscientos»', /D04 · las pruebas del encargo/, (a, d) => { enDatos(d, "de('respuesta-escrita').items[0].claves.push(['cien']);"); }, 'D04'],
  ['D04 acepta «el presupuesto anual» por lo que la Ley pone a cargo de la Dirección', /D04 · las pruebas del encargo/, (a, d) => { enDatos(d, "de('respuesta-escrita').items[1].claves.push(['presupuesto']);"); }, 'D04'],
  ['D04 acepta el Reglamento General por el de los Educandos', /D04 · las pruebas del encargo/, (a, d) => { enDatos(d, "de('respuesta-escrita').items[2].claves.push(['general']);"); }, 'D04'],
  ['un hueco de D04 acepta «penal» por «civil»', /D04 · un hueco perdona una falta/, (a, d) => { enDatos(d, "de('rellenar-huecos').respuestas.huecos['5'].push('penal');"); }, 'D04'],
  ['un dibujo pequeño de D04 lleva texto', /los dibujos de D04 son propios/, (a, d) => { d.svg['d04-m-basica.svg'] = cambia(d.svg['d04-m-basica.svg'], '</svg>', '<text x="8" y="90" font-size="11" font-family="Arial, Helvetica, sans-serif">Nueve</text></svg>'); }, 'D04'],
  ['un dibujo pequeño de D04 pasa de 1 KB', /los dibujos de D04 son propios/, (a, d) => { d.svg['d04-a-frontera.svg'] = cambia(d.svg['d04-a-frontera.svg'], '</svg>', '<!-- ' + 'relleno '.repeat(80) + '--></svg>'); }, 'D04'],
  ['la cartelera de D04 cambia de medida', /los dibujos de D04 son propios/, (a, d) => { d.svg['d04-cartelera.svg'] = cambia(d.svg['d04-cartelera.svg'], 'viewBox="0 0 360 300"', 'viewBox="0 0 360 280"'); }, 'D04'],
  ['un puzzle de D04 pierde una celda', /los dibujos de D04 son propios/, (a, d) => { d.svg['d04-puzzle-dias.svg'] = cambia(d.svg['d04-puzzle-dias.svg'], 'width="114" height="114" rx="14"', 'width="110" height="110" rx="14"'); }, 'D04'],
  ['un dibujo de D04 pierde su aria-label', /los dibujos de D04 son propios/, (a, d) => { d.svg['d04-cartelera.svg'] = cambia(d.svg['d04-cartelera.svg'], / aria-label="[^"]*"/, ''); }, 'D04'],
  ['un dibujo de D04 trae letra de 9 px', /los dibujos de D04 son propios/, (a, d) => { d.svg['d04-cartelera.svg'] = cambia(d.svg['d04-cartelera.svg'], 'font-size="16"', 'font-size="9"'); }, 'D04'],
  ['un dibujo de D04 deja de decir su letra en la raíz', /los dibujos de D04 son propios/, (a, d) => { d.svg['d04-centro.svg'] = cambia(d.svg['d04-centro.svg'], ' font-family="Arial, Helvetica, sans-serif"', ''); }, 'D04'],
  ['un dibujo de D04 cambia de letra', /los dibujos de D04 son propios/, (a, d) => { d.svg['d04-centro.svg'] = cambia(d.svg['d04-centro.svg'], 'font-family="Arial, Helvetica, sans-serif"', 'font-family="Georgia, serif"'); }, 'D04'],
  ['el retrato de Marta en D04 deja de ser el de D01', /los dibujos de D04 son propios/, (a, d) => { d.svg['d04-marta.svg'] = cambia(d.svg['d04-marta.svg'], '</svg>', '<circle cx="4" cy="4" r="2"/></svg>'); }, 'D04'],
  ['D04 pide un dibujo que no está en su carpeta', /D04 · los dibujos que piden los datos/, (a, d) => { delete d.svg['d04-a-herradura.svg']; }, 'D04'],
  ['D04 deja de usar los dibujos de la memoria', /D04 · usa los tres/, (a, d) => { enDatos(d, "de('memoria').items.pares.forEach(function (p) { delete p.ia; });"); }, 'D04'],
  ['una nota de la cartelera de D04 lleva una letra que no es de ninguna tarjeta', /D04 · cada letra del dibujo de la escena/, (a, d) => { d.svg['d04-cartelera.svg'] = cambia(d.svg['d04-cartelera.svg'], '>H</text>', '>J</text>'); }, 'D04'],
  ['una puerta de la fachada de D04 se corre de su punto', /D04 · cada punto de la exploración cae/, (a, d) => { d.svg['d04-centro.svg'] = cambia(d.svg['d04-centro.svg'], '<rect x="22" y="110" width="96" height="80"', '<rect x="22" y="111" width="96" height="80"'); }, 'D04'],
  ['una puerta de la fachada de D04 cambia de nombre', /D04 · cada punto de la exploración cae/, (a, d) => { d.svg['d04-centro.svg'] = cambia(d.svg['d04-centro.svg'], '>Maestros</text>', '>Docentes</text>'); }, 'D04'],
  ['un punto de la exploración de D04 se sale del centro de su puerta', /D04 · cada punto de la exploración cae/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[0].x = 100;"); }, 'D04'],
  ['D04 deja de cargar una pieza', /D04 · carga la tolerancia/, (a, d) => { d.pagina = cambia(d.pagina, /<script src="\.\.\/\.\.\/js\/afianza\/memoria\.js\?v=\d+"><\/script>/, ''); }, 'D04'],
  ['D04 carga sus datos después de su guion', /D04 · carga la tolerancia/, (a, d) => { const s = /  <script src="js\/afianza-datos\.js\?v=\d+"><\/script>\n/.exec(d.pagina); d.pagina = cambia(d.pagina, s[0], '').replace(/(  <script src="js\/d04-ley-fundamental-propio\.js\?v=\d+"><\/script>\n)/, '$1' + s[0]); }, 'D04'],
  ['la hoja de estilos de D04 va sin sello', /D04 · y su hoja de estilos/, (a, d) => { d.pagina = cambia(d.pagina, /css\/afianza\.css\?v=\d+/, 'css/afianza.css'); }, 'D04'],
  ['la pestaña de Afianza de D04 no va después de Evaluación', /D04 · la sección «Afianza lo aprendido» va después de Evaluación/, (a, d) => { const b = /  <button class="nav-t"[^\n]*data-s="s-afianza"[^\n]*\n/.exec(d.pagina); d.pagina = cambia(d.pagina, b[0], '').replace(/(  <button class="nav-t"[^\n]*data-s="s-tareas"[^\n]*\n)/, b[0] + '$1'); }, 'D04'],
  ['la flecha de Evaluación de D04 se salta la sección', /D04 · la flecha del final de Evaluación lleva a ella/, (a, d) => { d.pagina = cambia(d.pagina, /onclick="go\('s-afianza'\)">\s*<span class="nsb-icon">/, t => t.replace("go('s-afianza')", 'openDiploma()')); }, 'D04'],
  ['D04 monta la sección en la caja de D09', /el guion de D04 la monta/, (a, d) => { d.propio = cambia(d.propio, "getElementById('afianzaD04')", "getElementById('afianzaD09')"); }, 'D04'],
  ['el panel de D04 deja de usar el resumen', /D04 lo usa para decir qué tema repasar/, (a, d) => { d.propio = cambia(d.propio, /MetasAfianza\.resumenPorTema\(/g, 'MetasAfianza.leer('); }, 'D04'],
  ['D04 pierde la sección y sigue en la tabla', /ninguna otra misión carga la sección/, a => { a.misiones['directiva-d04-ley-fundamental'] = 'sin nada'; }],
  /* ── D13: un documento por apartados, sin página, con dos apoyos ── */
  ['D13 cita un apartado que existe pero que su Recursos no lista', R_D13, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (CNB, 2.7)';"); }, 'D13'],
  ['D13 cita un apartado que no existe', R_D13, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (CNB, 2.9.4)';"); }, 'D13'],
  ['D13 cita un inciso que el apartado 2.4 no tiene', R_D13, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (CNB, 2.4, inciso l))';"); }, 'D13'],
  ['D13 cita un inciso de un apartado que no tiene incisos', R_D13, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (CNB, 2.9, inciso a))';"); }, 'D13'],
  ['D13 cita un rango de incisos al revés', R_D13, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (CNB, 2.5, incisos l) a a))';"); }, 'D13'],
  ['D13 deja colarse una página en una cita', R_D13, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (CNB, 2.1, pág. 13)';"); }, 'D13'],
  ['D13 deja colarse una hoja en la cita de un apoyo', R_D13, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Ley Fundamental de Educación, art. 90, numeral 1), hoja 15)';"); }, 'D13'],
  ['D13 junta dos citas sin repetir el documento', R_D13, (a, d) => { enDatos(d, "de('exploracion').items.puntos[1].fuente = 'CNB, 2.6.1; 2.6.2';"); }, 'D13'],
  ['D13 junta dos apartados en una sola cita, que su forma no lee', R_D13, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (CNB, 2.10 y 2.11)';"); }, 'D13'],
  ['D13 cita un apartado de la Versión Sintetizada que su lista de apoyos no trae', R_D13, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Versión Sintetizada, apartado 4)';"); }, 'D13'],
  ['D13 cita otro numeral del artículo 90', R_D13, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Ley Fundamental de Educación, art. 90, numeral 2))';"); }, 'D13'],
  ['D13 cita las referencias bibliográficas, que no van aparte', /D13 · cada porqué lleva «CNB, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (CNB, referencias bibliográficas)';"); }, 'D13'],
  ['D13 nombra una página fuera de una cita', R_D13, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Véase también la pág. 9.';"); }, 'D13'],
  ['D13 nombra una hoja fuera de una cita', R_D13, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta separa las tarjetas y abre la hoja 19.';"); }, 'D13'],
  ['D13 nombra un «art.» fuera de una cita', R_D13, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Lo repite el art. 17.';"); }, 'D13'],
  ['D13 nombra de pasada un apartado que no existe', R_D13, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta separa las tarjetas y repasa el 2.9.4.';"); }, 'D13'],
  ['D13 nombra de pasada un apartado que su Recursos no lista', R_D13, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta separa las tarjetas y repasa el apartado 2.7.';"); }, 'D13'],
  ['D13 nombra de pasada un inciso que no existe', R_D13, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta separa las tarjetas y repasa el inciso p).';"); }, 'D13'],
  ['D13 nombra de pasada una letra que su apartado no tiene', R_D13, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta separa las tarjetas: es el l) del 2.4.';"); }, 'D13'],
  ['D13 nombra de pasada un numeral que no existe', R_D13, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta separa las tarjetas y repasa el numeral 3.';"); }, 'D13'],
  ['D13 nombra de pasada un apartado de la Versión Sintetizada que no está en sus apoyos', R_D13, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta separa las tarjetas y repasa el apartado 4.';"); }, 'D13'],
  ['una línea de Recursos de D13 deja de listar un apartado que se cita', R_D13, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>CNB, 2.9, pág. 20 impresa, hoja 21 del PDF:</strong>', '<li><strong>CNB, 2.7, pág. 19 impresa, hoja 20 del PDF:</strong>'); }, 'D13'],
  ['una línea de Recursos de D13 no se deja leer', R_D13, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>CNB, 2.9, pág. 20 impresa, hoja 21 del PDF:</strong>', '<li><strong>CNB, 2.9, en la pág. 20 impresa, hoja 21 del PDF:</strong>'); }, 'D13'],
  ['la lista de apoyos de D13 deja de traer el artículo 90', R_D13, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Ley Fundamental de Educación, art. 90, numeral 1), hoja 15 del PDF:</strong>', '<li><strong>Ley Fundamental de Educación, art. 91, hoja 15 del PDF:</strong>'); }, 'D13'],
  ['la lista de apoyos de D13 deja de traer un apartado de la Versión Sintetizada que se cita', R_D13, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Versión Sintetizada, apartado 8, págs. 8 y 9:</strong>', '<li><strong>Versión Sintetizada, apartado 4, pág. 5:</strong>'); }, 'D13'],
  ['un dibujo de puzzle de D13 lleva otro apartado, que no existe', R_D13, (a, d) => { d.svg['d13-puzzle-ambitos.svg'] = cambia(d.svg['d13-puzzle-ambitos.svg'], '>CNB, 2.9.2<', '>CNB, 2.9.4<'); }, 'D13'],
  ['un dibujo de puzzle de D13 lleva página', R_D13, (a, d) => { d.svg['d13-puzzle-ambitos.svg'] = cambia(d.svg['d13-puzzle-ambitos.svg'], '>CNB, 2.9.1<', '>CNB, 2.9.1, pág. 20<'); }, 'D13'],
  ['un dibujo de puzzle de D13 rotula un eje con un apartado que no existe', R_D13, (a, d) => { d.svg['d13-puzzle-ejes.svg'] = cambia(d.svg['d13-puzzle-ejes.svg'], '>3.3.3<', '>3.3.4<'); }, 'D13'],
  ['la cita textual del 2.9.1 se cita en D13 como del 2.9.2', R_IMPRESO_D13, (a, d) => { enDatos(d, "var p = de('puzzle-doble').porque; if (p['4'].indexOf('(CNB, 2.9.1)') < 0) throw new Error('sin la cita'); p['4'] = p['4'].replace('(CNB, 2.9.1)', '(CNB, 2.9.2)');"); }, 'D13'],
  ['D13 copia una política con otras palabras', R_IMPRESO_D13, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Correlación intersectorial: «Involucra a otras secretarías del Estado». (CNB, 2.6.1)';"); }, 'D13'],
  ['la página de D13 deja de imprimir el 2.9.1 con su número delante', R_IMPRESO_D13, (a, d) => { d.pagina = cambia(d.pagina, '<div class="t-art">2.9.1 Nacional</div>', '<div class="t-art">Nacional</div>'); }, 'D13'],
  ['la página de D13 cambia una palabra del 2.9.1', R_IMPRESO_D13, (a, d) => { d.pagina = cambia(d.pagina, '<div class="t-art">2.9.1 Nacional</div><div class="t-info">«porque aplica los elementos establecidos', '<div class="t-art">2.9.1 Nacional</div><div class="t-info">«porque aplica los elementos previstos'); }, 'D13'],
  ['un porqué de D13 va sin su cita', /D13 · cada porqué lleva «CNB, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Porque así se ha hecho siempre en los centros de cada municipio.';"); }, 'D13'],
  ['un porqué de D13 nombra el CNB sin apartado', /D13 · cada porqué lleva «CNB, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Lo dice el CNB, en su capítulo de las políticas, con toda claridad.';"); }, 'D13'],
  ['un porqué de D13 cita con el modelo de otra misión', /D13 · cada porqué lleva «CNB, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Ley, art. 16)';"); }, 'D13'],
  ['un paso de la secuencia de D13 pierde su cita', /D13 · cada porqué lleva «CNB, »/, (a, d) => { enDatos(d, "de('ordenar-elementos').porque[0][2] = 'c. Determinación de las necesidades, que va en tercer lugar.';"); }, 'D13'],
  ['un punto de la exploración de D13 pierde su fuente', /D13 · cada porqué lleva «CNB, »/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[3].fuente = 'El capítulo de la ejecución curricular';"); }, 'D13'],
  ['un bloque firme de la pantalla de D13 pierde su fuente', /D13 · cada porqué lleva «CNB, »/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[1].fuente = 'El aviso de la ley derogada';"); }, 'D13'],
  ['en D13 un cierre afirma que hay un CNB posterior', /D13 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta lo recuerda: hay un CNB posterior.';"); }, 'D13'],
  ['en D13 un porqué afirma que un apartado sigue vigente', /D13 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('identificacion').porque.G += ' Ese apartado sigue vigente.';"); }, 'D13'],
  ['en D13 un cierre da por sabido el temario', /D13 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('sopa-letras').cierre = 'Marta cierra la sopa: todo esto entra en el temario.';"); }, 'D13'],
  ['el bloque pendiente de D13 pasa por dato firme', /D13 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[3].pendiente = false;"); }, 'D13'],
  ['el bloque pendiente de D13 cita el CNB como fuente', /D13 · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[3].fuente = 'CNB, 2.1';"); }, 'D13'],
  ['un porqué de D13 califica con «Excelente»', /D13 · los textos de las actividades no felicitan ni regañan/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Excelente: son seis políticas. (CNB, 2.6)';"); }, 'D13'],
  ['D13 usa «Excelente» entre comillas, que solo pasa en D14', /D13 · los textos de las actividades no felicitan ni regañan/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta llegó al nivel «Excelente».';"); }, 'D13'],
  ['un enunciado de D13 lleva una marca de grado', /D13 · sin marcas de grado/, (a, d) => { enDatos(d, "de('memoria').enunciado += ' Es para sexto grado.';"); }, 'D13'],
  ['un cierre de D13 tutea', /D13 · se habla de usted/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta separa las tarjetas: ya puedes seguir.';"); }, 'D13'],
  ['una llave de XP de D13 lleva el nombre de D04', /ninguna es de las que ya usa D13/, (a, d) => { enDatos(d, "de('memoria').xp_clave = 'afianza_d04_memoria';"); }, 'D13'],
  ['D13 guarda en la llave de D04', /D13 · guarda en afianza_d13_v1/, (a, d) => { d.propio = cambia(d.propio, "'afianza_d13_v1'", "'afianza_d04_v1'"); }, 'D13'],
  ['el total de secciones de D13 se queda en el de antes', /D13 cuenta la nueva/, (a, d) => { d.contenido = cambia(d.contenido, /const TOTAL_SECTIONS=\d+;/, 'const TOTAL_SECTIONS=14;'); }, 'D13'],
  ['la primera respuesta escrita de D13 pierde su «rechaza»: pasa «de la supervisión de la gestión educativa»', /D13 · las pruebas del encargo/, (a, d) => { d.datos = cambia(d.datos, '"rechaza":["normativa","supervision"]', '"rechaza":[]'); }, 'D13'],
  ['la tolerancia de D13 acepta «cuatro» por «once»', /D13 · las pruebas del encargo/, (a, d) => { d.datos = cambia(d.datos, '"rechaza":["4","cuatro","12","doce"]', '"rechaza":["12","doce"]'); d.datos = cambia(d.datos, '"claves":[["11"],["once"]]', '"claves":[["11"],["once"],["cuatro"]]'); }, 'D13'],
  ['D13 acepta «en el horario» por «en el aula»', /D13 · las pruebas del encargo/, (a, d) => { enDatos(d, "de('respuesta-escrita').items[2].rechaza = []; de('respuesta-escrita').items[2].claves.push(['horario']);"); }, 'D13'],
  ['un hueco de D13 acepta «meta» por «medida»', /D13 · un hueco perdona una falta/, (a, d) => { enDatos(d, "de('rellenar-huecos').respuestas.huecos['5'].push('meta');"); }, 'D13'],
  ['un dibujo pequeño de D13 lleva texto', /los dibujos de D13 son propios/, (a, d) => { d.svg['d13-a-basica.svg'] = cambia(d.svg['d13-a-basica.svg'], '</svg>', '<text x="8" y="90" font-size="11" font-family="Arial, Helvetica, sans-serif">Nueve</text></svg>'); }, 'D13'],
  ['un dibujo pequeño de D13 pasa de 1 KB', /los dibujos de D13 son propios/, (a, d) => { d.svg['d13-m-pobreza.svg'] = cambia(d.svg['d13-m-pobreza.svg'], '</svg>', '<!-- ' + 'relleno '.repeat(80) + '--></svg>'); }, 'D13'],
  ['la cartelera de D13 cambia de medida', /los dibujos de D13 son propios/, (a, d) => { d.svg['d13-cartelera.svg'] = cambia(d.svg['d13-cartelera.svg'], 'viewBox="0 0 360 300"', 'viewBox="0 0 360 280"'); }, 'D13'],
  ['un puzzle de D13 pierde una celda', /los dibujos de D13 son propios/, (a, d) => { d.svg['d13-puzzle-cnb.svg'] = cambia(d.svg['d13-puzzle-cnb.svg'], 'width="114" height="114" rx="14"', 'width="110" height="110" rx="14"'); }, 'D13'],
  ['un dibujo de D13 pierde su aria-label', /los dibujos de D13 son propios/, (a, d) => { d.svg['d13-cartelera.svg'] = cambia(d.svg['d13-cartelera.svg'], / aria-label="[^"]*"/, ''); }, 'D13'],
  ['un dibujo de D13 trae letra de 9 px', /los dibujos de D13 son propios/, (a, d) => { d.svg['d13-cartelera.svg'] = cambia(d.svg['d13-cartelera.svg'], 'font-size="16"', 'font-size="9"'); }, 'D13'],
  ['un dibujo de D13 cambia de letra', /los dibujos de D13 son propios/, (a, d) => { d.svg['d13-ejecucion.svg'] = cambia(d.svg['d13-ejecucion.svg'], 'font-family="Arial, Helvetica, sans-serif"', 'font-family="Georgia, serif"'); }, 'D13'],
  ['el retrato de Marta en D13 deja de ser el de D01', /los dibujos de D13 son propios/, (a, d) => { d.svg['d13-marta.svg'] = cambia(d.svg['d13-marta.svg'], '</svg>', '<circle cx="4" cy="4" r="2"/></svg>'); }, 'D13'],
  ['D13 pide un dibujo que no está en su carpeta', /D13 · los dibujos que piden los datos/, (a, d) => { delete d.svg['d13-a-media.svg']; }, 'D13'],
  ['D13 deja de usar los dibujos de la memoria', /D13 · usa los tres/, (a, d) => { enDatos(d, "de('memoria').items.pares.forEach(function (p) { delete p.ia; });"); }, 'D13'],
  ['una nota de la cartelera de D13 lleva una letra que no es de ninguna tarjeta', /D13 · cada letra del dibujo de la escena/, (a, d) => { d.svg['d13-cartelera.svg'] = cambia(d.svg['d13-cartelera.svg'], '>H</text>', '>J</text>'); }, 'D13'],
  ['una nota del esquema de D13 se corre de su punto', /D13 · cada punto de la exploración cae/, (a, d) => { d.svg['d13-ejecucion.svg'] = cambia(d.svg['d13-ejecucion.svg'], '<rect x="22" y="70" width="96" height="80"', '<rect x="22" y="71" width="96" height="80"'); }, 'D13'],
  ['una nota del esquema de D13 cambia de nombre', /D13 · cada punto de la exploración cae/, (a, d) => { d.svg['d13-ejecucion.svg'] = cambia(d.svg['d13-ejecucion.svg'], '>Nivel central</text>', '>Nivel nacional</text>'); }, 'D13'],
  ['un punto de la exploración de D13 se sale del centro de su nota', /D13 · cada punto de la exploración cae/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[0].x = 100;"); }, 'D13'],
  ['D13 deja de cargar una pieza', /D13 · carga la tolerancia/, (a, d) => { d.pagina = cambia(d.pagina, /<script src="\.\.\/\.\.\/js\/afianza\/memoria\.js\?v=\d+"><\/script>/, ''); }, 'D13'],
  ['D13 carga sus datos después de su guion', /D13 · carga la tolerancia/, (a, d) => { const s = /  <script src="js\/afianza-datos\.js\?v=\d+"><\/script>\n/.exec(d.pagina); d.pagina = cambia(d.pagina, s[0], '').replace(/(  <script src="js\/d13-cnb-propio\.js\?v=\d+"><\/script>\n)/, '$1' + s[0]); }, 'D13'],
  ['la hoja de estilos de D13 va sin sello', /D13 · y su hoja de estilos/, (a, d) => { d.pagina = cambia(d.pagina, /css\/afianza\.css\?v=\d+/, 'css/afianza.css'); }, 'D13'],
  ['la pestaña de Afianza de D13 no va después de Evaluación', /D13 · la sección «Afianza lo aprendido» va después de Evaluación/, (a, d) => { const b = /  <button class="nav-t"[^\n]*data-s="s-afianza"[^\n]*\n/.exec(d.pagina); d.pagina = cambia(d.pagina, b[0], '').replace(/(  <button class="nav-t"[^\n]*data-s="s-tareas"[^\n]*\n)/, b[0] + '$1'); }, 'D13'],
  ['la flecha de Evaluación de D13 se salta la sección', /D13 · la flecha del final de Evaluación lleva a ella/, (a, d) => { d.pagina = cambia(d.pagina, /onclick="go\('s-afianza'\)">\s*<span class="nsb-icon">/, t => t.replace("go('s-afianza')", 'openDiploma()')); }, 'D13'],
  ['D13 monta la sección en la caja de D04', /el guion de D13 la monta/, (a, d) => { d.propio = cambia(d.propio, "getElementById('afianzaD13')", "getElementById('afianzaD04')"); }, 'D13'],
  ['el panel de D13 deja de usar el resumen', /D13 lo usa para decir qué tema repasar/, (a, d) => { d.propio = cambia(d.propio, /MetasAfianza\.resumenPorTema\(/g, 'MetasAfianza.leer('); }, 'D13'],
  ['D13 pierde la sección y sigue en la tabla', /ninguna otra misión carga la sección/, a => { a.misiones['directiva-d13-cnb'] = 'sin nada'; }],
  /* ── PEC: una guía por pasos y partes, sin página ── */
  ['el PEC cita un paso que la guía no tiene', R_PEC, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice la guía. (Guía del PEC (2008), Paso 8)';"); }, 'PEC'],
  ['el PEC cita una parte que la guía no tiene', R_PEC, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice la guía. (Guía del PEC (2008), Bibliografía)';"); }, 'PEC'],
  ['Recursos del PEC deja de nombrar el Glosario, que se cita', R_PEC, (a, d) => { d.pagina = cambia(d.pagina, /\n *<li><strong>Glosario, pág\. 56:<\/strong>[^\n]*/, ''); }, 'PEC'],
  ['al PEC se le cuela una página en una cita', R_PEC, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice la guía. (Guía del PEC (2008), Paso 2, pág. 13)';"); }, 'PEC'],
  ['al PEC se le cuela una hoja en una cita', R_PEC, (a, d) => { enDatos(d, "de('exploracion').items.puntos[1].fuente = 'Guía del PEC (2008), Paso 2, hoja 15';"); }, 'PEC'],
  ['el PEC cita «paso 4» con minúscula', R_PEC, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice la guía. (Guía del PEC (2008), paso 4)';"); }, 'PEC'],
  ['el PEC junta dos partes con coma en vez de punto y coma', R_PEC, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice la guía. (Guía del PEC (2008), Paso 2, Anexo)';"); }, 'PEC'],
  ['el PEC cita un tramo de pasos, que su forma no lee', R_PEC, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice la guía. (Guía del PEC (2008), Pasos 4 a 7)';"); }, 'PEC'],
  ['un porqué del PEC nombra la guía sin su año ni su parte', R_PEC, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Lo repite la Guía del PEC en otro lado.';"); }, 'PEC'],
  ['un porqué del PEC copia la guía con otras palabras', R_IMPRESO_PEC, (a, d) => { enDatos(d, "var p = de('puzzle-agujero').porque; if (p.col1.indexOf('aunque se revisa anualmente') < 0) throw new Error('sin la cita'); p.col1 = p.col1.replace('aunque se revisa anualmente', 'aunque se revisa cada año');"); }, 'PEC'],
  ['la página del PEC cambia una palabra de lo que un porqué copia', R_IMPRESO_PEC, (a, d) => { d.pagina = cambia(d.pagina, 'aunque <strong>se revisa anualmente</strong>', 'aunque <strong>se revisa cada año</strong>'); }, 'PEC'],
  ['lo que un porqué del PEC copia solo queda en Recursos', R_IMPRESO_PEC, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'La lista dice «para qué es la guía y la metodología de investigación acción» y nada más. (Guía del PEC (2008), Introducción)';"); }, 'PEC'],
  ['un dibujo de puzzle del PEC lleva otra parte, que no existe', R_PEC, (a, d) => { d.svg['pec-puzzle-fases.svg'] = cambia(d.svg['pec-puzzle-fases.svg'], '>Paso 7<', '>Paso 9<'); }, 'PEC'],
  ['un dibujo de puzzle del PEC lleva una parte que el porqué de su pieza no cita', R_PEC, (a, d) => { d.svg['pec-puzzle-fases.svg'] = cambia(d.svg['pec-puzzle-fases.svg'], '>Paso 7<', '>Paso 6<'); }, 'PEC'],
  ['un dibujo de puzzle del PEC lleva página', R_PEC, (a, d) => { d.svg['pec-puzzle-fases.svg'] = cambia(d.svg['pec-puzzle-fases.svg'], '>Paso 7<', '>Paso 7, pág. 53<'); }, 'PEC'],
  ['un dibujo de puzzle del PEC escribe su parte con minúscula', R_PEC, (a, d) => { d.svg['pec-puzzle-estrategias.svg'] = cambia(d.svg['pec-puzzle-estrategias.svg'], '>Paso 4<', '>paso 4<'); }, 'PEC'],
  ['una pieza de abajo de un puzzle del PEC pierde el renglón de su parte', R_PEC, (a, d) => { d.svg['pec-puzzle-proyectos.svg'] = cambia(d.svg['pec-puzzle-proyectos.svg'], />Paso 6<\/text>/, '></text>'); }, 'PEC'],
  ['una línea de Recursos del PEC no se deja leer', R_PEC, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Paso 4, págs. 27 a 29:</strong>', '<li><strong>Paso 4, en las págs. 27 a 29:</strong>'); }, 'PEC'],
  ['una línea de Recursos del PEC nombra un paso que la guía no tiene', R_PEC, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Paso 4, págs. 27 a 29:</strong>', '<li><strong>Paso 8, págs. 27 a 29:</strong>'); }, 'PEC'],
  ['el PEC nombra una página fuera de una cita', R_PEC, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Véase también la pág. 13.';"); }, 'PEC'],
  ['el PEC nombra una hoja fuera de una cita', R_PEC, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta reparte el trabajo y abre la hoja 15.';"); }, 'PEC'],
  ['el PEC nombra de pasada un paso que no existe', R_PEC, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta reparte el trabajo y repasa el Paso 8.';"); }, 'PEC'],
  ['el PEC escribe de pasada «paso 2» con minúscula', R_PEC, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta reparte el trabajo y repasa el paso 2.';"); }, 'PEC'],
  ['un porqué del PEC nombra un año que no es el de la guía', R_PEC, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Así se hacía en 2015.';"); }, 'PEC'],
  ['un porqué del PEC nombra el Reglamento General', R_PEC, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Lo repite el Reglamento General.';"); }, 'PEC'],
  ['un porqué del PEC nombra un «art.»', R_PEC, (a, d) => { enDatos(d, "de('memoria').porque[0] += ' Lo repite el art. 17.';"); }, 'PEC'],
  ['un porqué del PEC va sin su cita', R_LLEVA_PEC, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Porque así se ha hecho siempre en los centros de cada municipio.';"); }, 'PEC'],
  ['un porqué del PEC cita con el modelo de otra misión', R_LLEVA_PEC, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (CNB, 2.1)';"); }, 'PEC'],
  ['un paso de la secuencia del PEC pierde su cita', R_LLEVA_PEC, (a, d) => { enDatos(d, "de('ordenar-elementos').porque[0][2] = 'Paso 3: Visión, Misión y Principios de Gestión, que va en tercer lugar.';"); }, 'PEC'],
  ['un punto de la exploración del PEC pierde su fuente', R_LLEVA_PEC, (a, d) => { enDatos(d, "de('exploracion').items.puntos[3].fuente = 'El arranque de la guía';"); }, 'PEC'],
  ['un bloque firme de la pantalla del PEC pierde su fuente', R_LLEVA_PEC, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[1].fuente = 'Lo impreso, tal como está';"); }, 'PEC'],
  ['en el PEC un cierre afirma que hay una edición más reciente', /PEC · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta lo recuerda: hay una edición más reciente.';"); }, 'PEC'],
  ['en el PEC un porqué da por sabida la guía del PCC', /PEC · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('identificacion').porque.A += ' Lo detalla la guía del PCC.';"); }, 'PEC'],
  ['en el PEC un cierre da por sabido el temario', /PEC · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('sopa-letras').cierre = 'Marta cierra la sopa: todo esto entra en el temario.';"); }, 'PEC'],
  ['el bloque pendiente del PEC pasa por dato firme', /PEC · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[3].pendiente = false;"); }, 'PEC'],
  ['el bloque pendiente del PEC cita la guía como fuente', /PEC · lo pendiente de fuente oficial/, (a, d) => { enDatos(d, "de('pantalla-informacion').items.bloques[3].fuente = 'Guía del PEC (2008), Paso 1';"); }, 'PEC'],
  ['un porqué del PEC califica con «Excelente»', /PEC · los textos de las actividades no felicitan ni regañan/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Excelente: son seis equipos. (Guía del PEC (2008), Paso 2)';"); }, 'PEC'],
  ['el PEC usa «Excelente» entre comillas, que solo pasa en D14', /PEC · los textos de las actividades no felicitan ni regañan/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta llegó al nivel «Excelente».';"); }, 'PEC'],
  ['un enunciado del PEC lleva una marca de grado', /PEC · sin marcas de grado/, (a, d) => { enDatos(d, "de('memoria').enunciado += ' Es para primer grado.';"); }, 'PEC'],
  ['un cierre del PEC tutea', /PEC · se habla de usted/, (a, d) => { enDatos(d, "de('memoria').cierre = 'Marta reparte el trabajo: ya puedes seguir.';"); }, 'PEC'],
  ['una llave de XP del PEC lleva el nombre de D13', /ninguna es de las que ya usa PEC/, (a, d) => { enDatos(d, "de('memoria').xp_clave = 'afianza_d13_memoria';"); }, 'PEC'],
  ['el PEC guarda en la llave de D13', /PEC · guarda en afianza_pec_v1/, (a, d) => { d.propio = cambia(d.propio, "'afianza_pec_v1'", "'afianza_d13_v1'"); }, 'PEC'],
  ['el total de secciones del PEC se queda en el de antes', /PEC cuenta la nueva/, (a, d) => { d.contenido = cambia(d.contenido, /const TOTAL_SECTIONS=\d+;/, 'const TOTAL_SECTIONS=14;'); }, 'PEC'],
  ['la primera respuesta escrita del PEC pierde su «rechaza»: pasa «de 3 a 5 o de 5 a 10 años»', /PEC · las pruebas del encargo/, (a, d) => { d.datos = cambia(d.datos, '"rechaza":["10","diez"]', '"rechaza":[]'); }, 'PEC'],
  ['la tolerancia del PEC acepta «5» por «3»', /PEC · las pruebas del encargo/, (a, d) => { d.datos = cambia(d.datos, '"rechaza":["5","cinco","6","seis","7","siete"]', '"rechaza":["6","seis","7","siete"]'); d.datos = cambia(d.datos, '"claves":[["3"],["tres"]]', '"claves":[["3"],["tres"],["5"]]'); }, 'PEC'],
  ['el PEC acepta «anual» por «mensual»', /PEC · las pruebas del encargo/, (a, d) => { enDatos(d, "de('respuesta-escrita').items[1].rechaza = []; de('respuesta-escrita').items[1].claves.push(['anual']);"); }, 'PEC'],
  ['un hueco del PEC acepta «posible» por «factible»', /PEC · un hueco perdona una falta/, (a, d) => { enDatos(d, "de('rellenar-huecos').respuestas.huecos['1'].push('posible');"); }, 'PEC'],
  ['el crucigrama del PEC se queda con cuatro palabras', /PEC · cada palabra del crucigrama está en su sitio/, (a, d) => { enDatos(d, "de('crucigrama').items.palabras.pop();"); }, 'PEC'],
  ['un dibujo pequeño del PEC lleva texto', /los dibujos de PEC son propios/, (a, d) => { d.svg['pec-a-mision.svg'] = cambia(d.svg['pec-a-mision.svg'], '</svg>', '<text x="8" y="90" font-size="11" font-family="Arial, Helvetica, sans-serif">Misión</text></svg>'); }, 'PEC'],
  ['un dibujo pequeño del PEC pasa de 1 KB', /los dibujos de PEC son propios/, (a, d) => { d.svg['pec-m-convivencial.svg'] = cambia(d.svg['pec-m-convivencial.svg'], '</svg>', '<!-- ' + 'relleno '.repeat(80) + '--></svg>'); }, 'PEC'],
  ['la cartelera de la plenaria del PEC cambia de medida', /los dibujos de PEC son propios/, (a, d) => { d.svg['pec-plenaria.svg'] = cambia(d.svg['pec-plenaria.svg'], 'viewBox="0 0 360 300"', 'viewBox="0 0 360 280"'); }, 'PEC'],
  ['un puzzle del PEC pierde una celda', /los dibujos de PEC son propios/, (a, d) => { d.svg['pec-puzzle-estrategias.svg'] = cambia(d.svg['pec-puzzle-estrategias.svg'], 'width="114" height="114" rx="14"', 'width="110" height="110" rx="14"'); }, 'PEC'],
  ['un dibujo del PEC pierde su aria-label', /los dibujos de PEC son propios/, (a, d) => { d.svg['pec-archivo.svg'] = cambia(d.svg['pec-archivo.svg'], / aria-label="[^"]*"/, ''); }, 'PEC'],
  ['un dibujo del PEC trae letra de 9 px', /los dibujos de PEC son propios/, (a, d) => { d.svg['pec-archivo.svg'] = cambia(d.svg['pec-archivo.svg'], 'font-size="16"', 'font-size="9"'); }, 'PEC'],
  ['un dibujo del PEC cambia de letra', /los dibujos de PEC son propios/, (a, d) => { d.svg['pec-plenaria.svg'] = cambia(d.svg['pec-plenaria.svg'], 'font-family="Arial, Helvetica, sans-serif"', 'font-family="Georgia, serif"'); }, 'PEC'],
  ['el retrato de Marta en el PEC deja de ser el de D01', /los dibujos de PEC son propios/, (a, d) => { d.svg['pec-marta.svg'] = cambia(d.svg['pec-marta.svg'], '</svg>', '<circle cx="4" cy="4" r="2"/></svg>'); }, 'PEC'],
  ['el PEC pide un dibujo que no está en su carpeta', /PEC · los dibujos que piden los datos/, (a, d) => { delete d.svg['pec-a-principios.svg']; }, 'PEC'],
  ['el PEC deja de usar los dibujos de la memoria', /PEC · usa los tres/, (a, d) => { enDatos(d, "de('memoria').items.pares.forEach(function (p) { delete p.ia; });"); }, 'PEC'],
  ['una carpeta del archivo del PEC lleva una letra que no es de ninguna tarjeta', /PEC · cada letra del dibujo de la escena/, (a, d) => { d.svg['pec-archivo.svg'] = cambia(d.svg['pec-archivo.svg'], '>H</text>', '>J</text>'); }, 'PEC'],
  ['una nota de la cartelera del PEC se corre de su punto', /PEC · cada punto de la exploración cae/, (a, d) => { d.svg['pec-plenaria.svg'] = cambia(d.svg['pec-plenaria.svg'], '<rect x="22" y="70" width="96" height="80"', '<rect x="22" y="71" width="96" height="80"'); }, 'PEC'],
  ['una nota de la cartelera del PEC cambia de nombre', /PEC · cada punto de la exploración cae/, (a, d) => { d.svg['pec-plenaria.svg'] = cambia(d.svg['pec-plenaria.svg'], '>Paso 1</text>', '>Primer paso</text>'); }, 'PEC'],
  ['un punto de la exploración del PEC se sale del centro de su nota', /PEC · cada punto de la exploración cae/, (a, d) => { enDatos(d, "de('exploracion').items.puntos[0].x = 100;"); }, 'PEC'],
  ['el PEC deja de cargar una pieza', /PEC · carga la tolerancia/, (a, d) => { d.pagina = cambia(d.pagina, /<script src="\.\.\/\.\.\/js\/afianza\/memoria\.js\?v=\d+"><\/script>/, ''); }, 'PEC'],
  ['el PEC carga sus datos después de su guion', /PEC · carga la tolerancia/, (a, d) => { const s = /  <script src="js\/afianza-datos\.js\?v=\d+"><\/script>\n/.exec(d.pagina); d.pagina = cambia(d.pagina, s[0], '').replace(/(  <script src="js\/pec-guia-2008-propio\.js\?v=\d+"><\/script>\n)/, '$1' + s[0]); }, 'PEC'],
  ['la hoja de estilos del PEC va sin sello', /PEC · y su hoja de estilos/, (a, d) => { d.pagina = cambia(d.pagina, /css\/afianza\.css\?v=\d+/, 'css/afianza.css'); }, 'PEC'],
  ['la pestaña de Afianza del PEC no va después de Evaluación', /PEC · la sección «Afianza lo aprendido» va después de Evaluación/, (a, d) => { const b = /  <button class="nav-t"[^\n]*data-s="s-afianza"[^\n]*\n/.exec(d.pagina); d.pagina = cambia(d.pagina, b[0], '').replace(/(  <button class="nav-t"[^\n]*data-s="s-tareas"[^\n]*\n)/, b[0] + '$1'); }, 'PEC'],
  ['la flecha de Evaluación del PEC se salta la sección', /PEC · la flecha del final de Evaluación lleva a ella/, (a, d) => { d.pagina = cambia(d.pagina, /onclick="go\('s-afianza'\)">\s*<span class="nsb-icon">/, t => t.replace("go('s-afianza')", 'openDiploma()')); }, 'PEC'],
  ['el PEC monta la sección en la caja de D13', /el guion de PEC la monta/, (a, d) => { d.propio = cambia(d.propio, "getElementById('afianzaPEC')", "getElementById('afianzaD13')"); }, 'PEC'],
  ['el panel del PEC deja de usar el resumen', /PEC lo usa para decir qué tema repasar/, (a, d) => { d.propio = cambia(d.propio, /MetasAfianza\.resumenPorTema\(/g, 'MetasAfianza.leer('); }, 'PEC'],
  ['el PEC pierde la sección y sigue en la tabla', /ninguna otra misión carga la sección/, a => { a.misiones['directiva-pec-guia-2008'] = 'sin nada'; }],
  /* El modelo de la guía solo lo lee la misión que lo declara, y el
     crucigrama de cinco palabras solo vale en ella: las demás siguen
     leyendo como antes. */
  ['D13 cita un paso de la guía del PEC, que su modelo no lee', /D13 · cada porqué lleva «CNB, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Guía del PEC (2008), Paso 4)';"); }, 'D13'],
  ['D08 cita un paso de la guía del PEC, que su modelo no lee', /D08 · cada porqué dice su norma/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Guía del PEC (2008), Paso 4)';"); }, 'D08'],
  ['D14 cita un paso de la guía del PEC, que su modelo no lee', /D14 · cada porqué lleva «Acuerdo 0158-SE-2025, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Guía del PEC (2008), Paso 4)';"); }, 'D14'],
  ['el crucigrama de D13 se queda con cinco palabras, que solo valen en el PEC', /D13 · cada palabra del crucigrama está en su sitio/, (a, d) => { enDatos(d, "de('crucigrama').items.palabras.splice(5);"); }, 'D13'],
  /* El modelo por apartados solo lo lee la misión que lo declara: las
     demás siguen leyendo como antes. */
  ['D04 cita un apartado del CNB, que su modelo no lee', /D04 · cada porqué lleva «Ley, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (CNB, 2.1)';"); }, 'D04'],
  ['D14 cita un apartado del CNB, que su modelo no lee', /D14 · cada porqué lleva «Acuerdo 0158-SE-2025, »/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (CNB, 2.1)';"); }, 'D14'],
  /* Lo que D04 estrena (los numerales en lista y en rango, la línea de
     Recursos con inciso y la medida de sus puertas) solo lo lee la
     misión que lo declara: D03 y D09 siguen leyendo como antes. */
  ['D03 cita «numerales 6 y 7», que su modelo no lee', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Ley, art. 13, numerales 6 y 7)';"); }, 'D03'],
  ['D09 cita «numerales 1 a 3», que su modelo no lee', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { enDatos(d, "de('memoria').porque[0] = 'Así lo dice el texto. (Reglamento, art. 65, numerales 1 a 3)';"); }, 'D09'],
  ['una línea de Recursos de D03 se escribe con inciso, que solo lee D04', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D03/, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Ley, art. 14, pág. 10:</strong>', '<li><strong>Ley, art. 14, inciso a), pág. 10:</strong>'); }, 'D03'],
  ['una línea de Recursos de D09 se escribe con inciso, que solo lee D04', /nombran un artículo que está en un tramo de la lista de Recursos de su norma en D09/, (a, d) => { d.pagina = cambia(d.pagina, '<li><strong>Reglamento, art. 65, pág. 8, columna derecha:</strong>', '<li><strong>Reglamento, art. 65, inciso a), pág. 8, columna derecha:</strong>'); }, 'D09'],
  ['una nota de la cartelera de D03 toma la medida de las puertas de D04', /D03 · cada punto de la exploración cae/, (a, d) => { d.svg['d03-cartelera.svg'] = cambia(d.svg['d03-cartelera.svg'], /width="100" height="94"/, 'width="96" height="80"'); }, 'D03'],
  ['el motor aprende el nombre de un estatuto', /no sabe nada de ninguna misión ni de leyes/, a => { a.motor['nucleo.js'] = cambia(a.motor['nucleo.js'], "si: 'Así es.'", "si: 'Así es, dice el Estatuto.'"); }]
];

/* ── a correr ────────────────────────────────────────────────── */
const real = deVerdad();
const filas = revisa(real);
let fallos = 0;
const NOMBRES = enLista(MISIONES.map(m => m.id), 'y');
console.log('\n════════ AFIANZA LO APRENDIDO · el motor y los datos de ' + NOMBRES + ' ════════');
filas.forEach(f => {
  if (f.titulo) { console.log('\n── ' + f.titulo + ' ──'); return; }
  if (f.aviso) { console.log('  ⚠ avisado y sin corregir · ' + f.aviso); return; }
  if (!f.bien) fallos++;
  const extra = f.extra !== undefined && (!f.bien || typeof f.extra === 'number') ? '  → ' + JSON.stringify(f.extra) : '';
  console.log((f.bien ? '  ✓ ' : '  ✘ ') + f.txt + extra);
});

console.log('\n── Ensayo: cada regla, rota a propósito ──');
let ciegos = 0;
ENSAYOS.forEach(([que, debe, rompe, id]) => {
  let rojas;
  try {
    const c = copia(real);
    rompe(c, c.de[id || MISIONES[0].id]);
    rojas = revisa(c).filter(f => f.txt && !f.bien);
  } catch (e) {
    ciegos++; console.log('  ✘ ' + que + '  → ' + e.message); return;
  }
  const vio = rojas.some(f => debe.test(f.txt));
  if (!vio) ciegos++;
  console.log((vio ? '  ✓ ' : '  ✘ ') + 'se pone roja si ' + que + (vio ? '' : '  → salieron rojas: ' + JSON.stringify(rojas.map(f => f.txt))));
});

if (fallos || ciegos) {
  console.log('\n❌ ' + (fallos ? fallos + ' fallo(s) en la sección' : '') + (fallos && ciegos ? ' y ' : '') + (ciegos ? ciegos + ' regla(s) que no se ponen rojas cuando deben' : '') + '.\n');
  process.exit(1);
}
console.log('\n✅ TODO EN VERDE: los 16 tipos tienen su pieza, cada ítem su porqué y su norma (por artículo, por punto y numeral, por apartado o por paso de una guía, sin página fuera de Recursos), no hay nota ni rayas, la sopa y el crucigrama cuadran, el puzzle de agujero siempre se arma, los dibujos opcionales se validan y la sección está solo en ' + NOMBRES + '.\n');
