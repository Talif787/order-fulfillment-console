import { Card, CardHeader } from "../components/ui/Card";

export function StockPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight">Stock</h1>
        <p className="text-muted mt-1 text-sm">Look up and set available stock by SKU.</p>
      </div>
      <Card>
        <CardHeader title="Inventory" subtitle="Stock management lands in a later slice." />
        <div className="text-muted px-5 py-10 text-center text-sm">Coming soon.</div>
      </Card>
    </div>
  );
}
