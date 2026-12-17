/* Plentech product models, part 2: cleaning, ironing, benchtop, cooling, tech and the smart module. */
(function (G) {
  var Models = (typeof module !== 'undefined' && module.exports) ? require('./models.js') : G.Models, M = Models.M, h = Models.h;
  var tube = h.tube, B = h.B, C = h.C, E = h.E, RB = h.RB, kid = h.kid, on = h.on, knob = h.knob, fp = h.fp, L_ = h.L_, LP = h.LP, R = h.R, O = h.O, L = h.L, PG = h.PG, T = h.T, screw = h.screw, mark = h.mark, word = h.word, lines = h.lines, ico = h.ico, dialKnob = h.dialKnob, btn = h.btn, led = h.led, startBtn = h.startBtn, rear = h.rear, rearLabels = h.rearLabels, feet = h.feet, scene = h.scene, POINTER = h.POINTER;
  var INK = '#111111', BLUE = '#2440F0', LB = '#6E8BFF', GLASS = '#262C34', STEEL = '#C4C8CD', GREY = '#8A8A86', WH = '#FFFFFF', TANK = '#9DB2FF';
  function P(ax, x, y, z, prof, c, o) { var k = C(ax, x, y, z, prof[0][1], prof[prof.length - 1][0], c, o); k.prof = prof; return k; }
  function free(par, ch) { return kid(par, 'free', ch); }
  // ------------------------------------------------------------ cleaning
  function handleLoop(x, y, z, len, c) { // a D-shaped grip, standing up, seen from the side
    var g = RB(x - 17, y, z - 22, 34, len, 44, 15, 'x', c || 'k'); return g;
  }
  M.vacuum = function (p) {
    var sc;
    if (/Barrel/.test(p.name || '')) {
      var b = RB(-150, 46, -220, 300, 210, 440, 70, 'x', 'w'); sc = scene([b], 760, 980, 460);
      b.f.top = R(60, 120, 180, 220, INK, INK, 20) + word(150, 380, 17, INK, 'middle'); dialKnob(b, 'top', 150, 230, 36, 16);
      knob(b, 'front', 150, 120, 36, 34, 'k'); var hose = knob(b, 'front', 150, 120, 22, 150, 'd');
      free(b, C('x', 150, 136, -110, 92, 34, 'k', { f: { end: O(0, 0, 60, 'none', GREY) + O(0, 0, 20, STEEL, GREY) } })); free(b, C('x', -184, 136, -110, 92, 34, 'k', { f: { start: O(0, 0, 60, 'none', GREY) + O(0, 0, 20, STEEL, GREY) } }));
      knob(b, 'bottom', 150, 70, 26, 34, 'k'); free(b, RB(-60, 256, -150, 120, 26, 60, 12, 'z', 'k'));
      b.f.back = R(70, 50, 160, 100, 'none', GREY, 8) + lines(70, 50, 160, 100, 6, GREY) + O(150, 185, 10, GLASS, INK);
      var head = RB(250, 0, 40, 290, 36, 110, 16, 'y', 'k'), wand = C('y', 395, 36, 95, 15, 900, 's'); kid(head, 'top', wand);
      sc.items.push(head);
      LP(sc, 'Power dial', fp(b, 'top', 150, 230), 'top'); LP(sc, 'Hose socket, 32 mm', fp(b, 'front', 150, 120), 'front'); LP(sc, 'Bag door', fp(b, 'top', 150, 150), 'top'); LP(sc, 'Steel wand', [395, 600, 95]); LP(sc, 'Floor head', [395, 20, 95]); LP(sc, 'Exhaust filter', fp(b, 'back', 150, 100), 'back'); LP(sc, 'Power lead', fp(b, 'back', 150, 185), 'back');
      return sc;
    }
    var head = RB(-130, 0, -30, 260, 40, 120, 18, 'y', 'k'); head.f.top = R(20, 16, 220, 60, 'none', GREY, 10);
    sc = scene([head], 300, 1090, 320);
    var neck = kid(head, 'top', C('y', 0, 40, 40, 20, 40, 'k')), tube = kid(neck, 'end', C('y', 0, 80, 40, 15, 600, 's'));
    var bin = kid(tube, 'end', C('y', 0, 680, 40, 50, 170, 't')); free(bin, C('y', 0, 690, 40, 24, 140, 'b'));
    var motor = kid(bin, 'end', P('y', 0, 850, 40, [[0, 52], [80, 52], [110, 40], [118, 20]], 'k')); motor.f.end = mark(0, 0, 14);
    var grip = free(motor, handleLoop(0, 760, -90, 210)); free(motor, B(-15, 930, -90, 30, 30, 110, 'k')); free(motor, B(-15, 760, -90, 30, 30, 100, 'k'));
    var bat = free(grip, RB(-26, 680, -128, 52, 84, 76, 12, 'y', 'k')); bat.f.back = R(8, 30, 60, 10, BLUE, 'none', 5); bat.f.left = R(8, 30, 60, 10, BLUE, 'none', 5); bat.f.right = R(8, 30, 60, 10, BLUE, 'none', 5);
    free(grip, B(-8, 900, -66, 16, 26, 10, 'b'));
    LP(sc, 'Floor head', [0, 20, 40]); LP(sc, 'Tube', [0, 380, 40]); LP(sc, 'Washable bin', [0, 760, 40]); LP(sc, 'Motor', [0, 900, 40]); LP(sc, 'Clip-out battery', [0, 720, -128]); LP(sc, 'Power switch', [0, 912, -66]); LP(sc, 'Handle', [0, 860, -100]);
    return sc;
  };
  M.steammop = function (p) {
    var HP = [[-150, -72], [-150, 6], [-112, 60], [-50, 92], [50, 92], [112, 60], [150, 6], [150, -72], [128, -92], [-128, -92]], rot = /Rotary/.test(p.name || ''), head = rot ? RB(-170, 22, -100, 340, 44, 200, 60, 'y', 'k') : E(HP, 'y', 10, 30, 'k', { smooth: 1, taper: .9 }), sc = scene([head], 360, 1200, 320), TOP = rot ? 'top' : 'end';
    if (rot) { kid(head, 'bottom', C('y', -86, 0, 6, 82, 22, 'p')); kid(head, 'bottom', C('y', 86, 0, 6, 82, 22, 'p')); head.f.top = O(84, 106, 60, 'none', GREY) + O(256, 106, 60, 'none', GREY); }
    else { kid(head, 'start', E(HP.map(function (q) { return [q[0] * 1.03, q[1] * 1.03]; }), 'y', 0, 10, 'p', { smooth: 1 })); head.f.end = O(0, -30, 26, 'none', GREY); }
    var hy = rot ? 66 : 40, neck = kid(head, TOP, C('y', 0, hy, -20, 20, 46, 'k'));
    var bod = kid(neck, 'end', P('y', 0, hy + 46, -20, [[0, 24], [30, 46], [230, 50], [290, 40], [310, 22]], 'w'));
    bod.dec = [{ o: [-26, hy + 46 + 250, 31], u: [1, 0, 0], v: [0, -1, 0], n: [0, 0, 1], s: R(0, 0, 52, 170, TANK, INK, 22) + L(0, 70, 52, 70, WH) + mark(26, 205, 11) }];
    var pole = kid(bod, 'end', C('y', 0, hy + 356, -20, 13, 520, 's'));
    var grip = kid(pole, 'end', RB(-17, hy + 876, -62, 34, 150, 84, 17, 'x', 'k', { rot: ['x', 14, [0, hy + 876, -20]] })); free(grip, B(-8, hy + 900, 22, 16, 30, 10, 'b'));
    var dk = free(bod, C('x', 46, hy + 240, -20, 20, 12, 's')); dk.f.end = POINTER(20);
    LP(sc, rot ? 'Two spinning pads' : 'Washable pad', [rot ? -86 : -110, 8, 60]); LP(sc, 'Mop head', [100, hy, 50]); LP(sc, 'Water tank (lifts out)', [0, hy + 200, 31], 'front'); LP(sc, 'Steam dial', [58, hy + 240, -20]); LP(sc, 'Steel pole', [0, hy + 620, -20]); LP(sc, 'Handle and steam trigger', [0, hy + 930, 0]);
    return sc;
  };
  var IRON = [[-140, 0], [-112, 22], [-72, 44], [-10, 58], [70, 60], [130, 54], [140, 40], [140, -40], [130, -54], [70, -60], [-10, -58], [-72, -44], [-112, -22]];
  M.iron = function () {
    var sole = E(IRON, 'y', 0, 5, 's', { smooth: 1 }), sc = scene([sole], 470, 200, 150, { foot: [50, 10, 230, 80] }), sk = function (k) { return IRON.map(function (q) { return [30 + (q[0] - 30) * k, q[1] * k]; }); };
    var skirt = kid(sole, 'end', E(sk(.97), 'y', 5, 28, 'w', { smooth: 1, taper: .9, tc: [40, 0] }));
    // water tank at the front, heel at the back, and a handle across the top: a closed loop, like a modern iron
    var tank = free(skirt, E([[-106, 33], [-4, 33], [-16, 96], [-40, 118], [-70, 112], [-96, 78]], 'z', -30, 60, 't', { smooth: 1 }));
    free(tank, E([[-100, 35], [-10, 35], [-18, 76], [-92, 72]], 'z', -27, 54, 'l', { smooth: 1 }));
    var heel = free(skirt, E([[58, 33], [136, 33], [144, 84], [132, 150], [104, 160], [82, 138], [66, 84]], 'z', -34, 68, 'w', { smooth: 1 }));
    var rot = ['z', 13, [-62, 124, 0]], grip = free(skirt, RB(-62, 108, -18, 184, 34, 36, 16, 'x', 'k', { rot: rot }));
    free(grip, B(-40, 142, -9, 22, 5, 18, 'b')); free(grip, B(-12, 142, -9, 22, 5, 18, 's'));
    var d = kid(skirt, 'end', C('y', 28, 33, 0, 23, 13, 's')); d.f.end = POINTER(23);
    free(skirt, C('x', -132, 36, 0, 5, 12, 'k'));
    free(heel, P('x', 140, 118, 0, [[0, 9], [8, 14], [18, 10]], 'k'));
    tube([[156, 118, 0], [184, 140, 4], [206, 132, 12], [226, 96, 22], [238, 46, 32], [256, 8, 42], [320, 6, 60]], 5, 'k').forEach(function (t) { sc.items.push(t); });
    LP(sc, 'Steel soleplate', [-120, 2, 20]); LP(sc, 'Water tank', [-60, 70, 30], 'front'); LP(sc, 'Temperature dial', [28, 46, 0], 'top'); LP(sc, 'Steam and spray buttons', [-20, 152, 0], 'top'); LP(sc, 'Soft-grip handle', [50, 158, 0], 'top'); LP(sc, 'Heel rest', [140, 60, 0]); LP(sc, 'Swivel cord, replaceable', [215, 120, 16]); LP(sc, 'Spray nozzle', [-138, 36, 0]);
    return sc;
  };
  M.steamer = function () {
    var base = RB(-150, 0, -115, 300, 110, 230, 58, 'y', 'w'), sc = scene([base], 620, 1560, 320);
    base.f.front = mark(70, 62, 13); var d = free(base, C('z', 80, 56, 115, 24, 12, 's')); d.f.end = POINTER(24);
    var tank = kid(base, 'top', RB(-104, 110, -88, 208, 210, 176, 46, 'y', 't')); free(tank, RB(-98, 114, -82, 196, 130, 164, 42, 'y', 'l'));
    var cap = kid(tank, 'top', RB(-100, 320, -84, 200, 16, 168, 44, 'y', 'k')); kid(cap, 'top', RB(-40, 336, -14, 80, 12, 28, 10, 'y', 'k'));
    var p1 = kid(base, 'top', C('y', -126, 110, -86, 14, 720, 's')), col = kid(p1, 'end', C('y', -126, 830, -86, 18, 34, 'k')), p2 = kid(col, 'end', C('y', -126, 864, -86, 11, 600, 's'));
    var topY = 1464, hub = kid(p2, 'end', RB(-146, topY, -98, 40, 30, 24, 8, 'z', 'k'));
    free(hub, RB(-126, topY + 6, -93, 200, 12, 14, 6, 'x', 's', { rot: ['z', -13, [-126, topY + 12, -86]] })); free(hub, RB(-326, topY + 6, -93, 200, 12, 14, 6, 'x', 's', { rot: ['z', 13, [-126, topY + 12, -86]] }));
    kid(hub, 'top', C('y', -126, topY + 30, -86, 5, 44, 's'));
    var hd = free(p2, RB(-112, 1150, -72, 74, 150, 46, 20, 'y', 'k')); hd.f.front = R(12, 14, 50, 46, '#3A3D42', '#6B6F76', 8) + lines(12, 14, 50, 46, 5, '#6B6F76') + R(26, 96, 22, 30, BLUE, WH, 6);
    tube([[96, 112, 30], [150, 380, 60], [170, 680, 50], [140, 940, 10], [40, 1090, -30], [-74, 1150, -50]], 13, 'd').forEach(function (t) { sc.items.push(t); });
    LP(sc, 'Water tank (lifts off)', [-104, 230, 60]); LP(sc, 'Filler cap', [0, 348, 0], 'top'); LP(sc, 'Heat dial', [80, 56, 128], 'front'); LP(sc, 'Telescopic pole', [-126, 600, -86]); LP(sc, 'Hanger', [40, topY - 20, -86]); LP(sc, 'Steam head', [-75, 1260, -26], 'front'); LP(sc, 'Steam trigger', [-75, 1190, -26], 'front'); LP(sc, 'Hose', [165, 600, 54]);
    return sc;
  };
  // ------------------------------------------------------------ benchtop
  M.kettle = function (p) {
    var k = (p.n || 1.7) < 1.4 ? .82 : 1, glass = /glass/.test(p.name || ''), r = 80 * k, H = 205 * k;
    var base = P('y', 0, 0, 0, [[0, r + 6], [14, r + 6], [22, r - 2]], 'k'), sc = scene([base], 280 * k, 280 * k, 190 * k);
    var pot;
    if (glass) { var ring = kid(base, 'end', C('y', 0, 22, 0, r - 1, 16 * k, 'k')), water = kid(ring, 'end', P('y', 0, 22 + 16 * k, 0, [[0, r], [H * .55, r - 4 * k]], 'l')); pot = kid(water, 'end', P('y', 0, 22 + 16 * k + H * .55, 0, [[0, r - 4 * k], [H * .35, r - 8 * k], [H * .4, r - 16 * k]], 't')); ring.dec = [{ o: [-r, 22 + 14 * k, r * .1], u: [1, 0, 0], v: [0, -1, 0], n: [0, 0, 1], s: R(r * .3, 4, r * 1.4, 4, LB, 'none', 2) }]; }
    else pot = kid(base, 'end', P('y', 0, 22, 0, [[0, r], [H * .75, r - 6 * k], [H * .95, r - 10 * k], [H, r - 18 * k]], 's'));
    var topY = glass ? 22 + 16 * k + H * .95 : 22 + H, lr = r - 18 * k;
    var lid = kid(pot, 'end', P('y', 0, topY, 0, [[0, lr], [8 * k, lr - 4], [16 * k, lr * .45]], 'k')); kid(lid, 'end', C('y', 0, topY + 16 * k, 0, 13 * k, 14 * k, 'k'));
    var hx = r + 30 * k, grip = free(pot, RB(hx, 50 * k, -13 * k, 24 * k, H * .78, 26 * k, 10 * k, 'z', 'k'));
    free(pot, B(r - 12 * k, 50 * k + H * .68, -11 * k, 46 * k, 20 * k, 22 * k, 'k')); free(pot, B(r - 8 * k, 50 * k, -11 * k, 42 * k, 20 * k, 22 * k, 'k'));
    free(pot, E([[-r + 2 * k, topY - 2 * k], [-r + 26 * k, topY - 2 * k], [-r + 26 * k, topY - 22 * k]], 'z', -13 * k, 26 * k, glass ? 't' : 's'));
    free(grip, B(hx + 4 * k, 50 * k + H * .78, -8 * k, 16 * k, 6 * k, 16 * k, 'b'));
    LP(sc, 'Lid', [0, topY + 12 * k, 0], 'top'); LP(sc, 'Spout', [-r + 8 * k, topY - 8 * k, 0]); LP(sc, 'Handle', [hx + 12 * k, H * .6, 0]); LP(sc, 'On and off switch', [hx + 12 * k, 56 * k + H * .78, 0], 'top');
    LP(sc, glass ? 'Glass, with level marks' : 'Steel body', [-r * .3, H * .5, r * .9]); if (glass) LP(sc, 'Light ring', [0, 30 * k, r]); LP(sc, 'Base (module plate underneath)', [0, 8, r + 4]);
    return sc;
  };
  M.toaster = function (p) {
    var four = /4-slice/.test(p.name || ''), W = four ? 390 : 290, H = 190, D = 180, b = RB(-W / 2, 14, -D / 2, W, H - 14, D, 34, 'y', 's'), sc = scene([b], W, H, D), n = four ? 4 : 2, s = '', i;
    kid(b, 'bottom', RB(-W / 2 + 8, 0, -D / 2 + 8, W - 16, 14, D - 16, 28, 'y', 'k'));
    if (four) for (i = 0; i < n; i++) s += R(44 + i * ((W - 88) / n), 36, (W - 88) / n - 14, 34, GLASS, INK, 8) + R(44 + i * ((W - 88) / n), 110, (W - 88) / n - 14, 34, GLASS, INK, 8);
    else s = R(46, 40, W - 92, 34, GLASS, INK, 8) + R(46, 106, W - 92, 34, GLASS, INK, 8);
    b.f.top = s; b.f.front = word(40, H - 44, 15); b.f.right = R(D / 2 - 12, 96, 24, 62, GLASS, INK, 6);
    dialKnob(b, 'right', D / 2, 60, 18, 14); on(b, 'right', D / 2 - 22, 104, 44, 16, 26, 'k');
    b.f.back = R(60, H - 50, W - 120, 14, 'none', GREY, 4);
    LP(sc, 'Wide, long slots', fp(b, 'top', W / 2, 57), 'top'); LP(sc, 'Browning dial', fp(b, 'right', D / 2, 60), 'right'); LP(sc, 'Lever', fp(b, 'right', D / 2, 112), 'right'); LP(sc, 'Crumb tray', fp(b, 'back', W / 2, H - 42), 'back');
    return sc;
  };
  M.sandwichpress = function () {
    var W = 320, D = 280, lo = RB(-W / 2, 8, -D / 2, W, 56, D, 30, 'y', 'k'), sc = scene([lo], W, 130, D + 50), up = kid(lo, 'top', RB(-W / 2, 68, -D / 2, W, 54, D, 30, 'y', 's'));
    up.f.top = word(W / 2, D / 2 + 8, 24, INK, 'middle'); on(up, 'front', W / 2 - 100, 14, 200, 20, 44, 'k');
    lo.f.front = O(W - 70, 30, 7, LB, INK) + O(W - 46, 30, 7, '#D66', INK); feet(lo, W, D, 10);
    LP(sc, 'Handle', fp(up, 'front', W / 2, 24), 'front'); LP(sc, 'Ready light', fp(lo, 'front', W - 70, 30), 'front'); LP(sc, 'Floating hinge', [0, 70, -D / 2]); LP(sc, 'Flat non-stick plates', [-W / 2, 66, 0]);
    return sc;
  };
  M.ricecooker = function (p) {
    var slow = /slow/.test(p.name || ''), n = p.n || 6, r = slow ? 118 + n * 9 : 95 + n * 5, hh = slow ? 140 + n * 6 : 150 + n * 6;
    var foot = C('y', 0, 0, 0, r - 14, 12, 'k'), sc = scene([foot], 2 * r + 80, hh + 90, 2 * r + 30);
    var pot = kid(foot, 'end', P('y', 0, 12, 0, [[0, r - 8], [16, r], [hh - 14, r], [hh, r - 4]], slow ? 's' : 'w'));
    var lid = kid(pot, 'end', P('y', 0, 12 + hh, 0, slow ? [[0, r - 2], [10, r - 6], [30, r * .55], [38, r * .2]] : [[0, r - 4], [14, r - 8], [30, r * .6], [36, r * .25]], slow ? 't' : 'w'));
    kid(lid, 'end', P('y', 0, 12 + hh + (slow ? 38 : 36), 0, [[0, 14], [10, 22], [22, 20]], 'k'));
    var pan = free(pot, RB(-62, 34, r - 16, 124, slow ? 78 : 92, 24, 10, 'z', 'k'));
    if (slow) { pan.f.front = T(62, 70, 7.5, 'OFF · LOW · HIGH · WARM', 'middle', WH, 600); dialKnob(pan, 'front', 62, 34, 19, 14); LP(sc, 'Dial', fp(pan, 'front', 62, 34), 'front'); }
    else { pan.f.front = T(62, 18, 8, 'COOK', 'middle', WH, 600) + O(30, 15, 4, LB, 'none') + T(62, 84, 8, 'WARM', 'middle', WH, 600) + O(30, 81, 4, '#D66', 'none'); on(pan, 'front', 44, 30, 36, 38, 16, 's'); LP(sc, 'Cook lever', fp(pan, 'front', 62, 49), 'front'); }
    free(pot, RB(-r - 30, 12 + hh * .62, -34, 36, 20, 68, 9, 'y', 'k')); free(pot, RB(r - 6, 12 + hh * .62, -34, 36, 20, 68, 9, 'y', 'k'));
    LP(sc, slow ? 'Glass lid' : 'Lid', [0, 12 + hh + 24, r * .4], 'top'); LP(sc, slow ? 'Ceramic pot (lifts out)' : 'Inner pot (lifts out)', [-r * .7, 12 + hh - 6, r * .6]); LP(sc, 'Carry handle', [-r - 14, 12 + hh * .68, 0]);
    return sc;
  };
  M.airfryer = function (p) {
    var n = p.n || 5, W = 240 + n * 14, H = 280 + n * 12, D = 290 + n * 14, b = RB(-W / 2, 10, -D / 2, W, H - 10, D, 46, 'y', 'k'), sc = scene([b], W, H, D + 90);
    b.f.front = ico('hot', W * .3 - 34, 60, 13, WH) + ico('timer', W * .7 + 34, 60, 13, WH) + L(46, 108, W - 46, 108, '#55595F');
    dialKnob(b, 'front', W * .3, 60, 22, 18); dialKnob(b, 'front', W * .7, 60, 22, 18);
    var dr = on(b, 'front', 40, 120, W - 80, H - 160, 10, 'k'), hd = RB(-22, 10 + (H - 160) * .3 + 30, D / 2 + 10, 44, 86, 70, 14, 'x', 's'); kid(dr, 'front', hd);
    b.f.top = mark(W / 2, D / 2, 20); b.f.back = R(W * .25, 50, W * .5, 100, 'none', '#55595F', 8) + lines(W * .25, 50, W * .5, 100, 7, '#55595F') + O(60, H - 50, 8, GLASS, GREY); feet(b, W, D, 12);
    LP(sc, 'Temperature dial', fp(b, 'front', W * .3, 60), 'front'); LP(sc, 'Time dial', fp(b, 'front', W * .7, 60), 'front'); LP(sc, 'Drawer and basket', fp(b, 'front', W * .75, H * .7), 'front'); LP(sc, 'Handle', [0, H * .45, D / 2 + 80]); LP(sc, 'Air outlet', fp(b, 'back', W / 2, 100), 'back');
    sc.ctl = [-W / 2 - 10, -H - 10, W + 20, 130]; return sc;
  };
  // ------------------------------------------------------------ cooling
  M.splitsystem = function (p) {
    var k = p.n || 3.5, W = 760 + k * 40, inn = RB(-W / 2, 900, -110, W, 290, 220, 44, 'x', 'w'), sc = scene([], W, 1190, 320);
    inn.f.front = L(20, 200, W - 20, 200, GREY) + mark(W - 50, 60, 13) + R(W - 170, 150, 70, 26, '#0E1014', GREY, 4) + T(W - 135, 169, 15, '24°', 'middle', LB, 600);
    inn.f.bottom = R(40, 40, W - 80, 90, GLASS, INK, 8) + lines(40, 40, W - 80, 90, 3, '#59616B'); inn.f.top = R(40, 40, W - 80, 130, 'none', GREY, 6) + lines(40, 40, W - 80, 130, 8, GREY);
    inn.f.right = R(50, 60, 120, 44, STEEL, INK, 3) + screw(62, 82, 5) + screw(158, 82, 5);
    var OW = 720 + k * 30, OH = 500 + k * 20, out = B(-OW / 2, 0, -150, OW, OH, 300, 'w'), cx = OW * .4, r = OH * .38;
    out.f.front = O(cx, OH / 2, r, GLASS, INK) + [.85, .7, .55, .4, .25].map(function (t) { return O(cx, OH / 2, r * t, 'none', '#59616B'); }).join('') + L(cx - r, OH / 2, cx + r, OH / 2, '#59616B') + L(cx, OH / 2 - r, cx, OH / 2 + r, '#59616B') + O(cx, OH / 2, r * .14, STEEL, INK) + word(OW - 150, 50, 22) + L(OW * .78, 80, OW * .78, OH - 30, GREY);
    out.f.back = lines(30, 30, OW - 60, OH - 60, 26, GREY, true) + R(30, 30, OW - 60, OH - 60, 'none', GREY, 4); out.f.right = R(60, OH - 200, 180, 150, STEEL, INK, 4) + screw(76, OH - 184) + screw(224, OH - 184) + O(120, OH - 90, 12, GLASS, INK) + O(170, OH - 90, 12, GLASS, INK);
    knob(out, 'bottom', 80, 150, 30, 30, 'k'); knob(out, 'bottom', OW - 80, 150, 30, 30, 'k');
    sc.items = [out, inn]; sc.foot = [0, 0, OW / 2, 150];
    L_(sc, 'Indoor unit', inn, 'front', W * .3, 90); L_(sc, 'Screen', inn, 'front', W - 135, 163); L_(sc, 'Louvre', inn, 'front', W / 2, 240); L_(sc, 'Smart module tray', inn, 'right', 110, 82); L_(sc, 'Filters, under the lid', inn, 'top', W / 2, 100);
    L_(sc, 'Outdoor unit', out, 'front', OW * .88, OH * .4); L_(sc, 'Fan', out, 'front', cx, OH / 2); L_(sc, 'Coated coil', out, 'back', OW / 2, OH / 2); L_(sc, 'Pipe and power connections', out, 'right', 145, OH - 90);
    return sc;
  };
  M.ceilingfan = function (p) {
    var Rr = (p.n || 132) * 5, rod = C('y', 0, 150, 0, 15, 250, 's'), sc = scene([rod], 2 * Rr, 440, 2 * Rr, { noShadow: 1 }), i;
    kid(rod, 'end', P('y', 0, 400, 0, [[0, 30], [10, 62], [34, 66]], 'w'));
    var hub = kid(rod, 'start', P('y', 0, 86, 0, [[0, 70], [12, 110], [52, 114], [64, 80]], 'w'));
    kid(hub, 'start', P('y', 0, 60, 0, [[0, 30], [10, 66], [26, 78]], 'p'));
    for (i = 0; i < 3; i++) free(hub, E([[95, -48], [Rr - 30, -66], [Rr, -40], [Rr, 40], [Rr - 30, 66], [95, 48]], 'y', 112, 9, 'w', { smooth: 0, rot: ['y', i * 120 + 18, [0, 0, 0]] }));
    LP(sc, 'Steel blades', [Rr * .6 * Math.cos(-.31), 121, Rr * .6 * Math.sin(.31)], 'top'); LP(sc, 'Motor', [0, 120, 110]); LP(sc, 'Light (standard globe)', [0, 66, 60]); LP(sc, 'Downrod', [0, 280, 0]); LP(sc, 'Ceiling cup', [0, 420, 60]);
    return sc;
  };
  M.pedestalfan = function (p) {
    var cm = p.n || 40, big = cm > 50, r = cm * 5 + 12, wall = /Wall/.test((p.opt || {}).Mount || ''), sc = scene([], 2 * r + 30, 0, 480), top, items = [], headY;
    function head(y, z) {
      var piv = RB(-34, y - 40, z - 40, 68, 90, 80, 22, 'x', 'k');
      var motor = kid(piv, 'back', P('z', 0, y + 20, z - 150, [[0, 40], [30, 70], [110, 74]], 'k'));
      var cage = kid(piv, 'front', P('z', 0, y + 20, z + 40, [[0, r * .72], [16, r], [70, r], [96, r * .86]], 'p')), s = '', i, R2 = r * .86;
      for (i = 1; i <= 4; i++) s += O(0, 0, R2 * i / 4.2, 'none', GREY);
      for (i = 0; i < 24; i++) { var a = i / 24 * 2 * Math.PI; s += L(Math.cos(a) * R2 * .2, Math.sin(a) * R2 * .2, Math.cos(a) * R2 * .99, Math.sin(a) * R2 * .99, GREY); }
      for (i = 0; i < 3; i++) s += '<path d="M0 ' + (-R2 * .16) + ' C' + (R2 * .5) + ' ' + (-R2 * .3) + ' ' + (R2 * .5) + ' ' + (-R2 * .9) + ' ' + (-R2 * .05) + ' ' + (-R2 * .88) + ' C' + (-R2 * .3) + ' ' + (-R2 * .6) + ' ' + (-R2 * .2) + ' ' + (-R2 * .3) + ' 0 ' + (-R2 * .16) + 'Z" fill="#6E8BFF" fill-opacity=".5" stroke="#5670D8" transform="rotate(' + (i * 120 + 20) + ')"/>';
      cage.f.end = s + mark(0, 0, R2 * .17); cage.f.start = O(0, 0, r * .9, 'none', GREY);
      LP(sc, 'Guard (unclips)', [r * .7, y + 20 + r * .7, z + 110], 'front'); LP(sc, 'Blades', [-r * .4, y + 20 + r * .3, z + 136], 'front'); LP(sc, 'Motor', [0, y + 50, z - 100]); LP(sc, 'Tilt pivot', [36, y, z]);
      return piv;
    }
    if (wall) {
      var plate = RB(-80, 300, -260, 160, 220, 16, 20, 'z', 's'); plate.f.front = screw(30, 30) + screw(130, 30) + screw(30, 190) + screw(130, 190);
      var arm = kid(plate, 'front', C('z', 0, 410, -244, 20, 150, 'k')); items.push(plate, head(410, -54)); headY = 410;
      LP(sc, 'Wall plate', [-60, 330, -244], 'front'); LP(sc, 'Wall arm', [0, 430, -170]); sc.noShadow = 1;
    } else {
      var lo = big ? 620 : 430, up = big ? 520 : 430, br = big ? 250 : 210;
      var base = P('y', 0, 0, 0, [[0, br], [12, br], [26, br * .45], [34, 34]], 'k'); items.push(base); sc.foot = [0, 0, br, br];
      var p1 = kid(base, 'end', C('y', 0, 34, 0, 19, lo, 's')), col = kid(p1, 'end', C('y', 0, 34 + lo, 0, 25, 34, 'k')), p2 = kid(col, 'end', C('y', 0, 68 + lo, 0, 15, up, 's'));
      headY = 68 + lo + up + 40; var hd = head(headY, 0); kid(p2, 'end', hd);
      var cb = free(p1, RB(-30, lo - 120, 10, 60, 130, 26, 10, 'z', 'k')); cb.f.front = [0, 1, 2, 3].map(function (i) { return R(14, 12 + i * 28, 32, 20, i === 3 ? '#2A45C8' : '#3A3D42', '#6B6F76', 4) + T(30, 26 + i * 28, 8, ['0', '1', '2', '3'][i], 'middle', WH, 700); }).join('');
      LP(sc, 'Speed buttons', [0, lo - 60, 36], 'front'); LP(sc, big ? 'Height clamp' : 'Unscrews here for desk height', [0, 50 + lo, 26]); LP(sc, 'Weighted base', [br * .6, 14, br * .5]);
      if (p.extra) { base.dec = [{ o: [-10, 22, br * .52], u: [1, 0, 0], v: [0, -.3, 1], n: [0, 1, .3], s: O(10, 0, 7, '#7A1F1F', GREY) }]; var rem = RB(br + 40, 0, -40, 44, 12, 120, 16, 'y', 'w'); rem.f.top = O(22, 22, 8, BLUE, INK) + [0, 1, 2, 3].map(function (i) { return O(22, 46 + i * 20, 7, STEEL, INK); }).join(''); items.push(rem); LP(sc, 'Remote', [br + 62, 12, 20], 'top'); LP(sc, 'Remote sensor', [0, 22, br * .52]); }
    }
    sc.items = items; sc.box = [2 * r + 30, headY + r + 20, 480]; return sc;
  };
  M.dehumidifier = function (p) {
    var n = p.n || 20, mini = n < 5, dims = mini ? [170, 280, 130] : n < 15 ? [300, 480, 220] : n < 25 ? [340, 540, 250] : [400, 640, 290], W = dims[0], H = dims[1], D = dims[2];
    var b = RB(-W / 2, mini ? 0 : 16, -D / 2, W, H - (mini ? 0 : 16), D, mini ? 30 : 40, 'y', 'w'), sc = scene([b], W, H, D), hh = H - (mini ? 0 : 16);
    b.f.front = R(W * .14, 34, W * .72, hh * .36, 'none', GREY, 10) + lines(W * .14, 34, W * .72, hh * .36, mini ? 7 : 12, GREY) + mark(W * .82, hh * .49, mini ? 9 : 13) + R(W * .12, hh * .58, W * .76, hh * .34, '#F4F6F8', INK, 12) + R(W * .38, hh * .64, W * .24, hh * .22, TANK, INK, 8);
    if (mini) { b.f.top = O(W / 2, D / 2, 16, BLUE, INK) + ico('start', W / 2 + 1, D / 2, 16, WH); LP(sc, 'On and off button', fp(b, 'top', W / 2, D / 2), 'top'); }
    else { b.f.top = R(W * .12, 22, W * .5, 30, '#0E1014', GREY, 5) + T(W * .58, 44, 16, '55%', 'end', LB, 600) + R(W * .1, D - 46, W * .8, 22, GLASS, INK, 8); dialKnob(b, 'top', W * .8, 40, 22, 14); LP(sc, 'Screen and dryness dial', fp(b, 'top', W * .6, 40), 'top'); LP(sc, 'Carry handle', fp(b, 'top', W / 2, D - 35), 'top'); feet(b, W, D, 20); }
    b.f.back = mini ? R(W * .2, 40, W * .6, 90, 'none', GREY, 8) + lines(W * .2, 40, W * .6, 90, 6, GREY) + O(W / 2, H - 40, 8, GLASS, GREY) : rear(W, hh, { m: 1, vents: 2 });
    if (!mini) rearLabels(sc, b, W, hh, { m: 1 });
    LP(sc, 'Air inlet', fp(b, 'front', W / 2, hh * .2), 'front'); LP(sc, 'Water tank', fp(b, 'front', W / 2, hh * .75), 'front');
    if (!mini) { sc.ctl = [-W / 2 - 10, -D / 2 - 10, W + 20, D + 20]; sc.ctlView = 'top'; }
    return sc;
  };
  // ------------------------------------------------------------ tech
  var PORTS = [['HDMI 1', 34, 14, 2], ['HDMI 2', 34, 14, 2], ['DisplayPort 1', 34, 14, 4], ['DisplayPort 2', 34, 14, 4], ['USB-C', 22, 10, 5]];
  function ports(sc, b, x, y) { var s = '', cx = x; PORTS.forEach(function (q) { s += R(cx, y + (14 - q[2]) / 2, q[1], q[2], GLASS, GREY, q[3]); L_(sc, q[0], b, 'back', cx + q[1] / 2, y + 7); cx += q[1] + 12; }); return s; }
  function screen(W, H, bez) { return R(bez, bez, W - 2 * bez, H - 2 * bez - 6, '#171B22', '#000', 3) + PG([[W * .55, bez], [W * .78, bez], [W * .42, H - bez - 6], [W * .19, H - bez - 6]], 'rgba(255,255,255,.05)', 'none') + O(W / 2, H - bez / 2 - 3, 2.5, LB, 'none'); }
  function wallMount(sc, items, cy, z, swivel, vesa) {
    if (swivel) {
      var wp = RB(-80, cy - 150, z - 300, 160, 300, 14, 16, 'z', 's'); wp.f.front = screw(24, 24) + screw(136, 24) + screw(24, 276) + screw(136, 276);
      var a1 = kid(wp, 'front', B(-22, cy - 22, z - 286, 44, 44, 150, 'k', { rot: ['y', 28, [0, cy, z - 286]] })), a2 = B(-22, cy - 22, z - 170, 44, 44, 150, 'k', { rot: ['y', -24, [0, cy, z - 20]] });
      var hp = RB(-vesa * .8, cy - vesa * .8, z - 26, vesa * 1.6, vesa * 1.6, 26, 12, 'z', 's'); items.unshift(wp, a2, hp);
      LP(sc, 'Wall plate', [-60, cy + 100, z - 286]); LP(sc, 'Swivel arm', [40, cy, z - 200]);
    } else { var pl = RB(-vesa * 1.3, cy - vesa * .9, z - 30, vesa * 2.6, vesa * 1.8, 30, 12, 'z', 's'); pl.f.back = screw(30, 30) + screw(vesa * 2.6 - 30, 30) + screw(30, vesa * 1.8 - 30) + screw(vesa * 2.6 - 30, vesa * 1.8 - 30); items.unshift(pl); LP(sc, 'Fixed wall bracket', [vesa, cy, z - 30]); }
  }
  M.tv = function (p) {
    var inch = p.n || 55, W = Math.round(inch * 22.14 + 14), H = Math.round(inch * 12.45 + 20), Y = 76, mount = (p.opt || {})['Feet or wall bracket'] || 'Feet', b = RB(-W / 2, Y, -15, W, H, 30, 8, 'z', 'k'), sc = scene([b], W, H + Y, 300);
    b.f.front = screen(W, H, 7);
    b.f.back = R(W * .25, H * .3, W * .5, H * .5, 'none', GREY, 8) + screw(W * .25 + 16, H * .3 + 16) + screw(W * .75 - 16, H * .3 + 16) + screw(W * .25 + 16, H * .8 - 16) + screw(W * .75 - 16, H * .8 - 16) +
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(function (q) { return O(W / 2 + q[0] * 100, H * .5 + q[1] * 100, 7, STEEL, GREY); }).join('') + ports(sc, b, W * .25 + 30, H * .8 - 60) + R(W * .08, H * .12, 150, 110, 'none', GREY, 8) + O(W * .86, H - 40, 9, GLASS, GREY) + word(W - 150, 50, 22, '#8A8A86');
    L_(sc, 'VESA mount holes', b, 'back', W / 2 + 100, H * .5 - 100); L_(sc, 'TV box clips here', b, 'back', W * .08 + 75, H * .12 + 55); L_(sc, 'Power and main boards', b, 'back', W * .5, H * .36); L_(sc, 'Power lead', b, 'back', W * .86, H - 40);
    L_(sc, 'Screen', b, 'front', W / 2, H * .4); L_(sc, 'Power light and remote sensor', b, 'front', W / 2, H - 6);
    if (mount === 'Feet') { [W * .14, W * .86 - 26].forEach(function (u) { kid(b, 'bottom', E([[-135, 0], [135, 0], [14, Y], [-14, Y]], 'x', -W / 2 + u, 26, 'k')); }); LP(sc, 'Feet', [-W / 2 + W * .14 + 13, 10, 100]); }
    else { wallMount(sc, sc.items, Y + H / 2, -15, /Swivel/.test(mount), 100); sc.noShadow = 1; }
    sc.foot = [0, 0, W * .46, 135]; return sc;
  };
  M.monitor = function (p) {
    var inch = p.n || 27, wide = inch > 30, W = Math.round(inch * (wide ? 23.4 : 22.14) + 12), H = Math.round(inch * (wide ? 9.8 : 12.45) + 18), Y = 110, mount = (p.opt || {})['Stand or mount'] || 'Desk stand', sc = scene([], W, H + Y, 260), items = [], b, i;
    if (wide) {
      var Rr = 1800, n = 11, w = W / n; b = B(-W / 2, Y, -14, W, H, 28, 'k');
      for (i = 0; i < n; i++) { var x = -W / 2 + (i + .5) * w, th = x / Rr, seg = B(x - w / 2 - .6, Y, Rr * (1 - Math.cos(th)) - 14, w + 1.2, H, 28, 'k', { ns: 1, rot: ['y', -th * 180 / Math.PI, [x, 0, Rr * (1 - Math.cos(th))]] }); seg.f.front = R(i ? 0 : 7, 7, w + 1.2 - (i === 0 || i === n - 1 ? 7 : 0), H - 20, '#171B22', '#171B22'); items.push(seg); }
      LP(sc, 'Curved screen', [0, Y + H * .6, 0], 'front'); LP(sc, 'Ports', [0, Y + 50, -14], 'back'); LP(sc, 'Push buttons', [-W / 2 + 80, Y + 30, 30], 'back'); LP(sc, 'VESA mount holes', [50, Y + H * .55, -14], 'back');
    } else {
      b = RB(-W / 2, Y, -14, W, H, 28, 8, 'z', 'k'); b.f.front = screen(W, H, 6);
      b.f.back = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(function (q) { return O(W / 2 + q[0] * 50, H * .45 + q[1] * 50, 6, STEEL, GREY); }).join('') + ports(sc, b, W / 2 - 110, H - 56) + word(40, 50, 18, '#8A8A86') + [0, 1, 2, 3].map(function (i) { return R(W - 60 - i * 34, H - 40, 26, 18, '#3A3D42', '#6B6F76', 6); }).join('');
      L_(sc, 'Push buttons you can feel', b, 'back', W - 111, H - 31); L_(sc, 'VESA mount holes', b, 'back', W / 2 + 50, H * .45 - 50); L_(sc, 'Screen', b, 'front', W / 2, H * .4); items.push(b);
    }
    var cy = Y + H * .55;
    if (mount === 'Desk stand') {
      var base = RB(-125, 0, -150, 250, 10, 210, 40, 'y', 'k'), neck = kid(base, 'top', RB(-24, 10, -112, 48, cy - 10 + 40, 20, 8, 'y', 'k', { rot: ['x', 5, [0, 10, -102]] }));
      kid(neck, 'front', RB(-45, cy - 45, -92, 90, 90, 76, 10, 'z', 'k')); items.unshift(base); LP(sc, 'Stand: up, down, tilt, swivel', [0, cy * .5, -100]); LP(sc, 'Base', [90, 10, 30], 'top');
    } else if (mount === 'Swivel arm') {
      var clamp = RB(-40, 0, -260, 80, 14, 110, 12, 'y', 'k'), post = kid(clamp, 'top', C('y', 0, 14, -210, 18, cy + 20, 's'));
      var a1 = free(post, B(-18, cy - 18, -210, 36, 36, 120, 'k', { rot: ['y', 20, [0, cy, -210]] })); items.unshift(clamp, B(-18, cy - 18, -130, 36, 36, 110, 'k', { rot: ['y', -18, [0, cy, -20]] }), RB(-60, cy - 60, -34, 120, 120, 20, 10, 'z', 's'));
      LP(sc, 'Desk clamp', [0, 8, -205]); LP(sc, 'Swivel arm', [30, cy, -150]);
    } else { wallMount(sc, items, cy, -14, false, 50); sc.noShadow = 1; }
    sc.foot = [0, -40, 150, 120]; sc.items = items; return sc;
  };
  function remote(full, x) {
    var W = full ? 50 : 38, Ln = full ? 220 : 140, r = RB(x, 0, -Ln / 2, W, 13, Ln, 17, 'y', 'w'), s = O(W / 2, 20, 7, BLUE, INK), i, j;
    if (full) { for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) s += O(W / 2 - 14 + j * 14, 44 + i * 13, 4.5, STEEL, INK); s += O(W / 2, 118, 17, 'none', INK) + O(W / 2, 118, 7, STEEL, INK) + R(8, 146, 10, 32, STEEL, INK, 5) + R(W - 18, 146, 10, 32, STEEL, INK, 5) + O(W / 2, 154, 5, STEEL, INK) + O(W / 2, 170, 5, STEEL, INK) + [0, 1, 2, 3].map(function (k) { return R(7 + k * 9.5, 192, 7, 7, ['#D66', '#5A5', '#DC5', '#58D'][k], 'none', 2); }).join(''); }
    else s += O(W / 2, 54, 15, 'none', INK) + O(W / 2, 54, 6, STEEL, INK) + O(W / 2 - 8, 86, 5, STEEL, INK) + O(W / 2 + 8, 86, 5, STEEL, INK) + R(W / 2 - 5, 100, 10, 26, STEEL, INK, 5);
    r.f.top = s; return r;
  }
  M.tvbox = function (p) {
    var full = /Full/.test((p.opt || {}).Remote || ''), b = RB(-60, 0, -60, 120, 26, 120, 24, 'y', 'k'), r = remote(full, 96), sc = scene([b, r], 240, 30, 230);
    b.f.top = mark(60, 60, 20); b.f.front = O(96, 13, 2.5, LB, 'none');
    var defs = [['Antenna in', 9, 13, 5, 0], ['Ethernet', 19, 7, 13, 12], ['USB-A', 36, 8, 13, 7], ['USB-A', 53, 8, 13, 7], ['USB-C', 70, 9, 11, 6], ['DisplayPort', 85, 8, 12, 8], ['HDMI', 101, 8, 12, 7]], s = '';
    defs.forEach(function (q) { if (!q[4]) { s += O(q[1] + 2, q[2], q[3], STEEL, GREY); L_(sc, q[0], b, 'back', q[1] + 2, q[2]); } else { s += R(q[1], q[2], q[3], q[4], GLASS, GREY, 2); L_(sc, q[0], b, 'back', q[1] + q[3] / 2, q[2] + q[4] / 2); } });
    b.f.back = s; LP(sc, 'TV box', [0, 26, 0], 'top'); LP(sc, 'Power light', fp(b, 'front', 96, 13), 'front'); LP(sc, full ? 'Full remote: numbers and channels' : 'Simple remote', [96 + (full ? 25 : 19), 13, 0], 'top');
    sc.ctlScene = scene([remote(full, -(full ? 25 : 19))], 60, 14, full ? 220 : 140); sc.ctlView = 'top'; return sc;
  };
  M.minipc = function (p) {
    var b = RB(-65, 4, -65, 130, 50, 130, 14, 'y', 'k'), sc = scene([b], 130, 54, 130);
    if (p.open) {
      b.f.top = R(8, 8, 114, 114, '#1B2C78', GREY, 8) + R(16, 16, 46, 40, '#3A3D42', GREY, 4) + O(39, 36, 15, 'none', GREY) + ico('fan', 39, 36, 22, GREY) + R(70, 14, 44, 10, '#2A6', GREY, 2) + R(70, 28, 44, 10, '#2A6', GREY, 2) + R(16, 66, 62, 16, '#111', GREY, 2) + R(16, 88, 62, 16, '#111', GREY, 2) + R(88, 66, 26, 22, '#C4C8CD', GREY, 2) + R(88, 96, 26, 18, '#D6AA3C', GREY, 2);
      L_(sc, 'Processor and fan', b, 'top', 39, 36); L_(sc, 'Memory, 2 slots', b, 'top', 92, 24); L_(sc, 'SSD, 2 slots', b, 'top', 47, 85); L_(sc, 'Wi-Fi card', b, 'top', 101, 77); L_(sc, 'Clock battery', b, 'top', 101, 105);
    } else { b.f.top = mark(65, 65, 22); L_(sc, 'Lid: one thumb screw', b, 'top', 65, 100); }
    b.f.front = R(16, 20, 20, 9, GLASS, GREY, 2) + R(42, 20, 20, 9, GLASS, GREY, 2) + R(68, 21, 14, 7, GLASS, GREY, 3) + O(94, 25, 4, GLASS, GREY) + O(113, 25, 6, BLUE, GREY);
    L_(sc, '2 × USB-A', b, 'front', 39, 25); L_(sc, 'USB-C', b, 'front', 75, 25); L_(sc, 'Headphones', b, 'front', 94, 25); L_(sc, 'Power button', b, 'front', 113, 25);
    b.f.back = R(12, 8, 18, 8, GLASS, GREY, 2) + R(34, 8, 18, 8, GLASS, GREY, 2) + R(56, 8, 18, 8, GLASS, GREY, 3) + R(80, 9, 12, 6, GLASS, GREY, 3) + R(12, 26, 16, 14, GLASS, GREY) + R(34, 28, 14, 8, GLASS, GREY, 1) + R(52, 28, 14, 8, GLASS, GREY, 1) + O(110, 14, 5, STEEL, GREY) + O(110, 34, 6, STEEL, GREY);
    L_(sc, '2 × HDMI', b, 'back', 32, 12); L_(sc, 'DisplayPort', b, 'back', 65, 12); L_(sc, 'USB-C', b, 'back', 86, 12); L_(sc, 'Ethernet', b, 'back', 20, 33); L_(sc, '2 × USB-A', b, 'back', 50, 32); L_(sc, 'Power in', b, 'back', 110, 34); L_(sc, 'Thumb screw', b, 'back', 110, 14);
    b.f.right = lines(24, 12, 82, 26, 5, '#59616B'); b.f.left = lines(24, 12, 82, 26, 5, '#59616B'); feet(b, 130, 130, 7); sc.inside = 1; return sc;
  };
  M.soundbar = function (p) {
    var W = /Extra/.test(p.name || '') ? 1100 : 900, b = RB(-W / 2, 0, -48, W, 64, 96, 30, 'y', 'k'), sc = scene([b], W, 64, 96);
    b.f.front = R(34, 8, W - 68, 48, '#3A3F46', 'none', 8) + lines(34, 8, W - 68, 48, Math.round(W / 14), '#2A2E34', true) + O(W / 2, 32, 3.5, LB, 'none') + word(W - 124, 39, 15, '#C9CED6');
    b.f.top = [0, 1, 2, 3].map(function (i) { return R(W / 2 - 66 + i * 36, 38, 24, 18, '#3A3D42', '#6B6F76', 6); }).join('');
    b.f.back = R(W / 2 - 120, 16, 240, 34, 'none', GREY, 6) + R(W / 2 - 100, 26, 34, 14, GLASS, GREY, 2) + O(W / 2 - 40, 33, 6, GLASS, GREY) + R(W / 2 - 16, 28, 22, 10, GLASS, GREY, 5) + O(W / 2 + 30, 33, 5, GLASS, GREY) + O(W / 2 + 80, 33, 7, GLASS, GREY);
    L_(sc, 'Push buttons', b, 'top', W / 2, 47); L_(sc, 'Fabric grille', b, 'front', W * .25, 32); L_(sc, 'HDMI eARC', b, 'back', W / 2 - 83, 33); L_(sc, 'Optical', b, 'back', W / 2 - 40, 33); L_(sc, 'USB-C', b, 'back', W / 2 - 5, 33); L_(sc, '3.5 mm', b, 'back', W / 2 + 30, 33); L_(sc, 'Power lead', b, 'back', W / 2 + 80, 33);
    return sc;
  };
  M.subwoofer = function () {
    var b = RB(-150, 16, -150, 300, 364, 300, 36, 'y', 'k'), sc = scene([b], 300, 380, 300); b.f.front = O(150, 160, 104, '#3A3F46', GREY) + O(150, 160, 76, '#2A2E34', GREY) + O(150, 160, 30, '#3A3F46', GREY) + word(150, 332, 18, '#C9CED6', 'middle');
    b.f.back = R(60, 60, 180, 150, 'none', GREY, 8) + [0, 1, 2, 3].map(function (i) { return O(90 + i * 40, 110, 10, i % 2 ? '#D66' : GLASS, GREY); }).join('') + O(100, 175, 7, GLASS, GREY) + R(130, 169, 22, 10, GLASS, GREY, 5) + O(150, 280, 34, GLASS, GREY); feet(b, 300, 300, 16);
    L_(sc, '20 cm driver', b, 'front', 150, 160); L_(sc, 'Rear speaker terminals', b, 'back', 150, 110); L_(sc, 'Link to the soundbar', b, 'back', 120, 175); L_(sc, 'Bass port', b, 'back', 150, 280);
    return sc;
  };
  M.speaker = function () {
    var sc = scene([], 300, 180, 110);
    function one(x, lab) { var b = RB(x, 0, -55, 110, 180, 110, 18, 'y', 'k'); b.f.front = O(55, 62, 36, '#3A3F46', GREY) + O(55, 62, 14, '#2A2E34', GREY) + O(55, 134, 19, '#3A3F46', GREY); b.f.back = O(40, 130, 8, '#D66', GREY) + O(70, 130, 8, GLASS, GREY) + R(45, 40, 20, 30, 'none', GREY, 8); if (lab) { L_(sc, 'Woofer', b, 'front', 55, 62); L_(sc, 'Tweeter', b, 'front', 55, 134); L_(sc, 'Speaker wire terminals', b, 'back', 55, 130); L_(sc, 'Wall hook', b, 'back', 55, 55); } return b; }
    sc.items = [one(-150, 0), one(40, 1)]; return sc;
  };
  // The smart module: an ESP32 board screwed onto a slide-out tray.
  M.module = function () {
    var tray = B(-50, 0, -40, 100, 2, 80, 's'), lip = on(tray, 'front', -8, -22, 116, 30, 3, 's'), sc = scene([tray], 116, 40, 86), i;
    lip.f.front = screw(9, 15, 4.5) + screw(107, 15, 4.5) + T(58, 19, 7, 'SMART MODULE', 'middle', INK, 700);
    tray.f.top = R(6, 6, 88, 68, 'none', GREY);
    [[14, 12], [86, 12], [14, 62], [86, 62]].forEach(function (q) { knob(tray, 'top', q[0], q[1], 3.2, 6, 's'); });
    var pcb = B(-42, 8, -34, 84, 1.8, 62, 'c'); kid(tray, 'top', pcb);
    var s = [[6, 6], [78, 6], [6, 56], [78, 56]].map(function (q) { return screw(q[0], q[1], 3.2); }).join('');
    pcb.f.top = s + lines(18, 4, 48, 3, 12, '#D6AA3C', true) + lines(18, 56, 48, 3, 12, '#D6AA3C', true) + T(42, 52, 4.2, 'PLENTECH SMART MODULE · ESP32', 'middle', '#C9CED6', 600);
    var can = on(pcb, 'top', 22, 20, 26, 18, 3.2, 's'); can.f.top = T(13, 11, 5, 'ESP32', 'middle', INK, 700) + R(2, 2, 22, 14, 'none', GREY);
    var ant = on(pcb, 'top', 48, 20, 14, 18, 0.8, 'k'); ant.f.top = '<polyline points="2,16 2,3 5,3 5,13 8,13 8,3 11,3 11,16" fill="none" stroke="#D6AA3C"/>';
    on(pcb, 'top', 66, 22, 10, 9, 3.4, 's'); on(pcb, 'top', 8, 24, 9, 9, 2, 'k'); on(pcb, 'top', 66, 36, 8, 6, 1.6, 'k'); on(pcb, 'top', 10, 38, 6, 4, 1.4, 'y');
    for (i = 0; i < 2; i++) on(pcb, 'top', 26 + i * 18, 42, 14, 5, 6, 'k');
    LP(sc, 'ESP32 chip', [-7, 13, -5], 'top'); LP(sc, 'Wi-Fi antenna', [13, 11, -5], 'top'); LP(sc, 'USB-C, for updates', [29, 13, -8], 'top'); LP(sc, 'Plug to the appliance', [-5, 16, 10], 'top'); LP(sc, '4 fixing screws', [36, 10, 22], 'top'); LP(sc, 'Tray', [-46, 2, 30], 'top'); LP(sc, 'Cover and 2 screws', [-49, 12, 43]);
    return sc;
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = Models;
})(typeof window !== 'undefined' ? window : globalThis);
