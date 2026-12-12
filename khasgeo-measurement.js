/* Anonymous KHAS GEO pageviews and work-phone clicks only. */
(()=>{"use strict";
const host="khasgeo.onrender.com", website="6b51eba2-0dbc-447e-b15e-d3fcfbca071a";
const paths=new Set(["/chat.html","/","/medee.html","/medee/egazar-tuluvlusun-gazar.html","/medleg.html","/medleg/solbitsol-toimloh.html","/medleg/talbai-perimetr.html","/medleg/zurag-masshtab.html","/tootsooluur.html","/tsomog.html","/uilchilgee/bair-zuin-zuraglal.html","/uilchilgee/barilgiin-geodezi.html","/uilchilgee/ergeltiin-tseg.html","/uilchilgee/gazryn-kadastr.html","/uilchilgee/guitsetgeliin-zuraglal.html","/uilchilgee/hyanan-batalgaa.html","/video.html","/index.html"]);
window.khasGeoMeasurementPayload=(type,payload)=>{
 if(type!=="event" || !payload || (payload.name && payload.name!=="phone_click"))return false;
 if(location.hostname!==host||!paths.has(location.pathname))return false;
 const clean={website,hostname:host,url:location.pathname};
 if(payload.name==="phone_click")clean.name="phone_click";
 return clean;
};
document.addEventListener("click",e=>{
 const link=e.target?.closest?.('a[href="tel:+97680254341"]');
 if(link && location.hostname===host && paths.has(location.pathname)){
   try{window.umami?.track("phone_click");}catch{/* Never interrupt a call link. */}
 }
},{capture:true,passive:true});
})();
