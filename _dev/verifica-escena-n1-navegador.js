#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · La escena de «Conversar en lengua estándar», abierta
   ------------------------------------------------------------
   verifica-escena-n1 lee los archivos; esta abre la misión y recorre
   la escena ENTERA con el dedo, en un teléfono de 360 px y en una
   tableta de 820 px. Lo que es de toda animación (Atrás, el teclado,
   los 44 px, el XP) lo mira verifica-animacion-mision, que también la
   abre. Aquí va lo que es de esta escena y de ninguna otra:

   1. ⚠️ **El cuaderno se LEE, por dónde quedó cada cosa.** En cada paso
      se juntan las palabras que se ven dentro del cuaderno, renglón por
      renglón y de izquierda a derecha, y tiene que salir lo que el paso
      dice: primero la frase del primer día, seguida; después, partida
      en tres; después, un renglón más en lengua estándar cada vez; y al
      final, la frase del segundo día. Las dos frases se toman de la
      tarjeta de la historia, en la página, no de la escena.
   2. ⚠️ **Lo que sube, arriba vuelve a decir la frase.** Los recortes de
      «la confianza» se leen en el orden en que se dijeron, sin montarse
      entre sí, ni sobre Brayan, ni sobre el rótulo.
   3. **El marcador cuenta lo que se ve**: las palabras del cuaderno,
      los tropiezos que quedan a la vista, los renglones, y lo que el
      alumno cambia.
   4. **Nada se dice solo con color**: el recorte lleva raya cortada, lo
      que el alumno cambia también, la ✗ son dos rayas y el ✓, una.
   5. **Nada se monta ni se sale**: ningún texto encima de otro, todo
      dentro del dibujo, lo del cuaderno a la derecha del margen y por
      encima de su renglón.
   6. **Con movimiento se llega al mismo sitio**: sin «reducir
      movimiento», cada paso termina donde termina con él; «Atrás» y un
      salto dejan el paso igual que llegar andando. En pantalla oscura,
      lo escrito en el cuaderno se sigue leyendo.
   7. **En la tableta cabe y se toca**, y el dibujo no se estira de más.
   8. **Si el aparato no llega, queda la frase de reserva** y nada
      revienta.
   ============================================================ */
'use strict';

const { abrir, SIN_SW } = require('./lib-navegador');

const BASE = process.env.METAS_BASE || process.env.BASE || 'http://localhost:8123';
const URL_MISION = `${BASE}/misiones/3ciclo-n1-conversacion/n1-conversacion.html`;
const ID = 'amPeticion';

let fallos = 0;
const ok = (bien, txt, extra) => {
  if (!bien) fallos++;
  console.log((bien ? '  ✓ ' : '  ✘ ') + txt + (extra !== undefined ? '  → ' + JSON.stringify(extra) : ''));
};

/* ── lo que se mide dentro de la página ─────────────────────── */
const LEER = `
  window.__n1Leer = function (id) {
    var raiz = document.getElementById(id), svg = raiz.querySelector('svg');
    var base = svg.getScreenCTM().inverse();
    function vis(el) {
      for (var e = el; e && e.tagName && e.tagName.toLowerCase() !== 'svg'; e = e.parentNode) {
        var cs = getComputedStyle(e);
        if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) < 0.99) return false;
      }
      return true;
    }
    /* la caja de una pieza, ya en las medidas del dibujo (su viewBox) */
    function caja(el) {
      var b = el.getBBox(), m = base.multiply(el.getScreenCTM());
      var ps = [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]].map(function (p) {
        var q = svg.createSVGPoint(); q.x = p[0]; q.y = p[1]; q = q.matrixTransform(m); return [q.x, q.y];
      });
      var xs = ps.map(function (p) { return p[0]; }), ys = ps.map(function (p) { return p[1]; });
      return { x0: Math.min.apply(null, xs), y0: Math.min.apply(null, ys), x1: Math.max.apply(null, xs), y1: Math.max.apply(null, ys) };
    }
    function uno(sel, en) { return (en || raiz).querySelector(sel); }
    function todos(sel, en) { return [].slice.call((en || raiz).querySelectorAll(sel)); }
    function numeros(d) { return ((d || '').match(/-?[0-9.]+/g) || []).map(Number); }
    function texto(t) { return t ? { txt: t.textContent, caja: caja(t), ve: vis(t), tinta: getComputedStyle(t).fill } : null; }
    function raya(el) { var d = getComputedStyle(el).strokeDasharray; return !!d && d !== 'none'; }
    function marca(p) { return { ve: vis(p), caja: caja(p), trazos: ((p.getAttribute('d') || '').match(/M/g) || []).length }; }
    var tarjeta = raiz.closest('[data-animacion]').getBoundingClientRect();
    var sigue = raiz.querySelector('.am-sigue').getBoundingClientRect();
    return {
      paso: raiz.amControl.paso(), pasos: raiz.amControl.pasos,
      cifra: raiz.querySelector('.am-cifra').textContent,
      palabras: raiz.querySelector('.am-palabras').textContent,
      texto: raiz.querySelector('.am-texto').textContent,
      boton: raiz.querySelector('.am-sigue').textContent,
      yBoton: sigue.top - tarjeta.top, altoBoton: sigue.height,
      yDibujo: raiz.querySelector('.am-escenario').getBoundingClientRect().top - tarjeta.top,
      vista: [svg.viewBox.baseVal.width, svg.viewBox.baseVal.height],
      banda: caja(uno('[data-banda]')), papel: caja(uno('[data-papel]')), brayan: caja(uno('[data-brayan]')),
      fondoPapel: getComputedStyle(uno('[data-papel]')).fill,
      margen: numeros(uno('.cv-margen').getAttribute('d'))[0],
      renglones: todos('.cv-renglon').map(function (r) { return numeros(r.getAttribute('d'))[1]; }),
      rotulos: todos('[data-rotulo]').map(function (t) { var o = texto(t); o.k = t.getAttribute('data-rotulo'); return o; }),
      recortes: todos('[data-recorte]').map(function (g) {
        var c = uno('[data-corte]', g), t = uno('[data-pieza="dicho"]', g);
        return { k: +g.getAttribute('data-recorte'), letra: texto(t), corte: { ve: vis(c), caja: caja(c), raya: raya(c) } };
      }),
      filas: todos('[data-fila]').map(function (g) {
        var k = +g.getAttribute('data-fila'), h = uno('[data-hueco]', g);
        return {
          k: k, mal: marca(uno('[data-marca="mal"]', g)), bien: marca(uno('[data-marca="bien"]', g)),
          estandar: texto(uno('[data-pieza="estandar"]', g)), oyo: texto(uno('[data-oyo]', g)),
          hueco: h ? { ve: vis(h), caja: caja(h), raya: raya(h) } : null, tuyo: texto(uno('[data-tuyo]', g))
        };
      }),
      voz: { ve: vis(uno('[data-voz]')), caja: caja(uno('[data-voz]')) },
      letras: todos('text').filter(vis).map(function (t) { return { txt: t.textContent, caja: caja(t) }; })
    };
  };`;

/* ── ayudas para leer el dibujo ─────────────────────────────── */
const cen = c => ({ x: (c.x0 + c.x1) / 2, y: (c.y0 + c.y1) / 2 });
const dentro = (a, b, m = 0) => a.x0 >= b.x0 - m && a.x1 <= b.x1 + m && a.y0 >= b.y0 - m && a.y1 <= b.y1 + m;
const monta = (a, b) => a.x0 < b.x1 - 0.5 && b.x0 < a.x1 - 0.5 && a.y0 < b.y1 - 0.5 && b.y0 < a.y1 - 0.5;
const r1 = v => Math.round(v * 10) / 10;

/* En qué renglón del cuaderno cae una caja: el primero cuya raya queda
   justo debajo de su centro. */
function renglonDe(c, x) {
  const y = cen(c).y;
  return x.renglones.findIndex(r => y > r - 15 && y < r + 1);
}
/* Lo que se lee en el cuaderno: las palabras que se ven DENTRO del papel
   (los pedazos que todavía no subieron y lo que ya quedó en lengua
   estándar), renglón por renglón y de izquierda a derecha. */
function cuaderno(x) {
  const piezas = [];
  x.recortes.forEach(r => { if (r.letra.ve && dentro(r.letra.caja, x.papel)) piezas.push({ txt: r.letra.txt, caja: r.letra.caja }); });
  x.filas.forEach(f => { if (f.estandar.ve && dentro(f.estandar.caja, x.papel)) piezas.push({ txt: f.estandar.txt, caja: f.estandar.caja }); });
  const lineas = x.renglones.map(() => []);
  const sueltas = [];
  piezas.forEach(p => { const i = renglonDe(p.caja, x); if (i < 0) sueltas.push(p.txt); else lineas[i].push(p); });
  lineas.forEach(l => l.sort((a, b) => a.caja.x0 - b.caja.x0));
  return { lineas: lineas.map(l => l.map(p => p.txt).join(' ')), piezas: lineas, sueltas };
}
/* Lo que se lee arriba, en la confianza: los recortes que ya subieron, de
   izquierda a derecha. */
function confianza(x) {
  return x.recortes.filter(r => r.letra.ve && dentro(r.corte.caja, x.banda)).sort((a, b) => a.corte.caja.x0 - b.corte.caja.x0);
}

/* Lo que cada paso tiene que enseñar. Está escrito aquí aparte, no leído
   de la escena: cuántos pedazos subieron, cuántos renglones quedaron en
   lengua estándar, si la frase va seguida o partida y si ya se practica. */
const ESPERA = [
  { seguido: true, arriba: 0, estandar: 0, practica: false },
  { seguido: false, arriba: 0, estandar: 0, practica: false },
  { seguido: false, arriba: 1, estandar: 1, practica: false },
  { seguido: false, arriba: 2, estandar: 2, practica: false },
  { seguido: false, arriba: 3, estandar: 3, practica: false },
  { seguido: false, arriba: 3, estandar: 4, practica: false },
  { seguido: false, arriba: 3, estandar: 4, practica: true }
];

/* Lo que se comprueba en un paso. `H` trae las dos frases de la historia. */
function mirar(x, n, H) {
  const r = [], E = ESPERA[n], vista = { x0: 0, y0: 0, x1: x.vista[0], y1: x.vista[1] };
  const C = cuaderno(x), L = C.lineas.filter(Boolean), arriba = confianza(x);
  const F = x.filas.slice().sort((a, b) => a.k - b.k), R = x.recortes.slice().sort((a, b) => a.k - b.k);

  /* ── arriba la confianza, con Brayan; abajo, su cuaderno ── */
  const rot = k => x.rotulos.find(o => o.k === k);
  r.push([x.banda.y1 < x.papel.y0 && dentro(x.brayan, x.banda, -1) && dentro(x.banda, vista) && dentro(x.papel, vista) && x.renglones.length === 4,
    `paso ${n}: arriba la confianza, con Brayan dentro; abajo, el cuaderno con sus cuatro renglones`, [x.banda, x.papel]]);
  r.push([!!rot('confianza') && rot('confianza').ve && /confianza/.test(rot('confianza').txt) && dentro(rot('confianza').caja, x.banda, -1) &&
    !!rot('papel') && rot('papel').ve && /Brayan/.test(rot('papel').txt) && dentro(rot('papel').caja, x.papel, -1),
    `paso ${n}: la banda dice que es para hablar en confianza, y el papel, que es el cuaderno de Brayan`, null]);

  /* ── 1 · el cuaderno, leído ── */
  r.push([C.sueltas.length === 0, `paso ${n}: todo lo escrito en el cuaderno cae en un renglón`, C.sueltas]);
  if (n === 0) {
    r.push([L.length === 1 && L[0] === H.dicho + '.', `paso 0: el cuaderno dice, en un renglón, «${H.dicho}.»`, L]);
    /* seguido como se escribe: entre un pedazo y el siguiente, un espacio */
    const p = C.piezas[0], huecos = p.slice(1).map((q, i) => r1(q.caja.x0 - p[i].caja.x1));
    r.push([p.length === 3 && huecos.every(h => h > 1.5 && h < 4.5), 'paso 0: y se lee seguido, con un espacio entre pedazo y pedazo', huecos]);
  }
  if (n === 1) r.push([L.length === 3 && L.join(' ') === H.dicho + '.', 'paso 1: la misma frase, partida en tres renglones', L]);
  if (n >= 5) r.push([L.length === 4 && L.join(' ') === H.estandar + '.', `paso ${n}: el cuaderno dice lo que Brayan dijo el segundo día, en cuatro renglones`, L]);
  r.push([L.length === (E.seguido ? 1 : Math.max(3, E.estandar)), `paso ${n}: en el cuaderno se leen ${E.seguido ? 1 : Math.max(3, E.estandar)} renglón(es)`, L.length]);

  /* ── 2 · la confianza, leída ── */
  const dicen = arriba.map(a => a.letra.txt).join(' ');
  r.push([arriba.length === E.arriba, `paso ${n}: arriba hay ${E.arriba} recorte(s)`, arriba.length]);
  if (E.arriba === 3) r.push([dicen === H.dicho + '.', `paso ${n}: y arriba se vuelve a leer la frase entera: «${H.dicho}.»`, dicen]);
  if (arriba.length) {
    const choques = [];
    arriba.forEach((a, i) => {
      if (monta(a.corte.caja, x.brayan)) choques.push('Brayan');
      if (rot('confianza') && monta(a.corte.caja, rot('confianza').caja)) choques.push('rótulo');
      if (E.practica && monta(a.corte.caja, x.voz.caja)) choques.push('voz');
      arriba.forEach((b, j) => { if (j > i && monta(a.corte.caja, b.corte.caja)) choques.push([a.k, b.k]); });
    });
    const ys = arriba.map(a => cen(a.corte.caja).y);
    r.push([choques.length === 0 && Math.max(...ys) - Math.min(...ys) < 0.6 && arriba.every(a => dentro(a.corte.caja, x.banda, -1) && dentro(a.letra.caja, a.corte.caja, 0.6)),
      `paso ${n}: los recortes de arriba van en un renglón, dentro de la banda, sin montarse entre sí ni sobre Brayan`, choques]);
  }

  /* ── 4 · el recorte, con su raya cortada ── */
  R.forEach(p => {
    r.push([p.letra.ve && p.corte.ve === !E.seguido && p.corte.raya, `paso ${n}: «${p.letra.txt}» ${E.seguido ? 'todavía no lleva línea de recorte' : 'lleva su línea de recorte, de raya cortada'}`, [p.corte.ve, p.corte.raya]]);
    if (!E.seguido && dentro(p.corte.caja, x.papel)) {
      const reng = x.renglones[renglonDe(p.corte.caja, x)];
      r.push([dentro(p.letra.caja, p.corte.caja, 0.6) && p.corte.caja.x0 > x.margen && reng != null && p.corte.caja.y1 < reng - 0.4,
        `paso ${n}: el recorte de «${p.letra.txt}» rodea su texto, a la derecha del margen y sin pisar la raya del cuaderno`, [p.corte.caja, reng]]);
    }
  });

  /* ── la marca del margen, lo que oyó el director y lo que queda ── */
  F.forEach(f => {
    const pendiente = f.k < 3 && f.k >= E.estandar && (!E.seguido || f.k === 0), hecho = f.k < E.estandar;
    r.push([f.mal.ve === pendiente && f.bien.ve === hecho && f.mal.trazos === 2 && f.bien.trazos === 1,
      `paso ${n}: el renglón ${f.k + 1} ${pendiente ? 'lleva una ✗ (dos rayas)' : hecho ? 'lleva un ✓ (una raya)' : 'no lleva marca'}`, [f.mal.ve, f.bien.ve]]);
    const M = pendiente ? f.mal : hecho ? f.bien : null, reng = x.renglones[f.k];
    if (M) r.push([M.caja.x1 < x.margen && M.caja.x0 > x.papel.x0 && cen(M.caja).y > reng - 14 && cen(M.caja).y < reng,
      `paso ${n}: y la marca va en el margen, a la altura de su renglón`, M.caja]);
    r.push([f.estandar.ve === hecho, `paso ${n}: el renglón ${f.k + 1} ${hecho ? 'ya quedó en lengua estándar' : 'todavía no'}`, f.estandar.ve]);
    if (hecho) r.push([dentro(f.estandar.caja, x.papel, -1) && f.estandar.caja.x0 > x.margen && renglonDe(f.estandar.caja, x) === f.k,
      `paso ${n}: «${f.estandar.txt}» cabe en su renglón, a la derecha del margen`, f.estandar.caja]);
    if (f.oyo) {
      const debe = !E.seguido && f.k >= E.estandar;
      r.push([f.oyo.ve === debe, `paso ${n}: ${debe ? 'al lado del pedazo ' + (f.k + 1) + ' se lee lo que oyó el director: «' + f.oyo.txt + '»' : 'el tropiezo ' + (f.k + 1) + ' no está a la vista'}`, f.oyo.ve]);
      if (debe) r.push([/^¿.+\?$/.test(f.oyo.txt) && dentro(f.oyo.caja, x.papel, -1) && renglonDe(f.oyo.caja, x) === f.k && f.oyo.caja.x0 > R[f.k].corte.caja.x1 + 6,
        `paso ${n}: es una pregunta, va en su renglón y a la derecha de su pedazo`, f.oyo.caja]);
    }
    /* ── lo que el alumno cambia para practicar ── */
    if (f.hueco) {
      r.push([f.hueco.ve === E.practica && f.tuyo.ve === E.practica && f.hueco.raya,
        `paso ${n}: ${E.practica ? '«' + f.estandar.txt + '» va rodeado con raya de puntos, y a su lado dice «' + f.tuyo.txt + '»' : 'todavía no se marca nada para cambiar'}`, [f.hueco.ve, f.tuyo.ve]]);
      if (E.practica) r.push([dentro(f.estandar.caja, f.hueco.caja, 0.6) && f.hueco.caja.y1 < x.renglones[f.k] - 0.4 && f.hueco.caja.x0 > x.margen &&
        renglonDe(f.tuyo.caja, x) === f.k && f.tuyo.caja.x0 > f.hueco.caja.x1 + 6 && dentro(f.tuyo.caja, x.papel, -1),
        `paso ${n}: la raya rodea el renglón entero, sin pisar la del cuaderno, y su rótulo queda a la derecha`, [f.hueco.caja, f.tuyo.caja]]);
    }
  });
  r.push([x.voz.ve === E.practica, `paso ${n}: ${E.practica ? 'Brayan lo dice en voz alta (las rayas de la voz)' : 'las rayas de la voz no están'}`, x.voz.ve]);
  if (E.practica) r.push([dentro(x.voz.caja, x.banda, -1) && x.voz.caja.x0 > cen(x.brayan).x, `paso ${n}: la voz sale de Brayan, dentro de la banda`, x.voz.caja]);

  /* ── 3 · el marcador cuenta lo que se ve ── */
  const tropiezos = F.filter(f => f.oyo && f.oyo.ve).length, cambia = F.filter(f => f.hueco && f.hueco.ve).length;
  const cuenta = n === 0 ? L.join(' ').split(/\s+/).filter(Boolean).length : n <= 4 ? tropiezos : n === 5 ? L.length : cambia;
  r.push([x.cifra === String(cuenta), `paso ${n}: el marcador (${x.cifra}) cuenta lo que se ve: ${n === 0 ? 'las palabras del cuaderno' : n <= 4 ? 'los tropiezos a la vista' : n === 5 ? 'los renglones' : 'lo que el alumno cambia'}`, [x.cifra, cuenta]]);
  /* y la frase nombra el pedazo que acaba de subir */
  if (n >= 2 && n <= 4) {
    const sube = R[n - 2].letra.txt.replace(/[,.]/g, '');
    r.push([x.texto.toLowerCase().includes('«' + sube.toLowerCase() + '»'), `paso ${n}: la frase nombra el pedazo que sube, «${sube}»`, x.texto]);
  }

  /* ── 5 · nada se monta ni se sale ── */
  const ml = [];
  x.letras.forEach((a, i) => x.letras.slice(i + 1).forEach(b => { if (monta(a.caja, b.caja)) ml.push([a.txt, b.txt]); }));
  r.push([ml.length === 0, `paso ${n}: ningún texto se monta en otro`, ml.slice(0, 4)]);
  const sale = x.letras.filter(t => !dentro(t.caja, vista, 0.5));
  r.push([sale.length === 0, `paso ${n}: todo lo escrito cabe en el dibujo`, sale.map(t => t.txt)]);
  return { r, L, arriba: arriba.map(a => a.letra.txt) };
}

/* Dónde quedó cada cosa, en pocas cifras: para comparar un paso con el
   mismo paso al que se llegó por otro camino. */
function huella(x) {
  return JSON.stringify({
    r: x.recortes.map(p => [p.k, r1(p.corte.caja.x0), r1(p.corte.caja.y0), p.corte.ve, p.letra.ve]),
    f: x.filas.map(f => [f.k, f.mal.ve, f.bien.ve, f.estandar.ve, f.oyo ? f.oyo.ve : null, f.hueco ? f.hueco.ve : null, f.tuyo ? f.tuyo.ve : null]),
    v: x.voz.ve, c: x.cifra, t: x.texto, b: x.boton
  });
}

function razon(a, b) {
  const lum = c => {
    const v = (c.match(/[\d.]+/g) || []).slice(0, 3).map(Number).map(k => { k /= 255; return k <= 0.03928 ? k / 12.92 : Math.pow((k + 0.055) / 1.055, 2.4); });
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  };
  const p = lum(a), q = lum(b);
  return Math.round((Math.max(p, q) + 0.05) / (Math.min(p, q) + 0.05) * 10) / 10;
}

async function contexto(nav, opciones) {
  const ctx = await nav.newContext(Object.assign({}, SIN_SW, { locale: 'es-HN' }, opciones));
  /* Con su nombre puesto, la misión no abre el recuadro que lo pide. */
  await ctx.addInitScript(() => {
    try { localStorage.setItem('METAS_ALUMNO_V1', JSON.stringify({ nombre: 'Ana López', num: '7', grupo: '7-1' })); } catch (e) { }
  });
  await ctx.route(url => !url.href.startsWith(BASE), r => r.abort());
  return ctx;
}
async function abrirEscena(ctx) {
  const pag = await ctx.newPage();
  const errores = [];
  pag.on('pageerror', e => errores.push(e.message));
  await pag.goto(URL_MISION, { waitUntil: 'load' });
  const montada = await pag.waitForSelector(`#${ID} .am-sigue`, { timeout: 15000 }).then(() => true, () => false);
  if (montada) {
    await pag.evaluate(LEER);
    await pag.locator(`#${ID}`).scrollIntoViewIfNeeded();
    await pag.evaluate(() => document.fonts && document.fonts.ready);
    await pag.waitForTimeout(400);
  }
  return { pag, errores, montada };
}
const lee = pag => pag.evaluate(id => window.__n1Leer(id), ID);

(async () => {
  console.log('\nLa escena de N1 «Conversar en lengua estándar», abierta y recorrida');
  const nav = await abrir({ args: ['--no-sandbox'] });

  /* ════ el teléfono, paso a paso ════ */
  console.log('\nEn un teléfono de 360 px');
  const ctx = await contexto(nav, { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const { pag, errores, montada } = await abrirEscena(ctx);
  ok(montada, 'la escena se montó (la frase de reserva ya no está)', errores.slice(0, 2));
  if (!montada) { await nav.close(); console.log('\n✘ sin escena montada no hay nada que recorrer'); process.exit(1); }

  /* Las dos frases, de la tarjeta de la historia: lo que el alumno acaba de
     leer es lo que tiene que ver. */
  const H = await pag.evaluate(() => {
    const t = document.querySelector('[data-situacion]').textContent.replace(/\s+/g, ' ');
    const c = (t.match(/«[^»]+»/g) || []).map(s => s.slice(1, -1));
    return { dicho: c[0], estandar: c[1], tras: document.querySelector('[data-situacion]').nextElementSibling === document.getElementById('amPeticion').closest('[data-animacion]') };
  });
  ok(!!H.dicho && !!H.estandar && H.tras, 'la historia trae las dos frases de Brayan, y la escena va justo después', H);

  const quietos = [], lecturas = [];
  const pasos = (await lee(pag)).pasos;
  ok(pasos === ESPERA.length, `son ${ESPERA.length} pasos`, pasos);
  for (let n = 0; n < pasos; n++) {
    const x = await lee(pag);
    quietos.push(x);
    ok(x.paso === n, `paso ${n}: el botón «${n ? quietos[n - 1].boton.trim() : 'de entrada'}» llevó hasta aquí`, x.paso);
    const m = mirar(x, n, H);
    lecturas.push(m);
    for (const [bien, txt, extra] of m.r) ok(bien, txt, extra);
    await pag.click(`#${ID} .am-sigue`);
  }
  /* ⚠️ Los pasos de en medio: cada toque cambia UN renglón y sube UN pedazo.
     Se compara con lo que el propio dibujo enseñó partido (paso 1) y
     terminado (paso 5), no con una lista escrita aquí. */
  const L1 = lecturas[1].L, L5 = lecturas[5].L;
  [2, 3, 4].forEach(n => {
    const debe = L5.slice(0, n - 1).concat(L1.slice(n - 1));
    ok(JSON.stringify(lecturas[n].L) === JSON.stringify(debe), `paso ${n}: el cuaderno lleva ${n - 1} renglón(es) en lengua estándar y el resto como lo dijo`, lecturas[n].L);
    ok(lecturas[n].arriba.join(' ') === L1.slice(0, n - 1).join(' '), `paso ${n}: y arriba están justo los pedazos que salieron del cuaderno, en su orden`, lecturas[n].arriba);
  });
  ok(JSON.stringify(lecturas[6].L) === JSON.stringify(L5), 'paso 6: al practicar, el cuaderno dice lo mismo que en el paso 5');
  const rango = k => Math.max(...quietos.map(e => e[k])) - Math.min(...quietos.map(e => e[k]));
  ok(rango('yBoton') <= 1 && rango('yDibujo') <= 1 && rango('altoBoton') <= 1, 'el botón y el dibujo no se mueven de un paso a otro, y el rótulo cabe en un renglón',
    { boton: Math.round(rango('yBoton')), dibujo: Math.round(rango('yDibujo')) });
  const tinta = quietos[5].filas[0].estandar.tinta, nota = quietos[6].filas[3].tuyo.tinta, papel = quietos[5].fondoPapel;
  ok(razon(tinta, papel) >= 7 && razon(nota, papel) >= 4.5, 'lo escrito en el cuaderno se lee sobre el papel (letra 7:1 o más, notas 4,5:1 o más)', [razon(tinta, papel), razon(nota, papel)]);

  /* ── un salto y «Atrás» dejan el paso igual que llegar andando ── */
  const distintos = [];
  for (const n of [4, 1, 6, 0, 3]) {
    await pag.evaluate(([id, k]) => document.getElementById(id).amControl.ir(k), [ID, n]);
    if (huella(await lee(pag)) !== huella(quietos[n])) distintos.push(n);
  }
  ok(distintos.length === 0, 'saltar a un paso lo deja igual que llegar a él tocando', distintos);
  await pag.evaluate(id => document.getElementById(id).amControl.ir(4), ID);
  await pag.click(`#${ID} .am-atras`);
  ok(huella(await lee(pag)) === huella(quietos[3]), '«Atrás» desde el paso 4 deja el paso 3 como estaba: el pedazo baja de la confianza a su renglón');
  ok(errores.length === 0, 'sin errores de JavaScript', errores.slice(0, 2));
  await ctx.close();

  /* ════ la tableta ════ */
  console.log('\nEn una tableta de 820 px');
  const ctxT = await contexto(nav, { viewport: { width: 820, height: 1180 }, hasTouch: true, reducedMotion: 'reduce' });
  const T = await abrirEscena(ctxT);
  ok(T.montada, 'la escena se montó');
  if (T.montada) {
    const vistosT = [];
    let malos = 0;
    for (let n = 0; n < pasos; n++) {
      const x = await lee(T.pag);
      vistosT.push(x);
      for (const [bien, txt, extra] of mirar(x, n, H).r) { if (!bien) { malos++; ok(false, txt, extra); } }
      await T.pag.click(`#${ID} .am-sigue`);
    }
    ok(malos === 0, `los ${pasos} pasos enseñan y dicen lo mismo que en el teléfono`);
    const rangoT = k => Math.max(...vistosT.map(e => e[k])) - Math.min(...vistosT.map(e => e[k]));
    ok(rangoT('yBoton') <= 1 && rangoT('yDibujo') <= 1 && rangoT('altoBoton') <= 1, 'el botón y el dibujo tampoco se mueven de un paso a otro');
    const medida = await T.pag.evaluate(id => {
      const raiz = document.getElementById(id), svg = raiz.querySelector('svg').getBoundingClientRect(), esc = raiz.querySelector('.am-escenario').getBoundingClientRect();
      const botones = [].filter.call(raiz.querySelectorAll('button'), b => !b.hidden).map(b => { const q = b.getBoundingClientRect(); return [Math.round(q.width), Math.round(q.height)]; });
      return { ancho: document.documentElement.scrollWidth, svg: Math.round(svg.width), centrado: Math.abs((svg.left + svg.right) / 2 - (esc.left + esc.right) / 2) < 1, botones,
        letra: parseFloat(getComputedStyle(raiz.querySelector('.am-texto')).fontSize) };
    }, ID);
    ok(medida.ancho <= 820, 'nada se sale de la tableta', medida.ancho);
    ok(medida.svg <= 560 && medida.svg >= 480 && medida.centrado, 'el dibujo no se estira de más (tope de 560 px) y queda centrado', medida.svg);
    ok(medida.botones.every(b => b[0] >= 44 && b[1] >= 44), 'todo botón mide por lo menos 44 × 44 px', medida.botones);
    ok(medida.letra >= 16, 'la frase de cada paso se lee a 16 px o más', medida.letra);
    ok(T.errores.length === 0, 'sin errores de JavaScript', T.errores.slice(0, 2));
  }
  await ctxT.close();

  /* ════ con movimiento, y en pantalla oscura ════ */
  console.log('\nCon movimiento, en pantalla oscura');
  const ctxM = await contexto(nav, { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, colorScheme: 'dark' });
  const M = await abrirEscena(ctxM);
  ok(M.montada, 'la escena se montó');
  if (M.montada) {
    /* La demora más larga de un paso pasa de dos segundos (los tres pedazos
       bajan uno tras otro): se espera a que todo termine de moverse. */
    const otros = [];
    for (let n = 1; n < pasos; n++) {
      await M.pag.click(`#${ID} .am-sigue`);
      await M.pag.waitForTimeout(3400);
      const x = await lee(M.pag);
      if (huella(x) !== huella(quietos[n])) otros.push(n);
      if (n === 6) {
        const tinta = x.filas[0].estandar.tinta, papelM = x.fondoPapel;
        ok(razon(tinta, papelM) >= 7 && razon(x.filas[3].tuyo.tinta, papelM) >= 4.5, 'en pantalla oscura, el cuaderno sigue siendo papel y lo escrito se lee', [razon(tinta, papelM)]);
      }
    }
    ok(otros.length === 0, 'cada paso termina donde termina con «reducir movimiento»: lo que explica es el paso, no el viaje', otros);
    const mov = await M.pag.evaluate(id => {
      const svg = document.getElementById(id).querySelector('svg');
      return { quieto: svg.classList.contains('am-quieto'), dur: getComputedStyle(svg.querySelector('[data-recorte]')).transitionDuration };
    }, ID);
    ok(!mov.quieto && /[1-9]/.test(mov.dur), 'y los recortes viajan (tienen su transición)', mov);
    ok(M.errores.length === 0, 'sin errores de JavaScript', M.errores.slice(0, 2));
  }
  await ctxM.close();

  /* ════ sin el aparato ════ */
  console.log('\nSi el aparato no llega');
  const ctxS = await contexto(nav, { viewport: { width: 360, height: 740 }, isMobile: true });
  await ctxS.route('**/js/animacion-mision.js*', r => r.abort());
  const pagS = await ctxS.newPage();
  const erroresS = [];
  pagS.on('pageerror', e => erroresS.push(e.message));
  await pagS.goto(URL_MISION, { waitUntil: 'load' });
  await pagS.waitForTimeout(600);
  const reserva = await pagS.evaluate(id => {
    const raiz = document.getElementById(id), p = raiz.querySelector('p');
    const q = p ? p.getBoundingClientRect() : { width: 0, height: 0 };
    return { texto: (raiz.textContent || '').trim(), svg: !!raiz.querySelector('svg'), alto: Math.round(q.height), ancho: document.documentElement.scrollWidth };
  }, ID);
  ok(!reserva.svg && reserva.texto.length >= 40 && reserva.alto > 0 && /Brayan/.test(reserva.texto), 'la tarjeta se queda con su frase de reserva, a la vista', reserva.texto.slice(0, 60));
  ok(erroresS.length === 0 && reserva.ancho <= 360, 'y la misión abre igual, sin un solo error', erroresS.slice(0, 2));
  await ctxS.close();

  await nav.close();
  console.log('\n' + (fallos ? `✘ ${fallos} comprobaciones fallaron` : '✓ la escena de N1 enseña lo que dice, en el teléfono y en la tableta'));
  process.exit(fallos ? 1 : 0);
})().catch(e => { console.error('✘ la sonda reventó: ' + (e && e.stack || e)); process.exit(1); });
