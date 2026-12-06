/* ============================================================
   Nada sale de esta computadora.
   ------------------------------------------------------------
   La portada pide el contador de visitas de Cloudflare y, si
   hubiera sesión, hablaría con Supabase. Aquí no hay sesión y
   además se corta TODO lo que no sea el servidor local: la
   base, el contador, los retos de Cloudflare, YouTube y
   cualquier otro dominio. Una prueba no puede contar una
   visita ni leer o escribir datos de un alumno, un docente o
   un pago.

   El service worker se bloquea aparte, al abrir el contexto.
   Si se dejara activo, estas rutas no verían sus peticiones
   (sw.js hace skipWaiting y clients.claim) y se irían de
   verdad. Es la misma razón que _dev/lib-navegador.js.
   ============================================================ */
'use strict';

function hostname(url) {
  try { return new URL(url).hostname; } catch (e) { return ''; }
}

function esLocal(url) {
  if (url.startsWith('data:') || url.startsWith('blob:') || url.startsWith('about:')) return true;
  const h = hostname(url);
  return h === 'localhost' || h === '127.0.0.1' || h === '::1' || h === '[::1]';
}

async function bloquearRed(context) {
  const bloqueadas = [];
  await context.route('**/*', async route => {
    const url = route.request().url();
    if (esLocal(url)) {
      await route.continue();
      return;
    }
    bloqueadas.push(url);
    await route.abort('blockedbyclient');
  });
  /* No hay sockets locales. Cualquier WebSocket (la base en vivo,
     si alguien llegara a abrirla) se cierra sin conectar. */
  await context.routeWebSocket(/.*/, ws => {
    bloqueadas.push(ws.url());
    try { ws.close(); } catch (e) { /* ya estaba cerrado */ }
  });
  return { bloqueadas, esLocal };
}

module.exports = { bloquearRed, esLocal, hostname };
