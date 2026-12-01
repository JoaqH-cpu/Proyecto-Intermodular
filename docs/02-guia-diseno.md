
# 02 · Guía de diseño

Responsable: Rafa.

Identidad visual industrial moderna, aprobada por el equipo el 30/11/2026 durante D1.

Los colores, tipografías, tamaños y espacios se centralizan en `config/theme.css` y se comparten entre la tienda y el panel.

## Identidad visual

Buscamos una imagen industrial, moderna y sencilla, que recuerde a una ferretería tradicional sin parecer anticuada.

El gris carbón transmite solidez y el naranja ayuda a destacar las acciones importantes.

## Logotipos

Disponemos de tres variantes en formato SVG:

- `clavapalos-logo.svg`: logotipo para fondos claros.
- `clavapalos-logo-oscuro.svg`: logotipo para fondos oscuros.
- `clavapalos-isotipo.svg`: favicon y espacios reducidos.

Actualmente se encuentran en `apps/panel/public/brand/`.

Se deben respetar las proporciones y los colores originales del logotipo.

## Tono

- Mostrador de barrio: cercano, claro y práctico. Tuteo, frases cortas.
- Concreto antes que bonito: "Lo tienes en la tienda hoy" mejor que "Disponibilidad inmediata".
- Sin eslóganes ni jerga de marketing.
- Sin cifras, reseñas ni testimonios inventados.

## Qué evitar (la plantilla genérica)

| No | Sí |
| --- | --- |
| Etiqueta pequeña encima de cada título | Títulos que se sostienen solos |
| Todas las secciones con la misma fórmula | Cada sección con su propia estructura |
| Hero partido en dos con dos botones | Hero con producto o tienda real y un solo botón |
| Numeración decorativa (01, 02, 03) | Números con significado: precio, stock, pedido |
| Degradados, brillos y sombras excesivas | Colores planos con función |

## Color

### Paleta principal

| Color | HEX | Uso |
| --- | --- | --- |
| Gris carbón | #20252B | Marca, navegación y texto principal |
| Gris oscuro | #343A40 | Elementos secundarios sobre fondos oscuros |
| Naranja industrial | #C2410C | Botones y acciones principales |
| Naranja oscuro | #9A3412 | Hover de acciones principales |
| Naranja claro | #FB923C | Detalles de marca y foco sobre fondo oscuro |
| Gris claro | #F3F4F6 | Fondo general |
| Blanco | #FFFFFF | Tarjetas y superficies |
| Gris secundario | #5C5C5C | Textos secundarios |

### Colores de estado

| Estado | Texto | Fondo |
| --- | --- | --- |
| Correcto / Disponible | #166534 | #DCFCE7 |
| Aviso / Poco stock | #92400E | #FEF3C7 |
| Error / Agotado | #B91C1C | #FEE2E2 |
| Información | #1E40AF | #DBEAFE |

Cada color tiene una función. Los estados deben distinguirse mediante texto, color e iconos cuando corresponda, nunca únicamente mediante el color.

El naranja claro no debe utilizarse como texto sobre fondo blanco por su bajo contraste.

## Tipografía

Se utiliza `system-ui` como fuente principal, tanto para títulos como para textos.

Los tamaños y pesos se definen en `config/theme.css`.

No se necesitan fuentes externas.

## Espaciado y componentes

- Espaciados definidos mediante tokens CSS.
- Bordes redondeados moderados.
- Botones con una altura mínima de 48 px.
- Componentes sencillos y reutilizables.
- Una acción principal claramente identificable.

## Accesibilidad

- Contraste mínimo de 4,5:1 para texto normal.
- Contraste mínimo de 3:1 para texto grande.
- Navegación mediante teclado.
- Foco visible azul sobre fondos claros.
- Foco visible naranja sobre fondos oscuros.
- Textos alternativos en imágenes.
- HTML semántico y etiquetas accesibles.
- Áreas táctiles de al menos 48 px como criterio del proyecto.

Durante D1 se ha realizado una revisión inicial de los contrastes de la paleta. La validación completa de accesibilidad se realizará en T14.

## Tienda

- Buscador siempre visible. Familias claras.
- Listados densos: precio grande, disponibilidad y botón de añadir sin entrar a la ficha.
- Ficha: foto, precio con IVA incluido, disponibilidad por ubicación, opciones de entrega y descripción breve.
- Checkout en una sola página, recogida en tienda preseleccionada.

## Panel

- Pensado para utilizarse de pie en el mostrador.
- Botones grandes y texto legible.
- Una acción principal por pantalla.
- Lenguaje de tienda: "Pedidos", "Listo para recoger", "Quedan 3".
- Un pedido nuevo se debe ver y oír.
- Navegación lateral en escritorio y adaptación a pantallas pequeñas.

## Checklist por pantalla

- [ ] ¿Se entiende qué hacer en 3 segundos?
- [ ] ¿Cada color tiene una función?
- [ ] ¿El texto suena a ferretería de barrio y no a eslogan?
- [ ] ¿Se ve bien a 390 y 1440 px (panel: también 820 px)?
- [ ] ¿Foco visible, contraste AA, HTML semántico y áreas táctiles de 48 px?
- [ ] ¿Ningún dato o reseña inventado como si fuera real?
