/* Hogwarts at Home: job timer games. Loaded only when a kid taps ⏳ Begin.
   window.JobGames.open(item, opts)  item = {id,label,pts,steps}, opts = {mins, info, boy, onDone(result, game, mins, turned)} */
(function () {
  var GAMES = [
    { id: 'egg', name: "Hagrid's Dragon Egg", em: '🥚', story: "Norbert's egg is cracking in Hagrid's fire! Get the job done before the dragon hatches and sets the hut ablaze.", rule: 'Hagrid-sized trips: carry 5 things or more every trip!', win: "Brilliant! Even Norbert's impressed.", lose: 'CRACK! Norbert hatched! Keep going, finish the job.' },
    { id: 'cloak', name: 'The Invisibility Cloak', em: '🧥', story: 'Gryffindor threw a secret party in an empty classroom, and the room is a disaster. Clean it under the Cloak before Filch and Mrs. Norris find it.', rule: 'Silent cleaning: no talking, no stomping, no banging!', win: 'Mrs. Norris sniffs the air... finds nothing... and walks away. Mischief managed!', lose: 'MRRROW! Mrs. Norris spotted you! Keep going, finish the job.' },
    { id: 'howler', name: 'The Howler', em: '📯', story: 'A red envelope just landed on the table, and it is starting to smoke. Finish your job before it explodes and starts YELLING.', rule: 'Hurry! Howlers hate slowpokes.', win: 'The Howler fizzles out with a tiny squeak. Phew!', lose: 'BOOM! "FINISH YOUR CHORES THIS INSTANT!" Keep going!' },
    { id: 'mandrake', name: 'Mandrake Repotting', em: '🌱', story: 'The baby Mandrakes are growing fast. Finish before they grow up and start screaming. Earmuffs on!', rule: 'Earmuffs on! Work fast and quiet.', win: 'The Mandrakes snooze happily in their pots. Professor Sprout gives you a nod.', lose: 'AAAAAAH! The Mandrakes are screaming! Keep going!' },
    { id: 'fluffy', name: "Fluffy's Lullaby", em: '🐶', story: 'A magic harp is playing to keep Fluffy asleep, but the music is slowing down. Finish before the harp stops and all three heads wake up.', rule: 'Keep moving! The music only lasts while you work.', win: 'Fluffy snores on. All three heads are dreaming of dog biscuits.', lose: 'GRRRR! All three heads are awake! Keep going!' },
    { id: 'knightbus', name: 'The Knight Bus', em: '🚌', story: 'BANG! The Knight Bus is racing across the map to pick you up. Be finished before it screeches up to your door.', rule: 'Hold on to your hat! Move fast.', win: '"Take it away, Ern!" You made it, ready and waiting.', lose: 'SCREECH! The bus is here and you are not ready! Keep going!' },
    { id: 'gringotts', name: 'Gringotts Cart Ride', em: '🏦', story: 'The cart is rattling down the tracks deep under Gringotts toward your vault. Finish before you reach the vault door.', rule: 'Faster than a goblin cart!', win: 'The cart stops right as you finish. Griphook looks impressed.', lose: 'The cart reached the vault! Keep going!' },
    { id: 'burrow', name: 'The Burrow', em: '🏡', story: "At the Burrow the house does its own chores, but today the magic is asleep. Wake it up before Mrs. Weasley gets home!", rule: 'Every job you finish wakes up more magic!', win: '"Oh, you lovely boys!" The whole Burrow is humming with magic.', lose: "Mum's home! Keep going, the magic is almost awake." },
    { id: 'lake', name: 'The Second Task', em: '🌊', story: "Something was taken and hidden in the Black Lake. Finish your job before the last bubble of Gillyweed air pops.", rule: 'Swim fast! Watch out for grindylows.', win: 'You burst out of the water just in time. The crowd cheers!', lose: 'The last bubble popped! Keep going!' },
    { id: 'borgin', name: 'Borgin and Burkes', em: '🗝️', story: 'You broke into Borgin and Burkes to grab the dark relics from a secret Death Eater auction, and made a mess. A Death Eater is coming back. Make it look like nobody was ever here.', rule: 'Not one thing out of place!', win: 'The bell jingles. The shop looks untouched. He will never know you were here.', lose: 'He is at the door! Keep going, hide the evidence!' }
  ];
  var DEFAULT_STEPS = [
    [/unload.*dish|put away the silverware/i, 'Top rack: cups|Top rack: bowls|Top rack: everything else|Bottom rack: plates|Bottom rack: silverware|Bottom rack: everything else'],
    [/load.*dish|dishes to load/i, 'Top rack: cups|Top rack: bowls|Top rack: everything else|Bottom rack: plates|Bottom rack: silverware|Bottom rack: everything else|Close it and tell a grown-up'],
    [/loft/i, 'All clothes into the laundry basket|Trash in the garbage|Big toys back to their spots|Small toys into their bins|Books back on the shelf|Pillows and blankets back|Floor check: look under things'],
    [/living room/i, 'Plates, cups and food to the kitchen|Trash in the garbage|Toys back up to the loft|Pillows and blankets back on the couch|Push furniture back to its spot|Floor check'],
    [/table/i, 'Dishes to the counter|Food put away or thrown out|Wipe the table|Push in the chairs|Sweep under the table'],
    [/stair/i, 'Grab everything on the stairs|Carry each thing where it goes|Check every step, top to bottom'],
    [/room/i, 'Clothes in the hamper|Trash in the garbage|Toys put away|Make the bed|Floor check'],
    [/bathroom/i, 'Put things away|Wipe it down|Towels in the hamper|Floor check'],
    [/laundry/i, 'Fold the shirts|Fold the pants|Match the socks|Put it all away']
  ];
  function stepsFor(it) {
    if (it.steps) return String(it.steps).split(/\s*[|\n]\s*/).filter(String);
    for (var i = 0; i < DEFAULT_STEPS.length; i++) if (DEFAULT_STEPS[i][0].test(it.label)) return DEFAULT_STEPS[i][1].split('|');
    return ['Get started', 'Keep going', 'Finish strong', 'Check your work'];
  }

  /* ---------- the scenes: each draws the story for progress p (0 = start, 1 = time's up) ---------- */
  function lerp(a, b, t) { return a + (b - a) * t; }
  function along(pts, t) { var segs = [], L = 0, i; for (i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); L += d; }
    var want = t * L; for (i = 0; i < segs.length; i++) { if (want <= segs[i]) { var f = segs[i] ? want / segs[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; } want -= segs[i]; } return pts[pts.length - 1]; }
  function poly(pts) { return pts.map(function (q) { return q.join(','); }).join(' '); }
  var T = 0;
  var SCENES = {
    egg: function (p) {
      var wob = Math.sin(T * (2 + p * 10)) * p * 12, cracks = Math.floor(p * 6), hatched = p >= 1, s = '';
      s += '<rect x="0" y="0" width="400" height="220" fill="#2A1A12"/><rect x="110" y="40" width="180" height="150" rx="8" fill="#5A3A26"/><rect x="130" y="70" width="140" height="120" fill="#140C08"/>';
      for (var i = 0; i < 7; i++) { var h = 30 + Math.sin(T * 6 + i) * 10 + p * 20; s += '<path d="M' + (140 + i * 18) + ' 190 q9 -' + h + ' 18 0z" fill="' + (i % 2 ? '#F6A21A' : '#E0451E') + '"/>'; }
      if (!hatched) {
        s += '<g transform="rotate(' + wob.toFixed(1) + ' 200 150)"><ellipse cx="200" cy="140" rx="30" ry="40" fill="#3F6A4A" stroke="#22382A" stroke-width="3"/><ellipse cx="190" cy="125" rx="6" ry="10" fill="#6FA07A"/>';
        var C = [[200, 100, 190, 118, 204, 130], [176, 140, 190, 146, 186, 160], [224, 130, 212, 146, 220, 158], [196, 168, 208, 160, 214, 176], [182, 112, 176, 126, 186, 134], [214, 112, 222, 124, 214, 134]];
        for (var c = 0; c < cracks; c++) s += '<polyline points="' + C[c].slice(0, 2).join(',') + ' ' + C[c].slice(2, 4).join(',') + ' ' + C[c].slice(4, 6).join(',') + '" fill="none" stroke="#FFE9A0" stroke-width="2.5"/>';
        s += '</g>';
      } else {
        s += '<path d="M170 180 q30 -70 60 0z" fill="#3F6A4A"/><circle cx="200" cy="118" r="26" fill="#3F8A4A"/><circle cx="191" cy="112" r="4" fill="#FFE66A"/><circle cx="209" cy="112" r="4" fill="#FFE66A"/><path d="M188 130 q12 8 24 0" stroke="#1A3A1A" stroke-width="3" fill="none"/><path d="M176 98 l-12 -18 l18 10z M224 98 l12 -18 l-18 10z" fill="#2E6A3A"/>';
        s += '<text x="200" y="40" text-anchor="middle" font-size="30" font-weight="900" fill="#F6C766">CRACK!</text>';
      }
      return s;
    },
    cloak: function (p) {
      var s = '<rect width="400" height="220" fill="#1A1630"/><rect x="0" y="170" width="400" height="50" fill="#2A2448"/>';
      for (var i = 0; i < 5; i++) s += '<rect x="' + (20 + i * 80) + '" y="30" width="40" height="70" rx="20" fill="#26214A"/>';
      s += '<g opacity="1"><circle cx="150" cy="80" r="16" fill="#E8C8A8"/><rect x="132" y="96" width="36" height="60" rx="10" fill="#7A1C1C"/><rect x="136" y="156" width="10" height="20" fill="#3A2A1A"/><rect x="154" y="156" width="10" height="20" fill="#3A2A1A"/></g>';
      var cover = 120 * (1 - p), sh = 0.6 + Math.sin(T * 3) * 0.1;
      if (cover > 2) s += '<rect x="122" y="60" width="56" height="' + cover.toFixed(0) + '" rx="12" fill="#B9C6E8" opacity="' + sh.toFixed(2) + '"/>';
      var cx = lerp(390, 200, p), ey = 150;
      s += '<g transform="translate(' + cx.toFixed(0) + ',' + ey + ')"><path d="M-22 26 q0 -30 22 -34 q22 4 22 34z" fill="#5A4A3A"/><path d="M-14 -4 l-6 -14 l12 8z M14 -4 l6 -14 l-12 8z" fill="#5A4A3A"/><circle cx="-7" cy="4" r="4" fill="#FFE34A"/><circle cx="7" cy="4" r="4" fill="#FFE34A"/></g>';
      if (p >= 1) s += '<text x="200" y="40" text-anchor="middle" font-size="30" font-weight="900" fill="#FFE34A">MRRROW!</text>';
      return s;
    },
    howler: function (p) {
      var sh = Math.sin(T * 20) * p * 8, r = Math.round(lerp(150, 255, p)), s = '<rect width="400" height="220" fill="#3A2A1E"/><rect x="0" y="150" width="400" height="70" fill="#6A4A2E"/>';
      for (var i = 0; i < Math.floor(p * 8); i++) { var y = 90 - ((T * 30 + i * 25) % 90); s += '<circle cx="' + (180 + (i % 3) * 20) + '" cy="' + y.toFixed(0) + '" r="' + (6 + i % 3 * 3) + '" fill="#888" opacity="' + (0.3 + (y / 200)).toFixed(2) + '"/>'; }
      if (p < 1) s += '<g transform="translate(' + (200 + sh).toFixed(1) + ',130) rotate(' + (sh / 2).toFixed(1) + ')"><rect x="-60" y="-35" width="120" height="70" rx="4" fill="rgb(' + r + ',30,30)" stroke="#4A0A0A" stroke-width="3"/><path d="M-60 -35 L0 10 L60 -35" fill="none" stroke="#4A0A0A" stroke-width="3"/><circle cx="0" cy="8" r="9" fill="#E8B830"/></g>';
      else s += '<polygon points="200,60 220,110 270,100 235,135 270,175 215,160 200,205 185,160 130,175 165,135 130,100 180,110" fill="#FF3A1A"/><text x="200" y="145" text-anchor="middle" font-size="26" font-weight="900" fill="#FFE34A">BOOM!</text>';
      return s;
    },
    mandrake: function (p) {
      var s = '<rect width="400" height="220" fill="#1E3A2A"/><rect x="0" y="0" width="400" height="60" fill="#2E5A3E"/>';
      for (var i = 0; i < 3; i++) {
        var x = 90 + i * 110, g = 10 + p * 50 + Math.sin(T * 2 + i) * 2;
        s += '<path d="M' + (x - 30) + ' 160 h60 l-8 50 h-44z" fill="#A0522D"/>';
        for (var l = -2; l <= 2; l++) s += '<ellipse cx="' + (x + l * 10) + '" cy="' + (160 - g / 2) + '" rx="5" ry="' + (g / 2).toFixed(0) + '" fill="#4CAF50" transform="rotate(' + (l * 14) + ' ' + x + ' 160)"/>';
        if (p > 0.55) { s += '<circle cx="' + x + '" cy="158" r="14" fill="#C8A87A"/><circle cx="' + (x - 5) + '" cy="154" r="2" fill="#000"/><circle cx="' + (x + 5) + '" cy="154" r="2" fill="#000"/>'; if (p >= 1) s += '<ellipse cx="' + x + '" cy="163" rx="5" ry="6" fill="#000"/>'; }
      }
      if (p >= 1) s += '<text x="200" y="40" text-anchor="middle" font-size="28" font-weight="900" fill="#FFE34A">AAAAAAH!</text>';
      return s;
    },
    fluffy: function (p) {
      var s = '<rect width="400" height="220" fill="#241A12"/><rect y="180" width="400" height="40" fill="#3A2A1A"/>';
      for (var i = 0; i < 3; i++) {
        var x = 130 + i * 70, lift = p * 30, y = 130 - lift + (p < 1 ? Math.sin(T * 1.5 + i) * 3 : 0);
        s += '<ellipse cx="' + x + '" cy="' + y + '" rx="34" ry="28" fill="#6A4A2A"/><ellipse cx="' + (x - 26) + '" cy="' + (y - 14) + '" rx="10" ry="18" fill="#4A321A"/><ellipse cx="' + (x + 26) + '" cy="' + (y - 14) + '" rx="10" ry="18" fill="#4A321A"/><ellipse cx="' + x + '" cy="' + (y + 12) + '" rx="12" ry="8" fill="#2A1A0A"/>';
        if (p < 0.85) s += '<path d="M' + (x - 16) + ' ' + (y - 4) + ' q6 5 12 0 M' + (x + 4) + ' ' + (y - 4) + ' q6 5 12 0" stroke="#000" stroke-width="2.5" fill="none"/>';
        else s += '<circle cx="' + (x - 10) + '" cy="' + (y - 4) + '" r="5" fill="#FFE34A"/><circle cx="' + (x + 10) + '" cy="' + (y - 4) + '" r="5" fill="#FFE34A"/>';
      }
      s += '<path d="M40 190 q0 -70 30 -90 l6 90z" fill="none" stroke="#E8B830" stroke-width="4"/>';
      var notes = Math.round((1 - p) * 6);
      for (var n = 0; n < notes; n++) { var ny = 80 - ((T * 25 + n * 18) % 70); s += '<text x="' + (60 + n * 14) + '" y="' + ny.toFixed(0) + '" font-size="18" fill="#F6C766">♪</text>'; }
      if (p >= 1) s += '<text x="200" y="40" text-anchor="middle" font-size="28" font-weight="900" fill="#FFE34A">GRRRR!</text>';
      return s;
    },
    knightbus: function (p) {
      var s = '<rect width="400" height="220" fill="#1E2A3A"/>', path = [[20, 180], [90, 150], [150, 170], [220, 110], [290, 130], [350, 70]];
      s += '<polyline points="' + poly(path) + '" fill="none" stroke="#5A6A8A" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>';
      s += '<g transform="translate(350,52)"><path d="M-18 10 l18 -16 l18 16z" fill="#AE0001"/><rect x="-14" y="10" width="28" height="22" fill="#E8D8B8"/></g>';
      for (var i = 0; i < 6; i++) { var lx = 40 + i * 60, jump = Math.abs(Math.sin(T * 8 + i)) * 6 * p; s += '<rect x="' + lx + '" y="' + (40 - jump).toFixed(0) + '" width="3" height="30" fill="#8A8A6A"/><circle cx="' + (lx + 1.5) + '" cy="' + (38 - jump).toFixed(0) + '" r="4" fill="#FFE34A"/>'; }
      var b = along(path, p), bounce = Math.sin(T * 12) * 2;
      s += '<g transform="translate(' + b[0].toFixed(0) + ',' + (b[1] - 22 + bounce).toFixed(0) + ')"><rect x="-22" y="-26" width="44" height="40" rx="5" fill="#5A2A9A"/><rect x="-18" y="-22" width="12" height="9" fill="#FFE9A0"/><rect x="-3" y="-22" width="12" height="9" fill="#FFE9A0"/><rect x="-18" y="-8" width="12" height="9" fill="#FFE9A0"/><rect x="-3" y="-8" width="12" height="9" fill="#FFE9A0"/><circle cx="-12" cy="15" r="5" fill="#111"/><circle cx="12" cy="15" r="5" fill="#111"/></g>';
      if (p >= 1) s += '<text x="200" y="40" text-anchor="middle" font-size="28" font-weight="900" fill="#FFE34A">SCREECH!</text>';
      return s;
    },
    gringotts: function (p) {
      var s = '<rect width="400" height="220" fill="#1A1410"/>', path = [[30, 20], [330, 50], [60, 90], [330, 130], [80, 170], [300, 200]];
      s += '<polyline points="' + poly(path) + '" fill="none" stroke="#7A6A5A" stroke-width="6"/><polyline points="' + poly(path) + '" fill="none" stroke="#3A2E24" stroke-width="2" stroke-dasharray="4 6"/>';
      s += '<rect x="305" y="178" width="60" height="38" rx="6" fill="#8A7A5A" stroke="#E8B830" stroke-width="3"/><circle cx="335" cy="197" r="8" fill="none" stroke="#E8B830" stroke-width="3"/>';
      var c = along(path, p);
      s += '<g transform="translate(' + c[0].toFixed(0) + ',' + (c[1] - 10).toFixed(0) + ')"><rect x="-16" y="-10" width="32" height="16" rx="3" fill="#8A5A2A"/><circle cx="-9" cy="8" r="4" fill="#333"/><circle cx="9" cy="8" r="4" fill="#333"/><circle cx="0" cy="-16" r="6" fill="#E8C8A8"/></g>';
      if (p >= 1) s += '<text x="200" y="110" text-anchor="middle" font-size="26" font-weight="900" fill="#FFE34A">VAULT REACHED!</text>';
      return s;
    },
    burrow: function (p) {
      var s = '<rect width="400" height="220" fill="#3A2A1E"/><rect y="170" width="400" height="50" fill="#5A3E26"/>';
      s += '<circle cx="90" cy="95" r="62" fill="#E8D8B8" stroke="#7A5A2A" stroke-width="6"/>';
      var labels = ['HOME', 'WORK', 'SCHOOL', 'TRAVELLING'];
      for (var i = 0; i < 4; i++) { var a = (i / 4) * Math.PI * 2 - Math.PI / 2; s += '<text x="' + (90 + Math.cos(a) * (i === 3 ? 36 : 42)).toFixed(0) + '" y="' + (98 + Math.sin(a) * 42).toFixed(0) + '" text-anchor="middle" font-size="' + (i === 3 ? 7 : 9) + '" font-weight="900" fill="#5A3A1A">' + labels[i] + '</text>'; }
      var ang = lerp(270, 360, p) * Math.PI / 180 - Math.PI / 2;
      s += '<line x1="90" y1="95" x2="' + (90 + Math.cos(ang) * 40).toFixed(0) + '" y2="' + (95 + Math.sin(ang) * 40).toFixed(0) + '" stroke="#AE0001" stroke-width="5" stroke-linecap="round"/><circle cx="90" cy="95" r="5" fill="#7A5A2A"/><text x="90" y="175" text-anchor="middle" font-size="11" fill="#F3E6CF" font-weight="800">Mum</text>';
      var awake = Math.floor(p * 5);
      var objs = [
        function (t) { return '<g transform="translate(200,' + (130 + Math.sin(t * 6) * 6).toFixed(0) + ') rotate(' + (Math.sin(t * 6) * 20).toFixed(0) + ')"><rect x="-14" y="-8" width="28" height="16" rx="4" fill="#F6E06A"/></g>'; },
        function (t) { return '<g transform="translate(260,110)"><line x1="-14" y1="-14" x2="' + (8 + Math.sin(t * 10) * 4).toFixed(0) + '" y2="10" stroke="#C0C0C0" stroke-width="3"/><line x1="14" y1="-14" x2="' + (-8 - Math.sin(t * 10) * 4).toFixed(0) + '" y2="10" stroke="#C0C0C0" stroke-width="3"/><circle cx="0" cy="16" r="10" fill="#AE0001"/></g>'; },
        function (t) { var x = 230 + Math.sin(t * 2) * 60; return '<g transform="translate(' + x.toFixed(0) + ',150) rotate(' + (Math.sin(t * 4) * 15).toFixed(0) + ')"><line x1="0" y1="-40" x2="0" y2="10" stroke="#8A5A2A" stroke-width="4"/><path d="M-12 10 h24 l-4 16 h-16z" fill="#D8A84A"/></g>'; },
        function (t) { return '<g transform="translate(340,120)"><ellipse cx="0" cy="0" rx="20" ry="16" fill="#6A6A7A"/><path d="M18 -4 l12 -6" stroke="#6A6A7A" stroke-width="4"/>' + '<circle cx="34" cy="' + (-16 - (t * 20 % 20)).toFixed(0) + '" r="5" fill="#ddd" opacity=".7"/></g>'; },
        function (t) { return '<g transform="translate(320,60)"><rect x="-16" y="-10" width="32" height="20" fill="#E8D8B8"/><text x="0" y="5" text-anchor="middle" font-size="10">' + (Math.floor(t * 2) % 2 ? '✨' : '⭐') + '</text></g>'; }
      ];
      for (var o = 0; o < objs.length; o++) s += o < awake ? objs[o](T) : '';
      if (p >= 1) s += '<text x="260" y="40" text-anchor="middle" font-size="22" font-weight="900" fill="#FFE34A">Mum\'s home!</text>';
      return s;
    },
    lake: function (p) {
      var s = '<rect width="400" height="220" fill="#0E3A4A"/><rect y="0" width="400" height="30" fill="#4A8AAA"/>';
      for (var w = 0; w < 6; w++) s += '<path d="M' + (w * 80 - 20 + (T * 15 % 80)) + ' 200 q10 -50 0 -100" stroke="#1E6A3A" stroke-width="4" fill="none"/>';
      var n = Math.ceil((1 - p) * 12);
      for (var i = 0; i < n; i++) { var y = 200 - ((T * 30 + i * 37) % 170); s += '<circle cx="' + (180 + Math.sin(i * 7 + T) * 30).toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (4 + i % 3 * 2) + '" fill="none" stroke="#BFEFFF" stroke-width="2"/>'; }
      s += '<g transform="translate(200,140)"><circle r="14" fill="#E8C8A8"/><rect x="-10" y="12" width="20" height="30" rx="6" fill="#7A1C1C"/></g>';
      var gx = lerp(380, 260, p);
      s += '<g transform="translate(' + gx.toFixed(0) + ',170)"><ellipse rx="16" ry="12" fill="#2E6A4A"/><circle cx="-6" cy="-3" r="3" fill="#FFE34A"/><circle cx="6" cy="-3" r="3" fill="#FFE34A"/></g>';
      if (p >= 1) s += '<text x="200" y="70" text-anchor="middle" font-size="24" font-weight="900" fill="#FFE34A">Out of air!</text>';
      return s;
    },
    borgin: function (p) {
      var shake = p > 0.9 ? Math.sin(T * 30) * 3 : 0;
      var s = '<g transform="translate(' + shake.toFixed(1) + ',0)"><rect width="400" height="220" fill="#1A1814"/>', path = [[20, 200], [70, 160], [40, 120], [110, 100], [90, 60], [170, 70], [210, 130], [280, 120], [260, 60], [330, 40], [360, 100]];
      s += '<polyline points="' + poly(path) + '" fill="none" stroke="#3A342A" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><polyline points="' + poly(path) + '" fill="none" stroke="#5A4E3A" stroke-width="2" stroke-dasharray="3 5"/>';
      s += '<text x="20" y="214" font-size="10" fill="#8A7A5A">Knockturn Alley</text><g transform="translate(360,100)"><rect x="-22" y="-20" width="44" height="34" fill="#2A2018" stroke="#8A7A5A" stroke-width="2"/><text x="0" y="-26" text-anchor="middle" font-size="9" fill="#C8B88A">Borgin &amp; Burkes</text><text x="0" y="3" text-anchor="middle" font-size="14">🗝️</text></g>';
      var d = along(path, p), red = p > 0.85;
      s += '<circle cx="' + d[0].toFixed(0) + '" cy="' + d[1].toFixed(0) + '" r="' + (red ? 9 + Math.sin(T * 10) * 2 : 8).toFixed(1) + '" fill="' + (red ? '#FF2A2A' : '#9A1A1A') + '" stroke="#000" stroke-width="2"/>';
      if (p >= 1) s += '<text x="200" y="30" text-anchor="middle" font-size="24" font-weight="900" fill="#FF4A4A">He\'s here!</text>';
      return s + '</g>';
    }
  };

  /* ---------- overlay ---------- */
  var css = '#jg{position:fixed;inset:0;z-index:9500;background:rgba(8,6,20,.96);display:none;align-items:center;justify-content:center;font-family:Nunito,sans-serif;color:#F3E6CF}#jg.on{display:flex}'
    + '#jg .jgw{width:min(960px,96vw);max-height:96vh;overflow:auto;padding:16px 20px;border-radius:18px;background:#16112C;border:2px solid #6A5AA8}'
    + '#jg h2{margin:0 0 4px;font-family:Georgia,serif;color:#F6C766;font-size:26px}#jg .story{margin:0 0 10px;font-size:16px;font-weight:700;color:#E8DCF8}'
    + '#jg .scene{width:100%;border-radius:12px;overflow:hidden;display:block;background:#000}#jg .bar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 0}'
    + '#jg .clock{font-size:40px;font-weight:900;color:#F6C766;min-width:120px}#jg .rule{flex:1;font-size:17px;font-weight:800;color:#9FE8C0}'
    + '#jg .steps{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}#jg .st{padding:6px 10px;border-radius:999px;background:rgba(255,255,255,.06);font-weight:700;font-size:14px;color:#A99CC6}#jg .st.now{background:#F6C766;color:#2A170C}#jg .st.past{color:#7CE0A0}'
    + '#jg .btns{display:flex;gap:10px;flex-wrap:wrap}#jg button{font-family:inherit;font-weight:900;font-size:18px;border-radius:14px;padding:12px 18px;border:2px solid #6A5AA8;background:#241C48;color:#F3E6CF;cursor:pointer}'
    + '#jg .go{background:#2E9E5B;border-color:#7CE0A0;flex:1}#jg .tt{background:#3A2A6A}#jg .tt[disabled]{opacity:.4;cursor:default}'
    + '#jg .pick{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px;margin:10px 0}#jg .pk{text-align:left;padding:12px;font-size:16px;line-height:1.25}#jg .pk small{display:block;font-size:12px;font-weight:700;color:#A99CC6;margin-top:4px}#jg .pk.lock{opacity:.5}'
    + '#jg .msg{font-size:22px;font-weight:900;color:#F6C766;margin:8px 0}';
  var el, st = null, tick = null;
  function $(q) { return el.querySelector(q); }
  function ensure() { if (el) return; var stl = document.createElement('style'); stl.textContent = css; document.head.appendChild(stl); el = document.createElement('div'); el.id = 'jg'; el.setAttribute('role', 'dialog'); document.body.appendChild(el); }
  function say(t) { try { window.speak && window.speak(t); } catch (e) {} }
  function fmt(sec) { sec = Math.max(0, Math.ceil(sec)); return Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2); }
  function gameById(id) { return GAMES.filter(function (g) { return g.id === id; })[0] || GAMES[0]; }
  function close() { clearInterval(tick); tick = null; st = null; if (el) { el.classList.remove('on'); el.innerHTML = ''; } }

  function picker(item, opts) {
    ensure(); var info = opts.info || {}, open = info.open || ['egg'], need = info.need == null ? 3 : info.need, best = info.best || {};
    var h = '<div class="jgw"><h2>⏳ ' + esc(item.label) + '</h2><p class="story">Pick your challenge. You have ' + opts.mins + ' minutes. Finish in time for <b>+5 Beat the Clock!</b></p><div class="pick">';
    GAMES.forEach(function (g, i) {
      var ok = open.indexOf(g.id) >= 0, prev = GAMES[i - 1];
      h += '<button class="pk' + (ok ? '' : ' lock') + '" data-pick="' + g.id + '"' + (ok ? '' : ' aria-disabled="true"') + '>' + g.em + ' ' + g.name
        + (ok ? (need > 0 && best[g.id] ? '<small>Best: ' + best[g.id] + ' in a row</small>' : '') : '<small>🔒 Win ' + prev.name + ' ' + need + ' times in a row (' + Math.min(need, (info.cur || {})[prev.id] || 0) + '/' + need + ')</small>') + '</button>';
    });
    h += '</div><div class="btns"><button class="go" data-pick="__rand">🎲 Surprise me</button><button data-x="1">✕ Not now</button></div></div>';
    el.innerHTML = h; el.classList.add('on');
    el.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.x) return close();
      var id = b.dataset.pick; if (!id) return;
      if (id === '__rand') id = open[Math.floor(Math.random() * open.length)];
      if (open.indexOf(id) < 0) { say('That one is still locked. Keep winning to unlock it!'); return; }
      play(item, opts, gameById(id));
    };
  }

  function play(item, opts, g) {
    var steps = stepsFor(item), dur = opts.mins * 60;
    st = { item: item, opts: opts, g: g, steps: steps, t0: Date.now(), dur: dur, turned: false, cur: -1, over: false, warned: false };
    el.innerHTML = '<div class="jgw"><h2>' + g.em + ' ' + g.name + '</h2><p class="story">' + esc(g.story) + '</p>'
      + '<svg class="scene" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(g.name) + ' timer"></svg>'
      + '<div class="bar"><span class="clock" aria-live="off"></span><span class="rule">' + esc(g.rule) + '</span></div>'
      + '<div class="steps">' + steps.map(function (s, i) { return '<span class="st" data-i="' + i + '">' + esc(s) + '</span>'; }).join('') + '</div>'
      + '<div class="msg" aria-live="polite"></div>'
      + '<div class="btns"><button class="go" data-done="1">✓ Done!</button><button class="tt" data-tt="1" title="Turn time back 5 minutes (once)">⏳ Time-Turner +5 min</button><button data-stop="1">✕ Stop</button></div></div>';
    el.onclick = function (e) {
      var b = e.target.closest('button'); if (!b || !st) return;
      if (b.dataset.tt && !st.turned) { st.turned = true; st.dur += 300; b.disabled = true; st.over = false; $('.msg').textContent = 'You turned the Time-Turner. 5 more minutes!'; say('You turned the Time-Turner. Five more minutes!'); }
      else if (b.dataset.done) finish(true);
      else if (b.dataset.stop) { if (Date.now() - st.t0 > 60000) report('late'); close(); }
    };
    say(g.story + ' ' + g.rule + ' First: ' + steps[0]);
    clearInterval(tick); tick = setInterval(frame, 250); frame();
  }
  function frame() {
    if (!st) return; T = (Date.now() - st.t0) / 1000;
    var left = st.dur - T, p = Math.min(1, T / st.dur);
    $('.scene').innerHTML = (SCENES[st.g.id] || SCENES.egg)(p);
    $('.clock').textContent = left > 0 ? fmt(left) : '0:00';
    var each = (opts_mins() * 60) / st.steps.length, cur = Math.min(st.steps.length - 1, Math.floor(T / each));
    if (cur !== st.cur) { st.cur = cur; el.querySelectorAll('.st').forEach(function (s) { var i = +s.dataset.i; s.classList.toggle('now', i === cur); s.classList.toggle('past', i < cur); }); if (cur > 0) say('Next: ' + st.steps[cur]); }
    if (!st.warned && left <= 60 && left > 0) { st.warned = true; say('One minute left!' + (st.g.id === 'borgin' ? ' Look high, look low, look under things!' : '')); }
    if (left <= 0 && !st.over) { st.over = true; $('.msg').textContent = st.g.lose; say(st.g.lose); }
  }
  function opts_mins() { return st.opts.mins; }
  function report(result) { try { st.opts.onDone(result, st.g.id, st.opts.mins, st.turned); } catch (e) {} }
  function finish() {
    var win = st.dur - (Date.now() - st.t0) / 1000 > 0;
    report(win ? 'win' : 'late');
    clearInterval(tick);
    $('.scene').innerHTML = (SCENES[st.g.id] || SCENES.egg)(win ? Math.min(.98, (Date.now() - st.t0) / 1000 / st.dur) : 1);
    el.querySelector('.btns').innerHTML = '<button class="go" data-x="1">Hooray! 🎉</button>';
    $('.msg').textContent = win ? '🎉 ' + st.g.win + ' +5 Beat the Clock! Mom or Dad will check it.' : '✓ Job done! You finished. Next time, try to beat the clock!';
    say(win ? st.g.win + ' Plus five, Beat the Clock!' : 'Job done! Next time, try to beat the clock.');
    el.onclick = function (e) { if (e.target.closest('[data-x]')) close(); };
  }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  window.JobGames = { open: picker, games: GAMES, stepsFor: stepsFor, close: close };
})();
