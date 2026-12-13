(() => {
  const language=document.documentElement.lang;
  const english=document.getElementById('en');
  const links=document.querySelector('.lang');
  let original='ru';
  for(const section of document.querySelectorAll('main section')){
    if(section===english)original='en';
    section.lang=original;
  }
  if(language==='ru')return;
  const home=links.querySelector('[href="#en"]');
  const table=globalThis.KRISTALLO_TEXT||{};
  const heading=table['Privacy policy']||'Privacy policy';
  document.title=heading;
  document.querySelector('header h1').textContent=heading;
  document.querySelector('header p').textContent=table['Crystals']||'Crystals';
  if(language==='en'){
    if(!location.hash)english.scrollIntoView();
    return;
  }
  const main=document.querySelector('main'),copy=document.createElement('div');
  copy.id='translation';copy.lang=language;
  let section=english;
  while(section){
    const cloned=section.cloneNode(true);
    cloned.removeAttribute('id');cloned.lang=language;
    const walker=document.createTreeWalker(cloned,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){
      const text=walker.currentNode,source=text.data.trim();
      if(Object.hasOwn(table,source))text.data=text.data.replace(source,table[source]);
    }
    copy.append(cloned);section=section.nextElementSibling;
  }
  main.prepend(copy);
  const local=home.cloneNode(false);local.href='#translation';
  local.textContent=typeof Intl.DisplayNames==='function'?new Intl.DisplayNames([language],{type:'language'}).of(language):language.toUpperCase();
  links.prepend(local);
})();
