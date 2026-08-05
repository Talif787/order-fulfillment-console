import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="py-24 text-center">
      <p className="font-mono text-sm text-muted">404</p>
      <h1 className="font-display mt-2 text-2xl font-semibold tracking-tight">Not found</h1>
      <Link to="/" className="text-primary mt-4 inline-block text-sm hover:underline">
        Back to new order
      </Link>
    </div>
  );
}
