export const metadataEs = {
  metadataBase: new URL('https://digitalvalencia.com'),
  title: {
    default: 'Digital Valencia: agencia de marketing digital en Valencia',
    template: '%s | Digital Valencia',
  },
  description:
    'Agencia de marketing digital en Valencia: SEO, web, publicidad y analítica para la transformación digital de tu empresa.',
  // Lets Google show full snippets and large images, in classic results and in AI answers.
  robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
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
