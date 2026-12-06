/* ============================================================
   M.E.T.A.S · La analítica de Cloudflare, una vez en cada página
   ------------------------------------------------------------
   Cloudflare Web Analytics cuenta visitas sin cookies ni datos
   personales. Lo que esta sonda vigila, y por qué:

   - Que TODAS las páginas públicas la lleven, justo antes de
     </body>. Las páginas se cuentan, no se escriben: la misión
     nueva que se copie de otra sin la etiqueta sale aquí.
   - Que ninguna la lleve DOS veces: contaría cada visita doble.
   - Que si alguna página trae una Content-Security-Policy, deje
     pasar el guion y el aviso de Cloudflare.
   - Que sw.js la deje pasar directo a la red: guardada, el
     teléfono se quedaría con un beacon viejo para siempre.

   Uso:  node _dev/verifica-analitica.js
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const { ETIQUETA_ANALITICA } = require('./lib-analitica');

const RAIZ = path.resolve(__dirname, '..');
/* Lo que no es el sitio: lo mismo que excluye _config.yml. */
const FUERA = new Set(['_dev', '_privado', 'docs', 'www', 'android', 'node_modules', '.git', '.github', '.claude', '.idea', 'pruebas-dispositivos']);

let fallos = 0;
const ok = (nombre, cond, extra) => {
  console.log((cond ? '  ✔ ' : '  ✘ ') + nombre + (cond || extra === undefined ? '' : ' → ' + extra));
  if (!cond) fallos++;
};

const paginas = [];
(function anda(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!FUERA.has(e.name)) anda(path.join(dir, e.name)); }
    else if (e.name.endsWith('.html')) paginas.push(path.join(dir, e.name));
  }
})(RAIZ);

const sinEtiqueta = [], dobles = [], fueraDeSitio = [], cspSinPermiso = [];
for (const f of paginas) {
  const s = fs.readFileSync(f, 'utf8');
  const rel = path.relative(RAIZ, f);
  const veces = s.split('static.cloudflareinsights.com/beacon.min.js').length - 1;
  if (veces === 0) sinEtiqueta.push(rel);
  if (veces > 1) dobles.push(rel);
  if (veces === 1 && !new RegExp(ETIQUETA_ANALITICA.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*</body>', 'i').test(s)) fueraDeSitio.push(rel);
  const csp = /<meta[^>]+http-equiv=["']Content-Security-Policy["'][^>]*content=["']([^"']*)["']/i.exec(s);
  if (csp && !(/script-src[^;]*static\.cloudflareinsights\.com/.test(csp[1]) && /connect-src[^;]*cloudflareinsights\.com/.test(csp[1]))) cspSinPermiso.push(rel);
}

console.log('— Las ' + paginas.length + ' páginas públicas —');
ok('todas llevan la analítica', sinEtiqueta.length === 0, sinEtiqueta.join(', '));
ok('ninguna la lleva dos veces', dobles.length === 0, dobles.join(', '));
ok('va exacta y justo antes de </body>', fueraDeSitio.length === 0, fueraDeSitio.join(', '));
ok('ninguna Content-Security-Policy la bloquea', cspSinPermiso.length === 0, cspSinPermiso.join(', '));

console.log('— sw.js —');
const sw = fs.readFileSync(path.join(RAIZ, 'sw.js'), 'utf8');
ok('deja pasar a la red lo de cloudflareinsights.com sin guardarlo',
  /if \(\/\(\^\|\\\.\)cloudflareinsights\\\.com\$\/\.test\(url\.hostname\)\) return;/.test(sw));

console.log(fallos === 0 ? '\n✅ La analítica va una vez en las ' + paginas.length + ' páginas.' : '\n❌ ' + fallos + ' fallo(s).');
process.exit(fallos ? 1 : 0);
