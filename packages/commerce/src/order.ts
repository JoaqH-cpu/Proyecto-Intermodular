import type { DeliveryMethod } from "./cart";
import type { Product, StockByLocation } from "./catalog";
import type { Money } from "./types";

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

/**
 * Orden de los estados según la forma de entrega. Un pedido solo avanza al siguiente:
 * ni se salta pasos ni vuelve atrás.
 */
const ORDER_FLOW: Record<DeliveryMethod, readonly OrderStatus[]> = {
  pickup: ["new", "preparing", "ready_for_pickup", "delivered"],
  shipping: ["new", "preparing", "shipped", "delivered"],
};

/**
 * Siguiente estado de un pedido, o null si ya no puede avanzar
 * (está entregado o el estado no corresponde a esa forma de entrega).
 * El panel lo usa para el botón "avanzar estado".
 */
export function getNextStatus(status: OrderStatus, method: DeliveryMethod): OrderStatus | null {
  const flow = ORDER_FLOW[method];
  const index = flow.indexOf(status);
  if (index === -1) return null;
  return flow[index + 1] ?? null;
}

/**
 * true si el pedido puede pasar de `from` a `to`.
 * Los adaptadores la usan en updateOrderStatus: si da false, devuelven "invalid_transition".
 */
export function canTransition(from: OrderStatus, to: OrderStatus, method: DeliveryMethod): boolean {
  return getNextStatus(from, method) === to;
}

/**
 * Una línea de un pedido ya pagado: qué se compró, cuántas unidades y a qué precio.
 * Es una foto del momento de la compra: no cambia aunque luego cambie el producto.
 */
export interface OrderLine {
  /** Identificador de la línea dentro del pedido. */
  id: string;
  /** Lo necesario para pintar la línea y enlazar a la ficha. */
  product: Pick<Product, "id" | "handle" | "title" | "thumbnail">;
  /** Unidades compradas. Entero mayor que 0. */
  quantity: number;
  /** Precio por unidad que pagó el cliente, con IVA. */
  unitPrice: Money;
  /** unitPrice × quantity, calculado por el adaptador. */
  subtotal: Money;
}

/**
 * Línea de pedido tal como la ve el dueño en el panel:
 * la misma línea más el stock actual, para saber de dónde sacar cada producto.
 */
export interface PanelOrderLine extends OrderLine {
  /** Unidades que hay ahora en la tienda y en el almacén. */
  stock: StockByLocation;
}
