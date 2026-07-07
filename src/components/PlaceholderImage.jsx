/**
 * PlaceholderImage
 * ------------------------------------------------------------
 * Renders a soft gradient placeholder with a label until a real
 * image is supplied. Once you have real photos, just pass a
 * `src` — the component automatically renders a real <img> and
 * ignores the placeholder styling.
 *
 * Usage once you have a photo:
 *   <PlaceholderImage src="/images/sunny-meadow.jpg" alt="Sunny Meadow Bunch" />
 */
export default function PlaceholderImage({
  src,
  alt = "",
  label = "photo",
  className = "",
  rounded = "rounded-2xl",
  aspect = "aspect-square",
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`w-full h-full object-cover ${rounded} ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative ${aspect} ${rounded} ${className} overflow-hidden bg-gradient-to-br from-blush to-light-sage flex items-center justify-center`}
      role="img"
      aria-label={alt || "Placeholder image"}
    >
      <div className="flex flex-col items-center gap-2 opacity-70">
        <svg
          viewBox="0 0 100 100"
          className="w-14 h-14"
          fill="none"
          stroke="var(--color-sage-deep)"
          strokeWidth="1.6"
        >
          <circle cx="50" cy="50" r="30" strokeDasharray="5 5" />
          <path d="M38 50h24M50 38v24" strokeLinecap="round" />
        </svg>
        <span className="font-display italic text-[0.72rem] text-ink-soft">
          {label}
        </span>
      </div>
    </div>
  );
}
