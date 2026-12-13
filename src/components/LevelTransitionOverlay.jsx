export default function LevelTransitionOverlay({ transition, filledSegments, onCancel }) {
  if (!transition.open) return null;

  return (
    <div
      id="level-transition-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="transition-level-title"
      className="fixed inset-0 z-[70] bg-void-bg flex flex-col items-center justify-center px-gutter-lg text-center"
    >
      <div className="scanlines-overlay fixed inset-0 z-0 opacity-65" aria-hidden="true" />
      <div className="relative z-10 flex flex-col items-center gap-gutter-md max-w-2xl w-full">
        <span className="font-title text-title-sm text-pixel-green neon-green-glow tracking-widest uppercase">
          {transition.eyebrow}
        </span>
        <h2
          id="transition-level-title"
          className="font-display text-display-lg-mobile md:text-display-lg text-soft-white pixel-extrude-hero text-balance"
        >
          {transition.title}
        </h2>
        <div
          className="w-full max-w-md bg-void-bg border-2 border-soft-white p-1 flex items-center gap-1"
          aria-label="Loading progress"
        >
          {Array.from({ length: 10 }).map((_, idx) => (
            <span
              key={idx}
              className={`h-4 flex-1 bg-pixel-green transition-opacity duration-150 ${
                idx < filledSegments ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>
        <p className="font-body text-body-md text-text-muted text-pretty">
          Loading {transition.title.toLowerCase()}... Preparing next stage.
        </p>
        <button
          type="button"
          onClick={onCancel}
          className="mt-gutter-sm font-label text-label-mono text-purple-muted hover:text-pixel-green cursor-pointer transition-colors"
        >
          &lt; BACK TO CURRENT LEVEL
        </button>
      </div>
    </div>
  );
}
