import { useParams } from "react-router-dom";
import { Card, CardHeader } from "../components/ui/Card";

export function OrderPage() {
  const { orderId } = useParams();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight">Order</h1>
        <p className="text-muted mt-1 font-mono text-sm">{orderId}</p>
      </div>
      <Card>
        <CardHeader title="Lifecycle" subtitle="The saga timeline lands in a later slice." />
        <div className="text-muted px-5 py-10 text-center text-sm">Coming soon.</div>
      </Card>
    </div>
  );
}
