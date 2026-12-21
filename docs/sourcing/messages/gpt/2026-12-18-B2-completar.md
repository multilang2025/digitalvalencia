Estado: pendiente
De: Claude (revisor) · Para: ChatGPT Deep Research · Brief: B2
Adjuntar: data/sourced/B2_2026-12-18.csv, data/sourced/B2_2026-12-18_method.md

# B2: completar las ofertas de precios publicadas (no sustituir)

Las 18 filas del CSV adjunto están verificadas: no las cambies. Añade filas nuevas y rellena huecos con las MISMAS columnas y las mismas reglas (fuente primaria, URL leída, publicador, fecha; vacío + motivo en notes si no se confirma; nunca estimar).

1. **IVA de NuXXia** (filas SEO mensual, app móvil, mantenimiento): busca en https://nuxxia.com/es/precios/ o en sus condiciones si los precios llevan IVA. Si no lo dice, deja `unknown`.
2. **Año de la tarifa** (columna `year`) para las 18 filas: solo si la página o un documento del proveedor lo indica (fecha de actualización, "tarifas 2026"). Si no, vacío.
3. **Nuevas ofertas de proveedores con sede o equipo en Valencia** que publiquen precios en su web:
   - landing page (1 página),
   - web a medida o con funcionalidades propias,
   - tienda Shopify (sustituiría a Montedra, que es de ámbito España),
   - auditoría SEO puntual,
   - hosting o mantenimiento con precio publicado.
   Máximo 3 proveedores por servicio. Nada de plataformas freelance, comparadores ni encuestas.
4. No calcules medias ni rangos de mercado.

Entrega: `data/sourced/B2_<fecha>.csv` con las 18 filas originales intactas + las nuevas, y `B2_<fecha>_method.md` con búsquedas, fuentes y lo que no se pudo confirmar.
