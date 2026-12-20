export const metadataEs = {
  metadataBase: new URL('https://digitalvalencia.com'),
  title: {
    default: 'Digital Valencia: todo lo digital en Valencia, explicado y comparado',
    template: '%s | Digital Valencia',
  },
  description:
    'Agencia de marketing digital en Valencia: te ayudamos en la transformación digital de tu empresa con SEO, web, publicidad y analítica.',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    siteName: 'Digital Valencia',
    locale: 'es_ES',
  },
  twitter: { card: 'summary_large_image' },
  // Search-engine ownership verification (public codes, keep after launch)
  verification: { other: { 'msvalidate.01': 'E272FFC669ED9DC1DECA4D58A67CE372' } },
}


export const metadataEn = {
  ...metadataEs,
  title: {
    default: 'Digital Valencia: digital marketing and SEO agency in Valencia, Spain',
    template: '%s | Digital Valencia',
  },
  description:
    'Digital marketing agency in Valencia, Spain: SEO, SEO for AI, Google Ads and web analytics, with a free audit, a written plan and no lock-in.',
  openGraph: { type: 'website', siteName: 'Digital Valencia', locale: 'en_GB' },
  twitter: { card: 'summary_large_image' },
}
