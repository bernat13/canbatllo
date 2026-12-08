/**
 * Motor global de internacionalización para todo el portal Can Batlló (web_publica/)
 * Idiomas soportados: Català (ca), Castellano (es), Euskara (eu), Galego (gl), English (en)
 * Identificación estrictamente tipográfica por código ISO y nombre (sin banderas).
 * Sincronizado con el visor VR a través de localStorage ('canbatllo_vr_lang') y ?lang=...
 */
(function () {
  const LANGS = [
    { code: 'ca', short: 'CA', name: 'Català' },
    { code: 'es', short: 'ES', name: 'Castellano' },
    { code: 'eu', short: 'EU', name: 'Euskara' },
    { code: 'gl', short: 'GL', name: 'Galego' },
    { code: 'en', short: 'EN', name: 'English' },
  ];
  const VALID = new Set(LANGS.map((l) => l.code));
  const STORAGE_KEY = 'canbatllo_vr_lang';

  window.CANBATLLO_I18N_DATA = window.CANBATLLO_I18N_DATA || {};

  const originalEs = {};
  let originalTitle = '';

  function detectInitialLang() {
    const p = new URLSearchParams(window.location.search).get('lang');
    if (p && VALID.has(p.toLowerCase())) return p.toLowerCase();
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && VALID.has(saved)) return saved;
    } catch {}
    return 'es';
  }

  let currentLang = detectInitialLang();

  function captureOriginalEs() {
    if (!originalTitle) originalTitle = document.title;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!(key in originalEs)) {
        originalEs[key] = el.innerHTML;
      }
    });
  }

  function injectLanguageBar() {
    const topbarInner = document.querySelector('.topbar-inner');
    if (!topbarInner || document.getElementById('site-lang-bar')) return;

    const bar = document.createElement('div');
    bar.id = 'site-lang-bar';
    bar.className = 'site-lang-bar';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Idioma');

    LANGS.forEach((l) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'site-lang-btn' + (l.code === currentLang ? ' active' : '');
      btn.dataset.lang = l.code;
      btn.title = l.name;
      btn.textContent = l.short;
      btn.addEventListener('click', () => setLang(l.code));
      bar.appendChild(btn);
    });

    topbarInner.appendChild(bar);
  }

  function syncVrLinks(lang) {
    document.querySelectorAll('a[href*="vr/visita.html"]').forEach((a) => {
      const baseHref = a.getAttribute('href').split('#')[0];
      const [path, qs] = baseHref.split('?');
      const params = new URLSearchParams(qs || '');
      params.set('lang', lang);
      a.setAttribute('href', `${path}?${params.toString()}`);
    });
    document.querySelectorAll('a[href*="Guion_Visita_Guiada_Can_Batllo"]').forEach((a) => {
      a.setAttribute('href', `assets/docs/Guion_Visita_Guiada_Can_Batllo_${lang}.pdf`);
    });
  }

  function applyTranslations(lang) {
    captureOriginalEs();
    const dict = lang === 'es' ? null : (window.CANBATLLO_I18N_DATA[lang] || {});
    document.documentElement.lang = lang;

    const titleKey = document.body.getAttribute('data-i18n-title');
    if (titleKey) {
      document.title = lang === 'es' ? originalTitle : (dict[titleKey] || originalTitle);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (lang === 'es') {
        if (key in originalEs) el.innerHTML = originalEs[key];
      } else if (dict && key in dict) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('#site-lang-bar .site-lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    syncVrLinks(lang);
  }

  function setLang(lang) {
    if (!VALID.has(lang)) lang = 'es';
    currentLang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch {}
    applyTranslations(lang);
    window.dispatchEvent(new CustomEvent('canbatllo:langchange', { detail: { lang } }));
  }

  window.CANBATLLO_I18N = {
    getLang: () => currentLang,
    setLang,
    LANGS,
  };

  document.addEventListener('DOMContentLoaded', () => {
    injectLanguageBar();
    applyTranslations(currentLang);
    window.dispatchEvent(new CustomEvent('canbatllo:langchange', { detail: { lang: currentLang } }));
  });
})();
