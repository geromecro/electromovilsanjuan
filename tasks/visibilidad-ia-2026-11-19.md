# Visibilidad en buscadores con IA — línea de base 19/11/2026

## Medición antes de los cambios (19/11/2026)

| Búsqueda (Google Modo IA, udm=50) | Puesto Electromóvil / Baterías Electro |
|---|---|
| baterías en san juan | Electromóvil 4º de 10 (arriba: Luxor 394 reseñas, Rally Car 516, Pinobat 383) |
| dónde reparo el alternador en san juan | Electromóvil 3º de 5 |
| baterías para flota de camiones san juan mayorista | Baterías Electro 1º, fuente principal citada |
| Bing "baterías san juan argentina" | Ficha 3ª en mapa + 2 páginas propias en orgánico |
| Bing "electromovil san juan" | 1º |

Reseñas Google Electromóvil: 4,6 con 257.

## Cambios hechos el 19/11/2026

- electromovilsanjuan.com: llms.txt reescrito (preguntas típicas, todas las páginas, marcas Moura/Sermat/Pioneiro/Reymax, enlace a bateriaselectro), reviewCount 201→257, marcas unificadas, sitemap con lastmod nuevo.
- electromovilsanjuan.com: se restauró lo que pisó el deploy del 18/11 hecho desde OTRA PC (Vercel CLI 65.17, copia vieja): página /equipamiento-minero/ (daba 404), precios de julio ($95.000), enlace a bateriaselectro. Se conservó la corrección "Venínos" que traía ese deploy.
- bateriaselectro.com: llms.txt nuevo, "224 reseñas" → "más de 250", CP J5402.
- Perfil de Google Electromóvil: categoría adicional "Servicio eléctrico para autos"; teléfono adicional 0264 422-3645 (principal sigue 622-7950). Ambos quedaron "pendientes de revisión" de Google.

## Pendiente (decisión del dueño)

- Año de fundación: la web dice 1976; el perfil de Google dice 27/08/1985 y bateriaselectro dice "41 años" (1985). Unificar.
- Perfil de Google "Baterías Electro" sin verificar, con dirección Hipólito Yrigoyen Este 1395 (distinta del local).
- Pedir reseñas a clientes (los 3 de arriba tienen 380–520).
- La otra PC que despliega la web: hacer `git pull` antes de cualquier `vercel --prod`.

## Medición 10/12/2026

Medido con Claude in Chrome (sesión de Google del dueño; Google muestra "Probar sin personalización", o sea que el Modo IA está personalizado con el historial de esa cuenta, igual que la línea de base).

| Búsqueda | Antes (19/11) | Ahora (10/12) |
|---|---|---|
| Google IA: baterías en san juan | Electromóvil 4º de 10 | **Electromóvil 1º de 6** (después Luxor 402 reseñas, Rally Car 518, Pinobat 387, Baterías San Juan, Baterías 100%) |
| Google IA: dónde reparo el alternador en san juan | Electromóvil 3º de 5 | **Electromóvil 1º de 4**, recomendado por nombre ("yo elegiría Electromóvil"); cita la página /electricidad-del-automotor |
| Google IA: baterías para flota de camiones san juan mayorista | Baterías Electro 1º, fuente principal | Baterías Electro 1º de 5, fuente citada (bateriaselectro.com + aviso de Comprá en San Juan) |
| Bing: baterías san juan argentina | Ficha 3ª en mapa + 2 páginas propias | Ficha **2ª de 3** en mapa; orgánico: electromovilsanjuan.com/baterias-san-juan 2º, bateriaselectro.com 7º |
| Bing: electromovil san juan | 1º | 1º (ficha + web + página de electricidad) |
| Reseñas Google Electromóvil | 4,6 con 257 | **4,7 con 271** (+14) |
| Categoría que muestra la ficha | Tienda de repuestos para automóvil | Igual ("Tienda de repuestos para automóvil" / Bing "Auto parts & supply store"). La categoría adicional no se muestra como principal, es lo esperado |

Verificación en vivo (HTTP): electromovilsanjuan.com/llms.txt 200, /equipamiento-minero/ 200, bateriaselectro.com/llms.txt 200. Título de /baterias-san-juan/: "Baterías en San Juan desde $95.000…" (no volvió la copia vieja de $89.000).

**Conclusión: mejoró.** Electromóvil pasó a 1º en las dos búsquedas de Google IA donde estaba 3º-4º, y subió un puesto en el mapa de Bing. Causa probable (no confirmado): el llms.txt y las páginas nuevas, que el Modo IA ahora cita casi textual (marcas Moura/Pioneiro/Reymax/Sermat, diagnóstico gratuito, Factura A, recambio en predio), más la subida de reseñas y de nota (4,6 → 4,7). Ojo: la personalización por cuenta puede inflar el resultado; para confirmar, repetir en una ventana sin sesión.

Sigue pendiente: año de fundación (Google IA cita "desde 1976" de la web; el perfil dice 1985) y la diferencia de reseñas con los competidores (271 vs 387–518).
