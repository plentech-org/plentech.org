/* Plentech 3D drawings. Turns a simple model (boxes, cylinders, wedges) into an SVG from any angle.
   Models are in models.js. Works in the browser and in Node (the build uses it for still pictures). */
(function (G) {
  var MAT = { w: [255, 255, 255], p: [236, 236, 232], s: [196, 200, 205], k: [30, 30, 30], g: [38, 44, 52], b: [36, 64, 240], l: [110, 139, 255], d: [120, 120, 116], c: [27, 44, 120], y: [214, 170, 60] };
  var LIGHT = norm([-0.25, 0.62, 0.74]);
  function norm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function col(key, b) {
    var m = MAT[key] || MAT.w, dark = key === 'k' || key === 'g' || key === 'c';
    var f = dark ? 0.78 + 0.5 * b : 0.80 + 0.20 * Math.min(1, b * 1.25);
    return 'rgb(' + m.map(function (c) { return Math.max(0, Math.min(255, Math.round(c * f))); }).join(',') + ')';
  }
  // 3x3 matrix + offset transforms
  var I = { m: [1, 0, 0, 0, 1, 0, 0, 0, 1], t: [0, 0, 0] };
  function ap(T, p) { var m = T.m; return [m[0] * p[0] + m[1] * p[1] + m[2] * p[2] + T.t[0], m[3] * p[0] + m[4] * p[1] + m[5] * p[2] + T.t[1], m[6] * p[0] + m[7] * p[1] + m[8] * p[2] + T.t[2]]; }
  function apv(T, p) { var m = T.m; return [m[0] * p[0] + m[1] * p[1] + m[2] * p[2], m[3] * p[0] + m[4] * p[1] + m[5] * p[2], m[6] * p[0] + m[7] * p[1] + m[8] * p[2]]; }
  function rotM(ax, deg) {
    var a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return ax === 'x' ? [1, 0, 0, 0, c, -s, 0, s, c] : ax === 'y' ? [c, 0, s, 0, 1, 0, -s, 0, c] : [c, -s, 0, s, c, 0, 0, 0, 1];
  }
  function mm(a, b) { var r = []; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) r.push(a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]); return r; }
  function withRot(T, rot) { // rot: [axis, degrees, pivot]
    if (!rot) return T;
    var R = { m: rotM(rot[0], rot[1]), t: [0, 0, 0] }, o = rot[2] || [0, 0, 0], ro = apv(R, o);
    R.t = [o[0] - ro[0], o[1] - ro[1], o[2] - ro[2]];
    return { m: mm(T.m, R.m), t: ap(T, R.t) };
  }
  function hull(pts) {
    pts = pts.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    function cr(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
    var lo = [], up = [], i;
    for (i = 0; i < pts.length; i++) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], pts[i]) <= 0) lo.pop(); lo.push(pts[i]); }
    for (i = pts.length - 1; i >= 0; i--) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], pts[i]) <= 0) up.pop(); up.push(pts[i]); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  }
  var AX = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] };
  // Face frames for a box: origin (top-left seen from outside), u (right), v (down), normal.
  function boxFaces(p, s) {
    var x = p[0], y = p[1], z = p[2], w = s[0], h = s[1], d = s[2];
    return {
      front: { o: [x, y + h, z + d], u: [1, 0, 0], v: [0, -1, 0], n: [0, 0, 1], w: w, h: h },
      back: { o: [x + w, y + h, z], u: [-1, 0, 0], v: [0, -1, 0], n: [0, 0, -1], w: w, h: h },
      right: { o: [x + w, y + h, z + d], u: [0, 0, -1], v: [0, -1, 0], n: [1, 0, 0], w: d, h: h },
      left: { o: [x, y + h, z], u: [0, 0, 1], v: [0, -1, 0], n: [-1, 0, 0], w: d, h: h },
      top: { o: [x, y + h, z], u: [1, 0, 0], v: [0, 0, 1], n: [0, 1, 0], w: w, h: d },
      bottom: { o: [x, y, z + d], u: [1, 0, 0], v: [0, 0, -1], n: [0, -1, 0], w: w, h: d }
    };
  }
  function capFrame(pr, end) {
    var a = AX[pr.ax], c = end ? add(pr.p, mul(a, pr.h)) : pr.p, s = end ? 1 : -1;
    var f = pr.ax === 'y' ? { u: [1, 0, 0], v: [0, 0, s] } : pr.ax === 'z' ? { u: [s, 0, 0], v: [0, -1, 0] } : { u: [0, 0, -s], v: [0, -1, 0] };
    return { o: c, u: f.u, v: f.v, n: mul(a, s) };
  }

  function render(scene, o) {
    o = o || {};
    var yaw = (o.yaw === undefined ? -28 : o.yaw) * Math.PI / 180, pit = (o.pitch === undefined ? 14 : o.pitch) * Math.PI / 180;
    var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    var bb = [1e9, 1e9, -1e9, -1e9], out = [];
    function cam(p) { var x = p[0] * cy - p[2] * sy, z = p[0] * sy + p[2] * cy; return [x, -(p[1] * cp - z * sp), p[1] * sp + z * cp]; }
    function camv(n) { var x = n[0] * cy - n[2] * sy, z = n[0] * sy + n[2] * cy; return [x, n[1] * cp - z * sp, n[1] * sp + z * cp]; }
    function P(p) { var c = cam(p); if (c[0] < bb[0]) bb[0] = c[0]; if (c[1] < bb[1]) bb[1] = c[1]; if (c[0] > bb[2]) bb[2] = c[0]; if (c[1] > bb[3]) bb[3] = c[1]; return c; }
    function poly(pts, fill, extra) { return '<polygon points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="' + fill + '"' + (extra || '') + '/>'; }
    function decal(T, fr, svg) {
      if (!svg) return '';
      var O = P(ap(T, fr.o)), U = camv(apv(T, fr.u)), V = camv(apv(T, fr.v));
      return '<g transform="matrix(' + [U[0], -U[1], V[0], -V[1], O[0], O[1]].map(function (n) { return n.toFixed(4); }).join(' ') + ')">' + svg + '</g>';
    }
    function centre(pr, T) {
      var c = pr.t === 'c' ? add(pr.p, mul(AX[pr.ax], pr.h / 2)) : pr.t === 'e' ? [pr.pts.reduce(function (s, q) { return s + q[0]; }, 0) / pr.pts.length, pr.pts.reduce(function (s, q) { return s + q[1]; }, 0) / pr.pts.length, pr.z + pr.d / 2] : [pr.p[0] + pr.s[0] / 2, pr.p[1] + pr.s[1] / 2, pr.p[2] + pr.s[2] / 2];
      return cam(ap(withRot(T, pr.rot), c))[2];
    }
    function kids(list, T) { return (list || []).slice().sort(function (a, b) { return centre(a, T) - centre(b, T); }).map(function (k) { return draw(k, T); }).join(''); }
    function draw(pr, T0) {
      var T = withRot(T0, pr.rot), before = '', body = '', after = '', k = pr.k || {}, f = pr.f || {}, name, vis, n, here = centre(pr, T0);
      (k.free || []).forEach(function (c) { if (centre(c, T) < here) before += draw(c, T); });
      if (pr.t === 'c') {
        var a = AX[pr.ax], q1 = pr.ax === 'y' ? [1, 0, 0] : pr.ax === 'x' ? [0, 1, 0] : [1, 0, 0], q2 = pr.ax === 'y' ? [0, 0, 1] : pr.ax === 'x' ? [0, 0, 1] : [0, 1, 0];
        var r2 = pr.r2 === undefined ? pr.r : pr.r2, A = [], B = [], i, N = 40;
        for (i = 0; i < N; i++) { var t = i / N * 2 * Math.PI, e = add(mul(q1, Math.cos(t)), mul(q2, Math.sin(t))); A.push(P(ap(T, add(pr.p, mul(e, pr.r))))); B.push(P(ap(T, add(add(pr.p, mul(a, pr.h)), mul(e, r2))))); }
        var an = camv(apv(T, a)), endVis = an[2] > 1e-6;
        before += kids(endVis ? k.start : k.end, T);
        body += poly(hull(A.concat(B)), col(pr.c, 0.45));
        var fr = capFrame(pr, endVis); n = camv(apv(T, fr.n));
        if (Math.abs(an[2]) > 1e-6) { body += poly(endVis ? B : A, col(pr.c2 || pr.c, Math.max(0, dot(n, LIGHT)))) + decal(T, fr, endVis ? f.end : f.start); }
        after += kids(endVis ? k.end : k.start, T);
      } else if (pr.t === 'e') {
        var pts = pr.pts, m = pts.length, z0 = pr.z, z1 = pr.z + pr.d, j, faces = [];
        faces.push({ p: pts.map(function (q) { return [q[0], q[1], z1]; }), n: [0, 0, 1], dk: 'front' });
        faces.push({ p: pts.map(function (q) { return [q[0], q[1], z0]; }), n: [0, 0, -1], dk: 'back' });
        for (j = 0; j < m; j++) { var p1 = pts[j], p2 = pts[(j + 1) % m], ex = p2[0] - p1[0], ey = p2[1] - p1[1]; faces.push({ p: [[p1[0], p1[1], z0], [p2[0], p2[1], z0], [p2[0], p2[1], z1], [p1[0], p1[1], z1]], n: norm([ey, -ex, 0]) }); }
        faces.forEach(function (fc) {
          n = camv(apv(T, fc.n)); if (n[2] <= 1e-6) return;
          body += poly(fc.p.map(function (q) { return P(ap(T, q)); }), col(pr.c, Math.max(0, dot(n, LIGHT))));
          if (fc.dk && f[fc.dk]) body += decal(T, fc.dk === 'front' ? { o: [0, 0, z1], u: [1, 0, 0], v: [0, -1, 0] } : { o: [0, 0, z0], u: [-1, 0, 0], v: [0, -1, 0] }, f[fc.dk]);
        });
      } else {
        var F = boxFaces(pr.p, pr.s);
        for (name in F) {
          var fc = F[name]; n = camv(apv(T, fc.n)); vis = n[2] > 1e-6;
          if (!vis) { before += kids(k[name], T); continue; }
          if (pr.open !== name) {
            var c0 = fc.o, c1 = add(c0, mul(fc.u, fc.w)), c2 = add(c1, mul(fc.v, fc.h)), c3 = add(c0, mul(fc.v, fc.h));
            body += poly([c0, c1, c2, c3].map(function (q) { return P(ap(T, q)); }), col((pr.fc && pr.fc[name]) || pr.c, Math.max(0, dot(n, LIGHT)))) + decal(T, fc, f[name]);
          }
          after += kids(k[name], T);
        }
      }
      (k.free || []).forEach(function (c) { if (centre(c, T) >= here) after += draw(c, T); });
      return before + body + after;
    }
    var items = scene.items.slice().sort(function (a, b) { return centre(a, I) - centre(b, I); });
    var svg = items.map(function (it) { return draw(it, I); }).join('');
    var pad = o.pad === undefined ? 0.06 : o.pad, vb;
    if (o.fit === 'spin' && scene.box) {
      var W = scene.box[0], H = scene.box[1], D = scene.box[2], rh = Math.hypot(W, D) / 2, vh = H * cp + 2 * rh * sp, cY = -(H / 2 * cp);
      var side = Math.max(2 * rh, vh) * (1 + 2 * pad); vb = [-side / 2, cY - side / 2, side, side];
    } else {
      var bw = bb[2] - bb[0], bh = bb[3] - bb[1], pd = Math.max(bw, bh) * pad; vb = [bb[0] - pd, bb[1] - pd, bw + 2 * pd, bh + 2 * pd];
    }
    if (o.vb) vb = o.vb;
    var sw = o.stroke || 1.5;
    return '<svg class="p3' + (o.cls ? ' ' + o.cls : '') + '" viewBox="' + vb.map(function (n) { return n.toFixed(1); }).join(' ') + '"' + (o.style ? ' style="' + o.style + '"' : o.px ? ' style="width:' + o.px + 'px"' : '') + (o.par ? ' preserveAspectRatio="' + o.par + '"' : '') + ' stroke="#111111" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round" ' + (o.label ? 'role="img" aria-label="' + o.label + '"' : 'aria-hidden="true"') + '>' + svg + '</svg>';
  }

  var VIEWS = { hero: [-28, 14], front: [0, 0], side: [90, 0], back: [180, 0], top: [0, 90] };
  var P3 = { render: render, VIEWS: VIEWS, view: function (scene, name, o) { var v = VIEWS[name] || VIEWS.hero; o = o || {}; o.yaw = v[0]; o.pitch = v[1]; return render(scene, o); } };
  if (typeof module !== 'undefined' && module.exports) module.exports = P3; else G.P3 = P3;
})(typeof window !== 'undefined' ? window : globalThis);
