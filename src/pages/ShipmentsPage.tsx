import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { Card, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Field, Input } from "../components/ui/Input";
import { StatusBadge } from "../components/ui/StatusBadge";
import { useDeliverShipment, useDispatchShipment, useShipmentByOrder } from "../lib/api/hooks";
import { ApiError } from "../lib/api/http";

export function ShipmentsPage() {
  const [orderInput, setOrderInput] = useState("");
  const [orderId, setOrderId] = useState("");
  const [carrier, setCarrier] = useState("UPS");
  const [tracking, setTracking] = useState("1Z999AA10123456784");

  const shipment = useShipmentByOrder(orderId, orderId !== "");
  const dispatch = useDispatchShipment();
  const deliver = useDeliverShipment();

  const lookUp = () => setOrderId(orderInput.trim());

  const status = shipment.data?.status;
  const actionError = dispatch.error ?? deliver.error;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight">Shipments</h1>
        <p className="text-muted mt-1 text-sm">Look up a shipment by order, then dispatch or deliver it.</p>
      </div>

      <Card>
        <CardHeader title="Look up" subtitle="Enter the order id of a confirmed order." />
        <div className="flex items-end gap-3 p-5">
          <div className="flex-1">
            <Field label="Order ID">
              <Input
                value={orderInput}
                onChange={(e) => setOrderInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && lookUp()}
                placeholder="00000000-0000-0000-0000-000000000000"
              />
            </Field>
          </div>
          <Button onClick={lookUp} disabled={!orderInput.trim()}>
            <Search size={15} /> Look up
          </Button>
        </div>
      </Card>

      {orderId !== "" && (
        <Card>
          <CardHeader title="Shipment" />
          <div className="px-5 py-5">
            {shipment.isLoading ? (
              <p className="text-muted text-sm">Loading...</p>
            ) : shipment.isError ? (
              <p className="text-sm text-red-600 dark:text-red-400">Could not reach fulfillment.</p>
            ) : !shipment.data ? (
              <p className="text-muted text-sm">
                No shipment for this order. One is created after the order confirms; a cancelled
                order has none.
              </p>
            ) : (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-muted text-xs">Shipment</div>
                    <div className="mt-0.5 font-mono text-sm">{shipment.data.shipmentId}</div>
                  </div>
                  <StatusBadge status={status} />
                </div>

                {shipment.data.carrier && (
                  <div className="flex gap-8">
                    <Detail label="Carrier" value={shipment.data.carrier} />
                    <Detail label="Tracking" value={shipment.data.trackingCode} />
                  </div>
                )}
                {shipment.data.failureReason && (
                  <Detail label="Failure" value={shipment.data.failureReason} />
                )}

                {/* Dispatch: only from CREATED */}
                {status === "CREATED" && (
                  <div className="border-line space-y-3 border-t pt-5">
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Carrier">
                        <Input value={carrier} onChange={(e) => setCarrier(e.target.value)} />
                      </Field>
                      <Field label="Tracking code">
                        <Input value={tracking} onChange={(e) => setTracking(e.target.value)} />
                      </Field>
                    </div>
                    <Button
                      onClick={() =>
                        dispatch.mutate({ orderId, carrier: carrier.trim(), trackingCode: tracking.trim() })
                      }
                      disabled={dispatch.isPending || !carrier.trim() || !tracking.trim()}
                    >
                      {dispatch.isPending ? "Dispatching..." : "Dispatch shipment"}
                    </Button>
                  </div>
                )}

                {/* Deliver: only from DISPATCHED */}
                {status === "DISPATCHED" && (
                  <div className="border-line border-t pt-5">
                    <Button
                      onClick={() => deliver.mutate({ orderId })}
                      disabled={deliver.isPending}
                    >
                      {deliver.isPending ? "Delivering..." : "Mark delivered"}
                    </Button>
                  </div>
                )}

                {actionError && (
                  <p className="text-sm text-red-600 dark:text-red-400">
                    {actionError instanceof ApiError ? actionError.message : "Action failed."}
                  </p>
                )}

                <Link
                  to={`/orders/${orderId}`}
                  className="text-primary inline-flex items-center gap-1 text-sm hover:underline"
                >
                  View lifecycle <ArrowRight size={14} />
                </Link>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-muted text-xs">{label}</div>
      <div className="mt-0.5 font-mono text-sm">{value}</div>
    </div>
  );
}
