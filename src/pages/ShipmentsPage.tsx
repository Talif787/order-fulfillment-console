import { Card, CardHeader } from "../components/ui/Card";

export function ShipmentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight">Shipments</h1>
        <p className="text-muted mt-1 text-sm">Look up a shipment and dispatch or deliver it.</p>
      </div>
      <Card>
        <CardHeader title="Fulfillment" subtitle="Shipment operations land in a later slice." />
        <div className="text-muted px-5 py-10 text-center text-sm">Coming soon.</div>
      </Card>
    </div>
  );
}
