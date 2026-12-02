/** A ring that fills toward a weekly goal, with "3/5" in the middle. */
export function WeekRing({ done, goal, label, size = 104 }: { done: number; goal: number; label: string; size?: number }) {
  const r = 46;
  const c = 2 * Math.PI * r;
  const filled = Math.min(done, goal) / goal;
  return (
    <svg width={size} height={size} viewBox="0 0 112 112" role="img" aria-label={`${done}/${goal} ${label}`} className="shrink-0">
      <circle cx="56" cy="56" r={r} fill="none" className="stroke-surface-sunken" strokeWidth="12" />
      <circle
        cx="56"
        cy="56"
        r={r}
        fill="none"
        className="stroke-brand"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray={`${filled * c} ${c}`}
        transform="rotate(-90 56 56)"
      />
      <text x="56" y="57" textAnchor="middle" className="fill-ink font-display" fontSize="26" fontWeight="800">
        {done}/{goal}
      </text>
      <text x="56" y="75" textAnchor="middle" className="fill-ink-subtle" fontSize="11">
        {label}
      </text>
    </svg>
  );
}
