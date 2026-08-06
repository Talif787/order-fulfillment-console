import { useMutation, useQuery } from "@tanstack/react-query";
import { getOrder, placeOrder } from "./orders";

const TERMINAL = new Set(["CONFIRMED", "CANCELLED"]);

export function usePlaceOrder() {
  return useMutation({ mutationFn: placeOrder });
}

export function useOrder(orderId: string) {
  return useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getOrder(orderId),
    // Poll every 2s while the order is in flight or not yet projected; stop once
    // it reaches a terminal state.
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      return status && TERMINAL.has(status) ? false : 2000;
    },
  });
}
