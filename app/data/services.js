// Real service content for digitalvalencia.com.
// Source of truth for what we offer: mikebastin.com/services/* (checked 2026-12-20). Do not add claims, figures or
// results that are not on those pages or confirmed by Mike. Time and price wording stays soft (no fixed dates, no fixed prices); never hold a deploy for it.
// Keyword data: Ahrefs, Spain, 2026-12-20 (see docs/10-cluster-plan.md).

import { SEO_FROM, DEV_FROM, eur } from './pricing'

export const CASES = [
  {
    name: 'Bufete de abogados de Valencia',
    text: 'Web en cuatro idiomas con campañas de búsqueda separadas por idioma y SEO por mercado.',
  },
  {
    name: 'Inmobiliaria en República Dominicana',
    text: 'Web en cuatro idiomas, construida con WordPress headless, WPML y WooCommerce.',
  },
  {
    name: 'BeTranslated',
    text: 'Proyecto propio: agencia de traducción con nueve dominios, cada uno orientado a su mercado.',
  },
  {
    name: 'ValenciaMove',
    text: 'Proyecto propio: web para quienes se mudan a Valencia, en más de 20 idiomas.',
  },
]

// Shared way of working (same on every service page).
export const WAY_OF_WORKING = [
  ['search', 'Auditoría gratuita de 20 minutos', 'Ves dónde están las mayores ganancias en tu situación, sin compromiso.'],
  ['doc', 'Alcance por escrito', 'Recibes por escrito el alcance y el precio antes de empezar.'],
  ['check', 'Ejecución', 'Se empieza por lo que más valor aporta y cada cambio se comprueba una vez publicado.'],
  ['cal', 'Informe mensual', 'Cada mes recibes un informe con lo hecho, los resultados y lo siguiente.'],
  ['send', 'Mes a mes', 'Sin permanencia: cualquiera de las dos partes puede terminar avisando con tiempo.'],
]

export const SERVICES = [
  {
    slug: 'seo-valencia',
    short: 'SEO',
    mainKeyword: 'servicio seo valencia',  // the head term 'agencia seo valencia' belongs to the home page
    title: 'Servicio de SEO en Valencia: local, técnico y contenidos',
    description:
      'Posicionamiento web y SEO en Valencia: servicio mensual local, técnico y de contenidos, con plan por escrito y sin permanencia. Desde 300 € al mes.',
    h1: 'Servicio de SEO en Valencia',
    card: '¿Tu web no te trae consultas desde Google? Un plan por escrito, informe mensual y sin permanencia.',
    answer: [
      '¿Tu web no te trae las consultas que esperas desde Google? Con una auditoría gratuita de 20 minutos ves dónde están las mayores ganancias, recibes por escrito qué se va a hacer y trabajas mes a mes, sin permanencia: puedes terminar avisando con tiempo.',
      'Cada mes recibes un informe con posiciones, respuestas de IA que te citan y consultas recibidas.',
    ],
    forWho:
      'Empresas de Valencia y alrededores que quieren que su web genere consultas desde Google y desde asistentes de IA, y que prefieren un plan claro y medible antes que promesas.',
    includes: [
      ['Auditoría y plan', 'Recibes una revisión de tu web y de tu visibilidad en Google y en asistentes de IA, con un plan por escrito ordenado por valor.'],
      ['Palabras clave por intención', 'Sabes qué busca tu cliente en cada fase, con foco en búsquedas comerciales y locales.'],
      ['SEO técnico', '[Rastreo, indexación, velocidad](/servicios/seo-tecnico/), redirecciones, sitemaps y datos estructurados corregidos y verificados.'],
      ['Contenidos', '[Páginas de servicio y artículos](/servicios/marketing-contenidos-valencia/) escritos para responder a lo que busca tu cliente.'],
      ['SEO local', '[Ficha de Google Business Profile](/servicios/seo-local-valencia/), reseñas y citaciones locales, y páginas por servicio y zona cuando aplica.'],
      ['Seguimiento en IA', 'Cada mes ves si ChatGPT, Claude, Perplexity y [los AI Overviews de Google te citan](/servicios/seo-para-ia-geo/), y qué consultas generan.'],
    ],
    deliverables: [
      'Informe de auditoría con las correcciones ordenadas por valor',
      'Alcance por escrito con páginas, entregables y responsables',
      'Mapa de palabras clave y páginas',
      'Informe mensual de posiciones, respuestas de IA y consultas',
    ],
    faq: [
      ['¿Cuánto tarda el SEO en dar resultados?', 'Suele verse una tendencia al cabo de unos meses, según la competencia y el estado de la web. Lo primero que verás es el orden de las correcciones y el informe mensual.'],
      ['¿Cuánto cuesta el posicionamiento SEO en Valencia?', `El SEO empieza desde ${eur(SEO_FROM[0])} al mes, con niveles desde ${eur(SEO_FROM[1])} y ${eur(SEO_FROM[2])} según las páginas, los mercados y el trabajo técnico, con el detalle en [las tarifas](/precios/precio-pagina-web-valencia/). El alcance se fija por escrito después de la auditoría gratuita, mes a mes y sin permanencia.`],
      ['¿El servicio de SEO tiene permanencia?', 'No. El trabajo es mes a mes y cualquiera de las dos partes puede terminarlo avisando con tiempo.'],
      ['¿En qué se diferencia el SEO local del SEO general?', 'El SEO local trabaja la [ficha de Google Business Profile](/guias/seo/google-business-profile/), las reseñas, las citaciones locales y las páginas por servicio y zona, para aparecer cuando tu cliente busca cerca de ti.'],
      ['¿El servicio de SEO incluye la visibilidad en ChatGPT y Google AI?', 'Sí. Es parte del seguimiento mensual y tiene su propio servicio: [SEO para IA (GEO)](/servicios/seo-para-ia-geo/).'],
    ],
    ctaService: 'seo',
    ctaLabel: 'Auditoría SEO gratis',
    cases: [
      ['ValenciaMove', 'Proyecto propio: web para quienes se mudan a Valencia. De marzo al 25 de diciembre de 2026 sumó [39.300 clics desde Google](https://mikebastin.com/es/casos-de-exito/mudanza-valencia/), todos de búsqueda orgánica, y recibe más de cincuenta consultas al mes.'],
      ['Bufete de abogados de Valencia', 'Web en cuatro idiomas con SEO por mercado: cada idioma se posiciona con lo que buscan sus propios clientes.'],
    ],
  },
  {
    slug: 'seo-tecnico',
    short: 'SEO técnico',
    mainKeyword: 'seo técnico',
    title: 'SEO técnico y auditoría SEO en Valencia para tu web',
    description:
      'SEO técnico en Valencia: auditoría escrita, correcciones en WordPress, Shopify o Webflow, migraciones con redirecciones verificadas y monitorización mensual.',
    h1: 'SEO técnico: auditoría, correcciones y seguimiento de tu web',
    card: 'Si Google no rastrea ni entiende bien tu web, no te encuentra: recibes las correcciones hechas y verificadas.',
    answer: [
      'Si Google no puede rastrear, indexar y entender tu web, tus páginas no aparecen por buenas que sean. Recibes una auditoría escrita con las correcciones ordenadas por valor, aplicadas directamente en tu web (o entregadas a tu equipo de desarrollo) y comprobadas una vez publicadas.',
    ],
    forWho:
      'Webs que no rinden como deberían, empresas que van a cambiar de plataforma, dominio o URLs, y negocios con [una web en varios idiomas](/servicios/seo-internacional/) que quieren que cada versión funcione.',
    includes: [
      ['Auditoría escrita', 'Hreflang, canónicas, redirecciones, sitemaps, indexación, velocidad y datos estructurados, revisados en Search Console y con un rastreo completo del sitio.'],
      ['Correcciones hechas', 'Se aplican en WordPress (con WPML, Polylang, TranslatePress o Weglot), Shopify o Webflow, o se entregan a tu equipo de desarrollo, y cada cambio se comprueba.'],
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
      ['¿Qué es el SEO técnico?', 'Es el trabajo sobre la parte técnica de una web (rastreo, indexación, [velocidad](/guias/web/core-web-vitals/), redirecciones, datos estructurados) para que los buscadores puedan leerla bien.'],
      ['¿Qué revisa una auditoría SEO?', 'La indexación, las redirecciones, las canónicas, los sitemaps, la velocidad, los datos estructurados y, si tu web tiene varios idiomas, el hreflang. Recibes el resultado por escrito, con cada corrección ordenada por valor.'],
      ['¿El SEO técnico incluye las correcciones o solo la auditoría?', 'Las dos cosas. Las correcciones se aplican directamente en tu web o se entregan por escrito a tu equipo de desarrollo, según prefieras.'],
      ['¿En qué plataformas se hace el SEO técnico?', 'El SEO técnico se aplica en WordPress (con WPML, Polylang, TranslatePress o Weglot), Shopify y Webflow. En otras plataformas, las correcciones se pasan por escrito a tu equipo de desarrollo.'],
      ['Voy a cambiar de web o de dominio: ¿cómo evito perder posiciones?', 'Cada URL antigua se asigna a su nueva dirección, y las redirecciones se comprueban antes y después del lanzamiento.'],
    ],
    ctaService: 'seo',
    ctaLabel: 'Auditoría técnica gratis',
    cases: [
      ['BeTranslated', 'Proyecto propio: agencia de traducción con nueve dominios. Cada uno tiene su propio sitemap y sus propias señales de idioma y país, para que Google muestre la web correcta en cada mercado.'],
      ['Inmobiliaria en República Dominicana', 'Las fichas de inmuebles cambian cada semana y la web tiene cuatro idiomas. El trabajo técnico consiste en que cada cambio llegue a las cuatro versiones a la vez.'],
    ],
  },
  {
    slug: 'seo-para-ia-geo',
    short: 'SEO para IA (GEO)',
    mainKeyword: 'posicionamiento en chatgpt',
    title: 'SEO para IA (GEO): aparece en ChatGPT y Google AI',
    description:
      'Posicionamiento en ChatGPT, Perplexity y Google AI Overviews: revisión inicial gratuita, páginas reescritas para ser citadas y seguimiento mensual de citas.',
    h1: 'SEO para IA (GEO): que ChatGPT, Perplexity y Google te citen',
    card: '¿Tus clientes preguntan a la IA y no te nombra? Páginas pensadas para que ChatGPT, Perplexity y los AI Overviews te citen.',
    answer: [
      '¿Tus clientes preguntan a ChatGPT o a Google AI y no te nombran? El SEO para IA, o GEO (optimización para motores generativos), prepara tus páginas para que ChatGPT, Perplexity y los AI Overviews de Google te nombren cuando alguien pregunta por lo que vendes, sin perder tus posiciones en Google.',
      'Empiezas con una revisión gratuita de 20 minutos: ves si las IA te nombran hoy en algunas preguntas clave de tus clientes. La auditoría GEO completa, con las fuentes que citan y las páginas que conviene preparar, forma parte del servicio.',
    ],
    forWho:
      'Empresas que quieren ser nombradas en las respuestas de IA en el idioma de sus clientes: servicios profesionales, inmobiliarias, comercio y empresas B2B.',
    includes: [
      ['Auditoría GEO', 'Qué preguntas de tus compradores responden las IA, qué fuentes citan y dónde tus páginas pueden entrar.'],
      ['Páginas reescritas', '[Afirmaciones claras y citables](/servicios/marketing-contenidos-valencia/), autores con nombre y fecha de actualización visible.'],
      ['Nombres coherentes', 'Tu empresa, tus servicios y tus afirmaciones se llaman igual en la web, en los perfiles y en las plataformas de tu mercado.'],
      ['Datos estructurados', 'Schema validado y limitado a lo que la página realmente afirma.'],
      ['Menciones en medios', 'Cobertura ganada en publicaciones de tu mercado.'],
      ['Seguimiento mensual', 'Las citas en ChatGPT, Claude, Perplexity y AI Overviews se miden cada mes y [se relacionan con las consultas recibidas](/servicios/analitica-web-valencia/).'],
    ],
    deliverables: [
      'Auditoría GEO',
      'Alcance por escrito con páginas, plataformas y preguntas de compradores, ordenado por valor',
      'Páginas clave reescritas con datos estructurados',
      'Informe mensual de citas y consultas',
    ],
    faq: [
      ['¿Qué es GEO o SEO para IA?', 'GEO significa optimización para motores generativos: preparar tu contenido para que ChatGPT, Perplexity o los AI Overviews de Google lo usen y lo citen en sus respuestas.'],
      ['¿El SEO para IA es lo mismo que el SEO?', 'No es lo mismo, pero se apoya en él. Tus posiciones en Google se siguen trabajando y se añaden páginas pensadas para ser citadas.'],
      ['¿Se puede garantizar que ChatGPT nombre a mi empresa?', 'Nadie puede garantizarlo. El trabajo consiste en auditar dónde puedes entrar, preparar las páginas y medir cada mes si te citan.'],
      ['¿En qué idiomas se hace el SEO para IA?', 'Español, inglés, francés y neerlandés en casa. Alemán, italiano, portugués y otros con redactores nativos de la red BeTranslated.'],
    ],
    ctaService: 'seo',
    ctaLabel: 'Revisión GEO gratis',
    cases: [
      ['ValenciaMove', 'Proyecto propio: las respuestas de IA de Google, ChatGPT, Perplexity y Gemini citan 360 de sus páginas cuando alguien pregunta por mudarse a Valencia. Ahrefs contó [1.200 citas en diciembre de 2026](https://mikebastin.com/es/casos-de-exito/mudanza-valencia/).'],
    ],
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
      ['Estructura de dominios', 'Eliges entre dominio por país, subdominio o subdirectorio con una recomendación razonada.'],
      ['Aspectos técnicos', '[Hreflang, sitemaps por idioma](/servicios/seo-tecnico/) y datos estructurados localizados.'],
      ['Contenido nativo', 'Palabras clave, moneda, referencias legales y señales de confianza adaptadas a cada mercado.'],
      ['Enlaces y citas locales', 'Enlaces locales y seguimiento de citas en ChatGPT, Claude, Perplexity y AI Overviews.'],
      ['Lanzamiento por oleadas', 'Empiezas por tres o cuatro mercados y queda una segunda oleada como prueba.'],
    ],
    deliverables: [
      'Lista ordenada de mercados candidatos',
      'Recomendación de estructura de dominios',
      'Hreflang, sitemaps por idioma y schema localizado',
      'Informe mensual por mercado: posiciones, respuestas de IA y consultas',
    ],
    faq: [
      ['¿Qué idiomas cubre el servicio de SEO internacional?', 'Inglés, francés, español y neerlandés se escriben en casa. Alemán, italiano, portugués y otros los redactan nativos de la red BeTranslated.'],
      ['¿Qué conviene más: dominio por país, subdominio o subdirectorio?', 'Se decide contigo según tus mercados y tu web actual. Es una de las decisiones que se toman al principio del plan.'],
      ['¿Cuántos mercados conviene abrir a la vez?', 'Lo recomendable es entrar en tres o cuatro primero y dejar una segunda oleada como prueba.'],
      ['¿Traducir la web es lo mismo que hacer SEO internacional?', 'No. Cada idioma necesita su propia investigación de palabras clave y su redacción nativa; traducir sin más no suele captar lo que buscan los compradores de cada mercado.'],
    ],
    ctaService: 'seo',
    ctaLabel: 'Auditoría gratuita',
    cases: [
      ['BeTranslated', 'Proyecto propio: agencia de traducción con nueve dominios. Cada mercado tiene su propia investigación de palabras clave, a partir de lo que se busca allí y no de una traducción de la lista española.'],
      ['Bufete de abogados de Valencia', 'Contenido jurídico en cuatro idiomas, con SEO por mercado y cada término elegido con la precisión que exige un despacho.'],
    ],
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
      '¿Inviertes en anuncios sin saber cuánto te cuesta cada consulta? Tus campañas de búsqueda en Google y Microsoft, y las de redes en Meta y LinkedIn, se gestionan con seguimiento hasta la consulta cualificada, para que sepas cuánto te cuesta cada una.',
      'La inversión publicitaria se paga directamente a Google, Microsoft o Meta; la gestión es una tarifa aparte.',
    ],
    forWho:
      'Empresas B2B y B2C que quieren captar clientes con anuncios en buscadores y redes, en un idioma o en varios, y saber qué campaña trae consultas reales.',
    includes: [
      ['Cuentas y campañas', 'Una cuenta o campaña por mercado e idioma, cada una con su presupuesto y sus pujas.'],
      ['Anuncios nativos', 'Palabras clave, titulares y [páginas de destino](/servicios/generacion-leads-valencia/) escritos de forma nativa en cada idioma.'],
      ['Seguimiento hasta la consulta', '[GA4, Google Tag Manager y conexión con tu CRM](/servicios/analitica-web-valencia/), para medir el coste por consulta cualificada.'],
      ['Optimización mensual', 'Términos de búsqueda, palabras clave, negativas y pujas, con informe cada mes.'],
      ['Cuándo conviene', 'Sabes si te conviene empezar por publicidad, [por SEO](/servicios/seo-valencia/) o por las dos a la vez.'],
    ],
    deliverables: [
      'Revisión de tus cuentas actuales, o plan para empezar',
      'Alcance por escrito con mercados, plataformas, campañas, páginas de destino y presupuesto recomendado',
      'Cuentas, anuncios y seguimiento hasta la consulta cualificada',
      'Informe mensual con coste por consulta cualificada',
    ],
    faq: [
      ['¿Cuánto cuesta una agencia de Google Ads?', 'Hay dos costes: la inversión en anuncios, que pagas directamente a Google, y la tarifa de gestión, que se fija por escrito tras la auditoría gratuita según el alcance.'],
      ['¿Qué presupuesto mínimo necesito para Google Ads?', 'Recibes un presupuesto recomendado por mercado en el alcance por escrito, después de la revisión de tu caso y tu competencia.'],
      ['¿Qué plataformas de anuncios se gestionan además de Google Ads?', 'Además de Google Ads, se gestionan campañas en Microsoft Advertising, Meta y LinkedIn.'],
      ['¿Cómo sé si mis campañas de Google Ads funcionan?', 'El seguimiento queda conectado hasta la consulta cualificada y cada mes recibes el coste por consulta.'],
      ['¿La gestión de Google Ads tiene permanencia?', 'No. El trabajo es mes a mes, sin permanencia.'],
    ],
    ctaService: 'ads',
    ctaLabel: 'Auditar mis anuncios',
    cases: [
      ['Bufete de abogados de Valencia', 'Campañas de búsqueda separadas por idioma: cada cliente ve el anuncio en su lengua y llega a la página en ese mismo idioma.'],
    ],
  },
  {
    slug: 'analitica-web-valencia',
    short: 'Analítica web',
    mainKeyword: 'analítica web valencia',
    title: 'Analítica web en Valencia: GA4 y Google Tag Manager',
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
      ['Implementación de Google Tag Manager y GA4', '[Contenedor de Tag Manager](/guias/analitica-web/google-tag-manager/), etiquetas y activadores, con los eventos clave definidos una vez y aplicados en cada idioma.'],
      ['Conversiones de Google Ads', 'Ligadas a las mismas definiciones, para que campañas y analítica cuenten lo mismo.'],
      ['Conversiones offline', 'Los resultados de tu CRM vuelven a GA4 y a Google Ads, para que [las pujas reflejen el valor real](/servicios/google-ads-valencia/).'],
      ['Modo de consentimiento', 'Consent Mode por mercado, con las tasas de consentimiento en el informe.'],
      ['Definición de conversión', 'Se acuerda contigo y con ventas, y deja fuera el spam, las pruebas y las candidaturas de empleo.'],
      ['Informe mensual', 'Qué mercados convierten y cuáles solo traen tráfico.'],
    ],
    deliverables: [
      'Revisión de tu configuración actual',
      'Alcance por escrito con eventos, mercados, cuentas, informes y definición de conversión',
      'Seguimiento instalado y probado antes de informar',
      'Informe mensual con tasas de consentimiento y recomendaciones de presupuesto',
    ],
    faq: [
      ['¿Qué hace un consultor de Google Tag Manager?', 'Revisa tu contenedor actual, instala las [etiquetas de GA4](/guias/analitica-web/ga4/) y Google Ads, define los activadores de tus eventos clave y configura el modo de consentimiento. Todo se prueba antes del primer informe y, si no tienes contenedor, se crea y se instala.'],
      ['¿Qué es el seguimiento de conversiones?', 'Es medir las acciones que te interesan (una consulta, una llamada, una compra) y a qué canal, campaña o idioma se deben.'],
      ['¿Cómo se mide la web si hay que pedir consentimiento de cookies?', 'Con Consent Mode configurado para cada mercado: las tasas de consentimiento aparecen en el informe junto a los resultados.'],
      ['¿Puedo medir las ventas que cierro fuera de la web?', 'Sí. Tu CRM se conecta para enviar los resultados a GA4 y a Google Ads, de modo que las ventas cerradas por teléfono o en persona también cuentan.'],
      ['¿La analítica web sirve también para tiendas online?', 'Sí. En una [tienda online](/servicios/tienda-online-valencia/) también se miden las acciones de carrito, como añadir un producto o iniciar la compra.'],
    ],
    ctaService: 'analitica',
    ctaLabel: 'Revisión gratuita',
    cases: [
      ['ValenciaMove', 'Proyecto propio: los clics y las búsquedas se siguen con Search Console, y los enlaces y las citas en respuestas de IA con Ahrefs. [Los gráficos están publicados en mikebastin.com](https://mikebastin.com/es/casos-de-exito/mudanza-valencia/).'],
    ],
  },
  {
    slug: 'consultoria-ia-valencia',
    short: 'Consultoría de IA',
    mainKeyword: 'consultoría ia valencia',
    title: 'Consultoría de IA en Valencia: qué automatizar primero',
    description:
      'Consultoría y agencia de IA en Valencia: auditoría gratuita de 20 minutos y plan por escrito de qué automatizar primero, con revisión humana.',
    h1: 'Consultoría de IA en Valencia',
    card: '¿No sabes por dónde empezar con la IA en tu empresa? Un plan por escrito con la primera tarea que merece automatizarse.',
    answer: [
      '¿Sabes que la IA puede devolverte horas, pero no por dónde empezar? Con una auditoría gratuita de 20 minutos ves cuál es la primera tarea de tu empresa que conviene automatizar, con qué herramientas y dónde sigue haciendo falta una persona.',
      'Recibes un plan por escrito con prioridades y medición, y una revisión humana en cada idioma donde la IA publique algo con tu nombre.',
    ],
    forWho:
      'Empresas de Valencia y alrededores que atienden a clientes en castellano, en inglés o en otros idiomas y quieren usar la IA con criterio, sin perder la confianza de cada mercado.',
    includes: [
      ['Primera tarea a automatizar', 'Un repaso de tus herramientas y tu flujo de trabajo señala [dónde la IA te devuelve más horas](/servicios/automatizacion-de-procesos/).'],
      ['Traducción automática revisada', 'Un motor ajustado a tu sector prepara el primer borrador y una persona que lee el idioma lo revisa donde hay riesgo.'],
      ['Atención al cliente multilingüe', 'Un asistente responde las preguntas repetitivas en el idioma del cliente, apoyado en tus materiales, y pasa a una persona cuando la consulta lo supera.'],
      ['Lectura de lo que dicen tus mercados', 'Análisis de reseñas, tickets y menciones idioma por idioma, para ver patrones que una revisión manual tardaría semanas en encontrar.'],
      ['Visibilidad en respuestas de IA', 'Páginas y datos estructurados pensados para que ChatGPT, Claude, Gemini y Perplexity puedan citarte, con [su propio servicio de SEO para IA](/servicios/seo-para-ia-geo/).'],
      ['Medición', 'Precisión sobre una muestra comprobada, plazo, coste por página publicada y resultados por mercado.'],
    ],
    deliverables: [
      'La primera tarea de tu empresa que conviene automatizar',
      'Las herramientas concretas para hacerlo',
      'Un plan por escrito con prioridades y medición',
      'Revisión humana en cada idioma donde la IA publique algo con tu nombre',
    ],
    faq: [
      ['¿Cómo empieza la consultoría de IA?', 'Con una auditoría gratuita de 20 minutos, en persona en Valencia o por videollamada. Se repasan [tus herramientas y tu flujo de trabajo](/servicios/consultoria-transformacion-digital/) y recibes por escrito el alcance del primer trimestre.'],
      ['¿La IA sustituye a quien traduce o redacta?', 'No hace falta elegir. La máquina puede preparar el primer borrador y una persona que lee el idioma comprueba que sea exacto antes de publicarlo.'],
      ['¿Es solo para empresas de Valencia?', 'No. Sirve a empresas de Valencia, del resto de España y de otros países de Europa, en cada idioma en que vendan.'],
      ['¿Cuánto cuesta la consultoría de IA?', 'Cada tarifa se fija por escrito después de la auditoría gratuita. El trabajo es mes a mes y cualquiera de las dos partes puede terminarlo avisando con tiempo.'],
      ['¿La consultoría sirve también para que ChatGPT me cite?', 'Sí, y tiene su propio servicio: [SEO para IA (GEO)](/servicios/seo-para-ia-geo/), que se contrata aparte o junto a la consultoría.'],
    ],
    ctaService: 'ia',
    ctaLabel: 'Auditoría de IA gratis',
  },
  {
    slug: 'automatizacion-de-procesos',
    short: 'Automatización de procesos',
    mainKeyword: 'automatización de procesos con ia',
    title: 'Automatización de procesos con IA: menos trabajo manual',
    description:
      'Automatización de procesos con IA en Valencia: documentos, datos, aprobaciones e informes que dejan de hacerse a mano. Alcance y precio por escrito.',
    h1: 'Automatización de procesos con IA en Valencia',
    card: '¿Copias datos a mano de una herramienta a otra? Automatizaciones con alcance y precio por escrito.',
    answer: [
      '¿Pierdes horas copiando datos de una herramienta a otra, montando documentos a mano o persiguiendo aprobaciones? Una automatización convierte ese proceso en un flujo que se ejecuta solo y avisa cuando algo falla.',
      'Describes el proceso, recibes por escrito el alcance y el presupuesto, y la automatización se pone en marcha por fases, empezando por lo más sencillo.',
    ],
    forWho:
      'Pymes y equipos de operaciones de Valencia con tareas repetitivas en hojas de cálculo, correo o varias herramientas que no se hablan entre sí.',
    includes: [
      ['Montaje de documentos', 'Contratos, presupuestos o documentos de aduanas generados a partir de datos estructurados, en varios idiomas si los necesitas.'],
      ['Entrada y sincronización de datos', 'Los datos pasan de una herramienta a otra sin copiar y pegar, con [las integraciones que haga falta](/servicios/desarrollo-software-a-medida-valencia/).'],
      ['Cadenas de aprobación', 'Circuitos con avisos y registro de quién aprobó qué y cuándo.'],
      ['Informes programados', 'Los informes que rehaces a mano cada semana se generan y se envían solos.'],
      ['IA donde aporta', 'Clasificación, lectura de documentos y borradores, con una persona que revisa lo que sale con tu nombre.'],
      ['Control de errores', 'Cada automatización sale con gestión de errores, reintentos, registro y supervisión: un fallo se detecta en lugar de quedar enterrado.'],
    ],
    deliverables: [
      'Alcance y presupuesto por escrito antes de empezar',
      'La automatización en producción, con gestión de errores y registro',
      'Documentación para quien la mantenga',
      'Una sesión de traspaso con tu equipo',
    ],
    faq: [
      ['¿Qué proceso conviene automatizar primero?', 'El que se repite cada semana, mueve datos entre herramientas y tiene reglas claras: documentos, informes, altas de clientes o aprobaciones. En la auditoría gratuita [se señala el primero](/servicios/consultoria-ia-valencia/).'],
      ['¿Cuánto tarda una automatización?', 'Depende del proceso y de las integraciones. El ritmo se acuerda contigo sin prisas, empezando por lo más sencillo, junto con el alcance.'],
      ['¿Cuánto cuesta automatizar un proceso?', `Automatizar un proceso manual de principio a fin cuesta desde ${eur(DEV_FROM[0].from)}, sin IVA. El alcance y el presupuesto se acuerdan por escrito antes de empezar y, si el alcance cambia a mitad de proyecto, el cambio se presupuesta antes de facturarlo.`],
      ['¿Funciona con las herramientas que ya uso?', 'Sí, a través de sus API: ERP, CRM, tiendas online, contabilidad y mensajería. Si un sistema no tiene API, se construyen puentes de importación y exportación.'],
      ['¿Qué pasa si la automatización falla?', 'Cada automatización incluye gestión de errores, reintentos, registro y supervisión, de modo que el fallo se detecta y se corrige en lugar de pasar desapercibido.'],
    ],
    ctaService: 'ia',
    ctaLabel: 'Pedir propuesta',
  },
  {
    slug: 'desarrollo-software-a-medida-valencia',
    short: 'Software a medida',
    mainKeyword: 'desarrollo de software a medida valencia',
    title: 'Software a medida en Valencia: apps y herramientas con IA',
    description:
      'Desarrollo de software a medida en Valencia: aplicaciones web, herramientas internas e integraciones con IA. Alcance por escrito, y el código es tuyo.',
    h1: 'Desarrollo de software a medida en Valencia',
    card: '¿Una hoja de cálculo o un proveedor frenan tu negocio? Aplicaciones y herramientas a medida, con un presupuesto claro.',
    answer: [
      '¿Una hoja de cálculo, una integración que no existe o un proveedor lento frenan tu negocio? Con una aplicación web o una herramienta interna a medida resuelves ese cuello de botella, con el alcance y el presupuesto por escrito antes de empezar.',
      'El desarrollo asistido por IA acelera la construcción, una persona revisa cada línea antes de entregarla y el código es tuyo.',
    ],
    forWho:
      'Pymes y equipos de operaciones de Valencia (logística y puerto, agroalimentario y exportación, industria, comercio electrónico y servicios) que necesitan una herramienta que el software estándar no cubre.',
    includes: [
      ['Aplicaciones web a medida', 'Portales de cliente, reservas, presupuestos y cuadros de mando, con autenticación, permisos por rol y área de administración.'],
      ['Herramientas internas', 'Paneles de administración, [circuitos de aprobación](/servicios/automatizacion-de-procesos/) y planificadores, con un alcance pequeño y bien definido.'],
      ['Integraciones y API', 'Conexión con [tu ERP](/servicios/odoo-valencia/), CRM, tienda online, contabilidad o transportistas, con gestión de errores y supervisión.'],
      ['Modernización de sistemas heredados', 'Se reconstruye primero el módulo más problemático como aplicación web moderna y se conecta al sistema antiguo, sin reescribirlo todo de golpe.'],
      ['Software multilingüe', 'Interfaces y documentos en castellano, valenciano y los idiomas de tus clientes desde el primer día.'],
      ['Reuniones en Valencia', 'La reunión de definición puede ser en persona, con el mismo huso horario y un trato cercano.'],
    ],
    deliverables: [
      'Alcance y presupuesto por escrito antes de escribir código',
      'Software funcionando durante el proyecto, no solo al final',
      'Código fuente completo en tu propio repositorio, sin licencias ni cuotas por usuario',
      'Configuración de despliegue y documentación',
      'Una sesión de traspaso con tu equipo',
    ],
    faq: [
      ['¿Qué es el desarrollo de software asistido por IA?', 'Es una forma de programar en la que una persona dirige herramientas de IA que generan el código y después lo revisa, prueba y refuerza. Acelera la construcción y mantiene a esa persona responsable de la arquitectura, la seguridad y la calidad.'],
      ['¿Cuánto tarda un proyecto de software a medida?', 'Depende de la herramienta. El ritmo se acuerda contigo sin prisas, junto con el alcance, y puedes empezar por una versión pequeña.'],
      ['¿Cuánto cuesta un software a medida?', `Una aplicación web a medida cuesta desde ${eur(DEV_FROM[1].from)} y una plataforma multilingüe desde ${eur(DEV_FROM[2].from)}, sin IVA. No se cobra por horas: el alcance y el presupuesto se acuerdan antes de empezar y, si el alcance cambia, el cambio se presupuesta por escrito antes de generar ningún coste extra.`],
      ['¿De quién es el código de un software a medida?', 'Tuyo, del todo: recibes el código fuente completo, el repositorio, la configuración de despliegue y la documentación, sin licencias ni cuotas por usuario.'],
      ['¿Se puede integrar con los sistemas que ya uso?', 'Sí. Se conecta con [ERP](/servicios/odoo-valencia/), CRM, tiendas online, contabilidad y mensajería a través de sus API, y se construyen puentes de importación y exportación cuando no hay API.'],
      ['¿Puedo reunirme en persona en Valencia?', 'Sí. Si tu empresa está en Valencia o alrededores, la reunión de definición puede ser en persona; el resto del proyecto, en persona o por videollamada.'],
    ],
    ctaService: 'software',
    ctaLabel: 'Pedir un presupuesto',
    cases: [
      ['Inmobiliaria en República Dominicana', 'Web en cuatro idiomas construida con WordPress headless, WPML y WooCommerce: el equipo gestiona los inmuebles en un solo sitio y la parte pública se desarrolla por separado.'],
    ],
  },
  {
    slug: 'seo-local-valencia',
    short: 'SEO local',
    mainKeyword: 'seo local valencia',
    title: 'SEO local en Valencia: ficha, reseñas y páginas por zona',
    description:
      'SEO local en Valencia: ficha de Google Business Profile, reseñas y páginas por barrio para aparecer en el mapa de Google. Empiezas con una auditoría gratuita.',
    h1: 'SEO local en Valencia',
    card: '¿Tus clientes de la zona no te encuentran en el mapa de Google? Ficha, reseñas y páginas por barrio, con informe mensual.',
    answer: [
      'Quien busca tu servicio en Valencia mira el mapa de Google, compara las reseñas de tres empresas y llama a una. ¿Y si esa no eres tú? El SEO local trabaja tu ficha de Google Business Profile, tus reseñas y tus páginas por barrio para que los clientes de tu zona te encuentren, te elijan y te llamen.',
      'Empiezas con una auditoría gratuita de 20 minutos y cada mes ves las llamadas, las solicitudes de ruta y los formularios que llegan.',
    ],
    forWho:
      'Negocios de Valencia y su área metropolitana que viven de clientes cercanos, también los que atienden a domicilio y los que reciben clientes en varios idiomas.',
    includes: [
      ['Ficha de Google Business Profile', 'Una ficha por dirección, [completa y al día](/guias/seo/google-business-profile/): categorías correctas, lista de servicios, horarios exactos, fotos y publicaciones recientes.'],
      ['Reseñas', 'Una rutina para pedir reseñas y una respuesta a cada reseña recibida, también a las críticas.'],
      ['Páginas por barrio o ciudad', 'Una página por cada zona que atiendes de verdad, con algo cierto sobre ese lugar.'],
      ['Datos coherentes en cada directorio', 'Tu nombre, dirección y teléfono escritos igual en directorios, webs de reseñas y cámaras de comercio, sin duplicados.'],
      ['Varios idiomas', 'Ficha, reseñas y páginas en castellano, en inglés y en los idiomas de tus clientes.'],
      ['Seguimiento mensual', 'Llamadas, solicitudes de ruta y formularios por ciudad, para ver qué aporta cada dirección.'],
    ],
    deliverables: [
      'Auditoría de tu posición en el mapa para tus búsquedas principales, comparada con tus tres competidores más cercanos',
      'Fichas completadas y datos armonizados en los directorios',
      'Páginas por barrio o ciudad con el marcado LocalBusiness instalado',
      'Rutina de petición de reseñas y modelos de respuesta',
      'Informe mensual de visibilidad local y consultas recibidas',
    ],
    faq: [
      ['¿Qué es el SEO local?', 'Es el trabajo que hace que tu empresa aparezca cuando un cliente busca tu servicio cerca de él: tu ficha de Google Business Profile, tus reseñas, tus páginas por barrio y tus datos en los directorios.'],
      ['¿Cuánto cuesta el SEO local?', 'Depende del número de direcciones, de idiomas y de páginas por redactar. Se fija por escrito después de la auditoría gratuita, mes a mes y sin permanencia.'],
      ['¿Cuánto tarda en notarse el SEO local?', 'El resultado llega poco a poco: una ficha completa, con los mismos datos en cada directorio y unos meses de publicaciones, fotos y reseñas constantes, es la que se acerca a los primeros puestos del mapa. El informe mensual muestra el avance.'],
      ['¿El SEO local sirve si atiendo a domicilio?', 'Sí. Se declara tu zona de servicio en la ficha y se publica una página por cada ciudad o barrio que atiendes.'],
      ['¿Puedo pagar para salir primero en el mapa?', 'No. Google indica que no existe forma de pedir ni de pagar un mejor posicionamiento local; se trabajan la relevancia, la distancia y la prominencia.'],
    ],
    ctaService: 'seo',
    ctaLabel: 'Auditoría local gratis',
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
        "Las páginas se deciden a partir de tus servicios y de [las búsquedas reales](/servicios/seo-valencia/)."
      ],
      [
        "Diseño para móvil",
        "Lectura cómoda, botones fáciles de pulsar y formulario corto."
      ],
      [
        "Textos claros",
        "Cada página explica [qué ofreces, para quién](/servicios/branding-valencia/) y cómo contactarte."
      ],
      [
        "Base de SEO",
        "Títulos, datos estructurados, sitemap y redirecciones desde la web anterior."
      ],
      [
        "Velocidad",
        "Imágenes y código ligeros, comprobados con las métricas [Core Web Vitals](/guias/web/core-web-vitals/)."
      ],
      [
        "Medición",
        "[Analítica configurada](/servicios/analitica-web-valencia/) para saber de dónde llegan las consultas."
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
        "Depende del número de páginas, los idiomas y las funciones, como reservas o tienda. Recibes un presupuesto por escrito antes de empezar, y los factores que cambian la cifra están en [precios de páginas web en Valencia](/precios/precio-pagina-web-valencia/)."
      ],
      [
        "¿Puedo conservar mi posicionamiento al cambiar de web?",
        "Sí, si se planifica antes. Se revisan las páginas que ya reciben visitas y cada dirección antigua se redirige con un 301 a su equivalente nueva."
      ],
      [
        "¿La web puede estar en varios idiomas?",
        "Sí. Cada idioma tiene [sus propias páginas y etiquetas hreflang](/servicios/seo-internacional/), para que Google muestre la versión correcta a cada persona."
      ],
      [
        "¿Qué necesito preparar antes de empezar?",
        "Una lista de tus servicios, tus datos de contacto, el logotipo si lo tienes y fotos reales de tu trabajo. El resto se define en la primera conversación."
      ]
    ],
    "ctaService": "web",
    "ctaLabel": "Presupuesto de web",
    "way": [
      [
        "search",
        "Auditoría gratuita de 20 minutos",
        "Cuentas qué vendes, quién te compra y qué falla hoy, sin compromiso."
      ],
      [
        "doc",
        "Alcance y precio por escrito",
        "Recibes por escrito el alcance y el precio antes de empezar."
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
      ],
      [
        "send",
        "Sin permanencia",
        "Cualquiera de las dos partes puede terminar avisando con tiempo."
      ]
    ],
    cases: [
      ['Inmobiliaria en República Dominicana', 'Web inmobiliaria en cuatro idiomas, con fichas de inmuebles que se mantienen al día en todos ellos aunque la oferta cambie cada semana.'],
      ['ValenciaMove', 'Proyecto propio: web para quienes se mudan a Valencia, en más de 20 idiomas, con guías prácticas sobre la llegada a la ciudad.'],
    ],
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
    "forWho": "Pymes y autónomos de Valencia que quieren [ordenar ventas, facturación o inventario](/servicios/consultoria-transformacion-digital/), o que ya usan Odoo y necesitan quien lo cuide.",
    "includes": [
      [
        "Análisis de procesos",
        "Se revisa cómo vendes, compras y facturas para elegir solo los módulos que necesitas."
      ],
      [
        "Instalación y configuración",
        "Usuarios, permisos, impuestos, [plantillas y flujos de trabajo](/servicios/automatizacion-de-procesos/)."
      ],
      [
        "Migración de datos",
        "Clientes, productos y saldos importados y comprobados."
      ],
      [
        "Integraciones",
        "Conexión con [tu web, tienda online](/servicios/tienda-online-valencia/) o herramientas actuales cuando es viable."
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
        "¿Se puede contratar el mantenimiento de un Odoo ya instalado?",
        "Sí. Primero se revisan la versión, los módulos, las personalizaciones y las copias de seguridad, y recibes por escrito qué conviene corregir."
      ],
      [
        "¿Cuánto tarda una implantación de Odoo?",
        "Depende de los módulos, los datos y las integraciones. El ritmo se acuerda contigo junto con el alcance, y se puede empezar por un solo proceso."
      ]
    ],
    "ctaService": "odoo",
    "ctaLabel": "Presupuesto de Odoo",
    "way": [
      [
        "search",
        "Auditoría gratuita de 20 minutos",
        "Cuentas qué vendes, quién te compra y qué falla hoy, sin compromiso."
      ],
      [
        "doc",
        "Alcance y precio por escrito",
        "Recibes por escrito el alcance y el precio antes de empezar."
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
      ],
      [
        "send",
        "Sin permanencia",
        "Cualquiera de las dos partes puede terminar avisando con tiempo."
      ]
    ],
    "noPricing": true
  },
  {
    "slug": "consultoria-marketing-digital-valencia",
    "short": "Consultoría de marketing",
    "mainKeyword": "consultor marketing digital valencia",
    "title": "Consultor de marketing digital en Valencia: qué hacer primero",
    "description": "Consultoría de marketing digital en Valencia: diagnóstico de canales, estrategia y plan de marketing digital por escrito, con prioridades e indicadores.",
    "h1": "Consultoría de marketing digital en Valencia",
    "card": "¿Inviertes en marketing sin saber qué trae clientes? Diagnóstico y plan por escrito.",
    "answer": [
      "¿Haces acciones de marketing y no sabes cuál trae clientes? Consigues un diagnóstico de tus canales, un orden de prioridades y un plan que tu equipo o tu proveedor puede ejecutar.",
      "El alcance y el precio se fijan por escrito antes de empezar."
    ],
    "forWho": "Empresas y autónomos de Valencia que ya invierten en marketing, o van a empezar, y necesitan decidir qué hacer primero.",
    "includes": [
      [
        "Diagnóstico",
        "[Qué canales traen consultas](/servicios/generacion-leads-valencia/), cuáles gastan sin devolver y dónde se pierden los contactos."
      ],
      [
        "Prioridades y presupuesto",
        "Un orden de trabajo según el esfuerzo y el valor de cada acción."
      ],
      [
        "Indicadores",
        "Pocas cifras, [ligadas a consultas y ventas](/servicios/analitica-web-valencia/), para seguir el avance."
      ],
      [
        "Seguimiento",
        "Revisiones periódicas para ajustar el plan con datos."
      ]
    ],
    "deliverables": [
      "Informe de diagnóstico",
      "Plan por escrito con prioridades y presupuesto",
      "Cuadro de indicadores"
    ],
    "faq": [
      [
        "¿Qué hace un consultor de marketing digital?",
        "Revisa cómo consigues clientes, decide contigo qué canales merecen inversión y deja un plan con prioridades e indicadores. La ejecución puede hacerla tu equipo o quedar incluida en el alcance."
      ],
      [
        "¿Qué incluye un plan de marketing digital?",
        "El diagnóstico de tus canales, las acciones ordenadas por esfuerzo y valor, el presupuesto y los indicadores para seguir el avance. Lo recibes por escrito y puede ejecutarlo tu equipo o tu proveedor."
      ],
      [
        "¿Cuánto cuesta una consultoría de marketing?",
        "Depende de cuántos canales se revisan, de los datos que ya tienes y de si quieres solo el plan o también la ejecución. Recibes la cifra por escrito antes de empezar."
      ],
      [
        "¿Sirve una consultoría de marketing si ya tengo una agencia?",
        "Sí. El diagnóstico da [una segunda lectura de lo que se está haciendo](/guias/marketing/marca-blanca/) y de cómo se mide, con recomendaciones que puedes trasladar a tu proveedor."
      ],
      [
        "¿Qué tengo que preparar para una consultoría de marketing?",
        "Acceso de lectura a tu analítica y a tus cuentas publicitarias, si las tienes, y una idea de qué clientes quieres conseguir."
      ]
    ],
    "ctaService": "otro",
    "ctaLabel": "Auditoría gratuita",
    "noPricing": true
  },
  {
    "slug": "consultoria-transformacion-digital",
    "short": "Transformación digital",
    "mainKeyword": "asesoría en transformación digital valencia",
    "title": "Digitalización de pymes y transformación digital en Valencia",
    "description": "Consultoría digital y digitalización de pymes en Valencia: revisión de procesos, plan de digitalización por fases y acompañamiento para tu equipo.",
    "h1": "Asesoría en transformación digital en Valencia",
    "card": "¿Papel, hojas sueltas y tareas repetidas? Plan por fases para la digitalización de tu empresa.",
    "answer": [
      "¿Tu empresa funciona con hojas sueltas, correos reenviados y tareas repetidas a mano? Consigues una revisión de tus procesos y un plan de digitalización por fases, para empezar por lo que más tiempo te ahorra.",
      "El alcance y el precio se fijan por escrito antes de empezar."
    ],
    "forWho": "Pymes y negocios locales de Valencia que quieren digitalizar ventas, administración o atención al cliente antes de comprar más programas. Por ejemplo, restaurantes, hoteles, comercios y asesorías.",
    "includes": [
      [
        "Mapa de procesos empresariales",
        "Cómo entra un cliente, cómo se atiende y cómo se factura, paso a paso."
      ],
      [
        "Elección de herramientas",
        "Qué conservar, qué conectar y qué sustituir, según tu forma de trabajar."
      ],
      [
        "Plan de digitalización por fases",
        "Cada fase con su objetivo, su esfuerzo y su forma de comprobarlo."
      ],
      [
        "Acompañamiento",
        "Formación del equipo y revisión de cada fase, según lo acordado."
      ]
    ],
    "deliverables": [
      "Mapa de tus procesos actuales",
      "Plan de digitalización por escrito",
      "Criterios para comprobar cada fase"
    ],
    "faq": [
      [
        "¿Qué diferencia hay entre digitalización y transformación digital?",
        "La digitalización pasa a formato digital una tarea concreta, como presupuestos, pedidos o partes de trabajo. La transformación digital cambia además la forma de trabajar y de vender. En una pyme se suele empezar por digitalizar uno o dos procesos y ampliar a partir de ahí."
      ],
      [
        "¿Por dónde empieza una transformación digital?",
        "Por los procesos, antes que por los programas. Se anota qué tareas se repiten y dónde se pierde información, y se elige [una primera mejora pequeña y comprobable](/servicios/automatizacion-de-procesos/)."
      ],
      [
        "¿Qué incluye un plan de digitalización para una pyme?",
        "Incluye el mapa de los procesos actuales, las mejoras ordenadas por fases, las herramientas que se conservan o se cambian y la forma de comprobar cada fase. Recibes el plan por escrito y lo puedes ejecutar con tu equipo o con tu proveedor actual."
      ],
      [
        "¿Qué procesos de una empresa conviene digitalizar primero?",
        "Primero los que se repiten a diario y pierden información: presupuestos, pedidos, facturación, citas y seguimiento de clientes. Son buenos ejemplos de digitalización en empresas porque el ahorro se nota pronto y se comprueba fácilmente."
      ],
      [
        "¿Cuánto cuesta digitalizar una pyme?",
        "Depende de cuántos procesos se cambian, de los programas que hay que conectar y de los datos que hay que migrar. Recibes la cifra por escrito antes de empezar."
      ],
      [
        "¿Tengo que cambiar todos mis programas?",
        "No necesariamente. Muchas veces basta con conectar lo que ya usas. La hoja de ruta indica qué conviene conservar y qué sustituir."
      ],
      [
        "¿Hay ayudas para digitalizarse?",
        "Depende de las convocatorias abiertas en cada momento. [El Kit Digital ya no admite solicitudes](/ecosistema/ayudas-subvenciones/kit-digital/). La guía de ayudas de esta web recoge las líneas revisadas y su estado."
      ]
    ],
    "ctaService": "ia",
    "ctaLabel": "Primera revisión",
    "way": [
      [
        "search",
        "Auditoría gratuita de 20 minutos",
        "Cuentas qué vendes, quién te compra y qué falla hoy, sin compromiso."
      ],
      [
        "doc",
        "Alcance y precio por escrito",
        "Recibes por escrito el alcance y el precio antes de empezar."
      ],
      [
        "check",
        "Ejecución y revisión",
        "Ves el avance y apruebas antes de publicar."
      ],
      [
        "send",
        "Entrega y relevo",
        "Recibes los accesos y las instrucciones para tu equipo."
      ],
      [
        "send",
        "Sin permanencia",
        "Cualquiera de las dos partes puede terminar avisando con tiempo."
      ]
    ],
    "noPricing": true
  },
  {
    "slug": "agencia-publicidad-valencia",
    "short": "Publicidad online",
    "mainKeyword": "agencia de publicidad en valencia",
    "title": "Agencia de publicidad en Valencia: campañas online medibles",
    "description": "Publicidad online en Valencia: campañas en Google (búsqueda, display y YouTube), anuncios, páginas de destino y medición de consultas.",
    "h1": "Agencia de publicidad online en Valencia",
    "card": "¿Anuncios que gastan y no traen llamadas? Campañas en Google con consultas medidas.",
    "answer": [
      "¿Pagas anuncios y no sabes cuántas llamadas o formularios traen? Consigues campañas en Google (búsqueda, display y YouTube) con mensajes claros, páginas de destino y cada consulta medida.",
      "El alcance y el precio se fijan por escrito antes de empezar."
    ],
    "forWho": "Negocios de Valencia que quieren captar clientes con publicidad online y ver qué devuelve cada euro.",
    "includes": [
      [
        "Plan de campaña",
        "Objetivo, público, zona y presupuesto antes de activar nada."
      ],
      [
        "Anuncios",
        "Textos y piezas adaptados a [cada formato de Google](/servicios/google-ads-valencia/)."
      ],
      [
        "Páginas de destino",
        "[Una página clara para cada oferta](/servicios/generacion-leads-valencia/), con un contacto fácil."
      ],
      [
        "Medición",
        "[Formularios, llamadas y ventas registrados](/servicios/analitica-web-valencia/) para decidir dónde invertir."
      ]
    ],
    "deliverables": [
      "Plan de campaña por escrito",
      "Campañas configuradas en tu cuenta",
      "Informe de gasto y consultas"
    ],
    "faq": [
      [
        "¿Qué incluye el servicio de publicidad online?",
        "Campañas en Google: búsqueda, display y YouTube, con sus anuncios, páginas de destino y medición de consultas."
      ],
      [
        "¿Cuánto hay que invertir en anuncios?",
        "Depende de tu sector, tu zona y tu objetivo. El presupuesto de anuncios se paga a la plataforma, aparte del trabajo, y se acuerda antes de empezar."
      ],
      [
        "¿La cuenta de anuncios queda a mi nombre?",
        "Sí, así conservas el historial y el control. Los accesos se fijan al inicio."
      ],
      [
        "¿Cuándo se ven resultados con la publicidad online?",
        "Los anuncios pueden traer visitas desde que se aprueban. Afinar palabras, mensajes y presupuesto lleva varias semanas de datos."
      ]
    ],
    "ctaService": "ads",
    "ctaLabel": "Pedir propuesta",
    "noPricing": true
  },
  {
    "slug": "tienda-online-valencia",
    "short": "Tienda online",
    "mainKeyword": "empresa ecommerce valencia",
    "title": "Tienda online y ecommerce en Valencia: diseño y lanzamiento",
    "description": "Creación de tiendas online en Valencia: catálogo, pagos, envíos, textos legales, SEO de base y medición de ventas, con precio por escrito.",
    "h1": "Tiendas online y ecommerce en Valencia",
    "card": "¿Vendes en local o por mensajes? Tienda online con pagos, envíos y medición.",
    "answer": [
      "¿Vendes en tienda o por mensajes y quieres cobrar también por internet? Consigues una tienda online fácil de gestionar, con pagos, envíos y una ficha clara para cada producto.",
      "El alcance y el precio se fijan por escrito antes de empezar."
    ],
    "forWho": "Comercios, fabricantes y marcas de Valencia que quieren vender en internet o renovar una tienda que cuesta mantener.",
    "includes": [
      [
        "Catálogo",
        "Categorías y fichas pensadas para encontrar y comparar."
      ],
      [
        "Pagos y envíos",
        "Métodos de cobro, zonas, tarifas e impuestos configurados."
      ],
      [
        "SEO de base",
        "Títulos, datos estructurados y [redirecciones desde la tienda anterior](/servicios/seo-tecnico/)."
      ],
      [
        "Medición",
        "Ventas y abandonos registrados para saber qué mejorar."
      ]
    ],
    "deliverables": [
      "Alcance y precio por escrito",
      "Tienda publicada y probada con pedidos de prueba",
      "Guía para gestionar productos y pedidos"
    ],
    "faq": [
      [
        "¿Cuánto cuesta una tienda online?",
        "Depende del número de productos, los métodos de pago y envío, los idiomas y la conexión con tu programa de gestión. Recibes la cifra por escrito antes de empezar."
      ],
      [
        "¿Podré gestionar yo los productos de la tienda online?",
        "Sí. Recibes accesos e instrucciones para añadir productos, cambiar precios y revisar pedidos."
      ],
      [
        "¿Se puede conectar la tienda online con mi programa de gestión?",
        "Depende del programa que uses. Se comprueba al definir el alcance, también si trabajas con [Odoo](/servicios/odoo-valencia/)."
      ],
      [
        "¿Qué textos legales necesita una tienda online?",
        "Aviso legal, privacidad, cookies y condiciones de venta. Conviene que tu asesoría revise las condiciones antes de publicar."
      ]
    ],
    "ctaService": "web",
    "ctaLabel": "Presupuesto de tienda",
    "way": [
      [
        "search",
        "Auditoría gratuita de 20 minutos",
        "Cuentas qué vendes, quién te compra y qué falla hoy, sin compromiso."
      ],
      [
        "doc",
        "Alcance y precio por escrito",
        "Recibes por escrito el alcance y el precio antes de empezar."
      ],
      [
        "check",
        "Ejecución y revisión",
        "Ves el avance y apruebas antes de publicar."
      ],
      [
        "send",
        "Entrega y relevo",
        "Recibes los accesos y las instrucciones para tu equipo."
      ],
      [
        "send",
        "Sin permanencia",
        "Cualquiera de las dos partes puede terminar avisando con tiempo."
      ]
    ],
    "noPricing": true
  },
  {
    "slug": "redes-sociales-valencia",
    "short": "Redes sociales",
    "mainKeyword": "agencia redes sociales valencia",
    "title": "Community manager y agencia de redes sociales en Valencia",
    "description": "Gestión de redes sociales en Valencia: plan de contenidos, publicaciones, respuesta a mensajes e informe mensual.",
    "h1": "Gestión de redes sociales en Valencia",
    "card": "¿Perfiles parados? Plan de contenidos, publicaciones e informe mensual.",
    "answer": [
      "¿Tus perfiles llevan semanas parados o publicas sin saber para qué? Consigues un plan de contenidos con sentido comercial, publicaciones constantes e informe mensual.",
      "El alcance y el precio se fijan por escrito antes de empezar."
    ],
    "forWho": "Negocios de Valencia que quieren mantener sus redes activas sin dedicarles las tardes.",
    "includes": [
      [
        "Plan de contenidos",
        "[Temas, formatos y calendario](/servicios/marketing-contenidos-valencia/) según lo que vendes."
      ],
      [
        "Publicaciones",
        "Textos y piezas preparados para tu aprobación."
      ],
      [
        "Comunidad",
        "Criterios de respuesta a comentarios y mensajes."
      ],
      [
        "Informe",
        "Qué se publicó, qué funcionó y qué cambia el mes siguiente."
      ]
    ],
    "deliverables": [
      "Calendario de contenidos",
      "Publicaciones aprobadas y programadas",
      "Informe mensual"
    ],
    "faq": [
      [
        "¿Qué hace un community manager para una empresa de Valencia?",
        "Prepara el plan de contenidos, publica en tus perfiles, acuerda contigo cómo se responde a comentarios y mensajes y te entrega un informe mensual con lo que funcionó. Tú apruebas las publicaciones antes de que salgan y decides qué redes se llevan."
      ],
      [
        "¿En qué redes sociales conviene que esté mi empresa?",
        "En las que usa tu cliente. Es preferible cuidar una o dos que abrir perfiles que quedan vacíos."
      ],
      [
        "¿Cuánto cuesta un community manager?",
        "Depende de cuántas redes se llevan, cuántas publicaciones salen al mes y si hay que producir fotos o vídeo. Recibes la cifra por escrito antes de empezar."
      ],
      [
        "¿Puedo aprobar las publicaciones antes de que salgan?",
        "Sí. Recibes el calendario y las piezas con antelación para revisarlas."
      ],
      [
        "¿La gestión de redes sociales incluye publicidad?",
        "No. Este servicio cubre contenidos y gestión de perfiles; los anuncios de pago tienen su propio servicio de [publicidad online](/servicios/agencia-publicidad-valencia/)."
      ]
    ],
    "ctaService": "redes",
    "ctaLabel": "Propuesta de redes",
    "noPricing": true
  },
  {
    "slug": "generacion-leads-valencia",
    "short": "Generación de leads",
    "mainKeyword": "captación de leads valencia",
    "title": "Captación de leads en Valencia para empresas B2B",
    "description": "Generación de leads en Valencia: oferta, páginas de captación, formularios, seguimiento de contactos y medición hasta la venta.",
    "h1": "Generación de leads para empresas de Valencia",
    "card": "¿Pocas consultas o poco cualificadas? Captación, formularios y seguimiento en un mismo plan.",
    "answer": [
      "¿Llegan pocas consultas, o muchas que no compran? Consigues un sistema de captación con una oferta clara, páginas y formularios que filtran, y seguimiento de cada contacto.",
      "El alcance y el precio se fijan por escrito antes de empezar."
    ],
    "forWho": "Empresas de servicios y B2B de Valencia que venden mediante reunión, visita o presupuesto.",
    "includes": [
      [
        "Cliente y oferta",
        "A quién quieres atraer y qué le propones para que escriba."
      ],
      [
        "Páginas y formularios",
        "Cada vía de entrada con las preguntas que ayudan a cualificar."
      ],
      [
        "Canales",
        "Búsqueda, [anuncios](/servicios/agencia-publicidad-valencia/), contenidos o [correo](/servicios/email-marketing-valencia/), según dónde está tu cliente."
      ],
      [
        "Seguimiento",
        "Registro de cada contacto para saber cuál acaba en venta."
      ]
    ],
    "deliverables": [
      "Plan de captación por escrito",
      "Páginas y formularios publicados",
      "Informe de contactos por canal"
    ],
    "faq": [
      [
        "¿Qué es un lead cualificado?",
        "Un contacto que encaja con tu cliente ideal y tiene una necesidad que puedes resolver. Los criterios se acuerdan contigo antes de empezar."
      ],
      [
        "¿Se puede garantizar un número de leads al mes?",
        "No. Depende del mercado, la oferta y la inversión. Se miden los contactos y su calidad para ajustar el plan cada mes."
      ],
      [
        "¿La generación de leads sirve para vender a empresas?",
        "Sí. En B2B pesan la búsqueda, [los contenidos útiles](/servicios/marketing-contenidos-valencia/) y un seguimiento ordenado, porque la decisión tarda más."
      ],
      [
        "¿Cuánto cuesta un servicio de generación de leads?",
        "Depende de los canales, las páginas de destino necesarias y la conexión con tu CRM. La inversión en anuncios se paga aparte. Recibes la cifra por escrito antes de empezar."
      ]
    ],
    "ctaService": "otro",
    "ctaLabel": "Plan de captación",
    "noPricing": true
  },
  {
    "slug": "branding-valencia",
    "short": "Branding",
    "mainKeyword": "agencia branding valencia",
    "title": "Agencia de branding en Valencia: una marca que se reconoce",
    "description": "Branding en Valencia: posicionamiento, mensaje, identidad visual básica y guía de uso para que tu marca se vea y suene igual en todas partes.",
    "h1": "Branding e identidad de marca en Valencia",
    "card": "¿Tu marca se ve distinta en cada sitio? Mensaje, identidad y guía de uso.",
    "answer": [
      "¿Tu web, tus redes y tus presupuestos parecen de empresas distintas? Consigues un mensaje claro, una identidad visual coherente y una guía para aplicarla.",
      "El alcance y el precio se fijan por escrito antes de empezar."
    ],
    "forWho": "Negocios de Valencia que arrancan una marca o quieren ordenar la que ya tienen.",
    "includes": [
      [
        "Posicionamiento",
        "Para quién eres, qué resuelves y por qué elegirte."
      ],
      [
        "Mensaje",
        "Tono, argumentos y [frases base para tus textos](/servicios/marketing-contenidos-valencia/)."
      ],
      [
        "Identidad visual",
        "Colores, tipografías y uso del logotipo."
      ],
      [
        "Guía de marca",
        "Un documento corto que cualquiera de tu equipo puede seguir."
      ]
    ],
    "deliverables": [
      "Documento de posicionamiento y mensaje",
      "Identidad visual básica",
      "Guía de uso de la marca"
    ],
    "faq": [
      [
        "¿Branding es lo mismo que un logotipo?",
        "No. El logotipo es una pieza. El branding define qué dice tu marca, cómo se ve y cómo se aplica en cada soporte."
      ],
      [
        "¿Tengo que cambiar de logotipo para hacer branding?",
        "No siempre. Si el actual funciona, se conserva y se ordena el resto de la identidad a su alrededor."
      ],
      [
        "¿Cuánto cuesta un proyecto de branding?",
        "Depende de si partes de cero o de una marca existente, de las piezas que necesitas y de los idiomas. Recibes la cifra por escrito antes de empezar."
      ],
      [
        "¿Qué necesito aportar a un proyecto de branding?",
        "Ejemplos de lo que usas hoy, tus clientes habituales y lo que quieres que recuerden de ti."
      ]
    ],
    "ctaService": "otro",
    "ctaLabel": "Presupuesto de marca",
    "way": [
      [
        "search",
        "Auditoría gratuita de 20 minutos",
        "Cuentas qué vendes, quién te compra y qué falla hoy, sin compromiso."
      ],
      [
        "doc",
        "Alcance y precio por escrito",
        "Recibes por escrito el alcance y el precio antes de empezar."
      ],
      [
        "check",
        "Ejecución y revisión",
        "Ves el avance y apruebas antes de publicar."
      ],
      [
        "send",
        "Entrega y relevo",
        "Recibes los accesos y las instrucciones para tu equipo."
      ],
      [
        "send",
        "Sin permanencia",
        "Cualquiera de las dos partes puede terminar avisando con tiempo."
      ]
    ],
    "noPricing": true
  },
  {
    "slug": "marketing-contenidos-valencia",
    "short": "Marketing de contenidos",
    "mainKeyword": "marketing de contenidos valencia",
    "title": "Marketing de contenidos y copywriting en Valencia",
    "description": "Creación de contenidos en Valencia: investigación de búsquedas, calendario, redacción, publicación e informe de visitas y consultas.",
    "h1": "Marketing de contenidos en Valencia",
    "card": "¿Un blog parado o que nadie lee? Temas elegidos por lo que busca tu cliente.",
    "answer": [
      "¿Tienes un blog parado, o artículos que nadie encuentra? Consigues contenidos elegidos según lo que busca tu cliente, revisados contigo y enlazados con tus servicios.",
      "El alcance y el precio se fijan por escrito antes de empezar."
    ],
    "forWho": "Empresas de Valencia que venden un servicio que el cliente investiga antes de contratar.",
    "includes": [
      [
        "Investigación",
        "[Preguntas y búsquedas reales](/servicios/seo-valencia/) de tu cliente."
      ],
      [
        "Calendario",
        "Qué publicar, en qué orden y para qué página."
      ],
      [
        "Redacción y revisión",
        "Textos con datos comprobados y tu conocimiento del oficio."
      ],
      [
        "Medición",
        "Visitas y consultas que llegan desde cada texto."
      ]
    ],
    "deliverables": [
      "Calendario editorial",
      "Textos publicados y enlazados",
      "Informe mensual"
    ],
    "faq": [
      [
        "¿El marketing de contenidos incluye copywriting para la web?",
        "Sí. Además de artículos, el servicio cubre el copywriting de tus páginas de servicio, de la home y de las páginas de destino, escrito a partir de [lo que busca tu cliente](/servicios/seo-valencia/) y revisado contigo antes de publicar."
      ],
      [
        "¿Cada cuánto conviene publicar contenidos en la web?",
        "Con un ritmo que puedas sostener. Pocas piezas útiles y bien enlazadas sirven más que muchas sin propósito."
      ],
      [
        "¿Quién aporta el conocimiento del sector en los artículos?",
        "Tú explicas tu oficio en conversaciones cortas y el texto se prepara a partir de ahí, para tu aprobación."
      ],
      [
        "¿Se usa inteligencia artificial para redactar los contenidos?",
        "Puede usarse como apoyo, [con criterio y revisión humana](/servicios/consultoria-ia-valencia/). Cada dato se comprueba y cada texto se revisa antes de publicar."
      ],
      [
        "¿Cuánto cuesta el marketing de contenidos?",
        "Depende de cuántos textos se publican, de su extensión, de los idiomas y de la investigación que pide cada tema. Recibes la cifra por escrito antes de empezar."
      ]
    ],
    "ctaService": "otro",
    "ctaLabel": "Plan de contenidos",
    "noPricing": true
  },
  {
    "slug": "email-marketing-valencia",
    "short": "Email marketing",
    "mainKeyword": "email marketing valencia",
    "title": "Email marketing en Valencia: correos que tus clientes abren",
    "description": "Email marketing en Valencia: lista con consentimiento, segmentos, campañas, correos automáticos e informe de resultados.",
    "h1": "Email marketing para empresas de Valencia",
    "card": "¿Contactos guardados y sin usar? Campañas y automatizaciones con consentimiento.",
    "answer": [
      "¿Tienes una lista de clientes a la que nunca escribes? Consigues campañas y correos automáticos que llegan con consentimiento, en el momento adecuado y con un motivo claro.",
      "El alcance y el precio se fijan por escrito antes de empezar."
    ],
    "forWho": "Comercios y empresas de Valencia que quieren que un cliente vuelva o [que un contacto avance](/servicios/generacion-leads-valencia/).",
    "includes": [
      [
        "Lista y consentimiento",
        "Revisión de cómo se recogen los datos y cómo darse de baja."
      ],
      [
        "Segmentos",
        "Grupos según interés y relación con tu empresa."
      ],
      [
        "Campañas y automatizaciones",
        "[Bienvenida, seguimiento y recordatorios](/servicios/automatizacion-de-procesos/)."
      ],
      [
        "Medición",
        "Entregas, clics y ventas o consultas generadas."
      ]
    ],
    "deliverables": [
      "Calendario de envíos",
      "Plantillas y automatizaciones configuradas",
      "Informe de resultados"
    ],
    "faq": [
      [
        "¿Puedo enviar email marketing a cualquier contacto?",
        "No. Para enviar correo comercial necesitas consentimiento previo. La excepción son tus clientes: puedes escribirles sobre productos o servicios tuyos similares a los que ya contrataron. En ambos casos, cada envío debe ofrecer una forma sencilla y gratuita de darse de baja."
      ],
      [
        "¿Qué herramienta de email marketing se usa?",
        "La que mejor encaje con tu volumen y con lo que ya tienes. Lo recomendable es que la cuenta quede a tu nombre; se acuerda al inicio."
      ],
      [
        "¿Sirve el email marketing con una lista pequeña?",
        "Sí. Una lista pequeña de clientes reales es un buen punto de partida."
      ],
      [
        "¿Cuánto cuesta el email marketing?",
        "Depende del tamaño de tu lista, los envíos al mes y las automatizaciones. La cuota de la herramienta va aparte. Recibes la cifra por escrito antes de empezar."
      ]
    ],
    "ctaService": "otro",
    "ctaLabel": "Propuesta de email",
    "noPricing": true
  },
]

export const bySlug = (slug) => SERVICES.find((s) => s.slug === slug)
