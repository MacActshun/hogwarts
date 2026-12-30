/* Hogwarts Arcade: two hidden pixel games, styled like Chrome's no-internet dinosaur game.
   Forbidden Forest Dash: run, jump the Skrewts and spiders, duck the Cornish pixies.
   Snitch Chase: hold to fly, stay between the stadium towers, dodge Bludgers, catch the Snitch.
   Space / Up / tap = jump or fly. Down = duck. Esc = close. */
(function () {
  var testPlay = false;
  var W = 600, H = 180, PX = 3; // logical canvas, pixel size for sprites
  var cv, cx, raf = 0, game = null, last = 0, keys = {}, who = 'Harry', root;
  var INK = '#535353', BG = '#F7F7F7';

  /* ---------- tiny sprite helper: each string row is pixels; letters map to colors ---------- */
  function spr(rows, pal, x, y, s, flip) {
    s = s || PX;
    for (var r = 0; r < rows.length; r++) for (var c = 0; c < rows[r].length; c++) {
      var ch = rows[r][flip ? rows[r].length - 1 - c : c]; if (ch === '.' || ch === ' ') continue;
      cx.fillStyle = pal[ch] || INK; cx.fillRect(Math.round(x + c * s), Math.round(y + r * s), s, s);
    }
  }
  function sprW(rows, s) { return rows[0].length * (s || PX); }
  function sprH(rows, s) { return rows.length * (s || PX); }

  /* ---------- the four heroes (palette swap: h = hair, k = skin, g = glasses, r/y = scarf) ---------- */
  var HERO = {
    Harry: { h: '#16161A', g: '#202020', k: '#F1C9A5', bushy: false },
    Ron: { h: '#EE8A2C', g: null, k: '#F6D2B8', bushy: false },
    Hermione: { h: '#A8582E', g: null, k: '#EBC29C', bushy: true },
    Neville: { h: '#9A6038', g: null, k: '#F1C9A5', bushy: false, toad: true }
  };
  var RUN1 = [
    '...hhhh.....',
    '..hhhhhh....',
    '..hkkkkk....',
    '..kgkgkk....',
    '...kkkk.....',
    '..rryrr.....',
    '.oooooooo...',
    'kooooooook..',
    '..oooooo....',
    '..oooooo....',
    '..oo..oo....',
    '.oo....oo...',
    '.bb.....bb..'];
  var RUN2 = RUN1.slice(0, 10).concat([
    '...oooo.....',
    '...o..oo....',
    '..bb...bb...']);
  var DUCK = [
    '............hhhh..',
    '...........hhhhhh.',
    '.oooooooooohkkkkk.',
    'koooooooooorkgkgk.',
    '.ooooooooooyrkkk..',
    '..oo......oo......',
    '.bb......bb.......'];
  function heroPal() { var h = HERO[who] || HERO.Harry; return { h: h.h, k: h.k, g: h.g || h.k, r: '#AE0001', y: '#D3A625', o: '#3B3B3B', b: '#222' }; }
  function bushy(rows) { if (!(HERO[who] || {}).bushy) return rows; var o = rows.slice(); o[0] = '.hhhhhh.....'; o[1] = 'hhhhhhhh....'; o[2] = 'hhkkkkkh....'; o[3] = 'hhgkgkkh....'; return o; }

  /* ---------- forest creatures ---------- */
  var SKREWT = [
    '.............yff..',
    '..aaaaaaaaa..fFFf.',
    '.aAaaAaaAaaa..ff..',
    'aAAaAAaAAaAaa.....',
    'pAaaAaaAaaAaaS....',
    'ppaaaaaaaaaaaSS...',
    '.p.l.l.l.l.l.l....',
    '..l.l.l.l.l.l.....'];
  var SKREWT2 = [
    '..............y...',
    '..aaaaaaaaa..yf...',
    '.aAaaAaaAaaa.fFf..',
    'aAAaAAaAAaAaa.f...',
    'pAaaAaaAaaAaaS....',
    'ppaaaaaaaaaaaSS...',
    '.pl.l.l.l.l.l.....',
    '..l.l.l.l.l.l.....'];
  var SPIDER = [
    '.l..l......l..l.',
    '..l..l....l..l..',
    'l..l.hhhhhh.l..l',
    '.l..hHHhhHHh..l.',
    '..lhhhHhhHhhhl..',
    'l.hhhhhhhhhhhh.l',
    '.lheehhhhheehl..',
    'l.hhhhhhhhhhhh.l',
    '..lhh.ffff.hhl..',
    '.l...l....l...l.'];
  var SPIDER2 = [
    'l...l......l...l',
    '.l..l......l..l.',
    '..l..hhhhhh..l..',
    'l..lhHHhhHHhl..l',
    '.l.hhhHhhHhhh.l.',
    '..hhhhhhhhhhhh..',
    'l.heehhhhheeh..l',
    '.lhhhhhhhhhhhhl.',
    '..hh..ffff..hh..',
    '.l..l......l..l.'];
  /* A proper spider, built on a grid: small head with red eyes, round abdomen, eight long legs with knees high above the body. */
  function makeSpider(ph) {
    var Wd = 27, Ht = 11, g = []; for (var r = 0; r < Ht; r++) g.push(new Array(Wd).fill('.'));
    function set(x, y, c) { if (x >= 0 && x < Wd && y >= 0 && y < Ht) g[y][x] = c; }
    function line(x0, y0, x1, y1) { var dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, e = dx + dy; for (var n = 0; n < 40; n++) { set(x0, y0, 'l'); if (x0 === x1 && y0 === y1) break; var e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } } }
    /* nested arches so the legs never cross: outer legs highest and widest */
    var K = [[3, 0, 0], [5, 2, 2], [7, 4, 4], [9, 5, 6]];
    K.forEach(function (k, i) { var up = (i + ph) % 2;
      line(11, 7, k[0], k[1] + up); line(k[0], k[1] + up, k[2] + up, 10);              /* front legs */
      line(15, 7, 26 - k[0], k[1] + 1 - up); line(26 - k[0], k[1] + 1 - up, 26 - k[2] - (1 - up), 10); /* back legs */
    });
    for (var y = 4; y <= 9; y++) for (var x = 13; x <= 22; x++) { var dx2 = (x - 17.5) / 4, dy2 = (y - 6.8) / 2.4; if (dx2 * dx2 + dy2 * dy2 <= 1) set(x, y, 'h'); }
    set(16, 5, 'H'); set(18, 6, 'H'); set(17, 7, 'H');
    for (y = 6; y <= 8; y++) for (x = 9; x <= 13; x++) { var a2 = (x - 11.2) / 2, b2 = (y - 7.2) / 1.3; if (a2 * a2 + b2 * b2 <= 1) set(x, y, 'h'); }
    set(10, 7, 'e'); set(10, 6, 'e');
    return g.map(function (r) { return r.join(''); });
  }
  var SPIDER = makeSpider(0), SPIDER2 = makeSpider(1);
  var PIX1 = [
    'w........w',
    'ww......ww',
    '.wwbbbbww.',
    '...bBbB...',
    '...bbbb...',
    '....bb....',
    '...b..b...'];
  var PIX2 = [
    '..........',
    '...bbbb...',
    'wwwbBbBwww',
    'ww.bbbb.ww',
    '....bb....',
    '...b..b...',
    '..........'];
  var CREAT = { s: '#5A5A5A', S: '#2E2E2E', y: '#FFE08A', f: '#FFB347', F: '#FF6A00', a: '#7A7470', A: '#45403C', p: '#2A2522', l: '#3E3A36', w: '#9CC7E8', b: '#3D6FA8', B: '#111', h: '#3A3532', H: '#77706A', e: '#D32F2F' };

  /* ---------- Quidditch ---------- */
  var BROOM = [
    '......hhhh..........',
    '.....hhhhhh.........',
    '.....kgkgkk.........',
    '......kkkk..........',
    '.....rryrr..........',
    '....oooooook........',
    'tt..oooooo..........',
    'tttwwwwwwwwwwwwwwwd.',
    'tt...bb..bb.........'];
  var SNITCH1 = ['vv.....vv', '.vvGGGvv.', '..GGgGG..', '...GGG...'];
  var SNITCH2 = ['.........', '.vvGGGvv.', 'vvGGgGGvv', '...GGG...'];
  var BLUD = ['..bbbb..', '.bBbbbb.', 'bBbbbbbb', 'bbbbbbbb', 'bbbbbbbb', '.bbbbbb.', '..bbbb..'];
  var QPAL = { v: '#C9CED6', t: '#8B5A2B', w: '#8B5A2B', d: '#5A3A1E', G: '#D4AF37', g: '#FFF1A8', b: '#3A3A3A', B: '#888' };

  /* ---------- shared bits ---------- */
  function hiKey(id) { return 'wizArcade_' + id + '_' + (testPlay ? 'parent' : window.S && S.boy || 'x'); }
  function getHi(id) { try { return Number(localStorage.getItem(hiKey(id))) || 0; } catch (e) { return 0; } }
  function setHi(id, v) { try { localStorage.setItem(hiKey(id), String(v)); } catch (e) {} }
  function pad(n) { n = String(Math.floor(n)); while (n.length < 5) n = '0' + n; return n; }
  function txt(t, x, y, size, align, col) { cx.fillStyle = col || INK; cx.font = 'bold ' + (size || 12) + 'px "Courier New", monospace'; cx.textAlign = align || 'left'; cx.fillText(t, x, y); }
  function hit(a, b, pad) { pad = pad || 4; return a.x + pad < b.x + b.w - pad && a.x + a.w - pad > b.x + pad && a.y + pad < b.y + b.h - pad && a.y + a.h - pad > b.y + pad; }
  function clearScr(night) { cx.fillStyle = night ? '#1E1E24' : BG; cx.fillRect(0, 0, W, H); }

  /* ================= Game 1: Forbidden Forest Dash ================= */
  function Dash() {
    /* Simple, like the no-internet dinosaur game: light grey world, a ground line, a few trees, the heroes and the creatures. */
    var GY = 150;
    var g = { id: 'dash', y: 0, vy: 0, duck: false, obs: [], t: 0, dist: 0, speed: 4, next: 60, over: false, started: false, frame: 0, hi: getHi('dash'), night: false, trees: [], specks: [] };
    for (var i = 0; i < 3; i++) g.trees.push({ x: 120 + i * 230 + Math.random() * 80, h: 40 + Math.random() * 25 });
    for (i = 0; i < 26; i++) g.specks.push({ x: Math.random() * W, y: GY + 4 + Math.random() * 14, w: 2 + Math.floor(Math.random() * 4) });
    g.jump = function () { if (g.over) { var n = Dash(); game = n; n.started = true; n.jump(); return; } g.started = true; if (g.y === 0) g.vy = 9.5; };
    g.box = function () { var rows = g.duck ? DUCK : RUN1; return { x: 50, y: GY - sprH(rows) - g.y, w: sprW(rows), h: sprH(rows) }; };
    g.step = function (dt) {
      if (!g.started || g.over) return;
      g.t += dt; g.speed = Math.min(8, 4 + g.dist / 1500); g.dist += g.speed * dt * .15;
      g.duck = !!keys.down && g.y === 0;
      if (g.y > 0 || g.vy > 0) { g.vy -= (keys.down ? 1.4 : .55) * dt; g.y = Math.max(0, g.y + g.vy * dt); if (g.y === 0) g.vy = 0; }
      g.frame += dt * .18;
      g.night = Math.floor(g.dist / 700) % 2 === 1;
      g.trees.forEach(function (t) { t.x -= g.speed * .35 * dt; if (t.x < -40) { t.x += W + 120 + Math.random() * 150; t.h = 40 + Math.random() * 25; } });
      g.specks.forEach(function (k) { k.x -= g.speed * dt; if (k.x < -6) k.x += W + 6; });
      g.next -= g.speed * dt;
      if (g.next <= 0) {
        var r = Math.random(), o;
        if (g.dist > 150 && r < .28) { var hy = Math.random() < .5 ? GY - 28 : GY - 8; o = { k: 'pix', x: W + 10, y: hy - sprH(PIX1), w: sprW(PIX1), h: sprH(PIX1) }; }
        else if (r < .64) o = { k: 'skrewt', x: W + 10, y: GY - sprH(SKREWT), w: sprW(SKREWT), h: sprH(SKREWT) };
        else o = { k: 'spider', x: W + 10, y: GY - sprH(SPIDER), w: sprW(SPIDER), h: sprH(SPIDER) };
        g.obs.push(o); g.next = 230 + Math.random() * 220 + g.speed * 12;
      }
      var me = g.box();
      g.obs.forEach(function (o) { o.x -= g.speed * (o.k === 'pix' ? 1.15 : 1) * dt; if (hit(me, o, 7)) die(); });
      g.obs = g.obs.filter(function (o) { return o.x > -80; });
    };
    function die() { g.over = true; if (g.dist > g.hi) { g.hi = Math.floor(g.dist); setHi('dash', g.hi); } }
    function tree(x, h, c) { /* a simple stacked pine, one colour */
      cx.fillStyle = c; cx.fillRect(Math.round(x) + 9, GY - 10, 6, 10);
      for (var t = 0; t < 3; t++) { var top = GY - h + t * h * .27, w = 8 + t * 5; for (var r = 0; r < h * .34; r += 3) { var ww = Math.round(w * (r / (h * .34)) + 3); cx.fillRect(Math.round(x) + 12 - ww, Math.round(top + r), ww * 2, 3); } }
    }
    g.draw = function () {
      var ink = g.night ? '#D8D8D8' : INK, soft = g.night ? '#3A3A44' : '#DCDCDC';
      clearScr(g.night);
      if (g.night) { cx.fillStyle = '#EDEDED'; cx.beginPath(); cx.arc(W - 70, 42, 12, 0, 7); cx.fill(); cx.fillStyle = '#1E1E24'; cx.beginPath(); cx.arc(W - 64, 38, 11, 0, 7); cx.fill(); }
      g.trees.forEach(function (t) { tree(t.x, t.h, soft); });
      cx.fillStyle = ink; cx.fillRect(0, GY, W, 2);
      g.specks.forEach(function (k) { cx.fillRect(Math.round(k.x), Math.round(k.y), k.w, 2); });
      var pal = heroPal(), me = g.box();
      if (g.night) pal.o = '#8A8A96';
      var rows = g.duck ? DUCK : (g.y > 0 || !g.started || g.over ? RUN1 : (Math.floor(g.frame) % 2 ? RUN2 : RUN1));
      spr(g.duck ? rows : bushy(rows), pal, me.x, me.y);
      if ((HERO[who] || {}).toad && !g.duck) spr(['gg', 'gG'], { g: '#6BA82E', G: '#2E5A12' }, me.x + 27, me.y + 21);
      var C = Object.assign({}, CREAT); if (g.night) { C.h = '#B8B8C4'; C.H = '#E0E0EA'; C.l = '#B8B8C4'; }
      g.obs.forEach(function (o) {
        if (o.k === 'pix') spr(Math.floor(g.t / 8) % 2 ? PIX1 : PIX2, C, o.x, o.y);
        else if (o.k === 'spider') spr(Math.floor(g.t / 5) % 2 ? SPIDER : SPIDER2, C, o.x, o.y);
        else spr(Math.floor(g.t / 6) % 2 ? SKREWT : SKREWT2, C, o.x, o.y);
      });
      txt('HI ' + pad(g.hi) + '  ' + pad(g.dist), W - 12, 22, 14, 'right', ink);
      txt('FORBIDDEN FOREST DASH', 12, 22, 12, 'left', ink);
      if (!g.started) { txt('Press SPACE or tap to run', W / 2, 78, 16, 'center', ink); txt('Jump the Skrewts and spiders · ↓ ducks the Cornish pixies', W / 2, 98, 11, 'center', ink); }
      if (g.over) { txt('G A M E   O V E R', W / 2, 70, 18, 'center', ink); txt(overLine(), W / 2, 92, 11, 'center', ink); txt('↻  tap or SPACE to run again', W / 2, 112, 12, 'center', ink); }
    };
    function overLine() { var l = ['A Skrewt got you! Hagrid says they\'re friendly...', 'The Forbidden Forest is forbidden for a reason!', 'Cornish pixies! Peskipiksi Pesternomi!', 'Even Hagrid trips sometimes.']; return l[Math.floor(g.dist) % l.length]; }
    return g;
  }

  /* ================= Game 2: Snitch Chase ================= */
  /* The Quidditch season: catch the Snitch to win each match. Each opponent is harder. */
  var MATCHES = [
    { house: 'Hufflepuff', robe: '#ECB939', trim: '#372E29', seeker: 'Diggory', bs: 4.2, names: ['Summerby', 'Cadwallader', 'Macmillan', 'Smith'], s0: 2.2, s1: 3.1, g0: 180, g1: 135, sw: 70, pl: .0025, bl: .006, snitchAt: 380 },
    { house: 'Ravenclaw', robe: '#222F5B', trim: '#946B2D', seeker: 'Cho Chang', bs: 5.0, names: ['Davies', 'Bradley', 'Chambers', 'Burrow'], s0: 2.5, s1: 3.6, g0: 165, g1: 115, sw: 100, pl: .004, bl: .008, snitchAt: 520 },
    { house: 'Slytherin', robe: '#1A472A', trim: '#AAAAAA', seeker: 'Malfoy', bs: 5.8, names: ['Flint', 'Pucey', 'Bole', 'Derrick', 'Montague'], s0: 2.8, s1: 4.2, g0: 150, g1: 98, sw: 140, pl: .006, bl: .011, snitchAt: 680 }];
  function Chase() {
    var g = { id: 'chase', y: 145, pl: [], mates: [], lvl: 0, md: 0, between: '', won: false, vy: 0, cols: [], bl: [], sn: null, t: 0, dist: 0, bonus: 0, speed: 2.3, over: false, started: false, hi: getHi('chase'), msg: '', msgT: 0, sparks: [], lives: 3, hurt: 0 };
    var COLW = 10, top = 72, gap = 180, mid = 162, target = 162, slope = 0;
    for (var i = 0; i <= W / COLW + 2; i++) g.cols.push({ x: i * COLW, top: top, bot: top + gap, house: i });
    var HOUSE = ['#AE0001', '#D3A625', '#0E1A40', '#FFDB00', '#222F5B', '#1A472A', '#5D5D5D', '#ECB939'];
    g.jump = function () { if (g.over) { var n = Chase(); game = n; n.started = true; return; } if (g.between) { g.between = ''; g.lives = 3; g.hurt = 40; g.md = 0; g.bl = []; g.pl = []; g.sn = null; return; } g.started = true; };
    g.step = function (dt) {
      if (!g.started || g.over || g.between) return;
      var M = MATCHES[g.lvl]; g.md += g.speed * dt * .1;
      g.t += dt; g.speed = Math.min(M.s1, M.s0 + g.md / 500); g.dist += g.speed * dt * .1; if (g.hurt > 0) g.hurt -= dt;
      var up = keys.up || keys.hold; g.vy += (up ? -.2 : .15) * dt; g.vy = Math.max(-2.9, Math.min(2.9, g.vy)); g.y += g.vy * dt;
      gap = Math.max(M.g1, M.g0 - g.md / 9);
      g.cols.forEach(function (c) { c.x -= g.speed * dt; });
      while (g.cols[0].x < -COLW) { g.cols.shift(); var l = g.cols[g.cols.length - 1]; var lo = 30 + gap / 2, hi = H - 8 - gap / 2;
        if (Math.abs(target - mid) < 2) { var swing = Math.min(hi - lo, M.sw + g.md / 10); target = Math.max(lo, Math.min(hi, mid + (Math.random() < .5 ? -1 : 1) * (swing * (.45 + Math.random() * .55)))); }
        slope += ((target - mid) * .06 - slope) * .25; slope = Math.max(-2.4, Math.min(2.4, slope)); mid = Math.max(lo, Math.min(hi, mid + slope));
        var nt = mid - gap / 2; g.cols.push({ x: l.x + COLW, top: nt, bot: nt + gap, house: l.house + 1 }); }
      if (g.md > 25 && g.bl.length < 2 && Math.random() < M.bl * dt) { var ty = Math.max(40, Math.min(H - 30, g.y + 10 + (Math.random() - .5) * 50)); g.bl.push({ x: W + 10, y: ty, warn: 55, vy: 0 }); }
      /* Slytherin players fly straight at you; Gryffindor teammates zoom by in the background. */
      if (g.md > 45 && g.pl.length < 2 && Math.random() < M.pl * dt) { var cs = colAt(W - 20) || g.cols[g.cols.length - 1]; g.pl.push({ x: W + 20, base: cs.top + 14 + Math.random() * Math.max(10, cs.bot - cs.top - 60), k: Math.random() * 6, amp: 6 + Math.random() * 16, nm: M.names[Math.floor(Math.random() * M.names.length)] }); }
      var meP = { x: 80, y: g.y, w: sprW(BROOM, 3), h: sprH(BROOM, 3) };
      g.pl.forEach(function (o) { o.x -= (g.speed + 1.4) * dt; o.k += dt * .05; o.y = o.base + Math.sin(o.k) * o.amp;
        if (!o.hit && g.hurt <= 0 && hit(meP, { x: o.x, y: o.y, w: sprW(BROOM, 3), h: sprH(BROOM, 3) }, 12)) { o.hit = true; ouch(o.nm + ' rammed your broom! Foul!'); } });
      g.pl = g.pl.filter(function (o) { return o.x > -80; });
      if (Math.random() < .004 * dt && g.mates.length < 1) g.mates.push({ x: -70, y: 70 + Math.random() * 120, sp: g.speed + 3, nm: ['Wood', 'Angelina', 'Fred', 'George', 'Katie', 'Alicia'][Math.floor(Math.random() * 6)] });
      g.mates.forEach(function (m) { m.x += m.sp * dt; }); g.mates = g.mates.filter(function (m) { return m.x < W + 80; });
      /* Race to the Snitch: it flies in from ahead while the other team's Seeker closes in from behind you. */
      if (!g.sn && g.md >= M.snitchAt && Math.random() < .02 * dt) { g.sn = { x: W + 10, base: 0, t: 0 }; g.seek = { x: -50, y: g.y, nm: M.seeker }; }
      var me = { x: 80, y: g.y, w: sprW(BROOM, 3), h: sprH(BROOM, 3) };
      g.bl.forEach(function (b) {
        
        if (b.warn > 0) { b.warn -= dt; if (b.warn <= 0) b.vy = Math.max(-1, Math.min(1, (g.y + 10 - b.y) / 60)); return; }
        b.x -= (g.speed + M.bs) * dt; b.y += b.vy * dt; var cb = colAt(b.x + 10); if (cb && (b.y < cb.top + 2 || b.y > cb.bot - 22)) { b.vy = -b.vy; b.y = Math.max(cb.top + 2, Math.min(cb.bot - 22, b.y)); }
        if (!b.hit && g.hurt <= 0 && hit(me, { x: b.x, y: b.y, w: 22, h: 20 }, 9)) { b.hit = true; ouch('Whack! A ' + MATCHES[g.lvl].house + ' Bludger!'); }
      });
      g.bl = g.bl.filter(function (b) { return b.x > -30 && b.y > -30 && b.y < H + 30; });
      if (g.sn) {
        g.sn.t += dt; g.sn.x -= (g.speed - .8) * dt; var c3 = colAt(g.sn.x) || g.cols[0]; g.sn.y = (c3.top + c3.bot) / 2 + Math.sin(g.sn.t / 9) * (c3.bot - c3.top) * .33;
        if (g.seek) { g.seek.x += (.32 + g.lvl * .07) * dt; g.seek.y += Math.max(-1.6, Math.min(1.6, (g.sn.y - 6 - g.seek.y) * .05)) * dt;
          if (g.seek.x + 50 >= g.sn.x && Math.abs(g.seek.y + 6 - g.sn.y) < 22) { g.msg = g.seek.nm + ' almost had it! The Snitch zipped away!'; g.msgT = 90; g.sn = null; g.seek.x = -200; } }
        if (g.sn && hit(me, { x: g.sn.x - 8, y: g.sn.y - 8, w: 43, h: 28 }, 0)) { g.bonus += 150; if (g.lvl < MATCHES.length - 1) { g.between = 'Gryffindor beats ' + M.house + '!'; g.lvl++; } else { g.won = true; g.over = true; g.msg = 'GRYFFINDOR WINS THE QUIDDITCH CUP!'; var fs = Math.floor(g.dist + g.bonus); if (fs > g.hi) { g.hi = fs; setHi('chase', fs); } } for (var s = 0; s < 16; s++) g.sparks.push({ x: g.sn.x, y: g.sn.y, vx: (Math.random() - .5) * 5, vy: (Math.random() - .5) * 5, l: 30 }); g.sn = null; }
        else if (g.sn && g.sn.x < -30) { g.sn = null; if (g.seek) g.seek.x = -200; }
      }
      g.sparks.forEach(function (p) { p.x += p.vx * dt; p.y += p.vy * dt; p.l -= dt; }); g.sparks = g.sparks.filter(function (p) { return p.l > 0; });
      if (g.msgT > 0) g.msgT -= dt;
      var cHere = colAt(me.x + me.w * .6);
      if (cHere && me.y + 6 < cHere.top) { g.y = cHere.top - 6; g.vy = 1.5; wall(); }
      if (cHere && me.y + me.h - 6 > cHere.bot) { g.y = cHere.bot - me.h + 6; g.vy = -2; wall(); }
    };
    function colAt(x) { for (var i = 0; i < g.cols.length; i++) if (x >= g.cols[i].x && x < g.cols[i].x + COLW) return g.cols[i]; return null; }
    /* Gentle rules: the stands just bounce you back. Bludgers take one of 3 broomsticks. */
    function wall() { if (g.hurt <= 0) ouch('Crash! You clipped the stands!'); }
    function bump() { if (g.msgT <= 0) { g.msg = 'Whoa! Watch the stands!'; g.msgT = 40; } }
    function ouch(m) { g.lives--; g.hurt = 60; if (g.lives <= 0) { die(MATCHES[g.lvl].house + ' won this match! Try again, Gryffindor!'); return; } g.msg = m; g.msgT = 70; }
    function die(m) { g.over = true; g.msg = m; var s = Math.floor(g.dist + g.bonus); if (s > g.hi) { g.hi = s; setHi('chase', s); } }
    g.draw = function () {
      clearScr(false);
      g.cols.forEach(function (c) {
        cx.fillStyle = '#9A9A9A'; cx.fillRect(c.x, 0, COLW + 1, c.top); cx.fillRect(c.x, c.bot, COLW + 1, H - c.bot);
        cx.fillStyle = HOUSE[c.house % HOUSE.length]; cx.fillRect(c.x, c.top - 5, COLW + 1, 5); cx.fillRect(c.x, c.bot, COLW + 1, 5);
        if (c.house % 6 === 0) { cx.fillStyle = INK; cx.fillRect(c.x + 3, c.bot + 5, 2, 18); cx.beginPath(); cx.arc(c.x + 4, c.bot + 26, 5, 0, 7); cx.strokeStyle = INK; cx.lineWidth = 2; cx.stroke(); }
      });
      var pal = heroPal(); pal.h = HERO.Harry.h; pal.g = HERO.Harry.g; pal.k = HERO.Harry.k;
      for (var k in QPAL) pal[k] = QPAL[k];
      if (!(g.hurt > 0 && Math.floor(g.hurt / 5) % 2)) { cx.save(); cx.translate(80 + sprW(BROOM, 3) / 2, g.y + sprH(BROOM, 3) / 2); cx.rotate(Math.max(-.35, Math.min(.35, g.vy * .06))); spr(BROOM, pal, -sprW(BROOM, 3) / 2, -sprH(BROOM, 3) / 2, 3); cx.restore(); }
      g.mates.forEach(function (m) { var mp = Object.assign({}, pal, { o: '#C9A4A4', r: '#E7B3B3', y: '#F0DCA8', h: '#B9B9B9', k: '#F3E2D3', g: '#F3E2D3', b: '#BBB', w: '#CDB59C', t: '#CDB59C', d: '#CDB59C' }); spr(BROOM, mp, m.x, m.y, 2); txt(m.nm, m.x + 20, m.y - 3, 9, 'center', '#C0A0A0'); });
      g.pl.forEach(function (o) { var Mx = MATCHES[g.lvl], sp = Object.assign({}, pal, { o: Mx.robe, r: Mx.trim, y: Mx.trim, h: o.nm === 'Malfoy' ? '#EDE3B5' : o.nm === 'Cho Chang' ? '#111' : '#5A3A1E' }); spr(BROOM, sp, o.x, o.y, 3, true); txt(o.nm, o.x + 30, o.y - 3, 10, 'center', Mx.robe === '#ECB939' ? '#8A6A10' : Mx.robe); });
      g.bl.forEach(function (b) { if (b.warn > 0) { if (Math.floor(b.warn / 6) % 2) { cx.fillStyle = '#C62828'; cx.font = 'bold 26px "Courier New", monospace'; cx.textAlign = 'right'; cx.fillText('!', W - 6, b.y + 20); txt('BLUDGER', W - 24, b.y + 16, 9, 'right', '#C62828'); } return; } spr(BLUD, QPAL, b.x, b.y, 3); cx.fillStyle = 'rgba(80,80,80,.35)'; cx.fillRect(b.x + 24, b.y + 8, 14, 2); cx.fillRect(b.x + 26, b.y + 13, 10, 2); });
      if (g.seek && g.seek.x > -60 && g.sn) { var Ms = MATCHES[g.lvl], skp = Object.assign({}, pal, { o: Ms.robe, r: Ms.trim, y: Ms.trim, h: g.seek.nm === 'Malfoy' ? '#EDE3B5' : g.seek.nm === 'Cho Chang' ? '#111' : '#5A3A1E' }); spr(BROOM, skp, g.seek.x, g.seek.y, 3); txt(g.seek.nm + ' (Seeker)', Math.max(62, g.seek.x + 30), g.seek.y - 3, 10, 'center', Ms.robe === '#ECB939' ? '#8A6A10' : Ms.robe); }
      if (g.sn) spr(Math.floor(g.sn.t / 3) % 2 ? SNITCH1 : SNITCH2, QPAL, g.sn.x, g.sn.y, 3);
      g.sparks.forEach(function (p) { cx.fillStyle = '#D4AF37'; cx.fillRect(p.x, p.y, 3, 3); });
      cx.fillStyle = 'rgba(247,247,247,.85)'; cx.fillRect(0, 0, W, 28);
      var Mh = MATCHES[Math.min(g.lvl, MATCHES.length - 1)]; txt('vs ' + Mh.house.toUpperCase() + ' (' + (g.lvl + 1) + '/3)', 12, 19, 12); txt('🧹'.repeat(Math.max(0, g.lives)), 200, 20, 14);
      var pr = Math.min(1, g.md / Mh.snitchAt); cx.fillStyle = '#DDD'; cx.fillRect(270, 11, 150, 8); cx.fillStyle = pr >= 1 ? '#D4AF37' : '#AAA'; cx.fillRect(270, 11, 150 * pr, 8); txt(pr >= 1 ? (g.sn ? 'RACE ' + Mh.seeker.toUpperCase() + ' TO IT!' : 'SNITCH SPOTTED!') : 'find the Snitch', 345, 9, 8, 'center'); txt('HI ' + pad(g.hi) + '  ' + pad(g.dist + g.bonus), W - 12, 19, 14, 'right');
      if (g.msgT > 0 && !g.over) txt(g.msg, W / 2, 50, 14, 'center', '#B8860B');
      if (!g.started) { cx.fillStyle = 'rgba(247,247,247,.92)'; cx.fillRect(175, 112, 405, 86); txt('Gryffindor vs Hufflepuff', 377, 136, 16, 'center', '#AE0001'); txt('Hold SPACE or the screen to fly up', 377, 158, 12, 'center'); txt('Short taps work best!', 377, 174, 11, 'center'); txt('Dodge everything. Catch the Snitch to win.', 377, 190, 11, 'center'); }
      if (g.between) { cx.fillStyle = 'rgba(247,247,247,.9)'; cx.fillRect(90, 95, W - 180, 110); txt('🏆 ' + g.between, W / 2, 127, 18, 'center', '#AE0001'); txt('Next match: ' + MATCHES[g.lvl].house + (g.lvl === 2 ? '  (the hardest!)' : ''), W / 2, 153, 13, 'center'); txt('tap or SPACE to fly', W / 2, 179, 12, 'center'); }
      if (g.over) { cx.fillStyle = 'rgba(247,247,247,.9)'; cx.fillRect(70, 95, W - 140, 110); txt(g.won ? '🏆🏆🏆' : 'G A M E   O V E R', W / 2, 125, 18, 'center', g.won ? '#B8860B' : INK); txt(g.msg, W / 2, 149, 12, 'center', g.won ? '#AE0001' : INK); txt('↻  tap or SPACE to play the season again', W / 2, 177, 12, 'center'); }
    };
    return g;
  }

  /* ---------- the arcade window ---------- */
  function loop(ts) {
    var dt = Math.min(3, (ts - (last || ts)) / 16.67); last = ts;
    if (game) { game.step(dt); game.draw(); }
    raf = requestAnimationFrame(loop);
  }
  function build() {
    root = document.createElement('div'); root.id = 'arcade';
    root.innerHTML = '<div class="arc-box"><div class="arc-top"><span id="arcTitle"></span><span id="arcWho"></span><button id="arcX" data-castle="1">🏰 Back to the castle</button></div><canvas id="arcCv" width="' + W + '" height="' + H + '"></canvas><div class="arc-foot" id="arcFoot"></div></div>';
    document.body.appendChild(root);
    var st = document.createElement('style');
    st.textContent = '#arcade{position:fixed;inset:0;z-index:9000;display:none;align-items:center;justify-content:center;background:rgba(10,8,20,.82)}#arcade.on{display:flex}'
      + '.arc-box{width:min(94vw,1100px);background:#F7F7F7;border-radius:14px;padding:10px 14px 12px;box-shadow:0 20px 60px rgba(0,0,0,.6);font-family:"Courier New",monospace;color:#535353}'
      + '.arc-top{display:flex;align-items:center;gap:10px;margin-bottom:6px;font-weight:700}.arc-top #arcTitle{flex:1}.arc-top button,.arc-foot button{font:700 14px "Courier New",monospace;border:2px solid #535353;background:#fff;color:#535353;border-radius:8px;padding:4px 10px;cursor:pointer}.arc-foot button.on{background:#535353;color:#fff}'
      + '#arcCv{width:100%;image-rendering:pixelated;touch-action:none;display:block;border-radius:6px;cursor:pointer}.arc-foot{display:flex;gap:8px;align-items:center;justify-content:center;margin-top:8px;flex-wrap:wrap;font-size:13px}';
    document.head.appendChild(st);
    cv = document.getElementById('arcCv'); cx = cv.getContext('2d');
    document.getElementById('arcX').onclick = close;
    var down = function (e) { e.preventDefault(); if (!game) return; if (game.id === 'chase') keys.hold = true; var r = cv.getBoundingClientRect(); if (game.id === 'dash' && (e.clientY - r.top) / r.height > .78 && game.started && !game.over) { keys.down = true; return; } game.jump(); };
    var up = function () { keys.hold = false; keys.down = false; };
    cv.addEventListener('pointerdown', down); window.addEventListener('pointerup', up);
    document.addEventListener('keydown', function (e) {
      if (!root.classList.contains('on')) return;
      if (e.key === 'Escape') { close(); return; }
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); if (!keys.up) game.jump(); keys.up = true; }
      if (e.key === 'ArrowDown' || e.key === 's') { e.preventDefault(); keys.down = true; }
    }, true);
    document.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w') keys.up = false; if (e.key === 'ArrowDown' || e.key === 's') keys.down = false; }, true);
  }
  function foot() {
    var f = document.getElementById('arcFoot');
    if (game.id === 'dash') f.innerHTML = 'Run as: ' + Object.keys(HERO).map(function (n) { return '<button data-hero="' + n + '" class="' + (n === who ? 'on' : '') + '">' + n + '</button>'; }).join('') + '<span style="margin-left:8px">↓ or tap low to duck</span>';
    else f.innerHTML = 'Hold to climb · let go to dive · catch the Snitch to win each match: Hufflepuff → Ravenclaw → Slytherin';
    f.querySelectorAll('[data-hero]').forEach(function (b) { b.onclick = function () { who = b.dataset.hero; try { localStorage.setItem('wizArcadeHero', who); } catch (e) {} game = Dash(); foot(); }; });
  }
  function open(kind, test) {
    testPlay = !!test;
    if (!root) build();
    try { who = localStorage.getItem('wizArcadeHero') || who; } catch (e) {}
    H = kind === 'chase' ? 300 : 180; cv.height = H; keys = {}; game = kind === 'chase' ? Chase() : Dash();
    document.getElementById('arcTitle').textContent = kind === 'chase' ? '⚡ Snitch Chase' : '🌲 Forbidden Forest Dash';
    document.getElementById('arcWho').textContent = testPlay ? 'Parent test play' : 'You found a secret!';
    foot(); root.classList.add('on'); last = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
  }
  function close() { if (root) root.classList.remove('on'); cancelAnimationFrame(raf); game = null; keys = {}; }
  window.HogArcade = { open: open, close: close, _game: function () { return game; } };
})();
