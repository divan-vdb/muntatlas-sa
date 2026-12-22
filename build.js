"use strict";
// Rebuild with terser 5.44.1: npm install --no-save --ignore-scripts terser@5.44.1; node build.js
const fs=require("fs"),crypto=require("crypto"),{minify}=require("terser");
const parts=["catalogue.js","catalogue-extra.js","engine.js","research.js","evidence-2026.js","references.js","master-catalogue.js","scan-engine.js","photo-engine.js","policy.js","grades.js","comparables.js","security.js","app.js"];
(async()=>{
 const code=parts.map(x=>fs.readFileSync(x,"utf8")).join("\n;\n");
 const result=await minify("(function(){\n"+code+"\n})();",{compress:true,mangle:true,format:{comments:false,preamble:"/*! MuntAtlas SA — original application materials. Third-party rights retained. */"}});
 fs.writeFileSync("muntatlas.min.js",result.code+"\n");
 const sri="sha384-"+crypto.createHash("sha384").update(fs.readFileSync("muntatlas.min.js")).digest("base64");
 const html=fs.readFileSync("index.html","utf8").replace(/(src="muntatlas\.min\.js[^"]*" integrity=")[^"]+/, "$1"+sri);
 fs.writeFileSync("index.html",html);
})().catch(e=>{console.error(e);process.exitCode=1});
