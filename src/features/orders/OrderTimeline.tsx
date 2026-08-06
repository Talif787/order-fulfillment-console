import { Check, Loader2, X } from "lucide-react";
import type { Order, Payment, Reservation, Shipment } from "../../lib/api/types";

type StageStatus = "done" | "active" | "pending" | "failed";

interface Stage {
  key: string;
  label: string;
  detail?: string;
  status: StageStatus;
}

// Derive the saga stages from the four read models. Each stage's status comes
// straight from the data; a single in-flight stage is then marked active.
function derive(
  order: Order | null,
  reservation: Reservation | null,
  payment: Payment | null,
  shipment: Shipment | null
): Stage[] {
  const os = order?.status;
  const rs = reservation?.status;
  const ps = payment?.status;
  const ss = shipment?.status;

  const stages: Stage[] = [
    {
      key: "placed",
      label: "Order placed",
      detail: order ? `${(order.totalMinor / 100).toFixed(2)} ${order.currency}` : undefined,
      status: order ? "done" : "pending",
    },
    {
      key: "reserved",
      label: "Inventory reserved",
      detail: reservation?.lines.map((l) => `${l.sku} x${l.quantity}`).join(", "),
      status: rs === "COMMITTED" ? "done" : rs === "RELEASED" ? "failed" : "pending",
    },
    {
      key: "paid",
      label: "Payment captured",
      detail: payment?.providerReference || undefined,
      status:
        ps === "CAPTURED" || ps === "SETTLED"
          ? "done"
          : ps === "DECLINED" || ps === "FAILED"
            ? "failed"
            : "pending",
    },
    {
      key: "confirmed",
      label: os === "CANCELLED" ? "Order cancelled" : "Order confirmed",
      status: os === "CONFIRMED" ? "done" : os === "CANCELLED" ? "failed" : "pending",
    },
    {
      key: "shipment",
      label: "Shipment created",
      status: shipment ? "done" : "pending",
    },
    {
      key: "dispatched",
      label: "Shipment dispatched",
      detail: shipment?.carrier ? `${shipment.carrier} ${shipment.trackingCode}` : undefined,
      status: ss === "DISPATCHED" || ss === "DELIVERED" ? "done" : "pending",
    },
    {
      key: "delivered",
      label: "Shipment delivered",
      status: ss === "DELIVERED" ? "done" : ss === "FAILED" ? "failed" : "pending",
    },
  ];

  // Mark the earliest pending stage active only while the saga is still running.
  // Once the order has settled, pending stages are simply not-yet-reached (calm
  // hollow dots), not in-flight, so nothing should spin.
  const running = os === "PENDING";
  if (running) {
    const i = stages.findIndex((s) => s.status === "pending");
    if (i === 0 || (i > 0 && stages[i - 1].status === "done")) {
      stages[i].status = "active";
    }
  }
  return stages;
}

function Node({ status }: { status: StageStatus }) {
  const base = "relative z-10 flex h-6 w-6 items-center justify-center rounded-full border";
  if (status === "done")
    return (
      <span className={`${base} border-emerald-500 bg-emerald-500 text-white`}>
        <Check size={13} strokeWidth={3} />
      </span>
    );
  if (status === "failed")
    return (
      <span className={`${base} border-red-500 bg-red-500 text-white`}>
        <X size={13} strokeWidth={3} />
      </span>
    );
  if (status === "active")
    return (
      <span className={`${base} border-amber-500 bg-amber-500/15 text-amber-600 dark:text-amber-400`}>
        <Loader2 size={13} className="animate-spin" strokeWidth={3} />
      </span>
    );
  return <span className={`${base} border-line bg-surface`} />;
}

export function OrderTimeline({
  order,
  reservation,
  payment,
  shipment,
}: {
  order: Order | null;
  reservation: Reservation | null;
  payment: Payment | null;
  shipment: Shipment | null;
}) {
  const stages = derive(order, reservation, payment, shipment);

  return (
    <ol className="relative">
      {stages.map((stage, i) => (
        <li key={stage.key} className="relative flex gap-4 pb-6 last:pb-0">
          {i < stages.length - 1 && (
            <span
              className={[
                "absolute left-3 top-6 -ml-px h-full w-px",
                stage.status === "done" ? "bg-emerald-500/40" : "bg-line",
              ].join(" ")}
            />
          )}
          <Node status={stage.status} />
          <div className="pt-0.5">
            <div
              className={[
                "text-sm font-medium",
                stage.status === "pending" ? "text-muted" : "text-ink",
              ].join(" ")}
            >
              {stage.label}
            </div>
            {stage.detail && (
              <div className="text-muted mt-0.5 font-mono text-xs">{stage.detail}</div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
