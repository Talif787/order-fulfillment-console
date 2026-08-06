import { Badge } from "./Badge";

// Maps any service's status string to a badge tone. In-flight states are amber,
// successful terminal states green, failures red.
const TONE: Record<string, "pending" | "success" | "danger" | "neutral"> = {
  PENDING: "pending",
  HELD: "pending",
  CREATED: "pending",
  DISPATCHED: "pending",
  CONFIRMED: "success",
  COMMITTED: "success",
  CAPTURED: "success",
  SETTLED: "success",
  DELIVERED: "success",
  CANCELLED: "danger",
  RELEASED: "danger",
  DECLINED: "danger",
  REFUNDED: "danger",
  FAILED: "danger",
};

export function StatusBadge({ status }: { status?: string }) {
  if (!status) return <Badge tone="neutral">unknown</Badge>;
  return <Badge tone={TONE[status] ?? "neutral"}>{status}</Badge>;
}
