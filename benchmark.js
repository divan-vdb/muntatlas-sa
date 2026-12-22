/* Optional developer-only integration check: Node + @napi-rs/canvas + Tesseract CLI.
   No held-out image is used in the reference descriptor index. Native OCR is
   a proxy for browser WASM OCR; these are museum scans, not mobile field trials. */
"use strict";
const {createCanvas,loadImage}=require("@napi-rs/canvas");
const {mkdtempSync,writeFileSync,rmSync}=require("node:fs");
const {tmpdir}=require("node:os"),{join}=require("node:path"),{spawnSync}=require("node:child_process");
global.document={createElement:()=>createCanvas(1,1)};
const {PHOTO_REFERENCES,LINKED_SPECIMENS}=require("./references"),{prepareImageViews,referenceDescriptor,rankVisual,enhance,unwrapRim,rotatePhoto,normalizedImage,prepareCanvas}=require("./photo-engine");
const {photoMatch}=require("./scan-engine"),{coins,ERAS,SOURCES}=require("./catalogue"),{MINTAGES,MINTAGE_SOURCES}=require("./research");
require("./catalogue-extra").extendCatalogue(coins,ERAS,SOURCES);
require("./evidence-2026").applyEvidence(coins,SOURCES,MINTAGES,MINTAGE_SOURCES);
const MASTER=require("./master-catalogue").buildMaster(coins,MINTAGES,MINTAGE_SOURCES,SOURCES,PHOTO_REFERENCES,LINKED_SPECIMENS);
const tmp=mkdtempSync(join(tmpdir(),"munt-bench-"));
function read(c,mode,side,pass){
 const path=join(tmp,"input.png");writeFileSync(path,c.toBuffer("image/png"));
 const out=spawnSync("tesseract",[path,"stdout","-l","eng","--psm",String(mode),"tsv"],{encoding:"utf8",timeout:20000});
 if(out.error||out.status!==0)throw Error(out.error||out.stderr);
 const words=out.stdout.trim().split("\n").slice(1).map(x=>x.split("\t")).filter(x=>x[0]==="5"&&x[11]);
 const confidence=words.length?words.reduce((n,x)=>n+Number(x[10]),0)/words.length:0;
 return {text:words.map(x=>x[11]).join(" "),side,pass,confidence};
}
(async()=>{
 const refs=await Promise.all(PHOTO_REFERENCES.filter(r=>r.recognition!==false).map(async r=>referenceDescriptor(await loadImage(r.file),r)));
 let first=0,top3=0,exact=0,wrong=0,review=0,correctReview=0,stressTop3=0,stressTotal=0;
 let exactReferenceChecks=0;
 for(const r of PHOTO_REFERENCES.filter(p=>p.layout==="pair"&&p.locateRim&&p.recognition!==false&&!p.historicalContext).slice(0,3)){
  const im=await loadImage(r.file),p=prepareCanvas(normalizedImage(im,im.naturalWidth/2,0,im.naturalWidth/2,im.naturalHeight)),result=photoMatch(coins,[],rankVisual(p,refs,0),MASTER);
  if(result.status==="match"&&result.candidates[0].coin.id===r.id&&result.candidates[0].year===r.year)exactReferenceChecks++;
 }
 console.log("Identical reference controls:",exactReferenceChecks+"/3");
 if(exactReferenceChecks!==3)throw Error("Known reference control failed");
 const results=[];
 for(const r of PHOTO_REFERENCES.filter(r=>r.benchmark)){
  const im=await loadImage(r.file);
  // The available side(s) are given, not the pre-labelled museum item record.
  const views=r.layout==="pair"?[0,1].map(i=>prepareCanvas(normalizedImage(im,i*im.naturalWidth/2,0,im.naturalWidth/2,im.naturalHeight))):[prepareCanvas(normalizedImage(im))];
  const base=views[r.side].c;
  // Perturb an independent specimen in memory: no duplicate enters the deployed index.
  for(const angle of [22,-37]){
   const canvas=createCanvas(base.width,base.height),ctx=canvas.getContext("2d");
   ctx.fillStyle="#e7e7e7";ctx.fillRect(0,0,canvas.width,canvas.height);
   ctx.translate(canvas.width*.52,canvas.height*.47);ctx.rotate(angle*Math.PI/180);ctx.scale(.85,.85);
   ctx.filter=angle>0?"brightness(.75)":"brightness(1.12) blur(1px)";ctx.drawImage(base,-base.width/2,-base.height/2);
   if(rankVisual(prepareCanvas(canvas),refs,0).some(v=>v.id===r.id))stressTop3++;stressTotal++;
  }
  const reverse=rankVisual(views[r.side],refs,r.side); if(reverse[0]?.id===r.id)first++;if(reverse.some(v=>v.id===r.id))top3++;
  const visual=views.flatMap((v,i)=>rankVisual(v,refs,i)),readings=[];
  const builders=[p=>enhance(p.crop),p=>enhance(p.c),p=>unwrapRim(p.crop,Math.PI/2),p=>rotatePhoto(p.crop,180),p=>unwrapRim(p.crop,-Math.PI/2),p=>enhance(p.crop,true)];
  let result;
  for(let j=0;j<builders.length;j++){
   views.forEach((v,i)=>readings.push(read(builders[j](v),j===2||j===4?6:11,i,j)));
   result=photoMatch(coins,readings,visual,MASTER);if(result.status==="match")break;
  }
  const best=result.candidates[0],correct=best?.coin.id===r.id&&best.year===r.year;
  if(result.status==="match"){if(correct)exact++;else wrong++;}else{review++;if(result.candidates.some(x=>x.coin.id===r.id))correctReview++;}
  const entry={specimen:r.file,expected:r.id+":"+r.year,reverse:reverse.map(v=>[v.id,+v.score.toFixed(3)]),status:result.status,top:best?best.coin.id+":"+best.year:null,correctCandidate:result.candidates.some(x=>x.coin.id===r.id),dates:result.dates,keys:result.keys};
  results.push(entry);console.log(JSON.stringify(entry));
 }
 const result={exactReferenceChecks,stressTop3,stressTotal,specimens:results.length,reverseTop1:first,reverseTop3:top3,correctAutomatic:exact,incorrectAutomatic:wrong,reviewOrRetry:review,correctFamilyInReview:correctReview,results};
 console.log(JSON.stringify(result,null,2));if(wrong)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>rmSync(tmp,{recursive:true,force:true}));
