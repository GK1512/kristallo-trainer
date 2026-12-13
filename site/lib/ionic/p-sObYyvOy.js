/*!
 * (C) Ionic http://ionicframework.com - MIT License
 */const o=(o2,r2,t)=>"function"==typeof t?t(o2,r2):"string"==typeof t?o2[t]===r2[t]:Array.isArray(r2)?r2.includes(o2):o2===r2,r=(r2,t,a)=>void 0!==r2&&(Array.isArray(r2)?r2.some((r3=>o(r3,t,a))):o(r2,t,a));export{o as c,r as i};
