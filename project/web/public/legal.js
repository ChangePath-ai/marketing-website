// Shows the German or English text of a legal page (?lang=de|en, else saved choice, else browser).
(() => {
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null;
  try { saved = localStorage.getItem('cp-lang'); } catch { /* storage unavailable */ }
  const lang = q === 'en' || q === 'de' ? q : saved === 'en' || saved === 'de' ? saved : (/^de\b/i.test(navigator.language || '') ? 'de' : 'en');
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-lang-block]').forEach(n => { n.hidden = n.dataset.langBlock !== lang; });
  document.querySelectorAll('[data-lang-link]').forEach(a => {
    const l = a.dataset.langLink;
    a.href = '?lang=' + l;
    if (l === lang) a.setAttribute('aria-current', 'true');
    a.addEventListener('click', () => { try { localStorage.setItem('cp-lang', l); } catch { /* ignore */ } });
  });
  document.querySelectorAll('[data-home]').forEach(a => { a.href = '/?lang=' + lang; });
  const t = document.querySelector(`[data-title-${lang}]`);
  if (t) document.title = t.getAttribute(`data-title-${lang}`);
})();
