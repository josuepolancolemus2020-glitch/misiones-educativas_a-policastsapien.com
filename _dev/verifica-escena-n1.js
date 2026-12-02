#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · La escena de «Conversar en lengua estándar», leída
   ------------------------------------------------------------
   N1 abre con la historia de Brayan y su constancia, y justo después
   lleva su escena (misiones/3ciclo-n1-conversacion/js/
   animacion-peticion.js): lo que Brayan dijo se parte en pedazos, cada
   pedazo sube «a la confianza» y en el cuaderno queda dicho en lengua
   estándar. Lo que es de toda animación lo miran verifica-animaciones y
   verifica-animacion-mision; esta mira lo que es de ESTA escena y se
   rompe sin dar error. Solo lee archivos: corre la escena con un
   aparato de mentira y le pregunta lo que dibuja y lo que dice.

   1. ⚠️ **Las dos frases son las de la historia, letra por letra.** La
      tarjeta con que abre la misión es el original. Si se corrige una
      palabra allá y no aquí, el alumno lee una cosa y ve otra.
   2. ⚠️ **No dice nada que la prueba pida.** La lista no está escrita
      aquí: se saca de los bancos del examen (los de siempre y los
      «Nuevo»). Ninguna respuesta de completar, ningún término de los
      pareados y ninguna opción correcta de selección aparece en lo que
      la escena dice o dibuja. Una pregunta nueva cuenta sola.
   3. **El marcador cuenta lo que hay**: las palabras que dijo, los
      pedazos, los renglones y lo que el alumno cambia salen de contar
      el dibujo, no de un número escrito.
   4. **Se lee como lo demás**: frases de 25 palabras o menos, sin
      guiones largos, de tú, y cada paso con su botón.
   5. **No pide voz de máquina ni micrófono.** «Escucharlo» y
      «Practicarlo» son del alumno: sin señal y en cualquier teléfono.
   6. **Su hoja tiene todo lo que la escena usa**: una clase sin regla
      se pinta negra y sin borde, sin un solo error en la consola. Y el
      botón que avanza se lee en todo su degradado.
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RAIZ = path.resolve(__dirname, '..');
const CARPETA = path.join(RAIZ, 'misiones', '3ciclo-n1-conversacion');
const ESCENA = path.join(CARPETA, 'js', 'animacion-peticion.js');

let fallos = 0;
const ok = (bien, txt, extra) => {
  if (!bien) fallos++;
  console.log((bien ? '  ✓ ' : '  ✘ ') + txt + (extra !== undefined ? '  → ' + JSON.stringify(extra) : ''));
};
const leer = f => fs.readFileSync(f, 'utf8');
const sinComentariosJs = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:\\'"])\/\/[^\n]*/g, '$1');
const sinEtiquetas = s => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

console.log('\nLa escena de N1 «Conversar en lengua estándar», leída del archivo');

const html = leer(path.join(CARPETA, 'n1-conversacion.html'));
const css = leer(path.join(CARPETA, 'css', 'n1-conversacion.css'));
ok(fs.existsSync(ESCENA), 'la escena existe (js/animacion-peticion.js)');
if (!fs.existsSync(ESCENA)) { console.log('\n✘ sin escena no hay nada que mirar'); process.exit(1); }
const fuente = leer(ESCENA);

/* ── la escena, corrida con un aparato de mentira ───────────────
   Un «elemento» que solo guarda lo que le ponen. Con eso basta para saber
   qué textos dibuja la escena, con qué clase y con qué marca, y qué dice
   en cada paso. Dónde queda cada cosa lo mide la sonda del navegador. */
function nodo(tag, attrs, padre) {
  const n = {
    tag, attrs: Object.assign({}, attrs), hijos: [], textContent: '', style: { setProperty() {} },
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k]; }
  };
  if (padre) padre.hijos.push(n);
  return n;
}
function todos(n, out) { out = out || []; out.push(n); n.hijos.forEach(h => todos(h, out)); return out; }

let escena = null, destino = null;
const svg = nodo('svg');
const A = {
  el: nodo, svg, mover() {}, ver() {}, trazar() {}, asentar() {},
  quieto() { return true; }, idioma() { return 'es'; }
};
const caja = {
  window: { AnimacionMision: { montar(d, e) { destino = d; escena = e; return {}; } } },
  document: { getElementById: id => (id === 'amPeticion' ? {} : null) }
};
/* La escena lo llama por su nombre a secas, como en la página, donde lo que
   cuelga de window es global. */
caja.AnimacionMision = caja.window.AnimacionMision;
let errorAlCorrer = '';
try {
  vm.runInNewContext(fuente, caja, { filename: ESCENA });
  if (escena) { escena.construir(svg, A); for (let n = 0; n < escena.pasos; n++) escena.pintar(n, n === 0 ? 0 : n - 1, A); }
} catch (e) { errorAlCorrer = e.message; }
ok(!errorAlCorrer && !!escena, 'la escena se monta y pinta todos sus pasos sin reventar', errorAlCorrer || undefined);
if (!escena) { console.log('\n✘ la escena no se montó'); process.exit(1); }
ok(destino === '#amPeticion' && /<div\b[^>]*\bdata-animacion\b[^>]*>[\s\S]*?<div id="amPeticion">/.test(html),
  'monta #amPeticion, que es el bloque de la tarjeta de N1', destino);

const nodos = todos(svg);
const textos = nodos.filter(n => n.tag === 'text');
const de = pieza => textos.filter(t => t.attrs['data-pieza'] === pieza).map(t => t.textContent);
const dicho = de('dicho'), estandar = de('estandar');
const PASOS = escena.pasos;
const frases = [], botones = [], marcador = [];
for (let n = 0; n < PASOS; n++) { frases.push(escena.texto(n)); botones.push(escena.boton(n)); marcador.push(escena.marcador(n, n)); }

/* ── 1 · las dos frases, las de la historia ───────────────────── */
console.log('\n1 · Las dos frases son las de la historia');
const iSit = html.search(/<div\b[^>]*\bdata-situacion\b[^>]*>/);
const historia = iSit >= 0 ? sinEtiquetas(html.slice(iSit, html.indexOf('data-animacion', iSit))) : '';
const citas = [...historia.matchAll(/«([^»]+)»/g)].map(m => m[1]);
ok(citas.length >= 2, 'la historia trae lo que Brayan dijo el primer día y lo que dijo el segundo', citas.length);
/* La cita de la historia lleva su punto final fuera de las comillas; el
   cuaderno lo lleva dentro del renglón. Se compara sin él. */
const sinPuntoFinal = t => t.replace(/\.$/, '');
ok(dicho.length === 3 && sinPuntoFinal(dicho.join(' ')) === citas[0],
  'los tres pedazos, leídos seguidos, son lo que dijo el primer día: «' + citas[0] + '»', dicho);
ok(estandar.length === 4 && sinPuntoFinal(estandar.join(' ')) === citas[1],
  'los cuatro renglones, leídos seguidos, son lo que dijo el segundo día', estandar);
ok(/cinco minutos/.test(historia) && /director/.test(historia) && /constancia de estudios/.test(historia),
  'y la historia sigue siendo la de la constancia, el director y los cinco minutos');

/* ── 2 · nada que la prueba pida ──────────────────────────────── */
console.log('\n2 · No dice nada que la prueba pida');
const cont = {};
vm.createContext(cont);
vm.runInContext(leer(path.join(CARPETA, 'js', 'contenido.js')) +
  '\n;this.B = { cp: evalCPBank.concat(evalCPBankNuevo), pr: evalPRBank.concat(evalPRBankNuevo), mc: evalMCBank.concat(evalMCBankNuevo) };', cont);
const reserva = sinEtiquetas((html.match(/<div id="amPeticion">([\s\S]*?)<\/div>/) || ['', ''])[1]);
const titulo = sinEtiquetas((html.slice(html.indexOf('data-animacion')).match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || ['', ''])[1]);
const visto = frases.concat(botones, marcador.map(m => m.palabras), textos.map(t => t.textContent), [escena.describe, reserva, titulo]);
const dichoTodo = visto.join(' · ').toLowerCase();
/* Una palabra suelta se busca ENTERA y con sus tildes: «saludó» no es el
   término «Saludo», y «oral» no está dentro de «moral». Una respuesta de
   varias palabras se busca tal cual. */
const esLetra = c => /[\p{L}\p{N}]/u.test(c || '');
function aparece(respuesta) {
  const r = respuesta.toLowerCase().replace(/^[a-d]\)\s*/, '').replace(/^[«"]|[»"]$/g, '').trim();
  if (!r) return false;
  for (let i = dichoTodo.indexOf(r); i >= 0; i = dichoTodo.indexOf(r, i + 1)) {
    if (!esLetra(dichoTodo[i - 1]) && !esLetra(dichoTodo[i + r.length])) return true;
  }
  return false;
}
const completar = [];
cont.B.cp.forEach(p => [p.a].concat(p.acc || []).forEach(r => { if (aparece(r)) completar.push(r); }));
ok(cont.B.cp.length >= 20 && completar.length === 0, `ninguna respuesta de completar (${cont.B.cp.length} preguntas, con sus variantes aceptadas)`, completar.length ? completar : undefined);
const pareados = cont.B.pr.filter(p => aparece(p.term) || aparece(p.def)).map(p => p.term);
ok(cont.B.pr.length >= 20 && pareados.length === 0, `ningún término ni definición de los pareados (${cont.B.pr.length})`, pareados.length ? pareados : undefined);
const seleccion = cont.B.mc.filter(p => aparece(p.o[p.a])).map(p => p.o[p.a]);
ok(cont.B.mc.length >= 20 && seleccion.length === 0, `ninguna opción correcta de selección múltiple (${cont.B.mc.length})`, seleccion.length ? seleccion : undefined);
/* Y los nombres que la escena deja para las tarjetas de más abajo, también
   en sus formas derivadas («formal», «cortés»), que la búsqueda de palabra
   entera no ve. */
const NOMBRES = /popular|familiar|\bcult[oa]|vulgar|regional|formal|situaci|verbal|entonaci|[ée]nfasis|pausa|gesto|mirada|postura|cort[eé]s|interlocut|intenci[oó]n|discrimin/i;
ok(!NOMBRES.test(dichoTodo), 'ni el nombre de un nivel, de una señal del cuerpo o de la voz, o de una cualidad', (dichoTodo.match(NOMBRES) || [])[0]);

/* ── 3 · el marcador cuenta lo que hay ────────────────────────── */
console.log('\n3 · El marcador cuenta lo que hay');
ok(PASOS === 7, 'son siete pasos: lo que dijo, lo que se oyó, tres pedazos, el para qué y la práctica', PASOS);
const palabras = dicho.join(' ').split(/\s+/).filter(Boolean).length;
ok(marcador[0].cifra === String(palabras), `paso 0: «${dicho.join(' ')}» son ${palabras} palabras`, marcador[0].cifra);
const oyo = textos.filter(t => t.attrs['data-oyo'] != null);
ok(oyo.length === dicho.length && marcador[1].cifra === String(oyo.length), `paso 1: el director oyó ${oyo.length} tropiezos, uno por pedazo`, [marcador[1].cifra, oyo.map(t => t.textContent)]);
ok([2, 3, 4].every(n => marcador[n].cifra === String(dicho.length - (n - 1))), 'pasos 2 a 4: queda uno menos cada vez, hasta ninguno', [2, 3, 4].map(n => marcador[n].cifra));
ok(/\btropiezo queda\b/.test(marcador[3].palabras) && /\btropiezos\b/.test(marcador[2].palabras) && /\btropiezos\b/.test(marcador[4].palabras),
  'y se dice «1 tropiezo», no «1 tropiezos»', marcador[3].palabras);
ok(marcador[5].cifra === String(estandar.length), `paso 5: la petición tiene ${estandar.length} partes, una por renglón`, marcador[5].cifra);
const huecos = nodos.filter(n => n.attrs['data-hueco'] != null);
const tuyos = textos.filter(t => t.attrs['data-tuyo'] != null);
ok(huecos.length === tuyos.length && huecos.length > 0 && marcador[6].cifra === String(huecos.length),
  `paso 6: el alumno cambia ${huecos.length} partes, cada una con su raya y su rótulo`, [marcador[6].cifra, tuyos.map(t => t.textContent)]);

/* ── 4 · se lee como lo demás ─────────────────────────────────── */
console.log('\n4 · Se lee como lo demás');
const cuenta = t => t.split(/(?<=[.!?…])\s+/).map(f => f.split(/\s+/).filter(p => /[\p{L}\p{N}]/u.test(p)).length);
const largas = frases.map((f, n) => [n, Math.max(...cuenta(f))]).filter(x => x[1] > 25);
ok(frases.every(f => f && f.trim()) && largas.length === 0, 'cada paso tiene su frase, y ninguna oración pasa de 25 palabras', largas.length ? largas : undefined);
ok(new Set(frases).size === PASOS && new Set(botones).size === PASOS, 'ningún paso repite la frase ni el botón de otro');
ok(!/[—–]/.test(visto.join(' ')), 'sin guiones largos');
ok(/[¿?]/.test(frases[0]) && /piensa/.test(frases[0]), 'el primer paso deja una pregunta antes de tocar', frases[0]);
const deUsted = visto.join(' ').match(/\b(usted|piense|lea|cambie|pida|toque)\b/i);
ok(!deUsted, 'al alumno se le habla de tú', deUsted ? deUsted[0] : undefined);
ok(/voz alta/.test(frases[PASOS - 1]) && /Practicarlo/.test(botones[PASOS - 2]) && /Escucharlo/.test(botones[0]),
  'se entra con «Escucharlo» y se termina practicándolo en voz alta', [botones[0], botones[PASOS - 2]]);
ok(/no está mal dicho/.test(frases.join(' ')) && /confianza/.test(frases.join(' ')),
  'dice que lo que sube no está mal dicho: se queda para la confianza');
ok(typeof escena.describe === 'string' && escena.describe.length > 80, 'el dibujo trae su descripción para el lector de pantalla');

/* ── 5 · sin voz de máquina ni micrófono ──────────────────────── */
console.log('\n5 · Sin voz de máquina ni micrófono');
const js = sinComentariosJs(fuente);
const aparatos = js.match(/speechSynthesis|SpeechRecognition|getUserMedia|new\s+Audio|AudioContext|<audio/g);
ok(!aparatos, 'la escena no usa voz de máquina, ni micrófono, ni sonido', aparatos || undefined);
ok(!/\bMath\.random\s*\(/.test(js), 'ni azar: se ve igual cada vez');
ok(!/localStorage|sessionStorage|fetch\s*\(|XMLHttpRequest/.test(js), 'ni guarda ni pide nada');

/* ── 6 · su hoja ──────────────────────────────────────────────── */
console.log('\n6 · Su hoja tiene todo lo que la escena usa');
const usadas = [...new Set((js.match(/'cv-[a-z-]+'/g) || []).map(c => c.slice(1, -1)))].sort();
const conRegla = [...new Set((css.match(/#amPeticion\s+\.cv-[a-z-]+/g) || []).map(c => c.replace(/^.*\./, '')))].sort();
ok(usadas.length > 0 && usadas.every(c => conRegla.includes(c)), `cada clase de la escena tiene su regla (${usadas.length})`, usadas.filter(c => !conRegla.includes(c)));
ok(conRegla.every(c => usadas.includes(c)), 'y no queda ninguna regla de una clase que ya no se usa', conRegla.filter(c => !usadas.includes(c)));
ok(!/\.ce-[a-z]/.test(css), 'la hoja ya no trae las reglas de la escena de otra misión');
const corte = (css.match(/#amPeticion\s+\.cv-corte\s*\{([^}]*)\}/) || ['', ''])[1];
const hueco = (css.match(/#amPeticion\s+\.cv-hueco\s*\{([^}]*)\}/) || ['', ''])[1];
ok(/stroke-dasharray/.test(corte) && /stroke-dasharray/.test(hueco), 'el recorte y lo que el alumno cambia van con raya cortada, no solo con color');
/* La letra blanca del botón que avanza, contra cada color de su degradado. */
const boton = (css.match(/--am-boton:\s*([^;]+);/) || ['', ''])[1];
const lum = hex => {
  const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
};
const razones = (boton.match(/#[0-9a-f]{6}/gi) || []).map(h => Math.round(1.05 / (lum(h) + 0.05) * 100) / 100);
ok(razones.length >= 2 && Math.min(...razones) >= 4.5, 'el botón que avanza declara su degradado, y la letra blanca se lee en todo él (4,5:1 o más)', razones);
ok(!/user-scalable\s*=\s*no|maximum-scale/.test(html), 'la página deja agrandar con los dedos');

console.log('\n' + (fallos ? `✘ ${fallos} comprobaciones fallaron` : '✓ la escena de N1 dice lo de la historia, no regala la prueba y cuenta lo que dibuja'));
process.exit(fallos ? 1 : 0);
