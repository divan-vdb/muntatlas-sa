/* Local-only image processing. Centre/rim localisation, polar lettering unwrapping,
   multiple OCR views, and a small licensed visual reference gallery. */
"use strict";
const PHOTO_REFERENCES=[
 {id:"union-5s",year:1952,file:"coin-1952.webp",side:1,uniqueDesign:true,source:"https://commons.wikimedia.org/wiki/File:5_Shillings_-_George_VI_Cape_Town_Anniversary_1952.png"},
 {id:"zar-penny",year:1898,file:"coin-1898.jpg",side:1,uniqueDesign:false,source:"https://commons.wikimedia.org/wiki/File:Penny_of_the_South_African_Republic_(Transvaal),_1898.jpg"}
];
function makeCanvas(w,h){const c=document.createElement("canvas");c.width=w;c.height=h;return c}
function ctx2(c){return c.getContext("2d",{willReadFrequently:true})}
async function decodePhoto(url){const img=new Image();img.src=url;await img.decode();return img}
function normalizedImage(img,x=0,y=0,w=img.naturalWidth,h=img.naturalHeight){
 const scale=Math.min(1,1250/Math.max(w,h)),c=makeCanvas(Math.round(w*scale),Math.round(h*scale)),ctx=ctx2(c);
 ctx.fillStyle="#ffffff";ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,x,y,w,h,0,0,c.width,c.height);return c
}
function planes(c){const {width:w,height:h}=c,{data}=ctx2(c).getImageData(0,0,w,h);const a=new Float32Array(w*h);for(let i=0;i<a.length;i++)a[i]=.299*data[i*4]+.587*data[i*4+1]+.114*data[i*4+2];return {a,w,h}}
function sample(p,x,y){
 if(x<0||y<0||x>=p.w-1||y>=p.h-1)return 255;
 const ix=Math.floor(x),iy=Math.floor(y),u=x-ix,v=y-iy,i=iy*p.w+ix;
 return p.a[i]*(1-u)*(1-v)+p.a[i+1]*u*(1-v)+p.a[i+p.w]*(1-u)*v+p.a[i+p.w+1]*u*v
}
function findRim(c){
 const sc=128/Math.max(c.width,c.height),small=makeCanvas(Math.max(16,Math.round(c.width*sc)),Math.max(16,Math.round(c.height*sc)));ctx2(small).drawImage(c,0,0,small.width,small.height);const p=planes(small),s=Math.min(p.w,p.h);
 let best={x:p.w/2,y:p.h/2,r:s*.48,score:-1};
 // Test circular contours; an off-centre photograph gets a gentle centre prior.
 const angles=Array.from({length:64},(_,i)=>[Math.cos(i*Math.PI/32),Math.sin(i*Math.PI/32)]);
 for(let dy=-.16;dy<=.16;dy+=.04)for(let dx=-.16;dx<=.16;dx+=.04){
  const x=p.w/2+dx*s,y=p.h/2+dy*s;
  for(let r=s*.25;r<=s*.51;r+=s*.025){
   if(x-r<-.02*s||y-r<-.02*s||x+r>p.w+.02*s||y+r>p.h+.02*s)continue;
   let sum=0,valid=0,edges=0;
   for(const [u,v] of angles){const xx=x+u*(r+2.5),yy=y+v*(r+2.5);if(xx<1||yy<1||xx>=p.w-1||yy>=p.h-1)continue;const d=Math.abs(sample(p,x+u*(r-2.5),y+v*(r-2.5))-sample(p,xx,yy));sum+=Math.min(d,80);edges+=d>18?1:0;valid++}
   if(valid<38)continue;
   const score=sum/valid*(.5+.5*edges/valid)*(.75+.25*r/(s*.5))-8*(Math.abs(dx)+Math.abs(dy));
   if(score>best.score)best={x,y,r,score,coverage:edges/valid}
  }
 }
 // If the contour isn't supported, keep a centred crop rather than confidently localising the wrong object.
 if(best.score<16||best.coverage<.56)return {x:c.width/2,y:c.height/2,r:Math.min(c.width,c.height)*.48,located:false};
 return {x:best.x*c.width/p.w,y:best.y*c.height/p.h,r:best.r*c.width/p.w,located:true};
}
function cropCircle(c,rim,size=768){
 const out=makeCanvas(size,size),ctx=ctx2(out),r=rim.r*1.04;
 ctx.fillStyle="white";ctx.fillRect(0,0,size,size);ctx.drawImage(c,rim.x-r,rim.y-r,r*2,r*2,0,0,size,size);return out;
}
function enhance(c,invert=false){
 const out=makeCanvas(c.width,c.height),ctx=ctx2(out);
 ctx.filter="grayscale(1) contrast(1.55)"+(invert?" invert(1)":"");ctx.drawImage(c,0,0);return out
}
function rotatePhoto(c,deg){
 const out=makeCanvas(c.width,c.height),ctx=ctx2(out);ctx.fillStyle="#fff";ctx.fillRect(0,0,out.width,out.height);ctx.translate(out.width/2,out.height/2);ctx.rotate(deg*Math.PI/180);ctx.drawImage(c,-c.width/2,-c.height/2);return out
}
// Flatten circular legends: each row is a radial sample, each column an angle.
function unwrapRim(c,offset=0,inner=.63,outer=.94){
 const p=planes(c),w=1500,h=180,out=makeCanvas(w,h),ctx=ctx2(out),d=ctx.createImageData(w,h),r=c.width*.48;
 for(let y=0;y<h;y++){const dist=r*(outer-(outer-inner)*y/(h-1));for(let x=0;x<w;x++){
  const a=-Math.PI/2+offset+2*Math.PI*x/w,v=sample(p,c.width/2+Math.cos(a)*dist,c.height/2+Math.sin(a)*dist),i=(y*w+x)*4;d.data[i]=d.data[i+1]=d.data[i+2]=Math.max(0,Math.min(255,(v-128)*1.6+128));d.data[i+3]=255
 }}
 ctx.putImageData(d,0,0);return out
}
function measureQuality(c,originalWidth){
 const c2=makeCanvas(128,128);ctx2(c2).drawImage(c,0,0,128,128);const p=planes(c2);let n=0,edges=0,over=0;
 for(let y=3;y<125;y++)for(let x=3;x<125;x++){if((x-64)**2+(y-64)**2>48**2)continue;const i=y*128+x,v=p.a[i];edges+=Math.abs(4*v-p.a[i-1]-p.a[i+1]-p.a[i-128]-p.a[i+128]);over+=v>248?1:0;n++}
 return {width:originalWidth,sharpness:edges/n,glare:over/n}
}
// Gradient polar descriptor; correlation is evaluated over rotations and compared
// conservatively. It intentionally does not claim to recognise types with no reference photo.
function descriptor(c){
 const p=planes(c),rings=24,angles=128,r=c.width*.48,raw=new Float32Array(rings*angles);
 for(let j=0;j<rings;j++){const dist=r*(.12+.75*j/(rings-1));for(let i=0;i<angles;i++){const a=2*Math.PI*i/angles;raw[j*angles+i]=sample(p,c.width/2+Math.cos(a)*dist,c.height/2+Math.sin(a)*dist)}}
 const arr=new Float32Array(raw.length);let energy=0;
 for(let j=1;j<rings-1;j++)for(let i=0;i<angles;i++){const idx=j*angles+i,v=raw[idx]-(raw[j*angles+(i+125)%128]+raw[j*angles+(i+3)%128]+raw[idx-128]+raw[idx+128])/4;arr[idx]=v;energy+=v*v}
 return {arr,energy,rings,angles}
}
function compareDescriptors(a,b){
 if(a.energy<1||b.energy<1)return 0;let best=0;const denom=Math.sqrt(a.energy*b.energy);
 for(let shift=0;shift<a.angles;shift++){let sum=0;for(let r=1;r<a.rings-1;r++)for(let i=0;i<a.angles;i++)sum+=a.arr[r*a.angles+i]*b.arr[r*a.angles+(i+shift)%a.angles];best=Math.max(best,sum/denom)}
 return best
}
async function referenceDescriptors(){
 const out=[];for(const r of PHOTO_REFERENCES){try{const im=await decodePhoto(r.file),w=im.naturalWidth/2,c=normalizedImage(im,r.side*w,0,w,im.naturalHeight);out.push({...r,desc:descriptor(cropCircle(c,{x:c.width/2,y:c.height/2,r:Math.min(c.width,c.height)*.5}))})}catch{}}
 return out
}
async function preparePhotoViews(url){
 const img=await decodePhoto(url),wide=img.naturalWidth/img.naturalHeight>=1.72&&img.naturalWidth/img.naturalHeight<=2.3;
 const inputs=wide?[normalizedImage(img,0,0,img.naturalWidth/2,img.naturalHeight),normalizedImage(img,img.naturalWidth/2,0,img.naturalWidth/2,img.naturalHeight)]:[normalizedImage(img)];
 return inputs.map(c=>{const rim=findRim(c),crop=cropCircle(c,rim);return {c,crop,rim,quality:measureQuality(crop,Math.round(rim.r*2)),descriptor:descriptor(crop)}});
}
async function recognizePhotoSet(urls,workerFactory,onProgress=()=>{},signal){
 const check=()=>{if(signal?.aborted)throw new Error("Photo processing cancelled")};
 const photos=[];for(const url of urls){check();photos.push(...await preparePhotoViews(url));check()}
 const refs=await referenceDescriptors(),visual=[];check();
 for(const p of photos)for(const r of refs){
  // Also compare exact central crop when the rim finder locks onto a denticle rather than the edge.
  const direct=descriptor(cropCircle(p.c,{x:p.c.width/2,y:p.c.height/2,r:Math.min(p.c.width,p.c.height)*.5}));
  const score=Math.max(compareDescriptors(p.descriptor,r.desc),compareDescriptors(direct,r.desc));
  if(score>=.74)visual.push({id:r.id,year:r.uniqueDesign||score>=.985?r.year:null,strong:true,score,source:r.source});
 }
 const readings=[];let worker=null,ocrError=false;
 const stopWorker=()=>{if(worker)try{Promise.resolve(worker.terminate()).catch(()=>{})}catch{}};
 // A strong, close match of the dated reverse is enough to look it up; OCR isn't necessary.
 if(!visual.some(v=>v.year)){
  try{
   check();worker=await workerFactory();check();signal?.addEventListener("abort",stopWorker,{once:true});await worker.setParameters({tessedit_pageseg_mode:"11",preserve_interword_spaces:"1"});
   const viewBuilders=[p=>enhance(p.crop),p=>enhance(p.c),p=>unwrapRim(p.crop,Math.PI/2),p=>rotatePhoto(p.crop,180),p=>unwrapRim(p.crop,-Math.PI/2)];
   for(const [j,build] of viewBuilders.entries()){
    for(const [i,p] of photos.entries()){
     check();onProgress("Reading date and denomination…",(j*photos.length+i)/(photos.length*viewBuilders.length));
     await worker.setParameters({tessedit_pageseg_mode:j===2||j===4?"6":"11"});
     check();const result=await worker.recognize(build(p));check();if(result.data.text.trim())readings.push({text:result.data.text,confidence:result.data.confidence});
    }
    // Test all provided sides before an early exit. The recognition engine is deliberately
    // conservative about missing dates and ambiguous denominations.
    if(photoMatch(coins,readings,visual).status==="match")break;
   }

  }catch(e){ocrError=true;}finally{signal?.removeEventListener("abort",stopWorker);if(worker)try{await worker.terminate()}catch{}}
 }
 check();return {readings,visual,quality:photos.map(p=>p.quality),ocrError};
}
if(typeof module!=="undefined")module.exports={compareDescriptors};
