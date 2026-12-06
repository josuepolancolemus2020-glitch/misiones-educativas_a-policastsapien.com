#!/usr/bin/env node
/* ─────────────────────────────────────────────────────────────────────────
   M.E.T.A.S · El sitio no publica el correo personal ni el de la cuenta

   El pie de las misiones llevaba un Gmail personal, al lado del ícono
   del correo. Ese buzón no es el del proyecto. El de la cuenta
   (metas@) tampoco puede salir en una página: es con el que se entra,
   y publicarlo es dejar la llave en la puerta.

   Lo que sí se lee es contacto@policastsapien.com, en el pie y en
   cualquier mailto de contacto. Si algún día hay un correo de ayuda,
   ese es soporte@ y esta sonda no lo prohíbe.

   Se mira solo lo que el sitio sirve. _config.yml saca el taller
   (_dev, _privado, docs, las copias viejas). Jekyll, además, no
   publica una carpeta que empieza por «_» o por «.». La auditoría de
   septiembre y la guía del correo de recuperación se quedan con el
   texto de entonces: no son una página. El usuario de GitHub
   (…-glitch) no es el Gmail, y el correo interno del docente
   (@cuentas.metas…) no es el de la cuenta: esta sonda no los confunde.

   Uso:  node _dev/verifica-correo-publicado.js
   ───────────────────────────────────────────────────────────────────── */
'use strict';
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');

/* Lo mismo que el exclude de _config.yml, más lo que Jekyll ignora
   por el nombre. Si el sitio empieza a publicar otra carpeta, esta
   lista tiene que decirlo: si no, la sonda miraría el taller y se
   pondría roja por un archivo que nadie abre. */
const CARPETAS_FUERA = new Set([
  'node_modules', '.git', '_dev', '_privado', 'docs', 'www', 'android',
  'pruebas-dispositivos', '.claude', '.idea', '.github'
]);
const ARCHIVOS_FUERA = new Set(['CLAUDE.md', 'README.md']);
const BINARIO = new Set([
  'png', 'jpg', 'jpeg', 'gif', 'webp', 'ico', 'woff', 'woff2',
  'ttf', 'otf', 'pdf', 'mp3', 'mp4', 'zip', 'gz', 'br', 'wasm'
]);

/* El @ puede ir escrito, escapado en una dirección o como entidad.
   El usuario de GitHub lleva «-glitch» pegado: no es el correo. */
const GMAIL = /josuepolancolemus2020(?!-glitch)(?:\s*(?:\+|%2b)\s*)?(?:@|%40|&#0*64;|&#x0*40;)[\s'"]*gmail\.com/i;
const GMAIL_PARTES = /josuepolancolemus2020(?!-glitch)/i;
const CUENTA = /(^|[^a-z0-9.])metas(?:\s*(?:\+|%2b)\s*)?(?:@|%40|&#0*64;|&#x0*40;)[\s'"]*policastsapien\.com/i;

function publicado(rel) {
  const trozos = rel.split(path.sep);
  if (trozos.some(t => CARPETAS_FUERA.has(t) || t.startsWith('.') || t.startsWith('_'))) return false;
  if (ARCHIVOS_FUERA.has(trozos[trozos.length - 1])) return false;
  return true;
}

function archivos() {
  const out = [];
  (function anda(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name.startsWith('.') || e.name.startsWith('_')) continue;
      const p = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (!CARPETAS_FUERA.has(e.name)) anda(p);
      } else {
        const ext = e.name.includes('.') ? e.name.split('.').pop().toLowerCase() : '';
        if (BINARIO.has(ext)) continue;
        const rel = path.relative(RAIZ, p);
        if (publicado(rel)) out.push(p);
      }
    }
  })(RAIZ);
  return out.sort();
}

const fallos = [];
let mirados = 0;
for (const f of archivos()) {
  let texto;
  try { texto = fs.readFileSync(f); } catch (_) { continue; }
  if (texto.includes(0)) continue;
  texto = texto.toString('utf8');
  mirados++;
  const rel = path.relative(RAIZ, f);
  const lineas = texto.split('\n');
  let vioGmail = false;
  lineas.forEach((linea, i) => {
    const baja = linea.toLowerCase();
    const gmail = GMAIL.test(baja) || (GMAIL_PARTES.test(baja) && /gmail\.com/.test(baja));
    const cuenta = CUENTA.test(baja);
    if (gmail) vioGmail = true;
    if (gmail || cuenta) {
      fallos.push({
        f: rel,
        n: i + 1,
        cual: gmail && cuenta ? 'gmail y cuenta' : (gmail ? 'gmail personal' : 'correo de la cuenta'),
        t: linea.trim().slice(0, 140)
      });
    }
  });
  /* Armado en dos renglones: el nombre en uno y «@gmail.com» en el
     siguiente. En la misma línea ya se vio arriba. */
  const junto = texto.toLowerCase();
  if (!vioGmail && GMAIL_PARTES.test(junto) && /gmail\.com/.test(junto)) {
    const n = lineas.findIndex(l => GMAIL_PARTES.test(l.toLowerCase()));
    fallos.push({
      f: rel,
      n: n + 1,
      cual: 'gmail personal, armado por partes',
      t: (lineas[n] || '').trim().slice(0, 140)
    });
  }
}

console.log(`\n════ EL SITIO NO PUBLICA EL CORREO PERSONAL NI EL DE LA CUENTA · ${mirados} archivos ════\n`);
if (!fallos.length) {
  console.log('✅ Ni el Gmail personal ni el correo de la cuenta están en lo que se publica.\n');
  process.exit(0);
}
fallos.forEach(x => console.log(`  ❌ ${x.f}:${x.n}  (${x.cual})\n     ${x.t}`));
console.log(`\n❌ ${fallos.length} aparición(es). En el pie y el contacto va contacto@policastsapien.com. El correo de la cuenta no se publica.\n`);
process.exit(1);
