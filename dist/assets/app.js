(() => {
  'use strict';
  const copies = window.PORTFOLIO_COPY;
  if (!copies || !copies.en) return;
  const storageKey = 'erzhan.portfolio.locale';
  let locale = 'en';
  let step = 'Client';
  const languages = [...document.querySelectorAll('[data-lang]')];
  const steps = [...document.querySelectorAll('[data-step]')];
  const hasLocale = value => Object.prototype.hasOwnProperty.call(copies, value);
  const updateStep = () => {
    const copy = copies[locale];
    document.querySelector('[data-detail-title]').textContent = copy['detail' + step + 'Title'];
    document.querySelector('[data-detail-text]').textContent = copy['detail' + step + 'Text'];
    steps.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.step === step)));
  };
  const switchLanguage = value => {
    locale = hasLocale(value) ? value : 'en';
    const copy = copies[locale];
    document.documentElement.lang = locale;
    document.title = copy.title;
    document.querySelector('meta[name="description"]').content = copy.description;
    document.querySelectorAll('[data-text]').forEach(node => {
      if (Object.prototype.hasOwnProperty.call(copy, node.dataset.text)) node.textContent = copy[node.dataset.text];
    });
    document.querySelectorAll('[data-aria]').forEach(node => {
      if (Object.prototype.hasOwnProperty.call(copy, node.dataset.aria)) node.setAttribute('aria-label', copy[node.dataset.aria]);
    });
    languages.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === locale)));
    updateStep();
    try { localStorage.setItem(storageKey, locale); } catch { /* Storage is optional. */ }
  };
  languages.forEach(button => button.addEventListener('click', () => switchLanguage(button.dataset.lang)));
  steps.forEach(button => button.addEventListener('click', () => {
    if (!['Client', 'Logic', 'Data'].includes(button.dataset.step)) return;
    step = button.dataset.step;
    updateStep();
  }));
  let saved = 'en';
  try { saved = localStorage.getItem(storageKey) || 'en'; } catch { /* English fallback. */ }
  switchLanguage(saved);
  document.querySelector('.languages').hidden = false;
  document.querySelector('.steps').hidden = false;
})();
