# Paquete de precios digitales · BORRADOR

## Archivos

- `precios-digitales-valencia-2027_BORRADOR.xlsx`: libro editable con siete hojas, datos de origen, fórmulas de normalización, trazabilidad, limitaciones, incidencias y los dos gráficos.
- `grafico-1-ofertas.svg` y `grafico-1-ofertas.png`: ofertas publicadas por servicio, separadas entre pago único y cuota mensual.
- `grafico-2-primer-ano.svg` y `grafico-2-primer-ano.png`: costes del primer año calculables para web corporativa; no hay una barra respaldada por fuente para tienda online.

## Entradas usadas

- `data/sourced/B2_2026-12-18.csv` (18 filas; consultadas el 18-12-2026).
- `data/sourced/B2_2026-12-18_method.md`.
- `data/sourced/REVIEW_2026-12-18.md`.
- `docs/sourcing/S1-skywork-precios-workbook.md`.
- `DESIGN.md`.
- Handoff local `Digital_Valencia_—_Local_Desktop_handoff_for_S1.md`.

## Producción

Generado localmente por Skywork con Python, openpyxl y Pillow después de que el servicio remoto de Skywork Excel no estuviera disponible. Las fórmulas del libro permanecen editables y referencian `Ofertas_origen` y la celda nombrada `IVA`.

## Uso y licencia

Trabajo original para la presentación, el libro y los gráficos generados. Esta declaración no relicencia el material fuente ni las tarifas publicadas por los proveedores.

Página de destino: `/precios/precio-pagina-web-valencia/`.

## Incidencias abiertas

- El año de publicación o vigencia de las 18 tarifas no está confirmado; 2027 es solo la etiqueta editorial del paquete.
- El IVA de B2-09, B2-16 y B2-18 es desconocido; esos importes no se convierten.
- B2-16 y B2-18 son ofertas “desde” sin máximo publicado.
- La oferta Shopify de Montedra es para España.
- La muestra no es representativa y no permite promedios, precios típicos ni afirmaciones de mercado.
- No hay una oferta de tienda online con pago inicial y cuota mensual explícitamente vinculados para el gráfico de primer año.
- Deben revisarse las fuentes antes de publicación porque las tarifas pueden cambiar.

Estado: **BORRADOR**. Revisor previsto: Claude. Aprobador: Mike. No se afirma que la revisión final o la aprobación hayan ocurrido.
