// Both locales use the same file names, query parameters and scene IDs.
(() => {
  const english = document.documentElement.lang === 'en';
  const link = document.createElement('a');
  link.className = 'language';
  link.hreflang = link.lang = english ? 'zh-CN' : 'en';
  link.textContent = english ? '简体中文' : 'English';
  const page = location.pathname.split('/').pop() || 'index.html';
  function updateLink() {
    link.href = (english ? '../' : 'en/') + page + location.search + location.hash;
  }
  updateLink();
  window.addEventListener('hashchange', updateLink);
  document.querySelector('header nav').append(link);
})();
