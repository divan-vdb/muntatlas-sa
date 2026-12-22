"use strict";
const PHOTO_LIMIT=25*1024*1024, PHOTO_PIXELS=40_000_000, PHOTO_DIMENSION=12000;
function photoMime(bytes){
 const b=Array.from(bytes);
 if(b[0]===255&&b[1]===216&&b[2]===255)return "image/jpeg";
 if([137,80,78,71,13,10,26,10].every((v,i)=>b[i]===v))return "image/png";
 if(b.length>=12&&String.fromCharCode(...b.slice(0,4))==="RIFF"&&String.fromCharCode(...b.slice(8,12))==="WEBP")return "image/webp";
 return null;
}
function validPhotoDimensions(w,h){return Number.isInteger(w)&&Number.isInteger(h)&&w>0&&h>0&&w<=PHOTO_DIMENSION&&h<=PHOTO_DIMENSION&&w*h<=PHOTO_PIXELS}
function safeExternalURL(s){try{const u=new URL(s);return u.protocol==="https:"&&!u.username&&!u.password?u.href:null}catch{return null}}
function csvField(v){let s=String(v??"");if(typeof v!=="number"&&(/^[\s\uFEFF]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s)))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
if(typeof module!=="undefined")module.exports={photoMime,validPhotoDimensions,safeExternalURL,csvField,PHOTO_LIMIT};
