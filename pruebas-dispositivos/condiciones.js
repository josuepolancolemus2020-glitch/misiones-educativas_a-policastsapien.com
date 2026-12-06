/* ============================================================
   Qué aparatos y en qué idioma se abre la portada.
   ------------------------------------------------------------
   Son los teléfonos y la tablet que de verdad usa un aula
   hondureña, más la letra grande: el maestro présbita agranda
   la letra y el hueco útil de la pantalla se achica.

   La letra grande NO se simula con zoom de CSS. En la
   aplicación ese zoom se midió y se descartó: desalinea el
   dedo. Lo que el maestro toca es el paso «la más grande» de
   su propio botón de letra (145 %, índice 3 de METAS_LETRA_V1).
   El 150 % que pediría un navegador queda en 145 % porque es
   el tope que la aplicación deja, medido para que los nombres
   no se recorten. El viewport de 320×568 es la pantalla útil
   de un celular chico cuando esa letra ya ocupó su sitio.

   El inglés (en-US) no traduce la portada: sirve para ver si
   el aparato, con otra lengua y la misma hora de Tegucigalpa,
   mueve cajas o revienta un guion.
   ============================================================ */
'use strict';

const ZONA = 'America/Tegucigalpa';

/* Un Android de gama baja, de los que llegan al aula. 360×640 es
   el tamaño que se pidió medir, no el de un modelo de feria. */
const CELULAR_CHICO = {
  viewport: { width: 360, height: 640 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  userAgent: 'Mozilla/5.0 (Linux; Android 10; SM-A105M) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
};

const TABLET_VERTICAL = {
  viewport: { width: 800, height: 1280 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  userAgent: 'Mozilla/5.0 (Linux; Android 12; Xiaomi Pad) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
};

const TABLET_HORIZONTAL = {
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  userAgent: TABLET_VERTICAL.userAgent,
};

const LETRA_GRANDE = {
  viewport: { width: 320, height: 568 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  userAgent: CELULAR_CHICO.userAgent,
};

function condicion(parcial) {
  return Object.assign({
    zona: ZONA,
    navegador: 'chromium',
    letraGrande: false,
  }, parcial);
}

const CONDICIONES = [
  condicion({
    id: 'celular-chico-es',
    titulo: 'Celular chico, español de Honduras',
    etiqueta: '@chromium',
    locale: 'es-HN',
    pantalla: '360×640',
    aparato: 'Celular chico',
    contexto: CELULAR_CHICO,
  }),
  condicion({
    id: 'celular-chico-en',
    titulo: 'Celular chico, inglés',
    etiqueta: '@chromium',
    locale: 'en-US',
    pantalla: '360×640',
    aparato: 'Celular chico',
    contexto: CELULAR_CHICO,
  }),
  condicion({
    id: 'pixel-5-es',
    titulo: 'Celular mediano, español de Honduras',
    etiqueta: '@chromium',
    locale: 'es-HN',
    pantalla: 'Pixel 5',
    aparato: 'Celular mediano',
    dispositivo: 'Pixel 5',
  }),
  condicion({
    id: 'pixel-5-en',
    titulo: 'Celular mediano, inglés',
    etiqueta: '@chromium',
    locale: 'en-US',
    pantalla: 'Pixel 5',
    aparato: 'Celular mediano',
    dispositivo: 'Pixel 5',
  }),
  condicion({
    id: 'tablet-vertical-es',
    titulo: 'Tablet vertical, español de Honduras',
    etiqueta: '@chromium',
    locale: 'es-HN',
    pantalla: '800×1280',
    aparato: 'Tablet vertical',
    contexto: TABLET_VERTICAL,
  }),
  condicion({
    id: 'tablet-vertical-en',
    titulo: 'Tablet vertical, inglés',
    etiqueta: '@chromium',
    locale: 'en-US',
    pantalla: '800×1280',
    aparato: 'Tablet vertical',
    contexto: TABLET_VERTICAL,
  }),
  condicion({
    id: 'tablet-horizontal-es',
    titulo: 'Tablet horizontal, español de Honduras',
    etiqueta: '@chromium',
    locale: 'es-HN',
    pantalla: '1280×800',
    aparato: 'Tablet horizontal',
    contexto: TABLET_HORIZONTAL,
  }),
  condicion({
    id: 'tablet-horizontal-en',
    titulo: 'Tablet horizontal, inglés',
    etiqueta: '@chromium',
    locale: 'en-US',
    pantalla: '1280×800',
    aparato: 'Tablet horizontal',
    contexto: TABLET_HORIZONTAL,
  }),
  condicion({
    id: 'letra-grande-es',
    titulo: 'Letra grande en celular chico, español de Honduras',
    etiqueta: '@chromium',
    locale: 'es-HN',
    pantalla: '320×568',
    aparato: 'Letra grande',
    letraGrande: true,
    contexto: LETRA_GRANDE,
  }),
  /* Un solo pase en WebKit: un iPhone viejo o el navegador del
     aula que no es Chrome. El resto va en Chromium, que es lo
     que traen los Android de gama baja. */
  condicion({
    id: 'celular-chico-es-webkit',
    titulo: 'Celular chico, español de Honduras, navegador WebKit',
    etiqueta: '@webkit',
    locale: 'es-HN',
    pantalla: '360×640',
    aparato: 'Celular chico (WebKit)',
    navegador: 'webkit',
    contexto: CELULAR_CHICO,
  }),
];

module.exports = { CONDICIONES, ZONA };
