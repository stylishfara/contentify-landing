(function () {
  'use strict';

  var D = window.LIBRARY_DATA;
  var GROUPS = [
    ['people', 'People'],
    ['places', 'Places'],
    ['identity', 'Identity'],
    ['numbers', 'Numbers'],
    ['culture', 'Culture'],
    ['placeholder', 'Not Lorem Ipsum']
  ];
  var TABS = [
    { id: 'text', label: 'Text data' },
    { id: 'avatars', label: 'Avatars' },
    { id: 'icons', label: 'Avatar icons' },
    { id: 'food', label: 'Food' }
  ];
  var COUNTRY = { gh: 'GH', ng: 'NG' };
  var COUNTRY_NAME = { gh: 'Ghana', ng: 'Nigeria' };
  var DL_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>';

  var state = { tab: 'text', country: 'all', gender: 'all', q: '' };

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function norm(s) { return String(s).toLowerCase(); }
  function fmt(n) { return n.toLocaleString('en-US'); }
  function has(s) { return norm(s).indexOf(state.q) !== -1; }

  // ── Nav ───────────────────────────────────────────────
  var hamburger = $('nav-hamburger');
  var drawer = $('nav-drawer');
  hamburger.addEventListener('click', function () {
    var open = hamburger.classList.toggle('open');
    drawer.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    drawer.setAttribute('aria-hidden', !open);
  });

  // ── Download-all buttons (zips built by scripts/build-library-zips.mjs) ──
  var ZIPS = window.LIBRARY_ZIPS || {};
  function mb(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
  document.querySelectorAll('.dl-all').forEach(function (a) {
    var z = ZIPS[a.dataset.zip];
    if (!z) { a.hidden = true; return; }
    a.href = './' + z.file;
    a.setAttribute('download', z.file.split('/').pop());
    a.appendChild(el('span', 'dl-size', '· ' + mb(z.bytes)));
    a.addEventListener('click', function () { showToast('Downloading ' + z.count + ' ' + (a.dataset.zip === 'text' ? 'lists' : 'files')); });
  });

  // ── Toast + copy ──────────────────────────────────────
  var toast = $('toast');
  var toastTimer;
  var canPopover = typeof toast.showPopover === 'function';
  function showToast(msg) {
    toast.textContent = msg;
    clearTimeout(toastTimer);
    if (canPopover) {
      // Re-open so the toast is the newest top-layer element, above an open modal <dialog>.
      if (toast.matches(':popover-open')) toast.hidePopover();
      toast.classList.remove('show');
      toast.showPopover();
      void toast.offsetWidth; // let the hidden state paint so the fade-in runs
    }
    toast.classList.add('show');
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
      if (canPopover) toastTimer = setTimeout(function () { toast.hidePopover(); }, 200);
    }, 1600);
  }
  function copy(text, label) {
    var done = function () { showToast(label || ('Copied: ' + (text.length > 48 ? text.slice(0, 48) + '…' : text))); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { showToast('Copy failed'); });
    } else {
      var t = document.createElement('textarea');
      t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (e) { showToast('Copy failed'); }
      t.remove();
    }
  }

  // ── Stats ─────────────────────────────────────────────
  var totalValues = D.text.reduce(function (s, l) { return s + l.values.length; }, 0);
  [
    [D.avatars.length, 'Avatar photos'],
    [D.food.length, 'Food photos'],
    [D.text.length, 'Data lists'],
    [totalValues, 'Ready-to-use values']
  ].forEach(function (s) {
    var box = el('div', 'stat');
    box.appendChild(el('div', 'stat-num', fmt(s[0])));
    box.appendChild(el('div', 'stat-label', s[1]));
    $('stats').appendChild(box);
  });

  // ── Tabs ──────────────────────────────────────────────
  var tabButtons = {};
  TABS.forEach(function (t) {
    var b = el('button', 'tab');
    b.type = 'button';
    b.id = 'tab-' + t.id;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'panel-' + t.id);
    b.appendChild(document.createTextNode(t.label));
    var c = el('span', 'tab-count');
    b.appendChild(c);
    b.addEventListener('click', function () { setTab(t.id, true); });
    tabButtons[t.id] = { btn: b, count: c };
    $('tabs').appendChild(b);
  });
  $('tabs').addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var i = TABS.findIndex(function (t) { return t.id === state.tab; });
    i = (i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length;
    setTab(TABS[i].id, true);
    tabButtons[TABS[i].id].btn.focus();
  });

  // On narrow screens the tab strip scrolls sideways: fade its edge while
  // there is more to see, and keep the active tab in view.
  var tabStrip = $('tabs');
  function updateTabFade() {
    var more = tabStrip.scrollLeft + tabStrip.clientWidth < tabStrip.scrollWidth - 2;
    tabStrip.classList.toggle('can-scroll', more);
  }
  function revealTab(btn) {
    var strip = tabStrip.getBoundingClientRect();
    var r = btn.getBoundingClientRect();
    if (r.left < strip.left) tabStrip.scrollLeft -= strip.left - r.left + 8;
    else if (r.right > strip.right) tabStrip.scrollLeft += r.right - strip.right + 8;
  }
  tabStrip.addEventListener('scroll', updateTabFade, { passive: true });
  window.addEventListener('resize', updateTabFade);

  function setTab(id, push) {
    state.tab = id;
    revealTab(tabButtons[id].btn);
    updateTabFade();
    TABS.forEach(function (t) {
      var on = t.id === id;
      tabButtons[t.id].btn.setAttribute('aria-selected', on);
      tabButtons[t.id].btn.tabIndex = on ? 0 : -1;
      $('panel-' + t.id).hidden = !on;
    });
    $('country').hidden = !(id === 'text' || id === 'food');
    $('gender').hidden = id !== 'avatars';
    if (push) history.replaceState(null, '', '#' + id);
    render();
  }

  function bindSeg(groupId, key) {
    var btns = $(groupId).querySelectorAll('button');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        state[key] = b.dataset[key];
        btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        render();
      });
    });
  }
  bindSeg('country', 'country');
  bindSeg('gender', 'gender');

  var searchTimer;
  $('search').addEventListener('input', function (e) {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () { state.q = norm(e.target.value.trim()); render(); }, 120);
  });

  // ── Image tiles (no captions; name lives in alt/title) ─
  function flags(codes) {
    var w = el('span', 'flags');
    codes.forEach(function (c) {
      var f = el('span', 'flag', COUNTRY[c]);
      f.title = COUNTRY_NAME[c];
      w.appendChild(f);
    });
    return w;
  }
  function tile(item, alt, badges) {
    var f = el('figure', 'tile');
    var m = el('div', 'tile-media');
    m.title = item.label;
    var img = new Image();
    img.src = item.src;
    img.alt = alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    if (item.w) { img.width = item.w; img.height = item.h; }
    m.appendChild(img);
    if (badges) { var bw = el('div', 'tile-badges'); bw.appendChild(badges); m.appendChild(bw); }
    var a = el('a', 'dl');
    a.href = item.download;
    a.setAttribute('download', item.download.split('/').pop());
    a.setAttribute('aria-label', 'Download ' + item.label);
    a.innerHTML = DL_ICON;
    a.addEventListener('click', function () { showToast('Downloading ' + item.label); });
    m.appendChild(a);
    f.appendChild(m);
    return f;
  }

  var avatarTiles = D.avatars.map(function (a) {
    var t = tile(a, a.label + ' avatar photo');
    $('grid-avatars').appendChild(t);
    return { item: a, node: t };
  });
  var foodTiles = D.food.map(function (f) {
    var t = tile(f, f.label + ' dish photo', flags(f.countries));
    $('grid-food').appendChild(t);
    return { item: f, node: t };
  });
  var iconTiles = D.icons.map(function (i) {
    var t = tile(i, i.label + ' avatar icon');
    $('grid-icons').appendChild(t);
    return { item: i, node: t };
  });

  function countryOk(codes) { return state.country === 'all' || codes.indexOf(state.country) !== -1; }
  function labelOk(s) { return !state.q || has(s); }

  function visibleAvatars() {
    return avatarTiles.filter(function (t) {
      return (state.gender === 'all' || t.item.gender === state.gender) && labelOk(t.item.label + ' ' + t.item.gender);
    });
  }
  function visibleFood() {
    return foodTiles.filter(function (t) { return countryOk(t.item.countries) && labelOk(t.item.label); });
  }
  function visibleIcons() {
    return iconTiles.filter(function (t) { return labelOk(t.item.label); });
  }
  function applyTiles(all, visible, emptyId) {
    var set = new Set(visible);
    all.forEach(function (t) { t.node.hidden = !set.has(t); });
    $(emptyId).hidden = visible.length > 0;
  }

  // ── Text lists: one card per list, Ghana + Nigeria merged ─
  var merged = [];
  var byKey = {};
  D.text.forEach(function (l) {
    var key = l.group + '|' + l.name;
    if (!byKey[key]) { byKey[key] = { name: l.name, group: l.group, c: {} }; merged.push(byKey[key]); }
    byKey[key].c[l.country] = l;
  });

  function countriesOf(m) {
    return ['gh', 'ng'].filter(function (c) { return m.c[c] && countryOk([c]); });
  }

  function filterLists() {
    var out = [];
    merged.forEach(function (m) {
      var cs = countriesOf(m);
      if (!cs.length) return;
      var values = [];
      cs.forEach(function (c) { values = values.concat(m.c[c].values); });
      if (!state.q) { out.push({ m: m, cs: cs, total: values.length, hits: null }); return; }
      var hits = values.filter(has);
      if (hits.length || has(m.name)) out.push({ m: m, cs: cs, total: values.length, hits: hits.length ? hits : null });
    });
    return out;
  }

  function previewText(e) {
    if (e.m.group === 'placeholder') return e.m.c[e.cs[0]].values[0];
    var src = e.hits || e.m.c[e.cs[0]].values;
    return src.slice(0, 5).join(', ') + (src.length > 5 ? '…' : '');
  }

  function listCard(e) {
    var card = el('button', 'list');
    card.type = 'button';
    var top = el('div', 'list-top');
    top.appendChild(el('span', 'list-name', e.m.name));
    var count = e.m.group === 'placeholder'
      ? (e.total === 1 ? '1 paragraph' : e.total + ' paragraphs')
      : (e.hits ? fmt(e.hits.length) + ' match' + (e.hits.length === 1 ? '' : 'es') : fmt(e.total) + ' values');
    top.appendChild(el('span', 'list-count', count));
    card.appendChild(top);
    card.appendChild(el('span', 'list-preview', previewText(e)));
    var foot = el('div', 'list-foot');
    foot.appendChild(flags(e.cs));
    foot.appendChild(el('span', 'list-open', 'View all →'));
    card.appendChild(foot);
    card.addEventListener('click', function () { openSheet(e); });
    return card;
  }

  function renderText(entries) {
    var root = $('text-groups');
    root.textContent = '';
    GROUPS.forEach(function (g) {
      var inGroup = entries.filter(function (e) { return e.m.group === g[0]; });
      if (!inGroup.length) return;
      var sec = el('section', 'group');
      var head = el('div', 'group-head');
      head.appendChild(el('h3', 'group-title', g[1]));
      head.appendChild(el('span', 'group-count', inGroup.length + (inGroup.length === 1 ? ' list' : ' lists')));
      sec.appendChild(head);
      var grid = el('div', 'lists');
      inGroup.forEach(function (e) { grid.appendChild(listCard(e)); });
      sec.appendChild(grid);
      root.appendChild(sec);
    });
    $('text-empty').hidden = entries.length > 0;
  }

  // ── List dialog ───────────────────────────────────────
  var sheet = $('sheet');
  var sheetSeg = $('sheet-country');
  var current = null;

  function fillSheet(code) {
    var l = current.m.c[code];
    sheetSeg.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.c === code); });
    $('sheet-meta').textContent = COUNTRY_NAME[code] + ' · ' + (current.m.group === 'placeholder' ? 'Paragraph' : fmt(l.values.length) + ' values') + ' · Click any value to copy';
    var body = $('sheet-body');
    body.textContent = '';
    body.scrollTop = 0;
    if (current.m.group === 'placeholder') {
      var p = el('p', 'sheet-para', l.values[0]);
      body.appendChild(p);
    } else {
      var wrap = el('div', 'vals');
      l.values.forEach(function (v) {
        var b = el('button', 'val' + (state.q && has(v) ? ' hit' : ''), v);
        b.type = 'button';
        b.addEventListener('click', function () { copy(v); });
        wrap.appendChild(b);
      });
      body.appendChild(wrap);
    }
    $('sheet-copy').onclick = function () {
      copy(l.values.join('\n'), 'Copied ' + (current.m.group === 'placeholder' ? 'paragraph' : fmt(l.values.length) + ' values'));
    };
  }

  function openSheet(e) {
    current = e;
    $('sheet-title').textContent = e.m.name;
    sheetSeg.hidden = e.cs.length < 2;
    fillSheet(e.cs[0]);
    sheet.showModal();
  }
  sheetSeg.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () { fillSheet(b.dataset.c); });
  });
  $('sheet-close').addEventListener('click', function () { sheet.close(); });
  sheet.addEventListener('click', function (e) { if (e.target === sheet) sheet.close(); });

  // ── Render ────────────────────────────────────────────
  function render() {
    var t = filterLists();
    var a = visibleAvatars();
    var f = visibleFood();
    var i = visibleIcons();
    tabButtons.text.count.textContent = t.length;
    tabButtons.avatars.count.textContent = a.length;
    tabButtons.food.count.textContent = f.length;
    tabButtons.icons.count.textContent = i.length;

    if (state.tab === 'text') renderText(t);
    applyTiles(avatarTiles, a, 'avatars-empty');
    applyTiles(foodTiles, f, 'food-empty');
    applyTiles(iconTiles, i, 'icons-empty');
  }

  var initial = location.hash.slice(1);
  setTab(TABS.some(function (t) { return t.id === initial; }) ? initial : 'text', false);
  window.addEventListener('hashchange', function () {
    var h = location.hash.slice(1);
    if (TABS.some(function (t) { return t.id === h; })) setTab(h, false);
  });
})();
