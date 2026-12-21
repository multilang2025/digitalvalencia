import Script from 'next/script'

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

// Only renders when the build was given a measurement ID (local/dev builds without
// the env var never load any tag). Consent Mode v2 default (both denied) is set in
// an inline script that runs before gtag.js itself, so no analytics_storage write
// happens until ConsentBanner calls gtag('consent','update', ...).
// gtag.js itself waits until the page has loaded (lazyOnload): it blocked the main thread for ~420 ms on phones.
// Calls made before it arrives are kept in dataLayer and replayed.
export default function GoogleAnalytics() {
  if (!GA_ID) return null

  return (
    <>
      <Script id="consent-mode-default" strategy="beforeInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){ window.dataLayer.push(arguments); }
          gtag('consent', 'default', {
            analytics_storage: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
          });
          window.gtag = gtag;
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="lazyOnload"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.gtag('js', new Date());
          window.gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  )
}
