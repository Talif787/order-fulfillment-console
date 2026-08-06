import { API } from "../config";
import { apiFetch, NotFoundError } from "./http";
import type { Reservation } from "./types";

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
