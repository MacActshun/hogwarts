/* Hogwarts at Home: job timer games. Loaded only when a kid taps ⏳ Begin.
   window.JobGames.open(item, opts)  item = {id,label,pts,steps}, opts = {mins, info, boy, onDone(result, game, mins, turned)} */
(function () {
  var GAMES = [
    {"id": "letters", "em": "✉️", "name": "Race to the Letters", "story": "A letter for Harry just dropped through the mail slot, and Uncle Vernon is coming for it!", "rule": "Every step you finish moves Harry closer.", "why": "Uncle Vernon walks slowly but he never stops. Harry only moves when you finish a step and tap it.", "intro": "Letters keep arriving for Harry, and Uncle Vernon won't let him read a single one. One more just dropped through the mail slot. Race Uncle Vernon to it!", "rules": ["Uncle Vernon is the timer. He creeps down the hall toward the door.", "Finish a step and tap it: Harry dashes closer to the letter.", "Finish steps quickly to fill up Accidental Magic and trip Uncle Vernon!"], "win": "Harry snatches the letter!", "lose": "Uncle Vernon got the letter this time.", "bonus": {"name": "No Dursley grumbling", "q": "Did you finish without complaining even once?", "pts": 5}},
    { id: 'gringotts', why: "Goblins put everything EXACTLY where it belongs. No stuffing things under the bed or in a closet. Every toy, book and sock goes in its real home.", intro: "You are riding a goblin cart deep under Gringotts, down twisty tracks toward your vault. Goblins put everything EXACTLY where it belongs. Can you?", rules: ["The cart is your timer. It rattles down toward the vault door.", "Goblin rule: everything goes in its own spot. No stuffing things in closets!", "Finish before you reach the vault for +5 Beat the Clock."], bonus: { name: "Vault Keeper", q: "Did you put every single thing in its real spot?", pts: 5 }, name: 'Gringotts Cart Ride', em: '🏦', story: 'The cart is rattling down the tracks deep under Gringotts toward your vault. Finish before you reach the vault door.', rule: 'Faster than a goblin cart!', win: 'The cart stops right as you finish. Griphook looks impressed.', lose: 'The cart reached the vault! Keep going!' },
    { id: 'fluffy', why: "The harp only plays while you move. Don't sit down, don't lie on the floor, don't stop. Keep your feet going until the job is done.", intro: "You have to sneak past Fluffy, the giant three-headed dog. A magic harp is playing to keep him asleep, but the music is slowing down, and Fluffy is starting to stir.", rules: ["The harp is your timer. The music slows and Fluffy's heads lift.", "Keep moving! If you stop, the music stops.", "Finish before all three heads wake up for +5 Beat the Clock."], bonus: { name: "Keep-Moving Bonus", q: "Did you keep moving the whole time, no sitting down?", pts: 5 }, name: "Fluffy's Lullaby", em: '🐶', story: 'A magic harp is playing to keep Fluffy asleep, but the music is slowing down. Finish before the harp stops and all three heads wake up.', rule: 'Keep moving! The music only lasts while you work.', win: 'Fluffy snores on. All three heads are dreaming of dog biscuits.', lose: 'GRRRR! All three heads are awake! Keep going!' },
    { id: 'cloak', why: "The Cloak hides you, but it can't hide noise! No talking, no stomping, no banging doors or toys. Close drawers gently. If Mrs. Norris hears you, she'll come running.", intro: "Gryffindor threw a secret party in an empty classroom last night, and now the room is a disaster. Filch and Mrs. Norris are prowling the halls. You are under the Invisibility Cloak, but the Cloak's magic is wearing thin!", rules: ["The Cloak is your timer. It wears thin from your feet up.", "Silent cleaning: no talking, no stomping, no banging.", "Finish before Mrs. Norris spots you for +5 Beat the Clock."], bonus: { name: "Cloak of Silence", q: "Did you stay silent the WHOLE time?", pts: 5 }, name: 'The Invisibility Cloak', em: '🧥', story: 'Gryffindor threw a secret party in an empty classroom, and the room is a disaster. Clean it under the Cloak before Filch and Mrs. Norris find it.', rule: 'Silent cleaning: no talking, no stomping, no banging!', win: 'Mrs. Norris sniffs the air... finds nothing... and walks away. Mischief managed!', lose: 'MRRROW! Mrs. Norris spotted you! Keep going, finish the job.' },
    { id: 'egg', why: "A \"trip\" is every time you walk to put things away. Hagrid is a giant, so he never carries just one thing! Before you walk, scoop up at least 5 things (count them: 1, 2, 3, 4, 5!). Then put them all away and come back for 5 more.", intro: "Hagrid found a dragon egg and it is sitting in his fireplace. Any minute now it will hatch, and a baby dragon in a wooden hut is a VERY bad idea. Hagrid needs your help cleaning up before Norbert arrives!", rules: ["The egg is your timer. Every minute it cracks a little more.", "Make Hagrid-sized trips: carry 5 things or more every single trip.", "Finish before it hatches for +5 Beat the Clock."], bonus: { name: "Hagrid's Haul", q: "Did you carry 5 things or more on EVERY trip?", pts: 5 }, name: "Hagrid's Dragon Egg", em: '🥚', story: "Norbert's egg is cracking in Hagrid's fire! Get the job done before the dragon hatches and sets the hut ablaze.", rule: 'Hagrid-sized trips: carry 5 things or more every trip!', win: "Brilliant! Even Norbert's impressed.", lose: 'CRACK! Norbert hatched! Keep going, finish the job.' },
    { id: 'burrow', why: "Molly Weasley always does a little extra. Do your job, then do ONE extra nice thing nobody asked for, like straightening a pillow or putting away someone else's cup.", intro: "At the Burrow, the house does its own chores: dishes scrub themselves and needles knit by magic. But today the magic is asleep! Mum is on her way home. Wake the magic up!", rules: ["Mum's clock is your timer. Her hand moves from Travelling to Home.", "Every bit of work wakes up more magic around the house.", "Finish before Mum gets home for +5 Beat the Clock."], bonus: { name: "Mrs. Weasley's Touch", q: "Did you do one EXTRA nice thing nobody asked you to do?", pts: 5 }, name: 'The Burrow', em: '🏡', story: "At the Burrow the house does its own chores, but today the magic is asleep. Wake it up before Mrs. Weasley gets home!", rule: 'Every job you finish wakes up more magic!', win: '"Oh, you lovely boys!" The whole Burrow is humming with magic.', lose: "Mum's home! Keep going, the magic is almost awake." },
    { id: 'borgin', why: "Leave no trace! When you think you're done, use Revelio: look HIGH (shelves and tables), look LOW (the floor), and look UNDER things (couch, bed, chairs).", intro: "You broke into Borgin and Burkes to take the dark relics from a secret Death Eater auction, but you made a mess. A Death Eater is walking back through Knockturn Alley right now. Make it look like nobody was ever there!", rules: ["The map is your timer. The Death Eater's dot creeps toward the shop.", "Not one thing out of place! At the end, look high, look low, and look under things.", "Finish before he opens the door for +5 Beat the Clock."], bonus: { name: "Revelio Check", q: "Did you check high, low AND under things at the end?", pts: 5 }, name: 'Borgin and Burkes', em: '🗝️', story: 'You broke into Borgin and Burkes to grab the dark relics from a secret Death Eater auction, and made a mess. A Death Eater is coming back. Make it look like nobody was ever here.', rule: 'Not one thing out of place!', win: 'The bell jingles. The shop looks untouched. He will never know you were here.', lose: 'He is at the door! Keep going, hide the evidence!' },
    { id: 'howler', why: "No stopping to play, no breaks, no wandering off. Keep your hands busy from the first second to the last. The Howler can tell when you stop!", intro: "A bright red envelope just landed on the table, and it is starting to smoke. That is a Howler! If it explodes, it will YELL about your messy room for the whole house to hear.", rules: ["The Howler is your timer. It smokes and shakes more and more.", "No breaks! Keep working until the job is done.", "Finish before it explodes for +5 Beat the Clock."], bonus: { name: "No-Break Bonus", q: "Did you work the whole time without stopping to play?", pts: 5 }, name: 'The Howler', em: '📯', story: 'A red envelope just landed on the table, and it is starting to smoke. Finish your job before it explodes and starts YELLING.', rule: 'Hurry! Howlers hate slowpokes.', win: 'The Howler fizzles out with a tiny squeak. Phew!', lose: 'BOOM! "FINISH YOUR CHORES THIS INSTANT!" Keep going!' },
    { id: 'mandrake', why: "Your earmuffs are on, so no complaining, no grumbling, no \"do I have to?\" Just work. Grumbling wakes the Mandrakes!", intro: "The baby Mandrakes in the greenhouse are growing fast. When they grow up, their scream is so loud it can knock you out cold. Earmuffs on, and work fast!", rules: ["The Mandrakes are your timer. They grow bigger every minute.", "Earmuffs on: no complaining, no grumbling.", "Finish before they scream for +5 Beat the Clock."], bonus: { name: "Earmuff Bonus", q: "Did you finish without complaining even once?", pts: 5 }, name: 'Mandrake Repotting', em: '🌱', story: 'The baby Mandrakes are growing fast. Finish before they grow up and start screaming. Earmuffs on!', rule: 'Earmuffs on! Work fast and quiet.', win: 'The Mandrakes snooze happily in their pots. Professor Sprout gives you a nod.', lose: 'AAAAAAH! The Mandrakes are screaming! Keep going!' },
    { id: 'knightbus', why: "The Knight Bus waits for no one! Move fast. And a good wizard helps others catch the bus too: help a brother (or Mom or Dad) with one thing.", intro: "You stuck out your wand, and the Knight Bus is on its way! It bangs and zooms across the map, squeezing between lampposts. Be ready when it screeches up to your door.", rules: ["The bus is your timer. It races closer every minute.", "Move fast, like you are catching a bus!", "Finish before the bus arrives for +5 Beat the Clock."], bonus: { name: "Helping Hand", q: "Did you also help a brother (or Mom or Dad) with something?", pts: 5 }, name: 'The Knight Bus', em: '🚌', story: 'BANG! The Knight Bus is racing across the map to pick you up. Be finished before it screeches up to your door.', rule: 'Hold on to your hat! Move fast.', win: '"Take it away, Ern!" You made it, ready and waiting.', lose: 'SCREECH! The bus is here and you are not ready! Keep going!' },
    { id: 'lake', why: "Something was taken and hidden! While you clean, look for one lost thing (a sock, a toy, a missing piece) and rescue it back to where it belongs.", intro: "It is the Second Task! Something was taken and hidden at the bottom of the Black Lake. You ate Gillyweed so you can breathe underwater, but your air bubbles are running out.", rules: ["The bubbles are your timer. When the last one pops, time is up.", "Watch out for grindylows! Swim fast.", "Finish before your air runs out for +5 Beat the Clock."], bonus: { name: "Rescue Mission", q: "Did you find something that was lost (a sock, a toy) and put it back?", pts: 5 }, name: 'The Second Task', em: '🌊', story: "Something was taken and hidden in the Black Lake. Finish your job before the last bubble of Gillyweed air pops.", rule: 'Swim fast! Watch out for grindylows.', win: 'You burst out of the water just in time. The crowd cheers!', lose: 'The last bubble popped! Keep going!' }
  ];
  var DEFAULT_STEPS = [
    [/unload.*dish|put away the silverware/i, 'Top rack: cups|Top rack: bowls|Top rack: everything else|Bottom rack: plates|Bottom rack: silverware|Bottom rack: everything else'],
    [/load.*dish|dishes to load/i, 'Top rack: cups|Top rack: bowls|Top rack: everything else|Bottom rack: plates|Bottom rack: silverware|Bottom rack: everything else|Close it and tell a grown-up'],
    [/loft/i, 'All clothes into their drawers|Trash in the garbage|Big toys back to their spots|Small toys into their bins|Books back on the shelf|Pillows and blankets back|Floor check: look under things'],
    [/living room/i, 'Plates, cups and food to the kitchen|Trash in the garbage|Toys back up to the loft|Pillows and blankets back on the couch|Push furniture back to its spot|Floor check'],
    [/table/i, 'Dishes to the counter|Food put away or thrown out|Wipe the table|Push in the chairs|Sweep under the table'],
    [/stair/i, 'Grab everything on the stairs|Carry each thing where it goes|Check every step, top to bottom'],
    [/bathroom/i, 'Put things away|Wipe it down|Towels in the hamper|Floor check'],
    [/room/i, 'Clothes in their drawers|Trash in the garbage|Toys put away|Make the bed|Floor check'],
    [/laundry/i, 'Fold the shirts|Fold the pants|Match the socks|Put it all away']
  ];
  function stepsFor(it) {
    if (it.steps) return String(it.steps).split(/\s*[|\n]\s*/).filter(String);
    for (var i = 0; i < DEFAULT_STEPS.length; i++) if (DEFAULT_STEPS[i][0].test(it.label)) return DEFAULT_STEPS[i][1].split('|');
    return []; /* a job with no list of its own still gets the game */
  }

  /* ---------- the scenes: each draws the story for progress p (0 = start, 1 = time's up) ---------- */
  function lerp(a, b, t) { return a + (b - a) * t; }
  function along(pts, t) { var segs = [], L = 0, i; for (i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); L += d; }
    var want = t * L; for (i = 0; i < segs.length; i++) { if (want <= segs[i]) { var f = segs[i] ? want / segs[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; } want -= segs[i]; } return pts[pts.length - 1]; }
  function poly(pts) { return pts.map(function (q) { return q.join(','); }).join(' '); }
  var T = 0;
  var SCENES = {
    egg: function (p) {
      var wob = Math.sin(T * (2 + p * 12)) * p * 10, cracks = Math.floor(p * 7), hatched = p >= 1, glow = 0.35 + Math.sin(T * 5) * 0.08 + p * 0.25, s = '';
      s += '<defs><radialGradient id="fg" cx="50%" cy="70%" r="60%"><stop offset="0" stop-color="#FFB347" stop-opacity="' + glow.toFixed(2) + '"/><stop offset="1" stop-color="#FFB347" stop-opacity="0"/></radialGradient></defs>';
      s += '<rect width="400" height="220" fill="#3A2416"/>';
      for (var i = 0; i < 20; i++) s += '<rect x="' + (i * 20) + '" y="0" width="19" height="180" fill="' + (i % 2 ? '#4A2E1C' : '#432918') + '"/>';
      s += '<rect y="180" width="400" height="40" fill="#2A1A10"/><rect y="178" width="400" height="4" fill="#1A100A"/>';
      s += '<rect x="20" y="30" width="56" height="44" rx="4" fill="#0E1430" stroke="#2A1A10" stroke-width="5"/><circle cx="58" cy="44" r="8" fill="#F4F0C8"/><line x1="48" y1="30" x2="48" y2="74" stroke="#2A1A10" stroke-width="3"/><line x1="20" y1="52" x2="76" y2="52" stroke="#2A1A10" stroke-width="3"/>';
      s += '<line x1="300" y1="0" x2="300" y2="22" stroke="#6A4A2A" stroke-width="2"/><ellipse cx="300" cy="34" rx="9" ry="14" fill="#A0522D"/><line x1="330" y1="0" x2="330" y2="18" stroke="#6A4A2A" stroke-width="2"/><ellipse cx="330" cy="26" rx="7" ry="9" fill="#D8C8A0"/><ellipse cx="342" cy="30" rx="6" ry="8" fill="#D8C8A0"/>';
      s += '<g transform="translate(300,70) rotate(-20)"><rect x="-26" y="-3" width="52" height="6" fill="#6A4A2A"/><path d="M-18 -14 q18 14 0 28" stroke="#3A2A1A" stroke-width="3" fill="none"/></g>';
      s += '<path d="M110 180 V60 q0 -16 16 -16 h148 q16 0 16 16 V180z" fill="#6E6A66"/>';
      for (var r = 0; r < 7; r++) for (var c = 0; c < 6; c++) s += '<rect x="' + (112 + c * 30 + (r % 2) * 14) + '" y="' + (48 + r * 19) + '" width="26" height="16" rx="3" fill="' + ((r + c) % 3 ? '#7E7A74' : '#686460') + '" opacity=".9"/>';
      s += '<rect x="100" y="40" width="200" height="12" rx="3" fill="#5A3A22"/><rect x="118" y="26" width="18" height="14" rx="3" fill="#2A2A2A"/><path d="M136 31 h8" stroke="#2A2A2A" stroke-width="3"/>';
      for (var k = 0; k < 3; k++) s += '<circle cx="' + (240 + k * 14) + '" cy="34" r="6" fill="#B07A3A"/>';
      s += '<path d="M140 180 V100 q0 -30 60 -30 q60 0 60 30 V180z" fill="#140A06"/><rect x="0" y="0" width="400" height="220" fill="url(#fg)"/>';
      for (var f = 0; f < 9; f++) { var h = 26 + Math.sin(T * 7 + f * 1.7) * 9 + p * 18; s += '<path d="M' + (150 + f * 12) + ' 180 q6 -' + h.toFixed(0) + ' 12 0z" fill="' + (f % 3 === 0 ? '#FFD24A' : f % 2 ? '#F6A21A' : '#E0451E') + '"/>'; }
      s += '<rect x="148" y="176" width="104" height="6" rx="3" fill="#3A2A1A"/>';
      if (!hatched) {
        s += '<g transform="rotate(' + wob.toFixed(1) + ' 200 160)"><ellipse cx="200" cy="140" rx="28" ry="38" fill="#3F6A4A" stroke="#22382A" stroke-width="3"/><ellipse cx="189" cy="124" rx="6" ry="11" fill="#6FA07A"/><circle cx="210" cy="150" r="4" fill="#2E5238"/><circle cx="196" cy="160" r="3" fill="#2E5238"/>';
        var C = [[200, 102, 192, 118, 204, 130], [176, 140, 190, 146, 186, 160], [224, 130, 212, 146, 220, 158], [196, 170, 208, 162, 214, 176], [182, 112, 176, 126, 186, 134], [214, 112, 222, 124, 214, 134], [190, 150, 200, 140, 212, 148]];
        for (var q = 0; q < cracks; q++) s += '<polyline points="' + C[q][0] + ',' + C[q][1] + ' ' + C[q][2] + ',' + C[q][3] + ' ' + C[q][4] + ',' + C[q][5] + '" fill="none" stroke="#FFE9A0" stroke-width="2.5"/>';
        s += '</g>';
      } else {
        s += '<path d="M176 118 q-34 -30 -40 6 q16 -6 34 8z M224 118 q34 -30 40 6 q-16 -6 -34 8z" fill="#2E6A3A"/><path d="M174 180 q26 -70 52 0z" fill="#3F6A4A"/><circle cx="200" cy="112" r="24" fill="#3F8A4A"/><circle cx="191" cy="106" r="4" fill="#FFE66A"/><circle cx="209" cy="106" r="4" fill="#FFE66A"/><path d="M190 122 q10 7 20 0" stroke="#1A3A1A" stroke-width="3" fill="none"/><path d="M182 92 l-8 -14 l14 8z M218 92 l8 -14 l-14 8z" fill="#2E6A3A"/><circle cx="230" cy="96" r="5" fill="#999" opacity=".6"/><circle cx="240" cy="86" r="7" fill="#999" opacity=".4"/>';
        s += '<text x="200" y="30" text-anchor="middle" font-size="28" font-weight="900" fill="#F6C766" stroke="#3A2416" stroke-width="1">CRACK!</text>';
      }
      var fangZ = Math.sin(T * 1.5) * 1.5;
      s += '<g transform="translate(332,' + (178 + fangZ).toFixed(1) + ')"><ellipse cx="0" cy="-12" rx="30" ry="14" fill="#1A1410"/><circle cx="-28" cy="-16" r="11" fill="#1A1410"/><ellipse cx="-36" cy="-12" rx="5" ry="9" fill="#100C08"/><path d="M-30 -18 q3 2 6 0" stroke="#5A4A3A" stroke-width="1.5" fill="none"/>' + (p > 0.8 ? '<circle cx="-28" cy="-18" r="2" fill="#FFE34A"/>' : '') + '</g><text x="306" y="150" font-size="10" fill="#C8B890" opacity="' + (p > 0.8 ? 0 : 0.8) + '">z z</text>';
      return s;
    },
    cloak: function (p) {
      var s = '<defs><radialGradient id="lamp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE08A" stop-opacity=".9"/><stop offset="1" stop-color="#FFE08A" stop-opacity="0"/></radialGradient></defs>';
      s += '<rect width="400" height="220" fill="#221C3A"/>';
      for (var i = 0; i < 10; i++) for (var j = 0; j < 4; j++) s += '<rect x="' + (i * 40 + (j % 2) * 20) + '" y="' + (j * 22) + '" width="38" height="20" fill="#2A2346" stroke="#1C1730" stroke-width="2"/>';
      s += '<rect y="88" width="400" height="132" fill="#3A2A20"/>';
      for (var b = 0; b < 8; b++) s += '<rect x="' + (b * 50) + '" y="88" width="48" height="132" fill="' + (b % 2 ? '#3E2E22' : '#36281E') + '"/>';
      s += '<path d="M20 10 q30 18 60 0 q30 18 60 0 q30 18 60 0 q30 18 60 0 q30 18 60 0 q30 18 60 0" stroke="#AE0001" stroke-width="3" fill="none"/><path d="M20 14 q30 18 60 0 q30 18 60 0 q30 18 60 0 q30 18 60 0 q30 18 60 0 q30 18 60 0" stroke="#EEBA30" stroke-width="2" fill="none"/>';
      s += '<path d="M150 22 h60 v34 l-30 -10 l-30 10z" fill="#AE0001" stroke="#EEBA30" stroke-width="2"/><text x="180" y="42" text-anchor="middle" font-size="14">🦁</text>';
      s += '<g fill="#5A3A22"><rect x="30" y="140" width="70" height="10"/><rect x="34" y="150" width="6" height="30"/><rect x="90" y="150" width="6" height="30"/><rect x="230" y="150" width="70" height="10" transform="rotate(12 265 155)"/></g>';
      s += '<g transform="translate(60,134)"><rect x="-8" y="-12" width="6" height="12" fill="#8A5A2A"/><rect x="2" y="-14" width="6" height="14" fill="#8A5A2A"/><circle cx="20" cy="-4" r="6" fill="#F6E0C0"/><circle cx="20" cy="-6" r="2" fill="#AE0001"/></g>';
      s += '<g fill="#F6C766"><circle cx="120" cy="196" r="3"/><circle cx="260" cy="200" r="3"/><circle cx="200" cy="206" r="2"/></g><rect x="110" y="200" width="20" height="6" rx="2" fill="#AE0001" transform="rotate(20 120 203)"/><path d="M300 196 q10 -8 20 0" stroke="#EEBA30" stroke-width="3" fill="none"/>';
      s += '<rect x="352" y="80" width="40" height="100" fill="#2A1A10" stroke="#1A100A" stroke-width="3"/><circle cx="384" cy="132" r="3" fill="#C8A040"/>';
      var under = 0.15 + p * 0.85; s += '<rect x="352" y="178" width="40" height="6" fill="url(#lamp)" opacity="' + under.toFixed(2) + '"/>';
      s += '<g><circle cx="170" cy="112" r="15" fill="#E8C8A8"/><path d="M155 104 q15 -14 30 0" fill="#3A2A1A"/><rect x="153" y="127" width="34" height="48" rx="10" fill="#7A1C1C"/><rect x="157" y="175" width="10" height="16" fill="#2A2A3A"/><rect x="173" y="175" width="10" height="16" fill="#2A2A3A"/><rect x="186" y="140" width="22" height="6" rx="3" fill="#E8C8A8" transform="rotate(30 186 143)"/></g>';
      var cover = 100 * (1 - p), sh = 0.55 + Math.sin(T * 3) * 0.12;
      if (cover > 2) { s += '<rect x="146" y="94" width="48" height="' + cover.toFixed(0) + '" rx="14" fill="#C9D4F0" opacity="' + sh.toFixed(2) + '"/>'; for (var w = 0; w < 4; w++) s += '<path d="M' + (150 + w * 12) + ' 98 v' + Math.max(0, cover - 10).toFixed(0) + '" stroke="#FFFFFF" stroke-width="1" opacity=".35"/>'; }
      var cx = lerp(392, 240, p);
      s += '<g transform="translate(' + cx.toFixed(0) + ',176)"><path d="M-24 14 q0 -28 24 -32 q24 4 24 32z" fill="#5A4A3A"/><path d="M-14 -16 l-6 -14 l12 8z M14 -16 l6 -14 l-12 8z" fill="#5A4A3A"/><circle cx="-7" cy="-6" r="4.5" fill="#FFE34A"/><circle cx="7" cy="-6" r="4.5" fill="#FFE34A"/><circle cx="-7" cy="-6" r="1.5" fill="#000"/><circle cx="7" cy="-6" r="1.5" fill="#000"/><path d="M24 10 q20 -6 16 -24" stroke="#5A4A3A" stroke-width="5" fill="none"/></g>';
      if (p >= 1) s += '<text x="200" y="76" text-anchor="middle" font-size="28" font-weight="900" fill="#FFE34A" stroke="#221C3A" stroke-width="1">MRRROW!</text>';
      return s;
    },
    howler: function (p) {
      var sh = Math.sin(T * 22) * p * 9, r = Math.round(lerp(170, 255, p)), s = '';
      s += '<rect width="400" height="220" fill="#E8D6B0"/>';
      for (var i = 0; i < 8; i++) s += '<rect x="' + (i * 50) + '" y="0" width="2" height="130" fill="#D6C29A"/>';
      s += '<rect x="250" y="20" width="110" height="80" fill="#9ACCEB" stroke="#7A5A3A" stroke-width="6"/><line x1="305" y1="20" x2="305" y2="100" stroke="#7A5A3A" stroke-width="4"/><circle cx="335" cy="45" r="10" fill="#FFF6C8"/><path d="M262 100 h96" stroke="#7A5A3A" stroke-width="8"/>';
      s += '<g transform="translate(282,86)"><ellipse cx="0" cy="0" rx="12" ry="14" fill="#8A6A4A"/><circle cx="-4" cy="-4" r="3" fill="#FFE34A"/><circle cx="4" cy="-4" r="3" fill="#FFE34A"/><path d="M-2 0 l2 3 l2 -3z" fill="#E8A040"/></g>';
      s += '<rect x="20" y="30" width="70" height="60" fill="#B98A5A"/><g fill="#D8C8A0"><rect x="26" y="38" width="16" height="22"/><rect x="48" y="44" width="12" height="16"/><rect x="66" y="36" width="18" height="24"/></g>';
      s += '<rect y="130" width="400" height="90" fill="#8A5A34"/><rect y="130" width="400" height="8" fill="#6A4424"/>';
      s += '<g transform="translate(70,122)"><rect x="0" y="0" width="22" height="10" rx="3" fill="#F6F0E0"/><rect x="34" y="-6" width="14" height="16" rx="3" fill="#E8C060"/></g>';
      for (var k = 0; k < Math.floor(p * 10); k++) { var y = 110 - ((T * 32 + k * 23) % 100); s += '<circle cx="' + (170 + (k % 4) * 18 + Math.sin(T + k) * 6).toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (6 + k % 3 * 4) + '" fill="#6A6A6A" opacity="' + Math.max(0.1, 0.55 - (110 - y) / 220).toFixed(2) + '"/>'; }
      if (p < 1) {
        s += '<g transform="translate(' + (200 + sh).toFixed(1) + ',158) rotate(' + (sh / 2).toFixed(1) + ')"><rect x="-64" y="-38" width="128" height="76" rx="4" fill="rgb(' + r + ',' + Math.round(40 - p * 20) + ',30)" stroke="#4A0A0A" stroke-width="3"/><path d="M-64 -38 L0 8 L64 -38" fill="none" stroke="#4A0A0A" stroke-width="3"/><circle cx="0" cy="6" r="10" fill="#E8B830" stroke="#8A6010" stroke-width="2"/>';
        if (p > 0.6) s += '<path d="M-64 30 q-6 -12 2 -20 M64 -30 q8 -10 2 -18" stroke="#FF8A1A" stroke-width="4" fill="none" opacity="' + (Math.abs(Math.sin(T * 8))).toFixed(2) + '"/>';
        s += '</g>';
        if (p > 0.8) s += '<text x="200" y="40" text-anchor="middle" font-size="16" font-weight="900" fill="#AE0001">*rumble rumble*</text>';
      } else s += '<polygon points="200,60 222,112 276,100 238,138 278,180 218,164 200,214 182,164 122,180 162,138 124,100 178,112" fill="#FF3A1A"/><polygon points="200,90 212,122 240,118 220,140 240,164 210,156 200,184 190,156 160,164 180,140 160,118 188,122" fill="#FFD24A"/><text x="200" y="146" text-anchor="middle" font-size="24" font-weight="900" fill="#AE0001">BOOM!</text>';
      return s;
    },
    mandrake: function (p) {
      var s = '<defs><linearGradient id="gh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE6C8"/><stop offset="1" stop-color="#6FAF82"/></linearGradient></defs>';
      s += '<rect width="400" height="220" fill="url(#gh)"/>';
      for (var i = 0; i <= 8; i++) s += '<line x1="' + (i * 50) + '" y1="0" x2="' + (i * 50) + '" y2="130" stroke="#E8F4EA" stroke-width="3" opacity=".8"/>';
      s += '<line x1="0" y1="60" x2="400" y2="60" stroke="#E8F4EA" stroke-width="3" opacity=".8"/><path d="M0 0 L200 -20 L400 0" stroke="#E8F4EA" stroke-width="4" fill="none"/>';
      s += '<g transform="translate(40,40)"><path d="M0 0 q0 -14 14 -14 q14 0 14 14" stroke="#AE0001" stroke-width="5" fill="none"/><circle cx="0" cy="4" r="8" fill="#E8B830"/><circle cx="28" cy="4" r="8" fill="#E8B830"/></g><text x="54" y="66" font-size="9" fill="#2A4A30" font-weight="800">earmuffs!</text>';
      s += '<g transform="translate(340,96)"><path d="M-14 0 h24 l-4 22 h-16z" fill="#7A8A9A"/><path d="M10 6 q16 -6 20 -16" stroke="#7A8A9A" stroke-width="4" fill="none"/></g>';
      s += '<rect y="150" width="400" height="16" fill="#7A5A3A"/><rect y="166" width="400" height="54" fill="#4A3424"/>';
      for (var k = 0; k < 4; k++) {
        var x = 60 + k * 90, g = 12 + p * 52 + Math.sin(T * 2 + k) * 2, wig = p > 0.7 ? Math.sin(T * 9 + k) * 4 : 0;
        s += '<path d="M' + (x - 30) + ' 150 h60 l-8 -40 h-44z" fill="#B5652D" transform="scale(1,-1) translate(0,-300)"/>';
        s += '<path d="M' + (x - 26) + ' 110 h52 l6 40 h-64z" fill="#A0522D"/><rect x="' + (x - 30) + '" y="104" width="60" height="10" rx="3" fill="#8A4420"/>';
        for (var l = -3; l <= 3; l++) s += '<ellipse cx="' + (x + l * 7 + wig) + '" cy="' + (106 - g / 2) + '" rx="5" ry="' + (g / 2).toFixed(0) + '" fill="' + (l % 2 ? '#3E9B47' : '#4CAF50') + '" transform="rotate(' + (l * 13) + ' ' + x + ' 106)"/>';
        if (p > 0.45) { var fy = 104 - (p - 0.45) * 30; s += '<circle cx="' + (x + wig) + '" cy="' + fy.toFixed(0) + '" r="13" fill="#C8A87A"/><circle cx="' + (x - 5 + wig) + '" cy="' + (fy - 3).toFixed(0) + '" r="2" fill="#000"/><circle cx="' + (x + 5 + wig) + '" cy="' + (fy - 3).toFixed(0) + '" r="2" fill="#000"/>' + (p >= 1 ? '<ellipse cx="' + (x + wig) + '" cy="' + (fy + 5).toFixed(0) + '" rx="5" ry="6" fill="#3A1A1A"/>' : '<path d="M' + (x - 4 + wig) + ' ' + (fy + 5).toFixed(0) + ' q4 2 8 0" stroke="#5A3A2A" stroke-width="1.5" fill="none"/>'); }
      }
      if (p >= 1) s += '<text x="200" y="36" text-anchor="middle" font-size="30" font-weight="900" fill="#AE0001">AAAAAAAH!</text>';
      return s;
    },
    fluffy: function (p) {
      var s = '<defs><radialGradient id="ft" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#4A3A2A"/><stop offset="1" stop-color="#140E08"/></radialGradient></defs><rect width="400" height="220" fill="url(#ft)"/>';
      for (var i = 0; i < 10; i++) for (var j = 0; j < 5; j++) s += '<rect x="' + (i * 40 + (j % 2) * 20) + '" y="' + (j * 30) + '" width="38" height="28" fill="none" stroke="#2A2016" stroke-width="2"/>';
      s += '<rect y="170" width="400" height="50" fill="#2A2016"/><rect x="170" y="186" width="70" height="26" fill="#3A2A1A" stroke="#1A1208" stroke-width="3"/><circle cx="234" cy="199" r="3" fill="#8A7A5A"/>';
      s += '<ellipse cx="210" cy="160" rx="120" ry="34" fill="#6A4A2A"/><ellipse cx="110" cy="182" rx="18" ry="10" fill="#5A3A1A"/><ellipse cx="300" cy="182" rx="18" ry="10" fill="#5A3A1A"/>';
      for (var h = 0; h < 3; h++) {
        var x = 140 + h * 70, lift = p * 34, y = 124 - lift + (p < 0.9 ? Math.sin(T * 1.4 + h) * 3 : 0);
        s += '<ellipse cx="' + x + '" cy="' + y + '" rx="34" ry="28" fill="#7A5A32"/><ellipse cx="' + (x - 26) + '" cy="' + (y - 16) + '" rx="10" ry="18" fill="#5A3A1A"/><ellipse cx="' + (x + 26) + '" cy="' + (y - 16) + '" rx="10" ry="18" fill="#5A3A1A"/><ellipse cx="' + x + '" cy="' + (y + 12) + '" rx="13" ry="9" fill="#2A1A0A"/><circle cx="' + x + '" cy="' + (y + 8) + '" r="4" fill="#111"/>';
        if (p < 0.85) s += '<path d="M' + (x - 17) + ' ' + (y - 4) + ' q6 5 12 0 M' + (x + 5) + ' ' + (y - 4) + ' q6 5 12 0" stroke="#000" stroke-width="2.5" fill="none"/>';
        else s += '<circle cx="' + (x - 10) + '" cy="' + (y - 4) + '" r="5" fill="#FFE34A"/><circle cx="' + (x + 10) + '" cy="' + (y - 4) + '" r="5" fill="#FFE34A"/><path d="M' + (x - 8) + ' ' + (y + 20) + ' l4 6 l4 -6 l4 6 l4 -6" stroke="#fff" stroke-width="2" fill="none"/>';
        if (p < 0.85) s += '<text x="' + (x + 30) + '" y="' + (y - 30 - (T * 8 % 14)).toFixed(0) + '" font-size="12" fill="#C8B890" opacity=".7">z</text>';
      }
      s += '<g transform="translate(40,96)"><path d="M0 74 q0 -72 34 -92 l8 92z" fill="#C8963A" opacity=".25"/><path d="M0 74 q0 -72 34 -92 l8 92z" fill="none" stroke="#E8B830" stroke-width="5"/>';
      for (var st = 0; st < 6; st++) s += '<line x1="' + (6 + st * 6) + '" y1="' + (60 - st * 12) + '" x2="' + (6 + st * 6) + '" y2="74" stroke="#F6E0A0" stroke-width="1.2"/>';
      s += '</g>';
      var notes = Math.round((1 - p) * 7);
      for (var n = 0; n < notes; n++) { var ny = 80 - ((T * (26 - p * 16) + n * 16) % 70); s += '<text x="' + (66 + n * 12 + Math.sin(T + n) * 4).toFixed(0) + '" y="' + ny.toFixed(0) + '" font-size="18" fill="#F6C766">' + (n % 2 ? '♪' : '♫') + '</text>'; }
      if (p >= 1) s += '<text x="210" y="40" text-anchor="middle" font-size="30" font-weight="900" fill="#FFE34A">GRRRRR!</text>';
      return s;
    },
    knightbus: function (p) {
      var s = '<rect width="400" height="220" fill="#141C34"/>';
      for (var i = 0; i < 30; i++) s += '<circle cx="' + ((i * 53) % 400) + '" cy="' + ((i * 37) % 70) + '" r="1" fill="#FFF" opacity=".7"/>';
      s += '<circle cx="360" cy="26" r="14" fill="#F4F0C8"/>';
      var houses = [[30, 120, 40, 50], [80, 110, 36, 60], [130, 124, 44, 46], [190, 100, 40, 70], [240, 116, 46, 54], [300, 104, 38, 66]];
      houses.forEach(function (hh, k) { s += '<rect x="' + hh[0] + '" y="' + hh[1] + '" width="' + hh[2] + '" height="' + hh[3] + '" fill="#26304A"/><path d="M' + (hh[0] - 4) + ' ' + hh[1] + ' l' + (hh[2] / 2 + 4) + ' -18 l' + (hh[2] / 2 + 4) + ' 18z" fill="#1C2438"/><rect x="' + (hh[0] + 8) + '" y="' + (hh[1] + 12) + '" width="10" height="10" fill="' + (k % 2 ? '#FFE9A0' : '#3A4460') + '"/>'; });
      var path = [[10, 200], [80, 186], [150, 196], [220, 182], [290, 190], [352, 176]];
      s += '<polyline points="' + poly(path) + '" fill="none" stroke="#3A3A44" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><polyline points="' + poly(path) + '" fill="none" stroke="#C8C060" stroke-width="2" stroke-dasharray="8 8"/>';
      s += '<g transform="translate(362,150)"><path d="M-24 12 l24 -22 l24 22z" fill="#AE0001"/><rect x="-20" y="12" width="40" height="30" fill="#E8D8B8"/><rect x="-6" y="24" width="12" height="18" fill="#6A3A1A"/><rect x="8" y="18" width="8" height="8" fill="#FFE9A0"/></g>';
      for (var l = 0; l < 6; l++) { var lx = 50 + l * 56, jump = Math.abs(Math.sin(T * 7 + l)) * 10 * p; s += '<g transform="translate(' + lx + ',' + (-jump).toFixed(0) + ')"><rect x="0" y="150" width="3" height="34" fill="#6A6A5A"/><circle cx="1.5" cy="148" r="5" fill="#FFE34A"/><circle cx="1.5" cy="148" r="10" fill="#FFE34A" opacity=".15"/></g>'; }
      var b = along(path, p), bounce = Math.sin(T * 14) * 2, tilt = Math.sin(T * 9) * 3;
      s += '<g transform="translate(' + b[0].toFixed(0) + ',' + (b[1] - 30 + bounce).toFixed(0) + ') rotate(' + tilt.toFixed(1) + ')"><rect x="-26" y="-48" width="52" height="66" rx="6" fill="#5A2A9A"/>';
      for (var fl = 0; fl < 3; fl++) for (var wn = 0; wn < 3; wn++) s += '<rect x="' + (-21 + wn * 15) + '" y="' + (-43 + fl * 20) + '" width="11" height="11" fill="#FFE9A0"/>';
      s += '<rect x="-30" y="12" width="60" height="6" fill="#3A1A6A"/><circle cx="-15" cy="20" r="7" fill="#111"/><circle cx="15" cy="20" r="7" fill="#111"/><circle cx="26" cy="0" r="4" fill="#FFF6A0"/></g>';
      if (p > 0.05) s += '<text x="' + (b[0] - 40).toFixed(0) + '" y="' + (b[1] - 60).toFixed(0) + '" font-size="14" font-weight="900" fill="#F6C766" opacity="' + (Math.sin(T * 4) > 0.6 ? 1 : 0) + '">BANG!</text>';
      if (p >= 1) s += '<text x="200" y="50" text-anchor="middle" font-size="28" font-weight="900" fill="#FFE34A">SCREECH!</text>';
      return s;
    },
    gringotts: function (p) {
      var s = '<defs><radialGradient id="tch" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFB347" stop-opacity=".6"/><stop offset="1" stop-color="#FFB347" stop-opacity="0"/></radialGradient></defs><rect width="400" height="220" fill="#1E1812"/>';
      for (var i = 0; i < 14; i++) s += '<path d="M' + (i * 30) + ' 0 l12 ' + (14 + (i * 7) % 20) + ' l12 -' + (14 + (i * 7) % 20) + 'z" fill="#2E261C"/>';
      for (var t = 0; t < 3; t++) { var tx = 30 + t * 170, fl = Math.sin(T * 9 + t) * 2; s += '<circle cx="' + tx + '" cy="' + (60 + t * 40) + '" r="26" fill="url(#tch)"/><rect x="' + (tx - 2) + '" y="' + (62 + t * 40) + '" width="4" height="14" fill="#5A3A22"/><path d="M' + (tx - 5) + ' ' + (62 + t * 40) + ' q5 -' + (14 + fl).toFixed(0) + ' 10 0z" fill="#FFB347"/>'; }
      for (var g = 0; g < 12; g++) s += '<path d="M' + ((g * 71) % 390) + ' ' + (30 + (g * 47) % 170) + ' l4 -6 l4 6 l-4 6z" fill="' + (g % 3 ? '#6AD0F0' : '#F06AA0') + '" opacity="' + (0.4 + 0.5 * Math.abs(Math.sin(T * 3 + g))).toFixed(2) + '"/>';
      var path = [[20, 24], [340, 46], [50, 88], [340, 126], [70, 162], [292, 196]];
      s += '<polyline points="' + poly(path) + '" fill="none" stroke="#5A4A3A" stroke-width="10"/><polyline points="' + poly(path) + '" fill="none" stroke="#9A8A6A" stroke-width="2"/><polyline points="' + poly(path) + '" fill="none" stroke="#2A2018" stroke-width="2" stroke-dasharray="3 7"/>';
      s += '<g transform="translate(334,190)"><rect x="-34" y="-30" width="68" height="56" rx="8" fill="#7A6A4A" stroke="#E8B830" stroke-width="4"/><circle cx="0" cy="-2" r="14" fill="none" stroke="#E8B830" stroke-width="3"/>';
      for (var sp = 0; sp < 8; sp++) { var a = sp / 8 * Math.PI * 2; s += '<line x1="0" y1="-2" x2="' + (Math.cos(a) * 12).toFixed(1) + '" y2="' + (-2 + Math.sin(a) * 12).toFixed(1) + '" stroke="#E8B830" stroke-width="2"/>'; }
      s += '<text x="0" y="-36" text-anchor="middle" font-size="10" font-weight="900" fill="#E8B830">YOUR VAULT</text></g>';
      var c = along(path, p), rattle = Math.sin(T * 30) * 1.2;
      s += '<g transform="translate(' + c[0].toFixed(0) + ',' + (c[1] - 12 + rattle).toFixed(1) + ')"><rect x="-20" y="-12" width="40" height="18" rx="3" fill="#8A5A2A" stroke="#4A2A10" stroke-width="2"/><circle cx="-11" cy="8" r="5" fill="#333"/><circle cx="11" cy="8" r="5" fill="#333"/><circle cx="-6" cy="-18" r="7" fill="#E8C8A8"/><circle cx="8" cy="-17" r="6" fill="#C8B080"/><path d="M4 -22 l-4 -6 M12 -22 l4 -6" stroke="#C8B080" stroke-width="2"/></g>';
      if (p >= 1) s += '<text x="190" y="116" text-anchor="middle" font-size="24" font-weight="900" fill="#FFE34A">VAULT REACHED!</text>';
      return s;
    },
    burrow: function (p) {
      var s = '<rect width="400" height="220" fill="#C89A64"/>';
      for (var i = 0; i < 10; i++) s += '<rect x="' + (i * 40) + '" y="0" width="38" height="150" fill="' + (i % 2 ? '#C49460' : '#BE8E5A') + '"/>';
      s += '<rect y="150" width="400" height="70" fill="#7A4E2A"/>';
      for (var f = 0; f < 8; f++) s += '<rect x="' + (f * 50) + '" y="150" width="48" height="70" fill="' + (f % 2 ? '#7E522E' : '#74482A') + '"/>';
      s += '<rect x="290" y="20" width="80" height="60" fill="#9ACC8A" stroke="#6A3A1A" stroke-width="5"/><line x1="330" y1="20" x2="330" y2="80" stroke="#6A3A1A" stroke-width="3"/><g transform="translate(350,68)"><ellipse rx="6" ry="8" fill="#8A6A4A"/><circle cx="-2" cy="-3" r="1.5" fill="#000"/><circle cx="2" cy="-3" r="1.5" fill="#000"/></g>';
      s += '<rect x="200" y="120" width="160" height="30" fill="#9A6A3A"/><rect x="200" y="114" width="160" height="8" fill="#B07A44"/>';
      s += '<g transform="translate(78,78)"><circle r="58" fill="#F2E2C0" stroke="#7A5A2A" stroke-width="7"/><circle r="50" fill="none" stroke="#C8A87A" stroke-width="1"/>';
      var labels = [['HOME', 0], ['WORK', 90], ['SCHOOL', 180], ['TRAVELLING', 270]];
      labels.forEach(function (L) { var a = (L[1] - 90) * Math.PI / 180; s += '<text x="' + (Math.cos(a) * 36).toFixed(0) + '" y="' + (Math.sin(a) * 36 + 3).toFixed(0) + '" text-anchor="middle" font-size="' + (L[0].length > 6 ? 7 : 9) + '" font-weight="900" fill="#5A3A1A">' + L[0] + '</text>'; });
      var ang = (lerp(270, 360, p) - 90) * Math.PI / 180;
      s += '<line x1="0" y1="0" x2="' + (Math.cos(ang) * 44).toFixed(0) + '" y2="' + (Math.sin(ang) * 44).toFixed(0) + '" stroke="#AE0001" stroke-width="5" stroke-linecap="round"/><circle cx="' + (Math.cos(ang) * 44).toFixed(0) + '" cy="' + (Math.sin(ang) * 44).toFixed(0) + '" r="6" fill="#AE0001"/><circle r="5" fill="#7A5A2A"/></g><text x="78" y="150" text-anchor="middle" font-size="11" fill="#3A2416" font-weight="900">Mum</text>';
      var awake = Math.min(6, Math.floor(p * 7));
      var objs = [
        function (t) { return '<g transform="translate(232,' + (106 + Math.sin(t * 6) * 5).toFixed(0) + ') rotate(' + (Math.sin(t * 6) * 20).toFixed(0) + ')"><rect x="-12" y="-6" width="24" height="12" rx="4" fill="#F6E06A"/><circle cx="-16" cy="-8" r="3" fill="#fff" opacity=".7"/></g><g transform="translate(260,110)"><ellipse rx="14" ry="4" fill="#E8F0F8"/></g>'; },
        function (t) { return '<g transform="translate(150,170)"><line x1="-12" y1="-14" x2="' + (6 + Math.sin(t * 10) * 4).toFixed(0) + '" y2="8" stroke="#C0C0C0" stroke-width="3"/><line x1="12" y1="-14" x2="' + (-6 - Math.sin(t * 10) * 4).toFixed(0) + '" y2="8" stroke="#C0C0C0" stroke-width="3"/><path d="M-14 10 q14 ' + (8 + Math.sin(t * 4) * 3).toFixed(0) + ' 28 0" stroke="#AE0001" stroke-width="7" fill="none"/></g>'; },
        function (t) { var x = 200 + Math.sin(t * 1.6) * 90; return '<g transform="translate(' + x.toFixed(0) + ',196) rotate(' + (Math.sin(t * 4) * 18).toFixed(0) + ')"><line x1="0" y1="-50" x2="0" y2="6" stroke="#8A5A2A" stroke-width="4"/><path d="M-12 6 h24 l-4 16 h-16z" fill="#D8A84A"/></g>'; },
        function (t) { return '<g transform="translate(330,100)"><ellipse rx="16" ry="13" fill="#6A6A7A"/><path d="M14 -4 l10 -6" stroke="#6A6A7A" stroke-width="4"/><circle cx="28" cy="' + (-16 - (t * 20 % 20)).toFixed(0) + '" r="5" fill="#fff" opacity=".7"/></g>'; },
        function (t) { return '<g transform="translate(290,' + (130 + Math.sin(t * 5) * 4).toFixed(0) + ')"><rect x="-9" y="-12" width="18" height="16" rx="2" fill="#F6F0E0"/><path d="M9 -8 q8 0 6 8" stroke="#F6F0E0" stroke-width="3" fill="none"/></g>'; },
        function (t) { return '<g transform="translate(180,40)"><text font-size="16">' + (Math.floor(t * 2) % 2 ? '✨' : '⭐') + '</text></g><g transform="translate(250,50)"><text font-size="12">' + (Math.floor(t * 2) % 2 ? '⭐' : '✨') + '</text></g>'; }
      ];
      for (var o = 0; o < objs.length; o++) if (o < awake) s += objs[o](T);
      if (p >= 1) s += '<text x="250" y="30" text-anchor="middle" font-size="22" font-weight="900" fill="#AE0001">Mum\'s home!</text>';
      return s;
    },
    lake: function (p) {
      var s = '<defs><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E7A9A"/><stop offset="1" stop-color="#071E2A"/></linearGradient></defs><rect width="400" height="220" fill="url(#wt)"/>';
      for (var r = 0; r < 5; r++) s += '<path d="M' + (40 + r * 80) + ' 0 l' + (30 + r * 6) + ' 220 l-20 0z" fill="#BFEFFF" opacity="' + (0.05 + 0.03 * Math.sin(T + r)).toFixed(3) + '"/>';
      s += '<path d="M0 6 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#BFEFFF" stroke-width="2" fill="none" opacity=".6"/>';
      s += '<rect y="196" width="400" height="24" fill="#2A3A2A"/>';
      for (var w = 0; w < 9; w++) { var sw = Math.sin(T * 1.5 + w) * 10; s += '<path d="M' + (20 + w * 45) + ' 200 q' + sw.toFixed(0) + ' -40 0 -80 q' + (-sw).toFixed(0) + ' -30 0 -50" stroke="' + (w % 2 ? '#1E6A3A' : '#2E8A4A') + '" stroke-width="5" fill="none"/>'; }
      s += '<g transform="translate(330,150)"><rect x="-6" y="-60" width="12" height="104" fill="#5A6A6A"/><circle cx="0" cy="-66" r="10" fill="#5A6A6A"/><path d="M-6 -20 h12" stroke="#C8B890" stroke-width="3"/></g>';
      var n = Math.ceil((1 - p) * 14);
      for (var i = 0; i < n; i++) { var y = 196 - ((T * 34 + i * 31) % 180); s += '<circle cx="' + (150 + Math.sin(i * 7 + T) * 26).toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (3 + i % 3 * 2) + '" fill="none" stroke="#DFF8FF" stroke-width="2"/>'; }
      var swim = Math.sin(T * 3) * 4;
      s += '<g transform="translate(150,' + (140 + swim).toFixed(1) + ')"><circle r="13" fill="#E8C8A8"/><path d="M-10 -6 q10 -10 20 0" fill="#3A2A1A"/><rect x="-9" y="11" width="18" height="28" rx="6" fill="#7A1C1C"/><path d="M-9 36 l-10 ' + (8 + swim).toFixed(0) + ' M9 36 l10 ' + (8 - swim).toFixed(0) + '" stroke="#3F8A6A" stroke-width="6"/><path d="M-12 2 l-6 -2 M12 2 l6 -2" stroke="#3F8A6A" stroke-width="3"/></g>';
      for (var gl = 0; gl < 2; gl++) { var gx = lerp(400 + gl * 30, 210 + gl * 20, p), gy = 170 - gl * 40 + Math.sin(T * 4 + gl) * 6; s += '<g transform="translate(' + gx.toFixed(0) + ',' + gy.toFixed(0) + ')"><ellipse rx="16" ry="11" fill="#2E6A4A"/><circle cx="-6" cy="-3" r="3" fill="#FFE34A"/><circle cx="6" cy="-3" r="3" fill="#FFE34A"/><path d="M-14 6 q-10 8 -14 0 M14 6 q10 8 14 0 M-8 10 l-4 10 M8 10 l4 10" stroke="#2E6A4A" stroke-width="3" fill="none"/></g>'; }
      s += '<g transform="translate(40,30)"><rect x="-6" y="-14" width="12" height="28" rx="3" fill="none" stroke="#DFF8FF" stroke-width="2"/><rect x="-4" y="' + (-12 + 24 * p).toFixed(0) + '" width="8" height="' + (24 * (1 - p)).toFixed(0) + '" fill="#DFF8FF"/><text x="12" y="4" font-size="9" fill="#DFF8FF">AIR</text></g>';
      if (p >= 1) s += '<text x="200" y="74" text-anchor="middle" font-size="26" font-weight="900" fill="#FFE34A">Out of air!</text>';
      return s;
    },
    borgin: function (p) {
      var shake = p > 0.9 ? Math.sin(T * 30) * 3 : 0;
      var s = '<g transform="translate(' + shake.toFixed(1) + ',0)"><rect width="400" height="220" fill="#D8C8A0"/>';
      for (var i = 0; i < 40; i++) s += '<circle cx="' + ((i * 97) % 400) + '" cy="' + ((i * 53) % 220) + '" r="' + (6 + i % 5 * 4) + '" fill="#B8A478" opacity=".25"/>';
      s += '<rect x="4" y="4" width="392" height="212" fill="none" stroke="#6A5434" stroke-width="3" stroke-dasharray="10 4"/>';
      var blocks = [[60, 20, 60, 34], [150, 16, 70, 40], [240, 26, 50, 30], [20, 90, 50, 46], [130, 110, 60, 36], [220, 150, 50, 40], [300, 140, 70, 36], [100, 170, 70, 34], [280, 70, 40, 30]];
      blocks.forEach(function (bk) { s += '<rect x="' + bk[0] + '" y="' + bk[1] + '" width="' + bk[2] + '" height="' + bk[3] + '" fill="#8A7650" opacity=".55" stroke="#5A4A2A" stroke-width="1.5"/>'; });
      var path = [[16, 206], [70, 170], [36, 140], [108, 98], [90, 66], [176, 74], [210, 134], [286, 124], [262, 64], [334, 44], [356, 96]];
      s += '<polyline points="' + poly(path) + '" fill="none" stroke="#6A5434" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity=".35"/><polyline points="' + poly(path) + '" fill="none" stroke="#3A2A14" stroke-width="2" stroke-dasharray="4 5"/>';
      s += '<text x="22" y="216" font-size="10" fill="#3A2A14" font-style="italic" font-weight="800">from Diagon Alley</text><text x="120" y="210" font-size="13" fill="#3A2A14" font-style="italic" font-weight="900" transform="rotate(-8 120 210)">Knockturn Alley</text>';
      for (var fz = 0; fz < 4; fz++) s += '<ellipse cx="' + ((60 + fz * 90 + T * 6) % 420 - 10).toFixed(0) + '" cy="' + (50 + fz * 40) + '" rx="40" ry="10" fill="#FFFFFF" opacity=".25"/>';
      s += '<g transform="translate(356,96)"><rect x="-26" y="-22" width="52" height="40" fill="#3A2A18" stroke="#1A1008" stroke-width="2"/><path d="M-30 -22 l30 -16 l30 16z" fill="#2A1A0A"/><rect x="-8" y="0" width="16" height="18" fill="#140A04"/><text x="0" y="-42" text-anchor="middle" font-size="10" font-weight="900" fill="#3A2A14">Borgin &amp; Burkes</text><text x="0" y="-6" text-anchor="middle" font-size="11">🗝️</text></g>';
      var d = along(path, p), red = p > 0.85, steps = Math.floor(p * 30);
      for (var f = 0; f < steps; f += 2) { var fp = along(path, f / 30); s += '<ellipse cx="' + fp[0].toFixed(0) + '" cy="' + fp[1].toFixed(0) + '" rx="2" ry="3" fill="#3A2A14" opacity=".5"/>'; }
      s += '<g transform="translate(' + d[0].toFixed(0) + ',' + d[1].toFixed(0) + ')"><circle r="' + (red ? 11 + Math.sin(T * 10) * 2 : 9).toFixed(1) + '" fill="' + (red ? '#E01A1A' : '#7A0A0A') + '" stroke="#000" stroke-width="2"/><path d="M-5 -2 l10 0 l-5 -9z" fill="#111"/></g>';
      if (p >= 1) s += '<text x="200" y="30" text-anchor="middle" font-size="24" font-weight="900" fill="#AE0001">He\'s here!</text>';
      return s + '</g>';
    }
  };

  /* The Dragon Egg has its own painted scene (egg.js). Until it arrives, or if it can't, the simple drawing shows. */
  (function () { var sc = document.createElement('script'); var v = document.currentScript ? (document.currentScript.src.match(/\?.*$/) || [''])[0] : ''; sc.src = 'egg.js' + v; document.head.appendChild(sc); var sc2 = document.createElement('script'); sc2.src = 'scenes.js' + v; document.head.appendChild(sc2); })();
  function paint(g, p) {
    var box = $('.scene'); if (!box) return;
    if (g.id === 'egg' && window.EggScene) {
      if (!box._egg) { var d = document.createElement('div'); d.className = 'scene'; d.setAttribute('role', 'img'); d.setAttribute('aria-label', g.name); box.parentNode.replaceChild(d, box); d._egg = window.EggScene.mount(d); box = d; }
      box._egg.set(p);
    } else if (window.JobScenes && window.JobScenes[g.id]) {
      var sc = window.JobScenes[g.id];
      if (!box._live) { box.innerHTML = window.JobScenes._.BASE + sc.back() + '<g></g>'; box._live = box.lastChild; }
      box._live.innerHTML = sc.live(p, T);
    } else box.innerHTML = (SCENES[g.id] || SCENES.egg)(p);
  }

  /* ---------- overlay ---------- */
  var css = '#jg .mus{margin-left:10px;font:800 14px Nunito,sans-serif;padding:6px 12px;border-radius:10px;border:2px solid #6A5AA8;background:transparent;color:#F3E6CF;cursor:pointer}'
    + '#jg{position:fixed;inset:0;z-index:9500;background:rgba(8,6,20,.96);display:none;align-items:center;justify-content:center;font-family:Nunito,sans-serif;color:#F3E6CF}#jg.on{display:flex}'
    + '#jg .jgw{width:min(960px,96vw);max-height:96vh;overflow:auto;padding:16px 20px;border-radius:18px;background:#16112C;border:2px solid #6A5AA8}'
    + '#jg h2{margin:0 0 4px;font-family:Georgia,serif;color:#F6C766;font-size:26px}#jg .story{margin:0 0 10px;font-size:16px;font-weight:700;color:#E8DCF8}'
    + '#jg .scene{width:100%;border-radius:12px;overflow:hidden;display:block;background:#000}#jg .bar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 0}'
    + '#jg .clock{font-size:40px;font-weight:900;color:#F6C766;min-width:120px}#jg .rule{flex:1;font-size:17px;font-weight:800;color:#9FE8C0}'
    + '#jg .steps{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}#jg .steps{flex-direction:column}#jg .st{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:10px 12px;border-radius:12px;border:2px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);font:inherit;font-weight:800;font-size:17px;color:#CFC3E0;cursor:pointer}#jg .st .bx{flex:none;width:28px;height:28px;border-radius:8px;border:3px solid currentColor;display:grid;place-items:center;font-size:20px}#jg .st.now{background:#F6C766;border-color:#F6C766;color:#2A170C;font-size:20px}#jg .st.past{color:#7CE0A0;border-color:rgba(124,224,160,.4);text-decoration:line-through}'
    + '#jg .btns{display:flex;gap:10px;flex-wrap:wrap}#jg button{font-family:inherit;font-weight:900;font-size:18px;border-radius:14px;padding:12px 18px;border:2px solid #6A5AA8;background:#241C48;color:#F3E6CF;cursor:pointer}'
    + '#jg .fcard{display:none}#jg .jgw.full{width:100vw;height:100vh;max-height:none;padding:0;border:0;border-radius:0;position:relative;overflow:hidden;background:#000}#jg .jgw.full>*:not(.scene):not(.fcard){display:none}#jg .jgw.full .scene{position:absolute;inset:0;width:100%;height:100%;border-radius:0}'
    + '#jg .jgw.full .fcard{display:flex;flex-direction:column;gap:8px;position:absolute;right:16px;bottom:16px;width:min(340px,calc(100vw - 32px));box-sizing:border-box;padding:12px 14px;border-radius:16px;background:rgba(22,17,44,.92);border:2px solid #F6C766;box-shadow:0 8px 30px rgba(0,0,0,.6)}#jg .jgw.full.fleft .fcard{right:auto;left:16px}'
    + '#jg .fhd{display:flex;align-items:center;gap:8px}#jg .fjob{flex:1;font-size:13px;font-weight:900;letter-spacing:.08em;color:#F6C766;text-transform:uppercase}#jg .fcard .fmv{padding:2px 10px;font-size:16px;border-radius:10px}#jg .fclock{font-size:44px;font-weight:900;color:#F6C766;line-height:1}'
    + '#jg .fcard .fstep{display:flex;align-items:center;gap:10px;text-align:left;background:#F6C766;border-color:#F6C766;color:#2A170C;font-size:20px;padding:12px}#jg .fstep .bx{flex:none;width:28px;height:28px;border-radius:8px;border:3px solid currentColor}#jg .fcard .fstep.all{background:#2E9E5B;border-color:#7CE0A0;color:#fff;cursor:default}'
    + '#jg .fmeta{font-size:13px;font-weight:800;color:#CFC3E0}#jg .fmsg{font-size:15px;font-weight:900;color:#F6C766}#jg .fmsg:empty{display:none}#jg .frow{display:flex;gap:8px}#jg .frow button{flex:1;font-size:15px;padding:10px 8px}#jg .frow .go.glow{box-shadow:0 0 0 4px #F6C766;animation:jgglow 1s ease-in-out infinite alternate}@keyframes jgglow{to{box-shadow:0 0 0 8px rgba(246,199,102,.35)}}'
    + '#jg .go{background:#2E9E5B;border-color:#7CE0A0;flex:1}#jg .tt{background:#3A2A6A}#jg .tt[disabled]{opacity:.4;cursor:default}'
    + '#jg .pick{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px;margin:10px 0}#jg .pk{text-align:left;padding:12px;font-size:16px;line-height:1.25}#jg .pk small{display:block;font-size:12px;font-weight:700;color:#A99CC6;margin-top:4px}#jg .pk.lock{opacity:.5}'
    + '#jg .msg{font-size:22px;font-weight:900;color:#F6C766;margin:8px 0}#jg .jobtop{display:flex;flex-direction:column;align-items:center;margin:-4px 0 10px;padding:8px 12px;border-radius:14px;background:#F6C766;color:#2A170C;text-align:center}#jg .jobtop span{font-size:12px;font-weight:900;letter-spacing:.15em}#jg .jobtop b{font-size:24px;line-height:1.15}#jg .ruleban{margin:0 0 8px;padding:8px 12px;border-radius:12px;background:#7A1C1C;border:2px solid #F6C766;color:#FFF;font-size:19px;font-weight:900;text-align:center}#jg .bigrule{margin:12px 0;padding:14px 16px;border-radius:16px;background:linear-gradient(180deg,#7A1C1C,#4A0E0E);border:3px solid #F6C766;text-align:center}#jg .brh{font-size:15px;font-weight:900;letter-spacing:.2em;color:#F6C766}#jg .brt{font-size:26px;font-weight:900;color:#FFF;margin:4px 0 8px;line-height:1.2}#jg .brw{font-size:17px;font-weight:700;color:#FBE8C8;line-height:1.45}#jg .gname{flex:1;text-align:right;font-weight:900;color:#E8DCF8;font-size:17px}#jg .rl{margin:0 0 10px 22px;padding:0;font-size:18px;font-weight:800;line-height:1.5}#jg .bonusbox{margin:6px 0 10px;padding:10px 14px;border-radius:12px;background:rgba(246,199,102,.12);border:2px solid rgba(246,199,102,.5);font-size:16px;font-weight:700}';
  var el, st = null, tick = null, lock = null;
  /* Big screen: only the picture fills the screen, a small card shows the step they're on, and the screen stays awake. */
  function awake(on) {
    if (!on) { if (lock) { try { lock.release(); } catch (e) {} lock = null; } return; }
    if (lock || !navigator.wakeLock || document.visibilityState !== 'visible') return;
    navigator.wakeLock.request('screen').then(function (l) { lock = l; l.addEventListener('release', function () { if (lock === l) lock = null; }); }).catch(function () {});
  }
  function isBig() { return !!(el && el.querySelector('.jgw.full')); }
  function setBig(on) {
    var w = el && el.querySelector('.jgw'); if (!w) { awake(false); return; }
    w.classList.toggle('full', on);
    var sc = w.querySelector('.scene');
    if (sc && sc.shadowRoot) { var sv = sc.shadowRoot.querySelector('svg'); if (sv) { sv.style.width = on ? '100%' : ''; sv.style.height = on ? '100%' : ''; } }
    else if (sc && sc.setAttribute) sc.setAttribute('preserveAspectRatio', on && innerWidth / innerHeight < 1.5 ? 'xMidYMid meet' : 'xMidYMid slice');
    try {
      if (on && !document.fullscreenElement && el.requestFullscreen) { var r = el.requestFullscreen(); if (r && r.catch) r.catch(function () {}); }
      else if (!on && document.fullscreenElement) { var x = document.exitFullscreen(); if (x && x.catch) x.catch(function () {}); }
    } catch (e) {}
    awake(on); syncCard();
  }
  document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement && isBig()) setBig(false); });
  document.addEventListener('visibilitychange', function () { if (isBig()) awake(true); });
  function syncCard() {
    var c = el && el.querySelector('.fcard'); if (!c || !st) return;
    var n = st.steps.length, f = c.querySelector('.fstep'), m = c.querySelector('.fmeta'), d = c.querySelector('.frow .go');
    if (!n) { f.hidden = true; m.textContent = ''; d.classList.add('glow'); return; }
    f.hidden = false;
    if (st.cur >= 0) { f.className = 'fstep'; f.innerHTML = '<span class="bx"></span><span>' + esc(st.steps[st.cur]) + '</span>'; m.textContent = 'Step ' + (st.ticked.filter(Boolean).length + 1) + ' of ' + n + ' · tap it when it\'s done'; d.classList.remove('glow'); }
    else { f.className = 'fstep all'; f.textContent = '🎉 Every step is done!'; m.textContent = 'Tap "Whole job done!" when it all looks right.'; d.classList.add('glow'); }
  }
  function toggleStep(i) {
    st.ticked[i] = !st.ticked[i]; drawSteps();
    if (st.ticked[i]) { if (st.cur >= 0) say('Nice! Next: ' + st.steps[st.cur]); else { $('.msg').textContent = 'Every step is checked! Tap "Whole job done!" when it all looks right.'; say('Every step is done! Tap whole job done when it all looks right.'); } }
    else { $('.msg').textContent = ''; say('Okay, back to: ' + st.steps[i]); }
  }
  function $(q) { return el.querySelector(q); }
  /* Background music: original loops made in the browser, one mood per game. No files, no ads.
     [beats per minute, home note, scale, voice, phrase A, phrase B]  numbers are scale steps, . is a rest */
  var MAJ = [0, 2, 4, 5, 7, 9, 11], MIN = [0, 2, 3, 5, 7, 8, 10], DOR = [0, 2, 3, 5, 7, 9, 10];
  var TUNES = {
    egg:       [96,  62, DOR, 'triangle', '0 . 2 4 . 3 2 . 1 . 3 5 4 . . .', '4 . 5 7 . 6 4 . 3 2 . 1 0 . . .'],
    cloak:     [78,  57, MIN, 'sine',     '0 . . 2 . 1 . . 4 . . 3 . 2 . .', '5 . . 4 . 2 . . 3 . 1 . 0 . . .'],
    howler:    [132, 60, MIN, 'square',   '4 4 . 2 5 . 4 . 3 3 . 1 4 . 2 .', '7 . 6 . 4 4 . 5 3 . 2 . 1 2 0 .'],
    mandrake:  [104, 65, MAJ, 'triangle', '2 1 0 . 4 . 2 . 5 4 2 . 3 . 1 .', '0 2 4 . 5 . 7 . 6 4 3 . 1 . 0 .'],
    fluffy:    [66,  60, MAJ, 'sine',     '4 . 2 . 3 . 1 . 2 . 0 . 1 . . .', '5 . 4 . 2 . 3 . 1 . 2 . 0 . . .'],
    knightbus: [144, 58, MAJ, 'square',   '0 4 2 4 5 4 2 . 1 5 3 5 4 . 2 .', '7 6 4 2 5 4 3 1 2 4 6 4 7 . . .'],
    gringotts: [120, 55, MIN, 'triangle', '0 1 2 3 4 . 2 . 3 4 5 6 7 . 4 .', '7 5 3 5 6 4 2 4 5 3 1 2 0 . . .'],
    burrow:    [100, 67, MAJ, 'triangle', '0 . 2 . 4 5 4 . 2 . 1 2 0 . . .', '3 . 5 . 7 6 4 . 5 4 2 1 0 . . .'],
    lake:      [84,  63, DOR, 'sine',     '0 2 4 . 6 . 4 . 1 3 5 . 4 . . .', '7 . 4 . 5 3 2 . 3 1 0 . 0 . . .'],
    borgin:    [88,  54, MIN, 'triangle', '0 . 0 3 . 2 . . 1 . 1 4 . 3 . .', '6 . 5 . 3 . 4 2 . 1 . . 0 . . .']
  };
  var ac = null, out = null, beat = null, musicId = 'egg';
  function muted() { try { return localStorage.getItem('wizGameMusic') !== 'on'; } catch (e) { return true; } }
  function musicLabel() { return muted() ? '🔇 Music off' : '🎵 Music on'; }
  function note(midi, at, len, wave, vol) {
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = wave; o.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    o.connect(g); g.connect(out); o.start(at); o.stop(at + len + 0.05);
  }
  function musicStop() { clearInterval(beat); beat = null; if (out) { try { out.disconnect(); } catch (e) {} out = null; } }
  function musicStart(id) {
    musicStop(); musicId = id;
    if (muted()) return;
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try {
      ac = ac || new AC(); ac.resume(); out = ac.createGain(); out.gain.value = 0.5; out.connect(ac.destination);
      var t = TUNES[id] || TUNES.egg, sc = t[2], wave = t[3], step = 30 / t[0], a = t[4].split(' '), b = t[5].split(' ');
      var song = a.concat(a, b, a), i = 0, next = ac.currentTime + 0.1, loud = wave === 'square' ? 0.05 : 0.16;
      var pitch = function (d) { return t[1] + 12 * Math.floor(d / 7) + sc[d % 7]; };
      beat = setInterval(function () {
        if (next < ac.currentTime) next = ac.currentTime + 0.05;
        while (next < ac.currentTime + 0.4) {
          var n = song[i % song.length], round = Math.floor(i / song.length);
          if (n !== '.') note(pitch(+n) + (round % 3 === 2 ? 12 : 0), next, step * 1.8, wave, loud);
          if (i % 4 === 0) { var low = [0, 3, 4, 0][Math.floor(i / 8) % 4]; note(pitch(low + (i % 8 ? 4 : 0)) - 12, next, step * 3.5, 'sine', 0.14); }
          i++; next += step;
        }
      }, 100);
    } catch (e) {}
  }
  function ensure() { if (el) return; var stl = document.createElement('style'); stl.textContent = css; document.head.appendChild(stl); el = document.createElement('div'); el.id = 'jg'; el.setAttribute('role', 'dialog'); document.body.appendChild(el); }
  function say(t) { try { window.speak && window.speak(t); } catch (e) {} }
  function fmt(sec) { sec = Math.max(0, Math.ceil(sec)); return Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2); }
  function gameById(id) { return GAMES.filter(function (g) { return g.id === id; })[0] || GAMES[0]; }
  function eggSound(on) { var b = el && el.querySelector('.scene'); if (b && b._egg && b._egg.sound) b._egg.sound(on); }
  function close() { setBig(false); eggSound(false); musicStop(); clearInterval(tick); tick = null; st = null; if (el) { el.classList.remove('on'); el.innerHTML = ''; } }

  /* Only a parent opens games: the ON switches in the parent portal. With nothing picked it is just Dragon Egg, unless "all games" is set. Listed in book order. */
  function openGames(info) {
    var all = (info.open || []).length >= GAMES.length;
    var on = (info.picks && info.picks.length) ? info.picks : ['egg'];
    return GAMES.map(function (g) { return g.id; }).filter(function (id) { return (all && !(info.picks || []).length) || on.indexOf(id) >= 0; });
  }
  function picker(item, opts) {
    ensure(); var info = opts.info || {}, need = info.need == null ? 3 : info.need, best = info.best || {}, open = openGames(info);
    var h = '<div class="jgw"><h2>⏳ ' + esc(item.label) + '</h2><p class="story">Pick your challenge. You have ' + opts.mins + ' minutes. Finish in time for <b>+5 Beat the Clock!</b></p><div class="pick">';
    GAMES.forEach(function (g, i) {
      var ok = open.indexOf(g.id) >= 0;
      h += '<button class="pk' + (ok ? '' : ' lock') + '" data-pick="' + g.id + '"' + (ok ? '' : ' aria-disabled="true"') + '>' + g.em + ' ' + g.name
        + (ok ? (need > 0 && best[g.id] ? '<small>Best: ' + best[g.id] + ' in a row</small>' : '') : '<small>🔒 Locked</small>') + '</button>';
    });
    h += '</div><div class="btns"><button class="go" data-pick="__rand">🎲 Surprise me</button><button data-x="1" data-castle="1">🏰 Back to the castle</button></div></div>';
    el.innerHTML = h; el.classList.add('on');
    el.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.x) return close();
      var id = b.dataset.pick; if (!id) return;
      if (id === '__rand') id = open[Math.floor(Math.random() * open.length)];
      if (open.indexOf(id) < 0) { say('That one is locked. Dad or Mom can switch it on.'); return; }
      if (PAGES[id]) mapGame(item, opts, id); else rules(item, opts, gameById(id));
    };
  }
  /* Some games are their own page (games/), shown full screen over the castle. They send back what happened. */
  var PAGES = { borgin: { page: 'borgin-and-burkes', title: 'Borgin and Burkes' }, letters: { page: 'letter-race', title: 'Race to the Letters' } };
  var VER = document.currentScript ? (document.currentScript.src.split('v=')[1] || '') : '', heard = null;
  function mapGame(item, opts, id) {
    var pg = PAGES[id || 'borgin'];
    var q = 'embed=1&v=' + VER + '&job=' + encodeURIComponent(item.label) + '&mins=' + opts.mins + (item.steps ? '&steps=' + encodeURIComponent(item.steps) : '') + (opts.test ? '&test=1' : '') + (function () { try { return localStorage.getItem('wizTalk_' + opts.boy) === 'off' ? '&talk=0' : ''; } catch (e) { return ''; } })();
    var sent = false;
    el.onclick = null;
    el.innerHTML = '<iframe title="' + pg.title + '" allow="fullscreen; autoplay" allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0" src="games/' + pg.page + '.html?' + q + '"></iframe>';
    var frame = el.firstChild;
    frame.onload = function () { try { frame.contentWindow.focus(); } catch (e) {} };
    unhear();
    heard = function (e) {
      var m = e.data;
      if (e.origin !== location.origin || e.source !== frame.contentWindow || !m || !m.jg) return;
      if (m.type === 'done') { if (!sent) { sent = true; try { opts.onDone(m.result, id || 'borgin', opts.mins, !!m.turned, m.bonus || ''); } catch (x) {} } return; }
      unhear();
      if (m.type === 'back') return picker(item, opts);
      close();
      if (m.type === 'castle') { var b = document.createElement('button'); b.setAttribute('data-castle', '1'); document.body.appendChild(b); b.click(); b.remove(); }
    };
    window.addEventListener('message', heard);
  }
  function unhear() { if (heard) window.removeEventListener('message', heard); heard = null; }

  function rules(item, opts, g) {
    el.innerHTML = '<div class="jgw">' + jobTop(item) + '<h2>' + g.em + ' ' + g.name + '</h2><p class="story" style="font-size:18px">' + esc(g.intro) + '</p>'
      + '<svg class="scene" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(g.name) + '"></svg>'
      + '<div class="bigrule"><div class="brh">⚡ THE RULE ⚡</div><div class="brt">' + esc(g.rule) + '</div><div class="brw">' + esc(g.why) + '</div></div>'
      + '<h3 style="margin:12px 0 6px;color:#F6C766;font-size:20px">📜 How to play</h3><ol class="rl">' + g.rules.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol>'
      + '<div class="bonusbox">🎁 <b>' + esc(g.bonus.name) + ' bonus:</b> ' + esc(g.bonus.q.replace(/^Did you /, 'If you ').replace(/\?$/, '')) + ', you can claim <b>+' + g.bonus.pts + ' more</b> at the end. Mom or Dad will check.</div>'
      + '<p class="story">' + opts.mins + ' minutes · one ⏳ Time-Turner (+5 min) if you need it · tap each step when you finish it.</p>'
      + '<div class="btns"><button class="go" data-go="1">▶ Start the timer!</button>' + (opts.test ? '<button data-go="fast">👀 90-second preview</button>' : '') + '<button data-back="1">↩ Pick a different game</button><button data-x="1" data-castle="1">🏰 Back to the castle</button></div></div>';
    paint(g, 0);
    say('Your job: ' + item.label + '. ' + g.name + '. ' + g.intro + ' Here is the rule. ' + g.rule + ' ' + g.why);
    el.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.x) return close();
      if (b.dataset.go) { try { speechSynthesis.cancel(); } catch (x) {} play(item, opts, g, b.dataset.go === 'fast'); } else if (b.dataset.back) picker(item, opts); };
  }

  function play(item, opts, g, preview) {
    var steps = stepsFor(item), dur = preview ? 90 : opts.mins * 60;
    st = { item: item, opts: opts, g: g, steps: steps, t0: Date.now(), dur: dur, turned: false, cur: 0, ticked: [], over: false, warned: false };
    el.innerHTML = '<div class="jgw">' + jobTop(item) + '<div class="ruleban">⚡ THE RULE: ' + esc(g.rule) + '</div>'
      + '<svg class="scene" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(g.name) + ' timer"></svg>'
      + '<div class="bar"><span class="clock" aria-live="off"></span><span class="gname">' + g.em + ' ' + esc(g.name) + '</span><button class="mus" data-music="1">' + musicLabel() + '</button><button class="mus" data-big="1" title="Fill the screen with the picture. A small card shows the step you\'re on.">⛶ Big screen</button></div>'
      + '<div class="steps">' + steps.map(function (s, i) { return '<button class="st" data-i="' + i + '"><span class="bx"></span>' + esc(s) + '</button>'; }).join('') + '</div>'
      + '<div class="msg" aria-live="polite"></div>'
      + '<div class="btns"></div>'
      + '<div class="fcard"><div class="fhd"><span class="fjob">' + g.em + ' ' + esc(item.label) + '</span><button class="fmv" data-fmove="1" title="Move this card to the other side" aria-label="Move this card">⇆</button></div><div class="fclock"></div>'
      + '<button class="fstep" data-fstep="1"></button><div class="fmeta"></div><div class="fmsg"></div>'
      + '<div class="frow"><button class="go" data-done="1">✓ Whole job done!</button><button data-big="0">⤡ Small screen</button></div></div></div>';
    playButtons(); bindPlay(); drawSteps(); musicStart(g.id); paint(g, 0); eggSound(true);
    say(steps.length ? 'Go! First: ' + steps[0] : 'Go!');
    clearInterval(tick); tick = setInterval(frame, 80); frame();
  }
  function jobTop(item) { return '<div class="jobtop"><span>YOUR JOB</span><b>' + esc(item.label) + '</b></div>'; }
  function playButtons() { el.querySelector('.btns').innerHTML = '<button class="go" data-done="1">✓ Whole job done!</button><button class="tt" data-tt="1" title="Turn time back 5 minutes (once)"' + (st.turned ? ' disabled' : '') + '>⏳ Time-Turner +5 min</button><button data-stop="1">✕ Stop</button><button data-leave="1" data-castle="1">🏰 Back to the castle</button>'; }
  function drawSteps() {
    var next = -1;
    el.querySelectorAll('.st').forEach(function (b) { var i = +b.dataset.i, done = st.ticked[i]; if (!done && next < 0) next = i; b.classList.toggle('past', !!done); b.querySelector('.bx').textContent = done ? '✓' : ''; });
    el.querySelectorAll('.st').forEach(function (b) { b.classList.toggle('now', +b.dataset.i === next); });
    st.cur = next; syncCard();
  }
  function bindPlay() {
    el.onclick = function (e) {
      var b = e.target.closest('button'); if (!b || !st) return;
      if (b.classList.contains('st')) toggleStep(+b.dataset.i);
      else if (b.dataset.fstep) { if (st.cur >= 0) toggleStep(st.cur); }
      else if (b.dataset.big) setBig(b.dataset.big === '1');
      else if (b.dataset.fmove) el.querySelector('.jgw').classList.toggle('fleft');
      else if (b.dataset.music) { try { localStorage.setItem('wizGameMusic', muted() ? 'on' : 'off'); } catch (x) {} b.textContent = musicLabel(); if (muted()) musicStop(); else musicStart(musicId); }
      else if (b.dataset.tt && !st.turned) { st.turned = true; st.dur += 300; b.disabled = true; st.over = false; $('.msg').textContent = 'You turned the Time-Turner. 5 more minutes!'; say('You turned the Time-Turner. Five more minutes!'); }
      else if (b.dataset.done) askBonus();
      else if (b.dataset.leave) close();
      else if (b.dataset.stop) { if (Date.now() - st.t0 > 60000) report('late'); close(); }
    };
  }
  function resume() {
    clearTimeout(st.sendT); st.sent = false; st.over = st.dur - (Date.now() - st.t0) / 1000 <= 0;
    $('.msg').textContent = 'Okay! The clock is still running. Keep going!'; say('Okay, keep going! The clock is still running.');
    playButtons(); bindPlay(); musicStart(st.g.id); eggSound(true); clearInterval(tick); tick = setInterval(frame, 80); frame();
  }
  function frame() {
    if (!st) return; T = (Date.now() - st.t0) / 1000;
    var left = st.dur - T, p = Math.min(1, T / st.dur);
    paint(st.g, p);
    $('.clock').textContent = left > 0 ? fmt(left) : '0:00';
    var fc = el.querySelector('.fclock'); if (fc) { fc.textContent = $('.clock').textContent; var fm = el.querySelector('.fmsg'), mt = $('.msg').textContent; if (fm.textContent !== mt) fm.textContent = mt; }
    if (!st.warned && left <= 60 && left > 0) { st.warned = true; say('One minute left!' + (st.g.id === 'borgin' ? ' Look high, look low, look under things!' : '')); }
    if (left <= 0 && !st.over) { st.over = true; $('.msg').textContent = st.g.lose; say(st.g.lose); }
  }
  function opts_mins() { return st.opts.mins; }
  function report(result, bonus) { try { st.opts.onDone(result, st.g.id, st.opts.mins, st.turned, bonus || ''); } catch (e) {} }
  function askBonus() {
    setBig(false); st.win = st.dur - (Date.now() - st.t0) / 1000 > 0; clearInterval(tick);
    var g = st.g;
    el.querySelector('.btns').innerHTML = '<button class="go" data-bon="yes">🎁 Yes! Claim +' + g.bonus.pts + '</button><button data-bon="no">Not this time</button><button data-undo="1">↩ Oops, not done yet</button>';
    $('.msg').innerHTML = '🎁 ' + esc(g.bonus.name) + ': ' + esc(g.bonus.q) + '<br><span style="font-size:15px;color:#CFC3E0">Be honest! Mom or Dad will check.</span>';
    say(g.bonus.q);
    el.onclick = function (e) { if (e.target.closest('[data-undo]')) return resume(); var b = e.target.closest('[data-bon]'); if (b) finish(b.dataset.bon === 'yes'); };
  }
  function finish(claimed) {
    eggSound(false); musicStop(); var win = st.win, result = win ? 'win' : 'late', bonus = claimed ? st.g.bonus.name : '';
    function send() { if (st && !st.sent) { st.sent = true; clearTimeout(st.sendT); report(result, bonus); } }
    st.sendT = setTimeout(send, 15000);
    paint(st.g, win ? Math.min(.98, (Date.now() - st.t0) / 1000 / st.dur) : 1);
    el.querySelector('.btns').innerHTML = '<button class="go" data-x="1">Hooray! 🎉</button><button data-undo="1">↩ Undo, I\'m not done</button><button data-x="1" data-castle="1">🏰 Back to the castle</button>';
    if (st.opts.test) { $('.msg').textContent = (win ? '🎉 ' + st.g.win : '✓ Time ran out.') + ' Practice run: nothing was saved.'; say('Practice run.'); el.onclick = function (e) { if (e.target.closest('[data-undo]')) { if (!st.sent) resume(); return; } if (e.target.closest('[data-x]')) { send(); close(); } }; return; }
    var extra = claimed ? ' 🎁 +5 ' + st.g.bonus.name + ' sent too!' : '';
    $('.msg').textContent = (win ? '🎉 ' + st.g.win + ' +5 Beat the Clock!' : '✓ Job done! Next time, try to beat the clock!') + extra + ' Mom or Dad will check it.';
    say((win ? st.g.win + ' Plus five, Beat the Clock!' : 'Job done! Next time, try to beat the clock.') + (claimed ? ' And your bonus is on its way to Mom or Dad.' : ''));
    el.onclick = function (e) { if (e.target.closest('[data-undo]')) { if (!st.sent) resume(); return; } if (e.target.closest('[data-x]')) { send(); close(); } };
  }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  window.JobGames = { open: picker, games: GAMES, stepsFor: stepsFor, close: close };
})();
