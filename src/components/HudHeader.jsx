export default function HudHeader({ levelLabel, sectionLabel, xp, statusText }) {
  return (
    <header className="sticky top-0 z-40 w-full bg-void-bg/95 border-b-2 border-electric-purple/50">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
        {/* Left: Hearts + PLAYER 01 */}
        <div className="flex items-center gap-gutter-sm">
          <div className="flex items-center gap-gutter-xs" aria-label="3 lives">
            {['animate-heart-1', 'animate-heart-2', 'animate-heart-3'].map((anim) => (
              <svg
                key={anim}
                className={`w-4 h-4 text-neon-pink ${anim}`}
                viewBox="0 0 16 14"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M2 0h4v2h4V0h4v2h2v4h-2v2h-2v2h-2v2H9v2H7v-2H5v-2H3V8H1V6H0V2h2V0z" />
              </svg>
            ))}
          </div>
          <span className="font-title text-title-sm text-soft-white tracking-wider">PLAYER 01</span>
        </div>

        {/* Center: LEVEL XX // TITLE */}
        <div className="flex items-center gap-gutter-sm">
          <span className="font-title text-title-sm text-pixel-green neon-green-glow">
            {levelLabel}
          </span>
          <span className="text-purple-muted font-label text-label-mono" aria-hidden="true">
            //
          </span>
          <span className="font-title text-title-sm text-soft-white">{sectionLabel}</span>
        </div>

        {/* Right: XP Bar OR Status Pill */}
        {xp ? (
          <div className="flex items-center gap-gutter-sm" aria-label={xp.ariaLabel}>
            <span className="font-label text-label-mono text-pixel-green">XP</span>
            <div className="flex items-center gap-1 p-1 bg-surface-panel border-2 border-electric-purple rounded-none animate-xp-glow">
              {Array.from({ length: 8 }).map((_, idx) => (
                <span
                  key={idx}
                  className={
                    idx < xp.filled
                      ? 'w-2.5 h-3 bg-pixel-green block'
                      : 'w-2.5 h-3 bg-surface-elevated border border-border-subtle block'
                  }
                />
              ))}
            </div>
            <span className="font-label text-label-mono text-purple-muted tabular-nums">
              {xp.value}
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-surface-panel border border-pixel-green rounded-sm">
            <span className="w-2 h-2 bg-pixel-green inline-block animate-blink-led" aria-hidden="true" />
            <span className="font-label text-label-mono text-pixel-green">{statusText}</span>
          </div>
        )}
      </div>
    </header>
  );
}
