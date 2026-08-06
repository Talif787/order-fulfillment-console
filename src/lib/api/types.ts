// DTOs mirrored from the backend read models and request bodies. Amounts are
// integer minor units (cents); currency is a 3-letter code.

export type OrderStatus = "PENDING" | "CONFIRMED" | "CANCELLED";

export interface Order {
  orderId: string;
  customerId: string;
  status: OrderStatus;
  totalMinor: number;
  currency: string;
  version: number;
}

export interface LineItem {
  sku: string;
  quantity: number;
  unitPriceMinor: number;
  currency: string;
}

export interface Address {
  line1: string;
  line2: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
}

export interface PlaceOrderRequest {
  customerId: string;
  items: LineItem[];
  shipTo: Address;
}

export interface PlaceOrderResponse {
  orderId: string;
  status: OrderStatus;
}

export interface Reservation {
  reservationId: string;
  orderId: string;
  status: string; // HELD | COMMITTED | RELEASED
  lines: { sku: string; quantity: number }[];
}

export interface Payment {
  paymentId: string;
  orderId: string;
  status: string; // CAPTURED | DECLINED | SETTLED | REFUNDED | FAILED
  providerReference: string;
  approved: boolean;
  declineReason: string;
}

export interface Shipment {
  shipmentId: string;
  orderId: string;
  status: string; // CREATED | DISPATCHED | DELIVERED | FAILED
  carrier: string;
  trackingCode: string;
  failureReason: string;
  version: number;
}

export interface Stock {
  sku: string;
  available: number;
  reserved: number;
  version: number;
}
