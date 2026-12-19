// Independently written type-level seed catalogue. Ranges are historical search windows,
// not an assertion that an issue exists for each year. Specific issue/variety verification is required.
const SOURCES = {
 sarb:{name:"South African Reserve Bank · History of coinage",url:"https://www.resbank.co.za/en/home/what-we-do/banknotes-and-coin/history-of-banknotes-and-coin"},
 current:{name:"South African Mint · Circulation coins",url:"https://www.samint.co.za/circulation-coins/south-african-circulation-coins/"},
 commemorative:{name:"SARB · Commemorative R5 coins",url:"https://www.resbank.co.za/content/dam/sarb/what-we-do/banknotes-and-coin/R5%20rand%20coins-01.pdf"},
 griqua:{name:"South African Mint · Griqua Town coinage",url:"https://www.samint.co.za/news-new-r5/"},
 zar:{name:"PCGS · South African coinage history",url:"https://www.pcgs.com/news/short-history-of-south-african-coinage"},
 union:{name:"Numista · South African catalogue (external reference)",url:"https://en.numista.com/catalogue/south-africa-1.html"},
 kruger:{name:"South African Mint · 2026 collectible range",url:"https://www.samint.co.za/2026-range/"},
 modern:{name:"South African Mint · 2023 collectible range",url:"https://www.samint.co.za/2023-range/"},
 small:{name:"SARB · Cessation of 1c and 2c production",url:"https://www.resbank.co.za/en/home/publications/publication-detail-pages/media-releases/2002/4221"},
 five:{name:"SARB · Cessation of 5c production",url:"https://www.resbank.co.za/en/home/publications/publication-detail-pages/media-releases/2011/4892"},
 price:{name:"Collectors Investments · 23 February 2026 buying list",url:"https://www.collectorsinvestments.com/wp-content/uploads/2026/03/coins-pricelist-2026-02-23.pdf"},
 ngc:{name:"NGC · World Coin Price Guide",url:"https://www.ngccoin.com/price-guide/world-price-guide.aspx"},
};
const ERAS=[
 ["colonial","Early colonial circulation",1652,1814],["griqua","Griqua Town",1815,1815],["zar","South African Republic",1874,1902],
 ["union","Union of South Africa",1923,1960],["first","First decimal series",1961,1964],["second","Second decimal series",1965,1990],
 ["third","Third decimal series",1989,2022],["fourth","Fourth decimal series",2023,2026],["collectible","Bullion & commemoratives",1967,2026]
];
const coins=[];
function add(id,era,denom,from,to,metal,design,aliases,sources,opts={}) {
 coins.push({id,era,denom,from,to,metal,design,aliases,sources,...opts});
}
add("colonial-voc","colonial","VOC duit",1652,1814,"Copper","VOC monogram","voc duit dutch","sarb".split(),{note:"Historical circulation category; individual overseas mint and date must be researched."});
for(const [id,d,m,a] of [["quarter","¼ Penny","Copper","quarter penny 1/4 pence"],["half","½ Penny","Copper","half penny 1/2 pence"],["five","5 Pence","Silver","5 pence five"],["ten","10 Pence","Silver","10 pence ten"]])add("griqua-"+id,"griqua",d,1815,1815,m,"Griqua Town inscription / missionary motif",a+" griqua town",["griqua"],{note:"1815 introduction; undated coins require type verification."});
add("burgers","zar","1 Pond · Burgers",1874,1874,"Gold","Burgers portrait","burgers pond",["zar"]);
add("zar-penny","zar","1 Penny",1892,1898,"Bronze","Kruger portrait / ZAR","penny 1d kruger zar z a r",["zar","union"],{weight:9.4,diameter:30.8});
add("zar-3d","zar","3 Pence",1892,1897,"Silver","Kruger portrait / wreath","3 pence 3d tickey zar kruger",["zar","union"],{weight:1.41,diameter:16.3,fineness:.925});
add("zar-6d","zar","6 Pence",1892,1897,"Silver","Kruger portrait","6 pence 6d sixpence zar kruger",["zar","union"]);
add("zar-1s","zar","1 Shilling",1892,1897,"Silver","Kruger portrait / wreath","shilling 1s zar kruger",["zar","union"],{weight:5.65,diameter:23.7,fineness:.925});
add("zar-2s","zar","2 Shillings",1892,1897,"Silver","Kruger portrait / arms","2 shillings 2s florin zar kruger",["zar","union"]);
add("zar-2s6d","zar","2½ Shillings",1892,1897,"Silver","Kruger portrait / arms","2 1/2 shillings 2s6d half crown halfcrown zar",["zar","union"]);
add("zar-5s","zar","5 Shillings",1892,1892,"Silver","Kruger portrait / arms","5 shillings 5s crown zar kruger",["zar","union"]);
add("zar-halfpond","zar","½ Pond",1892,1897,"Gold","Kruger portrait / arms","half pond 1/2 pond zar kruger",["zar","union"]);
add("zar-pond","zar","1 Pond · Kruger",1892,1900,"Gold","Kruger portrait / arms","kruger pond zar 1 pond",["zar","union"],{note:"1892 wagon-shaft varieties require close inspection. Never infer the variety from year alone."});
add("veldpond","zar","1 Pond · Veldpond",1902,1902,"Gold","Hand-struck ZAR text","veld pond veldpond 1902 zar",["zar"]);
for(const [id,d,m,a] of [["farthing","¼ Penny","Bronze","farthing 1/4 penny 1/4d"],["halfpenny","½ Penny","Bronze","half penny 1/2d halfpenny"],["penny","1 Penny","Bronze","penny 1d"],["3d","3 Pence","Silver","3 pence 3d tickey"],["6d","6 Pence","Silver","6 pence 6d sixpence"],["1s","1 Shilling","Silver","1 shilling 1s"],["2s","2 Shillings","Silver","2 shillings 2s florin"],["2s6d","2½ Shillings","Silver","2 1/2 shillings 2s6d half crown halfcrown"]])add("union-"+id,"union",d,1923,1960,m,"Royal portrait · design varies",a+" george elizabeth rex regina imperator south africa suid afrika",["union","sarb"],{note:"Type family across monarchs. Dates, composition, varieties and mintage require issue-level verification."});
add("union-5s","union","5 Shillings",1947,1960,"Silver","Springbok or commemorative design","5 shillings 5s crown george elizabeth springbok",["union","sarb"]);
add("union-halfpound","union","½ Pound",1952,1960,"Gold","Royal portrait / springbok","half pound 1/2 pound gold springbok",["sarb","union"]);
add("union-pound","union","1 Pound",1952,1960,"Gold","Royal portrait / springbok","one pound 1 pound gold springbok",["sarb","union"]);
for(const [id,d,m,a,f] of [["half","½ Cent","Bronze","half cent 1/2c",.005],["1","1 Cent","Brass","1 cent 1c",.01],["2.5","2½ Cents","Silver","2 1/2 cents 2.5c tickey",.025],["5","5 Cents","Silver","5 cents 5c",.05],["10","10 Cents","Silver","10 cents 10c",.1],["20","20 Cents","Silver","20 cents 20c",.2],["50","50 Cents","Silver","50 cents 50c springbok",.5],["r1","1 Rand","Gold","1 rand r1 springbok gold",1],["r2","2 Rand","Gold","2 rand r2 springbok gold",2]])add("first-"+id,"first",d,1961,1964,m,"First decimal design",a+" van riebeeck south africa suid afrika",["sarb","union"],{face:f,note:"Issue-level confirmation needed; nominal historical denomination is not a sale estimate."});
for(const [id,d,m,design,a,f,from,to] of [["half","½ Cent","Bronze","Design varies","half cent 1/2c",.005,1965,1983],["1","1 Cent","Base metal","Design varies","1 cent 1c",.01,1965,1990],["2","2 Cents","Base metal","Black wildebeest","2 cents 2c wildebeest",.02,1965,1990],["5","5 Cents","Base metal","Design varies","5 cents 5c",.05,1965,1990],["10","10 Cents","Base metal","Design varies","10 cents 10c",.1,1965,1990],["20","20 Cents","Base metal","King protea","20 cents 20c protea",.2,1965,1989],["50","50 Cents","Base metal","Three flowers","50 cents 50c strelitzia",.5,1965,1990],["r1","1 Rand","Nickel","Springbok","1 rand r1 springbok",1,1977,1990]])add("second-"+id,"second",d,from,to,m,design,a+" south africa suid afrika van riebeeck",["sarb","union"],{face:f});
for(const [id,d,design,a,f,from,to] of [["1","1 Cent","Design varies","1 cent 1c",.01,1989,2002],["2","2 Cents","Design varies","2 cents 2c",.02,1989,2002],["5","5 Cents","Design varies","5 cents 5c",.05,1989,2012],["10","10 Cents","Arum lily","10 cents 10c arum lily",.1,1990,2022],["20","20 Cents","King protea","20 cents 20c protea",.2,1989,2022],["50","50 Cents","Strelitzia","50 cents 50c strelitzia",.5,1989,2022],["r1","1 Rand","Springbok","1 rand r1 springbok",1,1990,2022],["r2","2 Rand","Kudu","2 rand r2 kudu",2,1989,2022],["r5-old","5 Rand","Black wildebeest","5 rand r5 wildebeest",5,1994,2004],["r5","5 Rand","Black wildebeest · bimetal","5 rand r5 wildebeest bimetal",5,2004,2022]])add("third-"+id,"third",d,from,to,id==="r5"?"Bimetal":"Base metal",design,a+" south africa suid afrika",["sarb",...(id==="1"||id==="2"?["small"]:id==="5"?["five"]:[])],{face:f});
for(const [id,d,design,a,f] of [["10","10 Cents","Cape honeybee","10 cents 10c honeybee bee",.1],["20","20 Cents","Bitter aloe","20 cents 20c aloe",.2],["50","50 Cents","Knysna turaco","50 cents 50c turaco bird",.5],["r1","1 Rand","King protea","1 rand r1 protea",1],["r2","2 Rand","Springbok family","2 rand r2 springbok",2],["r5","5 Rand","Southern right whale","5 rand r5 whale",5]])add("fourth-"+id,"fourth",d,2023,2026,id==="r5"?"Bimetal":"Base metal",design,a+" south africa",["current","modern"],{face:f,note:"Series introduced in 2023; a range through 2026 is not confirmation of every annual issue."});
for(const [id,y,name,design,aliases] of [
 ["inauguration",1994,"Presidential Inauguration","Nelson Mandela inauguration","presidential inauguration inauguration president mandela"],
 ["mandela-smile",2000,"Mandela","Smiling Mandela portrait","mandela smile smiling"],
 ["mandela-90",2008,"Mandela 90th Birthday","Nelson Mandela 90th birthday","mandela 90th birthday 90"],
 ["sarb-90",2011,"SARB 90 Years","Reserve Bank anniversary","sarb reserve bank 90 years"],
 ["freedom-20",2014,"20 Years of Freedom","20 years of democracy","freedom democracy 20 years"],
 ["tambo",2017,"O. R. Tambo","Oliver Reginald Tambo commemoration","oliver reginald tambo or tambo"],
 ["mandela-100",2018,"Mandela Centenary","Nelson Mandela centenary","mandela centenary 100 years"],
 ["sa25",2019,"25 Years of Democracy","SA25 years of constitutional democracy","sa25 25 years democracy"]
])add("r5-"+id,"collectible","5 Rand · "+name,y,y,y<2004?"Nickel-plated copper":"Bimetal",design,"5 rand r5 "+aliases,["commemorative"],{face:5,note:"Circulating commemorative. A collector premium is not guaranteed."});
add("r5-griqua","collectible","5 Rand · Griqua Town",2015,2015,"Bimetal","Griqua Town commemoration","5 rand r5 griqua town 200 years",["griqua"],{face:5});
for(const [id,d,from,weight,fineness,diameter] of [["1oz","1 oz Krugerrand",1967,33.93,.9167,32.69],["half","½ oz Krugerrand",1980,16.965,.9167,27],["quarter","¼ oz Krugerrand",1980,8.482,.9167,22],["tenth","1/10 oz Krugerrand",1980,3.393,.9167,16.5],["twentieth","1/20 oz Krugerrand",2017,null,.9167,null],["fiftieth","1/50 oz Krugerrand",2017,.679,.9167,8]])add("kr-"+id,"collectible",d,from,2026,"Gold","Paul Kruger / springbok",d+" gold krugerrand fyngoud fine gold",["kruger"],{weight,fineness,diameter,note:"Family range. Proof versus bullion and specific year must be confirmed."});
add("kr-silver","collectible","1 oz Silver Krugerrand",2017,2026,"Silver","Paul Kruger / springbok","krugerrand 1 oz silver fine silver fyngoud",["kruger"],{weight:31.107,fineness:.999,diameter:38.725,face:1});
// One dealer's dated buying indications, never market or retail estimates.
const DEALER_QUOTES=[
 ["union-5s",1959,1959,3000,3000],["union-5s",1947,1950,560,560],["union-5s",1951,1958,360,360],["union-5s",1960,1960,360,360],
 ["union-2s6d",1931,1931,10000,50000],["union-2s6d",1948,1950,400,400],["union-2s6d",1923,1930,280,280],["union-2s6d",1932,1947,280,280],["union-2s6d",1951,1960,180,180],
 ["union-2s",1925,1925,300,5000],["union-2s",1931,1931,10000,10000],["union-2s",1951,1960,140,140],
 ["union-1s",1939,1939,50000,50000],["union-1s",1931,1931,500,30000],["union-6d",1931,1931,1000,30000],["union-6d",1939,1939,50000,50000],["union-3d",1931,1931,20000,100000],["union-3d",1925,1925,50,5000],
 ["zar-penny",1892,1892,100,20000],["zar-penny",1893,1893,500,10000],["zar-penny",1894,1894,100,1000],["zar-penny",1898,1898,20,100]
];
if(typeof module!=="undefined") module.exports={coins,ERAS,SOURCES,DEALER_QUOTES};
