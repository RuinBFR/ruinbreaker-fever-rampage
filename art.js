function drawHero(p,t){
  const b=Math.sin(t*9)*2.5;ctx.save();ctx.translate(p.x,p.y);
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(0,16,16,7,0,0,6.28);ctx.fill();
  if(fon){ctx.strokeStyle='#ef4444';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,25+Math.sin(t*15)*3,0,6.28);ctx.stroke();}
  ctx.fillStyle=hi===0?'#991b1b':(hi===1?'#4c1d95':'#b45309');ctx.fillRect(-10,-4+b,20,20);
  ctx.fillStyle=hi===0?'#2563eb':(hi===1?'#7e22ce':'#d97706');ctx.fillRect(-9,-6+b,18,16);
  ctx.fillStyle='#fed7aa';ctx.beginPath();ctx.arc(0,-13+b,10,0,6.28);ctx.fill();
  ctx.fillStyle='#0f172a';ctx.fillRect(-5,-14+b,2.5,4);ctx.fillRect(2.5,-14+b,2.5,4);
  if(hi===0){ctx.fillStyle='#15803d';ctx.beginPath();ctx.arc(0,-15+b,10.5,3,.14);ctx.fill();ctx.strokeStyle='#fbbf24';ctx.lineWidth=3;ctx.beginPath();ctx.arc(11,-2+b,12,-1.2,1.2);ctx.stroke();}
  else if(hi===1){ctx.fillStyle='#6b21a8';ctx.beginPath();ctx.moveTo(-13,-15+b);ctx.lineTo(0,-32+b);ctx.lineTo(13,-15+b);ctx.fill();ctx.fillStyle='#e879f9';ctx.beginPath();ctx.arc(13,-21+b,5,0,6.28);ctx.fill();}
  else{ctx.fillStyle='#f59e0b';ctx.beginPath();ctx.arc(0,-15+b,10.5,3.14,0);ctx.fill();ctx.fillStyle='#f8fafc';ctx.fillRect(11,-22+b,5,28);}
  ctx.restore();
}

function drawPet(pt,t){
  if(!pt)return;const b=Math.sin(t*10)*3;ctx.save();ctx.translate(pt.x,pt.y);
  if(pt.t===0){
    const fl=Math.sin(t*15)*9;ctx.fillStyle='#991b1b';
    ctx.beginPath();ctx.moveTo(-3,b);ctx.lineTo(-20,-10+fl);ctx.lineTo(-7,6+b);ctx.fill();
    ctx.beginPath();ctx.moveTo(3,b);ctx.lineTo(20,-10+fl);ctx.lineTo(7,6+b);ctx.fill();
    ctx.fillStyle='#f97316';ctx.beginPath();ctx.arc(0,b,10,0,6.28);ctx.fill();
  }else{
    ctx.fillStyle='#f8fafc';ctx.beginPath();ctx.ellipse(0,b,12,9,0,0,6.28);ctx.fill();
    ctx.fillStyle='#1e293b';ctx.fillRect(-8,-4+b,3,6);ctx.fillRect(5,-4+b,3,6);
    ctx.fillStyle='#38bdf8';ctx.fillRect(-5,-3+b,3,2.5);ctx.fillRect(2,-3+b,3,2.5);
  }
  ctx.restore();
}

function drawEnemy(e,t){
  const b=Math.sin(t*8+e.x)*2,hue=(stg*47)%360;ctx.save();ctx.translate(e.x,e.y);
  if(e.t==='CHEST'){ctx.fillStyle='#b45309';ctx.fillRect(-15,-12+b,30,24);ctx.strokeStyle='#fde047';ctx.lineWidth=2.5;ctx.strokeRect(-15,-12+b,30,24);ctx.restore();return;}
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(0,e.r*.85,e.r*.9,e.r*.35,0,0,6.28);ctx.fill();
  if(e.t==='BOSS'){
    ctx.fillStyle='#991b1b';ctx.beginPath();ctx.arc(0,b,e.r,0,6.28);ctx.fill();ctx.strokeStyle='#fbbf24';ctx.lineWidth=3;ctx.stroke();
    ctx.fillStyle='#fef08a';ctx.beginPath();ctx.moveTo(-20,-18);ctx.lineTo(-34,-42);ctx.lineTo(-12,-25);ctx.fill();ctx.beginPath();ctx.moveTo(20,-18);ctx.lineTo(34,-42);ctx.lineTo(12,-25);ctx.fill();
    ctx.fillStyle='#fde047';ctx.fillRect(-14,-8+b,8,5);ctx.fillRect(6,-8+b,8,5);
  }else if(e.t==='MAG'){ctx.fillStyle='#4c1d95';ctx.beginPath();ctx.moveTo(-14,13);ctx.lineTo(0,-18+b);ctx.lineTo(14,13);ctx.fill();ctx.fillStyle='#e879f9';ctx.fillRect(-4,-5+b,3,3);ctx.fillRect(1,-5+b,3,3);}
  else if(e.t==='BRT'){ctx.fillStyle='#78350f';ctx.fillRect(-17,-15+b,34,30);ctx.fillStyle='#64748b';ctx.fillRect(-15,-13+b,30,12);ctx.fillStyle='#ef4444';ctx.fillRect(-9,-7+b,6,4);ctx.fillRect(3,-7+b,6,4);}
  else if(e.t==='ASSN'){ctx.fillStyle='#1e293b';ctx.beginPath();ctx.moveTo(0,-15+b);ctx.lineTo(14,10);ctx.lineTo(0,5);ctx.lineTo(-14,10);ctx.closePath();ctx.fill();ctx.fillStyle='#ef4444';ctx.fillRect(-5,-4+b,4,2);ctx.fillRect(1,-4+b,4,2);}
  else if(e.t==='BOMB'){ctx.fillStyle=Math.sin(t*20)>0?'#ef4444':'#f97316';ctx.beginPath();ctx.arc(0,b,13,0,6.28);ctx.fill();ctx.fillStyle='#fde047';ctx.fillRect(-2,-17+b,4,5);}
  else if(e.t==='SNIP'){
    if(e.aim>0){ctx.strokeStyle='rgba(239,68,68,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(e.ang)*450,Math.sin(e.ang)*450);ctx.stroke();}
    ctx.fillStyle='#0284c7';ctx.beginPath();ctx.arc(0,b,14,0,6.28);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-5,-3+b,10,3);
  }else if(e.t==='NECR'){ctx.fillStyle='#065f46';ctx.beginPath();ctx.moveTo(-15,14);ctx.lineTo(0,-20+b);ctx.lineTo(15,14);ctx.fill();ctx.fillStyle='#34d399';ctx.beginPath();ctx.arc(0,-10+b,5,0,6.28);ctx.fill();}
  else{ctx.fillStyle=e.siege?'#dc2626':'#16a34a';ctx.beginPath();ctx.arc(0,b,13,0,6.28);ctx.fill();ctx.fillStyle='#fef08a';ctx.fillRect(-6,-3+b,4,3);ctx.fillRect(2,-3+b,4,3);}
  const bw=e.t==='BOSS'?50:32;ctx.fillStyle='#0f172a';ctx.fillRect(-bw/2,-e.r-13,bw,5);ctx.fillStyle='#ef4444';ctx.fillRect(-bw/2,-e.r-13,bw*Math.max(0,e.hp/e.mhp),5);
  ctx.restore();
}

function drawFortress(t){
  const hue=(stg*47)%360;
  ctx.fillStyle=fon?'#2a1215':'hsl('+hue+',48%,18%)';ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='rgba(255,255,255,.06)';ctx.lineWidth=1;
  for(let x=0;x<W;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
  for(let y=0;y<H;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  if(window.obs)obs.forEach(o=>{ctx.fillStyle='#334155';ctx.fillRect(o.x-o.w/2,o.y-o.h/2,o.w,o.h);ctx.strokeStyle='#94a3b8';ctx.lineWidth=2;ctx.strokeRect(o.x-o.w/2,o.y-o.h/2,o.w,o.h);});
  if(window.haz)haz.forEach(h=>{ctx.fillStyle='rgba(239,68,68,'+(0.15+h.p*0.4)+')';ctx.beginPath();ctx.arc(h.x,h.y,h.r,0,6.28);ctx.fill();ctx.strokeStyle='#ef4444';ctx.lineWidth=2;ctx.beginPath();ctx.arc(h.x,h.y,h.r*h.p,0,6.28);ctx.stroke();});
  const fy=H-85;ctx.fillStyle='#334155';ctx.fillRect(0,fy,W,85);ctx.fillStyle='#0f172a';for(let x=6;x<W;x+=26)ctx.fillRect(x,fy-6,15,9);
  ctx.fillStyle='#d97706';ctx.fillRect(W/2-22,fy-10,44,56);ctx.fillStyle='#fde047';ctx.beginPath();ctx.moveTo(W/2-28,fy-10);ctx.lineTo(W/2,fy-36);ctx.lineTo(W/2+28,fy-10);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(W/2,fy+8,8+Math.sin(t*6)*2,0,6.28);ctx.fill();
  if(typeof towerHp!=='undefined'){ctx.fillStyle='#0f172a';ctx.fillRect(W/2-40,fy+48,80,7);ctx.fillStyle='#38bdf8';ctx.fillRect(W/2-40,fy+48,80*Math.max(0,towerHp/100),7);}
}
