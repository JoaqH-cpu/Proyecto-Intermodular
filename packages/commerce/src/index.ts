// Punto de entrada único para tienda y panel. Las pantallas importan solo de aquí.
// Los tipos e interfaces del contrato (T1) se añaden en este paquete.
export { getDataSource, type DataSource } from "./data-source";
export { storeConfig, type StoreConfig } from "./store-config";
export type { Availability, Money, Result, CommerceError, Page } from "./types";
export { getAvailability } from "./availability";
export type {
  Family,
  Subfamily,
  StockByLocation,
  ProductSummary,
  Product,
  ProductSort,
  ListProductsQuery,
  PanelListProductsQuery,
} from "./catalog";
export type { Cart, CartLine, DeliveryMethod, DeliveryOption } from "./cart";
export type { CustomerDetails, ShippingAddress, CheckoutDetails, PaymentSession } from "./checkout";
export type {
  OrderStatus,
  OrderLine,
  PanelOrderLine,
  Order,
  PanelOrder,
  ListOrdersQuery,
} from "./order";
export { getNextStatus, canTransition } from "./order";

// Catálogo provisional de T5 (Elliot). Su tipo se exporta como DemoProduct para no
// chocar con el Product del contrato. Desaparece cuando la tienda use el adaptador mock (T2).
export { getDemoCatalog, type Product as DemoProduct } from "./demo-catalog";
