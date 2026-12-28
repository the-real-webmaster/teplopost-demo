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
    window.addEventListener('resize', function () { if (window.innerWidth > 1279) setMenu(false); });
  }

  // обратный звонок (демо: заявка никуда не отправляется, об этом честно сообщается)
  var cb = document.getElementById('cb');
  if (cb && typeof cb.showModal === 'function') {
    var form = document.getElementById('cbForm'), done = document.getElementById('cbDone'), err = document.getElementById('cbErr');
    var phone = form.elements.phone;
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-cb]')) return;
      e.preventDefault();
      setMenu(false);
      form.hidden = false; done.hidden = true; err.hidden = true; phone.removeAttribute('aria-invalid');
      cb.showModal();
      setTimeout(function () { phone.focus(); }, 30);
    });
    phone.addEventListener('input', function () {
      var d = phone.value.replace(/\D/g, '');
      if (!d) { phone.value = ''; return; }
      if (d[0] === '8') d = '7' + d.slice(1);
      if (d[0] !== '7') d = '7' + d;
      d = d.slice(0, 11);
      var v = '+7';
      if (d.length > 1) v += ' (' + d.slice(1, 4);
      if (d.length >= 4) v += ')';
      if (d.length > 4) v += ' ' + d.slice(4, 7);
      if (d.length > 7) v += '-' + d.slice(7, 9);
      if (d.length > 9) v += '-' + d.slice(9, 11);
      phone.value = v;
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = '';
      if (phone.value.replace(/\D/g, '').length !== 11) { msg = 'Укажите номер телефона полностью.'; phone.setAttribute('aria-invalid', 'true'); }
      else { phone.removeAttribute('aria-invalid'); if (!form.elements.agree.checked) msg = 'Отметьте согласие на обработку персональных данных.'; }
      if (msg) { err.textContent = msg; err.hidden = false; return; }
      err.hidden = true; form.hidden = true; done.hidden = false;
      done.querySelector('button').focus();
    });
    cb.querySelector('.cb__x').addEventListener('click', function () { cb.close(); });
    done.querySelector('[data-cb-close]').addEventListener('click', function () { cb.close(); });
    cb.addEventListener('click', function (e) { if (e.target === cb) cb.close(); });
    cb.addEventListener('close', function () { form.reset(); });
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
