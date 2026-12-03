import type { Money } from "./types";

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

/**
 * Lo que manda la pantalla del checkout a initiatePayment(details).
 * La forma de entrega ya está en el carrito (setDeliveryOption), así que aquí no se repite.
 */
export interface CheckoutDetails {
  customer: CustomerDetails;
  /** Obligatoria si el carrito tiene envío; null si es recogida. Si no cuadra: invalid_input. */
  shippingAddress: ShippingAddress | null;
}

/*
 * Sesión de pago. La devuelve initiatePayment(details) dentro de un Result.
 *
 * Flujo con Stripe (modo test):
 *   1. initiatePayment(details) -> el adaptador crea la sesión en Medusa y devuelve clientSecret.
 *   2. El navegador pinta el formulario de tarjeta de Stripe con ese clientSecret
 *      y la clave pública (NEXT_PUBLIC_..., variable de entorno: no pasa por el contrato).
 *   3. El navegador confirma el pago con Stripe.
 *   4. confirmPayment(sessionId) -> el adaptador cierra el carrito en Medusa y devuelve el Order.
 * Si Stripe rechaza la tarjeta en el paso 3, no se llama al 4: el carrito sigue vivo y se reintenta.
 *
 * Se divide en dos tipos según el proveedor, como Result: mirando `provider`,
 * TypeScript sabe si hay clientSecret o no.
 *
 * Fuentes (consultadas el 2026-12-03):
 *   https://docs.medusajs.com/resources/storefront-development/checkout/payment
 *   https://docs.medusajs.com/resources/storefront-development/checkout/payment/stripe
 *   https://docs.stripe.com/payments/payment-element
 *   https://docs.stripe.com/js/payment_intents/confirm_payment
 */
export type PaymentSession =
  | {
      /** Pago real (en modo test) con Stripe: adaptador medusa. */
      provider: "stripe";
      /** Se pasa a confirmPayment(sessionId) al terminar. */
      id: string;
      /** Lo que se cobra: el total del carrito, con IVA y envío. */
      amount: Money;
      /**
       * Llave del pago para el formulario de Stripe en el navegador.
       * Solo sirve para este pago, pero no se guarda ni se escribe en logs.
       */
      clientSecret: string;
    }
  | {
      /** Pago simulado, sin Stripe: adaptador mock (DATA_SOURCE=mock). La pantalla enseña un botón. */
      provider: "mock";
      id: string;
      amount: Money;
    };
