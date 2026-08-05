import { NavLink, Outlet } from "react-router-dom";
import { Boxes, Moon, PackagePlus, Sun, Truck } from "lucide-react";
import { useTheme } from "./theme";

const nav = [
  { to: "/", label: "New order", icon: PackagePlus, end: true },
  { to: "/stock", label: "Stock", icon: Boxes, end: false },
  { to: "/shipments", label: "Shipments", icon: Truck, end: false },
];

export function Layout() {
  const { theme, toggle } = useTheme();

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[15rem_1fr]">
      <aside className="border-line bg-surface hidden border-r lg:flex lg:flex-col">
        <div className="border-line flex h-14 items-center gap-2 border-b px-5">
          <span className="bg-primary inline-block h-2.5 w-2.5 rounded-full" />
          <span className="font-display text-[0.95rem] font-semibold tracking-tight">
            Fulfillment
          </span>
        </div>
        <nav className="flex flex-col gap-1 p-3">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                [
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted hover:bg-ink/5 hover:text-ink",
                ].join(" ")
              }
            >
              <Icon size={17} strokeWidth={2} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="text-muted mt-auto px-5 py-4 font-mono text-[0.7rem]">
          order-fulfillment
        </div>
      </aside>

      <div className="flex min-h-screen flex-col">
        <header className="border-line bg-surface/80 sticky top-0 z-10 flex h-14 items-center justify-between border-b px-5 backdrop-blur">
          <div className="font-display text-sm font-semibold tracking-tight lg:hidden">
            Fulfillment
          </div>
          <div className="text-muted hidden text-sm lg:block">Order lifecycle console</div>
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="border-line text-muted hover:text-ink hover:border-ink/20 inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </header>
        <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
