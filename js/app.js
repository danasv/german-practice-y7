/* German Practice: app logic. Needs data/sb6.js and data/sb7.js loaded first. */
{
  const CH = [
    { t: 'Chapter 1', sb: 'SB6', title: 'Wie siehst du aus?', sub: 'What do you look like?' },
    {
      t: 'Chapter 2',
      sb: 'SB7',
      title: 'Wie bist du?',
      sub: 'What are you like? How do you find your family and friends?',
    },
  ];
  const U = SB6_UNITS.map(u => Object.assign({ ch: 0 }, u)).concat(
    SB7_UNITS.map(u => Object.assign({ ch: 1 }, u)),
  );
  const STAGES = [
    ['Lesson 1', '0 → 25%', 'Meet the words'],
    ['Lesson 2', '25 → 50%', 'Practise'],
    ['Lesson 3', '50 → 75%', 'Write it'],
    ['Lesson 4', '75 → 100%', 'Master it'],
  ];

  const I = {
    flame:
      '<svg viewBox="0 0 24 24"><path d="M12 2c1.2 4 5.5 6.2 5.5 11.3a5.5 5.5 0 0 1-11 0c0-3 1.8-4.6 2.3-7.3 1.8 1.2 2.8 3 2.9 5 1.2-2.4 1.4-5.6.3-9z" fill="#ff9600"/><path d="M12 13c.6 2 2.5 2.6 2.5 4.7a2.5 2.5 0 0 1-5 0c0-1.6 1.3-2.6 2.5-4.7z" fill="#ffd23f"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.1l1.5-7L2 9.3l7-.8z" fill="#ffc800"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24"><path d="M12 21s-8.5-5.4-8.5-11.2A4.7 4.7 0 0 1 12 7a4.7 4.7 0 0 1 8.5 2.8C20.5 15.6 12 21 12 21z" fill="#ff4b4b"/></svg>',
    spk: '<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4.5v15L7 15H3z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2.4" fill="none"/></svg>',
    check:
      '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7" stroke="#fff" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    redo: '<svg viewBox="0 0 24 24"><path d="M19 12a7 7 0 1 1-2.1-5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 3v5h-5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cloud:
      '<svg viewBox="0 0 24 24"><path d="M7 18h10a4 4 0 0 0 .6-8 6 6 0 0 0-11.4 1.6A3.3 3.3 0 0 0 7 18z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9.5 13.5l2 2 3.5-4" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
  };
  const HERO = [
    `<svg class="hero-pic" viewBox="0 0 360 200" role="img" aria-label="Two cartoon faces: one with short brown hair and glasses, one with curly red hair and freckles">
<ellipse cx="100" cy="110" rx="40" ry="44" fill="#f4c7a1"/>
<path d="M58 104c-4-32 18-48 42-48s48 14 42 48c-6-16-20-25-42-25s-36 9-42 25z" fill="#7a4a24"/>
<circle cx="84" cy="112" r="11" fill="#fff" fill-opacity=".35" stroke="#1f2937" stroke-width="3"/><circle cx="116" cy="112" r="11" fill="#fff" fill-opacity=".35" stroke="#1f2937" stroke-width="3"/><path d="M95 112h10" stroke="#1f2937" stroke-width="3"/>
<circle cx="84" cy="113" r="3.6" fill="#2f86d6"/><circle cx="116" cy="113" r="3.6" fill="#2f86d6"/>
<path d="M89 134q11 9 22 0" stroke="#1f2937" stroke-width="3" fill="none" stroke-linecap="round"/>
<g fill="#d9532b">${[
      [222, 98],
      [226, 74],
      [246, 60],
      [272, 60],
      [294, 74],
      [298, 98],
      [301, 124],
      [219, 124],
      [219, 148],
      [301, 148],
    ]
      .map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="16"/>`)
      .join('')}</g>
<ellipse cx="260" cy="112" rx="37" ry="42" fill="#f6d0b0"/>
<path d="M223 100c5-30 69-30 74 0-10-11-24-15-37-11-13-4-27 0-37 11z" fill="#d9532b"/>
<circle cx="246" cy="112" r="4" fill="#3a9d23"/><circle cx="274" cy="112" r="4" fill="#3a9d23"/>
<g fill="#b8693d">${[
      [240, 124],
      [245, 128],
      [250, 123],
      [270, 123],
      [275, 128],
      [280, 124],
    ]
      .map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.7"/>`)
      .join('')}</g>
<path d="M249 136q11 9 22 0" stroke="#1f2937" stroke-width="3" fill="none" stroke-linecap="round"/>
<text x="100" y="188" text-anchor="middle">kurze braune Haare</text><text x="260" y="188" text-anchor="middle">lockige rote Haare</text></svg>`,
    `<svg class="hero-pic" viewBox="0 0 360 200" role="img" aria-label="Two cartoon faces: one laughing, one shy and blushing">
<path d="M60 104l4-30 12 16 8-28 12 24 10-26 10 24 10-20 6 26 10-10-2 26z" fill="#3b2a20"/>
<ellipse cx="100" cy="112" rx="40" ry="43" fill="#e9b48a"/>
<path d="M78 106q7-8 14 0M108 106q7-8 14 0" stroke="#1f2937" stroke-width="3.4" fill="none" stroke-linecap="round"/>
<path d="M80 122q20 30 40 0z" fill="#8a2a2a"/><path d="M86 124h28" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
<path d="M218 152V104a42 46 0 0 1 84 0v48z" fill="#e0b25a"/>
<ellipse cx="260" cy="114" rx="36" ry="41" fill="#f6d0b0"/>
<path d="M224 104c6-30 66-30 72 0-12-8-60-8-72 0z" fill="#e0b25a"/>
<path d="M240 112q7 4 14 0M266 112q7 4 14 0" stroke="#1f2937" stroke-width="3" fill="none" stroke-linecap="round"/>
<ellipse cx="238" cy="126" rx="8" ry="4.5" fill="#f29aa0" opacity=".8"/><ellipse cx="282" cy="126" rx="8" ry="4.5" fill="#f29aa0" opacity=".8"/>
<path d="M254 138q6 3 12 0" stroke="#1f2937" stroke-width="3" fill="none" stroke-linecap="round"/>
<text x="100" y="188" text-anchor="middle">lustig</text><text x="260" y="188" text-anchor="middle">schüchtern</text></svg>`,
  ];

  /* ---------- data helpers ---------- */
  const ALL = [];
  U.forEach(
    (u, ui) =>
      u.w &&
      u.w.forEach((w, wi) =>
        ALL.push({ de: w[0], en: w[1], n: w[2] === 'n', alt: w[3] || [], ui, ch: u.ch, k: ui + ':' + wi }),
      ),
  );
  const mkS = (a, ui, pre) =>
    a.map((s, i) => {
      const m = s[0].match(/\[(.+?)\]/);
      return {
        de: s[0].replace(/[\[\]]/g, ''),
        gd: s[0],
        gap: m ? m[1] : null,
        en: s[1],
        ui,
        ch: U[ui].ch,
        k: pre + i,
      };
    });
  const US = U.map((u, ui) => (u.ss ? mkS(u.ss, ui, 'u' + ui + ':') : []));
  const TOG = [
    mkS(
      SB6_SENTENCES,
      U.findIndex(u => u.ch === 0 && u.tog),
      's:',
    ),
    mkS(
      SB7_SENTENCES,
      U.findIndex(u => u.ch === 1 && u.tog),
      's2:',
    ),
  ];
  const chS = c =>
    US.filter((x, ui) => U[ui].ch === c)
      .flat()
      .concat(TOG[c]);
  const ALLS = US.flat().concat(TOG.flat());
  const byK = Object.fromEntries(ALL.concat(ALLS).map(x => [x.k, x]));
  const wordsOf = ui => (U[ui].all ? ALL.filter(x => x.ch === U[ui].ch) : ALL.filter(x => x.ui === ui));
  const sentsOf = ui => (U[ui].tog ? TOG[U[ui].ch] : U[ui].test ? chS(U[ui].ch) : US[ui]);
  const chUnits = c => U.map((u, i) => i).filter(i => U[i].ch === c);
  const clean = s => s.replace(/\s*\(.*?\)/g, '');
  const loose = s =>
    s
      .toLowerCase()
      .replace(/ä/g, 'ae')
      .replace(/ö/g, 'oe')
      .replace(/ü/g, 'ue')
      .replace(/ß/g, 'ss')
      .replace(/[.,!?…'’]/g, '')
      .replace(/-/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  const exact = s =>
    s
      .toLowerCase()
      .replace(/[.,!?…]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  const toks = s =>
    s
      .replace(/[.,!?]/g, '')
      .split(/\s+/)
      .filter(Boolean);
  const shuf = a => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pick = a => a[(Math.random() * a.length) | 0];
  const esc = s =>
    String(s).replace(
      /[&<>"']/g,
      c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
  const gapItem = s =>
    s.gap
      ? ALL.find(x => x.ui === s.ui && x.de === s.gap) ||
        ALL.find(x => x.ui === s.ui && loose(x.de) === loose(s.gap))
      : null;
  const isSent = x => x && x.gd !== undefined;
  const PRAISE = [
    'Super!',
    'Toll!',
    'Richtig!',
    'Sehr gut!',
    'Prima!',
    'Klasse!',
    'Wunderbar!',
    'Ausgezeichnet!',
  ];
  const SYN = ['sehr', 'ganz', 'very', 'wirklich', 'echt', 'really'];
  /* split points used to keep the correct half of a sentence */
  const SPL_DE = /,\s*|\s+(?=(?:denn|aber|sondern|weil|obwohl|dass)\s)/i,
    SPL_EN = /,\s*|\s+(?=(?:because|but|although|that)\s)/i;
  function bounds(raw, en) {
    let n = 0;
    const b = [];
    for (const p of raw.split(en ? SPL_EN : SPL_DE)) {
      const c = toks(p).length;
      if (c) {
        n += c;
        b.push(n);
      }
    }
    return b;
  }
  /* Word order: words like "sometimes" can sit in more than one place and still be right.
     English: at the start, at the end, or next to the verb ("My brother is sometimes naughty",
     "Sometimes my brother is naughty", "My brother is naughty sometimes").
     German: the adverb can go first if the verb comes straight after it ("Manchmal ist mein Bruder frech"). */
  const ADV_EN = ['almost always', 'from time to time', 'sometimes', 'often', 'always', 'never', 'rarely', 'mostly', 'usually'];
  const ADV_DE = ['fast immer', 'ab und zu', 'manchmal', 'oft', 'immer', 'meistens', 'selten', 'nie'];
  const VERB_EN = new Set(['am', 'is', 'are', 'was', 'were', 'can', 'be', 'have', 'has', 'had', 'find', 'finds', 'found']);
  const VERB_DE = new Set(['bin', 'bist', 'ist', 'sind', 'seid', 'war', 'hat', 'habe', 'haben', 'habt', 'hatte', 'hatten', 'kann', 'kannst', 'können', 'könnt', 'finde', 'findest', 'findet', 'finden']);
  const findSeq = (a, b) => {
    for (let i = 0; i + b.length <= a.length; i++) if (b.every((w, j) => a[i + j] === w)) return i;
    return -1;
  };
  function altOrder(U, T, de, target) {
    if (/,/.test(target)) return false;
    const u = U.map(w => w.toLowerCase()),
      t = T.map(w => w.toLowerCase());
    if (u.length !== t.length) return false;
    for (const ph of de ? ADV_DE : ADV_EN) {
      const p = ph.split(' '),
        ti = findSeq(t, p),
        ui = findSeq(u, p);
      if (ti < 0 || ui < 0) continue;
      const tr = t.slice(0, ti).concat(t.slice(ti + p.length)),
        ur = u.slice(0, ui).concat(u.slice(ui + p.length));
      if (!de) {
        if (tr.join(' ') !== ur.join(' ')) return false;
        return ui === 0 || ui + p.length === u.length || VERB_EN.has(u[ui - 1]) || VERB_EN.has(u[ui + p.length]);
      }
      if (ui !== 0) return false;
      const v = tr.findIndex(w => VERB_DE.has(w));
      if (v < 1) return false;
      return ur.join(' ') === [tr[v]].concat(tr.slice(0, v), tr.slice(v + 1)).join(' ');
    }
    return false;
  }
  function prePart(Ut, T, b) {
    if (b.length < 2) return null;
    const eq = (x, y) => x.length === y.length && x.every((w, i) => w.toLowerCase() === y[i].toLowerCase());
    let a = 0,
      s = 0;
    for (let j = 0; j < b.length - 1; j++) {
      if (eq(Ut.slice(0, b[j]), T.slice(0, b[j]))) a = b[j];
      else break;
    }
    for (let j = b.length - 2; j >= 0; j--) {
      const len = T.length - b[j];
      if (Ut.length >= len && eq(Ut.slice(Ut.length - len), T.slice(T.length - len))) s = len;
      else break;
    }
    if (a + s >= T.length) s = 0;
    return a || s ? { a, s } : null;
  }
  const $ = s => document.querySelector(s);
  const app = $('#app'),
    bar = $('#bar');

  /* ---------- saved progress (same storage as before, upgraded in place) ---------- */
  const KEY = 'wsda-v2';
  let P = null;
  try {
    P = JSON.parse(localStorage.getItem(KEY));
  } catch (e) {}
  P = Object.assign(
    {
      xp: 0,
      cr: {},
      days: [],
      mx: {},
      sc: {},
      rv: {},
      rec: true,
      spk: true,
      all: false,
      snd: true,
      pron: true,
      lis: false,
      voice: '',
      chap: 0,
    },
    P || {},
  );
  function legacyMist(arr) {
    return (arr || []).map(k => ({ k, kd: /^[us]/.test(k) ? 'bde' : 'mcen' }));
  }
  if (Array.isArray(P.mi)) {
    P.mx[0] = (P.mx[0] || []).concat(legacyMist(P.mi));
    delete P.mi;
  }
  function store() {
    try {
      localStorage.setItem(KEY, JSON.stringify(P));
    } catch (e) {}
  }
  function save() {
    P.t = Date.now();
    store();
    queueSync();
  }
  /* ---------- spaced review: a word comes back 1, 3, 7, 14 days after getting it right ---------- */
  const fmt = d =>
    d.getFullYear() +
    '-' +
    String(d.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(d.getDate()).padStart(2, '0');
  const INT = [1, 3, 7, 14, 30];
  const addDays = n => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return fmt(d);
  };
  const hashN = s => {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  };
  function review(k, ok) {
    if (!byK[k]) return;
    const r = P.rv[k],
      a = Date.now(),
      today = fmt(new Date());
    if (!ok) {
      P.rv[k] = { l: 0, d: addDays(1), a };
      return;
    }
    if (!r) P.rv[k] = { l: 0, d: addDays(INT[0]), a };
    else if (r.d <= today) {
      const l = Math.min(r.l + 1, 4);
      P.rv[k] = { l, d: addDays(INT[l]), a };
    }
  }
  const dueList = () => {
    const t = fmt(new Date());
    return Object.entries(P.rv)
      .filter(([k, r]) => byK[k] && r.d <= t)
      .sort((a, b) => (a[1].d < b[1].d ? -1 : a[1].d > b[1].d ? 1 : a[1].l - b[1].l))
      .map(e => e[0]);
  };
  /* Daily review is capped at 45 questions a day; anything over that waits for tomorrow. */
  const DAILY_CAP = 45;
  const revDone = () => (P.rvDay && P.rvDay.d === fmt(new Date()) ? P.rvDay.n : 0);
  const revLeft = () => Math.max(0, DAILY_CAP - revDone());
  const revToday = () => Math.min(dueList().length, revLeft());
  const nextDue = () => {
    const t = fmt(new Date());
    const ds = Object.values(P.rv)
      .map(r => r.d)
      .filter(d => d > t)
      .sort();
    if (!ds.length) return null;
    return { d: ds[0], n: ds.filter(x => x === ds[0]).length };
  };
  function seedRv() {
    for (const k in P.sc) {
      if (P.sc[k] > 0 && byK[k] && !P.rv[k])
        P.rv[k] = { l: Math.min(2, Math.floor(P.sc[k] / 2)), d: addDays(1 + (hashN(k) % 14)), a: 0 };
    }
  }
  seedRv();
  store();
  /* ---------- account sync: progress follows the signed-in Claude account to any computer ---------- */
  const LOCAL_ONLY = ['voice', 'pron', 'lis', 'snd', 'rec', 'spk'];
  const GATE = !!(window.SUPA && window.SUPA.url && window.SUPA.key);
  let REF = null,
    SB = null,
    SBUSER = null,
    SYNCOK = 'Saved to your Claude account. Open the same link on another computer to carry on.',
    SYNC = '',
    syncTimer = null,
    writing = false,
    again = false;
  function cloudCopy() {
    const d = {};
    for (const k in P) if (!LOCAL_ONLY.includes(k)) d[k] = P[k];
    return d;
  }
  function setSync(t) {
    SYNC = t;
    const e = document.getElementById('syncmsg');
    if (e) e.textContent = t;
    const d = document.getElementById('syncdot');
    if (d) d.hidden = !REF;
  }
  function queueSync() {
    if (!REF) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(pushCloud, 1200);
  }
  async function pushCloud() {
    if (!REF) return;
    if (writing) {
      again = true;
      return;
    }
    writing = true;
    try {
      await REF.set({ json: JSON.stringify(cloudCopy()), t: P.t || Date.now() });
      setSync(SYNCOK);
    } catch (e) {
      setSync('Could not save to your account just now. Progress is still saved on this computer.');
    }
    writing = false;
    if (again) {
      again = false;
      pushCloud();
    }
  }
  function applyCloud(c) {
    const newer = (c.t || 0) > (P.t || 0);
    P.xp = Math.max(P.xp, +c.xp || 0);
    for (const k in c.cr || {}) P.cr[k] = Math.max(P.cr[k] || 0, +c.cr[k] || 0);
    P.days = [...new Set(P.days.concat(Array.isArray(c.days) ? c.days : []))];
    for (const k in c.sc || {}) P.sc[k] = Math.max(sc(k), +c.sc[k] || 0);
    if (newer) {
      P.mx = c.mx || {};
      P.all = !!c.all;
    }
    if (c.rvDay && c.rvDay.d === fmt(new Date()) && (!P.rvDay || P.rvDay.d !== c.rvDay.d || c.rvDay.n > P.rvDay.n))
      P.rvDay = { d: c.rvDay.d, n: c.rvDay.n };
    for (const k in c.rv || {}) {
      const x = c.rv[k];
      if (x && (!P.rv[k] || (x.a || 0) > (P.rv[k].a || 0))) P.rv[k] = x;
    }
    seedRv();
    P.t = Math.max(P.t || 0, c.t || 0);
    store();
  }
  /* Supabase (website version): used when config.js holds a project URL and key */
  async function startSupabase() {
    const c = window.SUPA;
    if (!c || !c.url || !c.key) return false;
    if (!window.supabase) {
      gate('offline');
      return true;
    }
    try {
      SB = window.supabase.createClient(c.url, c.key, {
        auth: { persistSession: true, autoRefreshToken: true },
      });
      SYNCOK =
        'Saved to your account. Sign in on the phone or another computer with the same email to carry on.';
      const { data } = await Promise.race([
        SB.auth.getSession(),
        new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 8000)),
      ]);
      if (data && data.session) await afterLogin(data.session.user);
      else gate('form');
    } catch (e) {
      gate('form', 'Could not connect. Check the internet connection and try again.');
    }
    return true;
  }
  async function afterLogin(u) {
    SBUSER = u;
    const { data, error } = await SB.from('progress').select('data').eq('user_id', u.id).maybeSingle();
    if (error) {
      setSync(
        'Signed in, but progress could not be loaded right now (no internet?). It is saved on this device and will sync next time.',
      );
      REF = null;
      if (!L) home(true);
      return;
    }
    if (data && data.data) applyCloud(data.data);
    REF = {
      set: async v => {
        const { error } = await SB.from('progress').upsert({
          user_id: SBUSER.id,
          data: JSON.parse(v.json),
          updated_at: new Date().toISOString(),
        });
        if (error) throw error;
      },
    };
    await pushCloud();
    if (!L) home(true);
  }
  async function startSync() {
    if (await startSupabase()) return;
    for (let i = 0; i < 50 && !(window.claude && typeof window.claude.use === 'function'); i++)
      await new Promise(r => setTimeout(r, 200));
    if (!(window.claude && typeof window.claude.use === 'function')) return;
    try {
      const db = await window.claude.use('db'),
        user = await window.claude.use('user');
      if (!db || !user) return;
      const id = await user.id();
      if (!id) return;
      const ref = db.collection('data/users/' + id).doc('progress');
      const snap = await Promise.race([
        ref.get(),
        new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 10000)),
      ]);
      if (!snap.exists && snap.metadata && snap.metadata.fromCache) return;
      if (snap.exists) {
        const d = snap.data();
        try {
          applyCloud(JSON.parse(d.json));
        } catch (e) {}
      }
      REF = ref;
      await pushCloud();
      if (!L) home(true);
    } catch (e) {
      setSync('Account saving is not available right now. Progress is saved on this computer.');
    }
  }
  function streak() {
    const s = new Set(P.days),
      d = new Date();
    let n = 0;
    if (!s.has(fmt(d))) d.setDate(d.getDate() - 1);
    while (s.has(fmt(d))) {
      n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }
  const sc = k => P.sc[k] || 0;
  const mist = c => P.mx[c] || (P.mx[c] = []);
  function addMist(k, kd, pre) {
    const x = byK[k];
    if (!x) return;
    const a = mist(x.ch),
      e = a.find(e => e.k === k);
    if (e) {
      e.kd = kd;
      if (pre) e.pre = pre;
    } else a.push(pre ? { k, kd, pre } : { k, kd });
  }
  function delMist(k) {
    const x = byK[k];
    if (x) P.mx[x.ch] = mist(x.ch).filter(e => e.k !== k);
  }
  function exportCode() {
    const d = Object.assign({}, P);
    delete d.voice;
    return 'GERMAN-' + btoa(unescape(encodeURIComponent(JSON.stringify(d))));
  }
  function mergeIn(o) {
    if (!o || typeof o !== 'object' || typeof o.cr !== 'object') throw new Error('bad');
    P.xp = Math.max(P.xp, +o.xp || 0);
    for (const k in o.cr) P.cr[k] = Math.max(P.cr[k] || 0, +o.cr[k] || 0);
    P.days = [...new Set(P.days.concat(Array.isArray(o.days) ? o.days : []))];
    for (const k in o.sc || {}) P.sc[k] = Math.max(sc(k), +o.sc[k] || 0);
    const mx = Object.assign({}, o.mx || {});
    if (Array.isArray(o.mi)) mx[0] = (mx[0] || []).concat(legacyMist(o.mi));
    for (const c in mx)
      (mx[c] || []).forEach(e => {
        if (e && byK[e.k] && !mist(c).some(x => x.k === e.k)) mist(c).push(e);
      });
    for (const k in o.rv || {}) {
      const x = o.rv[k];
      if (x && (!P.rv[k] || (x.a || 0) > (P.rv[k].a || 0))) P.rv[k] = x;
    }
    seedRv();
    save();
  }

  /* ---------- voice ---------- */
  const TTS = 'speechSynthesis' in window;
  let VO = [];
  function vscore(v) {
    const n = v.name;
    let s = 0;
    if (/natural|neural/i.test(n)) s += 60;
    if (/online/i.test(n)) s += 25;
    if (/google/i.test(n)) s += 45;
    if (/premium|enhanced|siri/i.test(n)) s += 35;
    if (/^de[-_]de/i.test(v.lang)) s += 10;
    if (/anna|petra|helena|katja|marlene|vicki|seraphina|amala/i.test(n)) s += 8;
    if (/compact|eloquence|espeak|grandma|grandpa|rocko|shelley|flo|reed|sandy|eddy/i.test(n)) s -= 50;
    return s;
  }
  function loadVoices() {
    if (!TTS) return;
    try {
      VO = speechSynthesis
        .getVoices()
        .filter(v => /^de([-_]|$)/i.test(v.lang))
        .sort((a, b) => vscore(b) - vscore(a));
    } catch (e) {
      VO = [];
    }
  }
  const voice = () => VO.find(v => v.name === P.voice) || VO[0];
  const REC = window.AUDIO_SET ? new Set(window.AUDIO_SET) : null;
  const sayKey = t =>
    t
      .replace(/\s*…\s*/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  const recOK = () => !!REC && P.rec;
  const recHas = t => recOK() && REC.has(hashN(sayKey(t)).toString(36));
  const canSay = () => P.pron && (recOK() || (TTS && VO.length > 0));
  let AUD = null;
  function playRec(t, slow) {
    try {
      if (AUD) AUD.pause();
      AUD = new Audio('audio/' + hashN(sayKey(t)).toString(36) + '.mp3');
      AUD.playbackRate = slow ? 0.7 : 1;
      const p = AUD.play();
      if (p && p.catch) p.catch(() => sayTTS(t, slow));
    } catch (e) {
      sayTTS(t, slow);
    }
  }
  function say(t, slow) {
    if (recHas(t)) playRec(t, slow);
    else sayTTS(t, slow);
  }
  function sayTTS(t, slow) {
    if (!TTS || !VO.length) return;
    try {
      const v = voice(),
        u = new SpeechSynthesisUtterance(t.replace(/\s*…\s*/g, ' '));
      u.voice = v;
      u.lang = v.lang;
      u.rate = slow ? 0.6 : 0.85;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  const spk = (t, cls = '') =>
    canSay() ? `<button class="spk ${cls}" data-say="${esc(t)}" aria-label="Hear it">${I.spk}</button>` : '';
  loadVoices();
  if (TTS) {
    try {
      speechSynthesis.onvoiceschanged = () => {
        const b = VO.length;
        loadVoices();
        if (!L && VO.length !== b && (!GATE || SBUSER)) home(true);
      };
    } catch (e) {}
  }
  let AC = null;
  function tone(ok) {
    if (!P.snd) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const t = AC.currentTime;
      (ok ? [523.25, 783.99] : [196]).forEach((f, i) => {
        const o = AC.createOscillator(),
          g = AC.createGain(),
          s = t + i * 0.09;
        o.type = 'sine';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, s);
        g.gain.exponentialRampToValueAtTime(ok ? 0.08 : 0.06, s + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, s + (ok ? 0.4 : 0.3));
        o.connect(g).connect(AC.destination);
        o.start(s);
        o.stop(s + 0.45);
      });
    } catch (e) {}
  }

  /* ---------- building lessons ---------- */
  function opts(it, n = 3) {
    const pool = shuf(ALL.filter(x => x.ui === it.ui && x !== it)).concat(
      shuf(ALL.filter(x => x.ch === it.ch && x.ui !== it.ui)),
      shuf(ALL.filter(x => x.ch !== it.ch)),
    );
    const out = [];
    for (const x of pool) {
      if (out.length >= n) break;
      if (x.en === it.en || x.de === it.de || out.some(o => o.de === x.de || o.en === x.en)) continue;
      out.push(x);
    }
    return shuf(out.concat(it));
  }
  function uniq(list, n) {
    const out = [];
    for (const x of list) {
      if (out.length >= n) break;
      if (!out.some(o => o.en === x.en || o.de === x.de)) out.push(x);
    }
    return out;
  }
  const listenOn = () => canSay() && P.lis;
  function wordPart(ui, st) {
    const ws = shuf(wordsOf(ui)).sort((a, b) => sc(a.k) - sc(b.k)),
      pool = ws.slice(0, Math.min(ws.length, 7));
    const plan = [
      [6, 3, 0],
      [4, 3, 2],
      [1, 4, 4],
      [0, 3, 6],
    ][st];
    const intro = pool.slice(0, plan[0]).map(it => ({ k: 'mcde', it, neu: !P.sc.hasOwnProperty(it.k) }));
    const rc = shuf(pool);
    let rec = [];
    for (let i = 0; i < plan[1] + plan[2]; i++) {
      const it = rc[i % rc.length];
      let k = i < plan[1] ? 'mcen' : 'type';
      if (k === 'mcen' && listenOn() && i % 2) k = 'listen';
      if (it.n && k === 'type') k = 'mcen';
      rec.push({ k, it });
    }
    rec = st === 0 ? rec : shuf(rec);
    const m = { k: 'match', items: uniq(shuf(pool), 5) },
      half = Math.floor(rec.length / 2);
    return st === 0 ? intro.concat(m, rec) : intro.concat(rec.slice(0, half), m, rec.slice(half));
  }
  function sentPart(ui, st) {
    const ss = shuf(sentsOf(ui))
      .sort((a, b) => sc(a.k) - sc(b.k))
      .slice(0, 10);
    const mix = [
      [6, 4, 0],
      [3, 4, 3],
      [2, 3, 5],
      [0, 3, 7],
    ][st];
    const g = ss.filter(s => gapItem(s)),
      ng = ss.filter(s => !gapItem(s));
    const gapQs = g.slice(0, mix[0]).map(s => ({ k: 'gap', s })),
      rest = shuf(g.slice(mix[0]).concat(ng));
    const nb = mix[1] + (mix[0] - gapQs.length);
    const qs = gapQs.concat(
      rest.slice(0, nb).map(s => ({ k: 'ben', s })),
      rest.slice(nb).map(s => ({ k: 'bde', s })),
    );
    if (speakOn()) {
      const pool = shuf(sentsOf(ui).filter(s => toks(s.de).length >= 3 && toks(s.de).length <= 12));
      const n = st === 0 ? 1 : 2;
      pool.slice(0, n).forEach((s, i) => qs.splice(Math.min(qs.length, 3 + i * 4), 0, { k: 'say', s }));
    }
    return qs;
  }
  const SRC = window.SpeechRecognition || window.webkitSpeechRecognition;
  const speakOn = () => !!SRC && P.spk;
  let SRI = null;
  function stopListen() {
    if (SRI) {
      try {
        SRI.onresult = SRI.onerror = SRI.onend = null;
        SRI.abort();
      } catch (e) {}
      SRI = null;
    }
  }
  function sayMatch(target, heard) {
    const T = toks(target).map(loose),
      H = new Set(),
      sq = [];
    heard.forEach(h => {
      toks(h).forEach(w => H.add(loose(w)));
      sq.push(loose(h).replace(/ /g, ''));
    });
    return T.map(t => H.has(t) || (t.length >= 5 && sq.some(x => x.includes(t.replace(/ /g, '')))));
  }
  function listen() {
    const q = L.q[0],
      st = $('#saymsg'),
      mic = $('#mic');
    if (!q || q.k !== 'say' || SRI) return;
    let rec;
    try {
      rec = new SRC();
    } catch (e) {
      st.textContent = 'Speaking is not available in this browser. Tap "Can\'t speak now".';
      return;
    }
    SRI = rec;
    rec.lang = 'de-DE';
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    rec.continuous = false;
    mic.classList.add('on');
    st.textContent = 'Listening… say the sentence now.';
    let best = [],
      finalHeard = null;
    const paint = m =>
      m.forEach((ok, i) => {
        const w = $('#w' + i);
        if (w && ok) w.classList.add('ok');
      });
    rec.onresult = e => {
      const heard = [];
      for (let i = 0; i < e.results.length; i++)
        for (let j = 0; j < e.results[i].length; j++) heard.push(e.results[i][j].transcript);
      const all = [heard.join(' ')].concat(heard);
      const m = sayMatch(q.s.de, all);
      best = best.length ? best.map((b, i) => b || m[i]) : m;
      paint(best);
      if (e.results[e.results.length - 1].isFinal) finalHeard = e.results[0][0].transcript;
    };
    rec.onerror = e => {
      st.textContent =
        e.error === 'not-allowed' || e.error === 'service-not-allowed'
          ? 'The microphone is blocked. Allow it in the browser settings, or tap "Can\'t speak now".'
          : e.error === 'no-speech'
            ? "I didn't hear anything. Tap the microphone and try again."
            : e.error === 'network'
              ? 'Checking speech needs the internet. Try again when online, or tap "Can\'t speak now".'
              : 'Something went wrong. Tap the microphone to try again.';
    };
    rec.onend = () => {
      SRI = null;
      mic.classList.remove('on');
      if (!best.length) {
        if (/Listening/.test(st.textContent))
          st.textContent = "I didn't hear anything. Tap the microphone and try again.";
        return;
      }
      q.tries = (q.tries || 0) + 1;
      const pct = best.filter(Boolean).length / best.length;
      if (pct >= 0.8) {
        L.q.shift();
        L.done++;
        upd();
        fb(true, q.s.de);
      } else if (q.tries >= 3) {
        st.innerHTML = '';
        const b = document.createElement('button');
        b.className = 'btn alt wide';
        b.id = 'saynext';
        b.textContent = 'Keep going';
        st.append('Good effort! Listen to the recording and try it again another time. ', b);
      } else
        st.textContent =
          (finalHeard ? 'I heard: "' + finalHeard + '". ' : '') +
          (pct > 0
            ? 'Almost! The grey words were missed. Tap the microphone to try again.'
            : "That didn't match yet. Listen to the recording, then tap the microphone and try again.");
    };
    try {
      rec.start();
    } catch (e) {
      SRI = null;
      mic.classList.remove('on');
      st.textContent = 'Tap the microphone to try again.';
    }
  }
  function revPart() {
    return dueList()
      .slice(0, Math.min(15, revLeft()))
      .map(k => {
        const x = byK[k],
          l = P.rv[k].l;
        if (isSent(x)) return { k: l <= 1 ? 'ben' : 'bde', s: x, rv: 1 };
        let kd = l <= 1 ? 'mcen' : 'type';
        if (kd === 'type' && x.n) kd = 'mcen';
        return { k: kd, it: x, rv: 1 };
      });
  }
  function startRev() {
    if (!revToday()) {
      home();
      return;
    }
    L = { mode: 'rev', ui: -1, ch: P.chap || 0, stage: 0, first: 0, count: 0 };
    shell();
    beginPart(0);
  }
  function mistPart(c) {
    return mist(c)
      .slice(0, 12)
      .map(e => {
        const x = byK[e.k];
        if (!x) return null;
        if (isSent(x)) {
          let k = ['bde', 'ben', 'gap'].includes(e.kd) ? e.kd : 'bde';
          if (k === 'gap' && !gapItem(x)) k = 'bde';
          return { k, s: x, pre: e.pre };
        }
        let k = ['mcde', 'mcen', 'type', 'listen'].includes(e.kd) ? e.kd : 'mcen';
        if (k === 'type' && x.n) k = 'mcen';
        if (k === 'listen' && !listenOn()) k = 'mcen';
        return { k, it: x, pre: e.pre };
      })
      .filter(Boolean);
  }

  /* ---------- home ---------- */
  let L = null,
    sel = null,
    tiles = [],
    ord = 0,
    answered = false,
    isReady = false,
    resetArm = false,
    MENU = false,
    flash = '';
  const lvl = i => Math.min(P.cr[i] || 0, 4);
  const isOpen = i => P.all || i === chUnits(U[i].ch)[0] || lvl(i - 1) >= 4;
  const chPct = c => {
    const u = chUnits(c);
    return Math.round((u.reduce((a, i) => a + lvl(i), 0) * 25) / u.length);
  };
  function home(keep) {
    const c = P.chap || 0,
      ids = chUnits(c),
      nm = mist(c).length;
    if (!keep) {
      L = null;
      bar.className = 'bar hide';
      bar.innerHTML = '';
    }
    const nextU = ids.find(i => isOpen(i) && lvl(i) < 4);
    app.innerHTML = `<div class="top"><div class="wrap topin"><span class="stat" title="Day streak">${I.flame}${streak()}</span><span class="stat" title="Total XP">${I.star}${P.xp} XP</span><span class="cloud" id="syncdot" title="Saved to your Claude account" ${REF ? '' : 'hidden'}>${I.cloud}<span>Synced</span></span><button class="ghost menub" id="mopen" aria-label="Open menu">${I.menu}<span>Menu</span></button></div></div>
 <section class="hero"><div class="wrap"><div class="tabs">${CH.map((h, i) => `<button class="tab ${i === c ? 'on' : ''}" data-ch="${i}"><b>${h.t}</b><small>${h.sb} · ${chPct(i)}%</small></button>`).join('')}</div>
 ${HERO[c]}<h1>${CH[c].title}</h1><p>${CH[c].sub} Every circle has 4 lessons, each with a words part and a sentences part.</p></div></section>
 <div class="wrap">${revCard()}<ol class="path">${ids
   .map((i, j) => {
     const u = U[i],
       lv = lvl(i),
       open = isOpen(i),
       pct = lv * 25,
       x = [0, 46, 64, 46, 0, -46, -64, -46][j % 8];
     return `<li class="node" style="--x:${x}px"><div class="ringwrap"><svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle class="rbg" cx="50" cy="50" r="45"/><circle class="rfg" cx="50" cy="50" r="45" stroke-dasharray="${(pct * 2.827).toFixed(1)} 283" transform="rotate(-90 50 50)" ${pct ? '' : 'style="display:none"'}/></svg>
  <button class="dot ${u.test ? 'gold' : j % 2 ? 'pink' : ''} ${open ? '' : 'locked'} ${i === nextU ? 'next' : ''}" data-u="${i}" ${open ? '' : 'disabled'} aria-label="${u.t}, ${pct}% done${open ? '' : ', locked'}">${!open ? I.lock : lv >= 4 ? I.check : j + 1}</button></div>
  <div class="lab"><b>${u.t}</b><span>${u.s}</span>${open ? `<em>${lv}/4 lessons · ${pct}%</em>` : ''}</div></li>`;
   })
   .join('')}
  <li class="node" style="--x:${[0, 46, 64, 46, 0, -46, -64, -46][ids.length % 8]}px"><div class="ringwrap"><button class="dot red" data-mist="${c}" ${nm ? '' : 'disabled'} aria-label="Fix my mistakes, ${nm} to fix">${nm ? I.redo : I.check}</button></div>
  <div class="lab"><b>Fix my mistakes</b><span>${nm ? `${nm} question${nm > 1 ? 's' : ''} from ${CH[c].sb} to fix` : 'Nothing to fix right now'}</span></div></li></ol>
 <footer><p>Finish all 4 lessons in a circle to unlock the next one. Anything answered wrong in this chapter goes into the red "Fix my mistakes" circle until he gets it right there. Progress is saved in this browser: use Menu → Copy my progress to move it to another device.</p></footer></div>
 ${menuHTML()}`;
    if (!keep) window.scrollTo(0, 0);
  }
  function revCard() {
    const n = revToday(),
      done = revDone(),
      nx = nextDue();
    if (n)
      return `<button class="revcard" id="rev"><span class="rvic">${I.redo}</span><span><b>Daily review</b><small>${n} to do today${done ? ` · ${done} of ${DAILY_CAP} done` : ''}${n > 15 ? ' · 15 per round' : ''}</small></span></button>`;
    if (done >= DAILY_CAP)
      return `<div class="revcard done"><span class="rvic ok">${I.check}</span><span><b>Daily review: done for today!</b><small>${DAILY_CAP} reviews done. Well done! The rest will wait for tomorrow.</small></span></div>`;
    return `<div class="revcard done"><span class="rvic ok">${I.check}</span><span><b>Daily review: all caught up</b><small>${nx ? `Next: ${nx.n} due ${nx.d === addDays(1) ? 'tomorrow' : 'on ' + nx.d.split('-').reverse().slice(0, 2).join('/')}` : 'Words you learn come back after 1, 3, 7 and 14 days.'}</small></span></div>`;
  }
  function menuHTML() {
    return `<div class="menu ${MENU ? 'open' : ''}" id="menu"><div class="sheet" role="dialog" aria-modal="true" aria-label="Menu"><div class="mhead"><h2>Menu</h2><button class="x" id="mclose" aria-label="Close menu">${I.x}</button></div>
 ${acctHTML()}<section><h3>Progress on other computers</h3><p class="note" id="syncmsg">${SYNC || 'Checking your Claude account…'}</p>
 <p class="note">${SB ? 'No account, or moving progress from the old app file? Use the code below: copy it on one device, paste it on the other.' : "Signed in to Claude, progress saves to your account by itself. Just open this same link on the other computer. If that computer isn't signed in, use the code below instead: copy it here, paste it there."} Both sets of progress are combined, so nothing is lost.</p>
 <button class="btn wide" id="exp">Copy my progress code</button><textarea id="code" rows="3" readonly hidden aria-label="Progress code"></textarea><p class="note" id="expmsg"></p>
 <textarea id="paste" rows="3" placeholder="Paste a progress code from another device here" aria-label="Paste progress code"></textarea><button class="btn alt wide" id="imp">Load this progress</button><p class="note" id="impmsg">${flash}</p></section>
 <section class="set plain"><h3>Sound settings</h3>${setHTML()}</section>
 <section><h3>Circles</h3><button class="ghost" id="unl">${P.all ? 'Lock circles again' : 'Unlock all circles'}</button><button class="ghost" id="rst">Reset progress</button></section></div></div>`;
  }
  function gate(state, msg) {
    L = null;
    MENU = false;
    bar.className = 'bar hide';
    bar.innerHTML = '';
    app.innerHTML = `<div class="gate"><div class="gcard">${HERO[0]}<h1>German Practice</h1>
 ${
   state === 'loading'
     ? '<p class="gsub">Checking sign-in…</p>'
     : state === 'offline'
       ? `<p class="gsub">Can't reach the sign-in service right now. Check the internet connection, then try again.</p>
 <button class="btn wide" id="greload">Try again</button><button class="btn alt wide" id="goff">Practise without signing in</button><p class="gsub small">Practice without signing in saves on this device only. It's added to the account next time you sign in here.</p>`
       : `<p class="gsub">Sign in to start. Your progress saves to your account, so it follows you on every device.</p>
 <form id="gform" autocomplete="on" novalidate><input class="typein acct" id="gem" type="email" autocomplete="username" placeholder="Email" aria-label="Email">
 <input class="typein acct" id="gpw" type="password" autocomplete="current-password" placeholder="Password" aria-label="Password">
 <button class="btn wide" id="glogin" type="submit">Sign in</button></form><p class="gmsg" id="gmsg" role="alert">${msg ? esc(msg) : ''}</p>
 <p class="gsub small">No account? Ask a parent to set one up.</p>`
 }</div></div>`;
    window.scrollTo(0, 0);
    const f = $('#gform');
    if (f)
      f.addEventListener('submit', ev => {
        ev.preventDefault();
        doLogin();
      });
  }
  function doLogin() {
    const em = $('#gem').value.trim(),
      pw = $('#gpw').value,
      m = $('#gmsg'),
      btn = $('#glogin');
    if (!em || !pw) {
      m.textContent = 'Type your email and password.';
      return;
    }
    m.textContent = 'Signing in…';
    btn.disabled = true;
    SB.auth
      .signInWithPassword({ email: em, password: pw })
      .then(({ data, error }) => {
        btn.disabled = false;
        if (error) {
          m.textContent = /invalid login/i.test(error.message)
            ? 'That email or password is not right. Try again.'
            : error.message;
          return;
        }
        m.textContent = '';
        afterLogin(data.user);
      })
      .catch(() => {
        btn.disabled = false;
        m.textContent = 'Could not connect. Check the internet connection and try again.';
      });
  }
  function acctHTML() {
    if (!SB) return '';
    if (SBUSER)
      return `<section><h3>Account</h3><p class="note">Signed in as <b>${esc(SBUSER.email || '')}</b>. Progress saves to the account by itself.</p><button class="ghost" id="logout">Sign out</button></section>`;
    return `<section><h3>Account</h3><p class="note">Sign in with the same email and password on the phone and the computer, and progress follows him everywhere.</p>
 <input class="typein acct" id="aem" type="email" autocomplete="username" placeholder="Email" aria-label="Email">
 <input class="typein acct" id="apw" type="password" autocomplete="current-password" placeholder="Password (at least 6 characters)" aria-label="Password">
 <button class="btn wide" id="login">Sign in</button><button class="btn alt wide" id="signup">Create account</button><p class="note" id="authmsg"></p></section>`;
  }
  function setHTML() {
    const sfx = `<label class="row"><input type="checkbox" id="snd" ${P.snd ? 'checked' : ''}> Soft right/wrong sounds</label>`;
    if (REC)
      return `<label class="row"><input type="checkbox" id="pron" ${P.pron ? 'checked' : ''}> Pronunciation (speaker buttons; nothing plays by itself)</label>
 <label class="row"><input type="checkbox" id="rec" ${P.rec ? 'checked' : ''}> Use the recorded German voice (same on every device)</label>
 <button class="ghost" data-say="Ich habe kurze braune Haare und blaue Augen.">Test voice</button>
 <p class="note">Every word and sentence was recorded once with a natural German voice. Untick to use this device's own voice instead.</p>
 <label class="row"><input type="checkbox" id="lis" ${P.lis ? 'checked' : ''}> Listening questions ("Tap what you hear")</label>${SRC ? `<label class="row"><input type="checkbox" id="spk" ${P.spk ? 'checked' : ''}> Speaking questions ("Say this sentence")</label>` : ''}${sfx}`;
    if (!TTS || !VO.length)
      return `<p class="warn">This browser has no German voice, so pronunciation is switched off instead of reading German with an English accent. Add a German voice in the device's speech settings, or open this page in Chrome or Microsoft Edge, then reload.</p>${sfx}`;
    return `<label class="row"><input type="checkbox" id="pron" ${P.pron ? 'checked' : ''}> Pronunciation (speaker buttons; nothing plays by itself)</label>
 <label class="field">German voice<select id="vsel">${VO.map((v, i) => `<option value="${esc(v.name)}" ${v === voice() ? 'selected' : ''}>${esc(v.name)}${i === 0 ? ' (recommended)' : ''}</option>`).join('')}</select></label>
 <button class="ghost" data-say="Ich habe kurze braune Haare und blaue Augen.">Test voice</button>
 <p class="note">Voices with "Natural", "Online", "Google" or "Enhanced" in the name sound best.</p>
 <label class="row"><input type="checkbox" id="lis" ${P.lis ? 'checked' : ''}> Listening questions ("Tap what you hear")</label>${SRC ? `<label class="row"><input type="checkbox" id="spk" ${P.spk ? 'checked' : ''}> Speaking questions ("Say this sentence")</label>` : ''}${sfx}`;
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say]');
    if (b) say(b.dataset.say, b.classList.contains('slow'));
  });
  app.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'pron') P.pron = t.checked;
    else if (t.id === 'lis') P.lis = t.checked;
    else if (t.id === 'snd') P.snd = t.checked;
    else if (t.id === 'rec') P.rec = t.checked;
    else if (t.id === 'spk') P.spk = t.checked;
    else if (t.id === 'vsel') {
      P.voice = t.value;
      say('Hallo! Wie bist du?');
    } else return;
    save();
  });
  app.addEventListener('input', e => {
    if (e.target.id === 'inp') ready(e.target.value.trim() !== '');
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && MENU) {
      MENU = false;
      $('#menu').classList.remove('open');
    }
  });
  app.addEventListener('click', e => {
    if (e.target.id === 'menu') {
      MENU = false;
      e.target.classList.remove('open');
      return;
    }
    const b = e.target.closest('button');
    if (!b || b.dataset.say) return;
    if (b.dataset.ch) {
      P.chap = +b.dataset.ch;
      save();
      home();
      return;
    }
    if (b.dataset.u) {
      openUnit(+b.dataset.u);
      return;
    }
    if (b.dataset.mist) {
      startMist(+b.dataset.mist);
      return;
    }
    if (b.dataset.stage) {
      L.stage = +b.dataset.stage;
      intro();
      return;
    }
    switch (b.id) {
      case 'mopen':
        MENU = true;
        flash = '';
        $('#menu').classList.add('open');
        $('#mclose').focus();
        return;
      case 'mclose':
        MENU = false;
        $('#menu').classList.remove('open');
        return;
      case 'exp': {
        const c = exportCode(),
          ta = $('#code'),
          m = $('#expmsg');
        ta.hidden = false;
        ta.value = c;
        ta.focus();
        ta.select();
        try {
          navigator.clipboard.writeText(c).then(
            () => (m.textContent = 'Copied! Now paste it on the other device.'),
            () => (m.textContent = 'Press and hold (or Ctrl+C) to copy the code above.'),
          );
        } catch (err) {
          m.textContent = 'Press and hold (or Ctrl+C) to copy the code above.';
        }
        return;
      }
      case 'imp': {
        const raw = $('#paste')
          .value.trim()
          .replace(/\s+/g, '')
          .replace(/^GERMAN-/, '');
        try {
          mergeIn(JSON.parse(decodeURIComponent(escape(atob(raw)))));
          flash = 'Progress loaded and combined.';
          home(true);
          $('#impmsg').textContent = flash;
        } catch (err) {
          $('#impmsg').textContent = "That code didn't work. Copy the whole code and try again.";
        }
        return;
      }
      case 'login':
      case 'signup': {
        const em = $('#aem').value.trim(),
          pw = $('#apw').value,
          m = $('#authmsg');
        if (!em || pw.length < 6) {
          m.textContent = 'Enter an email and a password of at least 6 characters.';
          return;
        }
        m.textContent = b.id === 'login' ? 'Signing in…' : 'Creating account…';
        (b.id === 'login'
          ? SB.auth.signInWithPassword({ email: em, password: pw })
          : SB.auth.signUp({ email: em, password: pw })
        ).then(({ data, error }) => {
          if (error) {
            m.textContent = error.message;
            return;
          }
          if (data && data.session) afterLogin(data.user);
          else m.textContent = 'Account created. Check the email inbox to confirm it, then sign in here.';
        });
        return;
      }
      case 'greload':
        location.reload();
        return;
      case 'goff':
        home();
        return;
      case 'logout':
        SB.auth.signOut().finally(() => {
          SBUSER = null;
          REF = null;
          setSync('');
          gate('form', 'Signed out.');
        });
        return;
      case 'unl':
        P.all = !P.all;
        save();
        home(true);
        return;
      case 'rst':
        if (!resetArm) {
          resetArm = true;
          b.textContent = 'Tap again to wipe all progress';
          setTimeout(() => {
            resetArm = false;
            if (b.isConnected) b.textContent = 'Reset progress';
          }, 4000);
          return;
        }
        P = Object.assign({}, P, { xp: 0, cr: {}, days: [], mx: {}, sc: {}, all: false });
        save();
        resetArm = false;
        MENU = false;
        home();
        return;
      case 'quit':
      case 'home':
        stopListen();
        home();
        return;
      case 'mic':
        listen();
        return;
      case 'sayskip':
        stopListen();
        L.q = L.q.filter(x => x.k !== 'say');
        next();
        return;
      case 'saynext':
        L.q.shift();
        L.done++;
        next();
        return;
      case 'go':
        beginLesson();
        return;
      case 'part2':
        beginPart(1);
        return;
      case 'retry':
        beginPart(L.part, true);
        return;
      case 'nextl':
        openUnit(L.ui);
        return;
      case 'again':
        if (L.mode === 'rev') startRev();
        else startMist(L.ch);
        return;
      case 'rev':
        startRev();
        return;
    }
    if (!L || answered || !L.q) return;
    const q = L.q[0];
    if (b.classList.contains('opt') && q.k === 'match') {
      matchTap(b);
      return;
    }
    if (b.classList.contains('opt')) {
      app.querySelectorAll('.opt').forEach(o => o.classList.remove('sel'));
      b.classList.add('sel');
      sel = +b.dataset.i;
      ready(true);
      return;
    }
    if (b.classList.contains('tile')) {
      const t = tiles[+b.dataset.t];
      if (t.fixed) return;
      if (b.parentNode.id === 'bk') {
        if (t.on) return;
        t.on = true;
        t.o = ord++;
      } else t.on = false;
      drawTiles();
      return;
    }
    if (b.classList.contains('uml')) {
      const inp = $('#inp'),
        s = inp.selectionStart ?? inp.value.length,
        en = inp.selectionEnd ?? s;
      inp.value = inp.value.slice(0, s) + b.textContent + inp.value.slice(en);
      inp.focus();
      inp.setSelectionRange(s + 1, s + 1);
      ready(inp.value.trim() !== '');
      return;
    }
  });

  /* ---------- lesson screens ---------- */
  function shell() {
    app.innerHTML = `<div class="wrap ltop"><button class="x" id="quit" aria-label="Quit lesson">${I.x}</button><div class="prog" role="progressbar" aria-label="Lesson progress"><i id="pg" style="width:0"></i></div><span class="stat hearts" aria-label="Hearts left">${I.heart}<span id="hp">5</span></span></div><div class="wrap q" id="Q"></div>`;
    window.scrollTo(0, 0);
  }
  function openUnit(ui) {
    L = { mode: 'unit', ui, ch: U[ui].ch, stage: Math.min(lvl(ui), 3) };
    shell();
    $('#hp').parentNode.style.visibility = 'hidden';
    intro();
  }
  function intro() {
    const u = U[L.ui],
      Q = $('#Q'),
      lv = lvl(L.ui),
      pos = chUnits(u.ch).indexOf(L.ui) + 1;
    bar.className = 'bar hide';
    const words = wordsOf(L.ui),
      ex = sentsOf(L.ui).slice(0, 3);
    Q.innerHTML = `<p class="kicker">${CH[u.ch].t} · circle ${pos} · ${lv * 25}% done</p><h2 class="ask" style="margin:0">${u.t}</h2>
 <div class="pills">${STAGES.map((s, i) => `<button class="pill ${i < lv ? 'done' : ''} ${i === L.stage ? 'on' : ''}" data-stage="${i}" ${i > lv && !P.all ? 'disabled' : ''}><b>${i < lv ? '✓ ' : ''}${s[0]}</b><small>${s[1]}</small><small>${s[2]}</small></button>`).join('')}</div>
 <div class="plan"><span>Part 1 · 10 word questions</span><span class="p2">Part 2 · 10 sentence questions</span></div>
 <div class="tip">${u.tip}</div>
 ${u.all ? '' : `<ul class="words">${words.map(w => `<li>${spk(w.de)}<b>${w.de}</b><span>${w.en}</span></li>`).join('')}</ul>`}
 <p class="kicker">Sentences you will build</p><ul class="ex">${ex.map(s => `<li><b>${s.de}</b> · ${s.en}</li>`).join('')}</ul>
 <button class="btn wide" id="go">Start ${STAGES[L.stage][0].toLowerCase()}</button>`;
    window.scrollTo(0, 0);
  }
  function makePart(p) {
    const st = U[L.ui].test ? Math.max(L.stage, 2) : L.stage;
    return p === 0 ? wordPart(L.ui, st) : sentPart(L.ui, st);
  }
  function beginLesson() {
    L.first = 0;
    L.count = 0;
    shell();
    beginPart(0);
  }
  function beginPart(p, again) {
    if (again || p === 1) shell();
    L.part = p;
    L.q = L.mode === 'mist' ? mistPart(L.ch) : L.mode === 'rev' ? revPart() : makePart(p);
    L.done = 0;
    L.hearts = 5;
    $('#hp').parentNode.style.visibility = '';
    next();
  }
  function startMist(c) {
    if (!mist(c).length) {
      home();
      return;
    }
    L = { mode: 'mist', ui: -1, ch: c, stage: 0, first: 0, count: 0 };
    shell();
    beginPart(0);
  }
  function upd() {
    const pg = $('#pg');
    if (pg) pg.style.width = (100 * L.done) / Math.max(1, L.done + L.q.length) + '%';
    const hp = $('#hp');
    if (hp) hp.textContent = L.hearts;
  }
  function ready(b) {
    isReady = b;
    const c = $('#chk');
    if (c) c.disabled = !b;
  }
  function checkBar() {
    bar.className = 'bar';
    bar.innerHTML = `<div class="wrap barin"><span></span><button class="btn" id="chk" disabled>Check</button></div>`;
    $('#chk').onclick = check;
  }
  const partTag = () =>
    L.mode === 'rev'
      ? '<span class="part rv">Daily review</span>'
      : L.mode === 'mist'
        ? '<span class="part p2">Fix my mistakes</span>'
        : L.part === 0
          ? '<span class="part">Part 1 · Words</span>'
          : '<span class="part p2">Part 2 · Sentences</span>';

  function next() {
    stopListen();
    if (!L.q.length) return L.mode === 'unit' && L.part === 0 ? partBreak() : finish();
    const q = L.q[0],
      Q = $('#Q');
    answered = false;
    sel = null;
    tiles = [];
    ord = 0;
    Q.classList.remove('lock');
    upd();
    checkBar();
    ready(false);
    const mc = labels =>
      `<div class="opts">${labels.map((t, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd><span>${t}</span></button>`).join('')}</div>`;
    const tag = partTag() + (q.neu ? ' <span class="new">New word!</span>' : '');
    const hint = q.pre
      ? '<p class="hint">The part you got right is already filled in. Just finish the rest!</p>'
      : '';
    if (q.k === 'gap' && !q.it) q.it = gapItem(q.s);
    if (q.it && !q.o && q.k !== 'type') {
      q.o = opts(q.it);
      q.ci = q.o.indexOf(q.it);
    }
    if (q.k === 'mcde') {
      Q.innerHTML = `${tag}<h2 class="ask">What does this mean?</h2><div class="say">${spk(q.it.de, 'big')}<span class="de">${q.it.de}</span></div>${mc(q.o.map(x => x.en))}`;
    } else if (q.k === 'mcen') {
      Q.innerHTML = `${tag}<h2 class="ask">How do you say this in German?</h2><div class="en">${q.it.en}</div>${mc(q.o.map(x => x.de))}`;
    } else if (q.k === 'listen') {
      Q.innerHTML = `${tag}<h2 class="ask">Tap what you hear</h2><div class="listen">${spk(q.it.de, 'huge')}<button class="spk slow" data-say="${esc(q.it.de)}">Slower</button></div>${mc(q.o.map(x => x.de))}`;
    } else if (q.k === 'type') {
      Q.innerHTML = `${tag}<h2 class="ask">Write this in German</h2>${hint}<div class="en">${q.it.en}</div><input class="typein" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type in German"><div class="umls">${['ä', 'ö', 'ü', 'ß'].map(c => `<button class="uml" type="button">${c}</button>`).join('')}</div>`;
      const inp = $('#inp');
      if (q.pre && q.pre.text) {
        inp.value = q.pre.text;
        ready(true);
      }
      setTimeout(() => {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }, 50);
    } else if (q.k === 'gap') {
      const up = /^\[[A-ZÄÖÜ]/.test(q.s.gd);
      Q.innerHTML = `${tag}<h2 class="ask">Fill the gap</h2><p class="sub">${q.s.en}</p><div class="say"><span class="de">${q.s.gd.replace(/\[.+?\]/, '<span class="gap">_____</span>')}</span></div>${mc(q.o.map(x => (up ? cap1(x.de) : x.de)))}`;
    } else if (q.k === 'bde' || q.k === 'ben') {
      const de = q.k === 'bde',
        T = toks(de ? q.s.de : clean(q.s.en)),
        pre = q.pre && q.pre.a !== undefined ? q.pre : { a: 0, s: 0 };
      const src = sentsOf(U[q.s.ui].tog || U[q.s.ui].test ? q.s.ui : q.s.ui)
        .concat(shuf(ALLS.filter(s => s.ch === q.s.ch)).slice(0, 8))
        .filter(s => s !== q.s);
      const pool = [...new Set(src.flatMap(s => toks(de ? s.de : clean(s.en))))].filter(
        w => !T.some(t => t.toLowerCase() === w.toLowerCase()) && !SYN.includes(w.toLowerCase()),
      );
      tiles = shuf(
        T.map((w, i) => {
          const f = i < pre.a || i >= T.length - (pre.s || 0);
          return { w, fixed: f, on: f, o: f ? (i < pre.a ? i - 1000 : 1e5 + i) : 0 };
        }).concat(
          shuf(pool)
            .slice(0, 3)
            .map(w => ({ w, on: false, o: 0 })),
        ),
      );
      tiles.forEach((t, id) => (t.id = id));
      Q.innerHTML = de
        ? `${tag}<h2 class="ask">Write this in German</h2>${hint}<div class="en">${q.s.en}</div><div class="line" id="ln"></div><div class="bank" id="bk"></div>`
        : `${tag}<h2 class="ask">What does this mean in English?</h2>${hint}<div class="say">${spk(q.s.de, 'big')}<span class="de">${q.s.de}</span></div><div class="line" id="ln"></div><div class="bank" id="bk"></div>`;
      drawTiles();
    } else if (q.k === 'say') {
      bar.className = 'bar hide';
      Q.innerHTML = `${tag}<h2 class="ask">Say this sentence</h2><div class="say sayq">${spk(q.s.de, 'big')}<span class="de">${toks(
        q.s.de,
      )
        .map((w, i) => `<span class="w" id="w${i}">${esc(w)}</span>`)
        .join(' ')}</span></div><p class="sub">${q.s.en}</p>
  <div class="micwrap"><button class="mic" id="mic" aria-label="Tap and speak">${I.mic}</button><p class="saymsg" id="saymsg" role="status">Tap the microphone, then read the sentence out loud.</p></div>
  <button class="btn alt wide" id="sayskip">Can't speak now</button>`;
    } else if (q.k === 'match') {
      q.l = shuf(q.items);
      q.r = shuf(q.items);
      q.got = new Set();
      q.pl = null;
      q.pr = null;
      bar.className = 'bar hide';
      Q.innerHTML = `${tag}<h2 class="ask">Tap the matching pairs</h2><div class="match"><div class="col">${q.l.map((x, i) => `<button class="opt" data-side="l" data-i="${i}">${x.de}</button>`).join('')}</div><div class="col">${q.r.map((x, i) => `<button class="opt" data-side="r" data-i="${i}">${x.en}</button>`).join('')}</div></div>`;
    }
    window.scrollTo(0, 0);
  }

  function drawTiles() {
    const ln = $('#ln'),
      bk = $('#bk');
    ln.innerHTML = tiles
      .filter(t => t.on)
      .sort((a, b) => a.o - b.o)
      .map(
        t =>
          `<button class="tile ${t.fixed ? 'fixed' : ''}" data-t="${t.id}" ${t.fixed ? 'disabled' : ''}>${t.w}</button>`,
      )
      .join('');
    bk.innerHTML = tiles
      .filter(t => !t.fixed)
      .map(
        t =>
          `<button class="tile ${t.on ? 'used' : ''}" data-t="${t.id}" ${t.on ? 'disabled aria-hidden="true"' : ''}>${t.w}</button>`,
      )
      .join('');
    ready(tiles.some(t => t.on && !t.fixed));
  }
  const placed = () =>
    tiles
      .filter(t => t.on)
      .sort((a, b) => a.o - b.o)
      .map(t => t.w);

  function matchTap(b) {
    const q = L.q[0],
      side = b.dataset.side,
      i = +b.dataset.i;
    if (b.classList.contains('done')) return;
    app.querySelectorAll(`.opt[data-side="${side}"]`).forEach(o => o.classList.remove('sel'));
    b.classList.add('sel');
    if (side === 'l') q.pl = i;
    else q.pr = i;
    if (q.pl == null || q.pr == null) return;
    const L1 = app.querySelector(`.opt[data-side="l"][data-i="${q.pl}"]`),
      R1 = app.querySelector(`.opt[data-side="r"][data-i="${q.pr}"]`);
    if (q.l[q.pl] === q.r[q.pr]) {
      [L1, R1].forEach(o => {
        o.classList.remove('sel');
        o.classList.add('done');
        o.disabled = true;
      });
      q.got.add(q.l[q.pl]);
      tone(true);
      if (q.got.size === q.items.length) {
        L.q.shift();
        L.done++;
        L.count++;
        if (!q.miss) L.first++;
        q.items.forEach(x => {
          P.sc[x.k] = sc(x.k) + 1;
          if (!q.bad || !q.bad.has(x.k)) review(x.k, true);
        });
        save();
        upd();
        setTimeout(() => fb(true, 'All pairs matched!'), 250);
      }
    } else {
      [L1, R1].forEach(o => {
        o.classList.remove('sel');
        o.classList.add('shake');
        setTimeout(() => o.classList.remove('shake'), 400);
      });
      tone(false);
      q.miss = true;
      L.hearts--;
      addMist(q.l[q.pl].k, 'mcde');
      review(q.l[q.pl].k, false);
      (q.bad = q.bad || new Set()).add(q.l[q.pl].k);
      save();
      upd();
      if (L.hearts <= 0) setTimeout(fail, 500);
    }
    q.pl = q.pr = null;
  }

  function check() {
    if (answered || !isReady) return;
    const q = L.q[0];
    let ok = false,
      html = '',
      hear = '';
    if (['mcde', 'mcen', 'listen', 'gap'].includes(q.k)) {
      ok = sel === q.ci;
      const os = app.querySelectorAll('.opt');
      os[q.ci].classList.add('right');
      if (!ok && sel != null) os[sel].classList.add('wrong');
      if (q.k === 'gap') {
        hear = q.s.de;
        html = ok ? q.s.de : `Correct answer: <b>${q.s.de}</b>`;
      } else {
        hear = q.it.de;
        html = ok
          ? q.k === 'mcde'
            ? ''
            : `${q.it.de} = ${q.it.en}`
          : `Correct answer: <b>${q.k === 'mcde' ? q.it.en : q.it.de}</b>${q.k === 'mcde' ? '' : ` (${q.it.en})`}`;
      }
    } else if (q.k === 'type') {
      const v = $('#inp').value,
        acc = ALL.filter(x => x.en === q.it.en).flatMap(x => [x.de].concat(x.alt)),
        hit = acc.find(a => loose(a) === loose(v));
      ok = !!hit;
      hear = hit || acc[0];
      const main = ALL.filter(x => x.en === q.it.en).map(x => x.de);
      html = ok
        ? main.some(a => exact(a) === exact(v))
          ? ''
          : `Watch the spelling: <b>${main.find(a => loose(a) === loose(v)) || q.it.de}</b>`
        : `Correct answer: <b>${main.join(' / ')}</b>`;
      if (!ok) {
        const m = q.it.de.search(SPL_DE);
        if (m > 0) {
          const head = q.it.de.slice(0, m);
          if (loose(v).startsWith(loose(head))) q.pre = { text: head + (q.it.de[m] === ',' ? ', ' : ' ') };
        }
      }
    } else {
      const de = q.k === 'bde',
        target = de ? q.s.de : clean(q.s.en),
        T = toks(target),
        Ut = placed();
      const same = exact(Ut.join(' ')) === exact(target);
      ok = same || altOrder(Ut, T, de, target);
      hear = q.s.de;
      html = !ok
        ? `Correct answer: <b>${target}</b>`
        : same
          ? de
            ? clean(q.s.en)
            : q.s.de
          : `Also right! Another way to say it: <b>${target}</b>`;
      if (!ok) {
        const p = prePart(Ut, T, bounds(target, !de));
        if (p) {
          const o = q.pre && q.pre.a !== undefined ? q.pre : { a: 0, s: 0 };
          q.pre = { a: Math.max(p.a, o.a), s: Math.max(p.s, o.s || 0) };
          if (q.pre.a + q.pre.s >= T.length) q.pre.s = 0;
        }
      }
    }
    const k = (q.s || q.it).k;
    review(k, ok);
    if (ok) {
      L.q.shift();
      L.done++;
      L.count++;
      if (!q.miss) L.first++;
      P.sc[k] = sc(k) + 1;
      if (L.mode === 'mist') delMist(k);
      if (L.mode === 'rev') {
        const t = fmt(new Date());
        P.rvDay = { d: t, n: (P.rvDay && P.rvDay.d === t ? P.rvDay.n : 0) + 1 };
      }
    } else {
      L.hearts--;
      q.miss = true;
      L.q.push(L.q.shift());
      P.sc[k] = Math.max(0, sc(k) - 1);
      addMist(k, q.k, q.pre);
    }
    save();
    upd();
    fb(ok, html, hear);
  }

  function fb(ok, html, hear) {
    answered = true;
    isReady = false;
    tone(ok);
    $('#Q').classList.add('lock');
    bar.className = 'bar ' + (ok ? 'ok' : 'bad');
    bar.innerHTML = `<div class="wrap barin">${hear ? spk(hear) : ''}<div class="msg" role="status"><b>${ok ? pick(PRAISE) : 'Not quite'}</b>${html ? `<p>${html}</p>` : ''}</div><button class="btn ${ok ? 'g' : 'r'}" id="cont">Continue</button></div>`;
    const c = $('#cont');
    c.onclick = cont;
    c.focus({ preventScroll: true });
  }
  function cont() {
    if (!L) return;
    if (L.hearts <= 0) return fail();
    next();
  }
  function endScreen() {
    answered = false;
    bar.className = 'bar hide';
    const Q = $('#Q');
    Q.classList.remove('lock');
    $('#pg').style.width = '100%';
    $('#hp').parentNode.style.visibility = 'hidden';
    return Q;
  }
  function partBreak() {
    endScreen().innerHTML = `<div class="end"><svg class="burst" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="44" fill="var(--bsoft)"/><path d="M38 61l15 15 30-32" stroke="var(--blue)" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
 <h2>Words done!</h2><p style="color:var(--mut)">Halfway there. Now use those words in sentences.</p><button class="btn wide" id="part2">Start part 2 · Sentences</button></div>`;
  }
  function finish() {
    const xp = 10 + L.first;
    P.xp += xp;
    let lv = L.mode === 'unit' ? lvl(L.ui) : 0;
    if (L.mode === 'unit' && L.stage === lv && lv < 4) {
      P.cr[L.ui] = lv + 1;
      lv++;
    }
    const t = fmt(new Date());
    if (!P.days.includes(t)) P.days.push(t);
    save();
    tone(true);
    const acc = Math.round((100 * L.first) / Math.max(1, L.count)),
      unit = L.mode === 'unit',
      more = unit && lv < 4,
      left = mist(L.ch).length;
    endScreen().innerHTML = `<div class="end"><svg class="burst" viewBox="0 0 120 120" aria-hidden="true"><g fill="#ffc800" opacity=".35">${Array.from({ length: 12 }, (_, i) => `<rect x="57" y="4" width="6" height="18" rx="3" transform="rotate(${i * 30} 60 60)"/>`).join('')}</g><path d="M60 22l11 23 25 3-18 17 5 25-23-12-23 12 5-25-18-17 25-3z" fill="#ffc800" stroke="#e8a700" stroke-width="3" stroke-linejoin="round"/></svg>
 <h2>${acc >= 90 ? 'Ausgezeichnet!' : acc >= 70 ? 'Gut gemacht!' : 'Lesson complete!'}</h2><p style="color:var(--mut)">${unit ? `${U[L.ui].t}: ${lv * 25}% done${lv >= 4 ? ' · circle complete!' : ''}` : L.mode === 'rev' ? (revToday() ? `${revToday()} more to do today. Come back for another round whenever you like.` : revDone() >= DAILY_CAP ? `That's ${DAILY_CAP} reviews today. Done for today!` : 'All reviews done for today!') : left ? `${left} still to fix. Come back to the red circle later.` : 'All mistakes fixed!'}</p>
 <div class="tiles"><div><small>XP</small><b>+${xp}</b></div><div><small>First try</small><b>${acc}%</b></div><div><small>Streak</small><b>${streak()}</b></div></div>
 ${L.mode === 'rev' && revToday() ? '<button class="btn wide" id="rev">Another review round</button>' : ''}${more ? `<button class="btn wide" id="nextl">Next: ${STAGES[lv][0]} (${STAGES[lv][1]})</button>` : ''}
 <button class="btn ${more ? 'alt' : ''} wide" id="home">Back to the path</button></div>`;
  }
  function fail() {
    endScreen().innerHTML = `<div class="end"><svg class="burst" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8.5-5.4-8.5-11.2A4.7 4.7 0 0 1 12 7a4.7 4.7 0 0 1 8.5 2.8C20.5 15.6 12 21 12 21z" fill="var(--line)"/></svg>
 <h2>Out of hearts</h2><p style="color:var(--mut)">No problem: mistakes are how your brain learns.${L.mode === 'unit' && L.part === 1 ? ' Your words part is safe, so only the sentences start again.' : ''}</p>
 <button class="btn wide" id="${L.mode === 'unit' ? 'retry' : 'again'}">Try again</button><button class="btn alt wide" id="home">Back to the path</button></div>`;
  }

  addEventListener('keydown', e => {
    if (!L || !L.q) return;
    const inInput = document.activeElement && document.activeElement.tagName === 'INPUT';
    if (e.key === 'Enter') {
      if (answered && $('#cont')) {
        e.preventDefault();
        cont();
      } else if (isReady) {
        e.preventDefault();
        check();
      }
      return;
    }
    if (!answered && !inInput && /^[1-4]$/.test(e.key)) {
      const b = app.querySelector(`.opts .opt[data-i="${e.key - 1}"]`);
      if (b) b.click();
    }
  });

  if (GATE) gate('loading');
  else home();
  startSync();

  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol))
    navigator.serviceWorker.register('sw.js').catch(() => {});
}
