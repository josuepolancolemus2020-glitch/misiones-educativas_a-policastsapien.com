/* ============================================================
   M.E.T.A.S · Guía «Cómo usar ZipGrade» en Mi aula
   ------------------------------------------------------------
   Uso:  node _dev/verifica-guia-zipgrade.js

   ZipGrade es otra app. La guía solo explica cómo usarla. Esta
   sonda lee archivos: que la guía exista, que tenga los 7 pasos,
   que se abra desde Mi aula, que no use un menú desplegable, que
   no diga que M.E.T.A.S está integrado con ZipGrade, y que la
   hoja de respuestas esté en el repo, enlazada y en la caché.
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..');
function leer(rel) { return fs.readFileSync(path.join(RAIZ, rel), 'utf8'); }

let fallos = 0, pasan = 0;
function ok(m, c, extra) {
  if (c) { pasan++; console.log('  ✔ ' + m); }
  else { fallos++; console.log('  ✘ ' + m + (extra != null ? ' → ' + String(extra).slice(0, 240) : '')); }
}

const html = leer('index.html');
const ini = html.indexOf('id="view-mi-aula"');
const finVista = html.indexOf('id="view-gobierno"', ini);
const aula = ini >= 0 && finVista > ini ? html.slice(ini, finVista) : '';
const g0 = aula.indexOf('id="zg-guia"');
const g1 = aula.indexOf('<!-- /zg-guia -->');
const guia = g0 >= 0 && g1 > g0 ? aula.slice(g0, g1) : '';
const js = leer('js/tools/guia-zipgrade.js');
const sw = leer('sw.js');
const css = leer('css/mi-aula.css');
const pdfRel = 'assets/zipgrade/hoja-respuestas-metas.pdf';
const pdfRuta = path.join(RAIZ, pdfRel);
const pdf = fs.existsSync(pdfRuta) ? fs.readFileSync(pdfRuta) : Buffer.alloc(0);

console.log('\n── la guía, dentro de Mi aula ──');
ok('Mi aula tiene el botón «Revisar con ZipGrade»', /id="zg-abrir"[\s\S]*Revisar con ZipGrade/.test(aula));
ok('el botón abre la guía', /getElementById\('zg-abrir'\)/.test(js) && /guia\.hidden = false/.test(js));
ok('la guía tiene los 7 pasos, del 1 al 7',
  [1, 2, 3, 4, 5, 6, 7].every(n => guia.includes('data-paso="' + n + '"')));
ok('no usa un menú desplegable', !/<select\b/i.test(guia) && !/<select\b/i.test(js) && !/<select\b/i.test(css.slice(css.indexOf('Cómo usar ZipGrade'))));
ok('no dice que M.E.T.A.S esté integrado con ZipGrade',
  !/integrad/i.test(guia + js) && !/sincroniza/i.test(guia + js));

console.log('\n── imprimir: la hoja de M.E.T.A.S, y Drive solo como alternativa ──');
const baja = guia.indexOf('href="assets/zipgrade/hoja-respuestas-metas.pdf"');
const genericas = guia.indexOf('hojas genéricas');
const drive = guia.indexOf('https://drive.google.com/file/d/1QaVSfkcI_5xorBnAWPVN1_OP2HscWlLE/view?usp=sharing');
ok('el paso de imprimir dice que cada página trae dos hojas',
  /Cada página trae dos hojas: imprime la mitad de copias que alumnos y córtala por la mitad/.test(guia));
ok('el botón grande de descarga va antes que las hojas genéricas', baja >= 0 && genericas > baja);
ok('el botón dice «Descargar hoja de respuestas (PDF)»',
  /class="zg-bajar"[^>]*>Descargar hoja de respuestas \(PDF\)/.test(guia));
const paso3 = (guia.split('data-paso="3"')[1] || '').split('data-paso="4"')[0];
ok('el enlace de Drive está en el ⓘ de imprimir, y abre en otra pestaña',
  /También está en Google Drive/.test(paso3) && drive > baja
  && /href="https:\/\/drive\.google\.com\/file\/d\/1QaVSfkcI_5xorBnAWPVN1_OP2HscWlLE\/view\?usp=sharing"[^>]*target="_blank"/.test(paso3));
ok('los enlaces de fuera abren en otra pestaña',
  (guia.match(/<a\b[^>]*>/g) || []).filter(a => /href="https?:/.test(a)).every(a => /target="_blank"/.test(a)));

console.log('\n── la hoja y la caché ──');
ok('el PDF está en el repo', pdf.length > 100000, pdf.length);
ok('el título del PDF es «Hoja de respuestas M.E.T.A.S para ZipGrade»',
  pdf.includes(Buffer.from('Hoja de respuestas M.E.T.A.S para ZipGrade')));
ok('el PDF ya no trae la clave vieja de Canva',
  !pdf.includes(Buffer.from('SUSTANTIVOS')) && !pdf.includes(Buffer.from('CLAVE DE RESPUESTAS')));
ok('el service worker guarda la hoja y la guía',
  sw.includes("'./assets/zipgrade/hoja-respuestas-metas.pdf'")
  && sw.includes("'./js/tools/guia-zipgrade.js'"));
ok('los botones de la guía miden al menos 44 px',
  /\.zg-abrir, \.zg-cerrar, \.zg-bajar, \.zg-enlace, \.zg-info \{ min-height: 44px;/.test(css));
ok('la guía dice que la hoja solo admite 4 versiones, A B C y D',
  /Esta hoja solo admite 4 versiones: A, B, C y D/.test(guia) && !/30 versiones de clave/.test(guia));

console.log(fallos ? '\n✘ ' + fallos + ' fallo(s), ' + pasan + ' bien' : '\n✓ guía de ZipGrade (' + pasan + ' comprobaciones)');
process.exit(fallos ? 1 : 0);
