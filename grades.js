"use strict";
// Original plain-language descriptions, guided by NGC adjectival grade scale and
// Randcoin South African grading instructions. Ranges are not assigned by the scanner.
const GRADES=[
 {id:"PR",name:"Poor",range:"1",description:"Only fragmentary design remains. Identification may depend on a surviving date, lettering or outline.",rim:.05,relief:.08,lines:0,marks:0},
 {id:"FR",name:"Fair",range:"2",description:"The type can usually be recognised. The main motif is very flat; the rim may merge with the field.",rim:.18,relief:.16,lines:0,marks:0},
 {id:"AG",name:"About Good",range:"3",description:"Basic outlines survive, but parts of the lettering and rim have worn away.",rim:.38,relief:.28,lines:0,marks:0},
 {id:"G",name:"Good",range:"4–6",description:"Main devices and lettering are identifiable. Interior relief is mostly flat and the rim can show wear.",rim:.72,relief:.42,lines:1,marks:0},
 {id:"VG",name:"Very Good",range:"8–10",description:"The design is clear in outline, with a little internal detail surviving. High areas are well flattened.",rim:.9,relief:.53,lines:3,marks:0},
 {id:"F",name:"Fine",range:"12–15",description:"Moderate to heavy wear. The major features remain defined, with some recessed detail visible.",rim:1,relief:.67,lines:5,marks:0},
 {id:"VF",name:"Very Fine",range:"20–35",description:"Most major details remain, although raised areas are noticeably worn and flattened.",rim:1,relief:.8,lines:8,marks:0},
 {id:"XF",name:"Extremely Fine",range:"40–45",description:"Nearly complete detail. Look for limited flattening at the highest points of the design.",rim:1,relief:.9,lines:11,marks:0},
 {id:"AU",name:"About Uncirculated",range:"50–58",description:"Almost full relief, with small traces of friction on high points. Original mint lustre may remain.",rim:1,relief:.97,lines:14,marks:0},
 {id:"MS60",name:"Mint State",range:"60–62",description:"No circulation wear, but noticeable contact marks, weak strike or impaired eye appeal can be present.",rim:1,relief:1,lines:16,marks:13},
 {id:"MS63",name:"Choice Mint State",range:"63–64",description:"No circulation wear. Moderate marks or other imperfections remain; the overall appearance is stronger.",rim:1,relief:1,lines:16,marks:7},
 {id:"MS65",name:"Gem Mint State",range:"65–66",description:"No circulation wear, with attractive surfaces and relatively few marks.",rim:1,relief:1,lines:16,marks:3},
 {id:"MS67",name:"Superb Gem Mint State",range:"67–70",description:"Exceptional preservation. Tiny imperfections separate upper grades; a grade of 70 requires specialist examination.",rim:1,relief:1,lines:16,marks:1},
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
function guideMarkup(selectable=false){
 const intro='<p class="grade-intro">Compare the <strong>weaker side</strong> of your coin in diffuse light, especially the rim, main relief and high points. Choose a conservative grade; select <strong>Not sure</strong> if you cannot tell.</p><p class="notice grade-art-note">The diagrams below illustrate loss of detail and surface marks on an invented medallion. They are not genuine graded coin photographs or proof of a grade.</p>';
 const cards=GRADES.map(g=>'<article class="grade-card"><canvas class="grade-illustration" width="256" height="256" data-grade="'+g.id+'" role="img" aria-label="'+g.name+' schematic: '+(g.lines<16?'progressive rim and relief wear':'unworn relief with '+(g.marks>6?'more':'fewer')+' simulated surface marks')+'"></canvas><div class="grade-description"><div class="grade-heading"><b>'+g.name+'</b><span>'+g.id.replace(/\d+$/,"")+' '+g.range+'</span></div><p>'+g.description+'</p>'+(selectable?'<button class="secondary grade-select" data-use-grade="'+g.id+'">Select '+g.name+'</button>':'')+'</div></article>').join("");
 return intro+'<div class="grade-grid">'+cards+'</div><div class="grade-special"><h3>Proof, specimen and damaged coins</h3><p><strong>Proof (PF/PR)</strong> describes the method of manufacture, not a guarantee of high grade. Proof coins can be worn or damaged and can receive grades from 1 to 70. Prooflike (PL) is an appearance designation. Do not choose Mint State just because a coin is shiny.</p><p><strong>Details / problem coins:</strong> Cleaning, polishing, scratches, corrosion, holes, mount damage and rim damage can affect value substantially even when relief is sharp. Disclose these honestly and seek a professional opinion. Never clean a coin to improve its grade.</p><h3>What to inspect on South African designs</h3><p>Kruger: eyebrow, beard and hair above the ear. George V: ear, eyebrow and hair. Elizabeth II: ear, hair and wreath. Van Riebeeck: eye and eyebrow. Inspect the reverse motif and rim too. Strike softness and lighting can resemble wear.</p><h3>Real coin photographs and grading standards</h3><ul>'+GRADE_REFS.map(([name,url])=>'<li><a href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+'</a></li>').join("")+'</ul><p class="small muted">Photograde examples are mainly United States coins; compare a professionally graded example of your exact South African type when possible. These guides explain grading, not local sale prices.</p></div>'+(selectable?'<button class="secondary" data-use-grade="unknown">Not sure / leave ungraded</button>':'');
}
// An original teaching diagram, not a photographed coin or derived image.
// Same stylised mountain-and-sun relief throughout; progressive detail loss at high
// points is differentiated from contact marks on unworn Mint State examples.
function drawGradeDiagram(canvas,g){
 if(!g||!canvas.getContext)return;
 const x=canvas.getContext("2d"),s=canvas.width/256;x.save();x.scale(s,s);x.clearRect(0,0,256,256);
 const metal=x.createRadialGradient(97,62,8,128,128,131);metal.addColorStop(0,"#e9ecea");metal.addColorStop(.65,"#b9c3be");metal.addColorStop(1,"#89938f");
 x.fillStyle=metal;x.beginPath();x.arc(128,128,119,0,Math.PI*2);x.fill();x.strokeStyle="#7c8882";x.lineWidth=1.5;x.stroke();
 x.save();x.beginPath();x.arc(128,128,109,0,Math.PI*2);x.clip();
 x.strokeStyle="rgba(56,71,65,"+(g.rim*.7)+")";x.lineWidth=2.9;
 // Worn rims disappear in sectors, rather than simply shrinking.
 for(let i=0;i<12;i++){if(i/12>g.rim)continue;x.beginPath();x.arc(128,128,103,i*Math.PI/6+.012,(i+1)*Math.PI/6-.012);x.stroke()}
 const path=(points,alpha,width=2)=>{x.beginPath();x.strokeStyle="rgba(59,74,66,"+alpha+")";x.lineWidth=width;x.lineJoin="round";x.lineCap="round";points.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
 const main=[[39,159],[82,100],[110,132],[153,71],[216,159]];
 path(main,g.relief*.86,5.5);
 path([[39,161],[216,161]],g.relief*.64,3);
 x.strokeStyle="rgba(59,74,66,"+(g.relief*.64)+")";x.lineWidth=3;x.beginPath();x.arc(187,83,17,0,Math.PI*2);x.stroke();
 const features=[[[82,100],[94,135],[112,150]],[[153,71],[141,126],[167,158]],[[153,71],[173,119],[194,142]],[[43,169],[211,169]],[[49,179],[200,179]],[[59,188],[191,188]],[[70,197],[178,197]],[[101,148],[89,142],[75,151]],[[122,132],[132,116],[142,138]],[[156,109],[170,131]],[[80,152],[86,149]],[[167,145],[184,151]],[[47,150],[61,137]],[[201,148],[205,153]],[[187,55],[187,50]],[[213,82],[219,82]]];
 for(let i=0;i<g.lines;i++)path(features[i],g.relief*(i>9?.62:.78),i>7?1.8:3);
 // Contact marks are separate from the preserved main design.
 for(let i=0;i<g.marks;i++){
  const a=i*2.399963,r=32+(i*31)%61,px=128+Math.cos(a)*r,py=128+Math.sin(a)*r;
  path([[px-3,py+3],[px+5,py-2]],.53,1.8);
 }
 x.restore();x.restore();
}
function drawGradeGuide(container){container.querySelectorAll("canvas[data-grade]").forEach(c=>drawGradeDiagram(c,gradeById(c.dataset.grade)))}
if(typeof module!=="undefined")module.exports={GRADES,GRADE_REFS,gradeLabel,gradeById,chosenGrade,gradeOptions,guideMarkup};
