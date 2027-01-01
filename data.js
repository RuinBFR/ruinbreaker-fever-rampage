const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
let W = 360, H = 640;
function fit() { const r = cv.parentElement.getBoundingClientRect(); if (r.width > 0) { W = cv.width = r.width; H = cv.height = r.height; } }
window.addEventListener('resize', fit); fit();

const HS = [
  { col: '#38bdf8', pc: '#fde047', hp: 115, spd: 235, dmg: 26, rt: 0.38, sp: 0 },
  { col: '#c084fc', pc: '#e879f9', hp: 100, spd: 210, dmg: 38, rt: 0.55, sp: 45 },
  { col: '#fbbf24', pc: '#fef08a', hp: 170, spd: 200, dmg: 32, rt: 0.46, sp: 22 }
];
const ZN = ['Shattered Bastion', 'Blood Woods', 'Frost Ruins', 'Infernal Forge', 'Abyssal Throne'];
const BG = ['#1e293b', '#14261c', '#17253b', '#291714', '#1f122b'];
const SKS = [
  { n: 'Multishot', d: '+1 Extra Shot', fn: p => p.m++ },
  { n: 'Fever Speed', d: '+28% Attack Speed', fn: p => p.rt *= 0.72 },
  { n: 'Brutal Force', d: '+35% Damage', fn: p => p.dmg = Math.round(p.dmg * 1.35) },
  { n: 'Hellfire AoE', d: '+32 Blast Radius', fn: p => p.sp += 32 },
  { n: 'Blood Leech', d: 'Heal 50% & +30 Max HP', fn: p => { p.mhp += 30; p.hp = Math.min(p.mhp, p.hp + p.mhp * 0.5); } }
];

let hi = 0, stg = 1, maxS = 1, mode = 'MENU';
try { maxS = parseInt(localStorage.getItem('rb20') || '1', 10) || 1; } catch (e) {}
let wv = 1, maxW = 5, gd = 0, xp = 0, nxp = 45, fev = 0, fon = false;
let pl = null, ens = [], bls = [], ebls = [], joy = { on: false, sx: 0, sy: 0, dx: 0, dy: 0 };

function buildLevels() {
  const box = document.getElementById('g-lvl'); box.innerHTML = '';
  for (let i = 1; i <= 20; i++) {
    const b = document.createElement('button'), ok = i <= maxS;
    b.className = 'lvl' + (i === stg ? ' cur' : '') + (ok ? '' : ' lk');
    b.textContent = ok ? i : 'X';
    if (ok) b.onclick = () => { stg = i; buildLevels(); };
    box.appendChild(b);
  }
  const zi = Math.min(4, Math.floor((stg - 1) / 4));
  document.getElementById('lbl-z').textContent = 'Stage ' + stg + '/20 - ' + ZN[zi];
  document.getElementById('btn-go').textContent = 'ENTER STAGE ' + stg;
}

window.pickH = i => { hi = i; for (let k = 0; k < 3; k++) document.getElementById('h' + k).classList.toggle('sel', k === i); };
window.home = () => { document.getElementById('v-menu').classList.remove('off'); document.getElementById('v-sk').classList.add('off'); document.getElementById('v-end').classList.add('off'); buildLevels(); mode = 'MENU'; };
window.nx = () => { if (stg < 20) stg++; window.play(); };

window.play = () => {
  fit();
  document.getElementById('v-menu').classList.add('off');
  document.getElementById('v-sk').classList.add('off');
  document.getElementById('v-end').classList.add('off');
  const h = HS[hi], sb = 1 + (stg - 1) * 0.08;
  wv = 1; maxW = 4 + Math.floor((stg - 1) / 5); gd = 0; xp = 0; nxp = 45; fev = 0; fon = false;
  pl = { x: W / 2, y: H * 0.74, r: 16, col: h.col, pc: h.pc, hp: Math.round(h.hp * sb), mhp: Math.round(h.hp * sb), spd: h.spd, dmg: Math.round(h.dmg * sb), rt: h.rt, sp: h.sp, cd: 0, m: 1 };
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
