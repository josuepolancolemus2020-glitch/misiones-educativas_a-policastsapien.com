/* =====================================================================
   M.E.T.A.S — js/tools/guia-zipgrade.js
   ---------------------------------------------------------------------
   Abre y cierra «Cómo usar ZipGrade» dentro de Mi aula. El texto vive
   en index.html: aquí no hay datos de alumnos, no se guarda nada y no
   se habla con ninguna base. ZipGrade es otra app.
   ===================================================================== */
(function () {
  'use strict';

  var guia = document.getElementById('zg-guia');
  var abrirBtn = document.getElementById('zg-abrir');
  var entrada = document.getElementById('zg-entrada');
  var aula = document.getElementById('mi-aula');
  if (!guia || !abrirBtn) return;

  function abierta() { return !guia.hidden; }

  /* Al abrir la guía se pide la hoja una vez. El service worker la guarda
     y, desde entonces, el botón de descarga funciona sin señal. */
  var hojaPedida = false;
  function pedirHoja() {
    if (hojaPedida) return;
    hojaPedida = true;
    var a = guia.querySelector('.zg-bajar');
    if (!a) return;
    fetch(a.getAttribute('href')).catch(function () {});
  }

  function abrir() {
    guia.hidden = false;
    pedirHoja();
    abrirBtn.setAttribute('aria-expanded', 'true');
    if (entrada) entrada.hidden = true;
    if (aula) aula.hidden = true;
    var titulo = document.getElementById('zg-titulo');
    if (titulo) titulo.focus();
    var marco = guia.closest('.view-scroll');
    if (marco) marco.scrollTop = 0;
  }

  function cerrar() {
    guia.hidden = true;
    abrirBtn.setAttribute('aria-expanded', 'false');
    if (entrada) entrada.hidden = false;
    if (aula) aula.hidden = false;
    abrirBtn.focus();
  }

  abrirBtn.addEventListener('click', abrir);

  guia.addEventListener('click', function (ev) {
    var info = ev.target.closest('.zg-info');
    if (info) {
      var det = document.getElementById(info.getAttribute('aria-controls'));
      if (!det) return;
      var mostrar = det.hidden;
      det.hidden = !mostrar;
      info.setAttribute('aria-expanded', mostrar ? 'true' : 'false');
      return;
    }
    if (ev.target.closest('[data-zg="cerrar"]')) cerrar();
  });

  /* La flecha de Mi aula, si la guía está abierta, cierra la guía y se
     queda en el aula. Si no, sigue su camino de siempre. */
  document.addEventListener('click', function (ev) {
    if (!abierta() || !ev.target.closest || !ev.target.closest('#mi-aula-back-btn')) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    cerrar();
  }, true);

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && abierta()) cerrar();
  });
})();
