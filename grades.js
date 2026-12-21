"use strict";
// Original plain-language descriptions, guided by NGC adjectival grade scale and
// Randcoin South African grading instructions. Ranges are not assigned by the scanner.
const GRADES=[
 {id:"PR",name:"Poor",range:"1",description:"Only fragmentary design remains. Identification may depend on a surviving date, lettering or outline."},
 {id:"FR",name:"Fair",range:"2",description:"The type can usually be recognised. The main motif is very flat; the rim may merge with the field."},
 {id:"AG",name:"About Good",range:"3",description:"Basic outlines survive, but parts of the lettering and rim have worn away."},
 {id:"G",name:"Good",range:"4–6",description:"Main devices and lettering are identifiable. Interior relief is mostly flat and the rim can show wear."},
 {id:"VG",name:"Very Good",range:"8–10",description:"The design is clear in outline, with a little internal detail surviving. High areas are well flattened."},
 {id:"F",name:"Fine",range:"12–15",description:"Moderate to heavy wear. The major features remain defined, with some recessed detail visible."},
 {id:"VF",name:"Very Fine",range:"20–35",description:"Most major details remain, although raised areas are noticeably worn and flattened."},
 {id:"XF",name:"Extremely Fine",range:"40–45",description:"Nearly complete detail. Look for limited flattening at the highest points of the design."},
 {id:"AU",name:"About Uncirculated",range:"50–58",description:"Almost full relief, with small traces of friction on high points. Original mint lustre may remain."},
 {id:"MS60",name:"Mint State",range:"60–62",description:"No circulation wear, but noticeable contact marks, weak strike or impaired eye appeal can be present."},
 {id:"MS63",name:"Choice Mint State",range:"63–64",description:"No circulation wear. Moderate marks or other imperfections remain; the overall appearance is stronger."},
 {id:"MS65",name:"Gem Mint State",range:"65–66",description:"No circulation wear, with attractive surfaces and relatively few marks."},
 {id:"MS67",name:"Superb Gem Mint State",range:"67–70",description:"Exceptional preservation. Tiny imperfections separate upper grades; a grade of 70 requires specialist examination."},
];
const GRADE_REFS=[
 ["NGC adjectival grades & numerical ranges","https://www.ngccoin.com/coin-grading/grading-scale/adjectival-grades/"],
 ["Randcoin · South African design-specific grading tips","https://www.randcoin.co.za/en/general/coin-grading"],
 ["PCGS Photograde · real photographs (US coins)","https://www.pcgs.com/photograde/"],
 ["NGC · South African 1898 penny auction photo gallery","https://www.ngccoin.com/auction-central/world/south-africa-scid-337/auctions/1898-safrica-penny-ms-coinid-395708"],
 ["PCGS · actual 1898 penny graded MS63","https://www.pcgs.com/auctionprices/item/1898-1d-bn/560613/8975157385594462838"]
];
const gradeLabel=g=>g.name+" ("+g.range+")";
const gradeById=id=>GRADES.find(g=>g.id===id);
function chosenGrade(id){const g=gradeById(id);return g?gradeLabel(g):id==="unknown"?"Unknown / not graded":null}
function gradeOptions(){return '<option value="">Choose a grade…</option><option value="unknown">Not sure / leave ungraded</option>'+GRADES.map(g=>'<option value="'+g.id+'">'+gradeLabel(g)+'</option>').join("")}
function mockup(id,label){const url="grade-"+id+".webp";return '<a class="grade-photo" href="'+url+'" target="_blank" rel="noopener noreferrer" aria-label="Enlarge simulated '+label+' example"><img class="grade-illustration" src="'+url+'" width="313" height="313" loading="lazy" decoding="async" alt="Photorealistic simulated '+label+' medallion"></a>'}
function guideMarkup(selectable=false){
 const intro='<p class="grade-intro">Compare the <strong>weaker side</strong> of your coin in diffuse light, especially the rim, main relief and high points. Choose a conservative grade; select <strong>Not sure</strong> if you cannot tell.</p><p class="notice grade-art-note">AI-generated photorealistic teaching mockups show approximate wear on the same invented medallion. They are not photographs of genuine coins, certified grades, or identification references. Lighting, strike, patina and contact marks vary on real coins. Tap a mockup to inspect it at full size.</p>';
 const cards=GRADES.map(g=>'<article class="grade-card">'+mockup(g.id.toLowerCase(),g.name+" · "+g.range)+'<div class="grade-description"><div class="grade-heading"><b>'+g.name+'</b><span>'+g.id.replace(/\d+$/,"")+' '+g.range+'</span></div><p>'+g.description+'</p>'+(selectable?'<button class="secondary grade-select" data-use-grade="'+g.id+'">Select '+g.name+'</button>':'')+'</div></article>').join("");
 return intro+'<div class="grade-grid">'+cards+'</div><div class="grade-special"><h3>Proof, specimen and damaged coins</h3><div class="grade-conditions">'+[["proof","Proof finish","Mirror-like fields and frosted relief; not a numerical grade."],["cleaned","Cleaned / polished","Directional hairlines or unnatural shine."],["damaged","Damaged","Deep scratches or rim dents; details grade may apply."]].map(([id,label,desc])=>'<article>'+mockup(id,label)+'<b>'+label+'</b><p>'+desc+'</p></article>').join("")+'</div><p><strong>Proof (PF/PR)</strong> describes the method of manufacture, not a guarantee of high grade. Proof coins can be worn or damaged and can receive grades from 1 to 70. Prooflike (PL) is an appearance designation. Do not choose Mint State just because a coin is shiny.</p><p><strong>Details / problem coins:</strong> Cleaning, polishing, scratches, corrosion, holes, mount damage and rim damage can affect value substantially even when relief is sharp. Disclose these honestly and seek a professional opinion. Never clean a coin to improve its grade.</p><h3>What to inspect on South African designs</h3><p>Kruger: eyebrow, beard and hair above the ear. George V: ear, eyebrow and hair. Elizabeth II: ear, hair and wreath. Van Riebeeck: eye and eyebrow. Inspect the reverse motif and rim too. Strike softness and lighting can resemble wear.</p><h3>Real coin photographs and grading standards</h3><ul>'+GRADE_REFS.map(([name,url])=>'<li><a href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+'</a></li>').join("")+'</ul><p class="small muted">Photograde examples are mainly United States coins; compare a professionally graded example of your exact South African type when possible. These guides explain grading, not local sale prices.</p></div>'+(selectable?'<button class="secondary" data-use-grade="unknown">Not sure / leave ungraded</button>':'');
}
if(typeof module!=="undefined")module.exports={GRADES,GRADE_REFS,gradeLabel,gradeById,chosenGrade,gradeOptions,guideMarkup};
