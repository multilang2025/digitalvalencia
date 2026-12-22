// Real events only: each entry must be confirmed on the organiser's official site (dates checked 2026-12-22).
// Entries without `slug` have no page of their own and link to the organiser (`url`). Keep in date order.
export const EVENTS = [
  {
    day: 5, month: 'enero', monthEn: 'January', monthKey: '2027-01', end: '2027-01-05', title: 'Charlas semanales de IA (Valencia Nomads Club)', titleEn: 'Weekly AI talks (Valencia Nomads Club)', venue: 'Mister Cafe, Plaça d’Espanya 6', venueEn: 'Mister Cafe, Plaça d’Espanya 6', topic: 'Inteligencia artificial', topicEn: 'Artificial intelligence', when: '5 ene 2027, 19:30 · sin cuota, con consumición', whenEn: '5 Jan 2027, 19:30 · no fee, please order a drink', url: 'https://www.meetup.com/valencia-digitalnomads-club/events/317851579/',
  },
  {
    day: 13, month: 'enero', monthEn: 'January', monthKey: '2027-01', end: '2027-01-13', title: 'The Founders Table: The Year Ahead', titleEn: 'The Founders Table: The Year Ahead', venue: 'Valencia, lugar por anunciar', venueEn: 'Valencia, venue to be announced', topic: 'Startups', topicEn: 'Startups', when: '13 ene 2027, 18:30 · inscripción sujeta a aprobación', whenEn: '13 Jan 2027, 18:30 · registration subject to approval', url: 'https://www.bodioagency.com/es/events',
  },
  {
    day: 20, month: 'enero', monthEn: 'January', monthKey: '2027-01', end: '2027-01-20', title: 'Build the Harness That Outlives the Agent (ProductTank)', titleEn: 'Build the Harness That Outlives the Agent (ProductTank)', venue: 'Deutsche Telekom IT, Av. del Marqués de Sotelo 6', venueEn: 'Deutsche Telekom IT, Av. del Marqués de Sotelo 6', topic: 'Inteligencia artificial', topicEn: 'Artificial intelligence', when: '20 ene 2027, 19:00 · gratis, en inglés', whenEn: '20 Jan 2027, 19:00 · free, in English', url: 'https://www.meetup.com/producttank-valencia/events/317715277/',
  },
  {
    day: 28, month: 'enero', monthEn: 'January', monthKey: '2027-01', end: '2027-01-28', title: 'Diálogos del Día de la Privacidad 2027 (AEPD e ICAV)', titleEn: 'Privacy Day Dialogues 2027 (AEPD and ICAV)', venue: 'Sede del ICAV, Plaza Tetuán 16', venueEn: 'ICAV headquarters, Plaza Tetuán 16', topic: 'Privacidad e IA', topicEn: 'Privacy and AI', when: '28 ene 2027, 9:00 · gratis, plazas limitadas', whenEn: '28 Jan 2027, 9:00 · free, limited places', url: 'https://www.icav.es/ver/46019/dialogos-del-dia-de-la-privacidad-2027--inteligencia-artificial--ciberseguridad-y-nuevos-horizontes-de-la-privacidad-%A1gratuito.html',
  },
  {
    day: 28, month: 'enero', monthEn: 'January', monthKey: '2027-01', end: '2027-01-28', title: 'Mediterranean Compliance Day (ECIJA)', titleEn: 'Mediterranean Compliance Day (ECIJA)', venue: 'La Gallera Art, Valencia', venueEn: 'La Gallera Art, Valencia', topic: 'Cumplimiento e IA', topicEn: 'Compliance and AI', when: '28 ene 2027, 9:30', whenEn: '28 Jan 2027, 9:30', url: 'https://www.ecija.com/mediterranean-compliance-day/',
  },
  {
    day: 19, month: 'febrero', monthEn: 'February', monthKey: '2027-02', end: '2027-02-21', title: 'Techstars Startup Weekend Valencia', titleEn: 'Techstars Startup Weekend Valencia', venue: 'Las Naves, C/ Joan Verdeguer 16', venueEn: 'Las Naves, C/ Joan Verdeguer 16', topic: 'Startups', topicEn: 'Startups', when: 'del 19 al 21 feb 2027 · en inglés', whenEn: '19 to 21 Feb 2027 · in English', url: 'https://startupweekendvalencia.com/es/tickets',
  },
  {
    day: 24, month: 'febrero', monthEn: 'February', monthKey: '2027-02', end: '2027-02-25', title: 'FORINVEST 2027', titleEn: 'FORINVEST 2027', venue: 'Feria Valencia', venueEn: 'Feria Valencia', topic: 'Empresa y finanzas', topicEn: 'Business and finance', when: '24 y 25 feb 2027', whenEn: '24 and 25 Feb 2027', url: 'https://forinvest.feriavalencia.com/',
  },
  {
    slug: '/eventos/valencia-digital-summit/',
    slugEn: '/en/events/valencia-digital-summit/',
    day: 20, month: 'octubre', monthEn: 'October', monthKey: '2027-10', end: '2027-10-21',
    title: 'Valencia Digital Summit (VDS) 2027',
    titleEn: 'Valencia Digital Summit (VDS) 2027',
    venue: 'Ciudad de las Artes y las Ciencias, Valencia',
    venueEn: 'City of Arts and Sciences, Valencia',
    topic: 'Startups y tecnología',
    topicEn: 'Startups and technology',
    when: 'hasta el 21 oct 2027',
    whenEn: 'until 21 Oct 2027',
  },
]

// Past events drop out on the next regeneration (pages use `revalidate`).
export const upcomingEvents = () => {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Madrid' })
  return EVENTS.filter((e) => e.end >= today)
}
