/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */import"./p-tcQvqkiX.js";const t=(t2,e,i=["item-multiple-inputs"])=>{const n=t2.closest("ion-item");if(!n||"undefined"==typeof MutationObserver)return;const r=()=>i.map((t3=>n.classList.contains(t3))).join(",");let s=r();const o=new MutationObserver((()=>{const t3=r();t3!==s&&(s=t3,e())}));return o.observe(n,{attributes:true,attributeFilter:["class"]}),o};export{t as c};
