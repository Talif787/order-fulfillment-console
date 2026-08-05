// State badges. The colour encodes the state, so it is information, not
// decoration: amber for in-flight, green for success, red for terminal failure.
type Tone = "neutral" | "pending" | "success" | "danger";

const tones: Record<Tone, string> = {
  neutral: "bg-ink/5 text-muted",
  pending: "bg-amber-500/12 text-amber-600 dark:text-amber-400",
  success: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
  danger: "bg-red-500/12 text-red-600 dark:text-red-400",
};

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: string }) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-md px-2 py-0.5 font-mono text-xs font-medium",
        tones[tone],
      ].join(" ")}
    >
      {children}
    </span>
  );
}
