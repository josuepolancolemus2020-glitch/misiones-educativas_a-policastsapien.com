#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · «Publicidad y propaganda»: lo que es solo suyo
   ------------------------------------------------------------
   Lo que toda misión cumple ya lo miran otras sondas, y a esta la
   cubren como a las demás: el examen sin pistas cruzadas
   (verifica-examen-sin-pistas), las 50 formas (verifica-conceptual-
   banco-grande), la ficha armada desde su bloque, su QR y sus hojas
   (verifica-fichas-espanol-iii), que la práctica no copie el examen
   (verifica-ficha-no-copia-examen), que no se vea ningún grado
   (verifica-sin-marcas-de-grado-espanol-iii) y que la insignia de
   toda la ruta diga el mismo total (verifica-secuencia-espanol-iii).

   Aquí va lo que esas no pueden saber, porque es de esta misión:

   1. EL CATÁLOGO la registra una sola vez, en la Ruta de la Palabra,
      con su nivel dicho sin número de grado y con el mismo título que
      la página, el contenido y la ficha.
   2. ⚠️ LOS NUEVE BLOQUES QUE SE PIDIERON ESTÁN, Y EN TODAS PARTES.
      Cada uno con su tarjeta en la guía, con preguntas en los dos
      bancos del examen que mandan a estudiar a esa tarjeta, y con su
      lugar en la ficha. Un bloque que se enseña y no se pregunta es
      media misión.
   3. ⚠️ CADA TARJETA DICE DE DÓNDE SALE: el apartado del programa
      entre comillas, sin página ni hoja (la página cambia entre la
      edición impresa y la digital). La frase citada está en el
      currículo troceado de `_dev/dcnb/`. En Recursos sí van la página
      y la hoja: ahí la hoja cae dentro del tramo del trozo y la página
      impresa es la que le toca a esa hoja (en el programa principal,
      hoja = impresa + 101). Las
      tres tarjetas que AÑADE la plataforma lo dicen con todas sus
      letras: «no está en el programa oficial».
   4. CADA PREGUNTA DEL EXAMEN LLEVA SU CITA Y SU «DÓNDE SE ESTUDIA»,
      y ese sitio existe: un título de la guía, tal cual, o una
      actividad. Las citas de las preguntas dicen de qué programa salen
      y pasan por la misma prueba de frases que las de las tarjetas. Y el «dónde se estudia» no
      se queda en el archivo: al calificar, el guion de la misión se
      lo pinta al alumno bajo el examen, sin repetir la respuesta.
   5. ⚠️ NINGÚN GRADO A LA VISTA DEL ALUMNO. La otra sonda lo mira con
      más detalle; aquí se repite lo esencial porque las citas de esta
      misión viven pegadas al texto del alumno, y un «11.º» se cuela
      fácil en una de ellas.
   6. ⚠️ NADA REGALA LA RESPUESTA. Ninguna pregunta del examen lleva
      escrita su propia respuesta, y ninguna pista del laboratorio dice
      la opción correcta: al fallar se le dice al alumno en qué
      fijarse, no qué tocar.
   7. ⚠️ TODO EJEMPLO ES NUESTRO Y LO DICE, Y NADA ES REAL. Ni una
      marca, ni un medio, ni un partido, ni un político de verdad, en
      la página, en el contenido ni en la ficha. Todo partido,
      movimiento, planilla o candidata que se nombre tiene que ser de
      los inventados, y la tarjeta del docente los lista para que el
      maestro los cambie si coinciden con uno de su zona. Tampoco hay
      cifras, autores ni años: no hay ninguna fuente que los acredite.
   8. LA INTELIGENCIA ARTIFICIAL SE DICE COMO EN TODA LA PLATAFORMA.
      Las definiciones de falsificación profunda y de verificar no se
      escriben en esta misión: salen de js/data/ia-conceptos.js, y la
      página, el examen y la ficha tienen que decir lo mismo que ese
      archivo. Y se enseña la pregunta, no el miedo.
   9. EL LABORATORIO NO SE CONTRADICE NI PIDE DATOS. Cada mensaje tiene
      su botón, cada pieza pedida está en su anuncio, cada caso tiene
      una sola versión respetuosa y cada pregunta una sola respuesta.
      El guion no pinta HTML, no guarda, no envía, no echa suertes y
      no da XP. Ninguna caja pide un nombre que no sea inventado.
   10. LA CAMPAÑA: idea, boceto, prueba y mejora, en ese orden, en la
      guía, en el laboratorio, en las tareas y en la ficha; los tres
      formatos; renglones y recuadro para el boceto en el papel.
   11. LAS TARJETAS DEL DOCENTE: grados y modalidades, que la versión
      del programa es preliminar, que cuándo darla es una propuesta,
      los tres AÑADIDOS y las siete fuentes pendientes.
   12. SIN GUIONES LARGOS, ni en lo que se lee ni en los comentarios.

   Al final se ensaya: se rompe cada regla a propósito sobre una copia
   en memoria y se comprueba que sale roja. Una sonda que no se pone
   roja cuando debe no vigila nada.

   Uso: node _dev/verifica-publicidad-propaganda.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const CARPETA = 'misiones/media-publicidad-propaganda';
const PAGINA = CARPETA + '/publicidad-propaganda.html';
const FICHA = 'fichas/ficha-publicidad-propaganda.html';
const QR = 'img/qr-mision-publicidad-propaganda.png';
const RAYA = new RegExp('[' + String.fromCharCode(8211, 8212) + ']');   /* el guion largo y el mediano, escritos así para que este archivo no lleve ninguno */

/* Los nueve bloques del encargo. `titulos` son las tarjetas de la guía que
   lo enseñan (tal cual, sin el emoji); `ficha`, una frase que la hoja
   impresa tiene que traer; `anadido`, las tarjetas que no están en el
   programa y tienen que decirlo. */
const BLOQUES = [
  { n: 1, que: 'publicidad y propaganda', titulos: ['Publicidad y propaganda'], ficha: /publicidad/i },
  { n: 2, que: 'las partes de un anuncio', titulos: ['Las partes de un anuncio'], ficha: /eslogan/i },
  { n: 3, que: 'la comunicación persuasiva', titulos: ['La comunicación persuasiva', 'Cuatro maneras de convencer'], ficha: /persua/i, anadido: ['Cuatro maneras de convencer'] },
  { n: 4, que: 'la propaganda política', titulos: ['La propaganda política'], ficha: /propaganda política/i },
  { n: 5, que: 'estereotipos y discriminación', titulos: ['Estereotipos y discriminación en los anuncios'], ficha: /estereotipo/i },
  { n: 6, que: 'los medios', titulos: ['Los medios: prensa, radio, televisión e internet', 'Redes sociales e influenciadores'], ficha: /radio/i, anadido: ['Redes sociales e influenciadores'] },
  { n: 7, que: 'la lectura crítica', titulos: ['Lectura crítica: tres preguntas'], ficha: /lectura crítica/i },
  { n: 8, que: 'la Inteligencia Artificial y los anuncios', titulos: ['Inteligencia Artificial y anuncios'], ficha: /Falsificación profunda/, anadido: ['Inteligencia Artificial y anuncios'] },
  { n: 9, que: 'la campaña ética', titulos: ['Crear una campaña ética'], ficha: /campaña/i }
];
const TRES_PREGUNTAS = ['¿quién lo paga?', '¿qué quiere de mí?', '¿qué no dice?'];
const CUARTA = '¿quién lo hizo y cómo lo compruebo?';
const PASOS = ['Idea', 'Boceto', 'Prueba', 'Mejora'];

/* Los programas, con la cuenta de páginas de cada uno. El trozo no marca
   cada hoja, solo su tramo («páginas 109 a 113»): la hoja exacta se leyó en
   la imagen del PDF, y aquí se vigila que no se salga del tramo, que la
   frase siga estando en el programa y que la página impresa sea la que le
   toca a esa hoja. `salto` es impresa menos hoja; `null`, que las hojas de
   ese PDF no llevan número impreso y solo se cita la hoja. */
const CE13 = 'Elabora y realiza entrevistas, debates, propagandas publicitarias, con personas de su comunidad, compañeros y docentes';
const CE32 = 'Interpreta textos persuasivos y la influencia positiva y negativa que estos proporcionan a la sociedad, elaborando y presentando ejemplos de publicidad para empresas creadas por el alumno';
const CE33 = 'Emite juicios críticos sobre los mensajes que percibe a través de los distintos medios de comunicación social (prensa, radio, televisión, entre otros)';
const PROGRAMAS = [
  { id: 'bch', de: 'BCH, Español de 11.º', marca: 'Ciencias y Humanidades', salto: -101,
    trozo: 'cnb-media-bch-ciencias-y-humanidades-18-espanol-undecimo-grado.md', citas: [
      { h: 109, frase: CE13 },
      { h: 110, frase: 'Los estereotipos discriminatorios de tipo étnico, género o religioso' },
      { h: 111, frase: 'Causas más comunes de discriminación (étnica y Grupal)' },
      { h: 111, frase: 'Publicidad y propaganda' },
      { h: 111, frase: 'Procesos de la comunicación persuasiva' },
      { h: 111, frase: 'Propaganda política y su influencia en la sociedad' },
      { h: 111, frase: 'Elementos que se conjugan al realizar una imagen (color, sonido, mensaje)' },
      { h: 111, frase: 'Tolerancia y respeto por la opinión ajena' },
      { h: 111, frase: 'Cortesía' },
      { h: 111, frase: 'Análisis y comprensión de la información' },
      { h: 112, frase: 'Empatía' },
      { h: 112, frase: 'El texto persuasivo' },
      { h: 112, frase: 'La prensa' }
    ] },
  { id: 'adm', de: 'BTP en Administración de Empresas, Español de 11.º', marca: 'Administración de Empresas', salto: 0,
    trozo: 'cnb-media-btp-administracion-empresas-2025-17-espanol.md', citas: [
      { h: 95, frase: CE32 },
      { h: 95, frase: CE33 },
      { h: 96, frase: 'El texto persuasivo' },
      { h: 97, frase: 'Publicidad y Propaganda' },
      { h: 97, frase: 'Proceso de la comunicación persuasiva.' },
      { h: 97, frase: 'Propaganda política y su influencia en la sociedad' },
      { h: 97, frase: 'Valoración del lenguaje en la producción de textos publicitarios' }
    ] },
  { id: 'sis', de: 'BTP en Sistematización Informática, Español de 11.º', marca: 'Sistematización Informática</strong>', salto: null,
    trozo: 'cnb-media-btp-sistematizacion-informatica-12-2025-18-espanol.md', citas: [
      { h: 97, frase: CE32, clave: 'CE3.2 y CE3.3' },
      { h: 98, frase: 'El texto persuasivo' },
      { h: 98, frase: 'Publicidad y Propaganda' },
      { h: 99, frase: 'Proceso de la comunicación persuasiva.' },
      { h: 99, frase: 'Propaganda política y su influencia en la sociedad' }
    ] },
  /* El DCNEB es un solo PDF y tres trozos, uno por grado. En su tarjeta la
     página va ANTES de la frase («De 8.º, pág. 134 impresa, hoja 130 del
     PDF: «…»»): por eso `antes`. */
  { id: 'dcneb7', de: 'DCNEB de III Ciclo, 7.º', marca: 'Diseño Curricular Nacional para la Educación Básica', salto: 4, antes: true,
    trozo: 'dcneb-basica-iii-ciclo-25-comunicacion-septimo-grado-2de3.md', citas: [
      { h: 94, frase: 'estereotipo de género, sexismo y racismo' }
    ] },
  { id: 'dcneb8', de: 'DCNEB de III Ciclo, 8.º', marca: 'Diseño Curricular Nacional para la Educación Básica', salto: 4, antes: true,
    trozo: 'dcneb-basica-iii-ciclo-28-comunicacion-octavo-grado-2de4.md', citas: [
      { h: 130, frase: 'originalidad, brevedad, expresividad, innovación y el eslogan' },
      { h: 130, frase: 'comercial o institucional' }
    ] },
  { id: 'dcneb9', de: 'DCNEB de III Ciclo, 9.º', marca: 'Diseño Curricular Nacional para la Educación Básica', salto: 4, antes: true,
    trozo: 'dcneb-basica-iii-ciclo-32-comunicacion-noveno-grado-2de4.md', citas: [
      { h: 169, frase: 'La publicidad en la radio, periódico, internet, el cine y la TV.' }
    ] }
];

/* Lo que delataría un grado o una modalidad a la vista del alumno. Es la
   lista de la sonda de las marcas de grado, en corto. */
const GRADO = /\b(7|8|9|10|11|12)\.?\s?[º°]|\b(s[eé]ptimo|octavo|noveno|d[eé]cimo|und[eé]cimo|duod[eé]cimo) grado\b|\bBCH\b|\bBTP\b|\bbachiller(ato)?s?\b|\bEducación Media\b|\bIII Ciclo\b|\bDCNEB\b|\bCNB\b/i;

/* Lo que delataría una fuente ajena, una cifra o un año: la misión no tiene
   con qué acreditarlos. */
const FUENTE_AJENA = /\bRAE\b|\bDLE\b|Real Academia|Diccionario de la lengua|seg[uú]n (el|la|los|las|un|una) (diccionario|autor|autora|autores|expertos?|especialistas?|manual|libro|estudio|encuesta|ley)|\bcomo (dijo|escribi[oó]|afirm[aó]|se[ñn]al[aó])\b|\bet al\b|\(\s*(1[5-9]|20)\d\d\s*\)|\b(19|20)\d\d\b|\d\s?%|\bpor ciento\b/i;

/* ⚠️ Marcas, medios, partidos y políticos DE VERDAD. La lista no puede ser
   completa (nadie puede listar todo lo que existe), así que atrapa lo que
   más fácil se cuela al escribir un ejemplo de anuncio en Honduras. Lo que
   cierra el hueco es la otra regla: todo partido, movimiento, planilla o
   candidata que se nombre tiene que estar en INVENTADOS. */
const REALES = new RegExp('\\b(' + [
  /* partidos y política de Honduras */
  'Partido Nacional', 'Partido Liberal', 'Partido Libre', 'Libertad y Refundaci[oó]n', 'Partido Salvador de Honduras', 'PSH', 'PINU', 'Democracia Cristiana',
  'Unificaci[oó]n Democr[aá]tica', 'Alianza Patri[oó]tica', 'cachurecos?', 'nacionalistas?', 'liberales', 'Xiomara', 'Zelaya', 'Juan Orlando', 'JOH', 'Asfura', 'Nasralla',
  'Rixi', 'Moncada', 'Rosenthal', 'Pepe Lobo', 'Porfirio Lobo', 'Micheletti', 'Callejas', 'Maduro', 'Carlos Flores', 'Papi a la orden',
  /* política de fuera */
  'Trump', 'Biden', 'Obama', 'Bukele', 'Ch[aá]vez', 'Putin', 'Hitler', 'Goebbels', 'nazis?', 'Fidel', 'Milei', 'AMLO',
  /* marcas, tiendas, bancos y bebidas */
  'Coca[- ]?Cola', 'Pepsi', 'Tigo', 'Hondutel', 'Nike', 'Adidas', 'Puma', 'Samsung', 'iPhone', 'Apple', 'Huawei', 'Xiaomi', 'Motorola', 'Sony', 'Toyota', 'Honda',
  'McDonald', 'Burger King', 'Pizza Hut', 'Pollo Campero', 'Power Chicken', 'Espresso Americano', 'Salva Vida', 'Port Royal', 'Barena', 'Cervecer[ií]a Hondure[ñn]a',
  'Sula', 'Leyde', 'Lacthosa', 'Diunsa', 'La Colonia', 'Walmart', 'Maxi Despensa', 'Paiz', 'Lady Lee', 'Larach', 'Elektra', 'Banco Atl[aá]ntida', 'Ficohsa', 'Banp[aá]is',
  'Banco de Occidente', 'BAC', 'Banrural', 'Tengo', 'Yummies', 'Zambos', 'Tajaditas', 'Colgate', 'Nestl[eé]', 'Maggi', 'Bimbo', 'Dos Pinos', 'Gatorade', 'Red Bull',
  /* medios, redes y máquinas */
  'El Heraldo', 'La Tribuna', 'Diario La Prensa', 'Diario Tiempo', 'Televicentro', 'HRN', 'Radio Am[eé]rica', 'Canal 5', 'Hable Como Habla', 'HCH', 'TNH', 'CNN',
  'Facebook', 'Instagram', 'TikTok', 'WhatsApp', 'YouTube', 'Twitter', 'Telegram', 'Snapchat', 'Google', 'Netflix', 'Amazon', 'Spotify', 'ChatGPT', 'OpenAI', 'Gemini', 'Copilot',
  /* fútbol, que es por donde más entra un anuncio */
  'Olimpia', 'Motagua', 'Marath[oó]n', 'Real Espa[ñn]a', 'Messi', 'Cristiano Ronaldo', 'Real Madrid', 'Barcelona'
].join('|') + ')\\b');

/* Los nombres políticos que la misión inventó. Si la misión usa otro, o es
   uno nuevo que hay que declarar aquí y en la tarjeta del docente, o es uno
   de verdad que no debe estar. */
const INVENTADOS = ['Partido Colmena', 'Movimiento Aurora', 'Unión Colibrí', 'planilla Semilla', 'planilla Roble', 'candidata Nora'];
const POLITICO = /\b(Partido|Movimiento|Uni[oó]n|Alianza|Frente|Coalici[oó]n|planilla|candidat[ao]|alcalde|alcaldesa|diputad[ao]|president[ae]) ([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)/g;

/* ── herramientas ────────────────────────────────────────────── */
const lee = rel => fs.readFileSync(path.join(RAIZ, rel), 'utf8');

/* Sin tildes, sin signos y en minúscula. La ñ se queda. Las tildes sueltas
   (los signos que quedan al descomponer una letra) se nombran por su número
   para que este archivo no lleve caracteres invisibles. */
const TILDES = new RegExp('[' + String.fromCharCode(0x300) + '-' + String.fromCharCode(0x36f) + ']', 'g');
function llano(s) {
  return String(s).toLowerCase()
    .replace(/ñ/g, '\u0001').normalize('NFD').replace(TILDES, '').replace(/\u0001/g, 'ñ')
    .replace(/[^a-z0-9ñ]+/g, ' ').trim();
}
const sinEtiquetas = s => String(s).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const sinComentariosHtml = s => s.replace(/<!--[\s\S]*?-->/g, '');
const sinGuiones = s => s.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
const sinLetra = o => String(o).replace(/^[a-d]\)\s*/, '');
const sinEmoji = t => String(t).replace(/^[^\wÁÉÍÓÚáéíóú¿«]+/, '').trim();

/* El trozo de página de un elemento con id, hasta que cierra su misma
   etiqueta: contando aperturas y cierres, que una tarjeta lleva otras dentro. */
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

/* La página sin las tarjetas del docente: lo que ve el alumno. */
function sinDocente(html) {
  let h = html;
  for (;;) {
    const m = /<div\b[^>]*\bid="(docente-[^"]+)"/i.exec(h);
    if (!m) return h;
    const b = bloque(h, m[1], 'div');
    if (!b) return h;
    h = h.replace(b, '');
  }
}

/* Las tarjetas de la guía: cada `<h2>` con lo que le sigue hasta el
   siguiente. Así se sabe qué cita va con qué título. */
function tarjetas(guia) {
  const out = [], re = /<h2\b[^>]*>([\s\S]*?)<\/h2>/gi;
  let m, ant = null;
  while ((m = re.exec(guia))) {
    if (ant) ant.cuerpo = guia.slice(ant.fin, m.index);
    ant = { titulo: sinEmoji(sinEtiquetas(m[1])), fin: m.index + m[0].length, cuerpo: '' };
    out.push(ant);
  }
  if (ant) ant.cuerpo = guia.slice(ant.fin);
  return out;
}

/* contenido.js, el catálogo y el vocabulario de IA son declaraciones sueltas
   (`const`), que en una caja de vm no quedan a la vista; se pasan a `var`. */
function carga(src) {
  const caja = vm.createContext({ window: {}, document: { getElementById: () => null, querySelector: () => null, addEventListener() {} } });
  vm.runInContext(src.replace(/^(const|let) /gm, 'var '), caja);
  return caja;
}

/* Todas las cadenas de un dato, con la llave bajo la que cuelgan. */
function cadenas(v, llave, saco) {
  saco = saco || [];
  if (typeof v === 'string') saco.push({ llave, txt: v });
  else if (Array.isArray(v)) v.forEach(x => cadenas(x, llave, saco));
  else if (v && typeof v === 'object') Object.keys(v).forEach(k => cadenas(v[k], k, saco));
  return saco;
}

/* Las comillas de un texto: «…». */
const entreComillas = txt => [...String(txt).matchAll(/«([^«»]+)»/g)].map(m => m[1]);

/* ⚠️ La cuenta de páginas, que es la misma para una tarjeta, para una
   pregunta y para la referencia del docente. De un texto saca cada «pág. N
   impresa, hoja M del PDF» y cada «pág. N, hoja N del PDF», y dice cuáles no
   son de ningún programa: la hoja fuera del tramo, o la página impresa que
   no le toca a esa hoja. */
/* Una página o una hoja dicha como lugar de una cita. */
const PAGINA_U_HOJA = /(?<![\p{L}])(?:págs?\.|p[áa]ginas?|hojas?) \d/u;
function paginasMalas(txt, tramos) {
  const mal = [];
  const cabe = (id, h) => tramos[id] && h >= tramos[id][0] && h <= tramos[id][1];
  for (const m of String(txt).matchAll(/pág\. (\d+) impresa, hoja (\d+) del PDF/g)) {
    const p = Number(m[1]), h = Number(m[2]);
    const esBch = h - p === 101 && cabe('bch', h);
    const esDcneb = p - h === 4 && (cabe('dcneb7', h) || cabe('dcneb8', h) || cabe('dcneb9', h));
    if (!esBch && !esDcneb) mal.push(m[0]);
  }
  for (const m of String(txt).matchAll(/pág\. (\d+), hoja (\d+) del PDF/g)) {
    const p = Number(m[1]), h = Number(m[2]);
    if (!(p === h && cabe('adm', h))) mal.push(m[0]);
  }
  return mal;
}

/* ══════════════════════════════════════════════════════════════
   La revisión. Recibe los textos (los de verdad, o una copia rota en el
   ensayo) y devuelve la lista de lo que comprobó, con su resultado.
   ══════════════════════════════════════════════════════════════ */
function revisa(a) {
  const filas = [];
  const ok = (bien, txt, extra) => filas.push({ bien: !!bien, txt, extra });
  const titulo = t => filas.push({ titulo: t });

  const pagina = sinComentariosHtml(a.pagina);
  const paginaVista = sinGuiones(pagina);
  const alumno = sinDocente(paginaVista);
  const ficha = sinGuiones(sinComentariosHtml(a.ficha));
  const fichaTxt = sinEtiquetas(ficha);
  const C = carga(a.contenido);
  const L = C.laboratorioMensaje || {};
  const IA = (carga(a.ia).IA_CONCEPTOS || []);
  const guion = a.propio.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

  /* Los tramos de cada trozo del currículo, leídos del propio trozo. */
  const tramos = {}, llanos = {};
  PROGRAMAS.forEach(p => {
    const md = a.dcnb[p.trozo];
    if (md === undefined) return;
    const t = new RegExp('páginas (\\d+)[' + String.fromCharCode(8211) + '-](\\d+)').exec(md) || [];
    tramos[p.id] = [Number(t[1]), Number(t[2])];
    llanos[p.id] = llano(md);
  });
  const enAlgunPrograma = frase => Object.keys(llanos).some(id => llanos[id].includes(llano(frase)));

  const guia = (bloque(alumno, 's-aprende', 'div') || '') + (bloque(alumno, 's-estructura', 'div') || '');
  const cartas = tarjetas(guia);
  const titulosGuia = cartas.map(c => c.titulo);
  const bancoViejo = [].concat(C.evalTFBank || [], C.evalMCBank || [], C.evalCPBank || [], C.evalPRBank || []);
  const bancoNuevo = [].concat(C.evalTFBankNuevo || [], C.evalMCBankNuevo || [], C.evalCPBankNuevo || [], C.evalPRBankNuevo || []);
  const dondeDe = q => String(q.estudia || q.fuente || '');

  /* ── 1 · el catálogo ───────────────────────────────────────── */
  titulo('1 · El catálogo');
  const cat = carga(a.catalogo);
  const mias = (cat.MISSIONS || []).filter(m => m.url === PAGINA);
  ok(mias.length === 1, 'la misión está una sola vez en js/data/misiones.js', mias.length);
  const M = mias[0] || {};
  ok((cat.MISSIONS || []).filter(m => m.id === M.id).length === 1, 'su id no lo usa otra misión', M.id);
  const tituloPag = (/<title>Misión (.+?) \|/.exec(a.pagina) || [])[1];
  ok(M.title && M.title === tituloPag, 'el catálogo y la página la llaman igual', [M.title, tituloPag]);
  ok(M.title === (C.TEXTOS || {}).titulo, 'y el contenido también', C.TEXTOS && C.TEXTOS.titulo);
  ok(new RegExp('Misión ' + M.title + '\\b').test(fichaTxt), 'y la ficha también');
  ok(M.subject === 'español' && M.ruta === 'palabra' && M.pais === 'HN', 'es de Español, de Honduras, y va en la Ruta de la Palabra', [M.subject, M.ruta, M.pais]);
  ok(typeof M.grade === 'string' && M.grade.trim() && !/\d|º|°|d[eé]cimo|und[eé]cimo|\bBCH\b|\bBTP\b/i.test(M.grade),
    'su nivel se dice sin número de grado ni modalidad', M.grade);
  const deRuta = (cat.MISSIONS || []).filter(m => m.ruta === 'palabra');
  const tope = deRuta.length;
  ok(deRuta.filter(m => m.etapa === M.etapa).length === 1 && M.etapa >= 1 && M.etapa <= tope,
    'su etapa cabe en la ruta y no pisa la de otra', [M.etapa, tope]);
  ok(new RegExp('Etapa ' + M.etapa + ' de ' + tope + '\\b').test(sinEtiquetas(alumno)),
    'la página dice la misma etapa y el mismo total que el catálogo', 'Etapa ' + M.etapa + ' de ' + tope);

  /* ── 2 · los nueve bloques ─────────────────────────────────── */
  titulo('2 · Los nueve bloques, en todas partes');
  BLOQUES.forEach(b => {
    const faltan = [];
    b.titulos.forEach(t => { if (!titulosGuia.includes(t)) faltan.push('la tarjeta «' + t + '» en la guía'); });
    const manda = banco => banco.some(q => b.titulos.some(t => dondeDe(q).split(' · ').includes('Guía (Aprende): ' + t)));
    if (!manda(bancoViejo)) faltan.push('una pregunta en las formas 1 a 30 del examen');
    if (!manda(bancoNuevo)) faltan.push('una pregunta en el banco grande del examen');
    if (!b.ficha.test(fichaTxt)) faltan.push('su lugar en la ficha');
    ok(!faltan.length, 'bloque ' + b.n + ', ' + b.que + ': guía, examen y ficha', faltan.length ? faltan : undefined);
  });
  const sinPregunta = TRES_PREGUNTAS.concat(CUARTA).filter(p => !llano(sinEtiquetas(guia)).includes(llano(p)) || !llano(fichaTxt).includes(llano(p)));
  ok(!sinPregunta.length, 'las tres preguntas de la lectura crítica y la cuarta, la de la Inteligencia Artificial, están en la guía y en la ficha', sinPregunta);

  /* ── 3 · cada tarjeta dice de dónde sale ───────────────────── */
  titulo('3 · La cita de cada tarjeta de la guía');
  const delTema = cartas.filter(c => BLOQUES.some(b => b.titulos.includes(c.titulo)));
  const citaDe = c => sinEtiquetas((/<p class="pp-cita">([\s\S]*?)<\/p>/i.exec(c.cuerpo) || [])[1] || '');
  const sinCita = delTema.filter(c => !citaDe(c)).map(c => c.titulo);
  ok(delTema.length === 11 && !sinCita.length, 'las 11 tarjetas de la guía traen su cita', sinCita.length ? sinCita : delTema.length);
  const anadidas = [].concat(...BLOQUES.map(b => b.anadido || []));
  const malCita = [];
  delTema.forEach(c => {
    const cita = citaDe(c);
    if (!cita) return;
    const frases = entreComillas(cita);
    if (!frases.length) malCita.push(c.titulo + ': no nombra ningún apartado del programa');
    frases.forEach(f => { if (!enAlgunPrograma(f)) malCita.push(c.titulo + ': el programa no dice «' + f + '»'); });
    /* Fuera de Recursos la cita no lleva página ni hoja: la página cambia
       entre la edición impresa y la digital. Las páginas y las hojas de
       cada apartado están en Recursos, en las tarjetas del docente. */
    if (PAGINA_U_HOJA.test(cita)) malCita.push(c.titulo + ': vuelve a citar una página o una hoja');
    const esAnadida = anadidas.includes(c.titulo);
    if (esAnadida && !(/^📎 Añadido de la plataforma/.test(cita) && /no est[aá]n? en el programa oficial/.test(cita))) malCita.push(c.titulo + ': es un añadido y no lo dice');
    if (!esAnadida && !(/^📎 Programa oficial de Español/.test(cita) && /redacción nuestra/.test(cita))) malCita.push(c.titulo + ': no dice que sale del programa y que la redacción es nuestra');
  });
  ok(!malCita.length, 'cada cita nombra un apartado que el programa sí trae, sin página ni hoja', malCita.slice(0, 6));
  ok(anadidas.length === 3, 'las tres tarjetas añadidas dicen que no están en el programa oficial', anadidas.length);

  /* ── 4 · cada pregunta lleva su cita y su «dónde se estudia» ── */
  titulo('4 · La cita y el «dónde se estudia» de cada pregunta');
  const todas = bancoViejo.concat(bancoNuevo);
  ok(bancoViejo.length === 40 && bancoNuevo.length === 40, 'los dos bancos del examen traen 40 preguntas cada uno', [bancoViejo.length, bancoNuevo.length]);
  const sinDato = todas.filter(q => !q.k || !String(q.curriculo || '').trim() || !dondeDe(q).trim()).map(q => q.k || (q.q || q.term || '').slice(0, 30));
  ok(!sinDato.length, 'ninguna pregunta va sin su cita del programa ni sin su «dónde se estudia»', sinDato.slice(0, 6));
  const malCurr = [];
  todas.forEach(q => {
    const cu = String(q.curriculo || '');
    paginasMalas(cu, tramos).forEach(p => malCurr.push(q.k + ': «' + p + '» no es de ningún programa'));
    if (PAGINA_U_HOJA.test(cu)) malCurr.push(q.k + ': la cita vuelve a dar una página o una hoja');
    if (!/^(?:CNB de Media, Español de 11\.º: |AÑADIDO: )/.test(cu)) malCurr.push(q.k + ': la cita no dice de qué programa sale');
    if (!entreComillas(cu).length) malCurr.push(q.k + ': la cita no nombra ningún apartado del programa');
    entreComillas(cu).forEach(f => { if (!enAlgunPrograma(f)) malCurr.push(q.k + ': el programa no dice «' + f.slice(0, 50) + '»'); });
  });
  ok(!malCurr.length, 'la cita de cada pregunta dice de qué programa sale y nombra frases que el programa trae, sin página ni hoja', malCurr.slice(0, 6));
  const actividades = llano(sinEtiquetas(alumno));
  const hojas = (ficha.match(/<section class="pagina"|<div class="pagina"/g) || []).length;
  const sinSitio = [];
  todas.forEach(q => dondeDe(q).split(' · ').forEach(parte => {
    let m;
    if ((m = /^Guía \(Aprende\): (.+)$/.exec(parte))) { if (!titulosGuia.includes(m[1])) sinSitio.push(q.k + ': la guía no tiene el título «' + m[1] + '»'); }
    else if ((m = /^Ficha, página (\d+)$/.exec(parte))) { if (!(Number(m[1]) >= 1 && Number(m[1]) <= hojas)) sinSitio.push(q.k + ': la ficha no tiene la página ' + m[1]); }
    else if ((m = /^Actividad (?:Clasifica: |Laboratorio: )?«?(.+?)»?$/.exec(parte))) { if (!actividades.includes(llano(m[1])) && !llano(JSON.stringify(C.classGroups || '')).includes(llano(m[1]))) sinSitio.push(q.k + ': no hay actividad «' + m[1] + '»'); }
    else sinSitio.push(q.k + ': sitio que no se entiende: «' + parte + '»');
  }));
  ok(!sinSitio.length, 'y manda a estudiar a un título de la guía o a una actividad que existe', sinSitio.slice(0, 6));
  /* El panel que se lo dice al alumno después de calificar. */
  const evaluacion = bloque(alumno, 's-evaluacion', 'div') || '';
  const pintaDonde = (/function ppPintaDonde\(\)\{[\s\S]*?\n\}\n/.exec(guion) || [''])[0];
  ok(/<div id="pp-donde"[^>]*\bhidden\b[^>]*>/.test(evaluacion) && /despues\('gradeEval',ppPintaDonde\)/.test(guion) && /despues\('genEval',/.test(guion) && /f\.it\.estudia\|\|f\.it\.fuente/.test(pintaDonde),
    'al calificar, la misión le pinta al alumno dónde se estudia cada pregunta que falló, y lo quita al generar otra forma');
  ok(pintaDonde && !/\.it\.a\b|\.it\.o\b|\.it\.def\b|\.it\.acc\b|Respuesta/.test(pintaDonde), 'y ese panel no repite la respuesta: dice a qué tarjeta ir');
  /* El reparto de la correcta, banco por banco: lo mide con las 50 formas
     verifica-conceptual-banco-grande; aquí se mira el banco crudo. */
  const reparto = banco => { const n = [0, 0, 0, 0]; (banco || []).forEach(q => n[q.a]++); return n; };
  const r1 = reparto(C.evalMCBank), r2 = reparto(C.evalMCBankNuevo);
  ok(Math.max(...r1) <= 4 && Math.max(...r2) <= 4, 'en la selección, ninguna letra se lleva más de 4 de cada 10 correctas', [r1, r2]);
  const vf = banco => (banco || []).filter(q => q.a === true).length;
  ok(vf(C.evalTFBank) === 5 && vf(C.evalTFBankNuevo) === 5, 'y el verdadero o falso va mitad y mitad', [vf(C.evalTFBank), vf(C.evalTFBankNuevo)]);

  /* ── 5 · ningún grado a la vista ───────────────────────────── */
  titulo('5 · Ningún grado a la vista del alumno');
  const pintado = cadenas(Object.keys(C).filter(k => typeof C[k] !== 'function').map(k => C[k]))
    .filter(c => c.llave !== 'curriculo' && c.llave !== 'grado');
  const conGrado = [];
  const miraGrado = (txt, donde) => { const m = GRADO.exec(txt); if (m) conGrado.push(donde + ': «' + txt.slice(Math.max(0, m.index - 25), m.index + 25) + '»'); };
  miraGrado(sinEtiquetas(alumno), 'la página');
  pintado.forEach(c => miraGrado(sinEtiquetas(c.txt), 'contenido.js (' + c.llave + ')'));
  miraGrado(fichaTxt, 'la ficha');
  ok(!conGrado.length, 'ni la página fuera de las tarjetas del docente, ni lo que pinta el contenido, ni la ficha dicen grado ni modalidad', conGrado.slice(0, 5));

  /* ── 6 · nada regala la respuesta ──────────────────────────── */
  titulo('6 · Nada regala la respuesta');
  const regaladas = [];
  const palabras = t => llano(t).split(' ').filter(Boolean);
  [].concat(C.evalCPBank || [], C.evalCPBankNuevo || []).forEach(q => {
    if ((' ' + llano(q.q) + ' ').includes(' ' + llano(q.a) + ' ')) regaladas.push(q.k + ': la oración ya dice «' + q.a + '»');
  });
  [].concat(C.evalMCBank || [], C.evalMCBankNuevo || []).forEach(q => {
    const enunciado = ' ' + llano(q.q) + ' ';
    const buena = llano(sinLetra(q.o[q.a]));
    /* Cuando la pregunta pide señalar una parte del propio mensaje, las
       opciones son trozos del enunciado: ahí no hay regalo. Lo hay cuando
       la correcta es la única que el enunciado ya trae. */
    const otras = q.o.filter((o, i) => i !== q.a && llano(sinLetra(o)).length > 3 && enunciado.includes(' ' + llano(sinLetra(o)) + ' ')).length;
    if (buena.length > 3 && !otras && enunciado.includes(' ' + buena + ' ')) regaladas.push(q.k + ': el enunciado ya dice «' + sinLetra(q.o[q.a]) + '»');
  });
  [].concat(C.evalPRBank || [], C.evalPRBankNuevo || []).forEach(q => {
    const largas = palabras(q.term).filter(p => p.length > 4);
    if (largas.some(p => palabras(q.def).includes(p))) regaladas.push(q.k + ': la definición dice el término');
  });
  ok(!regaladas.length, 'ninguna pregunta del examen lleva escrita su propia respuesta', regaladas.slice(0, 6));
  const pistas = [];
  (L.preguntas || []).forEach((p, n) => {
    const buena = (p.opciones || []).filter(o => o.ok);
    if (buena.length !== 1) return;
    if (llano(p.pista).includes(llano(buena[0].txt))) pistas.push('pregunta ' + (n + 1) + ': la pista dice la respuesta');
  });
  const nombresClase = (L.clases || []).map(c => llano(c.nombre));
  const nombresTipo = (L.tipos || []).map(t => llano(t.nombre));
  if (/\b(es|esto es|se trata de) (publicidad|propaganda)\b/.test(llano(L.pistaClase || ''))) pistas.push('la pista de la clase de mensaje dice cuál es');
  if (/\bes (de genero|etnico|religioso|ninguno)\b/.test(llano(L.pistaTipo || ''))) pistas.push('la pista del estereotipo dice cuál es');
  (L.recursos || []).forEach(r => (L.anuncios || []).forEach(an => (an.partes || []).forEach(pt => {
    if (pt.es === r.id && llano(r.pista).includes(llano(pt.txt))) pistas.push('la pista de ' + r.nombre + ' copia la pieza');
  })));
  ok(nombresClase.length === 3 && nombresTipo.length === 4 && L.pistaClase && L.pistaTipo && L.pistaVersion && (L.recursos || []).every(r => r.pista) && (L.preguntas || []).every(p => p.pista) && !pistas.length,
    'las pistas del laboratorio dicen en qué fijarse y no cuál es la respuesta', pistas);
  /* Al fallar, el guion solo puede pintar la pista: el porqué se lee al acertar. */
  const fallos = guion.match(/ppAviso\('div','pp-no'[^;]*;/g) || [];
  ok(fallos.length >= 5 && fallos.every(f => /pista/i.test(f) && !/porque|\.es\b|nombre/.test(f)), 'y al fallar, el guion pinta la pista y nunca el porqué ni el nombre de la correcta', fallos.length);

  /* ── 7 · todo ejemplo es nuestro, y nada es real ───────────── */
  titulo('7 · Todo ejemplo es nuestro, y nada es real');
  const dialogos = alumno.match(/<div class="dialogo">[\s\S]*?<\/div>/gi) || [];
  const sinFirma = dialogos.filter(d => !/^Ejemplo nuestro/.test(sinEtiquetas((/<span class="d-autor">([\s\S]*?)<\/span>/i.exec(d) || [])[1] || '')));
  ok(dialogos.length >= 6 && !sinFirma.length, 'cada recuadro de ejemplo de la página lleva su firma «Ejemplo nuestro» (' + dialogos.length + ')', sinFirma.map(d => sinEtiquetas(d).slice(0, 50)));
  const recuadros = ficha.match(/<div class="dialogo">[\s\S]*?<\/div>/gi) || [];
  const sinFirmaF = recuadros.filter(r => !/^Ejemplo nuestro/.test(sinEtiquetas((/<small>([\s\S]*?)<\/small>/i.exec(r) || [])[1] || '')));
  ok(recuadros.length >= 2 && !sinFirmaF.length, 'y cada recuadro de ejemplo de la ficha también', [recuadros.length, sinFirmaF.length]);
  ok(/no existen/.test(sinEtiquetas(guia)) && /de los ejemplos son inventados/.test(fichaTxt), 'la guía dice que las marcas, los partidos y las personas de los ejemplos no existen, y la ficha, que son inventados');
  ok((L.anuncios || []).length >= 3 && (L.anuncios || []).every(an => /^Ejemplo nuestro/.test(an.nota || '')) && (guion.match(/Ejemplo nuestro: [a-z]+ inventado para esta misión/g) || []).length >= 3,
    'los anuncios y los mensajes del laboratorio se dicen inventados');
  const zonas = [];
  ['s-aprende', 's-estructura', 's-lab', 's-tareas', 's-recursos'].forEach(id => zonas.push({ donde: 'la página (' + id + ')', txt: sinEtiquetas(bloque(paginaVista, id, 'div') || '') }));
  pintado.forEach(c => zonas.push({ donde: 'contenido.js (' + c.llave + ')', txt: sinEtiquetas(c.txt) }));
  zonas.push({ donde: 'la ficha', txt: fichaTxt });
  const reales = [], desconocidos = [];
  zonas.forEach(z => {
    const m = REALES.exec(z.txt);
    if (m) reales.push(z.donde + ': «' + z.txt.slice(Math.max(0, m.index - 25), m.index + 30) + '»');
    for (const p of z.txt.matchAll(POLITICO)) if (!INVENTADOS.includes(p[1] + ' ' + p[2])) desconocidos.push(z.donde + ': «' + p[0] + '»');
  });
  ok(!reales.length, 'no hay ninguna marca, medio, partido ni político de verdad', reales.slice(0, 5));
  ok(!desconocidos.length, 'y todo partido, movimiento, planilla o candidata que se nombra es de los inventados', desconocidos.slice(0, 5));
  const tGrados = bloque(pagina, 'docente-grados', 'div');
  const grados = sinEtiquetas(tGrados || '');
  const usados = INVENTADOS.filter(n => zonas.some(z => z.txt.includes(n)));
  const sinDeclarar = usados.filter(n => !grados.includes(n.replace(/^(planilla|candidata) /, '')));
  ok(usados.length >= 4 && !sinDeclarar.length && /Valle Sereno/.test(grados) && /no existen/.test(grados) && /cámbialo/.test(grados),
    'la tarjeta del docente lista los nombres políticos inventados y le dice que los cambie si coinciden con uno de su zona', sinDeclarar);
  const ajenas = [];
  const miraAjena = (txt, donde) => { const m = FUENTE_AJENA.exec(txt); if (m) ajenas.push(donde + ': «' + txt.slice(Math.max(0, m.index - 25), m.index + 30) + '»'); };
  /* De la página se miran las pestañas donde se lee y se escribe, sin las
     tarjetas del docente (que sí fechan el programa). La constancia no: su
     «0%» es el avance del alumno, no un dato. */
  ['s-aprende', 's-estructura', 's-lab', 's-tareas', 's-recursos'].forEach(id => miraAjena(sinEtiquetas(bloque(alumno, id, 'div') || ''), 'la página (' + id + ')'));
  pintado.forEach(c => miraAjena(sinEtiquetas(c.txt), 'contenido.js (' + c.llave + ')'));
  miraAjena(fichaTxt.replace(/© \d{4}[^.]*\./g, ''), 'la ficha');
  ok(!ajenas.length, 'a la vista del alumno no hay cifras, años, autores ni el diccionario', ajenas.slice(0, 5));
  ok(![a.pagina, a.contenido, a.ficha, a.propio].some(t => /\bSTEAM\b/.test(t)), 'y la misión no se anuncia como STEAM');

  /* ── 8 · la Inteligencia Artificial, como en toda la plataforma ── */
  titulo('8 · La Inteligencia Artificial se dice como en toda la plataforma');
  const deep = IA.find(c => c.clave === 'deepfake') || {}, veri = IA.find(c => c.clave === 'verificar') || {};
  const sinPunto = t => String(t || '').replace(/\.$/, '');
  ok(deep.corta && deep.definicion && veri.corta && veri.definicion, 'js/data/ia-conceptos.js trae «deepfake» y «verificar»');
  ok(/<script src="\.\.\/\.\.\/js\/data\/ia-conceptos\.js\?v=\d+"><\/script>/.test(a.pagina) && /id="pp-deepfake"/.test(alumno) && /id="pp-verificar"/.test(alumno) && /IA_CONCEPTOS/.test(guion) && /pp-deepfake/.test(guion) && /pp-verificar/.test(guion),
    'la página carga ese vocabulario y el guion pinta con él las dos definiciones');
  const pr = k => (C.evalPRBankNuevo || []).concat(C.evalPRBank || []).find(q => q.k === k) || {};
  ok(pr('pr-falsificacion-profunda').def === sinPunto(deep.corta) && pr('pr-falsificacion-profunda').term === deep.palabra, 'el examen define la falsificación profunda con las palabras del vocabulario', [pr('pr-falsificacion-profunda').def, deep.corta]);
  ok(pr('pr-verificar').def === sinPunto(veri.corta) && pr('pr-verificar').term === veri.palabra, 'y verificar, también', [pr('pr-verificar').def, veri.corta]);
  ok(fichaTxt.includes(deep.definicion), 'la ficha copia la definición entera de falsificación profunda');
  const deRepuesto = sinEtiquetas(bloque(alumno, 'pp-verificar', 'div') || '');
  ok(llano(deRepuesto).includes(llano(sinPunto(veri.corta))), 'lo que la página deja escrito por si el guion no carga dice lo mismo que el vocabulario', deRepuesto);
  const cartaIA = cartas.find(c => c.titulo === 'Inteligencia Artificial y anuncios') || { cuerpo: '' };
  ok(/No se trata de tener miedo/.test(sinEtiquetas(cartaIA.cuerpo)) && /comprobar antes de creer/.test(sinEtiquetas(cartaIA.cuerpo)) && /forma de noticia/.test(sinEtiquetas(cartaIA.cuerpo)),
    'la tarjeta enseña a comprobar, no a tener miedo, y cuenta la publicidad con forma de noticia');

  /* ── 9 · el laboratorio ────────────────────────────────────── */
  titulo('9 · El laboratorio');
  const idsClase = (L.clases || []).map(c => c.id);
  ok(idsClase.join() === 'publicidad,propaganda,informa' && (L.mensajes || []).length >= 9 && idsClase.every(id => (L.mensajes || []).filter(m => m.es === id).length >= 2) && (L.mensajes || []).every(m => idsClase.includes(m.es) && m.porque),
    'cada mensaje es publicidad, propaganda o solo informa, y de las tres clases hay más de uno', (L.mensajes || []).length);
  const idsRec = (L.recursos || []).map(r => r.id);
  const malAnuncio = [];
  (L.anuncios || []).forEach((an, n) => {
    (an.pide || []).forEach(id => {
      if (!idsRec.includes(id)) malAnuncio.push('anuncio ' + (n + 1) + ': pide un recurso que no existe (' + id + ')');
      if ((an.partes || []).filter(p => p.es === id).length !== 1) malAnuncio.push('anuncio ' + (n + 1) + ': la pieza «' + id + '» no está una sola vez');
    });
    if ((an.pide || []).length < 4) malAnuncio.push('anuncio ' + (n + 1) + ': pide menos de cuatro piezas');
    (an.partes || []).forEach(p => { if (!idsRec.includes(p.es)) malAnuncio.push('anuncio ' + (n + 1) + ': una pieza con recurso desconocido'); });
  });
  ok(['eslogan', 'imagen', 'color', 'sonido'].every(id => idsRec.includes(id)) && !malAnuncio.length, 'cada pieza que el taller pide está, una sola vez, en su anuncio', malAnuncio);
  const idsTipo = (L.tipos || []).map(t => t.id);
  const malCaso = [];
  (L.estereotipos || []).forEach((e, n) => {
    if (!idsTipo.includes(e.tipo)) malCaso.push('caso ' + (n + 1) + ': tipo desconocido');
    const buenas = (e.versiones || []).filter(v => v.ok).length;
    if (e.tipo === 'ninguno' ? (e.versiones || []).length !== 0 : buenas !== 1 || (e.versiones || []).length < 3) malCaso.push('caso ' + (n + 1) + ': no tiene una sola versión respetuosa entre tres');
    if (e.tipo !== 'ninguno' && !(e.vigila || []).length) malCaso.push('caso ' + (n + 1) + ': el revisor no tiene qué buscar');
  });
  ok(idsTipo.join() === 'genero,etnico,religioso,ninguno' && idsTipo.every(id => (L.estereotipos || []).some(e => e.tipo === id)) && !malCaso.length,
    'hay casos de género, étnico, religioso y uno sin estereotipo, y cada uno tiene una sola versión respetuosa', malCaso);
  const malPreg = (L.preguntas || []).filter(p => (p.opciones || []).filter(o => o.ok).length !== 1 || (p.opciones || []).length !== 3 || !p.porque).map(p => p.pregunta);
  const preguntadas = (L.preguntas || []).map(p => llano(p.pregunta));
  ok((L.preguntas || []).length >= 6 && !malPreg.length && ['quien lo paga', 'que quiere de mi', 'que no dice', 'quien lo hizo y como lo compruebo'].every(t => preguntadas.some(p => p.includes(t))),
    'las cuatro preguntas de la lectura crítica se practican, cada una con una sola respuesta', malPreg);
  const lab = bloque(alumno, 's-lab', 'div') || '';
  const idsLab = ['lab-display', 'pp-clases', 'pp-res1', 'pp-anuncio-titulo', 'pp-pide', 'pp-partes', 'pp-res2', 'pp-estereo', 'pp-tipos', 'pp-res3', 'pp-versiones', 'pp-e-propia',
    'pp-preg-mensaje', 'pp-preg-ops', 'pp-res4', 'pp-plan-tipo', 'pp-p-que', 'pp-p-publico', 'pp-p-accion', 'pp-p-eslogan', 'pp-plan-formato', 'pp-p-texto', 'pp-p-firma', 'pp-plan-normas', 'pp-revision', 'pp-hoja-plan'];
  const sinId = idsLab.filter(id => !new RegExp('\\bid="' + id + '"').test(lab));
  ok(!sinId.length, 'la página trae los cinco paneles del laboratorio', sinId);
  const cajas = [...lab.matchAll(/<(?:input|textarea)\b[^>]*\bid="([^"]+)"/g)].map(m => m[1]);
  const sinNombre = cajas.filter(id => !new RegExp('<label\\b[^>]*\\bfor="' + id + '"').test(lab));
  ok(cajas.length === 7 && !sinNombre.length, 'cada caja donde el alumno escribe tiene nombre para quien la oye y no la ve', sinNombre.length ? sinNombre : cajas.length);
  /* Ninguna caja pide un dato personal: la única que dice «nombre» lo pide inventado. */
  const rotulos = [...lab.matchAll(/<label\b[^>]*>([\s\S]*?)<\/label>/g)].map(m => sinEtiquetas(m[1]));
  const personales = rotulos.filter(r => /\b(tu nombre|c[oó]mo te llamas|apellido|tel[eé]fono|direcci[oó]n|correo|edad|d[oó]nde vives|tu escuela|tu colegio|tu centro)\b/i.test(r) || (/nombre/i.test(r) && !/inventado/i.test(r) && !/no nombres/i.test(r)));
  ok(!personales.length && /No escribas tu nombre ni el de nadie/.test(sinEtiquetas(lab)) && /no se guarda ni se envía/.test(sinEtiquetas(lab)),
    'ninguna caja pide un dato personal, y el taller le dice al alumno que no escriba ninguno y que nada se guarda', personales);
  ok(!/\.innerHTML\s*=|insertAdjacentHTML|document\.write/.test(guion), 'el guion del laboratorio no pinta nada como HTML: lo que escribe el alumno es texto');
  ok(!/localStorage|sessionStorage|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|document\.cookie/.test(guion), 'ni guarda ni envía lo que el alumno escribe');
  ok(!/Math\.random/.test(guion), 'ni echa suertes');
  ok(!/\b(addXP|gainXP|xp\s*\+=|pts\(|fin\()/.test(guion), 'ni reparte XP: no es un juego de aciertos');
  ok(/MotorMisiones\.registrarLaboratorio\(/.test(guion), 'y se registra en el motor como laboratorio de la misión');
  ok(/no es una nota/i.test(guion) && /aquí no se guarda/.test(guion), 'el revisor le dice al alumno que lo suyo no es una nota, y que no se guarda');

  /* ── 10 · la campaña ───────────────────────────────────────── */
  titulo('10 · La campaña: idea, boceto, prueba y mejora');
  const enOrden = txt => { let i = -1; return PASOS.every(e => { const j = txt.indexOf(e, i + 1); if (j < 0) return false; i = j; return true; }); };
  const cartaCamp = cartas.find(c => c.titulo === 'Crear una campaña ética') || { cuerpo: '' };
  ok(enOrden(sinEtiquetas(cartaCamp.cuerpo)), 'la guía da los cuatro pasos en su orden');
  const plan = L.plan || {};
  ok((plan.pasos || []).length === 4 && (plan.pasos || []).every((p, i) => p.indexOf(PASOS[i] + ':') === 0), 'el laboratorio los tiene en el mismo orden', plan.pasos);
  ok((plan.tipos || []).map(t => t.id).join() === 'causa,emprendimiento' && (plan.formatos || []).map(f => f.id).join() === 'afiche,cuna,guion' && (plan.normas || []).length >= 6 && plan.palabrasEslogan === 8 && (plan.lista || []).length >= 6,
    'el plan se arma para una causa o un emprendimiento inventado, como afiche, cuña o guion, con normas éticas de dónde escoger');
  ok(/ppRevisaPlan\(\)/.test(lab) && /ppArmaPlan\(\)/.test(lab) && /ppRevisaVersion\(\)/.test(lab), 'el laboratorio deja revisar y armar el plan, y revisar la versión propia de un anuncio');
  const tareas = bloque(alumno, 's-tareas', 'div') || '';
  const tAfiche = sinEtiquetas(bloque(tareas, 'tarea-afiche', 'div') || ''), tCuna = sinEtiquetas(bloque(tareas, 'tarea-cuna-guion', 'div') || '');
  ok(tAfiche && tCuna, 'la pestaña Tareas trae la tarea del afiche y la de la cuña o el guion');
  ok(enOrden(tAfiche) && enOrden(tCuna.replace('El texto', 'Boceto')) && /comunidad/.test(tAfiche) && /inventado/.test(tCuna), 'las dos siguen los pasos; una pide una causa de su comunidad y la otra deja inventar un emprendimiento');
  ok(/papel y lápiz/.test(tCuna) && /cartulina reciclada/.test(tAfiche), 'y se hacen con materiales sencillos');
  const renglones = (ficha.match(/<div class="renglones">([\s\S]*?)<\/div>\s*<\/div>/g) || []).map(r => (r.match(/<div>/g) || []).length);
  ok(renglones.length === 2 && renglones.every(n => n >= 5) && /<div class="boceto">/.test(ficha), 'la ficha trae renglones para el plan y para la cuña o el guion, y un recuadro para el boceto', renglones);
  ok(/Taller: el plan de tu campaña/.test(ficha) && /Taller: tu cuña de 20 segundos o tu guion de 30/.test(ficha) && /Taller: el boceto de tu afiche/.test(ficha), 'con sus tres títulos');
  ok(/Rúbrica/i.test(ficha) && /idea, boceto, prueba y mejora/.test(fichaTxt), 'y la rúbrica con que el docente lo valora nombra los cuatro pasos');

  /* ── 11 · las tarjetas del docente ─────────────────────────── */
  titulo('11 · Las tarjetas del docente');
  const tRef = bloque(pagina, 'docente-referencia', 'div');
  const recursos = bloque(pagina, 's-recursos', 'div') || '';
  ok(tGrados && tRef, 'están «docente-grados» y «docente-referencia»');
  ok(tGrados && tRef && recursos.includes(tGrados) && recursos.includes(tRef), 'y las dos van en la pestaña Recursos');
  const ref = sinEtiquetas(tRef || '');
  ok(/11\.º/.test(grados) && /\bBCH\b/.test(grados) && /\bBTP\b/.test(grados) && /7\.º, 8\.º y 9\.º grado: solo apoyo/.test(grados),
    '«Para el docente» dice qué grado y qué bachillerato la usa, y que III Ciclo es solo apoyo');
  ok(/propuesta/i.test(grados) && /Cuándo darla/i.test(grados), 'y que cuándo darla es una propuesta');
  ok(/Lo que el alumno crea/.test(grados) && /no califica/.test(grados) && /Datos personales: ninguno/.test(grados), 'le dice qué crea el alumno, que el revisor no califica y que no se pide ningún dato personal');
  ok(grados.includes(CE13) && grados.includes(CE32) && grados.includes(CE33), 'los criterios CE1.3, CE3.2 y CE3.3 se copian enteros, como los escribe el programa');
  const liBch = sinEtiquetas(((tRef || '').match(/<li\b[\s\S]*?<\/li>/gi) || []).find(l => l.includes(PROGRAMAS[0].marca)) || '');
  ok(/Versión Preliminar 2025/.test(liBch) && /hoja es la página impresa más 101/.test(liBch), 'la referencia dice que el programa principal es la «Versión Preliminar 2025» y cómo se cuenta la hoja');
  const malCnb = [];
  const lis = (tRef || '').match(/<li\b[\s\S]*?<\/li>/gi) || [];
  PROGRAMAS.forEach(doc => {
    if (a.dcnb[doc.trozo] === undefined) { malCnb.push('falta _dev/dcnb/' + doc.trozo); return; }
    const li = sinEtiquetas(lis.find(l => l.includes(doc.marca)) || '');
    if (!li) { malCnb.push('la referencia no nombra: ' + doc.de); return; }
    paginasMalas(li, tramos).forEach(p => malCnb.push(doc.de + ': «' + p + '» no es de ningún programa'));
    doc.citas.forEach(c => {
      if (!llanos[doc.id].includes(llano(c.frase))) malCnb.push(doc.de + ': el programa no dice «' + c.frase + '»');
      if (!(c.h >= tramos[doc.id][0] && c.h <= tramos[doc.id][1])) malCnb.push(doc.de + ': la hoja ' + c.h + ' no es de ese programa (' + tramos[doc.id].join(' a ') + ')');
      const marca = c.clave || c.frase;
      const i = li.indexOf(marca);
      if (i < 0) { malCnb.push(doc.de + ': la referencia no dice «' + marca + '»'); return; }
      /* la hoja de esa frase: la primera que sigue o, en el DCNEB, la última que la antecede */
      const trozo = doc.antes ? li.slice(0, i) : li.slice(i);
      const hs = [...trozo.matchAll(/(?:pág\. (\d+)(?: impresa)?, )?hoja (\d+) del PDF/g)];
      const h = doc.antes ? hs[hs.length - 1] : hs[0];
      if (!h || Number(h[2]) !== c.h) malCnb.push(doc.de + ': «' + marca + '» es de la hoja ' + c.h + ' y la referencia dice ' + (h ? h[2] : 'ninguna'));
      else if (doc.salto !== null && Number(h[1]) !== c.h + doc.salto) malCnb.push(doc.de + ': a la hoja ' + c.h + ' le toca la pág. ' + (c.h + doc.salto) + ' y la referencia dice ' + h[1]);
    });
  });
  ok(!malCnb.length, 'cada frase del programa que cita la referencia está en _dev/dcnb/, con su hoja dentro del tramo y la página impresa que le toca', malCnb.slice(0, 6));
  const anad = bloque(pagina, 'docente-anadidos', 'ul') || '';
  ok((anad.match(/<li\b/gi) || []).length === 3 && (anad.match(/AÑADIDO:/g) || []).length === 3 && /maneras de convencer/.test(anad) && /redes sociales e influenciadores/i.test(anad) && /Inteligencia Artificial y anuncios/.test(anad),
    'la referencia anuncia los tres bloques AÑADIDOS', (anad.match(/<li\b/gi) || []).length);
  const pend = bloque(pagina, 'docente-pendientes', 'ul') || '';
  const nPend = (pend.match(/<li\b/gi) || []).length;
  const pideEn = [/manual o un libro de texto oficial/i, /raya entre las dos/, /Diccionario de la lengua española no se consultó/, /estrategias persuasivas/, /Programación mensual/i, /versión definitiva/i, /leyes de publicidad y de protección al consumidor/i, /Casos reales de falsificaciones/i];
  const sinPend = pideEn.filter(r => !r.test(sinEtiquetas(pend))).map(String);
  ok(nPend === 7 && !sinPend.length, 'la lista de pendientes dice las siete fuentes que faltan', sinPend.length ? sinPend : nPend);
  ok(/Ejemplo nuestro/.test(ref) && /redacción de la plataforma/.test(ref) && /no define ninguno/.test(ref), 'la referencia dice que los ejemplos son propios y que las definiciones son redacción de la plataforma');
  /* El diccionario solo se nombra para decir que NO se consultó. */
  const refSinPend = sinEtiquetas((tRef || '').replace(pend, '')) + ' ' + grados;
  ok(!/\bRAE\b|\bDLE\b|Real Academia|Diccionario de la lengua/i.test(refSinPend), 'y fuera de la lista de pendientes no se nombra al diccionario como fuente');

  /* ── 12 · enlaces, QR y guiones largos ─────────────────────── */
  titulo('12 · Enlaces en los dos sentidos y ningún guion largo');
  ok(recursos.includes('../../' + FICHA), 'la misión enlaza su ficha');
  ok(/qr-mision-publicidad-propaganda\.png/.test(ficha) && a.hayQr, 'la ficha trae el QR de la misión, y el QR existe');
  ok(/pestaña Recursos/.test(fichaTxt), 'y su nota al docente manda a la pestaña Recursos, que es donde está lo curricular');
  const conRaya = Object.keys(a.textos).filter(k => RAYA.test(a.textos[k]));
  ok(!conRaya.length, 'ningún archivo de la misión lleva un guion largo, ni en lo que se lee ni en los comentarios', conRaya);

  return filas;
}

/* ── leer lo de verdad ───────────────────────────────────────── */
function deVerdad() {
  const dcnb = {};
  PROGRAMAS.forEach(d => {
    const p = path.join(RAIZ, '_dev/dcnb', d.trozo);
    if (fs.existsSync(p)) dcnb[d.trozo] = fs.readFileSync(p, 'utf8');
  });
  const a = {
    pagina: lee(PAGINA),
    contenido: lee(CARPETA + '/js/contenido.js'),
    propio: lee(CARPETA + '/js/publicidad-propaganda-propio.js'),
    ficha: lee(FICHA),
    catalogo: lee('js/data/misiones.js'),
    ia: lee('js/data/ia-conceptos.js'),
    dcnb,
    hayQr: fs.existsSync(path.join(RAIZ, QR))
  };
  /* Lo que se mira para los guiones largos: todo lo que es de esta misión,
     con sus comentarios, y las dos sondas que la vigilan. */
  a.textos = {
    'la página': a.pagina, 'contenido.js': a.contenido, 'el guion del laboratorio': a.propio, 'la ficha': a.ficha,
    'ficha.js': lee(CARPETA + '/js/ficha.js'), 'la hoja de estilos': lee(CARPETA + '/css/publicidad-propaganda.css'),
    'esta sonda': lee('_dev/verifica-publicidad-propaganda.js')
  };
  const naveg = path.join(RAIZ, '_dev/verifica-publicidad-propaganda-navegador.js');
  if (fs.existsSync(naveg)) a.textos['la sonda de navegador'] = fs.readFileSync(naveg, 'utf8');
  return a;
}

/* ── el ensayo: cada regla, rota a propósito ─────────────────── */
function copia(a) {
  const c = Object.assign({}, a);
  c.dcnb = Object.assign({}, a.dcnb);
  c.textos = Object.assign({}, a.textos);
  return c;
}
/* Cambia un trozo y avisa si el trozo no estaba: un ensayo que no rompe nada
   sale «verde» y parece que la regla no vigila, cuando lo que falló fue el
   ensayo. */
function cambia(txt, de, a) {
  if (typeof de === 'string' ? !txt.includes(de) : !de.test(txt)) throw new Error('el ensayo no encontró qué romper: ' + de);
  return txt.replace(de, a);
}
const ENSAYOS = [
  /* el catálogo */
  ['el catálogo le pone un grado', /nivel se dice sin número/, a => { a.catalogo = cambia(a.catalogo, /grade: 'Bachillerato'(?=[^\n]*media-publicidad-propaganda)/, "grade: '11.º BCH'"); }],
  ['el catálogo la llama distinto', /la llaman igual/, a => { a.catalogo = cambia(a.catalogo, "title: 'Publicidad y propaganda'", "title: 'La publicidad'"); }],
  ['el catálogo le da la etapa de otra misión', /no pisa la de otra/, a => { a.catalogo = cambia(a.catalogo, /etapa: 18(?=[^\n]*media-publicidad-propaganda)/, 'etapa: 17'); }],
  ['la página se queda con un total viejo de etapas', /misma etapa/, a => { a.pagina = cambia(a.pagina, /Etapa 18 de \d+/, 'Etapa 18 de 17'); }],
  /* los bloques */
  ['a un bloque se le quita su tarjeta en la guía', /^bloque 4, /, a => { a.pagina = cambia(a.pagina, '<h2>🗳️ La propaganda política</h2>', '<h2>🗳️ Los mensajes de campaña</h2>'); }],
  ['el examen deja de preguntar un bloque', /^bloque 8, /, a => { a.contenido = cambia(a.contenido, /Guía \(Aprende\): Inteligencia Artificial y anuncios/g, 'Guía (Aprende): Lectura crítica: tres preguntas'); }],
  ['la ficha pierde un bloque', /^bloque 5, /, a => { a.ficha = cambia(a.ficha, /estereotipo/gi, 'molde'); }],
  ['la guía pierde una de las tres preguntas', /las tres preguntas de la lectura crítica/, a => { a.pagina = cambia(a.pagina, /¿Qué no dice\?/gi, '¿Qué calla?'); }],
  /* ⚠️ dato sin cita */
  ['una tarjeta de la guía se queda sin cita (dato sin cita)', /traen su cita/, a => { a.pagina = cambia(a.pagina, /<p class="pp-cita">📎 Programa oficial de Español: «Publicidad y propaganda»[\s\S]*?<\/p>/, ''); }],
  ['una tarjeta cita un apartado que el programa no trae', /nombra un apartado que el programa sí trae/, a => { a.pagina = cambia(a.pagina, '<p class="pp-cita">📎 Programa oficial de Español: «Publicidad y propaganda»', '<p class="pp-cita">📎 Programa oficial de Español: «Mercadeo y ventas»'); }],
  ['una tarjeta vuelve a dar la página impresa', /nombra un apartado que el programa sí trae/, a => { a.pagina = cambia(a.pagina, '«Análisis y comprensión de la información» (contenidos actitudinales).', '«Análisis y comprensión de la información» (contenidos actitudinales), pág. 10 impresa, hoja 111 del PDF.'); }],
  ['una tarjeta añadida deja de decir que es un añadido', /nombra un apartado que el programa sí trae/, a => { a.pagina = cambia(a.pagina, '📎 Añadido de la plataforma: las redes sociales y los influenciadores no están en el programa oficial. Amplían', '📎 Programa oficial de Español:'); }],
  ['una pregunta del examen se queda sin su cita (dato sin cita)', /sin su cita del programa/, a => { a.contenido = cambia(a.contenido, /(k:'tf-quien-paga',estudia:'[^']*',grado:'11\.º',)curriculo:'[^']*'/, "$1curriculo:''"); }],
  ['una pregunta del examen se queda sin su «dónde se estudia»', /sin su cita del programa/, a => { a.contenido = cambia(a.contenido, /(k:'cp-firma',)fuente:'[^']*',/, '$1'); }],
  ['la página pierde el panel de «dónde se estudia»', /le pinta al alumno dónde se estudia/, a => { a.pagina = cambia(a.pagina, 'id="pp-donde"', 'id="pp-otro"'); }],
  ['el guion deja de pintar el «dónde se estudia» al calificar', /le pinta al alumno dónde se estudia/, a => { a.propio = cambia(a.propio, "despues('gradeEval',ppPintaDonde);", ''); }],
  ['el panel de «dónde se estudia» repite la respuesta (respuesta regalada)', /no repite la respuesta/, a => { a.propio = cambia(a.propio, "'Pregunta '+f.n+'. '+String(f.texto)", "'Pregunta '+f.n+' (era '+f.it.a+'). '+String(f.texto)"); }],
  ['una pregunta manda a un título que la guía no tiene', /manda a estudiar a un título/, a => { a.contenido = cambia(a.contenido, "fuente:'Guía (Aprende): Redes sociales e influenciadores'", "fuente:'Guía (Aprende): Las redes'"); }],
  /* ⚠️ página fuera de tramo */
  ['una tarjeta cita un contenido que el programa no trae', /nombra un apartado que el programa sí trae/, a => { a.pagina = cambia(a.pagina, '«Elementos que se conjugan al realizar una imagen (color, sonido, mensaje)» (contenidos procedimentales, Unidad IV)', '«Elementos de la imagen publicitaria» (contenidos procedimentales, Unidad IV)'); }],
  ['una tarjeta vuelve a dar una hoja sola', /nombra un apartado que el programa sí trae/, a => { a.pagina = cambia(a.pagina, '(contenidos procedimentales, Unidad I). La definición', '(contenidos procedimentales, Unidad I), hoja 111 del PDF. La definición'); }],
  ['la cita de una pregunta vuelve a dar su página', /dice de qué programa sale y nombra frases/, a => { a.contenido = cambia(a.contenido, /(k:'tf-quien-paga'[^\n]*?«Análisis y comprensión de la información»)/, '$1 (pág. 10 impresa, hoja 111 del PDF)'); }],
  ['la cita de una pregunta no dice de qué programa sale', /dice de qué programa sale y nombra frases/, a => { a.contenido = cambia(a.contenido, /(k:'tf-quien-paga'[^\n]*?curriculo:')CNB de Media, Español de 11\.º: /, '$1'); }],
  ['la cita de una pregunta no nombra ningún apartado', /dice de qué programa sale y nombra frases/, a => { a.contenido = cambia(a.contenido, /(k:'tf-quien-paga'[^\n]*?curriculo:')[^']*'/, "$1CNB de Media, Español de 11.º: un contenido del programa'"); }],
  ['la cita de una pregunta cambia la frase del criterio', /dice de qué programa sale y nombra frases/, a => { a.contenido = cambia(a.contenido, /(k:'tf-quien-paga'[^\n]*?)«Emite juicios críticos sobre los mensajes/, '$1«Emite opiniones sobre los mensajes'); }],
  ['la referencia del docente cita una hoja fuera del tramo (página fuera de tramo)', /la página impresa que le toca/, a => { a.pagina = cambia(a.pagina, '«La prensa», en la pág. 11 impresa, hoja 112 del PDF', '«La prensa», en la pág. 111 impresa, hoja 212 del PDF'); }],
  ['la referencia le cambia la hoja a un apartado del DCNEB', /la página impresa que le toca/, a => { a.pagina = cambia(a.pagina, 'De 8.º, pág. 134 impresa, hoja 130 del PDF: «originalidad', 'De 8.º, pág. 135 impresa, hoja 131 del PDF: «originalidad'); }],
  ['la referencia cita una frase que el programa no dice', /la página impresa que le toca/, a => { const k = PROGRAMAS[0].trozo; a.dcnb[k] = cambia(a.dcnb[k], /Propaganda política y su influencia en la sociedad/g, 'Propaganda política'); }],
  ['falta un trozo del currículo', /la página impresa que le toca/, a => { delete a.dcnb[PROGRAMAS[1].trozo]; }],
  /* ⚠️ grado visible */
  ['una tarjeta de la guía dice el grado (grado visible)', /dicen grado ni modalidad/, a => { a.pagina = cambia(a.pagina, '📎 Programa oficial de Español: «Publicidad y propaganda»', '📎 Programa oficial de Español de 11.º grado: «Publicidad y propaganda»'); }],
  ['una pregunta dice la modalidad (grado visible)', /dicen grado ni modalidad/, a => { a.contenido = cambia(a.contenido, "{q:'Saber quién paga un mensaje", "{q:'En el BCH se aprende que saber quién paga un mensaje"); }],
  ['la ficha dice el nivel (grado visible)', /dicen grado ni modalidad/, a => { a.ficha = cambia(a.ficha, 'Taller: el plan de tu campaña', 'Taller de Educación Media: el plan de tu campaña'); }],
  /* ⚠️ respuesta regalada */
  ['una oración de completar ya dice su respuesta (respuesta regalada)', /lleva escrita su propia respuesta/, a => { a.contenido = cambia(a.contenido, "son el recurso llamado ___.',a:'color'", "son el color, el recurso llamado ___.',a:'color'"); }],
  ['el enunciado de una selección ya dice la correcta (respuesta regalada)', /lleva escrita su propia respuesta/, a => { a.contenido = cambia(a.contenido, '¡Galletas Crocantina, el antojo de tu tarde! Llévalas en la pulpería». ¿Qué clase de mensaje es?', '¡Galletas Crocantina, el antojo de tu tarde! Llévalas en la pulpería». Esta publicidad, ¿qué clase de mensaje es?'); }],
  ['la definición de un pareado dice su término (respuesta regalada)', /lleva escrita su propia respuesta/, a => { a.contenido = cambia(a.contenido, "{term:'Eslogan',def:'Frase corta y pegajosa", "{term:'Eslogan',def:'El eslogan: frase corta y pegajosa"); }],
  ['una pista del laboratorio dice la respuesta (respuesta regalada)', /en qué fijarse y no cuál es/, a => { a.contenido = cambia(a.contenido, /(opciones:\[\{txt:'Los lectores de la revista',ok:false\},\{txt:'Quien fabrica el colchón Nubecita',ok:true\}[^\n]*?pista:')/, '$1Quien fabrica el colchón Nubecita. '); }],
  ['la pista de la clase de mensaje dice cuál es (respuesta regalada)', /en qué fijarse y no cuál es/, a => { a.contenido = cambia(a.contenido, "pistaClase:'Fíjate en lo que el mensaje quiere de ti", "pistaClase:'Esto es publicidad. Fíjate en lo que el mensaje quiere de ti"); }],
  ['al fallar, el guion pinta el porqué (respuesta regalada)', /nunca el porqué/, a => { a.propio = cambia(a.propio, "'No es eso. '+d.pistaClase+' Prueba otra vez.'", "'No es eso. '+m.porque+' '+d.pistaClase+' Prueba otra vez.'"); }],
  /* ⚠️ marca o político real */
  ['un ejemplo usa una marca de verdad (marca real)', /ninguna marca, medio, partido ni político de verdad/, a => { a.contenido = cambia(a.contenido, 'Galletas Crocantina', 'Coca-Cola'); }],
  ['la guía nombra un partido de verdad (político real)', /ninguna marca, medio, partido ni político de verdad/, a => { a.pagina = cambia(a.pagina, /Partido Colmena/, 'Partido Nacional'); }],
  ['la ficha nombra a una política de verdad (político real)', /ninguna marca, medio, partido ni político de verdad/, a => { a.ficha = cambia(a.ficha, 'Movimiento Aurora', 'movimiento de Xiomara'); }],
  ['la guía nombra una red social por su marca (marca real)', /ninguna marca, medio, partido ni político de verdad/, a => { a.pagina = cambia(a.pagina, '<h2>📱 Redes sociales e influenciadores</h2>', '<h2>📱 Redes sociales e influenciadores</h2><p>En TikTok pasa mucho.</p>'); }],
  ['aparece un partido que nadie declaró inventado', /es de los inventados/, a => { a.contenido = cambia(a.contenido, 'Unión Colibrí', 'Alianza Jaguar'); }],
  ['la tarjeta del docente deja de listar un partido inventado', /lista los nombres políticos inventados/, a => { a.pagina = cambia(a.pagina, 'el Movimiento Aurora, la Unión Colibrí', 'la Unión Colibrí'); }],
  /* todo ejemplo es nuestro */
  ['un recuadro de la página pierde la firma', /cada recuadro de ejemplo de la página/, a => { a.pagina = cambia(a.pagina, '<span class="d-autor">Ejemplo nuestro</span>', '<span class="d-autor"></span>'); }],
  ['un recuadro de la ficha pierde la firma', /cada recuadro de ejemplo de la ficha/, a => { a.ficha = cambia(a.ficha, /<small>Ejemplo nuestro[^<]*<\/small>/, ''); }],
  ['un anuncio del laboratorio deja de decirse inventado', /se dicen inventados/, a => { a.contenido = cambia(a.contenido, "nota:'Ejemplo nuestro: el producto es inventado.'", "nota:'Un refresco muy conocido.'"); }],
  ['una pregunta mete una cifra inventada', /no hay cifras, años, autores/, a => { a.contenido = cambia(a.contenido, "{q:'Saber quién paga un mensaje", "{q:'El 80 % de la gente ignora que saber quién paga un mensaje"); }],
  ['la guía cuenta un caso con año', /no hay cifras, años, autores/, a => { a.pagina = cambia(a.pagina, '<h2>🤖 Inteligencia Artificial y anuncios</h2>', '<h2>🤖 Inteligencia Artificial y anuncios</h2><p>En 2024 circuló un video falso de un presidente.</p>'); }],
  ['la ficha le cuelga una definición al diccionario', /no hay cifras, años, autores/, a => { a.ficha = cambia(a.ficha, 'Taller: el plan de tu campaña', 'Según el diccionario, una campaña es un plan'); }],
  ['la misión se anuncia como STEAM', /no se anuncia como STEAM/, a => { a.pagina = cambia(a.pagina, '<h2>🎨 Crear una campaña ética</h2>', '<h2>🎨 Crear una campaña ética</h2><p>Proyecto STEAM.</p>'); }],
  /* la Inteligencia Artificial */
  ['el examen define la falsificación profunda con otras palabras', /con las palabras del vocabulario/, a => { a.contenido = cambia(a.contenido, "def:'Foto, voz o video fabricados que parecen reales'", "def:'Video trucado con una máquina'"); }],
  ['el vocabulario cambia y la ficha se queda con la definición vieja', /copia la definición entera/, a => { a.ia = cambia(a.ia, 'Foto, audio o video hechos con Inteligencia Artificial', 'Imagen, audio o video hechos con Inteligencia Artificial'); }],
  ['la página deja de cargar el vocabulario de Inteligencia Artificial', /carga ese vocabulario/, a => { a.pagina = cambia(a.pagina, /<script src="\.\.\/\.\.\/js\/data\/ia-conceptos\.js\?v=\d+"><\/script>/, ''); }],
  ['la tarjeta de Inteligencia Artificial enseña el miedo', /no a tener miedo/, a => { a.pagina = cambia(a.pagina, 'No se trata de tener miedo ni de dudar de todo', 'Hay que desconfiar de todo'); }],
  /* el laboratorio */
  ['el laboratorio se queda sin mensajes que solo informan', /de las tres clases hay más de uno/, a => { a.contenido = cambia(a.contenido, /es:'informa'/g, "es:'publicidad'"); }],
  ['un anuncio pide una pieza que no trae', /está, una sola vez, en su anuncio/, a => { a.contenido = cambia(a.contenido, "{txt:'«Cada gota cuenta»',es:'eslogan'}", "{txt:'«Cada gota cuenta»',es:'llamado'}"); }],
  ['un caso se queda con dos versiones respetuosas', /una sola versión respetuosa/, a => { a.contenido = cambia(a.contenido, "las niñas también pueden mirar las herramientas.»',ok:false", "las niñas también pueden mirar las herramientas.»',ok:true"); }],
  ['una pregunta del laboratorio se queda sin respuesta', /cada una con una sola respuesta/, a => { a.contenido = cambia(a.contenido, "{txt:'Quien fabrica el colchón Nubecita',ok:true}", "{txt:'Quien fabrica el colchón Nubecita',ok:false}"); }],
  ['la página pierde un panel del laboratorio', /cinco paneles/, a => { a.pagina = cambia(a.pagina, 'id="pp-hoja-plan"', 'id="pp-otra"'); }],
  ['una caja del laboratorio pierde su nombre', /tiene nombre para quien la oye/, a => { a.pagina = cambia(a.pagina, 'for="pp-p-texto"', 'for="pp-otra"'); }],
  ['una caja del laboratorio pide el nombre del alumno (dato personal)', /ninguna caja pide un dato personal/, a => { a.pagina = cambia(a.pagina, /(<label for="pp-p-firma" class="pp-campo-t">)[^<]*/, '$18. Tu nombre y tu apellido'); }],
  ['el taller deja de avisar que no se escriben datos personales', /ninguna caja pide un dato personal/, a => { a.pagina = cambia(a.pagina, 'No escribas tu nombre ni el de nadie, ni teléfonos ni direcciones.', 'Escribe con calma.'); }],
  ['el laboratorio pinta como HTML lo que escribe el alumno', /no pinta nada como HTML/, a => { a.propio += '\nfunction ppMal(x){document.getElementById("pp-revision").innerHTML = x;}'; }],
  ['el laboratorio guarda la campaña del alumno', /ni guarda ni envía/, a => { a.propio += '\nfunction ppGuarda(x){localStorage.setItem("plan", x);}'; }],
  ['el laboratorio echa suertes', /ni echa suertes/, a => { a.propio += '\nfunction ppAzar(){return Math.random();}'; }],
  /* la campaña */
  ['la guía da los pasos de la campaña en otro orden', /la guía da los cuatro pasos/, a => { a.pagina = cambia(a.pagina, /(Crear una campaña ética<\/h2>[\s\S]*?)2\. Boceto([\s\S]*?)3\. Prueba/, '$12. Prueba$23. Boceto'); }],
  ['el plan se queda con dos normas', /el plan se arma/, a => { a.contenido = cambia(a.contenido, /normas:\[[^\]]+\]/, "normas:['Digo la verdad.','No me burlo de nadie.']"); }],
  ['el plan pierde un formato', /el plan se arma/, a => { a.contenido = cambia(a.contenido, "{id:'guion',", "{id:'video',"); }],
  ['se quita la tarea de la cuña o el guion', /tarea del afiche y la de la cuña/, a => { a.pagina = cambia(a.pagina, 'id="tarea-cuna-guion"', 'id="tarea-otra"'); }],
  ['la ficha pierde los renglones del guion', /renglones para el plan/, a => { a.ficha = cambia(a.ficha, /<div class="renglones"><div>1\.<\/div>[\s\S]*?<\/div>\s*<\/div>/, '<div class="renglones"><div>1.</div></div>'); }],
  ['la ficha pierde el recuadro del boceto', /renglones para el plan/, a => { a.ficha = cambia(a.ficha, '<div class="boceto">', '<div class="otro">'); }],
  /* las tarjetas del docente */
  ['se borra la tarjeta «Para el docente»', /están «docente-grados»/, a => { a.pagina = cambia(a.pagina, 'id="docente-grados"', 'id="grados"'); }],
  ['la tarjeta del docente deja de decir la modalidad', /qué grado y qué bachillerato/, a => { a.pagina = cambia(a.pagina, '<div class="t-art">11.º grado, BTP</div>', '<div class="t-art">11.º grado</div>').replace(/(id="docente-grados"[\s\S]*?)CE3\.3 del BTP/, '$1CE3.3'); if (/\bBTP\b/.test(sinEtiquetas(bloque(a.pagina, 'docente-grados', 'div') || ''))) throw new Error('el ensayo no encontró qué romper: quedó un BTP en la tarjeta'); }],
  ['la referencia calla que el programa es una versión preliminar', /Versión Preliminar 2025/, a => { a.pagina = cambia(a.pagina, /Es la <strong>Versión Preliminar 2025<\/strong>: lo dice el pie de cada página\./, ''); }],
  ['la referencia deja de anunciar un añadido', /tres bloques AÑADIDOS/, a => { a.pagina = cambia(a.pagina, '<strong>AÑADIDO: redes sociales e influenciadores.</strong>', '<strong>Redes sociales e influenciadores.</strong>'); }],
  ['se borra una fuente pendiente', /siete fuentes que faltan/, a => { a.pagina = cambia(a.pagina, /<li><strong>Las leyes de publicidad y de protección al consumidor de Honduras<\/strong>[\s\S]*?<\/li>/, ''); }],
  ['se borra la lista de pendientes', /siete fuentes que faltan/, a => { a.pagina = cambia(a.pagina, 'id="docente-pendientes"', 'id="pendientes"'); }],
  ['la referencia le cuelga las definiciones al diccionario', /no se nombra al diccionario como fuente/, a => { a.pagina = cambia(a.pagina, 'Todas las definiciones de la misión son redacción de la plataforma, y así', 'Todas las definiciones de la misión son redacción de la plataforma, contrastada con el Diccionario de la lengua española, y así'); }],
  /* enlaces y guiones */
  ['la misión deja de enlazar su ficha', /enlaza su ficha/, a => { a.pagina = cambia(a.pagina, /\.\.\/\.\.\/fichas\/ficha-publicidad-propaganda\.html/g, '../../fichas/index.html'); }],
  ['falta el QR', /el QR existe/, a => { a.hayQr = false; }],
  ['se cuela un guion largo en un comentario', /ningún archivo de la misión lleva un guion largo/, a => { a.textos['el guion del laboratorio'] += '\n/* el alumno ' + String.fromCharCode(8212) + ' que lee ' + String.fromCharCode(8212) + ' lo nota */'; }]
];

/* ── a correr ────────────────────────────────────────────────── */
const real = deVerdad();
const filas = revisa(real);
let fallos = 0;
console.log('\n════════ PUBLICIDAD Y PROPAGANDA ════════');
filas.forEach(f => {
  if (f.titulo) { console.log('\n── ' + f.titulo + ' ──'); return; }
  if (!f.bien) fallos++;
  const extra = f.extra !== undefined && (!f.bien || typeof f.extra === 'number') ? '  → ' + JSON.stringify(f.extra) : '';
  console.log((f.bien ? '  ✓ ' : '  ✘ ') + f.txt + extra);
});

console.log('\n── Ensayo: cada regla, rota a propósito ──');
let ciegos = 0;
ENSAYOS.forEach(([que, debe, rompe]) => {
  let rojas;
  try {
    const c = copia(real);
    rompe(c);
    rojas = revisa(c).filter(f => f.txt && !f.bien);
  } catch (e) {
    ciegos++; console.log('  ✘ ' + que + '  → ' + e.message); return;
  }
  const vio = rojas.some(f => debe.test(f.txt));
  if (!vio) ciegos++;
  console.log((vio ? '  ✓ ' : '  ✘ ') + 'se pone roja si ' + que + (vio ? '' : '  → salieron rojas: ' + JSON.stringify(rojas.map(f => f.txt))));
});

if (fallos || ciegos) {
  console.log('\n❌ ' + (fallos ? fallos + ' fallo(s) en la misión' : '') + (fallos && ciegos ? ' y ' : '') + (ciegos ? ciegos + ' regla(s) que no se ponen rojas cuando deben' : '') + '.\n');
  process.exit(1);
}
console.log('\n✅ TODO EN VERDE: los nueve bloques están en todas partes, cada dato lleva su cita del programa, sin página fuera de Recursos, ningún ejemplo es real y lo curricular vive en las tarjetas del docente.\n');
