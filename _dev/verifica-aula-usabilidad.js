/* Aula ficticia de la prueba del 4 de diciembre.
   41 alumnos inventados. Hay dos Genesis, dos Carlos y dos Luis a
   propósito, para ver que el pase de lista no los deje iguales.
   Ningún nombre de aquí es de un alumno real. */
'use strict';
const fs = require('fs');
const path = require('path');
const { adNombresLista } = require('../js/tools/nombres-lista.js');

const RAIZ = path.resolve(__dirname, '..');
function leer(rel) { return fs.readFileSync(path.join(RAIZ, rel), 'utf8'); }

const AULA = [
  'Genesis María López Hernández',
  'Genesis López Martínez',
  'Carlos Paz',
  'Carlos Mejía López',
  'Luis Flores',
  'Luis Castillo Rivera',
  'Ana Solís',
  'Bruno Díaz',
  'Camila Ortiz',
  'Daniel Reyes',
  'Elena Vargas',
  'Fernando Cruz',
  'Gabriela Núñez',
  'Hugo Peña',
  'Irene Salazar',
  'Jorge Molina',
  'Karla Benítez',
  'Leonardo Acosta',
  'Marina Pineda',
  'Nicolás Duarte',
  'Olga Romero',
  'Pablo Suazo',
  'Quenia Zelaya',
  'Rafael Amador',
  'Sofía Bautista',
  'Tomás Calderón',
  'Úrsula Domínguez',
  'Víctor Espinal',
  'Wendy Figueroa',
  'Ximena Gómez',
  'Yahir Hernández',
  'Zoe Irías',
  'Alan Juárez',
  'Beatriz Lagos',
  'César Mendoza',
  'Diana Orellana',
  'Emilio Ponce',
  'Fátima Quiroz',
  'Guillermo Ramos',
  'Helena Santos',
  'Iván Tábora',
];

let fallos = 0, pasan = 0;
function ok(m, c, extra) {
  if (c) { pasan++; console.log('  ✔ ' + m); }
  else { fallos++; console.log('  ✘ ' + m + (extra != null ? ' → ' + JSON.stringify(extra).slice(0, 240) : '')); }
}

console.log('\n── nombres de un aula de 41, inventada ──');
ok('son 41', AULA.length === 41, AULA.length);
ok('hay dos Genesis, dos Carlos y dos Luis',
  AULA.filter(n => /^Genesis\b/.test(n)).length === 2
  && AULA.filter(n => /^Carlos\b/.test(n)).length === 2
  && AULA.filter(n => /^Luis\b/.test(n)).length === 2);
const cortos = adNombresLista(AULA);
ok('Genesis lleva el primer apellido, y si se repite, la inicial del segundo',
  cortos[0] === 'Genesis López H.' && cortos[1] === 'Genesis López M.', cortos.slice(0, 2));
ok('los dos Carlos no se confunden', cortos[2] === 'Carlos Paz' && cortos[3] === 'Carlos Mejía', cortos.slice(2, 4));
ok('los dos Luis tampoco', cortos[4] === 'Luis Flores' && cortos[5] === 'Luis Castillo', cortos.slice(4, 6));
ok('ningún corto queda repetido', new Set(cortos.map(s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase())).size === 41);
ok('un nombre de cuatro palabras usa el primer apellido, no el segundo nombre',
  adNombresLista(['Ada Sarai Sevilla Paz'])[0] === 'Ada Sevilla');

console.log('\n── abrir Equipos no arma ──');
const equipos = leer('js/tools/equipos.js');
const render = (equipos.match(/function adRenderEquipos[\s\S]*?\nfunction eqRepintar/) || [''])[0];
ok('pintar la pestaña no llama a eqArmar', render && !/eqArmar\(/.test(render));
ok('armar sigue siendo el toque del botón', /eqArmarAhora\(body\)/.test(render));
ok('si ya hay equipos, pregunta antes de rehacerlos', /metasConfirm\(/.test(equipos) && /Ya hay equipos armados/.test(equipos));
ok('el botón se llama Armar equipos', /b\.textContent = 'Armar equipos'/.test(equipos));
ok('si falta un coordinador, el aviso trae un botón', /data-eqarreglar/.test(equipos) && /Poner coordinador/.test(equipos));

console.log('\n── lo que dice la pantalla ──');
const aula = leer('js/tools/mi-aula.js');
const admin = leer('js/tools/registros-admin.js');
ok('antes de pasar lista dice Sin pasar lista', /Sin pasar lista/.test(aula) && /Sin pasar lista/.test(admin));
ok('la fecha del pase va en un título', /ma-fecha-hero/.test(aula) && /ad-fecha-hero/.test(admin));
ok('en la Mi aula nueva el pase usa nombre y apellido', /adNombresLista/.test(aula) && /nom: noms\[i\]/.test(aula));
ok('la asistencia de antes sigue con el primer nombre: así lo enseña la misión del nombre',
  /const nom = adPrimerNombre\(a\.nombre\)/.test(admin));
ok('hay tres plantillas, sin desplegable',
  /Reunión de padres/.test(aula) && /Entrega de notas/.test(aula) && /Suspensión de clases/.test(aula)
  && !/<select[\s\S]{0,80}aviso/.test(aula));
ok('publicar pregunta a cuántas familias', /¿Publicar a /.test(aula));
ok('se puede copiar para WhatsApp', /Copiar para WhatsApp/.test(aula));
ok('los avisos anteriores se leen, no se editan desde esa lista', /Avisos anteriores/.test(aula) && !/data-accion="aviso-editar"/.test(aula));
const est = leer('js/tools/estadisticas-alumno.js');
ok('estadísticas abre con el promedio del grupo', /Promedio del grupo/.test(est) && /estGrupoResumenHtml/.test(est));
ok('el riesgo se dice Inicial, hasta 69, igual que la leyenda',
  /Inicial, hasta 69/.test(est) && /En riesgo: Inicial, hasta 69/.test(est));
ok('la pantalla ya no abre con la tarjeta Sin dato', !/'Sin dato'/.test(est));
const lec = leer('js/tools/lectura-fluidez.js');
ok('lectura ya no elige al alumno con una lista desplegable', !/id="lec-alumno" class="pa-inp-field"/.test(lec) && /id="lec-busca"/.test(lec));
ok('un texto sugerido ya viene elegido', /Es el sugerido para este alumno/.test(lec));
const css = leer('css/app.css');
ok('el aviso de versión nueva va abajo, no encima de la barra',
  /bottom: calc\(var\(--nav-h\)/.test(css) && !/\.version-nueva \{[^}]*top:/.test(css));
ok('sigue ofreciendo Recargar y se puede cerrar',
  /Recargar/.test(leer('index.html')) && /Cerrar el aviso/.test(leer('index.html')) && /Hay una versión nueva/.test(leer('index.html')));
const cache = (/CACHE_NAME = 'meta-app-v(\d+)'/.exec(leer('sw.js')) || [])[1];
/* El sello de ese cambio fue el 603. Los cambios que vienen después lo suben:
   lo que no puede pasar es que vuelva a uno que ya estaba. */
ok('el sello es el 603 o uno posterior, y no repite uno que ya estaba', Number(cache) >= 603, cache);

console.log(fallos ? '\n✘ ' + fallos + ' fallo(s), ' + pasan + ' bien' : '\n✓ aula de usabilidad (' + pasan + ' comprobaciones)');
process.exit(fallos ? 1 : 0);
