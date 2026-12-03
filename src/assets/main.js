(function () {
  var hdr = document.getElementById('hdr');
  var burger = document.getElementById('burger');
  var items = Array.prototype.slice.call(document.querySelectorAll('nav.main > ul > li'));
  function closeAll(except) {
    items.forEach(function (li) { if (li !== except) { li.classList.remove('open'); li.querySelector('button').setAttribute('aria-expanded', 'false'); } });
  }
  items.forEach(function (li) {
    var b = li.querySelector('button');
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !li.classList.contains('open');
      closeAll(li);
      li.classList.toggle('open', open);
      b.setAttribute('aria-expanded', String(open));
    });
  });
  burger.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = !hdr.classList.contains('menu-open');
    hdr.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', function (e) {
    if (!hdr.contains(e.target)) { closeAll(null); hdr.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeAll(null); hdr.classList.remove('menu-open'); } });
  // close the menu after picking an anchor on the same page
  document.querySelectorAll('nav.main .sub a').forEach(function (a) { a.addEventListener('click', function () { closeAll(null); hdr.classList.remove('menu-open'); }); });

  // side menu: highlight the section in view
  var subLinks = document.querySelectorAll('.subnav a');
  function mark(id) { subLinks.forEach(function (a) { a.classList.toggle('on', a.dataset.sub === id); }); }
  if (subLinks.length) {
    var secs = document.querySelectorAll('.psec[id]');
    var spy = function () { var cur = secs[0] && secs[0].id; secs.forEach(function (s) { if (s.getBoundingClientRect().top < 140) cur = s.id; }); mark(cur); };
    window.addEventListener('scroll', spy, { passive: true });
    spy();
  }

  // timetable: switch class
  document.querySelectorAll('.seg').forEach(function (g) {
    g.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      g.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
      document.querySelectorAll('.cls-table').forEach(function (t) { t.hidden = t.dataset.cls !== b.dataset.cls; });
    });
  });

  // news: filter by category
  var fl = document.querySelector('.filters');
  if (fl) fl.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    fl.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
    document.querySelectorAll('.ncard').forEach(function (c) { c.hidden = b.dataset.f !== 'all' && c.dataset.c !== b.dataset.f; });
  });
})();
