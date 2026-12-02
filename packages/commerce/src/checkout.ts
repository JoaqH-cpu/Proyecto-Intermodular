/*
 * Datos que el cliente escribe en el checkout. Los usa initiatePayment() y los guarda el pedido.
 * PROPUESTA pendiente de aprobar en la revisión del PR de T1: docs/03-flujos.md solo dice "Datos".
 * Sin cuentas de cliente ni NIF: están fuera de alcance (docs/01-contexto.md).
 */

/** Contacto del cliente. Se pide siempre, también en la recogida: el dueño avisa cuando el pedido está listo. */
export interface CustomerDetails {
  /** Nombre y apellidos, tal como los escribe el cliente. */
  name: string;
  email: string;
  /** Teléfono de contacto, tal como lo escribe el cliente. */
  phone: string;
}

/**
 * Dirección de envío a domicilio. Solo se pide si el cliente elige envío.
 * Siempre en España: la tienda solo envía allí.
 */
export interface ShippingAddress {
  /** Calle, número, piso y puerta. */
  address: string;
  /** Código postal: 5 cifras. Se guarda como texto para no perder el 0 inicial (03001). */
  postalCode: string;
  /** Localidad. Ejemplo: "Puerto de Mazarrón". */
  city: string;
  /** Provincia. Ejemplo: "Murcia". */
  province: string;
}
