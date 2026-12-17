/**
 * TrustBanner — slim scrolling strip directly under the hero.
 *
 * Uses the existing `ticker` keyframes from tailwind.config.js
 * (translateX 0 → -50%), so the track holds two identical halves and the loop
 * is seamless. Screen readers get a plain list (the moving copy is aria-hidden),
 * and users with reduced-motion get a static, wrapped version (see index.css).
 */
const PROMISES = [
  'Genuine Dolce Gusto machines',
  'Brand new',
  'Quality guaranteed',
]

// Enough repeats per half to fill very wide screens
const REPEATS = 4

function Bean() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0">
      <ellipse cx="7" cy="7" rx="4" ry="6" transform="rotate(35 7 7)" fill="currentColor" />
      <path d="M4.2 10.6C7 8.4 7.2 6 9.8 3.4" stroke="#C8873E" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function Half({ className = '' }) {
  return (
    <div className={`flex shrink-0 items-center ${className}`}>
      {Array.from({ length: REPEATS }).flatMap((_, r) =>
        PROMISES.map(text => (
          <span
            key={`${r}-${text}`}
            className="flex items-center gap-6 pr-6 whitespace-nowrap
              font-ui text-[13px] sm:text-sm font-medium uppercase tracking-[0.18em]"
          >
            {text}
            <Bean />
          </span>
        ))
      )}
    </div>
  )
}

export default function TrustBanner() {
  return (
    <section
      aria-label="Our promise"
      className="relative z-10 bg-amber-brand text-espresso overflow-hidden border-y border-espresso/10"
    >
      {/* Static copy for screen readers */}
      <ul className="sr-only">
        {PROMISES.map(text => <li key={text}>{text}</li>)}
      </ul>

      {/* Moving copy — decorative duplicate, hidden from assistive tech */}
      <div
        aria-hidden="true"
        className="marquee-track flex w-max py-3.5 animate-ticker hover:[animation-play-state:paused]"
        style={{ animationDuration: '45s' }}
      >
        <Half />
        <Half className="marquee-dup" />
      </div>
    </section>
  )
}
