// Guides of the topical cluster (docs/10-cluster-plan.md, cluster D). Facts come from Google's own documentation (checked 2026-12-20);
// every fact that depends on it carries its source link. Voice: client first, second person (docs/12-editorial-style.md).
// Shape per language: path, title, description, h1, answer, sections [{h2, intro?, items?: [[term, text]], steps?: [string], source?: [label, url], note?}],
// mistakes, faq, related [[href, label, desc]], service [href, label].
const SRC = {
  local: 'https://support.google.com/business/answer/7091',
  vitals: 'https://web.dev/articles/vitals',
  ga4: 'https://support.google.com/analytics/answer/9304153',
  keyEvents: 'https://support.google.com/analytics/answer/9267568',
}

export const GUIDES = {
  'seo-local': {
    es: {
      path: '/guias/seo/seo-local/',
      title: 'SEO local: cómo aparecer cuando te buscan cerca',
      description: 'Qué es el SEO local, cómo decide Google el orden de los negocios cercanos y qué puedes hacer tú para aparecer antes en Valencia.',
      h1: 'SEO local: cómo aparecer cuando tus clientes te buscan cerca',
      answer: '¿Tus clientes buscan en Google lo que vendes y aparecen otros negocios de Valencia antes que el tuyo? El SEO local trabaja tu ficha de Google Business Profile, tus reseñas y tus páginas por servicio y zona para que tu negocio salga en esas búsquedas cercanas.',
      sections: [
        { h2: 'Cómo decide Google qué negocio mostrar primero', intro: 'Google explica que los resultados locales se basan en tres factores:', items: [['Relevancia', 'cuánto encaja tu ficha con lo que busca la persona.'], ['Distancia', 'a qué distancia está tu negocio de quien busca.'], ['Prominencia', 'lo conocido que es tu negocio, por ejemplo por los sitios web que lo enlazan y el número de reseñas.']], source: ['Google Business Profile: mejorar el posicionamiento local', SRC.local], note: 'Google indica también que no existe forma de pedir ni de pagar un mejor posicionamiento local.' },
        { h2: 'Qué puedes hacer tú para subir en los resultados locales', steps: ['Verifica tu negocio, para que Google sepa que estás autorizado a representarlo.', 'Mantén tus datos completos y exactos: dirección si los clientes pueden visitarte, horarios (también los especiales), categoría y atributos.', 'Responde a las reseñas y trabaja para conseguir más.', 'Añade fotos y vídeos de lo que ofreces.', 'Crea en tu web una página por servicio y zona, con el mismo nombre, dirección y teléfono que en tu ficha.'], source: ['Google Business Profile: consejos de Google', SRC.local] },
      ],
      mistakes: ['Dejar la ficha sin verificar.', 'Horarios o teléfono desactualizados.', 'No responder a las reseñas.', 'Una sola página de servicios para toda la ciudad, sin páginas por servicio y zona.'],
      faq: [
        ['¿Puedo pagar para salir primero en los resultados locales?', 'No. Google indica que no hay forma de pedir ni de pagar un mejor posicionamiento local.'],
        ['¿Qué diferencia hay entre SEO local y SEO general?', 'El SEO local trabaja la ficha de Google Business Profile, las reseñas y las páginas por servicio y zona, para aparecer cuando tu cliente busca cerca de ti; el SEO general trabaja la visibilidad de tu web en todas las búsquedas.'],
        ['¿Por dónde empiezo?', 'Por verificar tu ficha y completarla. Es la base sobre la que se apoyan las reseñas y las páginas locales.'],
      ],
      related: [['/guias/seo/google-business-profile/', 'Google Business Profile: optimiza tu ficha', 'Paso a paso, con las recomendaciones de Google.'], ['/servicios/seo-valencia/', 'Servicio de SEO en Valencia', 'SEO local, técnico y de contenidos, con informe mensual.'], ['/precios/precio-pagina-web-valencia/', 'Precios de SEO y de páginas web', 'SEO mensual desde 300 €.']],
      service: ['/servicios/seo-valencia/', 'Ver el servicio de SEO'],
    },
    en: {
      path: '/en/guides/seo/local-seo/',
      title: 'Local SEO: how to show up when customers search nearby',
      description: 'What local SEO is, how Google orders nearby businesses and what you can do to rank higher in Valencia.',
      h1: 'Local SEO: how to show up when your customers search nearby',
      answer: 'Do your customers search Google for what you sell and see other Valencia businesses before yours? Local SEO works on your Google Business Profile, your reviews and your service-and-area pages so your business shows up in those nearby searches.',
      sections: [
        { h2: 'How Google decides which business to show first', intro: 'Google explains that local results are based on three factors:', items: [['Relevance', 'how well your profile matches what the person is searching for.'], ['Distance', 'how far your business is from the person searching.'], ['Prominence', 'how well known your business is, for example from the websites that link to it and the number of reviews.']], source: ['Google Business Profile: improve your local ranking', SRC.local], note: 'Google also states that there is no way to request or pay for a better local ranking.' },
        { h2: 'What you can do to rank higher in local results', steps: ['Verify your business, so Google knows you are authorised to represent it.', 'Keep your details complete and accurate: address if customers can visit you, hours (including special hours), category and attributes.', 'Respond to reviews and work to get more.', 'Add photos and videos of what you offer.', 'Create a page per service and area on your website, with the same name, address and phone number as your profile.'], source: ['Google Business Profile: Google\'s tips', SRC.local] },
      ],
      mistakes: ['Leaving the profile unverified.', 'Out-of-date hours or phone number.', 'Not responding to reviews.', 'A single services page for the whole city, with no service-and-area pages.'],
      faq: [
        ['Can I pay to rank first in local results?', 'No. Google states that there is no way to request or pay for a better local ranking.'],
        ['What is the difference between local SEO and general SEO?', 'Local SEO works on the Google Business Profile, reviews and service-and-area pages, so you appear when your customer searches near you; general SEO works on your website\'s visibility across all searches.'],
        ['Where do I start?', 'By verifying your profile and completing it. It is the base that reviews and local pages build on.'],
      ],
      related: [['/en/guides/seo/google-business-profile/', 'Google Business Profile: optimise your listing', 'Step by step, with Google\'s own recommendations.'], ['/en/services/seo-valencia/', 'SEO service in Valencia', 'Local, technical and content SEO, with a monthly report.'], ['/en/pricing/website-cost-valencia/', 'SEO and website prices', 'Monthly SEO from €300.']],
      service: ['/en/services/seo-valencia/', 'See the SEO service'],
    },
  },

  'google-business-profile': {
    es: {
      path: '/guias/seo/google-business-profile/',
      title: 'Google Business Profile: cómo optimizar tu ficha',
      description: 'Pasos para optimizar tu ficha de Google Business Profile según las recomendaciones de Google: verificación, datos, reseñas y fotos.',
      h1: 'Google Business Profile: cómo optimizar tu ficha paso a paso',
      answer: '¿Tu ficha de Google no te trae llamadas ni visitas? Según Google, lo que más ayuda a aparecer mejor en los resultados locales es verificarla, mantener sus datos completos y exactos, responder a las reseñas y añadir fotos y vídeos.',
      sections: [
        { h2: 'Los cinco pasos que recomienda Google', steps: ['Verifica tu negocio, para que Google sepa que estás autorizado a representarlo.', 'Completa y mantén al día los datos: dirección (si los clientes pueden visitarte), horarios incluidos los especiales, categoría y atributos como parking o wifi.', 'Responde a las reseñas y trabaja para conseguir más.', 'Añade fotos y vídeos de lo que ofreces.', 'Si eres un comercio en un país o región compatible, añade tus productos en tienda.'], source: ['Google: mejorar el posicionamiento local', SRC.local] },
        { h2: 'Por qué importan la ficha y las reseñas', intro: 'La prominencia de tu negocio, uno de los tres factores del posicionamiento local, depende en parte de cuántas reseñas tiene y de cuántos sitios web lo enlazan.', source: ['Google: factores del posicionamiento local', SRC.local] },
      ],
      mistakes: ['Cambiar de horario sin actualizar la ficha.', 'Elegir una categoría que no describe tu negocio.', 'Subir pocas fotos o fotos que no se parecen a tu negocio.', 'Dejar reseñas sin responder.'],
      faq: [
        ['¿Por qué tengo que verificar mi negocio?', 'Para que Google sepa que estás autorizado a representarlo. Es el primer paso que recomienda Google.'],
        ['¿Las reseñas influyen en mi posición?', 'Sí: Google cita el número de reseñas como parte de la prominencia del negocio, uno de los tres factores del posicionamiento local.'],
        ['¿Se puede pagar para subir en los resultados locales?', 'No. Google indica que no hay forma de pedir ni de pagar un mejor posicionamiento local.'],
      ],
      related: [['/guias/seo/seo-local/', 'SEO local: cómo aparecer cuando te buscan cerca', 'Los tres factores y cómo trabajarlos.'], ['/servicios/seo-valencia/', 'Servicio de SEO en Valencia', 'Ficha de Google, reseñas y páginas por servicio y zona.'], ['/precios/precio-pagina-web-valencia/', 'Precios de SEO y de páginas web', 'SEO mensual desde 300 €.']],
      service: ['/servicios/seo-valencia/', 'Ver el servicio de SEO'],
    },
    en: {
      path: '/en/guides/seo/google-business-profile/',
      title: 'Google Business Profile: how to optimise your listing',
      description: 'Steps to optimise your Google Business Profile following Google\'s recommendations: verification, details, reviews and photos.',
      h1: 'Google Business Profile: how to optimise your listing step by step',
      answer: 'Is your Google listing not bringing calls or visits? According to Google, what helps most to rank better in local results is verifying it, keeping its details complete and accurate, responding to reviews and adding photos and videos.',
      sections: [
        { h2: 'The five steps Google recommends', steps: ['Verify your business, so Google knows you are authorised to represent it.', 'Complete and keep up to date your details: address (if customers can visit you), hours including special hours, category and attributes such as parking or Wi-Fi.', 'Respond to reviews and work to get more.', 'Add photos and videos of what you offer.', 'If you are a shop in an eligible country or region, add your in-store products.'], source: ['Google: improve your local ranking', SRC.local] },
        { h2: 'Why your profile and reviews matter', intro: 'Your business\'s prominence, one of the three local ranking factors, depends in part on how many reviews it has and how many websites link to it.', source: ['Google: local ranking factors', SRC.local] },
      ],
      mistakes: ['Changing your hours without updating the profile.', 'Choosing a category that does not describe your business.', 'Uploading few photos, or photos that do not look like your business.', 'Leaving reviews unanswered.'],
      faq: [
        ['Why do I have to verify my business?', 'So Google knows you are authorised to represent it. It is the first step Google recommends.'],
        ['Do reviews affect my ranking?', 'Yes: Google cites the number of reviews as part of a business\'s prominence, one of the three local ranking factors.'],
        ['Can I pay to move up in local results?', 'No. Google states that there is no way to request or pay for a better local ranking.'],
      ],
      related: [['/en/guides/seo/local-seo/', 'Local SEO: how to show up when customers search nearby', 'The three factors and how to work on them.'], ['/en/services/seo-valencia/', 'SEO service in Valencia', 'Google profile, reviews and service-and-area pages.'], ['/en/pricing/website-cost-valencia/', 'SEO and website prices', 'Monthly SEO from €300.']],
      service: ['/en/services/seo-valencia/', 'See the SEO service'],
    },
  },

  'core-web-vitals': {
    es: {
      path: '/guias/web/core-web-vitals/',
      title: 'Core Web Vitals: qué son y qué valores debe tener tu web',
      description: 'Los tres Core Web Vitals (LCP, INP y CLS), qué mide cada uno y los valores que Google considera buenos.',
      h1: 'Core Web Vitals: qué son y qué valores debe tener tu web',
      answer: '¿Tu web tarda en cargar, tarda en responder a un clic o se mueve mientras la lees? Los Core Web Vitals miden justo eso con tres métricas: LCP (carga), INP (respuesta) y CLS (estabilidad visual).',
      sections: [
        { h2: 'Los tres valores y cuándo se consideran buenos', intro: 'Según Google, una buena experiencia cumple estos valores, medidos en el percentil 75 de las cargas de página, en móvil y en escritorio:', items: [['LCP (Largest Contentful Paint)', 'mide la carga: debe ocurrir en los primeros 2,5 segundos desde que la página empieza a cargar.'], ['INP (Interaction to Next Paint)', 'mide la respuesta a las interacciones: 200 milisegundos o menos.'], ['CLS (Cumulative Layout Shift)', 'mide la estabilidad visual: 0,1 o menos.']], source: ['web.dev: Core Web Vitals', SRC.vitals] },
        { h2: 'Cómo revisar tu web', steps: ['Mide tus tres valores con una herramienta de Google como PageSpeed Insights.', 'Empieza por el valor que no llega al umbral bueno.', 'Corrige primero lo que más pesa: imágenes sin optimizar y scripts de terceros que se acumulan en la página.', 'Vuelve a medir una vez publicados los cambios.'] },
      ],
      mistakes: ['Medir solo en tu ordenador y no en móvil.', 'Añadir etiquetas y scripts de terceros sin revisar su peso.', 'Subir imágenes sin reducir su tamaño.', 'No volver a medir después de cada cambio.'],
      faq: [
        ['¿Qué son los Core Web Vitals?', 'Tres métricas de Google sobre la experiencia de uso de una página: LCP (carga), INP (respuesta) y CLS (estabilidad visual).'],
        ['¿Qué valores se consideran buenos?', 'LCP dentro de 2,5 segundos, INP de 200 milisegundos o menos y CLS de 0,1 o menos, en el percentil 75.'],
        ['¿Quién los corrige?', 'Parte de las correcciones son de la web (imágenes, código) y parte de los scripts que cargas. Se incluyen en una auditoría de SEO técnico.'],
      ],
      related: [['/servicios/seo-tecnico/', 'Servicio de SEO técnico', 'Rastreo, indexación, velocidad y datos estructurados.'], ['/guias/analitica-web/google-tag-manager/', 'Google Tag Manager', 'Revisa las etiquetas que cargan en tu web.'], ['/precios/precio-pagina-web-valencia/', 'Precios de SEO y de páginas web', 'SEO mensual desde 300 €.']],
      service: ['/servicios/seo-tecnico/', 'Ver el servicio de SEO técnico'],
    },
    en: {
      path: '/en/guides/web/core-web-vitals/',
      title: 'Core Web Vitals: what they are and what values to aim for',
      description: 'The three Core Web Vitals (LCP, INP and CLS), what each one measures and the values Google considers good.',
      h1: 'Core Web Vitals: what they are and what values your website should have',
      answer: 'Is your website slow to load, slow to respond to a click or does it jump around while you read? Core Web Vitals measure exactly that with three metrics: LCP (loading), INP (responsiveness) and CLS (visual stability).',
      sections: [
        { h2: 'The three values and when they count as good', intro: 'According to Google, a good experience meets these values, measured at the 75th percentile of page loads, across mobile and desktop:', items: [['LCP (Largest Contentful Paint)', 'measures loading: it should happen within 2.5 seconds of the page starting to load.'], ['INP (Interaction to Next Paint)', 'measures responsiveness to interactions: 200 milliseconds or less.'], ['CLS (Cumulative Layout Shift)', 'measures visual stability: 0.1 or less.']], source: ['web.dev: Core Web Vitals', SRC.vitals] },
        { h2: 'How to review your website', steps: ['Measure your three values with a Google tool such as PageSpeed Insights.', 'Start with the value that does not reach the good threshold.', 'Fix what weighs most first: unoptimised images and third-party scripts that pile up on the page.', 'Measure again once the changes are live.'] },
      ],
      mistakes: ['Measuring only on your computer and not on mobile.', 'Adding third-party tags and scripts without checking their weight.', 'Uploading images without reducing their size.', 'Not measuring again after each change.'],
      faq: [
        ['What are Core Web Vitals?', 'Three Google metrics about a page\'s user experience: LCP (loading), INP (responsiveness) and CLS (visual stability).'],
        ['Which values count as good?', 'LCP within 2.5 seconds, INP of 200 milliseconds or less and CLS of 0.1 or less, at the 75th percentile.'],
        ['Who fixes them?', 'Part of the fixes are on the website itself (images, code) and part on the scripts you load. They are covered in a technical SEO audit.'],
      ],
      related: [['/en/services/technical-seo/', 'Technical SEO service', 'Crawling, indexing, speed and structured data.'], ['/en/guides/web-analytics/google-tag-manager/', 'Google Tag Manager', 'Review the tags that load on your website.'], ['/en/pricing/website-cost-valencia/', 'SEO and website prices', 'Monthly SEO from €300.']],
      service: ['/en/services/technical-seo/', 'See the technical SEO service'],
    },
  },

  ga4: {
    es: {
      path: '/guias/analitica-web/ga4/',
      title: 'Configurar Google Analytics 4: pasos para tu web',
      description: 'Cómo configurar Google Analytics 4 en tu web según Google: cuenta, propiedad, flujo de datos, etiqueta de Google y eventos clave.',
      h1: 'Configurar Google Analytics 4 en tu web: pasos y errores a evitar',
      answer: '¿No sabes de dónde vienen tus visitas y tus consultas? Google Analytics 4 te lo dice, y se configura en cuatro pasos: crear la cuenta, crear la propiedad, añadir un flujo de datos web e instalar la etiqueta de Google.',
      sections: [
        { h2: 'Los cuatro pasos que indica Google', steps: ['Crea una cuenta de Analytics (opcional si ya tienes una).', 'Crea una propiedad: nombre, zona horaria y moneda de los informes, y datos sobre tu sector, tamaño y uso previsto.', 'Añade un flujo de datos: para una web, escribe su URL y un nombre para el flujo.', 'Instala la etiqueta de Google: con el campo de tu gestor de contenidos, pegándola en el HTML de la web, justo después de <head> en cada página, o con Google Tag Manager.'], source: ['Google Analytics: configurar Analytics para una web', SRC.ga4], note: 'Al crear un flujo web, Google recomienda activar la medición mejorada: recoge automáticamente las páginas vistas y otros eventos.' },
        { h2: 'Mide lo que importa con eventos clave', intro: 'Un evento clave es un evento que mide una acción especialmente importante para el éxito de tu negocio, como enviar un formulario. Cuando alguien lo realiza, Analytics lo registra y lo muestra en tus informes, y cualquier evento que recojas puede convertirse en evento clave.', source: ['Google Analytics: eventos clave', SRC.keyEvents] },
      ],
      mistakes: ['Instalar GA4 dos veces, en el código y en Tag Manager.', 'No definir ningún evento clave y mirar solo las visitas.', 'Medir clics en lugar de envíos reales de formulario.', 'Cargar la etiqueta antes de que el usuario dé su consentimiento.'],
      faq: [
        ['¿Puedo instalar GA4 con Google Tag Manager?', 'Sí. Google indica que, para la recogida básica de datos, puedes añadir la etiqueta de configuración de Google Analytics a través de Google Tag Manager.'],
        ['¿Qué es un evento clave?', 'Un evento que mide una acción importante para tu negocio, como un formulario enviado. Cualquier evento que recojas puede marcarse como evento clave.'],
        ['¿Qué tengo que activar al crear el flujo web?', 'La medición mejorada, que Google recomienda: recoge automáticamente las páginas vistas y otros eventos.'],
      ],
      related: [['/guias/analitica-web/google-tag-manager/', 'Google Tag Manager: qué es y cómo configurarlo', 'Instala GA4 y gestiona tus etiquetas.'], ['/servicios/analitica-web-valencia/', 'Servicio de analítica web', 'GA4, Tag Manager y conversiones medidas hasta tu CRM.'], ['/guias/publicidad/google-ads/', 'Google Ads para negocios de Valencia', 'Mide conversiones reales antes de pujar.']],
      service: ['/servicios/analitica-web-valencia/', 'Ver el servicio de analítica web'],
    },
    en: {
      path: '/en/guides/web-analytics/ga4/',
      title: 'Set up Google Analytics 4: steps for your website',
      description: 'How to set up Google Analytics 4 on your website according to Google: account, property, data stream, Google tag and key events.',
      h1: 'Set up Google Analytics 4 on your website: steps and mistakes to avoid',
      answer: 'Not sure where your visits and enquiries come from? Google Analytics 4 tells you, and it is set up in four steps: create the account, create the property, add a web data stream and install the Google tag.',
      sections: [
        { h2: 'The four steps Google lists', steps: ['Create an Analytics account (optional if you already have one).', 'Create a property: name, reporting time zone and currency, and details about your industry, size and intended use.', 'Add a data stream: for a website, enter its URL and a name for the stream.', 'Install the Google tag: in your CMS field, by pasting it into the site\'s HTML, right after <head> on every page, or with Google Tag Manager.'], source: ['Google Analytics: set up Analytics for a website', SRC.ga4], note: 'When creating a web stream, Google recommends turning on enhanced measurement: it automatically collects page views and other events.' },
        { h2: 'Measure what matters with key events', intro: 'A key event is an event that measures an action particularly important to your business\'s success, such as submitting a form. When someone does it, Analytics records it and shows it in your reports, and any event you collect can become a key event.', source: ['Google Analytics: key events', SRC.keyEvents] },
      ],
      mistakes: ['Installing GA4 twice, in the code and in Tag Manager.', 'Defining no key events and looking only at visits.', 'Measuring clicks instead of real form submissions.', 'Loading the tag before the user gives consent.'],
      faq: [
        ['Can I install GA4 with Google Tag Manager?', 'Yes. Google states that, for basic data collection, you can add the Google Analytics configuration tag through Google Tag Manager.'],
        ['What is a key event?', 'An event that measures an action important to your business, such as a submitted form. Any event you collect can be marked as a key event.'],
        ['What should I turn on when creating the web stream?', 'Enhanced measurement, which Google recommends: it automatically collects page views and other events.'],
      ],
      related: [['/en/guides/web-analytics/google-tag-manager/', 'Google Tag Manager: what it is and how to set it up', 'Install GA4 and manage your tags.'], ['/en/services/web-analytics-valencia/', 'Web analytics service', 'GA4, Tag Manager and conversions measured through to your CRM.'], ['/en/guides/advertising/google-ads/', 'Google Ads for businesses in Valencia', 'Measure real conversions before bidding.']],
      service: ['/en/services/web-analytics-valencia/', 'See the web analytics service'],
    },
  },
}

export const GUIDE_KEYS = Object.keys(GUIDES)
