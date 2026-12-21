"use strict";
// Public factual issue and production evidence; historical figures may include proofs.
// The handbook has OCR/printing defects. Ambiguous quantities are omitted; existing records take priority.
const HISTORICAL_COUNTS=[["union-pound",63,[[1952,16508],[1959,1132],[1960,3111]]],["first-r2",63,[[1961,6946],[1962,12344],[1963,5687],[1964,7994]]],["second-r2-gold",63,[[1965,16390],[1966,21011],[1967,21169],[1968,21000],[1969,18000],[1970,10000],[1971,10000],[1972,10000],[1973,10000]]],["union-halfpound",64,[[1952,16002],[1959,1130],[1960,3002]]],["first-r1",64,[[1961,8178],[1962,6299],[1963,6531],[1964,9866]]],["second-r1-gold",64,[[1965,16056],[1966,21005],[1967,21053],[1968,21000],[1969,18000],[1970,10000],[1971,10000],[1973,10000]]],["union-5s",65,[[1947,305600],[1948,781992],[1949,537821],[1950,84454],[1951,366602],[1953,263000],[1954,17040],[1955,45080],[1956,103900],[1957,157077],[1958,235952],[1959,6139],[1960,421624]]],["first-50",65,[[1962,24378],[1963,157717],[1964,126664]]],["union-2s6d",66,[[1923,1228080],[1924,2555875],[1925,460143],[1926,204930],[1927,193653],[1928,984253],[1929,616548],[1930,323590],[1931,852],[1932,1028616],[1933,135799],[1934,415918],[1935,345099],[1936,553177],[1937,1153619],[1938,534483],[1939,132927],[1940,2976006],[1941,1987963],[1942,3179555],[1943,2097976],[1944,1360520]]],["union-2s6d",67,[[1945,183406],[1946,11388],[1947,6182],[1948,2720],[1949,2691],[1950,5576],[1951,785111],[1952,2011231],[1953,2519461],[1954,4252061],[1955,3866347],[1956,2438387],[1957,2137802],[1958,2261213],[1959,46893],[1960,15528]]],["union-2s",68,[[1923,696316],[1924,1513453],[1925,50146],[1926,323730],[1927,398541],[1928,1092111],[1929,647685],[1930,267078],[1932,1315485],[1933,890591],[1934,558947],[1935,553589],[1936,669397],[1937,1494898],[1938,214351],[1939,279277],[1940,2599740],[1941,1763800],[1944,225000]]],["union-2s",69,[[1945,473320],[1946,14480],[1947,5492],[1948,7893],[1949,203933],[1950,5445],[1951,732286],[1952,3585381],[1953,2279171],[1954,5868841],[1955,3747628],[1956,2550944],[1957,2508339],[1958,2821487],[1959,1220066],[1960,1954011]]],["first-20",69,[[1961,2961919],[1962,3571654],[1963,4384368],[1964,4350590]]],["union-1s",70,[[1923,809033],[1924,1268733],[1926,238017],[1927,488455],[1928,889270],[1929,925662],[1930,421701],[1931,6603],[1933,1463415],[1934,821019],[1935,685177],[1936,692641],[1937,1194479],[1938,1160319],[1940,1365347],[1941,1826411],[1942,3866687],[1943,4187836],[1944,48545]]],["union-1s",71,[[1945,54266],[1946,26924],[1947,9784],[1948,6094],[1950,1704156],[1951,2406957],[1952,1935066],[1953,2676979],[1954,3579439],[1955,2208985],[1956,2143360],[1957,791965],[1958,4068379],[1959,204507],[1960,2189951]]],["first-10",71,[[1961,1243710],[1962,2450690],[1963,3330661],[1964,4169403]]],["union-6d",72,[[1923,209110],[1924,325610],[1925,79231],[1926,721606],[1927,1547788],[1929,783885],[1930,448267],[1931,4805],[1932,1524910],[1933,2818595],[1934,1518864],[1935,573485],[1936,627485],[1937,1695727],[1938,1724621],[1940,1628759],[1941,2262732],[1942,4935792],[1943,3776139],[1944,228201]]],["union-6d",73,[[1945,420095],[1946,290593],[1947,578487],[1948,2267371],[1949,197088],[1950,2122187],[1951,2604192],[1952,4280749],[1953,2500514],[1954,2199547],[1955,1971887],[1956,1773701],[1957,3289500],[1958,1173701],[1959,261832],[1960,1589923]]],["first-5",73,[[1962,4191643],[1963,8057541],[1964,3583279]]],["union-3d",74,[[1923,303292],[1924,501456],[1926,1572059],[1927,2284964],[1928,919390],[1929,1947895],[1930,980718],[1931,128],[1932,2621962],[1933,5135244],[1934,2356564],[1935,1655382],[1936,1094857],[1937,3765175],[1938,2394345],[1939,3223710],[1940,4886455],[1941,8967591],[1942,8055784],[1943,14828046]]],["union-3d",75,[[1944,3331170],[1945,4044624],[1946,2218805],[1947,1130093],[1948,2270930],[1949,1904975],[1950,4096210],[1951,6325388],[1952,13072359],[1953,5487824],[1954,3901269],[1955,4722741],[1956,6190598],[1957,1893736],[1958,3227748],[1959,2553309],[1960,21364]]],["first-2.5",75,[[1961,299090],[1962,12589],[1963,37138],[1964,29594]]],["union-penny",76,[[1923,91027],[1924,134487],[1926,393095],[1927,285168],[1928,385669],[1929,1092574],[1930,754280],[1931,248430],[1933,224918],[1934,2090077],[1935,2295191],[1936,1818843],[1937,3281046],[1938,1839501],[1939,1505782],[1940,3591840],[1941,7870735],[1942,14427779],[1943,4010040],[1944,6424699]]],["union-penny",77,[[1945,4809723],[1946,2605153],[1947,135279],[1948,2398006],[1949,3633691],[1950,4890026],[1951,3786703],[1952,12673815],[1953,5490645],[1954,6664962],[1955,6507761],[1956,4389583],[1957,3972519],[1958,5311361],[1959,5065642],[1960,5106269]]],["first-1",77,[[1961,52293859],[1962,21932700],[1963,9085141],[1964,14280587]]],["union-halfpenny",78,[[1923,12080],[1924,64165],[1925,69295],[1928,104912],[1929,272095],[1930,146680],[1932,106438],[1933,63435],[1934,325830],[1935,405290],[1936,406652],[1937,638256],[1938,559688],[1939,270970],[1940,1534720],[1941,2053332],[1942,8382326],[1943,5135370]]],["union-halfpenny",79,[[1944,3920153],[1945,2356955],[1946,1021890],[1947,257903],[1948,684740],[1949,1849981],[1950,2186158],[1951,3745970],[1952,4174112],[1953,5490645],[1954,100897],[1955,3774249],[1956,1305574],[1957,2025085],[1958,2170585],[1959,2396818],[1960,2551794]]],["first-half",79,[[1961,39196298],[1962,17899076],[1963,11615276],[1964,9173905]]],["union-farthing",80,[[1923,32800],[1924,94838],[1928,64301],[1930,6560],[1932,105403],[1935,60786],[1937,38254],[1938,51296],[1939,101584],[1941,91160],[1942,3756124],[1943,9918036]]],["union-farthing",81,[[1944,4467987],[1945,5297318],[1946,4378103],[1947,3894626],[1948,2414503],[1949,3567607],[1950,8694343],[1951,3511462],[1952,5244972],[1953,7192911],[1954,6567976],[1955,11798459],[1956,1286585],[1957,3065491],[1958,5451737],[1959,1567280],[1960,1022591]]],["zar-1s",61,[[1892,129627],[1893,137472],[1894,366000],[1895,327380],[1896,436780],[1897,397300]]],["zar-2s",60,[[1892,55206],[1893,106951],[1894,173235],[1895,149610],[1896,353480],[1897,147500]]],["second-2",87,[[1970,35226913],[1971,24105086],[1972,7313608]]],["second-5",86,[[1972,3126000]]],["second-10",85,[[1972,10037729]]]];
const HB_URL="https://www.citycoins.com/wp-content/uploads/2024/04/THE-SOUTH-AFRICAN-COIN-COLLECTORS-HANDBOOK.pdf#page=";
const UC_URL="https://en.ucoin.net/catalog/?country=south_africa&value=";
const DATED_EVIDENCE=[
 ["zar-halfpond",[1893],"https://zarcoins.co.za/?page_id=270","Stamped 1893 issue; production accounting is combined with 1894 in historical sources."],
 ["zar-pond",[1898],"https://zarcoins.co.za/?page_id=270","Stamped 1898 date; some production occurred in 1899 and 1900. The 1899 counterstamps are distinct varieties."],
 ["union-farthing",[1931],HB_URL+80,"Both ZUID and SUID inscription types recorded; the scope of the printed number is unclear."],
 ["third-1",[1994,1999],"https://en.numista.com/835","Dated specimens in catalogue."],
 ["third-1",[1996],UC_URL+"1-cent","Dated catalogue type."],
 ["third-1",[2001],"https://en.numista.com/2881","Dated catalogue specimen."],
 ["third-2",[1990,1991,1992,1993,1994,1995],"https://en.ucoin.net/coin/south_africa-2-cents-1990-1995/?tid=17608","Explicit annual catalogue records."],
 ["third-2",[2001],"https://en.numista.com/7892","Dated coin catalogue record."],
 ["third-5",[1994,1996,1998,1999,2001,2003,2004,2005,2006,2007,2008,2009,2010,2011],"https://muntstuk.com/third-decimal1989-to-2022/1026-five-cent-south-africa-2000","Explicit annual catalogue table; where production is unknown no quantity is inferred."],
 ["third-10",[1995,1996,1998,1999,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011],"https://muntstuk.com/third-decimal1989-to-2022/883-ten-cent-south-africa-1999-bronze-plated-steel","Explicit annual catalogue table."],
 ["third-10",[2013,2014,2015,2016,2017,2018,2019,2020,2021],UC_URL+"10-cents","Dated individual catalogue types."],
 ["third-20",[2002,2005,2007,2015,2018,2020],UC_URL+"20-cents","Dated individual catalogue types."],
 ["third-50",[2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2013,2014,2015,2016,2017,2018,2019,2020,2021],UC_URL+"50-cents","Dated individual catalogue types."],
 ["third-r1",[1994],"https://en.cnumis.com/catalog/face/1-rand/1420/vintages","Dated coin catalogue record."],
 ["third-r1",[2000,2001],"https://en.numista.com/9969","Dated catalogue record."],
 ["third-r1",[2010,2012,2022],"https://en.numista.com/21983","Dated catalogue record."],
 ["third-r2",[2000,2001],"https://en.numista.com/2912","Dated catalogue record."],
 ["third-r2",[2016],"https://en.numista.com/2914","Dated catalogue record."],
 ["third-r2",[2007,2019],"https://en.numista.com/2916","Dated catalogue record."],
 ["third-r5-old",[1994,1995],"https://en.numista.com/2234","Dated catalogue record."],
 ["third-r5",[2004],"https://www.gov.za/sites/default/files/gcis_document/201409/26588b0.pdf#page=1","Official bimetallic R5 introduction."],
 ["third-r5",[2010],"https://en.ucoin.net/catalog/?country=south_africa&year=2010","Dated catalogue record."],
 ...[["second-2",913,[1970,1971,1972,1975]],["second-5",1791,[1972]],["second-10",833,[1972,1977,1978,1988]],["second-50",1786,[1977,1978,1988]]].map(([id,n,years])=>[id,years,"https://en.numista.com/"+n,"Dated catalogue specimens. Check exact strike and variety."]),
 ...["kr-1oz","kr-half","kr-quarter","kr-tenth"].flatMap(id=>[[id,[2010],"https://coins.ha.com/itm/south-africa/south-africa-republic-first-strike-gold-proof-krugerrand-set-2010-pr70-ultra-cameo-ngc-total-4-coins-/a/231633-63400.s","Documented proof set."],[id,[2011],"https://www.apmex.com/product/154750/2011-south-africa-4-coin-gold-krugerrand-proof-set-pf-69-ngc-fs","Documented proof set."],[id,[2013],"https://www.apmex.com/product/89320/2013-south-africa-4-coin-gold-krugerrand-proof-set-pf-70-ngc-fs","Documented proof set."]]),
 ...["kr-half","kr-quarter","kr-tenth"].map(id=>[id,[2014],"https://www.randcoin.co.za/en/item/11470-2014-krugerrand-fractional-proof-3-coin-set-1-2oz-1-4oz-1-10oz","Documented proof set."]),
];
const officialProducts="https://www.samint.co.za/collectable-coins/product-mintages/";
const archiveProducts="https://www.samint.co.za/collectable-coins/product-archives/";
for(const [id,years,url] of [
 ["third-2",[1996,1997,1998,1999,2000],"https://en.ucoin.net/coin/south_africa-2-cents-1996-2000/?tid=17617"],
 ["third-20",[1994,1995,1996,1998,1999,2000,2001,2003,2004,2006,2008,2009,2010],"https://muntstuk.com/third-decimal1989-to-2022/917-twenty-cent-south-africa-2010-bronze-plated-steel"],
 ["third-50",[1994,1996,1999,2001],"https://muntstuk.com/third-decimal1989-to-2022/925-fifty-cent-south-africa-1995-bronze-plated-steel"],
 ["third-r1",[2003,2015],"https://en.ucoin.net/coin/south_africa-1-rand-2003-2015/?tid=17964"],
 ["third-r1",[2004,2016],"https://en.ucoin.net/coin/south_africa-1-rand-2004-2016/?tid=17965"],
 ["third-r5",[2004,2016],"https://en.ucoin.net/coin/south_africa-5-rand-2004-2016/?tid=18010"],
 ["third-r5",[2005],"https://en.numista.com/2483"],
 ["third-r2",[1996,1997,1998,1999,2000],"https://en.ucoin.net/coin/south_africa-2-rand-1996-2000/?tid=17981"],
 ["third-r5-old",[1996,1997,1998,1999,2000,2001,2002],"https://en.cnumis.com/catalog/face/rand-of-south-africa-5-rand/1422"],
])DATED_EVIDENCE.push([id,years,url,"Catalogue entries for dated issues; verify exact inscription and finish."]);
for(const id of ["kr-1oz","kr-half","kr-quarter","kr-tenth"]){
 for(const [y,ref] of [[2012,"https://www.chards.co.uk/2012-prestige-gold-proof-krugerrand-4-coin-set/12886"],[2015,"https://www.apmex.com/product/161673/2015-south-africa-4-coin-gold-krugerrand-proof-set-pf-70-ngc-fs"],[2016,"https://www.samint.co.za/wp-content/uploads/2016%20Numismatics%20Product%20Brochure.pdf#page=6"]])DATED_EVIDENCE.push([id,[y],ref,"Documented dated proof set."]);
}
for(const id of ["kr-1oz","kr-half","kr-quarter","kr-tenth","kr-twentieth","kr-fiftieth","kr-silver"]){
 DATED_EVIDENCE.push([id,[2018,2019,2020],officialProducts,"Official declared products sold, not total annual production."]);
 DATED_EVIDENCE.push([id,[2021],archiveProducts,"Official archived 2021 proof set or individual product."]);
 for(const y of [2022,2023,2024,2025])DATED_EVIDENCE.push([id,[y],"https://www.samint.co.za/"+y+"-range/","Official proof coin or set listing. Edition limits are not actual coin mintages."]);
}
// Year-filtered catalogue pages independently list the matching ordinary issue in that exact year.
for(const [year,ids] of [[1990,["second-2"]],[1994,["third-r2"]],[2003,["third-r2","third-r5-old"]],[2005,["third-r1","third-r2"]],[2006,["third-r1","third-r2","third-r5"]],[2007,["third-r1","third-r5"]],[2008,["third-r1","third-r2","third-r5"]],[2009,["third-r5"]],[2010,["third-r2"]],[2011,["third-r5"]],[2013,["third-20","third-r1","third-r5"]],[2014,["third-20","third-r5"]],[2016,["third-20"]],[2017,["third-20","third-r1","third-r2","third-r5"]],[2018,["third-r1","third-r2","third-r5"]],[2019,["third-20","third-r1","third-r5"]],[2020,["third-r1","third-r2","third-r5"]],[2021,["third-r1","third-r2","third-r5"]]])for(const id of ids)DATED_EVIDENCE.push([id,[year],"https://en.ucoin.net/catalog/?country=south_africa&year="+year,"Matching type in the catalogue's explicit annual listing; confirm language and strike."]);
DATED_EVIDENCE.push(["kr-1oz",[2014],"https://www.chards.co.uk/2014-1-oz-gold-proof-krugerrand/14024","Documented dated proof specimen."]);
for(const [id,years,ref] of [["second-2",[1977,1978,1988],"https://en.numista.com/913"],["second-5",[1977,1978,1988],"https://en.numista.com/1791"],["second-20",[1978],"https://en.numista.com/1787"],["third-r5",[2012],"https://en.numista.com/44727"]])DATED_EVIDENCE.push([id,years,ref,"Explicit dated specimen records."]);
const NOT_ISSUED=[
 ["zar-penny",[1895,1896,1897],"https://www.wcnumsoc.com/the-zar-coinage-of-1892-part-1","No regular penny was issued for these dates."],
 ["zar-pond",[1899],"https://zarcoins.co.za/?page_id=270","No ordinary 1899-dated pond; 1899 counterstamps belong to 1898-dated coins."],
 ["union-farthing",[1925,1927,1929,1940],HB_URL+80,"Historical handbook explicitly records no minting."],
 ["union-halfpenny",[1927],HB_URL+78,"Historical handbook explicitly records no minting."],
 ["union-1s",[1925],HB_URL+70,"Historical handbook explicitly records no minting."],
 ["union-6d",[1928],HB_URL+72,"Historical handbook explicitly records no minting."],
];
// v0.6: explicit dates and exclusions supported by issue-level tables.
for(const [id,years,ref] of [
 ["second-2",[1980,1981],"https://en.numista.com/913"],
 ["second-5",[1986,1987],"https://en.ucoin.net/coin/south_africa-5-cents-1970-1989/?tid=17639"],
 ["kr-1oz",[1967],"https://www.pcgs.com/auctionprices/item/1967-krand/564602/-7977306941222491498"],
 ["third-10",[2012],"https://en.numista.com/44775"],
 ["third-20",[2012],"https://en.numista.com/25310"],
 ["third-50",[2012],"https://en.numista.com/44891"],
 ["third-r1",[1997,1999],"https://en.numista.com/2233"],
 ["third-r2",[2012,2022],"https://en.numista.com/21984"],
 ["third-r2",[2015],"https://en.numista.com/78289"],
 ["third-r5",[2015],"https://en.numista.com/78290"],
 ["third-r5",[2022],"https://en.numista.com/44727"],
])DATED_EVIDENCE.push([id,years,ref,"Explicit dated catalogue entries. Issue, language and finish must be confirmed."]);
NOT_ISSUED.push(
 ["union-halfsovereign",[1924],"https://coinvarieties.com/index.php/South_Africa_1925-SA_1/2_sovereign","Pretoria half sovereign dates recorded as 1923, 1925 and 1926; no 1924 issue listed."],
 ["second-2",[1976,1982],"https://en.numista.com/913","Standard arms type not listed for these dates; look for the separately documented presidential portrait issues."],
 ["second-5",[1976,1979,1982],"https://en.numista.com/1791","Standard arms type not listed for these dates; presidential portrait issues documented separately."]
);
const PROOF_ONLY=[["union-farthing",1926,80,16],["union-farthing",1933,80,31],["union-farthing",1934,80,26],["union-farthing",1936,80,43],["union-1s",1939,70,30],["union-1s",1949,71,800],["union-6d",1939,72,30]];
const NEW_VARIANTS=[
 ["zar-pond",1898,"single-9","Single 9 counterstamp (1899)","https://rarecoins.co.za/product/single-9/"],
 ["zar-pond",1898,"double-99","Double 99 counterstamp (1899)","https://zarcoins.co.za/?page_id=270"],
 ["union-farthing",1931,"zuid","ZUID inscription",HB_URL+80],
 ["union-farthing",1931,"suid","SUID inscription",HB_URL+80],
 ["union-halfpenny",1931,"suid-proof","SUID proof",HB_URL+78],
 ...PROOF_ONLY.map(([id,y,p])=>[id,y,"proof","Proof-only issue",HB_URL+p])
];
function applyEvidence(rows,sources,mintages,mintageSources){
 const families=new Map(rows.map(c=>[c.id,c]));
 const record=(id,y,src,values,note)=>{const c=families.get(id);const k=id+":"+y;if(c&&y>=c.from&&y<=c.to&&!mintages[k])mintages[k]={source:src,rows:values,note}};
 for(const [id,p,counts] of HISTORICAL_COUNTS){
  const key="handbook"+p;mintageSources[key]=["Historical coin collectors handbook · scan p. "+p,HB_URL+p];
  for(const [y,n] of counts)record(id,y,key,[["Historical reported mintage (strike scope unspecified)",n]],"Archival catalogue quantity, not an audited modern total; may include proof strikes. Reconcile with issue-specific sources before use.");
 }
 for(const [id,y,p,n] of PROOF_ONLY){const key="handbook"+p;mintageSources[key]=["Historical coin collectors handbook · scan p. "+p,HB_URL+p];record(id,y,key,[["Reported proof-only mintage",n]],"The archival handbook identifies this date as proof-only, not a regular circulation issue.");}
 mintageSources.handbook78=["Historical coin collectors handbook · scan p. 78",HB_URL+78];
 record("union-halfpenny",1931,"handbook78",[["ZUID · reported quantity",145343],["SUID · reported proof-only quantity",6]],"Two inscription types; verify the lettering and strike.");
 // Individually dated presidential and sporting designs. Retain type-specific inscriptions.
 const add=(id,era,denom,y,metal,design,aliases,key,src,opts={})=>{if(families.has(id))return;const c={id,era,denom,from:y,to:y,metal,design,aliases,denomKey:key,sources:[src],category:"collectible",documented:true,...opts};rows.push(c);families.set(id,c)};
 for(const [v,label,metal,weight,diameter] of [[1,"cent","Bronze",3,19.05],[10,"cents","Nickel",4,20.7],[20,"cents","Nickel",6,24.2],[50,"cents","Nickel",9.5,27.8]]){
  const src="ucoin"+v;sources[src]={name:"uCoin · "+v+" "+label+" catalogue",url:UC_URL+v+"-"+label};
  for(const [y,slug,name] of [[1968,"swart","Charles Swart"],[1976,"fouche","Jacobus Johannes Fouché"],[1979,"diederichs","Nicolaas Johannes Diederichs"],[1982,"vorster","Balthazar Johannes Vorster"]]){
   add("pres-"+v+"-"+slug,"second",v+" Cent"+(v===1?"":"s")+" · "+name,y,metal,name+" portrait",v+"c "+name+" "+slug,v+"c",src,{weight,diameter});
  }
 }
 sources.ucoinr1={name:"uCoin · 1 rand catalogue",url:UC_URL+"1-rand"};
 for(const [y,slug,name,metal,weight,diameter] of [[1967,"verwoerd","Hendrik Verwoerd","Silver",15,32.6],[1969,"donges","Theophilus Dönges","Silver",15,32.6],[1979,"diederichs","Nicolaas Johannes Diederichs","Nickel",12,31],[1982,"vorster","Balthazar Johannes Vorster","Nickel",12,31],[1985,"viljoen","Marais Viljoen","Nickel",12,31],[1990,"botha-large","Pieter Willem Botha (large)","Nickel",12,31],[1990,"botha-small","Pieter Willem Botha (small)","Nickel-plated copper",4,20]]){
  add("pres-r1-"+slug,"second","1 Rand · "+name,y,metal,name+" portrait","1 rand r1 "+name,"1r","ucoinr1",{weight,diameter,...(metal==="Silver"?{fineness:.8}:{})});
 }
 for(const [y,slug,name] of [[2002,"bafana","Bafana Bafana"],[2002,"cricket02","Cricket World Cup"],[2003,"cricket03","Cricket World Cup"]])add("comm-50-"+slug,"third","50 Cents · "+name,y,"Bronze-plated steel",name,"50c "+name,"50c","ucoin50",{face:.5,category:"circulating-commemorative",weight:5,diameter:22});
 add("comm-r1-summit","third","1 Rand · World Summit",2002,"Nickel-plated copper","World Summit","r1 1 rand world summit","1r","ucoinr1",{face:1,category:"circulating-commemorative",weight:4,diameter:20});
 sources.kr2017={name:"SA Mint · Declared 2017 product mintages",url:"https://www.samint.co.za/kruger-rand-quantities/"};
 mintageSources.kr2017=[sources.kr2017.name,sources.kr2017.url];
 for(const [id,n] of [["kr-1oz",2000],["kr-half",800],["kr-quarter",3287],["kr-tenth",3163],["kr-twentieth",3525],["kr-fiftieth",50000]])record(id,2017,"kr2017",[["Declared individual product quantity",n]],"Official 2017 declared individual product quantity; excludes separately declared sets and is not total bullion production.");
 record("kr-silver",2017,"kr2017",[["Individual proof product",14573],["Individual premium uncirculated product",630000]],"Official declared individual product quantities; sets reported separately.");
 for(const [id,denom,key,metal,n,w] of [["kr-2017-5oz","5 oz gold Krugerrand","5oz","Gold",500,null],["kr-2017-50oz","50 oz gold Krugerrand","50oz","Gold",50,null],["kr-2017-platinum","1 oz platinum Krugerrand","1oz","Platinum",2017,31.1035]]){
  add(id,"collectible",denom,2017,metal,"Krugerrand jubilee proof",denom+" 2017 proof",key,"kr2017",{category:"bullion",weight:w});
  record(id,2017,"kr2017",[["Declared individual proof product",n]],"Declared individual product; separate sets are not included.");
 }
 // Official product sales tables: never equate units sold to circulation/minted totals.
 sources.mintSales={name:"South African Mint · declared product sales by year",url:officialProducts};
 mintageSources.mintSales=[sources.mintSales.name,sources.mintSales.url];
 const krIds=["kr-1oz","kr-half","kr-quarter","kr-tenth","kr-twentieth","kr-fiftieth","kr-silver"];
 for(const [y,counts,sets] of [[2018,[876,500,1226,1145,99,10625,13427],230],[2019,[546,465,1177,506,null,1287,17731],177],[2020,[541,500,345,351,null,601,7124],161]]){
   for(let i=0;i<krIds.length;i++){
    const values=[];if(counts[i])values.push(["Single proof product · reported sold",counts[i]]);
    if(i<6)values.push(["Prestige 6-coin sets reported sold (one matching coin per set)",sets]);
    if(values.length)record(krIds[i],y,"mintSales",values,"SA Mint reports sales of specific products. Other sets, privy marks and bullion are separate; these numbers are not total annual coin production.");
   }
 }
 for(const [y,g,silver] of [[2018,200,null],[2019,397,null],[2020,400,9315],[2021,null,null],[2022,null,null],[2023,null,null],[2024,null,null],[2025,null,null]]){
  const src=y<=2020?"mintSales":y===2021?"archive2021":"mint"+y;
  if(y===2021)sources.archive2021={name:"SA Mint · 2021 archived product range",url:archiveProducts};
  if(y!==2021){add("kr-2oz-gold-"+y,"collectible","2 oz Gold Krugerrand",y,"Gold","Springbok / Paul Kruger","2 oz krugerrand fine gold","2oz",src,{category:"bullion",weight:67.86,diameter:40,fineness:.9167});if(g)record("kr-2oz-gold-"+y,y,"mintSales",[["Single proof product · reported sold",g]],"Product sales only; not total mintage.");}
  if(y>=2020&&y!==2021){add("kr-2oz-silver-"+y,"collectible","2 oz Silver Krugerrand",y,"Silver","Springbok / Paul Kruger","2 oz krugerrand fine silver","2oz",src,{category:"bullion",diameter:50});if(silver)record("kr-2oz-silver-"+y,y,"mintSales",[["Single proof product · reported sold",silver]],"Product sales only; not total mintage.");}
 }
 for(const [id,n,values] of [["second-2",913,[[1977,45116000,19000],[1978,50527000,17000],[1988,182036000,7250]]],["second-5",1791,[[1977,51729000,19000],[1978,30050000,19000],[1988,110164000,7250]]],["second-20",1787,[[1978,10049000,19000]]]]){
 const src="decimals"+n;mintageSources[src]=["Numista · reported annual strike counts","https://en.numista.com/"+n];
 for(const [y,a,b] of values)record(id,y,src,[["Reported standard strikes",a],["Reported proof strikes",b]],"Catalogue-reported quantities; not current circulation. Exact inscription/finish may differ.");
 }
 // The small 1990 portrait rand is not the ordinary springbok type; reference source starts the latter in 1991.
 const r1=families.get("third-r1");if(r1)r1.from=1991;
 sources.wcPatterns={name:"Western Cape Numismatic Society · Victorian-era patterns",url:"https://www.wcnumsoc.com/articles-10/victorian-era-patterns-of-south-africa"};
 sources.noonansPatterns={name:"Noonans · Auction catalogue, 1874 experimental pieces",url:"https://www.noonans.co.uk/archive/past-catalogues/244/catalogue/?layout=list&offset=160"};
 for(const [id,metal] of [["zar-pattern-1d","Bronze / other metals"],["zar-pattern-2d","Bronze / other metals"],["zar-pattern-2s6d","Aluminium / other metals"],["zar-pattern-5s","Various metals"]]){
  const c=families.get(id);Object.assign(c,{metal,documented:true,sources:["wcPatterns","noonansPatterns"],note:"Documented experimental denomination, not circulation. Metal and pattern dies vary."});
 }
 // Correct ambiguous earlier “2/5 Pond” placeholder: archival research identifies two separate denominations.
 const bad=rows.findIndex(c=>c.id==="zar-pattern-2-5pond");if(bad>=0)rows.splice(bad,1);
 add("zar-pattern-2pounds","zar","2 Pounds · pattern",1874,"Various metals","Experimental ZAR pattern","2 pounds pond pattern 1874","2pound","wcPatterns",{category:"pattern"});
 add("zar-pattern-5pounds","zar","5 Pounds · pattern",1874,"Various metals","Experimental ZAR pattern","5 pounds pond pattern 1874","5pound","wcPatterns",{category:"pattern"});
 add("zar-pattern-penny1890","zar","1 Penny · pattern",1890,"Various metals","Experimental ZAR penny","1 penny pattern trial 1890","1d","wcPatterns",{category:"pattern"});
 sources.ofsPattern={name:"Noonans · Lot 596, Orange Free State pattern penny",url:"https://www.noonans.co.uk/media/auction_catalogues/Coins%201%20-%202%20Dec%202021.pdf#page=67"};
 add("ofs-pattern-penny","zar","1 Penny · Orange Free State pattern",1874,"Bronze","Tree and wreath pattern","orange free state oranje vrijstaat pattern penny","1d","ofsPattern",{category:"pattern"});
 sources.shillingPattern={name:"Heritage · 1934 copper-nickel pattern shilling",url:"https://coins.ha.com/itm/south-africa/south-africa-george-v-copper-nickel-pattern-shilling-1934-/a/3030-25082.s"};
 Object.assign(families.get("union-pattern-1s"),{metal:"Copper-nickel",documented:true,sources:["shillingPattern"],note:"Countermarked experimental shilling, not a regular silver circulation strike."});
 for(const [v,y,slug,name,n,metal,weight,diameter] of [[2,1976,"fouche","Jacobus Johannes Fouché",2882,"Bronze",4,22.45],[2,1982,"vorster","Balthazar Johannes Vorster",6646,"Bronze",4,22.45],[5,1979,"diederichs","Nicolaas Johannes Diederichs",8433,"Nickel",2.5,17.35],[.5,1979,"diederichs","Nicolaas Johannes Diederichs",25715,"Bronze",2,16.21]]){
  let key="commtype"+n;sources[key]={name:"Numista · dated presidential commemorative",url:"https://en.numista.com/"+n};
  add("pres-"+v+"-"+slug,"second",(v===.5?"½":v)+" Cent · "+name,y,metal,name+" portrait",v+" cent "+name,v===.5?"1/2c":v+"c",key,{weight,diameter});
 }
 // Gold 1898 pattern recorded by Heritage; previous entry described it as silver without supporting attribution.
 const pattern=families.get("zar-pattern-3d");if(pattern){sources.pattern98={name:"Heritage · 1898 gold pattern threepence",url:"https://coins.ha.com/itm/south-africa/south-africa-republic-gold-pattern-tickey-3-pence-1898-ms63-ngc-/a/3121-31035.s"};Object.assign(pattern,{metal:"Gold",documented:true,sources:["pattern98"],note:"Documented gold pattern; not a circulation issue. Independent authentication essential."});}
 for(const [y,slug,name,n,a,b] of [[1976,"fouche","Jacobus Johannes Fouché",2886,48972000,21000],[1982,"vorster","Balthazar Johannes Vorster",8434,47236000,12000]]){
  const src="pres5v6"+n;sources[src]={name:"Numista · dated portrait type",url:"https://en.numista.com/"+n};mintageSources[src]=[sources[src].name,sources[src].url];
  add("pres-5-"+slug,"second","5 Cents · "+name,y,"Nickel",name+" portrait","5c "+name+" "+slug,"5c",src,{weight:2.5,diameter:17.35,category:"circulating-commemorative",face:.05});
  record("pres-5-"+slug,y,src,[["Reported standard strikes",a],["Reported proof strikes",b]],"Type-specific reported counts; not surviving circulation.");
 }
 // v0.6: source-specific annual quantities; partial proof counts are never totals.
 for(const [id,n,counts] of [
 ["second-2",913,[[1980,37795000,15000],[1981,79350000,10000]]],
 ["third-r1",2233,[[1997,38876000,3596,7515],[1999,12000000,3774,5525]]],
 ["third-10",44775,[[2012,null,3000]]],
 ["third-20",25310,[[2012,null,3000]]],
 ["third-50",44891,[[2012,null,3000]]],
 ["third-r2",21984,[[2012,null,3000],[2022,null,3000]]],
 ["third-r5",44727,[[2022,null,3000]]]
 ]){
  const src="v6num"+n;mintageSources[src]=["Numista · dated strike/inscription counts","https://en.numista.com/"+n];
  for(const [y,a,b,bu] of counts)record(id,y,src,[...(a?[["Reported standard strikes for this type",a]]:[]),...(bu?[["Reported BU set strikes for this type",bu]]:[]),["Reported proof strikes for this type",b]],"Published counts for this catalogue type/inscription only; other varieties may exist. Not surviving circulation or a total where only proofs are reported.");
 }
 mintageSources.v6ucoin5=["uCoin · 1970–1989 5-cent dated catalogue","https://en.ucoin.net/coin/south_africa-5-cents-1970-1989/?tid=17639"];
 for(const [y,a,b] of [[1986,54226000,7100],[1987,42786000,5297]])record("second-5",y,"v6ucoin5",[["Reported standard strikes",a],["Reported proof strikes",b]],"Published type-specific quantities; not current circulation.");
 sources.pondPattern6={name:"Numista · 1874 bronze pound pattern",url:"https://en.numista.com/329585"};
 Object.assign(families.get("zar-pattern-pond"),{documented:true,metal:"Bronze / other pattern finishes",sources:["pondPattern6","wcPatterns"],note:"Documented experimental 1874 pound pattern; not the regular gold Burgers pond. Verify experimental metal and dies."});
 // Named individual products, not undifferentiated series windows.
 sources.archive6={name:"South African Mint · archived individual product designs",url:archiveProducts};
 const product6=(id,y,denom,key,metal,design,sold,cap,extra=[],specs={})=>{
  add(id,"collectible",denom,y,metal,design,denom+" "+design,key,"archive6",{productListing:true,...specs,note:"Official archived product. Reported individual product sales and edition limits are not total minted or surviving numbers."});
  const c=families.get(id);
  if(!c.sources.includes("mintSales"))c.sources.push("mintSales");
  record(id,y,"mintSales",[...(sold?[["Individual product units reported sold",sold]]:[]),...(cap?[["Published individual product edition limit (not total minted)",cap]]:[]),...extra],"Official SA Mint product-sales table. Specific packaging and finishes are recorded separately; no total production is inferred.");
 };
 // Natura: gold proof and fine silver individual products. Do not merge set quantities.
 for(const [y,names,counts,caps] of [
 [2018,["Coelophysis rhodesiensis","Massospondylus carinatus","Proterosuchus","Erythrosuchus africanus","Euparkeria capensis"],[12,16,23,93,49],[1000,1000,1500,1500,1500]],
 [2019,["Australopithecus africanus","Paranthropus robustus","Homo ergaster","Homo heidelbergensis","Homo sapiens"],[23,15,13,76,66],[250,250,750,750,750]]
 ])for(const [i,d] of [100,50,20,10,5].entries())product6("natura-"+y+"-r"+d,y,d+" Rand · Natura",d+"r","Gold",names[i],counts[i],caps[i],[],{weight:[31.107,15.553,7.777,3.110,1.555][i],diameter:[32.69,27,22,16.5,12][i],fineness:.9999});
 for(const [y,design,sold,cap] of [[2019,"Euparkeria capensis",11945,50000],[2020,"Coelophysis rhodesiensis",5126,15000]])product6("natura-silver-"+y,y,"25 Rand · Natura","25r","Silver",design,sold,cap,[],{weight:31.107,diameter:38.725,fineness:.999});
 for(const [y,theme,a,b,pr,unc] of [[2018,"Robben Island",24,221,446,265],[2019,"Life of a Legend · The Legacy",51,126,426,157]]){
  product6("protea-"+y+"-r25",y,"25 Rand · Protea","25r","Gold",theme,a,1000,[],{weight:31.107,diameter:32.69,fineness:.9999});
  product6("protea-"+y+"-r5",y,"5 Rand · Protea","5r","Gold",theme,b,1000,[],{weight:3.110,diameter:16.5,fineness:.9999});
  product6("protea-"+y+"-r1",y,"1 Rand · Protea","1r","Silver",theme,null,null,[["Individual proof products reported sold",pr],["Proof product edition limit",2000],["Individual uncirculated products reported sold",unc]],{weight:15,diameter:32.69,fineness:.925});
 }
 // Big Five Series I, distinct denomination/metal for each documented animal.
 for(const [y,slug,animal,pt,ptCap,g,silver,pair] of [[2019,"elephant","Elephant",495,500,498,14937,964],[2019,"lion","Lion",496,500,500,14880,973],[2020,"leopard","Leopard",500,500,500,15000,990],[2020,"rhino","Rhinoceros",336,1000,500,14998,979]]){
  const stem="big5-"+y+"-"+slug;
  product6(stem+"-pt",y,"20 Rand · Big Five","20r","Platinum","Series I · "+animal,pt,ptCap,[],{weight:31.107,diameter:32.69,fineness:.9995});
  product6(stem+"-au",y,"50 Rand · Big Five","50r","Gold","Series I · "+animal,g,500,[],{weight:31.107,diameter:32.69,fineness:.9999});
  product6(stem+"-ag",y,"5 Rand · Big Five","5r","Silver","Series I · "+animal,null,null,[["Single BU products reported sold",silver],["Single BU product edition limit",15000],["Two-coin proof sets reported sold (sets, not coins)",pair],["Two-coin proof set edition limit",1000]],{weight:31.107,diameter:38.725,fineness:.999});
 }
 for(const [y,theme,crown,tickey] of [[2018,"Computed tomography",228,284],[2019,"Polymer putty",456,393],[2020,"Retinal cryoprobe",171,200]]){
  product6("invention-"+y+"-crown",y,"2 Rand · SA Inventions","2r","Silver",theme,crown,1000);
  product6("invention-"+y+"-tickey",y,"2½ Cents · SA Inventions","2.5c","Silver",theme,tickey,1000);
 }
 for(const [y,slug,d,design,n] of [
 [2018,"heron",10,"Waterberg · White-backed night heron (Gorsachius leuconotus)",144],
 [2018,"sandgrouse",10,"Waterberg · Yellow-throated sandgrouse (Pterocles gutturalis)",158],
 [2018,"crinum",5,"Waterberg · Crinum graminicola",200],
 [2018,"tritonia",5,"Waterberg · Tritonia nelsonii",135],
 [2019,"hornbill",10,"Kruger to Canyons · Tockus leucomelas",194],
 [2019,"turaco",10,"Kruger to Canyons · Tauraco porphyreolophus",193],
 [2019,"impala-lily",5,"Kruger to Canyons · Adenium multiflorum",193],
 [2019,"flame-lily",5,"Kruger to Canyons · Gloriosa superba",192]
 ])product6("biosphere-"+y+"-"+slug,y,d+" Rand · Silver colour crown",d+"r","Silver",design,n,1000);
 for(const [slug,metal,design,n,cap] of [["black-rhino","Gold","Black rhinoceros",21,200],["therianthrope","Gold","Therianthrope",9,200],["griffon","Silver","Cape griffon",100,750],["kudu","Silver","Kudu",134,750]])product6("biosphere-2018-"+slug,2018,"2 Rand · Waterberg","2r",metal,design,n,cap);
 product6("democracy-2019-r50",2019,"50 Rand · 25 Years of Democracy","50r","Bronze alloy","25 Years of Democracy",1978,25000);
 // v0.8: documented annual collection issues. Facts are independently structured;
 // set edition limits, product sales and coin quantities remain separate.
 const source8=(key,name,url)=>{sources[key]={name,url};mintageSources[key]=[name,url]};
 source8("naturaGuide8","SARB · Natura gold coin guide","https://www.resbank.co.za/content/dam/sarb/what-we-do/financial-markets/gold-coins-purchased-from-the-public/Natura%20more%20series%20coins.pdf");
 source8("naturaYears8","Muntstuk · historical Natura series specifications","https://muntstuk.com/content/8-natura-coin-series");
 source8("naturaHistory8","RareCoin · dated Natura design history","https://rarecoin.store/en/south-africa-natura-the-fascinating-gold-coin-series-with-changing-motifs/");
 source8("natura94","APMEX · 1994 Natura lion proof set","https://www.apmex.com/product/64392/1994-south-africa-4-coin-gold-natura-lion-proof-set");
 source8("natura95","Randcoin · 1995 Natura rhino proof set","https://www.randcoin.co.za/en/natura/1995-gold-proof-4-coin-natura-rhino-set");
 source8("natura17","SA Mint · 2017 Natura Springbok","https://www.samint.co.za/2017-natura-coert-steynberg-springbok/");
 source8("natura01gaz","Government Gazette · 2001 coin specifications","https://www.gov.za/sites/default/files/gcis_document/201409/21744a0.pdf");
 const naturaThemes=["Lion","Rhinoceros","Elephant","Buffalo","Leopard","Kudu","Sable antelope","Oryx · Gemsbok","Cheetah","Lion","Caracal","Hippopotamus","Giraffe","Eland","Elephant","White rhinoceros","Black rhinoceros","Meerkat","African wild dog · Painted wolf","Zebra","Leopard","Black-backed jackal","Spotted hyena","Coert Steynberg springbok"];
 for(const [offset,theme] of naturaThemes.entries()){
  const y=1994+offset,src=y===1994?"natura94":y===1995?"natura95":y===2001?"natura01gaz":y===2017?"natura17":"naturaYears8";
  for(const [i,d] of [100,50,20,10,5].slice(0,y===2017?5:4).entries()){
   const size=["1","1/2","1/4","1/10","1/20"][i],early=y<=2001,key=early?size+"oz":d+"r",label=early?size+" oz · Natura ("+theme+")":d+" Rand · Natura ("+theme+")";
   add("natura-"+y+"-"+(early?size.replace("/","-")+"oz":"r"+d),"collectible",label,y,"Gold",theme,"natura "+theme+" "+size+" oz",key,src,{sources:[src,"naturaGuide8","naturaHistory8"],weight:[31.107,15.553,7.777,3.110,1.555][i],diameter:[32.69,27,22,16.5,12][i],fineness:.9999,productListing:y===2017,note:early?"Early Natura proof, identified by stamped gold weight rather than a rand denomination. Individual die, privy mark and quantity still require verification.":"Documented annual Natura gold issue. Compare the exact reverse and finish; no individual mintage is inferred from set limits."});
  }
 }
 source8("proteaYears8","Muntstuk · Protea historical coin tables","https://muntstuk.com/content/10-protea-coin-series");
 source8("protea92","Numista · 1992 weight-inscribed Protea","https://en.numista.com/341979");
 source8("protea86","Randcoin · 1986 gold rush proof set","https://www.randcoin.co.za/en/item/233-protea-3-coin-proof-sets-in-velvet-wood-cases/4581-gold-proof-protea-set-johannesburg-centenary-mintage-500");
 source8("protea01","Numista · 2001 silver Protea tourism","https://en.numista.com/146104");
 source8("protea04to09","Randcoin · six dated Protea proof sets, 2004–2009","https://www.randcoin.co.za/en/protea/2004-2005-2006-2007-2008-2009-fine-gold-1oz-protea-series-coins");
 source8("protea02","Government Gazette · Protea 2002 specifications","https://www.wcnumsoc.com/_files/ugd/3e597b_f4f6906c1404497f9a68840de087c91d.pdf");
 source8("protea03","Randcoin · 2003 cricket three-coin set","https://www.randcoin.co.za/en/item/5625-gold-proof-protea-set-cricket-mintage-111");
 source8("protea07silverMandela","Numista · 2007 Mandela silver Protea","https://en.numista.com/98211");
 source8("protea07silverDeKlerk","Numista · 2007 de Klerk silver Protea","https://en.numista.com/98210");
 source8("protea07gold","Numista · 2007 Mandela and de Klerk gold Protea","https://en.numista.com/96491");
 source8("protea12","Numista · 2012 Sisulu R5 Protea","https://en.numista.com/535586");
 for(const [y,slug,theme,counts] of [
 [1986,"gold-rush","Witwatersrand gold rush centenary",[6379,6462,13183]],
 [1988,"dias","Bartolomeu Dias · Cape voyage",[4376,2199,9640]],
 [1988,"huguenots","French Huguenot tricentenary",[3991,2060,9028]],
 [1991,"nursing","Nursing centenary",[3004,3950,8675]],
 [1992,"mint","Coinage centenary",[1752,2503,8094]],
 [1993,"banking","Banking bicentenary",[2532,5064,3907]],
 [1994,"conservation","Nature conservation centenary", [2267,1905,4706]],
 [1995,"railways","Railway links centenary",[904,1427,4491]],
 [1996,"constitution","New Constitution",[987,1292,2474]],
 [1997,"women","South African women",[351,792,2329]],
 [1998,"child","Year of the Child",[298,568,1999]],
 [1999,"mining","Mining industry",[451,461,2617]],
 [2000,"wine","Wine industry",[330,444,1519]],
 [2001,"tourism","Tourism industry",[1168,976,null]]
 ])for(const [i,key] of ["1oz","1/10oz","1r"].entries()){
  const silver=i===2,id="protea-"+y+"-"+slug+"-"+key.replace("/","-"),src=y===1986?"protea86":y===1992&&i===0?"protea92":y===2001&&silver?"protea01":"proteaYears8";
  add(id,"collectible",(silver?"1 Rand":i===0?"1 oz":"1/10 oz")+" · Protea ("+theme+")",y,silver?"Silver":"Gold",theme,"protea "+theme+" "+key,key,src,{sources:[...new Set([src,"proteaYears8"])],...(y===2001&&silver?{weight:15,diameter:32.7,fineness:.925}:{}),note:"Documented historical Protea coin. Weight-marked gold issues and silver rand are separate; verify alloy and exact strike before estimating metal content."});
  if(counts[i])record(id,y,"proteaYears8",[["Historical catalogue-reported quantity (scope unverified)",counts[i]]],"Published specialist catalogue quantities; proof/set inclusion and surviving supply are not independently established.");
 }
 for(const [y,theme,src] of [
 [2002,"Bafana Bafana soccer","protea02"],[2003,"Cricket World Cup","protea03"],[2004,"Ten years of democracy","protea04to09"],[2005,"Albert Luthuli","protea04to09"],[2006,"Desmond Tutu","protea04to09"],[2008,"Mahatma Gandhi","protea04to09"],[2009,"National anthem · Sontonga and Langenhoven","protea04to09"],[2010,"Nadine Gordimer","proteaYears8"],
 [2013,"Nelson Mandela · Childhood","archive6"],[2014,"Nelson Mandela · Education","archive6"],[2015,"Nelson Mandela · Johannesburg","archive6"],[2016,"Nelson Mandela · Justice","archive6"],[2017,"Nelson Mandela · Freedom struggle","natura17"]
 ])for(const [i,d] of [25,5,1].entries()){
  const label=d+" Rand · Protea ("+theme+")";
  add("protea-"+y+"-r"+d,"collectible",label,y,i===2?"Silver":"Gold",theme,"protea "+theme,d+"r",src,{sources:[...new Set([src,"proteaYears8"])],...(y>=2009?{weight:[31.107,3.110,15][i],diameter:[32.69,16.5,32.69][i],fineness:i===2?.925:.9999}:{}),note:"Dated Protea design. Finish, mint-marked launches and set quantities remain distinct."});
 }
 for(const [i,d] of [25,5,1,5,1].entries()){
  const who=i===0?"Nelson Mandela and FW de Klerk":i<3?"Nelson Mandela":"FW de Klerk",src=i===0?"protea07gold":i===2?"protea07silverMandela":i===4?"protea07silverDeKlerk":"protea04to09";
  add("protea-2007-r"+d+(i===0?"":i<3?"-mandela":"-deklerk"),"collectible",d+" Rand · Protea ("+who+")",2007,d===1?"Silver":"Gold",who+" · Nobel laureate","protea "+who+" nobel",d+"r",src,{sources:[src,"protea04to09"],note:"2007 five-coin series: the two gold R5 and two silver R1 designs must not be merged."});
 }
 source8("protea11set","Randcoin · 2011 Coetzee three-coin proof set","https://www.randcoin.co.za/en/item/233-protea-3-coin-proof-sets-in-velvet-wood-cases/7004-2011-gold-proof-protea-prestige-set-jm-coetzee-mintage-100");
 source8("protea12set","Randcoin · 2012 Sisulu three-coin launch set","https://www.randcoin.co.za/en/protea/2012_gold_protea_launch_3_coin_set_walter_and_albertina_sisulu");
 for(const [y,name,src] of [[2011,"JM Coetzee","protea11set"],[2012,"Walter and Albertina Sisulu","protea12set"]])
  for(const [i,d] of [25,5,1].entries())add("protea-"+y+"-r"+d,"collectible",d+" Rand · Protea ("+name+")",y,i===2?"Silver":"Gold",name,"protea "+name,d+"r",src,{note:"Dated proof coin documented in a three-coin set; set edition is not total coin mintage."});
 source8("protea86disabled","Numista · 1986 Year of Disabled People silver rand","https://en.numista.com/35628");
 source8("protea88trek","Numista · 1988 Great Trek silver rand","https://en.numista.com/35632");
 for(const [y,id,theme,src] of [[1986,"disabled","Year of Disabled People","protea86disabled"],[1988,"great-trek","Great Trek 150th anniversary","protea88trek"]])
  add("protea-"+y+"-"+id+"-r1","collectible","1 Rand · Protea ("+theme+")",y,"Silver",theme,"protea "+theme,"1r",src,{weight:15,fineness:.8,note:"Individually documented silver Protea rand."});
 record("protea-1986-disabled-r1",1986,"proteaYears8",[["Historical catalogue-reported quantity (scope unverified)",5150]],"Published catalogue quantity; strike and set scope unverified.");
 // Official product ranges — face value, composition, and size can disambiguate a design.
 source8("buffalo21","SA Mint · 2021 Big Five I Buffalo","https://www.samint.co.za/african-buffalo-makes-a-mark-on-south-african-mints-big-five-range/");
 source8("elephant21","SA Mint · 2021 Big Five II Elephant","https://www.samint.co.za/south-african-mint-launches-big-five-series-ii/");
 source8("lion22","SA Mint · 2022 Big Five II Lion","https://www.samint.co.za/south-african-mint-launches-the-lion-in-the-big-5-series-ii-coin-range/");
 source8("rhino22","SA Mint · 2022 Big Five II Rhino","https://www.samint.co.za/south-african-mint-launches-the-unique-rhino-coin-in-big-five-series-ii/");
 source8("elephant24","SA Mint · 2024 Big Five III Elephant","https://www.samint.co.za/big-5-series-iii-elephant/");
 for(const [y,animal,series,src] of [[2021,"Buffalo","I","buffalo21"],[2021,"Elephant","II","elephant21"],[2022,"Lion","II","lion22"],[2022,"Rhino","II","rhino22"],[2023,"Leopard","II","mint2023"],[2023,"Buffalo","II","mint2023"],[2024,"Elephant","III","elephant24"],[2025,"Lion","III","mint2025"],[2025,"Rhino","III","mint2025"]]){
  const stem="big5-"+y+"-"+animal.toLowerCase()+"-"+series.toLowerCase(),theme="Big Five Series "+series+" · "+animal;
  for(const [suffix,d,metal,oz,w,mm,fin] of [["ag",5,"Silver","1",31.107,38.725,.999],["au",50,"Gold","1",31.107,32.69,.9999],["pt",20,"Platinum","1",31.107,32.69,.9995],...(series==="I"?[]:[["quarter-au",50,"Gold","1/4",7.777,22,.9999]])]){
   const label=d+" Rand · "+oz+" oz "+metal+" "+animal;
   add(stem+"-"+suffix,"collectible",label,y,metal,theme,"big five big 5 "+animal+" "+metal+" "+oz+" oz",d+"r",src,{productListing:true,weight:w,diameter:mm,fineness:fin,inscribedWeight:oz+"oz",note:"Official product format. Confirm size, metal and finish; proof singles and combination sets are not one total mintage."});
  }
 }
 // Restore the 2021 2 oz entries from the official product archive.
 for(const [metal,w,mm,fin,cap] of [["Gold",67.86,40,.9167,400],["Silver",62.238,50,.999,10000]]){
  const id="kr-2oz-"+metal.toLowerCase()+"-2021";
  add(id,"collectible","2 oz "+metal+" Krugerrand",2021,metal,"Paul Kruger / springbok","2 oz krugerrand fine "+metal,"2oz","archive2021",{category:"bullion",weight:w,diameter:mm,fineness:fin,editionLimit:cap,productListing:true,note:"Official 2021 product specification and edition ceiling; not total minted."});
 }
 for(const [y,theme] of [[2016,"Dolos coastal protection"],[2017,"First heart transplant · Christiaan Barnard"]]){
  for(const [suffix,d,key] of [["crown","2 Rand","2r"],["tickey","2½ Cents","2.5c"]])
   add("invention-"+y+"-"+suffix,"collectible",d+" · SA Inventions",y,"Silver",theme,"south african inventions "+theme,key,"archive6",{productListing:true});
 }
 for(const [d,size,w,metal] of [[200,"1",31.107,"Gold"],[100,"1/2",15.553,"Gold"],[50,"1/4",7.777,"Gold"],[20,"1/10",3.110,"Gold"],[2,"1",null,"Silver"]])
  add("bigcats-2016-cheetah-r"+d,"collectible",d+" Rand · Big Cats Cheetah",2016,metal,"Big Cats Initiative · Cheetah","big cats cheetah acinonyx jubatus "+size+" oz",d+"r","archive6",{productListing:true,weight:w,...(metal==="Gold"?{fineness:.9999}:{fineness:.925})});
 for(const [y,theme] of [[2015,"Nile crocodile"],[2016,"Cape dwarf chameleon"],[2017,"Puff adder"],[2018,"Parrot-beaked padloper"]])
  add("reptile-"+y+"-r1","collectible","1 Rand · Reptiles ("+theme+")",y,"Gold",theme,"south african reptiles "+theme,"1r","archive6",{productListing:true,weight:3.110,fineness:.9999});
 // Explicit remaining research tasks, rather than claiming series completeness.
 for(const id of ["natura-r10","natura-r20","natura-r50","natura-r100","protea-r5","protea-r25"]){
  const c=families.get(id);if(c){c.design="Remaining die, privy-mark and product varieties";c.note="Standard dated series coverage expanded; this research target covers unverified special strikes, varieties, missing formats and issue-specific quantities, not evidence of an extra coin or annual release."}
 }

}
if(typeof module!=="undefined")module.exports={applyEvidence,DATED_EVIDENCE,NOT_ISSUED,NEW_VARIANTS,PROOF_ONLY};else applyEvidence(coins,SOURCES,MINTAGES,MINTAGE_SOURCES);
