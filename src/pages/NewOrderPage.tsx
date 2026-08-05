import { Card, CardHeader } from "../components/ui/Card";

export function NewOrderPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight">New order</h1>
        <p className="text-muted mt-1 text-sm">
          Place an order and follow it through the system.
        </p>
      </div>
      <Card>
        <CardHeader title="Order details" subtitle="The place-order form lands in the next slice." />
        <div className="text-muted px-5 py-10 text-center text-sm">Coming next.</div>
      </Card>
    </div>
  );
}
