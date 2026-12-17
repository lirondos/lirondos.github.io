// Dark mode toggle (the initial theme is set in <head> to avoid a flash).
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.theme-toggle');
  function label() {
    if (!btn) return;
    var dark = root.getAttribute('data-theme') === 'dark';
    var text = dark ? btn.dataset.labelLight : btn.dataset.labelDark;
    btn.setAttribute('aria-label', text);
    btn.setAttribute('title', text);
  }
  label();
  if (btn) btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    label();
  });

  // Burger menu (phones only, see main.css).
  var header = document.querySelector('.site-header');
  var burger = document.querySelector('.menu-toggle');
  if (header && burger) {
    var setMenu = function (open) {
      header.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', function () { setMenu(!header.classList.contains('menu-open')); });
    document.addEventListener('click', function (e) {
      if (!header.contains(e.target) || e.target.closest('.main-nav a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('menu-open')) { setMenu(false); burger.focus(); }
    });
  }

  // BibTeX: show/hide and copy.
  document.querySelectorAll('.bib-toggle').forEach(function (b) {
    b.addEventListener('click', function () {
      var box = document.getElementById(b.getAttribute('aria-controls'));
      var open = box.hidden;
      box.hidden = !open;
      b.setAttribute('aria-expanded', String(open));
    });
  });
  document.querySelectorAll('.bib-copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var text = b.parentNode.querySelector('pre').textContent, label = b.textContent;
      navigator.clipboard.writeText(text).then(function () {
        b.textContent = b.dataset.copied;
        setTimeout(function () { b.textContent = label; }, 1500);
      });
    });
  });

  // Underline the menu item of the section currently on screen (home page only).
  var links = document.querySelectorAll('.main-nav a[data-section]');
  var sections = [];
  links.forEach(function (a) {
    var s = document.getElementById(a.dataset.section);
    if (s && a.getAttribute('href').charAt(0) === '#') sections.push({ el: s, a: a });
  });
  if (!sections.length) return;
  function update() {
    var y = window.scrollY + 120, current = sections[0];
    sections.forEach(function (s) { if (s.el.offsetTop <= y) current = s; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) current = sections[sections.length - 1];
    links.forEach(function (a) { a.classList.toggle('active', a === current.a); });
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
