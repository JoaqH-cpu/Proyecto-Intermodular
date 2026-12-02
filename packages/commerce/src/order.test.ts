import { describe, expect, it } from "vitest";
import { canTransition, getNextStatus, type OrderStatus } from "./order";

const ALL_STATUSES: readonly OrderStatus[] = [
  "new",
  "preparing",
  "ready_for_pickup",
  "shipped",
  "delivered",
];

describe("getNextStatus", () => {
  it("recorre la recogida en orden: nuevo → preparando → listo → entregado", () => {
    expect(getNextStatus("new", "pickup")).toBe("preparing");
    expect(getNextStatus("preparing", "pickup")).toBe("ready_for_pickup");
    expect(getNextStatus("ready_for_pickup", "pickup")).toBe("delivered");
  });

  it("recorre el envío en orden: nuevo → preparando → enviado → entregado", () => {
    expect(getNextStatus("new", "shipping")).toBe("preparing");
    expect(getNextStatus("preparing", "shipping")).toBe("shipped");
    expect(getNextStatus("shipped", "shipping")).toBe("delivered");
  });

  it("devuelve null cuando el pedido ya está entregado", () => {
    expect(getNextStatus("delivered", "pickup")).toBeNull();
    expect(getNextStatus("delivered", "shipping")).toBeNull();
  });

  it("devuelve null si el estado no es de esa forma de entrega", () => {
    expect(getNextStatus("shipped", "pickup")).toBeNull();
    expect(getNextStatus("ready_for_pickup", "shipping")).toBeNull();
  });
});

describe("canTransition", () => {
  it("no deja saltarse pasos", () => {
    expect(canTransition("new", "delivered", "pickup")).toBe(false);
    expect(canTransition("new", "ready_for_pickup", "pickup")).toBe(false);
  });

  it("no deja volver atrás ni quedarse en el mismo estado", () => {
    expect(canTransition("preparing", "new", "pickup")).toBe(false);
    expect(canTransition("new", "new", "shipping")).toBe(false);
  });

  it("no deja mezclar los estados de recogida y de envío", () => {
    expect(canTransition("preparing", "shipped", "pickup")).toBe(false);
    expect(canTransition("preparing", "ready_for_pickup", "shipping")).toBe(false);
  });

  // Prueba las 25 combinaciones (5 estados × 5 estados) de cada forma de entrega:
  // solo deben pasar las 3 de su recorrido, ninguna más.
  it("solo permite los 3 pasos de cada recorrido", () => {
    const allowed = (method: "pickup" | "shipping") =>
      ALL_STATUSES.flatMap((from) =>
        ALL_STATUSES.filter((to) => canTransition(from, to, method)).map((to) => `${from}→${to}`)
      );

    expect(allowed("pickup")).toEqual([
      "new→preparing",
      "preparing→ready_for_pickup",
      "ready_for_pickup→delivered",
    ]);
    expect(allowed("shipping")).toEqual([
      "new→preparing",
      "preparing→shipped",
      "shipped→delivered",
    ]);
  });
});
