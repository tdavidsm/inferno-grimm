// Run with node tests/stag.cjs from the checkout root.
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('inferno-ka.js','utf8');
function part(a,b){const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)}
const {Encounter,PendulumEncounter,WORLD,clamp}=new Function('const modules={};'+part('modules["simulation"]=','modules["animation"]=')+
 'const {Encounter,WORLD,clamp,lerp}=modules.simulation;'+part('class PendulumEncounter','const Sound=class')+
 'return {Encounter,PendulumEncounter,WORLD,clamp}')();
const keys=s=>new Set(s?s.split(','):[]);
function step(g,held='',pressed='',released=''){
 g.events=[];g.update(1/120,{held:keys(held),pressed:keys(pressed),released:keys(released)});
}
function replay(seed,changes,limit=24000){
 const g=new PendulumEncounter();g.start(seed);
 let held='',i=0,t=0;const stages=new Set(),hits=[];
 for(;t<limit&&!['dead','won'].includes(g.mode);t++){
  const row=changes[i]?.[0]===t?changes[i++]:null;
  if(row)held=row[1];
  step(g,held,row?.[2],row?.[3]);
  if(g.events.some(e=>e.type==='hurt'))hits.push([t,g.boss.attack,g.player.hp]);
  if(g.mode==='playing')stages.add([g.phase,g.boss.attack,g.boss.stage].join('/'));
 }
 return {seed,mode:g.mode,ticks:t,hp:g.player.hp,boss:g.boss.hp,damage:g.stats.damage,hits,stages:[...stages]};
}
module.exports={PendulumEncounter,step,replay};
if(require.main===module){
 const legacy=new Encounter(),stag=new PendulumEncounter();
 for(const name of ['updatePlayer','resolveNail','nailBox','hurtPlayer','castDark','castShade','updateSpells','pogo'])assert.equal(stag[name],legacy[name]);
 legacy.reset('intro');stag.reset('intro');
 // Isolated movement fixture only. No collision suppression in any combat run.
 for(const g of [legacy,stag]){
  g.nextAttack=g.updateBoss=g.resolveContact=()=>{};
  g.boss.visible=false;
 }
 const cycle=['ArrowRight','ArrowRight,KeyZ','ArrowRight','KeyX','ArrowLeft,KeyZ','ArrowLeft,KeyC','','KeyA','ArrowUp,KeyX','','ArrowLeft',''];
 let last='';
 for(let t=0;t<1440;t++){
  const h=cycle[Math.floor(t/20)%cycle.length];
  const diff=(a,b)=>[...keys(a)].filter(k=>!keys(b).has(k)).join(',');
  for(const g of [legacy,stag])step(g,h,diff(h,last),diff(last,h));
  assert.deepEqual(stag.player,legacy.player);assert.deepEqual(stag.nailBox(),legacy.nailBox());last=h;
 }
 // A second isolated trace starts from identical earned resources and uses
 // legal key transitions to exercise every spell plus Focus healing.
 const abilityLegacy=new Encounter(),abilityStag=new PendulumEncounter();
 for(const g of [abilityLegacy,abilityStag]){
  g.reset('playing');g.nextAttack=g.updateBoss=g.resolveContact=()=>{};
  g.boss.visible=false;g.player.hp=3;g.player.soul=132;
 }
 const abilityInput=t=>{
  const ranges=[[0,4,'KeyA'],[70,74,'ArrowUp,KeyA'],[150,154,'ArrowDown,KeyA'],[320,490,'KeyA']];
  const held=ranges.find(([a,b])=>t>=a&&t<b)?.[2]||'';
  const start=ranges.find(([a])=>t===a)?.[2]||'';
  const end=ranges.find(([,b])=>t===b)?.[2]||'';
  return{held,pressed:start,released:end};
 };
 const abilityKinds=new Set(),abilityEvents=new Set();
 for(let t=0;t<540;t++){
  const input=abilityInput(t);
  for(const g of [abilityLegacy,abilityStag])step(g,input.held,input.pressed,input.released);
  for(const q of abilityStag.spells)abilityKinds.add(q.kind);
  for(const e of abilityStag.events)abilityEvents.add(e.type);
  assert.deepEqual(abilityStag.player,abilityLegacy.player);
  assert.deepEqual(abilityStag.spells,abilityLegacy.spells);
  assert.deepEqual(abilityStag.effects,abilityLegacy.effects);
  assert.deepEqual(abilityStag.trails,abilityLegacy.trails);
  assert.deepEqual(abilityStag.stats,abilityLegacy.stats);
  assert.deepEqual(abilityStag.events,abilityLegacy.events);
  assert.equal(abilityStag.seed,abilityLegacy.seed);
 }
 assert.deepEqual([...abilityKinds].sort(),['dark','shade','shriek']);
 assert(abilityEvents.has('heal'));
 const ability={ticks:540,kinds:[...abilityKinds].sort(),hp:abilityStag.player.hp,soul:abilityStag.player.soul,
  heals:abilityStag.stats.heals,spells:abilityStag.stats.spells};
 function hazardDamage(kind,inside){
  const g=new PendulumEncounter();g.reset('playing');g.boss.visible=false;g.boss.contact=false;
  g.player.hp=5;g.player.invuln=0;const h={kind,age:.8,life:2,x:600,y:330};
  if(kind==='gear'){Object.assign(h,{r:34,vx:0,vy:0,spin:0});g.player.x=h.x+(inside?51.5:52);g.player.y=h.y+30;}
  if(kind==='lane'){Object.assign(h,{warn:.68,active:.28});g.player.x=h.x+(inside?50.5:51);g.player.y=WORLD.ground;}
  if(kind==='phase-ring'){h.x=500;h.y=300;const r=h.age*460;g.player.x=h.x+r+(inside?23.5:24);g.player.y=h.y+30;}
  if(kind==='pendulum'){
   Object.assign(h,{boss:{x:700},direction:1,age:1.4});
   const u=clamp((h.age-.75)/1.30,0,1),angle=-1.28*Math.cos(Math.PI*u);
   const x=h.boss.x+310*Math.sin(angle),y=WORLD.ground-40-110*(1-Math.cos(angle));
   g.player.x=x+(inside?47:48);g.player.y=y+30;
  }
  g.stagHazards=[h];g.updateHazards(0);return 5-g.player.hp;
 }
 const collision={};
 for(const kind of ['pendulum','gear','lane','phase-ring']){
  const inside=hazardDamage(kind,true),outside=hazardDamage(kind,false);
  assert.equal(inside,2,`${kind} must damage just inside its documented boundary`);
  assert.equal(outside,0,`${kind} must not damage at its documented outside boundary`);
  collision[kind]={inside,outside};
 }
 const victoryCleanup=new PendulumEncounter();victoryCleanup.reset('playing');
 victoryCleanup.stagHazards=[{kind:'gear'},{kind:'phase-ring'}];victoryCleanup.boss.hp=0;victoryCleanup.checkVictory();
 assert.equal(victoryCleanup.mode,'victory');assert.equal(victoryCleanup.stagHazards.length,0);
 const idle=[];
 for(const seed of [1,3471,3542148703])for(const x of [81.6,330,768,1454.4]){
  const g=new PendulumEncounter();g.start(seed);g.player.x=x;
  let t=0;const hits=[];
  while(g.mode!=='dead'&&t<10800){step(g);t++;if(g.events.some(e=>e.type==='hurt'))hits.push([t,g.boss.attack,g.player.hp]);}
  idle.push({seed,x,ticks:t,mode:g.mode,hits});
  assert.equal(g.mode,'dead');g.start(seed);assert.equal(g.player.hp,5);assert.equal(g.boss.hp,1200);assert.equal(g.stagHazards.length,0);
 }
 const inputs=JSON.parse(fs.readFileSync('tests/stag-inputs.js','utf8').split('=')[1].split(';')[0]),replays={};
 for(const [name,{seed,changes,result}] of Object.entries(inputs)){
  const actual=replay(seed,changes);assert.deepEqual(actual,result);replays[name]=actual;
 }
 function assertStrictTimes(changes,label){
  for(let i=1;i<changes.length;i++)assert(changes[i][0]>changes[i-1][0],
   `${label} must preserve strictly increasing input timestamps at row ${i}`);
  return changes;
 }
 function shiftSuffix(changes,shift,cutoff=240){
  return assertStrictTimes(changes.map(([t,...rest])=>[t>=cutoff?t+shift:t,...rest]),
   `suffix shift ${shift}`);
 }
 function shiftPulse(changes,index,shift){
  return assertStrictTimes(changes.map((row,i)=>{
   const [t,...rest]=row;return i===index||i===index+1?[t+shift,...rest]:row.slice();
  }),`pulse ${index} shift ${shift}`);
 }
 const seeds=[1,3471,3542148703],shifts=[-5,-2,-1,0,1,2,5],suffixRuns=[];
 for(const seed of seeds)for(const shift of shifts){
  const {mode,damage,hp,boss,ticks}=replay(seed,shiftSuffix(inputs.hitless.changes,shift));
  suffixRuns.push({seed,shift,mode,damage,hp,boss,ticks});
 }
 const pulseIndexes=inputs.hitless.changes.map((row,index)=>({row,index}))
  .filter(({row,index})=>row[0]>=240&&row[2]&&index+1<inputs.hitless.changes.length&&
   inputs.hitless.changes[index+1][0]-row[0]<=8&&
   inputs.hitless.changes[index-1][0]<row[0]-1&&
   inputs.hitless.changes[index+2]?.[0]>inputs.hitless.changes[index+1][0]+1)
  .map(({index})=>index);
 const pulseRuns=[];
 for(const seed of seeds)for(const index of pulseIndexes)for(const shift of [-1,1]){
  const at=inputs.hitless.changes[index][0];
  const {mode,damage,hp,boss,ticks}=replay(seed,shiftPulse(inputs.hitless.changes,index,shift));
  pulseRuns.push({seed,index,at,shift,mode,damage,hp,boss,ticks});
 }
 console.log(JSON.stringify({playerTicks:1440,ability,collision,idle,replays,
  timing:{cutoff:240,shifts,suffixRuns,pulseIndexes,pulseRuns}},null,2));
}


