const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
let W = 360, H = 640;
function fit() { const r = cv.parentElement.getBoundingClientRect(); if (r.width > 0) { W = cv.width = r.width; H = cv.height = r.height; } }
window.addEventListener('resize', fit); fit();

const HS = [
  { n: 'Archer', col: '#38bdf8', pc: '#fde047', hp: 105, spd: 235, dmg: 24, rt: 0.40, sp: 0 },
  { n: 'Mage', col: '#c084fc', pc: '#e879f9', hp: 90, spd: 210, dmg: 35, rt: 0.58, sp: 42 },
  { n: 'Breaker', col: '#fbbf24', pc: '#fef08a', hp: 155, spd: 205, dmg: 30, rt: 0.48, sp: 20 }
];
const ZN = [
  'Celestial Sky Islands', 'Bioluminescent Jungle', 'Sunken Atlantis', 'Golden Pharaoh Sands',
  'Infernal Magma Core', 'Frozen Obsidian Peaks', 'Cursed Necropolis', 'Cosmic Void Throne'
];
const SKS = [
  { n: 'Multishot', d: '+1 Extra Shot', fn: p => p.m++ },
  { n: 'Fever Speed', d: '+25% Attack Speed', fn: p => p.rt *= 0.75 },
  { n: 'Brutal Force', d: '+30% Damage', fn: p => p.dmg = Math.round(p.dmg * 1.30) },
  { n: 'Hellfire AoE', d: '+30 Blast Radius', fn: p => p.sp += 30 },
  { n: 'Beast Fury', d: '+45% Dragon & Tiger Speed', fn: () => { if (pet) pet.rt *= 0.68; } }
];

let hi = 0, pi = 0, stg = 1, maxS = 1, mode = 'MENU';
let save = { gold: 0, lv: new Array(1, 1, 1), xp: new Array(0, 0, 0) };
try {
  maxS = parseInt(localStorage.getItem('rb72') || '1', 10) || 1;
  const s = JSON.parse(localStorage.getItem('rb_save'));
  if (s && s.lv) save = s;
} catch (e) {}

function persist() { try { localStorage.setItem('rb_save', JSON.stringify(save)); localStorage.setItem('rb72', String(maxS)); } catch (e) {} }

let wv = 1, maxW = 5, gd = 0, xp = 0, nxp = 50, fev = 0, fon = false, ult = new Array(0, 0), fx = [];
let pl = null, pet = null, ens = [], bls = [], ebls = [], joy = { on: false, sx: 0, sy: 0, dx: 0, dy: 0 };

function heroMult(idx) { return 1 + (save.lv[idx] - 1) * 0.16; }
function rankName(lv) { return lv >= 25 ? 'Godlike' : (lv >= 15 ? 'Mythic' : (lv >= 8 ? 'Elite' : 'Novice')); }

function updateHeroCard() {
  const mg = document.getElementById('m-gold'); if (!mg) return;
  mg.textContent = 'Bank Gold: ' + save.gold;
  [0, 1, 2].forEach(k => { const el = document.getElementById('hl' + k); if (el) el.textContent = 'Lv.' + save.lv[k]; });
  const lv = save.lv[hi], curXp = save.xp[hi], reqXp = lv * 100, mult = heroMult(hi), base = HS[hi];
  document.getElementById('h-title').textContent = base.n + ' Lv.' + lv + ' (' + rankName(lv) + ')';
  document.getElementById('h-xptxt').textContent = 'EXP: ' + curXp + '/' + reqXp;
  document.getElementById('h-xpbar').style.width = Math.min(100, (curXp / reqXp) * 100) + '%';
  document.getElementById('h-stats').textContent = 'HP: ' + Math.round(base.hp * mult) + ' | ATK: ' + Math.round(base.dmg * mult);
  const cost = lv * 100, btn = document.getElementById('btn-upg');
  btn.textContent = 'TRAIN & UPGRADE (' + cost + ' Gold)';
  btn.style.opacity = save.gold >= cost ? '1' : '0.5';
}

window.upgradeHero = () => {
  const cost = save.lv[hi] * 100;
  if (save.gold >= cost) { save.gold -= cost; save.lv[hi]++; if (window.SFX) SFX.lvl(); persist(); updateHeroCard(); }
};

window.chStg = d => {
  const ns = stg + d;
  if (ns >= 1 && ns <= maxS) { stg = ns; buildLevels(); }
};

function buildLevels() {
  updateHeroCard();
  if (!document.getElementById('lbl-sub')) {
    const oldG = document.getElementById('g-lvl'); if (oldG) oldG.remove();
    const oldL = document.getElementById('lbl-z'); if (oldL) oldL.remove();
    const nav = document.createElement('div');
    nav.style.cssText = 'display:flex;align-items:center;justify-content:space-between;width:100%;background:#1e293b;border:1px solid #ef4444;border-radius:10px;padding:6px 10px;margin:6px 0 10px';
    nav.innerHTML = '<button id="s-prev" onclick="chStg(-1)" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:6px 14px;font-weight:bold;font-size:16px">◀</button><div><div id="lbl-z" style="font-size:12px;font-weight:bold;color:#fbbf24"></div><div id="lbl-sub" style="font-size:10px;color:#94a3b8"></div></div><button id="s-next" onclick="chStg(1)" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:6px 14px;font-weight:bold;font-size:16px">▶</button>';
    const btnGo = document.getElementById('btn-go');
    btnGo.parentNode.insertBefore(nav, btnGo);
  }
  const zi = Math.min(7, Math.floor((stg - 1) / 9));
  const tier = stg <= 15 ? 'Hard' : (stg <= 35 ? 'Brutal' : (stg <= 55 ? 'Nightmare' : 'Hell'));
  document.getElementById('lbl-z').textContent = 'Stage ' + stg + ' / 72 (Max: ' + maxS + ')';
  document.getElementById('lbl-sub').textContent = ZN[zi] + ' • ' + tier;
  document.getElementById('btn-go').textContent = 'ENTER STAGE ' + stg;
  document.getElementById('s-prev').disabled = stg <= 1;
  document.getElementById('s-next').disabled = stg >= maxS;
}

window.pickH = i => { hi = i; [0, 1, 2].forEach(k => document.getElementById('h' + k).classList.toggle('sel', k === i)); updateHeroCard(); };
window.pickP = i => { pi = i; [0, 1].forEach(k => document.getElementById('p' + k).classList.toggle('sel', k === i)); };
window.home = () => { document.getElementById('v-menu').classList.remove('off'); document.getElementById('v-sk').classList.add('off'); document.getElementById('v-end').classList.add('off'); document.getElementById('ults').classList.add('off'); buildLevels(); mode = 'MENU'; };
window.nx = () => { if (stg < 72) stg++; window.play(); };

window.play = () => {
  fit();
  document.getElementById('v-menu').classList.add('off');
  document.getElementById('v-sk').classList.add('off');
  document.getElementById('v-end').classList.add('off');
  document.getElementById('ults').classList.remove('off');
  const h = HS[hi], mult = heroMult(hi);
  wv = 1; maxW = 5 + Math.floor((stg - 1) / 12); gd = 0; xp = 0; nxp = 50; fev = 0; fon = false; ult = new Array(0, 0); fx = [];
  pl = { x: W / 2, y: H * 0.74, r: 16, col: h.col, pc: h.pc, hp: Math.round(h.hp * mult), mhp: Math.round(h.hp * mult), spd: h.spd, dmg: Math.round(h.dmg * mult), rt: h.rt, sp: h.sp, cd: 0, m: 1 };
  pet = { x: W / 2 - 28, y: H * 0.74, t: pi, cd: 0, rt: pi === 0 ? 1.0 : 0.8, dmg: Math.round(h.dmg * mult * 0.6) };
  ens = []; bls = []; ebls = []; joy = { on: false, sx: 0, sy: 0, dx: 0, dy: 0 };
  waveSpawn(1); mode = 'PLAY'; ui();
};

function waveSpawn(w) {
  const dm = Math.pow(1.13, stg - 1);
  if (w === maxW) {
    const bhp = Math.round((1050 + w * 200) * dm);
    const bStyle = stg % 3;
    ens.push({ x: W / 2, y: 110, r: 35, hp: bhp, mhp: bhp, spd: Math.min(110, 60 + stg * 0.7), t: 'BOSS', cd: 1.0, bs: bStyle, ang: 0 });
    return;
  }
  const cnt = 6 + w * 2 + Math.floor(stg / 4);
  for (let i = 0; i < cnt; i++) {
    const r = Math.random();
    let t = 'GOB', hp = (42 + w * 18) * dm, spd = Math.min(175, 95 + w * 6 + stg * 1.1), rad = 14;
    if (r < 0.22) { t = 'MAG'; hp = (36 + w * 15) * dm; spd = Math.min(110, 62 + stg * 0.7); rad = 15; }
    else if (r < 0.38 && (w >= 2 || stg >= 2)) { t = 'ASSN'; hp = (32 + w * 12) * dm; spd = Math.min(195, 115 + stg * 1.2); rad = 13; }
    else if (r < 0.52 && (w >= 2 || stg >= 3)) { t = 'BOMB'; hp = (28 + w * 10) * dm; spd = Math.min(185, 110 + stg * 1.1); rad = 13; }
    else if (r < 0.64 && (w >= 3 || stg >= 4)) { t = 'SNIP'; hp = (38 + w * 14) * dm; spd = 45; rad = 15; }
    else if (r < 0.74 && (w >= 3 || stg >= 5)) { t = 'NECR'; hp = (55 + w * 20) * dm; spd = 40; rad = 16; }
    else if (r > 0.84 && (w >= 2 || stg >= 2)) { t = 'BRT'; hp = (95 + w * 35) * dm; spd = Math.min(125, 68 + stg * 0.8); rad = 20; }
    ens.push({ x: 25 + Math.random() * (W - 50), y: 55 + Math.random() * 145, r: rad, hp: Math.round(hp), mhp: Math.round(hp), spd: spd, t: t, cd: 0.8 + Math.random() * 1.2, aim: 0 });
  }
}
