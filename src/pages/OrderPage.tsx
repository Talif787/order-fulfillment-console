import { useParams } from "react-router-dom";
import { Card, CardHeader } from "../components/ui/Card";
import { StatusBadge } from "../components/ui/StatusBadge";
import { OrderTimeline } from "../features/orders/OrderTimeline";
import { useOrder, usePayment, useReservation, useShipment } from "../lib/api/hooks";

export function OrderPage() {
  const { orderId = "" } = useParams();

  const { data: order, isError } = useOrder(orderId);
  const status = order?.status;
  const { data: reservation } = useReservation(orderId, status);
  const { data: payment } = usePayment(orderId, status);
  const { data: shipment } = useShipment(orderId, status);

  const settled = status === "CONFIRMED" || status === "CANCELLED";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight">Order</h1>
        <p className="text-muted mt-1 font-mono text-sm">{orderId}</p>
      </div>

      <Card>
        <div className="flex items-center justify-between px-5 py-4">
          <div>
            <div className="text-muted text-xs">Customer</div>
            <div className="mt-0.5 font-mono text-sm">{order?.customerId ?? "..."}</div>
          </div>
          <div className="text-right">
            <div className="text-muted text-xs">Total</div>
            <div className="tabular mt-0.5 font-mono text-sm">
              {order ? `${(order.totalMinor / 100).toFixed(2)} ${order.currency}` : "..."}
            </div>
          </div>
          <StatusBadge status={status} />
        </div>
      </Card>

      <Card>
        <CardHeader
          title="Lifecycle"
          subtitle={
            isError
              ? "Could not load the order."
              : settled
                ? "The saga has settled."
                : "Live. Polling while the saga runs."
          }
        />
        <div className="px-5 py-6">
          {isError ? (
            <p className="text-sm text-red-600 dark:text-red-400">
              Could not reach the order service.
            </p>
          ) : (
            <OrderTimeline
              order={order ?? null}
              reservation={reservation ?? null}
              payment={payment ?? null}
              shipment={shipment ?? null}
            />
          )}
        </div>
      </Card>
    </div>
  );
}
