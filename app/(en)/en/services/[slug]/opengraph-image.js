import { ImageResponse } from 'next/og'
import { OgCard, ogSize } from '../../../../og-card'

export const alt = 'Digital Valencia services'
export const size = ogSize
export const contentType = 'image/png'

const CARDS = {
  "seo-valencia": {
    "title": "SEO service in Valencia",
    "kicker": "SEO · Service"
  },
  "technical-seo": {
    "title": "Technical SEO for your website",
    "kicker": "Technical SEO · Service"
  },
  "ai-seo-geo": {
    "title": "SEO for AI: get named by ChatGPT",
    "kicker": "SEO for AI (GEO) · Service"
  },
  "international-seo": {
    "title": "International and multilingual SEO",
    "kicker": "International SEO · Service"
  },
  "google-ads-valencia": {
    "title": "Google Ads in Valencia",
    "kicker": "Advertising · Service"
  },
  "web-analytics-valencia": {
    "title": "Web analytics: GA4 and Tag Manager",
    "kicker": "Analytics · Service"
  },
  "ai-consulting-valencia": {
    "title": "AI consulting in Valencia",
    "kicker": "AI consulting · Service"
  },
  "process-automation": {
    "title": "Process automation with AI",
    "kicker": "Automation · Service"
  },
  "custom-software-valencia": {
    "title": "Custom software in Valencia",
    "kicker": "Custom software · Service"
  },
  "local-seo-valencia": {
    "title": "Local SEO in Valencia",
    "kicker": "Local SEO · Service"
  },
  "web-design-valencia": {
    "title": "Web design in Valencia",
    "kicker": "Web design · Service"
  },
  "odoo-valencia": {
    "title": "Odoo setup and maintenance in Valencia",
    "kicker": "Odoo · Service"
  }
}

export default async function Image({ params }) {
  const { slug } = await params
  const c = CARDS[slug] || { title: 'SEO agency in Valencia', kicker: 'Services' }
  return new ImageResponse(<OgCard title={c.title} kicker={c.kicker} lang="en" />, { ...ogSize })
}
