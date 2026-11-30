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
