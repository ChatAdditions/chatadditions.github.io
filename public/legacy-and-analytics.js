(() => {
  function redirectLegacyRoute() {
    const match = /^#\/(ru-ru(?:\/README\.md)?\/?|README\.md)?(?:\?(.*))?$/i.exec(location.hash);
    if (!match) return false;
    const russian = (match[1] || '').toLowerCase().startsWith('ru-ru');
    const base = russian ? '/ru/' : '/';
    const headings = russian
      ? { 'о-системе': 'о-системе', требования: 'требования', установка: 'установка', обновление: 'обновление', загрузки: 'загрузки', возможности: 'возможности', wiki: 'документация', 'поддержка-вклад': 'поддержка', контакты: 'контакты', поддержка: 'поддержка', лицензия: 'лицензия' }
      : { about: 'about', requirements: 'requirements', installation: 'installation', updating: 'updating', downloads: 'downloads', features: 'features', wiki: 'documentation', contributing: 'contributing', credits: 'credits', support: 'support', license: 'license' };
    const id = (new URLSearchParams(match[2]).get('id') || '').toLowerCase();
    const installHeadings = new Set(['requirements', 'installation', 'updating', 'downloads', 'требования', 'установка', 'обновление', 'загрузки']);
    const path = installHeadings.has(id) ? base + 'install/' : base;
    const target = new URL(path + (Object.hasOwn(headings, id) ? '#' + encodeURIComponent(headings[id]) : ''), location.origin);
    target.search = location.search;
    if (target.pathname !== location.pathname) {
      location.replace(target.href);
      return true;
    }
    history.replaceState(null, '', target.href);
    if (target.hash) {
      const scroll = () => document.getElementById(headings[id])?.scrollIntoView();
      if (document.readyState === 'loading') addEventListener('DOMContentLoaded', scroll, { once: true });
      else scroll();
    }
    return false;
  }
  if (redirectLegacyRoute()) return;
  addEventListener('hashchange', redirectLegacyRoute);
  if (location.hostname !== 'chatadditions.github.io') return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-4GF55J1PM7');
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=G-4GF55J1PM7';
  document.head.append(tag);
  const metrikaId = 115055913;
  const preferenceKey = 'chatadditions-session-replay';
  const analyticsBlocked = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';

  function startMetrika(webvisor) {
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = Date.now();
    const metrika = document.createElement('script');
    metrika.async = true;
    metrika.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + metrikaId;
    document.head.append(metrika);
    window.ym(metrikaId, 'init', { ssr: true, url: location.origin + location.pathname, webvisor });
  }

  function protectReplayContent() {
    // Keep form interactions measurable without recording what people type.
    const hide = 'site-search, starlight-search, [data-pagefind-ui], .chat-discussion, [contenteditable]';
    const mask = 'input, textarea, select';
    const protect = (node) => {
      if (node.matches?.(hide)) node.classList.add('ym-hide-content');
      if (node.matches?.(mask)) node.classList.add('ym-disable-keys');
      node.querySelectorAll(hide).forEach(element => element.classList.add('ym-hide-content'));
      node.querySelectorAll(mask).forEach(element => element.classList.add('ym-disable-keys'));
    };
    protect(document.body);
    // Register before the vendor tag so later-added inputs are masked too.
    new MutationObserver(records => records.forEach(record => {
      record.addedNodes.forEach(node => { if (node.nodeType === 1) protect(node); });
    })).observe(document.body, { childList: true, subtree: true });
  }

  let consent = false;
  try { consent = localStorage.getItem(preferenceKey) === 'yes'; } catch { /* No storage, no replay. */ }
  const replay = !analyticsBlocked && consent && !location.search && !location.hash;
  const afterDOM = () => {
    const control = document.querySelector('[data-session-replay]');
    if (control && !analyticsBlocked) {
      control.checked = consent;
      control.disabled = false;
      control.addEventListener('change', () => {
        try {
          if (control.checked) localStorage.setItem(preferenceKey, 'yes');
          else localStorage.removeItem(preferenceKey);
        } catch {
          control.checked = consent;
          control.disabled = true;
          return;
        }
        location.reload();
      });
    }
    if (replay) {
      protectReplayContent();
      startMetrika(true);
    }
  };

  if (!analyticsBlocked && !replay) startMetrika(false);
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', afterDOM, { once: true });
  else afterDOM();
})();
