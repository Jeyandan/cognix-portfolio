/**
 * Google Analytics 4 & Google Tag Manager integration helper.
 */
export const GA4_MEASUREMENT_ID = 'G-RYKEHSTXGR';
export const GTM_CONTAINER_ID = null;

function isDoNotTrackEnabled() {
  return navigator.doNotTrack === '1' || window.doNotTrack === '1';
}

export function trackEvent(eventName, params = {}) {
  if (typeof window.gtag !== 'function' || isDoNotTrackEnabled()) return;
  window.gtag('event', eventName, {
    page_path: window.location.pathname,
    ...params,
  });
}

export function initGoogleAnalytics() {
  if (window.__cognixGaInitialized || isDoNotTrackEnabled()) return;
  window.__cognixGaInitialized = true;

  if (GA4_MEASUREMENT_ID) {
    const existingScript = document.querySelector(
      `script[src*="googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}"]`
    );

    if (!existingScript) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
      document.head.appendChild(script);
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      function gtag() {
        window.dataLayer.push(arguments);
      };

    window.gtag('js', new Date());
    window.gtag('config', GA4_MEASUREMENT_ID, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      send_page_view: true,
    });
  }

  if (GTM_CONTAINER_ID) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`;
    document.head.appendChild(gtmScript);
  }

  bindInteractionTracking();
}

function bindInteractionTracking() {
  if (window.__cognixTrackingBound) return;
  window.__cognixTrackingBound = true;

  document.body.addEventListener('click', (e) => {
    const playLink = e.target.closest('a[href*="play.google.com/store/apps"]');
    if (playLink) {
      trackEvent('play_store_click', {
        link_url: playLink.href,
        link_text: playLink.textContent.trim(),
      });
      return;
    }

    const contactLink = e.target.closest('a[href*="wa.me"], a[href^="mailto:"], a[href^="tel:"]');
    if (contactLink) {
      const href = contactLink.getAttribute('href') || '';
      const method = href.includes('wa.me')
        ? 'whatsapp'
        : href.startsWith('mailto:')
          ? 'email'
          : 'phone';

      trackEvent('contact_click', {
        contact_method: method,
        link_url: href,
      });
      return;
    }

    const mobileDetailBtn = e.target.closest('[data-open-app]');
    if (mobileDetailBtn) {
      trackEvent('project_detail_view', {
        project_id: mobileDetailBtn.dataset.openApp,
        project_type: 'mobile_app',
      });
      return;
    }

    const webDetailBtn = e.target.closest('button[onclick^="openModal("]');
    if (webDetailBtn) {
      const match = (webDetailBtn.getAttribute('onclick') || '').match(/openModal\('([^']+)'\)/);
      if (match) {
        trackEvent('project_detail_view', {
          project_id: match[1],
          project_type: 'web_project',
        });
      }
    }
  });
}
