/* Delfa Frost — interactions minimales et fonctionnelles.
   Aucune animation décorative : menu mobile et année du pied de page. */
(function () {
  'use strict';

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  var button = document.querySelector('.menu-button');
  var list = document.getElementById('nav-list');
  if (!button || !list) return;

  button.addEventListener('click', function () {
    var open = list.classList.toggle('open');
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.textContent = open ? 'Fermer' : 'Menu';
  });

  list.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
      list.classList.remove('open');
      button.setAttribute('aria-expanded', 'false');
      button.textContent = 'Menu';
    }
  });
})();
