/* ============================================================
   Playwright de las pruebas de aparatos.
   ------------------------------------------------------------
   Levanta el mismo servidor estático de _dev (puerto 8123)
   y abre la copia local. El reporte queda en reporte/ y no
   se versiona: es lo que el flujo de GitHub sube como
   artefacto.

   Dos navegadores nada más: Chromium (los Android) y WebKit
   (un pase). Firefox no aporta en estas pantallas y alarga
   la corrida.
   ============================================================ */
'use strict';

const path = require('path');

module.exports = {
  testDir: path.join(__dirname, 'pruebas'),
  outputDir: path.join(__dirname, 'reporte', 'resultados'),
  timeout: 90000,
  expect: { timeout: 8000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    ['html', { outputFolder: path.join(__dirname, 'reporte', 'html'), open: 'never' }],
  ],
  globalTeardown: require.resolve('./armar-resumen.js'),
  use: {
    baseURL: 'http://127.0.0.1:8123',
    serviceWorkers: 'block',
    timezoneId: 'America/Tegucigalpa',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'node ../_dev/servidor-estatico.js',
    url: 'http://127.0.0.1:8123/',
    reuseExistingServer: !process.env.CI,
    timeout: 20000,
  },
  projects: [
    { name: 'chromium', grep: /@chromium/, use: { browserName: 'chromium' } },
    { name: 'webkit', grep: /@webkit/, use: { browserName: 'webkit' } },
  ],
};
