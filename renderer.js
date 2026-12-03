import {WORLD,clamp,lerp,COLUMN_DURATION,COLUMN_ACTIVE_END,INFERNO_RADIUS,MINI_BLAST_RADIUS} from './simulation.js';
import {grimmPose,PoseTransition} from './animation.js';
import {SpriteRig} from './sprite-rig.js';
import {GRIMM_SHEETS,grimmSheet} from './grimm-sheets.js';
const fxFrames={bat:0,fire:3,spike:5,teleport:6,flame:7,slash:8,impact:9,soul:10,heal:11,mask:12,emptyMask:13,ember:14,candle:15,dust:10};
export async function loadAssets(embedded=null){
 if(embedded){
  const entries=await Promise.all(Object.entries(embedded.images).map(async([key,src])=>{const img=new Image();img.src=src;await img.decode();return[key,img];}));
  return{...Object.fromEntries(entries),atlas:embedded.atlas};
 }
 const base=new URL('./',import.meta.url);
 const atlas=await fetch(new URL('atlas.json',base)).then(r=>{if(!r.ok)throw Error('Sprite manifest failed to load');return r.json();});
 const files=[...['descending-dark','grimm-fireballs','grimm-ground-spike','arena','knight','grimm','effects','wings','shade-soul','abyss-shriek','fire-columns','shade-dash','inferno-fireball'].map(key=>[key,`${key}.${key==='arena'?'webp':'png'}`]),...GRIMM_SHEETS.map(key=>[`grimm-${key}`,`grimm-${key}.png`])];
 const entries=await Promise.all(files.map(async([key,file])=>{const img=new Image();img.src=new URL(file,base).href;await img.decode();return[key,img];}));return{...Object.fromEntries(entries),atlas};
}
export class Renderer{
 constructor(canvas,assets){this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:false});this.assets=assets;this.rig=new SpriteRig(assets);this.knightTransition=new PoseTransition(.055);this.lastMode=null;this.clock=0;this.shake=0;this.flash=0;this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;this.embers=Array.from({length:30},(_,i)=>({x:(i*149.43)%1280,y:(i*81.7)%720,s:3+i%5,speed:8+i%7,phase:i*1.47}));this.resize();}
 resize(){const rect=this.canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2,1920/Math.max(1,rect.width),1080/Math.max(1,rect.height)),w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));if(this.canvas.width!==w||this.canvas.height!==h){this.canvas.width=w;this.canvas.height=h;this.hudCache=null;this.backgroundCache=null;this.spriteCache=new Map();this.spritePixels=0;this.infernoCache=null;}this.ctx.setTransform(w/1280,0,0,h/720,0,0);this.ctx.imageSmoothingEnabled=true;this.ctx.imageSmoothingQuality='high';if(!this.infernoCache)this.prepareInferno();}
 prepareInferno(){
  // Prepare once behind the loading screen (and on resolution changes).
  // Dedicated retention prevents the general sprite LRU from evicting the blast.
  this.infernoCache=new Map();
  for(let frame=0;frame<16;frame++)this.cachedSprite('grimm-inferno',frame,.72);
  const a=this.assets.atlas['inferno-fireball'][0];this.cachedSprite('inferno-fireball',0,INFERNO_RADIUS*2/a.w);this.cachedSprite('inferno-fireball',0,MINI_BLAST_RADIUS*2/a.w);
  // Touch each prepared surface before combat so first-use uploads happen here.
  for(const image of this.infernoCache.values())this.ctx.drawImage(image,0,0);
  const radius=INFERNO_RADIUS,reach=Math.sqrt(radius*radius-150*150),image=document.createElement('canvas'),sx=this.canvas.width/1280,sy=this.canvas.height/720;
  image.width=Math.ceil(radius*2*sx);image.height=Math.ceil((radius+158)*sy);
  const c=image.getContext('2d');c.setTransform(sx,0,0,sy,radius*sx,radius*sy);
  const glow=c.createRadialGradient(0,0,20,0,0,radius);glow.addColorStop(0,'rgba(245,20,35,.37)');glow.addColorStop(.8,'rgba(220,8,28,.28)');glow.addColorStop(1,'rgba(240,20,35,.03)');c.fillStyle=glow;c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.fill();c.strokeStyle='rgba(255,55,65,.85)';c.lineWidth=3;c.stroke();
  c.translate(0,150);c.scale(1,.1);const floor=c.createRadialGradient(0,0,0,0,0,reach);floor.addColorStop(0,'rgba(255,80,90,.8)');floor.addColorStop(.85,'rgba(255,20,40,.65)');floor.addColorStop(1,'rgba(180,0,20,0)');c.fillStyle=floor;c.fillRect(-reach,-reach,reach*2,reach*2);this.infernoWarning=image;this.ctx.drawImage(image,0,0);
  const tile=document.createElement('canvas'),r=MINI_BLAST_RADIUS;tile.width=Math.ceil(r*2*sx);tile.height=Math.ceil(r*2*sy);const tc=tile.getContext('2d');tc.setTransform(sx,0,0,sy,r*sx,r*sy);const red=tc.createRadialGradient(0,0,0,0,0,r);red.addColorStop(0,'rgba(255,60,70,.55)');red.addColorStop(.8,'rgba(235,12,35,.3)');red.addColorStop(1,'rgba(255,25,45,.1)');tc.fillStyle=red;tc.beginPath();tc.arc(0,0,r-2,0,Math.PI*2);tc.fill();tc.strokeStyle='#ff4c62';tc.lineWidth=3;tc.stroke();this.blastWarning=tile;this.ctx.drawImage(tile,0,0);
 }
 cachedSprite(sheet,frame,scale){
  // Reuse high-quality resampling for repeated sizes. Animated shrinking/growing
  // effects keep their original path, so they don't churn through the cache.
  const fixed=sheet!=='effects'||[.3,8/256,10/256,12/256,14/256,16/256,18/256,20/256,32/256,40/256,54/256,72/256,77/256,86/256,132/256,135/256].includes(scale);
  if(!fixed)return null;
  this.spriteCache??=new Map();this.spritePixels??=0;
  const key=`${sheet}:${frame}:${scale}`,pinned=sheet==='grimm-inferno'||sheet==='inferno-fireball',found=(pinned?this.infernoCache:this.spriteCache).get(key);
  if(found&&pinned)return found;
  if(found){this.spriteCache.delete(key);this.spriteCache.set(key,found);return found;}
  const a=this.assets.atlas[sheet][frame],image=document.createElement('canvas');
  image.width=Math.max(1,Math.ceil(a.w*scale*this.canvas.width/1280));image.height=Math.max(1,Math.ceil(a.h*scale*this.canvas.height/720));
  const ctx=image.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(this.assets[sheet],a.x,a.y,a.w,a.h,0,0,image.width,image.height);
  if(pinned){this.infernoCache.set(key,image);return image;}
  const pixels=image.width*image.height;
  while(this.spritePixels+pixels>8*1024*1024&&this.spriteCache.size){const key=this.spriteCache.keys().next().value,old=this.spriteCache.get(key);this.spritePixels-=old.width*old.height;this.spriteCache.delete(key);}
  if(pixels<=8*1024*1024){this.spriteCache.set(key,image);this.spritePixels+=pixels;}
  return image;
 }
 sprite(sheet,frame,x,y,scale=1,flip=false,alpha=1,rotation=0){const c=this.ctx,a=this.assets.atlas[sheet][frame];if(!a||alpha<=0||scale<=0)return;const cached=this.cachedSprite(sheet,frame,scale);c.save();c.globalAlpha*=alpha;c.translate(x,y);if(rotation)c.rotate(rotation);c.scale(flip?-scale:scale,scale);if(cached)c.drawImage(cached,0,0,cached.width,cached.height,-a.anchorX,-a.anchorY,a.w,a.h);else c.drawImage(this.assets[sheet],a.x,a.y,a.w,a.h,-a.anchorX,-a.anchorY,a.w,a.h);c.restore();}
 effect(kind,x,y,size=80,alpha=1,rotation=0){this.sprite('effects',typeof kind==='number'?kind:fxFrames[kind],x,y,size/256,false,alpha,rotation);}
 grimm(game,x,y,title=false){
  const action=grimmSheet(game),b=game.boss,c=this.ctx;
  c.save();c.filter=b.hurt>0?'brightness(2) saturate(3)':'brightness(1.7) saturate(3)';
  if(action)this.sprite(action.sheet,action.frame,x,y,action.scale,action.flip&&b.facing===1);
  else{
   const pose=grimmPose(game),frame=pose.mix<.5?pose.a:pose.b;
   // Legacy title/puffer/defeat drawings remain intact too: no cloth rig.
   this.sprite('grimm',frame,x,y,title?1.28:pose.scale,b.facing===1,pose.opacity);
  }
  c.restore();
 }
 shriek(q){
  const c=this.ctx,active=q.age<=q.active;
  const frame=active?Math.min(11,Math.floor(q.age/q.active*12)):12+Math.min(3,Math.floor((q.age-q.active)/1.05*4));
  const fade=active?.9:.65*Math.pow(clamp(q.life/1.05,0,1),1.25);
  c.save();c.beginPath();c.moveTo(q.x,q.y);c.arc(q.x,q.y,q.radius,-Math.PI*.75,-Math.PI*.25);c.closePath();c.clip();
  this.sprite('abyss-shriek',frame,q.x,q.y,1.8,false,fade);
  if(active)for(let i=0;i<9;i++){
   const u=clamp((q.age-i*.009)/.34,0,1),a=(i/8-.5)*Math.PI/2,dx=Math.sin(a)*q.radius,dy=Math.cos(a)*q.radius;
   // x is quadratic in upward distance: individual spirits follow parabolas.
   const x=q.x+dx*(.35*u+.65*u*u),y=q.y-dy*u,rotation=Math.atan2(-dy,dx*(.35+1.3*u));
   this.sprite('shade-soul',4+Math.floor(q.age*20+i)%4,x,y,.19,false,Math.sin(u*Math.PI)*.85,rotation);
  }
  c.restore();
 }
 playerFrame(p,game){
  if(['dying','dead'].includes(game.mode))return 30+Math.min(5,Math.floor(game.modeTime*3));
  if(p.state==='hurt')return p.hurt>.18?30:p.hurt>.09?31:32;
  if(p.state==='dash')return 48+Math.min(3,Math.floor(p.animTime*23));
  if(p.state==='focus')return p.focus<.18?44:p.focus<.45?45:46;
  if(p.state==='attack'){if(p.attackDir==='up')return 36+Math.min(3,Math.floor(p.attackAge/.075));if(p.attackDir==='down')return 40+Math.min(3,Math.floor(p.attackAge/.075));return p.attackAge<.055?18:p.attackAge<.17?19:p.attackAge<.22?20:23;}
  if(p.state==='run')return 6+Math.floor(p.animTime*14)%6;
  if(p.state==='jump')return p.animTime<.04?12:p.animTime<.15?13:14;
  if(p.state==='fall')return 15;if(p.state==='turn')return p.turn>.05?3:4;if(p.state==='land')return p.land>.06?16:17;if(p.healed>0)return 47;
  return [0,1,2,1,0,5][Math.floor(p.animTime*5)%6];
 }
 draw(game,dt,interpolation=1){
  if(game.mode==='won')dt=0;
  this.clock+=dt;this.shake=Math.max(0,this.shake-dt*10);this.flash=Math.max(0,this.flash-dt*3);const c=this.ctx,t=this.clock,p={...game.player},b={...game.boss};
  const phase=game.mode==='title'?this.clock:game.time;
  if(game.previous&&!['paused','title','dead','won'].includes(game.mode)){
   p.x=lerp(game.previous.player.x,p.x,interpolation);p.y=lerp(game.previous.player.y,p.y,interpolation);
   if(game.previous.boss.serial===b.serial){b.x=lerp(game.previous.boss.x,b.x,interpolation);b.y=lerp(game.previous.boss.y,b.y,interpolation);}
  }
  if(this.lastMode!==game.mode&&['title','intro'].includes(game.mode))this.knightTransition.clear();this.lastMode=game.mode;
  c.save();c.clearRect(0,0,1280,720);const ox=this.reduced?0:(p.x-640)*-.0025;
  if(!this.backgroundCache){
   const sx=this.canvas.width/1280,sy=this.canvas.height/720;
   this.backgroundCache=[[1288,725,0,this.assets.arena.height],[1280,168,720,this.assets.arena.height-720]].map(([w,h,y,sh])=>{const image=document.createElement('canvas');image.width=Math.ceil(w*sx);image.height=Math.ceil(h*sy);const c=image.getContext('2d',{alpha:false});c.imageSmoothingQuality='high';c.drawImage(this.assets.arena,0,y,this.assets.arena.width,sh,0,0,image.width,image.height);return image;});
  }
  const zoom=1.1,targetX=clamp(p.x,640/zoom,WORLD.width-640/zoom);this.cameraX??=targetX;this.cameraX=lerp(this.cameraX,targetX,1-Math.exp(-dt*6));c.save();c.translate(640,552);c.scale(zoom,zoom);c.translate(-this.cameraX,-WORLD.ground);
  c.drawImage(this.backgroundCache[0],ox-4,-3,WORLD.width+8,WORLD.height+5);
  c.drawImage(this.backgroundCache[1],0,WORLD.ground,WORLD.width,WORLD.height-WORLD.ground);
  if(game.mode==='title'){c.fillStyle='rgba(9,4,13,.15)';c.fillRect(0,0,1280,720);}
  if(b.attack==='puffer'&&game.mode==='playing'){c.fillStyle=`rgba(105,0,27,${.06+Math.sin(t*2)*.025})`;c.fillRect(0,0,1280,720);}
  for(const e of this.embers){const y=(e.y-t*e.speed)%680;this.effect('ember',e.x+Math.sin(t*.35+e.phase)*14,(y+680)%680,e.s*2,.2+Math.sin(t+e.phase)*.08);}
  c.save();if(!this.reduced)c.translate(Math.sin(t*89)*this.shake*.9,Math.cos(t*73)*this.shake*.5);
  if(b.attack==='inferno'&&b.age<3){c.save();c.globalAlpha=.35+.65*clamp(b.age/3,0,1);c.drawImage(this.infernoWarning,b.x-INFERNO_RADIUS,b.y-150-INFERNO_RADIUS,INFERNO_RADIUS*2,INFERNO_RADIUS+158);c.restore();}
  for(const q of game.blasts)if(q.age<2){c.save();c.beginPath();c.rect(0,0,WORLD.width,WORLD.ground+8);c.clip();c.globalAlpha=.45+.55*clamp(q.age/2,0,1);c.drawImage(this.blastWarning,q.x-q.r,q.y-q.r,q.r*2,q.r*2);c.restore();}
  for(const column of game.columns){
   const age=column.age,x=column.x;
   if(age<1.5){
    c.save();c.translate(x,WORLD.ground);c.scale(.5,.32);c.globalCompositeOperation='screen';const glow=c.createRadialGradient(0,0,0,0,0,80);glow.addColorStop(0,'rgba(255,105,110,1)');glow.addColorStop(.45,'rgba(255,15,35,.95)');glow.addColorStop(1,'rgba(150,0,15,0)');c.globalAlpha=.9+.1*Math.sin(age*14);c.fillStyle=glow;c.fillRect(-80,-80,160,160);c.restore();
   }
   if(age>=.6){
    const progress=clamp((age-.6)/.9,0,1),bottom=lerp(column.top,WORLD.ground,progress),frame=age<1.5?Math.min(3,Math.floor(progress*4)):age<COLUMN_ACTIVE_END?4+Math.floor((age-1.5)*20)%8:12+Math.min(3,Math.floor((age-COLUMN_ACTIVE_END)/.15*4));
    // Stretch only the descending VFX length; preserve its pointed flame tip.
    c.save();if(age<1.5){const a=this.assets.atlas['fire-columns'][frame],tip=[190,300,307,307][frame];c.translate(x,column.top);c.scale(.5,Math.max(.001,(bottom-column.top)/tip));this.sprite('fire-columns',frame,0,a.anchorY,1,false,.75);}else{const a=this.assets.atlas['fire-columns'][frame];c.translate(x,WORLD.ground);c.scale(.5,(WORLD.ground-column.top)/a.anchorY);this.sprite('fire-columns',frame,0,0,1);}c.restore();
   }
  }
  for(const s of game.spikes){const scale=s.age<s.warn?.12:Math.min(clamp((s.age-s.warn)/.12,0,1),clamp((s.warn+s.active+.2-s.age)/.2,0,1));c.save();c.beginPath();c.rect(0,0,WORLD.width,WORLD.ground);c.clip();c.translate(s.x,WORLD.ground+30);c.rotate(s.rotation);c.scale(1.25,scale*(WORLD.ground+30)/448);this.sprite('grimm-ground-spike',0,0,0,1);c.restore();}

  if(game.mode==='title'){
   this.grimm({...game,time:this.clock},925,559,true);
   this.effect('ember',908,399,13,.7);
  }
  else{
   if(b.visible&&!['dead','won'].includes(game.mode)){
    this.grimm(game,b.x,b.y);
   }
   for(const trail of game.trails)this.sprite(trail.shade?'shade-dash':'knight',trail.shade?3:25,trail.x,trail.y,trail.shade?.4:.45,trail.facing<0,trail.life/.2*.25);
   if(p.wings>0)this.sprite('wings',Math.min(11,Math.floor((.45-p.wings)/.45*12)),p.x,p.y-32,.45);
   const alpha=p.invuln>0&&game.mode==='playing'?(Math.floor(t*16)%2?.4:1):1;if(p.dark)this.sprite('descending-dark',Math.min(7,Math.floor(p.dark*18)),p.x,p.y,.3);else if(p.dash>0&&p.shadeDash)this.sprite('shade-dash',Math.min(7,Math.floor((.18-p.dash)/.18*8)),p.x,p.y,.4,p.facing<0);else this.rig.paint(c,'knight',this.knightTransition.sample(this.playerFrame(p,game),game.mode==='paused'?0:dt),{x:p.x,y:p.y,scale:.45,flip:p.facing<0,alpha,phase,cloth:this.reduced?0:2});
   if(p.cast>0&&p.castKind==='shade')this.sprite('shade-soul',Math.min(3,Math.floor((.25-p.cast)*16)),p.x+p.facing*30,p.y-35,.35,p.facing<0,.8);
   if(p.focus>0){this.effect('heal',p.x,p.y-43,135,.35+clamp(p.focus,0,.7)*.65);for(let i=0;i<3;i++)this.effect('soul',p.x+Math.sin(t*5+i*2)*26,p.y-25-((t*50+i*24)%70),18,.6);}
   if(p.attack>0&&p.attackAge>.04&&p.attackAge<.22){const progress=(p.attackAge-.04)/.18,opacity=Math.sin(progress*Math.PI)*.8,x=p.x+(p.attackDir==='side'?p.facing*62:0),y=p.y+(p.attackDir==='up'?-108:p.attackDir==='down'?38:-38),rot=p.attackDir==='up'?-Math.PI/2:p.attackDir==='down'?Math.PI/2:p.facing<0?Math.PI:0;this.effect('slash',x,y,125,opacity,rot);}
  }
  for(const q of game.blasts)if(q.age>=2&&q.age<2.65){const age=q.age-2,a=this.assets.atlas['inferno-fireball'][0];c.save();c.beginPath();c.rect(0,0,WORLD.width,WORLD.ground+8);c.clip();this.sprite('inferno-fireball',0,q.x,q.y,q.r*2/a.w,false,clamp((.65-age)/.4,0,1),age*Math.PI*8);c.restore();}
  if(b.attack==='inferno'&&b.age>=3&&b.age<3.65){
   const age=b.age-3,a=this.assets.atlas['inferno-fireball'][0],grow=.9+.1*clamp(age/.06,0,1),fade=clamp((.65-age)/.4,0,1);
   c.save();c.beginPath();c.rect(0,0,WORLD.width,WORLD.ground+8);c.clip();c.translate(b.x,b.y-150);c.scale(grow,grow);this.sprite('inferno-fireball',0,0,0,INFERNO_RADIUS*2/a.w,false,fade,age*Math.PI*8);c.restore();
  }
  for(const f of game.nightmareFlames)this.effect('flame',f.x,f.y,72,Math.min(1,f.life*5));
  for(const f of game.nightmarePillars){
   if(f.age<f.warn){c.save();c.fillStyle=`rgba(255,35,55,${.35+.4*f.age/f.warn})`;c.beginPath();c.ellipse(f.x,WORLD.ground,40,9,0,0,Math.PI*2);c.fill();c.restore();}
   else{c.save();c.translate(f.x,WORLD.ground);c.scale(.35,1.8);this.sprite('fire-columns',8+Math.floor(f.age*12)%4,0,0,1,false,Math.min(1,f.life*3));c.restore();}
  }
  for(const q of game.spells){if(q.kind==='dark'){this.sprite('descending-dark',8+Math.min(7,Math.floor(q.age/(q.duration||.5)*8)),q.x,q.y,q.radius*2/256,false,clamp(q.life/.2,0,1));continue;}if(q.kind==='shriek'){this.shriek(q);continue;}const frame=q.age<.12?Math.min(3,Math.floor(q.age/.03)):q.life<.15?8+Math.min(3,Math.floor((.15-q.life)/.0375)):4+Math.floor(q.age*18)%4;this.sprite('shade-soul',frame,lerp(q.previousX??q.x,q.x,interpolation),q.y,.48,q.vx<0);}
  for(const q of game.projectiles)this.sprite('grimm-fireballs',Math.floor(q.age/(q.duration||.5)*8)%this.assets.atlas['grimm-fireballs'].length,q.x,q.y,(q.size??72)/172*1.68,false,1,Math.atan2(q.vy,q.vx)-Math.PI);

  for(const e of game.effects){const fade=clamp(e.life/e.maxLife,0,1);this.effect(e.kind,e.x,e.y,(e.kind==='dust'?90:130)*e.scale,fade,e.kind==='dust'?Math.PI/2:0);}
  if(game.columns.length){c.save();c.globalAlpha=clamp(b.age/.3,0,1)*clamp((COLUMN_DURATION-b.age)/.15,0,1);const haze=c.createLinearGradient(0,0,0,210);haze.addColorStop(0,'#66091d');haze.addColorStop(.25,'rgba(112,9,29,.97)');haze.addColorStop(.65,'rgba(115,9,30,.55)');haze.addColorStop(1,'rgba(100,5,25,0)');c.fillStyle=haze;c.fillRect(0,0,1280,210);c.restore();}
  if(b.attack==='plunge'&&b.plungeWarning>0){const progress=1-b.plungeWarning/.5;for(let i=0;i<7;i++){const angle=i*Math.PI*2/7;this.effect('teleport',b.x+Math.cos(angle)*(35+progress*55),b.startY-65+Math.sin(angle)*45,220+progress*70,.65);}}
  if(game.superAnthony&&game.mode!=='title')this.debugAreas(game);
  if(game.mode==='intro'||(game.mode==='paused'&&game.resumeMode==='intro')){const a=game.modeTime;for(let i=0;i<7;i++)this.effect('teleport',b.x+Math.sin(i*2.4)*90,b.y-60+Math.cos(i*2.4)*50,260,Math.max(0,1-a/.8)*.8);c.save();c.globalCompositeOperation='screen';this.effect('impact',b.x,b.y-80,260,Math.max(0,1-a/.45));c.restore();}
  c.restore();c.restore();this.effect('candle',44+ox*2,602,132,.8);this.effect('candle',1236+ox*2,602,132,.8);
  if(this.flash>0){c.fillStyle=`rgba(245,222,218,${this.flash*.1})`;c.fillRect(0,0,1280,720);}
  if(game.mode!=='title')this.hud(game);
  if(game.mode==='dying'){c.fillStyle=`rgba(9,5,15,${clamp((game.modeTime-.8)/3,0,.45)})`;c.fillRect(0,0,1280,720);}c.restore();
 }
 debugAreas(game){
  const c=this.ctx,p=game.player,b=game.boss;c.save();c.lineWidth=1.5;
  const box=(r,color)=>{c.strokeStyle=color;c.strokeRect(r.x,r.y,r.w,r.h);},circle=(x,y,r,color)=>{c.strokeStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke();};
  box({x:p.x-14,y:p.y-57,w:28,h:57},p.invuln>0?'#a0ffff':'#00ff80');
  if(b.visible){box(game.bossBox(),b.vulnerable?'#00ffff':'#888888');if(b.contact){let shapes=b.attack==='puffer'?[[0,-82,76,70],[0,-170,13,18]].map(a=>a.map(v=>v*game.pufferScale())):b.stage==='lunge'?[[0,-40,18,25],[-b.facing*24,-25,35,18]]:b.stage==='diving'?[[0,-35,16,28],[-b.facing*20,-72,16,30]]:[[0,-132,12,21],[0,-67,18,47]];for(const [dx,dy,rx,ry]of shapes){c.strokeStyle='#ff4040';c.beginPath();c.ellipse(b.x+dx,b.y+dy,rx,ry,0,0,Math.PI*2);c.stroke();}}}
  if(p.attack>0)box(game.nailBox(),'#ffff00');
  for(const q of game.projectiles)box({x:q.x-q.r,y:q.y-q.r,w:q.r*2,h:q.r*2},'#ff5050');
  for(const q of game.spells){if(q.kind==='dark')circle(q.x,q.y,q.radius,'#ffff00');else if(q.kind==='shriek'){c.strokeStyle='#ffff00';c.beginPath();c.moveTo(q.x,q.y);c.arc(q.x,q.y,q.radius*clamp(q.age/.18,0,1),-Math.PI*.75,-Math.PI*.25);c.closePath();c.stroke();}else box({x:Math.min(q.previousX??q.x,q.x)-28,y:q.y-16,w:Math.abs(q.x-(q.previousX??q.x))+56,h:32},'#ffff00');}
  for(const f of game.nightmareFlames)box({x:f.x-28,y:f.y-22,w:56,h:44},'#ff5050');
  for(const f of game.nightmarePillars)box({x:f.x-40,y:80,w:80,h:WORLD.ground-80},f.age>f.warn?'#ff5050':'#aaaaaa');
  for(const s of game.spikes){c.save();c.translate(s.x,WORLD.ground+30);c.transform(1,0,-Math.sin(s.rotation),1,0,0);box({x:-25.5,y:-s.height,w:51,h:s.height},s.age>s.warn&&s.age<s.warn+s.active?'#ff5050':'#aaaaaa');c.restore();}
  for(const q of game.columns)box({x:q.x-q.width/2,y:q.top,w:q.width,h:WORLD.ground-q.top},'#ff5050');
  for(const q of game.blasts)circle(q.x,q.y,q.r,'#ff5050');c.restore();
 }
 hud(game){
  const p=game.player,b=game.boss,showBoss=['playing','paused','victory','won'].includes(game.mode);
  const key=[p.hp,p.soul,b.hp,b.maxHp,showBoss].join(':');
  if(this.hudCache?.key!==key){
   const main=this.ctx,sx=this.canvas.width/1280,sy=this.canvas.height/720;
   const tiles=[];
   try{for(const [x,y,w,h]of [[20,15,330,110],[430,630,420,60]]){
    const image=document.createElement('canvas');image.width=Math.ceil(w*sx);image.height=Math.ceil(h*sy);
    const c=image.getContext('2d');c.setTransform(sx,0,0,sy,-x*sx,-y*sy);c.imageSmoothingQuality='high';this.ctx=c;this.paintHud(game);tiles.push({image,x,y,w,h});
   }}finally{this.ctx=main;}
   this.hudCache={key,tiles};
  }
  for(const {image,x,y,w,h}of this.hudCache.tiles)this.ctx.drawImage(image,x,y,w,h);
  this.ctx.save();this.ctx.font='10px Arial';this.ctx.fillStyle=p.shadeCooldown<=0?'#eee7f5':'#a99aac';this.ctx.fillText(p.shadeCooldown<=0?'SHADE DASH READY':`SHADE DASH ${p.shadeCooldown.toFixed(1)}s`,114,119);this.ctx.restore();
  if(p.focus>0){this.ctx.save();this.ctx.fillStyle='#cbd2e2';this.ctx.fillRect(114,92,192*clamp(p.focus/1.05,0,1),2);this.ctx.restore();}
 }
 paintHud(game){
  const c=this.ctx,p=game.player,b=game.boss;c.save();c.shadowColor='#08050d';c.shadowBlur=12;this.effect('soul',68,64,77,.26+.74*p.soul/99);c.fillStyle='#e6dee6';c.font='13px Georgia';c.textAlign='center';c.fillText(String(p.soul),68,72);c.font='8px Arial';c.letterSpacing='2px';c.fillStyle='#aa93a4';c.fillText('SOUL',68,108);c.shadowBlur=0;c.strokeStyle='#745765';c.lineWidth=1;c.beginPath();c.arc(68,65,32,.6,Math.PI*2+.6);c.stroke();c.strokeStyle='#e0d9e7';c.lineWidth=2;c.beginPath();c.arc(68,65,32,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.001,p.soul/99));c.stroke();
  for(let i=0;i<5;i++)this.effect(i<p.hp?'mask':'emptyMask',130+i*40,61,40,i<p.hp?1:.4);
  if(['playing','paused','victory','won'].includes(game.mode)){c.textAlign='center';c.font='10px Georgia';c.letterSpacing='4px';c.fillStyle='#c4a4ac';c.fillText('INFERNO KING GRIMM',640,655);c.letterSpacing='0px';c.fillStyle='#38232d';c.fillRect(461,669,358,3);c.fillStyle='#ba5366';c.fillRect(461,669,358*b.hp/b.maxHp,3);c.fillStyle='#a8808c';c.font='12px Georgia';c.fillText('◇',448,675);c.fillText('◇',832,675);}c.restore();
 }
 introduction(t){const c=this.ctx,alpha=Math.min(clamp(t/.5,0,1),clamp((3.7-t)/.6,0,1));c.save();c.globalAlpha=alpha;c.textAlign='center';c.fillStyle='#eee1de';c.shadowColor='#000';c.shadowBlur=15;c.font='12px Georgia';c.letterSpacing='5px';c.fillText('TROUPE MASTER',640,625);c.font='44px Georgia';c.letterSpacing='9px';c.fillText('GRIMM',640,678);c.restore();}
}
