/* ============================================================
   M.E.T.A.S · La etiqueta de la analítica, en un solo lugar
   ------------------------------------------------------------
   Cloudflare Web Analytics cuenta visitas sin cookies ni datos
   personales. Su etiqueta va en TODAS las páginas públicas, justo
   antes de </body>, una sola vez.

   Vive aquí y no copiada en cada armador porque las fichas no se
   escriben a mano: las arman _dev/arma-*.js, y las sondas comparan
   la ficha publicada con lo que sale del armador letra por letra. Si
   cada armador tuviera su copia, el día que cambie el token habría
   que acordarse de seis sitios, y uno se quedaría atrás.
   ============================================================ */
'use strict';

const ETIQUETA_ANALITICA = `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "10b5f7d804d3448bad52667062c993f2"}'></script>`;

/* Para las sondas que leen una página: la etiqueta, con su espacio
   alrededor, para quitarla o saltarla. */
const RE_ANALITICA = /\s*<script defer src="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js"[^>]*><\/script>/;

module.exports = { ETIQUETA_ANALITICA, RE_ANALITICA };
