function drawHero(p, t) {
  const b = Math.sin(t * 8) * 2.5;
  ctx.save(); ctx.translate(p.x, p.y);
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.ellipse(0, 14, 15, 6, 0, 0, 6.28); ctx.fill();
  ctx.fillStyle = hi === 0 ? '#1d4ed8' : (hi === 1 ? '#6b21a8' : '#b45309');
  ctx.beginPath(); ctx.moveTo(-11, 10); ctx.lineTo(-8, -6 + b); ctx.lineTo(8, -6 + b); ctx.lineTo(11, 10); ctx.fill();
  ctx.fillStyle = '#fed7aa'; ctx.beginPath(); ctx.arc(0, -11 + b, 8, 0, 6.28); ctx.fill();
  ctx.fillStyle = hi === 0 ? '#15803d' : (hi === 1 ? '#581c87' : '#fbbf24');
  ctx.beginPath(); ctx.arc(0, -13 + b, 8.5, 3.14, 0); ctx.fill();
  if (hi === 0) { ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(10, -2 + b, 11, -1.2, 1.2); ctx.stroke(); }
  else if (hi === 1) { ctx.strokeStyle = '#92400e'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(11, 10); ctx.lineTo(11, -16 + b); ctx.stroke(); ctx.fillStyle = '#e879f9'; ctx.beginPath(); ctx.arc(11, -18 + b, 4.5, 0, 6.28); ctx.fill(); }
  else { ctx.fillStyle = '#e2e8f0'; ctx.fillRect(10, -18 + b, 4, 22); ctx.fillStyle = '#fbbf24'; ctx.fillRect(6, -4 + b, 12, 3); }
  if (fon) { ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, 23 + Math.sin(t * 15) * 3, 0, 6.28); ctx.stroke(); }
  ctx.restore();
}

function drawEnemy(e, t) {
  const b = Math.sin(t * 7 + e.x) * 2;
  ctx.save(); ctx.translate(e.x, e.y);
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.ellipse(0, e.r * 0.8, e.r * 0.85, e.r * 0.35, 0, 0, 6.28); ctx.fill();
  if (e.t === 'BOSS') {
    ctx.fillStyle = '#7f1d1d'; ctx.beginPath(); ctx.arc(0, b, e.r, 0, 6.28); ctx.fill();
    ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(0, -4 + b, e.r * 0.75, 0, 6.28); ctx.fill();
    ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.moveTo(-22, -16); ctx.lineTo(-34, -36); ctx.lineTo(-10, -24); ctx.fill();
    ctx.beginPath(); ctx.moveTo(22, -16); ctx.lineTo(34, -36); ctx.lineTo(10, -24); ctx.fill();
    ctx.fillStyle = '#fde047'; ctx.fillRect(-12, -8 + b, 7, 5); ctx.fillRect(5, -8 + b, 7, 5);
  } else if (e.t === 'MAG') {
    ctx.fillStyle = '#581c87'; ctx.beginPath(); ctx.moveTo(-13, 12); ctx.lineTo(0, -16 + b); ctx.lineTo(13, 12); ctx.fill();
    ctx.fillStyle = '#c084fc'; ctx.beginPath(); ctx.arc(0, -4 + b, 6, 0, 6.28); ctx.fill();
  } else if (e.t === 'BRT') {
    ctx.fillStyle = '#78350f'; ctx.fillRect(-16, -14 + b, 32, 28);
    ctx.fillStyle = '#94a3b8'; ctx.fillRect(-14, -12 + b, 28, 10);
    ctx.fillStyle = '#ef4444'; ctx.fillRect(-8, -7 + b, 5, 4); ctx.fillRect(3, -7 + b, 5, 4);
  } else {
    ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.arc(0, b, 12, 0, 6.28); ctx.fill();
    ctx.fillStyle = '#4ade80'; ctx.beginPath(); ctx.moveTo(-12, -4 + b); ctx.lineTo(-18, -10 + b); ctx.lineTo(-9, -9 + b); ctx.fill();
    ctx.beginPath(); ctx.moveTo(12, -4 + b); ctx.lineTo(18, -10 + b); ctx.lineTo(9, -9 + b); ctx.fill();
    ctx.fillStyle = '#fef08a'; ctx.fillRect(-6, -3 + b, 4, 3); ctx.fillRect(2, -3 + b, 4, 3);
  }
  ctx.fillStyle = '#0f172a'; ctx.fillRect(-16, -e.r - 12, 32, 5);
  ctx.fillStyle = '#ef4444'; ctx.fillRect(-16, -e.r - 12, 32 * Math.max(0, e.hp / e.mhp), 5);
  ctx.restore();
}

function drawFortress(t) {
  const z = Math.min(4, Math.floor((stg - 1) / 4));
  // 1. Stone / Theme Tiles
  ctx.strokeStyle = z === 2 ? 'rgba(186,230,253,0.1)' : (z === 3 ? 'rgba(251,146,60,0.12)' : 'rgba(255,255,255,0.06)');
  ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 44) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y < H; y += 44) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

  // 2. Biome Side Borders & Props
  if (z === 0) { // Shattered Bastion: side walls + torches
    ctx.fillStyle = '#334155'; ctx.fillRect(0, 0, 14, H); ctx.fillRect(W - 14, 0, 14, H);
    [140, 320, 500].forEach(y => { if (y < H - 90) { ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(14, y, 5 + Math.sin(t * 12 + y), 0, 6.28); ctx.fill(); ctx.beginPath(); ctx.arc(W - 14, y, 5 + Math.cos(t * 12 + y), 0, 6.28); ctx.fill(); } });
  } else if (z === 1) { // Blood Woods: dark trees
    ctx.fillStyle = '#064e3b';
    for (let y = 50; y < H - 80; y += 85) { ctx.beginPath(); ctx.arc(8, y, 22, 0, 6.28); ctx.fill(); ctx.beginPath(); ctx.arc(W - 8, y + 35, 22, 0, 6.28); ctx.fill(); }
  } else if (z === 2) { // Frost Ruins: ice crystals
    ctx.fillStyle = '#38bdf8';
    for (let y = 70; y < H - 90; y += 110) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(18, y + 12); ctx.lineTo(0, y + 24); ctx.fill(); ctx.beginPath(); ctx.moveTo(W, y + 40); ctx.lineTo(W - 18, y + 52); ctx.lineTo(W, y + 64); ctx.fill(); }
  } else if (z === 3) { // Infernal Forge: lava rivers on sides
    ctx.fillStyle = '#ea580c'; ctx.fillRect(0, 0, 16, H); ctx.fillRect(W - 16, 0, 16, H);
    ctx.fillStyle = '#facc15'; ctx.fillRect(4, 0, 6, H); ctx.fillRect(W - 10, 0, 6, H);
  } else { // Abyssal Throne: magic ritual circle in center
    ctx.strokeStyle = 'rgba(192,132,252,0.22)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(W / 2, H * 0.42, 85, 0, 6.28); ctx.stroke();
    ctx.beginPath(); ctx.arc(W / 2, H * 0.42, 55, 0, 6.28); ctx.stroke();
  }

  // 3. Bottom Fortress Wall, Cannons & Sacred Golden Tower (raised so visible above browser bar)
  const fy = H - 85;
  ctx.fillStyle = '#475569'; ctx.fillRect(0, fy, W, 85);
  ctx.fillStyle = '#1e293b'; for (let x = 8; x < W; x += 28) ctx.fillRect(x, fy - 5, 16, 8);
  [46, W - 46].forEach(cx => { ctx.fillStyle = '#78350f'; ctx.fillRect(cx - 12, fy + 4, 24, 15); ctx.fillStyle = '#0f172a'; ctx.fillRect(cx - 5, fy - 12, 10, 18); });
  const g = ctx.createRadialGradient(W / 2, fy + 15, 5, W / 2, fy + 15, 55);
  g.addColorStop(0, 'rgba(254,240,138,0.85)'); g.addColorStop(1, 'rgba(245,158,11,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(W / 2, fy + 15, 55, 0, 6.28); ctx.fill();
  ctx.fillStyle = '#d97706'; ctx.fillRect(W / 2 - 22, fy - 8, 44, 52);
  ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.moveTo(W / 2 - 26, fy - 8); ctx.lineTo(W / 2, fy - 32); ctx.lineTo(W / 2 + 26, fy - 8); ctx.fill();
  ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(W / 2, fy + 8, 8 + Math.sin(t * 5) * 2, 0, 6.28); ctx.fill();
}
