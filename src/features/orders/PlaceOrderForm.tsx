import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Field, Input } from "../../components/ui/Input";
import { usePlaceOrder } from "../../lib/api/hooks";
import { newId } from "../../lib/api/http";
import { ApiError } from "../../lib/api/http";

const schema = z.object({
  customerId: z.string().uuid("must be a UUID"),
  items: z
    .array(
      z.object({
        sku: z.string().min(1, "required"),
        quantity: z.coerce.number().int().min(1, "min 1"),
        unitPriceMinor: z.coerce.number().int().min(0, "min 0"),
        currency: z.string().length(3, "3 letters"),
      })
    )
    .min(1, "at least one item"),
  shipTo: z.object({
    line1: z.string().min(1, "required"),
    line2: z.string(),
    city: z.string().min(1, "required"),
    region: z.string().min(1, "required"),
    postalCode: z.string().min(1, "required"),
    country: z.string().min(1, "required"),
  }),
});

type FormValues = z.infer<typeof schema>;

const defaults: FormValues = {
  customerId: newId(),
  items: [{ sku: "SKU-100", quantity: 1, unitPriceMinor: 1499, currency: "USD" }],
  shipTo: { line1: "1 Main St", line2: "", city: "Boston", region: "MA", postalCode: "02118", country: "US" },
};

export function PlaceOrderForm() {
  const navigate = useNavigate();
  const placeOrder = usePlaceOrder();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: defaults });

  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  const onSubmit = handleSubmit((values) => {
    placeOrder.mutate(values, {
      onSuccess: (res) => navigate(`/orders/${res.orderId}`),
    });
  });

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <Field label="Customer ID" error={errors.customerId?.message} hint="A UUID; prefilled for convenience.">
        <Input {...register("customerId")} />
      </Field>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-ink text-sm font-medium">Items</span>
          <Button
            type="button"
            variant="outline"
            className="px-2.5 py-1 text-xs"
            onClick={() => append({ sku: "", quantity: 1, unitPriceMinor: 0, currency: "USD" })}
          >
            <Plus size={14} /> Add item
          </Button>
        </div>

        {fields.map((field, i) => (
          <div key={field.id} className="border-line grid grid-cols-[1fr_5rem_7rem_4rem_auto] items-end gap-2 rounded-lg border p-3">
            <Field label="SKU" error={errors.items?.[i]?.sku?.message}>
              <Input {...register(`items.${i}.sku`)} placeholder="SKU-100" />
            </Field>
            <Field label="Qty" error={errors.items?.[i]?.quantity?.message}>
              <Input type="number" {...register(`items.${i}.quantity`)} />
            </Field>
            <Field label="Unit (minor)" error={errors.items?.[i]?.unitPriceMinor?.message}>
              <Input type="number" {...register(`items.${i}.unitPriceMinor`)} />
            </Field>
            <Field label="Cur" error={errors.items?.[i]?.currency?.message}>
              <Input {...register(`items.${i}.currency`)} />
            </Field>
            <Button
              type="button"
              variant="ghost"
              aria-label="Remove item"
              className="mb-0.5 px-2 py-2"
              disabled={fields.length === 1}
              onClick={() => remove(i)}
            >
              <Trash2 size={15} />
            </Button>
          </div>
        ))}
        {typeof errors.items?.message === "string" && (
          <p className="text-xs text-red-600 dark:text-red-400">{errors.items.message}</p>
        )}
      </div>

      <div className="space-y-3">
        <span className="text-ink text-sm font-medium">Ship to</span>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Line 1" error={errors.shipTo?.line1?.message}>
            <Input {...register("shipTo.line1")} />
          </Field>
          <Field label="Line 2" error={errors.shipTo?.line2?.message}>
            <Input {...register("shipTo.line2")} />
          </Field>
          <Field label="City" error={errors.shipTo?.city?.message}>
            <Input {...register("shipTo.city")} />
          </Field>
          <Field label="Region" error={errors.shipTo?.region?.message}>
            <Input {...register("shipTo.region")} />
          </Field>
          <Field label="Postal code" error={errors.shipTo?.postalCode?.message}>
            <Input {...register("shipTo.postalCode")} />
          </Field>
          <Field label="Country" error={errors.shipTo?.country?.message}>
            <Input {...register("shipTo.country")} />
          </Field>
        </div>
      </div>

      {placeOrder.isError && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400">
          {placeOrder.error instanceof ApiError
            ? placeOrder.error.message
            : "Could not place the order. Is the backend running?"}
          {placeOrder.error instanceof ApiError && placeOrder.error.correlationId && (
            <span className="text-muted mt-1 block font-mono text-xs">
              correlation: {placeOrder.error.correlationId}
            </span>
          )}
        </div>
      )}

      <Button type="submit" disabled={placeOrder.isPending}>
        {placeOrder.isPending ? "Placing..." : "Place order"}
      </Button>
    </form>
  );
}
