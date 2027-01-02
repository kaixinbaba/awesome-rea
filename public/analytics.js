// Optional GA4: no Google code or requests before explicit consent.
(() => {
  'use strict';
  const ID = 'G-KFLGGK81K8';
  const CLARITY = 'yy4tlvmg63';
  const KEY = 'awesomerea.analytics-consent.v1';
  const AGE = 180 * 24 * 60 * 60 * 1000;
  const panel = document.querySelector('#analytics-consent');
  const settings = document.querySelector('#analytics-settings');
  if (!panel || !settings) return;
  const accept = panel.querySelector('#analytics-accept');
  const reject = panel.querySelector('#analytics-reject');
  const status = panel.querySelector('#analytics-status');
  const production = location.origin === 'https://awesomerea.com';
  // Build output marks each public page with its path; anything else, including 404 pages, reports the localized 404.
  // Preserve only the two published guide slugs in same-origin referrers.
  const publicPath = /^\/(zh\/)?((method|about|contact|privacy|terms|projects\/[a-z][a-z0-9-]*|categories\/[a-z-]+|guides\/(recomp-status|xenoblade-chronicles-recomp|how-to-vet-a-recomp-repo|recomp-vs-decomp-vs-reimplementation|rea-desktop-app-alternatives|classic-game-ports-pc-browser|open-source-re-toolchain-map|recompia-faq-setup-steam-deck|gran-turismo-3-4-pc-decomp-status|open-source-gta-engines-compared|forza-horizon-1-pc-guide|android-steam-deck-game-ports-guide|meitouclient-kenshi-guide|nv-rs-fallout-new-vegas-guide|openyamm-guide|redalert2-recomp-guide|minish-cap-3ds-guide|zelda-wwhd-recomp-guide|hermes-decomp-guide|god-of-war-recomp-guide|opents-guide|pvz-portable-guide|opensmash-ultimate-guide|horizon-minecraft-rust-guide|kuna-vs-ghidra|hollows-hunter-guide|openghub-guide|sm64ds-decomp-guide|totk-recomp-guide|ruffle-guide|mkw-recomp-guide|smm2recomp-guide|gta-vcs-recomp-guide|openblack-guide))\/)?$/;
  const path = panel.dataset.path && panel.dataset.path === location.pathname ? location.pathname : (location.pathname.startsWith('/zh/') ? '/zh/404.html' : '/404.html');
  const pageLocation = location.origin + path;
  const adsDenied = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  let saved = read();
  let pageOnly = false;
  let initialized = false;
  let loaded = false;
  let sent = false;
  let clarityStopped = false;
  let expiry;
  window['ga-disable-' + ID] = true;
  function read() {
    try {
      const value = JSON.parse(localStorage.getItem(KEY));
      if (value && value.version === 1 && ['accepted', 'rejected'].includes(value.choice)
        && Number.isFinite(value.at) && value.at <= Date.now() && Date.now() - value.at < AGE) return value;
    } catch { /* Unavailable or invalid storage never grants consent. */ }
    return null;
  }
  function signal() {
    return navigator.doNotTrack === '1' || navigator.doNotTrack === 'yes' || navigator.globalPrivacyControl === true;
  }
  function allowed() {
    return production && saved?.choice === 'accepted' && saved.at <= Date.now()
      && Date.now() - saved.at < AGE && !signal();
  }
  function referrer() {
    try {
      const url = new URL(document.referrer);
      return url.origin === location.origin && publicPath.test(url.pathname) ? url.origin + url.pathname : url.origin;
    } catch { return ''; }
  }
  function clearCookies() {
    const names = document.cookie.split(';').map(c => c.trim().split('=')[0])
      .filter(name => ['_ga', '_ga_' + ID.slice(2), '_clck', '_clsk'].includes(name));
    for (const name of names) for (const domain of ['', '; Domain=awesomerea.com', '; Domain=.awesomerea.com']) {
      document.cookie = `${name}=; Max-Age=0; Path=/${domain}; SameSite=Lax; Secure`;
    }
  }
  function pageview() {
    if (!allowed() || !loaded || sent) return;
    sent = true;
    window.gtag('event', 'page_view', { page_location: pageLocation, page_referrer: referrer(), page_title: document.title });
  }
  function apply() {
    const enabled = allowed();
    window['ga-disable-' + ID] = !enabled;
    if (!enabled) {
      if (initialized) {
        window.gtag('consent', 'update', { analytics_storage: 'denied', ...adsDenied });
        // Denied consent alone leaves Clarity collecting without cookies; stop ends this document's recording.
        if (!clarityStopped) {
          clarityStopped = true;
          window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
          window.clarity('stop');
        }
      }
      clearCookies();
    } else if (!initialized) {
      initialized = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', { analytics_storage: 'denied', ...adsDenied });
      window.gtag('consent', 'update', { analytics_storage: 'granted', ...adsDenied });
      window.gtag('js', new Date());
      window.gtag('config', ID, {
        send_page_view: false, page_location: pageLocation, page_referrer: referrer(), page_title: document.title,
        allow_google_signals: false, allow_ad_personalization_signals: false,
        cookie_domain: 'awesomerea.com', cookie_path: '/', cookie_flags: 'SameSite=Lax;Secure',
        cookie_expires: AGE / 1000, cookie_update: false,
      });
      const script = document.createElement('script');
      script.id = 'awesomerea-ga'; script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
      script.addEventListener('load', () => { loaded = true; pageview(); }, { once: true });
      document.head.append(script);
      window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
      window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
      const clarity = document.createElement('script');
      clarity.id = 'awesomerea-clarity'; clarity.async = true;
      clarity.src = `https://www.clarity.ms/tag/${CLARITY}`;
      document.head.append(clarity);
    } else {
      window.gtag('consent', 'update', { analytics_storage: 'granted', ...adsDenied });
      if (clarityStopped) {
        clarityStopped = false;
        window.clarity('start');
        window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
      }
      pageview();
    }
    clearTimeout(expiry);
    if (saved) expiry = setTimeout(refresh, Math.min(Math.max(1, saved.at + AGE - Date.now()), 2147483647));
  }
  function render(open = false) {
    panel.hidden = !open && (saved !== null || signal());
    document.body.classList.toggle('analytics-open', !panel.hidden);
    accept.disabled = signal();
    status.textContent = signal() ? status.dataset.signal : (!production ? status.dataset.preview : '');
    settings.hidden = false;
    settings.textContent = allowed() ? settings.dataset.allowed : settings.dataset.off;
  }
  function choose(choice) {
    if (choice === 'accepted' && signal()) return;
    saved = { version: 1, choice, at: Date.now() };
    pageOnly = false;
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { pageOnly = true; }
    apply(); render(); settings.focus({ preventScroll: true });
  }
  function refresh() {
    if (!pageOnly) saved = read();
    else if (saved && Date.now() - saved.at >= AGE) saved = null;
    apply(); render();
  }
  function linkArea(anchor) {
    if (anchor.closest('.detail-actions')) return 'detail_visit';
    if (anchor.closest('.guide-card, .milestone')) return 'guide_source';
    if (anchor.closest('.project-card, .detail-panel, .review-reference')) return 'catalog_source';
    if (anchor.closest('header')) return 'header';
    if (anchor.closest('footer')) return 'footer';
    return 'content';
  }
  function trackOutbound(event) {
    if (!production || signal() || typeof window.umami?.track !== 'function') return;
    const anchor = event.target?.closest?.('a[href]');
    if (!anchor) return;
    let url;
    try { url = new URL(anchor.href, location.href); } catch { return; }
    if (!['https:', 'http:'].includes(url.protocol) || url.origin === location.origin) return;
    try { window.umami.track('outbound_click', { host: url.hostname, page: path, area: linkArea(anchor) }); } catch { /* Analytics never blocks navigation. */ }
  }
  accept.addEventListener('click', () => choose('accepted'));
  reject.addEventListener('click', () => choose('rejected'));
  settings.addEventListener('click', () => { render(true); reject.focus({ preventScroll: true }); });
  document.addEventListener('click', trackOutbound);
  window.addEventListener('storage', event => {
    if (event.key === KEY || event.key === null) { pageOnly = false; refresh(); }
  });
  window.addEventListener('pageshow', refresh);
  window.addEventListener('focus', refresh);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  apply(); render();
})();
