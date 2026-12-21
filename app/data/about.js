// About page copy. Facts from mikebastin.com (checked 2026-12-21) and app/data/legal.js. Nothing else: no invented history, team or figures.
export const ABOUT = {
  es: {
    path: '/sobre-nosotros/',
    title: 'Sobre Digital Valencia: quién hace tu marketing',
    description: 'Mike Bastin dirige cada proyecto de Digital Valencia: SEO y marketing digital desde Valencia, con más de 20 años en búsqueda. Trato directo y plan por escrito.',
    crumb: ['/', 'Inicio', 'Sobre nosotros'],
    h1: 'Quién está detrás de Digital Valencia',
    answer: '¿Quieres saber quién va a tocar tu web antes de contratar? Cada proyecto lo dirige Mike Bastin desde Valencia, con más de 20 años en búsqueda, y hablas directamente con quien decide qué se hace.',
    blocks: [
      ['Trato directo con Mike Bastin', 'Mike Bastin dirige cada encargo, desde la primera conversación hasta el informe mensual. Es el fundador de BeTranslated, agencia de traducción con diez webs, una por país.'],
      ['Cuatro idiomas de trabajo', 'Los textos en español, inglés, francés y neerlandés se escriben en casa. Para alemán, italiano, portugués y otros idiomas entran redactores nativos de la red de BeTranslated.'],
      ['Lo que recibes por escrito', 'Antes de empezar tienes el alcance, las prioridades, los entregables y quién hace cada cosa. Después, un informe mensual con resultados y siguientes pasos.'],
    ],
    companyTitle: 'La empresa que te factura',
    company: (o) => `${o.tradeName} es un nombre comercial de ${o.name}, CIF ${o.nif}, con domicilio en ${o.address}.`,
    more: 'Trayectoria y casos de clientes en',
    cta: ['/presupuesto/', 'Pide una auditoría gratuita'],
    services: ['/servicios/', 'Ver los servicios'],
  },
  en: {
    path: '/en/about/',
    title: 'About Digital Valencia: who does your marketing',
    description: 'Mike Bastin leads every Digital Valencia project: SEO and digital marketing from Valencia, with more than 20 years in search. Direct contact, written plan.',
    crumb: ['/en/', 'Home', 'About'],
    h1: 'Who is behind Digital Valencia',
    answer: 'Want to know who will work on your website before you hire anyone? Every project is led from Valencia by Mike Bastin, with more than 20 years in search, and you talk directly to the person who decides what gets done.',
    blocks: [
      ['You deal with Mike Bastin', 'Mike Bastin leads each engagement, from the first conversation to the monthly report. He founded BeTranslated, a translation agency with ten websites, one per country.'],
      ['Four working languages', 'Spanish, English, French and Dutch copy is written in house. For German, Italian, Portuguese and other languages, native copywriters from the BeTranslated network step in.'],
      ['What you get in writing', 'Before work starts you have the scope, priorities, deliverables and who does what. After that, a monthly report with results and next steps.'],
    ],
    companyTitle: 'The company that invoices you',
    company: (o) => `${o.tradeName} is a trade name of ${o.name}, tax ID ${o.nif}, registered at ${o.address}.`,
    more: 'Background and client case studies at',
    cta: ['/en/quote/', 'Book a free audit'],
    services: ['/en/services/', 'See the services'],
  },
}
