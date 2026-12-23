// Quote form emails (copy lives in data files, see docs/12-editorial-style.md). No dates or response times promised (rule 13).
export const CONFIRMATION = {
  es: {
    subject: (ref) => `${ref} · Hemos recibido tu solicitud de presupuesto`,
    hello: (name) => `Hola ${name},`,
    lines: (ref) => [
      `Hemos recibido tu solicitud de presupuesto (referencia <strong>${ref}</strong>).`,
      'Revisaremos lo que nos cuentas y te responderemos a este mismo correo.',
    ],
    bye: 'El equipo de Digital Valencia',
  },
  en: {
    subject: (ref) => `${ref} · We received your quote request`,
    hello: (name) => `Hello ${name},`,
    lines: (ref) => [
      `We received your quote request (reference <strong>${ref}</strong>).`,
      'We will review what you told us and reply to this same email.',
    ],
    bye: 'The Digital Valencia team',
  },
}
