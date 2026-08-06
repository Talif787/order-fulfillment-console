import { API } from "../config";
import { apiFetch, newId, NotFoundError } from "./http";
import type { Order, PlaceOrderRequest, PlaceOrderResponse } from "./types";

export async function placeOrder(req: PlaceOrderRequest): Promise<PlaceOrderResponse> {
  // Every submission carries a fresh idempotency key, so an accidental retry of
  // the same click cannot create a duplicate order.
  return apiFetch<PlaceOrderResponse>(`${API.order}/v1/orders`, {
    method: "POST",
    headers: { "Idempotency-Key": newId() },
    body: req,
  });
}

// Returns null when the order is not yet visible in the read model (the
// projection is asynchronous, so there is a brief window after placing where a
// read returns 404). Callers poll through that window.
export async function getOrder(orderId: string): Promise<Order | null> {
  try {
    return await apiFetch<Order>(`${API.order}/v1/orders/${orderId}`);
  } catch (err) {
    if (err instanceof NotFoundError) return null;
    throw err;
  }
}
