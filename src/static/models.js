/* Plentech product models. Each one is built from boxes, cylinders and wedges, in millimetres.
   x is left to right, y is up from the floor, z comes towards you. Colours: w white, k ink, s steel,
   g glass, p light grey, d grey, b blue, l light blue, c circuit board. */
(function (G) {
  function ext(b, o) { if (o) for (var i in o) b[i] = o[i]; return b; }
  function B(x, y, z, w, h, d, c, o) { return ext({ t: 'b', p: [x, y, z], s: [w, h, d], c: c || 'w', f: {}, k: {} }, o); }
  function C(ax, x, y, z, r, h, c, o) { return ext({ t: 'c', ax: ax, p: [x, y, z], r: r, h: h, c: c || 'w', f: {}, k: {} }, o); }
  function E(pts, z, d, c, o) { return ext({ t: 'e', pts: pts, z: z, d: d, c: c || 'w', f: {}, k: {} }, o); }
  function kid(par, face, ch) { (par.k[face] = par.k[face] || []).push(ch); return ch; }
  function body(W, H, D, c, y) { return B(-W / 2, y || 0, -D / 2, W, H, D, c); }
  // Put a box on a face of a box. u, v are measured from the face's top-left corner, seen from outside.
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
  // Put a round knob (or foot, or door) on a face. u, v is its centre.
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
  // ---- flat details drawn on a face
  var INK = '#111111', BLUE = '#2440F0', LB = '#6E8BFF', GLASS = '#262C34', STEEL = '#C4C8CD', GREY = '#8A8A86';
  function R(x, y, w, h, fill, stroke, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + '/>'; }
  function O(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '"' : '') + '/>'; }
  function L(x1, y1, x2, y2, stroke) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + (stroke ? ' stroke="' + stroke + '"' : '') + '/>'; }
  function T(x, y, size, str, anchor, fill, wt) { return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" font-family="Inter Tight, Arial, sans-serif" font-weight="' + (wt || 700) + '" fill="' + (fill || INK) + '" stroke="none" text-anchor="' + (anchor || 'start') + '">' + str + '</text>'; }
  function screw(x, y, r) { r = r || 5; return O(x, y, r, STEEL) + L(x - r * .6, y, x + r * .6, y) + L(x, y - r * .6, x, y + r * .6); }
  function mark(x, y, r) { return O(x, y, r, '#FFFFFF', INK) + O(x, y, r * .62, BLUE, 'none') + L(x - r * .32, y - r * .12, x + r * .32, y + r * .12, '#FFFFFF') + L(x + r * .12, y - r * .32, x - r * .12, y + r * .32, '#FFFFFF'); }
  function word(x, y, size, fill, anchor) { return T(x, y, size, 'Plentech', anchor, fill || INK, 900); }
  function lines(x, y, w, h, n, stroke, vert) { var s = '', i; for (i = 0; i < n; i++) { var t = (i + .5) / n; s += vert ? L(x + w * t, y, x + w * t, y + h, stroke) : L(x, y + h * t, x + w, y + h * t, stroke); } return s; }
  function dial(cx, cy, r, labels, size, fill) { // labels fanned round a dial, first one at the top
    var s = '', n = labels.length, i;
    for (i = 0; i < n; i++) {
      var a = (-90 + (i - (n - 1) / 2) * (n > 5 ? 44 : 52)) * Math.PI / 180, lx = cx + Math.cos(a) * (r + 10), ly = cy + Math.sin(a) * (r + 10);
      s += L(cx + Math.cos(a) * (r + 2), cy + Math.sin(a) * (r + 2), cx + Math.cos(a) * (r + 7), cy + Math.sin(a) * (r + 7), fill) + T(lx + (Math.cos(a) < -0.2 ? -3 : Math.cos(a) > 0.2 ? 3 : 0), ly + (Math.sin(a) > -0.5 ? size * .35 : -2), size, labels[i], Math.cos(a) < -0.2 ? 'end' : Math.cos(a) > 0.2 ? 'start' : 'middle', fill, 600);
    }
    return s;
  }
  var POINTER = function (r) { return O(0, 0, r * .78, 'none', GREY) + '<line x1="0" y1="' + (-r * .2) + '" x2="0" y2="' + (-r * .85) + '" stroke="' + BLUE + '" stroke-width="3"/>'; };
  function dialKnob(par, face, u, v, r, dep, c) { var k = knob(par, face, u, v, r, dep, c || 's'); k.f.end = POINTER(r); k.f.start = POINTER(r); return k; }
  // The back of an appliance: a service panel held on with screws, the smart module tray, power lead and rating plate.
  function rear(W, H, o) {
    o = o || {}; var s = '', m = Math.min(40, W * .07);
    s += R(m, m, W - 2 * m, H - 2 * m, 'none', GREY) + screw(m + 14, m + 14) + screw(W - m - 14, m + 14) + screw(m + 14, H - m - 14) + screw(W - m - 14, H - m - 14);
    if (o.m && W >= 260) { var x = m + 40, y = m + 34; s += R(x, y, 130, 44, STEEL, INK) + screw(x + 12, y + 22, 5) + screw(x + 118, y + 22, 5) + R(x + 30, y + 14, 70, 16, '#E6E6E2', GREY) + T(x, y + 62, 11, 'SMART MODULE', 'start', GREY, 600); }
    if (o.hoses) { var hx = W - m - 150, hy = m + 50; s += O(hx, hy, 16, STEEL, INK) + T(hx, hy + 5, 13, 'H', 'middle') + O(hx + 50, hy, 16, STEEL, INK) + T(hx + 50, hy + 5, 13, 'C', 'middle') + O(hx + 100, hy, 14, GLASS, INK) + T(hx - 20, hy + 36, 11, 'HOT · COLD · DRAIN', 'start', GREY, 600); }
    if (o.vents) s += lines(W * .2, H - m - (o.vents === 2 ? 240 : 150), W * .6, o.vents === 2 ? 200 : 110, o.vents === 2 ? 12 : 7, GREY);
    if (o.coil) s += R(W * .14, H * .16, W * .72, H * .5, 'none', GREY) + lines(W * .14, H * .16, W * .72, H * .5, 14, GREY);
    s += R(W - m - 110, H - m - 78, 80, 50, '#E6E6E2', GREY) + lines(W - m - 102, H - m - 70, 64, 34, 4, GREY);
    s += O(m + 60, H - m - 50, 11, GLASS, INK);
    return s;
  }
  function feet(b, W, D, r) { r = r || 20; [[45, 45], [W - 45, 45], [45, D - 45], [W - 45, D - 45]].forEach(function (q) { knob(b, 'bottom', q[0], q[1], r, 14, 'k'); }); }
  function scene(items, W, H, D, extra) { return ext({ items: items, box: [W, H, D] }, extra); }

  var M = {};
  var WASH = ['Everyday', 'Hot', 'Delicates', 'Quick', 'Rinse'];
  // ------------------------------------------------------------ laundry
  M.washer = function (p) {
    var W = p.w || 600, H = p.h || 850, D = p.d || 600, b = body(W, H, D), FH = 118, cx = W / 2, cy = FH + (H - FH - 70) / 2 + 4, x = p.extra;
    b.f.front = R(0, 0, W, FH, INK) + R(18, 22, 150, 74, 'none', GREY, 4) + word(34, 68, 24, '#FFFFFF') + (x ? T(34, 86, 9, 'AUTO DOSE', 'start', LB, 600) : '') +
      dial(cx, 66, 36, WASH, 13, '#FFFFFF') + R(W - 172, 34, 70, 44, GLASS, GREY, 3) + T(W - 137, 65, 24, '1:45', 'middle', LB, 600) +
      O(W - 72, 56, 15, STEEL, INK) + O(W - 32, 56, 15, BLUE, INK) + T(W - 72, 92, 10, 'DELAY', 'middle', '#FFFFFF', 600) + T(W - 32, 92, 10, 'START', 'middle', '#FFFFFF', 600) +
      L(0, H - 70, W, H - 70) + R(W - 130, H - 56, 96, 40, 'none', GREY, 3) + T(W - 82, H - 31, 10, 'FILTER', 'middle', GREY, 600);
    dialKnob(b, 'front', cx, 66, 34, 20);
    var door = knob(b, 'front', cx, cy, Math.min(W, H - FH - 70) * .4, 26, 'k'), r = door.r;
    door.f.end = O(0, 0, r * .74, GLASS, GREY) + O(0, 0, r * .5, x ? '#3A4A8A' : '#30363F', GREY) + '<path d="M ' + (-r * .5) + ' ' + (-r * .2) + ' A ' + (r * .55) + ' ' + (r * .55) + ' 0 0 1 ' + (-r * .1) + ' ' + (-r * .52) + '" fill="none" stroke="#FFFFFF"/>' + R(r * .8, -34, 12, 68, STEEL, INK, 4);
    b.f.back = rear(W, H, { m: 1, hoses: 1 }); b.f.top = screw(30, 24) + screw(W - 30, 24); b.f.right = L(0, H - 70, D, H - 70, GREY); b.f.left = L(0, H - 70, D, H - 70, GREY);
    feet(b, W, D);
    return scene([b], W, H, D, { ctl: [-W / 2 - 10, -H - 10, W + 20, FH + 30] });
  };
  M.dryer = function (p) {
    var vent = /vented/.test(p.name || ''), W = p.w || 600, H = p.h || 850, D = p.d || 600, b = body(W, H, D), FH = 118, cx = W / 2, cy = FH + (H - FH - 50) / 2;
    b.f.front = R(0, 0, W, FH, INK) + (vent ? word(30, 68, 24, '#FFFFFF') : R(18, 22, 150, 74, 'none', GREY, 4) + word(34, 62, 24, '#FFFFFF') + T(34, 84, 9, 'WATER TANK', 'start', GREY, 600)) +
      (vent ? dial(cx, 66, 36, ['20', '40', '60', '90', '120'], 13, '#FFFFFF') + T(cx, 112, 9, 'MINUTES', 'middle', GREY, 600) + R(W - 150, 40, 110, 34, 'none', GREY, 4) + T(W - 132, 62, 11, 'COOL', 'middle', '#FFFFFF', 600) + T(W - 95, 62, 11, 'WARM', 'middle', '#FFFFFF', 600) + T(W - 58, 62, 11, 'HOT', 'middle', LB, 600)
        : dial(cx, 66, 36, ['Hot', 'Warm', 'Cool', '30 min', '60 min'], 13, '#FFFFFF') + R(W - 172, 34, 70, 44, GLASS, GREY, 3) + T(W - 137, 65, 24, '0:50', 'middle', LB, 600) + O(W - 52, 56, 17, BLUE, INK) + T(W - 52, 92, 10, 'START', 'middle', '#FFFFFF', 600)) +
      (vent ? '' : L(0, H - 50, W, H - 50) + R(40, H - 40, 200, 28, 'none', GREY, 3) + T(140, H - 21, 10, 'CONDENSER FILTER', 'middle', GREY, 600));
    dialKnob(b, 'front', cx, 66, 34, 20);
    var door = knob(b, 'front', cx, cy, Math.min(W, H - FH - 50) * .38, 24, 'w'), r = door.r;
    door.f.end = O(0, 0, r * .66, p.extra ? '#3A4A8A' : GLASS, INK) + '<path d="M ' + (-r * .45) + ' ' + (-r * .15) + ' A ' + (r * .5) + ' ' + (r * .5) + ' 0 0 1 ' + (-r * .08) + ' ' + (-r * .47) + '" fill="none" stroke="#FFFFFF"/>' + R(-r * .92, -30, 12, 60, STEEL, INK, 4);
    b.f.back = rear(W, H, { m: 1, vents: vent ? 0 : 1 }) + (vent ? O(W / 2, H * .55, 52, GLASS, INK) + T(W / 2, H * .55 + 74, 11, 'VENT', 'middle', GREY, 600) : '');
    b.f.top = screw(30, 24) + screw(W - 30, 24);
    feet(b, W, D);
    return scene([b], W, H, D, { ctl: [-W / 2 - 10, -H - 10, W + 20, FH + 30] });
  };
  M.toploader = function (p) {
    var W = p.w || 600, H = p.h || 980, D = p.d || 620, CH = 95, b = body(W, H - CH, D), h = H - CH;
    var con = on(b, 'top', 0, 0, W, 120, CH, 'k');
    con.f.front = dial(W / 2, 58, 30, WASH, 12, '#FFFFFF') + word(24, 62, 22, '#FFFFFF') + R(W - 168, 30, 64, 40, GLASS, GREY, 3) + T(W - 136, 59, 22, '0:55', 'middle', LB, 600) + O(W - 70, 50, 14, STEEL, INK) + O(W - 32, 50, 14, BLUE, INK) + T(W - 70, 82, 9, 'DELAY', 'middle', '#FFFFFF', 600) + T(W - 32, 82, 9, 'START', 'middle', '#FFFFFF', 600);
    dialKnob(con, 'front', W / 2, 58, 28, 18);
    b.f.top = R(24, 136, W - 48, D - 160, GLASS, INK, 6) + R(60, 172, W - 120, D - 232, 'none', GREY, 6) + O(W / 2, 172 + (D - 232) / 2, Math.min(W, D) * .26, '#30363F', GREY) + R(W / 2 - 60, D - 20, 120, 10, STEEL, INK, 3);
    b.f.front = L(0, h - 60, W, h - 60, GREY) + mark(W - 44, 40, 14);
    b.f.back = rear(W, h, { m: 1, hoses: 1 }); feet(b, W, D);
    return scene([b], W, H, D, { ctl: [-W / 2 - 10, -H - 10, W + 20, CH + 20] });
  };
  function stick(H, r, c) { return C('y', 0, 0, 0, r || 13, H, c || 's'); }
  M.vacuum = function (p) {
    if (/Barrel/.test(p.name || '')) {
      var b = B(-140, 50, -210, 280, 210, 420, 'w');
      b.f.top = R(40, 150, 200, 200, 'none', GREY, 8) + T(140, 380, 16, 'Plentech', 'middle', INK, 900) + R(90, 40, 100, 60, INK, INK, 8);
      dialKnob(b, 'top', 140, 250, 34, 16); knob(b, 'front', 140, 110, 34, 40, 'k');
      knob(b, 'right', 330, 150, 85, 30, 'k'); knob(b, 'left', 90, 150, 85, 30, 'k'); knob(b, 'bottom', 140, 60, 26, 36, 'k');
      b.f.back = R(60, 40, 160, 110, 'none', GREY) + lines(60, 40, 160, 110, 6, GREY) + O(140, 180, 10, GLASS, INK);
      var head = B(260, 0, 60, 280, 36, 110, 'k'), wand = C('y', 400, 36, 115, 15, 900, 's');
      wand.f.end = O(0, 0, 10, GLASS);
      return scene([b, head, wand], 700, 940, 440);
    }
    var head = B(-130, 0, -20, 260, 44, 120, 'k'); head.f.top = R(20, 20, 220, 60, 'none', GREY, 6);
    var tube = kid(head, 'top', C('y', 0, 44, 30, 14, 680, 's'));
    var bin = kid(tube, 'end', C('y', 0, 724, 30, 48, 170, 'p')); bin.f.end = O(0, 0, 30, 'none', GREY);
    var motor = kid(bin, 'end', C('y', 0, 894, 30, 56, 110, 'k')); motor.f.end = mark(0, 0, 22);
    var grip = kid(motor, 'free', B(-18, 800, -110, 36, 250, 44, 'k')); kid(grip, 'bottom', B(-28, 730, -122, 56, 70, 68, 'b'));
    kid(motor, 'free', B(-18, 1006, -110, 36, 36, 150, 'k'));
    return scene([head], 300, 1050, 300);
  };
  M.mop = function () {
    var head = B(-200, 0, -60, 400, 22, 120, 'w'); head.f.top = R(10, 10, 380, 100, 'none', GREY); head.fc = { bottom: 'l', front: 'l' };
    var j = kid(head, 'top', C('y', 0, 22, 0, 20, 30, 'k')); var pole = kid(j, 'end', C('y', 0, 52, 0, 12, 1300, 's')); kid(pole, 'end', C('y', 0, 1352, 0, 17, 130, 'k'));
    return scene([head], 420, 1480, 300);
  };
  M.steammop = function () {
    var head = B(-150, 0, -90, 300, 34, 180, 'k'); head.f.top = R(14, 14, 272, 152, 'none', GREY, 6);
    var j = kid(head, 'top', C('y', 0, 34, 20, 22, 40, 'k')); var pole = kid(j, 'end', C('y', 0, 74, 20, 14, 300, 's'));
    var tank = kid(pole, 'end', B(-55, 374, -30, 110, 300, 100, 'w')); tank.f.front = R(18, 30, 74, 170, '#9DB2FF', INK, 6) + L(18, 110, 92, 110, '#FFFFFF') + mark(55, 250, 16); tank.f.back = R(18, 30, 74, 60, 'none', GREY);
    dialKnob(tank, 'right', 50, 60, 20, 12);
    var up = kid(tank, 'top', C('y', 0, 674, 20, 14, 420, 's')); var grip = kid(up, 'end', B(-17, 1094, -60, 34, 34, 160, 'k')); kid(grip, 'bottom', B(-17, 1010, -60, 34, 84, 34, 'k'));
    return scene([head], 320, 1130, 300);
  };
  function ironBody(steam, x0) {
    var pts = [[0, 0], [270, 0], [262, 34], [190, 104], [46, 104], [10, 44]].map(function (q) { return [q[0] + x0, q[1]]; });
    var b = E(pts, -58, 116, 'w'), sole = E([[x0 - 4, -10], [x0 + 276, -10], [x0 + 276, 0], [x0 - 4, 0]], -62, 124, 's');
    var grip = B(x0 + 40, 150, -19, 170, 30, 38, 'k'); kid(b, 'free', B(x0 + 46, 104, -17, 30, 46, 34, 'k')); kid(b, 'free', B(x0 + 166, 104, -17, 30, 46, 34, 'k')); kid(b, 'free', grip);
    b.f.front = (steam ? '<polygon points="' + [[x0 + 150, -90], [x0 + 235, -36], [x0 + 240, -14], [x0 + 150, -14]].join(' ') + '" fill="#9DB2FF"/>' : '') + mark(x0 + 80, -54, 18);
    b.f.back = (steam ? '<polygon points="' + [[-x0 - 150, -90], [-x0 - 235, -36], [-x0 - 240, -14], [-x0 - 150, -14]].join(' ') + '" fill="#9DB2FF"/>' : '') + mark(-x0 - 80, -54, 18);
    kid(grip, 'free', C('y', x0 + 200, 104, 0, 20, 16, 's'));
    return [sole, b];
  }
  M.iron = function (p) { return scene(ironBody(/Steam/.test(p.name || ''), -135), 290, 190, 130); };
  M.steamer = function () {
    var base = B(60, 0, -130, 300, 260, 260, 'w'); base.f.front = R(40, 40, 220, 130, '#9DB2FF', INK, 8) + L(40, 100, 260, 100, '#FFFFFF') + mark(150, 215, 18);
    base.f.back = rear(300, 260, {}); dialKnob(base, 'top', 230, 190, 26, 14);
    var pole = kid(base, 'top', C('y', 130, 260, 60, 13, 1250, 's')); kid(pole, 'end', B(-90, 1510, 52, 440, 16, 16, 's'));
    var hose = kid(base, 'top', C('y', 290, 260, -60, 16, 520, 'k')); kid(hose, 'end', B(262, 780, -84, 56, 110, 48, 'k'));
    return scene(ironBody(true, -390).concat([base]), 800, 1530, 300);
  };
  // ------------------------------------------------------------ kitchen
  function ovenFront(b, x, y, W, H, wide) {
    var s = R(x, y, W, 96, INK) + R(x, y + 96, W, H - 96, GLASS, INK) + R(x + W * .1, y + 150, W * .8, H - 96 - 110, '#30363F', GREY, 6) + lines(x + W * .1, y + 190, W * .8, H - 320, 3, '#4A525C');
    var ks = [[.14, ['', 'Fan bake', 'Bake', 'Grill', 'Fan grill']], [.5, null], [.86, null]];
    s += T(x + W * .14, y + 90, 9, 'FUNCTION', 'middle', GREY, 600) + T(x + W * .86, y + 90, 9, 'TEMPERATURE', 'middle', GREY, 600) + R(x + W * .5 - 52, y + 28, 104, 40, GLASS, GREY, 3) + T(x + W * .5, y + 57, 22, '0:45', 'middle', LB, 600) + T(x + W * .5, y + 88, 9, 'TIMER', 'middle', GREY, 600);
    s += T(x + W * .14 + 62, y + 38, 9, 'FAN BAKE', 'start', '#FFFFFF', 600) + T(x + W * .14 + 62, y + 52, 9, 'BAKE', 'start', '#FFFFFF', 600) + T(x + W * .14 + 62, y + 66, 9, 'GRILL', 'start', '#FFFFFF', 600) + T(x + W * .14 + 62, y + 80, 9, 'FAN GRILL', 'start', '#FFFFFF', 600);
    s += T(x + W * .86 - 62, y + 52, 9, '50', 'end', '#FFFFFF', 600) + T(x + W * .86 - 62, y + 66, 9, 'to 250°', 'end', '#FFFFFF', 600);
    dialKnob(b, 'front', x + W * .14, y + 46, 24, 22); dialKnob(b, 'front', x + W * .86, y + 46, 24, 22); knob(b, 'front', x + W * .5 + 84, y + 48, 13, 14, 's');
    var bar = on(b, 'front', x + W * .1, y + 118, W * .8, 16, 40, 's'); bar.fc = { front: 's' };
    return s;
  }
  M.oven = function (p) {
    var W = p.w || 595, H = p.h || 595, D = p.d || 570, b = body(W, H, D, 'p');
    b.f.front = ovenFront(b, 0, 0, W, H) + mark(W / 2 - 150, 48, 12);
    b.f.back = rear(W, H, { m: 1 }); b.f.top = screw(40, 40) + screw(W - 40, 40) + screw(40, D - 40) + screw(W - 40, D - 40);
    return scene([b], W, H, D, { ctl: [-W / 2 - 10, -H - 10, W + 20, 130] });
  };
  M.wideoven = M.oven;
  M.doubleoven = function (p) {
    var W = p.w || 595, H = p.h || 888, D = p.d || 570, b = body(W, H, D, 'p'), h1 = 340;
    b.f.front = ovenFront(b, 0, 0, W, h1) + ovenFront(b, 0, h1, W, H - h1);
    b.f.back = rear(W, H, { m: 1 });
    return scene([b], W, H, D, { ctl: [-W / 2 - 10, -H - 10, W + 20, 130] });
  };
  function cooktop(W, zones) {
    var D = 520, b = body(W, 8, D, 'g', 50), box = B(-W / 2 + 25, 0, -D / 2 + 25, W - 50, 50, D - 50, 'p'), s = '', i;
    zones.forEach(function (z) { s += O(z[0], z[1], z[2], 'none', '#8A929C') + O(z[0], z[1], z[2] * .55, 'none', '#59616B') + L(z[0] - 8, z[1], z[0] + 8, z[1], '#8A929C') + L(z[0], z[1] - 8, z[0], z[1] + 8, '#8A929C'); });
    for (i = 0; i < zones.length; i++) { var kx = W / 2 + (i - (zones.length - 1) / 2) * 62; dialKnob(b, 'top', kx, D - 44, 19, 20); }
    b.f.top = s + word(24, D - 30, 16, '#C9CED6') + (zones.join ? '' : '');
    return scene([box, b], W, 80, D, { ctl: [-W / 2 - 10, -D / 2 - 10, W + 20, D + 20], ctlView: 'top' });
  }
  M.cooktop2 = function () { return cooktop(300, [[150, 130, 85], [150, 335, 95]]); };
  M.cooktop = function () { return cooktop(600, [[160, 130, 85], [440, 130, 100], [160, 340, 100], [440, 340, 85]]); };
  M.cooktop5 = function () { return cooktop(900, [[150, 130, 85], [750, 130, 100], [150, 340, 100], [750, 340, 85], [450, 220, 125]]); };
  M.rangehood = function (p) {
    var W = (p.n || 60) * 10, c = B(-W / 2, 0, -250, W, 70, 500, 's'), ch = on(c, 'top', W / 2 - 150, 0, 300, 270, 520, 's');
    c.f.front = R(W / 2 - 130, 18, 260, 34, INK, INK, 4) + [0, 1, 2, 3, 4].map(function (i) { return O(W / 2 - 100 + i * 50, 35, 10, i === 4 ? LB : STEEL, INK); }).join('') + word(24, 44, 18);
    c.f.bottom = R(30, 40, W / 2 - 45, 420, STEEL, INK) + R(W / 2 + 15, 40, W / 2 - 45, 420, STEEL, INK) + lines(30, 40, W / 2 - 45, 420, 9, GREY) + lines(W / 2 + 15, 40, W / 2 - 45, 420, 9, GREY);
    ch.f.front = L(0, 300, 300, 300, GREY); ch.f.top = O(150, 135, 75, GLASS, INK);
    return scene([c], W, 590, 500, { ctl: [-W / 2 - 10, -80, W + 20, 90] });
  };
  M.microwave = function (p) {
    var W = p.w || 485, H = p.h || 290, D = p.d || 400, b = body(W, H, D), dw = W - 130;
    b.f.front = R(0, 0, dw, H, INK) + R(26, 30, dw - 80, H - 60, GLASS, GREY, 6) + lines(26, 30, dw - 80, H - 60, 6, '#3A424C') + R(dw, 0, 130, H, '#FFFFFF') + T(dw + 65, 24, 9, 'POWER', 'middle', GREY, 600) + T(dw + 65, H / 2 + 22, 9, 'MINUTES', 'middle', GREY, 600) + mark(dw + 65, H - 24, 11);
    dialKnob(b, 'front', dw + 65, 68, 30, 20); dialKnob(b, 'front', dw + 65, H / 2 + 66, 30, 20);
    on(b, 'front', dw - 40, 30, 18, H - 60, 34, 's');
    b.f.back = rear(W, H, { vents: 1 }); b.f.right = lines(60, 60, D - 120, 90, 6, GREY); feet(b, W, D, 12);
    return scene([b], W, H, D, { ctl: [W / 2 - 150, -H - 10, 160, H + 20] });
  };
  M.dishwasher = function (p) {
    var W = p.w || 598, H = p.h || 845, D = p.d || 600, b = body(W, H, D), FH = 100;
    b.f.front = R(0, 0, W, FH, INK) + word(24, 60, 22, '#FFFFFF') + dial(W / 2, 60, 30, ['Everyday', 'Heavy', 'Quick', 'Rinse'], 12, '#FFFFFF') + O(W - 44, 50, 16, BLUE, INK) + T(W - 44, 86, 9, 'START', 'middle', '#FFFFFF', 600) + (W > 500 ? R(W - 160, 32, 64, 38, GLASS, GREY, 3) + T(W - 128, 59, 20, '1:30', 'middle', LB, 600) : '') + L(0, H - 90, W, H - 90) + lines(W * .2, H - 70, W * .6, 40, 4, GREY);
    dialKnob(b, 'front', W / 2, 60, 28, 18); on(b, 'front', W * .12, FH + 24, W * .76, 16, 36, 's');
    b.f.back = rear(W, H, { m: 1, hoses: W > 500 }); feet(b, W, D);
    return scene([b], W, H, D, { ctl: [-W / 2 - 10, -H - 10, W + 20, FH + 30] });
  };
  M.slimdishwasher = M.dishwasher;
  function fridgeBack(W, H) { return rear(W, H, { m: 1, coil: 1, vents: 1 }); }
  function vbar(b, u, v, h) { return on(b, 'front', u, v, 16, h, 38, 'k'); }
  M.topfridge = function (p) {
    var W = p.w || 600, H = p.h || 1680, D = p.d || 660, b = body(W, H, D), fz = H * .27;
    b.f.front = L(0, fz, W, fz) + L(0, H - 60, W, H - 60, GREY) + mark(W - 50, fz + 60, 16);
    vbar(b, 40, fz - 200, 160); vbar(b, 40, fz + 40, 360);
    b.f.back = fridgeBack(W, H); b.f.right = L(0, fz, 30, fz, GREY); feet(b, W, D);
    return scene([b], W, H, D);
  };
  M.fridge = function (p) {
    var W = p.w || 600, H = p.h || 1680, D = p.d || 660, b = body(W, H, D), fz = H * .62;
    b.f.front = L(0, fz, W, fz) + L(0, H - 60, W, H - 60, GREY) + mark(W - 50, 70, 16);
    vbar(b, 40, fz - 400, 360); vbar(b, 40, fz + 40, 200);
    b.f.back = fridgeBack(W, H); feet(b, W, D);
    return scene([b], W, H, D);
  };
  M.frenchfridge = function (p) {
    var W = p.w || 900, H = p.h || 1780, D = p.d || 740, b = body(W, H, D), fz = H * .62;
    b.f.front = L(0, fz, W, fz) + L(W / 2, 0, W / 2, fz) + L(0, H - 60, W, H - 60, GREY) + mark(W - 50, 70, 16);
    vbar(b, W / 2 - 46, fz - 420, 380); vbar(b, W / 2 + 30, fz - 420, 380); on(b, 'front', W * .2, fz + 60, W * .6, 16, 38, 'k');
    b.f.back = fridgeBack(W, H); feet(b, W, D);
    return scene([b], W, H, D);
  };
  M.cube = function (p) {
    var W = p.w || 480, H = p.h || 840, D = p.d || 500, b = body(W, H, D);
    b.f.front = L(0, H - 50, W, H - 50, GREY) + mark(W - 44, 50, 14); vbar(b, 34, 60, Math.min(260, H * .4));
    b.f.back = fridgeBack(W, H); feet(b, W, D, 16);
    return scene([b], W, H, D);
  };
  M.uprightfreezer = M.cube;
  M.barfridge = function (p) {
    var W = p.w || 480, H = p.h || 840, D = p.d || 500, b = body(W, H, D, 'k');
    b.f.front = R(40, 40, W - 80, H - 130, GLASS, GREY, 4) + lines(40, 40, W - 80, H - 130, 4, '#59616B') + R(40, 40, W - 80, 26, LB, 'none') + word(40, H - 44, 20, '#FFFFFF');
    on(b, 'front', 14, 80, 14, 300, 36, 's'); b.f.back = fridgeBack(W, H); feet(b, W, D, 16);
    return scene([b], W, H, D);
  };
  M.chestfreezer = function (p) {
    var W = p.w || 940, H = p.h || 850, D = p.d || 560, b = body(W, H - 70, D), lid = on(b, 'top', -6, -6, W + 12, D + 12, 70, 'w');
    on(lid, 'front', W / 2 - 110, 22, 232, 22, 30, 'k');
    b.f.front = R(W - 200, H - 250, 150, 110, 'none', GREY) + lines(W - 200, H - 250, 150, 110, 6, GREY) + T(W - 250, H - 190, 10, 'FREEZER · FRIDGE', 'end', GREY, 600) + O(W - 320, H - 150, 6, LB, INK) + mark(60, 60, 16);
    dialKnob(b, 'front', W - 290, H - 230, 22, 16);
    b.f.back = rear(W, H - 70, { m: 1, vents: 1 }); feet(b, W, D);
    return scene([b], W, H, D, { ctl: [W / 2 - 420, -330, 400, 250] });
  };
  M.kettle = function () {
    var base = C('y', 0, 0, 0, 86, 22, 'k'), pot = kid(base, 'end', C('y', 0, 22, 0, 80, 200, 's'));
    var lid = kid(pot, 'end', C('y', 0, 222, 0, 74, 10, 'k')); kid(lid, 'end', C('y', 0, 232, 0, 16, 18, 'k'));
    var h = kid(pot, 'free', B(112, 70, -13, 22, 130, 26, 'k')); kid(pot, 'free', B(78, 176, -13, 36, 24, 26, 'k')); kid(pot, 'free', B(78, 70, -13, 36, 24, 26, 'k')); kid(pot, 'free', B(-102, 196, -20, 26, 24, 40, 's'));
    kid(h, 'free', B(112, 46, -8, 22, 24, 16, 'b'));
    return scene([base], 260, 250, 180);
  };
  M.toaster = function (p) {
    var four = /4-slice/.test(p.name || ''), W = four ? 380 : 280, H = 190, D = 170, b = body(W, H, D, 's'), n = four ? 4 : 2, s = '', i;
    for (i = 0; i < n; i++) s += R(34 + i * ((W - 68) / n), 30, (W - 68) / n - 16, 34, GLASS, INK, 4) + R(34 + i * ((W - 68) / n), 106, (W - 68) / n - 16, 34, GLASS, INK, 4);
    b.f.top = four ? s : R(40, 34, W - 80, 34, GLASS, INK, 4) + R(40, 102, W - 80, 34, GLASS, INK, 4);
    b.f.right = T(D / 2, 60, 9, 'BROWNING', 'middle', INK, 600) + R(D / 2 - 14, 110, 28, 60, GLASS, INK, 4); b.fc = { right: 'k', left: 'k' };
    dialKnob(b, 'right', D / 2, 86, 18, 14); on(b, 'right', D / 2 - 22, 120, 44, 16, 30, 's');
    b.f.front = word(24, H - 24, 16) + L(0, H - 12, W, H - 12, GREY); b.f.back = L(0, H - 12, W, H - 12, GREY) + O(W - 30, H - 30, 7, GLASS, INK); feet(b, W, D, 10);
    return scene([b], W, H, D);
  };
  M.sandwichpress = function () {
    var W = 320, D = 280, lo = body(W, 60, D, 'k'), up = on(lo, 'top', 0, 0, W, D, 56, 's');
    up.f.top = word(W / 2, D / 2 + 8, 26, INK, 'middle') + R(20, 20, W - 40, D - 40, 'none', GREY, 6); on(up, 'front', W / 2 - 90, 16, 180, 20, 46, 'k');
    lo.f.front = O(W - 40, 30, 8, LB, INK) + O(W - 70, 30, 8, '#D66', INK); lo.f.right = lines(40, 20, D - 80, 20, 2, GREY); feet(lo, W, D, 10);
    return scene([lo], W, 130, D + 46);
  };
  M.ricecooker = function (p) {
    var slow = /slow/.test(p.name || ''), n = p.n || 6, r = slow ? 120 + n * 9 : 95 + n * 5, h = slow ? 150 + n * 6 : 150 + n * 6;
    var pot = C('y', 0, 14, 0, r, h, slow ? 's' : 'w'), lid = kid(pot, 'end', C('y', 0, 14 + h, 0, r - 4, slow ? 14 : 26, slow ? 'g' : 'w')); kid(lid, 'end', C('y', 0, 14 + h + (slow ? 14 : 26), 0, 20, 22, 'k'));
    var pan = kid(pot, 'free', B(-60, 30, r - 14, 120, slow ? 80 : 90, 22, 'k'));
    pan.f.front = slow ? T(60, 20, 9, 'OFF · LOW · HIGH · WARM', 'middle', '#FFFFFF', 600) : T(60, 20, 9, 'COOK', 'middle', '#FFFFFF', 600) + O(30, 36, 5, LB, 'none') + T(60, 86, 9, 'WARM', 'middle', '#FFFFFF', 600);
    if (slow) dialKnob(pan, 'front', 60, 50, 18, 14); else on(pan, 'front', 44, 34, 32, 36, 16, 's');
    kid(pot, 'free', B(-r - 34, h * .6, -30, 36, 20, 60, 'k')); kid(pot, 'free', B(r - 2, h * .6, -30, 36, 20, 60, 'k'));
    kid(pot, 'start', C('y', 0, 0, 0, r - 12, 14, 'k'));
    return scene([pot], 2 * r + 70, h + 80, 2 * r + 20);
  };
  M.airfryer = function (p) {
    var n = p.n || 5, W = 230 + n * 14, H = 270 + n * 12, D = 280 + n * 14, b = body(W, H, D, 'k');
    b.f.front = T(W * .3, 30, 9, 'TEMPERATURE', 'middle', '#FFFFFF', 600) + T(W * .7, 30, 9, 'MINUTES', 'middle', '#FFFFFF', 600) + L(0, 112, W, 112, GREY);
    dialKnob(b, 'front', W * .3, 68, 24, 18); dialKnob(b, 'front', W * .7, 68, 24, 18);
    var dr = on(b, 'front', 14, 124, W - 28, H - 150, 12, 'k'); on(dr, 'front', W / 2 - 14 - 26, 30, 52, 90, 70, 's');
    b.f.top = mark(W / 2, D / 2, 22); b.f.back = lines(W * .2, 40, W * .6, 110, 7, GREY) + O(40, H - 40, 8, GLASS, GREY); feet(b, W, D, 12);
    return scene([b], W, H, D + 80, { ctl: [-W / 2 - 10, -H - 10, W + 20, 130] });
  };
  // ------------------------------------------------------------ cooling
  M.splitsystem = function (p) {
    var k = p.n || 3.5, W = 760 + k * 40, inn = B(-W / 2, 900, -110, W, 290, 220, 'w');
    inn.f.front = L(0, 215, W, 215) + L(30, 250, W - 30, 250, GREY) + mark(W - 44, 40, 14) + R(W - 150, 170, 60, 24, GLASS, GREY, 3) + T(W - 120, 188, 15, '24°', 'middle', LB, 600);
    inn.f.bottom = R(30, 30, W - 60, 90, GLASS, INK) + lines(30, 30, W - 60, 90, 3, '#59616B'); inn.f.top = R(30, 30, W - 60, 150, 'none', GREY) + lines(30, 30, W - 60, 150, 8, GREY);
    inn.f.right = R(40, 40, 130, 44, STEEL, INK) + screw(52, 62, 5) + screw(158, 62, 5);
    var OW = 720 + k * 30, OH = 500 + k * 20, out = B(-OW / 2, 0, -150, OW, OH, 300, 'w'), cx = OW * .4, r = OH * .38;
    out.f.front = O(cx, OH / 2, r, GLASS, INK) + O(cx, OH / 2, r * .7, 'none', '#59616B') + O(cx, OH / 2, r * .4, 'none', '#59616B') + L(cx - r, OH / 2, cx + r, OH / 2, '#59616B') + L(cx, OH / 2 - r, cx, OH / 2 + r, '#59616B') + O(cx, OH / 2, r * .14, STEEL, INK) + word(OW - 150, 50, 22) + L(OW * .78, 80, OW * .78, OH - 30, GREY);
    out.f.back = lines(30, 30, OW - 60, OH - 60, 22, GREY, true) + R(30, 30, OW - 60, OH - 60, 'none', GREY); out.f.right = R(60, OH - 200, 180, 150, STEEL, INK) + screw(76, OH - 184) + screw(224, OH - 184) + O(120, OH - 90, 12, GLASS, INK) + O(170, OH - 90, 12, GLASS, INK);
    knob(out, 'bottom', 80, 150, 30, 30, 'k'); knob(out, 'bottom', OW - 80, 150, 30, 30, 'k');
    return scene([out, inn], W, 1190, 320);
  };
  M.ceilingfan = function () {
    var rod = C('y', 0, 150, 0, 16, 230, 's'), cup = kid(rod, 'end', C('y', 0, 380, 0, 60, 30, 'w')), hub = kid(rod, 'start', C('y', 0, 80, 0, 110, 70, 'w')), i;
    kid(hub, 'start', C('y', 0, 56, 0, 80, 24, 'p'));
    for (i = 0; i < 3; i++) kid(hub, 'free', B(90, 108, -65, 570, 10, 130, 'w', { rot: ['y', i * 120 + 15, [0, 0, 0]] }));
    hub.f.end = O(0, 0, 60, 'none', GREY);
    return scene([rod], 1320, 410, 1320);
  };
  M.pedestalfan = function (p) {
    var cm = p.n || 40, desk = cm < 35, r = cm * 5 + 10, ph = desk ? 130 : cm * 22, base = desk ? B(-120, 0, -110, 240, 30, 220, 'k') : C('y', 0, 0, 0, 220, 28, 'k');
    var pole = kid(base, desk ? 'top' : 'end', C('y', 0, desk ? 30 : 28, 0, 17, ph, 's')), y = (desk ? 30 : 28) + ph;
    var box = kid(pole, 'end', B(-45, y, -50, 90, 130, 100, 'k')); box.f.front = O(22, 100, 8, STEEL, INK) + O(45, 100, 8, STEEL, INK) + O(68, 100, 8, LB, INK); box.f.back = R(18, 20, 54, 30, STEEL, INK) + screw(26, 35, 4) + screw(64, 35, 4);
    var cage = kid(box, 'front', C('z', 0, y + 75, 50, r, 110, 'p')), s = '', i;
    for (i = 1; i <= 5; i++) s += O(0, 0, r * i / 5.2, 'none', GREY);
    for (i = 0; i < 16; i++) { var a = i / 16 * 2 * Math.PI; s += L(Math.cos(a) * r * .2, Math.sin(a) * r * .2, Math.cos(a) * r * .98, Math.sin(a) * r * .98, GREY); }
    for (i = 0; i < 3; i++) s += '<ellipse cx="0" cy="' + (-r * .5) + '" rx="' + (r * .2) + '" ry="' + (r * .4) + '" fill="#6E8BFF" fill-opacity=".55" stroke="none" transform="rotate(' + (i * 120 + 20) + ')"/>';
    cage.f.end = s + mark(0, 0, r * .17); cage.f.start = O(0, 0, r * .9, 'none', GREY) + O(0, 0, r * .5, 'none', GREY);
    return scene([base], 2 * r + 20, y + 75 + r, 460);
  };
  M.dehumidifier = function (p) {
    var big = (p.n || 20) > 25, W = big ? 400 : 340, H = big ? 640 : 540, D = big ? 290 : 250, b = body(W, H, D);
    b.f.front = R(30, 40, W - 60, H * .42, 'none', GREY, 4) + lines(30, 40, W - 60, H * .42, 12, GREY) + mark(W - 44, H * .52, 14);
    var tank = on(b, 'front', 20, H * .6, W - 40, H * .32, 8, 'w'); tank.f.front = R(W / 2 - 60, 30, 80, H * .32 - 60, '#9DB2FF', INK, 4) + R(W / 2 - 110, H * .13, 20, 50, GLASS, INK, 4);
    b.f.top = T(W / 2, D - 20, 9, 'HOW DRY', 'middle', GREY, 600) + R(40, 30, W - 80, 20, GLASS, INK, 4); dialKnob(b, 'top', W / 2, D / 2 + 10, 28, 16);
    b.f.back = rear(W, H, { m: 1, vents: 2 }); feet(b, W, D, 22);
    return scene([b], W, H, D, { ctl: [-W / 2 - 10, -D / 2 - 10, W + 20, D + 20], ctlView: 'top' });
  };
  // ------------------------------------------------------------ tech
  function ports(x, y) { var s = '', i; for (i = 0; i < 2; i++) s += R(x + i * 44, y, 34, 14, GLASS, GREY, 2); for (i = 0; i < 2; i++) s += R(x + 96 + i * 44, y, 34, 14, GLASS, GREY, 3); s += R(x + 192, y + 2, 22, 10, GLASS, GREY, 5); return s + T(x, y + 34, 10, 'HDMI · HDMI · DP · DP · USB-C', 'start', GREY, 600); }
  function screen(W, H, bez) { return R(bez, bez, W - 2 * bez, H - 2 * bez - 6, '#1B2028', '#000') + '<polygon points="' + [[W * .55, bez], [W * .78, bez], [W * .42, H - bez - 6], [W * .19, H - bez - 6]].join(' ') + '" fill="#FFFFFF" fill-opacity=".05" stroke="none"/>' + O(W / 2, H - bez / 2 - 3, 3, LB, 'none'); }
  M.tv = function (p) {
    var inch = p.n || 55, W = Math.round(inch * 22.14 + 16), H = Math.round(inch * 12.45 + 22), Y = 70, b = B(-W / 2, Y, -18, W, H, 36, 'k');
    b.f.front = screen(W, H, 9);
    b.f.back = R(W * .25, H * .3, W * .5, H * .5, 'none', GREY, 6) + screw(W * .25 + 16, H * .3 + 16) + screw(W * .75 - 16, H * .3 + 16) + screw(W * .25 + 16, H * .8 - 16) + screw(W * .75 - 16, H * .8 - 16) +
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(function (q) { return O(W / 2 + q[0] * 100, H * .5 + q[1] * 100, 7, STEEL, GREY); }).join('') + T(W / 2, H * .5 + 4, 12, 'VESA', 'middle', GREY, 600) + ports(W * .25 + 30, H * .8 - 70) + R(W * .1, H * .12, 150, 110, 'none', GREY, 6) + T(W * .1 + 75, H * .12 + 60, 11, 'TV BOX CLIPS HERE', 'middle', GREY, 600) + word(W - 150, H - 30, 22, '#8A8A86');
    [W * .16, W * .84 - 30].forEach(function (u) { var f = on(b, 'bottom', u, -100, 30, 236, Y - 14, 'k'); on(f, 'bottom', -20, 0, 70, 236, 14, 'k'); });
    return scene([b], W, H + Y, 260);
  };
  M.monitor = function (p) {
    var inch = p.n || 27, wide = inch > 30, W = Math.round(inch * (wide ? 23.4 : 22.14) + 14), H = Math.round(inch * (wide ? 9.8 : 12.45) + 20), Y = 120;
    var base = B(-130, 0, -120, 260, 12, 220, 'k'), neck = on(base, 'top', 100, 20, 60, 30, Y + H * .55, 'k');
    var b = B(-W / 2, Y, -52, W, H, 28, 'k'); b.f.front = screen(W, H, 7);
    b.f.back = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(function (q) { return O(W / 2 + q[0] * 50, H * .45 + q[1] * 50, 6, STEEL, GREY); }).join('') + ports(W / 2 - 110, H - 60) + word(40, 50, 18, '#8A8A86') + [0, 1, 2, 3].map(function (i) { return O(W - 40 - i * 26, H - 30, 7, STEEL, GREY); }).join('');
    neck.f.back = R(18, 60, 24, 60, 'none', GREY, 12);
    return scene([base, b], W, H + Y, 240);
  };
  M.tvbox = function () {
    var b = B(-60, 0, -60, 120, 26, 120, 'k'); b.f.top = mark(60, 60, 22); b.f.front = O(104, 13, 3, LB, 'none');
    b.f.back = R(10, 7, 22, 10, GLASS, GREY, 2) + R(38, 7, 22, 10, GLASS, GREY, 3) + R(66, 8, 14, 8, GLASS, GREY, 4) + R(86, 6, 12, 12, GLASS, GREY) + O(108, 13, 5, STEEL, GREY);
    var r = B(90, 0, -70, 38, 12, 150, 'w'); r.f.top = O(19, 22, 8, BLUE, INK) + O(19, 56, 13, 'none', INK) + O(19, 56, 5, STEEL, INK) + O(12, 90, 5, STEEL, INK) + O(26, 90, 5, STEEL, INK) + O(12, 110, 5, STEEL, INK) + O(26, 110, 5, STEEL, INK);
    return scene([b, r], 200, 30, 160, { ctl: [80, -85, 60, 170], ctlView: 'top' });
  };
  M.minipc = function () {
    var b = B(-65, 4, -65, 130, 50, 130, 'k'); b.f.top = mark(65, 65, 24) + R(8, 8, 114, 114, 'none', '#59616B', 6);
    b.f.front = R(14, 20, 20, 9, GLASS, GREY, 2) + R(40, 20, 20, 9, GLASS, GREY, 2) + R(66, 21, 14, 7, GLASS, GREY, 3) + O(92, 25, 4, GLASS, GREY) + O(112, 25, 6, BLUE, GREY);
    b.f.back = R(10, 8, 18, 8, GLASS, GREY, 2) + R(32, 8, 18, 8, GLASS, GREY, 2) + R(54, 8, 18, 8, GLASS, GREY, 3) + R(76, 9, 12, 6, GLASS, GREY, 3) + R(92, 9, 12, 6, GLASS, GREY, 3) + R(10, 26, 16, 14, GLASS, GREY) + R(32, 28, 14, 8, GLASS, GREY, 1) + R(50, 28, 14, 8, GLASS, GREY, 1) + R(68, 28, 14, 8, GLASS, GREY, 1) + R(86, 28, 14, 8, GLASS, GREY, 1) + O(114, 34, 6, STEEL, GREY);
    b.f.right = lines(20, 12, 90, 26, 5, '#59616B'); b.f.left = lines(20, 12, 90, 26, 5, '#59616B'); feet(b, 130, 130, 7);
    return scene([b], 130, 54, 130);
  };
  M.soundbar = function (p) {
    var W = /Extra/.test(p.name || '') ? 1100 : 900, b = body(W, 64, 96, 'k');
    b.f.front = R(10, 8, W - 20, 48, '#3A3F46', 'none', 4) + lines(10, 8, W - 20, 48, Math.round(W / 14), '#2A2E34', true) + O(W / 2, 32, 4, LB, 'none') + word(W - 110, 40, 16, '#C9CED6');
    b.f.top = [0, 1, 2, 3].map(function (i) { return O(W / 2 - 54 + i * 36, 48, 9, 'none', GREY); }).join(''); b.f.back = R(W / 2 - 120, 16, 240, 34, 'none', GREY, 4) + R(W / 2 - 100, 26, 34, 14, GLASS, GREY, 2) + O(W / 2 - 40, 33, 6, GLASS, GREY) + R(W / 2 - 16, 28, 22, 10, GLASS, GREY, 5) + O(W / 2 + 30, 33, 5, GLASS, GREY);
    return scene([b], W, 64, 96);
  };
  M.subwoofer = function () {
    var b = body(300, 380, 300, 'k'); b.f.front = O(150, 170, 110, '#3A3F46', GREY) + O(150, 170, 78, '#2A2E34', GREY) + O(150, 170, 30, '#3A3F46', GREY) + word(150, 350, 20, '#C9CED6', 'middle');
    b.f.back = R(60, 60, 180, 150, 'none', GREY, 4) + [0, 1, 2, 3].map(function (i) { return O(90 + i * 40, 110, 10, i % 2 ? '#D66' : GLASS, GREY); }).join('') + T(150, 150, 10, 'REAR LEFT · REAR RIGHT', 'middle', GREY, 600) + O(100, 180, 7, GLASS, GREY) + R(130, 174, 22, 10, GLASS, GREY, 5) + O(150, 290, 34, GLASS, GREY); feet(b, 300, 300, 16);
    return scene([b], 300, 380, 300);
  };
  M.speaker = function () {
    function one(x) { var b = B(x, 0, -55, 110, 180, 110, 'k'); b.f.front = O(55, 60, 38, '#3A3F46', GREY) + O(55, 60, 14, '#2A2E34', GREY) + O(55, 132, 20, '#3A3F46', GREY); b.f.back = O(40, 130, 8, '#D66', GREY) + O(70, 130, 8, GLASS, GREY) + R(45, 40, 20, 30, 'none', GREY, 6); return b; }
    return scene([one(-150), one(40)], 300, 180, 110);
  };
  // The smart module: an ESP32 board screwed onto a slide-out tray.
  M.module = function () {
    var tray = B(-50, 0, -40, 100, 2, 80, 's'), lip = on(tray, 'front', -8, -22, 116, 30, 3, 's'), i;
    lip.f.front = screw(9, 15, 4.5) + screw(107, 15, 4.5) + T(58, 19, 7, 'SMART MODULE', 'middle', INK, 700);
    tray.f.top = R(6, 6, 88, 68, 'none', GREY);
    [[14, 12], [86, 12], [14, 62], [86, 62]].forEach(function (q) { knob(tray, 'top', q[0], q[1], 3.2, 6, 's'); });
    var pcb = B(-42, 8, -34, 84, 1.8, 62, 'c'); kid(tray, 'top', pcb);
    var s = [[6, 6], [78, 6], [6, 56], [78, 56]].map(function (q) { return screw(q[0], q[1], 3.2); }).join('');
    s += R(4, 14, 76, 3, 'none', '#6E8BFF') + lines(18, 4, 48, 3, 12, '#D6AA3C', true) + lines(18, 56, 48, 3, 12, '#D6AA3C', true);
    s += T(42, 52, 4.2, 'PLENTECH SMART MODULE · ESP32', 'middle', '#C9CED6', 600);
    pcb.f.top = s;
    var can = on(pcb, 'top', 22, 20, 26, 18, 3.2, 's'); can.f.top = T(13, 11, 5, 'ESP32', 'middle', INK, 700) + R(2, 2, 22, 14, 'none', GREY);
    var ant = on(pcb, 'top', 48, 20, 14, 18, 0.8, 'k'); ant.f.top = '<polyline points="2,16 2,3 5,3 5,13 8,13 8,3 11,3 11,16" fill="none" stroke="#D6AA3C"/>';
    on(pcb, 'top', 66, 22, 10, 9, 3.4, 's'); on(pcb, 'top', 8, 24, 9, 9, 2, 'k'); on(pcb, 'top', 66, 36, 8, 6, 1.6, 'k'); on(pcb, 'top', 10, 38, 6, 4, 1.4, 'y');
    for (i = 0; i < 2; i++) on(pcb, 'top', 26 + i * 18, 42, 14, 5, 6, 'k');
    return scene([tray], 116, 40, 86);
  };

  var API = { build: function (kind, p) { return (M[kind] || M.cube)(p || {}); }, kinds: Object.keys(M) };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else G.Models = API;
})(typeof window !== 'undefined' ? window : globalThis);
