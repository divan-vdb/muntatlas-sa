/* Local photo-to-catalogue decision engine. No network or DOM dependencies.
   Scores express evidence ordering, never a probability or certified authentication. */
"use strict";
const cleanCoinText=t=>String(t||"").toLowerCase().replace(/¢/g,"c").replace(/½/g,"1/2").replace(/¼/g,"1/4").replace(/⅒/g,"1/10").replace(/\s*\/\s*/g,"/").replace(/\b(2)\s*1\/2\b/g,"2.5").replace(/([a-z])\.(?=[a-z0-9])/g,"$1 ").replace(/[^a-z0-9.\/\s]/g," ").replace(/\s+/g," ").trim();
const NUM_WORDS={one:"1",two:"2",three:"3",five:"5",six:"6",ten:"10",twenty:"20",fifty:"50",half:"1/2",quarter:"1/4",een:"1",twee:"2",drie:"3",vyf:"5",ses:"6",tien:"10",twintig:"20",vyftig:"50"};
function normalizedDenomText(raw){
 return cleanCoinText(raw).replace(/\b(one|two|three|five|six|ten|twenty|fifty|half|quarter|een|twee|drie|vyf|ses|tien|twintig|vyftig)\b/g,w=>NUM_WORDS[w]).replace(/\b(2)\s+1\/2\b/g,"2.5").replace(/\bhalf\s*crown\b/g,"2.5 shillings");
}
function denomKeys(raw){
 const t=normalizedDenomText(raw),found=new Set();
 // Explicit currency markers, never infer value merely from a random digit.
 const re=/(?:^|\s)(1\/50|1\/20|1\/10|1\/4|1\/2|2\.5|1000|500|200|100|50|25|20|10|6|5|3|2|1)\s*(krugerrand|kg|oz|ounces?|pond|pound|penn(?:y|ies)|pence|shillings?|sent(?:e)?|cents?|rand|r\b|c\b|d\b|s\b)(?=\s|\.|$)/g;
 for(const m of t.matchAll(re)){
  let u=m[2],n=m[1];if(u==="krugerrand")continue;
  if(/^(oz|ounces?)$/.test(u))u="oz";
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
 if(/\bcrown\b/.test(t)&&!found.has("2.5s")&&![...found].some(k=>k.endsWith("r")))found.add("5s");
 if(/\b(?:duit|voc)\b/.test(t))found.add("duit");
 if(/\bkrugerrand\b/.test(t)&&/\b(?:fyngoud|fine gold|pure gold)\b/.test(t)&&/\b1\s*oz\b/.test(t))found.add("1oz");
 for(const m of t.matchAll(/\bz\s*\.?\s*a\s*\.?\s*r\s*\.?\s*18\s+([36])\s+(9[2-7])\b/g))found.add(m[1]+"d");
 return [...found];
}
function denominationKey(c){if(c.denomKey)return c.denomKey;if(c.id==="colonial-voc")return "duit";return denomKeys(c.denom)[0]||null}
function dateCandidates(raw){
 const t=String(raw||"").replace(/\b(1[6789]|20)\s+(\d{2})\b/g,"$1$2"),m=t.match(/\b(?:1[6789]\d{2}|20[012]\d)\b/g)||[];
 // Modern Natura and related issues can carry dates in Roman numerals.
 const roman={M:1000,D:500,C:100,L:50,X:10,V:5,I:1};
 const romanYears=(t.toUpperCase().match(/\bM{1,2}(?:CM|CD|D?C{0,3})(?:XC|XL|L?X{0,3})(?:IX|IV|V?I{0,3})\b/g)||[]).map(x=>[...x].reduce((n,v,i,a)=>n+(roman[v]<(roman[a[i+1]]||0)?-roman[v]:roman[v]),0));
 const zarSplit=[...cleanCoinText(t).matchAll(/\bz\s*\.?\s*a\s*\.?\s*r\s*\.?\s*18\s+[36]\s+(9[2-7])\b/g)].map(x=>1800+Number(x[1]));
 return [...new Set([...m.map(Number),...romanYears,...zarSplit].filter(y=>y>=1652&&y<=2026))];
}
function coinWords(raw){return cleanCoinText(raw).split(" ").filter(w=>w.length>=3&&!/^[0-9./]+$/.test(w))}
const GENERIC_COIN_WORDS=new Set(["south","africa","suid","afrika","coin","coins","rand","cent","cents","penny","pence","shilling","shillings","pound","pond","gold","silver","nickel","bronze","metal","bimetal","copper","one","two","three","five","six","ten","twenty","fifty","fine","years","year","portrait","design","commemoration","commemorative","reverse","obverse","family","varies","first","decimal","series","and","the","from","for","with","rex","regina","quarter","half"]);
// Multilingual legends in circulation; punctuation and OCR line breaks are normalised.
function hasSouthAfricanLegend(raw){
 const t=cleanCoinText(raw).replace(/\./g," ").replace(/\s+/g," ");
 return /\b(?:south africa|suid afrika|suidafrika|zuid afrika|zuid afrik(?:aansche)?|z afrik rep|z\s*a\s*r|afrika borwa|a(?:fo|fe)rika borwa|umzantsi afrika|iningizimu afrika|isewula afrika|afurica tshipembe|afurika tshipembe|ningizimu afrika|afrika dzonga|krugerrand|griqua town)\b/.test(t);
}
// A one-character OCR repair is a candidate, never a confirmed date by itself.
function tentativeDates(raw){
 const fixes={O:"0",I:"1",L:"1",S:"5",B:"8",Z:"2"};
 return [...new Set((String(raw||"").toUpperCase().match(/\b[0-9OILSBZ]{4}\b/g)||[]).filter(x=>/^[0-9]/.test(x)&&x.replace(/\D/g,"").length===3).map(x=>Number(x.replace(/[OILSBZ]/g,m=>fixes[m]))).filter(x=>x>=1652&&x<=2026))];
}
function evidenceKeys(text){
 const t=cleanCoinText(text),k=denomKeys(text);
 // Silver Krugerrands may bear both a rand denomination and the ounce weight.
 if(/\bkrugerrand\b/.test(t)&&k.some(x=>x.endsWith("oz")))return k.filter(x=>x.endsWith("oz"));
 return k.some(x=>x.endsWith("r"))?k.filter(x=>!x.endsWith("oz")&&!x.endsWith("kg")):k;
}
function unionRulerWindow(text){
 const t=cleanCoinText(text).replace(/\./g," ");
 const rulers=[];
 if(/\b(?:georgivs|georgius|george)\s+v\b/.test(t))rulers.push([1923,1936]);
 if(/\b(?:georgivs|georgius|george)\s+vi\b/.test(t))rulers.push([1937,1952]);
 if(/\belizabeth\s+ii\b/.test(t))rulers.push([1953,1960]);
 return rulers;
}
function capeCrownDate(dates,keys,text){
 // A date pair alone is not sufficient: require the five-shilling denomination and a SA legend.
 return dates.length===2&&dates.includes(1652)&&dates.includes(1952)&&keys.length===1&&keys[0]==="5s"&&hasSouthAfricanLegend(text)?[1952]:dates;
}
function photoMatch(rows,readings,visual=[],master=null){
 const text=readings.map(r=>typeof r==="string"?r:r.text||"").join(" \n ");
 const reliableText=readings.filter(r=>typeof r==="string"||r.confidence==null||r.confidence>=45).map(r=>typeof r==="string"?r:r.text||"").join(" \n ");
 const keys=evidenceKeys(reliableText),directDates=capeCrownDate(dateCandidates(reliableText),keys,reliableText),dates=directDates.length?directDates:[...new Set([...dateCandidates(text),...tentativeDates(text)])],terms=new Set(coinWords(reliableText)),rulers=unionRulerWindow(reliableText);
 const trustedVisual=visual.filter(v=>v.strong&&rows.some(c=>c.id===v.id)).sort((a,b)=>(b.score||0)-(a.score||0));
 const suggestedVisual=visual.filter(v=>!v.strong&&v.suggested&&rows.some(c=>c.id===v.id));
 const sides=new Map();
 for(const r of readings){if(typeof r!=="object"||r.side==null||r.confidence<40)continue;const side=sides.get(r.side)||[];side.push(r.text||"");sides.set(r.side,side)}
 const sideSets=[...sides.values()].map(parts=>({dates:capeCrownDate(dateCandidates(parts.join(" ")),keys,reliableText),keys:evidenceKeys(parts.join(" ")),sizes:denomKeys(parts.join(" ")).filter(k=>k.endsWith("oz")||k.endsWith("kg"))}));
 const conflict=(sets)=>sets.some((a,i)=>a.length&&sets.slice(i+1).some(b=>b.length&&!a.some(x=>b.includes(x))));
 const weightKey=k=>k.endsWith("oz")||k.endsWith("kg");
 const sideConflict=conflict(sideSets.map(x=>x.dates))||conflict(sideSets.map(x=>x.keys.filter(k=>!weightKey(k))))||conflict(sideSets.map(x=>x.sizes));
 const readSizes=denomKeys(reliableText).filter(weightKey);
 const visualConflict=trustedVisual.some(v=>trustedVisual.some(w=>v.side!=null&&w.side!=null&&v.side!==w.side&&(v.id!==w.id||(v.year&&w.year&&v.year!==w.year))));
 const hits=rows.filter(c=>!c.researchOnly).map(c=>{
  const k=denominationKey(c),hasDenom=keys.includes(k),fits=dates.filter(y=>y>=c.from&&y<=c.to&&master?.lookup(c.id,y)?.status!=="excluded");
  const vr=trustedVisual.find(v=>v.id===c.id),sv=suggestedVisual.filter(v=>v.id===c.id).sort((a,b)=>b.score-a.score)[0];
  if(terms.has("krugerrand")&&/^kr-/.test(c.id)&&((terms.has("silver")||terms.has("fynsilwer"))&&c.metal!=="Silver"||(terms.has("gold")||terms.has("fyngoud"))&&c.metal!=="Gold"))return null;
  if(c.inscribedWeight&&readSizes.length&&!readSizes.includes(c.inscribedWeight))return null;
  if(keys.length&&!hasDenom)return null;
  if(dates.length&&!fits.length)return null;
  const distinctive=[...new Set(coinWords(c.aliases+" "+c.design+" "+c.denom))].filter(w=>!GENERIC_COIN_WORDS.has(w)&&terms.has(w));
  const n=distinctive.length;
  if(!hasDenom&&!n&&!vr&&!sv)return null;
  let y=fits.length===1?fits[0]:null;
  if(vr&&vr.year&&(!dates.length||dates.includes(vr.year)))y=vr.year;
  const evidence=y&&master?.lookup(c.id,y),verified=master?master.confirmed(evidence):true;
  const score=(hasDenom?8:0)+(y?6:0)+(verified&&y?4:0)+Math.min(hasDenom||dates.length?10:2,n*3)+(vr?25:0)+(sv&&!vr?12*(sv.score||0):0);
  return {coin:c,year:y,score,verified,hasDenom,visuallyMatched:!!vr,distinctive,reasons:[...(hasDenom?["Denomination read from photo"]:[]),...(y?[verified?"Documented issue year":"Year within unverified research window"]:[]),...(vr?["Close visual reference match"]:sv?["Possible visual resemblance; compare manually"]:[]),...(n?["Matching design or inscription: "+distinctive.join(", ")]:[])]};
 }).filter(Boolean).sort((a,b)=>b.score-a.score);
 const first=hits[0],second=hits[1],unique=first&&(!second||first.score-second.score>=3);
 const sa=hasSouthAfricanLegend(reliableText);
 const rulerConflict=first?.coin.era==="union"&&first.year&&rulers.length>0&&rulers.some(([a,b])=>first.year<a||first.year>b);
 const inconsistent=sideConflict||visualConflict||rulerConflict||trustedVisual.some(v=>first&&(v.id!==first.coin.id||(v.year&&first.year&&v.year!==first.year)));
 const dateCertain=first&&(directDates.length===1&&directDates[0]===first.year||trustedVisual.some(v=>v.id===first.coin.id&&v.year===first.year));
 const confirmed=!!(first&&unique&&first.year&&first.verified&&dateCertain&&!inconsistent&&keys.length<=1&&directDates.length<=1&&(first.visuallyMatched||(first.hasDenom&&(sa||first.coin.era==="zar"&&first.distinctive.some(w=>["kruger","zar","veldpond","burgers"].includes(w))||first.coin.id.startsWith("r5-")&&first.distinctive.length>0||first.coin.id.startsWith("kr-")&&first.distinctive.includes("krugerrand")))));
 // Unresolved visual candidates can still be helpful even if OCR excludes
 // them. Never allow that fallback to become an automatic result or assign a date.
 if(!confirmed)for(const v of [...suggestedVisual].sort((a,b)=>b.score-a.score)){
  const coin=rows.find(c=>c.id===v.id&&!c.researchOnly);
  if(coin&&!hits.some(h=>h.coin.id===v.id))hits.push({coin,year:null,score:0,verified:false,reasons:["Possible visual resemblance; date or denomination not confirmed"]});
 }
 return {status:confirmed?"match":hits.length?"review":"retry",candidates:hits.slice(0,8),dates,keys,text,conflict:inconsistent,tentative:!directDates.length&&dates.length>0};
}
function photoQuality(readings){
 const valid=readings.filter(x=>x&&Number.isFinite(x.sharpness));if(!valid.length)return {label:"Not assessed",note:"No readable image."};
 const poor=valid.some(x=>x.sharpness<7||x.width<320||x.glare>0.35);
 return {label:poor?"Limited visible detail":"Detail available for inspection",note:poor?"Glare, low resolution or softness may hide wear. Retake in diffuse light.":"Surface details are visible enough for inspection, but lighting, strike quality and wear cannot be reliably separated by image sharpness.",grade:"",needsReview:true};
}
if(typeof module!=="undefined")module.exports={cleanCoinText,denomKeys,denominationKey,dateCandidates,hasSouthAfricanLegend,tentativeDates,photoMatch,photoQuality,unionRulerWindow,capeCrownDate};
