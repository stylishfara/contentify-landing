(function () {
  'use strict';

  var D = window.SKILLS_DATA || { categories: [], skills: [] };
  var SITE = 'https://contentify.dev';
  var state = { cat: 'all', q: '' };
  var cache = {};
  var listScroll = 0;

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
  function zipUrl(slug) { return './skills/zip/' + encodeURIComponent(slug) + '.zip'; }
  // One gradient per skill, assigned in list order so neighbours never match.
  var PALETTE = [
    ['#A5B4FC', '#6366F1', '#312E81'], // indigo
    ['#FDA4AF', '#F43F5E', '#881337'], // rose
    ['#6EE7B7', '#10B981', '#064E3B'], // emerald
    ['#FCD34D', '#F59E0B', '#78350F'], // amber
    ['#7DD3FC', '#0EA5E9', '#0C4A6E'], // sky
    ['#D8B4FE', '#A855F7', '#581C87'], // purple
    ['#FDBA74', '#F97316', '#7C2D12'], // orange
    ['#5EEAD4', '#14B8A6', '#134E4A'], // teal
    ['#F9A8D4', '#EC4899', '#831843'], // pink
    ['#BEF264', '#84CC16', '#365314'], // lime
    ['#93C5FD', '#3B82F6', '#1E3A8A'], // blue
    ['#FCA5A5', '#EF4444', '#7F1D1D'], // red
    ['#67E8F9', '#06B6D4', '#164E63'], // cyan
    ['#C4B5FD', '#8B5CF6', '#4C1D95']  // violet
  ];
  function tile(s, cls) {
    var t = el('span', cls || 'd-icon', s.name.charAt(0));
    t.setAttribute('aria-hidden', 'true');
    paint(t, s);
    return t;
  }
  function paint(node, s) {
    var c = PALETTE[D.skills.indexOf(s) % PALETTE.length];
    node.style.setProperty('--c1', c[0]);
    node.style.setProperty('--c2', c[1]);
    node.style.setProperty('--c3', c[2]);
  }
  function bySlug(slug) { return D.skills.filter(function (s) { return s.slug === slug; })[0]; }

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

  // ── Toast ─────────────────────────────────────────────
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
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    ta.remove();
  }

  // ── Markdown (small, escape-first renderer) ───────────
  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function inline(src) {
    var codes = [];
    var s = src.replace(/`([^`]+)`/g, function (_, c) { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
    s = esc(s);
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener nofollow">$1</a>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[\s(])\*([^*\s][^*]*)\*(?=[\s).,:;!?]|$)/g, '$1<em>$2</em>');
    return s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return '<code>' + esc(codes[+i]) + '</code>'; });
  }
  function cells(line) {
    return line.trim().replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); });
  }
  function renderMarkdown(text) {
    var out = [];
    var lines = text.replace(/\r\n?/g, '\n').split('\n');
    var i = 0;
    var fm = text.match(/^---\n[\s\S]*?\n---(?:\n|$)/);
    if (fm) {
      out.push('<pre class="fm">' + esc(fm[0].replace(/\n$/, '')) + '</pre>');
      i = fm[0].replace(/\n$/, '').split('\n').length;
    }
    var para = [];
    function flush() { if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; } }
    while (i < lines.length) {
      var line = lines[i];
      var m;
      if (/^\s*(```|~~~)/.test(line)) {
        flush();
        var fence = line.trim().slice(0, 3), buf = [];
        i++;
        while (i < lines.length && lines[i].trim().indexOf(fence) !== 0) buf.push(lines[i++]);
        i++;
        out.push('<pre><code>' + esc(buf.join('\n')) + '</code></pre>');
        continue;
      }
      if (!line.trim()) { flush(); i++; continue; }
      if ((m = line.match(/^(#{1,6})\s+(.*)$/))) {
        flush();
        out.push('<h' + m[1].length + '>' + inline(m[2].replace(/\s+#+\s*$/, '')) + '</h' + m[1].length + '>');
        i++; continue;
      }
      if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) { flush(); out.push('<hr>'); i++; continue; }
      if (/^\s*\|/.test(line) && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
        flush();
        var head = cells(line);
        var rows = [];
        i += 2;
        while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(cells(lines[i++]));
        out.push('<div class="tbl"><table><thead><tr>' + head.map(function (c) { return '<th>' + inline(c) + '</th>'; }).join('') +
          '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>'; }).join('') +
          '</tbody></table></div>');
        continue;
      }
      if (/^\s*>/.test(line)) {
        flush();
        var q = [];
        while (i < lines.length && /^\s*>/.test(lines[i])) q.push(lines[i++].replace(/^\s*>\s?/, ''));
        out.push('<blockquote>' + inline(q.join(' ')) + '</blockquote>');
        continue;
      }
      if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) {
        flush();
        // Build nested lists from indentation.
        var stack = [];
        while (i < lines.length) {
          var l = lines[i];
          var lm = l.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
          if (!lm) {
            if (l.trim() && /^\s{2,}/.test(l) && stack.length) { // continuation line
              out[out.length - 1] = out[out.length - 1].replace(/<\/li>$/, ' ' + inline(l.trim()) + '</li>');
              i++; continue;
            }
            break;
          }
          var indent = lm[1].replace(/\t/g, '  ').length;
          var type = /\d/.test(lm[2]) ? 'ol' : 'ul';
          while (stack.length && indent < stack[stack.length - 1].indent) out.push('</' + stack.pop().type + '>');
          if (!stack.length || indent > stack[stack.length - 1].indent) {
            stack.push({ indent: indent, type: type });
            out.push('<' + type + '>');
          }
          out.push('<li>' + inline(lm[3]) + '</li>');
          i++;
        }
        while (stack.length) out.push('</' + stack.pop().type + '>');
        continue;
      }
      para.push(line.trim());
      i++;
    }
    flush();
    return out.join('\n');
  }

  // ── List view ─────────────────────────────────────────
  function count(cat) {
    return cat === 'all' ? D.skills.length : D.skills.filter(function (s) { return s.category === cat; }).length;
  }
  var tabs = $('tabs');
  ['all'].concat(D.categories).forEach(function (cat) {
    if (cat !== 'all' && !count(cat)) return;
    var b = el('button', 'tab');
    b.type = 'button';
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

  var ARROW = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';
  function card(s) {
    var c = el('a', 'card');
    c.href = '#' + s.slug;
    var top = el('div', 'card-top');
    top.appendChild(tile(s));
    var titles = el('div', 'card-titles');
    titles.appendChild(el('span', 'card-name', s.name));
    var bits = [s.author || 'Francis Fara', plural(s.files.length, 'file')];
    if (s.manual) bits.push('Run by name');
    titles.appendChild(el('span', 'card-meta', bits.join(' · ')));
    top.appendChild(titles);
    var arrow = el('span', 'card-arrow');
    arrow.innerHTML = ARROW;
    top.appendChild(arrow);
    c.appendChild(top);
    c.appendChild(el('p', 'card-desc', s.description));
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

  // ── Detail view ───────────────────────────────────────
  var current = null;
  var currentFile = null;
  var token = 0;
  var doc = $('d-doc');

  function installCmd(s) {
    // Platform-neutral: unpacks a <slug>/ folder into whatever skills folder you run it in.
    return 'curl -fsSL ' + SITE + '/skills/zip/' + s.slug + '.zip -o ' + s.slug + '.zip && unzip -oq ' + s.slug +
      '.zip && rm ' + s.slug + '.zip';
  }

  function show(path) {
    var key = current.slug + '/' + path;
    var my = ++token;
    currentFile = path;
    $('d-files').querySelectorAll('.file-chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.path === path)); });
    function paint(t) {
      doc.classList.remove('loading');
      var isMd = /\.md$/i.test(path);
      doc.classList.toggle('raw', !isMd);
      if (isMd) doc.innerHTML = renderMarkdown(t);
      else { doc.textContent = ''; var pre = el('pre'); pre.appendChild(el('code', null, t)); doc.appendChild(pre); }
    }
    if (cache[key] != null) { paint(cache[key]); return; }
    doc.classList.add('loading');
    doc.classList.remove('raw');
    doc.textContent = 'Loading…';
    fetch(fileUrl(current.slug, path))
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) { cache[key] = t; if (my === token) paint(t); })
      .catch(function () { if (my === token) doc.textContent = 'Could not load this file. Try the .zip download instead.'; });
  }

  function openDetail(s) {
    current = s;
    document.title = s.name + ' — Skills';
    $('crumb-name').textContent = s.name;
    $('d-icon').textContent = s.name.charAt(0);
    paint($('d-icon'), s);
    $('d-name').textContent = s.name;
    var meta = $('d-meta');
    meta.textContent = '';
    meta.appendChild(el('span', null, s.author || 'Francis Fara'));
    if (s.license) meta.appendChild(el('span', null, s.license + ' licence'));
    meta.appendChild(el('span', null, s.category));
    meta.appendChild(el('span', null, plural(s.files.length, 'file')));
    if (s.manual) meta.appendChild(el('span', null, 'Run by name'));
    $('d-desc').textContent = s.description;
    $('d-cmd').textContent = installCmd(s);
    ['d-zip', 'd-zip-link'].forEach(function (id) {
      var a = $(id);
      a.href = zipUrl(s.slug);
      a.setAttribute('download', s.slug + '.zip');
    });

    var idx = D.skills.indexOf(s);
    $('d-prev').href = '#' + D.skills[(idx - 1 + D.skills.length) % D.skills.length].slug;
    $('d-next').href = '#' + D.skills[(idx + 1) % D.skills.length].slug;

    var files = $('d-files');
    files.textContent = '';
    files.hidden = s.files.length < 2;
    s.files.forEach(function (f) {
      var b = el('button', 'file-chip', f.path);
      b.type = 'button';
      b.title = kb(f.size);
      b.dataset.path = f.path;
      b.addEventListener('click', function () { show(f.path); });
      files.appendChild(b);
    });
    show(s.files[0].path);

    // Related: same category first, then the rest, max 4.
    var rel = D.skills.filter(function (x) { return x !== s && x.category === s.category; })
      .concat(D.skills.filter(function (x) { return x !== s && x.category !== s.category; }))
      .slice(0, 4);
    var ul = $('d-rel-list');
    ul.textContent = '';
    rel.forEach(function (x) {
      var li = el('li', 'rel-item');
      var a = el('a');
      a.href = '#' + x.slug;
      a.appendChild(tile(x));
      var body = el('span', 'rel-body');
      body.appendChild(el('span', 'rel-name', x.name));
      body.appendChild(el('span', 'rel-desc', x.description));
      a.appendChild(body);
      li.appendChild(a);
      ul.appendChild(li);
    });
  }

  $('d-copy').addEventListener('click', function () {
    var t = cache[current.slug + '/' + currentFile];
    if (t == null) { showToast('Still loading…'); return; }
    copyText(t, 'Copied ' + currentFile);
  });
  $('d-cmd-copy').addEventListener('click', function () { copyText($('d-cmd').textContent, 'Copied install command'); });
  $('d-zip').addEventListener('click', function () { showToast('Downloading ' + current.slug + '.zip'); });
  $('d-zip-link').addEventListener('click', function () { showToast('Downloading ' + current.slug + '.zip'); });
  $('crumb-skills').addEventListener('click', function (e) {
    e.preventDefault();
    location.hash = '';
  });
  document.addEventListener('keydown', function (e) {
    if ($('detail-view').hidden || e.target.closest('input, textarea, select')) return;
    if (e.key === 'ArrowLeft') location.hash = $('d-prev').getAttribute('href');
    else if (e.key === 'ArrowRight') location.hash = $('d-next').getAttribute('href');
    else if (e.key === 'Escape') location.hash = '';
  });

  // ── Routing: skills.html#<slug> shows a skill ─────────
  var BASE_TITLE = document.title;
  function route() {
    var s = bySlug(decodeURIComponent(location.hash.slice(1)));
    var detailOpen = !$('detail-view').hidden;
    if (s) {
      if (!detailOpen) listScroll = window.scrollY;
      openDetail(s);
      $('list-view').hidden = true;
      $('detail-view').hidden = false;
      window.scrollTo(0, 0);
    } else {
      document.title = BASE_TITLE;
      $('detail-view').hidden = true;
      $('list-view').hidden = false;
      if (detailOpen) window.scrollTo(0, listScroll);
      if (/#$/.test(location.href)) history.replaceState(null, '', location.pathname + location.search);
    }
  }
  window.addEventListener('hashchange', route);

  // Hairline under the pinned breadcrumb once the page scrolls.
  var crumbs = document.querySelector('.crumbs');
  window.addEventListener('scroll', function () {
    if (!$('detail-view').hidden) crumbs.classList.toggle('stuck', window.scrollY > 40);
  }, { passive: true });

  render();
  route();
})();
