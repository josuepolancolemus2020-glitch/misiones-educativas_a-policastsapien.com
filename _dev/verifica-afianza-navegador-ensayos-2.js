#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · «Afianza lo aprendido» en el navegador · parte «ensayos-2»
   ------------------------------------------------------------
   Una parte de la sonda de «Afianza lo aprendido» en el navegador:
   los ensayos. Rompe de verdad, en el navegador, cada regla de las
   misiones que le da la tabla PARTES (las del motor van con la
   primera de la tabla MISIONES) y comprueba que la parte que la
   vigila se pone roja.

   Entera tardaba más de los 15 minutos que corre-sondas le deja a
   una sonda, y por eso va en partes. Lo que se revisa, la tabla de
   misiones, los ensayos y la tabla PARTES están en
   _dev/afianza-navegador/comun.js; aquí solo se dice qué parte se
   corre. Antes de correr, revisa que ninguna misión ni ningún
   ensayo se haya quedado sin parte.

   Uso:  node _dev/servidor-estatico.js   (en otra terminal)
         node _dev/verifica-afianza-navegador-ensayos-2.js
   ============================================================ */
'use strict';

const { abrir } = require('./lib-navegador');
require('./afianza-navegador/comun.js').correr('ensayos-2', abrir);
