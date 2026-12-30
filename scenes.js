/* Painted scenes for the job timers. Loaded by jobgames.js.
   Each scene has back() (drawn once, animates with CSS) and live(p, T) (the story, redrawn as time passes). */
(function () {
  var W = 400, H = 220, O = ' stroke="#1c0d08" stroke-width="1.6" stroke-linejoin="round" ';
  function f(n) { return (+n).toFixed(1); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function rnd(i, s) { var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); }
  function grad(id, stops, radial) {
    var inner = stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>'; }).join('');
    return radial ? '<radialGradient id="' + id + '">' + inner + '</radialGradient>' : '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' + inner + '</linearGradient>';
  }
  function rect(x, y, w, h, fill, rx, extra) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function circ(x, y, r, fill, extra) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function path(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  var BASE = '<style>.sc-glow{animation:scg .9s steps(6) infinite alternate;mix-blend-mode:screen}@keyframes scg{from{opacity:.45}to{opacity:.95}}'
    + '.sc-fl{transform-box:fill-box;transform-origin:50% 100%;animation:scf .55s ease-in-out infinite alternate}@keyframes scf{from{transform:scale(1,.82) skewX(-7deg)}to{transform:scale(.9,1.18) skewX(7deg)}}'
    + '.sc-mote{animation:scm linear infinite;opacity:0}@keyframes scm{15%{opacity:.9}100%{transform:translate(14px,-60px);opacity:0}}'
    + '.sc-sway{transform-box:fill-box;transform-origin:50% 100%;animation:scs 3.6s ease-in-out infinite alternate}@keyframes scs{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}'
    + '.sc-hang{transform-box:fill-box;transform-origin:50% 0;animation:scs 4.4s ease-in-out infinite alternate}'
    + '.sc-tw{animation:sct 2.4s ease-in-out infinite alternate}@keyframes sct{from{opacity:.2}to{opacity:1}}'
    + '.sc-swim{animation:scw 16s linear infinite}@keyframes scw{from{transform:translateX(440px)}to{transform:translateX(-60px)}}'
    + '@media(prefers-reduced-motion:reduce){[class^=sc-]{animation:none}.sc-mote{opacity:0}}</style>';
  function glow(x, y, r, color, delay) {
    var id = 'scgl' + Math.round(x) + '_' + Math.round(y);
    return '<defs>' + grad(id, [[0, color, .75], [1, color, 0]], true) + '</defs>' + circ(x, y, r, 'url(#' + id + ')', ' class="sc-glow" style="animation-delay:-' + (delay || 0) + 's"');
  }
  function flame(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path class="sc-fl" d="M0 0C-9 -2 -10 -12 -4 -20C-4 -13 0 -13 0 -16C-1 -23 2 -27 5 -30C4 -20 12 -18 9 -9C12 -10 12 -13 12 -15C16 -7 10 0 0 0Z" fill="#ff8a1e"/><path class="sc-fl" style="animation-delay:-.3s" d="M0 -1C-5 -2 -5 -9 0 -18C5 -9 6 -2 0 -1Z" fill="#ffe27a"/></g>';
  }
  function torch(x, y, d) {
    return glow(x, y - 12, 44, '#ffab3a', d) + flame(x - 1, y - 3, .8) + path('M' + (x - 6) + ' ' + (y - 3) + 'h12l-3 7h-6z', '#3a2a22', O) + rect(x - 2, y + 3, 4, 18, '#6b4224', 1, O) + path('M' + (x - 7) + ' ' + (y + 14) + 'h14', 'none', ' stroke="#2a201c" stroke-width="3"');
  }
  function stones(y0, y1, cols, seed, x0, x1) {
    var s = '', row = 0; x0 = x0 || 0; x1 = x1 || W;
    for (var y = y0; y < y1; y += 18, row++) for (var x = x0 - (row % 2) * 22, i = 0; x < x1; i++) {
      var w = 30 + rnd(i + row * 13, seed) * 26, c = cols[Math.floor(rnd(i * 7 + row, seed + 1) * cols.length)];
      s += rect(x + 1, y + 1, w - 2, 16, c, 5, ' stroke="#00000055" stroke-width="1.4"') + path('M' + f(x + 5) + ' ' + f(y + 3.5) + 'h' + f(w - 12), 'none', ' stroke="#ffffff" stroke-opacity=".10" stroke-width="1.5" stroke-linecap="round"');
      x += w;
    }
    return s;
  }
  function planks(y0, a, b) {
    var s = rect(0, y0, W, H - y0, a);
    for (var i = -6; i <= 6; i++) { var x = 200 + i * 38; s += path('M' + f(x) + ' ' + y0 + 'L' + f(200 + i * 62) + ' ' + H + 'L' + f(200 + (i + 1) * 62) + ' ' + H + 'L' + f(x + 38) + ' ' + y0 + 'Z', i % 2 ? b : a, ' stroke="#1c0d0888" stroke-width="1.4"'); }
    for (var k = 0; k < 22; k++) s += path('M' + f(rnd(k, 3) * W) + ' ' + f(y0 + 5 + rnd(k, 4) * (H - y0 - 8)) + 'q9 -2 18 0', 'none', ' stroke="#00000033" stroke-width="1"');
    return s + rect(0, y0, W, 3, '#00000066');
  }
  function motes(n, x0, y0, w, h, color) {
    var s = ''; for (var i = 0; i < n; i++) s += circ(x0 + rnd(i, 9) * w, y0 + rnd(i, 11) * h, .8 + rnd(i, 12) * 1.2, color, ' class="sc-mote" style="animation-duration:' + f(3 + rnd(i, 13) * 4) + 's;animation-delay:-' + f(rnd(i, 14) * 6) + 's"');
    return s;
  }
  function vignette() { return '<defs><radialGradient id="scvg" cx="50%" cy="48%" r="72%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>' + rect(0, 0, W, H, 'url(#scvg)', 0, ' pointer-events="none"'); }
  function night(x, y, w, h, arch) {
    var shape = arch ? 'M' + x + ' ' + (y + h) + 'V' + (y + w / 2) + 'a' + w / 2 + ' ' + w / 2 + ' 0 0 1 ' + w + ' 0V' + (y + h) + 'Z' : 'M' + x + ' ' + y + 'h' + w + 'v' + h + 'h-' + w + 'z';
    var s = '<defs>' + grad('scsky', [[0, '#0b1442'], [1, '#2f5fae']]) + '<clipPath id="scwin"><path d="' + shape + '"/></clipPath></defs>' + path(shape, 'url(#scsky)') + '<g clip-path="url(#scwin)">';
    for (var i = 0; i < 14; i++) s += circ(x + rnd(i, 21) * w, y + rnd(i, 22) * h * .7, .8, '#fff', ' class="sc-tw" style="animation-delay:-' + f(rnd(i, 23) * 4) + 's"');
    s += circ(x + w * .68, y + h * .28, Math.min(w, h) * .12, '#fff6cf') + glow(x + w * .68, y + h * .28, w * .4, '#fff6cf') + path('M' + x + ' ' + (y + h) + 'v-' + f(h * .18) + 'l' + f(w * .18) + ' -8l' + f(w * .08) + ' 6v-20l5 -10l5 10v14l' + f(w * .12) + ' -6v-12l4 -8l4 8v18l' + f(w * .4) + ' 4V' + (y + h) + 'z', '#0a0f2c') + '</g>';
    s += path(shape, 'none', ' stroke="#2a1a12" stroke-width="6"') + path(shape, 'none', ' stroke="#8a6a44" stroke-width="2"') + path('M' + (x + w / 2) + ' ' + y + 'V' + (y + h) + 'M' + x + ' ' + (y + h * .55) + 'h' + w, 'none', ' stroke="#2a1a12" stroke-width="3"') + rect(x - 6, y + h, w + 12, 7, '#8a6a44', 2, O);
    return s;
  }
  function burstShape(x, y, r1, r2, n, fill) { var d = ''; for (var i = 0; i < n * 2; i++) { var r = i % 2 ? r2 : r1, a = i * Math.PI / n - 1.57; d += (i ? 'L' : 'M') + f(x + Math.cos(a) * r) + ' ' + f(y + Math.sin(a) * r * .72); } return path(d + 'Z', fill, O); }
  function shout(x, y, text, size, fill) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + size + '" font-weight="900" font-family="Georgia,serif" fill="' + fill + '" stroke="#1c0d08" stroke-width="4" paint-order="stroke">' + text + '</text>'; }
  function star(x, y, r, fill) { return path('M' + f(x) + ' ' + f(y - r) + 'Q' + f(x) + ' ' + f(y) + ' ' + f(x + r) + ' ' + f(y) + 'Q' + f(x) + ' ' + f(y) + ' ' + f(x) + ' ' + f(y + r) + 'Q' + f(x) + ' ' + f(y) + ' ' + f(x - r) + ' ' + f(y) + 'Q' + f(x) + ' ' + f(y) + ' ' + f(x) + ' ' + f(y - r) + 'Z', fill); }

  var S = {};
  S.cloak = {
    back: function () {
      var s = rect(0, 0, W, 150, '#241c3c') + stones(0, 144, ['#4a3f66', '#3f3658', '#544772', '#3a3150'], 2) + night(44, 22, 62, 88, true) + torch(140, 70, .2) + torch(318, 66, .6);
      s += path('M176 6h56v62l-28 -12l-28 12z', '#9a1c1c', O) + path('M182 10h44v48l-22 -9l-22 9z', 'none', ' stroke="#eeba30" stroke-width="1.6"') + star(204, 30, 12, '#eeba30') + rect(170, 3, 68, 6, '#6b4224', 3, O);
      s += path('M0 0q40 22 80 0t80 0t80 0t80 0t80 0', 'none', ' stroke="#eeba30" stroke-width="2.5"') + planks(144, '#5a3a24', '#66422a');
      s += path('M70 144h-50l-8 50h74z', '#000', ' opacity=".18"');
      s += rect(20, 150, 78, 9, '#8a5a30', 3, O) + rect(26, 159, 7, 30, '#6b4224', 1, O) + rect(85, 159, 7, 30, '#6b4224', 1, O);
      s += path('M38 150l4 -18h14l4 18z', '#d8d0c0', O) + circ(49, 130, 6, '#e86a7a', O) + rect(66, 140, 12, 10, '#c88a3a', 2, O) + path('M78 143q8 1 4 7', 'none', O);
      s += '<g transform="rotate(68 268 186)">' + rect(254, 176, 34, 7, '#8a5a30', 2, O) + rect(256, 150, 6, 58, '#6b4224', 2, O) + rect(282, 183, 6, 26, '#6b4224', 2, O) + '</g>';
      s += path('M112 204q-9 -15 6 -20q17 -2 13 14q-7 12 -19 6z', '#3f7ac8', O) + path('M121 205q6 8 -2 12', 'none', ' stroke="#ddd" stroke-width="1"');
      for (var i = 0; i < 46; i++) s += rect(rnd(i, 31) * W, 158 + rnd(i, 32) * 58, 4, 2.4, ['#eeba30', '#e8433a', '#6ac0f0', '#7ce0a0'][i % 4], 1, ' transform="rotate(' + Math.round(rnd(i, 33) * 180) + ' ' + f(rnd(i, 31) * W) + ' ' + f(158 + rnd(i, 32) * 58) + ')"');
      s += path('M346 190V92a26 26 0 0 1 52 0v98z', '#5a3520', O) + path('M359 72v118M372 66v124M385 72v118', 'none', ' stroke="#2a180e" stroke-width="1.5"') + rect(346, 108, 40, 6, '#2e2826', 2) + rect(346, 158, 40, 6, '#2e2826', 2) + circ(390, 136, 3.5, '#eeba30', O);
      return s + motes(14, 40, 80, 320, 100, '#cdd8ff') + vignette();
    },
    live: function (p, T) {
      var s = rect(347, 186, 50, 5, '#ffe08a', 2, ' opacity="' + f(.2 + p * .8) + '"') + (p > .4 ? glow(372, 190, 34 * p, '#ffd36a') : '');
      var bob = Math.sin(T * 2) * .8, cover = 92 * (1 - p);
      s += '<ellipse cx="180" cy="193" rx="30" ry="5" fill="#000" opacity=".35"/><g transform="translate(0 ' + f(bob) + ')">' + rect(168, 168, 10, 24, '#2a2a40', 3, O) + rect(184, 168, 10, 24, '#2a2a40', 3, O) + rect(163, 188, 16, 6, '#3a2418', 3, O) + rect(184, 188, 16, 6, '#3a2418', 3, O);
      s += path('M164 134q16 -10 34 0l6 38q-23 8 -46 0z', '#2c2438', O) + path('M174 130l7 14l7 -14z', '#eee', O) + path('M179 134l2 26l4 -26z', '#b3262a', O) + path('M198 140q14 6 18 18', 'none', ' stroke="#2c2438" stroke-width="8" stroke-linecap="round"') + circ(217, 160, 4, '#f0c8a0', O);
      s += circ(181, 116, 17, '#f0c8a0', O) + path('M163 116q-2 -22 20 -21q21 1 16 22q-6 -12 -10 -12q-10 8 -26 11z', '#5a3418', O) + circ(175, 119, 1.8, '#1c0d08') + circ(188, 119, 1.8, '#1c0d08') + path('M176 126q5 4 10 0', 'none', O) + '</g>';
      if (cover > 2) {
        var top = 94, bot = top + cover + 8, wav = Math.sin(T * 3) * 3;
        s += '<defs>' + grad('sccl', [[0, '#eef2ff', .9], [.5, '#8fa0e0', .75], [1, '#c9d4ff', .55]]) + '</defs>' + path('M181 ' + (top - 8) + 'C158 ' + top + ' 152 ' + f(lerp(top, bot, .5)) + ' ' + f(146 + wav) + ' ' + f(bot) + 'q9 -7 18 0t18 0t18 0t' + f(16 - wav) + ' 0C210 ' + f(lerp(top, bot, .5)) + ' 204 ' + top + ' 181 ' + (top - 8) + 'Z', 'url(#sccl)', ' stroke="#f4f6ff" stroke-width="1.4" opacity="' + f(.78 + Math.sin(T * 3) * .1) + '"');
        for (var i = 0; i < 9; i++) if (rnd(i, 41) * 92 < cover) s += star(158 + rnd(i, 42) * 48, top + rnd(i, 41) * 92, 2 + Math.abs(Math.sin(T * 4 + i)) * 2.5, '#fff');
      }
      var cx = lerp(368, 244, p);
      s += '<ellipse cx="' + f(cx) + '" cy="194" rx="30" ry="5" fill="#000" opacity=".35"/><g transform="translate(' + f(cx) + ' 176)">' + path('M20 10q24 -4 18 -28q-3 -8 3 -10', 'none', ' stroke="#7a6650" stroke-width="6" stroke-linecap="round"') + path('M-22 16q-2 -30 22 -34q26 2 24 34z', '#7a6650', O) + path('M-18 -16l-4 -22l14 11q8 -3 16 0l14 -11l-4 22q-4 14 -18 14t-18 -14z', '#8e7860', O) + path('M-19 -33l8 8l-8 4zM19 -33l-8 8l8 4z', '#d89a8a');
      s += glow(-8, -14, 9, '#ffe34a') + glow(8, -14, 9, '#ffe34a') + circ(-8, -14, 4.6, '#ffe34a', O) + circ(8, -14, 4.6, '#ffe34a', O) + rect(-9, -18, 2, 8, '#000', 1) + rect(7, -18, 2, 8, '#000', 1) + path('M-2 -7h4l-2 3z', '#3a2418') + path('M-6 -5l-17 -3M-6 -3l-16 3M6 -5l17 -3M6 -3l16 3', 'none', ' stroke="#f0e6d0" stroke-width=".8"') + '</g>';
      if (p >= 1) s += shout(200, 52, 'MRRROW!', 30, '#ffe34a');
      return s;
    }
  };
  S.howler = {
    back: function () {
      var s = '<defs>' + grad('sckw', [[0, '#8a4a34'], [1, '#b86e44']]) + '</defs>' + rect(0, 0, W, H, 'url(#sckw)');
      for (var i = 0; i < 11; i++) { s += rect(i * 38 + 10, 0, 12, 136, '#ffffff', 0, ' opacity=".06"'); for (var j = 0; j < 4; j++) s += star(i * 38 + 30, 18 + j * 32, 3, '#ffd9a055'); }
      s += night(286, 26, 78, 76, false) + rect(14, 0, 16, H, '#5a3520', 0, O) + rect(0, 0, W, 14, '#5a3520', 0, O);
      s += rect(40, 62, 88, 7, '#7a4a28', 2, O) + rect(40, 106, 88, 7, '#7a4a28', 2, O);
      [['#6ab08a', 48, 38], ['#c86a8a', 74, 44], ['#e8b84a', 100, 34]].forEach(function (j) { s += rect(j[1], j[2], 20, 62 - j[2], j[0], 5, O + 'opacity=".9"') + rect(j[1] + 3, j[2] - 5, 14, 6, '#8a6a44', 2, O) + path('M' + (j[1] + 4) + ' ' + (j[2] + 5) + 'v12', 'none', ' stroke="#fff" stroke-opacity=".5" stroke-width="2"'); });
      s += path('M48 106q2 -20 18 -20t18 20z', '#3a3a48', O) + rect(96, 88, 16, 18, '#e8e0d0', 3, O) + path('M112 92q9 2 0 10', 'none', O);
      s += '<g class="sc-hang">' + path('M250 14v18', 'none', ' stroke="#2a1a12" stroke-width="2"') + circ(250, 46, 15, '#c87a3a', O) + circ(250, 46, 9, '#a85a28') + '</g><g class="sc-hang" style="animation-delay:-2s">' + path('M222 14v26', 'none', ' stroke="#2a1a12" stroke-width="2"') + path('M214 40h16l-3 16q-5 6 -10 0z', '#8a8a98', O) + '</g>';
      s += torch(170, 66, .4) + rect(0, 132, W, 88, '#8a5228') + rect(0, 132, W, 9, '#b0703a', 0, O);
      for (var k = 0; k < 5; k++) s += path('M0 ' + (156 + k * 15) + 'q100 ' + (k % 2 ? -4 : 4) + ' 200 0t200 0', 'none', ' stroke="#5a2e14" stroke-width="1.4" opacity=".7"');
      s += '<ellipse cx="200" cy="170" rx="110" ry="34" fill="#9a2a2a" stroke="#eeba30" stroke-width="2" stroke-dasharray="3 3" opacity=".75"/>';
      s += rect(44, 150, 34, 30, '#e8e0d0', 6, O) + path('M78 156q14 3 0 18', 'none', O + 'fill="none"') + path('M52 146q-6 -10 2 -18M66 146q6 -10 -2 -18', 'none', ' stroke="#fff" stroke-width="2" opacity=".35" stroke-linecap="round"');
      s += path('M318 182l30 -44q6 -3 4 4l-24 46z', '#f4ecd8', O) + rect(316, 182, 22, 18, '#2a2a50', 4, O) + rect(340, 188, 40, 8, '#f4ecd8', 4, O) + path('M346 188v8', 'none', ' stroke="#b3262a" stroke-width="3"');
      return s + motes(10, 60, 90, 280, 80, '#ffd9a0') + vignette();
    },
    live: function (p, T) {
      var sh = Math.sin(T * 26) * p * p * 7, s = '';
      for (var k = 0; k < Math.floor(p * 12); k++) { var up = (T * 30 + k * 23) % 108; s += circ(176 + (k % 4) * 16 + Math.sin(T + k) * 9, 150 - up, 5 + up / 12 + k % 3 * 2, '#e8e0e8', ' opacity="' + f(.42 * (1 - up / 108)) + '"'); }
      if (p >= 1) return s + glow(200, 140, 120, '#ff6a2a') + burstShape(200, 130, 118, 68, 12, '#ff3a1a') + burstShape(200, 130, 78, 44, 11, '#ffb020') + burstShape(200, 130, 46, 28, 9, '#fff3a0') + shout(200, 142, 'BOOM!', 34, '#b3262a');
      var lift = p > .35 ? Math.abs(Math.sin(T * (4 + p * 8))) * p * 10 : 0, mouth = p > .55 ? (p - .55) * 40 * (.6 + Math.abs(Math.sin(T * 9)) * .4) : 0;
      s += '<ellipse cx="200" cy="200" rx="' + f(70 - lift) + '" ry="7" fill="#000" opacity=".35"/>' + (p > .5 ? glow(200, 160, 60 + p * 40, '#ff5a1a') : '');
      s += '<defs>' + grad('sche', [[0, '#f0443a'], [1, '#98121a']]) + '</defs><g transform="translate(' + f(200 + sh) + ' ' + f(158 - lift) + ') rotate(' + f(sh * .7 - 3) + ')">' + rect(-66, -40, 132, 80, 'url(#sche)', 6, O);
      s += path('M-66 40L-10 -2M66 40L10 -2', 'none', ' stroke="#5a0a10" stroke-width="2"') + path('M-66 -38L0 ' + f(10 - mouth) + 'L66 -38', 'none', ' stroke="#5a0a10" stroke-width="3"') + path('M-60 -34L0 ' + f(4 - mouth) + 'L60 -34', 'none', ' stroke="#ff9a8a" stroke-width="1.2" opacity=".6"');
      if (mouth > 1) { s += path('M-40 ' + f(16 - mouth / 3) + 'Q0 ' + f(16 - mouth) + ' 40 ' + f(16 - mouth / 3) + 'Q0 ' + f(20 + mouth) + ' -40 ' + f(16 - mouth / 3) + 'Z', '#2a0508', O); for (var i = -3; i <= 3; i++) s += path('M' + (i * 9 - 4) + ' ' + f(16 - mouth * .62 + Math.abs(i) * mouth * .09) + 'l4 6l4 -6z', '#fff'); }
      else s += circ(0, 9, 12, '#eeba30', O) + circ(0, 9, 7, '#c88a18') + star(0, 9, 5, '#ffe9a0');
      s += '</g>';
      if (p > .6) for (var j = 0; j < 8; j++) { var a = (T * 70 + j * 53) % 60; s += star(150 + (j * 29) % 110, 130 - a, 3 * (1 - a / 60) + 1, '#ffd23a'); }
      if (p > .8) s += shout(200, 44, '*rumble rumble*', 16, '#ffe27a');
      return s;
    }
  };
  S.mandrake = {
    back: function () {
      var s = '<defs>' + grad('scgs', [[0, '#5a6ab0'], [.55, '#f0a870'], [1, '#ffd89a']]) + grad('scso', [[0, '#5a3a24'], [1, '#2a1a10']]) + '</defs>' + rect(0, 0, W, 150, 'url(#scgs)') + circ(318, 72, 20, '#fff3c0') + glow(318, 72, 60, '#ffe9a0');
      s += path('M0 122q50 -38 110 -14t120 -10t170 0v56H0z', '#4a7a5a') + path('M0 136q80 -24 150 -4t250 -12v36H0z', '#2e5a42');
      for (var i = 0; i <= 8; i++) s += rect(i * 50 - 3, 0, 6, 150, '#e8f0e0', 0, O);
      s += rect(0, 52, W, 5, '#e8f0e0', 0, O) + path('M0 30L200 -14L400 30', 'none', ' stroke="#e8f0e0" stroke-width="6"') + path('M14 140L44 8M214 140L244 8', 'none', ' stroke="#fff" stroke-width="7" opacity=".14"');
      [[24, 3], [126, 1], [276, 5], [376, 2]].forEach(function (v, k) {
        s += '<g class="sc-hang" style="animation-delay:-' + k + 's">' + path('M' + v[0] + ' 0v26', 'none', ' stroke="#4a3020" stroke-width="1.5"') + path('M' + (v[0] - 12) + ' 26h24l-4 14h-16z', '#b5652d', O);
        for (var l = 0; l < 7; l++) { var x = v[0] - 14 + l * 4.6, len = 10 + rnd(l, v[1]) * 26; s += path('M' + f(x) + ' 30q-4 ' + f(len / 2) + ' 1 ' + f(len), 'none', ' stroke="#3e8a47" stroke-width="2"') + circ(x + 1, 30 + len, 3, '#57b060', O); }
        s += '</g>';
      });
      s += '<g transform="translate(70 92)">' + path('M-13 4q0 -18 13 -18t13 18', 'none', ' stroke="#b3262a" stroke-width="5"') + circ(-13, 6, 8, '#eeba30', O) + circ(13, 6, 8, '#eeba30', O) + '</g>';
      s += rect(0, 168, W, 52, 'url(#scso)') + rect(0, 158, W, 14, '#8a5a30', 2, O) + rect(30, 172, 10, 48, '#6b4224', 0, O) + rect(360, 172, 10, 48, '#6b4224', 0, O);
      for (var p = 0; p < 40; p++) s += circ(rnd(p, 51) * W, 176 + rnd(p, 52) * 42, 1 + rnd(p, 53) * 2.4, p % 4 ? '#6a4630' : '#8a8078');
      s += path('M304 204l8 -22h22l6 22z', '#7a9ab0', O) + path('M340 190l18 -12', 'none', ' stroke="#7a9ab0" stroke-width="5"') + path('M58 206l24 -8l5 8l-22 9z', '#8a8a98', O);
      return s + motes(20, 0, 60, W, 100, '#fff6c0') + vignette();
    },
    live: function (p, T) {
      var s = '<defs>' + grad('scpt', [[0, '#d8844a'], [1, '#8a3e1c']]) + grad('sclf', [[0, '#8ae060'], [1, '#22702e']]) + '</defs>';
      for (var k = 0; k < 4; k++) {
        var x = 62 + k * 92, g = 16 + p * 48 + Math.sin(T * 2 + k) * 2, wig = p > .7 ? Math.sin(T * 14 + k * 2) * (p - .6) * 10 : 0, up = Math.max(0, p - .4) * 52;
        for (var l = -3; l <= 3; l++) { var a = l * 19 + Math.sin(T * 1.7 + l + k) * 4, len = g * (1 - Math.abs(l) * .09), by = 116 - up * .9;
          s += '<g transform="translate(' + f(x + wig) + ' ' + f(by) + ') rotate(' + f(a) + ')">' + path('M0 0C-11 ' + f(-len * .3) + ' -9 ' + f(-len * .8) + ' 0 ' + f(-len) + 'C9 ' + f(-len * .8) + ' 11 ' + f(-len * .3) + ' 0 0Z', 'url(#sclf)', O) + path('M0 -2V' + f(-len * .85), 'none', ' stroke="#d0f0a0" stroke-width=".9" opacity=".7"') + '</g>'; }
        if (p > .4) { var fy = 122 - up;
          s += path('M' + f(x - 15 + wig) + ' ' + f(fy) + 'q0 -16 15 -16t15 16q3 16 -6 22h-18q-9 -6 -6 -22z', '#d8b084', O) + path('M' + f(x - 16 + wig) + ' ' + f(fy + 4) + 'q-8 0 -9 8M' + f(x + 16 + wig) + ' ' + f(fy + 4) + 'q8 0 9 8', 'none', ' stroke="#b08a60" stroke-width="4" stroke-linecap="round"');
          if (p < .85) s += path('M' + f(x - 9 + wig) + ' ' + f(fy - 3) + 'q3 3 6 0M' + f(x + 3 + wig) + ' ' + f(fy - 3) + 'q3 3 6 0', 'none', O) + path('M' + f(x - 4 + wig) + ' ' + f(fy + 6) + 'q4 3 8 0', 'none', O);
          else s += circ(x - 6 + wig, fy - 3, 2.6, '#1c0d08') + circ(x + 6 + wig, fy - 3, 2.6, '#1c0d08') + path('M' + f(x - 10 + wig) + ' ' + f(fy - 10) + 'l8 3M' + f(x + 10 + wig) + ' ' + f(fy - 10) + 'l-8 3', 'none', O) + '<ellipse cx="' + f(x + wig) + '" cy="' + f(fy + 7) + '" rx="' + (p >= 1 ? 7 : 3) + '" ry="' + (p >= 1 ? 8 : 3) + '" fill="#4a1414" stroke="#1c0d08"/>';
        }
        s += '<ellipse cx="' + x + '" cy="160" rx="34" ry="4" fill="#000" opacity=".3"/>' + path('M' + (x - 28) + ' 122h56l-9 38h-38z', 'url(#scpt)', O) + rect(x - 33, 112, 66, 13, 'url(#scpt)', 4, O) + path('M' + (x - 28) + ' 115h40M' + (x - 19) + ' 130l5 24', 'none', ' stroke="#ffd0a0" stroke-width="2" opacity=".5" stroke-linecap="round"') + '<ellipse cx="' + x + '" cy="113" rx="28" ry="4" fill="#3a2414"/>';
        if (p >= 1) for (var r = 1; r <= 3; r++) { var rr = 18 + ((T * 40 + r * 14 + k * 9) % 44); s += path('M' + f(x - rr) + ' ' + f(70 - rr * .35) + 'q' + f(rr) + ' ' + f(-rr * .7) + ' ' + f(rr * 2) + ' 0', 'none', ' stroke="#fff" stroke-width="2" opacity="' + f(1 - (rr - 18) / 44) + '"'); }
      }
      if (p >= 1) s += shout(200, 34, 'AAAAAAAH!', 30, '#ff5a3a');
      return s;
    }
  };
  S.fluffy = {
    back: function () {
      var s = rect(0, 0, W, H, '#1a120c') + stones(0, 162, ['#4a3a2c', '#3e3024', '#564434', '#382a20'], 6);
      [70, 210, 350].forEach(function (x) { s += path('M' + (x - 52) + ' 160V70a52 52 0 0 1 104 0v90', 'none', ' stroke="#6a5440" stroke-width="11"') + path('M' + (x - 52) + ' 160V70a52 52 0 0 1 104 0v90', 'none', ' stroke="#1c0d08" stroke-width="2" stroke-dasharray="1 15"'); });
      s += torch(140, 62, .1) + torch(282, 62, .7) + planks(162, '#3a2a1c', '#443222');
      s += rect(174, 188, 82, 26, '#5a3a20', 3, O) + path('M188 188v26M215 188v26M242 188v26', 'none', O) + circ(232, 201, 5, 'none', ' stroke="#c8a060" stroke-width="2.5"');
      s += path('M352 196q-6 -20 12 -22q18 2 12 22z', '#8a6a44', O) + path('M356 176h16', 'none', ' stroke="#3a2418" stroke-width="2"');
      s += path('M286 204q6 -8 14 0l14 2q6 -8 10 0q-4 8 -10 2l-14 -1q-6 8 -14 -1z', '#e8dcc0', O);
      s += path('M0 0l60 44M0 0l30 62M0 0l74 16M18 14q-2 10 -8 14M38 28q-6 12 -16 20', 'none', ' stroke="#d8d0c0" stroke-width=".7" opacity=".5"');
      return s + motes(12, 20, 40, 360, 120, '#ffd9a0') + vignette();
    },
    live: function (p, T) {
      var s = '<ellipse cx="212" cy="190" rx="132" ry="12" fill="#000" opacity=".4"/><ellipse cx="210" cy="160" rx="120" ry="34" fill="#6A4A2A"' + O + '/><ellipse cx="110" cy="182" rx="18" ry="10" fill="#5A3A1A"' + O + '/><ellipse cx="300" cy="182" rx="18" ry="10" fill="#5A3A1A"' + O + '/>';
      for (var h = 0; h < 3; h++) {
        var x = 140 + h * 70, lift = p * 34, y = 124 - lift + (p < .9 ? Math.sin(T * 1.4 + h) * 3 : 0);
        s += '<ellipse cx="' + x + '" cy="' + f(y) + '" rx="34" ry="28" fill="#7A5A32"' + O + '/><ellipse cx="' + (x - 26) + '" cy="' + f(y - 16) + '" rx="10" ry="18" fill="#5A3A1A"' + O + '/><ellipse cx="' + (x + 26) + '" cy="' + f(y - 16) + '" rx="10" ry="18" fill="#5A3A1A"' + O + '/><ellipse cx="' + x + '" cy="' + f(y + 12) + '" rx="13" ry="9" fill="#2A1A0A"/><circle cx="' + x + '" cy="' + f(y + 8) + '" r="4" fill="#111"/>';
        if (p < .85) s += path('M' + (x - 17) + ' ' + f(y - 4) + 'q6 5 12 0M' + (x + 5) + ' ' + f(y - 4) + 'q6 5 12 0', 'none', ' stroke="#000" stroke-width="2.5"') + '<text x="' + (x + 30) + '" y="' + f(y - 30 - (T * 8 % 14)) + '" font-size="12" font-weight="900" fill="#e8d8b0" opacity=".8">z</text>';
        else s += circ(x - 10, y - 4, 5, '#FFE34A') + circ(x + 10, y - 4, 5, '#FFE34A') + path('M' + (x - 8) + ' ' + f(y + 20) + 'l4 6l4 -6l4 6l4 -6', 'none', ' stroke="#fff" stroke-width="2"');
      }
      s += glow(52, 140, 58 * (1 - p * .6), '#ffd36a') + '<g transform="translate(40 96)">' + path('M0 96V16q4 -22 24 -14q8 10 26 2q4 -2 2 4q-14 14 -14 34q0 36 -22 54q-8 6 -16 0z', 'none', ' stroke="#1c0d08" stroke-width="9"') + path('M0 96V16q4 -22 24 -14q8 10 26 2q4 -2 2 4q-14 14 -14 34q0 36 -22 54q-8 6 -16 0z', 'none', ' stroke="#eeba30" stroke-width="6"') + circ(52, 6, 5, '#ffe27a', O);
      for (var st = 0; st < 6; st++) { var sx = 7 + st * 5.4, wob = p < 1 ? Math.sin(T * 22 + st * 2) * (1 - p) * 1.6 : 0; s += path('M' + f(sx) + ' ' + (10 + st * 2) + 'Q' + f(sx + wob) + ' 56 ' + f(sx) + ' ' + f(94 - st * 7), 'none', ' stroke="#fff3c0" stroke-width="1"'); }
      s += '</g>';
      var notes = Math.round((1 - p) * 8);
      for (var n = 0; n < notes; n++) { var u = (T * (24 - p * 14) + n * 17) % 90; s += '<text x="' + f(72 + n * 7 + Math.sin(T * 2 + n) * 8) + '" y="' + f(118 - u) + '" font-size="' + (15 + n % 3 * 3) + '" fill="#ffd86a" opacity="' + f(1 - u / 90) + '">' + (n % 2 ? '♪' : '♫') + '</text>'; }
      if (p >= 1) s += shout(216, 40, 'GRRRRR!', 30, '#ffb020');
      return s;
    }
  };
  window.JobScenes = S;
  S._ = { W: W, H: H, O: O, BASE: BASE, f: f, lerp: lerp, rnd: rnd, grad: grad, rect: rect, circ: circ, path: path, glow: glow, flame: flame, torch: torch, stones: stones, planks: planks, motes: motes, vignette: vignette, night: night, shout: shout, star: star };
})();
/* second half: bus, vault, Burrow, lake, shop map */
(function () {
  var S = window.JobScenes, _ = S._, W = _.W, H = _.H, O = _.O, f = _.f, lerp = _.lerp, rnd = _.rnd, grad = _.grad, rect = _.rect, circ = _.circ, path = _.path, glow = _.glow, flame = _.flame, torch = _.torch, motes = _.motes, vignette = _.vignette, shout = _.shout, star = _.star, night = _.night;
  function along(pts, t) { var segs = [], L = 0, i; for (i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); L += d; }
    var want = t * L; for (i = 0; i < segs.length; i++) { if (want <= segs[i]) { var k = segs[i] ? want / segs[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; } want -= segs[i]; } return pts[pts.length - 1]; }
  function poly(pts) { return pts.map(function (q) { return q.join(','); }).join(' '); }
  function line(pts, color, w, extra) { return '<polyline points="' + poly(pts) + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }

  var BUS = [[10, 200], [80, 186], [150, 196], [220, 182], [290, 190], [352, 176]];
  S.knightbus = {
    back: function () {
      var s = '<defs>' + grad('scbs', [[0, '#070b24'], [.6, '#1e2a5e'], [1, '#5a4a80']]) + '</defs>' + rect(0, 0, W, H, 'url(#scbs)');
      for (var i = 0; i < 60; i++) s += circ(rnd(i, 61) * W, rnd(i, 62) * 90, .5 + rnd(i, 63), '#fff', ' class="sc-tw" style="animation-delay:-' + f(rnd(i, 64) * 4) + 's"');
      s += circ(344, 32, 17, '#fff6cf') + glow(344, 32, 56, '#fff6cf') + circ(339, 28, 3, '#e8dca8') + circ(349, 38, 2, '#e8dca8');
      s += path('M0 110l24 -14l20 12l34 -30l22 22l40 -18l36 24l48 -34l30 28l44 -16l40 22l62 -18v92H0z', '#141a3c');
      for (var h = 0, x = -6; x < 410; h++) {
        var w = 34 + rnd(h, 65) * 22, top = 96 + rnd(h, 66) * 32, col = ['#3a2e52', '#2e3456', '#46303e', '#27384a'][h % 4];
        s += rect(x + w * .66, top - 26, 7, 18, '#5a3a34', 0, O) + rect(x, top, w, 180 - top, col, 0, O) + path('M' + f(x - 4) + ' ' + f(top) + 'l' + f(w / 2 + 4) + ' -22l' + f(w / 2 + 4) + ' 22z', '#1a1430', O);
        for (var r = 0; r < 2; r++) for (var c = 0; c < 2; c++) { var lit = rnd(h * 4 + r * 2 + c, 67) > .5; s += rect(x + 6 + c * (w - 20), top + 10 + r * 20, 8, 11, lit ? '#ffd86a' : '#141a30', 3, O) + (lit ? path('M' + f(x + 10 + c * (w - 20)) + ' ' + f(top + 10 + r * 20) + 'v11', 'none', ' stroke="#8a5a20"') : ''); }
        x += w + 2;
      }
      s += rect(0, 174, W, 46, '#2a2636');
      for (var cb = 0; cb < 120; cb++) s += '<ellipse cx="' + f(rnd(cb, 68) * W) + '" cy="' + f(177 + rnd(cb, 69) * 42) + '" rx="' + f(3 + rnd(cb, 70) * 3) + '" ry="2.2" fill="' + (cb % 3 ? '#3e3a4e' : '#4a4660') + '"/>';
      s += line(BUS, '#17141f', 27) + line(BUS, '#454258', 22) + line(BUS, '#e8d870', 2, ' stroke-dasharray="7 9"');
      s += '<g transform="translate(362 148)">' + glow(0, 26, 40, '#ffd86a') + rect(-22, 12, 44, 32, '#e8d0a8', 2, O) + path('M-28 14l28 -25l28 25z', '#a01820', O) + rect(-7, 24, 14, 20, '#6a3a1a', 6, O) + circ(3, 35, 1.5, '#eeba30') + rect(9, 18, 9, 9, '#ffe9a0', 1, O) + rect(-18, 18, 9, 9, '#ffe9a0', 1, O) + '</g>';
      return s + motes(10, 0, 100, W, 80, '#ffe9a0') + vignette();
    },
    live: function (p, T) {
      var s = '';
      for (var l = 0; l < 6; l++) { var lx = 44 + l * 58, jump = Math.abs(Math.sin(T * 7 + l)) * 10 * p;
        s += '<g transform="translate(' + lx + ' ' + f(-jump) + ')">' + circ(1.5, 148, 13, '#ffe34a', ' opacity=".18"') + rect(0, 150, 3, 36, '#1c1a28', 1, ' stroke="#6a6a80" stroke-width=".6"') + rect(-4, 142, 11, 11, '#ffe86a', 2, O) + path('M-6 142h15l-7.5 -6z', '#1c1a28') + rect(-4, 184, 11, 4, '#1c1a28', 2) + '</g>'; }
      var b = along(BUS, p), bounce = Math.sin(T * 14) * 2, tilt = Math.sin(T * 9) * 3;
      for (var t = 1; t <= 5; t++) if (p > .02 && p < 1) s += path('M' + f(b[0] - 30 - t * 9) + ' ' + f(b[1] - 62 + t * 10) + 'h' + (-10 - t * 3), 'none', ' stroke="#c8a8ff" stroke-width="2" stroke-linecap="round" opacity="' + f(.7 - t * .12) + '"');
      s += path('M' + f(b[0] + 26) + ' ' + f(b[1] - 36) + 'l46 -14v34z', '#fff3a0', ' opacity=".22"');
      s += '<g transform="translate(' + f(b[0]) + ' ' + f(b[1] - 30 + bounce) + ') rotate(' + f(tilt) + ')"><rect x="-26" y="-48" width="52" height="66" rx="6" fill="#5A2A9A"' + O + '/>';
      for (var fl = 0; fl < 3; fl++) for (var wn = 0; wn < 3; wn++) s += rect(-21 + wn * 15, -43 + fl * 20, 11, 11, '#FFE9A0', 2, O);
      s += rect(-30, 12, 60, 6, '#3A1A6A', 2, O) + circ(-15, 20, 7, '#111') + circ(15, 20, 7, '#111') + circ(-15, 20, 2.5, '#aaa') + circ(15, 20, 2.5, '#aaa') + circ(26, 0, 4, '#FFF6A0') + '</g>';
      if (p > .05 && p < 1 && Math.sin(T * 4) > .6) s += shout(f(b[0] - 40), f(b[1] - 74), 'BANG!', 15, '#ffd86a');
      if (p >= 1) s += shout(200, 50, 'SCREECH!', 30, '#ffe34a');
      return s;
    }
  };

  var RAIL = [[24, 44], [340, 60], [50, 96], [340, 128], [70, 164], [292, 196]];
  S.gringotts = {
    back: function () {
      var s = '<defs>' + grad('sccv', [[0, '#1a1410'], [.6, '#3a2a20'], [1, '#120c08']]) + grad('scwf', [[0, '#8adcf8', .1], [.5, '#8adcf8', .55], [1, '#8adcf8', .05]]) + '</defs>' + rect(0, 0, W, H, 'url(#sccv)');
      [['#2c2018', 36, 1], ['#3a2a1e', 100, 2], ['#2a1e16', 160, 3]].forEach(function (L) { var d = 'M0 ' + L[1]; for (var x = 0; x <= 400; x += 25) d += 'L' + x + ' ' + f(L[1] + rnd(x, L[2]) * 26 - 8); s += path(d + 'V220H0Z', L[0], ' stroke="#00000066" stroke-width="2"'); });
      for (var i = 0; i < 17; i++) { var w = 12 + rnd(i, 71) * 14, h = 10 + rnd(i, 72) * 32; s += path('M' + (i * 25 - 8) + ' -2l' + f(w / 2) + ' ' + f(h) + 'l' + f(w / 2) + ' ' + f(-h) + 'z', '#4a382a', O); }
      s += rect(198, 0, 14, H, 'url(#scwf)');
      for (var d2 = 0; d2 < 10; d2++) s += path('M' + (200 + d2 % 4 * 3) + ' ' + (d2 * 22) + 'v10', 'none', ' stroke="#e0f8ff" stroke-width="1.4" class="sc-tw" style="animation-delay:-' + f(d2 * .3) + 's"');
      [[96, 58, '#6ad0f0'], [372, 96, '#f06aa0'], [18, 146, '#8af090'], [170, 118, '#b08aff'], [248, 74, '#6ad0f0']].forEach(function (c, k) { s += glow(c[0], c[1], 24, c[2], k * .2) + path('M' + (c[0] - 9) + ' ' + (c[1] + 8) + 'l3 -15l5 9l3 -17l5 16l4 -8l2 15z', c[2], O); });
      s += torch(130, 44, .2) + torch(392, 56, .8) + torch(12, 84, .4);
      for (var r = 0; r < RAIL.length - 1; r++) { var a = RAIL[r], b = RAIL[r + 1]; for (var k = 1; k < 6; k++) { var x = lerp(a[0], b[0], k / 6), y = lerp(a[1], b[1], k / 6); if (k % 2) s += rect(x - 2, y + 3, 4, 22 + rnd(k, r) * 14, '#4a2e1a', 1, O); } }
      s += line(RAIL, '#1c0d08', 11) + line(RAIL, '#7a5a3a', 8) + line(RAIL, '#2a180c', 8, ' stroke-dasharray="3 7"') + line(RAIL, '#d8c8a0', 1.8);
      s += '<g transform="translate(336 186)">' + glow(0, 0, 62, '#ffd23a') + circ(0, -4, 36, '#8a7a5a', O) + circ(0, -4, 29, '#5a4a34', O) + circ(0, -4, 13, 'none', ' stroke="#eeba30" stroke-width="3.5"');
      for (var sp = 0; sp < 8; sp++) { var an = sp / 8 * 6.283; s += path('M0 -4L' + f(Math.cos(an) * 20) + ' ' + f(-4 + Math.sin(an) * 20), 'none', ' stroke="#eeba30" stroke-width="2.4"') + circ(Math.cos(an) * 33, -4 + Math.sin(an) * 33, 2, '#eeba30'); }
      s += circ(0, -4, 5, '#ffe27a', O) + '</g>';
      for (var g = 0; g < 46; g++) { var gx = 366 + rnd(g, 73) * 36 - (g % 2) * 74, gy = 214 - rnd(g, 74) * 14; s += '<ellipse cx="' + f(gx) + '" cy="' + f(gy) + '" rx="6" ry="3" fill="' + (g % 3 ? '#eeba30' : '#ffd86a') + '" stroke="#8a5a10" stroke-width=".8"/>'; }
      for (var tw = 0; tw < 7; tw++) s += '<g class="sc-tw" style="animation-delay:-' + f(tw * .4) + 's">' + star(284 + rnd(tw, 75) * 112, 200 + rnd(tw, 76) * 16, 4, '#fff') + '</g>';
      return s + motes(12, 0, 40, W, 160, '#ffd9a0') + vignette();
    },
    live: function (p, T) {
      var c = along(RAIL, p), rattle = Math.sin(T * 30) * 1.2, s = '';
      for (var k = 0; k < 6; k++) if (p > .01 && p < 1) s += star(c[0] - 18 + rnd(k, Math.floor(T * 12)) * 36, c[1] - 2 + rnd(k + 9, Math.floor(T * 12)) * 8, 2.5, '#ffd23a');
      s += glow(c[0], c[1] - 24, 34, '#ffc86a') + '<g transform="translate(' + f(c[0]) + ' ' + f(c[1] - 12 + rattle) + ')">';
      s += circ(-7, -18, 8, '#f0c8a0', O) + path('M-15 -20q1 -10 10 -9q8 1 7 9q-8 -5 -17 0z', '#5a3418', O) + circ(9, -17, 7, '#c8b080', O) + path('M4 -20l-9 -8l5 11zM14 -20l9 -8l-5 11z', '#c8b080', O) + circ(-9, -18, 1.3, '#1c0d08') + circ(-4, -18, 1.3, '#1c0d08') + circ(7, -17, 1.3, '#1c0d08') + circ(12, -17, 1.3, '#1c0d08');
      s += path('M-23 -13h46l-6 20h-34z', '#8a5a2a', O) + rect(-25, -15, 50, 5, '#b08048', 2, O) + path('M-12 -10l2 17M0 -10v17M12 -10l-2 17', 'none', ' stroke="#4a2a10" stroke-width="1.4"') + circ(-12, 9, 6, '#3a3a40', O) + circ(12, 9, 6, '#3a3a40', O) + circ(-12, 9, 2, '#bbb') + circ(12, 9, 2, '#bbb') + rect(20, -10, 7, 9, '#ffe86a', 2, O) + '</g>';
      if (p >= 1) s += shout(190, 112, 'VAULT REACHED!', 24, '#ffe34a');
      return s;
    }
  };

  S.burrow = {
    back: function () {
      var s = '<defs>' + grad('scbw', [[0, '#b07a48'], [1, '#d8a466']]) + '</defs>' + rect(0, 0, W, 150, 'url(#scbw)');
      for (var i = 0; i < 70; i++) s += rect(rnd(i, 81) * W, rnd(i, 82) * 145, 14 + rnd(i, 83) * 16, 8, i % 2 ? '#a86c3c' : '#e8b478', 3, ' opacity=".35"');
      s += rect(0, 0, W, 14, '#6a3e20', 0, O) + path('M0 14l60 2M150 14l-6 136M276 14l8 136', 'none', ' stroke="#1c0d08" stroke-width="11"') + path('M150 14l-6 136M276 14l8 136', 'none', ' stroke="#7a4a26" stroke-width="8"');
      s += rect(294, 22, 82, 62, '#bfe4f4', 3) + circ(358, 40, 10, '#fff3a0') + path('M294 70q22 -18 44 -4t38 -8v26h-82z', '#6aaa4a') + '<g class="sc-sway">' + path('M310 74q-2 -8 8 -8q2 -8 8 -4q4 6 -2 12z', '#f4ecd8', O) + path('M324 64l5 1l-4 3z', '#e8a030') + '</g>';
      s += rect(294, 22, 82, 62, 'none', 3, ' stroke="#6a3a1a" stroke-width="6"') + path('M335 22v62M294 52h82', 'none', ' stroke="#6a3a1a" stroke-width="3"') + path('M290 22q14 24 0 56zM380 22q-14 24 0 56z', '#c8443a', O);
      [[170, 24], [192, 30], [262, 26]].forEach(function (h, k) { s += '<g class="sc-hang" style="animation-delay:-' + k + 's">' + path('M' + h[0] + ' 14v' + (h[1] - 14), 'none', ' stroke="#2a1a12" stroke-width="1.5"') + path('M' + (h[0] - 8) + ' ' + h[1] + 'h16l-3 13q-5 5 -10 0z', k % 2 ? '#c87a3a' : '#9a9aa8', O) + '</g>'; });
      s += rect(8, 148, 0, 0, 'none') + path('M168 150V104q0 -16 22 -16t22 16v46z', '#3a1c10', O) + glow(190, 138, 34, '#ffab3a') + flame(184, 148, .9) + flame(196, 148, .7) + path('M164 92h52', 'none', ' stroke="#6a3a1a" stroke-width="7"');
      s += _.planks(150, '#7a4e2a', '#855630') + '<ellipse cx="190" cy="188" rx="110" ry="22" fill="#a83838" stroke="#e8c070" stroke-width="3" stroke-dasharray="5 3" opacity=".8"/>';
      s += rect(216, 116, 160, 9, '#c08a50', 2, O) + rect(222, 125, 148, 25, '#9a6a3a', 2, O) + path('M246 125v25M296 125v25M346 125v25', 'none', O) + circ(234, 137, 2, '#eeba30') + circ(308, 137, 2, '#eeba30');
      s += path('M22 196q-4 -24 8 -24h30q12 0 8 24q-23 10 -46 0z', '#b08048', O) + circ(34, 172, 9, '#e8433a', O) + circ(52, 170, 10, '#eeba30', O) + circ(46, 178, 7, '#3f7ac8', O) + path('M36 166l24 -18M48 164l-18 -20', 'none', ' stroke="#d8d8e0" stroke-width="2" stroke-linecap="round"');
      return s + motes(14, 40, 60, 340, 110, '#fff0b0') + vignette();
    },
    live: function (p, T) {
      var s = '<g transform="translate(78 80)"><circle r="63" fill="#6a3a1a"' + O + '/><circle r="58" fill="#f6e6c4"' + O + '/><circle r="50" fill="none" stroke="#c8a060" stroke-width="1.2" stroke-dasharray="2 4"/>';
      [['HOME', 0], ['WORK', 90], ['SCHOOL', 180], ['TRAVELLING', 270]].forEach(function (L) { var a = (L[1] - 90) * Math.PI / 180; s += '<text x="' + f(Math.cos(a) * 36) + '" y="' + f(Math.sin(a) * 36 + 3) + '" text-anchor="middle" font-size="' + (L[0].length > 6 ? 7 : 9) + '" font-weight="900" font-family="Georgia,serif" fill="#5A3A1A">' + L[0] + '</text>'; });
      var ang = (lerp(270, 360, p) - 90) * Math.PI / 180, hx = Math.cos(ang) * 44, hy = Math.sin(ang) * 44;
      s += path('M0 0L' + f(hx) + ' ' + f(hy), 'none', ' stroke="#1c0d08" stroke-width="7" stroke-linecap="round"') + path('M0 0L' + f(hx) + ' ' + f(hy), 'none', ' stroke="#b3262a" stroke-width="4.5" stroke-linecap="round"') + circ(hx, hy, 7, '#b3262a', O) + circ(0, 0, 6, '#eeba30', O) + '</g>';
      s += '<text x="78" y="157" text-anchor="middle" font-size="12" font-weight="900" font-family="Georgia,serif" fill="#fff0c8" stroke="#1c0d08" stroke-width="3" paint-order="stroke">Mum</text>';
      var awake = Math.min(6, Math.floor(p * 7)), spots = [[236, 104], [150, 176], [260, 190], [350, 104], [298, 92], [222, 56]];
      for (var o = 0; o < awake; o++) { var m = spots[o]; s += glow(m[0], m[1], 26, '#fff0a0'); for (var k = 0; k < 3; k++) { var a2 = T * 2.4 + k * 2.1 + o; s += star(m[0] + Math.cos(a2) * 22, m[1] + Math.sin(a2) * 12, 3, '#fff8c0'); } }
      if (awake > 0) s += '<g transform="translate(236 ' + f(104 + Math.sin(T * 6) * 5) + ') rotate(' + f(Math.sin(T * 6) * 20) + ')">' + rect(-13, -7, 26, 14, '#f6e06a', 5, O) + '</g><ellipse cx="260" cy="113" rx="17" ry="4" fill="#e8f0f8"' + O + '/>' + circ(222, 96 - (T * 14) % 16, 3, '#fff', ' opacity=".7"') + circ(250, 94 - (T * 18) % 20, 4, '#fff', ' opacity=".6"');
      if (awake > 1) s += '<g transform="translate(150 174)">' + path('M-13 -18L' + f(6 + Math.sin(T * 10) * 4) + ' 8M13 -18L' + f(-6 - Math.sin(T * 10) * 4) + ' 8', 'none', ' stroke="#e0e0ea" stroke-width="3" stroke-linecap="round"') + path('M-18 8q18 ' + f(10 + Math.sin(T * 4) * 3) + ' 36 0q-6 16 -18 16t-18 -16z', '#c8443a', O) + '</g>';
      if (awake > 2) s += '<g transform="translate(' + f(268 + Math.sin(T * 1.6) * 80) + ' 196) rotate(' + f(Math.sin(T * 4) * 18) + ')">' + rect(-2, -52, 4, 58, '#8a5a2a', 2, O) + path('M-9 4h18l7 18h-32z', '#d8a84a', O) + path('M-6 8l-4 13M0 8v13M6 8l4 13', 'none', ' stroke="#8a6020"') + '</g>';
      if (awake > 3) s += '<g transform="translate(350 104)"><ellipse rx="17" ry="13" fill="#7a7a8e"' + O + '/>' + path('M14 -4l12 -8', 'none', ' stroke="#7a7a8e" stroke-width="5"') + rect(-8, -17, 16, 5, '#5a5a6e', 2, O) + '</g>' + circ(378, 88 - (T * 20 % 22), 6, '#fff', ' opacity=".6"');
      if (awake > 4) s += '<g transform="translate(298 ' + f(92 + Math.sin(T * 5) * 5) + ') rotate(' + f(Math.sin(T * 3) * 12) + ')">' + rect(-10, -12, 20, 18, '#f6f0e0', 3, O) + path('M10 -8q10 0 7 10', 'none', ' stroke="#f6f0e0" stroke-width="3"') + path('M-10 -3h20', 'none', ' stroke="#3f7ac8" stroke-width="3"') + '</g>';
      if (awake > 5) for (var n = 0; n < 9; n++) { var u = (T * 22 + n * 19) % 80; s += star(150 + (n * 41) % 230, 120 - u, 2 + (1 - u / 80) * 4, '#fff3a0'); }
      if (p >= 1) s += shout(214, 46, "Mum's home!", 22, '#ff8a6a');
      return s;
    }
  };

  S.lake = {
    back: function () {
      var s = '<defs>' + grad('scwt', [[0, '#3a98b0'], [.5, '#14506a'], [1, '#041620']]) + '</defs>' + rect(0, 0, W, H, 'url(#scwt)');
      for (var r = 0; r < 6; r++) s += path('M' + (30 + r * 70) + ' 0l' + (44 + r * 4) + ' 200h-30l-' + (22 + r * 3) + ' -200z', '#cff8ff', ' class="sc-tw" opacity=".09" style="animation-delay:-' + f(r * .7) + 's"');
      s += path('M0 8q20 -8 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V0H0z', '#a8e8f8', ' opacity=".55"');
      s += path('M0 170q30 -52 60 -28q20 -60 52 -22q30 20 60 18v82H0zM250 164q24 -40 48 -16q26 -52 56 -12q20 -20 46 -8v92H250z', '#0e3444');
      [[60, 60, 26], [240, 40, 19], [180, 96, 13]].forEach(function (q, k) { for (var j = 0; j < 4; j++) { var x = j * 24 + (j % 2) * 6, y = q[1] + (j % 2) * 9; s += '<g class="sc-swim" style="animation-duration:' + q[2] + 's;animation-delay:-' + f(k * 5 + 2) + 's"><g transform="translate(' + x + ' ' + y + ')">' + path('M0 0q8 -7 17 0q-9 7 -17 0zM16 0l7 -5v10z', '#0a2a3a') + '</g></g>'; } });
      s += rect(316, 92, 18, 100, '#4a6a68', 2, O) + rect(358, 120, 18, 72, '#3e5a5a', 2, O) + rect(310, 84, 30, 10, '#5a7a74', 2, O) + path('M316 120h18M316 150h18M358 150h18', 'none', O);
      s += path('M0 192q50 -10 100 2t110 -4t100 4t90 -6v32H0z', '#24382c', O);
      for (var w = 0; w < 14; w++) { var x2 = 8 + w * 29 + rnd(w, 91) * 10, h2 = 36 + rnd(w, 92) * 56, col = ['#1e6a3a', '#2e8a4a', '#186050'][w % 3]; s += '<g class="sc-sway" style="animation-delay:-' + f(rnd(w, 93) * 4) + 's">' + path('M' + f(x2) + ' 206c-14 -' + f(h2 * .3) + ' 14 -' + f(h2 * .55) + ' 0 -' + f(h2) + 'c18 ' + f(h2 * .4) + ' -6 ' + f(h2 * .65) + ' 8 ' + f(h2) + 'z', col, O) + '</g>'; }
      s += '<g transform="translate(248 196)">' + rect(-14, -10, 28, 16, '#8a5a2a', 3, O) + rect(-15, -14, 30, 7, '#a87038', 3, O) + rect(-3, -10, 6, 7, '#eeba30', 1, O) + glow(0, -6, 26, '#ffe27a') + '</g>';
      for (var st = 0; st < 26; st++) s += '<ellipse cx="' + f(rnd(st, 94) * W) + '" cy="' + f(198 + rnd(st, 95) * 20) + '" rx="' + f(3 + rnd(st, 96) * 6) + '" ry="3" fill="' + (st % 2 ? '#4a6058' : '#6a7a6a') + '"/>';
      for (var b = 0; b < 26; b++) s += circ(rnd(b, 97) * W, 80 + rnd(b, 98) * 140, 1 + rnd(b, 99) * 1.6, '#dff8ff', ' class="sc-mote" style="animation-duration:' + f(4 + rnd(b, 100) * 4) + 's;animation-delay:-' + f(rnd(b, 101) * 6) + 's"');
      return s + vignette();
    },
    live: function (p, T) {
      var s = '', n = Math.ceil((1 - p) * 16);
      for (var i = 0; i < n; i++) { var u = (T * 34 + i * 31) % 160, x = 152 + Math.sin(i * 7 + T * 2) * (8 + u * .18), r = 2.5 + i % 3 * 2; s += circ(x, 130 - u, r, '#bff0ff', ' opacity=".25" stroke="#e8fcff" stroke-width="1.4"') + circ(x - r * .35, 130 - u - r * .35, r * .28, '#fff'); }
      var swim = Math.sin(T * 3) * 4;
      s += '<g transform="translate(150 ' + f(140 + swim) + ')">' + path('M-7 26q-8 10 -12 ' + f(18 + swim) + 'M7 26q8 10 12 ' + f(18 - swim), 'none', ' stroke="#2a2a40" stroke-width="8" stroke-linecap="round"') + path('M-19 ' + f(44 + swim) + 'l-10 9l14 0zM19 ' + f(44 - swim) + 'l10 9l-14 0z', '#3f8a6a', O);
      s += path('M-11 10q11 -6 22 0l3 20q-14 6 -28 0z', '#9a2028', O) + path('M-11 16q-14 -2 -18 ' + f(-6 + swim) + 'M11 16q14 -2 18 ' + f(-6 - swim), 'none', ' stroke="#f0c8a0" stroke-width="5" stroke-linecap="round"') + circ(0, -2, 13, '#f0c8a0', O) + path('M-13 -3q-2 -17 14 -15q15 0 12 16q-5 -9 -8 -9q-6 6 -18 8z', '#5a3418', O) + circ(-4, 0, 1.6, '#1c0d08') + circ(6, 0, 1.6, '#1c0d08') + path('M-2 6q3 3 7 0', 'none', O) + path('M-12 4l-5 2M-12 7l-4 3M12 4l5 2M12 7l4 3', 'none', ' stroke="#3f8a6a" stroke-width="1.6"') + '</g>';
      for (var gl = 0; gl < 2; gl++) { var gx = lerp(400 + gl * 30, 210 + gl * 20, p), gy = 170 - gl * 40 + Math.sin(T * 4 + gl) * 6;
        s += '<g transform="translate(' + f(gx) + ' ' + f(gy) + ')">' + path('M-14 6q-10 8 -14 ' + f(Math.sin(T * 6 + gl) * 6) + 'M14 6q10 8 14 ' + f(Math.sin(T * 6 + gl + 2) * 6) + 'M-8 10l-5 12M8 10l5 12', 'none', ' stroke="#3e8a5a" stroke-width="3.5" stroke-linecap="round"') + '<ellipse rx="16" ry="12" fill="#3e8a5a"' + O + '/>' + path('M-10 -9l-4 -9l9 6zM10 -9l4 -9l-9 6z', '#6ab080', O) + circ(-6, -3, 3.5, '#ffe34a', O) + circ(6, -3, 3.5, '#ffe34a', O) + circ(-6, -3, 1.2, '#000') + circ(6, -3, 1.2, '#000') + path('M-6 5l3 -2l3 2l3 -2l3 2', 'none', ' stroke="#fff" stroke-width="1.2"') + '</g>'; }
      s += '<g transform="translate(34 40)">' + rect(-10, -22, 20, 44, '#0a2a3a', 8, ' stroke="#dff8ff" stroke-width="2"') + rect(-6, -18 + 36 * p, 12, 36 * (1 - p), p > .8 ? '#ff8a6a' : '#9ae8ff', 4) + '<text x="0" y="35" text-anchor="middle" font-size="10" font-weight="900" fill="#dff8ff">AIR</text></g>';
      if (p >= 1) s += shout(206, 66, 'Out of air!', 28, '#ffe34a');
      return s;
    }
  };

  var WALK = [[16, 206], [70, 170], [36, 140], [108, 98], [90, 66], [176, 74], [210, 134], [286, 124], [262, 64], [334, 44], [356, 96]];
  S.borgin = {
    back: function () {
      var s = '<defs><radialGradient id="scpm" cx="50%" cy="48%" r="68%"><stop offset="0" stop-color="#f4e4b4"/><stop offset=".7" stop-color="#d8bc82"/><stop offset="1" stop-color="#7a5428"/></radialGradient></defs>' + rect(0, 0, W, H, 'url(#scpm)');
      for (var i = 0; i < 46; i++) s += circ(rnd(i, 111) * W, rnd(i, 112) * H, 4 + rnd(i, 113) * 18, '#8a6430', ' opacity=".09"');
      s += circ(318, 178, 20, 'none', ' stroke="#8a5a20" stroke-width="3" opacity=".3"') + path('M134 0l6 90l-4 130M266 0l-5 110l6 110', 'none', ' stroke="#8a6430" stroke-width="1" opacity=".45"');
      s += rect(5, 5, 390, 210, 'none', 4, ' stroke="#5a3a18" stroke-width="2"') + rect(9, 9, 382, 202, 'none', 3, ' stroke="#5a3a18" stroke-width=".8"');
      [[60, 20, 60, 34], [150, 16, 70, 40], [236, 14, 48, 30], [20, 90, 50, 40], [130, 104, 60, 36], [222, 150, 50, 36], [300, 140, 70, 30], [100, 170, 70, 30], [286, 68, 36, 28], [146, 154, 50, 26], [20, 30, 30, 34]].forEach(function (k, n) {
        s += rect(k[0] + 3, k[1] + 3, k[2], k[3], '#5a3a18', 2, ' opacity=".22"') + rect(k[0], k[1], k[2], k[3], '#c8a86c', 2, ' stroke="#4a2c10" stroke-width="1.4"') + path('M' + k[0] + ' ' + k[1] + 'l' + k[2] / 2 + ' ' + k[3] / 2 + 'l' + k[2] / 2 + ' ' + -k[3] / 2 + 'M' + (k[0] + k[2] / 2) + ' ' + (k[1] + k[3] / 2) + 'v' + k[3] / 2, 'none', ' stroke="#4a2c10" stroke-width="1"');
        for (var h = 1; h < 5; h++) s += path('M' + (k[0] + h * k[2] / 5) + ' ' + (k[1] + 3) + 'l-4 6', 'none', ' stroke="#4a2c10" stroke-width=".7" opacity=".6"');
      });
      s += line(WALK, '#f8ecc4', 17) + line(WALK, '#6a4a20', 18, ' opacity=".18"') + line(WALK, '#3a2410', 1.6, ' stroke-dasharray="4 5"');
      s += '<g transform="translate(362 186)">' + circ(0, 0, 19, 'none', ' stroke="#4a2c10" stroke-width="1.2"') + path('M0 -24l5 19l19 5l-19 5l-5 19l-5 -19l-19 -5l19 -5z', '#8a2a1a', ' stroke="#4a2c10" stroke-width="1"') + '<text y="-26" text-anchor="middle" font-size="8" font-weight="900" fill="#4a2c10">N</text></g>';
      s += '<text x="20" y="218" font-size="10" fill="#3A2A14" font-style="italic" font-weight="800" font-family="Georgia,serif">from Diagon Alley</text><text x="118" y="208" font-size="14" fill="#3A2A14" font-style="italic" font-weight="900" font-family="Georgia,serif" transform="rotate(-8 118 208)">Knockturn Alley</text>';
      s += '<g transform="translate(356 96)">' + glow(0, 4, 40, '#ffb347') + rect(-27, -22, 54, 42, '#4a3420', 2, O) + path('M-33 -22l33 -19l33 19z', '#2a1a0a', O) + rect(-8, -2, 16, 22, '#140a04', 7, O) + rect(-22, -12, 10, 12, '#ffd86a', 4, O) + rect(12, -12, 10, 12, '#ffd86a', 4, O) + '<text y="-46" text-anchor="middle" font-size="10" font-weight="900" font-family="Georgia,serif" fill="#3A2A14">Borgin &amp; Burkes</text></g>';
      s += glow(60, 40, 130, '#ffcf7a') + glow(300, 190, 110, '#ffcf7a', .5);
      return s + vignette();
    },
    live: function (p, T) {
      var s = '';
      for (var fz = 0; fz < 4; fz++) s += '<ellipse cx="' + f((60 + fz * 90 + T * 6) % 440 - 20) + '" cy="' + (50 + fz * 40) + '" rx="44" ry="9" fill="#fff" opacity=".2"/>';
      var d = along(WALK, p), red = p > .85, steps = Math.floor(p * 34);
      for (var k = 1; k < steps; k++) { var a = along(WALK, k / 34), b = along(WALK, (k + .4) / 34), an = Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3, side = k % 2 ? 4 : -4; s += '<g transform="translate(' + f(a[0]) + ' ' + f(a[1]) + ') rotate(' + f(an) + ') translate(0 ' + side + ')" fill="#3a2410" opacity=".7"><ellipse cx="1" cy="0" rx="3.4" ry="2"/><circle cx="-3.6" cy="0" r="1.4"/></g>'; }
      if (red) s += glow(d[0], d[1], 34, '#ff2a1a');
      s += '<g transform="translate(' + f(d[0]) + ' ' + f(d[1]) + ')">' + circ(0, 0, red ? 12 + Math.sin(T * 10) * 2 : 10.5, red ? '#d8221a' : '#7a1410', O) + path('M-7 5q0 -9 3 -10q-1 -9 4 -9t4 9q3 1 3 10z', '#140a0c', ' stroke="#f4e4b4" stroke-width=".8"') + circ(-1.6, -7, 1, '#7ce060') + circ(1.6, -7, 1, '#7ce060') + '</g>';
      if (p >= 1) s += shout(200, 32, "He's here!", 26, '#ff6a4a');
      return p > .9 ? '<g transform="translate(' + f(Math.sin(T * 30) * 2) + ' 0)">' + s + '</g>' : s;
    }
  };
})();
