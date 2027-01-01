const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
let W = 360, H = 640;
function fit() { const r = cv.parentElement.getBoundingClientRect(); if (r.width > 0) { W = cv.width = r.width; H = cv.height = r.height; } }
window.addEventListener('resize', fit); fit();

const HS = [
  { n: 'Archer', col: '#38bdf8', pc: '#fde047', hp: 115, spd: 235, dmg: 26, rt: 0.38, sp: 0 },
  { n: 'Mage', col: '#c084fc', pc: '#e879f9', hp: 100, spd: 210, dmg: 38, rt: 0.55, sp: 45 },
  { n: 'Breaker', col: '#fbbf24', pc: '#fef08a', hp: 170, spd: 200, dmg: 32, rt: 0.46, sp: 22 }
];
const ZN = ['Celestial Sky Islands', 'Bioluminescent Jungle', 'Sunken Atlantis', 'Golden Pharaoh Sands', 'Cosmic Void Rift'];
const BG = ['#1e3a5f', '#0d2b26', '#0c2d48', '#3d2814', '#1b0f2e'];
const SKS = [
  { n: 'Multishot', d: '+1 Extra Shot', fn: p => p.m++ },
  { n: 'Fever Speed', d: '+28% Attack Speed', fn: p => p.rt *= 0.72 },
  { n: 'Brutal Force', d: '+35% Damage', fn: p => p.dmg = Math.round(p.dmg * 1.35) },
  { n: 'Hellfire AoE', d: '+32 Blast Radius', fn: p => p.sp += 32 },
  { n: 'Beast Fury', d: '+50% Dragon & Tiger Speed', fn: () => { if (pet) pet.rt *= 0.65; } }
];

let hi = 0, pi = 0, stg = 1, maxS = 1, mode = 'MENU';
let save = { gold: 0, lv: new Array(1, 1, 1), xp: new Array(0, 0, 0) };
try {
  maxS = parseInt(localStorage.getItem('rb20') || '1', 10) || 1;
  const s = JSON.parse(localStorage.getItem('rb_save'));
  if (s && s.lv) save = s;
} catch (e) {}

function persist() { try { localStorage.setItem('rb_save', JSON.stringify(save)); localStorage.setItem('rb20', String(maxS)); } catch (e) {} }

let wv = 1, maxW = 5, gd = 0, xp = 0, nxp = 45, fev = 0, fon = false, ult = new Array(0, 0), fx = [];
let pl = null, pet = null, ens = [], bls = [], ebls = [], joy = { on: false, sx: 0, sy: 0, dx: 0, dy: 0 };

function heroMult(idx) { return 1 + (save.lv[idx] - 1) * 0.15; }
function rankName(lv) { return lv >= 15 ? 'Mythic' : (lv >= 10 ? 'Legend' : (lv >= 5 ? 'Elite' : 'Novice')); }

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

function buildLevels() {
  updateHeroCard();
  const box = document.getElementById('g-lvl'); box.innerHTML = '';
  for (let i = 1; i <= 20; i++) {
    const b = document.createElement('button'), ok = i <= maxS;
    b.className = 'lvl' + (i === stg ? ' cur' : '') + (ok ? '' : ' lk');
    b.textContent = ok ? i : 'X';
    if (ok) b.onclick = () => { stg = i; buildLevels(); };
    box.appendChild(b);
  }
  const zi = Math.min(4, Math.floor((stg - 1) / 4));
  document.getElementById('lbl-z').textContent = 'Stage ' + stg + '/20 • ' + ZN[zi];
  document.getElementById('btn-go').textContent = 'ENTER STAGE ' + stg;
}

window.pickH = i => { hi = i; [0, 1, 2].forEach(k => document.getElementById('h' + k).classList.toggle('sel', k === i)); updateHeroCard(); };
window.pickP = i => { pi = i; [0, 1].forEach(k => document.getElementById('p' + k).classList.toggle('sel', k === i)); };
window.home = () => { document.getElementById('v-menu').classList.remove('off'); document.getElementById('v-sk').classList.add('off'); document.getElementById('v-end').classList.add('off'); document.getElementById('ults').classList.add('off'); buildLevels(); mode = 'MENU'; };
window.nx = () => { if (stg < 20) stg++; window.play(); };

window.play = () => {
  fit();
  document.getElementById('v-menu').classList.add('off');
  document.getElementById('v-sk').classList.add('off');
  document.getElementById('v-end').classList.add('off');
  document.getElementById('ults').classList.remove('off');
  const h = HS[hi], mult = heroMult(hi);
  wv = 1; maxW = 4 + Math.floor((stg - 1) / 5); gd = 0; xp = 0; nxp = 45; fev = 0; fon = false; ult = new Array(0, 0); fx = [];
  pl = { x: W / 2, y: H * 0.72, r: 16, col: h.col, pc: h.pc, hp: Math.round(h.hp * mult), mhp: Math.round(h.hp * mult), spd: h.spd, dmg: Math.round(h.dmg * mult), rt: h.rt, sp: h.sp, cd: 0, m: 1 };
  pet = { x: W / 2 - 28, y: H * 0.72, t: pi, cd: 0, rt: pi === 0 ? 0.95 : 0.75, dmg: Math.round(h.dmg * mult * 0.65) };
  ens = []; bls = []; ebls = []; joy = { on: false, sx: 0, sy: 0, dx: 0, dy: 0 };
  waveSpawn(1); mode = 'PLAY'; ui();
};

function waveSpawn(w) {
  const dm = Math.pow(1.15, stg - 1);
  if (w === maxW) { const bhp = Math.round((700 + w * 110) * dm); ens.push({ x: W / 2, y: 110, r: 34, hp: bhp, mhp: bhp, spd: 55, t: 'BOSS', cd: 1.3 }); return; }
  const cnt = 4 + w * 2 + Math.floor(stg / 3);
  for (let i = 0; i < cnt; i++) {
    const r = Math.random(); let t = 'GOB', hp = (32 + w * 15) * dm, spd = 80 + w * 4, rad = 14;
    if (w >= 2 && r < 0.32) { t = 'MAG'; hp = (28 + w * 13) * dm; spd = 50; rad = 15; }
    else if (w >= 3 && r > 0.72) { t = 'BRT'; hp = (70 + w * 26) * dm; spd = 55; rad = 20; }
    ens.push({ x: 30 + Math.random() * (W - 60), y: 65 + Math.random() * 130, r: rad, hp: Math.round(hp), mhp: Math.round(hp), spd: spd, t: t, cd: 1 + Math.random() });
  }
}
