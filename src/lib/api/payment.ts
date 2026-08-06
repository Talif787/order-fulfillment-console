import { API } from "../config";
import { apiFetch, NotFoundError } from "./http";
import type { Payment } from "./types";

// Null until the payment exists (the saga captures asynchronously, and a
// cancelled-before-payment order never has one).
export async function getPayment(orderId: string): Promise<Payment | null> {
  try {
    return await apiFetch<Payment>(`${API.payment}/v1/payments/${orderId}`);
  } catch (err) {
    if (err instanceof NotFoundError) return null;
    throw err;
  }
}
