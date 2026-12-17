/* Step-by-step product picker. Reads the family data embedded in the page. */
(function () {
  var F = JSON.parse(document.getElementById('fam').textContent);
  var root = document.body.getAttribute('data-root') || '';
  var stepsEl = document.getElementById('steps'), sumEl = document.getElementById('summary');
  var sel = {}, auto = {}, addSel = {}, esc = PT.esc;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var yaw = -28, pitch = 14, open = false, cur = null, curV = null, curKey = '', inside = false, labels = false, curIn = null;
  function picks(v) { var o = {}; addonsOf(v).forEach(function (g) { if (g.type === 'pick') o[g.label] = g.opts[addSel[g.id] === undefined ? g.d : addSel[g.id]][0]; }); return o; }
  function build(v, extra) { var q = {}, k; for (k in v.p) q[k] = v.p[k]; q.opt = picks(v); for (k in (extra || {})) q[k] = extra[k]; return Models.build(v.k, q); }
  function svg(v, px) { return P3.view(Models.build(v.k, v.p), 'hero', { px: px }); }
  function shown() { if (inside && cur.inside) { if (!curIn) curIn = build(curV, { open: 1 }); return curIn; } return cur; }
  function spin() { return P3.render(shown(), { yaw: yaw, pitch: pitch, fit: 'spin', labels: labels, label: curV.n + ', drawing you can turn' }); }
  function match(upto) {
    return F.variants.filter(function (v) {
      for (var i = 0; i < upto; i++) { var k = F.dims[i].k; if (sel[k] !== undefined && v.a[k] !== undefined && v.a[k] !== sel[k]) return false; }
      return true;
    });
  }
  function distinct(list) { var out = []; list.forEach(function (x) { if (x !== undefined && out.indexOf(x) < 0) out.push(x); }); return out; }
  function addonsOf(v) {
    return (v.ad || []).map(function (a, i) {
      if (typeof a === 'string') { var d = F.addons[a]; return { id: a, type: d.type, label: d.label, note: d.note, opts: d.opts, d: d.d || 0 }; }
      return { id: 'o' + i + ':' + a.label, type: a.type, label: a.label, note: a.note, opts: a.opts, d: a.d || 0 };
    });
  }
  function chosen(v) {
    var out = [];
    addonsOf(v).forEach(function (g) {
      if (g.type === 'check') { if (addSel[g.id]) out.push(g.label); }
      else { var i = addSel[g.id] === undefined ? g.d : addSel[g.id]; out.push(g.label + ': ' + g.opts[i][0]); }
    });
    return out;
  }

  function render(focusKey) {
    var html = '', n = 0, done = true, firstOpen = null;
    for (var i = 0; i < F.dims.length; i++) {
      var d = F.dims[i], ms = match(i), vals = distinct(ms.map(function (v) { return v.a[d.k]; }));
      if (vals.length <= 1) { sel[d.k] = vals[0]; auto[d.k] = true; continue; }
      if (auto[d.k] || (sel[d.k] !== undefined && vals.indexOf(sel[d.k]) < 0)) { delete sel[d.k]; }
      auto[d.k] = false;
      n++;
      var last = true;
      for (var j = i + 1; j < F.dims.length; j++) { if (distinct(ms.map(function (v) { return v.a[F.dims[j].k]; })).length > 1) last = false; }
      html += '<div class="step" id="step-' + d.k + '"><div class="step-head"><span class="step-n">STEP ' + n + '</span><h2>' + esc(d.q) + '</h2></div><div class="opts">';
      vals.forEach(function (val) {
        var mv = ms.filter(function (v) { return v.a[d.k] === val; });
        var note = (d.notes && d.notes[val]) || '';
        if (!note && mv.length === 1) note = mv[0].l;
        if (d.k === 'range' && mv.length === 1 && !(d.notes && d.notes[val])) note = mv[0].l;
        html += '<button class="opt" data-dim="' + d.k + '" data-val="' + esc(val) + '" aria-pressed="' + (sel[d.k] === val) + '">' +
          (d.pic ? svg(mv[0], 84) : '') + '<strong>' + esc(val) + '</strong>' + (note ? '<span>' + esc(note) + '</span>' : '') + '</button>';
      });
      html += '</div></div>';
      if (sel[d.k] === undefined) { done = false; firstOpen = 'step-' + d.k; break; }
    }
    var v = done ? match(F.dims.length)[0] : null;
    if (v) {
      var groups = addonsOf(v);
      if (groups.length) {
        n++;
        html += '<div class="step" id="step-addons"><div class="step-head"><span class="step-n">STEP ' + n + '</span><h2>' + (F.addq || 'Anything to go with it?') + '</h2></div>';
        groups.forEach(function (g) {
          if (g.type === 'check') {
            html += '<div class="addon-single"><button class="addon" data-add="' + esc(g.id) + '" aria-pressed="' + !!addSel[g.id] + '"><span class="box"></span><span><b>' + esc(g.label) + '</b><span class="note">' + esc(g.note || '') + '</span></span></button></div>';
          } else {
            var cur = addSel[g.id] === undefined ? g.d : addSel[g.id];
            html += '<div class="addon-group" role="group" aria-label="' + esc(g.label) + '"><div class="lab">' + esc(g.label) + '</div>';
            g.opts.forEach(function (o, oi) {
              html += '<button class="addon radio" data-add="' + esc(g.id) + '" data-i="' + oi + '" aria-pressed="' + (oi === cur) + '"><span class="box"></span><span><b>' + esc(o[0]) + '</b>' + (o[1] ? '<span class="note">' + esc(o[1]) + '</span>' : '') + '</span></button>';
            });
            html += '</div>';
          }
        });
        html += '</div>';
      }
    }
    stepsEl.innerHTML = html;
    sumEl.innerHTML = v ? summary(v) : '';
    sumEl.hidden = !v;
    if (v) { try { history.replaceState(null, '', '#' + v.id); } catch (e) {} }
    if (focusKey) { var b = stepsEl.querySelector(focusKey); if (b) b.focus({ preventScroll: true }); }
    return v ? (document.getElementById('step-addons') ? 'step-addons' : 'summary') : firstOpen;
  }

  function saveId(v) { return v.id + '|' + chosen(v).join('|'); }
  function isSaved(v) { var id = saveId(v); return PT.get().some(function (x) { return x.id === id; }); }

  function plate(view, cap, lab) { var sc = view === 'inside' ? (curIn || (curIn = build(curV, { open: 1 }))) : cur; return '<figure class="shot' + (lab ? ' big' : '') + '"><div>' + P3.view(sc, view, { labels: lab }) + '</div>' + (cap ? '<figcaption>' + cap + '</figcaption>' : '') + '</figure>'; }
  function summary(v) {
    var key = v.id + JSON.stringify(picks(v));
    if (curKey !== key) { curV = v; cur = build(v); curIn = null; curKey = key; if (!cur.inside) inside = false; }
    var tier = v.a.range, opts = chosen(v), saved = isSaved(v), S = F.story || {};
    var chips = (tier && tier !== 'Standard' && F.tiers ? '<span class="chip ' + (tier === 'Extra' ? 'blue' : (tier === 'Family' ? 'dark' : '')) + '">' + esc(tier) + '</span>' : '') +
      (v.m ? '<span class="chip">Smart module slot</span>' : '');
    var body = v.n + (opts.length ? '\n' + opts.map(function (o) { return '+ ' + o; }).join('\n') : '');
    var mail = 'mailto:' + F.email + '?subject=' + encodeURIComponent("I'd buy: " + v.n) + '&body=' + encodeURIComponent("I'd buy this if it were real:\n\n" + body + '\n');
    var vb = [['hero', 'Angle'], ['front', 'Front'], ['side', 'Side'], ['back', 'Back'], ['top', 'Top']].concat(cur.inside ? [['inside', 'Inside']] : []).map(function (x) { return '<button data-view="' + x[0] + '">' + x[1] + '</button>'; }).join('');
    var h = '<div class="summary-top"><div class="viewer"><div class="plate" id="stage" tabindex="0" role="application" aria-label="Turn the drawing with the arrow keys">' + spin() + '</div>' +
      '<div class="vbar"><span class="vbtns">' + vb + '</span><button class="lab" id="labels" aria-pressed="' + labels + '">' + (labels ? 'Hide the names' : 'Show what’s what') + '</button></div><span class="mono hint">DRAG TO TURN IT</span></div><div class="pick">' +
      '<div class="eyebrow">Your pick</div>' + (chips ? '<div class="chips">' + chips + '</div>' : '') +
      '<h2>' + esc(v.n) + '</h2><p class="line">' + esc(v.l) + '</p><div class="price">Price to come</div>' +
      (opts.length ? '<ul class="with">' + opts.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="acts"><button class="btn ' + (saved ? '' : 'dark') + '" id="save">' + (saved ? 'Saved ✓ Remove' : 'Save for later') + '</button>' +
      (saved ? '<a class="btn" href="' + root + 'saved/index.html">View saved</a>' : '') +
      '<a class="btn" href="' + mail + '">Tell us you’d buy it</a></div>' +
      '<ul class="kv"><li><span>Price</span><strong>One price, never on sale</strong></li><li><span>Spare parts</span><strong>10 years after last sale</strong></li>' +
      '<li><span>Opens with</span><strong>' + esc(F.opens) + '</strong></li><li><span>Subscription</span><strong>None. Ever.</strong></li></ul>' +
      (v.tip ? '<div class="tip">' + v.tip + '</div>' : '') +
      '<button class="btn blue more" id="more" aria-expanded="' + open + '">' + (open ? 'Show less' : 'Learn more about it') + '</button></div></div>';
    if (!open) return h;
    h += '<div id="learn" class="learn">';
    if (S.ctl) {
      var c = S.ctl;
      h += '<section class="lm"><div class="eyebrow">The controls</div><h3>' + esc(c.h) + '</h3><p class="lead">' + esc(c.p) + '</p>' +
        (cur.ctlScene ? '<div class="ctl-shot">' + P3.view(cur.ctlScene, cur.ctlView || 'front', { label: 'The controls' }) + '</div>' : cur.ctl ? '<div class="ctl-shot">' + P3.view(cur, cur.ctlView || 'front', { vb: cur.ctl, label: 'The controls' }) + '</div>' : '') +
        '<div class="tbl"><table class="t"><thead><tr>' + c.cols.map(function (x) { return '<th scope="col">' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' +
        c.rows.map(function (r) { return '<tr><th scope="row">' + (r[3] ? Models.icon(r[3], 22) : '') + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
    }
    (S.blocks || []).forEach(function (b, i) {
      h += '<section class="lm feat' + (i % 2 ? ' flip' : '') + '"><div class="txt"><div class="eyebrow">' + ('0' + (i + 1)) + '</div><h3>' + esc(b[0]) + '</h3><p class="lead">' + esc(b[1]) + '</p></div>' + plate(b[2]) + '</section>';
    });
    h += '<section class="lm"><div class="eyebrow">All the way round</div><h3>Every side of it.</h3><p class="lead">The front and back have every part named. Turn the drawing at the top of the page to see any other angle.</p><div class="views two">' + plate('front', 'Front', 1) + plate('back', 'Back', 1) + (cur.inside ? plate('inside', 'Inside (door not shown)', 1) : '') + '</div><div class="views">' + plate('side', 'Side') + plate('top', 'Top') + plate('hero', 'Angle') + '</div></section>';
    h += '<div class="detail-band"><div class="detail-grid detail">' +
      '<div><h3>What it does</h3><ul class="ticks yes">' + v.d.map(function (x) { return '<li><span>' + esc(x) + '</span></li>'; }).join('') + '</ul></div>' +
      '<div><h3>What it doesn’t do</h3><ul class="ticks no">' + F.doesnt.map(function (x) { return '<li><span>' + esc(x) + '</span></li>'; }).join('') + '</ul></div></div></div>';
    h += '<div class="detail-grid detail" style="padding:64px 0 0"><div><h3>Spec sheet</h3><div class="rows">' +
      v.s.map(function (r) { return '<div><span>' + esc(r[0]) + '</span><span>' + esc(r[1]) + '</span></div>'; }).join('') +
      '</div><p class="small">This is a concept, so every figure here is what we’re designing to. Ratings marked “target” would come from the official label once a model is tested and registered.</p></div>' +
      '<div>' + (S.box ? '<h3>In the box</h3><ul class="ticks yes" style="margin-bottom:40px">' + S.box.map(function (x) { return '<li><span>' + esc(x) + '</span></li>'; }).join('') + '</ul>' : '') +
      '<h3>Manuals</h3><div class="man"><div><b>User manual</b><i>COMING</i></div><div><b>Service manual</b><i>COMING</i></div></div>' +
      '<p class="small">The service manual includes the wiring diagram, the parts diagram and every repair guide. <a href="' + root + 'repair/index.html">How repairs will work</a>' +
      (F.fw ? ' · <a href="' + root + 'software/index.html">The open-source software inside</a>' : '') + '</p></div></div></div>';
    return h;
  }

  function go(id) {
    var el = id && document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  stepsEl.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-dim')) {
      var k = b.getAttribute('data-dim'); sel[k] = b.getAttribute('data-val'); auto[k] = false;
      var next = render('[data-dim="' + k + '"][aria-pressed="true"]');
      go(next);
    } else if (b.hasAttribute('data-add')) {
      var id = b.getAttribute('data-add');
      if (b.hasAttribute('data-i')) addSel[id] = +b.getAttribute('data-i'); else addSel[id] = !addSel[id];
      render('[data-add="' + id.replace(/"/g, '\\"') + '"]' + (b.hasAttribute('data-i') ? '[data-i="' + b.getAttribute('data-i') + '"]' : ''));
    }
  });
  function turn() { var st = document.getElementById('stage'); if (st) st.innerHTML = spin(); }
  var drag = null;
  sumEl.addEventListener('pointerdown', function (e) {
    var st = e.target.closest('#stage'); if (!st) return;
    drag = { x: e.clientX, y: e.clientY, yaw: yaw, pitch: pitch }; try { st.setPointerCapture(e.pointerId); } catch (x) {}
  });
  sumEl.addEventListener('pointermove', function (e) {
    if (!drag) return;
    yaw = drag.yaw - (e.clientX - drag.x) * 0.6; pitch = Math.max(0, Math.min(90, drag.pitch + (e.clientY - drag.y) * 0.4)); turn();
  });
  ['pointerup', 'pointercancel'].forEach(function (n) { sumEl.addEventListener(n, function () { drag = null; }); });
  sumEl.addEventListener('keydown', function (e) {
    if (!e.target.closest('#stage')) return;
    var k = { ArrowLeft: [-15, 0], ArrowRight: [15, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] }[e.key]; if (!k) return;
    e.preventDefault(); yaw += k[0]; pitch = Math.max(0, Math.min(90, pitch + k[1])); turn();
  });
  sumEl.addEventListener('click', function (e) {
    var vb = e.target.closest('[data-view]');
    if (vb) { var nm = vb.getAttribute('data-view'), a = P3.VIEWS[nm]; inside = nm === 'inside'; yaw = a[0]; pitch = a[1]; turn(); return; }
    if (e.target.closest('#labels')) { labels = !labels; var lb = document.getElementById('labels'); lb.setAttribute('aria-pressed', labels); lb.textContent = labels ? 'Hide the names' : 'Show what’s what'; turn(); return; }
    if (e.target.closest('#more')) { open = !open; render(); var m = document.getElementById('more'); if (m) m.focus({ preventScroll: true }); if (open) go('learn'); return; }
    var b = e.target.closest('#save'); if (!b) return;
    var v = match(F.dims.length)[0], id = saveId(v), list = PT.get();
    if (isSaved(v)) list = list.filter(function (x) { return x.id !== id; });
    else list.push({ id: id, name: v.n, kind: v.k, p: (function () { var q = {}, k; for (k in v.p) q[k] = v.p[k]; q.opt = picks(v); return q; })(), href: F.path + 'index.html#' + v.id, opts: chosen(v) });
    PT.set(list); render(); var s = document.getElementById('save'); if (s) s.focus({ preventScroll: true });
  });

  function fromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    var v = F.variants.filter(function (x) { return x.id === id; })[0];
    if (!v) return false;
    sel = {}; auto = {}; for (var k in v.a) sel[k] = v.a[k];
    return true;
  }
  var had = fromHash();
  render();
  if (had) setTimeout(function () { go('summary'); }, 50);
  window.addEventListener('hashchange', function () { if (fromHash()) { render(); go('summary'); } });
})();
