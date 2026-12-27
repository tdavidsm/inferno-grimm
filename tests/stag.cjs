// Run with node tests/stag.cjs from the checkout root.
const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('inferno-ka.js','utf8');
function part(a,b){const i=src.indexOf(a),j=src.indexOf(b,i);assert(i>=0&&j>i);return src.slice(i,j)}
const {Encounter,PendulumEncounter}=new Function('const modules={};'+part('modules["simulation"]=','modules["animation"]=')+
 'const {Encounter,WORLD,clamp,lerp}=modules.simulation;'+part('class PendulumEncounter','const Sound=class')+
 'return {Encounter,PendulumEncounter}')();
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
 const idle=[];
 for(const seed of [1,3471,3542148703])for(const x of [81.6,330,768,1454.4]){
  const g=new PendulumEncounter();g.start(seed);g.player.x=x;
  let t=0;const hits=[];
  while(g.mode!=='dead'&&t<10800){step(g);t++;if(g.events.some(e=>e.type==='hurt'))hits.push([t,g.boss.attack,g.player.hp]);}
  idle.push({seed,x,ticks:t,mode:g.mode,hits});
  assert.equal(g.mode,'dead');g.start(seed);assert.equal(g.player.hp,5);assert.equal(g.boss.hp,1200);assert.equal(g.stagHazards.length,0);
 }
 const inputs=JSON.parse(fs.readFileSync('tests/stag-inputs.js','utf8').split('=')[1].split(';')[0]);
 for(const {seed,changes,result} of Object.values(inputs))assert.deepEqual(replay(seed,changes),result);
 const runs=[];
 for(const seed of [1,3471,3542148703])for(const shift of [-5,-2,-1,0,1,2,5]){
  const {mode,damage,hp,boss,ticks}=replay(seed,inputs.hitless.changes.map(([t,...a])=>[t>100?t+shift:t,...a]));
  runs.push({seed,shift,mode,damage,hp,boss,ticks});
 }
 console.log(JSON.stringify({playerTicks:1440,idle,runs},null,2));
}
