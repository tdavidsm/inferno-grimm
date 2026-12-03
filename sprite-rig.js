/** Cached illustrated Knight poses, with the existing short drawing blends.
 * Stable poses draw directly; only transitions need an offscreen composite.
 * Avoid rebuilding and uploading forty warped strips for a subpixel cloak sway.
 */
export class SpriteRig{
 constructor(assets,makeCanvas=()=>document.createElement('canvas')){
  this.assets=assets;this.makeCanvas=makeCanvas;this.frames=new Map();this.buffers=new Map();
 }
 frame(sheet,index){
  const key=`${sheet}:${index}`;if(this.frames.has(key))return this.frames.get(key);
  const f=this.assets.atlas[sheet][index],image=this.makeCanvas();image.width=f.w;image.height=f.h;
  const c=image.getContext('2d');
  if(sheet==='grimm'&&[15,16].includes(index)){c.translate(f.anchorX*2,0);c.scale(-1,1);}
  c.drawImage(this.assets[sheet],f.x,f.y,f.w,f.h,0,0,f.w,f.h);
  const value={image,f};this.frames.set(key,value);return value;
 }
 buffer(sheet){
  if(!this.buffers.has(sheet)){
   const f=this.assets.atlas[sheet][0],image=this.makeCanvas();image.width=f.w+64;image.height=f.h+64;
   this.buffers.set(sheet,{image,c:image.getContext('2d'),anchorX:f.anchorX+32,anchorY:f.anchorY+32});
  }return this.buffers.get(sheet);
 }
 paint(ctx,sheet,pose,{x,y,scale=1,flip=false,alpha=1,stretchX=1,stretchY=1,rotation=0}){
  if(alpha<=0)return;
  const mix=pose.a===pose.b?0:pose.mix;
  let image,anchorX,anchorY;
  if(mix<=0||mix>=1){
   const frame=this.frame(sheet,mix>=1?pose.b:pose.a);image=frame.image;({anchorX,anchorY}=frame.f);
  }else{
   const buffer=this.buffer(sheet);({image,anchorX,anchorY}=buffer);const c=buffer.c;
   c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,image.width,image.height);c.translate(anchorX,anchorY);c.globalCompositeOperation='lighter';
   for(const [index,weight]of [[pose.a,1-mix],[pose.b,mix]]){const {image,f}=this.frame(sheet,index);c.globalAlpha=weight;c.drawImage(image,-f.anchorX,-f.anchorY);}
   c.globalCompositeOperation='source-over';c.globalAlpha=1;
  }
  ctx.save();ctx.globalAlpha*=alpha;ctx.translate(x,y);ctx.rotate(rotation);ctx.scale((flip?-1:1)*scale*stretchX,scale*stretchY);ctx.drawImage(image,-anchorX,-anchorY);ctx.restore();
 }
}
