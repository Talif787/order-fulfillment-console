import type { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={["border-line bg-surface rounded-xl border", className].join(" ")}>
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="border-line border-b px-5 py-4">
      <h2 className="font-display text-base font-semibold tracking-tight">{title}</h2>
      {subtitle && <p className="text-muted mt-0.5 text-sm">{subtitle}</p>}
    </div>
  );
}
