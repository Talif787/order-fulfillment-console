import { Card, CardHeader } from "../components/ui/Card";
import { PlaceOrderForm } from "../features/orders/PlaceOrderForm";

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
        <CardHeader title="Order details" subtitle="Submit to place the order and open its lifecycle." />
        <div className="p-5">
          <PlaceOrderForm />
        </div>
      </Card>
    </div>
  );
}
