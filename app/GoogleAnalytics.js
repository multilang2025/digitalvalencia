import Script from 'next/script'

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

// Only renders when the build was given a measurement ID (local/dev builds without the env var never load any tag).
// Google Analytics is not downloaded at all until the visitor accepts: this only defines window.loadAnalytics(),
// which ConsentBanner calls on acceptance (and on later visits by someone who accepted). Saves about 180 KB on phones.
// Advertising storage stays denied (Consent Mode v2).
export default function GoogleAnalytics() {
  if (!GA_ID) return null

  return (
    <Script id="analytics-loader" strategy="beforeInteractive">
      {`
        window.dataLayer = window.dataLayer || [];
        window.gtag = function(){ window.dataLayer.push(arguments); };
        window.gtag('consent', 'default', {
          analytics_storage: 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied'
        });
        window.loadAnalytics = function(){
          if (window.analyticsLoaded) return;
          window.analyticsLoaded = true;
          window.gtag('js', new Date());
          window.gtag('config', '${GA_ID}');
          var s = document.createElement('script');
          s.async = true;
          s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
          document.head.appendChild(s);
        };
      `}
    </Script>
  )
}
