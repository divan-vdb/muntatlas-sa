"use strict";
// Independently structured issue-level records. Each count refers to the stated finish/scope,
// never the number surviving or currently circulating. No interpolation for missing years.
const MINTAGE_SOURCES={
 zarPenny:["Numista · ZAR penny","https://en.numista.com/18643"],
 zarSilver:["Rare Coin Investments · ZAR non-gold coinage","https://rarecoins.co.za/table-of-non-gold-zar-coins/"],
 zarGold:["Rare Coin Investments · ZAR gold coinage","https://rarecoins.co.za/the-table-for-gold-zar/"],
 zarHistory:["WC Numismatic Society · ZAR coinage research","https://www.wcnumsoc.com/the-zar-coinage-of-1892-part-1"],
 veld:["PCGS · Veldpond auction reference","https://www.pcgs.com/auctionprices/item/1902-pond-veldt/560745/-8371348051922776100"],
 crown52:["Numista · 1952 Cape crown","https://en.numista.com/12759"],
 crown59:["CoinVarieties · 1959 crown","https://coinvarieties.com/index.php/South_Africa_1959_5_shillings"],
 union31:["CoinVarieties · 1931 florin","https://coinvarieties.com/index.php/South_Africa_1931_2_shillings"],
 union6d:["Numista · 1931 sixpence","https://en.numista.com/catalogue/entry.php?id=44805"],
 first1:["uCoin · First decimal cent","https://en.ucoin.net/coin/south_africa-1-cent-1961-1964/?tid=17499"],
 mint65:["WC Numismatic Society · 1965–1966 mint report","https://www.wcnumsoc.com/_files/ugd/3e597b_c9873fa9bbc54cb08b245c10b6b27676.pdf?index=true#page=9"],
 third2:["Numista · 1989 R2","https://en.numista.com/catalogue/entry.php?id=4124"],
 mandela:["SARB · Commemorative publication, p. 160","https://www.resbank.co.za/content/dam/sarb/publications/other-publications/other-publications/2012/4987/SARB-Commemorative-publication.pdf#page=160"],
 handbook:["Historical South African coin collectors handbook, p. 65","https://www.citycoins.com/wp-content/uploads/2024/04/THE-SOUTH-AFRICAN-COIN-COLLECTORS-HANDBOOK.pdf#page=65"],
 sovereigncount:["Chards · Pretoria sovereign production","https://www.chards.co.uk/guides/mint-and-mintmarks-pretoria-mint/76/3332"],
 kr:["South African Mint · Product mintages","https://www.samint.co.za/collectable-coins/product-mintages/"]
};
const MINTAGES={};
const zarCaveat="Historical catalogue figure; ZAR records sometimes count the year of mint production rather than the stamped date. Verify the exact variety.";
const record=(id,year,source,rows,note="")=>{MINTAGES[id+":"+year]={source,rows,note}};
const series=(id,source,years,counts,note="")=>years.forEach((y,i)=>record(id,y,source,[["Reported circulation strikes",counts[i]]],note));
series("zar-penny","zarPenny",[1892,1893,1894,1898],[27862,54781,10769,262830],zarCaveat);
const zarYears=[1892,1893,1894,1895,1896,1897];
series("zar-3d","zarSilver",zarYears,[24300,135444,104000,112960,166480,200600],zarCaveat);
series("zar-6d","zarSilver",zarYears,[28300,95530,168000,178640,205480,220000],zarCaveat);
series("zar-2s6d","zarSilver",zarYears,[16300,134800,135012,182336,284760,149160],zarCaveat);
record("zar-5s",1892,"zarSilver",[["Single shaft · reported",14000],["Double shaft · reported",4327]],zarCaveat);
record("burgers",1874,"zarGold",[["Fine beard · reported",695],["Coarse beard · reported",142]],"Historical variety counts; authenticate before selling.");
series("zar-halfpond","zarGold",[1892,1894,1895,1896,1897],[10150,39187,134974,103600,75074],zarCaveat);
record("zar-pond",1892,"zarGold",[["Double shaft · reported",15650]],zarCaveat+" Single-shaft count not established here.");
series("zar-pond","zarGold",[1893,1894,1895,1896,1897,1900],[61926,317723,336000,235000,310980,788000],zarCaveat);
record("veldpond",1902,"veld",[["Reported production",986]],"Historical accounts differ; the number is commonly cited, not an audited surviving population.");
record("union-5s",1952,"crown52",[["Circulation strikes",1710000],["Prooflike",15500]],"Cape tercentenary commemorative crown.");
record("union-5s",1959,"crown59",[["Circulation strikes",2989],["Prooflike",2200],["Proof",950]]);
record("union-2s",1931,"union31",[["Circulation strikes",383],["Proof",62]]);
record("union-6d",1931,"union6d",[["Circulation strikes",4805],["Proof",62]]);
for(const [i,y] of [1961,1962,1963,1964].entries())record("first-1",y,"first1",[["Reported circulation strikes",[52266000,21929000,9081000,14265000][i]],["Reported proof",[7530,3844,4025,16000][i]]]);
for(const [id,a,b] of [["50",2836,16112817],["20",58420297,8097089],["10",54595315,7369535],["5",65380358,8201822],["2",59773740,18534825],["1",2180,100313852]]){
 record("second-"+id,1965,"mint65",[["Circulation strikes",a],["Proof",25073]],"Mint report figures combine both language varieties.");
 record("second-"+id,1966,"mint65",[["Circulation strikes",b],["Proof",25000]],"Mint report figures combine both language varieties.");
}
for(const [id,n] of [["50",103627],["20",115709],["10",100673],["5",9179996],["2",23723731],["1",42227064]])record("second-"+id,1967,"mint65",[["Circulation strikes",n],["Proof",25000]],"Mint report figures combine both language varieties.");
record("third-r2",1989,"third2",[["Reported circulation strikes",65233000]],"Catalogue figure; check the inscription variety.");
record("r5-mandela-90",2008,"mandela",[["Circulation coins issued",5000000],["Proof",5000],["Prooflike",14000]]);
// Gold Krugerrand historical totals (proofs included) and separately reported proof quantities.
// Positive bullion-only numbers are marked with B; P means the Mint reports proof-only production.
// Omitted cells are not documented here, and are never interpreted as zero.
const krHistorical=[
[1967,50000,10000],[1968,30000,10000],[1969,30000,10000],[1970,221018,10000],[1971,556200,6000],[1972,550325,6625],[1973,869300,10000],[1974,3209352,6352],[1975,4809525,5600],[1976,3011545,6600],[1977,3339844,8500],[1978,6022293,10000],[1979,4952555,11800],
[1980,3061396,12000,374373,60000,533878,60000,856975,60000],
[1981,3198727,12900,178014,9000,726428,7500,1321022,7500],
[1982,2685466,16960,429390,13000,1269168,11270,1064809,11270],
[1983,3368161,19100,60405,13600,63687,12075,507510,12075],
[1984,2069689,14000,186660,9900,502971,13020,898270,13020],
[1985,874995,10224,103634,5945,593893,6700,282248,6700],
[1986,21040,21040,"P",8613,"P",8613,95612,8612],
[1987,111150,11352,"P",5389,"P",6050,59465,6065],
[1988,619747,5074,8542,3088,8808,2862,90295,2862],
[1989,199389,5070,8707,3727,9259,3316,13139,3316],
[1990,394425,3032,"P",2850,"P",2750,98466,3459],
[1991,285365,2181,"P",3459,"P",1626,85797,3524],
[1992,3870,2067,"P",1501,"P",1629,"P",1789],
[1993,166303,3963,13239,2439,"P",3061,57346,3811],
[1994,131291,1761,18056,2146,40621,1874,87968,2215],
[1995,60308,1678,11429,1012,13980,1095,26400,1612],
[1996,12022,2188,5099,1788,"P",1853,11836,2891],
[1997,"P",1765,12628,2030,"P",1470,"21936B",2440],
[1998,8276,1179,"P",1303,5638,1701,17251,1799],
[1999,19838,2787,25885,1924,36834,1990,31415,2782],
[2000,"37993B",3143,"27304B",3453,"33882B",3600,"30950B",4603],
[2001,"11452B",5563,"9945B",3696,"14448B",3841,"21994B",4058],
[2002,"20000B",3531,null,2295,"13000B",2442,"15000B",3110],
[2003,"49925B",2136,"12873B",1285,"13918B",2450,"17786B",1893],
[2004,"75261B",null,"P",3288,"P",4570,"P",3811],
[2005,"20184B",2770,"3106B",null,"1756B",null,"20876B",null],
[2006,"54578B",1969,"11594B",null,"9296B",null,"15711B",null],
[2007,"315603B",null,"13475B",2148,"7551B",3333,"14126B",3740],
[2008,"241545B",null,"11353B",null,"13816B",null,"14998B",null],
[2009,"748098B",null,"42631B",null,"39716B",null,"80317B",null]
];
for(const [y,...cells] of krHistorical)for(const [i,id] of ["1oz","half","quarter","tenth"].entries()){
 const t=cells[i*2],p=cells[i*2+1];const rows=[];
 if(typeof t==="number")rows.push(["Total reported (includes proof)",t]);
 else if(typeof t==="string"&&t.endsWith("B"))rows.push(["Bullion production",parseInt(t,10)]);
 if(p)rows.push(["Proof"+(typeof t==="number"?" (included in total)":""),p]);
 if(rows.length)record("kr-"+id,y,"kr",rows,"Historical Mint production data; not a measure of active circulation."+(y<2000?" The Mint notes that pre-2000 production-year totals may not equal the stamped-year mintage.":"")+(t==="P"?" Proof-only production reported.":"")+(typeof t==="number"?" Do not add the proof number to the total.":""));
}
MINTAGES["kr-1oz:2004"].rows.push(["Proof · standard",3492],["Proof · mint mark",500]);
MINTAGES["kr-1oz:2007"].rows.push(["Proof · standard",2321],["Proof · mint mark",395]);
for(const [y,n] of [[1924,2660],[1925,6086624],[1926,11107611],[1927,16379704],[1928,18235057],[1929,12024107],[1930,10027756],[1931,8511792],[1932,1066680]])record("union-sovereign",y,"sovereigncount",[["Reported production",n]],"Pretoria sovereign production; verify SA mint mark and strike type.");
for(const [id,items] of [["union-5s",[[1947,305600],[1948,781992],[1949,537821],[1950,84454],[1951,366602],[1953,263000],[1954,17040],[1955,45080],[1956,103900],[1957,157077],[1958,235952],[1960,421624]]],["first-50",[[1961,54746],[1962,24378],[1963,157717],[1964,126664]]]])for(const [y,n] of items)record(id,y,"handbook",[["Historical reported total (scope unspecified)",n]],"Older handbook aggregate. Strike/finish breakdown and modern reconciliation are unavailable.");
function mintageFor(id,year){return Number.isInteger(year)?MINTAGES[id+":"+year]||null:null}
const SELLERS={
 bob:["Bob Shop","Online marketplace","https://www.bobshop.co.za/search/Coins","Accessible for individual coins and small collections; compare sold items, not asking prices.","https://help.bobshop.co.za/portal/en/kb/articles/bob-shop-selling-fees"],
 heritage:["Heritage Coins","Coin marketplace","https://heritagecoins.co.za/About","Specialist marketplace for collector listings and auctions; confirm current fees."],
 dealer:["Collectors Investments","Specialist dealer","https://collectorsinvestments.com/about-us/","Request a buying quote for historical coins, rarities and entire collections."],
 directory:["SAAND member directory","Find a dealer","https://www.saand.co.za/members/","Find a numismatic dealer and compare written offers; this directory does not buy coins."],
 stephan:["Stephan Welz & Co","Specialist auction","https://www.swelco.co.za/coins--currency---militaria/","Enquire about suitable high-value coins and collections; confirm commission and reserve."],
 ewaan:["EWAAN","Certified-coin auction","https://ewaan.co.za/selling/","For eligible NGC/PCGS-certified coins only; confirm acceptance and fees. Not for Mandela R5 coins.","https://ewaan.co.za/terms/"],
 bullion:["SA Bullion","Precious-metal buyer","https://sabullion.co.za/sell-metals","Compare a dated bullion buyback quote and any deductions."],
 royal:["Royal Gold","Gold coin dealer","https://www.royalgold.co.za/buy-sell","Ask for separate metal and collector offers for proof or rare gold coins."],
 mint:["SARB-appointed bullion service","Gold bullion","https://www.samint.co.za/we-buy-and-sell-bullion/","Eligible gold coins are assessed on gold content; no collectible premium. Check requirements first."]
};
function saleRoutes(c,quote=null){
 const kr=c.id.startsWith("kr-"),gold=/^gold$/i.test(c.metal),modern=c.category?c.category==="circulating-commemorative"||c.category==="circulation"&&["third","fourth"].includes(c.era):!kr&&(c.era==="third"||c.era==="fourth"||c.id.startsWith("r5-"));
 if(modern)return {kind:"modern",note:"Ordinary circulating coins, including commemorative R5s, normally trade at face value. A genuine rare variety or exceptional certified condition may attract a collector premium; confirm it before listing.",source:"https://www.resbank.co.za/en/home/publications/publication-detail-pages/media-releases/2013/6037",keys:["bob","heritage","directory"]};
 if(kr)return {kind:"bullion",note:"Compare net bullion buyback offers. Proof, scarce dates and special mint marks may deserve a separate specialist appraisal before selling for metal value.",keys:gold?["bullion","royal","dealer","mint","directory"]:["bullion","dealer","directory","bob"]};
 if(c.era==="zar"||c.era==="griqua"||c.era==="colonial"||gold||(quote&&quote[4]>=1000))return {kind:"specialist",note:"Start with a specialist appraisal before choosing a direct dealer sale or an auction. Rare coins can be worth substantially more than their metal content.",keys:["dealer","directory","stephan","ewaan","heritage","bob"]};
 return {kind:"collector",note:"Compare a dealer quote with completed marketplace sales. For inexpensive coins, selling as a collection may be more practical after fees and postage.",keys:["bob","heritage","dealer","directory"]};
}
if(typeof module!=="undefined")module.exports={MINTAGES,MINTAGE_SOURCES,mintageFor,SELLERS,saleRoutes};
