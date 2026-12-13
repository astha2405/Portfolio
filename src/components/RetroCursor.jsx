import { useEffect } from 'react';

export default function RetroCursor() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduced || !finePointer) return undefined;

    const reticle = document.createElement('div');
    reticle.id = 'pixel-cursor-reticle';
    reticle.className = 'pixel-cursor-reticle';
    reticle.setAttribute('aria-hidden', 'true');
    document.body.appendChild(reticle);

    const sparkColors = ['#F05ACB', '#43F5A0', '#8B70FF'];
    let lastSpark = 0;

    function spawnSpark(x, y, burst) {
      const spark = document.createElement('span');
      spark.className = 'pixel-cursor-spark';
      spark.setAttribute('aria-hidden', 'true');
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.backgroundColor = sparkColors[Math.floor(Math.random() * sparkColors.length)];
      const spread = burst ? 44 : 18;
      const dx = (Math.random() - 0.5) * spread;
      const dy = burst ? (Math.random() - 0.5) * spread : -6 - Math.random() * 14;
      spark.style.setProperty('--dx', `${dx.toFixed(1)}px`);
      spark.style.setProperty('--dy', `${dy.toFixed(1)}px`);
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 480);
    }

    const handleMouseMove = (e) => {
      reticle.style.left = `${e.clientX}px`;
      reticle.style.top = `${e.clientY}px`;
      const interactive =
        e.target && e.target.closest && e.target.closest('a, button, article, [role="button"]');
      reticle.classList.toggle('is-active', Boolean(interactive));
      const now = performance.now();
      if (now - lastSpark > 42) {
        lastSpark = now;
        spawnSpark(e.clientX, e.clientY, false);
      }
    };

    const handleMouseDown = (e) => {
      for (let i = 0; i < 6; i += 1) {
        spawnSpark(e.clientX, e.clientY, true);
      }
    };

    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mousedown', handleMouseDown, { passive: true });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      reticle.remove();
    };
  }, []);

  return null;
}
