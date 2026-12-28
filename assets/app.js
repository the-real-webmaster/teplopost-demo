(function () {
  'use strict';
  // мобильное меню
  var burger = document.getElementById('burger');
  var sheet = document.getElementById('sheet');
  function setMenu(open) {
    if (!burger || !sheet) return;
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    sheet.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  }
  if (burger) {
    burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
    sheet.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1100) setMenu(false); });
  }

  // просмотр фото
  var lb = document.getElementById('lb');
  if (lb && typeof lb.showModal === 'function') {
    var img = lb.querySelector('.lb__img'), cap = lb.querySelector('.lb__cap');
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-lb]');
      if (!t) return;
      e.preventDefault();
      lb.classList.add('is-loading');
      img.onload = img.onerror = function () { lb.classList.remove('is-loading'); };
      img.src = t.getAttribute('data-lb');
      if (img.complete && img.naturalWidth) lb.classList.remove('is-loading');
      img.alt = t.getAttribute('data-cap') || '';
      cap.textContent = t.getAttribute('data-cap') || '';
      lb.showModal();
    });
    // предзагрузка при наведении или касании
    var pre = {};
    ['pointerenter', 'focusin', 'touchstart'].forEach(function (ev) {
      document.addEventListener(ev, function (e) {
        var t = e.target.closest && e.target.closest('[data-lb]');
        if (!t) return;
        var u = t.getAttribute('data-lb');
        if (!pre[u]) { pre[u] = new Image(); pre[u].src = u; }
      }, {capture: true, passive: true});
    });
    lb.querySelector('.lb__x').addEventListener('click', function () { lb.close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener('close', function () { img.removeAttribute('src'); });
  }
})();
