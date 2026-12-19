(function () {
  'use strict';

  var D = window.SKILLS_DATA || { categories: [], skills: [] };
  var state = { cat: 'all', q: '' };
  var cache = {};

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function kb(n) { return n < 1024 ? n + ' B' : (n / 1024).toFixed(n < 10240 ? 1 : 0) + ' KB'; }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function fileUrl(slug, p) {
    return './skills/files/' + encodeURIComponent(slug) + '/' + p.split('/').map(encodeURIComponent).join('/');
  }

  // ── Nav ───────────────────────────────────────────────
  var hamburger = $('nav-hamburger');
  var drawer = $('nav-drawer');
  hamburger.addEventListener('click', function () {
    var open = hamburger.classList.toggle('open');
    drawer.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    drawer.setAttribute('aria-hidden', !open);
  });
  drawer.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      hamburger.classList.remove('open');
      drawer.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
    });
  });

  // ── Toast (top layer, so it shows above the dialog) ───
  var toast = $('toast');
  var toastTimer;
  var canPopover = typeof toast.showPopover === 'function';
  function showToast(msg) {
    toast.textContent = msg;
    clearTimeout(toastTimer);
    if (canPopover) {
      if (toast.matches(':popover-open')) toast.hidePopover();
      toast.classList.remove('show');
      toast.showPopover();
      void toast.offsetWidth;
    }
    toast.classList.add('show');
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
      if (canPopover) toastTimer = setTimeout(function () { toast.hidePopover(); }, 200);
    }, 1600);
  }
  function copyText(text, label) {
    var done = function () { showToast(label); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
    } else { fallback(text); done(); }
  }
  function fallback(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    (sheet.open ? sheet : document.body).appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    ta.remove();
  }

  // ── Tabs ──────────────────────────────────────────────
  function count(cat) {
    return cat === 'all' ? D.skills.length : D.skills.filter(function (s) { return s.category === cat; }).length;
  }
  var tabs = $('tabs');
  ['all'].concat(D.categories).forEach(function (cat) {
    if (cat !== 'all' && !count(cat)) return;
    var b = el('button', 'tab');
    b.type = 'button';
    b.dataset.cat = cat;
    b.setAttribute('aria-pressed', String(cat === state.cat));
    b.appendChild(document.createTextNode(cat === 'all' ? 'All' : cat));
    b.appendChild(el('span', 'tab-count', String(count(cat))));
    b.addEventListener('click', function () {
      state.cat = cat;
      tabs.querySelectorAll('.tab').forEach(function (t) { t.setAttribute('aria-pressed', String(t === b)); });
      render();
    });
    tabs.appendChild(b);
  });

  $('search').addEventListener('input', function (e) {
    state.q = e.target.value.trim().toLowerCase();
    render();
  });

  // ── Cards ─────────────────────────────────────────────
  function card(s) {
    var c = el('button', 'card');
    c.type = 'button';
    c.appendChild(el('span', 'card-name', s.name));
    c.appendChild(el('span', 'card-desc', s.description));
    var foot = el('div', 'card-foot');
    var meta = el('div', 'card-meta');
    meta.appendChild(el('span', 'chip', plural(s.files.length, 'file')));
    if (s.manual) meta.appendChild(el('span', 'chip', 'Run by name'));
    foot.appendChild(meta);
    foot.appendChild(el('span', 'card-open', 'View →'));
    c.appendChild(foot);
    c.addEventListener('click', function () { openSheet(s); });
    return c;
  }

  function matches(s) {
    if (state.cat !== 'all' && s.category !== state.cat) return false;
    if (!state.q) return true;
    return (s.name + ' ' + s.description + ' ' + s.category).toLowerCase().indexOf(state.q) !== -1;
  }

  function render() {
    var root = $('groups');
    root.textContent = '';
    var shown = 0;
    var cats = D.categories.slice();
    D.skills.forEach(function (s) { if (cats.indexOf(s.category) === -1) cats.push(s.category); });
    cats.forEach(function (cat) {
      var list = D.skills.filter(function (s) { return s.category === cat && matches(s); });
      if (!list.length) return;
      shown += list.length;
      var g = el('section', 'group');
      var head = el('div', 'group-head');
      head.appendChild(el('h2', 'group-title', cat));
      head.appendChild(el('span', 'group-count', plural(list.length, 'skill')));
      g.appendChild(head);
      var grid = el('div', 'cards');
      list.forEach(function (s) { grid.appendChild(card(s)); });
      g.appendChild(grid);
      root.appendChild(g);
    });
    $('empty').hidden = shown > 0;
  }

  // ── Viewer ────────────────────────────────────────────
  var sheet = $('sheet');
  var select = $('file');
  var code = $('code');
  var current = null;
  var token = 0;

  function load(path) {
    var key = current.slug + '/' + path;
    var my = ++token;
    $('sheet-body').scrollTop = 0;
    if (cache[key] != null) { code.classList.remove('loading'); code.textContent = cache[key]; return; }
    code.classList.add('loading');
    code.textContent = 'Loading…';
    fetch(fileUrl(current.slug, path))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) {
        cache[key] = t;
        if (my !== token) return;
        code.classList.remove('loading');
        code.textContent = t;
      })
      .catch(function () {
        if (my !== token) return;
        code.textContent = 'Could not load this file. Try the .zip download instead.';
      });
  }

  function openSheet(s) {
    current = s;
    $('sheet-title').textContent = s.name;
    $('sheet-desc').textContent = s.description;
    select.textContent = '';
    s.files.forEach(function (f) {
      var o = el('option', null, f.path + '  ·  ' + kb(f.size));
      o.value = f.path;
      select.appendChild(o);
    });
    select.disabled = s.files.length === 1;
    var dl = $('download');
    dl.href = './skills/zip/' + encodeURIComponent(s.slug) + '.zip';
    dl.setAttribute('download', s.slug + '.zip');
    dl.textContent = 'Download .zip · ' + kb(s.zipSize);
    load(s.files[0].path);
    sheet.showModal();
    if (history.replaceState) history.replaceState(null, '', '#' + s.slug);
  }

  select.addEventListener('change', function () { load(select.value); });
  $('copy').addEventListener('click', function () {
    var path = select.value;
    var t = cache[current.slug + '/' + path];
    if (t == null) { showToast('Still loading…'); return; }
    copyText(t, 'Copied ' + path);
  });
  $('download').addEventListener('click', function () { showToast('Downloading ' + current.slug + '.zip'); });
  $('sheet-close').addEventListener('click', function () { sheet.close(); });
  sheet.addEventListener('click', function (e) { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener('close', function () {
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
  });

  render();

  // Deep link: skills.html#design-rules opens that skill.
  var hash = decodeURIComponent(location.hash.slice(1));
  var linked = D.skills.filter(function (s) { return s.slug === hash; })[0];
  if (linked) openSheet(linked);
})();
