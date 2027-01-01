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
  }else if(hi===1){
    ctx.fillStyle='#6b21a8';ctx.beginPath();ctx.moveTo(-13,-15+b);ctx.lineTo(0,-32+b);ctx.lineTo(13,-15+b);ctx.fill();
    ctx.fillStyle='#fbbf24';ctx.fillRect(-11,-17+b,22,3);ctx.strokeStyle='#78350f';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(13,12);ctx.lineTo(13,-18+b);ctx.stroke();
    ctx.fillStyle='#e879f9';ctx.beginPath();ctx.arc(13,-21+b,5,0,6.28);ctx.fill();
  }else{
    ctx.fillStyle='#f59e0b';ctx.beginPath();ctx.arc(0,-15+b,10.5,3.14,0);ctx.fill();
    ctx.fillStyle='#f8fafc';ctx.beginPath();ctx.moveTo(11,6+b);ctx.lineTo(11,-22+b);ctx.lineTo(14,-27+b);ctx.lineTo(17,-22+b);ctx.lineTo(17,6+b);ctx.fill();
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
    ctx.fillStyle='#f97316';ctx.beginPath();ctx.arc(0,b,10,0,6.28);ctx.fill();
    ctx.fillStyle='#fff';ctx.fillRect(-4,-4+b,2.5,2.5);ctx.fillRect(1.5,-4+b,2.5,2.5);
  }else{
    ctx.fillStyle='#f8fafc';ctx.beginPath();ctx.ellipse(0,b,12,9,0,0,6.28);ctx.fill();
    ctx.fillStyle='#1e293b';ctx.fillRect(-8,-4+b,3,6);ctx.fillRect(5,-4+b,3,6);
    ctx.fillStyle='#38bdf8';ctx.fillRect(-5,-3+b,3,2.5);ctx.fillRect(2,-3+b,3,2.5);
  }
  ctx.restore();
}

function drawEnemy(e,t){
function drawEnemy(e,t){
  const b=Math.sin(t*8+e.x)*2;ctx.save();ctx.translate(e.x,e.y);
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(0,e.r*.85,e.r*.9,e.r*.35,0,0,6.28);ctx.fill();
  if(e.t==='BOSS'){
    ctx.fillStyle='#991b1b';ctx.beginPath();ctx.arc(0,b,e.r,0,6.28);ctx.fill();ctx.strokeStyle='#fbbf24';ctx.lineWidth=3;ctx.stroke();
    ctx.fillStyle='#fef08a';ctx.beginPath();ctx.moveTo(-20,-18);ctx.lineTo(-34,-42);ctx.lineTo(-12,-25);ctx.fill();
    ctx.beginPath();ctx.moveTo(20,-18);ctx.lineTo(34,-42);ctx.lineTo(12,-25);ctx.fill();
    ctx.fillStyle='#fde047';ctx.fillRect(-14,-8+b,8,5);ctx.fillRect(6,-8+b,8,5);
  }else if(e.t==='MAG'){
    ctx.fillStyle='#4c1d95';ctx.beginPath();ctx.moveTo(-14,13);ctx.lineTo(0,-18+b);ctx.lineTo(14,13);ctx.fill();
    ctx.fillStyle='#e879f9';ctx.fillRect(-4,-5+b,3,3);ctx.fillRect(1,-5+b,3,3);
  }else if(e.t==='BRT'){
    ctx.fillStyle='#78350f';ctx.beginPath();ctx.roundRect(-17,-15+b,34,30,6);ctx.fill();
    ctx.fillStyle='#64748b';ctx.fillRect(-15,-13+b,30,12);
    ctx.fillStyle='#ef4444';ctx.fillRect(-9,-7+b,6,4);ctx.fillRect(3,-7+b,6,4);
  }else if(e.t==='ASSN'){
    ctx.fillStyle='#1e293b';ctx.beginPath();ctx.moveTo(0,-15+b);ctx.lineTo(14,10);ctx.lineTo(0,5);ctx.lineTo(-14,10);ctx.closePath();ctx.fill();
    ctx.fillStyle='#ef4444';ctx.fillRect(-5,-4+b,4,2);ctx.fillRect(1,-4+b,4,2);
  }else if(e.t==='BOMB'){
    const pulse=Math.sin(t*20)>0?'#ef4444':'#f97316';
    ctx.fillStyle=pulse;ctx.beginPath();ctx.arc(0,b,13,0,6.28);ctx.fill();
    ctx.fillStyle='#fde047';ctx.fillRect(-2,-17+b,4,5);
  }else if(e.t==='SNIP'){
    if(e.aim>0){ctx.strokeStyle='rgba(239,68,68,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(e.ang)*450,Math.sin(e.ang)*450);ctx.stroke();}
    ctx.fillStyle='#0284c7';ctx.beginPath();ctx.arc(0,b,14,0,6.28);ctx.fill();
    ctx.strokeStyle='#38bdf8';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle='#fff';ctx.fillRect(-5,-3+b,10,3);
  }else if(e.t==='NECR'){
    ctx.fillStyle='#065f46';ctx.beginPath();ctx.moveTo(-15,14);ctx.lineTo(0,-20+b);ctx.lineTo(15,14);ctx.fill();
    ctx.fillStyle='#34d399';ctx.beginPath();ctx.arc(0,-10+b,5,0,6.28);ctx.fill();
  }else{
    ctx.fillStyle='#16a34a';ctx.beginPath();ctx.arc(0,b,13,0,6.28);ctx.fill();
    ctx.fillStyle='#4ade80';ctx.beginPath();ctx.moveTo(-12,-3+b);ctx.lineTo(-20,-10+b);ctx.lineTo(-10,-9+b);ctx.fill();
    ctx.beginPath();ctx.moveTo(12,-3+b);ctx.lineTo(20,-10+b);ctx.lineTo(10,-9+b);ctx.fill();
    ctx.fillStyle='#fef08a';ctx.fillRect(-6,-3+b,4,3);ctx.fillRect(2,-3+b,4,3);
  }
  const bw=e.t==='BOSS'?50:32;ctx.fillStyle='#0f172a';ctx.fillRect(-bw/2,-e.r-13,bw,5);
  ctx.fillStyle='#ef4444';ctx.fillRect(-bw/2,-e.r-13,bw*Math.max(0,e.hp/e.mhp),5);
  ctx.restore();
}

function drawFortress(t){
  const hue=(stg*47)%360,acc=(hue+150)%360,pat=stg%12;
  const bg=ctx.createLinearGradient(0,0,0,H);
  bg.addColorStop(0,fon?'#2a1215':'hsl('+hue+',48%,22%)');
  bg.addColorStop(1,fon?'#140709':'hsl('+hue+',55%,10%)');
  ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='rgba(255,255,255,.06)';ctx.lineWidth=1;
  const step=30+(stg%4)*10;
  for(let x=0;x<W;x+=step){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
  for(let y=0;y<H;y+=step){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  // 12 Distinct Architectural Patterns Combined with 72 Hues
  ctx.fillStyle='hsla('+acc+',80%,60%,.2)';ctx.strokeStyle='hsla('+acc+',80%,60%,.3)';ctx.lineWidth=2;
  if(pat===1){ctx.fillRect(W/2-22,0,44,H);}
  else if(pat===2){for(let i=0;i<5;i++){const py=110+i*105;if(py<H-100){ctx.beginPath();ctx.arc(36,py,15,0,6.28);ctx.fill();ctx.beginPath();ctx.arc(W-36,py,15,0,6.28);ctx.fill();}}}
  else if(pat===3){ctx.beginPath();ctx.arc(W/2,H*.42,50+(stg%6)*12,0,6.28);ctx.fill();}
  else if(pat===4){ctx.beginPath();ctx.moveTo(W/2,100);ctx.lineTo(W-30,H*.42);ctx.lineTo(W/2,H*.7);ctx.lineTo(30,H*.42);ctx.closePath();ctx.stroke();}
  else if(pat===5){for(let i=0;i<14;i++){ctx.beginPath();ctx.arc(((i*83+stg*29)%(W-40))+20,((i*109+Math.sin(t*2+i)*12)%(H-130))+60,4.5,0,6.28);ctx.fill();}}
  else if(pat===6){ctx.fillRect(16,50,18,H-150);ctx.fillRect(W-34,50,18,H-150);}
  else if(pat===7){ctx.strokeRect(28,60,W-56,H-160);ctx.strokeRect(52,84,W-104,H-208);}
  else if(pat===8){for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(0,140+i*110);ctx.lineTo(W,180+i*110);ctx.stroke();}}
  else if(pat===9){ctx.beginPath();ctx.arc(W*.25,H*.3,35,0,6.28);ctx.fill();ctx.beginPath();ctx.arc(W*.75,H*.5,35,0,6.28);ctx.fill();}
  else if(pat===10){ctx.beginPath();ctx.moveTo(W/2,70);ctx.lineTo(W-25,H-110);ctx.lineTo(25,H-110);ctx.closePath();ctx.stroke();}
  else if(pat===11){for(let i=0;i<6;i++){ctx.fillRect(30+i*55,130+(i%2)*180,26,26);}}
  else{ctx.beginPath();ctx.arc(W/2,H*.42,85,0,6.28);ctx.stroke();ctx.beginPath();ctx.arc(W/2,H*.42,45,0,6.28);ctx.fill();}
  // Sacred Golden Tower
  const fy=H-85;ctx.fillStyle='#334155';ctx.fillRect(0,fy,W,85);
  ctx.fillStyle='#0f172a';for(let x=6;x<W;x+=26)ctx.fillRect(x,fy-6,15,9);
  ctx.fillStyle='#d97706';ctx.fillRect(W/2-22,fy-10,44,56);
  ctx.fillStyle='#fde047';ctx.beginPath();ctx.moveTo(W/2-28,fy-10);ctx.lineTo(W/2,fy-36);ctx.lineTo(W/2+28,fy-10);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(W/2,fy+8,8+Math.sin(t*6)*2,0,6.28);ctx.fill();
}

function renderAll(t,dt){
  drawFortress(t);
  if(pl){
    ens.forEach(e=>drawEnemy(e,t));drawPet(pet,t);drawHero(pl,t);
    bls.forEach(b=>{ctx.fillStyle=b.col;ctx.beginPath();ctx.arc(b.x,b.y,4.5,0,6.28);ctx.fill();});
    ctx.fillStyle='#e879f9';ebls.forEach(eb=>{ctx.beginPath();ctx.arc(eb.x,eb.y,6,0,6.28);ctx.fill();});
    for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.l-=dt;if(f.l<=0){fx.splice(i,1);continue;}ctx.strokeStyle=f.c;ctx.lineWidth=4;ctx.beginPath();ctx.arc(f.x,f.y,f.r*(1.2-f.l),0,6.28);ctx.stroke();}
    if(joy.on){ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(joy.sx,joy.sy,42,0,6.28);ctx.stroke();ctx.fillStyle='rgba(239,68,68,.85)';ctx.beginPath();ctx.arc(joy.sx+joy.dx*42,joy.sy+joy.dy*42,16,0,6.28);ctx.fill();}
  }
}
