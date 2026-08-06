import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getOrder, placeOrder } from "./orders";
import { getReservation, getStock, setStock } from "./inventory";
import { getPayment } from "./payment";
import { deliverShipment, dispatchShipment, getShipment } from "./fulfillment";
import type { OrderStatus, Shipment, Stock } from "./types";

const ORDER_TERMINAL = new Set(["CONFIRMED", "CANCELLED"]);
const POLL_MS = 2000;

export function usePlaceOrder() {
  return useMutation({ mutationFn: placeOrder });
}

export function useOrder(orderId: string) {
  return useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getOrder(orderId),
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      return status && ORDER_TERMINAL.has(status) ? false : POLL_MS;
    },
  });
}

export function useReservation(orderId: string, orderStatus?: OrderStatus) {
  return useQuery({
    queryKey: ["reservation", orderId],
    queryFn: () => getReservation(orderId),
    refetchInterval: (query) => {
      const s = query.state.data?.status;
      if (s === "COMMITTED" || s === "RELEASED") return false;
      if (orderStatus === "CANCELLED") return false;
      return POLL_MS;
    },
  });
}

export function usePayment(orderId: string, orderStatus?: OrderStatus) {
  return useQuery({
    queryKey: ["payment", orderId],
    queryFn: () => getPayment(orderId),
    refetchInterval: (query) => {
      const s = query.state.data?.status;
      if (s && ["CAPTURED", "SETTLED", "DECLINED", "FAILED", "REFUNDED"].includes(s)) return false;
      if (orderStatus === "CANCELLED") return false;
      return POLL_MS;
    },
  });
}

export function useShipment(orderId: string, orderStatus?: OrderStatus) {
  return useQuery({
    queryKey: ["shipment", orderId],
    queryFn: () => getShipment(orderId),
    refetchInterval: (query) => {
      const s = query.state.data?.status;
      if (s === "DELIVERED" || s === "FAILED") return false;
      if (orderStatus === "CANCELLED") return false;
      return POLL_MS;
    },
  });
}

// On-demand shipment lookup for the shipments page (shares cache with the
// timeline's useShipment via the same key).
export function useShipmentByOrder(orderId: string, enabled: boolean) {
  return useQuery({
    queryKey: ["shipment", orderId],
    queryFn: () => getShipment(orderId),
    enabled,
  });
}

function useShipmentMutation(
  fn: (vars: { orderId: string; carrier?: string; trackingCode?: string }) => Promise<Shipment>
) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSuccess: (data: Shipment) => {
      qc.setQueryData(["shipment", data.orderId], data);
    },
  });
}

export function useDispatchShipment() {
  return useShipmentMutation(({ orderId, carrier, trackingCode }) =>
    dispatchShipment(orderId, carrier ?? "", trackingCode ?? "")
  );
}

export function useDeliverShipment() {
  return useShipmentMutation(({ orderId }) => deliverShipment(orderId));
}

export function useStock(sku: string, enabled: boolean) {
  return useQuery({
    queryKey: ["stock", sku],
    queryFn: () => getStock(sku),
    enabled,
  });
}

export function useSetStock() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ sku, available }: { sku: string; available: number }) => setStock(sku, available),
    onSuccess: (data: Stock) => {
      qc.setQueryData(["stock", data.sku], data);
    },
  });
}
