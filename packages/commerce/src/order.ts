/**
 * Estado de un pedido. El texto que ve el dueño lo pone el panel según el estado.
 * Recorridos permitidos (docs/06-contrato.md):
 * - Recogida: new → preparing → ready_for_pickup → delivered
 * - Envío:    new → preparing → shipped → delivered
 */
export type OrderStatus =
  | "new" // Nuevo: el cliente ha pagado y nadie lo ha tocado aún
  | "preparing" // Preparando: el dueño está juntando los productos
  | "ready_for_pickup" // Listo para recoger: solo en pedidos con recogida
  | "shipped" // Enviado: solo en pedidos con envío; lleva número de seguimiento
  | "delivered"; // Entregado: el pedido está cerrado
