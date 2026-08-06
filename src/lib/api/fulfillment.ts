import { API } from "../config";
import { apiFetch, NotFoundError } from "./http";
import type { Shipment } from "./types";

// Null until the shipment exists (fulfillment opens it after the order is
// confirmed, so it lags confirmation; a cancelled order never has one).
export async function getShipment(orderId: string): Promise<Shipment | null> {
  try {
    return await apiFetch<Shipment>(`${API.fulfillment}/v1/shipments/${orderId}`);
  } catch (err) {
    if (err instanceof NotFoundError) return null;
    throw err;
  }
}
