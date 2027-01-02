function updateCombat(dt,t){
  const pSpd=Math.min(250,155+stg*1.3);
  for(let i=bls.length-1;i>=0;i--){
    const b=bls[i];b.x+=b.vx*dt;b.y+=b.vy*dt;
    if(b.x<0||b.x>W||b.y<0||b.y>H){bls.splice(i,1);continue;}
    for(let j=ens.length-1;j>=0;j--){
      const e=ens[j];
      if(Math.hypot(b.x-e.x,b.y-e.y)<e.r+6){
        const crit=Math.random()<(fon?.4:.22),dmg=Math.round(b.dmg*(crit?2:1));
        if(b.sp>0)ens.forEach(o=>{if(Math.hypot(b.x-o.x,b.y-o.y)<=b.sp)o.hp-=dmg*.7;});else e.hp-=dmg;
        if(crit)shk=Math.max(shk,4);
        fx.push({x:e.x+(Math.random()-.5)*14,y:e.y-e.r-6,txt:crit?'CRIT! '+dmg:String(dmg),crit:crit,c:crit?'#ef4444':'#fde047',l:.65});
        if(window.SFX)SFX.hit();bls.splice(i,1);break;
      }
    }
  }
  for(let j=ens.length-1;j>=0;j--){
    const e=ens[j];
    if(e.hp<=0){
      if(window.SFX)SFX.kill();combo++;cTimer=3.5;shk=e.t==='BOSS'?14:3;
      const val=(e.t==='BOSS'?220:(e.t==='CHEST'?120:18))*stg*(1+Math.min(1,combo*.05));
      coins.push({x:e.x,y:e.y,v:Math.round(val)});
      if(e.t==='CHEST'){pl.hp=Math.min(pl.mhp,pl.hp+pl.mhp*.3);ult[0]=100;}
      else{xp+=e.t==='BOSS'?120:20;ult[0]=Math.min(100,ult[0]+9);ult[1]=Math.min(100,ult[1]+7);if(!fon){fev=Math.min(100,fev+16);if(fev>=100){fon=true;shk=8;if(window.SFX)SFX.fever();}}}
      ens.splice(j,1);if(xp>=nxp){xp-=nxp;nxp=Math.round(nxp*1.45);skillUp();}
    }
  }
  ens.forEach(e=>{
    if(e.t==='CHEST')return;
    const tx=e.siege?W/2:pl.x,ty=e.siege?H-85:pl.y,a=Math.atan2(ty-e.y,tx-e.x);
    if(e.t==='ASSN'){const zig=Math.sin(t*9+e.y*.05)*1.1;e.x+=Math.cos(a+zig)*e.spd*dt;e.y+=Math.sin(a+zig)*e.spd*dt;}
    else if(e.t==='SNIP'&&e.aim>0){e.aim-=dt;if(e.aim<=0){ebls.push({x:e.x,y:e.y,vx:Math.cos(e.ang)*(pSpd*1.65),vy:Math.sin(e.ang)*(pSpd*1.65)});e.cd=2.2;}}
    else if(e.t!=='NECR'||Math.hypot(pl.x-e.x,pl.y-e.y)>220){e.x+=Math.cos(a)*e.spd*dt;e.y+=Math.sin(a)*e.spd*dt;}
    if(e.siege&&e.y>=H-95){towerHp-=15*dt;if(towerHp<=0)finish(false);}
    if(Math.hypot(pl.x-e.x,pl.y-e.y)<pl.r+e.r){
      if(e.t==='BOMB'){pl.hp-=Math.round(35+stg*1.8);e.hp=0;shk=10;combo=0;fx.push({x:e.x,y:e.y,r:50,c:'#ef4444',l:.4});if(window.SFX)SFX.hurt();}
      else{pl.hp-=(32+stg*1.5)*dt;}
      if(pl.hp<=0)finish(false);
    }
    if(e.t==='MAG'){e.cd-=dt;if(e.cd<=0){const cnt=stg>=20?2:1;for(let k=0;k<cnt;k++){const ag=a+(k-(cnt-1)/2)*.22;ebls.push({x:e.x,y:e.y,vx:Math.cos(ag)*pSpd,vy:Math.sin(ag)*pSpd});}e.cd=Math.max(1.2,2.0-stg*.01);}}
    else if(e.t==='SNIP'&&e.aim<=0){e.cd-=dt;if(e.cd<=0){e.aim=1.2;e.ang=a;}}
    else if(e.t==='NECR'){e.cd-=dt;if(e.cd<=0&&ens.length<18){ens.push({x:e.x+(Math.random()-.5)*40,y:e.y+20,r:12,hp:Math.round(25*Math.pow(1.12,stg-1)),mhp:Math.round(25*Math.pow(1.12,stg-1)),spd:85,t:'GOB',cd:1});e.cd=3.4;}}
    else if(e.t==='BOSS'){
      e.cd-=dt;
      if(e.cd<=0){
        if(e.bs===1){e.ang=(e.ang||0)+.55;for(let k=0;k<4;k++){const ag=e.ang+k*1.57;ebls.push({x:e.x,y:e.y,vx:Math.cos(ag)*pSpd,vy:Math.sin(ag)*pSpd});}e.cd=.55;}
        else if(e.bs===2&&ens.length<10){ens.push({x:e.x-35,y:e.y+20,r:13,hp:Math.round(35*Math.pow(1.12,stg-1)),mhp:Math.round(35*Math.pow(1.12,stg-1)),spd:95,t:'ASSN',cd:1},{x:e.x+35,y:e.y+20,r:13,hp:Math.round(35*Math.pow(1.12,stg-1)),mhp:Math.round(35*Math.pow(1.12,stg-1)),spd:95,t:'BOMB',cd:1});e.cd=2.8;}
        else{const cnt=Math.min(8,4+Math.floor(stg/12));for(let k=0;k<cnt;k++){const ag=a+(k-(cnt-1)/2)*.22;ebls.push({x:e.x,y:e.y,vx:Math.cos(ag)*pSpd,vy:Math.sin(ag)*pSpd});}e.cd=Math.max(.9,1.45-stg*.01);}
      }
    }
  });
}
function bindControls(){
  const s=(x,y)=>{if(mode==='PLAY'&&!paused)joy={on:true,sx:x,sy:y,dx:0,dy:0};};
  const m=(x,y)=>{if(!joy.on)return;const vx=x-joy.sx,vy=y-joy.sy,d=Math.hypot(vx,vy);if(d>5){const cl=Math.min(d,42);joy.dx=(vx/d)*(cl/42);joy.dy=(vy/d)*(cl/42);}else{joy.dx=0;joy.dy=0;}};
  const e=()=>{joy.on=false;joy.dx=0;joy.dy=0;};
  cv.addEventListener('touchstart',v=>{const t=v.touches[0],r=cv.getBoundingClientRect();s(t.clientX-r.left,t.clientY-r.top);});
  cv.addEventListener('touchmove',v=>{v.preventDefault();const t=v.touches[0],r=cv.getBoundingClientRect();m(t.clientX-r.left,t.clientY-r.top);},{passive:false});
  cv.addEventListener('touchend',e);
  cv.addEventListener('mousedown',v=>{const r=cv.getBoundingClientRect();s(v.clientX-r.left,v.clientY-r.top);});
  window.addEventListener('mousemove',v=>{const r=cv.getBoundingClientRect();m(v.clientX-r.left,v.clientY-r.top);});
  window.addEventListener('mouseup',e);
}
