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
