#!/usr/bin/env node
/* ============================================================
   M.E.T.A.S · «Afianza lo aprendido» en el navegador · parte «recorrido-1»
   ------------------------------------------------------------
   Una parte de la sonda de «Afianza lo aprendido» en el navegador:
   un recorrido. Abre en el teléfono y en la tableta las misiones que
   le da la tabla PARTES y hace las partes 1 a 10 de la cabecera de lo
   común: las 16 actividades resueltas solo tocando, el porqué, sin
   nota, lo que se guarda y se paga, el panel y los dibujos.

   Entera tardaba más de los 15 minutos que corre-sondas le deja a
   una sonda, y por eso va en partes. Lo que se revisa, la tabla de
   misiones, los ensayos y la tabla PARTES están en
   _dev/afianza-navegador/comun.js; aquí solo se dice qué parte se
   corre. Antes de correr, revisa que ninguna misión ni ningún
   ensayo se haya quedado sin parte.

   Uso:  node _dev/servidor-estatico.js   (en otra terminal)
         node _dev/verifica-afianza-navegador-recorrido-1.js
   ============================================================ */
'use strict';

const { abrir } = require('./lib-navegador');
require('./afianza-navegador/comun.js').correr('recorrido-1', abrir);
