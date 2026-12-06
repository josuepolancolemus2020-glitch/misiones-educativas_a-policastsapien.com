/* Las frases que lee una persona en el resumen. Los números
   vienen de auditar.js; aquí solo se dicen en castellano llano. */
'use strict';

function hallazgosDe(medicion, vista) {
  const out = [];
  if (!medicion) return out;

  if (medicion.desborde) {
    const d = medicion.desborde;
    let texto;
    if (d.piezas.length) {
      const lista = d.piezas.map(p => {
        const que = p.interactivo ? 'el botón o enlace «' + p.nombre + '»' : '«' + p.nombre + '»';
        return que + ' se asoma ' + p.px + ' px por la ' + p.lado;
      }).join('; ');
      const mas = d.ocultos ? ' Hay ' + d.ocultos + ' más que también se salen.' : '';
      texto = 'La pantalla se sale de lado. ' + lista + '.' + mas;
    } else {
      texto = 'La página se puede deslizar de lado: sobran unos ' + d.px + ' px.';
    }
    out.push({ gravedad: 'aviso', tipo: 'desborde', vista, px: d.px, texto });
  }

  (medicion.textos || []).forEach(t => {
    const texto = t.guia
      ? 'En el campo, el texto guía «' + t.nombre + '» no cabe: le sobran unos ' + t.px + ' px y se corta.'
      : 'El texto «' + t.nombre + '» no cabe en su caja: le sobran unos ' + t.px + ' px.';
    out.push({
      gravedad: 'aviso',
      tipo: 'texto',
      vista,
      px: t.px,
      donde: t.nombre,
      texto,
    });
  });
  if (medicion.textosOcultos) {
    out.push({
      gravedad: 'aviso',
      tipo: 'texto',
      vista,
      px: 0,
      texto: 'Hay ' + medicion.textosOcultos + ' textos más que no caben. Se listaron solo los más grandes.',
    });
  }

  (medicion.toques || []).forEach(t => {
    out.push({
      gravedad: 'aviso',
      tipo: 'toque',
      vista,
      px: Math.min(t.ancho, t.alto),
      donde: t.nombre,
      texto: '«' + t.nombre + '» es muy chico para el dedo: mide ' + t.ancho + '×' + t.alto + ' px y harían falta unos ' + t.minimo + '.',
    });
  });

  (medicion.tapados || []).forEach(t => {
    out.push({
      gravedad: 'aviso',
      tipo: 'tapa',
      vista,
      px: t.porciento,
      donde: t.boton,
      texto: 'Algo tapa el botón «' + t.boton + '»: «' + t.por + '» le cubre cerca de ' + t.porciento + ' %.',
    });
  });

  return out;
}

/* Lo que la prueba misma provoca al cortar la red y el service
   worker no es un fallo del sitio. Un TypeError sí lo es. */
function esRuido(texto) {
  return /supabase\.co|cloudflareinsights|cloudflare\.com|youtube|googlevideo|ytimg|ERR_FAILED|ERR_BLOCKED|ERR_ABORTED|ERR_CONNECTION|Failed to load resource|Failed to fetch|NetworkError|Load failed|net::|blockedbyclient|favicon\.ico|ServiceWorker|service worker|serviceWorker|the user aborted/i.test(texto);
}

function clasificarError(texto) {
  if (!texto || esRuido(texto)) return null;
  if (/TypeError|ReferenceError|SyntaxError|Uncaught|is not defined|is not a function|Cannot read propert|Cannot set propert/i.test(texto)) {
    return 'grave';
  }
  return 'aviso';
}

module.exports = { hallazgosDe, esRuido, clasificarError };
