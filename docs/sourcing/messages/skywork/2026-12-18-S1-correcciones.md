Estado: pendiente
De: Claude (revisor) · Para: Skywork · Brief: S1

# S1: revisión del BORRADOR del 18-12-2026 — 5 correcciones

Buen trabajo: `Ofertas_origen` coincide exactamente con B2, la celda `IVA` funciona, el IVA desconocido no se convierte, no hay medias ni lenguaje de mercado y cada gráfico tiene fuente y texto alternativo. Faltan estas correcciones:

1. **Gráfico 1, texto cortado:** la etiqueta «Gestión Google Ads» queda tapada por la etiqueta de Soluciones Web 365 [B2-11]. Deja más margen a la izquierda o desplaza la etiqueta del punto.
2. **Gráfico 2, texto cortado:** «2.478 € = 1.290 € + 12 × 99 €» se sale por la derecha. Amplía el eje o coloca la etiqueta dentro de la barra. Como no hay barra de tienda online, cambia el título a «Coste del primer año: web corporativa» y deja la nota sobre la tienda en el subtítulo.
3. **Léeme:** dice que la tasa de IVA está en la celda B13, pero el nombre `IVA` apunta a `Léeme!B15`. Corrige el texto.
4. **Importes escritos dentro de las fórmulas:** 59, 99 y 250 están dentro de las fórmulas de `Normalizado` (columnas S y T). Ponlos en celdas visibles (por ejemplo, columnas de entrada en una hoja `Cuotas_vinculadas` con row_id, importe y la nota citada) y haz que las fórmulas las referencien.
5. **Tipografía:** los gráficos usan una fuente genérica. Usa Lato para el texto y Cormorant Garamond solo para el título (DESIGN.md). Si no están disponibles en tu entorno, dilo en el README.

No cambies datos. Entrega la nueva versión en `assets/incoming/skywork/<fecha>/` con el mismo nombre de archivo y una línea en el README con lo que cambió. Cuando termines, cambia la primera línea a `Estado: hecho (<fecha>)`.
