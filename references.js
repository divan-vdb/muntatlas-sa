/* All photographs are licensed originals, not generated illustrations.
   Resized WebP derivatives retain their source licence. "side" identifies the date/denomination side. */
const commons="https://commons.wikimedia.org/wiki/File:";
const licenseURL={"CC0 1.0":"https://creativecommons.org/publicdomain/zero/1.0/","CC BY-SA 3.0":"https://creativecommons.org/licenses/by-sa/3.0/","CC BY-SA 4.0":"https://creativecommons.org/licenses/by-sa/4.0/","Public domain":"https://creativecommons.org/publicdomain/mark/1.0/"};
const ALL_PHOTO_REFERENCES=[
 ["union-5s",1952,"coin-1952.webp",1,"pair","5_Shillings_-_George_VI_Cape_Town_Anniversary_1952.png","Windrain","CC0 1.0",true],
 ["zar-penny",1898,"coin-1898.jpg",1,"pair","Penny_of_the_South_African_Republic_(Transvaal),_1898.jpg","Петров Эдуард","CC BY-SA 4.0"],
 ["burgers",1874,"ref-burgers-1874.webp",0,"pair","South_Africa_1874_One_Pond.jpg","National Numismatic Collection, Smithsonian Institution","Public domain"],
 ["union-2s6d",1924,"ref-union-2s6d-1924.webp",1,"pair","2.5_Shilling_South_African_Pound_1924.png","Diorit","CC0 1.0"],
 ["union-penny",1929,"ref-union-penny-1929.webp",1,"pair","South_Africa-Penny-1929.jpg","NJR ZA","CC BY-SA 3.0"],
 ["union-5s",1949,"ref-union-5s-1949.webp",1,"pair","5_shilling_George_VI_1949.png","Windrain","CC BY-SA 4.0"],
 ["first-10",1962,"ref-first-10-1962.webp",0,"single","1962_South_African_10_Cent_Coin_featuring_The_Lady_of_Good_Hope.png","Pedalsnake","CC0 1.0"],
 ["kr-silver",2022,"ref-kr-silver-2022.webp",0,"single","2022_South_Africa_1_oz_Silver_Krugerrand_Reverse.jpg","Bruxton","CC BY-SA 4.0"],
 ["griqua-ten",null,"ref-griqua-ten.webp",0,"pair","Griqua_10.png","Derick Rabe","CC BY-SA 4.0"],
 ["griqua-quarter",null,"ref-griqua-quarter.webp",0,"pair","GT12.png","Derick Rabe","CC BY-SA 4.0"],
 ["griqua-half",null,"ref-griqua-half.webp",0,"pair","GT2.png","Derick Rabe","CC BY-SA 4.0"],
 ["griqua-five",null,"ref-griqua-five.webp",1,"pair","GT5.png","Derick Rabe","CC BY-SA 4.0"],

 ["zar-1s",1897,"ref-zar-shilling-1897.webp",1,"pair","Shilling_of_the_South_African_Republic_(Transvaal),_1897.jpg","Петров Эдуард","CC BY-SA 4.0"],
 ["union-farthing",1939,"ref-farthing-1939.webp",0,"single","1939_South_African_farthing_reverse.jpg","Slashme","CC BY-SA 3.0"],
 ["kr-1oz",1975,"ref-kr-1975-dated.webp",0,"single","1975_1_oz_krugerrand_obverse.jpg","Slashme","CC0 1.0"],
 ["kr-1oz",1975,"ref-kr-1975.webp",0,"single","1975_1_oz_krugerrand_reverse.jpg","Slashme","CC0 1.0",false,false],
 ["first-10",1962,"ref-first-10-1962-obv.webp",0,"single","1962_South_African_10_Cent_Coin_featuring_Jan_van_Riebeeck.png","Pedalsnake","CC0 1.0",false,false],
 ["kr-silver",2022,"ref-kr-silver-2022-obv.webp",0,"single","2022_South_Africa_1_oz_Silver_Krugerrand_Obverse.jpg","Bruxton","CC BY-SA 4.0",false,false],
 ["zar-halfpond", 1896, "ref-zar-halfpond-1896.webp", 0, "single", "1896_Halbpfund_Südarfrika_Krüger_Revers.jpg", "D.j.mueller", "CC BY-SA 4.0", false, true],
 ["burgers", 1874, "ref-burgers-1874-schulman.webp", 0, "pair", "Burgerspond_Zuid-Afrikaansche_Republiek_1874.jpg", "Schulman bv", "CC BY-SA 4.0", false, true],
 ["union-farthing", 1942, "ref-farthing-1942-obv.webp", 0, "single", "1942_South_African_farthing_obverse.jpg", "Slashme", "CC BY-SA 3.0", false, false],
 ["union-farthing", 1942, "ref-farthing-1942.webp", 0, "single", "1942_South_African_farthing_reverse.jpg", "Slashme", "CC BY-SA 3.0", false, true],
 ["union-farthing", 1943, "ref-farthing-1943.webp", 0, "single", "1943_South_African_farthing_reverse.jpg", "Slashme", "CC BY-SA 3.0", false, true],
 ["union-farthing", 1944, "ref-farthing-1944.webp", 0, "single", "1944_South_African_farthing_reverse.jpg", "Slashme", "CC BY-SA 3.0", false, true],
 ["union-sovereign", 1927, "ref-sovereign-1927.webp", 0, "single", "South_African_Sovereign.jpg", "Snd3054", "CC0 1.0", false, false],
 ["second-r1-silver", 1966, "ref-rand-silver-1966.webp", 0, "single", "1966-Sud-Africa-1-Rand-r.jpg", "Albertomos", "CC BY-SA 4.0", false, false]
].map(([id,year,file,side,layout,title,author,license,uniqueDesign=false,recognition=true])=>({id,year,file,side,layout,source:commons+encodeURIComponent(title),author,license,licenseURL:licenseURL[license],uniqueDesign,recognition,modified:file.endsWith(".webp")}));
// Both sides of a single museum specimen; only the dated reverse is indexed.
const MV_SPECIMENS = [["zar-1s", 1893, 67196, false], ["zar-1s", 1896, 67198, false], ["zar-1s", 1897, 67203, true], ["zar-penny", 1892, 67215, false], ["zar-penny", 1898, 67216, true], ["zar-pond", 1892, 62522, false], ["zar-pond", 1893, 56883, true], ["zar-pond", 1896, 67882, false], ["zar-halfpond", 1894, 65118, false], ["zar-halfpond", 1897, 65119, true], ["zar-2s6d", 1892, 72246, false], ["zar-5s", 1892, 62603, false], ["zar-2s6d", 1896, 67187, true], ["zar-6d", 1892, 54002, false], ["zar-6d", 1894, 67205, true], ["zar-3d", 1897, 67213, false], ["union-penny", 1923, 67884, false], ["union-2s6d", 1923, 54817, false], ["union-1s", 1923, 83472, false]];
for(const [id,year,item,benchmark] of MV_SPECIMENS) ALL_PHOTO_REFERENCES.push({
 id,year,file:"ref-mv-"+item+".webp",side:1,layout:"pair",
 source:"https://collections.museumsvictoria.com.au/items/"+item,
 author:"Justine Philip / Museums Victoria",license:"CC BY 4.0",licenseURL:"https://creativecommons.org/licenses/by/4.0/",
 modified:true,recognition:!benchmark,benchmark,locateRim:true
});
// Public-domain museum photography. Foreign colonial specimens are context-only
// evidence: their image can suggest a type but cannot establish Cape provenance.
const RIJKS_SPECIMENS = [["zar-2s", 1896, 200100377, "pair", false, ""], ["zar-1s", 1892, 200100378, "pair", false, ""], ["zar-3d", 1892, 200100335, "pair", true, ""], ["zar-6d", 1897, 200100376, "pair", true, ""], ["union-1s", 1941, 200100381, "pair", false, ""], ["colonial-voc", 1750, 20095686, "single", false, "Holland VOC duit"], ["colonial-voc", 1753, 20095689, "single", false, "Holland VOC duit"], ["colonial-voc", 1752, 20095737, "single", false, "Utrecht VOC duit"], ["colonial-voc", 1749, 20095574, "single", false, "Zeeland VOC duit"], ["colonial-voc", 1749, 20095618, "single", false, "Westfriesland VOC duit"], ["colonial-voc", 1729, 20095559, "single", false, "Zeeland VOC duit"], ["colonial-voc", 1754, 20095580, "single", false, "Zeeland VOC duit"], ["colonial-voc", 1746, 20095736, "single", true, "Utrecht VOC duit"]];
for(const [id,year,item,layout,benchmark,label] of RIJKS_SPECIMENS) ALL_PHOTO_REFERENCES.push({
 id,year,file:"ref-rijks-"+item+".webp",side:layout==="pair"?1:0,layout,
 source:"https://id.rijksmuseum.nl/"+item,
 author:"Rijksmuseum · on loan from Koninklijk Oudheidkundig Genootschap",
 license:"Public domain",licenseURL:licenseURL["Public domain"],
 modified:true,recognition:!benchmark,benchmark,locateRim:true,
 historicalContext:id==="colonial-voc",label
});
// Rights gate: the 2026 SARB policy explicitly addresses older series and legal-tender gold.
 // Hold Union and Republic imagery, plus early gold pounds as a precaution until scope and conditions are confirmed.
const restrictedPhoto=r=>r.id.startsWith("union-")||["zar-pond","zar-halfpond","burgers"].includes(r.id)||(r.year!==null&&r.year>=1961);
const PHOTO_REFERENCES=ALL_PHOTO_REFERENCES.filter(r=>!restrictedPhoto(r));
const LINKED_SPECIMENS=ALL_PHOTO_REFERENCES.filter(restrictedPhoto).map(({file,side,layout,recognition,benchmark,locateRim,uniqueDesign,modified,...r})=>({...r,kind:"External specimen",status:"Permission review; not indexed"}));
const UNION_MUSEUM_LINKS = [["union-halfpenny", 1936, 67261, "Strike type not confirmed"], ["union-halfpenny", 1938, 64783, "Strike type not confirmed"], ["union-3d", 1923, 62163, "Proof"], ["union-3d", 1928, 83308, "Working strike (museum record)"], ["union-3d", 1933, 69951, "Strike type not confirmed"], ["union-3d", 1936, 72251, "Strike type not confirmed"], ["union-3d", 1938, 72254, "Strike type not confirmed"], ["union-3d", 1941, 83309, "Strike type not confirmed"], ["union-6d", 1923, 67242, "Proof"], ["union-6d", 1923, 67243, "Proof"], ["union-6d", 1929, 67244, "Strike type not confirmed"], ["union-6d", 1937, 67246, "Proof"], ["union-2s", 1923, 67231, "Proof"], ["union-2s", 1924, 67233, "Strike type not confirmed"], ["union-2s", 1928, 83473, "Strike type not confirmed"], ["union-2s", 1938, 67238, "Strike type not confirmed"], ["union-2s", 1942, 83400, "Strike type not confirmed"], ["union-2s6d", 1923, 51937, "Strike type not confirmed"], ["union-sovereign", 1923, 67219, "Proof"], ["union-halfsovereign", 1923, 67222, "Proof"], ["union-halfsovereign", 1925, 67223, "Strike type not confirmed"], ["union-halfsovereign", 1925, 67224, "Strike type not confirmed"], ["union-halfsovereign", 1926, 67225, "Strike type not confirmed"]];
for(const [id,year,item,finish] of UNION_MUSEUM_LINKS)LINKED_SPECIMENS.push({
 id,year,source:"https://collections.museumsvictoria.com.au/items/"+item,author:"Museums Victoria",kind:"Museum specimen",finish,status:"External link; not indexed"
});
for(const [id,year,source,label,finish] of [
 ["union-halfpenny",1952,"https://www.pcgs.com/cert/47943797","PCGS PR66RD","Proof"],
 ["union-halfpound",1952,"https://www.pcgs.com/setregistry/mycoinfacts/1952-1-2/2542380","PCGS PR66","Proof"],
 ["union-pound",1952,"https://www.pcgs.com/cert/35826623","PCGS PR67CAM","Proof"],
 ["union-5s",1952,"https://www.pcgs.com/setregistry/south-africa/south-african-mint-proof-sets/1952-south-african-proof-set/imagegallery/236049","1952 proof-set photograph gallery","Proof"]
])LINKED_SPECIMENS.push({id,year,source,author:"PCGS",label,finish,kind:"Certified reference",status:"External link; not indexed"});
if(typeof module!=="undefined")module.exports={PHOTO_REFERENCES,LINKED_SPECIMENS,restrictedPhoto,ALL_PHOTO_REFERENCES};
