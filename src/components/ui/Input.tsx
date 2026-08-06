import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

export function Field({
  label,
  error,
  children,
  hint,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-ink mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {error ? (
        <span className="mt-1 block text-xs text-red-600 dark:text-red-400">{error}</span>
      ) : hint ? (
        <span className="text-muted mt-1 block text-xs">{hint}</span>
      ) : null}
    </label>
  );
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className = "", ...rest }, ref) {
    return (
      <input
        ref={ref}
        className={[
          "border-line bg-bg text-ink placeholder:text-muted/60 w-full rounded-lg border px-3 py-2 text-sm",
          "focus:border-primary focus:ring-primary/20 focus:outline-none focus:ring-2",
          "font-mono",
          className,
        ].join(" ")}
        {...rest}
      />
    );
  }
);