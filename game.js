const LEG_SKS=new Array({n:'👑 SOLAR NOVA',d:'+2 Shots & Explosive Fire Arrows',fn:p=>{p.m+=2;p.sp+=45;}},{n:'👑 GODSLAYER AURA',d:'Permanent Fever Speed & +50% Max HP',fn:p=>{p.rt*=.62;p.mhp=Math.round(p.mhp*1.5);p.hp=p.mhp;}});
const PET_LEG=new Array({n:'🐉 ELDER INFERNO DRAGON',d:'Dragon shoots 3 giant fireballs & +100% ATK',fn:()=>{if(pet){pet.leg=true;pet.dmg*=2;pet.rt*=.7;}}},{n:'🐅 PHANTOM WHITE TIGER',d:'Tiger unleashes 3 rapid claws & heals on hit',fn:()=>{if(pet){pet.leg=true;pet.dmg=Math.round(pet.dmg*1.7);pet.rt*=.55;}}});
let legPicked=false,obs=new Array(),haz=new Array(),coins=new Array(),towerHp=100,hazCd=2.5,combo=0,cTimer=0,shk=0,paused=false;

function initStageLayout(){
  window!legPicked=false;;obs=new Array();haz=new Array();coins=new Array();towerHp=100;hazCd=2;combo=0;cTimer=0;shk=0;paused=false;
  const m=stg%4;
  if(m===1)obs.push({x:W*.28,y:H*.42,w:38,h:24},{x:W*.72,y:H*.42,w:38,h:24});
  else if(m===2){obs.push({x:W*.5,y:H*.38,w:46,h:26});ens.push({x:W*.25,y:H*.32,r:16,hp:80*stg,mhp:80*stg,spd:0,t:'CHEST',cd:99},{x:W*.75,y:H*.32,r:16,hp:80*stg,mhp:80*stg,spd:0,t:'CHEST',cd:99});}
  else if(m===3)obs.push({x:W*.22,y:H*.52,w:32,h:32},{x:W*.78,y:H*.52,w:32,h:32},{x:W*.5,y:H*.28,w:40,h:20});
  ens.forEach((e,i)=>{if(stg%4===0&&i%3===0&&e.t==='GOB')e.siege=true;});
  if(!document.getElementById('p-btn')){
    const pb=document.createElement('button');pb.id='p-btn';pb.textContent='⏸';
    pb.style.cssText='position:absolute;top:38px;right:10px;z-index:8;background:rgba(0,0,0,.75);color:#fff;border:1px solid #ef4444;border-radius:10px;padding:4px 9px;font-weight:bold;font-size:13px';
    pb.onclick=()=>{if(mode==='PLAY'||paused){paused=!paused;pb.textContent=paused?'▶':'⏸';}};
    document.getElementById('app').appendChild(pb);
  }
}

function ui(){
  const modes=new Array('SIEGE','RELICS','CHESTS','METEORS');
  document.getElementById('t-stg').textContent='S'+stg+' • '+modes[stg%4];
  document.getElementById('t-wv').textContent=combo>2?combo+'x COMBO!':(wv===maxW?'BOSS!':'W '+wv+'/'+maxW);
  document.getElementById('t-hp').textContent='HP '+Math.ceil(pl.hp)+'/'+pl.mhp;
  document.getElementById('t-gd').textContent=gd;
  document.getElementById('bar').style.width=Math.min(100,fev)+'%';
  const b0=document.getElementById('u0'),b1=document.getElementById('u1');
  if(b0&&b1){b0.textContent='☄️ METEOR ('+Math.floor(ult[0])+'%)';b0.disabled=ult[0]<100;b1.textContent='⚡ WRATH ('+Math.floor(ult[1])+'%)';b1.disabled=ult[1]<100;}
}

window.castUlt=function(id){
  if(mode!=='PLAY'||paused||ult[id]<100)return;
  ult[id]=0;shk=12;if(window.SFX)SFX.fever();
  if(id===0)ens.forEach(e=>{const d=pl.dmg*4;e.hp-=d;fx.push({x:e.x,y:e.y,r:48,c:'#f97316',l:.45},{x:e.x,y:e.y-15,txt:'METEOR! '+d,crit:true,c:'#f97316',l:.8});});
  else{pl.hp=Math.min(pl.mhp,pl.hp+pl.mhp*.45);towerHp=Math.min(100,towerHp+30);fev=100;fon=true;ens.forEach(e=>{const d=Math.round(pl.dmg*2.5);e.hp-=d;fx.push({x:e.x,y:e.y,r:38,c:'#38bdf8',l:.4},{x:e.x,y:e.y-15,txt:'WRATH! '+d,crit:true,c:'#38bdf8',l:.8});});}
  ui();
};

function skillUp(){
  if(window.SFX)SFX.lvl();mode='SKILL';const box=document.getElementById('sk-box');box.innerHTML='';
  const isLeg=!window.legPicked;if(isLeg)window.legPicked=true;
  const L1=[{n:'👑 SOLAR NOVA',d:'+2 Shots & Explosive Fire Arrows',fn:p=>{p.m+=2;p.sp+=45;}},{n:'👑 GODSLAYER AURA',d:'Permanent Fever Speed & +50% Max HP',fn:p=>{p.rt*=.62;p.mhp=Math.round(p.mhp*1.5);p.hp=p.mhp;}}];
  const L2=[{n:'🐉 ELDER INFERNO DRAGON',d:'Dragon shoots 3 giant fireballs & +100% ATK',fn:()=>{if(pet){pet.leg=true;pet.dmg*=2;pet.rt*=.7;}}},{n:'🐅 PHANTOM WHITE TIGER',d:'Tiger unleashes 3 rapid claws & heals on hit',fn:()=>{if(pet){pet.leg=true;pet.dmg=Math.round(pet.dmg*1.7);pet.rt*=.55;}}}];
  const pool=isLeg?[L2[pi],L1[0],L1[1]]:SKS;
  pool.slice().sort(()=>.5-Math.random()).slice(0,3).forEach(s=>{
    const d=document.createElement('div');d.className='sk';
    if(isLeg){d.style.borderColor='#fbbf24';d.style.background='linear-gradient(135deg,#2b1c07,#1e293b)';}
    d.innerHTML='<b style="color:'+(isLeg?'#fde047':'#fbbf24')+'">'+s.n+'</b><div style="font-size:12px">'+s.d+'</div>';
    d.onclick=()=>{s.fn(pl);ui();document.getElementById('v-sk').classList.add('off');mode='PLAY';};box.appendChild(d);
  });
  document.getElementById('v-sk').classList.remove('off');
}


function finish(win){
  mode='END';paused=false;const ults=document.getElementById('ults');if(ults)ults.classList.add('off');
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

function jStart(x,y){if(mode==='PLAY'&&!paused)joy={on:true,sx:x,sy:y,dx:0,dy:0};}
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
  if(mode==='PLAY'&&pl&&!paused){
    if(!initDone){initStageLayout();initDone=true;}
    if(shk>0)shk=Math.max(0,shk-dt*32);
    if(cTimer>0){cTimer-=dt;if(cTimer<=0)combo=0;}
    if(fon){fev-=16*dt;if(fev<=0){fev=0;fon=false;}}
    ult[0]=Math.min(100,ult[0]+5.5*dt);ult[1]=Math.min(100,ult[1]+4*dt);
    if(stg%4===3){hazCd-=dt;if(hazCd<=0){haz.push({x:30+Math.random()*(W-60),y:70+Math.random()*(H-175),r:34,p:0});hazCd=Math.max(1.2,2.8-stg*.02);}}
    for(let i=haz.length-1;i>=0;i--){const h=haz[i];h.p+=dt*.9;if(h.p>=1){shk=7;fx.push({x:h.x,y:h.y,r:h.r,c:'#ef4444',l:.3});if(Math.hypot(pl.x-h.x,pl.y-h.y)<h.r){pl.hp-=28;combo=0;if(window.SFX)SFX.hurt();if(pl.hp<=0)finish(false);}haz.splice(i,1);}}
    const mv=Math.hypot(joy.dx,joy.dy)>.1;
    pl.x=Math.max(22,Math.min(W-22,pl.x+joy.dx*pl.spd*.85*dt));pl.y=Math.max(58,Math.min(H-95,pl.y+joy.dy*pl.spd*.85*dt));
    pl.cd-=dt;
    if(!mv&&pl.cd<=0&&ens.length>0){
      let tg=ens[0];for(let i=1;i<ens.length;i++)if(Math.hypot(ens[i].x-pl.x,ens[i].y-pl.y)<Math.hypot(tg.x-pl.x,tg.y-pl.y))tg=ens[i];
      const ba=Math.atan2(tg.y-pl.y,tg.x-pl.x);
      for(let i=0;i<pl.m;i++){const a=ba+(i-(pl.m-1)/2)*.14;bls.push({x:pl.x,y:pl.y,vx:Math.cos(a)*480,vy:Math.sin(a)*480,dmg:fon?Math.round(pl.dmg*1.3):pl.dmg,sp:pl.sp,col:fon?'#ef4444':pl.pc});}
      if(window.SFX)SFX.shoot();pl.cd=fon?pl.rt*.5:pl.rt;
    }
    if(pet){
      pet.x+=(pl.x-26-pet.x)*6*dt;pet.y+=(pl.y-6-pet.y)*6*dt;pet.cd-=dt;
      if(pet.cd<=0&&ens.length>0){
        let tg=ens[0];for(let i=1;i<ens.length;i++)if(Math.hypot(ens[i].x-pet.x,ens[i].y-pet.y)<Math.hypot(tg.x-pet.x,tg.y-pet.y))tg=ens[i];
        const ba=Math.atan2(tg.y-pet.y,tg.x-pet.x),cnt=pet.leg?3:1;
        for(let i=0;i<cnt;i++){const a=ba+(i-(cnt-1)/2)*.22;bls.push({x:pet.x,y:pet.y,vx:Math.cos(a)*440,vy:Math.sin(a)*440,dmg:pet.dmg,sp:pet.t===0?(pet.leg?75:36):0,col:pet.t===0?'#f97316':'#38bdf8'});}
        if(pet.leg&&pet.t===1)pl.hp=Math.min(pl.mhp,pl.hp+pl.mhp*.03);
        pet.cd=pet.rt;
      }
    }
    updateCombat(dt,t);
    for(let i=coins.length-1;i>=0;i--){const c=coins[i],a=Math.atan2(pl.y-c.y,pl.x-c.x);c.x+=Math.cos(a)*340*dt;c.y+=Math.sin(a)*340*dt;if(Math.hypot(pl.x-c.x,pl.y-c.y)<22){gd+=c.v;coins.splice(i,1);}}
    for(let i=ebls.length-1;i>=0;i--){
      const eb=ebls[i];eb.x+=eb.vx*dt;eb.y+=eb.vy*dt;
      if(eb.x<0||eb.x>W||eb.y<0||eb.y>H||obs.some(o=>Math.abs(eb.x-o.x)<o.w/2&&Math.abs(eb.y-o.y)<o.h/2)){ebls.splice(i,1);continue;}
      if(Math.hypot(eb.x-pl.x,eb.y-pl.y)<pl.r+6){pl.hp-=Math.round(18+stg*1.2);combo=0;shk=6;ebls.splice(i,1);if(window.SFX)SFX.hurt();if(pl.hp<=0)finish(false);}
    }
    ui();
    if(ens.filter(e=>e.t!=='CHEST').length===0&&mode==='PLAY'){if(wv<maxW){wv++;waveSpawn(wv);ens.forEach((e,i)=>{if(stg%4===0&&i%3===0&&e.t==='GOB')e.siege=true;});ui();}else{gd+=coins.reduce((s,c)=>s+c.v,0);coins=new Array();initDone=false;finish(true);}}
  }else if(mode!=='PLAY'){initDone=false;}
  ctx.save();if(shk>0)ctx.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);
  renderAll(t,dt);
  coins.forEach(c=>{ctx.fillStyle='#fbbf24';ctx.beginPath();ctx.arc(c.x,c.y,5,0,6.28);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();});
  if(paused){ctx.fillStyle='rgba(9,13,22,.7)';ctx.fillRect(0,0,W,H);ctx.fillStyle='#fbbf24';ctx.font='bold 26px sans-serif';ctx.textAlign='center';ctx.fillText('PAUSED',W/2,H/2);}
  ctx.restore();requestAnimationFrame(tick);
}
buildLevels();requestAnimationFrame(tick);
