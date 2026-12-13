// Loaded before framework modules. WebView 79–92 lacks these DOM/ES methods.
(function(){
  function install(target,name,method){
    if(!target[name])Object.defineProperty(target,name,{value:method,writable:true,configurable:true});
  }
  install(Object,'hasOwn',function(object,key){return Object.prototype.hasOwnProperty.call(object,key);});
  function at(i){
    const n=Math.trunc(Number(i))||0;
    return this[n<0?this.length+n:n];
  }
  install(Array.prototype,'at',at);
  install(String.prototype,'at',at);
  install(Object.getPrototypeOf(Uint8Array.prototype),'at',at);
  for(const type of [Element,DocumentFragment]){
    install(type.prototype,'replaceChildren',function(...children){
      const fragment=document.createDocumentFragment();
      fragment.append(...children);
      this.textContent='';
      this.appendChild(fragment);
    });
  }
})();

// Keep a recovery path even if a very old WebView cannot parse the app bundle.
if(typeof window!=='undefined')window.addEventListener('load',function(){
  if(document.querySelector('.model-card'))return;
  const ru=document.documentElement.lang==='ru';
  const notice=document.createElement('main');
  notice.className='boot-help';
  notice.setAttribute('role','alert');
  notice.textContent=ru?
    'Не удалось открыть каталог. Обновите компонент Android System WebView или браузер и перезапустите приложение. Если ошибка повторится, сообщите о ней разработчику.':
    'The catalog could not load. Update Android System WebView or your browser and restart. If the problem persists, contact support.';
  const retry=document.createElement('button');
  retry.textContent=ru?'Попробовать снова':'Try again';
  retry.onclick=()=>location.reload();
  notice.appendChild(retry);
  document.body.appendChild(notice);
});
