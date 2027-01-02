// About page copy. Facts from mikebastin.com (checked 2026-12-21) and app/data/legal.js. Nothing else: no invented history, team or figures.
// Team: same people, roles and portraits as betranslated.com/digital/about/, without Annalisa (Mike, 2027-01-02). Photos: public/media/team/.
const TEAM = [
  ['michael', 'Mike Bastin', 'Fundador y CEO', 'Founder and CEO'],
  ['maral', 'Maral', 'Ventas y gestión de proyectos', 'Sales and project management'],
  ['suzy', 'Suzy', 'Ventas y gestión de proyectos', 'Sales and project management'],
  ['elena', 'Elena', 'Ventas y gestión de proyectos', 'Sales and project management'],
  ['caridad', 'Caridad', 'RR. HH. y SEO multilingüe', 'HR and multilingual SEO'],
]
const team = (i) => TEAM.map((m) => ({ photo: `/media/team/${m[0]}.webp`, name: m[1], role: m[i] }))

export const ABOUT = {
  es: {
    path: '/sobre-nosotros/',
    title: 'Consultor SEO en Valencia: Mike Bastin, Digital Valencia',
    description: 'Consultor SEO en Valencia: Mike Bastin dirige cada proyecto de Digital Valencia, con más de 20 años en búsqueda. Trato directo y plan por escrito.',
    crumb: ['/', 'Inicio', 'Sobre nosotros'],
    h1: 'Consultor SEO en Valencia: quién está detrás de Digital Valencia',
    answer: '¿Quieres saber quién va a tocar tu web antes de contratar? Cada proyecto lo dirige Mike Bastin, consultor SEO en Valencia con más de 20 años en búsqueda, y hablas directamente con quien decide qué se hace. Digital Valencia es la nueva marca de BeTranslated para el marketing digital.',
    blocks: [
      ['Trato directo con Mike Bastin', 'Mike Bastin dirige cada encargo, desde la primera conversación hasta el informe mensual. Es el fundador de BeTranslated, agencia de traducción con diez webs, una por mercado.'],
      ['Cuatro idiomas de trabajo', 'Los textos en español, inglés, francés y neerlandés se escriben en casa. Para alemán, italiano, portugués y otros idiomas entran redactores nativos de la red de BeTranslated.'],
      ['Lo que recibes por escrito', 'Antes de empezar tienes por escrito el alcance y el precio. Después, un informe mensual con resultados y siguientes pasos.'],
    ],
    teamTitle: 'El equipo detrás de cada proyecto',
    teamIntro: 'Digital Valencia cuenta con el mismo equipo que BeTranslated.',
    team: team(2),
    companyTitle: 'La empresa que te factura',
    company: (o) => `${o.tradeName} es un nombre comercial de ${o.name}, CIF ${o.nif}, con domicilio en ${o.address}.`,
    more: 'Trayectoria y casos de clientes en',
    cta: ['/presupuesto/?servicio=auditoria', 'Pide una auditoría gratuita'],
    services: ['/servicios/', 'Ver los servicios'],
  },
  en: {
    path: '/en/about/',
    title: 'SEO consultant in Valencia: Mike Bastin, Digital Valencia',
    description: 'SEO consultant in Valencia: Mike Bastin leads every Digital Valencia project, with more than 20 years in search. Direct contact, written plan.',
    crumb: ['/en/', 'Home', 'About'],
    h1: 'SEO consultant in Valencia: who is behind Digital Valencia',
    answer: 'Want to know who will work on your website before you hire anyone? Every project is led by Mike Bastin, an SEO consultant in Valencia with more than 20 years in search, and you talk directly to the person who decides what gets done. Digital Valencia is BeTranslated’s new brand for digital marketing.',
    blocks: [
      ['You deal with Mike Bastin', 'Mike Bastin leads each engagement, from the first conversation to the monthly report. He founded BeTranslated, a translation agency with ten websites, one per market.'],
      ['Four working languages', 'Spanish, English, French and Dutch copy is written in-house. For German, Italian, Portuguese and other languages, native copywriters from the BeTranslated network step in.'],
      ['What you get in writing', 'Before work starts you have the scope and the price in writing. After that, a monthly report with results and next steps.'],
    ],
    teamTitle: 'The team behind every project',
    teamIntro: 'Digital Valencia has the same team as BeTranslated.',
    team: team(3),
    companyTitle: 'The company that invoices you',
    company: (o) => `${o.tradeName} is a trade name of ${o.name}, tax ID ${o.nif}, registered at ${o.address}.`,
    more: 'Background and client case studies at',
    cta: ['/en/quote/?service=auditoria', 'Book a free audit'],
    services: ['/en/services/', 'See the services'],
  },
}
