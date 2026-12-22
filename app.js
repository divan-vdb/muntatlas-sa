"use strict";
const $=id=>document.getElementById(id);const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const countFmt=n=>new Intl.NumberFormat("en-ZA").format(n);
const fmt=n=>new Intl.NumberFormat("en-ZA",{style:"currency",currency:"ZAR",maximumFractionDigits:2}).format(n);
const eraName=id=>ERAS.find(e=>e[0]===id)?.[1]||id;
const yearRange=c=>c.from===c.to?String(c.from):c.from+"–"+c.to;
const validYear=id=>{const raw=$(id).value.trim();if(!raw)return null;const n=Number(raw);return Number.isInteger(n)&&n>=1652&&n<=2026?n:null};
function go(page){if(!["scan","catalogue","collection","grades","privacy","about"].includes(page))page="scan";document.querySelectorAll(".page").forEach(p=>p.hidden=p.id!==page);document.querySelectorAll("nav button").forEach(b=>{b.classList.toggle("active",b.dataset.page===page);if(b.dataset.page===page)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});if(page==="catalogue")renderCatalogue();if(page==="collection")renderCollection();if(page==="privacy")syncConsentControls();if(location.hash!=="#"+page)location.hash=page;window.scrollTo({top:0,behavior:"instant"})}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>go(b.dataset.page));window.addEventListener("hashchange",()=>go(location.hash.slice(1)));
$("start").onclick=()=>{ $("scanner").scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});if(!hasConsent(policy,"photos"))showConsent("photos")};$("count").textContent=coins.length;$("issueCount").textContent=countFmt(MASTER.stats.documented);
for(const opt of ERAS)for(const id of ["era","filterera"]){const el=document.createElement("option");el.value=opt[0];el.textContent=opt[1];$(id).append(el)}
$("sources").innerHTML=Object.values(SOURCES).map(s=>'<li><a target="_blank" rel="noopener noreferrer" href="'+esc(s.url)+'">'+esc(s.name)+'</a></li>').join("");
const photos={},photoTokens={front:0,back:0},pendingPhotos=new Set();
let busy=false,scanResult=null,scanController=null;
let policy=getPolicy(null),consentStored=true,consentMode="terms",resumeConsent=null;
try{policy=getPolicy(localStorage.getItem(POLICY_KEY))}catch{consentStored=false}
function syncConsentControls(){
 const allowed=hasConsent(policy,"photos");
 $("consentBanner").hidden=allowed;$("scanWorkflow").hidden=!allowed;
 for(const id of ["front","back","frontCamera","backCamera","takeFront","takeBack"])$(id).disabled=!allowed||busy;
 $("clearphotos").disabled=!allowed||busy||(!Object.keys(photos).length&&!pendingPhotos.size);
 $("ocr").disabled=!allowed||busy||pendingPhotos.size>0||!Object.keys(photos).length;
 $("permissionStatus").textContent="Estimates: "+(hasConsent(policy)?"acknowledged":"not acknowledged")+" · Photo processing: "+(allowed?"allowed":"not allowed")+(consentStored?". Preferences stay in this browser.":". Browser storage unavailable; preferences apply to this page only.");
 $("withdrawPhotos").disabled=!allowed;$("withdrawAll").disabled=!hasConsent(policy);
}
function applyPolicy(terms,allowPhotos,external=null){
 const previous=policy;
 policy=external||setPolicy(policy,terms,allowPhotos);
 if(!external){try{if(hasConsent(policy))localStorage.setItem(POLICY_KEY,JSON.stringify(policy));else localStorage.removeItem(POLICY_KEY);consentStored=true}catch{consentStored=false}}
 if(hasConsent(previous,"photos")&&!hasConsent(policy,"photos"))clearPhotos();
 if(!hasConsent(policy)||(!hasConsent(policy,"photos")&&hasConsent(previous,"photos"))){
  if($("gradeDialog").open)$("gradeDialog").close();
  if($("detail").open)$("detail").close();
  $("detailContent").replaceChildren();
 }
 syncConsentControls();
}
function consentReady(){ $("acceptConsent").disabled=!$("agreeTerms").checked||(consentMode==="photos"&&!$("agreePhotos").checked); }
function showConsent(mode="terms",resume=null){
 consentMode=mode;resumeConsent=resume;
 $("agreeTerms").checked=hasConsent(policy);$("agreePhotos").checked=hasConsent(policy,"photos");
 $("consentError").textContent=mode==="photos"?"Both acknowledgements are required to enable the scanner.":"";
 $("declineConsent").textContent=mode==="manage"?"Cancel":hasConsent(policy)?"Not now":"Decline / browse only";
 consentReady();if(!$("consentDialog").open)$("consentDialog").showModal();
}
function dismissConsent(){resumeConsent=null;$("consentDialog").close();syncConsentControls()}
$("agreeTerms").onchange=()=>{if(!$("agreeTerms").checked)$("agreePhotos").checked=false;consentReady()};
$("agreePhotos").onchange=consentReady;
$("consentForm").onsubmit=e=>{
 e.preventDefault();if(!$("agreeTerms").checked||(consentMode==="photos"&&!$("agreePhotos").checked))return;
 const resume=resumeConsent;resumeConsent=null;applyPolicy(true,$("agreePhotos").checked);$("consentDialog").close();if(resume)resume();
};
$("declineConsent").onclick=dismissConsent;
$("consentDialog").addEventListener("cancel",e=>{e.preventDefault();dismissConsent()});
$("readPolicy").onclick=()=>{dismissConsent();go("privacy")};
$("enablePhotos").onclick=()=>showConsent("photos");
$("manageConsent").onclick=()=>showConsent("manage");
$("withdrawPhotos").onclick=()=>applyPolicy(hasConsent(policy),false);
$("withdrawAll").onclick=()=>applyPolicy(false,false);
window.addEventListener("storage",e=>{if(e.key===POLICY_KEY||e.key===null)applyPolicy(false,false,getPolicy(e.key===null?null:e.newValue))});
$("policyVersion").textContent=POLICY_VERSION;
$("gradeGuide").innerHTML=guideMarkup();
$("modalGradeGuide").innerHTML=guideMarkup(true);
$("closeGrades").onclick=()=>$("gradeDialog").close();
$("modalGradeGuide").querySelectorAll("[data-use-grade]").forEach(b=>b.onclick=()=>{if($("grade")&&$("detail").open){$("grade").value=b.dataset.useGrade;$("grade").dispatchEvent(new Event("change"));}$("gradeDialog").close()});
const resetScan=()=>{scanResult=null;$("matches").innerHTML="";$("scanstate").textContent="";for(const id of ["inscription","year","denom","era"])$(id).value="";};
async function setPhoto(key,file){
 if(!hasConsent(policy,"photos")||busy||!file)return;
 const token=++photoTokens[key],img=$(key+"box").querySelector("img");
 if(photos[key])URL.revokeObjectURL(photos[key]);delete photos[key];img.hidden=true;img.removeAttribute("src");resetScan();
 pendingPhotos.add(key);syncConsentControls();
 const current=()=>photoTokens[key]===token&&hasConsent(policy,"photos");
 const fail=msg=>{if(!current())return;pendingPhotos.delete(key);img.hidden=true;img.removeAttribute("src");$("scanstate").textContent=msg;syncConsentControls()};
 if(file.size<=0||file.size>PHOTO_LIMIT){fail("Choose a valid photo smaller than 25 MB.");return}
 let mime;try{mime=photoMime(new Uint8Array(await file.slice(0,16).arrayBuffer()))}catch{fail("Could not read this photo.");return}
 if(!current())return;
 if(!mime){fail("Use a JPEG, PNG or WebP photograph. Convert HEIC or other formats to JPEG first.");return}
 const url=URL.createObjectURL(file.slice(0,file.size,mime));photos[key]=url;
 const cleanup=msg=>{if(!current()||photos[key]!==url)return;URL.revokeObjectURL(url);delete photos[key];fail(msg)};
 img.onload=()=>{if(!current()||photos[key]!==url)return;if(!validPhotoDimensions(img.naturalWidth,img.naturalHeight)){cleanup("Photo resolution is too large. Resize it to under 40 megapixels.");return}pendingPhotos.delete(key);img.hidden=false;syncConsentControls();$("scanstate").textContent=pendingPhotos.size?"Checking photograph…":"Ready to detect."};
 img.onerror=()=>cleanup("Cannot open this photograph. Try a valid JPEG, PNG or WebP.");
 $("scanstate").textContent="Checking photograph…";img.src=url;
}
for(const key of ["front","back"]){
 $(key).onchange=()=>{if($(key).files[0])setPhoto(key,$(key).files[0]);$(key).value=""};
 $(key+"Camera").onchange=()=>{if($(key+"Camera").files[0])setPhoto(key,$(key+"Camera").files[0]);$(key+"Camera").value=""};
}
$("takeFront").onclick=()=>$("frontCamera").click();$("takeBack").onclick=()=>$("backCamera").click();
function clearPhotos(){
 if(scanController){scanController.abort();scanController=null;scanBusy(false)}
 pendingPhotos.clear();for(const key of ["front","back"]){++photoTokens[key];if(photos[key])URL.revokeObjectURL(photos[key]);delete photos[key];$(key).value="";$(key+"Camera").value="";const img=$(key+"box").querySelector("img");img.hidden=true;img.removeAttribute("src")}
 resetScan();syncConsentControls();
}
$("clearphotos").onclick=clearPhotos;window.addEventListener("pagehide",clearPhotos);
let ocrLibrary;
function loadOCR(){if(window.Tesseract)return Promise.resolve();if(!ocrLibrary)ocrLibrary=new Promise((resolve,reject)=>{let script=document.createElement("script");script.src=new URL("tesseract.min.js",location.href).href;script.integrity="sha384-GJqSu7vueQ9qN0E9yLPb3Wtpd7OrgK8KmYzC8T1IysG1bcvxvIO4qtYR/D3A991F";script.crossOrigin="anonymous";const timer=setTimeout(()=>{ocrLibrary=null;script.remove();reject(new Error("OCR startup timed out"))},25000);script.onload=()=>{clearTimeout(timer);resolve()};script.onerror=()=>{clearTimeout(timer);ocrLibrary=null;script.remove();reject(new Error("OCR library download unavailable"))};document.head.append(script)});return ocrLibrary}
function scanBusy(on){busy=on;syncConsentControls();$("ocr").textContent=on?"Detecting…":"Detect coin";$("progress").hidden=!on;$("scanner").setAttribute("aria-busy",String(on));}
function showScanResult(result,analysis){
 const q=photoQuality(analysis.quality), info={quality:q,photos:Object.values(photos).length,visual:analysis.visual};
 scanResult={result,info};const best=result.candidates[0];$("inscription").value=result.text.trim();$("year").value=result.dates.length===1?result.dates[0]:"";$("denom").value=result.keys.length===1&&best?best.coin.denom.split(" · ")[0]:"";
 if(result.status==="match"&&best){
  $("scanstate").textContent="Coin matched to the catalogue.";
  $("matches").innerHTML='<div class="detection-result"><p class="eyebrow">Photo match</p><h3>'+esc(best.coin.denom)+'</h3><p>'+esc(best.year)+' · '+esc(eraName(best.coin.era))+'</p><button class="primary" id="showDetected">View valuation</button><button class="secondary" id="otherDetected">Review matching coins</button></div>';
  $("showDetected").onclick=()=>openCoin(best.coin,best.year,info);
  $("otherDetected").onclick=()=>showCandidates(result,info);
  openCoin(best.coin,best.year,info);return;
 }
 if(result.candidates.length){$("scanstate").textContent="Possible match — confirm the coin before valuation.";showCandidates(result,info);return}
 $("scanstate").textContent=analysis.ocrError?"Photo text engine could not load. Try again or search manually.":"Could not confidently identify this coin.";
 $("matches").innerHTML='<div class="notice"><b>No reliable match yet</b><p>'+(analysis.ocrError?"The free recognition library was unavailable. No value has been guessed.":"Take a close-up of the side showing the year and denomination. Avoid reflections and shadows.")+'</p><button class="secondary" id="manualFallback">Search manually</button></div>';
 $("manualFallback").onclick=()=>{$("manualSearch").open=true;$("manualSearch").scrollIntoView({block:"start"})};
}
function showCandidates(result,info){
 $("matches").innerHTML='<h3>Check the match</h3><p class="muted small">'+(result.dates.length?"Date(s) detected: "+esc(result.dates.join(", "))+". ":"No certain date detected. ")+(result.keys.length?"Denomination evidence found. ":"Denomination not clearly readable. ")+''+(result.conflict?" The photo sides or sources disagree; check that both sides belong to the same coin.":result.tentative?" A possible OCR date needs confirmation.":"")+' Choose the matching design, or add the other side and detect again.</p><div class="cards">'+result.candidates.map(x=>card(x.coin,(x.year?"Possible year: "+x.year+" · ":"")+(x.reasons.join(" · ")||"Possible match"))).join("")+'</div><button class="secondary" id="candidateManual">None of these? Search manually</button>';
 $("matches").querySelectorAll("[data-coin]").forEach(b=>b.onclick=()=>{const x=result.candidates.find(v=>v.coin.id===b.dataset.coin);if(x)openCoin(x.coin,x.year,info)});
 $("candidateManual").onclick=()=>{$("manualSearch").open=true;$("manualSearch").scrollIntoView({block:"start"})};
 $("matches").scrollIntoView({block:"nearest"});
}
$("ocr").onclick=async()=>{
 const urls=Object.values(photos);if(busy||pendingPhotos.size||!urls.length||!hasConsent(policy,"photos"))return;
 const controller=new AbortController(),signal=controller.signal;scanController=controller;
 scanBusy(true);$("matches").innerHTML="";$("progress").removeAttribute("value");$("scanstate").textContent="Analysing coin photograph…";
 const check=()=>{if(signal.aborted)throw new Error("Photo processing cancelled")};
 try{
  const work=recognizePhotoSet(urls,async()=>{await loadOCR();check();$("scanstate").textContent="Starting free recognition engine…";return Tesseract.createWorker("eng",1,{workerBlobURL:false,workerPath:new URL("worker.min.js",location.href).href,corePath:new URL(".",location.href).href,langPath:new URL(".",location.href).href,legacyCore:false,legacyLang:false,logger:m=>{if(!signal.aborted&&m.status==="loading language traineddata")$("scanstate").textContent="Loading local recognition model…"}})},(msg,n)=>{if(!signal.aborted){$("scanstate").textContent=msg;$("progress").value=n}},signal);
  const abort=new Promise((_,reject)=>signal.addEventListener("abort",()=>reject(new Error("Photo processing cancelled")),{once:true}));
  const analysis=await Promise.race([work,abort]);check();if(!hasConsent(policy,"photos"))return;
  const result=photoMatch(coins,analysis.readings,analysis.visual,MASTER);showScanResult(result,analysis);
 }catch(e){if(!signal.aborted){$("scanstate").textContent="Unable to analyse the photograph. Try a clearer JPEG or PNG.";console.warn("Coin detection:",e.message)}}
 finally{if(scanController===controller){scanController=null;scanBusy(false)}}
};
function disc(c){return '<span aria-hidden="true" class="disc '+(/silver|nickel|base metal|bimetal/i.test(c.metal)?"silver":"")+'">'+esc(c.denom.split(" ")[0].slice(0,4))+'</span>'}
function card(c,reason=""){return '<button class="entry" data-coin="'+esc(c.id)+'">'+thumb(c)+'<div><h3>'+esc(c.denom)+'</h3><p>'+esc(eraName(c.era))+' · '+esc(yearRange(c))+'</p><p>'+esc(c.design)+'</p>'+(reason?'<span class="tag">'+esc(reason)+'</span>':'')+'</div></button>'}
function bindCards(container,year){container.querySelectorAll("[data-coin]").forEach(b=>b.onclick=()=>openCoin(coins.find(c=>c.id===b.dataset.coin),year))}
function renderMatches(){const y=validYear("year")||extractYear($("inscription").value);if($("year").value&&!validYear("year")){$("matches").textContent="Enter a valid year from 1652 to 2026.";return}if(!$("inscription").value.trim()&&!y&&!$("era").value&&!$("denom").value.trim()){$("matches").textContent="Add a year, readable text, denomination or period first.";return}const x=rankCoins(coins,$("inscription").value,y,$("era").value,$("denom").value.trim());$("matches").innerHTML=x.length?'<h3>Possible matches</h3><p class="muted small">Confirm the actual design and issue; these are candidates, not authenticated identifications.</p><div class="cards">'+x.slice(0,15).map(v=>card(v.coin,v.reasons.join(" · "))).join("")+'</div>':'<p class="notice">No matching reference type. Try fewer search terms or browse the catalogue. This catalogue is incomplete.</p>';bindCards($("matches"),y)}
$("match").onclick=()=>{renderMatches();if(window.matchMedia("(max-width: 820px)").matches&&$("matches").textContent.trim())$("matches").scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})};
let catalogueLimit=48;
const issueBadge=r=>ISSUE_LABELS[r?.status]||"Year unverified";
const byFamily=new Map(coins.map(c=>[c.id,c]));
function coverStats(){const k=MASTER.stats;$("coverageStats").innerHTML=[[k.documented,"Dated records"],[k.variants,"Named varieties"],[k.mintages,"Production / sales records"],[k.photos,"Local specimen photo sets"],[k.linked,"External specimen references"],[k.families,"Type families"],[COMPARABLE_SALES.length,"Reported sales"],[k.windows,"Unverified slots"],[k.excluded,"Excluded dates"]].map(([v,l])=>'<div><b>'+countFmt(v)+'</b><span>'+esc(l)+'</span></div>').join("")}
coverStats();
function thumb(c){const p=PHOTO_REFERENCES.find(x=>x.id===c.id);return p?'<span class="specimen-thumb"><img class="'+(p.layout==="pair"?"pair "+(p.side===1?"right":"left"):"single")+'" src="'+esc(p.file)+'" alt="" loading="lazy"></span>':disc(c)}
function renderCatalogue(reset=true){
 const y=validYear("filteryear"),q=norm($("search").value),era=$("filterera").value,mode=$("catalogueMode").value;
 if(reset)catalogueLimit=48;
 const filtered=mode==="family"?coins.filter(c=>matches(c,y,era,q)).map(c=>({c,r:null})):MASTER.issues.filter(r=>{
  if(mode==="documented"&&!["documented","product","variant","production"].includes(r.status))return false;
  if(mode==="sales"&&(!MASTER.confirmed(r)||r.variant||!COMPARABLE_SALES.some(s=>s.family===r.family&&s.year===r.year)))return false;
  if(mode==="historical"&&!["historical","undated"].includes(r.status))return false;
  if(mode==="gaps"&&r.status!=="window")return false;
  if(mode==="excluded"&&r.status!=="excluded")return false;
  const c=byFamily.get(r.family);
  return (!y||r.year===y||r.year===null&&y>=c.from&&y<=c.to)&&(!era||c.era===era)&&(!q||norm([c.denom,c.aliases,c.design,c.id,r.variant,r.year].join(" ")).includes(q));
 }).map(r=>({r,c:byFamily.get(r.family)}));
 const sorted=mode==="family"?filtered:filtered.sort((a,b)=>(a.r.year??a.c.from)-(b.r.year??b.c.from)||a.c.denom.localeCompare(b.c.denom));
 $("catalogueCount").textContent=countFmt(sorted.length)+" records"+(sorted.length>catalogueLimit?" · showing "+catalogueLimit:"");
 $("catalogueCards").innerHTML=sorted.length?sorted.slice(0,catalogueLimit).map(({c,r})=>'<button class="entry" data-family="'+esc(c.id)+'" data-year="'+esc(r?.year??y??"")+'">'+thumb(c)+'<div><h3>'+esc(c.denom)+'</h3><p>'+esc(eraName(c.era))+' · '+esc(r?.year??yearRange(c))+'</p><p>'+esc(r?.variant||c.design)+'</p>'+(r?'<span class="tag '+(MASTER.confirmed(r)?"issue-confirmed":"issue-review")+'">'+esc(issueBadge(r))+'</span>':'')+'</div></button>').join(""):'<p class="notice">No matching records. Try another view or search term.</p>';
 $("catalogueCards").querySelectorAll("[data-family]").forEach(b=>b.onclick=()=>openCoin(byFamily.get(b.dataset.family),b.dataset.year?Number(b.dataset.year):null));
 $("moreCatalogue").hidden=sorted.length<=catalogueLimit;
}
for(const id of ["search","filterera","filteryear","catalogueMode"])$(id).addEventListener("input",()=>renderCatalogue());
$("moreCatalogue").onclick=()=>{catalogueLimit+=48;renderCatalogue(false)};
$("exportMaster").onclick=()=>{
 const rows=[["Record ID","Era","Denomination","Year","Category","Evidence status","Variety","Edition limit (not actual mintage)","Published production figures","References","Evidence note"],...MASTER.issues.map(r=>{const c=byFamily.get(r.family),m=mintageFor(r.family,r.year);return [r.id,eraName(c.era),c.denom,r.year,r.category,issueBadge(r),r.variant,r.editionLimit,m?.rows.map(([l,n])=>l+": "+n).join("; "),r.refs.join(" | "),r.note]})];
 const blob=new Blob([rows.map(r=>r.map(csvField).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="muntatlas-master-catalogue.csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
$("exportSales").onclick=()=>{
 const rows=[["Type ID","Coin","Coin year","Certified grade","Grading service","Finish","Named variety (if reported)","Currency","Reported price","Sale date","Venue","Source URL"],...COMPARABLE_SALES.map(s=>[s.family,byFamily.get(s.family)?.denom,s.year,s.grade,s.grading,s.finish,s.variant,s.currency,s.price,s.date,s.venue,s.url])];
 const blob=new Blob([rows.map(r=>r.map(csvField).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="muntatlas-reported-sales.csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
function externalSpecimens(c,y){
 const linked=LINKED_SPECIMENS.filter(p=>p.id===c.id).sort((a,b)=>Number(b.year===Number(y))-Number(a.year===Number(y))||(a.year||0)-(b.year||0));
 if(!linked.length)return "";
 return '<h4>External photographic references</h4><p class="small muted">Open original collections to compare coins. These links are not downloaded or used for visual matching. A proof is a different strike type, not a condition grade.</p><ul class="external-specimens">'+linked.map(p=>'<li>'+sourceLink([String(p.year||"Undated")+' · '+p.author+' · '+(p.label||p.kind),p.source])+(p.finish?' <span class="small muted">('+esc(p.finish)+')</span>':'')+'</li>').join("")+'</ul>';
}
function renderIssue(c,y){
 const r=MASTER.lookup(c.id,y)||MASTER.lookup(c.id,null),variants=MASTER.variants(c.id,y),photos=PHOTO_REFERENCES.filter(p=>p.id===c.id).sort((a,b)=>Number(b.year===Number(y))-Number(a.year===Number(y))||(a.year||0)-(b.year||0));
 $("issueEvidence").innerHTML='<h3>Issue evidence</h3><p class="research-year">'+esc(issueBadge(r))+'</p><p class="small">'+esc(r?.note||"No documented issue found for this year. Check both sides and cross-reference the date.")+'</p>'+(r?.refs?.length?'<ul>'+r.refs.map(u=>'<li>'+sourceLink(["View supporting source",u])+'</li>').join("")+'</ul>':'')+(c.editionLimit?'<p><b>Published edition limit: '+countFmt(c.editionLimit)+'</b> · not confirmed production or circulating supply.</p>':'')+(variants.length?'<h4>Known varieties</h4><ul>'+variants.map(v=>'<li>'+esc(v.variant)+'</li>').join("")+'</ul><p class="small muted">Confirm the exact variant independently; the date alone is not enough.</p>':'')+(photos.length?'<h4>Reference specimens</h4><div class="specimen-gallery">'+photos.map(p=>'<figure><a href="'+esc(p.source)+'" target="_blank" rel="noopener noreferrer"><img src="'+esc(p.file)+'" alt="'+esc(c.denom+" reference specimen "+(p.year||"undated"))+'" loading="lazy"></a><figcaption>'+esc(p.year||"Undated")+(p.label?' · '+esc(p.label):'')+' · '+esc(p.author)+' · '+sourceLink([p.license,p.licenseURL])+' · '+sourceLink(["Original",p.source])+(p.modified?' · WebP conversion/resizing':'')+(p.benchmark?' · Independent test specimen':p.recognition===false?' · Gallery only':'')+(p.historicalContext?' · Historical type only; Cape circulation of this specimen unverified':'')+'</figcaption></figure>').join("")+'</div><p class="small muted">Reference photos may depict a different year or finish. Compare details, not colour alone. A date shown on a colonial specimen is not proof of circulation at the Cape.</p>':'<p class="small muted">No locally indexed specimen photograph for this family. Identification uses catalogue evidence and lettering.</p>')+externalSpecimens(c,y)+(c.from>=1961?'<p class="small">'+sourceLink(["Official circulation coin designs",SOURCES.sarbcoins.url])+' · '+sourceLink(["SA Mint coin catalogue",SOURCES.current.url])+'</p>':'');
}
const key="muntatlas-collection-v1";let collection=[];try{const v=JSON.parse(localStorage.getItem(key)||"[]");if(Array.isArray(v))collection=v.filter(x=>x&&coins.some(c=>c.id===x.id))}catch{}
function saveCollection(){try{localStorage.setItem(key,JSON.stringify(collection));return true}catch{return false}}
function sourceLink(source){const u=safeExternalURL(source?.[1]);return u?'<a target="_blank" rel="noopener noreferrer" href="'+esc(u)+'">'+esc(source[0])+'</a>':esc(source?.[0]||"Source unavailable")}
function renderMintage(c,y){
 const record=mintageFor(c.id,y);
 const title='<h3>Mintage &amp; circulation</h3>';
 const note='<p class="research-note">Mintage counts original production or issuance, not the number of coins still in circulation today.</p>';
 if(!y||y<c.from||y>c.to){$("mintage").innerHTML=title+'<p class="muted">Enter the confirmed coin year to check production figures.</p>'+note;return}
 $("mintage").innerHTML=title+(record?'<p class="research-year">'+esc(y)+' · Published figures</p><dl class="mintage-counts">'+record.rows.map(([label,n])=>'<div><dt>'+esc(label)+'</dt><dd>'+countFmt(n)+'</dd></div>').join("")+'</dl>'+(record.note?'<p class="research-note">'+esc(record.note)+'</p>':'')+'<p class="research-source">Source: '+sourceLink(MINTAGE_SOURCES[record.source])+'</p>':'<p class="research-year">'+esc(y)+' · Not documented yet</p><p class="muted small">No verified figure is recorded for this type and year. This does not mean zero coins were made.</p>')+note;
}
function renderSelling(c,q){
 const r=saleRoutes(c,q);
 $("selling").innerHTML='<h3>Where to sell in South Africa</h3><p class="sale-note">'+esc(r.note)+(r.source?' <a href="'+esc(r.source)+'" target="_blank" rel="noopener noreferrer">SARB guidance</a>.':'')+'</p>'+(!q&&r.kind!=="modern"?'<p class="research-note">Confirm your coin’s value before listing or accepting any offer.</p>':'')+'<div class="seller-list">'+r.keys.map(k=>{const [name,kind,url,desc,fees]=SELLERS[k];return '<article class="seller"><div><p class="seller-kind">'+esc(kind)+'</p><h4>'+esc(name)+'</h4><p>'+esc(desc)+'</p></div><div class="seller-links"><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">Visit website <span aria-hidden="true">↗</span></a>'+(fees?'<a class="fee-link" href="'+esc(fees)+'" target="_blank" rel="noopener noreferrer">Fees &amp; terms</a>':'')+'</div></article>'}).join("")+'</div><p class="research-note">Independent suggestions, not endorsements or guaranteed buyers. Compare net offers after fees, retain photos, never clean a valuable coin, and verify payment before handing it over.</p>';
}
function openCoin(c,year,scanInfo=null){
 if(!c)return;
 if(!hasConsent(policy)){showConsent("terms",()=>openCoin(c,year,scanInfo));return}
 if(scanInfo&&!hasConsent(policy,"photos"))return;
 const d=$("detailContent"),initialYear=year||(c.from===c.to?c.from:""),scanBlock=scanInfo?`<div class="photo-assessment"><div><span>Detected year</span><b>${esc(year||"Needs confirmation")}</b></div><div><span>Denomination</span><b>${esc(c.denom.split(" · ")[0])}</b></div><div class="photo-grade"><span>Photo quality check (not a grade)</span><b>${esc(scanInfo.quality.label)}</b><p>${esc(scanInfo.quality.note)}</p><p class="small">The photo cannot establish a reliable numismatic grade or authenticity. Compare with the guide below.</p></div></div>`:"";
 d.innerHTML=`<p class="eyebrow">${esc(eraName(c.era))}</p><h2>${esc(c.denom)}</h2><p class="muted">${esc(yearRange(c))} · ${esc(c.design)}</p>${scanBlock}
 <label>Confirm coin year<input id="dy" type="number" inputmode="numeric" min="${c.from}" max="${c.to}" value="${esc(initialYear)}" placeholder="Enter year"></label>
 <section id="issueEvidence" class="research-section"></section>
 <section class="grade-step"><h3>Grade your coin honestly</h3><p>Compare both sides and choose a conservative condition. Do not guess; if unsure, select Not sure.</p>
 <button id="openGrades" class="secondary" type="button">Compare visual grading guide</button>
 <label>My self-assessed grade<select id="grade">${gradeOptions()}</select></label>
 <label>Coin finish (if known)<select id="finish"><option value="unknown">Not sure</option><option>Circulation strike</option><option>Proof</option><option>Prooflike</option><option>Specimen</option></select></label>
 <label class="consent-check damage-check"><input id="problems" type="checkbox"><span>My coin shows cleaning, scratches, corrosion, holes or other damage.</span></label>
 <p class="small muted">A shiny coin is not necessarily uncirculated. Disclose all known damage; choose Not sure if you cannot assess wear.</p></section>
 <div id="valuation" class="valuebox" aria-live="polite"></div>
 <section id="comparables" class="research-section" hidden></section>
 <section id="mintage" class="research-section" aria-live="polite"></section>
 <div class="factgrid"><div class="fact"><small>Composition</small><b>${esc(c.metal)}</b></div><div class="fact"><small>Nominal denomination</small><b>${c.face!=null?fmt(c.face):esc(c.denom)}</b></div><div class="fact"><small>Mass (reference)</small><b>${c.weight?c.weight+" g":"Not verified"}</b></div><div class="fact"><small>Diameter (reference)</small><b>${c.diameter?c.diameter+" mm":"Not verified"}</b></div></div>
 <p class="notice">${esc(c.note||"Type-level reference. Verify the exact annual issue, variety and mint before selling.")}</p>
 ${c.weight&&c.fineness?`<div id="metalBlock" hidden><label>Current ${esc(c.metal.toLowerCase())} spot price (ZAR per troy oz)<input id="spot" type="number" inputmode="decimal" min="0" step="any" placeholder="Enter independently verified spot price"></label><p id="melt" class="muted">Indicative metal value: not calculated</p></div>`:""}
 <section id="selling" class="research-section" hidden></section>
 <label>My own estimated value (ZAR, optional)<input id="ownvalue" type="number" inputmode="decimal" min="0" step="any" placeholder="Leave blank if unknown"></label>
 <label class="consent-check save-check"><input id="saveConsent" type="checkbox"><span>Save this coin record and my entered information privately in this browser. No photos will be retained.</span></label>
 <div class="actions"><button id="savecoin" class="primary" disabled>Save to my collection</button><span id="savestatus" role="status"></span></div>
 <h3>References</h3><ul>${c.sources.map(k=>`<li><a href="${esc(SOURCES[k].url)}" target="_blank" rel="noopener noreferrer">${esc(SOURCES[k].name)}</a></li>`).join("")}</ul><p class="small muted">For independent comparison: <a href="${SOURCES.ngc.url}" target="_blank" rel="noopener noreferrer">NGC World Coin Price Guide</a>. Published comparable sales are individual historical results, not a live feed.</p>`;
 function value(){
  const y=Number($("dy").value),valid=Number.isInteger(y)&&y>=c.from&&y<=c.to,g=chosenGrade($("grade").value);
  if(scanInfo){const b=d.querySelector(".photo-assessment>div:first-child b");if(b)b.textContent=valid?String(y):"Needs confirmation"}
  renderIssue(c,valid?y:null);renderMintage(c,valid?y:null);const verified=valid&&MASTER.confirmed(MASTER.lookup(c.id,y));const issue=MASTER.lookup(c.id,y),proofOnly=PROOF_ONLY.some(([id,date])=>id===c.id&&date===y),finishOK=!proofOnly||$("finish").value==="Proof"||$("finish").value==="unknown";const q=verified&&!proofOnly&&["unknown","Circulation strike"].includes($("finish").value)?quotedPrice(c.id,y,DEALER_QUOTES):null;
  const ready=!!g&&verified&&finishOK&&hasConsent(policy);
  $("selling").hidden=!ready;$("comparables").hidden=!ready;if($("metalBlock"))$("metalBlock").hidden=!ready;
  $("savecoin").disabled=!ready||!$("saveConsent").checked;
  if(!ready){$("valuation").innerHTML='<p>Indicative value</p><strong>Awaiting confirmation</strong><p>'+(!valid?"Confirm the coin year. ":!verified?"This issue year is not yet documented; valuation is withheld until verified. ":"")+' '+(!finishOK?"This date is recorded as proof-only. Recheck the finish and date. ":"")+'Select your honest grade or Not sure to see the available price evidence.</p>';return}
  renderSelling(c,q);
  const modern=saleRoutes(c,q).kind==="modern";
  const grade=$("grade").value,finish=$("finish").value,damage=$("problems").checked;
  const sales=comparableEvidence(c.id,y,grade,finish,damage);
  const displaySales=(list)=>list.map(s=>'<article class="sale-comparable"><div><b>'+esc(s.grade+' · '+s.grading)+'</b><small>'+esc(s.finish+(s.variant?' · '+s.variant:'')+' · '+s.date+' · '+s.venue)+'</small><a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">View closed lot ↗</a></div><strong>'+esc(s.currency==="ZAR"?fmt(s.price):s.currency+" "+s.price.toFixed(2))+'</strong></article>').join("");
  const other=sales.all.filter(s=>!sales.matched.includes(s));
  $("comparables").innerHTML='<h3>Comparable reported sales</h3><p class="small muted">Individual certified-grade listings and auction results, in their original currency. Bob Shop entries are marketplace-reported sales; payment and certification are not independently verified. Prices do not represent net seller proceeds; buyer premiums and shipping can differ.</p>'+(!sales.all.length?'<p class="notice">No closed-lot evidence has been recorded for this exact issue.</p>':(damage?'<p class="notice">Declared damage: no numeric comparable range will be assumed.</p>':"")+(finish==="unknown"?'<p class="notice">Select the known finish to filter comparable grades. Proof and circulation results must not be combined.</p>':"")+(sales.matched.length?'<h4>Selected grade band and finish</h4>'+displaySales(sales.matched):'<p class="small">No matching grade and finish in the recorded sample.</p>')+(other.length?'<details class="other-sales"><summary>Other grades, finishes or named varieties ('+other.length+')</summary>'+displaySales(other)+'</details>':""))+'<p class="research-note">Certified examples are not interchangeable with raw self-graded coins. Different varieties, colour, quality and dates can produce materially different prices.</p>';

  const warning='<p class="value-disclaimer"><b>ESTIMATES ONLY.</b> Verify authenticity, grade and value with an independent, reputable professional before buying or selling.</p>';
  const evidence=q?`<p>Documented dealer buying indication</p><strong>${fmt(q[3])}${q[4]!==q[3]?" – "+fmt(q[4]):""}</strong><p>23 Feb 2026 · Standard-quality buying indication; not grade-specific, not a confirmed offer or recent auction result. <a href="${SOURCES.price.url}" target="_blank" rel="noopener noreferrer">View source</a>.</p>`:modern?`<p>Nominal face value</p><strong>${fmt(c.face)}</strong><p>Ordinary circulation coins normally have no collector premium. No distinct collectible valuation has been verified for this issue.</p>`:`<p>Sourced collector valuation</p><strong>Not available</strong><p>No matching sourced price for this selected year. ${c.face!=null?"Nominal denomination: "+fmt(c.face)+". ":""}Compare completed sales or seek a qualified appraisal.</p>`;
  const rangeEvidence=sales.ranges.length?sales.ranges.map(a=>'<p>Recent reported sales · '+esc(a.label)+'</p><strong>'+fmt(a.low)+(a.high===a.low?'':' – '+fmt(a.high))+'</strong><p>'+a.count+' closed lots in the past three years; comparison only, not an appraisal of your coin.</p>').join("")+'<hr class="sale-divider">':"";
  $("valuation").innerHTML=warning+rangeEvidence+evidence+`<p class="valuation-grade">Self-assessed condition: ${esc(g)}. Reported sale ranges are certified examples only; they are not automatic grade adjustments.${$("problems").checked?" Declared damage or cleaning may materially lower the price; the indication is not adjusted.":""}</p>`;
 }
 $("dy").oninput=value;$("grade").onchange=value;$("finish").onchange=value;$("problems").onchange=value;$("saveConsent").onchange=value;
 $("openGrades").onclick=()=>{$("gradeDialog").showModal();$("gradeDialog").scrollTop=0};
 value();
 if($("spot"))$("spot").oninput=()=>{const v=metalValue(c,Number($("spot").value));$("melt").textContent=v!=null?"Indicative metal value: "+fmt(v)+" (excludes premiums and costs)":"Indicative metal value: not calculated"};
 $("savecoin").onclick=()=>{
  if(!hasConsent(policy)||!$("saveConsent").checked)return;
  const y=Number($("dy").value),g=chosenGrade($("grade").value);if(!g||!Number.isInteger(y)||!MASTER.confirmed(MASTER.lookup(c.id,y)))return;
  const v=$("ownvalue").value.trim();if(v&&(!Number.isFinite(Number(v))||Number(v)<0)){$("savestatus").textContent="Enter a non-negative value.";return}
  const item={uid:Date.now()+"-"+Math.random().toString(36).slice(2),id:c.id,year:y,grade:g,gradeSource:"self assessed",finish:$("finish").value,problems:$("problems").checked,estimate:v?Number(v):null,policyVersion:POLICY_VERSION};
  collection.push(item);
  if(saveCollection()){$("savestatus").textContent="Saved privately in this browser";$("saveConsent").checked=false;value()}
  else{collection.pop();$("savestatus").textContent="Browser storage unavailable. Record not saved."}
 };
 if(!$("detail").open)$("detail").showModal();$("detail").scrollTop=0;
}
$("close").onclick=()=>$("detail").close();$("detail").onclick=e=>{if(e.target===$("detail"))$("detail").close()};
function renderCollection(){$("collectionCount").textContent=collection.length;const priced=collection.filter(x=>x.estimate!=null&&Number.isFinite(x.estimate));$("collectionValue").textContent=priced.length?fmt(priced.reduce((s,x)=>s+x.estimate,0)):"—";$("collectionCards").innerHTML=collection.length?collection.map(x=>{const c=coins.find(c=>c.id===x.id);return '<div class="collection-item"><h3>'+esc(c.denom)+'</h3><p>'+esc(x.year)+' · '+esc(x.grade)+' (self-reported)</p>'+(x.finish&&x.finish!=="unknown"?'<p>Finish: '+esc(x.finish)+'</p>':'')+(x.problems?'<p>Damage / cleaning declared</p>':'')+'<p>'+ (x.estimate!=null?fmt(x.estimate):"No personal valuation")+'</p><button class="secondary" data-remove="'+esc(x.uid)+'">Remove</button></div>'}).join(""):'<p class="muted">Your collection is empty. Identify or browse a coin, then save its record.</p>';$("collectionCards").querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{collection=collection.filter(x=>x.uid!==b.dataset.remove);saveCollection();renderCollection()})}
$("export").onclick=()=>{const rows=[["Type","Year","Self-reported condition","Declared finish","Damage/cleaning declared","Owner estimate ZAR"],...collection.map(x=>[coins.find(c=>c.id===x.id)?.denom,x.year,x.grade,x.finish||"Unknown",x.problems?"Yes":"Not declared",x.estimate])];const blob=new Blob([rows.map(r=>r.map(csvField).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="muntatlas-collection.csv";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
function deleteCollection(){if(!confirm("Delete all private coin records from this browser? This cannot be undone. Export a CSV first if you need a copy."))return;try{localStorage.removeItem(key);collection=[];renderCollection();$("permissionStatus").textContent="Local collection deleted. Your consent preferences are unchanged."; }catch{alert("Browser storage could not be cleared. Use your browser site-data settings.")}}
$("clearCollection").onclick=deleteCollection;$("deletePrivateData").onclick=deleteCollection;
syncConsentControls();go(location.hash.slice(1));
if(!hasConsent(policy)&&!["privacy","grades","about"].includes(location.hash.slice(1)))showConsent("terms");
