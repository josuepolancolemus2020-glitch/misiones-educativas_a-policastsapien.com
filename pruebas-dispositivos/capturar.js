/* La página de la aplicación NO se desliza: el scroll vive
   dentro de .view-scroll y el cuerpo tiene overflow hidden.
   Una captura «de página completa» del documento solo vería
   la primera pantalla. Para el reporte se afloja un momento
   esa caja, se saca la foto de todo lo que el maestro puede
   alcanzar deslizando, y se vuelve a dejar como estaba: la
   medición de antes no se repite sobre la caja aflojada. */
'use strict';

async function capturar(page, archivo) {
  await page.evaluate(() => {
    const html = document.documentElement;
    const body = document.body;
    const vista = document.querySelector('.view.active');
    const scroll = vista && vista.querySelector('.view-scroll');
    window.__metasCaptura = {
      html: html.getAttribute('style'),
      body: body.getAttribute('style'),
      vista: vista && vista.getAttribute('style'),
      scroll: scroll && scroll.getAttribute('style'),
    };
    html.style.overflow = 'visible';
    html.style.height = 'auto';
    body.style.overflow = 'visible';
    body.style.height = 'auto';
    if (vista) {
      vista.style.height = 'auto';
      vista.style.overflow = 'visible';
    }
    if (scroll) {
      scroll.style.overflow = 'visible';
      scroll.style.flex = 'none';
      scroll.style.height = 'auto';
    }
  });
  try {
    await page.screenshot({ path: archivo, fullPage: true });
  } finally {
    await page.evaluate(() => {
      const g = window.__metasCaptura || {};
      const poner = (el, valor) => {
        if (!el) return;
        if (valor == null) el.removeAttribute('style');
        else el.setAttribute('style', valor);
      };
      poner(document.documentElement, g.html);
      poner(document.body, g.body);
      const vista = document.querySelector('.view.active');
      poner(vista, g.vista);
      poner(vista && vista.querySelector('.view-scroll'), g.scroll);
      delete window.__metasCaptura;
    });
  }
}

module.exports = { capturar };
