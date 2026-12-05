/* Nombres cortos para pasar lista.
   En la cuadrícula, el primer nombre solo deja dos Genesis iguales.
   La lista hondureña se escribe nombres y después apellidos:
   · dos palabras: nombre y apellido («Carlos Paz»);
   · tres: un nombre y dos apellidos («Genesis López Hernández»);
   · cuatro o más: los dos últimos son los apellidos
     («Genesis María López Hernández»).
   En pantalla va el primer nombre y el primer apellido. Si dos quedan
   iguales, se agrega la inicial del segundo apellido. */
function adPartirNombre(nombre) {
  const p = String(nombre || '').trim().split(/\s+/).filter(Boolean);
  if (!p.length) return { nom: '', ap1: '', ap2: '' };
  if (p.length === 1) return { nom: p[0], ap1: '', ap2: '' };
  if (p.length === 2) return { nom: p[0], ap1: p[1], ap2: '' };
  if (p.length === 3) return { nom: p[0], ap1: p[1], ap2: p[2] };
  return { nom: p[0], ap1: p[p.length - 2], ap2: p[p.length - 1] };
}
function adClaveNombre(s) {
  return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
function adNombresLista(nombres) {
  const partes = (nombres || []).map(adPartirNombre);
  const base = partes.map(x => (x.nom + (x.ap1 ? ' ' + x.ap1 : '')).trim());
  const cuenta = {};
  base.forEach(b => {
    const k = adClaveNombre(b);
    if (!k) return;
    cuenta[k] = (cuenta[k] || 0) + 1;
  });
  return partes.map((x, i) => {
    const b = base[i];
    if (!b) return '';
    if (cuenta[adClaveNombre(b)] > 1 && x.ap2) {
      return b + ' ' + x.ap2.charAt(0).toLocaleUpperCase('es') + '.';
    }
    return b;
  });
}

if (typeof module === 'object' && module.exports) {
  module.exports = { adPartirNombre, adClaveNombre, adNombresLista };
}
if (typeof window !== 'undefined') {
  window.adPartirNombre = adPartirNombre;
  window.adClaveNombre = adClaveNombre;
  window.adNombresLista = adNombresLista;
}
