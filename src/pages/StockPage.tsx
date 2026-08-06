import { useState } from "react";
import { Search } from "lucide-react";
import { Card, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Field, Input } from "../components/ui/Input";
import { useSetStock, useStock } from "../lib/api/hooks";
import { ApiError } from "../lib/api/http";

export function StockPage() {
  const [skuInput, setSkuInput] = useState("SKU-100");
  const [sku, setSku] = useState("");
  const [available, setAvailable] = useState("");

  const stock = useStock(sku, sku !== "");
  const setStock = useSetStock();

  const lookUp = () => {
    setSku(skuInput.trim());
    setAvailable("");
  };

  const submitSet = () => {
    const n = Number(available);
    if (!sku || !Number.isInteger(n) || n < 0) return;
    setStock.mutate({ sku, available: n });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight">Stock</h1>
        <p className="text-muted mt-1 text-sm">Look up and set available stock by SKU.</p>
      </div>

      <Card>
        <CardHeader title="Look up" subtitle="Enter a SKU to see its ledger." />
        <div className="flex items-end gap-3 p-5">
          <div className="flex-1">
            <Field label="SKU">
              <Input
                value={skuInput}
                onChange={(e) => setSkuInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && lookUp()}
                placeholder="SKU-100"
              />
            </Field>
          </div>
          <Button onClick={lookUp} disabled={!skuInput.trim()}>
            <Search size={15} /> Look up
          </Button>
        </div>

        {sku !== "" && (
          <div className="border-line border-t px-5 py-5">
            {stock.isLoading ? (
              <p className="text-muted text-sm">Loading...</p>
            ) : stock.isError ? (
              <p className="text-sm text-red-600 dark:text-red-400">Could not reach inventory.</p>
            ) : !stock.data ? (
              <p className="text-muted text-sm">
                No stock record yet for <span className="font-mono">{sku}</span>. Set one below.
              </p>
            ) : (
              <div className="flex gap-8">
                <Stat label="Available" value={stock.data.available} />
                <Stat label="Reserved" value={stock.data.reserved} />
                <Stat label="Version" value={stock.data.version} muted />
              </div>
            )}
          </div>
        )}
      </Card>

      {sku !== "" && (
        <Card>
          <CardHeader title="Set available" subtitle={`Absolute available quantity for ${sku}.`} />
          <div className="flex items-end gap-3 p-5">
            <div className="w-40">
              <Field label="Available">
                <Input
                  type="number"
                  min={0}
                  value={available}
                  onChange={(e) => setAvailable(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submitSet()}
                  placeholder="100"
                />
              </Field>
            </div>
            <Button onClick={submitSet} disabled={available === "" || setStock.isPending}>
              {setStock.isPending ? "Setting..." : "Set stock"}
            </Button>
          </div>
          {setStock.isError && (
            <div className="px-5 pb-5">
              <p className="text-sm text-red-600 dark:text-red-400">
                {setStock.error instanceof ApiError ? setStock.error.message : "Could not set stock."}
              </p>
            </div>
          )}
          {setStock.isSuccess && (
            <div className="px-5 pb-5">
              <p className="text-sm text-emerald-600 dark:text-emerald-400">
                Updated: {setStock.data.available} available.
              </p>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}

function Stat({ label, value, muted }: { label: string; value: number; muted?: boolean }) {
  return (
    <div>
      <div className="text-muted text-xs">{label}</div>
      <div
        className={[
          "tabular mt-1 font-mono text-2xl font-semibold",
          muted ? "text-muted" : "text-ink",
        ].join(" ")}
      >
        {value}
      </div>
    </div>
  );
}
