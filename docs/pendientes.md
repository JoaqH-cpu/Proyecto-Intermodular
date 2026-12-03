# Pendientes

Formato: fecha · tema · qué falta · quién decide. Al decidirse, pasa a `decisiones.md`.

- 2026-11-19 · Visto bueno del centro · Que Juanda apruebe ClavaPalos como empresa tipo y la referencia del proyecto de Ariden · Juanda
- 2026-11-19 · Fechas · Entregas de P2, P3, memoria final y defensa · Juanda
- 2026-11-19 · Despliegue · Dónde se publica (VPS propio, infraestructura de Ariden con dominio aparte, otro) y con qué dominio · Joaq + Juanda
- 2026-11-20 · Estilos · Confirmar el uso de CSS con tokens en `config/theme.css` como solución común para tienda y panel · Rafa + Elliot
- 2026-11-19 · Visibilidad del repo · Ahora es público. Decidir si se queda así (portfolio) o pasa a privado · Joaq
- 2026-11-19 · Datos legales · Titular ficticio para aviso legal y privacidad (razón social, NIF de ejemplo, domicilio) · Elliot
- 2026-11-22 · Node 24 · Entorno comprobado por Rafa con Node 24. Pendiente de confirmar en los equipos de Joaq y Elliot · Joaq + Elliot
- 2026-11-30 · Tarifa de envío · Importe fijo del envío a domicilio (CLAUDE.md dice que va en `config/store.json`, pero el campo aún no existe). Hace falta antes de T2 (mock) y T3 (setup) · Equipo
- 2026-12-02 · Datos del checkout · `03-flujos.md` solo dice "Datos". Propuesta en `packages/commerce/src/checkout.ts`: nombre, email y teléfono siempre; dirección, código postal, localidad y provincia solo con envío. Se aprueba o se cambia en la revisión del PR de T1 · Equipo
- 2026-12-03 · Listados y buscadores · El contrato dice "orden" y "página", pero no qué órdenes ni cuántos productos por página. Propuesta en `packages/commerce/src/catalog.ts`: por nombre, precio ascendente y precio descendente; el tamaño de página lo fija el adaptador. En el panel, el buscador de pedidos (`order.ts`) busca en el número de pedido y en el nombre y el email del cliente. Se aprueba o se cambia en la revisión del PR de T1 · Equipo
