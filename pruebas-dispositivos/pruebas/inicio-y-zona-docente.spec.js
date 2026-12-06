/* ============================================================
   Portada → Zona Docente → volver al inicio.
   ------------------------------------------------------------
   Una condición (aparato, idioma, letra) abre la copia local,
   mira la portada, toca «Zona Docente», mira esa vista y
   vuelve por el menú. No escribe correo ni contraseña: entrar
   llamaría a la base, y la base está cortada.

   Los avisos de diseño se guardan y no rompen la prueba.
   La rompen un error de JavaScript de verdad, una petición
   que haya logrado salir, o un flujo que no abre o no vuelve.
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const { test, expect, devices } = require('@playwright/test');
const { CONDICIONES, ZONA } = require('../condiciones');
const { bloquearRed, esLocal, hostname } = require('../bloquear-red');
const { auditar } = require('../auditar');
const { capturar } = require('../capturar');
const { hallazgosDe, clasificarError } = require('../frases');

const REPORTE = path.join(__dirname, '..', 'reporte');
const PARCIALES = path.join(REPORTE, 'parciales');
const CAPTURAS = path.join(REPORTE, 'capturas');
const UMBRALES = { px: 8, toque: 40, toqueBarra: 36, tapa: 0.2 };

function contextoDe(condicion) {
  const base = condicion.dispositivo ? devices[condicion.dispositivo] : condicion.contexto;
  const resto = Object.assign({}, base);
  delete resto.defaultBrowserType;
  return Object.assign(resto, {
    locale: condicion.locale,
    timezoneId: ZONA,
    serviceWorkers: 'block',
    isMobile: true,
    hasTouch: true,
  });
}

function hostsDe(urls) {
  const n = {};
  urls.forEach(u => {
    const h = hostname(u) || u;
    n[h] = (n[h] || 0) + 1;
  });
  return n;
}

async function lista(page) {
  await page.waitForFunction(() => {
    const h = document.documentElement;
    return h.classList.contains('metas-lista') && !h.classList.contains('metas-cargando');
  }, null, { timeout: 20000 });
  await page.evaluate(() => (document.fonts && document.fonts.ready) || null);
}

for (const condicion of CONDICIONES) {
  test(condicion.titulo + ' ' + condicion.etiqueta, async ({ browser }, testInfo) => {
    test.setTimeout(90000);
    fs.mkdirSync(PARCIALES, { recursive: true });
    fs.mkdirSync(CAPTURAS, { recursive: true });

    const hallazgos = [];
    const graves = [];
    const fugas = [];
    let flujo = 'no se llegó a probar';
    let context;
    let red = { bloqueadas: [] };
    let capturaInicio = '';
    let capturaZona = '';
    let falloInesperado = null;

    const anotar = (h) => {
      hallazgos.push(h);
      if (h.gravedad === 'grave') graves.push(h);
    };

    try {
      context = await browser.newContext(contextoDe(condicion));
      /* Solo en el navegador de la prueba, y solo en esta
         condición: es la misma llave que ya usa la aplicación
         para la letra del maestro. No se renombra ni se toca
         el aparato de nadie. */
      if (condicion.letraGrande) {
        await context.addInitScript(() => {
          try { localStorage.setItem('METAS_LETRA_V1', '3'); } catch (e) { /* sin almacén, se mide la letra de siempre */ }
        });
      }
      red = await bloquearRed(context);
      const page = await context.newPage();
      page.on('pageerror', err => {
        const texto = String((err && err.message) || err);
        const clase = clasificarError(texto);
        if (!clase) return;
        anotar({
          gravedad: clase,
          tipo: 'consola',
          vista: 'Página',
          texto: 'Error de JavaScript: ' + texto.slice(0, 300),
        });
      });
      page.on('console', msg => {
        if (msg.type() !== 'error') return;
        const texto = msg.text();
        const clase = clasificarError(texto);
        if (!clase) return;
        anotar({
          gravedad: clase,
          tipo: 'consola',
          vista: 'Página',
          texto: (clase === 'grave' ? 'Error de JavaScript: ' : 'Aviso en la consola: ') + texto.slice(0, 300),
        });
      });
      page.on('response', res => {
        if (!esLocal(res.url())) fugas.push(res.url());
      });

      await page.goto('/', { waitUntil: 'domcontentloaded', timeout: 30000 });
      await lista(page);

      const medir = async (vista) => {
        const medicion = await page.evaluate(auditar, UMBRALES);
        hallazgosDe(medicion, vista).forEach(anotar);
        const archivo = path.join(CAPTURAS, condicion.id + '-' + (vista === 'Inicio' ? 'inicio' : 'zona-docente') + '.png');
        await capturar(page, archivo);
        await testInfo.attach(vista, { path: archivo, contentType: 'image/png' });
        return path.relative(REPORTE, archivo).split(path.sep).join('/');
      };

      capturaInicio = await medir('Inicio');

      const boton = page.locator('[data-metas="ir-zona-docente"]');
      await boton.scrollIntoViewIfNeeded();
      await boton.click();
      try {
        await expect(page.locator('#view-perfil.active')).toBeVisible({ timeout: 8000 });
        await expect(page.locator('#view-perfil .view-title')).toHaveText(/Zona Docente/);
        /* El formulario de entrar tiene que verse. No se rellena
           ni se envía: eso hablaría con la base. */
        await expect(page.locator('[data-metas="entrar-boton"]')).toBeVisible();
        await lista(page);
        capturaZona = await medir('Zona Docente');
        flujo = 'abrió la Zona Docente';
      } catch (e) {
        anotar({
          gravedad: 'grave',
          tipo: 'flujo',
          vista: 'Zona Docente',
          texto: 'Desde el inicio no se abrió la Zona Docente.',
        });
        try {
          const archivo = path.join(CAPTURAS, condicion.id + '-zona-docente.png');
          await page.screenshot({ path: archivo, fullPage: true });
          capturaZona = path.relative(REPORTE, archivo).split(path.sep).join('/');
        } catch (e2) { /* si ni la foto sale, el fallo de arriba basta */ }
      }

      if (flujo === 'abrió la Zona Docente') {
        try {
          await page.locator('#view-perfil .hamburger-btn').click();
          await page.locator('#app-drawer.open .drawer-item[data-view="view-inicio"]').click();
          await expect(page.locator('#view-inicio.active')).toBeVisible({ timeout: 8000 });
          await expect(page.locator('[data-metas="ir-zona-docente"]')).toBeVisible();
          flujo = 'abrió la Zona Docente y volvió al inicio';
        } catch (e) {
          anotar({
            gravedad: 'grave',
            tipo: 'flujo',
            vista: 'Zona Docente',
            texto: 'La Zona Docente se abrió, pero no se pudo volver al inicio por el menú.',
          });
        }
      }

      if (fugas.length) {
        anotar({
          gravedad: 'grave',
          tipo: 'red',
          vista: 'Página',
          texto: 'Una petición salió del sitio de prueba: ' + fugas.slice(0, 3).join(', '),
        });
      }
    } catch (e) {
      falloInesperado = e;
      const ya = graves.some(g => /se detuvo/.test(g.texto));
      if (!ya) {
        anotar({
          gravedad: 'grave',
          tipo: 'flujo',
          vista: 'Página',
          texto: 'La prueba se detuvo: ' + String((e && e.message) || e).slice(0, 300),
        });
      }
    } finally {
      const parcial = {
        id: condicion.id,
        titulo: condicion.titulo,
        aparato: condicion.aparato,
        pantalla: condicion.pantalla,
        locale: condicion.locale,
        zona: ZONA,
        navegador: condicion.navegador,
        letraGrande: condicion.letraGrande,
        orden: CONDICIONES.indexOf(condicion),
        flujo,
        capturaInicio,
        capturaZona,
        bloqueados: hostsDe(red.bloqueadas),
        hallazgos,
        graves: graves.map(g => g.texto),
      };
      try {
        fs.writeFileSync(path.join(PARCIALES, condicion.id + '.json'), JSON.stringify(parcial, null, 2));
      } catch (e) { /* el resumen dirá que faltó este aparato */ }
      hallazgos.filter(h => h.gravedad === 'aviso').forEach(h => {
        testInfo.annotations.push({ type: 'aviso', description: h.vista + ': ' + h.texto });
      });
      if (context) await context.close().catch(() => {});
    }

    if (graves.length) {
      expect(graves.map(g => g.texto), 'Errores graves o flujo roto').toEqual([]);
    } else if (falloInesperado) {
      throw falloInesperado;
    }
  });
}
