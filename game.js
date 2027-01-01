const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');
let W = 360, H = 640;

function fit() {
  const r = cv.parentElement.getBoundingClientRect();
  if (r.width > 0 && r.height > 0) { W = cv.width = r.width; H = cv.height = r.height; }
}
window.addEventListener('resize', fit);
fit();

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
  const box = document.getElementById('g-lvl');
  box.innerHTML = '';
  for (let i = 1; i <= 20; i++) {
    const b = document.createElement('button');
    const ok = i <= maxS;
    b.className = 'lvl' + (i === stg ? ' cur' : '') + (ok ? '' : ' lk');
    b.textContent = ok ? i : 'X';
    if (ok) b.onclick = () => { stg = i; buildLevels(); };
    box.appendChild(b);
  }
  const zi = Math.min(4, Math.floor((stg - 1) / 4));
  document.getElementById('lbl-z').textContent = 'Stage ' + stg + '/20 - ' + ZN[zi];
  document.getElementById('btn-go').textContent = 'ENTER STAGE ' + stg;
}

window.pickH = function(i) {
  hi = i;
  for (let k = 0; k < 3; k++) document.getElementById('h' + k).classList.toggle('sel', k === i);
};

window.home = function() {
  document.getElementById('v-menu').classList.remove('off');
  document.getElementById('v-sk').classList.add('off');
  document.getElementById('v-end').classList.add('off');
  buildLevels();
  mode = 'MENU';
};

window.nx = function() { if (stg < 20) stg++; window.play(); };

window.play = function() {
  fit();
  document.getElementById('v-menu').classList.add('off');
  document.getElementById('v-sk').classList.add('off');
  document.getElementById('v-end').classList.add('off');
  const h = HS[hi], sb = 1 + (stg - 1) * 0.08;
  wv = 1; maxW = 4 + Math.floor((stg - 1) / 5);
  gd = 0; xp = 0; nxp = 45; fev = 0; fon = false;
  pl = { x: W / 2, y: H * 0.74, r: 16, col: h.col, pc: h.pc, hp: Math.round(h.hp * sb), mhp: Math.round(h.hp * sb), spd: h.spd, dmg: Math.round(h.dmg * sb), rt: h.rt, sp: h.sp, cd: 0, m: 1 };
  ens = []; bls = []; ebls = [];
  joy = { on: false, sx: 0, sy: 0, dx: 0, dy: 0 };
  waveSpawn(1);
  mode = 'PLAY';
  ui();
};

function waveSpawn(w) {
  const dm = Math.pow(1.15, stg - 1);
  if (w === maxW) {
    const bhp = Math.round((700 + w * 110) * dm);
    ens.push({ x: W / 2, y: 110, r: 34, hp: bhp, mhp: bhp, spd: 55, t: 'BOSS', cd: 1.3 });
    return;
  }
  const cnt = 4 + w * 2 + Math.floor(stg / 3);
  for (let i = 0; i < cnt; i++) {
    const r = Math.random();
    let t = 'GOB', hp = (32 + w * 15) * dm, spd = 80 + w * 4, rad = 14;
    if (w >= 2 && r < 0.32) { t = 'MAG'; hp = (28 + w * 13) * dm; spd = 50; rad = 15; }
    else if (w >= 3 && r > 0.72) { t = 'BRT'; hp = (70 + w * 26) * dm; spd = 55; rad = 20; }
    ens.push({ x: 30 + Math.random() * (W - 60), y: 65 + Math.random() * 130, r: rad, hp: Math.round(hp), mhp: Math.round(hp), spd: spd, t: t, cd: 1 + Math.random() });
  }
}

function ui() {
  document.getElementById('t-stg').textContent = 'Stage ' + stg + '/20';
  document.getElementById('t-wv').textContent = wv === maxW ? 'BOSS!' : 'W ' + wv + '/' + maxW;
  document.getElementById('t-hp').textContent = 'HP ' + Math.ceil(pl.hp) + '/' + pl.mhp;
  document.getElementById('t-gd').textContent = gd;
  document.getElementById('bar').style.width = Math.min(100, fev) + '%';
}

function skillUp() {
  mode = 'SKILL';
  const box = document.getElementById('sk-box');
  box.innerHTML = '';
  SKS.slice().sort(() => 0.5 - Math.random()).slice(0, 3).forEach(s => {
    const d = document.createElement('div');
    d.className = 'sk';
    d.innerHTML = '<b style="color:#fbbf24">' + s.n + '</b><div style="font-size:12px">' + s.d + '</div>';
    d.onclick = () => { s.fn(pl); ui(); document.getElementById('v-sk').classList.add('off'); mode = 'PLAY'; };
    box.appendChild(d);
  });
  document.getElementById('v-sk').classList.remove('off');
}

function finish(win) {
  mode = 'END';
  const eh = document.getElementById('end-h'), bn = document.getElementById('btn-nx');
  if (win) {
    if (stg === maxS && maxS < 20) { maxS++; try { localStorage.setItem('rb20', String(maxS)); } catch (e) {} }
    eh.textContent = 'STAGE ' + stg + ' CLEARED!'; eh.style.color = '#fbbf24';
    bn.classList.toggle('off', stg >= 20); bn.textContent = 'NEXT: STAGE ' + (stg + 1); bn.onclick = window.nx;
  } else {
    eh.textContent = 'DEFEATED'; eh.style.color = '#f87171';
    bn.classList.remove('off'); bn.textContent = 'RETRY STAGE ' + stg; bn.onclick = window.play;
  }
  document.getElementById('end-p').textContent = 'Gold earned: ' + gd;
  document.getElementById('v-end').classList.remove('off');
}

function jStart(x, y) { if (mode === 'PLAY') joy = { on: true, sx: x, sy: y, dx: 0, dy: 0 }; }
function jMove(x, y) {
  if (!joy.on) return;
  const vx = x - joy.sx, vy = y - joy.sy, d = Math.hypot(vx, vy);
  if (d > 5) { const m = 42, cl = Math.min(d, m); joy.dx = (vx / d) * (cl / m); joy.dy = (vy / d) * (cl / m); }
  else { joy.dx = 0; joy.dy = 0; }
}
function jEnd() { joy.on = false; joy.dx = 0; joy.dy = 0; }

cv.addEventListener('touchstart', e => { const t = e.touches[0], r = cv.getBoundingClientRect(); jStart(t.clientX - r.left, t.clientY - r.top); });
cv.addEventListener('touchmove', e => { e.preventDefault(); const t = e.touches[0], r = cv.getBoundingClientRect(); jMove(t.clientX - r.left, t.clientY - r.top); }, { passive: false });
cv.addEventListener('touchend', jEnd);
cv.addEventListener('mousedown', e => { const r = cv.getBoundingClientRect(); jStart(e.clientX - r.left, e.clientY - r.top); });
window.addEventListener('mousemove', e => { const r = cv.getBoundingClientRect(); jMove(e.clientX - r.left, e.clientY - r.top); });
window.addEventListener('mouseup', jEnd);

let last = performance.now();
function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (mode === 'PLAY' && pl) {
    if (fon) { fev -= 16 * dt; if (fev <= 0) { fev = 0; fon = false; } ui(); }
    const mv = Math.hypot(joy.dx, joy.dy) > 0.1;
    pl.x = Math.max(20, Math.min(W - 20, pl.x + joy.dx * pl.spd * dt));
    pl.y = Math.max(55, Math.min(H - 60, pl.y + joy.dy * pl.spd * dt));
    pl.cd -= dt;
    if (!mv && pl.cd <= 0 && ens.length > 0) {
      let tg = ens[0];
      for (let i = 1; i < ens.length; i++) if (Math.hypot(ens[i].x - pl.x, ens[i].y - pl.y) < Math.hypot(tg.x - pl.x, tg.y - pl.y)) tg = ens[i];
      const ba = Math.atan2(tg.y - pl.y, tg.x - pl.x);
      for (let i = 0; i < pl.m; i++) {
        const a = ba + (i - (pl.m - 1) / 2) * 0.14;
        bls.push({ x: pl.x, y: pl.y, vx: Math.cos(a) * 480, vy: Math.sin(a) * 480, dmg: fon ? Math.round(pl.dmg * 1.3) : pl.dmg, sp: pl.sp, col: fon ? '#ef4444' : pl.pc });
      }
      pl.cd = fon ? pl.rt * 0.5 : pl.rt;
    }
    for (let i = bls.length - 1; i >= 0; i--) {
      const b = bls[i]; b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < 0 || b.x > W || b.y < 0 || b.y > H) { bls.splice(i, 1); continue; }
      for (let j = ens.length - 1; j >= 0; j--) {
        const e = ens[j];
        if (Math.hypot(b.x - e.x, b.y - e.y) < e.r + 6) {
          if (b.sp > 0) ens.forEach(o => { if (Math.hypot(b.x - o.x, b.y - o.y) <= b.sp) o.hp -= b.dmg * 0.7; });
          else e.hp -= b.dmg;
          bls.splice(i, 1); break;
        }
      }
    }
    for (let j = ens.length - 1; j >= 0; j--) {
      const e = ens[j];
      if (e.hp <= 0) {
        gd += (e.t === 'BOSS' ? 200 : 15) * stg; xp += e.t === 'BOSS' ? 120 : 22;
        if (!fon) { fev = Math.min(100, fev + 18); if (fev >= 100) fon = true; }
        ens.splice(j, 1); ui();
        if (xp >= nxp) { xp -= nxp; nxp = Math.round(nxp * 1.42); skillUp(); }
      }
    }
    ens.forEach(e => {
      const a = Math.atan2(pl.y - e.y, pl.x - e.x);
      e.x += Math.cos(a) * e.spd * dt; e.y += Math.sin(a) * e.spd * dt;
      if (Math.hypot(pl.x - e.x, pl.y - e.y) < pl.r + e.r) { pl.hp -= 24 * dt; ui(); if (pl.hp <= 0) finish(false); }
      if (e.t === 'MAG' || e.t === 'BOSS') {
        e.cd -= dt;
        if (e.cd <= 0) {
          const cnt = e.t === 'BOSS' ? 3 : 1;
          for (let k = 0; k < cnt; k++) { const ag = a + (k - (cnt - 1) / 2) * 0.25; ebls.push({ x: e.x, y: e.y, vx: Math.cos(ag) * 210, vy: Math.sin(ag) * 210 }); }
          e.cd = e.t === 'BOSS' ? 1.5 : 2.2;
        }
      }
    });
    for (let i = ebls.length - 1; i >= 0; i--) {
      const eb = ebls[i]; eb.x += eb.vx * dt; eb.y += eb.vy * dt;
      if (eb.x < 0 || eb.x > W || eb.y < 0 || eb.y > H) { ebls.splice(i, 1); continue; }
      if (Math.hypot(eb.x - pl.x, eb.y - pl.y) < pl.r + 6) { pl.hp -= 14; ebls.splice(i, 1); ui(); if (pl.hp <= 0) finish(false); }
    }
    if (ens.length === 0 && mode === 'PLAY') { if (wv < maxW) { wv++; waveSpawn(wv); ui(); } else finish(true); }
  }
  const zi = Math.min(4, Math.floor((stg - 1) / 4));
  ctx.fillStyle = fon ? '#2a1215' : BG[zi]; ctx.fillRect(0, 0, W, H);
