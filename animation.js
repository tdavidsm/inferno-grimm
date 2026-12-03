/** Pose timelines are evaluated continuously, independent of the physics tick.
 * Repeated keys deliberately hold a pose while the cloth rig keeps it alive.
 */
export const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
export function sampleTrack(keys,time){
 if(time<=keys[0][0])return{a:keys[0][1],b:keys[0][1],mix:0};
 for(let i=1;i<keys.length;i++)if(time<keys[i][0]){
  const [start,a]=keys[i-1],[end,b]=keys[i],duration=end-start;
  // Move the rig through the whole interval, but exchange ink drawings quickly
  // around its midpoint. Long transparent dissolves create duplicate faces.
  const window=Math.min(.075,duration*.7);
  return{a,b,morph:smooth((time-start)/duration),mix:smooth((time-start-duration/2+window/2)/window)};
 }
 const frame=keys.at(-1)[1];return{a:frame,b:frame,mix:0};
}
export const GRIMM_TRACKS={
 bow:[[0,0],[.4,0],[.85,1],[1.2,2],[1.65,3],[2.2,3],[2.75,4],[3.25,5],[3.7,5]],
 bats:[[0,25],[.12,26],[.24,18],[.46,19],[.76,20],[.9,22],[1.08,21],[1.28,22],[1.46,21],[1.66,22],[1.88,21],[2.2,23],[3.05,23]],
 dash:[[0,25],[.12,26],[.24,6],[.58,7],[.79,7],[.9,8],[1.15,9],[1.32,10],[1.7,11],[1.85,24],[2.1,25]],
 dive:[[0,25],[.12,26],[.24,12],[.58,13],[.84,13],[.96,14],[1.2,15],[1.34,16],[1.78,16],[1.97,17],[2.24,23],[2.7,23]],
 spikes:[[0,26],[.18,24],[.4,25],[.5,25]],
 inflate:[[0,25],[.12,26],[.24,18],[.53,30],[.86,32],[1.2,31]],
 deflate:[[17.66,31],[18.1,32],[18.4,30],[19,26],[19.2,26]],
 stagger:[[0,25],[.12,26],[.24,27],[.65,28],[1.25,29],[2.2,29],[2.55,28],[2.88,27],[3.15,26]],
 defeat:[[0,33],[.45,34],[1.2,34],[1.7,35],[3.2,35]],
 idle:[[0,0],[1.25,5],[2.5,0]]
};
export function grimmPose(game){
 const b=game.boss,t=b.age;
 let pose,opacity=b.visible?1:0,scale=.8,cloth=4,stretchX=1,stretchY=1;
 if(game.mode==='title')pose=sampleTrack(GRIMM_TRACKS.idle,game.time%2.5);
 else if(game.mode==='intro')pose=sampleTrack(GRIMM_TRACKS.bow,game.modeTime);
 else if(['victory','won'].includes(game.mode)){
  pose=sampleTrack(GRIMM_TRACKS.defeat,game.modeTime);opacity=1-smooth((game.modeTime-2)/1.2);cloth=8;
 }else if(b.attack==='vanish'){
  pose=sampleTrack([[0,b.exitFrame??23],[.14,24],[.3,25]],t);opacity=(b.exitVisible?1:0)*(1-smooth(t/.3));cloth=8;
 }else if(b.attack==='puffer'){
  if(t<1.2)pose=sampleTrack(GRIMM_TRACKS.inflate,t);
  else if(t>17.66)pose=sampleTrack(GRIMM_TRACKS.deflate,t);
  else pose=sampleTrack([[0,31],[.23,32],[.58,31]],(t-1.2+.58*10)%.58);
  const inflate=smooth((t-.24)/.96)*(1-smooth((t-17.66)/1.34));
  scale=.8+.22*inflate;stretchX=1+.035*Math.sin((t-1.2)*Math.PI*2/.58)*inflate;stretchY=1-.025*Math.sin((t-1.2)*Math.PI*2/.58)*inflate;cloth=3;
 }else{pose=sampleTrack(GRIMM_TRACKS[b.attack]??GRIMM_TRACKS.idle,t);cloth=['dash','dive'].includes(b.attack)?7:b.attack==='stagger'?8:4;}
 if(!['title','intro','victory','won'].includes(game.mode)&&b.attack!=='vanish'){
  opacity*=smooth(t/.2);
  if(b.attack==='spikes')opacity*=1-smooth((t-.27)/.23);
  if(b.attack==='dash'&&t>1.85)opacity*=1-smooth((t-1.85)/.25);
 }
 // Pose recoil is blended into the rig, not an instant replacement of a casting pose.
 const recoil=b.hurt>0?Math.sin(Math.min(1,b.hurt/.12)*Math.PI):0;
 if(recoil>0&&b.y===552&&['anticipation','recovery'].includes(b.stage)){pose={a:pose.mix>.5?pose.b:pose.a,b:33,mix:recoil*.65};}
 stretchX*=1-.035*recoil;stretchY*=1+.025*recoil;
 if(b.attack==='stagger'&&t>1.25&&t<2.2)stretchX*=1+.15*Math.sin(t*24);
 return{...pose,opacity,scale,cloth,stretchX,stretchY,recoil};
}
export class PoseTransition{
 constructor(duration=.065){this.duration=duration;this.clear();}
 clear(){this.a=this.b=null;this.elapsed=0;}
 sample(frame,dt){
  if(this.b===null){this.a=this.b=frame;this.elapsed=this.duration;}
  if(frame!==this.b){this.a=this.elapsed<this.duration*.5?this.a:this.b;this.b=frame;this.elapsed=0;}
  this.elapsed=Math.min(this.duration,this.elapsed+dt);
  return{a:this.a,b:this.b,mix:smooth(this.elapsed/this.duration)};
 }
}
