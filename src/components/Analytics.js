/**
 * Google Analytics 4 & Google Tag Manager integration helper.
 * Replace null values with your actual IDs when ready:
 * - GA4_MEASUREMENT_ID: e.g. 'G-XXXXXXXXXX'
 * - GTM_CONTAINER_ID: e.g. 'GTM-XXXXXXX'
 */
export const GA4_MEASUREMENT_ID = null;
export const GTM_CONTAINER_ID = null;

export function initGoogleAnalytics() {
  if (GA4_MEASUREMENT_ID) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    gtag('js', new Date());
    gtag('config', GA4_MEASUREMENT_ID);
  }

  if (GTM_CONTAINER_ID) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`;
    document.head.appendChild(gtmScript);
  }
}
