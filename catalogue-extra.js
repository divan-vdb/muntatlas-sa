/* Supplementary type families. Date windows are not annual issue claims. */
function extendCatalogue(rows,eras,sources){
 Object.assign(sources,{
  history:{name:"Ditsong Museums · Timeline of South African money",url:"https://ditsong.org.za/en/the-timeline-of-money-design-changes-in-south-africa-between-1652-and-2023/"},
  gazette:{name:"Government Gazette 48490 · Coin specifications (2023)",url:"https://www.gov.za/sites/default/files/gcis_document/202305/48490gon3357.pdf"},
  sarbcoins:{name:"SARB · Coins and commemorative issues",url:"https://www.resbank.co.za/en/home/what-we-do/banknotes-and-coin/Coins"},
  constitution:{name:"SARB · 2026 Constitution commemorative launch",url:"https://www.resbank.co.za/en/home/publications/publication-detail-pages/media-releases/2026/constitution-coin-launch"},
  constitution2:{name:"SARB · 2026 commemorative coins",url:"https://www.resbank.co.za/en/home/publications/publication-detail-pages/other-publications/2026/commemorative-coins"},
  gazette26:{name:"Government Gazette 54835 · 2026 specifications",url:"https://www.gov.za/sites/default/files/gcis_document/202606/54835gon3976.pdf"},
  handbook:{name:"South African Coin Collectors Handbook · City Coins archival scan",url:"https://www.citycoins.com/wp-content/uploads/2024/04/THE-SOUTH-AFRICAN-COIN-COLLECTORS-HANDBOOK.pdf"},
  sovereign:{name:"Royal Mint · The Pretoria sovereign mint",url:"https://lifestyle.royalmint.com/stories/collect/the-end-of-a-golden-era/"},
  sovereigncount:{name:"Chards · Pretoria sovereign mintages",url:"https://www.chards.co.uk/guides/mint-and-mintmarks-pretoria-mint/76/3332"},
  mint24:{name:"South African Mint · 2024 RSA circulation sets",url:"https://www.samint.co.za/2024-rsa-circulation-sets/"},
  orders:{name:"South African Mint · Order form and official sets",url:"https://www.samint.co.za/order-form/"}
 });
 for(let y=2020;y<=2026;y++)sources["mint"+y]={name:"South African Mint · "+y+" collectible range",url:"https://www.samint.co.za/"+y+"-range/"};
 const add=(id,era,denom,from,to,metal,design,aliases,src,opts={})=>rows.push({id,era,denom,from,to,metal,design,aliases,sources:src,...opts});
 const change=(id,props)=>Object.assign(rows.find(c=>c.id===id),props);
 for(const c of rows){
  c.category=c.era==="colonial"?"foreign":c.era==="griqua"?"token":c.id.startsWith("kr-")?"bullion":c.id.startsWith("r5-")?"circulating-commemorative":"circulation";
  if(["second","third","fourth"].includes(c.era))c.sources=[...new Set([...c.sources,"gazette"])];
 }
 change("griqua-quarter",{to:1816});change("griqua-half",{to:1816});change("griqua-five",{to:1816});change("griqua-ten",{to:1816});
 eras.find(e=>e[0]==="griqua")[3]=1816;
 for(const [id,denom,from,to,metal,alias,key] of [
 ["guilder","Dutch guilder",1652,1806,"Silver","gulden guilder holland","guilder"],
 ["rixdollar","Rixdollar / rijksdaalder",1652,1825,"Silver","rixdollar rijksdaalder","rixdollar"],
 ["ducat","Dutch ducat",1652,1806,"Gold","ducat dukaat","ducat"],
 ["spanish-dollar","Spanish 8 reales",1652,1825,"Silver","8 reales peso pillar dollar","8reales"],
 ["british-penny","British penny",1806,1923,"Copper / bronze","penny britannia","1d"],
 ["british-shilling","British shilling",1806,1923,"Silver","shilling british","1s"],
 ["british-sovereign","British sovereign",1817,1923,"Gold","sovereign st george","sovereign"]])
 add("colonial-"+id,"colonial",denom,from,to,metal,"Foreign coin historically encountered in Cape circulation",alias,["history","sarb"],{category:"foreign",denomKey:key,note:"Historical context only. Overseas issue dates, mints and varieties are not individually catalogued here."});
 add("union-sovereign","union","1 Sovereign · Pretoria SA",1923,1932,"Gold","George V / St George and dragon · SA mint mark","sovereign 1 pound st george pretoria sa",["sovereign","sovereigncount"],{category:"bullion",denomKey:"sovereign",weight:7.9881,fineness:.9167,diameter:22.05});
 add("union-halfsovereign","union","½ Sovereign · Pretoria SA",1923,1926,"Gold","George V / St George and dragon · SA mint mark","half sovereign pretoria sa",["sovereign","handbook"],{category:"bullion",denomKey:"halfsovereign",weight:3.994,fineness:.9167});
 for(const [id,denom,key,from,to,metal,weight,diameter,face] of [
 ["second-r1-silver","1 Rand · silver","1r",1965,1990,"Silver",null,null,1],
 ["second-r1-gold","1 Rand · gold","1r",1965,1983,"Gold",3.994,19.3,1],
 ["second-r2-gold","2 Rand · gold","2r",1965,1983,"Gold",7.988,22,2]])
 add(id,"second",denom,from,to,metal,"Springbok / national design · check actual issue",denom+" springbok south africa suid afrika",["gazette","union"],{denomKey:key,category:"collectible",weight,diameter,face,...(metal==="Gold"?{fineness:.9167}:{})});
 for(const [id,from,to,metal,diameter,weight] of [
 ["second-half",1970,1983,"Bronze",16.21,2],["second-1",1965,1989,"Bronze",19.05,3],["second-2",1965,1990,"Bronze",22.45,4],["second-5",1965,1989,"Nickel",17.35,2.5],["second-10",1965,1989,"Nickel",20.7,4],["second-20",1965,1990,"Nickel",24.21,6],["second-50",1965,1990,"Nickel",27.84,9.5],["second-r1",1977,1990,"Nickel",31,12],
 ["third-1",1990,2001,"Copper-plated steel",15,1.5],["third-2",1990,2001,"Copper-plated steel",18,3],["third-5",1990,2011,"Copper-plated steel",21,4.5],["third-10",1990,2022,"Bronze- or copper-plated steel (year dependent)",16,2],["third-20",1990,2022,"Bronze-plated steel",19,3.5],["third-50",1990,2022,"Bronze-plated steel",22,5],["third-r1",1990,2022,"Nickel-plated copper",20,4],["third-r2",1989,2022,"Nickel-plated copper",23,5.5],["third-r5-old",1994,2003,"Nickel-plated copper",26,7],["third-r5",2004,2022,"Bimetal",26,9.5],
 ["fourth-10",2023,2026,"Copper-plated steel",16,2],["fourth-20",2023,2026,"Bronze-plated steel",19,3],["fourth-50",2023,2026,"Bronze-plated steel",22,4.5],["fourth-r1",2023,2026,"Nickel-plated steel",20,5],["fourth-r2",2023,2026,"Nickel-plated steel",23,6.5],["fourth-r5",2023,2026,"Bimetal",26,9.5]])change(id,{from,to,metal,diameter,weight});
 // Historical range coverage including non-circulating strikes. Broad families are research targets.
 for(const [id,denom,year,metal,key] of [["1d","1 Penny",1874,"Copper","1d"],["2d","2 Pence",1874,"Copper","2d"],["2s6d","2½ Shillings",1874,"Silver","2.5s"],["5s","5 Shillings",1874,"Silver","5s"],["pond","1 Pond",1874,"Gold","1pond"],["2-5pond","2/5 Pond",1874,"Gold","2/5pond"],["3d","3 Pence",1898,"Silver","3d"]])add("zar-pattern-"+id,"zar",denom+" · pattern",year,year,metal,"Experimental pattern; not circulation",denom+" pattern trial zar",["zar","union"],{category:"pattern",denomKey:key,note:"Pattern research category; exact pattern, metal and authenticity require specialist confirmation."});
 add("union-pattern-1s","union","1 Shilling · pattern",1934,1934,"Silver","Experimental shilling pattern","1934 shilling pattern trial",["union"],{category:"pattern",denomKey:"1s"});
 for(const [id,denom,key,metal] of [["protea-r5","5 Rand · Protea","5r","Gold"],["protea-r25","25 Rand · Protea","25r","Gold"],["natura-r10","10 Rand · Natura","10r","Gold"],["natura-r20","20 Rand · Natura","20r","Gold"],["natura-r50","50 Rand · Natura","50r","Gold"],["natura-r100","100 Rand · Natura","100r","Gold"],["culture-r1","1 Rand · Culture","1r","Silver"],["culture-r2","2 Rand · Culture","2r","Silver"],["platinum-r10","10 Rand · platinum","10r","Platinum"],["platinum-r20","20 Rand · platinum","20r","Platinum"]])
 add(id,"collectible",denom,1990,2026,metal,"Collectible series · annual designs and denominations vary",denom+" proof commemorative",["modern","union"],{category:"collectible",denomKey:key, researchOnly:true,note:"Series-level research target only. No annual issue is implied."});
 for(const [id,y,d] of [
 ["children",2019,"Children’s rights"],["education",2019,"Right to education"],["environment",2019,"Environmental rights"],["belief",2019,"Freedom of belief and opinion"],["movement",2019,"Freedom of movement and residence"],["security",2020,"Freedom and security of the person"]])
 add("r2-rights-"+id,"collectible","2 Rand · "+d,y,y,"Nickel-plated copper",d,"2 rand r2 "+d,["sarbcoins"],{category:"circulating-commemorative",face:2,documented:true});
 add("r5-sarb-100","collectible","5 Rand · SARB centenary",2021,2021,"Bimetal","100 years of the Reserve Bank","5 rand sarb centenary reserve bank 100",["sarbcoins"],{category:"circulating-commemorative",face:5,documented:true});
 for(const [id,face,name] of [["youth",2,"1976 youth uprising"],["maxeke",2,"Charlotte Maxeke"],["womens-march",2,"1956 Women’s March"],["education",2,"Right to education"],["education-omnibus",5,"Education omnibus"]])add("constitution26-"+id,"collectible",face+" Rand · "+name,2026,2026,face===5?"Bimetal":"Nickel-plated steel",name,face+" rand "+name+" constitution 30",["constitution","constitution2","gazette26"],{category:"circulating-commemorative",face,documented:true,note:"2026 Constitution commemorative launch. Individual production totals not yet supplied in this reference."});
 const product=(id,denom,key,metal,design,weight,diameter,limit,opts={})=>add(id,"collectible",denom,2026,2026,metal,design,denom+" "+design+" proof",["mint2026"],{denomKey:key,category:"collectible",weight,diameter,editionLimit:limit,documented:true,productListing:true,...opts});
 product("kr-2oz-gold-26","2 oz Gold Krugerrand","2oz","Gold","Paul Kruger / springbok",null,null,null);
 product("kr-2oz-silver-26","2 oz Silver Krugerrand","2oz","Silver","Paul Kruger / springbok",null,null,null);
 for(const [id,d,key,m,w,mm,n] of [
 ["kg-g","1 kg Gold Leopard","1kg","Gold",1000,90,10],["5oz-g","5 oz Gold Leopard","5oz","Gold",155.535,50,50],["1oz-g","50 Rand · 1 oz Gold Leopard","50r","Gold",31.107,32.69,500],["quarter-g","50 Rand · ¼ oz Gold Leopard","50r","Gold",7.777,22,2000],["kg-s","1 kg Silver Leopard","1kg","Silver",1000,100,100],["5oz-s","5 oz Silver Leopard","5oz","Silver",155.535,64,500],["1oz-s","5 Rand · 1 oz Silver Leopard (BU)","5r","Silver",31.107,38.725,10000],["1oz-s-proof","5 Rand · 1 oz Silver Leopard (proof)","5r","Silver",31.107,38.725,null]])
 product("big5-leopard26-"+id,d,key,m,"Big Five Series III · Leopard",w,mm,n);
 for(const [id,face,size,m,w,mm,n] of [
 ["kg-g",1000,"1 kg","Gold",1000,90,10],["5oz-g",500,"5 oz","Gold",155.535,45,50],["2oz-g",200,"2 oz","Gold",62.214,38.65,200],["1oz-g",100,"1 oz","Gold",31.107,27,500],["quarter-g",50,"¼ oz","Gold",7.777,20,2000],["kg-s",50,"1 kg","Silver",1000,100,100],["5oz-s",20,"5 oz","Silver",155.535,50,350],["2oz-s",10,"2 oz","Silver",62.214,50,2000]])
 product("cheetah26-"+id,face+" Rand · "+size+" "+m+" Cheetah",face+"r",m,"African Range · Surveying Cheetah",w,mm,n,{face});
 for(const [id,face,size,m,w,mm,n] of [
 ["5oz-g",200,"5 oz","Gold",155.535,50,50],["1oz-g",100,"1 oz","Gold",31.107,32.69,500],["quarter-g",50,"¼ oz","Gold",7.777,22,1000],["kg-s",50,"1 kg","Silver",1000,100,100],["5oz-s",20,"5 oz","Silver",155.535,64,500],["2oz-s",10,"2 oz","Silver",62.214,50,5000],["1oz-s",5,"1 oz","Silver",31.107,38.725,5000]])
 product("eagle26-"+id,face+" Rand · "+size+" "+m+" Martial Eagle",face+"r",m,"Odyssey · Martial Eagle",w,mm,n,{face});
 // Previous Big Five designs, explicitly catalogued in Mint annual product pages.
 for(const [y,animal,series,src] of [[2020,"Rhino","I","mint2020"],[2021,"Buffalo","I","mint2021"],[2021,"Elephant","II","mint2021"],[2021,"Lion","II","mint2022"],[2022,"Rhino","II","mint2022"],[2023,"Leopard","II","mint2023"],[2024,"Elephant","III","mint2024"],[2025,"Lion","III","mint2025"],[2025,"Rhino","III","mint2025"]])
 add("big5-"+y+"-"+animal.toLowerCase(),"collectible","Big Five · "+animal+" ("+series+")",y,y,"Precious metal · multiple formats","Big Five Series "+series+" · "+animal,"big five "+animal,[src],{category:"collectible",denomKey:"bigfive",documented:true,productListing:true,note:"Design-level product listing. Formats, face values, finish and dates require individual verification."});
}
if(typeof module!=="undefined")module.exports={extendCatalogue};else extendCatalogue(coins,ERAS,SOURCES);
