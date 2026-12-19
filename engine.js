const norm=s=>String(s||"").toLowerCase().normalize("NFKD").replace(/[^a-z0-9./½¼ ]+/g," ").replace(/\s+/g," ").trim();
function extractYear(s){const m=String(s).match(/\b(1[6789]\d\d|20[012]\d)\b/g)||[];const y=[...new Set(m.map(Number).filter(v=>v<=2026))];return y.length===1?y[0]:null}
function matches(c,year,era,query){return (!year||(year>=c.from&&year<=c.to))&&(!era||c.era===era)&&(!query||norm([c.denom,c.aliases,c.design,c.metal,c.id].join(" ")).includes(norm(query)))}
function rankCoins(rows,raw,year,era,denom){
 const txt=norm(raw); const tokens=txt.split(" ").filter(t=>t.length>1&&!/^\d{4}$/.test(t)&&!["south","africa","suid","afrika"].includes(t));
 return rows.filter(c=>matches(c,year,era,"")).map(c=>{
 const words=norm(c.denom+" "+c.aliases+" "+c.design+" "+c.metal);let score=0; const reasons=[];
 if(year){score+=4;reasons.push("Year fits series window")}
 const exact=denom&&norm(c.denom).includes(norm(denom));if(denom&&!exact)return null;if(exact){score+=6;reasons.push("Denomination matches")}
 const hit=[...new Set(tokens.filter(t=>words.split(" ").includes(t)))];if(hit.length){score+=Math.min(hit.length,6);reasons.push("Text: "+hit.join(", "))}
 if(era){score+=2;reasons.push("Selected era")}
 return {coin:c,score,reasons};
 }).filter(x=>x&&x.score>0).sort((a,b)=>b.score-a.score||a.coin.from-b.coin.from)
}
function quotedPrice(id,year,quotes){return year?quotes.find(q=>q[0]===id&&year>=q[1]&&year<=q[2]):null}
function metalValue(c,spotPerOunce){return c.weight&&c.fineness&&spotPerOunce>0?c.weight*c.fineness/31.1034768*spotPerOunce:null}
if(typeof module!=="undefined")module.exports={norm,extractYear,matches,rankCoins,quotedPrice,metalValue};
