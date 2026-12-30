(function () {
  var top = document.getElementById('top'), btn = document.getElementById('menuBtn');
  if (btn && top) btn.addEventListener('click', function () {
    var open = top.classList.toggle('open'); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); var lm=document.getElementById('langMenu'); if(lm) lm.hidden=true;
  });
  // close menu after tapping a link, so the page is visible
  if (top) top.querySelectorAll('nav a').forEach(function (a) {
    a.addEventListener('click', function () { top.classList.remove('open'); if (btn) btn.setAttribute('aria-expanded','false'); });
  });
  document.querySelectorAll('.tabs a').forEach(function (a) {
    a.addEventListener('click', function () {
      document.querySelectorAll('.tabs a').forEach(function (x) { x.classList.toggle('on', x === a); });
    });
  });
  var chips = document.querySelectorAll('[data-filter]');
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      var f = c.getAttribute('data-filter');
      chips.forEach(function (x) { x.classList.toggle('on', x === c); });
      document.querySelectorAll('#post-list .post-card').forEach(function (card) {
        card.style.display = (f === 'All' || card.getAttribute('data-cat') === f) ? '' : 'none';
      });
    });
  });
  var langBtn = document.getElementById('langBtn'), langMenu = document.getElementById('langMenu');
  if (langBtn && langMenu) {
    var set = function (open) { langMenu.hidden = !open; langBtn.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    langBtn.addEventListener('click', function (e) { e.stopPropagation(); if(top) top.classList.remove('open'); if(btn) btn.setAttribute('aria-expanded','false'); set(langMenu.hidden); });
    document.addEventListener('click', function (e) { if (!langMenu.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
