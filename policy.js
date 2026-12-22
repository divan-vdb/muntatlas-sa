"use strict";
// The consent record is intentionally anonymous and stored only in this browser.
// Changing the notice version invalidates prior consent so revised terms must be acknowledged.
const POLICY_VERSION="2026-12-22.1";
const POLICY_KEY="muntatlas-consent-v1";
function getPolicy(raw){
 try{
  const p=typeof raw==="string"?JSON.parse(raw):raw;
  if(p?.version===POLICY_VERSION&&typeof p.termsAt==="string"&&Number.isFinite(Date.parse(p.termsAt)))return {version:POLICY_VERSION,termsAt:p.termsAt,photosAt:typeof p.photosAt==="string"&&Number.isFinite(Date.parse(p.photosAt))?p.photosAt:null};
 }catch{}
 return {version:POLICY_VERSION,termsAt:null,photosAt:null};
}
function setPolicy(previous,terms,photos,at=new Date().toISOString()){
 const p=getPolicy(previous);
 return {version:POLICY_VERSION,termsAt:terms?p.termsAt||at:null,photosAt:terms&&photos?p.photosAt||at:null};
}
function hasConsent(policy,kind="terms"){
 const p=getPolicy(policy);return !!p.termsAt&&(kind!=="photos"||!!p.photosAt);
}
if(typeof module!=="undefined")module.exports={POLICY_VERSION,POLICY_KEY,getPolicy,setPolicy,hasConsent};
