// English version of the service content (services.js is the Spanish source of truth; keep claims identical).
// Slugs are translated (docs/03): /en/services/<enSlug>/. `es` is the Spanish slug used for hreflang pairs.

import { SEO_FROM, DEV_FROM, eurEn } from './pricing'

export const CASES_EN = [
  {
    name: 'Law firm in Valencia',
    text: 'Four-language website with separate search campaigns per language and SEO per market.',
  },
  {
    name: 'Real estate agency in the Dominican Republic',
    text: 'Four-language website built on headless WordPress, WPML and WooCommerce.',
  },
  {
    name: 'BeTranslated',
    text: 'Own project: a translation agency with ten domains, each aimed at its own market.',
  },
  {
    name: 'ValenciaMove',
    text: 'Own project: a website for people moving to Valencia, in more than 20 languages.',
  },
]

export const WAY_OF_WORKING_EN = [
  ['search', 'Free 20-minute audit', 'You see where the biggest gains are in your situation, with no commitment.'],
  ['doc', 'Written scope and price', 'You get the scope and the price in writing before the work starts.'],
  ['check', 'Delivery', 'The work starts with what adds the most value and every change is checked once it is live.'],
  ['cal', 'Monthly report', 'Every month you get a report on what was done, the results and what comes next.'],
  ['send', 'Month to month', 'No lock-in: either side can end it with fair notice.'],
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
      'Is your website not bringing the enquiries you expect from Google? A free 20-minute audit shows you where the biggest gains are, you get in writing what will be done and you work month to month with no lock-in: you can end it with fair notice.',
      'Every month you get a report with rankings, the AI answers that cite you and the enquiries you received.',
    ],
    forWho:
      'Companies in and around Valencia that want their website to generate enquiries from Google and AI assistants, and prefer a clear, measurable plan to promises.',
    includes: [
      ['Audit and plan', 'You get a review of your site and your visibility on Google and in AI assistants, with a written plan ordered by value.'],
      ['Keywords by intent', 'You learn what your customer searches at each stage, with a focus on commercial and local searches.'],
      ['Technical SEO', '[Crawling, indexing, speed](/en/services/technical-seo/), redirects, sitemaps and structured data fixed and verified.'],
      ['Content', '[Service pages and articles](/en/services/content-marketing-valencia/) written to answer what your customer is looking for.'],
      ['Local SEO', '[Google Business Profile](/en/services/local-seo-valencia/), reviews and local citations, plus pages by service and area where it applies.'],
      ['AI tracking', 'Each month you see whether ChatGPT, Claude, Perplexity and Google’s [AI Overviews cite you](/en/services/ai-seo-geo/), and which enquiries that brings.'],
    ],
    deliverables: [
      'Audit report with fixes ordered by value',
      'Written scope with pages, deliverables and owners',
      'Keyword and page map',
      'Monthly report on rankings, AI answers and enquiries',
    ],
    faq: [
      ['How long does SEO take to work?', 'A trend usually shows after a few months, depending on competition and the state of the site. The first things you will see are the order of fixes and the monthly report.'],
      ['How much does SEO cost?', `SEO starts from ${eurEn(SEO_FROM[0])} a month, with levels from ${eurEn(SEO_FROM[1])} and ${eurEn(SEO_FROM[2])}, excluding VAT, depending on pages, markets and technical work, with the detail on [the price list](/en/pricing/website-cost-valencia/). The scope is set in writing after the free audit, month to month and with no lock-in.`],
      ['Does the SEO service have a lock-in contract?', 'No. The work is month to month and either side can end it with fair notice.'],
      ['How is local SEO different from general SEO?', 'Local SEO works on your [Google Business Profile](/en/guides/seo/google-business-profile/), reviews, local citations and pages by service and area, so you appear when your customer searches near you.'],
      ['Do you also work on visibility in ChatGPT and Google AI?', 'Yes. It is part of the monthly tracking and has its own service: [SEO for AI (GEO)](/en/services/ai-seo-geo/).'],
    ],
    ctaService: 'seo',
    ctaLabel: 'Book the free SEO audit',
    cases: [
      ['ValenciaMove', 'Own project: a website for people moving to Valencia. From March to 25 December 2026 it earned [39,300 clicks from Google](https://mikebastin.com/projects/expat-relocation-valencia/), all from organic search, and it receives more than fifty enquiries a month.'],
      ['Law firm in Valencia', 'Four-language website with SEO per market: each language is positioned on what its own clients search for.'],
    ],
  },
  {
    slug: 'technical-seo',
    es: 'seo-tecnico',
    short: 'Technical SEO',
    title: 'Technical SEO audit services and fixes for your website',
    description:
      'Technical SEO audit services from Valencia: written audit, fixes on WordPress, Shopify or Webflow, migrations with verified redirects and monthly monitoring.',
    h1: 'Technical SEO: audits, fixes and monitoring for your website',
    card: 'If Google cannot crawl or understand your site, it cannot find you: you get the fixes done and verified.',
    answer: [
      'If Google cannot crawl, index and understand your website, your pages do not show up however good they are. You get a written audit with fixes ordered by value, applied directly on your site (or handed to your developers) and checked once they are live.',
    ],
    forWho:
      'Websites that underperform, companies about to change platform, domain or URLs, and businesses with [a multilingual site](/en/services/international-seo/) that want every version to work.',
    includes: [
      ['Written audit', 'Hreflang, canonicals, redirects, sitemaps, indexing, speed and structured data, reviewed in Search Console and with a full site crawl.'],
      ['Fixes done', 'They are applied on WordPress (with WPML, Polylang, TranslatePress or Weglot), Shopify or Webflow, or handed to your development team, and every change is checked.'],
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
      ['What is technical SEO?', 'It is the work on the technical side of a website (crawling, indexing, [speed](/en/guides/web/core-web-vitals/), redirects, structured data) so search engines can read it properly.'],
      ['Does technical SEO include the fixes or only the audit?', 'Both. The fixes are applied directly on your site or handed over in writing to your development team, as you prefer.'],
      ['Which platforms does the technical SEO service cover?', 'WordPress (with WPML, Polylang, TranslatePress or Weglot), Shopify and Webflow.'],
      ['I am changing my site or domain: how do I avoid losing rankings?', 'Every old URL is mapped to its new address, and the redirects are checked before and after launch.'],
    ],
    ctaService: 'seo',
    ctaLabel: 'Free technical audit',
    cases: [
      ['BeTranslated', 'Own project: a translation agency with ten domains. Each one has its own sitemap and its own language and country signals, so Google shows the right site in each market.'],
      ['Real estate agency in the Dominican Republic', 'Property listings change every week and the website has four languages. The technical work is making each change reach all four versions at once.'],
    ],
  },
  {
    slug: 'ai-seo-geo',
    es: 'seo-para-ia-geo',
    short: 'SEO for AI (GEO)',
    title: 'SEO for AI (GEO): get cited in ChatGPT and Google AI',
    description:
      'Rank in ChatGPT, Perplexity and Google AI Overviews: free first review, pages rewritten to be cited and monthly citation tracking.',
    h1: 'SEO for AI (GEO): get cited by ChatGPT, Perplexity and Google',
    card: 'Do your customers ask AI and it does not name you? Pages built so ChatGPT, Perplexity and AI Overviews cite you.',
    answer: [
      'Do your customers ask ChatGPT or Google AI and not get your name? SEO for AI, or GEO (generative engine optimisation), prepares your pages so ChatGPT, Perplexity and Google’s AI Overviews name you when someone asks about what you sell, without losing your Google rankings.',
      'You start with a free 20-minute review: you see whether AI names you today for a few of your customers’ key questions. The full GEO audit, with the sources AI cites and the pages worth preparing, is part of the service.',
    ],
    forWho:
      'Companies that want to be named in AI answers in their customers’ language: professional services, real estate, retail and B2B.',
    includes: [
      ['GEO audit', 'Which buyer questions AI answers, which sources it cites and where your pages can get in.'],
      ['Rewritten pages', '[Clear, citable claims](/en/services/content-marketing-valencia/), named authors and a visible update date.'],
      ['Consistent names', 'Your company, services and claims are named the same way on your site, in profiles and on your market’s platforms.'],
      ['Structured data', 'Validated schema, limited to what the page really states.'],
      ['Media mentions', 'Earned coverage in publications in your market.'],
      ['Monthly tracking', 'Citations in ChatGPT, Claude, Perplexity and AI Overviews are measured every month and [related to the enquiries you receive](/en/services/web-analytics-valencia/).'],
    ],
    deliverables: [
      'GEO audit',
      'Written scope with pages, platforms and buyer questions, ordered by value',
      'Key pages rewritten with structured data',
      'Monthly report on citations and enquiries',
    ],
    faq: [
      ['What is GEO, or SEO for AI?', 'GEO stands for generative engine optimisation: preparing your content so ChatGPT, Perplexity or Google’s AI Overviews use it and cite it in their answers.'],
      ['Is SEO for AI the same as SEO?', 'Not the same, but it builds on it. Your Google rankings stay in the work, and pages designed to be cited are added.'],
      ['Can anyone guarantee that ChatGPT will name my company?', 'Nobody can. The work is to audit where you can get in, prepare the pages and measure every month whether you are cited.'],
      ['Which languages is SEO for AI available in?', 'Spanish, English, French and Dutch in-house. German, Italian, Portuguese and others with native writers from the BeTranslated network.'],
    ],
    ctaService: 'seo',
    ctaLabel: 'Book the free GEO review',
    cases: [
      ['ValenciaMove', 'Own project: AI answers from Google, ChatGPT, Perplexity and Gemini cite 360 of its pages when someone asks about moving to Valencia. Ahrefs counted [1,200 citations in December 2026](https://mikebastin.com/projects/expat-relocation-valencia/).'],
    ],
  },
  {
    slug: 'international-seo',
    es: 'seo-internacional',
    short: 'International SEO',
    title: 'Multilingual SEO services for European markets',
    description:
      'Multilingual SEO services for European markets: one plan for every country, with native keywords and copy per language, hreflang and domain structure.',
    h1: 'International and multilingual SEO services for European markets',
    card: 'Do you sell abroad but your other-language sites bring no enquiries? One plan for all your markets, with native copy.',
    answer: [
      'Do you sell in several countries while your other-language sites generate no enquiries? International SEO is a single plan for every European market you sell in: each language gets its own keyword research and native copywriting, and the whole site shares a common structure so every new language fits the existing ones.',
      'You start with a free 20-minute audit of your site in each language.',
    ],
    forWho:
      'Companies that already sell abroad and want their other-language versions to generate enquiries, or that are deciding which markets to enter first.',
    includes: [
      ['Candidate markets', 'A ranked list of markets (usually 8 to 12), scored on search volume, competition, commercial fit, localisation cost and regulatory burden.'],
      ['Domain structure', 'You choose between country domains, subdomains or subdirectories with a reasoned recommendation.'],
      ['Technical setup', '[Hreflang, sitemaps per language](/en/services/technical-seo/) and localised structured data.'],
      ['Native content', 'Keywords, currency, legal references and trust signals adapted to each market.'],
      ['Local links and citations', 'Local links and citation tracking in ChatGPT, Claude, Perplexity and AI Overviews.'],
      ['Launch in waves', 'You start with three or four markets and keep a second wave as a test.'],
    ],
    deliverables: [
      'Ranked list of candidate markets',
      'Domain structure recommendation',
      'Hreflang, sitemaps per language and localised schema',
      'Monthly report per market: rankings, AI answers and enquiries',
    ],
    faq: [
      ['What do multilingual SEO services include?', 'Keyword research and native copywriting for each language, the domain structure, hreflang and sitemaps per language, local links and a monthly report per market.'],
      ['Which languages does the international SEO service cover?', 'English, French, Spanish and Dutch are written in-house. German, Italian, Portuguese and others are written by natives from the BeTranslated network.'],
      ['Which is better: country domain, subdomain or subdirectory?', 'It is decided with you, based on your markets and current site. It is one of the decisions made at the start of the plan.'],
      ['How many markets should I open at once?', 'The recommendation is to enter three or four first and keep a second wave as a test.'],
      ['Is translating my site the same as international SEO?', 'No. Each language needs its own keyword research and native copywriting; plain translation rarely captures what buyers in each market search for.'],
    ],
    ctaService: 'seo',
    ctaLabel: 'Book the free audit',
    cases: [
      ['BeTranslated', 'Own project: a translation agency with ten domains. Each market has its own keyword research, based on what people search there and not on a translated list.'],
      ['Law firm in Valencia', 'Legal content in four languages, with SEO per market and each term chosen with the precision a law firm requires.'],
    ],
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
      'Spending on ads without knowing what each enquiry costs? Your search campaigns on Google and Microsoft, and your social campaigns on Meta and LinkedIn, are managed with tracking through to the qualified enquiry, so you know what each one costs.',
      'Ad spend is paid directly to Google, Microsoft or Meta; management is a separate fee.',
    ],
    forWho:
      'B2B and B2C companies that want to win customers with search and social ads, in one language or several, and know which campaign brings real enquiries.',
    includes: [
      ['Accounts and campaigns', 'One account or campaign per market and language, each with its own budget and bids.'],
      ['Native ads', 'Keywords, headlines and [landing pages](/en/services/lead-generation-valencia/) written natively in each language.'],
      ['Tracking to the enquiry', '[GA4, Google Tag Manager and a CRM connection](/en/services/web-analytics-valencia/), to measure the cost per qualified enquiry.'],
      ['Monthly optimisation', 'Search terms, keywords, negatives and bids, with a report every month.'],
      ['When it makes sense', 'You find out whether to start with advertising, [with SEO](/en/services/seo-valencia/) or with both together.'],
    ],
    deliverables: [
      'Review of your current accounts, or a plan to get started',
      'Written scope with markets, platforms, campaigns, landing pages and recommended budget',
      'Accounts, ads and tracking through to the qualified enquiry',
      'Monthly report with cost per qualified enquiry',
    ],
    faq: [
      ['How much does a Google Ads agency cost?', 'There are two costs: ad spend, which you pay directly to Google, and the management fee, which is set in writing after the free audit based on the scope.'],
      ['What minimum budget do I need for Google Ads?', 'You get a recommended budget per market in the written scope, after a review of your case and your competition.'],
      ['Which ad platforms are managed besides Google Ads?', 'Campaigns on Microsoft Advertising, Meta and LinkedIn are managed as well as Google Ads.'],
      ['How do I know my Google Ads campaigns work?', 'Tracking is set up through to the qualified enquiry, and you get the cost per enquiry every month.'],
      ['Does Google Ads management have a lock-in contract?', 'No. The work is month to month, with no lock-in.'],
    ],
    ctaService: 'ads',
    ctaLabel: 'Audit my ads',
    cases: [
      ['Law firm in Valencia', 'Search campaigns separated by language: each client sees the ad in their own language and lands on the page in that same language.'],
    ],
  },
  {
    slug: 'web-analytics-valencia',
    es: 'analitica-web-valencia',
    short: 'Web analytics',
    title: 'Web analytics in Valencia: GA4 and Tag Manager setup',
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
      ['Google Tag Manager and GA4 setup', '[Tag Manager container](/en/guides/web-analytics/google-tag-manager/), tags and triggers, with key events defined once and applied in every language.'],
      ['Google Ads conversions', 'Tied to the same definitions, so campaigns and analytics count the same things.'],
      ['Offline conversions', 'Results from your CRM flow back into GA4 and Google Ads, so [bids reflect real value](/en/services/google-ads-valencia/).'],
      ['Consent mode', 'Consent Mode per market, with consent rates in the report.'],
      ['Conversion definition', 'Agreed with you and with sales; it leaves out spam, tests and job applications.'],
      ['Monthly report', 'Which markets convert and which only bring traffic.'],
    ],
    deliverables: [
      'Review of your current setup',
      'Written scope with events, markets, accounts, reports and conversion definition',
      'Tracking installed and tested before the first report',
      'Monthly report with consent rates and budget recommendations',
    ],
    faq: [
      ['What does the Google Tag Manager service include?', 'A review of your current container, the [GA4](/en/guides/web-analytics/ga4/) and Google Ads tags, the triggers for your key events and consent mode, all tested before the first report. If you do not have a container yet, it is created and installed.'],
      ['What is conversion tracking?', 'It means measuring the actions you care about (an enquiry, a call, a purchase) and which channel, campaign or language they come from.'],
      ['How is a website measured when cookie consent is required?', 'With Consent Mode set up for each market: consent rates appear in the report alongside the results.'],
      ['Can I measure sales I close outside the website?', 'Yes. Your CRM is connected to send the results to GA4 and Google Ads, so sales closed by phone or in person count too.'],
      ['Does web analytics also work for online shops?', 'Yes. In an [online shop](/en/services/online-shop-valencia/), cart actions such as adding a product or starting checkout are measured too.'],
    ],
    ctaService: 'analitica',
    ctaLabel: 'Book a free review',
    cases: [
      ['ValenciaMove', 'Own project: clicks and searches are tracked with Search Console, and links and citations in AI answers with Ahrefs. [The charts are published on mikebastin.com](https://mikebastin.com/projects/expat-relocation-valencia/).'],
    ],
  },
  {
    slug: 'ai-consulting-valencia',
    es: 'consultoria-ia-valencia',
    short: 'AI consulting',
    title: 'AI consulting in Valencia: what to automate first',
    description:
      'AI consulting in Valencia, Spain: free 20-minute audit and a written plan on what to automate first, from conversational AI to internal tasks.',
    h1: 'AI consulting in Valencia',
    card: 'Not sure where to start with AI in your company? A written plan with the first task worth automating.',
    answer: [
      'You know AI can give you hours back, but not where to start? A free 20-minute audit shows you the first task in your company worth automating, with which tools, and where a person is still needed.',
      'You get a written plan with priorities and measurement, and a human review in every language where AI publishes something under your name.',
    ],
    forWho:
      'Companies in and around Valencia that serve customers in Spanish, English or other languages and want to use AI with judgement, without losing the trust of each market.',
    includes: [
      ['First task to automate', 'A review of your tools and workflow points to [where AI gives you the most hours back](/en/services/process-automation/).'],
      ['Reviewed machine translation', 'An engine tuned to your sector prepares the first draft and a person who reads the language reviews it where there is risk.'],
      ['Conversational AI for customer service', 'A multilingual assistant answers repetitive questions in the customer’s language, based on your own material, and hands over to a person when the question is too much for it.'],
      ['Reading what your markets say', 'Analysis of reviews, tickets and mentions language by language, to spot patterns a manual review would take weeks to find.'],
      ['Visibility in AI answers', 'Pages and structured data built so that ChatGPT, Claude, Gemini and Perplexity can cite you, with [its own SEO for AI service](/en/services/ai-seo-geo/).'],
      ['Measurement', 'Accuracy on a checked sample, turnaround, cost per published page and results by market.'],
    ],
    deliverables: [
      'The first task in your company worth automating',
      'The specific tools to do it',
      'A written plan with priorities and measurement',
      'Human review in every language where AI publishes something under your name',
    ],
    faq: [
      ['How does AI consulting start?', 'With a free 20-minute audit, in person in Valencia or by video call. [Your tools and workflow](/en/services/digital-transformation-valencia/) are reviewed and you get the scope of the first quarter in writing.'],
      ['Does the AI consultancy cover conversational AI?', 'Yes. The plan can include an assistant that answers repetitive questions in the customer’s language, based on your own material, and hands over to a person when the question is too much for it.'],
      ['Does AI replace the person who translates or writes?', 'You do not have to choose. The machine can prepare the first draft and a person who reads the language checks it is accurate before it is published.'],
      ['Is it only for companies in Valencia?', 'No. It serves companies in Valencia, the rest of Spain and other European countries, in every language they sell in.'],
      ['How much does AI consulting cost?', 'Each fee is set in writing after the free audit. The work is month to month and either side can end it with fair notice.'],
      ['Do you also work on getting ChatGPT to cite me?', 'Yes, and it has its own service: [SEO for AI (GEO)](/en/services/ai-seo-geo/), which you can hire separately or together with the consulting.'],
    ],
    ctaService: 'ia',
    ctaLabel: 'Book the free AI audit',
  },
  {
    slug: 'process-automation',
    es: 'automatizacion-de-procesos',
    short: 'Process automation',
    title: 'Process automation with AI: less manual work',
    description:
      'Process automation with AI in Valencia: documents, data, approvals and reports that stop being done by hand. Scope and price in writing before you start.',
    h1: 'Process automation with AI in Valencia',
    card: 'Copying data by hand from one tool to another? Automations with scope and price in writing.',
    answer: [
      'Do you lose hours copying data from one tool to another, assembling documents by hand or chasing approvals? An automation turns that process into a flow that runs on its own and tells you when something fails.',
      'You describe the process, get the scope and the budget in writing, and the automation is rolled out in stages, starting with the simplest part.',
    ],
    forWho:
      'Small businesses and operations teams in Valencia with repetitive tasks in spreadsheets, email or several tools that do not talk to each other.',
    includes: [
      ['Document assembly', 'Contracts, quotes or customs documents generated from structured data, in several languages if you need them.'],
      ['Data entry and syncing', 'Data moves from one tool to another without copy and paste, with [the integrations needed](/en/services/custom-software-valencia/).'],
      ['Approval chains', 'Workflows with alerts and a record of who approved what and when.'],
      ['Scheduled reports', 'The reports you redo by hand every week are generated and sent on their own.'],
      ['AI where it helps', 'Classification, document reading and drafts, with a person reviewing what goes out under your name.'],
      ['Error handling', 'Every automation ships with error handling, retries, logging and monitoring: a failure is detected instead of buried.'],
    ],
    deliverables: [
      'Scope and budget in writing before you start',
      'The automation in production, with error handling and logging',
      'Documentation for whoever maintains it',
      'A handover session with your team',
    ],
    faq: [
      ['Which process should I automate first?', 'The one that repeats every week, moves data between tools and has clear rules: documents, reports, customer onboarding or approvals. The free audit [points to the first one](/en/services/ai-consulting-valencia/).'],
      ['How long does an automation take?', 'It depends on the process and the integrations. The pace is agreed with you without rush, starting with the simplest part, together with the scope.'],
      ['How much does it cost to automate a process?', `Automating one manual process end to end costs from ${eurEn(DEV_FROM[0].from)}, excluding VAT. Scope and budget are agreed in writing before you start and, if the scope changes mid-project, the change is quoted before it is invoiced.`],
      ['Does it work with the tools I already use?', 'Yes, through their APIs: ERP, CRM, online shops, accounting and messaging. If a system has no API, import and export bridges are built.'],
      ['What happens if the automation fails?', 'Every automation includes error handling, retries, logging and monitoring, so a failure is detected and fixed instead of going unnoticed.'],
    ],
    ctaService: 'ia',
    ctaLabel: 'Ask for a proposal',
  },
  {
    slug: 'custom-software-valencia',
    es: 'desarrollo-software-a-medida-valencia',
    short: 'Custom software',
    title: 'Custom software in Valencia: apps and tools built with AI',
    description:
      'Custom software development in Valencia, Spain: web apps, internal tools and integrations built with AI. Scope and budget in writing, and the code is yours.',
    h1: 'Custom software development in Valencia',
    card: 'Is a spreadsheet or a vendor holding your business back? Custom apps and tools with a clear quote.',
    answer: [
      'Is a spreadsheet, a missing integration or a slow vendor holding your business back? A custom web app or internal tool solves that bottleneck, with the scope and the budget in writing before you start.',
      'AI-assisted development speeds up the build, a person reviews every line before it is delivered and the code is yours.',
    ],
    forWho:
      'Small businesses and operations teams in Valencia (logistics and the port, food and export, industry, e-commerce and services) that need a tool standard software does not cover.',
    includes: [
      ['Custom web apps', 'Customer portals, bookings, quotes and dashboards, with authentication, role-based permissions and an admin area.'],
      ['Internal tools', 'Admin panels, [approval workflows](/en/services/process-automation/) and planners, with a small, well-defined scope.'],
      ['Integrations and APIs', 'Connection to [your ERP](/en/services/odoo-valencia/), CRM, online shop, accounting or carriers, with error handling and monitoring.'],
      ['Legacy system modernisation', 'The most problematic module is rebuilt first as a modern web app and connected to the old system, without rewriting everything at once.'],
      ['Multilingual software', 'Interfaces and documents in Spanish, Valencian and your customers’ languages from day one.'],
      ['Meetings in Valencia', 'The scoping meeting can be in person, in the same time zone, with someone close by to talk to.'],
    ],
    deliverables: [
      'Scope and budget in writing before any code is written',
      'Working software during the project, not only at the end',
      'Full source code in your own repository, with no licences or per-user fees',
      'Deployment configuration and documentation',
      'A handover session with your team',
    ],
    faq: [
      ['What is AI-assisted software development?', 'It is a way of building software in which a person directs AI tools that generate the code, then reviews, tests and hardens it. It speeds up the build and keeps that person accountable for architecture, security and quality.'],
      ['How long does a custom software project take?', 'It depends on the tool. The pace is agreed with you without rush, together with the scope, and you can start with a small first version.'],
      ['How much does custom software cost?', `A custom web app costs from ${eurEn(DEV_FROM[1].from)} and a multilingual platform from ${eurEn(DEV_FROM[2].from)}, excluding VAT. It is not charged by the hour: scope and budget are agreed before you start and, if the scope changes, the change is quoted in writing before any extra cost is generated.`],
      ['Who owns the code of a custom software project?', 'You do, fully: you receive the complete source code, the repository, the deployment configuration and the documentation, with no licences or per-user fees.'],
      ['Can it integrate with the systems I already use?', 'Yes. It connects to [ERP](/en/services/odoo-valencia/), CRM, online shops, accounting and messaging through their APIs, and import and export bridges are built when there is no API.'],
      ['Can I meet in person in Valencia?', 'Yes. If your company is in or around Valencia, the scoping meeting can be in person; the rest of the project can be in person or by video call.'],
    ],
    ctaService: 'software',
    ctaLabel: 'Ask for a quote',
    cases: [
      ['Real estate agency in the Dominican Republic', 'Four-language website built on headless WordPress, WPML and WooCommerce: the team manages the properties in one place and the public side is developed separately.'],
    ],
  },
  {
    slug: 'local-seo-valencia',
    es: 'seo-local-valencia',
    short: 'Local SEO',
    title: 'Local SEO in Valencia: listing, reviews and area pages',
    description:
      'Local SEO in Valencia, Spain: Google Business Profile, reviews and neighbourhood pages to show up on the Google map. You start with a free audit.',
    h1: 'Local SEO in Valencia',
    card: 'Can’t local customers find you on the Google map? Listing, reviews and neighbourhood pages, with a monthly report.',
    answer: [
      'People searching for your service in Valencia look at the Google map, compare the reviews of three companies and call one. What if it is not you? Local SEO works on your Google Business Profile, your reviews and your neighbourhood pages so that customers in your area find you, choose you and call you.',
      'You start with a free 20-minute audit and every month you see the calls, route requests and forms that come in.',
    ],
    forWho:
      'Businesses in Valencia and its metropolitan area that live on nearby customers, including those that serve customers at home and those with customers in several languages.',
    includes: [
      ['Google Business Profile listing', 'One listing per address, [complete and up to date](/en/guides/seo/google-business-profile/): correct categories, service list, exact opening hours, photos and recent posts.'],
      ['Reviews', 'A routine to ask for reviews and a reply to every review received, critical ones included.'],
      ['Neighbourhood or city pages', 'One page for each area you really serve, saying something true about that place.'],
      ['Consistent data in every directory', 'Your name, address and phone written the same way in directories, review sites and chambers of commerce, with no duplicates.'],
      ['Several languages', 'Listing, reviews and pages in Spanish, English and your customers’ languages.'],
      ['Monthly tracking', 'Calls, route requests and forms by city, to see what each address brings.'],
    ],
    deliverables: [
      'Audit of your map position for your main searches, compared with your three closest competitors',
      'Completed listings and harmonised data across directories',
      'Neighbourhood or city pages with LocalBusiness markup installed',
      'A review-request routine and reply templates',
      'Monthly report on local visibility and enquiries received',
    ],
    faq: [
      ['What is local SEO?', 'It is the work that makes your company appear when a customer searches for your service near them: your Google Business Profile, your reviews, your neighbourhood pages and your data in directories.'],
      ['How much does local SEO cost?', 'It depends on the number of addresses, languages and pages to write. It is set in writing after the free audit, month to month, with no lock-in.'],
      ['How long does local SEO take to show?', 'Results build up gradually: a complete listing, with the same data in every directory and a few months of steady posts, photos and reviews, is the one that moves towards the top of the map. The monthly report shows the progress.'],
      ['Does local SEO work if I serve customers at their home?', 'Yes. Your service area is declared on the listing and a page is published for each city or neighbourhood you serve.'],
      ['Can I pay to appear first on the map?', 'No. Google states there is no way to request or pay for better local ranking; relevance, distance and prominence are what get worked on.'],
    ],
    ctaService: 'seo',
    ctaLabel: 'Free local audit',
  },
  {
    "slug": "web-design-valencia",
    "es": "diseno-web-valencia",
    "short": "Web design",
    "title": "Web design in Valencia for freelancers and small firms",
    "description": "Website design in Valencia for freelancers and small businesses: a new site or redesign that is fast, clear on mobile and ready for Google.",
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
        "Pages are decided from your services and from [real searches](/en/services/seo-valencia/)."
      ],
      [
        "Mobile design",
        "Comfortable reading, easy buttons and a short form."
      ],
      [
        "Clear copy",
        "Each page says [what you offer, who it is for](/en/services/branding-valencia/) and how to get in touch."
      ],
      [
        "SEO basics",
        "Titles, structured data, sitemap and redirects from the old site."
      ],
      [
        "Speed",
        "Light images and code, checked against [Core Web Vitals](/en/guides/web/core-web-vitals/)."
      ],
      [
        "Measurement",
        "[Analytics set up](/en/services/web-analytics-valencia/) so you know where enquiries come from."
      ]
    ],
    "deliverables": [
      "Scope and price in writing",
      "Website live and checked on mobile and desktop",
      "301 redirects from old addresses",
      "Access details and instructions to manage the site"
    ],
    "faq": [
      [
        "How much does a website cost in Valencia?",
        "It depends on the number of pages, languages and features such as bookings or a shop. You get the price in writing before work starts, and the factors that change the figure are on [website prices in Valencia](/en/pricing/website-cost-valencia/)."
      ],
      [
        "Can I keep my rankings when I change website?",
        "Yes, if it is planned first. Pages that already get visits are reviewed and every old address gets a 301 redirect to its new equivalent."
      ],
      [
        "Can the website be in several languages?",
        "Yes. Each language has [its own pages and hreflang tags](/en/services/international-seo/), so Google shows the right version to each person."
      ],
      [
        "What do I need to prepare before starting?",
        "A list of your services, your contact details, your logo if you have one and real photos of your work. The rest is defined in the first conversation."
      ]
    ],
    "ctaService": "web",
    "ctaLabel": "Get a website quote",
    "way": [
      [
        "search",
        "Free 20-minute audit",
        "You explain what you sell, who buys and what fails today, with no commitment."
      ],
      [
        "doc",
        "Scope and price in writing",
        "You get the scope and the price in writing before the work starts."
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
      ],
      [
        "send",
        "No lock-in",
        "Either side can end it with fair notice."
      ]
    ],
    cases: [
      ['Real estate agency in the Dominican Republic', 'Real estate website in four languages, with property listings that stay up to date in all of them even though the stock changes every week.'],
      ['ValenciaMove', 'Own project: a website for people moving to Valencia, in more than 20 languages, with practical guides to settling in the city.'],
    ],
  },
  {
    "slug": "odoo-valencia",
    "es": "odoo-valencia",
    "short": "Odoo",
    "title": "Odoo in Valencia: setup, migration and maintenance",
    "description": "Odoo setup and maintenance in Valencia: modules, data migration, training, updates and support, with scope and price in writing.",
    "h1": "Odoo setup and maintenance in Valencia",
    "card": "Customers, invoices and stock in loose spreadsheets? Odoo set up and maintained, with a written scope.",
    "answer": [
      "Are your customers, invoices and stock spread across spreadsheets, or do you have an Odoo nobody maintains? You get Odoo set up around the way you work, your data migrated and your team trained, with maintenance to keep it running.",
      "Scope and price are set in writing before work starts."
    ],
    "forWho": "Small businesses and freelancers in Valencia that want to [organise sales, invoicing or stock](/en/services/digital-transformation-valencia/), or already use Odoo and need someone to look after it.",
    "includes": [
      [
        "Process review",
        "How you sell, buy and invoice is reviewed so you only use the modules you need."
      ],
      [
        "Installation and setup",
        "Users, permissions, taxes, [templates and workflows](/en/services/process-automation/)."
      ],
      [
        "Data migration",
        "Customers, products and balances imported and checked."
      ],
      [
        "Integrations",
        "Connection to [your website, online shop](/en/services/online-shop-valencia/) or current tools where viable."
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
        "It depends on modules, data and integrations. The pace is agreed with you together with the scope, and you can start with a single process."
      ]
    ],
    "ctaService": "odoo",
    "ctaLabel": "Get an Odoo quote",
    "way": [
      [
        "search",
        "Free 20-minute audit",
        "You explain what you sell, who buys and what fails today, with no commitment."
      ],
      [
        "doc",
        "Scope and price in writing",
        "You get the scope and the price in writing before the work starts."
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
      ],
      [
        "send",
        "No lock-in",
        "Either side can end it with fair notice."
      ]
    ],
    "noPricing": true
  },
  {
    slug: 'digital-transformation-valencia',
    es: 'consultoria-transformacion-digital',
    short: 'Digital transformation',
    title: 'Digital transformation consulting in Valencia for SMEs',
    description:
      'Digital transformation consulting in Valencia: a review of your processes and tools, a roadmap in phases and support for your team. Price in writing.',
    h1: 'Digital transformation consulting in Valencia',
    card: 'Paper, loose spreadsheets and repeated tasks? A roadmap in phases to digitalise your company.',
    answer: [
      'Does your company run on loose spreadsheets, forwarded emails and tasks repeated by hand? You get a review of your processes and a roadmap in phases, so you digitalise first whatever saves you the most time.',
      'Scope and price are set in writing before work starts.',
    ],
    forWho:
      'Small and medium-sized businesses in Valencia that want to put sales, admin or customer service in order before buying more software.',
    includes: [
      ['Process map', 'How a customer reaches you, is served and is invoiced, step by step.'],
      ['Choice of tools', 'What to keep, what to connect and what to replace, based on the way you work.'],
      ['Roadmap in phases', 'Each phase with its goal, its effort and a way to check it worked.'],
      ['Support for your team', 'Training for your team and a review of each phase.'],
    ],
    deliverables: [
      'A map of your current processes',
      'A written roadmap',
      'Criteria to check each phase',
    ],
    faq: [
      ['Where does a digital transformation start?', 'With your processes, before any software. You note which tasks are repeated and where information gets lost, and choose a first improvement that is small and easy to check.'],
      ['How much does it cost to digitalise a small business?', 'It depends on how many processes change, which programs have to be connected and how much data has to be moved. You get the figure in writing before you start.'],
      ['Do I have to replace all the software I use?', 'Not necessarily. Often it is enough to connect what you already use. The roadmap shows what is worth keeping and what to replace.'],
      ['Are there grants to digitalise a company in Valencia?', 'It depends on the calls open at the time, as grants change with each one. The grants guide on this website lists the ones that have been reviewed and their current status.'],
    ],
    ctaService: 'ia',
    ctaLabel: 'Ask for a first review',
    way: [
      ['search', 'Free 20-minute audit', 'You explain what you sell, who buys and what fails today, with no commitment.'],
      ['doc', 'Scope and price in writing', 'You get the scope and the price in writing before the work starts.'],
      ['check', 'Work and review', 'You see progress and approve it before it goes live.'],
      ['send', 'Handover', 'You receive the access details and the instructions for your team.'],
      ['send', 'No lock-in', 'Either side can end it with fair notice.'],
    ],
    noPricing: true,
  },
  {
    "slug": "social-media-valencia",
    "es": "redes-sociales-valencia",
    "short": "Social media",
    "title": "Social media agency in Valencia: content with purpose",
    "description": "Social media management in Valencia: content plan, posts, replies to messages and a monthly report.",
    "h1": "Social media management in Valencia",
    "card": "Profiles gone quiet? A content plan, posts and a monthly report.",
    "answer": [
      "Have your profiles been quiet for weeks, or do you post without knowing why? You get a content plan with a commercial purpose, steady posting and a monthly report.",
      "Scope and price are set in writing before you start."
    ],
    "forWho": "Businesses in Valencia that want to keep their social media active without giving up their afternoons.",
    "includes": [
      ["Content plan", "[Topics, formats and a calendar](/en/services/content-marketing-valencia/) based on what you sell."],
      ["Posts", "Copy and pieces prepared for your approval."],
      ["Community", "Rules for replying to comments and messages."],
      ["Report", "What was published, what worked and what changes next month."]
    ],
    "deliverables": [
      "Content calendar",
      "Approved and scheduled posts",
      "Monthly report"
    ],
    "faq": [
      ["Which social networks should my company be on?", "The ones your customer uses. It is better to look after one or two than to open profiles that stay empty."],
      ["How much does a community manager cost?", "It depends on how many networks are managed, how many posts go out each month and whether photos or video have to be produced. You get the figure in writing before you start."],
      ["Do I approve the posts before they go out?", "Yes. You receive the calendar and the pieces in advance so you can review them."],
      ["Does social media management include advertising?", "No. This service covers content and profile management; paid ads have their own [online advertising](/en/services/online-advertising-valencia/) service."]
    ],
    "ctaService": "redes",
    "ctaLabel": "Ask for a proposal",
    "noPricing": true
  },
  {
    "slug": "digital-marketing-consulting-valencia",
    "es": "consultoria-marketing-digital-valencia",
    "short": "Marketing consulting",
    "title": "Digital marketing consultant in Valencia: what to do first",
    "description": "Digital marketing consulting in Valencia: channel diagnosis, priorities, budget and indicators, with a written plan.",
    "h1": "Digital marketing consulting in Valencia",
    "card": "Spending on marketing without knowing what brings customers? A diagnosis and a written plan.",
    "answer": [
      "Are you doing marketing without knowing which actions bring customers? You get a diagnosis of your channels, an order of priorities and a plan your team or your supplier can carry out.",
      "Scope and price are set in writing before you start."
    ],
    "forWho": "Companies and freelancers in Valencia that already invest in marketing, or are about to, and need to decide what to do first.",
    "includes": [
      [
        "Diagnosis",
        "[Which channels bring enquiries](/en/services/lead-generation-valencia/), which spend without giving back and where contacts get lost."
      ],
      [
        "Priorities and budget",
        "An order of work based on the effort and value of each action."
      ],
      [
        "Indicators",
        "A few figures, [tied to enquiries and sales](/en/services/web-analytics-valencia/), to follow progress."
      ],
      [
        "Follow-up",
        "Regular reviews to adjust the plan with data."
      ]
    ],
    "deliverables": [
      "Diagnosis report",
      "Written plan with priorities and budget",
      "Indicator dashboard"
    ],
    "faq": [
      [
        "What does a digital marketing consultant do?",
        "They review how you win customers, decide with you which channels deserve investment and leave a plan with priorities and indicators. Your team can carry it out or it can be included in the scope."
      ],
      [
        "How much does marketing consulting cost?",
        "It depends on how many channels are reviewed, the data you already have and whether you want the plan only or the execution too. You get the figure in writing before you start."
      ],
      [
        "Is marketing consulting useful if I already have an agency?",
        "Yes. The diagnosis gives a second reading of what is being done and how it is measured, with recommendations you can pass on to your supplier."
      ],
      [
        "What do I need to prepare for marketing consulting?",
        "Read access to your analytics and advertising accounts, if you have them, and an idea of the customers you want to win."
      ]
    ],
    "ctaService": "otro",
    "ctaLabel": "Book the free audit",
    "noPricing": true
  },
  {
    "slug": "online-advertising-valencia",
    "es": "agencia-publicidad-valencia",
    "short": "Online advertising",
    "title": "Advertising agency in Valencia: measurable online campaigns",
    "description": "Online advertising in Valencia: Google campaigns (search, display and YouTube), ads, landing pages and enquiry tracking.",
    "h1": "Online advertising agency in Valencia",
    "card": "Ads that spend money and bring no calls? Google campaigns with every enquiry measured.",
    "answer": [
      "Are you paying for ads without knowing how many calls or forms they bring? You get Google campaigns (search, display and YouTube) with clear messages, landing pages and every enquiry measured.",
      "Scope and price are set in writing before you start."
    ],
    "forWho": "Businesses in Valencia that want to win customers through online advertising and see what each euro brings back.",
    "includes": [
      [
        "Campaign plan",
        "Goal, audience, area and budget before anything is switched on."
      ],
      [
        "Ads",
        "Copy and creative adapted to [each Google format](/en/services/google-ads-valencia/)."
      ],
      [
        "Landing pages",
        "[A clear page for each offer](/en/services/lead-generation-valencia/), with an easy way to get in touch."
      ],
      [
        "Measurement",
        "[Forms, calls and sales recorded](/en/services/web-analytics-valencia/) to decide where to invest."
      ]
    ],
    "deliverables": [
      "Written campaign plan",
      "Campaigns set up in your account",
      "Spend and enquiry report"
    ],
    "faq": [
      [
        "What does the online advertising service include?",
        "Google campaigns: search, display and YouTube, with their ads, landing pages and enquiry tracking."
      ],
      [
        "How much should I invest in ads?",
        "It depends on your sector, your area and your goal. The ad budget is paid to the platform, separately from the work, and is agreed before you start."
      ],
      [
        "Is the ad account in my name?",
        "Yes, so you keep the history and the control. Access rights are set at the start."
      ],
      [
        "When does online advertising show results?",
        "Ads can bring visits as soon as they are approved. Fine-tuning keywords, messages and budget takes some weeks of data."
      ]
    ],
    "ctaService": "ads",
    "ctaLabel": "Ask for a proposal",
    "noPricing": true
  },
  {
    "slug": "online-shop-valencia",
    "es": "tienda-online-valencia",
    "short": "Online shop",
    "title": "Online shop in Valencia: design and launch",
    "description": "Online shop development in Valencia: catalogue, payments, shipping, legal texts, basic SEO and sales tracking, with the price in writing.",
    "h1": "Online shops and e-commerce in Valencia",
    "card": "Selling in person or by message? An online shop with payments, shipping and measurement.",
    "answer": [
      "Do you sell in a shop or by message and want to take payments online too? You get an online shop that is easy to run, with payments, shipping and a clear page for every product.",
      "Scope and price are set in writing before you start."
    ],
    "forWho": "Retailers, manufacturers and brands in Valencia that want to sell online or replace a shop that is hard to maintain.",
    "includes": [
      [
        "Catalogue",
        "Categories and product pages built for finding and comparing."
      ],
      [
        "Payments and shipping",
        "Payment methods, zones, rates and taxes set up."
      ],
      [
        "Basic SEO",
        "Titles, structured data and [redirects from the old shop](/en/services/technical-seo/)."
      ],
      [
        "Measurement",
        "Sales and abandoned carts recorded to know what to improve."
      ]
    ],
    "deliverables": [
      "Scope and price in writing",
      "Shop live and tested with test orders",
      "Guide to managing products and orders"
    ],
    "faq": [
      [
        "How much does an online shop cost?",
        "It depends on the number of products, payment and shipping methods, languages and the connection to your management software. You get the figure in writing before you start."
      ],
      [
        "Will I be able to manage the shop’s products myself?",
        "Yes. You receive access and instructions to add products, change prices and check orders."
      ],
      [
        "Can an online shop connect to my management software?",
        "It depends on the program you use. It is checked when the scope is defined, also if you work with [Odoo](/en/services/odoo-valencia/)."
      ],
      [
        "Which legal texts does an online shop need?",
        "Legal notice, privacy, cookies and terms of sale. It is a good idea for your adviser to check the terms before publishing."
      ]
    ],
    "ctaService": "web",
    "ctaLabel": "Get a shop quote",
    "way": [
      [
        "search",
        "Free 20-minute audit",
        "You explain what you sell, who buys and what fails today, with no commitment."
      ],
      [
        "doc",
        "Scope and price in writing",
        "You get the scope and the price in writing before the work starts."
      ],
      [
        "check",
        "Build and review",
        "You see the progress and approve it before it goes live."
      ],
      [
        "send",
        "Handover",
        "You receive the access details and instructions for your team."
      ],
      [
        "send",
        "No lock-in",
        "Either side can end it with fair notice."
      ]
    ],
    "noPricing": true
  },
  {
    "slug": "lead-generation-valencia",
    "es": "generacion-leads-valencia",
    "short": "Lead generation",
    "title": "Lead generation in Valencia for B2B companies",
    "description": "Lead generation in Valencia: offer, landing pages, forms, contact follow-up and measurement through to the sale.",
    "h1": "Lead generation for companies in Valencia",
    "card": "Few enquiries, or poorly qualified ones? Capture, forms and follow-up in one plan.",
    "answer": [
      "Are few enquiries coming in, or many that never buy? You get a capture system with a clear offer, pages and forms that filter, and follow-up of every contact.",
      "Scope and price are set in writing before you start."
    ],
    "forWho": "Service and B2B companies in Valencia that sell through a meeting, a visit or a quote.",
    "includes": [
      [
        "Customer and offer",
        "Who you want to attract and what you offer so they write to you."
      ],
      [
        "Pages and forms",
        "Each entry point with the questions that help to qualify."
      ],
      [
        "Channels",
        "Search, [ads](/en/services/online-advertising-valencia/), content or [email](/en/services/email-marketing-valencia/), depending on where your customer is."
      ],
      [
        "Follow-up",
        "A record of every contact to know which one ends in a sale."
      ]
    ],
    "deliverables": [
      "Written capture plan",
      "Published pages and forms",
      "Contact report by channel"
    ],
    "faq": [
      [
        "What is a qualified lead?",
        "A contact that fits your ideal customer and has a need you can solve. The criteria are agreed with you before you start."
      ],
      [
        "Can a number of leads per month be guaranteed?",
        "No. It depends on the market, the offer and the investment. Contacts and their quality are measured to adjust the plan every month."
      ],
      [
        "Does lead generation work for selling to businesses?",
        "Yes. In B2B, search, [useful content](/en/services/content-marketing-valencia/) and orderly follow-up matter, because decisions take longer."
      ],
      [
        "How much does a lead generation service cost?",
        "It depends on the channels, the landing pages you need and the connection to your CRM. Ad spend is paid separately. You get the figure in writing before you start."
      ]
    ],
    "ctaService": "otro",
    "ctaLabel": "Get a lead plan",
    "noPricing": true
  },
  {
    "slug": "branding-valencia",
    "es": "branding-valencia",
    "short": "Branding",
    "title": "Branding agency in Valencia: a brand people recognise",
    "description": "Branding in Valencia: positioning, message, basic visual identity and usage guide so your brand looks and sounds the same everywhere.",
    "h1": "Branding and brand identity in Valencia",
    "card": "Does your brand look different everywhere? Message, identity and a usage guide.",
    "answer": [
      "Do your website, social profiles and quotes look like they come from different companies? You get a clear message, a consistent visual identity and a guide to apply it.",
      "Scope and price are set in writing before you start."
    ],
    "forWho": "Businesses in Valencia launching a brand or wanting to put order into the one they already have.",
    "includes": [
      [
        "Positioning",
        "Who you are for, what you solve and why choose you."
      ],
      [
        "Message",
        "Tone, arguments and [base sentences for your copy](/en/services/content-marketing-valencia/)."
      ],
      [
        "Visual identity",
        "Colours, typefaces and logo use."
      ],
      [
        "Brand guide",
        "A short document anyone on your team can follow."
      ]
    ],
    "deliverables": [
      "Positioning and message document",
      "Basic visual identity",
      "Brand usage guide"
    ],
    "faq": [
      [
        "Is branding the same as a logo?",
        "No. The logo is one piece. Branding defines what your brand says, how it looks and how it is applied to each medium."
      ],
      [
        "Do I have to change my logo to work on branding?",
        "Not always. If the current one works, it is kept and the rest of the identity is ordered around it."
      ],
      [
        "How much does a branding project cost?",
        "It depends on whether you start from scratch or from an existing brand, the pieces you need and the languages. You get the figure in writing before you start."
      ],
      [
        "What do I need to bring to a branding project?",
        "Examples of what you use today, your usual customers and what you want them to remember about you."
      ]
    ],
    "ctaService": "otro",
    "ctaLabel": "Ask for a brand quote",
    "way": [
      [
        "search",
        "Free 20-minute audit",
        "You explain what you sell, who buys and what fails today, with no commitment."
      ],
      [
        "doc",
        "Scope and price in writing",
        "You get the scope and the price in writing before the work starts."
      ],
      [
        "check",
        "Build and review",
        "You see the progress and approve it before it goes live."
      ],
      [
        "send",
        "Handover",
        "You receive the access details and instructions for your team."
      ],
      [
        "send",
        "No lock-in",
        "Either side can end it with fair notice."
      ]
    ],
    "noPricing": true
  },
  {
    "slug": "content-marketing-valencia",
    "es": "marketing-contenidos-valencia",
    "short": "Content marketing",
    "title": "Content marketing in Valencia: copy that brings enquiries",
    "description": "Content creation in Valencia: search research, calendar, writing, publishing and a report on visits and enquiries.",
    "h1": "Content marketing in Valencia",
    "card": "A stalled blog, or one nobody reads? Topics chosen from what your customer searches for.",
    "answer": [
      "Is your blog stalled, or does nobody find your articles? You get content chosen from what your customer searches for, reviewed with you and linked to your services.",
      "Scope and price are set in writing before you start."
    ],
    "forWho": "Companies in Valencia selling a service that customers research before hiring.",
    "includes": [
      [
        "Research",
        "[Real questions and searches](/en/services/seo-valencia/) from your customers."
      ],
      [
        "Calendar",
        "What to publish, in what order and for which page."
      ],
      [
        "Writing and review",
        "Copy with checked facts and your knowledge of the trade."
      ],
      [
        "Measurement",
        "Visits and enquiries coming from each piece."
      ]
    ],
    "deliverables": [
      "Editorial calendar",
      "Published and linked copy",
      "Monthly report"
    ],
    "faq": [
      [
        "How often should a company publish content?",
        "At a pace you can keep up. A few useful, well-linked pieces do more than many without a purpose."
      ],
      [
        "Who provides the industry knowledge for the articles?",
        "You explain your trade in short conversations and the copy is prepared from there, for your approval."
      ],
      [
        "Is artificial intelligence used to write the content?",
        "It can be used as support, [with judgement and human review](/en/services/ai-consulting-valencia/). Every fact is checked and every text is reviewed before publishing."
      ],
      [
        "How much does content marketing cost?",
        "It depends on how many texts are published, their length, the languages and the research each topic needs. You get the figure in writing before you start."
      ]
    ],
    "ctaService": "otro",
    "ctaLabel": "Ask for a content plan",
    "noPricing": true
  },
  {
    "slug": "email-marketing-valencia",
    "es": "email-marketing-valencia",
    "short": "Email marketing",
    "title": "Email marketing in Valencia: emails your customers open",
    "description": "Email marketing in Valencia: consent-based list, segments, campaigns, automated emails and a report on the results.",
    "h1": "Email marketing for companies in Valencia",
    "card": "Contacts saved and never used? Consent-based campaigns and automations.",
    "answer": [
      "Do you have a customer list you never write to? You get campaigns and automated emails that arrive with consent, at the right moment and with a clear reason.",
      "Scope and price are set in writing before you start."
    ],
    "forWho": "Shops and companies in Valencia that want customers to come back or [contacts to move forward](/en/services/lead-generation-valencia/).",
    "includes": [
      [
        "List and consent",
        "A review of how data is collected and how to unsubscribe."
      ],
      [
        "Segments",
        "Groups by interest and relationship with your company."
      ],
      [
        "Campaigns and automations",
        "[Welcome, follow-up and reminders](/en/services/process-automation/)."
      ],
      [
        "Measurement",
        "Deliveries, clicks and the sales or enquiries generated."
      ]
    ],
    "deliverables": [
      "Sending calendar",
      "Templates and automations set up",
      "Results report"
    ],
    "faq": [
      [
        "Can I send email marketing to any contact?",
        "No. Sending commercial email requires prior consent. The exception is your customers: you can write to them about your own products or services similar to those they already bought. In both cases, every email must offer a simple, free way to unsubscribe."
      ],
      [
        "Which email marketing tool is used?",
        "The one that best fits your volume and what you already have. The recommendation is to keep the account in your name; this is agreed at the start."
      ],
      [
        "Does email marketing work with a small list?",
        "Yes. A small list of real customers is a good starting point."
      ],
      [
        "How much does email marketing cost?",
        "It depends on the size of your list, the emails sent each month and the automations. The tool subscription is separate. You get the figure in writing before you start."
      ]
    ],
    "ctaService": "otro",
    "ctaLabel": "Get an email proposal",
    "noPricing": true
  },
]

export const bySlugEn = (slug) => SERVICES_EN.find((s) => s.slug === slug)
export const enSlugFor = (esSlug) => SERVICES_EN.find((s) => s.es === esSlug)?.slug
