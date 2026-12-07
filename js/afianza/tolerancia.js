/* ============================================================
   M.E.T.A.S · Afianza lo aprendido · tolerancia a faltas
   ------------------------------------------------------------
   Quien sabe la respuesta no la pierde por una tilde, una letra de
   más o dos letras cambiadas de sitio. La usan dos piezas: «respuesta
   escrita» (vale) y «rellenar huecos» (valeHueco).

   Las reglas, que son las que Josué aprobó:

   · Normalizar: minúsculas, sin tildes ni diéresis, sin signos, con
     los espacios colapsados y recortados. Como en la referencia
     aprobada, la ñ se lee igual que la n (al quitar las marcas se le va
     la virgulilla): quien escribe «ano» por «año» en un teclado sin ñ
     no pierde la respuesta.
   · Distancia de edición por palabra, según el largo de la palabra
     ESPERADA (no de la escrita): 0 si es un número o tiene hasta 3
     letras; 1 de 4 a 7; 2 de 8 o más. Cambiar de sitio dos letras
     seguidas cuenta 1.
   · «20» y «veinte» son exactos: un número con una cifra cambiada es
     otro número, así que «21» no vale.
   · Una respuesta vale si en ALGUNA lista de `claves` están todas sus
     palabras y no aparece ninguna de `rechaza`.

   No toca la página: se puede cargar en Node, y así la prueba la sonda
   (_dev/verifica-afianza.js).
   ============================================================ */
(function (raiz) {
  'use strict';

  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9ñ\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /* Levenshtein con transposición de dos letras seguidas. */
  function dist(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) d[i] = [i];
    for (j = 1; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      var c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[m][n];
  }

  function maxD(w) { return /^\d+$/.test(w) || w.length <= 3 ? 0 : w.length <= 7 ? 1 : 2; }
  function hay(tokens, w) { return tokens.some(function (t) { return dist(t, w) <= maxD(w); }); }

  /* Respuesta escrita: `it.claves` es una lista de listas de palabras y
     `it.rechaza`, las palabras que la invalidan. */
  function vale(resp, it) {
    var t = norm(resp).split(' ').filter(Boolean);
    if ((it.rechaza || []).some(function (w) { return hay(t, norm(w)); })) return false;
    return (it.claves || []).some(function (l) { return l.every(function (w) { return hay(t, norm(w)); }); });
  }

  /* Rellenar huecos: la respuesta entera contra cada forma aceptada. */
  function valeHueco(resp, aceptadas) {
    var r = norm(resp);
    return (aceptadas || []).some(function (a) { a = norm(a); return dist(r, a) <= maxD(a.replace(/\s/g, '')); });
  }

  /* La forma aceptada que más se parece a lo escrito: con ella se deja
     bien escrita la palabra en el hueco que se acertó con una falta. */
  function masParecida(resp, aceptadas) {
    var r = norm(resp), mejor = null, menor = Infinity;
    (aceptadas || []).forEach(function (a) { var x = dist(r, norm(a)); if (x < menor) { menor = x; mejor = a; } });
    return mejor;
  }

  var API = { norm: norm, dist: dist, maxD: maxD, vale: vale, valeHueco: valeHueco, masParecida: masParecida };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  if (raiz) raiz.MetasAfianzaTolerancia = API;
})(typeof window !== 'undefined' ? window : null);
