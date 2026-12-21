// Real service content for digitalvalencia.com.
// Source of truth for what we offer: mikebastin.com/services/* (checked 2026-12-20). Do not add claims, figures or
// results that are not on those pages or confirmed by Mike. Prices are NOT published yet: Mike must supply "desde" tariffs.
// Keyword data: Ahrefs, Spain, 2026-12-20 (see docs/10-cluster-plan.md).

export const CASES = [
  {
    name: 'Bufete de abogados de Valencia',
    text: 'Web en cuatro idiomas con campañas de búsqueda separadas por idioma y SEO por mercado. Recibe consultas regulares desde búsquedas comerciales y aparece citado en AI Overviews, AI Mode y Perplexity.',
  },
  {
    name: 'Century 21 Perdomo',
    text: 'Inmobiliaria dominicana con web en cuatro idiomas, construida con WordPress headless, WPML y WooCommerce.',
  },
  {
    name: 'BeTranslated',
    text: 'Diez dominios por país con posicionamientos orgánicos consistentes en varios mercados europeos.',
  },
  {
    name: 'ValenciaMove',
    text: 'Web de relocation para quienes se mudan a Valencia, en cinco idiomas.',
  },
]

// Shared way of working (same on every service page).
export const WAY_OF_WORKING = [
  ['search', 'Auditoría gratuita de 20 minutos', 'Ves dónde están las mayores ganancias en tu situación, sin compromiso.'],
  ['doc', 'Alcance por escrito', 'Recibes un documento con páginas, entregables y quién hace cada cosa, ordenado por valor.'],
  ['check', 'Ejecución', 'Se empieza por lo que más valor aporta y cada cambio se comprueba una vez publicado.'],
  ['cal', 'Informe mensual', 'Cada mes recibes un informe con lo hecho, los resultados y lo siguiente.'],
  ['send', 'Mes a mes', 'Sin permanencia: cualquiera de las dos partes puede terminar con 30 días de preaviso.'],
]

export const SERVICES = [
  {
    slug: 'seo-valencia',
    short: 'SEO',
    mainKeyword: 'servicio seo valencia',  // the head term 'agencia seo valencia' belongs to the home page
    title: 'Servicio de SEO en Valencia: local, técnico y contenidos',
    description:
      'Servicio mensual de SEO en Valencia: SEO local, técnico y de contenidos, con plan por escrito, informe mensual y sin permanencia. Empiezas con una auditoría gratuita.',
    h1: 'Servicio de SEO en Valencia',
    card: '¿Tu web no te trae consultas desde Google? Un plan por escrito, informe mensual y sin permanencia.',
    answer: [
      '¿Tu web no te trae las consultas que esperas desde Google? Con una auditoría gratuita de 20 minutos ves dónde están las mayores ganancias, recibes por escrito qué se va a hacer y trabajas mes a mes, sin permanencia: puedes terminar con 30 días de preaviso.',
      'Cada mes recibes un informe con posiciones, respuestas de IA que te citan y consultas recibidas.',
    ],
    forWho:
      'Empresas de Valencia y alrededores que quieren que su web genere consultas desde Google y desde asistentes de IA, y que prefieren un plan claro y medible antes que promesas.',
    includes: [
      ['Auditoría y plan', 'Revisamos tu web, tu visibilidad en Google y en asistentes de IA, y te entregamos un plan por escrito ordenado por valor.'],
      ['Palabras clave por intención', 'Investigamos qué busca tu cliente en cada fase, con foco en búsquedas comerciales y locales.'],
      ['SEO técnico', 'Rastreo, indexación, velocidad, redirecciones, sitemaps y datos estructurados corregidos y verificados.'],
      ['Contenidos', 'Páginas de servicio y artículos escritos para responder a lo que busca tu cliente.'],
      ['SEO local', 'Ficha de Google Business Profile, reseñas y citaciones locales, y páginas por servicio y zona cuando aplica.'],
      ['Seguimiento en IA', 'Medimos si ChatGPT, Claude, Perplexity y los AI Overviews de Google te citan, y qué consultas generan.'],
    ],
    deliverables: [
      'Informe de auditoría con las correcciones ordenadas por valor',
      'Alcance por escrito con páginas, entregables y responsables',
      'Mapa de palabras clave y páginas',
      'Informe mensual de posiciones, respuestas de IA y consultas',
    ],
    faq: [
      ['¿Cuánto tarda el SEO en dar resultados?', 'Habitualmente entre 3 y 6 meses para ver tendencia, según la competencia y el estado de la web. Lo primero que verás es el orden de las correcciones y el informe mensual.'],
      ['¿Cuánto cuesta el SEO?', 'Depende del alcance: páginas, mercados y trabajo técnico. Lo fijamos por escrito después de la auditoría gratuita, y trabajamos mes a mes con 30 días de preaviso.'],
      ['¿Hay permanencia?', 'No. El trabajo es mes a mes y cualquiera de las dos partes puede terminarlo con 30 días de preaviso.'],
      ['¿En qué se diferencia el SEO local del SEO general?', 'El SEO local trabaja la ficha de Google Business Profile, las reseñas, las citaciones locales y las páginas por servicio y zona, para aparecer cuando tu cliente busca cerca de ti.'],
      ['¿Trabajáis también la visibilidad en ChatGPT y Google AI?', 'Sí. Es parte del seguimiento mensual y tiene su propio servicio: SEO para IA (GEO).'],
    ],
    related: ['seo-tecnico', 'seo-para-ia-geo', 'google-ads-valencia'],
    ctaService: 'seo',
    ctaLabel: 'Pedir la auditoría SEO gratuita',
  },
  {
    slug: 'seo-tecnico',
    short: 'SEO técnico',
    mainKeyword: 'seo técnico',
    title: 'SEO técnico: auditoría y correcciones para tu web',
    description:
      'SEO técnico en Valencia: auditoría escrita, correcciones en WordPress, Shopify o Webflow, migraciones con redirecciones verificadas y monitorización mensual.',
    h1: 'SEO técnico: auditamos, corregimos y vigilamos tu web',
    card: 'Si Google no rastrea ni entiende bien tu web, no te encuentra: recibes las correcciones hechas y verificadas.',
    answer: [
      'Si Google no puede rastrear, indexar y entender tu web, tus páginas no aparecen por buenas que sean. Recibes una auditoría escrita con las correcciones ordenadas por valor, aplicadas directamente en tu web (o entregadas a tu equipo de desarrollo) y comprobadas una vez publicadas.',
    ],
    forWho:
      'Webs que no rinden como deberían, empresas que van a cambiar de plataforma, dominio o URLs, y negocios con una web en varios idiomas que quieren que cada versión funcione.',
    includes: [
      ['Auditoría escrita', 'Hreflang, canónicas, redirecciones, sitemaps, indexación, velocidad y datos estructurados, revisados en Search Console y con un rastreo completo del sitio.'],
      ['Correcciones hechas', 'Las aplicamos en WordPress (con WPML, Polylang, TranslatePress o Weglot), Shopify o Webflow, o las pasamos a tu equipo de desarrollo, y comprobamos cada cambio.'],
      ['Monitorización mensual', 'Rastreo, indexación y posiciones vigilados cada mes, con un informe por idioma si tu web tiene varios.'],
      ['Migraciones', 'Cambio de plataforma, dominio o URLs: cada dirección antigua se asigna a la nueva y las redirecciones se comprueban antes y después del lanzamiento.'],
    ],
    deliverables: [
      'Auditoría escrita con cada corrección ordenada por valor',
      'Correcciones aplicadas y verificadas una vez publicadas',
      'Plan de migración con mapa de redirecciones, si cambias de plataforma, dominio o URLs',
      'Informe mensual de rastreo, indexación y posiciones',
    ],
    faq: [
      ['¿Qué es el SEO técnico?', 'Es el trabajo sobre la parte técnica de una web (rastreo, indexación, velocidad, redirecciones, datos estructurados) para que los buscadores puedan leerla bien.'],
      ['¿Hacéis las correcciones o solo la auditoría?', 'Las dos cosas. Las aplicamos directamente en tu web o las pasamos por escrito a tu equipo de desarrollo, según prefieras.'],
      ['¿Con qué plataformas trabajáis?', 'WordPress (con WPML, Polylang, TranslatePress o Weglot), Shopify y Webflow.'],
      ['Voy a cambiar de web o de dominio: ¿cómo evito perder posiciones?', 'Asignamos cada URL antigua a su nueva dirección y comprobamos las redirecciones antes y después del lanzamiento.'],
    ],
    related: ['seo-valencia', 'analitica-web-valencia', 'seo-internacional'],
    ctaService: 'seo',
    ctaLabel: 'Pedir una auditoría técnica gratuita',
  },
  {
    slug: 'seo-para-ia-geo',
    short: 'SEO para IA (GEO)',
    mainKeyword: 'posicionamiento en chatgpt',
    title: 'SEO para IA (GEO): aparece en ChatGPT y Google AI',
    description:
      'Posicionamiento en ChatGPT, Perplexity y Google AI Overviews: auditoría GEO gratuita, páginas reescritas para ser citadas y seguimiento mensual de citas.',
    h1: 'SEO para IA (GEO): que ChatGPT, Perplexity y Google te citen',
    card: '¿Tus clientes preguntan a la IA y no te nombra? Páginas pensadas para que ChatGPT, Perplexity y los AI Overviews te citen.',
    answer: [
      '¿Tus clientes preguntan a ChatGPT o a Google AI y no te nombran? El SEO para IA, o GEO (optimización para motores generativos), prepara tus páginas para que ChatGPT, Perplexity y los AI Overviews de Google te nombren cuando alguien pregunta por lo que vendes, sin perder tus posiciones en Google.',
      'Empiezas con una auditoría GEO gratuita: qué preguntas de tus clientes responden hoy las IA, qué fuentes citan y dónde podrían incluirse tus páginas.',
    ],
    forWho:
      'Empresas que quieren ser nombradas en las respuestas de IA en el idioma de sus clientes: servicios profesionales, inmobiliarias, comercio y empresas B2B.',
    includes: [
      ['Auditoría GEO', 'Qué preguntas de tus compradores responden las IA, qué fuentes citan y dónde tus páginas pueden entrar.'],
      ['Páginas reescritas', 'Afirmaciones claras y citables, autores con nombre y fecha de actualización visible.'],
      ['Nombres coherentes', 'Tu empresa, tus servicios y tus afirmaciones se llaman igual en la web, en los perfiles y en las plataformas de tu mercado.'],
      ['Datos estructurados', 'Schema validado y limitado a lo que la página realmente afirma.'],
      ['Menciones en medios', 'Cobertura ganada en publicaciones de tu mercado.'],
      ['Seguimiento mensual', 'Medimos las citas en ChatGPT, Claude, Perplexity y AI Overviews y las relacionamos con las consultas recibidas.'],
    ],
    deliverables: [
      'Auditoría GEO',
      'Alcance por escrito con páginas, plataformas y preguntas de compradores, ordenado por valor',
      'Páginas clave reescritas con datos estructurados',
      'Informe mensual de citas y consultas',
    ],
    faq: [
      ['¿Qué es GEO?', 'GEO significa optimización para motores generativos: preparar tu contenido para que ChatGPT, Perplexity o los AI Overviews de Google lo usen y lo citen en sus respuestas.'],
      ['¿Es lo mismo que el SEO?', 'No es lo mismo, pero se apoya en él. Seguimos trabajando tus posiciones en Google y añadimos páginas pensadas para ser citadas.'],
      ['¿Puedo garantizar que ChatGPT me nombre?', 'Nadie puede garantizarlo. Lo que hacemos es auditar dónde puedes entrar, preparar las páginas y medir cada mes si te citan.'],
      ['¿En qué idiomas trabajáis?', 'Español, inglés, francés y neerlandés en casa. Alemán, italiano, portugués y otros con redactores nativos de la red BeTranslated.'],
    ],
    related: ['seo-valencia', 'seo-internacional', 'seo-tecnico'],
    ctaService: 'seo',
    ctaLabel: 'Pedir la auditoría GEO gratuita',
  },
  {
    slug: 'seo-internacional',
    short: 'SEO internacional',
    mainKeyword: 'seo internacional',
    title: 'SEO internacional y multilingüe para empresas',
    description:
      'SEO internacional desde Valencia: un plan para todos tus mercados, con palabras clave y textos nativos por idioma, hreflang y estructura de dominios.',
    h1: 'SEO internacional y multilingüe desde Valencia',
    card: '¿Vendes fuera y tus webs en otros idiomas no traen consultas? Un plan para todos tus mercados, con textos nativos.',
    answer: [
      '¿Vendes en varios países y las versiones de tu web en otros idiomas no generan consultas? El SEO internacional es un plan único para todos los mercados europeos en los que vendes: cada idioma tiene su propia investigación de palabras clave y su redacción nativa, y toda la web comparte una estructura común para que cada idioma nuevo encaje con los existentes.',
      'Empiezas con una auditoría gratuita de 20 minutos de tu web en cada idioma.',
    ],
    forWho:
      'Empresas que ya venden fuera y quieren que sus versiones en otros idiomas generen consultas, o que están decidiendo en qué mercados entrar primero.',
    includes: [
      ['Mercados candidatos', 'Lista ordenada de mercados (normalmente entre 8 y 12), puntuados por volumen de búsqueda, competencia, encaje comercial, coste de localización y carga normativa.'],
      ['Estructura de dominios', 'Te asesoramos entre dominio por país, subdominio o subdirectorio.'],
      ['Aspectos técnicos', 'Hreflang, sitemaps por idioma y datos estructurados localizados.'],
      ['Contenido nativo', 'Palabras clave, moneda, referencias legales y señales de confianza adaptadas a cada mercado.'],
      ['Enlaces y citas locales', 'Enlaces locales y seguimiento de citas en ChatGPT, Claude, Perplexity y AI Overviews.'],
      ['Lanzamiento por oleadas', 'Entramos primero en tres o cuatro mercados y dejamos una segunda oleada como prueba.'],
    ],
    deliverables: [
      'Lista ordenada de mercados candidatos',
      'Recomendación de estructura de dominios',
      'Hreflang, sitemaps por idioma y schema localizado',
      'Informe mensual por mercado: posiciones, respuestas de IA y consultas',
    ],
    faq: [
      ['¿Qué idiomas cubrís?', 'Inglés, francés, español y neerlandés se escriben en casa. Alemán, italiano, portugués y otros los redactan nativos de la red BeTranslated.'],
      ['¿Dominio por país, subdominio o subdirectorio?', 'Lo decidimos contigo según tus mercados y tu web actual. Es una de las decisiones que se toman al principio del plan.'],
      ['¿Cuántos mercados conviene abrir a la vez?', 'Recomendamos entrar en tres o cuatro primero y dejar una segunda oleada como prueba.'],
      ['¿Traducir la web es lo mismo que hacer SEO internacional?', 'No. Cada idioma necesita su propia investigación de palabras clave y su redacción nativa; traducir sin más no suele captar lo que buscan los compradores de cada mercado.'],
    ],
    related: ['seo-tecnico', 'seo-para-ia-geo', 'google-ads-valencia'],
    ctaService: 'seo',
    ctaLabel: 'Pedir la auditoría gratuita',
  },
  {
    slug: 'google-ads-valencia',
    short: 'Google Ads / SEM',
    mainKeyword: 'agencia sem valencia',
    title: 'Agencia SEM y Google Ads en Valencia',
    description:
      'Agencia SEM en Valencia: campañas de Google Ads, Microsoft Ads, Meta y LinkedIn con seguimiento hasta la consulta cualificada e informe mensual.',
    h1: 'Agencia SEM y Google Ads en Valencia',
    card: '¿Pagas por clics sin saber qué campaña trae consultas reales? Seguimiento hasta la consulta cualificada y coste por consulta cada mes.',
    answer: [
      '¿Inviertes en anuncios sin saber cuánto te cuesta cada consulta? Tu publicidad de búsqueda en Google Ads, Microsoft Advertising, Meta y LinkedIn se gestiona con seguimiento hasta la consulta cualificada, para que sepas cuánto te cuesta cada una.',
      'La inversión publicitaria se paga directamente a Google, Microsoft o Meta; la gestión es una tarifa aparte.',
    ],
    forWho:
      'Empresas B2B y B2C que quieren captar clientes con anuncios de búsqueda, en un idioma o en varios, y saber qué campaña trae consultas reales.',
    includes: [
      ['Cuentas y campañas', 'Una cuenta o campaña por mercado e idioma, cada una con su presupuesto y sus pujas.'],
      ['Anuncios nativos', 'Palabras clave, titulares y páginas de destino escritos de forma nativa en cada idioma.'],
      ['Seguimiento hasta la consulta', 'GA4, Google Tag Manager y conexión con tu CRM, para medir el coste por consulta cualificada.'],
      ['Optimización mensual', 'Términos de búsqueda, palabras clave, negativas y pujas, con informe cada mes.'],
      ['Cuándo conviene', 'Te decimos si te conviene empezar por publicidad, por SEO o por las dos a la vez.'],
    ],
    deliverables: [
      'Revisión de tus cuentas actuales, o plan para empezar',
      'Alcance por escrito con mercados, plataformas, campañas, páginas de destino y presupuesto recomendado',
      'Cuentas, anuncios y seguimiento hasta la consulta cualificada',
      'Informe mensual con coste por consulta cualificada',
    ],
    faq: [
      ['¿Cuánto cuesta una agencia de Google Ads?', 'Hay dos costes: la inversión en anuncios, que pagas directamente a Google, y nuestra tarifa de gestión, que fijamos por escrito tras la auditoría gratuita según el alcance.'],
      ['¿Qué presupuesto mínimo necesito?', 'Te recomendamos un presupuesto por mercado en el alcance por escrito, después de revisar tu caso y tu competencia.'],
      ['¿Trabajáis solo Google Ads?', 'También Microsoft Advertising, Meta y LinkedIn.'],
      ['¿Cómo sé si las campañas funcionan?', 'Conectamos el seguimiento hasta la consulta cualificada y te informamos cada mes del coste por consulta.'],
      ['¿Hay permanencia?', 'No. El trabajo es mes a mes, con 30 días de preaviso.'],
    ],
    related: ['analitica-web-valencia', 'seo-valencia', 'seo-internacional'],
    ctaService: 'ads',
    ctaLabel: 'Pedir la auditoría de tus anuncios',
  },
  {
    slug: 'analitica-web-valencia',
    short: 'Analítica web',
    mainKeyword: 'analítica web valencia',
    title: 'Analítica web en Valencia: GA4 y seguimiento de conversiones',
    description:
      'Analítica web en Valencia: GA4, Google Tag Manager y seguimiento de conversiones con CRM, modo de consentimiento e informe mensual por mercado.',
    h1: 'Analítica web y seguimiento de conversiones en Valencia',
    card: '¿No sabes de dónde vienen tus consultas? GA4, Tag Manager y conversiones medidas hasta tu CRM.',
    answer: [
      '¿No sabes qué canal, qué página ni, si vendes en varios idiomas, qué mercado te trae consultas y ventas? Con GA4 y Google Tag Manager bien configurados lo sabes.',
      'Los eventos clave (formularios, descargas, llamadas, acciones de carrito) se definen una vez y se aplican en todos los idiomas, y las conversiones de Google Ads usan las mismas definiciones para que los informes coincidan.',
    ],
    forWho:
      'Empresas que no saben de dónde vienen sus consultas, que tienen datos que no cuadran entre Google Ads y Analytics, o que venden en varios idiomas y mercados.',
    includes: [
      ['GA4 y Tag Manager', 'Configuración con los eventos clave definidos una vez y aplicados en cada idioma.'],
      ['Conversiones de Google Ads', 'Ligadas a las mismas definiciones, para que campañas y analítica cuenten lo mismo.'],
      ['Conversiones offline', 'Los resultados de tu CRM vuelven a GA4 y a Google Ads, para que las pujas reflejen el valor real.'],
      ['Modo de consentimiento', 'Consent Mode por mercado, con las tasas de consentimiento en el informe.'],
      ['Definición de conversión', 'La acordamos contigo y con ventas: filtramos spam, pruebas y candidaturas de empleo.'],
      ['Informe mensual', 'Qué mercados convierten y cuáles solo traen tráfico.'],
    ],
    deliverables: [
      'Revisión de tu configuración actual',
      'Alcance por escrito con eventos, mercados, cuentas, informes y definición de conversión',
      'Seguimiento instalado y probado antes de informar',
      'Informe mensual con tasas de consentimiento y recomendaciones de presupuesto',
    ],
    faq: [
      ['¿Qué es el seguimiento de conversiones?', 'Es medir las acciones que te interesan (una consulta, una llamada, una compra) y a qué canal, campaña o idioma se deben.'],
      ['¿Qué pasa con el consentimiento de cookies?', 'Configuramos Consent Mode para cada mercado e informamos de las tasas de consentimiento junto a los resultados.'],
      ['¿Puedo medir las ventas que cierro fuera de la web?', 'Sí. Conectamos tu CRM para enviar los resultados a GA4 y a Google Ads.'],
      ['¿Trabajáis con tiendas online?', 'Sí. Medimos también las acciones de carrito.'],
    ],
    related: ['google-ads-valencia', 'seo-tecnico', 'seo-valencia'],
    ctaService: 'analitica',
    ctaLabel: 'Pedir una revisión gratuita',
  },
  {
    "slug": "diseno-web-valencia",
    "short": "Diseño web",
    "mainKeyword": "diseño web valencia",
    "title": "Diseño web en Valencia para autónomos y pymes",
    "description": "Diseño web en Valencia para autónomos y pymes: web nueva o rediseño, rápida, clara en el móvil y preparada para Google. Alcance y precio por escrito.",
    "h1": "Diseño web en Valencia",
    "card": "¿Tu web se ve antigua o no genera consultas? Web nueva o rediseño, con alcance y precio por escrito.",
    "answer": [
      "¿Tu web se ve antigua, carga lenta o nadie te escribe desde ella? Consigues una web nueva o un rediseño pensado para que tu cliente entienda qué vendes y te contacte desde el móvil, con la base de SEO puesta desde el primer día.",
      "El alcance y el precio se fijan por escrito antes de empezar."
    ],
    "forWho": "Autónomos y pymes de Valencia que necesitan su primera web, o que quieren sustituir una que ya no les trae clientes.",
    "includes": [
      [
        "Estructura según lo que busca tu cliente",
        "Las páginas se deciden a partir de tus servicios y de las búsquedas reales."
      ],
      [
        "Diseño para móvil",
        "Lectura cómoda, botones fáciles de pulsar y formulario corto."
      ],
      [
        "Textos claros",
        "Cada página explica qué ofreces, para quién y cómo contactarte."
      ],
      [
        "Base de SEO",
        "Títulos, datos estructurados, sitemap y redirecciones desde la web anterior."
      ],
      [
        "Velocidad",
        "Imágenes y código ligeros, comprobados con las métricas Core Web Vitals."
      ],
      [
        "Medición",
        "Analítica configurada para saber de dónde llegan las consultas."
      ]
    ],
    "deliverables": [
      "Alcance y precio por escrito",
      "Web publicada y comprobada en móvil y ordenador",
      "Redirecciones 301 desde las direcciones antiguas",
      "Accesos e instrucciones para gestionar la web"
    ],
    "faq": [
      [
        "¿Cuánto cuesta una página web en Valencia?",
        "Depende del número de páginas, los idiomas y las funciones, como reservas o tienda. Puedes orientarte con los rangos de mercado de la página de precios y recibes una cifra cerrada por escrito antes de empezar."
      ],
      [
        "¿Puedo conservar mi posicionamiento al cambiar de web?",
        "Sí, si se planifica antes. Se revisan las páginas que ya reciben visitas y cada dirección antigua se redirige con un 301 a su equivalente nueva."
      ],
      [
        "¿La web puede estar en varios idiomas?",
        "Sí. Cada idioma tiene sus propias páginas y etiquetas hreflang, para que Google muestre la versión correcta a cada persona."
      ],
      [
        "¿Qué necesito preparar antes de empezar?",
        "Una lista de tus servicios, tus datos de contacto, el logotipo si lo tienes y fotos reales de tu trabajo. El resto se define en la primera conversación."
      ]
    ],
    "related": [
      "seo-valencia",
      "seo-tecnico",
      "analitica-web-valencia"
    ],
    "ctaService": "web",
    "ctaLabel": "Pedir presupuesto para tu web",
    "way": [
      [
        "search",
        "Primera conversación",
        "Cuentas qué vendes, quién te compra y qué falla hoy, sin compromiso."
      ],
      [
        "doc",
        "Alcance y precio por escrito",
        "Recibes páginas o módulos, entregables, plazos y precio antes de empezar."
      ],
      [
        "check",
        "Construcción y revisión",
        "Ves el avance en un entorno de pruebas y apruebas antes de publicar."
      ],
      [
        "send",
        "Publicación y relevo",
        "Se publica, se comprueba y recibes los accesos y las instrucciones."
      ]
    ],
    "caseNames": [
      "Century 21 Perdomo",
      "ValenciaMove"
    ]
  },
  {
    "slug": "odoo-valencia",
    "short": "Odoo",
    "mainKeyword": "odoo valencia",
    "title": "Odoo en Valencia: implantación y mantenimiento",
    "description": "Implantación y mantenimiento de Odoo en Valencia: módulos, migración de datos, formación, actualizaciones y soporte, con alcance y precio por escrito.",
    "h1": "Odoo en Valencia: implantación y mantenimiento",
    "card": "¿Facturas, clientes y stock en hojas sueltas? Odoo configurado y mantenido, con alcance por escrito.",
    "answer": [
      "¿Llevas clientes, facturas y stock en hojas sueltas, o tienes un Odoo que nadie mantiene? Consigues Odoo configurado para tu forma de trabajar, tus datos migrados y tu equipo formado, con mantenimiento para que siga funcionando.",
      "El alcance y el precio se fijan por escrito antes de empezar."
    ],
    "forWho": "Pymes y autónomos de Valencia que quieren ordenar ventas, facturación o inventario, o que ya usan Odoo y necesitan quien lo cuide.",
    "includes": [
      [
        "Análisis de procesos",
        "Se revisa cómo vendes, compras y facturas para elegir solo los módulos que necesitas."
      ],
      [
        "Instalación y configuración",
        "Usuarios, permisos, impuestos, plantillas y flujos de trabajo."
      ],
      [
        "Migración de datos",
        "Clientes, productos y saldos importados y comprobados."
      ],
      [
        "Integraciones",
        "Conexión con tu web, tienda online o herramientas actuales cuando es viable."
      ],
      [
        "Formación",
        "Sesiones para que tu equipo trabaje con sus propios casos."
      ],
      [
        "Mantenimiento",
        "Copias de seguridad, actualizaciones, resolución de incidencias y pequeños cambios."
      ]
    ],
    "deliverables": [
      "Alcance y precio por escrito",
      "Odoo configurado con tus datos",
      "Guía de uso para tu equipo",
      "Plan de mantenimiento con lo que cubre"
    ],
    "faq": [
      [
        "¿Qué es Odoo?",
        "Odoo es un programa de gestión modular que reúne ventas, CRM, facturación, inventario, proyectos y web en un mismo sistema. Activas las aplicaciones que necesitas y puedes añadir otras más adelante."
      ],
      [
        "¿Odoo es gratuito?",
        "La edición Community es de código abierto y sin licencia. La edición Enterprise se paga por usuario a Odoo. Alojamiento, configuración y mantenimiento son costes aparte en ambos casos."
      ],
      [
        "¿Podéis mantener un Odoo que ya está instalado?",
        "Sí. Primero se revisan la versión, los módulos, las personalizaciones y las copias de seguridad, y recibes por escrito qué conviene corregir."
      ],
      [
        "¿Cuánto tarda una implantación de Odoo?",
        "Depende de los módulos, los datos y las integraciones. El plazo se fija por escrito junto con el alcance, y se puede empezar por un solo proceso."
      ]
    ],
    "related": [
      "diseno-web-valencia",
      "analitica-web-valencia"
    ],
    "ctaService": "odoo",
    "ctaLabel": "Pedir presupuesto de Odoo",
    "way": [
      [
        "search",
        "Primera conversación",
        "Cuentas qué vendes, quién te compra y qué falla hoy, sin compromiso."
      ],
      [
        "doc",
        "Alcance y precio por escrito",
        "Recibes páginas o módulos, entregables, plazos y precio antes de empezar."
      ],
      [
        "check",
        "Construcción y revisión",
        "Ves el avance en un entorno de pruebas y apruebas antes de publicar."
      ],
      [
        "send",
        "Publicación y relevo",
        "Se publica, se comprueba y recibes los accesos y las instrucciones."
      ]
    ],
    "caseNames": [],
    "noPricing": true
  },
]

export const bySlug = (slug) => SERVICES.find((s) => s.slug === slug)
