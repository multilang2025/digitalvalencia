// Real pricing data for digitalvalencia.com.
// SEO monthly "desde" tariffs: given by Mike Bastin on 2026-12-20 (300, 600 and 1,200 EUR per month). Change them here only.
// Website ranges are MARKET ranges published by third parties in Spain, not a Digital Valencia tariffs. Each row names its source; re-check every quarter.
export const SEO_FROM = [300, 600, 1200]

export const WEB_MARKET = [
  { es: 'Landing page', en: 'Landing page', from: 300, to: 800, src: 'appypie' },
  { es: 'Web corporativa', en: 'Corporate website', from: 800, to: 1500, src: 'appypie' },
  { es: 'Web corporativa personalizada', en: 'Custom corporate website', from: 1500, to: 4000, src: 'consumoteca' },
  { es: 'Tienda online sencilla', en: 'Simple online shop', from: 1200, to: 2000, src: 'appypie' },
  { es: 'Proyecto a medida', en: 'Bespoke project', from: 3000, to: null, src: 'appypie' },
]

export const SOURCES = {
  appypie: {
    url: 'https://www.appypie.com/es/?p=2729867',
    es: 'Appy Pie, precios de España leídos el 29/10/2026',
    en: 'Appy Pie, Spanish prices read on 29 Oct 2026',
  },
  consumoteca: {
    url: 'https://www.consumoteca.com/software/cuanto-cuesta-una-pagina-web-para-un-negocio-en-2027-precios-orientativos/',
    es: 'Consumoteca, 17/12/2026',
    en: 'Consumoteca, 17 Dec 2026',
  },
}

// es-ES style: 1.200 €
export const eur = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €'
// en style: €1,200
export const eurEn = (n) => '€' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
