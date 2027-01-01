function drawHero(p,t){
  const b=Math.sin(t*9)*2.5,w=Math.cos(t*12)*2;
  ctx.save();ctx.translate(p.x,p.y);
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(0,16,16,7,0,0,6.28);ctx.fill();
  if(fon){const ag=ctx.createRadialGradient(0,0,8,0,0,32);ag.addColorStop(0,'rgba(239,68,68,.6)');ag.addColorStop(1,'rgba(239,68,68,0)');ctx.fillStyle=ag;ctx.beginPath();ctx.arc(0,0,32,0,6.28);ctx.fill();}
  ctx.fillStyle=hi===0?'#991b1b':(hi===1?'#4c1d95':'#b45309');
  ctx.beginPath();ctx.moveTo(-9,-4+b);ctx.quadraticCurveTo(-14,12,-12+w,17);ctx.lineTo(12-w,17);ctx.quadraticCurveTo(14,12,9,-4+b);ctx.fill();
  const tg=ctx.createLinearGradient(-10,-8,10,10);
  if(hi===0){tg.addColorStop(0,'#38bdf8');tg.addColorStop(1,'#1e3a8a');}else if(hi===1){tg.addColorStop(0,'#c084fc');tg.addColorStop(1,'#581c87');}else{tg.addColorStop(0,'#fde047');tg.addColorStop(1,'#b45309');}
  ctx.fillStyle=tg;ctx.beginPath();ctx.roundRect(-10,-6+b,20,17,5);ctx.fill();ctx.strokeStyle='#fef08a';ctx.lineWidth=1.5;ctx.stroke();
  ctx.fillStyle='#fed7aa';ctx.beginPath();ctx.arc(0,-13+b,10,0,6.28);ctx.fill();
  ctx.fillStyle='#0f172a';ctx.fillRect(-5,-14+b,2.5,4);ctx.fillRect(2.5,-14+b,2.5,4);
  ctx.fillStyle='#fff';ctx.fillRect(-4.5,-14+b,1,1.5);ctx.fillRect(3,-14+b,1,1.5);
  if(hi===0){
    ctx.fillStyle='#15803d';ctx.beginPath();ctx.arc(0,-15+b,10.5,3,.14);ctx.fill();
    ctx.strokeStyle='#fbbf24';ctx.lineWidth=3;ctx.beginPath();ctx.arc(11,-2+b,12,-1.2,1.2);ctx.stroke();
    ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(15,-13+b);ctx.lineTo(15,9+b);ctx.stroke();
  }else if(hi===1){
    ctx.fillStyle='#6b21a8';ctx.beginPath();ctx.moveTo(-13,-15+b);ctx.lineTo(0,-32+b);ctx.lineTo(13,-15+b);ctx.fill();
    ctx.fillStyle='#fbbf24';ctx.fillRect(-11,-17+b,22,3);ctx.strokeStyle='#78350f';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(13,12);ctx.lineTo(13,-18+b);ctx.stroke();
    const og=ctx.createRadialGradient(13,-21+b,1,13,-21+b,8);og.addColorStop(0,'#fff');og.addColorStop(.5,'#e879f9');og.addColorStop(1,'rgba(232,121,249,0)');
    ctx.fillStyle=og;ctx.beginPath();ctx.arc(13,-21+b,8,0,6.28);ctx.fill();
  }else{
    ctx.fillStyle='#f59e0b';ctx.beginPath();ctx.arc(0,-15+b,10.5,3.14,0);ctx.fill();
    ctx.fillStyle='#ef4444';ctx.beginPath();ctx.moveTo(0,-25+b);ctx.lineTo(-4,-32+b);ctx.lineTo(4,-32+b);ctx.fill();
    ctx.fillStyle='#f8fafc';ctx.beginPath();ctx.moveTo(11,6+b);ctx.lineTo(11,-22+b);ctx.lineTo(14,-27+b);ctx.lineTo(17,-22+b);ctx.lineTo(17,6+b);ctx.fill();
    ctx.fillStyle='#fbbf24';ctx.fillRect(8,3+b,12,3.5);
  }
  ctx.restore();
}

function drawPet(pt,t){
  if(!pt)return;const b=Math.sin(t*10)*3;
  ctx.save();ctx.translate(pt.x,pt.y);
  if(pt.t===0){
    const fl=Math.sin(t*15)*9;ctx.fillStyle='#991b1b';
    ctx.beginPath();ctx.moveTo(-3,b);ctx.quadraticCurveTo(-18,-14+fl,-22,2+fl);ctx.lineTo(-7,6+b);ctx.fill();
    ctx.beginPath();ctx.moveTo(3,b);ctx.quadraticCurveTo(18,-14+fl,22,2+fl);ctx.lineTo(7,6+b);ctx.fill();
    const dg=ctx.createRadialGradient(-2,-2+b,2,0,b,11);dg.addColorStop(0,'#fde047');dg.addColorStop(.5,'#f97316');dg.addColorStop(1,'#dc2626');
    ctx.fillStyle=dg;ctx.beginPath();ctx.arc(0,b,10,0,6.28);ctx.fill();
    ctx.fillStyle='#fef08a';ctx.beginPath();ctx.moveTo(-5,-8+b);ctx.lineTo(-8,-15+b);ctx.lineTo(-2,-9+b);ctx.fill();
    ctx.beginPath();ctx.moveTo(5,-8+b);ctx.lineTo(8,-15+b);ctx.lineTo(2,-9+b);ctx.fill();
    ctx.fillStyle='#fff';ctx.fillRect(-4,-4+b,2.5,2.5);ctx.fillRect(1.5,-4+b,2.5,2.5);
  }else{
    ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.ellipse(0,11,13,5,0,0,6.28);ctx.fill();
    ctx.fillStyle='#f8fafc';ctx.beginPath();ctx.ellipse(0,b,12,9,0,0,6.28);ctx.fill();
    ctx.fillStyle='#1e293b';ctx.fillRect(-8,-4+b,3,6);ctx.fillRect(5,-4+b,3,6);ctx.fillRect(-2,-8+b,4,3);
    ctx.fillStyle='#38bdf8';ctx.fillRect(-5,-3+b,3,2.5);ctx.fillRect(2,-3+b,3,2.5);
    ctx.fillStyle='#f472b6';ctx.fillRect(-1.5,b,3,2);
  }
  ctx.restore();
}

function drawEnemy(e,t){
  const b=Math.sin(t*8+e.x)*2;ctx.save();ctx.translate(e.x,e.y);
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(0,e.r*.85,e.r*.9,e.r*.35,0,0,6.28);ctx.fill();
  if(e.t==='BOSS'){
    const bg=ctx.createRadialGradient(0,-5,5,0,0,e.r);bg.addColorStop(0,'#ef4444');bg.addColorStop(.7,'#991b1b');bg.addColorStop(1,'#450a0a');
    ctx.fillStyle=bg;ctx.beginPath();ctx.arc(0,b,e.r,0,6.28);ctx.fill();ctx.strokeStyle='#fbbf24';ctx.lineWidth=3;ctx.stroke();
    ctx.fillStyle='#fef08a';ctx.beginPath();ctx.moveTo(-20,-18);ctx.quadraticCurveTo(-38,-32,-32,-44);ctx.lineTo(-12,-25);ctx.fill();
    ctx.beginPath();ctx.moveTo(20,-18);ctx.quadraticCurveTo(38,-32,32,-44);ctx.lineTo(12,-25);ctx.fill();
    ctx.fillStyle='#fef08a';ctx.fillRect(-14,-8+b,8,5);ctx.fillRect(6,-8+b,8,5);
  }else if(e.t==='MAG'){
    ctx.fillStyle='#4c1d95';ctx.beginPath();ctx.moveTo(-14,13);ctx.lineTo(0,-18+b);ctx.lineTo(14,13);ctx.fill();
    ctx.fillStyle='#0f172a';ctx.beginPath();ctx.arc(0,-4+b,7,0,6.28);ctx.fill();
    ctx.fillStyle='#e879f9';ctx.fillRect(-4,-5+b,3,3);ctx.fillRect(1,-5+b,3,3);
  }else if(e.t==='BRT'){
    ctx.fillStyle='#78350f';ctx.beginPath();ctx.roundRect(-17,-15+b,34,30,6);ctx.fill();
    ctx.fillStyle='#64748b';ctx.fillRect(-15,-13+b,30,12);
    ctx.fillStyle='#ef4444';ctx.fillRect(-9,-7+b,6,4);ctx.fillRect(3,-7+b,6,4);
  }else{
    const gg=ctx.createRadialGradient(-3,-3+b,2,0,b,13);gg.addColorStop(0,'#4ade80');gg.addColorStop(1,'#14532d');
    ctx.fillStyle=gg;ctx.beginPath();ctx.arc(0,b,13,0,6.28);ctx.fill();ctx.fillStyle='#22c55e';
    ctx.beginPath();ctx.moveTo(-12,-3+b);ctx.lineTo(-20,-10+b);ctx.lineTo(-10,-9+b);ctx.fill();
    ctx.beginPath();ctx.moveTo(12,-3+b);ctx.lineTo(20,-10+b);ctx.lineTo(10,-9+b);ctx.fill();
    ctx.fillStyle='#fef08a';ctx.fillRect(-6,-3+b,4,3);ctx.fillRect(2,-3+b,4,3);
  }
  const bw=e.t==='BOSS'?50:32;ctx.fillStyle='#0f172a';ctx.fillRect(-bw/2,-e.r-13,bw,5);
  ctx.fillStyle='#ef4444';ctx.fillRect(-bw/2,-e.r-13,bw*Math.max(0,e.hp/e.mhp),5);
  ctx.restore();
}

function drawFortress(t){
  const z=Math.min(4,Math.floor((stg-1)/4));
  ctx.strokeStyle='rgba(255,255,255,.05)';ctx.lineWidth=1;
  for(let x=0;x<W;x+=48){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
  for(let y=0;y<H;y+=48){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  if(z===0){ctx.fillStyle='rgba(255,255,255,.14)';for(let i=0;i<6;i++){const cx=((i*95+t*18)%(W+80))-40;ctx.beginPath();ctx.arc(cx,110+i*75,36,0,6.28);ctx.fill();}ctx.strokeStyle='rgba(253,224,71,.25)';ctx.lineWidth=2;ctx.strokeRect(20,52,W-40,H-145);}
  else if(z===1){for(let i=0;i<14;i++){ctx.fillStyle=i%2?'#2dd4bf':'#a3e635';ctx.beginPath();ctx.arc((i*67)%W,(i*113+Math.sin(t+i)*15)%(H-90),4.5,0,6.28);ctx.fill();}}
  else if(z===2){ctx.strokeStyle='rgba(56,189,248,.28)';ctx.lineWidth=1.5;for(let i=0;i<12;i++){const by=H-90-((t*38+i*65)%(H-120));ctx.beginPath();ctx.arc(30+(i*41)%(W-60),by,5,0,6.28);ctx.stroke();}}
  else if(z===3){ctx.fillStyle='rgba(251,191,36,.16)';ctx.beginPath();ctx.moveTo(W*.15,220);ctx.lineTo(W*.36,110);ctx.lineTo(W*.57,220);ctx.fill();ctx.beginPath();ctx.moveTo(W*.52,265);ctx.lineTo(W*.72,160);ctx.lineTo(W*.92,265);ctx.fill();}
  else{ctx.fillStyle='#fff';for(let i=0;i<24;i++)ctx.fillRect((i*73)%W,(i*97)%(H-90),2,2);ctx.strokeStyle='rgba(217,70,239,.35)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(W/2,H*.38,68+Math.sin(t*4)*8,0,6.28);ctx.stroke();}
  const fy=H-85,wg=ctx.createLinearGradient(0,fy,0,H);wg.addColorStop(0,'#64748b');wg.addColorStop(1,'#1e293b');
  ctx.fillStyle=wg;ctx.fillRect(0,fy,W,85);ctx.fillStyle='#0f172a';for(let x=6;x<W;x+=26)ctx.fillRect(x,fy-6,15,9);
  [44,W-44].forEach(cx=>{ctx.fillStyle='#92400e';ctx.beginPath();ctx.roundRect(cx-13,fy+4,26,16,4);ctx.fill();ctx.fillStyle='#1e293b';ctx.fillRect(cx-6,fy-14,12,20);ctx.strokeStyle='#fbbf24';ctx.lineWidth=1.5;ctx.strokeRect(cx-6,fy-14,12,20);});
  const g=ctx.createRadialGradient(W/2,fy+12,4,W/2,fy+12,62);g.addColorStop(0,'rgba(254,240,138,.95)');g.addColorStop(.5,'rgba(245,158,11,.4)');g.addColorStop(1,'rgba(245,158,11,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(W/2,fy+12,62,0,6.28);ctx.fill();
  const tg=ctx.createLinearGradient(W/2-22,fy,W/2+22,fy);tg.addColorStop(0,'#b45309');tg.addColorStop(.5,'#fbbf24');tg.addColorStop(1,'#b45309');
  ctx.fillStyle=tg;ctx.fillRect(W/2-22,fy-10,44,56);
  ctx.fillStyle='#fde047';ctx.beginPath();ctx.moveTo(W/2-28,fy-10);ctx.lineTo(W/2,fy-36);ctx.lineTo(W/2+28,fy-10);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(W/2,fy+8,8+Math.sin(t*6)*2,0,6.28);ctx.fill();
}
