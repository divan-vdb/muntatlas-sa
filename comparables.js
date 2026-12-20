"use strict";
// Published individual closed-lot results, not asking prices or a live feed.
const SALES_DATA=[
 ["zar-penny",1898,"MS62 BN","NGC","Circulation strike","ZAR",505,"2026-08-05","Bob Shop","https://www.bobshop.co.za/-1898-penny-ngc-slabbed-ms-62-bn/p/689444132"],
 ["zar-penny",1898,"MS62 BN","NGC","Circulation strike","ZAR",630,"2025-10-22","Bob Shop","https://www.bobshop.co.za/-1898-penny-ngc-slabbed-ms-62-bn/p/658476077"],
 ["zar-penny",1898,"MS63 RB","NGC","Circulation strike","ZAR",1350,"2026-08-17","Bob Shop","https://www.bobshop.co.za/1898-zar-penny-ms-63-rb-ngc-graded/p/690850370"],
 ["zar-penny",1898,"MS64 RB","SANGS","Circulation strike","ZAR",1150,"2026-05-16","Bob Shop","https://www.bobshop.co.za/1898-zar-penny-sangs-ms64rb/p/678252702"],
 ["zar-penny",1898,"MS63 BN","PCGS","Circulation strike","USD",95,"2021-06","Stack’s Bowers / PCGS","https://www.pcgs.com/auctionprices/item/1898-1d-bn/560613/8975157385594462838"],
 ["zar-penny",1898,"MS63 BN","PCGS","Circulation strike","USD",132,"2021-06","Stack’s Bowers / PCGS","https://www.pcgs.com/auctionprices/item/1898-1d-bn/560613/6306314664505115758"],
 ["zar-penny",1898,"MS63 RB","PCGS","Circulation strike","USD",80,"2020-06","Stack’s Bowers / PCGS","https://www.pcgs.com/auctionprices/item/1898-1d-rb/560614/-5611561806040988178"],
 ["zar-penny",1898,"MS64 BN","NGC","Circulation strike","USD",159,"2026-06-18","Heritage","https://coins.ha.com/itm/south-africa/south-africa-republic-penny-1898-ms64-brown-ngc-/a/232625-63322.s"],
 ["union-5s",1952,"PL68","PCGS","Prooflike","USD",264,"2025-02","Stack’s Bowers / PCGS","https://www.pcgs.com/auctionprices/item/1952-5-shil-300th-ann-founding-capetown/564675/-7838257716550195153"],
 ["union-5s",1952,"PL68","PCGS","Prooflike","USD",408,"2025-02","Stack’s Bowers / PCGS","https://www.pcgs.com/auctionprices/item/south-africa-5-shillings-1952-george-vi-pcgs-prooflike-68/564675/8683307169354085834"],
 ["union-5s",1952,"PR68","PCGS","Proof","USD",780,"2025-02","Stack’s Bowers / PCGS","https://www.pcgs.com/auctionprices/item/1952-5-shil-300th-ann-founding-capetown/562408/-8724506160191308491"],
 ["union-5s",1952,"PR67","PCGS","Proof","USD",145,"2025-02","Stack’s Bowers / PCGS","https://www.pcgs.com/auctionprices/item/1952-5-shil-300th-ann-capetown-km-41-ag/562408/-1367833181513060019"],
 ["r5-mandela-90",2008,"MS67","NGC","Circulation strike","ZAR",495,"2019-04-02","Bob Shop","https://www.bobshop.co.za/2008-mandela-90th-birthday-r5-ngc-graded-ms-67/p/402745638"],
 ["r5-mandela-90",2008,"MS67","NGC","Circulation strike","ZAR",280,"2017-07-01","Bob Shop","https://www.bobshop.co.za/ms-67-2008-mandela-birthday-ngc-graded/p/288249459"],
 ["r5-mandela-90",2008,"MS66","NGC","Circulation strike","ZAR",91,"2024-10-03","Bob Shop","https://www.bobshop.co.za/2008-south-african-r5-mandela-90th-birthday-coin-ms66-grading/p/626695450"],
 ["r5-mandela-90",2008,"MS66","SANGS","Circulation strike","ZAR",195,"2026-10-09","Bob Shop","https://www.bobshop.co.za/2008-mandela-90th-birthday-r5-coin-ms-66/p/696995262"],
];
const COMPARABLE_SALES=SALES_DATA.map(([family,year,grade,grading,finish,currency,price,date,venue,url])=>({family,year,grade,grading,finish,currency,price,date,venue,url}));
function gradeBand(grade){const n=Number(String(grade).match(/\d+/)?.[0]);return n>=67?"MS67":n>=65?"MS65":n>=63?"MS63":n>=60?"MS60":n>=50?"AU":n>=40?"XF":n>=20?"VF":n>=12?"F":n>=8?"VG":n>=4?"G":n===3?"AG":n===2?"FR":n===1?"PR":null}
function comparableEvidence(family,year,band,finish,damaged,asOf=new Date()){
 const all=COMPARABLE_SALES.filter(s=>s.family===family&&s.year===year).sort((a,b)=>b.date.localeCompare(a.date));
 const matched=all.filter(s=>band!=="unknown"&&gradeBand(s.grade)===band&&s.finish===finish);
 const groups=new Map(),cutoff=new Date(asOf);cutoff.setUTCFullYear(cutoff.getUTCFullYear()-3);
 if(!damaged)for(const s of matched.filter(s=>s.currency==="ZAR"&&new Date(s.date)>=cutoff&&new Date(s.date)<=asOf)){const k=s.grade+" · "+s.grading;const g=groups.get(k)||[];g.push(s);groups.set(k,g)}
 const ranges=[...groups].filter(([,g])=>g.length>=2).map(([label,g])=>({label,low:Math.min(...g.map(s=>s.price)),high:Math.max(...g.map(s=>s.price)),count:g.length}));
 return {all,matched,ranges};
}
if(typeof module!=="undefined")module.exports={COMPARABLE_SALES,gradeBand,comparableEvidence};
