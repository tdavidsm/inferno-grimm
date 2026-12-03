/** Authored cel animations. Every index selects a different ink drawing.
 * No strip deformation, mask morphing, stretching, or pose crossfades.
 * The combat clock owns playback, so pause and hit-stop freeze the drawing too.
 */
export const GRIMM_SHEETS=['bow','movement','flame','stagger','bats','spikes','columns','riposte','inferno'];
const range=(t,start,end,first,last)=>first+Math.min(last-first,Math.max(0,Math.floor((t-start)/(end-start)*(last-first+1))));
const cel=(action,frame,extra={})=>({sheet:`grimm-${action}`,frame,scale:.72,flip:true,...extra});
export function grimmSheet(game){
 const b=game.boss,t=b.age;
 if(game.mode==='intro'||(game.mode==='paused'&&game.resumeMode==='intro'))return cel('flame',range(game.modeTime,0,.8,12,23));
 if(['title','victory','won'].includes(game.mode))return null;
 if(b.attack==='vanish')return cel('flame',range(t,0,.48,0,11));
 if(t<.24&&['bats','dash','dive','spikes','puffer','stagger'].includes(b.attack))return cel('flame',range(t,0,.24,12,23));
 switch(b.attack){
  case 'pillars':return cel('bats',6+Math.floor(t*12)%12);
  case 'firestorm':return cel('bats',t<2?5:6+Math.floor((t-2)*12)%12,{flip:false});
  case 'inferno':return cel('inferno',t<.6?range(t,0,.6,0,3):t<1.4?range(t,.6,1.4,4,7):t<3?8+Math.floor((t-1.4)*12)%4:range(t,3,4,12,15),{scale:.72,flip:false});
  case 'riposte':return cel('riposte',t<.3?range(t,0,.3,0,3):4+Math.floor((t-.3)*8)%4,{scale:.59});
  case 'riposte-counter':return cel('riposte',range(t,0,.5,8,15),{scale:.59});
  case 'columns':return cel('columns',t<.6?range(t,0,.6,0,3):t<1.5?range(t,.6,1.5,4,7):t<6.85?8+Math.floor((t-1.5)*12)%4:range(t,6.85,7,12,15),{flip:false,scale:.59});
  case 'bats':
   if(t>=.9&&b.stage==='casting')return cel('bats',6+Math.floor((t-.9)*12)%12);
   return cel('bats',t<.9?range(t,.24,.9,0,5):t<2.04?range(t,.9,2.04,6,17):range(t,2.04,2.7,18,23));
  case 'dash':
   if(t>=1.85)return cel('flame',range(t,1.85,2.25,0,11));
   return cel('movement',t<1.2?range(t,.24,1.2,0,5):range(t,1.2,1.85,6,11));
  case 'dive':
   return cel('movement',t<.85?range(t,.24,.85,12,13):t<1.3?range(t,.85,1.3,14,17):t<1.88?range(t,1.3,1.88,18,20):range(t,1.88,2.6,21,23));
  case 'spikes':
   return cel('spikes',t<.82?range(t,.24,.82,0,5):t<1.32?range(t,.82,1.32,6,11):t<2.02?range(t,1.32,2.02,12,17):range(t,2.02,2.75,18,23),{flip:false});
  case 'stagger':{
   // One full wingbeat uses twelve individual drawings; it loops at 24 fps.
   const frame=t<.75?range(t,.24,.75,0,5):t<2.55?6+Math.floor((t-.75)*24)%12:range(t,2.55,3.15,18,23);
   return cel('stagger',frame,{flip:false});
  }
  default:return null;
 }
}
