/* Plentech product models, part 1: helpers, laundry and kitchen. Part 2 is models2.js.
   Sizes are millimetres. x is left to right, y is up from the floor, z comes towards you.
   Colours: w white, k ink, s steel, g dark glass, p light grey, d grey, b blue, l light blue, t clear glass, c circuit board. */
(function (G) {
  function ext(b, o) { if (o) for (var i in o) b[i] = o[i]; return b; }
  function B(x, y, z, w, h, d, c, o) { return ext({ t: 'b', p: [x, y, z], s: [w, h, d], c: c || 'w', f: {}, k: {} }, o); }
  function C(ax, x, y, z, r, h, c, o) { return ext({ t: 'c', ax: ax, p: [x, y, z], r: r, h: h, c: c || 'w', f: {}, k: {} }, o); }
  function E(pts, ax, z, d, c, o) { return ext({ t: 'e', pts: pts, ax: ax, z: z, d: d, c: c || 'w', f: {}, k: {} }, o); }
  function rr(a0, b0, w, h, r) { // rounded rectangle outline
    var out = [], cs = [[a0 + w - r, b0 + h - r, 0], [a0 + r, b0 + h - r, 90], [a0 + r, b0 + r, 180], [a0 + w - r, b0 + r, 270]], i, j;
    for (i = 0; i < 4; i++) for (j = 0; j <= 6; j++) { var t = (cs[i][2] + j * 15) * Math.PI / 180; out.push([cs[i][0] + r * Math.cos(t), cs[i][1] + r * Math.sin(t)]); }
    return out;
  }
  // A box with rounded edges. ax is the direction the rounded outline is pushed along (the two faces across it stay flat).
  function RB(x, y, z, w, h, d, r, ax, c, o) {
    var e = ax === 'y' ? E(rr(x, z, w, d, r), 'y', y, h, c) : ax === 'z' ? E(rr(x, y, w, h, r), 'z', z, d, c) : E(rr(z, y, d, h, r), 'x', x, w, c);
    e.smooth = 1; e.p = [x, y, z]; e.s = [w, h, d]; return ext(e, o);
  }
  function kid(par, face, ch) { (par.k[face] = par.k[face] || []).push(ch); return ch; }
  function body(W, H, D, c, y) { return B(-W / 2, y || 0, -D / 2, W, H, D, c); }
  function on(par, face, u, v, w, h, dep, c, o) {
    var x = par.p[0], y = par.p[1], z = par.p[2], W = par.s[0], H = par.s[1], D = par.s[2], b;
    if (face === 'front') b = B(x + u, y + H - v - h, z + D, w, h, dep, c, o);
    else if (face === 'back') b = B(x + W - u - w, y + H - v - h, z - dep, w, h, dep, c, o);
    else if (face === 'right') b = B(x + W, y + H - v - h, z + D - u - w, dep, h, w, c, o);
    else if (face === 'left') b = B(x - dep, y + H - v - h, z + u, dep, h, w, c, o);
    else if (face === 'top') b = B(x + u, y + H, z + v, w, dep, h, c, o);
    else b = B(x + u, y - dep, z + D - v - h, w, dep, h, c, o);
    return kid(par, face, b);
  }
  function knob(par, face, u, v, r, dep, c, o) {
    var x = par.p[0], y = par.p[1], z = par.p[2], W = par.s[0], H = par.s[1], D = par.s[2], k;
    if (face === 'front') k = C('z', x + u, y + H - v, z + D, r, dep, c, o);
    else if (face === 'back') k = C('z', x + W - u, y + H - v, z - dep, r, dep, c, o);
    else if (face === 'right') k = C('x', x + W, y + H - v, z + D - u, r, dep, c, o);
    else if (face === 'left') k = C('x', x - dep, y + H - v, z + u, r, dep, c, o);
    else if (face === 'top') k = C('y', x + u, y + H, z + v, r, dep, c, o);
    else k = C('y', x + u, y - dep, z + D - v, r, dep, c, o);
    return kid(par, face, k);
  }
  // a point on a face of a box, for labels
  function fp(par, face, u, v) {
    var x = par.p[0], y = par.p[1], z = par.p[2], W = par.s[0], H = par.s[1], D = par.s[2];
    return face === 'front' ? [x + u, y + H - v, z + D] : face === 'back' ? [x + W - u, y + H - v, z] : face === 'right' ? [x + W, y + H - v, z + D - u] : face === 'left' ? [x, y + H - v, z + u] : face === 'top' ? [x + u, y + H, z + v] : [x + u, y, z + D - v];
  }
  var NV = { front: [0, 0, 1], back: [0, 0, -1], right: [1, 0, 0], left: [-1, 0, 0], top: [0, 1, 0], bottom: [0, -1, 0] };
  function L_(sc, t, par, face, u, v) { sc.labels.push({ t: t, p: fp(par, face, u, v), n: NV[face] }); }
  function LP(sc, t, p, n) { sc.labels.push({ t: t, p: p, n: n ? NV[n] : null }); }
  // ---- flat details drawn on a face
  var INK = '#111111', BLUE = '#2440F0', LB = '#6E8BFF', GLASS = '#262C34', STEEL = '#C4C8CD', GREY = '#8A8A86', WH = '#FFFFFF', TANK = '#9DB2FF';
  function R(x, y, w, h, fill, stroke, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function O(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '"' : '') + '/>'; }
  function L(x1, y1, x2, y2, stroke) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + (stroke ? ' stroke="' + stroke + '"' : '') + '/>'; }
  function PG(pts, fill, stroke) { return '<polygon points="' + pts.join(' ') + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '"' : '') + '/>'; }
  function T(x, y, size, str, anchor, fill, wt) { return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" font-family="Inter Tight, Arial, sans-serif" font-weight="' + (wt || 700) + '" fill="' + (fill || INK) + '" stroke="none" text-anchor="' + (anchor || 'start') + '">' + str + '</text>'; }
  function screw(x, y, r) { r = r || 5; return O(x, y, r, STEEL) + L(x - r * .6, y, x + r * .6, y) + L(x, y - r * .6, x, y + r * .6); }
  function mark(x, y, r) { return O(x, y, r, WH, INK) + O(x, y, r * .62, BLUE, 'none') + L(x - r * .32, y - r * .12, x + r * .32, y + r * .12, WH) + L(x + r * .12, y - r * .32, x - r * .12, y + r * .32, WH); }
  function word(x, y, size, fill, anchor) { return T(x, y, size, 'Plentech', anchor, fill || INK, 900); }
  function lines(x, y, w, h, n, stroke, vert) { var s = '', i; for (i = 0; i < n; i++) { var t = (i + .5) / n; s += vert ? L(x + w * t, y, x + w * t, y + h, stroke) : L(x, y + h * t, x + w, y + h * t, stroke); } return s; }
  // Small symbols for programs. Drawn in a box of size s centred on x, y.
  var ICONS = {
    everyday: function (s) { return '<path d="M-.3 -.42 L-.5 -.25 L-.38 -.08 L-.28 -.16 L-.28 .42 L.28 .42 L.28 -.16 L.38 -.08 L.5 -.25 L.3 -.42 Q0 -.25 -.3 -.42Z"/>'; },
    delicates: function () { return '<path d="M0 .45 C-.6 .1 -.45 -.45 0 -.2 C.45 -.45 .6 .1 0 .45Z"/>'; },
    wool: function () { return '<circle r=".42"/><path d="M-.38 -.15 Q0 .1 .38 -.15 M-.42 .08 Q0 .34 .42 .08 M-.15 -.4 Q.2 0 -.1 .4"/>'; },
    bedding: function () { return '<path d="M-.48 .32 V-.3 M-.48 .1 H.48 V.32 M-.48 -.06 H.2 Q.48 -.06 .48 .1"/><rect x="-.4" y="-.24" width=".3" height=".16" rx=".05"/>'; },
    quick: function () { return '<circle r=".42"/><path d="M0 -.25 V0 L.18 .12"/>'; },
    rinse: function () { return '<path d="M0 -.46 C.4 0 .34 .44 0 .44 C-.34 .44 -.4 0 0 -.46Z"/>'; },
    drum: function () { return '<circle r=".42"/><path d="M0 -.2 L.06 -.06 L.2 0 L.06 .06 L0 .2 L-.06 .06 L-.2 0 L-.06 -.06Z"/>'; },
    hot: function () { return '<path d="M-.25 .4 Q-.45 .1 -.25 -.1 Q-.05 -.3 -.25 -.45 M0 .4 Q-.2 .1 0 -.1 Q.2 -.3 0 -.45 M.25 .4 Q.05 .1 .25 -.1 Q.45 -.3 .25 -.45"/>'; },
    warm: function () { return '<path d="M-.14 .4 Q-.34 .1 -.14 -.1 Q.06 -.3 -.14 -.45 M.14 .4 Q-.06 .1 .14 -.1 Q.34 -.3 .14 -.45"/>'; },
    cool: function () { return '<path d="M0 -.45 V.45 M-.39 -.22 L.39 .22 M-.39 .22 L.39 -.22"/>'; },
    timer: function () { return '<circle cy=".06" r=".36"/><path d="M0 .06 V-.14 M-.1 -.44 H.1"/>'; },
    heavy: function () { return '<path d="M-.36 -.14 H.36 V.3 Q.36 .4 .26 .4 H-.26 Q-.36 .4 -.36 .3Z M-.36 -.02 H-.5 M.36 -.02 H.5 M-.12 -.3 H.12"/>'; },
    glass: function () { return '<path d="M-.28 -.44 H.28 Q.28 .02 0 .04 Q-.28 .02 -.28 -.44Z M0 .04 V.4 M-.2 .42 H.2"/>'; },
    plate: function () { return '<circle r=".44"/><circle r=".24"/>'; },
    delay: function () { return '<circle r=".42"/><path d="M0 -.24 V0 H.2 M-.5 -.4 L-.36 -.5 M.5 -.4 L.36 -.5"/>'; },
    start: function () { return '<path d="M-.2 -.32 L.34 0 L-.2 .32Z"/>'; },
    fan: function () { return '<circle r=".1"/><path d="M0 -.1 C-.3 -.5 .3 -.5 .08 -.08 M.09 .05 C.58 0 .28 .52 0 .1 M-.09 .05 C-.28 .52 -.58 0 -.08 -.06"/>'; },
    grill: function () { return '<path d="M-.44 -.3 L-.3 -.1 L-.16 -.3 L-.02 -.1 L.12 -.3 L.26 -.1 L.4 -.3"/><rect x="-.44" y="-.44" width=".88" height=".88" rx=".06"/>'; },
    bake: function () { return '<rect x="-.44" y="-.44" width=".88" height=".88" rx=".06"/><path d="M-.3 -.28 H.3 M-.3 .28 H.3"/>'; }
  };
  function ico(name, x, y, s, colour) { var f = ICONS[name]; return f ? '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="none" stroke="' + (colour || INK) + '" stroke-width="' + (1.4 / s * (s > 30 ? 2 : 1)).toFixed(3) + '" vector-effect="none" class="ic">' + f() + '</g>' : ''; }
  var POINTER = function (r) { return O(0, 0, r * .8, 'none', GREY) + '<line x1="0" y1="' + (-r * .25) + '" x2="0" y2="' + (-r * .88) + '" stroke="' + BLUE + '" stroke-width="3"/>'; };
  function dialKnob(par, face, u, v, r, dep, c) { var k = knob(par, face, u, v, r, dep, c || 's'); k.f.end = POINTER(r); k.f.start = POINTER(r); return k; }
  // Program names in two columns either side of a dial, each with its symbol.
  function progs(cx, cy, r, left, right, size, fill) {
    var s = '', gap = size * 1.75;
    function col(list, dir) {
      list.forEach(function (it, i) {
        var y = cy + (i - (list.length - 1) / 2) * gap, x = cx + dir * (r + 22);
        s += L(cx + dir * (r + 4), cy + (y - cy) * .45, x - dir * 6, y, GREY) + ico(it[1], x + dir * size * .5, y, size * 1.1, fill) + T(x + dir * size * 1.35, y + size * .36, size, it[0], dir < 0 ? 'end' : 'start', fill, 600);
      });
    }
    col(left, -1); col(right, 1); return s;
  }
  function btn(x, y, w, h, label, fill) { return R(x, y, w, h, fill || '#3A3D42', '#6B6F76', 4) + T(x + w / 2, y + h / 2 + 3, 7.5, label, 'middle', WH, 600); }
  function led(x, y, w, h, big, small) { return R(x, y, w, h, '#0E1014', '#55595F', 4) + T(x + w - 8, y + h * .62, h * .5, big, 'end', LB, 600) + (small ? T(x + 8, y + h * .9, h * .2, small, 'start', '#9FB2FF', 500) : ''); }
  function startBtn(x, y, r) { return O(x, y, r, BLUE, WH) + ico('start', x + 1, y, r * 1.1, WH); }
  // The back of an appliance: a service panel on screws, the smart module cover, power lead and rating plate.
  function rear(W, H, o) {
    o = o || {}; var s = '', m = Math.min(40, W * .07);
    s += R(m, m, W - 2 * m, H - 2 * m, 'none', GREY, 6) + screw(m + 14, m + 14) + screw(W - m - 14, m + 14) + screw(m + 14, H - m - 14) + screw(W - m - 14, H - m - 14);
    if (o.m && W >= 260) { var x = m + 40, y = m + 34; s += R(x, y, 130, 44, STEEL, INK, 3) + screw(x + 12, y + 22, 5) + screw(x + 118, y + 22, 5) + R(x + 30, y + 14, 70, 16, '#E6E6E2', GREY, 2); }
    if (o.hoses) { var hx = W - m - 150, hy = m + 56; s += O(hx, hy, 17, STEEL, INK) + O(hx, hy, 8, '#D66', 'none') + O(hx + 50, hy, 17, STEEL, INK) + O(hx + 50, hy, 8, BLUE, 'none') + O(hx + 100, hy, 15, GLASS, INK); }
    if (o.vents) s += lines(W * .2, H - m - (o.vents === 2 ? 240 : 150), W * .6, o.vents === 2 ? 200 : 110, o.vents === 2 ? 12 : 7, GREY);
    if (o.coil) s += R(W * .14, H * .16, W * .72, H * .5, 'none', GREY, 4) + lines(W * .14, H * .16, W * .72, H * .5, 14, GREY);
    s += R(W - m - 110, H - m - 78, 80, 50, '#E6E6E2', GREY, 3) + lines(W - m - 102, H - m - 70, 64, 34, 4, GREY);
    s += O(m + 60, H - m - 50, 11, GLASS, INK);
    return s;
  }
  function rearLabels(sc, b, W, H, o) {
    var m = Math.min(40, W * .07);
    if (o.m && W >= 260) L_(sc, 'Smart module tray', b, 'back', m + 105, m + 56);
    if (o.hoses) { L_(sc, 'Hot water in', b, 'back', W - m - 150, m + 56); L_(sc, 'Cold water in', b, 'back', W - m - 100, m + 56); L_(sc, 'Drain hose', b, 'back', W - m - 50, m + 56); }
    L_(sc, 'Power lead', b, 'back', m + 60, H - m - 50); L_(sc, 'Rating plate', b, 'back', W - m - 70, H - m - 53); L_(sc, 'Service panel screws', b, 'back', W - m - 14, m + 14);
  }
  function feet(b, W, D, r) { r = r || 20; [[45, 45], [W - 45, 45], [45, D - 45], [W - 45, D - 45]].forEach(function (q) { knob(b, 'bottom', q[0], q[1], r, 14, 'k'); }); }
  function scene(items, W, H, D, extra) { return ext({ items: items, box: [W, H, D], labels: [] }, extra); }
  // The inside of a cabinet, seen from the front: a back wall, four sloping walls and whatever is in it.
  function cavity(x, y, w, h, k, fill) {
    var bx = x + k, by = y + k * .8, bw = w - 2 * k, bh = h - 1.6 * k;
    return R(x, y, w, h, fill || '#D9DBDD', INK) + R(bx, by, bw, bh, '#ECEDEE', GREY) + L(x, y, bx, by, GREY) + L(x + w, y, bx + bw, by, GREY) + L(x, y + h, bx, by + bh, GREY) + L(x + w, y + h, bx + bw, by + bh, GREY);
  }
  function shelf(x, y, w, k, glass) { return PG([[x + 4, y], [x + w - 4, y], [x + w - k, y - k * .5], [x + k, y - k * .5]], glass ? '#CFE0F0' : 'none', glass ? '#7E96AE' : GREY) + (glass ? '' : lines(x + k, y - k * .5, w - 2 * k, k * .5, 3, GREY)); }

  // A hose or cord: round sections joined end to end through a list of points.
  function tube(pts, r, c) {
    var out = [], i;
    for (i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], len = Math.hypot(dx, dy, dz), hz = Math.hypot(dx, dz);
      out.push(C('y', a[0], a[1], a[2], r, len + r * .4, c, { rot: [['y', -Math.atan2(dz, dx) * 180 / Math.PI, a], ['z', -Math.atan2(hz, dy) * 180 / Math.PI, a]] }));
    }
    return out;
  }
  var M = {};
  // ------------------------------------------------------------ laundry
  var WASH_L = [['Everyday', 'everyday'], ['Delicates', 'delicates'], ['Wool', 'wool'], ['Bedding', 'bedding']], WASH_R = [['Quick', 'quick'], ['Rinse + spin', 'rinse'], ['Drum clean', 'drum']];
  function washPanel(W, FH, x, extra, drawer) {
    var dw = 150, dx = drawer ? 280 : 196, sx = W - 190, sw = 130, s = R(0, 0, W, FH, INK);
    if (drawer) {
      s += R(12, 12, dw + 12, FH - 24, '#2B2D31', '#6B6F76', 8) + word(26, 46, 20, WH) + R(26, FH - 46, dw - 16, 20, '#17181A', '#55595F', 10);
      s += extra ? T(26, 64, 8, 'AUTO DOSE', 'start', LB, 600) + R(100, 54, 22, 12, TANK, '#55595F', 3) + R(126, 54, 22, 12, '#C7B6FF', '#55595F', 3) : T(26, 64, 8, 'DETERGENT · SOFTENER', 'start', GREY, 600);
    } else s += word(18, FH / 2 + 7, 20, WH);
    s += progs(dx, FH / 2, 30, WASH_L, WASH_R, 9, WH);
    s += led(sx, 16, sw, 54, '1:45', '40°  ·  1200  ·  AUTO');
    var bs = ['TEMP', 'SPIN', 'WATER'].concat(extra ? ['DOSE'] : []).concat(['DELAY']), bw = (sw - (bs.length - 1) * 4) / bs.length;
    bs.forEach(function (t, i) { s += R(sx + i * (bw + 4), 80, bw, 26, '#3A3D42', '#6B6F76', 4) + T(sx + i * (bw + 4) + bw / 2, 96, bs.length > 4 ? 5.6 : 6.6, t, 'middle', WH, 600); });
    s += startBtn(W - 30, FH / 2, 21);
    return { s: s, dx: dx, sx: sx };
  }
  function washLabels(sc, b, face, pn, W, FH, extra, drawer) {
    if (drawer) L_(sc, extra ? 'Dosing drawer: liquid and softener' : 'Detergent drawer', b, face, 90, FH / 2);
    L_(sc, 'Program dial', b, face, pn.dx, FH / 2); L_(sc, 'Screen', b, face, pn.sx + 65, 40); L_(sc, 'Push buttons', b, face, pn.sx + 65, 93); L_(sc, 'Start and pause', b, face, W - 30, FH / 2);
  }
  M.washer = function (p) {
    var W = p.w || 600, H = p.h || 850, D = p.d || 600, b = body(W, H, D), FH = 136, KH = 96, cx = W / 2, cy = FH + (H - FH - KH) / 2, x = p.extra, pn = washPanel(W, FH, 0, x, 1), sc = scene([b], W, H, D);
    var rad = Math.min(W * .42, (H - FH - KH) * .47);
    b.f.front = pn.s + L(0, FH, W, FH, GREY) + L(0, H - KH, W, H - KH) + R(0, H - KH, W, KH, '#EDEDEA', 'none') + L(0, H - KH, W, H - KH) + R(W - 150, H - 74, 110, 52, '#FFFFFF', GREY, 6) + O(W - 95, H - 48, 14, 'none', GREY);
    dialKnob(b, 'front', pn.dx, FH / 2, 28, 20);
    if (p.open) {
      b.f.front += O(cx, cy, rad, '#2A2E34', INK) + O(cx, cy, rad * .86, '#B9BDC2', GREY) + O(cx, cy, rad * .6, '#D7DADD', GREY);
      for (var i = 0; i < 36; i++) { var a = i / 36 * 6.283, r2 = rad * (i % 2 ? .7 : .78); b.f.front += O(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2, 3, '#7A7F86', 'none'); }
      [0, 120, 240].forEach(function (g) { b.f.front += '<rect x="' + (cx - 9) + '" y="' + (cy - rad * .58) + '" width="18" height="' + (rad * .3) + '" rx="8" fill="#C9CDD2" stroke="' + GREY + '" transform="rotate(' + g + ' ' + cx + ' ' + cy + ')"/>'; });
      if (x) b.f.front += O(cx, cy - rad * .7, 9, '#FFF7C2', '#C9A800');
      LP(sc, 'Steel drum', fp(b, 'front', cx, cy), 'front'); LP(sc, 'Lifters', fp(b, 'front', cx, cy - rad * .45), 'front'); LP(sc, 'Door seal', fp(b, 'front', cx - rad * .93, cy), 'front'); if (x) LP(sc, 'Drum light', fp(b, 'front', cx, cy - rad * .7), 'front');
    } else {
      var door = knob(b, 'front', cx, cy, rad, 28, 'k', { prof: [[0, rad], [20, rad], [28, rad * .93]] }), r = rad * .93;
      door.f.end = O(0, 0, r * .8, STEEL, INK) + O(0, 0, r * .72, GLASS, GREY) + O(0, 0, r * .5, x ? '#3A4A8A' : '#30363F', GREY) + '<path d="M ' + (-r * .5) + ' ' + (-r * .2) + ' A ' + (r * .55) + ' ' + (r * .55) + ' 0 0 1 ' + (-r * .1) + ' ' + (-r * .52) + '" fill="none" stroke="#FFFFFF"/>' + R(r * .82, -34, 12, 68, STEEL, INK, 5);
      LP(sc, 'Door', fp(b, 'front', cx, cy), 'front'); LP(sc, 'Door handle', fp(b, 'front', cx + r * .88, cy), 'front');
    }
    washLabels(sc, b, 'front', pn, W, FH, x, 1); L_(sc, 'Pump filter', b, 'front', W - 95, H - 48);
    b.f.back = rear(W, H, { m: 1, hoses: 1 }); rearLabels(sc, b, W, H, { m: 1, hoses: 1 });
    b.f.top = screw(30, 24) + screw(W - 30, 24); b.f.right = L(0, H - KH, D, H - KH, GREY) + L(0, FH, D, FH, GREY); b.f.left = L(0, H - KH, D, H - KH, GREY) + L(0, FH, D, FH, GREY);
    feet(b, W, D); L_(sc, 'Levelling feet', b, 'front', 45, H);
    sc.ctl = [-W / 2 - 10, -H - 10, W + 20, FH + 20]; sc.inside = 1; return sc;
  };
  M.dryer = function (p) {
    var vent = /vented/.test(p.name || ''), W = p.w || 600, H = p.h || 850, D = p.d || 600, b = body(W, H, D), FH = 136, cx = W / 2, cy = FH + (H - FH - 50) / 2, sc = scene([b], W, H, D), sx = W - 190, dx = 280;
    var s = R(0, 0, W, FH, INK);
    if (vent) { dx = 250; s += word(18, FH / 2 + 7, 20, WH) + progs(dx, FH / 2, 30, [['Cool', 'cool'], ['Warm', 'warm'], ['Hot', 'hot']], [['30 min', 'timer'], ['60 min', 'timer'], ['90 min', 'timer']], 9.5, WH) + startBtn(W - 50, FH / 2, 24); }
    else {
      s += R(12, 12, 162, FH - 24, '#2B2D31', '#6B6F76', 8) + word(26, 46, 20, WH) + T(26, 64, 8, 'WATER TANK', 'start', GREY, 600) + R(26, FH - 46, 134, 20, '#17181A', '#55595F', 10);
      s += progs(dx, FH / 2, 30, [['Hot', 'hot'], ['Warm', 'warm'], ['Cool', 'cool']], [['30 min', 'timer'], ['60 min', 'timer']], 9.5, WH) + led(sx, 16, 130, 54, '0:50', 'WARM  ·  STOPS WHEN DRY');
      s += btn(sx, 80, 63, 26, 'DELAY') + btn(sx + 67, 80, 63, 26, p.extra ? 'LIGHT' : 'BEEP') + startBtn(W - 30, FH / 2, 21);
      s += L(0, H - 50, W, H - 50) + R(40, H - 40, 200, 28, 'none', GREY, 3);
    }
    b.f.front = s; dialKnob(b, 'front', dx, FH / 2, 28, 20);
    var rad = Math.min(W, H - FH - 50) * .38;
    if (p.open) {
      b.f.front += O(cx, cy, rad, '#2A2E34', INK) + O(cx, cy, rad * .88, '#C3C7CC', GREY) + O(cx, cy, rad * .6, '#DADDE0', GREY) + R(cx - rad * .5, cy + rad * .62, rad, 20, '#8F949B', GREY, 6);
      [0, 120, 240].forEach(function (g) { b.f.front += '<rect x="' + (cx - 8) + '" y="' + (cy - rad * .58) + '" width="16" height="' + (rad * .3) + '" rx="7" fill="#C9CDD2" stroke="' + GREY + '" transform="rotate(' + g + ' ' + cx + ' ' + cy + ')"/>'; });
      LP(sc, 'Steel drum', fp(b, 'front', cx, cy), 'front'); LP(sc, 'Lint filter', fp(b, 'front', cx, cy + rad * .7), 'front');
    } else {
      var door = knob(b, 'front', cx, cy, rad, 26, 'w', { prof: [[0, rad], [18, rad], [26, rad * .93]] }), r = rad * .93;
      door.f.end = O(0, 0, r * .68, p.extra ? '#3A4A8A' : GLASS, INK) + '<path d="M ' + (-r * .45) + ' ' + (-r * .15) + ' A ' + (r * .5) + ' ' + (r * .5) + ' 0 0 1 ' + (-r * .08) + ' ' + (-r * .47) + '" fill="none" stroke="#FFFFFF"/>' + R(-r * .94, -30, 12, 60, STEEL, INK, 5);
      LP(sc, 'Door (hinge swaps sides)', fp(b, 'front', cx, cy), 'front');
    }
    L_(sc, vent ? 'Heat and time dial' : 'Heat dial', b, 'front', dx, FH / 2); L_(sc, 'Start and pause', b, 'front', vent ? W - 50 : W - 30, FH / 2);
    if (!vent) { L_(sc, 'Water tank', b, 'front', 90, FH / 2); L_(sc, 'Screen', b, 'front', sx + 65, 40); L_(sc, 'Condenser filter', b, 'front', 140, H - 26); }
    b.f.back = rear(W, H, { m: 1, vents: vent ? 0 : 1 }) + (vent ? O(W / 2, H * .55, 52, GLASS, INK) : ''); rearLabels(sc, b, W, H, { m: 1 }); if (vent) L_(sc, 'Vent outlet', b, 'back', W / 2, H * .55);
    b.f.top = screw(30, 24) + screw(W - 30, 24); feet(b, W, D);
    sc.ctl = [-W / 2 - 10, -H - 10, W + 20, FH + 20]; sc.inside = 1; return sc;
  };
  M.toploader = function (p) {
    var W = p.w || 600, H = p.h || 980, D = p.d || 620, CH = 136, b = body(W, H - CH, D), h = H - CH, sc = scene([b], W, H, D);
    var con = on(b, 'top', 0, 0, W, 110, CH, 'k'), pn = washPanel(W, CH, 0, 0, 0);
    con.f.front = pn.s; dialKnob(con, 'front', pn.dx, CH / 2, 28, 18); washLabels(sc, con, 'front', pn, W, CH, 0, 0);
    if (p.open) { b.f.top = R(24, 126, W - 48, D - 150, '#2A2E34', INK, 8) + O(W / 2, 126 + (D - 150) / 2, Math.min(W, D) * .34, '#C3C7CC', GREY) + O(W / 2, 126 + (D - 150) / 2, Math.min(W, D) * .12, '#E6E8EA', GREY); L_(sc, 'Steel tub', b, 'top', W / 2, D * .6); L_(sc, 'Wash plate', b, 'top', W / 2, 126 + (D - 150) / 2); }
    else { b.f.top = R(24, 126, W - 48, D - 150, GLASS, INK, 8) + R(60, 162, W - 120, D - 222, 'none', GREY, 8) + O(W / 2, 162 + (D - 222) / 2, Math.min(W, D) * .26, '#30363F', GREY) + R(W / 2 - 60, D - 20, 120, 10, STEEL, INK, 4); L_(sc, 'Soft-close glass lid', b, 'top', W / 2, D * .6); }
    b.f.front = L(0, h - 60, W, h - 60, GREY) + mark(W - 44, 40, 14);
    b.f.back = rear(W, h, { m: 1, hoses: 1 }); rearLabels(sc, b, W, h, { m: 1, hoses: 1 }); feet(b, W, D);
    sc.ctl = [-W / 2 - 10, -H - 10, W + 20, CH + 20]; sc.inside = 1; return sc;
  };
  // ------------------------------------------------------------ cooking
  function ovenFront(b, sc, x, y, W, H, open, main) {
    var s = R(x, y, W, 100, INK), cx = x + W / 2;
    s += ico('fan', x + W * .12 - 46, y + 28, 15, WH) + ico('bake', x + W * .12 - 46, y + 62, 15, WH) + ico('grill', x + W * .12 + 46, y + 28, 15, WH) + ico('fan', x + W * .12 + 46, y + 62, 15, WH);
    s += led(cx - 62, y + 20, 124, 44, '0:45', '180°') + btn(cx - 62, y + 70, 38, 20, '−') + btn(cx - 19, y + 70, 38, 20, 'TIMER') + btn(cx + 24, y + 70, 38, 20, '+');
    s += T(x + W * .88 - 44, y + 52, 9, '50°', 'end', WH, 600) + T(x + W * .88 + 44, y + 52, 9, '250°', 'start', WH, 600);
    dialKnob(b, 'front', x + W * .12, y + 46, 22, 22); dialKnob(b, 'front', x + W * .88, y + 46, 22, 22);
    if (open) {
      s += cavity(x + 14, y + 110, W - 28, H - 124, 46, '#3A3D42');
      s += O(cx, y + 110 + (H - 124) * .46, 44, '#D0D3D6', GREY) + ico('fan', cx, y + 110 + (H - 124) * .46, 60, GREY);
      [0.4, 0.7].forEach(function (t) { s += shelf(x + 20, y + 110 + (H - 124) * t, W - 40, 40); });
      s += L(x + 70, y + 126, x + W - 70, y + 126, '#D66');
      if (main) { LP(sc, 'Fan and fan element', fp(b, 'front', cx, y + 110 + (H - 124) * .46), 'front'); LP(sc, 'Wire shelf on runners', fp(b, 'front', x + W * .7, y + 110 + (H - 124) * .7), 'front'); LP(sc, 'Grill element', fp(b, 'front', cx + 80, y + 126), 'front'); }
    } else {
      s += R(x, y + 100, W, H - 100, GLASS, INK) + R(x + W * .1, y + 158, W * .8, H - 100 - 96, '#30363F', GREY, 8) + lines(x + W * .1, y + 196, W * .8, H - 300, 3, '#4A525C');
      var bar = on(b, 'front', x + W * .08, y + 122, W * .84, 14, 44, 's'); on(b, 'front', x + W * .1, y + 124, 16, 10, 30, 's'); on(b, 'front', x + W * .9 - 16, y + 124, 16, 10, 30, 's');
      if (main) LP(sc, 'Door (lifts off)', fp(b, 'front', cx, y + H * .6), 'front');
    }
    if (main) { LP(sc, 'Function knob', fp(b, 'front', x + W * .12, y + 46), 'front'); LP(sc, 'Screen and timer buttons', fp(b, 'front', cx, y + 42), 'front'); LP(sc, 'Temperature knob', fp(b, 'front', x + W * .88, y + 46), 'front'); }
    return s;
  }
  M.oven = function (p) {
    var W = p.w || 595, H = p.h || 595, D = p.d || 570, b = body(W, H, D, 'p'), sc = scene([b], W, H, D);
    b.f.front = ovenFront(b, sc, 0, 0, W, H, p.open, 1);
    b.f.back = rear(W, H, { m: 1 }); rearLabels(sc, b, W, H, { m: 1 }); b.f.top = screw(40, 40) + screw(W - 40, 40) + screw(40, D - 40) + screw(W - 40, D - 40);
    sc.ctl = [-W / 2 - 10, -H - 10, W + 20, 124]; sc.inside = 1; return sc;
  };
  M.wideoven = M.oven;
  M.doubleoven = function (p) {
    var W = p.w || 595, H = p.h || 888, D = p.d || 570, b = body(W, H, D, 'p'), h1 = 340, sc = scene([b], W, H, D);
    b.f.front = ovenFront(b, sc, 0, 0, W, h1, p.open, 0) + ovenFront(b, sc, 0, h1, W, H - h1, p.open, 1);
    b.f.back = rear(W, H, { m: 1 }); rearLabels(sc, b, W, H, { m: 1 });
    sc.ctl = [-W / 2 - 10, -H + h1 - 10, W + 20, 124]; sc.inside = 1; return sc;
  };
  function zonesSvg(zs) {
    var s = '';
    zs.forEach(function (z) {
      if (z[3]) s += R(z[0] - z[2], z[1] - z[3], z[2] * 2, z[3] * 2, 'none', '#8A929C', 26) + R(z[0] - z[2] * .7, z[1] - z[3] * .6, z[2] * 1.4, z[3] * 1.2, 'none', '#59616B', 16);
      else s += O(z[0], z[1], z[2], 'none', '#8A929C') + O(z[0], z[1], z[2] * .55, 'none', '#59616B');
      s += L(z[0] - 8, z[1], z[0] + 8, z[1], '#8A929C') + L(z[0], z[1] - 8, z[0], z[1] + 8, '#8A929C');
    });
    return s;
  }
  var ZONES = {
    30: [[150, 130, 85], [150, 335, 95]], 60: [[160, 130, 85], [440, 130, 100], [160, 340, 100], [440, 340, 85]],
    90: [[150, 130, 85], [750, 130, 100], [150, 340, 100], [750, 340, 85], [450, 220, 125]],
    '90L': [[150, 130, 85], [750, 130, 100], [150, 340, 100], [750, 340, 85], [450, 225, 95, 170]]
  };
  function cooktop(W, key) {
    var D = 520, zs = ZONES[key], b = RB(-W / 2, 50, -D / 2, W, 8, D, 14, 'y', 'g'), box = B(-W / 2 + 25, 0, -D / 2 + 25, W - 50, 50, D - 50, 'p'), sc = scene([box, b], W, 80, D), i;
    b.c2 = 'g'; b.f.top = zonesSvg(zs) + word(24, D - 30, 16, '#C9CED6');
    for (i = 0; i < zs.length; i++) { var kx = W / 2 + (i - (zs.length - 1) / 2) * 62; dialKnob(b, 'top', kx, D - 44, 19, 20); }
    L_(sc, 'One knob for each zone', b, 'top', W / 2, D - 44); L_(sc, zs[zs.length - 1][3] ? 'Long zone' : 'Cooking zone', b, 'top', zs[zs.length - 1][0], zs[zs.length - 1][1]); L_(sc, 'Glass top', b, 'top', 40, 40); LP(sc, 'Under-bench box', [0, 25, D / 2 - 25], 'front'); LP(sc, 'Knobs pull off to clean', [0, 68, D / 2 - 44], 'front'); LP(sc, 'Power connection', [W / 4, 25, -D / 2 + 25], 'back'); LP(sc, 'Cooling fan outlet', [-W / 4, 25, -D / 2 + 25], 'back');
    sc.ctl = [-W / 2 - 10, -D / 2 - 10, W + 20, D + 20]; sc.ctlView = 'top'; return sc;
  }
  M.cooktop2 = function () { return cooktop(300, 30); };
  M.cooktop = function () { return cooktop(600, 60); };
  M.cooktop5 = function (p) { return cooktop(900, /long zone/.test(p.name || '') ? '90L' : 90); };
  M.freestanding = function (p) {
    var W = p.w || 600, H = 900, D = 600, b = body(W, H, D), key = W > 700 ? 90 : 60, zs = ZONES[key], sc = scene([b], W, H + 60, D), n = zs.length, i;
    var top = RB(-W / 2, H, -D / 2, W, 8, D, 8, 'y', 'g'); top.f.top = '<g transform="translate(0 30)">' + zonesSvg(zs) + '</g>'; kid(b, 'top', top);
    var sp = on(b, 'top', 0, 0, W, 30, 70, 'w'); sp.f.front = word(W / 2, 46, 18, INK, 'middle');
    var s = R(0, 0, W, 110, INK), cx = W / 2;
    for (i = 0; i < n; i++) { var kx = 44 + i * 52; dialKnob(b, 'front', kx, 40, 17, 20); }
    s += T(44 + (n - 1) * 26, 84, 8, 'COOKTOP', 'middle', GREY, 600) + led(W - 300, 18, 110, 42, '0:45', '180°') + btn(W - 300, 68, 34, 20, '−') + btn(W - 262, 68, 34, 20, 'TIMER') + btn(W - 224, 68, 34, 20, '+');
    dialKnob(b, 'front', W - 140, 44, 21, 22); dialKnob(b, 'front', W - 56, 44, 21, 22); s += T(W - 140, 92, 8, 'FUNCTION', 'middle', GREY, 600) + T(W - 56, 92, 8, 'TEMPERATURE', 'middle', GREY, 600);
    var oh = H - 110 - 150;
    if (p.open) { s += cavity(14, 120, W - 28, oh - 14, 46, '#3A3D42') + O(cx, 120 + oh * .45, 44, '#D0D3D6', GREY) + ico('fan', cx, 120 + oh * .45, 60, GREY) + shelf(20, 120 + oh * .4, W - 40, 40) + shelf(20, 120 + oh * .7, W - 40, 40); LP(sc, 'Fan and fan element', fp(b, 'front', cx, 120 + oh * .45), 'front'); }
    else { s += R(0, 110, W, oh, GLASS, INK) + R(W * .1, 168, W * .8, oh - 96, '#30363F', GREY, 8); on(b, 'front', W * .08, 132, W * .84, 14, 44, 's'); LP(sc, 'Oven door (lifts off)', fp(b, 'front', cx, 110 + oh * .6), 'front'); }
    s += L(0, H - 150, W, H - 150) + R(W * .3, H - 122, W * .4, 12, STEEL, INK, 5) + L(0, H - 40, W, H - 40, GREY);
    b.f.front = s; b.f.back = rear(W, H, { m: 1 }); rearLabels(sc, b, W, H, { m: 1 }); feet(b, W, D);
    L_(sc, 'Cooktop knobs', b, 'front', 44 + (n - 1) * 26, 40); L_(sc, 'Oven screen and timer', b, 'front', W - 245, 40); L_(sc, 'Oven knobs', b, 'front', W - 98, 44); L_(sc, 'Storage drawer', b, 'front', cx, H - 95); LP(sc, 'Induction zones', [0, H + 8, 0], 'top');
    sc.ctl = [-W / 2 - 10, -H - 10, W + 20, 134]; sc.inside = 1; return sc;
  };
  M.rangehood = function (p) {
    var W = (p.n || 60) * 10, c = B(-W / 2, 0, -250, W, 60, 500, 's'), ch = on(c, 'top', W / 2 - 150, 0, 300, 270, 520, 's'), sc = scene([c], W, 580, 500, { noShadow: 1 });
    c.f.front = R(W / 2 - 130, 14, 260, 32, INK, INK, 6) + [0, 1, 2, 3, 4].map(function (i) { return R(W / 2 - 118 + i * 50, 20, 36, 20, i === 4 ? LB : '#3A3D42', '#6B6F76', 4) + T(W / 2 - 100 + i * 50, 34, 9, i === 4 ? '☼' : String(i + 1), 'middle', WH, 700); }).join('') + word(24, 40, 18);
    c.f.bottom = R(30, 40, W / 2 - 45, 420, STEEL, INK, 6) + R(W / 2 + 15, 40, W / 2 - 45, 420, STEEL, INK, 6) + lines(30, 40, W / 2 - 45, 420, 9, GREY) + lines(W / 2 + 15, 40, W / 2 - 45, 420, 9, GREY);
    ch.f.front = L(0, 300, 300, 300, GREY); ch.f.top = O(150, 135, 75, GLASS, INK);
    L_(sc, 'Speed and light buttons', c, 'front', W / 2, 30); L_(sc, 'Chimney cover', ch, 'front', 150, 150); L_(sc, 'Duct outlet', ch, 'top', 150, 135);
    sc.ctl = [-W / 2 - 10, -70, W + 20, 80]; return sc;
  };
  M.microwave = function (p) {
    var W = p.w || 485, H = p.h || 290, D = p.d || 400, b = body(W, H, D), dw = W - 130, sc = scene([b], W, H, D);
    var s = R(dw, 0, 130, H, INK) + ico('hot', dw + 34, 34, 14, WH) + T(dw + 46, 38, 9, 'POWER', 'start', WH, 600) + ico('timer', dw + 34, H / 2 + 22, 14, WH) + T(dw + 46, H / 2 + 26, 9, 'MINUTES', 'start', WH, 600) + mark(dw + 65, H - 20, 10);
    if (p.open) { s += cavity(10, 12, dw - 20, H - 24, 34, '#3A3D42') + '<ellipse cx="' + (dw / 2) + '" cy="' + (H - 52) + '" rx="' + (dw * .3) + '" ry="16" fill="#CFE0F0" stroke="#7E96AE"/>' + R(dw - 70, 60, 26, 50, '#D9DBDD', GREY, 3); LP(sc, 'Glass turntable', fp(b, 'front', dw / 2, H - 52), 'front'); LP(sc, 'Wave guide cover', fp(b, 'front', dw - 57, 85), 'front'); }
    else { s += R(0, 0, dw, H, INK) + R(22, 26, dw - 76, H - 52, GLASS, GREY, 8) + lines(22, 26, dw - 76, H - 52, 6, '#3A424C'); on(b, 'front', dw - 38, 26, 16, H - 52, 36, 's'); LP(sc, 'Door handle', fp(b, 'front', dw - 30, H / 2), 'front'); }
    b.f.front = s; dialKnob(b, 'front', dw + 65, 76, 26, 20); dialKnob(b, 'front', dw + 65, H / 2 + 68, 26, 20);
    L_(sc, 'Power dial', b, 'front', dw + 65, 76); L_(sc, 'Time dial', b, 'front', dw + 65, H / 2 + 68);
    b.f.back = rear(W, H, { vents: 1 }); L_(sc, 'Power lead', b, 'back', 40 * Math.min(1, W * .07 / 40) + 60, H - 84); b.f.right = lines(60, 60, D - 120, 90, 6, GREY); feet(b, W, D, 12);
    sc.ctl = [W / 2 - 150, -H - 10, 160, H + 20]; sc.inside = 1; return sc;
  };
  var DISH = [['Everyday', 'plate'], ['Heavy', 'heavy'], ['Glassware', 'glass'], ['Quick', 'quick'], ['Rinse', 'rinse']];
  M.dishwasher = function (p) {
    var W = p.w || 598, H = p.h || 845, D = p.d || 600, b = body(W, H, D), sc = scene([b], W, H, D), s = '';
    if (p.open) {
      s += cavity(12, 44, W - 24, H - 150, 50, '#C9CDD2');
      [[.2, 'Cutlery tray', 26], [.5, 'Top rack', 60], [.86, 'Bottom rack', 80]].forEach(function (q) { var y = 44 + (H - 150) * q[0]; s += R(40, y - q[2], W - 80, q[2], 'none', GREY, 6) + lines(40, y - q[2], W - 80, q[2], Math.round(W / 26), GREY, true) + L(40, y - q[2] * .5, W - 40, y - q[2] * .5, GREY); LP(sc, q[1], fp(b, 'front', W * .7, y - q[2] * .5), 'front'); });
      s += L(W * .2, 44 + (H - 150) * .93, W * .8, 44 + (H - 150) * .93, '#7A7F86');
      s += R(0, 0, W, 44, INK); DISH.forEach(function (d, i) { s += R(14 + i * 62, 9, 56, 26, '#3A3D42', '#6B6F76', 4) + ico(d[1], 28 + i * 62, 22, 14, WH) + T(40 + i * 62, 25, 6.5, d[0], 'start', WH, 600); });
      s += btn(W - 130, 9, 50, 26, 'DELAY') + startBtn(W - 40, 22, 15);
      LP(sc, 'Program buttons, on the top edge of the door', fp(b, 'front', 160, 22), 'front'); LP(sc, 'Spray arm', fp(b, 'front', W * .3, 44 + (H - 150) * .93), 'front');
    } else {
      s += R(0, 0, W, 60, INK) + word(22, 39, 20, WH) + led(W - 150, 12, 126, 36, '1:30', 'EVERYDAY');
      on(b, 'front', W * .1, 84, W * .8, 14, 40, 's');
      L_(sc, 'Screen: time left', b, 'front', W - 87, 30); L_(sc, 'Door handle', b, 'front', W / 2, 91);
    }
    s += L(0, H - 100, W, H - 100) + lines(W * .2, H - 76, W * .6, 40, 4, GREY);
    b.f.front = s; b.f.back = rear(W, H, { m: 1, hoses: W > 500 }); rearLabels(sc, b, W, H, { m: 1, hoses: W > 500 }); feet(b, W, D);
    // close-up of the controls on the top edge of the door
    var strip = B(-W / 2, 0, 0, W, 70, 20, 'k'), t = '';
    DISH.forEach(function (d, i) { var bw = (W - 190) / 5; t += R(14 + i * bw, 12, bw - 8, 46, '#3A3D42', '#6B6F76', 6) + ico(d[1], 14 + i * bw + 22, 35, 20, WH) + T(14 + i * bw + 40, 39, 11, d[0], 'start', WH, 600); });
    strip.f.front = t + R(W - 168, 12, 78, 46, '#3A3D42', '#6B6F76', 6) + ico('delay', W - 148, 35, 20, WH) + T(W - 130, 39, 11, 'Delay', 'start', WH, 600) + startBtn(W - 46, 35, 24);
    sc.ctlScene = scene([strip], W, 70, 20); sc.inside = 1; return sc;
  };
  M.slimdishwasher = M.dishwasher;
  function fridgeBack(sc, b, W, H) { b.f.back = rear(W, H, { m: 1, coil: 1, vents: 1 }); rearLabels(sc, b, W, H, { m: 1 }); L_(sc, 'Condenser coil', b, 'back', W / 2, H * .4); L_(sc, 'Compressor cover', b, 'back', W / 2, H - 120); }
  function vbar(b, u, v, h) { var k = on(b, 'front', u, v, 14, h, 40, 's'); return k; }
  function fridgeIn(x, y, w, h, n, drawers, freezer) {
    var s = cavity(x, y, w, h, Math.min(46, w * .09), '#C9CDD2'), i;
    for (i = 1; i <= n; i++) s += shelf(x + 6, y + (h - (drawers ? 150 : 0)) * i / (n + (drawers ? .4 : 1)), w - 12, 36, !freezer);
    if (drawers) { s += R(x + 18, y + h - 140, (w - 44) / (freezer ? 1 : 2), 120, '#E8F0F8', '#7E96AE', 8) + (freezer ? '' : R(x + 26 + (w - 44) / 2, y + h - 140, (w - 44) / 2, 120, '#E8F0F8', '#7E96AE', 8)); }
    return s + O(x + w - 60, y + 40, 16, STEEL, INK) + L(x + w - 60, y + 28, x + w - 60, y + 40, BLUE);
  }
  function fridge(p, kind) {
    var W = p.w || 600, H = p.h || 1680, D = p.d || 660, b = body(W, H, D), sc = scene([b], W, H, D), top = kind === 'top', fz = top ? H * .27 : H * .62, kick = 60, s = '';
    if (p.open) {
      s += top ? fridgeIn(10, 10, W - 20, fz - 16, 1, 0, 1) + fridgeIn(10, fz + 6, W - 20, H - kick - fz - 12, 3, 1) : fridgeIn(10, 10, W - 20, fz - 16, 3, 1) + fridgeIn(10, fz + 6, W - 20, H - kick - fz - 12, 0, 1, 1) + R(28, fz + 30, W - 56, 110, '#E8F0F8', '#7E96AE', 8);
      var fy = top ? fz + 60 : 60, zy = top ? 60 : fz + 80;
      LP(sc, 'Temperature dial', fp(b, 'front', W - 70, top ? fz + 46 : 50), 'front'); LP(sc, 'Glass shelves', fp(b, 'front', W * .35, top ? fz + (H - fz) * .3 : fz * .32), 'front'); LP(sc, 'Crisper drawers', fp(b, 'front', W * .3, top ? H - kick - 90 : fz - 90), 'front'); LP(sc, top ? 'Freezer shelf' : 'Freezer drawers', fp(b, 'front', W * .5, zy + 40), 'front');
    } else {
      s += L(0, fz, W, fz) + mark(W - 50, top ? fz + 60 : 70, 16);
      if (kind === 'french') { s += L(W / 2, 0, W / 2, fz); vbar(b, W / 2 - 44, fz - 440, 400); vbar(b, W / 2 + 30, fz - 440, 400); on(b, 'front', W * .2, fz + 60, W * .6, 14, 40, 's'); }
      else if (top) { vbar(b, 36, fz - 210, 170); vbar(b, 36, fz + 40, 380); } else { vbar(b, 36, fz - 420, 380); vbar(b, 36, fz + 40, 210); }
      LP(sc, top ? 'Freezer door' : 'Fridge door', fp(b, 'front', W / 2, top ? fz / 2 : fz / 2), 'front'); LP(sc, top ? 'Fridge door' : (kind === 'french' ? 'Freezer drawer' : 'Freezer door'), fp(b, 'front', W / 2, (fz + H) / 2), 'front'); LP(sc, 'Steel handle', fp(b, 'front', kind === 'french' ? W / 2 - 37 : 43, fz - 200), 'front');
    }
    b.f.front = s + L(0, H - kick, W, H - kick, GREY); fridgeBack(sc, b, W, H); feet(b, W, D); sc.inside = 1; return sc;
  }
  M.topfridge = function (p) { return fridge(p, 'top'); };
  M.fridge = function (p) { return fridge(p, 'bottom'); };
  M.frenchfridge = function (p) { return fridge(p, 'french'); };
  M.cube = function (p) {
    var W = p.w || 480, H = p.h || 840, D = p.d || 500, b = body(W, H, D), sc = scene([b], W, H, D);
    if (p.open) { b.f.front = fridgeIn(10, 10, W - 20, H - 70, H > 1000 ? 4 : 2, 0); LP(sc, 'Fridge or freezer switch, and dial', fp(b, 'front', W - 70, 50), 'front'); LP(sc, 'Shelves', fp(b, 'front', W * .4, H * .4), 'front'); }
    else { b.f.front = mark(W - 44, 50, 14); vbar(b, 32, 60, Math.min(300, H * .4)); LP(sc, 'Door (swaps sides)', fp(b, 'front', W / 2, H / 2), 'front'); }
    b.f.front += L(0, H - 50, W, H - 50, GREY); fridgeBack(sc, b, W, H); feet(b, W, D, 16); sc.inside = 1; return sc;
  };
  M.uprightfreezer = M.cube;
  M.barfridge = function (p) {
    var W = p.w || 480, H = p.h || 840, D = p.d || 500, b = body(W, H, D, 'k'), sc = scene([b], W, H, D);
    b.f.front = R(36, 36, W - 72, H - 126, '#1B2028', GREY, 6) + [1, 2, 3].map(function (i) { return shelf(40, 36 + (H - 126) * i / 3.4, W - 80, 30, 1); }).join('') + R(36, 36, W - 72, 14, LB, 'none') + word(36, H - 46, 20, WH);
    if (!p.open) { b.f.front += PG([[W * .5, 36], [W * .7, 36], [W * .36, H - 90], [W * .16, H - 90]], 'rgba(255,255,255,.07)', 'none'); on(b, 'front', 12, 80, 14, 300, 38, 's'); }
    L_(sc, 'Double-glazed glass door', b, 'front', W / 2, H * .5); L_(sc, 'Light, with its own switch', b, 'front', W / 2, 43);
    fridgeBack(sc, b, W, H); feet(b, W, D, 16); sc.inside = 1; return sc;
  };
  M.chestfreezer = function (p) {
    var W = p.w || 940, H = p.h || 850, D = p.d || 560, b = body(W, H - 70, D), sc = scene([b], W, H, D);
    if (p.open) { b.f.top = R(30, 30, W - 60, D - 60, '#E8EEF4', INK, 10) + R(50, 50, W * .36, D - 100, 'none', GREY, 8) + lines(50, 50, W * .36, D - 100, 8, GREY, true) + R(W * .56, 50, W * .36, D - 100, 'none', GREY, 8) + lines(W * .56, 50, W * .36, D - 100, 8, GREY, true); L_(sc, 'Lift-out wire baskets', b, 'top', W * .3, D / 2); }
    else { var lid = RB(-W / 2 - 6, H - 70, -D / 2 - 6, W + 12, 70, D + 12, 14, 'y', 'w'); kid(b, 'top', lid); on(lid, 'front', W / 2 - 110, 24, 232, 20, 30, 's'); L_(sc, 'Lid handle and lock', lid, 'front', W / 2, 34); }
    b.f.front = R(W - 200, H - 250, 150, 110, 'none', GREY, 4) + lines(W - 200, H - 250, 150, 110, 6, GREY) + O(W - 330, H - 226, 6, LB, INK) + O(60, H - 130, 12, GLASS, INK) + mark(60, 60, 16);
    dialKnob(b, 'front', W - 290, H - 190, 22, 16);
    L_(sc, 'Temperature dial', b, 'front', W - 290, H - 190); L_(sc, 'Power light', b, 'front', W - 330, H - 226); L_(sc, 'Defrost drain', b, 'front', 60, H - 130); L_(sc, 'Vent', b, 'front', W - 125, H - 195);
    b.f.back = rear(W, H - 70, { m: 1, vents: 1 }); rearLabels(sc, b, W, H - 70, { m: 1 }); feet(b, W, D);
    sc.ctl = [W / 2 - 420, -300, 400, 220]; sc.inside = 1; return sc;
  };

  var API = { M: M, build: function (kind, p) { return (M[kind] || M.cube)(p || {}); }, icon: function (name, px, colour) { return '<svg class="ic" viewBox="-0.6 -0.6 1.2 1.2" width="' + px + '" height="' + px + '" fill="none" stroke="' + (colour || '#111111') + '" stroke-width="0.07" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] ? ICONS[name]() : '') + '</svg>'; },
    h: { tube: tube, B: B, C: C, E: E, RB: RB, rr: rr, kid: kid, body: body, on: on, knob: knob, fp: fp, L_: L_, LP: LP, R: R, O: O, L: L, PG: PG, T: T, screw: screw, mark: mark, word: word, lines: lines, ico: ico, dialKnob: dialKnob, btn: btn, led: led, startBtn: startBtn, rear: rear, rearLabels: rearLabels, feet: feet, scene: scene, cavity: cavity, shelf: shelf, POINTER: POINTER } };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else G.Models = API;
})(typeof window !== 'undefined' ? window : globalThis);
