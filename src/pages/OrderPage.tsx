import { useParams } from "react-router-dom";
import { Card, CardHeader } from "../components/ui/Card";
import { StatusBadge } from "../components/ui/StatusBadge";
import { useOrder } from "../lib/api/hooks";

export function OrderPage() {
  const { orderId = "" } = useParams();
  const { data: order, isLoading, isError } = useOrder(orderId);

  const inFlight = !order || order.status === "PENDING";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight">Order</h1>
        <p className="text-muted mt-1 font-mono text-sm">{orderId}</p>
      </div>

      <Card>
        <CardHeader
          title="Status"
          subtitle={inFlight ? "Polling while the saga runs." : "The saga has settled."}
        />
        <div className="flex items-center justify-between px-5 py-6">
          {isError ? (
            <span className="text-sm text-red-600 dark:text-red-400">
              Could not load the order.
            </span>
          ) : isLoading || !order ? (
            <span className="text-muted text-sm">Waiting for the order to appear...</span>
          ) : (
            <>
              <div className="space-y-1">
                <div className="text-muted text-xs">Customer</div>
                <div className="font-mono text-sm">{order.customerId}</div>
              </div>
              <div className="space-y-1 text-right">
                <div className="text-muted text-xs">Total</div>
                <div className="tabular font-mono text-sm">
                  {(order.totalMinor / 100).toFixed(2)} {order.currency}
                </div>
              </div>
              <StatusBadge status={order.status} />
            </>
          )}
        </div>
      </Card>

      <p className="text-muted text-center text-sm">
        Reservation, payment, and shipment stages join this view in the next slice.
      </p>
    </div>
  );
}
