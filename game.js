'use strict';
/* Orbs: vertical shooter. World is 540 wide and as tall as the screen. Pictures live in /art and can be swapped (see art/README.md). */
(()=>{
const $=id=>document.getElementById(id),W=540,TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v,hyp=Math.hypot;
const Q=new URLSearchParams(location.search),ADMIN=Q.get('admin')==='1';
const cv=$('game'),ctx=cv.getContext('2d',{alpha:false});let H=1000,scale=1,top0=0;
/* ---------- save ---------- */
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const FRESH={coins:0,gems:0,tier:1,mission:1,best:0,cannon:1,missile:0,shield:1,engine:1,runs:0};
let S;try{S=Object.assign({},FRESH,JSON.parse(get('orbs_strike')||'{}'))}catch(e){S={...FRESH}}
for(const k in FRESH)S[k]=Math.max(k==='missile'||k==='coins'||k==='gems'||k==='best'||k==='runs'?0:1,Math.floor(Number(S[k])||0));S.tier=Math.min(3,S.tier);
const save=()=>put('orbs_strike',JSON.stringify(S));
/* ---------- art ---------- */
// Two picture sets while the look is being decided: 3D metal (art/) and anime (art/anime/). ?art=anime or ?art=metal picks one.
let style=Q.get('art')||get('orbs_art');style=style==='anime'?'anime':'metal';put('orbs_art',style);const DIR=()=>style==='anime'?'/art/anime/':'/art/';
const ART={};for(const n of['ship1','ship2','ship3','enemy1','enemy2','enemy3','boss','bossarm','icon_coin','icon_gem','icon_cannon','icon_missile','icon_shield','icon_engine']){const i=new Image();i.src=DIR()+n+'.png';ART[n]=i}
const ok=i=>i&&i.complete&&i.naturalWidth>0;
function sprite(size,fn){const c=document.createElement('canvas');c.width=c.height=size*2;const x=c.getContext('2d');x.scale(2,2);x.translate(size/2,size/2);fn(x,size/2);return c}
function glow(size,stops){return sprite(size,(x,r)=>{const g=x.createRadialGradient(0,0,0,0,0,r);stops.forEach(([p,c])=>g.addColorStop(p,c));x.fillStyle=g;x.fillRect(-r,-r,2*r,2*r)})}
const SP={
 dot:glow(26,[[0,'#fff'],[.22,'#fff'],[.36,'#d58bff'],[.56,'#8d2bffcc'],[1,'#6a10ff00']]),
 bloom:glow(56,[[0,'#fff'],[.18,'#ffd6f3'],[.4,'#ff4fc3'],[.68,'#e0128a99'],[1,'#c0007000']]),
 fan:glow(30,[[0,'#fff'],[.25,'#fff0c9'],[.42,'#ffb02e'],[.62,'#ff6a1fcc'],[1,'#ff3d0000']]),
 fire:glow(96,[[0,'#fff'],[.2,'#fff2b8'],[.42,'#ffb02e'],[.68,'#ff4d1499'],[1,'#a0100000']]),
 pink:glow(96,[[0,'#fff'],[.25,'#ffc4ee'],[.5,'#ff3dae'],[1,'#90006000']]),
 engine:glow(40,[[0,'#fff'],[.3,'#a8f1ff'],[.6,'#2aa8ff88'],[1,'#0050ff00']]),
 needle:sprite(40,x=>{const g=x.createLinearGradient(0,-17,0,17);g.addColorStop(0,'#fff');g.addColorStop(.35,'#ffd27a');g.addColorStop(1,'#ff4a1400');x.fillStyle=g;x.beginPath();x.ellipse(0,0,3.6,17,0,0,TAU);x.fill()}),
 ball:sprite(60,x=>{for(const[r,dy,c]of[[15,9,'#ff2a0055'],[13,3,'#ff5a14aa'],[11,-3,'#ff9a2e'],[7.5,-6,'#ffe08a'],[4,-7,'#fff']]){x.fillStyle=c;x.beginPath();x.ellipse(0,dy,r*.72,r*1.35,0,0,TAU);x.fill()}}),
 missile:sprite(40,x=>{x.fillStyle='#e8eef6';x.beginPath();x.roundRect(-3,-10,6,18,3);x.fill();x.fillStyle='#ff3d3d';x.beginPath();x.moveTo(0,-15);x.lineTo(3,-8);x.lineTo(-3,-8);x.fill();x.fillStyle='#ffb02e';x.beginPath();x.ellipse(0,12,2.6,6,0,0,TAU);x.fill()}),
 power:sprite(56,x=>{x.fillStyle='#ff7a1f55';x.beginPath();x.arc(0,0,26,0,TAU);x.fill();x.fillStyle='#ff7a1f';x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.roundRect(-15,-15,30,30,8);x.fill();x.stroke();x.fillStyle='#fff';x.font='900 21px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('P',0,1)}),
 heal:sprite(56,x=>{x.fillStyle='#2bd96b55';x.beginPath();x.arc(0,0,26,0,TAU);x.fill();x.fillStyle='#1fb858';x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.roundRect(-15,-15,30,30,8);x.fill();x.stroke();x.fillStyle='#fff';x.fillRect(-3,-9,6,18);x.fillRect(-9,-3,18,6)})
};
const img=(s,x,y,w,h=w,rot=0)=>{if(rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.drawImage(s,-w/2,-h/2,w,h);ctx.restore()}else ctx.drawImage(s,x-w/2,y-h/2,w,h)};
const pic=(n,x,y,w,rot=0,flash=0)=>{const i=ART[n];if(!ok(i)){ctx.fillStyle='#8892a8';ctx.beginPath();ctx.arc(x,y,w*.35,0,TAU);ctx.fill();return}const h=w*i.naturalHeight/i.naturalWidth;img(i,x,y,w,h,rot);if(flash>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(.6,flash);img(i,x,y,w,h,rot);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}};
/* ---------- backdrop ---------- */
let sky=null;const stars=Array.from({length:90},(_,i)=>({x:Math.random()*W,y:Math.random(),z:i%9===0?1:i%3===0?.55:.25}));
function paintSky(){sky=document.createElement('canvas');sky.width=W;sky.height=1400;const x=sky.getContext('2d');x.fillStyle='#070a18';x.fillRect(0,0,W,1400);x.globalCompositeOperation='lighter';
 for(let i=0;i<26;i++){const px=rnd(0,W),py=rnd(0,1400),r=rnd(120,300),c=['#14234f','#2a1250','#0b3350','#3a0f3c'][i%4];for(const oy of[-1400,0,1400]){const g=x.createRadialGradient(px,py+oy,0,px,py+oy,r);g.addColorStop(0,c+'66');g.addColorStop(1,c+'00');x.fillStyle=g;x.fillRect(px-r,py+oy-r,2*r,2*r)}}
 x.globalCompositeOperation='source-over'}
paintSky();
/* ---------- size and frame saver ---------- */
let saver=Date.now()-(Number(get('orbs_saver'))||0)<6048e5,favg=16.7,fcount=0;
function resize(){const w=cv.clientWidth||W,h=cv.clientHeight||900;H=clamp(W*h/w,720,1300);const px=Math.min(w*(devicePixelRatio||1),saver?620:1000);cv.width=Math.round(px);cv.height=Math.round(px*H/W);scale=cv.width/W;top0=(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--safe'))||0)*W/w}
addEventListener('resize',resize);
/* ---------- sound ---------- */
let ac=null,sound=get('orbs_sound')!=='0';
function wake(){if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(C)try{ac=new C()}catch(e){}}if(ac&&ac.state!=='running')ac.resume().catch(()=>{})}
function tone(f,d,type='sine',v=.05,delay=0,to=0){const t=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d+.02)}
let noiseBuf=null;function noise(d,v,cut=1200,delay=0){if(!noiseBuf){noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const a=noiseBuf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const t=ac.currentTime+delay,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noiseBuf;f.type='lowpass';f.frequency.setValueAtTime(cut,t);f.frequency.exponentialRampToValueAtTime(80,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(ac.destination);s.start(t,Math.random()*.4,d+.05)}
const lastPlay={};
function sfx(k){if(!sound||!ac||ac.state!=='running')return;const n=performance.now();if(n-(lastPlay[k]||0)<({shot:90,hit:55,boom:60}[k]||30))return;lastPlay[k]=n;
 ({shot(){tone(760,.05,'triangle',.012,0,340)},hit(){tone(210,.04,'square',.012,0,120)},boom(){noise(.32,.13,1500);tone(120,.25,'sine',.09,0,38)},big(){noise(1.1,.26,1700);tone(90,.9,'sine',.16,0,26)},coin(){tone(1250,.06,'sine',.03);tone(1870,.09,'sine',.03,.04)},power(){[440,660,990].forEach((f,i)=>tone(f,.14,'sawtooth',.03,i*.06,f*1.3))},heal(){tone(520,.2,'sine',.05,0,1040)},hurt(){noise(.25,.16,700);tone(170,.3,'sawtooth',.06,0,50)},warn(){tone(620,.14,'square',.03);tone(620,.14,'square',.03,.22)},laser(){tone(180,.8,'sawtooth',.05,0,90);noise(.7,.07,3200)},beam(){tone(90,1.5,'sawtooth',.09,0,55);noise(1.5,.14,2400)},win(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.35,'triangle',.05,i*.1))},up(){[330,440,660,880,1320].forEach((f,i)=>tone(f,.22,'sawtooth',.035,i*.07,f*1.5));noise(.6,.1,4000,.25)},tap(){tone(660,.05,'sine',.03)}}[k]||(()=>{}))()}
/* ---------- game state ---------- */
let state='menu',t=0,time=0,shake=0,slow=0,white=0,score=0,coinsRun=0,gemsRun=0,kills=0,waves=[],waveAt=0,boss=null,banner=null,stage=1;
let P,shots=[],foes=[],bul=[],drops=[],fx=[],texts=[];
const hpMax=()=>80+S.shield*20+(S.tier-1)*30,foeHp=()=>Math.pow(1.38,stage-1);
const dmg=()=>(1+.2*(S.cannon-1))*[1,1.4,2][S.tier-1],rate=()=>.125/(1+.05*(S.engine-1));
function begin(mission){stage=mission;t=time=0;score=coinsRun=gemsRun=kills=0;shots=[];foes=[];bul=[];drops=[];fx=[];texts=[];boss=null;shake=slow=white=0;
 P={x:W/2,y:H+60,tx:W/2,ty:H*.78,hp:hpMax(),safe:2,power:Math.min(3,S.tier),fire:0,miss:0,tilt:0,in:1};planWaves();state='play';banner={a:T('mission')+' '+stage,b:stage===1?T('how'):'',life:2.6};show(null);wake()}
function planWaves(){waves=[];const add=(at,fn)=>waves.push({at,fn});let a=2.2;const n=6+Math.min(5,stage);
 const kinds=[line,vee,darts,snake,gunner,pincer];for(let i=0;i<n;i++){const k=i<2?i:Math.floor(Math.random()*kinds.length);add(a,kinds[k]);if(i%3===2&&stage>1)add(a+1.2,darts);a+=i<2?3.6:4.3-Math.min(1.2,stage*.1)}
 add(a+2.2,()=>{banner={a:T('warning'),b:T('bossName'),life:2.4,warn:true};sfx('warn')});add(a+4.6,spawnBoss);waveAt=0}
const foe=(kind,x,y,o={})=>{const b={1:{hp:4,r:29,w:74,pts:50},2:{hp:6,r:27,w:78,pts:80},3:{hp:44,r:50,w:132,pts:300}}[kind];foes.push(Object.assign({kind,x,y,x0:x,vy:110,age:0,fire:rnd(1,2.4),flash:0,rot:0,...b,hp:b.hp*foeHp()},o))};
function line(){const n=5;for(let i=0;i<n;i++)foe(1,70+i*100,-40-Math.abs(i-2)*0,{vy:125,drop:i===2?'power':''})}
function vee(){for(let i=-2;i<=2;i++)foe(1,W/2+i*78,-40-Math.abs(i)*52,{vy:135,drop:i===0?'power':''})}
function snake(){const s=Math.random()<.5?-1:1;for(let i=0;i<7;i++)foe(1,W/2,-40-i*58,{vy:130,move:'snake',ph:i*.42,s,drop:i===6?'power':''})}
function darts(){for(let i=0;i<4;i++)foe(2,rnd(60,W-60),-50-i*70,{vy:175,move:'dive'})}
function pincer(){for(let i=0;i<4;i++)for(const s of[-1,1])foe(1,W/2+s*330,120+i*46,{move:'side',s,vy:35,delay:i*.22})}
function gunner(){const two=stage>2&&Math.random()<.6;foe(3,two?150:W/2,-70,{move:'hold',hold:rnd(150,230)+top0,drop:'power'});if(two)foe(3,W-150,-130,{move:'hold',hold:rnd(150,230)+top0,drop:'heal'})}
const shoot=(x,y,a,v,k='dot')=>{if(bul.length<420)bul.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,k,r:k==='bloom'?13:k==='fan'?7:6,life:9})};
const aim=(x,y)=>Math.atan2(P.y-y,P.x-x);
function boom(x,y,size,pink){fx.push({k:'fire',x,y,s:size,life:.42,max:.42,pink});fx.push({k:'ring',x,y,s:size*1.25,life:.36,max:.36,pink});const n=Math.min(14,4+size/9);if(fx.length<260)for(let i=0;i<n;i++){const a=Math.random()*TAU,v=rnd(60,150+size*2.4);fx.push({k:'spark',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:rnd(2,4.5),life:rnd(.25,.6),max:.6,pink})}}
function drop(k,x,y){drops.push({k,x:clamp(x,24,W-24),y,vx:rnd(-50,50),vy:rnd(-130,-40),age:0})}
function killFoe(f){f.dead=true;kills++;score+=f.pts*stage;boom(f.x,f.y,f.w*1.15);sfx('boom');if(f.kind===3)shake=Math.max(shake,.35);const n=f.kind===3?6:Math.random()<.7?1:0;for(let i=0;i<n;i++)drop('coin',f.x+rnd(-20,20),f.y);if(f.drop)drop(f.drop==='power'&&P.power>=5?'coin':f.drop,f.x,f.y);else if(P.hp<hpMax()*.45&&Math.random()<.07)drop('heal',f.x,f.y)}
function hurt(d,x,y){if(P.safe>0||state!=='play')return;P.hp-=d;P.safe=1.1;shake=Math.max(shake,.45);boom(P.x,P.y,50);sfx('hurt');if(navigator.vibrate)try{navigator.vibrate(40)}catch(e){}if(P.power>1&&Math.random()<.5)P.power--;if(P.hp<=0){P.hp=0;lose()}}
/* ---------- boss: Octarion ---------- */
const BW=372,BK=BW/860;
function spawnBoss(){boss={x:W/2,y:-190,hp:stage===1?1900:2900*Math.pow(1.6,stage-1),flash:0,mode:'enter',c:0,n:0,emit:0,ang:0,arm:0,lasers:null,beam:null,dead:0,tx:W/2};boss.max=boss.hp;boss.home=200+top0}
const chest=()=>[boss.x,boss.y+54],eyes=()=>[[boss.x-30,boss.y+11],[boss.x+30,boss.y+11]];
function armPos(s){const a=armRot(s),dx=88,dy=80;return[boss.x+s*(122+dx*Math.cos(a)-dy*Math.sin(a)),boss.y+4+dx*Math.sin(a)+dy*Math.cos(a)]}
const armRot=s=>Math.sin(time*1.7+(s>0?0:1.3))*.16+(boss.arm||0)*.25;
const PLAN=[['spray','lasers','fans'],['lasers','spray','beam','fans'],['blooms','beam','lasers','spray']];
function bossTick(dt){const b=boss;b.flash=Math.max(0,b.flash-dt*5);b.c-=dt;b.emit-=dt;b.arm=Math.max(0,b.arm-dt*3);
 if(b.dead>0){b.dead-=dt;b.emit2=(b.emit2||0)-dt;b.y+=dt*10;if(b.emit2<=0){b.emit2=.09;boom(b.x+rnd(-150,150),b.y+rnd(-120,120),rnd(60,130),Math.random()<.5);sfx('boom');shake=Math.max(shake,.3)}
  if(b.dead<=0){white=1;shake=.9;sfx('big');for(let i=0;i<9;i++)boom(b.x+rnd(-130,130),b.y+rnd(-110,110),rnd(120,220),i%2);for(let i=0;i<26;i++)drop(i<5?'gem':'coin',b.x+rnd(-110,110),b.y+rnd(-60,60));score+=5000*stage;kills++;boss=null;state='won';t=0}return}
 const ph=b.hp>b.max*.66?0:b.hp>b.max*.33?1:2,sp=(stage===1?.85:1)+Math.min(.5,(stage-1)*.06)+ph*.08;
 if(b.mode==='enter'){b.y+=(b.home-b.y)*Math.min(1,dt*1.9);if(b.home-b.y<4){b.mode='rest';b.c=.5}return}
 if(!b.beam||b.beam.on<=0){b.x+=clamp(b.tx-b.x,-1,1)*Math.min(Math.abs(b.tx-b.x),dt*(b.mode==='rest'?90:46));if(Math.abs(b.tx-b.x)<3)b.tx=rnd(170,W-170)}b.y=b.home+Math.sin(time*1.3)*9;
 if(b.mode==='rest'){if(b.c<=0){const list=PLAN[ph];b.mode=list[b.n++%list.length];b.emit=0;b.ang=rnd(0,TAU);b.shots=0;
   if(b.mode==='spray')b.c=2.6;if(b.mode==='fans')b.c=2.7;if(b.mode==='blooms')b.c=2.4;
   if(b.mode==='lasers'){b.c=2.35;b.lasers={warn:1.05,a:[-1,1].map(s=>{const x=b.x+s*46,y=b.y+56;return Math.atan2(P.y+40-y,P.x+s*42-x)}),turn:(Math.random()<.5?-1:1)*(.1+ph*.05)};sfx('warn')}
   if(b.mode==='beam'){b.c=3.1;const[x,y]=chest();b.beam={warn:1.35,on:0,a:Math.atan2(H+200-y,P.x-x)};sfx('warn')}}return}
 if(b.mode==='spray'){while(b.emit<=0){b.emit+=.15/sp;b.ang+=.23;const[l,r]=eyes(),n=ph>1?5:4;for(let k=0;k<n;k++){shoot(...l,b.ang+k*TAU/n,150*sp);shoot(...r,-b.ang+k*TAU/n+.4,150*sp)}}}
 else if(b.mode==='fans'){while(b.emit<=0){b.emit+=.62/sp;const s=b.shots++%2?1:-1,[x,y]=armPos(s),a=aim(x,y),n=ph?3:2;b.arm=1;for(let k=-n;k<=n;k++)shoot(x,y,a+k*.17,215*sp,'fan')}}
 else if(b.mode==='blooms'){while(b.emit<=0){b.emit+=.5/sp;const[x,y]=chest(),n=11,o=rnd(0,1);for(let k=0;k<n;k++)shoot(x,y,(k+o)*TAU/n,rnd(105,150)*sp,'bloom')}}
 else if(b.mode==='lasers'){const L=b.lasers;if(L.warn>0){L.warn-=dt;if(L.warn<=0){sfx('laser');shake=Math.max(shake,.25)}}else{L.a=L.a.map(a=>a+L.turn*dt);L.a.forEach((a,i)=>ray(b.x+(i?46:-46),b.y+56,a,9,18))}
  if(b.emit<=0){b.emit=.34/sp;const[l,r]=eyes();shoot(...l,rnd(.3,2.8),140*sp);shoot(...r,rnd(.3,2.8),140*sp)}}
 else if(b.mode==='beam'){const B=b.beam;if(B.warn>0){B.warn-=dt;const[x,y]=chest();if(B.warn>.35){const g=Math.atan2(P.y-y,P.x-x);B.a+=clamp(g-B.a,-.55*dt,.55*dt)}if(B.warn<=0){B.on=1.75;sfx('beam');shake=.5}}else{B.on-=dt;const[x,y]=chest(),g=Math.atan2(P.y-y,P.x-x);B.a+=clamp(g-B.a,-.1*dt,.1*dt);ray(x,y,B.a,32,30);shake=Math.max(shake,.12)}
  if(ph&&b.emit<=0){b.emit=.9/sp;for(const s of[-1,1]){const[x,y]=armPos(s);for(let k=-1;k<=1;k++)shoot(x,y,Math.PI/2+k*.3-s*.15,170*sp,'fan')}}}
 if(b.c<=0){b.mode='rest';b.c=.75-ph*.15;b.lasers=b.beam=null}
}
function ray(x,y,a,w,d){const dx=P.x-x,dy=P.y-y,al=dx*Math.cos(a)+dy*Math.sin(a),si=Math.abs(dy*Math.cos(a)-dx*Math.sin(a));if(al>0&&si<w+7)hurt(d)}
function hitBoss(s){const b=boss;if(!b||b.dead>0||b.mode==='enter')return false;const dx=(s.x-b.x)/112,dy=(s.y-b.y)/132;let on=dx*dx+dy*dy<1||(Math.abs(s.x-b.x)<122&&s.y>b.y+62&&s.y<b.y+128);if(!on)for(const k of[-1,1]){const[x,y]=armPos(k);if(hyp(s.x-x,s.y-y)<30)on=true}
 if(!on)return false;b.hp-=s.d;b.flash=Math.min(.35,b.flash+.12);score+=2;if(Math.random()<.35)fx.push({k:'ring',x:s.x+rnd(-8,8),y:s.y-6,s:rnd(20,44),life:.3,max:.3});if(Math.random()<.5)fx.push({k:'fire',x:s.x,y:s.y-8,s:rnd(16,30),life:.16,max:.16});sfx('hit');
 if(b.hp<=0){b.hp=0;b.dead=1.9;b.lasers=b.beam=null;for(const q of bul)fx.push({k:'fire',x:q.x,y:q.y,s:20,life:.25,max:.25,pink:true});bul=[];slow=.9;P.safe=9}return true}
/* ---------- player ---------- */
function firePlayer(dt){P.fire-=dt;if(P.fire<=0){P.fire+=rate();const p=P.power,d=dmg(),big=p>=3,k=big?'ball':'needle',m=[[-16,0,16],[-26,-9,9,26],[-26,0,26],[-39,-13,13,39],[-52,-26,0,26,52]][p-1],pw=[1,1,2,2.1,2.4][p-1];for(const o of m)shots.push({x:P.x+o,y:P.y-34+Math.abs(o)*.35,vx:0,vy:-900,d:d*pw,k,r:big?13:6});sfx('shot')}
 if(S.missile>0){P.miss-=dt;if(P.miss<=0){P.miss=1.5/(1+.12*(S.missile-1));for(const s of[-1,1])shots.push({x:P.x+s*34,y:P.y,vx:s*120,vy:-160,d:dmg()*(4+S.missile),k:'missile',r:12,home:true,a:-Math.PI/2})}}}
let touch=null;const keys={};
function steer(dt){const kx=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),ky=(keys.ArrowDown||keys.s?1:0)-(keys.ArrowUp||keys.w?1:0);if(kx||ky){const n=hyp(kx,ky);P.tx=P.x+kx/n*430*dt;P.ty=P.y+ky/n*430*dt;P.x=P.tx;P.y=P.ty}
 P.tx=clamp(P.tx,26,W-26);P.ty=clamp(P.ty,150,H-46);const ox=P.x,k=P.in>0?Math.min(1,dt*4):1;P.x+=(P.tx-P.x)*k;P.y+=(P.ty-P.y)*k;P.in-=dt;P.tilt+=(clamp((P.x-ox)/dt/900,-1,1)-P.tilt)*Math.min(1,dt*12)}
/* ---------- step ---------- */
function step(dt){time+=dt;if(slow>0){slow-=dt;dt*=.4}t+=dt;shake=Math.max(0,shake-dt);white=Math.max(0,white-dt*1.4);if(banner&&(banner.life-=dt)<=0)banner=null;
 if(state==='play'||state==='won'){P.safe-=dt;steer(dt);if(state==='play'){firePlayer(dt);while(waveAt<waves.length&&t>=waves[waveAt].at){if(waves[waveAt].fn===spawnBoss&&foes.length&&t<waves[waveAt].at+9)break;waves[waveAt++].fn()}}}
 if(boss)bossTick(dt);
 for(const f of foes){f.age+=dt;f.flash=Math.max(0,f.flash-dt*6);
  if(f.move==='snake'){f.y+=f.vy*dt;f.x=W/2+Math.sin(f.age*2+f.ph)*180*f.s}
  else if(f.move==='dive'){if(f.y<190||!f.lock){f.y+=f.vy*dt;if(f.y>=190){f.lock=aim(f.x,f.y);f.lock=clamp(f.lock,.5,2.64)}}else{f.x+=Math.cos(f.lock)*390*dt;f.y+=Math.sin(f.lock)*390*dt;f.rot=f.lock-Math.PI/2}}
  else if(f.move==='side'){if(f.age>f.delay){f.x-=f.s*150*dt;f.y+=(f.vy+Math.sin(f.age*2)*30)*dt}}
  else if(f.move==='hold'){if(f.age<11){f.y+=(f.hold-f.y)*Math.min(1,dt*1.6);f.x+=Math.cos(f.age*.9)*32*dt}else f.y+=150*dt}
  else f.y+=f.vy*dt;
  f.fire-=dt;if(f.fire<=0&&f.y>20&&f.y<H*.55&&state==='play'){const v=165+Math.min(70,stage*8);if(f.kind===1){f.fire=rnd(2.6,4.6)-Math.min(1.2,stage*.12);shoot(f.x,f.y+14,aim(f.x,f.y),v)}else if(f.kind===3){f.fire=1.35;f.alt=!f.alt;if(f.alt)for(let k=-2;k<=2;k++)shoot(f.x,f.y+30,aim(f.x,f.y)+k*.2,v,'fan');else for(let k=0;k<12;k++)shoot(f.x,f.y,k*TAU/12+f.age,v*.8)}else f.fire=9}
  if(state==='play'&&!f.dead&&hyp(f.x-P.x,f.y-P.y)<f.r+13){hurt(20);if(f.kind!==3)killFoe(f)}
  if(f.y>H+90||f.x<-140&&f.s>0||f.x>W+140&&f.s<0)f.dead=true}
 for(const s of shots){if(s.home){let best=null,bd=1e9;for(const f of foes){const d=hyp(f.x-s.x,f.y-s.y);if(!f.dead&&f.y>0&&d<bd){bd=d;best=f}}if(boss&&!boss.dead&&boss.mode!=='enter')best=best||boss;if(best){const g=Math.atan2(best.y-s.y,best.x-s.x),q=Math.atan2(Math.sin(g-s.a),Math.cos(g-s.a));s.a+=clamp(q,-7*dt,7*dt)}const v=560;s.vx+=(Math.cos(s.a)*v-s.vx)*Math.min(1,dt*6);s.vy+=(Math.sin(s.a)*v-s.vy)*Math.min(1,dt*6)}
  s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.y<-30||s.x<-40||s.x>W+40||s.y>H+60){s.dead=true;continue}
  for(const f of foes)if(!f.dead&&Math.abs(f.x-s.x)<f.r+s.r&&Math.abs(f.y-s.y)<f.r+s.r+6){s.dead=true;f.hp-=s.d;f.flash=.5;if(f.hp<=0)killFoe(f);else{sfx('hit');fx.push({k:'fire',x:s.x,y:s.y-8,s:20,life:.14,max:.14})}break}
  if(!s.dead&&boss&&hitBoss(s))s.dead=true}
 for(const b of bul){b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(b.x<-30||b.x>W+30||b.y<-60||b.y>H+30||b.life<0){b.dead=true;continue}if(state==='play'&&P.safe<=0&&hyp(b.x-P.x,b.y-P.y)<b.r+8){b.dead=true;hurt(b.k==='bloom'?15:10)}}
 const pull=90+S.engine*14;for(const d of drops){d.age+=dt;d.vy=Math.min(150,d.vy+260*dt);d.vx*=Math.pow(.2,dt);const q=hyp(d.x-P.x,d.y-P.y);if(state!=='over'&&(q<pull&&d.age>.25||state==='won'&&d.age>.5)){const v=state==='won'?900:620;d.x+=(P.x-d.x)/q*Math.min(q,v*dt);d.y+=(P.y-d.y)/q*Math.min(q,v*dt)}else{d.x+=d.vx*dt;d.y+=d.vy*dt}
  if(state!=='over'&&hyp(d.x-P.x,d.y-P.y)<30){d.dead=true;if(d.k==='coin'){coinsRun+=5+stage*2;score+=10;sfx('coin')}else if(d.k==='gem'){gemsRun+=2;sfx('coin')}else if(d.k==='power'){if(P.power<5)P.power++;score+=200;sfx('power');texts.push({x:P.x,y:P.y-50,s:T('power'),life:1});fx.push({k:'ring',x:P.x,y:P.y,s:150,life:.4,max:.4})}else{P.hp=Math.min(hpMax(),P.hp+35);sfx('heal');texts.push({x:P.x,y:P.y-50,s:T('repair'),life:1,c:'#7dffab'})}}else if(d.y>H+30)d.dead=true}
 for(const f of fx){f.life-=dt;if(f.k==='spark'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=Math.pow(.1,dt);f.vy*=Math.pow(.1,dt)}}
 for(const q of texts){q.life-=dt;q.y-=36*dt}
 const live=a=>{let j=0;for(let i=0;i<a.length;i++)if(!a[i].dead&&!(a[i].life<=0))a[j++]=a[i];a.length=j};live(shots);live(foes);live(bul);live(drops);live(fx);live(texts);
 if(state==='won'&&t>2.6)win();if(state==='over'&&t>1.5&&t<90){t=99;finish(false)}}
function lose(){state='over';t=0;slow=.7;white=.5;for(let i=0;i<5;i++)boom(P.x+rnd(-30,30),P.y+rnd(-30,30),rnd(80,150),i%2);sfx('big')}
function win(){state='menu';finish(true)}
/* ---------- drawing ---------- */
function line2(x,y,a,w,c,al=1){ctx.globalAlpha=al;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*1700,y+Math.sin(a)*1700);ctx.stroke();ctx.globalAlpha=1}
function drawBoss(){const b=boss,f=b.flash;for(const s of[-1,1]){const i=ART.bossarm;if(ok(i)){const w=360*BK,h=w*i.naturalHeight/i.naturalWidth;ctx.save();ctx.translate(b.x+s*122,b.y+4);ctx.scale(s,1);ctx.rotate(armRot(s));ctx.drawImage(i,-w*.125,-h*.262,w,h);if(f){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=f*.6;ctx.drawImage(i,-w*.125,-h*.262,w,h)}ctx.restore()}}
 pic('boss',b.x,b.y,BW,Math.sin(time*.9)*.015,f)}
function drawRays(){const b=boss;if(!b)return;ctx.lineCap='round';if(b.lasers)b.lasers.a.forEach((a,i)=>{const x=b.x+(i?46:-46),y=b.y+56;if(b.lasers.warn>0)line2(x,y,a,3,'#ff3350',.45+.3*Math.sin(time*30));else{ctx.globalCompositeOperation='lighter';line2(x,y,a,30,'#ff1f7a',.35);line2(x,y,a,17,'#ff3d9a',.8);ctx.globalCompositeOperation='source-over';line2(x,y,a,7,'#fff');img(SP.pink,x,y,70)}});
 if(b.beam){const[x,y]=chest(),B=b.beam;if(B.warn>0){line2(x,y,B.a,64,'#ff2038',.16+.1*Math.sin(time*22));line2(x,y,B.a,2,'#ff6a7a',.8);const k=1.35-B.warn;ctx.globalCompositeOperation='lighter';img(SP.pink,x,y,50+k*90);ctx.globalCompositeOperation='source-over'}else{const w=1+Math.sin(time*50)*.05,e=Math.min(1,B.on*5);ctx.globalCompositeOperation='lighter';line2(x,y,B.a,112*w*e,'#ff1f7a',.3);line2(x,y,B.a,84*w*e,'#ff4aa8',.75);ctx.globalCompositeOperation='source-over';line2(x,y,B.a,56*w*e,'#fff');img(SP.pink,x,y,170)}}}
function draw(){ctx.setTransform(scale,0,0,scale,0,0);const sy=(time*26)%1400;ctx.drawImage(sky,0,sy-1400);ctx.drawImage(sky,0,sy);
 ctx.fillStyle='#cfe0ff';for(const s of stars){const y=((s.y*H+time*(30+s.z*190))%(H+20))-10;ctx.globalAlpha=.25+s.z*.6;ctx.fillRect(s.x,y,s.z>.9?2.4:1.6,s.z>.9?9:s.z>.5?4:1.8)}ctx.globalAlpha=1;
 if(!P)return;ctx.save();if(shake>0)ctx.translate(rnd(-1,1)*shake*14,rnd(-1,1)*shake*14);
 if(boss)drawBoss();
 for(const f of foes)pic('enemy'+f.kind,f.x,f.y,f.w,f.kind===1?Math.sin(f.age*3)*.25:f.rot,f.flash);
 for(const d of drops){if(d.k==='coin'||d.k==='gem'){const n='icon_'+d.k,w=30*(d.k==='gem'?1.2:1);if(ok(ART[n]))img(ART[n],d.x,d.y,w*Math.max(.3,Math.abs(Math.cos(d.age*4))),w)}else img(SP[d.k],d.x,d.y+Math.sin(d.age*5)*3,50)}
 for(const s of shots)s.k==='ball'?img(SP.ball,s.x,s.y,P.power>4?54:46):s.k==='missile'?img(SP.missile,s.x,s.y,40,40,s.a+Math.PI/2):img(SP.needle,s.x,s.y,40);
 drawRays();
 if(state!=='over'){const fl=.8+Math.random()*.4,w=[98,112,130][S.tier-1];ctx.globalCompositeOperation='lighter';for(const o of[-9,9])img(SP.engine,P.x+o*w/80,P.y+w*.4,24,46*fl);ctx.globalCompositeOperation='source-over';if(P.safe<=0||state==='won'||Math.floor(time*16)%2){const i=ART['ship'+S.tier];if(ok(i)){const h=w*i.naturalHeight/i.naturalWidth;ctx.save();ctx.translate(P.x,P.y);ctx.scale(1-Math.abs(P.tilt)*.18,1);ctx.rotate(P.tilt*.12);ctx.drawImage(i,-w/2,-h/2,w,h);ctx.restore()}else pic('x',P.x,P.y,w)}
  ctx.fillStyle='#fff';ctx.strokeStyle='#ff2d6f';ctx.lineWidth=2;ctx.beginPath();ctx.arc(P.x,P.y,4,0,TAU);ctx.fill();ctx.stroke()}
 ctx.globalCompositeOperation='lighter';for(const f of fx){const k=f.life/f.max;if(f.k==='fire'){ctx.globalAlpha=Math.min(1,k*1.6);img(f.pink?SP.pink:SP.fire,f.x,f.y,f.s*(1.5-k*.7))}else if(f.k==='spark'){ctx.globalAlpha=k;ctx.fillStyle=f.pink?'#ff9be0':'#ffd27a';ctx.fillRect(f.x-f.s/2,f.y-f.s/2,f.s,f.s)}else{ctx.globalAlpha=k;ctx.strokeStyle=f.pink?'#ff7ad0':'#ffc83d';ctx.lineWidth=2+k*5;ctx.beginPath();ctx.arc(f.x,f.y,f.s*.5*(1.25-k),0,TAU);ctx.stroke()}}ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 for(const b of bul)b.k==='dot'?img(SP.dot,b.x,b.y,26):b.k==='fan'?img(SP.fan,b.x,b.y,30):img(SP.bloom,b.x,b.y,54);
 ctx.textAlign='center';for(const q of texts){ctx.globalAlpha=Math.min(1,q.life*2);ctx.font='900 19px system-ui,sans-serif';ctx.fillStyle=q.c||'#ffc83d';ctx.fillText(q.s,q.x,q.y)}ctx.globalAlpha=1;ctx.restore();
 if(state==='play'||state==='won')hud();
 if(white>0){ctx.globalAlpha=Math.min(1,white);ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}}
const N=n=>Math.floor(n).toLocaleString('en-GB');
function hud(){const y=top0+10;
 if(boss){const k=boss.hp/boss.max,x=66,w=W-66-70;ctx.fillStyle='#1a0709cc';ctx.beginPath();ctx.roundRect(x-6,y+4,w+12,24,6);ctx.fill();ctx.fillStyle='#4a0d12';ctx.fillRect(x,y+9,w,14);const g=ctx.createLinearGradient(0,y+9,0,y+23);g.addColorStop(0,'#ff6a4a');g.addColorStop(1,'#d80f1f');ctx.fillStyle=g;ctx.fillRect(x,y+9,w*k,14);ctx.fillStyle='#0008';for(const m of[.33,.66])ctx.fillRect(x+w*m,y+9,2,14);if(ok(ART.boss)){ctx.fillStyle='#2a0d10';ctx.strokeStyle='#ff6a4a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(38,y+16,22,0,TAU);ctx.fill();ctx.stroke();ctx.save();ctx.clip();pic('boss',38,y+17,58);ctx.restore()}}
 else{ctx.textAlign='left';ctx.font='800 22px system-ui,sans-serif';ctx.fillStyle='#fff';ctx.fillText(N(score),18,y+24)}
 const by=boss?y+54:y+50;if(ok(ART.icon_coin))img(ART.icon_coin,28,by-6,20);ctx.textAlign='left';ctx.font='700 15px system-ui,sans-serif';ctx.fillStyle='#ffd98a';ctx.fillText(N(coinsRun),42,by);
 const w=120,x=18,yy=H-24,k=P.hp/hpMax();ctx.fillStyle='#0009';ctx.beginPath();ctx.roundRect(x-4,yy-12,w+8,18,6);ctx.fill();ctx.fillStyle=k>.5?'#4be37a':k>.25?'#ffc83d':'#ff4d4d';ctx.fillRect(x,yy-8,w*k,10);
 for(let i=0;i<5;i++){ctx.fillStyle=i<P.power?'#ff8a2e':'#ffffff22';ctx.fillRect(W-18-(5-i)*17,yy-8,13,10)}
 if(banner){const a=Math.min(1,banner.life*1.6);ctx.globalAlpha=a;const cy=H*.4;if(banner.warn){ctx.fillStyle='#c4001d55';ctx.fillRect(0,cy-58,W,112);ctx.fillStyle='#ff3350';for(let i=-1;i<15;i++){const sx=i*44+(time*70)%44;for(const q of[cy-58,cy+46]){ctx.beginPath();ctx.moveTo(sx,q);ctx.lineTo(sx+20,q);ctx.lineTo(sx+12,q+8);ctx.lineTo(sx-8,q+8);ctx.fill()}}}
  ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='900 44px system-ui,sans-serif';ctx.fillText(banner.a,W/2,cy);ctx.font='700 18px system-ui,sans-serif';ctx.fillStyle=banner.warn?'#ffd0d6':'#d8ff35';wrap(banner.b,W/2,cy+32,W-70,24);ctx.globalAlpha=1}}
function wrap(s,x,y,w,lh){let l='';for(const q of (s||'').split(' ')){if(ctx.measureText(l+q).width>w&&l){ctx.fillText(l.trim(),x,y);y+=lh;l=''}l+=q+' '}ctx.fillText(l.trim(),x,y)}
/* ---------- loop ---------- */
let last=0;function loop(n){requestAnimationFrame(loop);const ms=n-last;last=n;if(ms<=0)return;if(paused){return}
 if(state==='play'&&ms<200){fcount++;favg+=(ms-favg)*.04;if(!saver&&fcount>90&&favg>21){saver=true;put('orbs_saver',Date.now());resize()}if(ADMIN&&fcount%20===0)$('fps').textContent=Math.round(1000/favg)+' FPS'+(saver?' · SAVER':'')}
 let dt=Math.min(.05,ms/1000);if(state!=='menu'){while(dt>0){const d=Math.min(dt,.018);step(d);dt-=d}}else time+=dt;draw()}
/* ---------- input ---------- */
let paused=false;const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
cv.addEventListener('pointerdown',e=>{wake();if(state!=='play'||paused)return;try{cv.setPointerCapture(e.pointerId)}catch(q){}const[x,y]=pt(e);touch={id:e.pointerId,x,y}});
cv.addEventListener('pointermove',e=>{if(state!=='play'&&state!=='won')return;const[x,y]=pt(e);if(e.pointerType==='mouse'&&!touch){P.tx=x;P.ty=y;return}if(!touch||touch.id!==e.pointerId)return;P.tx=clamp(P.tx+(x-touch.x)*1.25,26,W-26);P.ty=clamp(P.ty+(y-touch.y)*1.25,150,H-46);touch.x=x;touch.y=y});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(touch&&touch.id===e.pointerId)touch=null});
document.addEventListener('touchmove',e=>{if(e.target===cv)e.preventDefault()},{passive:false});
addEventListener('keydown',e=>{if(e.target.tagName==='SELECT')return;const k=e.key.length===1?e.key.toLowerCase():e.key;keys[k]=true;if(k.startsWith('Arrow')||k===' ')if(state==='play')e.preventDefault();if(k==='Escape'||k==='p')paused?resume():pause()});addEventListener('keyup',e=>{keys[e.key.length===1?e.key.toLowerCase():e.key]=false});
function pause(){if(state!=='play'||paused)return;paused=true;touch=null;for(const k in keys)keys[k]=false;show('pause')}function resume(){paused=false;last=performance.now();show(null)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});addEventListener('blur',pause);
/* ---------- words ---------- */
const L={
 en:{play:'PLAY',hangar:'HANGAR',mission:'MISSION',how:'Drag to move. Your ship fires by itself.',warning:'WARNING',bossName:'OCTARION',power:'POWER UP!',repair:'REPAIR',best:'BEST SCORE',tag:'Shoot everything. Dodge the rest.',victory:'VICTORY',defeat:'DEFEATED',reward:'REWARD',score:'SCORE',next:'NEXT MISSION',retry:'TRY AGAIN',upgrade:'UPGRADE',maxed:'MAX',share:'SHARE SCORE',copied:'COPIED. PASTE IT ANYWHERE',shareText:'I scored {0} on mission {1} of Orbs. Can you beat me?',paused:'PAUSED',resume:'CONTINUE',quit:'LEAVE MISSION',cannon:'Cannon',missile:'Missiles',shield:'Armour',engine:'Engine',newShip:'NEW SHIP',back:'BACK',sound:'Sound',radio:'KOBSTATION radio',tip:'You keep every coin. Upgrade in the hangar and go again.',tryUp:'You can afford an upgrade!',need:'Beat Octarion to earn gems for a new ship.',off:'off',on:'on',failed:'The radio could not start. Try again.'},
 pt:{play:'JOGAR',hangar:'HANGAR',mission:'MISSÃO',how:'Arraste para mover. Sua nave atira sozinha.',warning:'ALERTA',bossName:'OCTARION',power:'MAIS PODER!',repair:'REPARO',best:'MELHOR PONTUAÇÃO',tag:'Atire em tudo. Desvie do resto.',victory:'VITÓRIA',defeat:'DERROTA',reward:'RECOMPENSA',score:'PONTOS',next:'PRÓXIMA MISSÃO',retry:'TENTAR DE NOVO',upgrade:'MELHORAR',maxed:'MÁX',share:'COMPARTILHAR',copied:'COPIADO. COLE ONDE QUISER',shareText:'Fiz {0} pontos na missão {1} do Orbs. Você consegue me superar?',paused:'PAUSADO',resume:'CONTINUAR',quit:'SAIR DA MISSÃO',cannon:'Canhão',missile:'Mísseis',shield:'Blindagem',engine:'Motor',newShip:'NOVA NAVE',back:'VOLTAR',sound:'Som',radio:'Rádio KOBSTATION',tip:'Você fica com todas as moedas. Melhore no hangar e tente de novo.',tryUp:'Você já pode comprar uma melhoria!',need:'Derrote o Octarion para ganhar gemas e trocar de nave.',off:'desligado',on:'ligado',failed:'O rádio não ligou. Tente de novo.'},
 es:{play:'JUGAR',hangar:'HANGAR',mission:'MISIÓN',how:'Arrastra para moverte. Tu nave dispara sola.',warning:'ALERTA',bossName:'OCTARION',power:'¡MÁS PODER!',repair:'REPARACIÓN',best:'MEJOR PUNTUACIÓN',tag:'Dispara a todo. Esquiva el resto.',victory:'VICTORIA',defeat:'DERROTA',reward:'RECOMPENSA',score:'PUNTOS',next:'SIGUIENTE MISIÓN',retry:'REINTENTAR',upgrade:'MEJORAR',maxed:'MÁX',share:'COMPARTIR',copied:'COPIADO. PÉGALO DONDE QUIERAS',shareText:'Hice {0} puntos en la misión {1} de Orbs. ¿Puedes superarme?',paused:'EN PAUSA',resume:'CONTINUAR',quit:'SALIR DE LA MISIÓN',cannon:'Cañón',missile:'Misiles',shield:'Blindaje',engine:'Motor',newShip:'NUEVA NAVE',back:'VOLVER',sound:'Sonido',radio:'Radio KOBSTATION',tip:'Te quedas con todas las monedas. Mejora en el hangar y vuelve a intentarlo.',tryUp:'¡Ya puedes comprar una mejora!',need:'Derrota a Octarion para ganar gemas y cambiar de nave.',off:'apagado',on:'encendido',failed:'La radio no se pudo iniciar. Inténtalo de nuevo.'},
 fr:{play:'JOUER',hangar:'HANGAR',mission:'MISSION',how:'Glisse pour bouger. Ton vaisseau tire tout seul.',warning:'ALERTE',bossName:'OCTARION',power:'PUISSANCE !',repair:'RÉPARATION',best:'MEILLEUR SCORE',tag:'Tire sur tout. Esquive le reste.',victory:'VICTOIRE',defeat:'DÉFAITE',reward:'RÉCOMPENSE',score:'SCORE',next:'MISSION SUIVANTE',retry:'RÉESSAYER',upgrade:'AMÉLIORER',maxed:'MAX',share:'PARTAGER',copied:'COPIÉ. COLLE-LE OÙ TU VEUX',shareText:"J'ai marqué {0} points à la mission {1} d'Orbs. Tu peux me battre ?",paused:'PAUSE',resume:'CONTINUER',quit:'QUITTER LA MISSION',cannon:'Canon',missile:'Missiles',shield:'Blindage',engine:'Moteur',newShip:'NOUVEAU VAISSEAU',back:'RETOUR',sound:'Son',radio:'Radio KOBSTATION',tip:'Tu gardes toutes les pièces. Améliore ton vaisseau au hangar et repars.',tryUp:"Tu peux t'offrir une amélioration !",need:'Bats Octarion pour gagner des gemmes et changer de vaisseau.',off:'coupé',on:'activé',failed:"La radio n'a pas démarré. Réessaie."}};
const ck=(document.cookie.match(/(?:^|; )kr-lang=([a-z]{2})/)||[])[1];let lang=L[ck]?ck:L[(navigator.language||'en').slice(0,2)]?(navigator.language||'en').slice(0,2):'en';
function T(k,...a){let s=L[lang][k]||L.en[k]||k;a.forEach((v,i)=>s=s.replace('{'+i+'}',v));return s}
/* ---------- screens ---------- */
function show(id){for(const s of document.querySelectorAll('.screen'))s.hidden=s.id!==id;$('pauseBtn').hidden=!!id||state!=='play';$('fps').hidden=!ADMIN}
function words(){document.documentElement.lang=lang;for(const e of document.querySelectorAll('[data-t]'))e.textContent=T(e.dataset.t);$('lang').value=lang;$('soundBtn').textContent=T('sound')+': '+T(sound?'on':'off');home(true)}
function home(quiet){$('homeMission').textContent=T('mission')+' '+S.mission;$('homeBest').textContent=N(S.best);$('homeCoins').textContent=N(S.coins);$('homeGems').textContent=N(S.gems);$('homeShip').src=DIR()+'ship'+S.tier+'.png';$('hangarDot').hidden=!canBuy();if(!quiet){state='menu';show('home')}}
const MODS=['cannon','missile','shield','engine'],cost=m=>Math.round(120*Math.pow(1.42,S[m]-(m==='missile'?0:1))/10)*10,capOf=()=>S.tier*5,tierCost=()=>S.tier===1?10:40;
const canBuy=()=>(S.tier<3&&S.gems>=tierCost())||MODS.some(m=>S[m]<capOf()&&S.coins>=cost(m));
function hangar(){$('hCoins').textContent=N(S.coins);$('hGems').textContent=N(S.gems);$('hShip').src=DIR()+'ship'+S.tier+'.png';const box=$('mods');box.textContent='';
 for(const m of MODS){const b=document.createElement('button'),c=cost(m),full=S[m]>=capOf();b.className='mod';b.type='button';b.disabled=full||S.coins<c;const i=new Image();i.src=DIR()+'icon_'+m+'.png';i.alt='';const n=document.createElement('b');n.textContent=T(m);const l=document.createElement('span');l.textContent=S[m]+' / '+capOf();const p=document.createElement('em');p.textContent=full?T('maxed'):N(c);if(!full)p.className='price';b.append(i,n,l,p);b.setAttribute('aria-label',T('upgrade')+' '+T(m)+' '+(full?T('maxed'):c));b.onclick=()=>{if(S.coins<c||S[m]>=capOf())return;S.coins-=c;S[m]++;save();wake();sfx('power');hangar();$('hShip').classList.remove('pop');void $('hShip').offsetWidth;$('hShip').classList.add('pop')};box.append(b)}
 const u=$('tierBtn'),g=tierCost();if(S.tier>=3){u.disabled=true;$('tierText').textContent=T('maxed');$('tierCost').textContent='';$('tierGem').hidden=true}else{u.disabled=S.gems<g;$('tierText').textContent=T('newShip');$('tierCost').textContent=S.gems+' / '+g;$('tierGem').hidden=false}$('need').textContent=S.tier<3&&S.gems<g?T('need'):'';show('hangar')}
$('tierBtn').onclick=()=>{const g=tierCost();if(S.tier>=3||S.gems<g)return;S.gems-=g;S.tier++;save();wake();sfx('up');const s=$('hangar');s.classList.add('evolve');$('tierBtn').disabled=true;setTimeout(()=>{$('hShip').src=DIR()+'ship'+S.tier+'.png'},650);setTimeout(()=>{s.classList.remove('evolve');hangar()},1500)};
let lastEnd=null;
function finish(won){const bonus=won?200+stage*90:0,gm=won?gemsRun:0,coins=Math.round(coinsRun+bonus);S.runs++;S.coins+=coins;S.gems+=gm;S.best=Math.max(S.best,Math.floor(score));if(won&&stage>=S.mission)S.mission=stage+1;save();lastEnd={score:Math.floor(score),stage,won};state='menu';if(won)sfx('win');
 $('end').classList.toggle('lost',!won);$('endTitle').textContent=T(won?'victory':'defeat');$('endScore').textContent=N(score);const r=$('rewards');r.textContent='';for(const[n,v]of[['coin',coins],['gem',gm]]){if(!v)continue;const d=document.createElement('div');d.className='prize';const i=new Image();i.src=DIR()+'icon_'+n+'.png';i.alt=n;const b=document.createElement('b');b.textContent='+'+N(v);d.append(i,b);r.append(d)}
 $('endTip').textContent=canBuy()?T('tryUp'):won?'':T('tip');$('endHangar').classList.toggle('cool',!canBuy());$('endNext').classList.toggle('cool',canBuy());$('endNext').textContent=T(won?'next':'retry');$('shareBtn').textContent=T('share');show('end')}
$('shareBtn').onclick=async()=>{const text=T('shareText',N(lastEnd.score),lastEnd.stage),url='https://orbs.kobs.uk/';if(navigator.share){try{await navigator.share({title:'Orbs',text,url});return}catch(e){if(e&&e.name==='AbortError')return}}try{await navigator.clipboard.writeText(text+' '+url);$('shareBtn').textContent=T('copied')}catch(e){open('https://wa.me/?text='+encodeURIComponent(text+' '+url),'_blank','noopener')}};
const tap=(id,fn)=>$(id).addEventListener('click',()=>{wake();sfx('tap');fn()});
tap('playBtn',()=>begin(S.mission));tap('hangarBtn',hangar);tap('hBack',()=>home());tap('hPlay',()=>begin(S.mission));tap('endNext',()=>begin(S.mission));tap('endHangar',hangar);tap('endHome',()=>home());tap('pauseBtn',pause);tap('resumeBtn',resume);tap('quitBtn',()=>{paused=false;S.coins+=Math.round(coinsRun);save();home()});
$('artBtn').textContent='Art: '+(style==='anime'?'Anime':'Metal');tap('artBtn',()=>{style=style==='anime'?'metal':'anime';put('orbs_art',style);for(const n in ART)ART[n].src=DIR()+n+'.png';$('artBtn').textContent='Art: '+(style==='anime'?'Anime':'Metal');$('homeShip').src=DIR()+'ship'+S.tier+'.png'});
tap('soundBtn',()=>{sound=!sound;put('orbs_sound',sound?'1':'0');words()});$('lang').onchange=e=>{lang=e.target.value;const d=/(^|\.)kobs\.uk$/.test(location.hostname)?'; domain=.kobs.uk':'';document.cookie='kr-lang='+lang+d+'; path=/; max-age=31536000; SameSite=Lax';words()};
/* ---------- KOBSTATION ---------- */
const radio=new Audio();radio.preload='none';let track='';const radioText=s=>{$('radioText').textContent=s||track||T('radio')};
tap('radioBtn',async()=>{if(radio.paused){radio.src='https://stream.kobs.uk/listen/kobstation/radio.mp3?_='+Date.now();radio.volume=.6;try{await radio.play();$('radioIcon').textContent='❚❚';radioText();nowPlaying()}catch(e){radioText(T('failed'))}}else{radio.pause();radio.removeAttribute('src');radio.load();$('radioIcon').textContent='▶';radioText()}});
async function nowPlaying(){try{const r=await fetch('https://stream.kobs.uk/api/nowplaying_static/kobstation.json',{cache:'no-store'});if(!r.ok)return;const d=await r.json(),s=d.now_playing&&d.now_playing.song;track=s&&s.title?(s.title+(s.artist?' · '+s.artist:'')).slice(0,48):'';if(!radio.paused)radioText()}catch(e){}}
setInterval(()=>{if(!radio.paused)nowPlaying()},25000);
/* ---------- start ---------- */
resize();words();home();requestAnimationFrame(n=>{last=n;loop(n)});
if(Q.get('boss')==='1'){const b=$('playBtn');b.addEventListener('click',()=>{waves=[{at:1.2,fn:spawnBoss}];waveAt=0;P.power=3})}
if(ADMIN)window.ORBS={get S(){return S},begin,step,draw,get s(){return{state,t,P,boss,foes,bul,score,coinsRun,gemsRun,H,drops,fx,shots}},hpMax,stop(){paused=true},boss(){waves=[{at:0,fn:spawnBoss}];waveAt=0}};
})();
