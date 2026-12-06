/* Junta los JSON de cada aparato en un solo Markdown, en
   castellano llano. También es el cierre de Playwright
   (globalTeardown) y se puede correr a mano si la prueba
   se cayó antes de llegar aquí: `node armar-resumen.js`. */
'use strict';

const fs = require('fs');
const path = require('path');

const REPORTE = path.join(__dirname, 'reporte');
const PARCIALES = path.join(REPORTE, 'parciales');

function leer() {
  if (!fs.existsSync(PARCIALES)) return [];
  return fs.readdirSync(PARCIALES)
    .filter(f => f.endsWith('.json'))
    .sort()
    .map(f => JSON.parse(fs.readFileSync(path.join(PARCIALES, f), 'utf8')));
}

function clave(h) {
  return [h.tipo, h.donde || '', String(h.texto || '').replace(/\d+/g, 'N')].join('|');
}

function cuando() {
  try {
    return new Intl.DateTimeFormat('es-HN', {
      dateStyle: 'long', timeStyle: 'short', timeZone: 'America/Tegucigalpa',
    }).format(new Date());
  } catch (e) {
    return new Date().toISOString();
  }
}

function armar() {
  const corridas = leer().sort((a, b) => (a.orden || 0) - (b.orden || 0));
  fs.mkdirSync(REPORTE, { recursive: true });
  const lineas = [];
  lineas.push('# Usabilidad: portada y Zona Docente');
  lineas.push('');
  lineas.push('Revisión del ' + cuando() + ' (hora de Tegucigalpa).');
  lineas.push('Se abrió una copia local del sitio, no el sitio en vivo. Cada aparato entró al inicio, tocó Zona Docente y volvió por el menú.');
  lineas.push('');

  if (!corridas.length) {
    lineas.push('No hubo resultados. La prueba no llegó a escribir lo que vio.');
    lineas.push('');
    fs.writeFileSync(path.join(REPORTE, 'resumen.md'), lineas.join('\n'));
    return;
  }

  const avisos = [];
  const graves = [];
  corridas.forEach(c => {
    (c.hallazgos || []).forEach(h => {
      const fila = Object.assign({
        aparato: c.aparato,
        locale: c.locale,
        pantalla: c.pantalla,
        orden: c.orden || 0,
        captura: h.vista === 'Zona Docente' ? c.capturaZona : c.capturaInicio,
      }, h);
      if (h.gravedad === 'grave') graves.push(fila);
      else avisos.push(fila);
    });
  });

  const rotos = corridas.filter(c => (c.graves || []).length || !/volvió/.test(c.flujo || ''));
  lineas.push('## Resultado');
  lineas.push('');
  lineas.push('- Aparatos revisados: ' + corridas.length);
  lineas.push('- Con el flujo roto o un error grave: ' + rotos.length);
  lineas.push('- Avisos de diseño (no frenan la prueba): ' + avisos.length);
  lineas.push('');

  const grupos = new Map();
  avisos.concat(graves).forEach(h => {
    const k = clave(h);
    if (!grupos.has(k)) grupos.set(k, []);
    grupos.get(k).push(h);
  });
  const ordenados = Array.from(grupos.values()).sort((a, b) => {
    const ga = a.some(h => h.gravedad === 'grave') ? 1 : 0;
    const gb = b.some(h => h.gravedad === 'grave') ? 1 : 0;
    if (ga !== gb) return gb - ga;
    if (b.length !== a.length) return b.length - a.length;
    const pa = Math.max.apply(null, a.map(h => h.px || 0));
    const pb = Math.max.apply(null, b.map(h => h.px || 0));
    return pb - pa;
  });

  lineas.push('## Lo que más importa');
  lineas.push('');
  if (!ordenados.length) {
    lineas.push('En estas condiciones no se vio nada raro: nada se sale de lado, los botones principales se pueden tocar y el camino de ida y vuelta funciona.');
  } else {
    ordenados.slice(0, 5).forEach((grupo, i) => {
      const h = grupo[0];
      const donde = grupo.slice().sort((a, b) => a.orden - b.orden).map(g => g.aparato + (g.locale === 'en-US' ? ', inglés' : '') + ' · ' + g.vista).filter((v, idx, arr) => arr.indexOf(v) === idx);
      const marca = h.gravedad === 'grave' ? 'Grave' : 'Aviso';
      lineas.push((i + 1) + '. **' + marca + '.** ' + h.texto);
      lineas.push('   Se vio en: ' + donde.join('; ') + '.');
      const foto = grupo.find(g => g.captura);
      if (foto && foto.captura) lineas.push('   Captura: `' + foto.captura + '`');
    });
  }
  lineas.push('');

  lineas.push('## Por aparato');
  lineas.push('');
  corridas.forEach(c => {
    const idioma = c.locale === 'en-US' ? 'inglés (en-US)' : 'español de Honduras (es-HN)';
    const letra = c.letraGrande ? ' Letra al máximo de la aplicación (145 %) y pantalla útil reducida.' : '';
    lineas.push('### ' + c.aparato + ' · ' + c.pantalla + ' · ' + idioma);
    lineas.push('');
    lineas.push(c.navegador === 'webkit' ? 'Navegador WebKit.' : 'Navegador Chromium.');
    lineas.push('Hora del aparato: ' + c.zona + '.' + letra);
    lineas.push('Recorrido: ' + (c.flujo || 'sin dato') + '.');
    const suyos = (c.hallazgos || []);
    if (!suyos.length) {
      lineas.push('No se vio nada raro en el inicio ni en la Zona Docente.');
    } else {
      const porVista = { Inicio: [], 'Zona Docente': [], Página: [] };
      suyos.forEach(h => {
        const k = porVista[h.vista] ? h.vista : 'Página';
        porVista[k].push(h);
      });
      ['Inicio', 'Zona Docente', 'Página'].forEach(vista => {
        if (!porVista[vista].length) return;
        const foto = vista === 'Zona Docente' ? c.capturaZona : c.capturaInicio;
        lineas.push('');
        lineas.push('**' + vista + '**' + (foto ? ' · captura `' + foto + '`' : ''));
        porVista[vista].forEach(h => {
          const marca = h.gravedad === 'grave' ? 'Grave: ' : '';
          lineas.push('- ' + marca + h.texto);
        });
      });
    }
    const hosts = Object.keys(c.bloqueados || {});
    if (hosts.length) {
      lineas.push('');
      lineas.push('Peticiones cortadas (no salieron de esta máquina): ' + hosts.join(', ') + '.');
    }
    lineas.push('');
  });

  lineas.push('## Cómo se midió');
  lineas.push('');
  lineas.push('- Servidor local de esta copia. Ninguna petición a otro dominio se deja pasar: ni la base (supabase.co), ni el contador de visitas (cloudflareinsights.com), ni challenges.cloudflare.com, ni YouTube.');
  lineas.push('- No se escribe correo, contraseña, lista, nota ni pago.');
  lineas.push('- Se avisa si la página se sale de lado por más de 8 px, si un texto no cabe en su caja por más de 8 px, si un botón principal mide menos de 40 px (36 px en menú, actualizar y premios, que el sitio deja en 38 para que quepan), o si algo tapa más de un quinto de un botón principal.');
  lineas.push('- Esos avisos no frenan la prueba. La frenan un error de JavaScript, una petición que sí haya salido, o no poder abrir la Zona Docente y volver.');
  lineas.push('- Las capturas son de toda la vista, no solo de la primera pantalla. Están en `capturas/` y el reporte de Playwright en `html/index.html`, dentro de este mismo artefacto.');
  lineas.push('');

  fs.writeFileSync(path.join(REPORTE, 'resumen.md'), lineas.join('\n'));
}

module.exports = armar;

if (require.main === module) armar();
