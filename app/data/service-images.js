// Featured images of the services, made with Higgsfield (2026-12-22): objects only, no people, no text.
// Keyed by the Spanish slug, shared by both languages. Masters: assets/images/services/.
const img = (file, es, en) => ({ src: `services/${file}`, es, en })

export const SERVICE_IMAGES = {
  'seo-valencia': img('seo-valencia', 'Lupa sobre una fila de bloques que sube, con el más alto en naranja', 'Magnifying glass over a rising row of blocks, the tallest one orange'),
  'seo-tecnico': img('seo-tecnico', 'Mecanismo de engranajes iluminado en naranja junto a una llave inglesa', 'Gear assembly lit in orange beside a wrench'),
  'seo-para-ia-geo': img('seo-para-ia-geo', 'Bocadillo de cristal con una chispa naranja rodeado de tarjetas de fuentes', 'Glass speech bubble with an orange spark circled by source cards'),
  'seo-internacional': img('seo-internacional', 'Globo terráqueo oscuro con meridianos naranjas y pequeñas banderas', 'Dark globe with orange meridians and small flags'),
  'google-ads-valencia': img('google-ads-valencia', 'Megáfono junto a botones naranjas y un cursor', 'Megaphone beside orange buttons and a cursor'),
  'analitica-web-valencia': img('analitica-web-valencia-2', 'Pantalla con una línea ascendente, un gráfico circular y barras en naranja', 'Screen showing a rising line, a donut chart and bars in orange'),
  'consultoria-ia-valencia': img('consultoria-ia-valencia', 'Cubo con una red luminosa sobre un pedestal junto a una brújula', 'Cube with a glowing network on a plinth beside a compass'),
  'automatizacion-de-procesos': img('automatizacion-de-procesos', 'Cinta transportadora con documentos y un brazo robótico', 'Conveyor belt carrying documents with a robotic arm'),
  'desarrollo-software-a-medida-valencia': img('desarrollo-software-a-medida-valencia-2', 'Ventana de aplicación de cristal en la que encajan paneles, uno en naranja', 'Glass application window with panels slotting in, one of them orange'),
  'seo-local-valencia': img('seo-local-valencia', 'Gran marcador naranja sobre un plano de calles plegado', 'Large orange map pin on a folded street map'),
  'diseno-web-valencia': img('diseno-web-valencia', 'Monitor, tableta y móvil con el mismo boceto de una web', 'Monitor, tablet and phone showing the same website layout'),
  'odoo-valencia': img('odoo-valencia', 'Piezas de puzle que forman una plataforma, con una pieza naranja encajando', 'Jigsaw pieces forming a platform, an orange piece clicking in'),
  'consultoria-marketing-digital-valencia': img('consultoria-marketing-digital-valencia', 'Caballo de ajedrez sobre un tablero con un camino iluminado', 'Chess knight on a board with a lit path'),
  'consultoria-transformacion-digital': img('consultoria-transformacion-digital', 'Carpetas de papel que se convierten en láminas de cristal naranjas', 'Paper folders turning into orange glass tiles'),
  'agencia-publicidad-valencia': img('agencia-publicidad-valencia', 'Valla publicitaria en blanco iluminada por un foco', 'Blank billboard lit by a spotlight'),
  'tienda-online-valencia': img('tienda-online-valencia', 'Bolsa de compra, paquetes y un datáfono', 'Shopping bag, parcels and a card terminal'),
  'redes-sociales-valencia': img('redes-sociales-valencia', 'Tarjetas de publicaciones con corazones y bocadillos de chat', 'Post cards with hearts and chat bubbles'),
  'generacion-leads-valencia': img('generacion-leads-valencia', 'Embudo de cristal que filtra esferas oscuras y deja pasar las naranjas', 'Glass funnel filtering dark spheres and releasing orange ones'),
  'branding-valencia': img('branding-valencia', 'Muestrarios de color, un sello y tarjetas en blanco', 'Colour swatches, a stamp and blank cards'),
  'marketing-contenidos-valencia': img('marketing-contenidos-valencia', 'Cuaderno abierto con una pluma que traza una línea de luz', 'Open notebook with a pen drawing a line of light'),
  'email-marketing-valencia': img('email-marketing-valencia', 'Sobres en vuelo sobre una estela naranja, uno iluminado', 'Envelopes flying along an orange trail, one lit up'),
}
