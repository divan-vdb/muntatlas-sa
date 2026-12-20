/* All photographs are licensed originals, not generated illustrations.
   Resized WebP derivatives retain their source licence. "side" identifies the date/denomination side. */
const commons="https://commons.wikimedia.org/wiki/File:";
const licenseURL={"CC0 1.0":"https://creativecommons.org/publicdomain/zero/1.0/","CC BY-SA 3.0":"https://creativecommons.org/licenses/by-sa/3.0/","CC BY-SA 4.0":"https://creativecommons.org/licenses/by-sa/4.0/","Public domain":"https://creativecommons.org/publicdomain/mark/1.0/"};
const PHOTO_REFERENCES=[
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
if(typeof module!=="undefined")module.exports={PHOTO_REFERENCES};
