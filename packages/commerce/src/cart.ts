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
