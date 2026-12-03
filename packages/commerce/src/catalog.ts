import type { Availability, Money } from "./types";

/**
 * Subfamilia de productos (segundo nivel del catálogo).
 * Ejemplo: "Taladros" dentro de "Herramienta eléctrica".
 */
export interface Subfamily {
  /** Identificador opaco: las pantallas no lo interpretan. */
  id: string;
  /** Nombre preparado para la URL. Ejemplo: "taladros". */
  handle: string;
  /** Nombre que ve el cliente. Ejemplo: "Taladros". */
  name: string;
  /** Productos activos en esta subfamilia. */
  productCount: number;
}

/**
 * Familia de productos (primer nivel del catálogo).
 * Lo devuelven listFamilies() y getFamily(handle). Reglas en docs/05-catalogo.md.
 */
export interface Family {
  id: string;
  /** Nombre preparado para la URL. Ejemplo: "herramienta-electrica". */
  handle: string;
  name: string;
  /** Productos activos de la familia, sumando los de todas sus subfamilias. */
  productCount: number;
  /** Solo hay dos niveles: una subfamilia no tiene subfamilias. */
  readonly subfamilies: readonly Subfamily[];
}

/** Unidades de un producto en cada ubicación. Enteros, nunca negativos. */
export interface StockByLocation {
  /** En la tienda de Puerto de Mazarrón: se puede recoger hoy. */
  store: number;
  /** En el almacén: llega a la tienda en 24-48 h. */
  warehouse: number;
}

/**
 * Producto tal como aparece en un listado (familia, búsqueda, destacados).
 * La ficha completa es Product.
 */
export interface ProductSummary {
  id: string;
  /** Nombre preparado para la URL de la ficha. Ejemplo: "taladro-percutor-750-w". */
  handle: string;
  /** Nombre genérico. Ejemplo: "Taladro percutor 750 W". */
  title: string;
  /** PVP con IVA incluido. */
  price: Money;
  /** URL de la foto principal, o null si no tiene (la pantalla pone una imagen por defecto). */
  thumbnail: string | null;
  stock: StockByLocation;
  /** Calculada por el adaptador con getAvailability(): la pantalla solo la pinta. */
  availability: Availability;
}

/**
 * Ficha completa de un producto. La devuelve getProduct(handle).
 * Es un ProductSummary con los datos que solo hacen falta en la ficha.
 */
export interface Product extends ProductSummary {
  /** Una o dos frases útiles para el cliente. */
  description: string;
  /** URLs de todas las fotos; la primera es la principal. Lista vacía si no tiene. */
  readonly images: readonly string[];
  /** Pesados o voluminosos (sacos, escaleras grandes): no admiten envío a domicilio. */
  pickupOnly: boolean;
}

/**
 * Orden de un listado de productos.
 * PROPUESTA para revisar en el PR (docs/pendientes.md): el contrato dice "orden",
 * pero no qué opciones.
 */
export type ProductSort =
  | "title" // Por nombre, de la A a la Z
  | "price_asc" // Más baratos primero
  | "price_desc"; // Más caros primero

/**
 * Filtros de listProducts(query) en la tienda. Todo es opcional:
 * una consulta vacía ({}) devuelve la primera página de todo el catálogo.
 * Se puede combinar todo: "taladros que se pueden recoger hoy, del más barato al más caro".
 */
export interface ListProductsQuery {
  /** Handle de la familia. Ejemplo: "herramienta-electrica". */
  family?: string;
  /** Handle de la subfamilia. Ejemplo: "taladros". */
  subfamily?: string;
  /** Texto que escribe el cliente en el buscador. */
  search?: string;
  /** true: solo productos con stock en la tienda ("Para recoger hoy" o "Quedan N"). */
  availableToday?: boolean;
  /** Sin orden: el que decida el adaptador. */
  sort?: ProductSort;
  /** Página que se pide, empezando en 1. Sin página: la 1. */
  page?: number;
}

/**
 * Filtros de listProducts(query) en el panel ("Productos": buscar, cambiar precio y stock).
 * Menos filtros que en la tienda: el dueño busca un producto concreto para cambiarlo.
 * Sí incluye los productos desactivados, que la tienda nunca ve.
 */
export interface PanelListProductsQuery {
  /** Nombre del producto o parte de él. */
  search?: string;
  /** Handle de la familia. */
  family?: string;
  /** Página que se pide, empezando en 1. Sin página: la 1. */
  page?: number;
}
