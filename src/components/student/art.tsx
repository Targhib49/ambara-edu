/** Small inline icons and the Continue card's drawing, for the student side. */
export function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

/** Graph paper with 2 : 3 ratio bars and a set square: maths, without a mascot. */
export function RatioArt() {
  return (
    <svg width="260" height="190" viewBox="0 0 300 220" aria-hidden="true">
      <defs>
        <pattern id="ratio-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#c9d8ff" strokeWidth="1" />
        </pattern>
      </defs>
      <rect x="20" y="14" width="250" height="192" rx="20" fill="#ffffff" />
      <rect x="20" y="14" width="250" height="192" rx="20" fill="url(#ratio-grid)" />
      <rect x="60" y="106" width="40" height="80" rx="8" fill="#2a5cf0" />
      <rect x="112" y="66" width="40" height="120" rx="8" fill="#f08a24" />
      <text x="80" y="98" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1b2236">2</text>
      <text x="132" y="58" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1b2236">3</text>
      <path d="M180 186V96l70 90z" fill="#ffd3a8" stroke="#1b2236" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M196 170v-30l23 30z" fill="#ffffff" stroke="#1b2236" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="246" cy="40" r="14" fill="#16a34a" />
      <path d="m239 40 5 5 9-10" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
