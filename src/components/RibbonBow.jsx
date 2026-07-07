/**
 * RibbonBow — the site's signature mark.
 * A simple hand-tied ribbon bow, echoing how every bouquet is
 * finished by hand. Used sparingly: as a section divider, the
 * empty-cart state, and the trust-section marks — never as
 * generic decoration.
 */
export function RibbonBow({ className = "w-8 h-8", color = "var(--color-sage-deep)" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className}>
      <path
        d="M24 24C24 24 14 14 8 16C2 18 4 28 12 28C18 28 24 24 24 24Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M24 24C24 24 34 14 40 16C46 18 44 28 36 28C30 28 24 24 24 24Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="24" r="3.4" fill={color} />
      <path
        d="M22 26L17 40M26 26L30 41"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Divider used between major sections — a small ribbon flanked by rules. */
export function SectionDivider() {
  return (
    <div className="flex items-center justify-center gap-4 my-2" aria-hidden="true">
      <span className="h-px w-10 bg-line" />
      <RibbonBow className="w-6 h-6" />
      <span className="h-px w-10 bg-line" />
    </div>
  );
}
