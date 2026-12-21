// Featured images of the guides, made with Higgsfield (2026-12-21): objects only, no people, no text. Alt text per language.
const img = (file, es, en) => ({ src: `/images/guides/${file}.jpg`, es, en })

export const GUIDE_IMAGES = {
  'seo-local': img('seo-local', 'Maqueta de un barrio con un comercio iluminado en naranja y un marcador de mapa encima', 'Model of a neighbourhood with one shop lit in orange and a map pin above it'),
  'google-business-profile': img('google-business-profile', 'Maqueta de una tienda junto a una ficha con cinco estrellas, una cámara y un reloj', 'Model shop next to a card with five stars, a camera and a clock'),
  'core-web-vitals': img('core-web-vitals', 'Tres indicadores de velocidad con arcos luminosos naranjas', 'Three speed gauges with glowing orange arcs'),
  ga4: img('ga4', 'Gráfico de barras de cristal con una línea luminosa ascendente', 'Glass bar chart with a rising line of light'),
  'google-tag-manager': img('google-tag-manager', 'Caja abierta conectada por cables a varias etiquetas naranjas', 'Open box connected by cables to several orange tags'),
  'google-ads': img('google-ads', 'Cursor naranja en el centro de una diana junto a una pila de monedas', 'Orange cursor on the centre of a target beside a stack of coins'),
  'marca-blanca': img('marca-blanca', 'Caja blanca sin marca unida por una línea de luz a otra con bordes naranjas', 'Unbranded white box joined by a line of light to one with orange edges'),
  'certificado-digital': img('certificado-digital', 'Portátil con un candado naranja, una llave y una tarjeta con chip', 'Laptop with an orange padlock, a key and a chip card'),
  'digital-nomad': img('digital-nomad', 'Portátil y café en una mesa junto a un naranjo en maceta', 'Laptop and coffee on a table next to a potted orange tree'),
}
