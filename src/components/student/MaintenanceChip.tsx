/** The "under maintenance" label on a course the tutor is reworking. */
export function MaintenanceChip({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span
      className={`inline-flex h-6 shrink-0 items-center gap-1.5 self-start rounded-full border border-warning-line bg-warning-soft px-2.5 text-[11px] font-semibold text-warning-ink ${className}`}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" />
      </svg>
      {label}
    </span>
  );
}
