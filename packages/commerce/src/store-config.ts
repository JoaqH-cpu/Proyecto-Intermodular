import storeJson from "../../../config/store.json";

/** Datos de la tienda que no cambian con el catálogo. Fuente única: config/store.json. */
export interface StoreConfig {
  name: string;
  legalName: string;
  locality: string;
  currency: "EUR";
  /** Con esta cantidad o menos en la tienda (y más de 0), la disponibilidad es "low_stock" ("Quedan N"). */
  lowStockThreshold: number;
}

export const storeConfig: StoreConfig = storeJson as StoreConfig;
