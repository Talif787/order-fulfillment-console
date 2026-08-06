// A thin fetch wrapper that speaks the backend's conventions: JSON in and out,
// and the structured error envelope { error: { code, message, correlationId } }
// surfaced as a typed ApiError so the UI can show the message and the id.

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly correlationId?: string;

  constructor(status: number, code: string, message: string, correlationId?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.correlationId = correlationId;
  }
}

// Sentinel thrown for 404 so callers can treat "not found yet" (a read model
// that has not caught up) as a distinct, non-fatal case.
export class NotFoundError extends ApiError {
  constructor(message = "not found") {
    super(404, "NOT_FOUND", message);
    this.name = "NotFoundError";
  }
}

interface RequestOptions {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

export async function apiFetch<T>(url: string, opts: RequestOptions = {}): Promise<T> {
  const res = await fetch(url, {
    method: opts.method ?? "GET",
    headers: {
      "content-type": "application/json",
      ...opts.headers,
    },
    body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
    signal: opts.signal,
  });

  if (!res.ok) {
    let code = "ERROR";
    let message = res.statusText || "request failed";
    let correlationId: string | undefined;
    try {
      const parsed = (await res.json()) as {
        error?: { code?: string; message?: string; correlationId?: string };
      };
      if (parsed.error) {
        code = parsed.error.code ?? code;
        message = parsed.error.message ?? message;
        correlationId = parsed.error.correlationId;
      }
    } catch {
      // response had no JSON body; keep the status-derived message
    }
    if (res.status === 404) throw new NotFoundError(message);
    throw new ApiError(res.status, code, message, correlationId);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

// Convenience for identifiers we generate client-side (idempotency keys).
export function newId(): string {
  return crypto.randomUUID();
}
