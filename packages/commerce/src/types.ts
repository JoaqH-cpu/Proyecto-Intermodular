/**
 * Importe con IVA incluido, en céntimos.
 * Ejemplo: 12,50 € -> { amount: 1250, currencyCode: "EUR" }
 *
 * Guardamos céntimos (números enteros) para evitar errores de redondeo con decimales.
 */
export interface Money {
  amount: number;
  currencyCode: "EUR";
}

/**
 * Por qué puede fallar una operación de escritura.
 * El texto que ve el usuario lo pone cada pantalla según el código.
 */
export type CommerceError =
  | "invalid_input" // Valor no válido: cantidad negativa, título vacío...
  | "not_found" // No existe (producto, línea o pedido)
  | "out_of_stock" // No quedan unidades suficientes
  | "shipping_not_allowed" // Envío no disponible: hay productos de solo recogida
  | "empty_cart" // Carrito vacío
  | "payment_failed" // Pago rechazado
  | "invalid_credentials" // Email o contraseña incorrectos
  | "unauthorized" // Sin sesión o sesión caducada
  | "invalid_transition"; // Cambio de estado del pedido no permitido (p. ej. de Nuevo a Entregado)

/**
 * Resultado de una operación de escritura.
 * Comprueba `ok` antes de usar `data`: TypeScript no te deja hacerlo al revés.
 */
export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: CommerceError };

/**
 * Disponibilidad de un producto según su stock.
 * Reglas en docs/06-contrato.md (Disponibilidad). Se calcula con getAvailability().
 */
export type Availability =
  | "available_today" // Más del umbral en tienda: "Para recoger hoy"
  | "low_stock" // Entre 1 y el umbral en tienda: "Quedan N, para recoger hoy"
  | "available_soon" // 0 en tienda y almacén > 0: "Disponible en 24-48 h"
  | "sold_out"; // 0 en tienda y 0 en almacén: "Agotado"

/**
 * Una página de resultados de un listado (productos, pedidos...).
 * Con total y pageSize la pantalla calcula cuántas páginas hay:
 * Math.ceil(total / pageSize).
 */
export interface Page<T> {
  /** Los resultados de esta página. Lista vacía si no hay ninguno. */
  readonly items: readonly T[];
  /** Resultados que cumplen los filtros, sumando todas las páginas. */
  total: number;
  /** Página actual. Empieza en 1, como en la URL (?pagina=2). */
  page: number;
  /** Resultados por página. Lo decide el adaptador, no la pantalla. */
  pageSize: number;
}
