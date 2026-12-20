/* Local photo-to-catalogue decision engine. No network or DOM dependencies.
   Scores express evidence ordering, never a probability or certified authentication. */
"use strict";
const cleanCoinText=t=>String(t||"").toLowerCase().replace(/½/g,"1/2").replace(/¼/g,"1/4").replace(/\b(2)\s*1\/2\b/g,"2.5").replace(/[^a-z0-9.\/\s]/g," ").replace(/\s+/g," ").trim();
const NUM_WORDS={one:"1",two:"2",three:"3",five:"5",six:"6",ten:"10",twenty:"20",fifty:"50",half:"1/2",quarter:"1/4",een:"1",twee:"2",drie:"3",vyf:"5",ses:"6",tien:"10",twintig:"20",vyftig:"50"};
function normalizedDenomText(raw){
 return cleanCoinText(raw).replace(/\b(one|two|three|five|six|ten|twenty|fifty|half|quarter|een|twee|drie|vyf|ses|tien|twintig|vyftig)\b/g,w=>NUM_WORDS[w]).replace(/\b(2)\s+1\/2\b/g,"2.5").replace(/\bhalf\s*crown\b/g,"2.5 shillings");
}
function denomKeys(raw){
 const t=normalizedDenomText(raw),found=new Set();
 // Explicit currency markers, never infer value merely from a random digit.
 const re=/(?:^|\s)(1\/50|1\/20|1\/10|1\/4|1\/2|2\.5|1000|500|200|100|50|25|20|10|6|5|3|2|1)\s*(krugerrand|oz|ounce|pond|pound|penn(?:y|ies)|pence|shillings?|sent(?:e)?|cents?|rand|r\b|c\b|d\b|s\b)(?=\s|\.|$)/g;
 for(const m of t.matchAll(re)){
  let u=m[2],n=m[1];if(u==="krugerrand")continue;
  if(/^(oz|ounce)$/.test(u))u="oz";
  else if(/^(cent|sent|c$)/.test(u))u="c";
  else if(/^(rand|r$)/.test(u))u="r";
  else if(/^(penn|pence|d$)/.test(u))u="d";
  else if(/^(shilling|s$)/.test(u))u="s";
  found.add(n+u);
 }
 for(const m of t.matchAll(/\br\s*(1000|500|200|100|50|25|20|10|5|2|1)\b/g))found.add(m[1]+"r");
 if(/\b2\s*s\s*6\s*d\b|\b2\s*shillings?\s*6\s*pence\b|\bhalf\s*crown\b|\bhalfcrown\b/.test(cleanCoinText(raw))){found.delete("2s");found.delete("6d");found.add("2.5s")}
 if(/\b(?:halfpenny|half penny)\b/.test(cleanCoinText(raw)))found.add("1/2d");
 if(/\bfarthing\b/.test(t))found.add("1/4d");
 if(/\bsixpence\b/.test(t))found.add("6d");
 if(/\bflorin\b/.test(t))found.add("2s");
 if(/\bcrown\b/.test(t)&&!found.has("2.5s"))found.add("5s");
 if(/\b(?:duit|voc)\b/.test(t))found.add("duit");
 if(/\bkrugerrand\b/.test(t)&&/\b(?:fyngoud|fine gold|pure gold)\b/.test(t)&&/\b1\s*oz\b/.test(t))found.add("1oz");
 return [...found];
}
function denominationKey(c){if(c.denomKey)return c.denomKey;if(c.id==="colonial-voc")return "duit";return denomKeys(c.denom)[0]||null}
function dateCandidates(raw){
 const t=String(raw||"").replace(/\b(1[6789]|20)\s+(\d{2})\b/g,"$1$2"),m=t.match(/\b(?:1[6789]\d{2}|20[012]\d)\b/g)||[];
 // Modern Natura and related issues can carry dates in Roman numerals.
 const roman={M:1000,D:500,C:100,L:50,X:10,V:5,I:1};
 const romanYears=(t.toUpperCase().match(/\bMM(?:X{1,2}(?:IX|IV|V?I{0,3})|(?:IX|IV|V?I{1,3})|V)\b/g)||[]).map(x=>[...x].reduce((n,v,i,a)=>n+(roman[v]<(roman[a[i+1]]||0)?-roman[v]:roman[v]),0));
 return [...new Set([...m.map(Number),...romanYears].filter(y=>y>=1652&&y<=2026))];
}
function coinWords(raw){return cleanCoinText(raw).split(" ").filter(w=>w.length>=3&&!/^[0-9./]+$/.test(w))}
const GENERIC_COIN_WORDS=new Set(["south","africa","suid","afrika","coin","coins","rand","cent","cents","penny","pence","shilling","shillings","pound","pond","gold","silver","nickel","bronze","metal","bimetal","copper","one","two","three","five","six","ten","twenty","fifty","fine","years","year","portrait","design","commemoration","commemorative","reverse","obverse","family","varies","first","decimal","series","and","the","from","for","with","rex","regina","quarter","half"]);
function photoMatch(rows,readings,visual=[],master=null){
 const text=readings.map(r=>typeof r==="string"?r:r.text||"").join(" \n ");
 const dates=dateCandidates(text),rawKeys=denomKeys(text),terms=new Set(coinWords(text));
 // These collectors' coins bear an explicit face denomination and a separate metal weight.
 const keys=!terms.has("krugerrand")&&rawKeys.some(k=>k.endsWith("r"))?rawKeys.filter(k=>!k.endsWith("oz")):rawKeys;
 const trustedVisual=visual.filter(v=>v.strong&&rows.some(c=>c.id===v.id)).sort((a,b)=>(b.score||0)-(a.score||0));
 const hits=rows.filter(c=>!c.researchOnly).map(c=>{
  const k=denominationKey(c),hasDenom=keys.includes(k),fits=dates.filter(y=>y>=c.from&&y<=c.to&&master?.lookup(c.id,y)?.status!=="excluded");
  const vr=trustedVisual.find(v=>v.id===c.id);
  if(keys.length&&!hasDenom)return null;
  if(dates.length&&!fits.length)return null;
  const distinctive=[...new Set(coinWords(c.aliases+" "+c.design+" "+c.denom))].filter(w=>!GENERIC_COIN_WORDS.has(w)&&terms.has(w));
  const n=distinctive.length;
  if(!hasDenom&&!n&&!vr)return null;
  let y=fits.length===1?fits[0]:null;
  if(vr&&vr.year&&(!dates.length||dates.includes(vr.year)))y=vr.year;
  const evidence=y&&master?.lookup(c.id,y),verified=master?master.confirmed(evidence):true;
  const score=(hasDenom?8:0)+(y?6:0)+(verified&&y?4:0)+Math.min(10,n*3)+(vr?25:0);
  return {coin:c,year:y,score,verified,hasDenom,visuallyMatched:!!vr,distinctive,reasons:[...(hasDenom?["Denomination read from photo"]:[]),...(y?[verified?"Documented issue year":"Year within unverified research window"]:[]),...(vr?["Close visual reference match"]:[]),...(n?["Matching design or inscription: "+distinctive.join(", ")]:[])]};
 }).filter(Boolean).sort((a,b)=>b.score-a.score);
 const first=hits[0],second=hits[1],unique=first&&(!second||first.score-second.score>=3);
 // Do not silently promote a commemorative or one-year family from a date alone.
 // A detected denomination and exact date must accompany an unambiguous type,
 // or a strong photographic reference with its known date.
 const sa=/\b(?:south\s+africa|suid\s+afrika|suidafrika|zuid\s+afrik|z\s*a\s*r|krugerrand|griqua\s+town)\b/i.test(cleanCoinText(text));
 const confirmed=!!(first&&unique&&first.year&&first.verified&&keys.length<=1&&(first.visuallyMatched||(first.hasDenom&&(sa||first.coin.era==="zar"&&first.distinctive.some(w=>["kruger","zar","veldpond","burgers"].includes(w))||first.coin.id.startsWith("r5-")&&first.distinctive.length>0||first.coin.id.startsWith("kr-")&&first.distinctive.includes("krugerrand")))));
 return {status:confirmed?"match":hits.length?"review":"retry",candidates:hits.slice(0,8),dates,keys,text};
}
function photoQuality(readings){
 const valid=readings.filter(x=>x&&Number.isFinite(x.sharpness));if(!valid.length)return {label:"Not assessed",note:"No readable image."};
 const poor=valid.some(x=>x.sharpness<7||x.width<320||x.glare>0.35);
 return {label:poor?"Limited visible detail":"Detail available for inspection",note:poor?"Glare, low resolution or softness may hide wear. Retake in diffuse light.":"Surface details are visible enough for inspection, but lighting, strike quality and wear cannot be reliably separated by image sharpness.",grade:"",needsReview:true};
}
if(typeof module!=="undefined")module.exports={cleanCoinText,denomKeys,denominationKey,dateCandidates,photoMatch,photoQuality};
