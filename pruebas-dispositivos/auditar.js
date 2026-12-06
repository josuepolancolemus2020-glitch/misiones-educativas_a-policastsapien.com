/* ============================================================
   Qué se mira en la pantalla, y qué se deja pasar.
   ------------------------------------------------------------
   Corre DENTRO de la página. Mide la vista que está abierta
   (la portada o la Zona Docente) y devuelve números. Las
   frases en español las arma frases.js, para poder cambiar
   el umbral sin reescribir la medición.

   Umbrales, elegidos para que el primer reporte sirva:
   · 8 px de sobra antes de decir que algo se sale. Menos que
     eso es el redondeo de la letra o el espacio de un ícono,
     y llenaría el reporte de avisos que no se ven.
   · 40 px es el blanco del dedo en los botones grandes
     (portada, materias, entrar al aula).
   · 36 px en la barra (menú, actualizar, premios). Esos
     botones miden 38 a propósito: a 44 el teléfono de 360 px
     los empuja fuera. Avisar 38 en cada aparato taparía lo
     demás. Si bajan de 36, sí se avisa.
   · Dos botones se «tapan» si uno cubre más de un quinto del
     otro. Un borde que se roza no cuenta.
   ============================================================ */
'use strict';

function auditar(umbrales) {
  const MIN_PX = (umbrales && umbrales.px) || 8;
  const TOQUE = (umbrales && umbrales.toque) || 40;
  const TOQUE_BARRA = (umbrales && umbrales.toqueBarra) || 36;
  const TAPA = (umbrales && umbrales.tapa) || 0.2;

  const vista = document.querySelector('.view.active');
  if (!vista) return { desborde: null, textos: [], toques: [], tapados: [] };

  const vw = document.documentElement.clientWidth;

  function visible(el) {
    if (!el || el.closest('[hidden]')) return false;
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) === 0) return false;
    if (s.pointerEvents === 'none') return false;
    const r = el.getBoundingClientRect();
    return r.width >= 1 && r.height >= 1;
  }

  function nombreDe(el) {
    const aria = el.getAttribute('aria-label');
    const t = (aria || el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
    return (t || el.tagName.toLowerCase()).slice(0, 70);
  }

  function redondo(n) {
    return Math.round(n * 64) / 64;
  }

  /* ── se sale de lado ─────────────────────────────────────────
     Se queda el elemento de adentro, no la caja que lo envuelve:
     si el subtítulo es el que no cabe, no hace falta listar
     también el encabezado, la vista y cada botón estirado. */
  const doc = document.documentElement;
  const scroll = vista.querySelector('.view-scroll');
  const pxPagina = Math.max(
    doc.scrollWidth - doc.clientWidth,
    scroll ? scroll.scrollWidth - scroll.clientWidth : 0
  );
  const candidatos = [];
  vista.querySelectorAll('*').forEach(el => {
    if (!visible(el)) return;
    const r = el.getBoundingClientRect();
    const sobraDer = r.right - vw;
    const sobraIzq = -r.left;
    const sobra = Math.max(sobraDer, sobraIzq);
    if (sobra <= MIN_PX || r.width < 8 || r.height < 8) return;
    candidatos.push(el);
  });
  const hojas = candidatos.filter(el => !candidatos.some(otro => otro !== el && el.contains(otro)));
  hojas.sort((a, b) => {
    const sa = Math.max(a.getBoundingClientRect().right - vw, -a.getBoundingClientRect().left);
    const sb = Math.max(b.getBoundingClientRect().right - vw, -b.getBoundingClientRect().left);
    return sb - sa;
  });
  const piezas = hojas.slice(0, 5).map(el => {
    const r = el.getBoundingClientRect();
    const sobra = Math.max(r.right - vw, -r.left);
    const lado = r.left < -MIN_PX ? 'izquierda' : 'derecha';
    const interactivo = el.closest('a, button') === el || el.matches('a, button');
    return {
      nombre: nombreDe(el),
      px: Math.round(sobra),
      lado,
      interactivo,
    };
  });
  const desborde = (pxPagina > MIN_PX || piezas.length)
    ? { px: Math.round(Math.max(pxPagina, piezas.reduce((m, p) => Math.max(m, p.px), 0))), piezas, ocultos: Math.max(0, hojas.length - piezas.length) }
    : null;

  /* ── el texto no cabe en su propia caja ────────────────────── */
  /* Un adorno en position absolute (el halo de la tarjeta de
     padres, por ejemplo) infla el scrollWidth aunque overflow
     hidden lo recorte y el texto se lea entero. Esa caja no se
     mide: se miden los textos de adentro, que no cargan el adorno. */
  function tieneFueraDeFlujo(el) {
    const lista = el.querySelectorAll('*');
    for (let i = 0; i < lista.length; i++) {
      const p = getComputedStyle(lista[i]).position;
      if (p === 'absolute' || p === 'fixed') return true;
    }
    return false;
  }
  function esCajaDeTexto(el) {
    if (!el.textContent || el.textContent.trim().length < 2) return false;
    if (/^(INPUT|TEXTAREA|SELECT|OPTION|SCRIPT|STYLE|SVG)$/.test(el.tagName)) return false;
    if (tieneFueraDeFlujo(el)) return false;
    const hijos = Array.from(el.children);
    if (!hijos.length) return true;
    return hijos.every(h => /^(SPAN|I|B|EM|STRONG|SMALL|BR)$/.test(h.tagName));
  }
  const textos = [];
  vista.querySelectorAll('p, span, a, button, h1, h2, h3, label, li, div, em, strong').forEach(el => {
    if (!visible(el) || !esCajaDeTexto(el)) return;
    const s = getComputedStyle(el);
    if (s.textOverflow === 'ellipsis') return;
    if (s.overflowX === 'auto' || s.overflowX === 'scroll') return;
    if (el.clientWidth < 8) return;
    const sobra = el.scrollWidth - el.clientWidth;
    if (sobra <= MIN_PX) return;
    textos.push({ nombre: nombreDe(el), px: Math.round(sobra) });
  });
  /* El texto guía de un campo no es un nodo: vive en placeholder.
     En la letra grande se corta dentro del campo y scrollWidth
     no lo cuenta. Se mide con la misma letra del campo. */
  const lienzo = document.createElement('canvas').getContext('2d');
  vista.querySelectorAll('input, textarea').forEach(el => {
    if (!visible(el)) return;
    const guia = el.getAttribute('placeholder');
    if (!guia || guia.trim().length < 4 || !lienzo) return;
    const s = getComputedStyle(el);
    lienzo.font = s.font;
    const pad = (parseFloat(s.paddingLeft) || 0) + (parseFloat(s.paddingRight) || 0);
    const hueco = el.clientWidth - pad;
    const sobra = lienzo.measureText(guia).width - hueco;
    if (hueco < 8 || sobra <= MIN_PX) return;
    textos.push({ nombre: guia.trim().slice(0, 70), px: Math.round(sobra), guia: true });
  });
  textos.sort((a, b) => b.px - a.px);
  const textosTop = textos.slice(0, 6);

  /* ── el dedo no acierta ────────────────────────────────────── */
  const principales = Array.from(vista.querySelectorAll([
    '.home-nav-btn',
    '.hamburger-btn',
    '.refresh-btn',
    '.notif-btn',
    '.subj-chip',
    '.doc-cta',
    '.prebasica-card',
    '.asis-card',
    '.lm-btn',
  ].join(',')));
  const toques = [];
  principales.forEach(el => {
    if (!visible(el)) return;
    const r = el.getBoundingClientRect();
    const ancho = redondo(r.width);
    const alto = redondo(r.height);
    const barra = el.matches('.hamburger-btn, .refresh-btn, .notif-btn');
    const minimo = barra ? TOQUE_BARRA : TOQUE;
    if (ancho + 1e-6 < minimo || alto + 1e-6 < minimo) {
      toques.push({
        nombre: nombreDe(el),
        ancho: Math.round(ancho),
        alto: Math.round(alto),
        minimo,
      });
    }
  });

  /* ── un botón principal tapado por otra cosa ──────────────── */
  function area(a, b) {
    const x = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
    const y = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
    return x * y;
  }
  const todos = Array.from(vista.querySelectorAll('*')).filter(visible);
  const tapados = [];
  principales.forEach(boton => {
    if (!visible(boton)) return;
    const br = boton.getBoundingClientRect();
    const suya = br.width * br.height;
    if (suya < 16) return;
    let peor = null;
    todos.forEach(el => {
      if (el === boton || boton.contains(el) || el.contains(boton)) return;
      const cruza = area(br, el.getBoundingClientRect());
      if (cruza / suya < TAPA) return;
      if (!peor || cruza > peor.cruza) peor = { el, cruza };
    });
    if (peor) {
      tapados.push({
        boton: nombreDe(boton),
        por: nombreDe(peor.el),
        porciento: Math.round(100 * peor.cruza / suya),
      });
    }
  });

  return {
    desborde,
    textos: textosTop,
    textosOcultos: Math.max(0, textos.length - textosTop.length),
    toques: toques.slice(0, 8),
    tapados: tapados.slice(0, 6),
  };
}

module.exports = { auditar };
