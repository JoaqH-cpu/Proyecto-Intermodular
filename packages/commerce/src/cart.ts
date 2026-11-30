import type { Product } from "./catalog";
import type { Money } from "./types";

/**
 * Una línea del carrito: un producto y cuántas unidades.
 * Se cambia con updateCartLine(lineId, qty) y se quita con removeCartLine(lineId).
 */
export interface CartLine {
  /** Identificador de la línea (no del producto): es el lineId de las operaciones. */
  id: string;
  /** Solo lo que el carrito necesita para pintar la línea y avisar de "solo recogida". */
  product: Pick<Product, "id" | "handle" | "title" | "thumbnail" | "pickupOnly">;
  /** Unidades. Entero mayor que 0: para quitar la línea se usa removeCartLine. */
  quantity: number;
  /** Precio por unidad al añadirlo al carrito, con IVA. */
  unitPrice: Money;
  /** unitPrice × quantity, calculado por el adaptador: la pantalla no hace cuentas. */
  subtotal: Money;
}

/** Forma de entrega. El texto y el icono los pone cada pantalla según el método. */
export type DeliveryMethod =
  | "pickup" // Recogida en la tienda: gratis y opción por defecto
  | "shipping"; // Envío a domicilio con tarifa fija

/**
 * Opción de entrega. Las da listDeliveryOptions() y se elige con setDeliveryOption(id).
 * El adaptador deja elegida la recogida al crear el carrito.
 */
export interface DeliveryOption {
  /** Identificador opaco que se pasa a setDeliveryOption(id). */
  id: string;
  method: DeliveryMethod;
  /** Con IVA. 0 en la recogida. */
  price: Money;
  /**
   * false en el envío si el carrito tiene productos de solo recogida.
   * La opción se devuelve igualmente para que la pantalla la muestre desactivada y explique por qué.
   */
  available: boolean;
}

/**
 * Carrito del cliente. Lo devuelven getCart() (o null si aún no hay carrito)
 * y las operaciones de escritura del carrito dentro de Result<Cart>.
 * No lleva id: vive en una cookie que gestiona el adaptador (docs/06-contrato.md).
 * Carrito vacío: null o lines = []; la pantalla trata los dos casos igual.
 */
export interface Cart {
  readonly lines: readonly CartLine[];
  /** Total de unidades (no de líneas), para el contador de la cabecera. */
  itemCount: number;
  /** Entrega elegida. Siempre hay una: la recogida va por defecto. */
  delivery: DeliveryOption;
  /** true si alguna línea es de solo recogida: la pantalla avisa y el envío no está disponible. */
  hasPickupOnlyItems: boolean;
  /** Suma de los subtotales de las líneas, con IVA. */
  subtotal: Money;
  /** subtotal + precio de la entrega, con IVA. Es lo que se cobra. */
  total: Money;
}
