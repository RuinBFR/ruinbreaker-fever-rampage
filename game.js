let obs=[],haz=[],towerHp=100,hazCd=2.5;

function initStageLayout(){
  obs=[];haz=[];towerHp=100;hazCd=2;
  const m=stg%4;
  if(m===1){obs.push({x:W*.28,y:H*.42,w:38,h:24},{x:W*.72,y:H*.42,w:38,h:24});}
  else if(m===2){obs.push({x:W*.5,y:H*.38,w:46,h:26});ens.push({x:W*.25,y:H*.32,r:16,hp:80*stg,mhp:80*stg,spd:0,t:'CHEST',cd:99},{x:W*.75,y:H*.32,r:16,hp:80*stg,mhp:80*stg,spd:0,t:'CHEST',cd:99});}
  else if(m===3){obs.push({x:W*.22,y:H*.52,w:32,h:32},{x:W*.78,y:H*.52,w:32,h:32},{x:W*.5,y:H*.28,w:40,h:20});}
  ens.forEach((e,i)=>{if(stg%4===0&&i%3===0&&e.t==='GOB')e.siege=true;});
}

function ui(){
  const modes=['SIEGE','RELICS','CHESTS','METEORS'];
  document.getElementById('t-stg').textContent='S'+stg+' • '+modes[stg%4];
  document.getElementById('t-wv').textContent=wv===maxW?'BOSS!':'W '+wv+'/'+maxW;
  document.getElementById('t-hp').textContent='HP '+Math.ceil(pl.hp)+'/'+pl.mhp;
  document.getElementById('t-gd').textContent=gd;
  document.getElementById('bar').style.width=Math.min(100,fev)+'%';
  const b0=document.getElementById('u0'),b1=document.getElementById('u1');
  if(b0&&b1){b0.textContent='☄️ METEOR ('+Math.floor(ult[0])+'%)';b0.disabled=ult[0]<100;b1.textContent='⚡ WRATH ('+Math.floor(ult[1])+'%)';b1.disabled=ult[1]<100;}
}

window.castUlt=function(id){
  if(mode!=='PLAY'||ult[id]<100)return;
  ult[id]=0;if(window.SFX)SFX.fever();
  if(id===0)ens.forEach(e=>{e.hp-=pl.dmg*4;fx.push({x:e.x,y:e.y,r:45,c:'#f97316',l:.45});});
  else{pl.hp=Math.min(pl.mhp,pl.hp+pl.mhp*.45);towerHp=Math.min(100,towerHp+30);fev=100;fon=true;ens.forEach(e=>{e.hp-=pl.dmg*2.5;fx.push({x:e.x,y:e.y,r:35,c:'#38bdf8',l:.4});});}
  ui();
};

function skillUp(){
  if(window.SFX)SFX.lvl();mode='SKILL';const box=document.getElementById('sk-box');box.innerHTML='';
  SKS.slice().sort(()=>.5-Math.random()).slice(0,3).forEach(s=>{
    const d=document.createElement('div');d.className='sk';d.innerHTML='<b style="color:#fbbf24">'+s.n+'</b><div style="font-size:12px">'+s.d+'</div>';
    d.onclick=()=>{s.fn(pl);ui();document.getElementById('v-sk').classList.add('off');mode='PLAY';};box.appendChild(d);
  });
  document.getElementById('v-sk').classList.remove('off');
}

function finish(win){
  mode='END';const ults=document.getElementById('ults');if(ults)ults.classList.add('off');
  const vEnd=document.getElementById('v-end'),eh=document.getElementById('end-h'),bn=document.getElementById('btn-nx');
  const earnedXp=Math.round(gd*.6)+(win?50*stg:15);save.gold+=gd;save.xp[hi]+=earnedXp;
  while(save.xp[hi]>=save.lv[hi]*100){save.xp[hi]-=save.lv[hi]*100;save.lv[hi]++;}
  if(win){if(window.SFX)SFX.win();if(stg===maxS&&maxS<72)maxS++;eh.textContent='STAGE '+stg+' CLEARED!';eh.style.color='#fbbf24';bn.classList.toggle('off',stg>=72);bn.textContent='NEXT: STAGE '+(stg+1);bn.onclick=window.nx;}
  else{if(window.SFX)SFX.hurt();eh.textContent='DEFEATED';eh.style.color='#f87171';bn.classList.remove('off');bn.textContent='RETRY STAGE '+stg;bn.onclick=window.play;}
  const btns=vEnd.querySelectorAll('button');
  if(btns[1]){btns[1].textContent='MAIN MENU';btns[1].onclick=()=>{vEnd.classList.add('off');document.getElementById('v-menu').classList.remove('off');buildLevels();mode='MENU';};}
  persist();const ep=document.getElementById('end-p');if(ep)ep.textContent='+'+gd+' Gold • +'+earnedXp+' Hero EXP (Lv.'+save.lv[hi]+')';
  vEnd.classList.remove('off');
}

function jStart(x,y){if(mode==='PLAY')joy={on:true,sx:x,sy:y,dx:0,dy:0};}
function jMove(x,y){if(!joy.on)return;const vx=x-joy.sx,vy=y-joy.sy,d=Math.hypot(vx,vy);if(d>5){const m=42,cl=Math.min(d,m);joy.dx=(vx/d)*(cl/m);joy.dy=(vy/d)*(cl/m);}else{joy.dx=0;joy.dy=0;}}
function jEnd(){joy.on=false;joy.dx=0;joy.dy=0;}
cv.addEventListener('touchstart',e=>{const t=e.touches[0],r=cv.getBoundingClientRect();jStart(t.clientX-r.left,t.clientY-r.top);});
cv.addEventListener('touchmove',e=>{e.preventDefault();const t=e.touches[0],r=cv.getBoundingClientRect();jMove(t.clientX-r.left,t.clientY-r.top);},{passive:false});
cv.addEventListener('touchend',jEnd);
cv.addEventListener('mousedown',e=>{const r=cv.getBoundingClientRect();jStart(e.clientX-r.left,e.clientY-r.top);});
window.addEventListener('mousemove',e=>{const r=cv.getBoundingClientRect();jMove(e.clientX-r.left,e.clientY-r.top);});
window.addEventListener('mouseup',jEnd);

let last=performance.now(),initDone=false;
function tick(now){
  const dt=Math.min(.05,(now-last)/1000),t=now/1000;last=now;
  if(mode==='PLAY'&&pl){
    if(!initDone){initStageLayout();initDone=true;}
    if(fon){fev-=16*dt;if(fev<=0){fev=0;fon=false;}}
    ult[0]=Math.min(100,ult[0]+5.5*dt);ult[1]=Math.min(100,ult[1]+4*dt);
    if(stg%4===3){hazCd-=dt;if(hazCd<=0){haz.push({x:30+Math.random()*(W-60),y:70+Math.random()*(H-175),r:34,p:0});hazCd=Math.max(1.2,2.8-stg*.02);}}
    for(let i=haz.length-1;i>=0;i--){const h=haz[i];h.p+=dt*.9;if(h.p>=1){fx.push({x:h.x,y:h.y,r:h.r,c:'#ef4444',l:.3});if(Math.hypot(pl.x-h.x,pl.y-h.y)<h.r){pl.hp-=28;if(window.SFX)SFX.hurt();if(pl.hp<=0)finish(false);}haz.splice(i,1);}}
    const mv=Math.hypot(joy.dx,joy.dy)>.1;
    pl.x=Math.max(22,Math.min(W-22,pl.x+joy.dx*pl.spd*dt));pl.y=Math.max(58,Math.min(H-95,pl.y+joy.dy*pl.spd*dt));
    pl.cd-=dt;
    if(!mv&&pl.cd<=0&&ens.length>0){
      let tg=ens[0];for(let i=1;i<ens.length;i++)if(Math.hypot(ens[i].x-pl.x,ens[i].y-pl.y)<Math.hypot(tg.x-pl.x,tg.y-pl.y))tg=ens[i];
      const ba=Math.atan2(tg.y-pl.y,tg.x-pl.x);
      for(let i=0;i<pl.m;i++){const a=ba+(i-(pl.m-1)/2)*.14;bls.push({x:pl.x,y:pl.y,vx:Math.cos(a)*480,vy:Math.sin(a)*480,dmg:fon?Math.round(pl.dmg*1.3):pl.dmg,sp:pl.sp,col:fon?'#ef4444':pl.pc});}
      if(window.SFX)SFX.shoot();pl.cd=fon?pl.rt*.5:pl.rt;
    }
    if(pet){
      pet.x+=(pl.x-26-pet.x)*6*dt;pet.y+=(pl.y-6-pet.y)*6*dt;pet.cd-=dt;
      if(pet.cd<=0&&ens.length>0){let tg=ens[0];for(let i=1;i<ens.length;i++)if(Math.hypot(ens[i].x-pet.x,ens[i].y-pet.y)<Math.hypot(tg.x-pet.x,tg.y-pet.y))tg=ens[i];const a=Math.atan2(tg.y-pet.y,tg.x-pet.x);bls.push({x:pet.x,y:pet.y,vx:Math.cos(a)*440,vy:Math.sin(a)*440,dmg:pet.dmg,sp:pet.t===0?36:0,col:pet.t===0?'#f97316':'#38bdf8'});pet.cd=pet.rt;}
    }
    for(let i=bls.length-1;i>=0;i--){
      const b=bls[i];b.x+=b.vx*dt;b.y+=b.vy*dt;
      if(b.x<0||b.x>W||b.y<0||b.y>H){bls.splice(i,1);continue;}
      for(let j=ens.length-1;j>=0;j--){const e=ens[j];if(Math.hypot(b.x-e.x,b.y-e.y)<e.r+6){if(b.sp>0)ens.forEach(o=>{if(Math.hypot(b.x-o.x,b.y-o.y)<=b.sp)o.hp-=b.dmg*.7;});else e.hp-=b.dmg;if(window.SFX)SFX.hit();bls.splice(i,1);break;}}
    }
    for(let j=ens.length-1;j>=0;j--){
      const e=ens[j];
      if(e.hp<=0){
        if(window.SFX)SFX.kill();
        if(e.t==='CHEST'){gd+=120*stg;pl.hp=Math.min(pl.mhp,pl.hp+pl.mhp*.3);ult[0]=100;}
        else{gd+=(e.t==='BOSS'?220:18)*stg;xp+=e.t==='BOSS'?120:20;ult[0]=Math.min(100,ult[0]+9);ult[1]=Math.min(100,ult[1]+7);if(!fon){fev=Math.min(100,fev+16);if(fev>=100){fon=true;if(window.SFX)SFX.fever();}}}
        ens.splice(j,1);if(xp>=nxp){xp-=nxp;nxp=Math.round(nxp*1.45);skillUp();}
      }
    }
    const pSpd=Math.min(380,245+stg*2);
    ens.forEach(e=>{
      if(e.t==='CHEST')return;
      const tx=e.siege?W/2:pl.x,ty=e.siege?H-85:pl.y,a=Math.atan2(ty-e.y,tx-e.x);
      if(e.t==='ASSN'){const zig=Math.sin(t*9+e.y*.05)*1.1;e.x+=Math.cos(a+zig)*e.spd*dt;e.y+=Math.sin(a+zig)*e.spd*dt;}
      else if(e.t==='SNIP'&&e.aim>0){e.aim-=dt;if(e.aim<=0){ebls.push({x:e.x,y:e.y,vx:Math.cos(e.ang)*(pSpd*1.65),vy:Math.sin(e.ang)*(pSpd*1.65)});e.cd=2.2;}}
      else if(e.t!=='NECR'||Math.hypot(pl.x-e.x,pl.y-e.y)>220){e.x+=Math.cos(a)*e.spd*dt;e.y+=Math.sin(a)*e.spd*dt;}
      if(e.siege&&e.y>=H-95){towerHp-=15*dt;if(towerHp<=0)finish(false);}
      if(Math.hypot(pl.x-e.x,pl.y-e.y)<pl.r+e.r){
        if(e.t==='BOMB'){pl.hp-=Math.round(35+stg*1.8);e.hp=0;fx.push({x:e.x,y:e.y,r:50,c:'#ef4444',l:.4});if(window.SFX)SFX.hurt();}
        else{pl.hp-=(32+stg*1.5)*dt;}
        if(pl.hp<=0)finish(false);
      }
      if(e.t==='MAG'){e.cd-=dt;if(e.cd<=0){const cnt=stg>=20?2:1;for(let k=0;k<cnt;k++){const ag=a+(k-(cnt-1)/2)*.22;ebls.push({x:e.x,y:e.y,vx:Math.cos(ag)*pSpd,vy:Math.sin(ag)*pSpd});}e.cd=Math.max(1.1,1.9-stg*.01);}}
      else if(e.t==='SNIP'&&e.aim<=0){e.cd-=dt;if(e.cd<=0){e.aim=1.1;e.ang=a;}}
      else if(e.t==='NECR'){e.cd-=dt;if(e.cd<=0&&ens.length<18){ens.push({x:e.x+(Math.random()-.5)*40,y:e.y+20,r:12,hp:Math.round(25*Math.pow(1.12,stg-1)),mhp:Math.round(25*Math.pow(1.12,stg-1)),spd:115,t:'GOB',cd:1});e.cd=3.2;}}
      else if(e.t==='BOSS'){
        e.cd-=dt;
        if(e.cd<=0){
          if(e.bs===1){e.ang=(e.ang||0)+.55;for(let k=0;k<4;k++){const ag=e.ang+k*1.57;ebls.push({x:e.x,y:e.y,vx:Math.cos(ag)*pSpd,vy:Math.sin(ag)*pSpd});}e.cd=.45;}
          else if(e.bs===2&&ens.length<10){ens.push({x:e.x-35,y:e.y+20,r:13,hp:Math.round(35*Math.pow(1.12,stg-1)),mhp:Math.round(35*Math.pow(1.12,stg-1)),spd:125,t:'ASSN',cd:1},{x:e.x+35,y:e.y+20,r:13,hp:Math.round(35*Math.pow(1.12,stg-1)),mhp:Math.round(35*Math.pow(1.12,stg-1)),spd:125,t:'BOMB',cd:1});e.cd=2.6;}
          else{const cnt=Math.min(9,4+Math.floor(stg/10));for(let k=0;k<cnt;k++){const ag=a+(k-(cnt-1)/2)*.22;ebls.push({x:e.x,y:e.y,vx:Math.cos(ag)*pSpd,vy:Math.sin(ag)*pSpd});}e.cd=Math.max(.8,1.35-stg*.01);}
        }
      }
    });
    for(let i=ebls.length-1;i>=0;i--){
      const eb=ebls[i];eb.x+=eb.vx*dt;eb.y+=eb.vy*dt;
      if(eb.x<0||eb.x>W||eb.y<0||eb.y>H||obs.some(o=>Math.abs(eb.x-o.x)<o.w/2&&Math.abs(eb.y-o.y)<o.h/2)){ebls.splice(i,1);continue;}
      if(Math.hypot(eb.x-pl.x,eb.y-pl.y)<pl.r+6){pl.hp-=Math.round(18+stg*1.2);ebls.splice(i,1);if(window.SFX)SFX.hurt();if(pl.hp<=0)finish(false);}
    }
    ui();
    if(ens.filter(e=>e.t!=='CHEST').length===0&&mode==='PLAY'){if(wv<maxW){wv++;waveSpawn(wv);ens.forEach((e,i)=>{if(stg%4===0&&i%3===0&&e.t==='GOB')e.siege=true;});ui();}else{initDone=false;finish(true);}}
  }else if(mode!=='PLAY'){initDone=false;}
  renderAll(t,dt);
  requestAnimationFrame(tick);
}

buildLevels(); requestAnimationFrame(tick);
