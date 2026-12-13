/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */const r=(r2,t2,n)=>{if("undefined"==typeof MutationObserver)return;const u=new MutationObserver((r3=>{n(e(r3,t2))}));return u.observe(r2,{childList:true,subtree:true}),u},e=(r2,e2)=>{let n;return r2.forEach((r3=>{for(let u=0;u<r3.addedNodes.length;u++)n=t(r3.addedNodes[u],e2)||n})),n},t=(r2,e2)=>{if(1!==r2.nodeType)return;const t2=r2;return(t2.tagName===e2.toUpperCase()?[t2]:Array.from(t2.querySelectorAll(e2))).find((r3=>r3.value===t2.value))};export{r as w};
