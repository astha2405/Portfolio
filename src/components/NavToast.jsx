export default function NavToast({ message }) {
  if (!message) return null;

  return (
    <div
      id="nav-toast"
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 bg-surface-elevated border-2 border-pixel-green px-gutter-md py-gutter-sm rounded-sm retro-window-glow"
    >
      <span className="font-label text-label-mono text-pixel-green">{message}</span>
    </div>
  );
}
