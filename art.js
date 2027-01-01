function drawHero(p, t) {
  const b = Math.sin(t * 8) * 2;
  ctx.save(); ctx.translate(p.x, p.y);
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.ellipse(0, 14, 14, 6, 0, 0, 6.28); ctx.fill();
  ctx.fillStyle = hi === 0 ? '#1d4ed8' : (hi === 1 ? '#6b21a8' : '#b45309');
  ctx.beginPath(); ctx.moveTo(-11, 10); ctx.lineTo(-8, -6 + b); ctx.lineTo(8, -6 + b); ctx.lineTo(11, 10); ctx.fill();
  ctx.fillStyle = '#fed7aa'; ctx.beginPath(); ctx.arc(0, -11 + b, 8, 0, 6.28); ctx.fill();
  ctx.fillStyle = hi === 0 ? '#15803d' : (hi === 1 ? '#581c87' : '#fbbf24');
  ctx.beginPath(); ctx.arc(0, -13 + b, 8.5, 3.14, 0); ctx.fill();
  if (hi === 0) { ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(10, -2 + b, 11, -1.2, 1.2); ctx.stroke(); }
  else if (hi === 1) { ctx.strokeStyle = '#92400e'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(11, 10); ctx.lineTo(11, -16 + b); ctx.stroke(); ctx.fillStyle = '#e879f9'; ctx.beginPath(); ctx.arc(11, -18 + b, 4.5, 0, 6.28); ctx.fill(); }
  else { ctx.fillStyle = '#e2e8f0'; ctx.fillRect(10, -18 + b, 4, 22); ctx.fillStyle = '#fbbf24'; ctx.fillRect(6, -4 + b, 12, 3); }
  if (fon) { ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 22 + Math.sin(t * 15) * 3, 0, 6.28); ctx.stroke(); }
  ctx.restore();
}

function drawEnemy(e, t) {
  const b = Math.sin(t * 7 + e.x) * 2;
  ctx.save(); ctx.translate(e.x, e.y);
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.ellipse(0, e.r * 0.8, e.r * 0.85, e.r * 0.35, 0, 0, 6.28); ctx.fill();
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
  ctx.fillStyle = '#475569'; ctx.fillRect(0, H - 52, W, 52);
  ctx.fillStyle = '#1e293b'; for (let x = 8; x < W; x += 28) ctx.fillRect(x, H - 56, 16, 8);
  [45, W - 45].forEach(cx => { ctx.fillStyle = '#78350f'; ctx.fillRect(cx - 12, H - 46, 24, 16); ctx.fillStyle = '#0f172a'; ctx.fillRect(cx - 5, H - 62, 10, 20); });
  const g = ctx.createRadialGradient(W / 2, H - 30, 5, W / 2, H - 30, 55);
  g.addColorStop(0, 'rgba(254,240,138,0.8)'); g.addColorStop(1, 'rgba(245,158,11,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(W / 2, H - 30, 55, 0, 6.28); ctx.fill();
  ctx.fillStyle = '#d97706'; ctx.fillRect(W / 2 - 22, H - 58, 44, 58);
  ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.moveTo(W / 2 - 26, H - 58); ctx.lineTo(W / 2, H - 82); ctx.lineTo(W / 2 + 26, H - 58); ctx.fill();
  ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(W / 2, H - 42, 8 + Math.sin(t * 5) * 2, 0, 6.28); ctx.fill();
}
