/* Whitelisted parser-blocking resource so the first screen and offline startup share a locale. */
(() => {
  const supported=['en','ru','zh','de','fr','es','ja','it','pt','az','hy','be','kk','ky','ro','tg','uz','tk'];
  let preferred;
  try { preferred=localStorage.getItem('kristallo.lang'); } catch (_) {}
  const lang=[preferred,...(navigator.languages||[]),navigator.language].filter(Boolean)
    .map(tag=>tag.toLowerCase().split('-')[0]).find(tag=>supported.includes(tag))||'en';
  document.documentElement.lang=lang;
  if(lang!=='en'&&lang!=='ru') document.write('<script src="locales/'+lang+'.js"><\/script>');
})();
