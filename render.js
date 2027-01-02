function renderAll(t,dt){
  drawFortress(t);
  if(pl){
    ens.forEach(e=>drawEnemy(e,t));
    drawPet(pet,t);
    drawHero(pl,t);
    bls.forEach(b=>{ctx.fillStyle=b.col;ctx.beginPath();ctx.arc(b.x,b.y,4.5,0,6.28);ctx.fill();});
    ctx.fillStyle='#e879f9';
    ebls.forEach(eb=>{ctx.beginPath();ctx.arc(eb.x,eb.y,6,0,6.28);ctx.fill();});
    for(let i=fx.length-1;i>=0;i--){
      const f=fx[i];f.l-=dt;
      if(f.l<=0){fx.splice(i,1);continue;}
      if(f.txt){
        f.y-=38*dt;
        ctx.save();ctx.globalAlpha=Math.min(1,f.l*2);
        ctx.font=f.crit?'bold 17px sans-serif':'bold 12px sans-serif';
        ctx.textAlign='center';ctx.fillStyle='#000';ctx.fillText(f.txt,f.x+1,f.y+1);
        ctx.fillStyle=f.c;ctx.fillText(f.txt,f.x,f.y);
        ctx.restore();
      }else{
        ctx.strokeStyle=f.c;ctx.lineWidth=4;ctx.beginPath();ctx.arc(f.x,f.y,f.r*(1.2-f.l),0,6.28);ctx.stroke();
      }
    }
    if(joy.on){
      ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(joy.sx,joy.sy,42,0,6.28);ctx.stroke();
      ctx.fillStyle='rgba(239,68,68,.85)';ctx.beginPath();ctx.arc(joy.sx+joy.dx*42,joy.sy+joy.dy*42,16,0,6.28);ctx.fill();
    }
  }
}
