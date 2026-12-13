/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */import{a as o,w as s}from"./p-tcQvqkiX.js";import{a as t,s as a}from"./p-Cd4H8ft-.js";import{c as r}from"./p-DZaO33Mw.js";import"./p-o8OKV5aD.js";const i=()=>{const i2=window;i2.addEventListener("statusTap",(()=>{o((()=>{const o2=document.elementFromPoint(i2.innerWidth/2,i2.innerHeight/2);if(!o2)return;const n=t(o2);n&&new Promise((o3=>r(n,o3))).then((()=>{s((async()=>{n.style.setProperty("--overflow","hidden"),await a(n,300),n.style.removeProperty("--overflow")}))}))}))}))};export{i as startStatusTap};
