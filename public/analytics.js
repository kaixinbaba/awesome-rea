// Optional GA4/Clarity (explicit consent) and production-only AdSense Auto ads on eligible pages.
(() => {
  'use strict';
  const ID = 'G-KFLGGK81K8';
  const CLARITY = 'yy4tlvmg63';
  const ADSENSE = 'ca-pub-4802329815278145';
  const PVUV = '6jZf7Lxc';
  const KEY = 'awesomerea.analytics-consent.v1';
  const AGE = 180 * 24 * 60 * 60 * 1000;
  const panel = document.querySelector('#analytics-consent');
  const settings = document.querySelector('#analytics-settings');
  const adSettings = document.querySelector('#ads-privacy-settings');
  if (!panel || !settings) return;
  const accept = panel.querySelector('#analytics-accept');
  const reject = panel.querySelector('#analytics-reject');
  const status = panel.querySelector('#analytics-status');
  const production = location.origin === 'https://awesomerea.com';
  const adsenseEnabled = production && panel.dataset.adsense === 'true';
  // Build output marks each public page with its path; anything else, including 404 pages, reports the localized 404.
  // Preserve only the two published guide slugs in same-origin referrers.
  const publicPath = /^\/(zh\/)?((method|about|contact|privacy|terms|projects\/[a-z][a-z0-9-]*|categories\/[a-z-]+|guides\/(recomp-status|xenoblade-chronicles-recomp|how-to-vet-a-recomp-repo|recomp-vs-decomp-vs-reimplementation|rea-desktop-app-alternatives|classic-game-ports-pc-browser|open-source-re-toolchain-map|recompia-faq-setup-steam-deck|gran-turismo-3-4-pc-decomp-status|open-source-gta-engines-compared|forza-horizon-1-pc-guide|android-steam-deck-game-ports-guide|meitouclient-kenshi-guide|nv-rs-fallout-new-vegas-guide|openyamm-guide|redalert2-recomp-guide|minish-cap-3ds-guide|zelda-wwhd-recomp-guide|hermes-decomp-guide|god-of-war-recomp-guide|opents-guide|pvz-portable-guide|opensmash-ultimate-guide|horizon-minecraft-rust-guide|kuna-vs-ghidra|hollows-hunter-guide|openghub-guide|sm64ds-decomp-guide|totk-recomp-guide|ruffle-guide|mkw-recomp-guide|smm2recomp-guide|gta-vcs-recomp-guide|openblack-guide|photocraft-psd-round-trip|reacut-capcut-drafts|rea-plugins-mcp))\/)?$/;
  const path = panel.dataset.path && panel.dataset.path === location.pathname ? location.pathname : (location.pathname.startsWith('/zh/') ? '/zh/404.html' : '/404.html');
  const pageLocation = location.origin + path;
  const adsDenied = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  const REGULATED_AD_REGIONS = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH'];
  let saved = read();
  let pageOnly = false;
  let initialized = false;
  let loaded = false;
  let sent = false;
  let clarityStopped = false;
  let gdprApplies = null;
  let cmpSettled = !adsenseEnabled;
  let manualOpen = false;
  let cmpTimer;
  let expiry;
  window['ga-disable-' + ID] = true;
  function ensureGtag() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  }
  function settleCmp() {
    if (cmpSettled) return;
    cmpSettled = true;
    clearTimeout(cmpTimer);
    render();
  }
  if (production && !signal()) {
    const pvuvScript = document.createElement('script');
    pvuvScript.id = 'awesomerea-pvuv';
    pvuvScript.async = true;
    pvuvScript.src = 'https://www.pvuv.ai/f.js';
    pvuvScript.setAttribute('data-site', PVUV);
    pvuvScript.setAttribute('data-api', 'https://in.pvuv.ai');
    pvuvScript.setAttribute('data-cookieless', 'always');
    pvuvScript.setAttribute('data-sensors', 'off');
    pvuvScript.setAttribute('data-downloads', 'off');
    pvuvScript.setAttribute('data-exit-intent', 'off');
    pvuvScript.setAttribute('data-adguard', 'off');
    document.head.append(pvuvScript);
  }
  if (adsenseEnabled) {
    ensureGtag();
    // Google's certified CMP manages regional ad consent via TCF; never infer or overwrite it from local statistics choices.
    window.gtag_enable_tcf_support = true;
    window.gtag('consent', 'default', signal()
      ? { ...adsDenied, wait_for_update: 500 }
      : { ...adsDenied, region: REGULATED_AD_REGIONS, wait_for_update: 500 });
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      functionality_storage: 'granted',
      security_storage: 'granted',
    });
    cmpTimer = setTimeout(settleCmp, 1500);
    window.googlefc = window.googlefc || {};
    window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
    window.googlefc.callbackQueue.push({
      CONSENT_API_READY: () => {
        if (typeof window.__tcfapi !== 'function') { settleCmp(); return; }
        try {
          window.__tcfapi('addEventListener', 2, (data, success) => {
            if (!success || typeof data?.gdprApplies !== 'boolean') { settleCmp(); return; }
            gdprApplies = data.gdprApplies;
            cmpSettled = true;
            clearTimeout(cmpTimer);
            render();
          });
        } catch { settleCmp(); }
      },
    });
    const adScript = document.createElement('script');
    adScript.id = 'awesomerea-adsense';
    adScript.async = true;
    adScript.crossOrigin = 'anonymous';
    adScript.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE}`;
    adScript.addEventListener('error', settleCmp, { once: true });
    document.head.append(adScript);
  }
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
    const consentUpdate = value => adsenseEnabled ? { analytics_storage: value } : { analytics_storage: value, ...adsDenied };
    if (!enabled) {
      if (initialized) {
        window.gtag('consent', 'update', consentUpdate('denied'));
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
      ensureGtag();
      if (!adsenseEnabled) window.gtag('consent', 'default', { analytics_storage: 'denied', ...adsDenied });
      window.gtag('consent', 'update', consentUpdate('granted'));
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
      window.gtag('consent', 'update', consentUpdate('granted'));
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
    if (open) manualOpen = true;
    panel.hidden = !manualOpen && (!cmpSettled || saved !== null || signal() || gdprApplies === true);
    document.body.classList.toggle('analytics-open', !panel.hidden);
    accept.disabled = signal();
    status.textContent = signal() ? status.dataset.signal : (!production ? status.dataset.preview : '');
    settings.hidden = false;
    settings.textContent = allowed() ? settings.dataset.allowed : settings.dataset.off;
    if (adSettings) adSettings.hidden = gdprApplies !== true;
  }
  function choose(choice) {
    if (choice === 'accepted' && signal()) return;
    manualOpen = false;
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
  adSettings?.addEventListener('click', () => {
    window.googlefc = window.googlefc || {};
    window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
    window.googlefc.callbackQueue.push({
      CONSENT_API_READY: () => window.googlefc.showRevocationMessage?.(),
    });
  });
  document.addEventListener('click', trackOutbound);
  window.addEventListener('storage', event => {
    if (event.key === KEY || event.key === null) { pageOnly = false; refresh(); }
  });
  window.addEventListener('pageshow', refresh);
  window.addEventListener('focus', refresh);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  apply(); render();
})();
