const assert=require("node:assert/strict");
const {coins,ERAS,SOURCES,DEALER_QUOTES}=require("./catalogue");const {extractYear,rankCoins,quotedPrice,metalValue}=require("./engine");
assert.equal(new Set(coins.map(x=>x.id)).size,coins.length);
for(const c of coins){assert(c.from<=c.to);assert(c.from>=1652&&c.to<=2026);assert(ERAS.some(x=>x[0]===c.era));assert(c.sources.every(x=>SOURCES[x]));}
assert.equal(extractYear("ZAR 1898 1 PENNY"),1898);assert.equal(extractYear("1910 1960"),null);assert.equal(extractYear("2099"),null);
assert.equal(rankCoins(coins,"ZAR 1898 1 PENNY",1898,"","1 penny")[0].coin.id,"zar-penny");
assert.equal(rankCoins(coins,"5 RAND WHALE 2023",2023,"","5 rand")[0].coin.id,"fourth-r5");
assert.equal(quotedPrice("union-5s",1959,DEALER_QUOTES)[3],3000);assert.equal(quotedPrice("union-5s",1946,DEALER_QUOTES),undefined);
assert.equal(metalValue({weight:31.1034768,fineness:1},2500),2500);
console.log("Passed catalogue and valuation checks:",coins.length,"type families");
const {MINTAGES,MINTAGE_SOURCES,mintageFor,SELLERS,saleRoutes}=require("./research");
for(const [k,r] of Object.entries(MINTAGES)){const [id,y]=k.split(":");const c=coins.find(x=>x.id===id);assert(c&&+y>=c.from&&+y<=c.to,k);assert(MINTAGE_SOURCES[r.source]);assert(r.rows.every(([label,n])=>label&&Number.isInteger(n)&&n>0),k);}
assert.equal(mintageFor("zar-penny",1898).rows[0][1],262830);
assert.equal(mintageFor("zar-penny",1895),null);
assert.equal(mintageFor("union-5s",1952).rows[0][1],1710000);
assert.equal(mintageFor("r5-mandela-90",2008).rows[0][1],5000000);
assert.equal(mintageFor("fourth-r5",2026),null);
assert.equal(mintageFor("kr-half",1995).rows[0][1],11429);
assert.equal(mintageFor("kr-half",1995).rows[1][1],1012);
assert.equal(rankCoins(coins,"5 RAND MANDELA 90TH BIRTHDAY",2008,"","5 rand")[0].coin.id,"r5-mandela-90");
assert.equal(saleRoutes(coins.find(c=>c.id==="r5-mandela-90")).kind,"modern");
assert(!saleRoutes(coins.find(c=>c.id==="r5-mandela-90")).keys.includes("ewaan"));
assert.equal(saleRoutes(coins.find(c=>c.id==="kr-1oz")).kind,"bullion");
assert.equal(saleRoutes(coins.find(c=>c.id==="zar-penny")).kind,"specialist");
for(const c of coins)assert(saleRoutes(c).keys.every(k=>SELLERS[k]));
console.log("Passed issue-mintage and selling checks:",Object.keys(MINTAGES).length,"issue-year records");
