/* Progressive enhancement: without JavaScript both translations remain readable. */
(() => {
  function init() {
    const controls = document.querySelectorAll('[data-language]');
    const sections = document.querySelectorAll('[data-portfolio-lang], [data-portfolio-copy-lang]');
    if (!sections.length) return;
    function select(language, persist) {
      sections.forEach(section => {
        section.hidden = (section.dataset.portfolioLang || section.dataset.portfolioCopyLang) !== language;
      });
      controls.forEach(control => {
        control.setAttribute('aria-current', String(control.dataset.language === language));
      });
      document.documentElement.lang = language;
      document.querySelectorAll('[data-portfolio-title-en], [data-portfolio-aria-en], [data-portfolio-placeholder-en]').forEach(element => {
        ['title', 'aria', 'placeholder'].forEach(attribute => {
          const value = element.getAttribute('data-portfolio-' + attribute + '-' + language);
          if (value) element.setAttribute(attribute === 'aria' ? 'aria-label' : attribute, value);
        });
      });
      if (persist) {
        try { localStorage.setItem('portfolio-language', language); } catch (_) { /* Optional. */ }
      }
    }
    let language = 'en';
    try { language = localStorage.getItem('portfolio-language') || language; } catch (_) { /* Optional. */ }
    if (location.hash === '#content-es') language = 'es';
    if (location.hash === '#content-en') language = 'en';
    select(language === 'es' ? 'es' : 'en', false);
    controls.forEach(control => control.addEventListener('click', event => {
      event.preventDefault();
      select(control.dataset.language, true);
      history.replaceState(null, '', control.getAttribute('href'));
    }));
    window.addEventListener('hashchange', () => {
      if (/^#content-(en|es)$/.test(location.hash)) select(location.hash.slice(-2), true);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
