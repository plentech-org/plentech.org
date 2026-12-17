/* Plentech 3D drawings. Turns a simple model into an SVG from any angle.
   Shapes: 'b' box, 'c' round shape turned on an axis (cylinder, cone, dome, bottle),
   'e' a flat outline pushed out along an axis (rounded boxes, wedges, teardrops).
   Models are in models.js and models2.js. Works in the browser and in Node (the build uses it for still pictures). */
(function (G) {
  var MAT = { w: [255, 255, 255], p: [232, 232, 228], s: [200, 204, 209], k: [34, 35, 38], g: [40, 46, 55], b: [36, 64, 240], l: [150, 172, 255], d: [124, 126, 124], c: [27, 44, 120], y: [214, 170, 60], t: [206, 222, 240], r: [214, 96, 96] };
  var LIGHT = norm([-0.3, 0.6, 0.74]);
  function norm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function col(key, b) {
    var m = MAT[key] || MAT.w, dark = key === 'k' || key === 'g' || key === 'c';
    var f = dark ? 0.72 + 0.62 * b : 0.74 + 0.26 * Math.min(1, b * 1.2);
    return 'rgb(' + m.map(function (c) { return Math.max(0, Math.min(255, Math.round(c * f))); }).join(',') + ')';
  }
  var I = { m: [1, 0, 0, 0, 1, 0, 0, 0, 1], t: [0, 0, 0] };
  function ap(T, p) { var m = T.m; return [m[0] * p[0] + m[1] * p[1] + m[2] * p[2] + T.t[0], m[3] * p[0] + m[4] * p[1] + m[5] * p[2] + T.t[1], m[6] * p[0] + m[7] * p[1] + m[8] * p[2] + T.t[2]]; }
  function apv(T, p) { var m = T.m; return [m[0] * p[0] + m[1] * p[1] + m[2] * p[2], m[3] * p[0] + m[4] * p[1] + m[5] * p[2], m[6] * p[0] + m[7] * p[1] + m[8] * p[2]]; }
  function rotM(ax, deg) {
    var a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return ax === 'x' ? [1, 0, 0, 0, c, -s, 0, s, c] : ax === 'y' ? [c, 0, s, 0, 1, 0, -s, 0, c] : [c, -s, 0, s, c, 0, 0, 0, 1];
  }
  function mm(a, b) { var r = []; for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) r.push(a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]); return r; }
  function withRot(T, rot) { // rot: [axis, degrees, pivot], or a list of them
    if (!rot) return T;
    if (typeof rot[0] !== 'string') { rot.forEach(function (r) { T = withRot(T, r); }); return T; }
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
  function capFrame(ax, c, end) {
    var s = end ? 1 : -1, f = ax === 'y' ? { u: [1, 0, 0], v: [0, 0, s] } : ax === 'z' ? { u: [s, 0, 0], v: [0, -1, 0] } : { u: [0, 0, -s], v: [0, -1, 0] };
    return { o: c, u: f.u, v: f.v, n: mul(AX[ax], s) };
  }
  // outline point (a, b) at distance c along the axis -> x, y, z
  function lift(ax, a, b, c) { return ax === 'z' ? [a, b, c] : ax === 'y' ? [a, c, b] : [c, b, a]; }

  function render(scene, o) {
    o = o || {};
    var yaw = (o.yaw === undefined ? -28 : o.yaw) * Math.PI / 180, pit = (o.pitch === undefined ? 14 : o.pitch) * Math.PI / 180;
    var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);
    var bb = [1e9, 1e9, -1e9, -1e9];
    function cam(p) { var x = p[0] * cy - p[2] * sy, z = p[0] * sy + p[2] * cy; return [x, -(p[1] * cp - z * sp), p[1] * sp + z * cp]; }
    function camv(n) { var x = n[0] * cy - n[2] * sy, z = n[0] * sy + n[2] * cy; return [x, n[1] * cp - z * sp, n[1] * sp + z * cp]; }
    function P(p) { var c = cam(p); if (c[0] < bb[0]) bb[0] = c[0]; if (c[1] < bb[1]) bb[1] = c[1]; if (c[0] > bb[2]) bb[2] = c[0]; if (c[1] > bb[3]) bb[3] = c[1]; return c; }
    function str(pts) { return pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
    function poly(pts, fill, soft) { return '<polygon points="' + str(pts) + '" fill="' + fill + '"' + (soft ? ' stroke="' + fill + '" stroke-width="0.8"' : '') + '/>'; }
    function line(pts) { return '<polygon points="' + str(pts) + '" fill="none"/>'; }
    function decal(T, fr, svg) {
      if (!svg) return '';
      var O = P(ap(T, fr.o)), U = camv(apv(T, fr.u)), V = camv(apv(T, fr.v));
      return '<g transform="matrix(' + [U[0], -U[1], V[0], -V[1], O[0], O[1]].map(function (n) { return n.toFixed(4); }).join(' ') + ')">' + svg + '</g>';
    }
    function mid(pr) {
      if (pr.t === 'c') return add(pr.p, mul(AX[pr.ax], pr.h / 2));
      if (pr.t === 'e' && !pr.s) { var a = 0, b = 0; pr.pts.forEach(function (q) { a += q[0]; b += q[1]; }); return lift(pr.ax || 'z', a / pr.pts.length, b / pr.pts.length, pr.z + pr.d / 2); }
      return [pr.p[0] + pr.s[0] / 2, pr.p[1] + pr.s[1] / 2, pr.p[2] + pr.s[2] / 2];
    }
    function depth(pr, T) { return cam(ap(withRot(T, pr.rot), mid(pr)))[2]; }
    function kids(list, T) { return (list || []).slice().sort(function (a, b) { return depth(a, T) - depth(b, T); }).map(function (k) { return draw(k, T); }).join(''); }
    function shade(T, n) { return Math.max(0, dot(camv(apv(T, n)), LIGHT)); }
    function draw(pr, T0) {
      var T = withRot(T0, pr.rot), before = '', body = '', after = '', k = pr.k || {}, f = pr.f || {}, name, n, here = depth(pr, T0), i, j;
      (k.free || []).forEach(function (c) { if (depth(c, T) < here) before += draw(c, T); });
      if (pr.t === 'c') {
        var a = AX[pr.ax], q1 = pr.ax === 'x' ? [0, 1, 0] : [1, 0, 0], q2 = pr.ax === 'z' ? [0, 1, 0] : [0, 0, 1], N = 48;
        var prof = pr.prof || [[0, pr.r], [pr.h, pr.r2 === undefined ? pr.r : pr.r2]], rings = [], all = [];
        prof.forEach(function (pq) {
          var ring = [], c = add(pr.p, mul(a, pq[0]));
          for (i = 0; i < N; i++) { var t = i / N * 2 * Math.PI, e = add(mul(q1, Math.cos(t)), mul(q2, Math.sin(t))); ring.push({ w: add(c, mul(e, pq[1])), e: e }); }
          ring.forEach(function (q) { q.s = P(ap(T, q.w)); all.push(q.s); }); rings.push(ring);
        });
        var an = camv(apv(T, a)), endVis = an[2] > 1e-6;
        before += kids(endVis ? k.start : k.end, T);
        for (j = 0; j < rings.length - 1; j++) {
          var dr = prof[j + 1][1] - prof[j][1], dh = prof[j + 1][0] - prof[j][0] || 1e-6;
          for (i = 0; i < N; i++) {
            var A = rings[j][i], A2 = rings[j][(i + 1) % N], B2 = rings[j + 1][(i + 1) % N], Bq = rings[j + 1][i];
            n = norm(sub(mul(add(A.e, A2.e), 0.5 * dh), mul(a, dr)));
            if (camv(apv(T, n))[2] <= 0) continue;
            body += poly([A.s, A2.s, B2.s, Bq.s], col(pr.c, shade(T, n)), 1);
          }
        }
        body += line(hull(all));
        var last = prof[prof.length - 1], capR = endVis ? last[1] : prof[0][1];
        if (Math.abs(an[2]) > 1e-6 && capR > 0.01) {
          var fr = capFrame(pr.ax, endVis ? add(pr.p, mul(a, last[0])) : add(pr.p, mul(a, prof[0][0])), endVis);
          body += poly((endVis ? rings[rings.length - 1] : rings[0]).map(function (q) { return q.s; }), col(pr.c2 || pr.c, shade(T, fr.n))) + decal(T, fr, endVis ? f.end : f.start);
        }
        after += kids(endVis ? k.end : k.start, T);
      } else if (pr.t === 'e') {
        var ax = pr.ax || 'z', pts = pr.pts, m = pts.length, z0 = pr.z, z1 = pr.z + pr.d, tp = pr.taper === undefined ? 1 : pr.taper, ca = 0, cb = 0;
        pts.forEach(function (q) { ca += q[0] / m; cb += q[1] / m; });
        var tc = pr.tc || [ca, cb], lo = pts.map(function (q) { return lift(ax, q[0], q[1], z0); }), hi = pts.map(function (q) { return lift(ax, tc[0] + (q[0] - tc[0]) * tp, tc[1] + (q[1] - tc[1]) * tp, z1); });
        var cen = lift(ax, ca, cb, (z0 + z1) / 2), Slo = lo.map(function (q) { return P(ap(T, q)); }), Shi = hi.map(function (q) { return P(ap(T, q)); }), an2 = camv(apv(T, AX[ax])), endV = an2[2] > 1e-6;
        var BF = pr.s ? boxFaces(pr.p, pr.s) : null, vis = {};
        if (BF) for (name in BF) { vis[name] = camv(apv(T, BF[name].n))[2] > 1e-6; if (!vis[name]) before += kids(k[name], T); }
        else before += kids(endV ? k.start : k.end, T);
        for (j = 0; j < m; j++) {
          var j2 = (j + 1) % m; n = norm(cross(sub(lo[j2], lo[j]), sub(hi[j], lo[j])));
          if (dot(n, sub(mul(add(lo[j], lo[j2]), 0.5), cen)) < 0) n = mul(n, -1);
          if (camv(apv(T, n))[2] <= 1e-6) continue;
          body += poly([Slo[j], Slo[j2], Shi[j2], Shi[j]], col(pr.c, shade(T, n)), pr.smooth);
          if (!pr.smooth) body += line([Slo[j], Slo[j2], Shi[j2], Shi[j]]);
        }
        if (pr.smooth) body += line(hull(Slo.concat(Shi)));
        if (Math.abs(an2[2]) > 1e-6) {
          var cf = capFrame(ax, lift(ax, 0, 0, endV ? z1 : z0), endV);
          body += poly(endV ? Shi : Slo, col(pr.c2 || pr.c, shade(T, cf.n)));
          if (!BF) body += decal(T, cf, endV ? f.end : f.start);
        }
        if (BF) for (name in BF) if (vis[name]) { body += decal(T, BF[name], f[name]); after += kids(k[name], T); }
        if (!BF) after += kids(endV ? k.end : k.start, T);
      } else {
        var F = boxFaces(pr.p, pr.s);
        for (name in F) {
          var fc = F[name]; n = camv(apv(T, fc.n));
          if (n[2] <= 1e-6) { before += kids(k[name], T); continue; }
          if (pr.open !== name) {
            var c0 = fc.o, c1 = add(c0, mul(fc.u, fc.w)), c2 = add(c1, mul(fc.v, fc.h)), c3 = add(c0, mul(fc.v, fc.h));
            body += poly([c0, c1, c2, c3].map(function (q) { return P(ap(T, q)); }), col((pr.fc && pr.fc[name]) || pr.c, Math.max(0, dot(n, LIGHT))), pr.ns) + decal(T, fc, f[name]);
          }
          after += kids(k[name], T);
        }
      }
      (pr.dec || []).forEach(function (d) { if (camv(apv(T, d.n))[2] > 1e-6) body += decal(T, d, d.s); });
      (k.free || []).forEach(function (c) { if (depth(c, T) >= here) after += draw(c, T); });
      return before + body + after;
    }
    var items = scene.items.slice().sort(function (a, b) { return depth(a, I) - depth(b, I); });
    var svg = items.map(function (it) { return draw(it, I); }).join('');
    if (scene.box && !scene.noShadow && !o.vb && sp > 0.08) { // a soft shadow on the floor
      var sh = '', fx = scene.foot || [0, 0, scene.box[0] / 2, scene.box[2] / 2];
      [[1.12, 0.05], [1.0, 0.07], [0.86, 0.07]].forEach(function (q) {
        var pts = [], i; for (i = 0; i < 28; i++) { var t = i / 28 * 2 * Math.PI; pts.push(P([fx[0] + Math.cos(t) * fx[2] * q[0] * 1.08, 0, fx[1] + Math.sin(t) * fx[3] * q[0] * 1.08])); }
        sh += '<polygon points="' + str(pts) + '" fill="#111111" fill-opacity="' + q[1] + '" stroke="none"/>';
      });
      svg = sh + svg;
    }
    var pad = o.pad === undefined ? 0.06 : o.pad, vb;
    if (o.fit === 'spin' && scene.box) {
      var W = scene.box[0], H = scene.box[1], D = scene.box[2], rh = Math.hypot(W, D) / 2, vh = H * cp + 2 * rh * sp, cY = -(H / 2 * cp);
      var side = Math.max(2 * rh, vh) * (1 + 2 * pad); vb = [-side / 2, cY - side / 2, side, side];
    } else {
      var bw = bb[2] - bb[0], bh = bb[3] - bb[1], pd = Math.max(bw, bh) * pad; vb = [bb[0] - pd, bb[1] - pd, bw + 2 * pd, bh + 2 * pd];
    }
    if (o.vb) vb = o.vb;
    // labels: a dot on the part, a line out to the side, and the name
    if (o.labels && scene.labels) {
      var ts = Math.max(vb[2], vb[3]) * 0.036, cxm = (bb[0] + bb[2]) / 2, L = [[], []], longest = 0;
      scene.labels.forEach(function (lb) {
        if (lb.n && camv(lb.n)[2] < 0.15) return;
        var s = cam(lb.p); L[s[0] < cxm ? 0 : 1].push({ x: s[0], y: s[1], t: lb.t }); longest = Math.max(longest, lb.t.length);
      });
      var gap = ts * 1.2, margin = longest * ts * 0.56 + gap * 2, top = vb[1] + ts, bot = vb[1] + vb[3] - ts * 0.5, lab = '';
      L.forEach(function (list, sidx) {
        list.sort(function (a, b) { return a.y - b.y; });
        var step = ts * 1.5, y = -1e9;
        list.forEach(function (q) { q.ty = Math.max(q.y, y + step, top); y = q.ty; });
        var over = list.length ? list[list.length - 1].ty - bot : 0;
        if (over > 0) for (var i2 = list.length - 1; i2 >= 0; i2--) { list[i2].ty = Math.min(list[i2].ty, (i2 === list.length - 1 ? bot : list[i2 + 1].ty - step)); }
        var tx = sidx ? Math.max(bb[2], vb[0] + vb[2]) + gap : Math.min(bb[0], vb[0]) - gap;
        list.forEach(function (q) {
          lab += '<polyline points="' + q.x.toFixed(1) + ',' + q.y.toFixed(1) + ' ' + (tx + (sidx ? -gap * 0.6 : gap * 0.6)).toFixed(1) + ',' + q.ty.toFixed(1) + ' ' + (tx + (sidx ? -gap * 0.2 : gap * 0.2)).toFixed(1) + ',' + q.ty.toFixed(1) + '" fill="none" stroke="#2440F0" stroke-width="1.3"/><circle cx="' + q.x.toFixed(1) + '" cy="' + q.y.toFixed(1) + '" r="' + (ts * 0.22).toFixed(1) + '" fill="#2440F0" stroke="#FFFFFF" stroke-width="1"/>' +
            '<text x="' + tx.toFixed(1) + '" y="' + (q.ty + ts * 0.34).toFixed(1) + '" font-size="' + ts.toFixed(1) + '" font-family="Inter Tight, Arial, sans-serif" font-weight="600" fill="#111111" stroke="none" text-anchor="' + (sidx ? 'start' : 'end') + '">' + q.t + '</text>';
        });
      });
      if (lab) { svg += lab; vb = [vb[0] - margin, vb[1], vb[2] + 2 * margin, vb[3]]; }
    }
    return '<svg class="p3' + (o.cls ? ' ' + o.cls : '') + '" viewBox="' + vb.map(function (n) { return n.toFixed(1); }).join(' ') + '"' + (o.style ? ' style="' + o.style + '"' : o.px ? ' style="width:' + o.px + 'px"' : '') + (o.par ? ' preserveAspectRatio="' + o.par + '"' : '') + ' stroke="#111111" stroke-width="' + (o.stroke || 1.4) + '" stroke-linejoin="round" stroke-linecap="round" ' + (o.label ? 'role="img" aria-label="' + o.label + '"' : 'aria-hidden="true"') + '>' + svg + '</svg>';
  }

  var VIEWS = { hero: [-28, 14], front: [0, 0], side: [90, 0], back: [180, 0], top: [0, 90], inside: [-22, 12] };
  var P3 = { render: render, VIEWS: VIEWS, view: function (scene, name, o) { var v = VIEWS[name] || VIEWS.hero; o = o || {}; o.yaw = v[0]; o.pitch = v[1]; return render(scene, o); } };
  if (typeof module !== 'undefined' && module.exports) module.exports = P3; else G.P3 = P3;
})(typeof window !== 'undefined' ? window : globalThis);
