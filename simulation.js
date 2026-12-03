/** Deterministic combat model. Coordinates are feet positions in a 1280×720 arena. */
export const WORLD={width:1536,height:864,ground:662.4,left:81.6,right:1454.4};
export const ATTACKS=['bats','dash','spikes','dive','pillars','plunge'];
export const GRIMM_SPEED=1.872;
export const FOCUS_HOLD=.18;
export const COLUMN_DURATION=7;
export const INFERNO_RADIUS=WORLD.width/4;
export const MINI_BLAST_RADIUS=INFERNO_RADIUS/2;
export const PUFFER_END=19.2;
export const COLUMN_ACTIVE_END=6.85;
export const NAIL_DAMAGE=20;
export const SHRIEK_RADIUS=WORLD.height/2;
/** Exact rectangle intersection with a circular +/-45 degree upward sector. */
export function shriekHits(spell,box,radius=SHRIEK_RADIUS){
 const x=clamp(0,box.x-spell.x,box.x+box.w-spell.x);
 const y=Math.max(0,spell.y-box.y-box.h,Math.abs(x));
 return y<=spell.y-box.y&&x*x+y*y<=radius*radius;
}
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const lerp=(a,b,t)=>a+(b-a)*clamp(t,0,1);
const approach=(v,target,step)=>v<target?Math.min(v+step,target):Math.max(v-step,target);
export class Encounter{
 constructor(seed=3471){this.seed=seed;this.events=[];this.pufferPractice=false;this.reset('title');}
 random(){this.seed=(Math.imul(this.seed,1664525)+1013904223)>>>0;return this.seed/4294967296;}
 emit(type,data={}){this.events.push({type,...data});}
 reset(mode='intro'){
  this.mode=mode;this.modeTime=0;this.time=0;this.elapsed=0;this.hitstop=0;this.projectiles=[];this.nightmareFlames=[];this.nightmarePillars=[];this.spikes=[];this.columns=[];this.blasts=[];this.effects=[];this.trails=[];this.events=[];
  this.stats={hits:0,damage:0,heals:0,dashes:0,spells:0,doubleJumps:0};this.attackIndex=0;this.pufferThreshold=0;this.staggerHits=0;this.pendingStagger=false;this.spells=[];this.attackSpeed=GRIMM_SPEED;
  this.player={x:330,y:WORLD.ground,vx:0,vy:0,facing:1,hp:5,soul:0,invuln:0,grounded:true,coyote:.1,jumpBuffer:0,dash:0,dashCooldown:0,dashDirection:0,shadeDash:false,shadeCooldown:0,airDash:false,attack:0,attackAge:0,attackDir:'side',attackHit:false,attackCooldown:0,focus:0,hurt:0,turn:0,land:0,healed:0,animTime:0,state:'idle'};
  this.previous=null;
  Object.assign(this.player,{airJump:false,wings:0,cast:0,castKind:'shade',castCooldown:0,aHeld:0,aDown:false,aAimUp:false,aCancelled:false});
  this.boss={x:950,y:WORLD.ground,hp:3000,maxHp:3000,facing:-1,attack:'idle',age:0,stage:'idle',frame:0,hurt:0,visible:true,vulnerable:false,contact:false,serial:0,flags:new Set(),startX:950,startY:WORLD.ground,targetX:330};
 }
 snapshot(){return {player:{x:this.player.x,y:this.player.y},boss:{x:this.boss.x,y:this.boss.y,serial:this.boss.serial}};}
 start(){this.seed=crypto.getRandomValues(new Uint32Array(1))[0];this.reset('intro');this.boss.x=WORLD.width/2;this.boss.y=WORLD.ground-320;this.emit('start');}
 pause(){if(['intro','playing'].includes(this.mode)){this.resumeMode=this.mode;this.mode='paused';this.emit('pause');}}
 resume(){if(this.mode==='paused'){this.mode=this.resumeMode;this.emit('resume');}}
 fx(kind,x,y,life=.4,scale=1,extra={}){this.effects.push({kind,x,y,life,maxLife:life,scale,age:0,...extra});}
 burst(kind,x,y,count=8){for(let i=0;i<count;i++){const a=this.random()*Math.PI*2,s=50+this.random()*150;this.fx(kind,x,y,.35+this.random()*.5,.12+this.random()*.16,{vx:Math.cos(a)*s,vy:Math.sin(a)*s});}}
 update(dt,input={held:new Set(),pressed:new Set(),released:new Set()}){
  if(['paused','title','won'].includes(this.mode))return;
  this.previous=this.snapshot();
  if(this.hitstop>0){this.hitstop-=dt;return;}
  this.time+=dt;this.modeTime+=dt;
  for(const e of this.effects){e.age+=dt;e.life-=dt;e.x+=(e.vx||0)*dt;e.y+=(e.vy||0)*dt;}
  this.effects=this.effects.filter(e=>e.life>0);
  for(const t of this.trails)t.life-=dt;this.trails=this.trails.filter(t=>t.life>0);
  this.player.invuln=Math.max(0,this.player.invuln-dt);this.boss.hurt=Math.max(0,this.boss.hurt-dt);
  if(this.mode==='intro'){
   this.updatePlayer(dt,input,true);
   this.boss.x=WORLD.width/2;this.boss.y=WORLD.ground-320;this.boss.frame=26;this.boss.visible=true;this.boss.contact=false;
   if(this.modeTime>=.8){this.mode='playing';this.modeTime=0;this.nextAttack();this.emit('fight');}
   return;
  }
  if(this.mode==='dying'){
   const p=this.player;p.vx*=Math.pow(.04,dt);p.x=clamp(p.x+p.vx*dt,WORLD.left,WORLD.right);p.vy+=1850*dt;p.y=Math.min(WORLD.ground,p.y+p.vy*dt);
   if(this.modeTime>2.2){this.mode='dead';this.emit('dead');}return;
  }
  if(this.mode==='victory'){
   this.updatePlayer(dt,input);this.updateHazards(dt);const fall=clamp(this.modeTime/.65,0,1);this.boss.y=lerp(this.boss.defeatStartY??WORLD.ground,WORLD.ground,fall*fall*(3-2*fall));this.boss.frame=this.modeTime<.5?33:this.modeTime<1.5?34:35;
   if(this.modeTime>1.5 && !this.boss.flags.has('end')){this.boss.flags.add('end');this.burst('ember',this.boss.x,this.boss.y-60,32);this.emit('defeat');}
   if(this.modeTime>3.2){this.mode='won';this.emit('won');}return;
  }
  if(this.mode!=='playing')return;
  this.elapsed+=dt;this.updatePlayer(dt,input);const oldX=this.boss.x,oldY=this.boss.y;this.updateBoss(dt);
  const b=this.boss;
  if(['dash','dive'].includes(b.attack)&&['lunge','diving','uppercut'].includes(b.stage)){
   const count=Math.max(1,Math.ceil(Math.hypot(b.x-oldX,b.y-oldY)/18));
   for(let i=0;i<count;i++)this.nightmareFlames.push({x:lerp(oldX,b.x,i/count),y:lerp(oldY,b.y,i/count)-18,life:.65});
  }
  this.updateHazards(dt);
  if(this.mode==='playing'){this.resolveNail();this.resolveContact();}
 }
 updatePlayer(dt,input,intro=false){
  const p=this.player,h=input.held,pressed=input.pressed;p.animTime+=dt;p.land=Math.max(0,p.land-dt);p.healed=Math.max(0,p.healed-dt);p.hurt=Math.max(0,p.hurt-dt);p.turn=Math.max(0,p.turn-dt);
  p.attackCooldown=Math.max(0,p.attackCooldown-dt);p.dashCooldown=Math.max(0,p.dashCooldown-dt);p.shadeCooldown=Math.max(0,p.shadeCooldown-dt);p.coyote=p.grounded?.09:Math.max(0,p.coyote-dt);
  p.darkImmune=Math.max(0,(p.darkImmune||0)-dt);p.wings=Math.max(0,p.wings-dt);p.cast=Math.max(0,p.cast-dt);p.castCooldown=Math.max(0,p.castCooldown-dt);
  if(h.has('KeyA')){if(!p.aDown){p.aHeld=0;p.aCancelled=false;}p.aDown=true;p.aHeld+=dt;p.aAimUp=h.has('ArrowUp');p.aAimDown=h.has('ArrowDown');}
  else{
   if(input.released?.has('KeyA')&&(p.aDown||pressed.has('KeyA'))&&p.aHeld<FOCUS_HOLD&&!p.aCancelled&&!intro)(p.aAimDown||h.has('ArrowDown')?this.castDark():this.castShade(p.aAimUp||h.has('ArrowUp')));
   p.aDown=false;p.aHeld=0;p.aAimUp=false;p.aCancelled=false;
  }
  if(p.attack>0){p.attack-=dt;p.attackAge+=dt;}
  if(pressed.has('KeyZ'))p.jumpBuffer=.12;else p.jumpBuffer=Math.max(0,p.jumpBuffer-dt);
  const direction=(h.has('ArrowRight')?1:0)-(h.has('ArrowLeft')?1:0);
  const focusing=h.has('KeyA')&&p.aHeld>=FOCUS_HOLD&&p.grounded&&p.soul>=33&&p.hp<5&&p.dash<=0&&p.hurt===0&&p.attack<=0&&p.cast<=0&&!direction;
  if(focusing){p.focus+=dt;p.vx=approach(p.vx,0,3000*dt);if(p.focus>=1.05){p.soul-=33;p.hp++;p.focus=0;p.healed=.25;this.stats.heals++;this.fx('heal',p.x,p.y-40,.7,1.1);this.burst('soul',p.x,p.y-40,9);this.emit('heal');}}
  else p.focus=0;
  if(p.jumpBuffer>0&&p.coyote>0&&!focusing&&p.hurt===0){p.vy=-790;p.grounded=false;p.coyote=0;p.jumpBuffer=0;p.animTime=0;this.fx('dust',p.x,p.y,.3,.45);this.emit('jump');}
  else if(pressed.has('KeyZ')&&!p.grounded&&!p.airJump&&!focusing&&p.hurt===0&&p.dash<=0){p.vy=-940;p.airJump=true;p.jumpBuffer=0;p.wings=.45;p.animTime=0;this.stats.doubleJumps++;this.emit('double-jump');}
  if(input.released?.has('KeyZ')&&p.vy<-240)p.vy=-240;
  if(pressed.has('KeyC')&&p.dashCooldown<=0&&!p.airDash&&!focusing&&p.hurt===0){if(direction)p.facing=direction;p.shadeDash=p.shadeCooldown<=0;if(p.shadeDash)p.shadeCooldown=2;p.dash=.18;p.dashCooldown=.7;p.dashDirection=p.facing;p.airDash=!p.grounded;p.vy=0;p.animTime=0;p.attack=0;this.stats.dashes++;this.emit('dash');}
  if(pressed.has('KeyX')&&p.attackCooldown<=0&&!focusing&&p.hurt===0&&p.dash<=0){
   p.attack=.27;p.attackAge=0;p.attackCooldown=.33;p.attackHit=false;p.attackDir=h.has('ArrowUp')?'up':h.has('ArrowDown')&&!p.grounded?'down':'side';this.emit('nail');
  }
  if(direction&&p.dash<=0&&p.hurt===0){if(p.facing!==direction){p.turn=.1;}p.facing=direction;}
  if(p.dash>0){p.dash=Math.max(0,p.dash-dt);p.vx=p.facing*760;p.vy=0;if(Math.floor(p.dash*70)!==Math.floor((p.dash+dt)*70))this.trails.push({x:p.x,y:p.y,facing:p.facing,shade:p.shadeDash,life:.2});}
  else if(p.hurt<=0){if(direction&&p.dashDirection){if(direction!==p.dashDirection)p.vx=direction*295;p.dashDirection=0;}else p.vx=approach(p.vx,focusing?0:direction*295,(direction?2600:3400)*dt);}
  if(p.dark){p.dark+=dt;p.vx=0;if(p.dark<.36)p.vy=p.dark<.16?-260:0;else p.vy=1400;}
  p.x=clamp(p.x+p.vx*dt,WORLD.left,WORLD.right);
  if(p.dash<=0)p.vy+=1850*dt;
  p.y+=p.vy*dt;
  if(p.y>=WORLD.ground){if(p.dark){const duration=Math.max(.4,1-p.dark);p.dark=0;this.spells.push({kind:'dark',x:p.x,y:WORLD.ground,age:0,life:duration,duration,radius:297});this.emit('shriek');}if(!p.grounded&&p.vy>150){p.land=.12;this.fx('dust',p.x,WORLD.ground,.25,.4);}p.y=WORLD.ground;p.vy=0;p.grounded=true;p.airDash=false;p.airJump=false;}else p.grounded=false;
  const old=p.state;p.state=p.hurt>0?'hurt':p.dash>0?'dash':focusing?'focus':p.attack>0?'attack':!p.grounded?(p.vy<0?'jump':'fall'):p.turn>0?'turn':Math.abs(p.vx)>20?'run':p.land>0?'land':'idle';
  if(old!==p.state)p.animTime=0;
 }
 castDark(){const p=this.player;if(p.soul<33||p.hurt>0||p.castCooldown>0)return false;p.dash=0;p.soul-=33;p.dark=.001;p.darkImmune=.8;p.vy=-320;p.grounded=false;p.invuln=Math.max(p.invuln,.8);p.castCooldown=1;p.attack=0;this.emit('shade');return true;}
 castShade(up=false){
  const p=this.player;if(p.soul<33||p.hurt>0||p.dash>0||p.castCooldown>0)return false;
  p.soul-=33;p.cast=up?.45:.25;p.castKind=up?'shriek':'shade';p.castCooldown=up?.5:.32;p.focus=0;p.attack=0;this.stats.spells++;
  if(up)this.spells.push({kind:'shriek',x:p.x,y:p.y-35,age:0,life:1.5,active:.45,radius:SHRIEK_RADIUS,hit:false});
  else this.spells.push({kind:'shade',x:p.x+p.facing*24,y:p.y-35,vx:p.facing*1440,age:0,life:1.7,hit:false});
  this.emit(up?'shriek':'shade');return true;
 }
 beginAttack(kind){
  const b=this.boss,p=this.player;b.attack=kind;b.age=0;b.flags=new Set();b.serial++;b.vulnerable=false;b.contact=false;b.visible=true;
  const left=p.x<WORLD.width/2;b.x=left?WORLD.right-182:WORLD.left+182;b.y=WORLD.ground;b.facing=left?-1:1;
  if(kind==='dash'){b.x=clamp(p.x-b.facing*330,WORLD.left+152,WORLD.right-152);}
  if(kind==='plunge'){b.x=clamp(p.x,WORLD.left+172,WORLD.right-172);b.y=WORLD.ground-(552-100)*.7;b.plungeWarning=.5;b.visible=false;b.stage='smoke-warning';}
  if(kind==='dash'){b.feint=this.random()<.3;}
  if(kind==='dive'){b.x=clamp(p.x-b.facing*260,WORLD.left+152,WORLD.right-152);b.y=WORLD.ground-255;}
  if(kind==='pillars'){b.x=clamp(p.x<WORLD.width/2?850:430,180,1100);b.y=WORLD.ground-230;}
  if(kind==='puffer'){b.x=WORLD.width/2;b.y=WORLD.ground-185;b.lastGap=-1;}
  if(kind==='inferno'){b.x=WORLD.width*(.25+this.random()*.5);b.y=WORLD.ground;}
  if(kind==='firestorm'){
   b.x=WORLD.width/2;b.y=WORLD.ground;
   // Reserve a reachable ground pocket, then scatter all eight circles anew.
   let safe=clamp(p.x+(this.random()-.5)*300,WORLD.left+40,WORLD.right-40);
   safe=p.x<WORLD.width/2?Math.min(safe,560):Math.max(safe,720);b.blastSafeX=safe;this.blasts=[];
   for(let tries=0;this.blasts.length<8&&tries<800;tries++){
    const x=96+this.random()*1088,y=90+this.random()*380;
    const nearX=clamp(x,safe-30,safe+30),nearY=clamp(y,WORLD.ground-57,WORLD.ground);
    if((x-nearX)**2+(y-nearY)**2<(MINI_BLAST_RADIUS+12)**2||this.blasts.some(q=>Math.hypot(x-q.x,y-q.y)<125))continue;
    this.blasts.push({x,y,r:MINI_BLAST_RADIUS,age:0});
   }
   // Bounded fallback remains random and safely above the reserved pocket.
   while(this.blasts.length<8)this.blasts.push({x:96+this.random()*1088,y:90+this.random()*100,r:MINI_BLAST_RADIUS,age:0});
  }
  if(kind==='riposte'){b.x=p.x+(p.x<WORLD.width/2?150:-150);b.facing=p.x<b.x?-1:1;b.stage='guard';b.vulnerable=true;}
  if(kind==='columns'){b.x=WORLD.width/2;this.columns=[160,400,640,880,1120].map((x,i)=>({x,baseX:x,index:i,width:50,top:-50,age:0,active:false}));}
  if(kind==='spikes'){b.x=WORLD.width/2;b.y=WORLD.ground;}
  if(kind==='stagger'){b.x=clamp(p.x+250,WORLD.left+152,WORLD.right-152);b.y=WORLD.ground-105;}
  b.startX=b.x;b.startY=b.y;b.targetX=p.x;b.targetY=p.y;b.frame=26;
  this.emit('attack',{attack:kind});
 }
 finishAttack(){this.columns=[];this.blasts=[];const b=this.boss;b.exitVisible=b.visible;b.exitFrame=b.frame;b.attack='vanish';b.age=0;b.vulnerable=false;b.contact=false;}
 nextAttack(){
  const b=this.boss;
  if(this.pufferPractice){this.beginAttack('puffer');return;}
  if(this.pufferThreshold<3&&b.hp/b.maxHp<=[.75,.5,.25][this.pufferThreshold]){this.pufferThreshold++;this.beginAttack('puffer');return;}
  this.pendingStagger=false;
  const choices=ATTACKS.filter(a=>a!==b.lastAttack);const next=choices[Math.floor(this.random()*choices.length)];b.lastAttack=next;this.beginAttack(next);
 }
 once(key,fn){if(!this.boss.flags.has(key)){this.boss.flags.add(key);fn();}}
 shoot(x,y,vx,vy,kind='fire',extra={}){this.projectiles.push({x,y,vx,vy,kind,age:0,life:6,speed:this.attackSpeed,r:kind==='bat'?13:11,...extra});}
 updateBoss(dt){
  if(this.boss.attack==='plunge'&&this.boss.plungeWarning>0){const b=this.boss;b.plungeWarning=Math.max(0,b.plungeWarning-dt);b.visible=false;b.contact=false;b.vulnerable=false;b.stage='smoke-warning';return;}
  const b=this.boss,p=this.player;b.age+=dt*(b.attack==='puffer'?1.44:['stagger','columns','riposte','riposte-counter','inferno','firestorm'].includes(b.attack)?1:this.attackSpeed);const t=b.age;
  b.visible=true;b.contact=t>.35;b.vulnerable=t>.27;b.stage='anticipation';
  if(b.attack==='vanish'){b.frame=t<.14?24:25;b.visible=b.exitVisible;b.vulnerable=false;b.contact=false;b.stage='vanishing';if(t>.48)this.nextAttack();return;}
  if(t<.24&&!['columns','riposte','riposte-counter','inferno','firestorm'].includes(b.attack)){b.frame=26;return;}
  switch(b.attack){
   case 'bats':{
    b.frame=t<.38?18:t<.55?19:t<.83?20:t<.9+4*.75*GRIMM_SPEED?[20,21,22][Math.floor((t-.83)*8)%3]:23;
    b.stage=t<.83?'anticipation':t<.9+4*.75*GRIMM_SPEED?'casting':'recovery';
    for(let i=0;i<4;i++)if(t>=.9+i*.75*GRIMM_SPEED)this.once('bat'+i,()=>{for(let j=0;j<3;j++)this.shoot(b.x+b.facing*50,WORLD.ground-25-j*65,b.facing*295*1.8,0,'fire',{speed:1.584,r:23,size:86,source:'woven',originY:WORLD.ground-25-j*65,phase:i%2?Math.PI:0});this.emit('fire');});
    if(t>.9+3*.75*GRIMM_SPEED+.8)this.finishAttack();break;
   }
   case 'dash':{
    if(t>=.75&&b.feint)this.once('feint',()=>{const target=2*p.x-b.startX,clearance=150;if(Math.abs(target-p.x)<clearance||target<WORLD.left+clearance||target>WORLD.right-clearance)return;b.x=target;b.startX=target;b.facing=p.x<b.x?-1:1;this.fx('impact',b.x,b.y-80,.2,2);});
    if(t<.8){b.frame=t<.48?6:7;}
    else if(t<1.2){b.stage='lunge';b.contact=true;b.frame=t<1?8:9;b.x=clamp(b.startX+b.facing*720*(t-.8),WORLD.left+10,WORLD.right-10);}
    else if(t<1.85){b.stage='uppercut';b.contact=true;b.frame=10;b.x=clamp(b.startX+b.facing*(288+190*(t-1.2)),WORLD.left+10,WORLD.right-10);b.y=WORLD.ground-310*Math.sin((t-1.2)/.85*Math.PI/2);
     if(t>1.5)this.once('fire',()=>{for(let i=-3;i<=3;i++)this.shoot(b.x+i*28,b.y-95,i*(500/3),-80,'fire',{gravity:600,r:19,size:86,speed:1.44*1.33,source:'uppercut'});this.emit('fire');});
    }else if(t<2.25){b.frame=24;b.vulnerable=false;b.contact=false;}
    else{b.visible=false;b.vulnerable=false;b.stage='recovery';}
    if(t>2.85)this.finishAttack();break;
   }
   case 'dive':{
    if(t>=.9)this.once('drops',()=>{for(let j=-1;j<=1;j++)this.shoot(b.x+j*28,b.y-35,j*170,80,'fire',{gravity:600,r:19,size:86});});
    if(t<.85){b.frame=t<.55?12:13;b.y=b.startY+Math.sin(t*4)*4;}
    else if(t<1.3){b.stage='diving';b.frame=14;b.contact=true;const q=(t-.85)/.45;b.x=lerp(b.startX,b.targetX+b.facing*55,q);b.y=lerp(b.startY,WORLD.ground,q);}
    else if(t<1.88){b.stage='lunge';b.frame=16;b.contact=true;b.y=WORLD.ground;b.x=clamp(b.targetX+b.facing*(55+760*(t-1.3)),WORLD.left,WORLD.right);}
    else{b.stage='recovery';b.frame=t<2.05?17:23;b.y=WORLD.ground;}
    if(t>2.7)this.finishAttack();break;
   }
   case 'spikes':{
    b.x=WORLD.width/2;b.y=WORLD.ground;b.visible=true;b.vulnerable=true;b.stage='planted';
    for(let wave=0;wave<2;wave++)if(t>=.5+wave*1.9)this.once('spike'+wave,()=>{for(let i=0;i<12;i++)this.spikes.push({x:132+i*104.4+wave*52.2,age:0,warn:1.1,active:.7,life:2.05,height:WORLD.ground+30,baseOffset:30,rotation:(this.random()*10-5)*Math.PI/180});this.emit('spikes');});
    if(t>4.6){this.spikes=[];this.finishAttack();}break;
   }
   case 'plunge':{
    b.frame=14;b.stage='diving';b.contact=t>.6;b.y=t<.6?b.startY:lerp(b.startY,WORLD.ground,(t-.6)/.6);
    for(let k=0;k<2;k++)if(t>=.7+k*.2)this.once('rain'+k,()=>{for(const d of [100+this.random()*100,250+this.random()*160])for(const side of [-1,1])this.shoot(clamp(b.x+side*d,40,WORLD.width-40),b.y,0,120,'fire',{gravity:600,r:19,size:86});});
    if(t>=1.2)this.once('splash',()=>{for(let j=-3;j<=3;j++)this.shoot(b.x,WORLD.ground-30,j*130,-450,'fire',{gravity:600,r:19,size:86});this.emit('fire');});
    if(t>2.4)this.finishAttack();break;
   }
   case 'pillars':{
    b.stage='casting';b.contact=true;b.vulnerable=true;b.frame=21;
    for(let i=0;i<4;i++)if(t>=.65+i*.65)this.once('pillar'+i,()=>{this.nightmarePillars.push({x:p.x,age:0,life:2.3,warn:.55});this.emit('fire');});
    if(t>4.5)this.finishAttack();break;
   }
   case 'firestorm':{
    b.x=WORLD.width/2;b.y=WORLD.ground;b.stage=t<2?'charging':'exploding';b.vulnerable=true;b.contact=t>.35;
    for(const blast of this.blasts)blast.age=t;
    if(t>=2)this.once('firestorm-blast',()=>{this.emit('fire');for(const q of this.blasts){const x=clamp(q.x,p.x-12,p.x+12),y=clamp(q.y,p.y-51,p.y-3);if((x-q.x)**2+(y-q.y)**2<=q.r*q.r){this.hurtPlayer(Math.sign(p.x-q.x)||1,1,0);break;}}});
    if(t>=3)this.finishAttack();break;
   }
   case 'inferno':{
    b.x=b.startX;b.y=WORLD.ground;b.stage=t<3?'charging':t<3.4?'exploding':'recovery';b.contact=t<3;b.vulnerable=t<3||t>=3.4;
    if(t>=3)this.once('inferno-blast',()=>{
     this.emit('inferno-blast');this.emit('fire');
     const cy=b.y-150,x=clamp(b.x,p.x-12,p.x+12),y=clamp(cy,p.y-51,p.y-3);
     if((x-b.x)**2+(y-cy)**2<=INFERNO_RADIUS**2)this.hurtPlayer(Math.sign(p.x-b.x)||1,2,0);
    });
    if(t>=4)this.finishAttack();break;
   }
   case 'riposte':{
    b.stage='guard';b.y=WORLD.ground;b.contact=true;b.vulnerable=true;b.facing=p.x<b.x?-1:1;
    if(t>=2){
     // Continue straight into the existing ground lunge/uppercut, without teleporting.
     b.attack='dash';b.age=.8;b.startX=b.x;b.startY=b.y;b.flags=new Set();b.stage='lunge';b.serial++;this.emit('attack',{attack:'dash'});
    }break;
   }
   case 'riposte-counter':{
    b.stage='counter';b.contact=false;b.vulnerable=false;
    if(!b.counterHit&&!(p.dash>0&&p.shadeDash)){
     const dx=b.x-p.x,dy=(b.y-38)-p.y,distance=Math.hypot(dx,dy);
     if(distance>0&&distance<230){const pull=Math.min(distance,900*dt)/distance;p.x=clamp(p.x+dx*pull,WORLD.left,WORLD.right);p.y+=dy*pull;p.vx=0;p.vy=0;p.grounded=false;}
    }
    if(t>=.5)this.finishAttack();break;
   }
   case 'columns':{
    // Real seconds: 1.5 s telegraph/descent, 5.35 s sweep, .15 s extinguish.
    const rise=clamp(t/.6,0,1);b.x=WORLD.width/2;b.y=WORLD.ground-270*(1-(1-rise)**3);
    b.contact=true;b.vulnerable=true;b.stage=t<.6?'rising':t<1.5?'descending':t<COLUMN_ACTIVE_END?'sweeping':'recovery';
    for(const c of this.columns){c.age=t;c.active=t>=1.5&&t<COLUMN_ACTIVE_END;c.x=c.baseX+(t>=1.5?320*Math.sin((Math.min(t,COLUMN_ACTIVE_END)-1.5)*.6125):0);}
    if(t>=.6)this.once('columns-fire',()=>this.emit('fire'));
    if(t>=COLUMN_DURATION)this.finishAttack();break;
   }
   case 'puffer':{
    b.x=WORLD.width/2;b.y=WORLD.ground-185;b.frame=t>19?26:t>18.4?30:t>17.66?32:t<.65?30:Math.floor(t*3)%2?31:32;
    b.contact=t>.7;b.vulnerable=false;b.stage=t<1.1?'anticipation':t<17.66?'barrage':'recovery';
    for(let wave=0;wave<18;wave++)if(t>=1.05+wave*.9)this.once('hunter'+wave,()=>{this.shoot(b.x+(wave%2?60:-60),b.y-50,0,70,'fire',{speed:1,r:19,size:86,source:'hunter'});this.emit('fire');});
    if(t>PUFFER_END){this.projectiles=this.projectiles.filter(q=>q.source!=='hunter');this.finishAttack();}break;
   }
   case 'stagger':{
    b.stage='stagger';b.frame=t<.45?27:t<1.25?28:t<2.55?29:26;b.x=b.startX+Math.sin(t*2)*35;b.y=b.startY+Math.sin(t*4)*13;b.contact=false;b.vulnerable=t>.45&&t<2.55;
    if(t>3.15)this.finishAttack();break;
   }
  }

 }
 updateHazards(dt){
  const p=this.player;
  for(const f of this.nightmareFlames){f.life-=dt;if(Math.abs(p.x-f.x)<28&&p.y>f.y-22&&p.y-55<f.y+22)this.hurtPlayer(Math.sign(p.x-f.x)||1);}
  this.nightmareFlames=this.nightmareFlames.filter(f=>f.life>0);
  for(const f of this.nightmarePillars){f.age+=dt*this.attackSpeed;f.life-=dt*this.attackSpeed;if(f.age>f.warn&&Math.abs(p.x-f.x)<40&&p.y>80)this.hurtPlayer(Math.sign(p.x-f.x)||1);}
  this.nightmarePillars=this.nightmarePillars.filter(f=>f.life>0);
  this.updateSpells(dt);if(!['playing','victory'].includes(this.mode))return;
  for(const c of this.columns){
   if(c.active&&p.x+12>c.x-c.width/2&&p.x-12<c.x+c.width/2&&p.y-3>c.top&&p.y-51<WORLD.ground){
    if(this.hurtPlayer(Math.sign(p.x-c.x)||1)){this.finishAttack();break;}
   }
  }
  for(const q of this.projectiles){const step=dt*(q.speed??this.attackSpeed);q.previousX=q.x;q.previousY=q.y;q.age+=step;q.life-=step;
   
   if(q.source==='hunter'){const dx=p.x-q.x,dy=p.y-25-q.y,d=Math.max(1,Math.hypot(dx,dy));q.vx=approach(q.vx,dx/d*432,1080*step);q.vy=approach(q.vy,Math.abs(dx)>100?clamp(dy*.225,22.5,58.5):Math.max(108,dy/d*306),630*step);if(p.dash>0&&p.shadeDash&&Math.abs(q.x-p.x)<q.r+25&&q.y>p.y-75&&q.y<p.y+25){q.life=0;continue;}if(q.y>=WORLD.ground-q.r){q.life=0;continue;}}
   if(q.source==='woven')q.y=q.originY+18*Math.sin(q.age*7+q.phase);
   q.vy+=(q.gravity||0)*step;q.x+=q.vx*step;q.y+=q.vy*step;
   if(q.source==='puffer-wall'){const u=clamp(q.age/.45,0,1);q.y=lerp(q.originY,q.laneY,u*u*(3-2*u));q.vy=u<1?(q.laneY-q.originY)*6*u*(1-u)/.45:0;}
   if(q.floorY!==undefined&&q.y>=q.floorY){
    q.y=q.floorY;q.vy=0;q.gravity=0;
    if(!q.grounded){q.grounded=true;this.fx('flame',q.x,q.y,.22,.32);if(q.stopOnFloor){q.vx=0;q.life=Math.min(q.life,.1);}else if(q.vx===0)q.life=Math.min(q.life,.22);}
   }
   if(q.y>WORLD.ground+18||q.y<-80||q.x<-90||q.x>WORLD.width+90)q.life=0;
   if(Math.abs(q.x-p.x)<q.r+14&&q.y>p.y-57-q.r&&q.y<p.y+q.r){if(this.hurtPlayer(Math.sign(q.vx)))q.life=0;}
  }
  this.projectiles=this.projectiles.filter(q=>q.life>0);
  for(const s of this.spikes){s.age+=dt*this.attackSpeed;s.life-=dt*this.attackSpeed;if(s.age>s.warn&&s.age<s.warn+s.active&&Math.abs(p.x-(s.x+Math.sin(s.rotation)*(WORLD.ground+30-(p.y-28))))<25.5&&p.y>WORLD.ground-s.height+30)this.hurtPlayer(Math.sign(p.x-s.x)||1);}
  this.spikes=this.spikes.filter(s=>s.life>0);
 }
 nailBox(){const p=this.player;if(p.attackDir==='up')return{x:p.x-32,y:p.y-155,w:64,h:115};if(p.attackDir==='down')return{x:p.x-30,y:p.y-10,w:60,h:95};return{x:p.facing>0?p.x+8:p.x-107,y:p.y-70,w:99,h:68};}
 pufferScale(){const t=this.boss.age,ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};return .8+.22*ease((t-.24)/.96)*(1-ease((t-17.66)/1.34));}
 bossBox(){const b=this.boss,s=this.pufferScale();if(b.stage==='lunge')return{x:b.x-35,y:b.y-82,w:70,h:82};return b.attack==='stagger'?{x:b.x-60,y:b.y-75,w:120,h:75}:b.attack==='puffer'?{x:b.x-75*s,y:b.y-198*s,w:150*s,h:198*s}:{x:b.x-32,y:b.y-153,w:64,h:153};}
 resolveNail(){
  const p=this.player,b=this.boss;if(p.attack<=0||p.attackAge<.045||p.attackAge>.2||p.attackHit)return;
  const a=this.nailBox(),bb=this.bossBox(),overlap=(c,d)=>c.x<d.x+d.w&&c.x+c.w>d.x&&c.y<d.y+d.h&&c.y+c.h>d.y;
  // Flaming bats can be cut away; each swing can clear multiple projectiles.
  for(const q of this.projectiles){if(q.kind==='bat'&&overlap(a,{x:q.x-16,y:q.y-15,w:32,h:30})){q.life=0;this.fx('impact',q.x,q.y,.22,.45);}}
  if(!b.visible||!overlap(a,bb))return;
  if(b.attack==='riposte'){
   p.attackHit=true;b.attack='riposte-counter';b.age=0;b.stage='counter';b.vulnerable=false;b.contact=false;b.serial++;
   b.counterHit=false;p.attack=0;this.emit('nail');return;
  }
  if(b.attack==='puffer'){
   p.attackHit=true;
   if(p.attackDir==='down'&&p.y<=bb.y+12){this.pogo();p.y=Math.min(p.y,bb.y-6);this.fx('impact',p.x,bb.y,.16,.5);this.emit('pogo');}
   return;
  }
  if(!b.vulnerable)return;
  p.attackHit=true;p.soul=Math.min(99,p.soul+11);b.hp=Math.max(0,b.hp-NAIL_DAMAGE);b.hurt=.12;this.stats.hits++;this.staggerHits++;
  
  if(p.attackDir==='down')this.pogo();
  else if(p.attackDir==='side'){p.x=clamp(p.x-p.facing*5,WORLD.left,WORLD.right);}
  this.fx('impact',clamp(p.x,bb.x,bb.x+bb.w),clamp(p.y-40,bb.y,bb.y+bb.h),.25,.9);this.burst('soul',p.x,p.y-45,5);this.hitstop=.035;this.emit('hit');
  this.checkVictory();
 }
 pogo(){const p=this.player;p.vy=-560;p.airDash=false;p.airJump=false;p.dashCooldown=0;p.grounded=false;}
 checkVictory(){
  const b=this.boss,p=this.player;
  if(b.hp<=0&&this.mode==='playing'){this.mode='victory';this.modeTime=0;b.flags=new Set();b.contact=false;b.vulnerable=false;b.defeatStartY=b.y;this.hitstop=0;this.columns=[];this.blasts=[];p.invuln=10;this.emit('victory');}
 }
 updateSpells(dt){
  const b=this.boss,box=this.bossBox();
  for(const q of this.spells){
   q.previousX=q.x;q.age+=dt;q.life-=dt;
   if(q.kind==='dark'){const dx=clamp(q.x,box.x,box.x+box.w)-q.x,dy=clamp(q.y,box.y,box.y+box.h)-q.y;if(!q.hit&&dx*dx+dy*dy<=q.radius*q.radius){q.hit=true;b.hp=Math.max(0,b.hp-NAIL_DAMAGE*3);this.checkVictory();}continue;}
   if(q.kind==='shriek'){
    if(q.age<=q.active&&!q.hit&&this.mode==='playing'&&b.visible&&(b.vulnerable||b.attack==='puffer')&&shriekHits(q,box,q.radius*clamp(q.age/.18,0,1))){
     q.hit=true;b.hp=Math.max(0,b.hp-NAIL_DAMAGE*5);b.hurt=.12;this.fx('impact',b.x,b.y-80,.3,1.1);this.emit('hit');this.checkVictory();
    }
    continue;
   }
   q.x+=q.vx*dt;
   // Sweep the projectile's leading body through this tick, avoiding tunnelling.
   const left=Math.min(q.previousX,q.x)-28,right=Math.max(q.previousX,q.x)+28;
   if(this.mode==='playing'&&b.visible&&(b.vulnerable||b.attack==='puffer')&&!q.hit&&right>box.x&&left<box.x+box.w&&q.y+16>box.y&&q.y-16<box.y+box.h){
    q.hit=true;b.hp=Math.max(0,b.hp-NAIL_DAMAGE*3);b.hurt=.12;this.fx('impact',b.x,q.y,.25,.8);this.emit('hit');this.checkVictory();
   }
  }
  this.spells=this.spells.filter(q=>q.life>0&&q.x>-200&&q.x<WORLD.width+200);
 }
 resolveContact(){
  const b=this.boss,p=this.player;
  if(b.visible&&b.attack==='riposte-counter'){
   // The pull must bring the Knight into Grimm before the counter deals damage.
   if(!b.counterHit&&Math.hypot(p.x-b.x,(p.y-27)-(b.y-65))<=22)b.counterHit=this.hurtPlayer(Math.sign(p.x-b.x)||1);
   return;
  }
  if(!b.visible||!b.contact)return;
  // Inset ellipses follow the solid mask/body, rather than the empty corners
  // of a tall rectangular hitbox or the wide decorative trailing cloak.
  let shapes;
  if(b.attack==='puffer'){const s=this.pufferScale();shapes=[[0,-82,76,70],[0,-170,13,18]].map(shape=>shape.map(v=>v*s));}
  else if(b.stage==='lunge')shapes=[[0,-40,18,25],[-b.facing*24,-25,35,18]];
  else if(b.stage==='diving')shapes=[[0,-35,16,28],[-b.facing*20,-72,16,30]];
  else shapes=[[0,-132,12,21],[0,-67,18,47]];
  for(const [dx,dy,rx,ry]of shapes){const cx=b.x+dx,cy=b.y+dy,x=clamp(cx,p.x-12,p.x+12),y=clamp(cy,p.y-51,p.y-3);if(((x-cx)/rx)**2+((y-cy)/ry)**2<1){if(this.hurtPlayer(Math.sign(p.x-b.x)||1)&&b.attack==='columns')this.finishAttack();break;}}
 }
 hurtPlayer(direction=1,damage=2,hitPause=.065){
  const p=this.player;if(this.mode!=='playing'||p.invuln>0||p.darkImmune>0||(p.dash>0&&p.shadeDash))return false;
  p.hp=Math.max(0,p.hp-damage);this.stats.damage+=damage;p.invuln=1.35;p.hurt=.28;p.focus=0;p.aCancelled=true;p.attack=0;p.dash=0;p.dashDirection=0;p.vx=direction*320;p.vy=-280;p.grounded=false;
  this.hitstop=hitPause;this.fx('impact',p.x,p.y-40,.35,.8);this.burst('soul',p.x,p.y-40,8);this.emit('hurt');
  if(p.hp<=0){this.mode='dying';this.modeTime=0;this.projectiles=[];this.nightmareFlames=[];this.nightmarePillars=[];this.spikes=[];this.columns=[];this.blasts=[];this.spells=[];this.boss.contact=false;this.emit('dying');}return true;
 }
}
