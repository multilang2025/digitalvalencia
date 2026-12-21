// English version of the service content (services.js is the Spanish source of truth; keep claims identical).
// Slugs are translated (docs/03): /en/services/<enSlug>/. `es` is the Spanish slug used for hreflang pairs.

export const CASES_EN = [
  {
    name: 'Law firm in Valencia',
    text: 'Four-language website with separate search campaigns per language and SEO per market. It receives regular enquiries from commercial searches and is cited in AI Overviews, AI Mode and Perplexity.',
  },
  {
    name: 'Century 21 Perdomo',
    text: 'Dominican real estate agency with a four-language website built on headless WordPress, WPML and WooCommerce.',
  },
  {
    name: 'BeTranslated',
    text: 'Ten country domains with consistent organic rankings across several European markets.',
  },
  {
    name: 'ValenciaMove',
    text: 'Relocation website for people moving to Valencia, in five languages.',
  },
]

export const WAY_OF_WORKING_EN = [
  ['search', 'Free 20-minute audit', 'You see where the biggest gains are in your situation, with no commitment.'],
  ['doc', 'Written scope', 'You get a document with pages, deliverables and who does what, ordered by value.'],
  ['check', 'Delivery', 'The work starts with what adds the most value and every change is checked once it is live.'],
  ['cal', 'Monthly report', 'Every month you get a report on what was done, the results and what comes next.'],
  ['send', 'Month to month', 'No lock-in: either side can end it with 30 days’ notice.'],
]

export const SERVICES_EN = [
  {
    slug: 'seo-valencia',
    es: 'seo-valencia',
    short: 'SEO',
    title: 'SEO service in Valencia: local, technical and content SEO',
    description:
      'Monthly SEO service in Valencia, Spain: local, technical and content SEO, with a written plan, a monthly report and no lock-in. You start with a free audit.',
    h1: 'SEO service in Valencia',
    card: 'Is your website not bringing enquiries from Google? A written plan, a monthly report and no lock-in.',
    answer: [
      'Is your website not bringing the enquiries you expect from Google? A free 20-minute audit shows you where the biggest gains are, you get in writing what will be done and you work month to month with no lock-in: you can end it with 30 days’ notice.',
      'Every month you get a report with rankings, the AI answers that cite you and the enquiries you received.',
    ],
    forWho:
      'Companies in and around Valencia that want their website to generate enquiries from Google and AI assistants, and prefer a clear, measurable plan to promises.',
    includes: [
      ['Audit and plan', 'We review your site and your visibility on Google and in AI assistants, and give you a written plan ordered by value.'],
      ['Keywords by intent', 'We research what your customer searches at each stage, focusing on commercial and local searches.'],
      ['Technical SEO', 'Crawling, indexing, speed, redirects, sitemaps and structured data fixed and verified.'],
      ['Content', 'Service pages and articles written to answer what your customer is looking for.'],
      ['Local SEO', 'Google Business Profile, reviews and local citations, plus pages by service and area where it applies.'],
      ['AI tracking', 'We measure whether ChatGPT, Claude, Perplexity and Google’s AI Overviews cite you, and which enquiries that brings.'],
    ],
    deliverables: [
      'Audit report with fixes ordered by value',
      'Written scope with pages, deliverables and owners',
      'Keyword and page map',
      'Monthly report on rankings, AI answers and enquiries',
    ],
    faq: [
      ['How long does SEO take to work?', 'Usually 3 to 6 months to see a trend, depending on competition and the state of the site. The first things you will see are the order of fixes and the monthly report.'],
      ['How much does SEO cost?', 'It depends on the scope: pages, markets and technical work. We set it in writing after the free audit, and we work month to month with 30 days’ notice.'],
      ['Is there a lock-in contract?', 'No. The work is month to month and either side can end it with 30 days’ notice.'],
      ['How is local SEO different from general SEO?', 'Local SEO works on your Google Business Profile, reviews, local citations and pages by service and area, so you appear when your customer searches near you.'],
      ['Do you also work on visibility in ChatGPT and Google AI?', 'Yes. It is part of the monthly tracking and has its own service: SEO for AI (GEO).'],
    ],
    related: ['technical-seo', 'ai-seo-geo', 'google-ads-valencia'],
    ctaService: 'seo',
    ctaLabel: 'Book the free SEO audit',
  },
  {
    slug: 'technical-seo',
    es: 'seo-tecnico',
    short: 'Technical SEO',
    title: 'Technical SEO: audit and fixes for your website',
    description:
      'Technical SEO from Valencia: written audit, fixes on WordPress, Shopify or Webflow, migrations with verified redirects and monthly monitoring.',
    h1: 'Technical SEO: we audit, fix and monitor your website',
    card: 'If Google cannot crawl or understand your site, it cannot find you: you get the fixes done and verified.',
    answer: [
      'If Google cannot crawl, index and understand your website, your pages do not show up however good they are. You get a written audit with fixes ordered by value, applied directly on your site (or handed to your developers) and checked once they are live.',
    ],
    forWho:
      'Websites that underperform, companies about to change platform, domain or URLs, and businesses with a multilingual site that want every version to work.',
    includes: [
      ['Written audit', 'Hreflang, canonicals, redirects, sitemaps, indexing, speed and structured data, reviewed in Search Console and with a full site crawl.'],
      ['Fixes done', 'We apply them on WordPress (with WPML, Polylang, TranslatePress or Weglot), Shopify or Webflow, or pass them to your development team, and check every change.'],
      ['Monthly monitoring', 'Crawling, indexing and rankings watched every month, with a report per language if your site has several.'],
      ['Migrations', 'Changing platform, domain or URLs: every old address is mapped to the new one and redirects are checked before and after launch.'],
    ],
    deliverables: [
      'Written audit with every fix ordered by value',
      'Fixes applied and verified once live',
      'Migration plan with a redirect map, if you change platform, domain or URLs',
      'Monthly report on crawling, indexing and rankings',
    ],
    faq: [
      ['What is technical SEO?', 'It is the work on the technical side of a website (crawling, indexing, speed, redirects, structured data) so search engines can read it properly.'],
      ['Do you make the fixes or only the audit?', 'Both. We apply them directly on your site or hand them over in writing to your development team, as you prefer.'],
      ['Which platforms do you work with?', 'WordPress (with WPML, Polylang, TranslatePress or Weglot), Shopify and Webflow.'],
      ['I am changing my site or domain: how do I avoid losing rankings?', 'We map every old URL to its new address and check the redirects before and after launch.'],
    ],
    related: ['seo-valencia', 'web-analytics-valencia', 'international-seo'],
    ctaService: 'seo',
    ctaLabel: 'Book a free technical audit',
  },
  {
    slug: 'ai-seo-geo',
    es: 'seo-para-ia-geo',
    short: 'SEO for AI (GEO)',
    title: 'SEO for AI (GEO): get cited in ChatGPT and Google AI',
    description:
      'Rank in ChatGPT, Perplexity and Google AI Overviews: free GEO audit, pages rewritten to be cited and monthly citation tracking.',
    h1: 'SEO for AI (GEO): get cited by ChatGPT, Perplexity and Google',
    card: 'Do your customers ask AI and it does not name you? Pages built so ChatGPT, Perplexity and AI Overviews cite you.',
    answer: [
      'Do your customers ask ChatGPT or Google AI and not get your name? SEO for AI, or GEO (generative engine optimisation), prepares your pages so ChatGPT, Perplexity and Google’s AI Overviews name you when someone asks about what you sell, without losing your Google rankings.',
      'You start with a free GEO audit: which of your customers’ questions AI answers today, which sources it cites and where your pages could be included.',
    ],
    forWho:
      'Companies that want to be named in AI answers in their customers’ language: professional services, real estate, retail and B2B.',
    includes: [
      ['GEO audit', 'Which buyer questions AI answers, which sources it cites and where your pages can get in.'],
      ['Rewritten pages', 'Clear, citable claims, named authors and a visible update date.'],
      ['Consistent names', 'Your company, services and claims are named the same way on your site, in profiles and on your market’s platforms.'],
      ['Structured data', 'Validated schema, limited to what the page really states.'],
      ['Media mentions', 'Earned coverage in publications in your market.'],
      ['Monthly tracking', 'We measure citations in ChatGPT, Claude, Perplexity and AI Overviews and relate them to the enquiries you receive.'],
    ],
    deliverables: [
      'GEO audit',
      'Written scope with pages, platforms and buyer questions, ordered by value',
      'Key pages rewritten with structured data',
      'Monthly report on citations and enquiries',
    ],
    faq: [
      ['What is GEO?', 'GEO stands for generative engine optimisation: preparing your content so ChatGPT, Perplexity or Google’s AI Overviews use it and cite it in their answers.'],
      ['Is it the same as SEO?', 'Not the same, but it builds on it. We keep working on your Google rankings and add pages designed to be cited.'],
      ['Can you guarantee ChatGPT will name me?', 'Nobody can. What we do is audit where you can get in, prepare the pages and measure every month whether you are cited.'],
      ['Which languages do you work in?', 'Spanish, English, French and Dutch in-house. German, Italian, Portuguese and others with native writers from the BeTranslated network.'],
    ],
    related: ['seo-valencia', 'international-seo', 'technical-seo'],
    ctaService: 'seo',
    ctaLabel: 'Book the free GEO audit',
  },
  {
    slug: 'international-seo',
    es: 'seo-internacional',
    short: 'International SEO',
    title: 'International and multilingual SEO for companies',
    description:
      'International SEO from Valencia: one plan for all your markets, with native keywords and copy per language, hreflang and domain structure.',
    h1: 'International and multilingual SEO from Valencia',
    card: 'Do you sell abroad but your other-language sites bring no enquiries? One plan for all your markets, with native copy.',
    answer: [
      'Do you sell in several countries while your other-language sites generate no enquiries? International SEO is a single plan for every European market you sell in: each language gets its own keyword research and native copywriting, and the whole site shares a common structure so every new language fits the existing ones.',
      'You start with a free 20-minute audit of your site in each language.',
    ],
    forWho:
      'Companies that already sell abroad and want their other-language versions to generate enquiries, or that are deciding which markets to enter first.',
    includes: [
      ['Candidate markets', 'A ranked list of markets (usually 8 to 12), scored on search volume, competition, commercial fit, localisation cost and regulatory burden.'],
      ['Domain structure', 'We advise on country domains, subdomains or subdirectories.'],
      ['Technical setup', 'Hreflang, sitemaps per language and localised structured data.'],
      ['Native content', 'Keywords, currency, legal references and trust signals adapted to each market.'],
      ['Local links and citations', 'Local links and citation tracking in ChatGPT, Claude, Perplexity and AI Overviews.'],
      ['Launch in waves', 'We enter three or four markets first and keep a second wave as a test.'],
    ],
    deliverables: [
      'Ranked list of candidate markets',
      'Domain structure recommendation',
      'Hreflang, sitemaps per language and localised schema',
      'Monthly report per market: rankings, AI answers and enquiries',
    ],
    faq: [
      ['Which languages do you cover?', 'English, French, Spanish and Dutch are written in-house. German, Italian, Portuguese and others are written by natives from the BeTranslated network.'],
      ['Country domain, subdomain or subdirectory?', 'We decide with you based on your markets and current site. It is one of the decisions made at the start of the plan.'],
      ['How many markets should I open at once?', 'We recommend entering three or four first and keeping a second wave as a test.'],
      ['Is translating my site the same as international SEO?', 'No. Each language needs its own keyword research and native copywriting; plain translation rarely captures what buyers in each market search for.'],
    ],
    related: ['technical-seo', 'ai-seo-geo', 'google-ads-valencia'],
    ctaService: 'seo',
    ctaLabel: 'Book the free audit',
  },
  {
    slug: 'google-ads-valencia',
    es: 'google-ads-valencia',
    short: 'Google Ads / SEM',
    title: 'SEM and Google Ads agency in Valencia',
    description:
      'SEM agency in Valencia: Google Ads, Microsoft Ads, Meta and LinkedIn campaigns tracked through to the qualified enquiry, with a monthly report.',
    h1: 'SEM and Google Ads agency in Valencia',
    card: 'Paying for clicks without knowing which campaign brings real enquiries? Tracking through to the qualified enquiry, with cost per enquiry every month.',
    answer: [
      'Spending on ads without knowing what each enquiry costs? Your search advertising on Google Ads, Microsoft Advertising, Meta and LinkedIn is managed with tracking through to the qualified enquiry, so you know what each one costs.',
      'Ad spend is paid directly to Google, Microsoft or Meta; management is a separate fee.',
    ],
    forWho:
      'B2B and B2C companies that want to win customers with search ads, in one language or several, and know which campaign brings real enquiries.',
    includes: [
      ['Accounts and campaigns', 'One account or campaign per market and language, each with its own budget and bids.'],
      ['Native ads', 'Keywords, headlines and landing pages written natively in each language.'],
      ['Tracking to the enquiry', 'GA4, Google Tag Manager and a CRM connection, to measure the cost per qualified enquiry.'],
      ['Monthly optimisation', 'Search terms, keywords, negatives and bids, with a report every month.'],
      ['When it makes sense', 'We tell you whether to start with advertising, SEO or both together.'],
    ],
    deliverables: [
      'Review of your current accounts, or a plan to get started',
      'Written scope with markets, platforms, campaigns, landing pages and recommended budget',
      'Accounts, ads and tracking through to the qualified enquiry',
      'Monthly report with cost per qualified enquiry',
    ],
    faq: [
      ['How much does a Google Ads agency cost?', 'There are two costs: ad spend, which you pay directly to Google, and our management fee, which we set in writing after the free audit based on the scope.'],
      ['What minimum budget do I need?', 'We recommend a budget per market in the written scope, after reviewing your case and your competition.'],
      ['Do you only work on Google Ads?', 'We also work on Microsoft Advertising, Meta and LinkedIn.'],
      ['How do I know the campaigns work?', 'We set up tracking through to the qualified enquiry and report the cost per enquiry every month.'],
      ['Is there a lock-in contract?', 'No. The work is month to month, with 30 days’ notice.'],
    ],
    related: ['web-analytics-valencia', 'seo-valencia', 'international-seo'],
    ctaService: 'ads',
    ctaLabel: 'Book an audit of your ads',
  },
  {
    slug: 'web-analytics-valencia',
    es: 'analitica-web-valencia',
    short: 'Web analytics',
    title: 'Web analytics in Valencia: GA4 and conversion tracking',
    description:
      'Web analytics from Valencia: GA4, Google Tag Manager and conversion tracking with CRM, consent mode and a monthly report per market.',
    h1: 'Web analytics and conversion tracking from Valencia',
    card: 'Not sure where your enquiries come from? GA4, Tag Manager and conversions measured through to your CRM.',
    answer: [
      'Not sure which channel, which page or, if you sell in several languages, which market brings you enquiries and sales? With GA4 and Google Tag Manager set up properly, you know.',
      'Key events (forms, downloads, calls, cart actions) are defined once and applied in every language, and Google Ads conversions use the same definitions so the reports match.',
    ],
    forWho:
      'Companies that do not know where their enquiries come from, whose Google Ads and Analytics numbers do not match, or that sell in several languages and markets.',
    includes: [
      ['GA4 and Tag Manager', 'Setup with key events defined once and applied in every language.'],
      ['Google Ads conversions', 'Tied to the same definitions, so campaigns and analytics count the same things.'],
      ['Offline conversions', 'Results from your CRM flow back into GA4 and Google Ads, so bids reflect real value.'],
      ['Consent mode', 'Consent Mode per market, with consent rates in the report.'],
      ['Conversion definition', 'Agreed with you and with sales: we filter out spam, tests and job applications.'],
      ['Monthly report', 'Which markets convert and which only bring traffic.'],
    ],
    deliverables: [
      'Review of your current setup',
      'Written scope with events, markets, accounts, reports and conversion definition',
      'Tracking installed and tested before we report',
      'Monthly report with consent rates and budget recommendations',
    ],
    faq: [
      ['What is conversion tracking?', 'It means measuring the actions you care about (an enquiry, a call, a purchase) and which channel, campaign or language they come from.'],
      ['What about cookie consent?', 'We set up Consent Mode for each market and report consent rates alongside the results.'],
      ['Can I measure sales I close outside the website?', 'Yes. We connect your CRM to send the results to GA4 and Google Ads.'],
      ['Do you work with online shops?', 'Yes. We also measure cart actions.'],
    ],
    related: ['google-ads-valencia', 'technical-seo', 'seo-valencia'],
    ctaService: 'analitica',
    ctaLabel: 'Book a free review',
  },
  {
    "slug": "web-design-valencia",
    "es": "diseno-web-valencia",
    "short": "Web design",
    "title": "Web design in Valencia for freelancers and small firms",
    "description": "Web design in Valencia for freelancers and small businesses: a new site or redesign that is fast, clear on mobile and ready for Google. Price in writing.",
    "h1": "Web design in Valencia",
    "card": "Does your website look dated or bring no enquiries? A new site or redesign, with scope and price in writing.",
    "answer": [
      "Does your website look dated, load slowly or bring no messages? You get a new site or a redesign built so your customer understands what you sell and contacts you from a phone, with the SEO basics in place from day one.",
      "Scope and price are set in writing before work starts."
    ],
    "forWho": "Freelancers and small businesses in Valencia that need a first website, or want to replace one that no longer brings customers.",
    "includes": [
      [
        "Structure built on what customers search",
        "Pages are decided from your services and from real searches."
      ],
      [
        "Mobile design",
        "Comfortable reading, easy buttons and a short form."
      ],
      [
        "Clear copy",
        "Each page says what you offer, who it is for and how to get in touch."
      ],
      [
        "SEO basics",
        "Titles, structured data, sitemap and redirects from the old site."
      ],
      [
        "Speed",
        "Light images and code, checked against Core Web Vitals."
      ],
      [
        "Measurement",
        "Analytics set up so you know where enquiries come from."
      ]
    ],
    "deliverables": [
      "Scope and price in writing",
      "Website live and checked on phone and desktop",
      "301 redirects from old addresses",
      "Access details and instructions to manage the site"
    ],
    "faq": [
      [
        "How much does a website cost in Valencia?",
        "It depends on the number of pages, languages and features such as bookings or a shop. The pricing page shows market ranges, and you get a fixed figure in writing before work starts."
      ],
      [
        "Can I keep my rankings when I change website?",
        "Yes, if it is planned first. Pages that already get visits are reviewed and every old address gets a 301 redirect to its new equivalent."
      ],
      [
        "Can the website be in several languages?",
        "Yes. Each language has its own pages and hreflang tags, so Google shows the right version to each person."
      ],
      [
        "What do I need to prepare before starting?",
        "A list of your services, your contact details, your logo if you have one and real photos of your work. The rest is defined in the first conversation."
      ]
    ],
    "related": [
      "seo-valencia",
      "technical-seo",
      "web-analytics-valencia"
    ],
    "ctaService": "web",
    "ctaLabel": "Get a quote for your website",
    "way": [
      [
        "search",
        "First conversation",
        "You explain what you sell, who buys and what fails today, with no commitment."
      ],
      [
        "doc",
        "Scope and price in writing",
        "You get pages or modules, deliverables, timing and price before work starts."
      ],
      [
        "check",
        "Build and review",
        "You see progress on a test site and approve it before it goes live."
      ],
      [
        "send",
        "Launch and handover",
        "It goes live, gets checked and you receive the access details and instructions."
      ]
    ],
    "caseNames": [
      "Century 21 Perdomo",
      "ValenciaMove"
    ]
  },
  {
    "slug": "odoo-valencia",
    "es": "odoo-valencia",
    "short": "Odoo",
    "title": "Odoo setup and maintenance in Valencia",
    "description": "Odoo setup and maintenance in Valencia: modules, data migration, training, updates and support, with scope and price in writing.",
    "h1": "Odoo setup and maintenance in Valencia",
    "card": "Customers, invoices and stock in loose spreadsheets? Odoo set up and maintained, with a written scope.",
    "answer": [
      "Are your customers, invoices and stock spread across spreadsheets, or do you have an Odoo nobody maintains? You get Odoo set up around the way you work, your data migrated and your team trained, with maintenance to keep it running.",
      "Scope and price are set in writing before work starts."
    ],
    "forWho": "Small businesses and freelancers in Valencia that want to organise sales, invoicing or stock, or already use Odoo and need someone to look after it.",
    "includes": [
      [
        "Process review",
        "How you sell, buy and invoice is reviewed so you only use the modules you need."
      ],
      [
        "Installation and setup",
        "Users, permissions, taxes, templates and workflows."
      ],
      [
        "Data migration",
        "Customers, products and balances imported and checked."
      ],
      [
        "Integrations",
        "Connection to your website, online shop or current tools where viable."
      ],
      [
        "Training",
        "Sessions where your team works on its own cases."
      ],
      [
        "Maintenance",
        "Backups, updates, issue fixing and small changes."
      ]
    ],
    "deliverables": [
      "Scope and price in writing",
      "Odoo set up with your data",
      "User guide for your team",
      "Maintenance plan stating what it covers"
    ],
    "faq": [
      [
        "What is Odoo?",
        "Odoo is modular business software that brings sales, CRM, invoicing, stock, projects and website into one system. You turn on the apps you need and can add others later."
      ],
      [
        "Is Odoo free?",
        "The Community edition is open source with no licence fee. The Enterprise edition is paid per user to Odoo. Hosting, setup and maintenance are separate costs in both cases."
      ],
      [
        "Can you maintain an Odoo that is already installed?",
        "Yes. The version, modules, customisations and backups are reviewed first, and you get in writing what should be fixed."
      ],
      [
        "How long does an Odoo setup take?",
        "It depends on modules, data and integrations. The timing is set in writing with the scope, and you can start with a single process."
      ]
    ],
    "related": [
      "web-design-valencia",
      "web-analytics-valencia"
    ],
    "ctaService": "odoo",
    "ctaLabel": "Get an Odoo quote",
    "way": [
      [
        "search",
        "First conversation",
        "You explain what you sell, who buys and what fails today, with no commitment."
      ],
      [
        "doc",
        "Scope and price in writing",
        "You get pages or modules, deliverables, timing and price before work starts."
      ],
      [
        "check",
        "Build and review",
        "You see progress on a test site and approve it before it goes live."
      ],
      [
        "send",
        "Launch and handover",
        "It goes live, gets checked and you receive the access details and instructions."
      ]
    ],
    "caseNames": [],
    "noPricing": true
  },
]

export const bySlugEn = (slug) => SERVICES_EN.find((s) => s.slug === slug)
export const enSlugFor = (esSlug) => SERVICES_EN.find((s) => s.es === esSlug)?.slug
