#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · El cuento (N2): un distractor no dice la respuesta
   de otra pregunta
   ------------------------------------------------------------
   Lo vio Josué al revisar la misión. En el banco nuevo de la
   selección, `mc-narrar-bien` («Vas a narrar un cuento ante tus
   compañeros. ¿Qué te ayuda más?») ofrecía como opción equivocada
   «Cambiar de narrador para que suene más variado», y en el mismo
   banco `mc-cambio-narrador` tiene por respuesta «Cambió de
   narrador». Las dos salen del mismo banco de diez, del que cada
   forma nueva lleva tres: el día que caigan en la misma hoja, el
   alumno que duda en una encuentra la respuesta escrita en la otra.

   `verifica-examen-sin-pistas.js` no lo veía, y no por descuido:
   busca la respuesta de una pregunta ESCRITA en otra, y aquí no
   está escrita igual («cambiar» y «cambió» son otra palabra para
   quien compara letras). Esta sonda mira eso que falta, y solo en
   El cuento:

   1. LA PREGUNTA. `mc-narrar-bien` sigue en el banco con cuatro
      opciones distintas, la correcta es la que enseña la guía (las
      pausas) y ninguna de sus opciones habla del narrador.

   2. EL BANCO. Ninguna opción equivocada de las veinte preguntas
      de selección dice lo mismo que la respuesta de OTRA pregunta
      del examen (la correcta de otra selección, la palabra de un
      completar, el término o la definición de un pareado). «Lo
      mismo» se mide por la raíz de las palabras, no por la letra:
      «cambiar de narrador» y «cambió de narrador» son lo mismo.

   3. LAS HOJAS. Las 50 formas, armadas con el generador de la
      misión: en ninguna hoja una opción equivocada dice la
      respuesta de otra pregunta de esa hoja.

   No arregla ni reparte nada: si algún día se pone roja, se cambia
   el distractor leyendo, como este.

   La sonda se ensaya a sí misma al final: con el distractor viejo
   puesto en la memoria tiene que ponerse roja en los tres puntos.

   Uso:  node _dev/verifica-cuento-distractor-narrador.js
   ============================================================ */
'use strict';

const L = require('./lib-formas.js');

const CARPETA = '3ciclo-n2-cuento';
const PREGUNTA = 'mc-narrar-bien';
const VIEJO = 'd) Cambiar de narrador para que suene más variado';
const FORMAS = 50;

let fallos = 0;
const ok = (nombre, cond, detalle) => {
  console.log((cond ? '  ✔ ' : '  ✘ ') + nombre);
  if (!cond) { fallos++; if (detalle && detalle.length) console.log(detalle.slice(0, 12).map(x => '      ' + x).join('\n')); }
};

/* ── «Dicen lo mismo» ────────────────────────────────────────── */
/* Las palabras que llevan el sentido, reducidas a su raíz: sin tildes,
   sin la letra de la opción, sin las de relleno, y cortadas a cinco
   letras, que es lo que juntan «cambiar», «cambió» y «cambiaste», o
   «narrador» y «narra». */
const RELLENO = new Set(('para pero como cuando donde quien cual este esta esto estos estas esos esas aquel solo cada todo toda todos todas ' +
  'otro otra otros otras muy mas menos entre sobre desde hasta porque algo alguien nadie nada tiene tienen hace hacen dice dicen sino tambien unos unas ellos ellas').split(' '));
const sinLetra = t => String(t).replace(/^[a-f]\)\s*/i, '');
const llano = t => sinLetra(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const raices = t => new Set((llano(t).match(/[a-zñ]+/g) || []).filter(w => w.length >= 4 && !RELLENO.has(w)).map(w => w.slice(0, 5)));
const cabe = (a, b) => [...a].every(x => b.has(x));
/* Una opción equivocada «dice» una respuesta si todas las palabras de
   sentido de una están en la otra. Con una sola palabra no se mide: «el
   inicio» es respuesta de un pareado y también una opción honrada de
   otra pregunta; esas, cuando son pista, las ve la sonda de las pistas. */
function diceLoMismo(opcion, respuesta) {
  if (llano(opcion) === llano(respuesta)) return true;
  const o = raices(opcion), r = raices(respuesta);
  return (r.size >= 2 && cabe(r, o)) || (o.size >= 2 && cabe(o, r));
}

/* Las respuestas de un grupo de preguntas del examen, cada una con su dato. */
function respuestasDe(partes) {
  const lista = [];
  (partes.mc || []).forEach(q => lista.push({ k: q.k, t: q.o[q.a] }));
  (partes.cp || []).forEach(q => [q.a].concat(q.acc || []).forEach(t => lista.push({ k: q.k, t })));
  (partes.pr || []).forEach(q => { lista.push({ k: q.k, t: q.term }); lista.push({ k: q.k, t: q.def }); });
  return lista;
}

/* Las pistas de un grupo de preguntas que pueden caer juntas: cada opción
   equivocada de la selección contra las respuestas de las DEMÁS preguntas. */
function pistas(partes) {
  const resp = respuestasDe(partes), malas = [];
  (partes.mc || []).forEach(q => q.o.forEach((o, i) => {
    if (i === q.a) return;
    resp.forEach(r => { if (r.k !== q.k && diceLoMismo(o, r.t)) malas.push(q.k + ' ofrece «' + sinLetra(o) + '» y la respuesta de ' + r.k + ' es «' + sinLetra(r.t) + '»'); });
  }));
  return malas;
}

/* Lo propio de la pregunta que se corrigió. */
function revisarPregunta(mc) {
  const q = mc.find(x => x.k === PREGUNTA);
  if (!q) return ['el banco ya no trae ' + PREGUNTA];
  const malas = [];
  if (q.o.length !== 4 || new Set(q.o.map(llano)).size !== 4) malas.push('no tiene cuatro opciones distintas');
  if (!/pausas/.test(llano(q.o[q.a] || ''))) malas.push('su correcta ya no es la de las pausas, que es lo que enseña la guía: «' + q.o[q.a] + '»');
  const narrador = q.o.filter(o => /narrador/.test(llano(o)));
  if (narrador.length) malas.push('una opción habla del narrador, que es la respuesta de mc-cambio-narrador: «' + narrador.join('», «') + '»');
  return malas;
}

/* ═════════════════════════════════════════════════════════════ */
const mision = L.cargarMision(CARPETA, 7);
const B = L.bancosDe(mision);
const junta = n => (B[n] || []).concat(B[n + 'Nuevo'] || []);
const banco = { mc: junta('evalMCBank'), cp: junta('evalCPBank'), pr: junta('evalPRBank') };

console.log('\n1) La pregunta ' + PREGUNTA);
const propias = revisarPregunta(banco.mc);
ok('sigue en el banco, con cuatro opciones distintas, la correcta de las pausas y ninguna opción que hable del narrador', propias.length === 0, propias);
const actual = banco.mc.find(x => x.k === PREGUNTA);
if (actual) {
  ok('ya no ofrece «' + sinLetra(VIEJO) + '»', !actual.o.some(o => llano(o) === llano(VIEJO)));
  /* El distractor que entró tampoco está escrito en otra pregunta. */
  const equivocadas = actual.o.filter((o, i) => i !== actual.a);
  const repetidas = [];
  ['evalTFBank', 'evalMCBank', 'evalCPBank', 'evalPRBank'].forEach(n => junta(n).forEach(q => {
    if (q.k === PREGUNTA) return;
    const texto = llano([q.q, q.term, q.def].concat(q.o || []).filter(Boolean).join(' · '));
    equivocadas.forEach(o => { if (texto.includes(llano(o))) repetidas.push('«' + sinLetra(o) + '» está escrita en ' + q.k); });
  }));
  ok('ninguna de sus opciones equivocadas está escrita en otra pregunta del examen', repetidas.length === 0, repetidas);
}

console.log('\n2) El banco: ninguna opción equivocada dice la respuesta de otra pregunta');
const delBanco = pistas(banco);
const equivocadasBanco = banco.mc.reduce((s, q) => s + q.o.length - 1, 0);
ok(equivocadasBanco + ' opciones equivocadas de ' + banco.mc.length + ' preguntas, contra ' + respuestasDe(banco).length + ' respuestas del examen',
   banco.mc.length >= 20 && delBanco.length === 0, delBanco);

console.log('\n3) Las ' + FORMAS + ' formas, hoja por hoja');
/* Se piden en orden y desde una carga limpia: el generador de la misión
   lleva su propia cuenta de la forma que toca. */
const enHojas = [], conLaPregunta = [];
let pedidas = 0;
for (let n = 1; n <= FORMAS; n++) {
  const d = mision.forma('conceptual', n).dato;
  if (mision.correr('window._currentEvalForm', 'forma') !== n) break;
  pedidas++;
  if (d.mc.some(q => q.k === PREGUNTA)) conLaPregunta.push(n);
  pistas({ mc: d.mc, cp: d.cp, pr: d.pr.terms }).forEach(x => enHojas.push('Forma ' + n + ': ' + x));
}
ok('salen las ' + FORMAS + ' formas, cada una con su número', pedidas === FORMAS, ['solo salieron ' + pedidas]);
ok(PREGUNTA + ' sale en ' + conLaPregunta.length + ' formas (' + conLaPregunta.join(', ') + ')', conLaPregunta.length > 0);
ok('en ninguna hoja una opción equivocada dice la respuesta de otra pregunta de esa hoja', enHojas.length === 0, enHojas);

/* ── ENSAYO: la sonda tiene que poder ponerse roja ───────────── */
console.log('\n4) Ensayo: la sonda ve lo que vigila');
if (actual) {
  const conViejo = q => q.k !== PREGUNTA ? q : Object.assign({}, q, { o: q.o.map((o, i) => i === q.o.length - 1 && i !== q.a ? VIEJO : o) });
  const mcViejo = banco.mc.map(conViejo);
  ok('ve el distractor viejo en la pregunta', revisarPregunta(mcViejo).some(x => /habla del narrador/.test(x)));
  ok('ve que el distractor viejo dice la respuesta de mc-cambio-narrador', pistas({ mc: mcViejo, cp: banco.cp, pr: banco.pr }).some(x => x.indexOf(PREGUNTA + ' ofrece') === 0 && /mc-cambio-narrador/.test(x)));
  /* Una hoja con las dos preguntas juntas, que es el día que se quiere evitar. */
  const hoja = { mc: mcViejo.filter(q => q.k === PREGUNTA || q.k === 'mc-cambio-narrador'), cp: [], pr: [] };
  ok('lo ve en una hoja que lleva las dos preguntas', hoja.mc.length === 2 && pistas(hoja).length === 1);
  ok('y no acusa a esa misma hoja con el distractor de hoy', pistas({ mc: banco.mc.filter(q => q.k === PREGUNTA || q.k === 'mc-cambio-narrador'), cp: [], pr: [] }).length === 0);
  ok('«cambiar de narrador» y «cambió de narrador» dicen lo mismo; «hacer pausas» y «el narrador», no', diceLoMismo('Cambiar de narrador', 'c) Cambió de narrador') && !diceLoMismo('Hacer pausas en los momentos de suspenso', 'El narrador'));
} else ok('el ensayo necesita la pregunta ' + PREGUNTA, false);

console.log('\n' + '─'.repeat(50));
if (fallos) { console.log('✖ ' + fallos + ' problema(s) en los distractores de El cuento.'); process.exit(1); }
console.log('✅ TODO EN VERDE: en El cuento, ningún distractor de la selección dice la respuesta de otra pregunta.');
