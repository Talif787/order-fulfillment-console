import { API } from "../config";
import { apiFetch, NotFoundError } from "./http";
import type { Reservation, Stock } from "./types";

// Null until the reservation exists (the saga reserves asynchronously, and a
// cancelled-before-reserve order never has one).
export async function getReservation(orderId: string): Promise<Reservation | null> {
  try {
    return await apiFetch<Reservation>(`${API.inventory}/v1/reservations/${orderId}`);
  } catch (err) {
    if (err instanceof NotFoundError) return null;
    throw err;
  }
}

// Null when no stock record exists yet for the SKU.
export async function getStock(sku: string): Promise<Stock | null> {
  try {
    return await apiFetch<Stock>(`${API.inventory}/v1/stock/${encodeURIComponent(sku)}`);
  } catch (err) {
    if (err instanceof NotFoundError) return null;
    throw err;
  }
}

// Sets absolute available quantity for a SKU; returns the updated ledger view.
export async function setStock(sku: string, available: number): Promise<Stock> {
  return apiFetch<Stock>(`${API.inventory}/v1/stock/${encodeURIComponent(sku)}`, {
    method: "PUT",
    body: { available },
  });
}
