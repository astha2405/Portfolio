import { useMemo } from 'react';

function seededRandom(seed) {
  let state = seed;
  return function next() {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

const STAR_COLORS = ['#EDE5F3', '#EDE5F3', '#8B70FF', '#F05ACB'];
const PARTICLE_COLORS = ['#F05ACB', '#8B70FF', '#43F5A0'];

export function generateStarShadows(count, seed) {
  const rand = seededRandom(seed);
  const shadows = [];
  for (let i = 0; i < count; i += 1) {
    const x = (rand() * 100).toFixed(2);
    const y = rand() * 100;
    const color = STAR_COLORS[Math.floor(rand() * STAR_COLORS.length)];
    shadows.push(`${x}vw ${y.toFixed(2)}vh 0 ${color}`);
    shadows.push(`${x}vw ${(y + 100).toFixed(2)}vh 0 ${color}`);
  }
  return shadows.join(', ');
}

export function generateParticles(count = 16, seed = 91) {
  const rand = seededRandom(seed);
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(4 + rand() * 92).toFixed(1)}%`,
    color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
    duration: `${(7 + rand() * 8).toFixed(1)}s`,
    delay: `-${(rand() * 14).toFixed(1)}s`,
  }));
}

export default function RetroBackdrop({ showPlanets = false }) {
  const starsFar = useMemo(() => generateStarShadows(70, 11), []);
  const starsMid = useMemo(() => generateStarShadows(36, 23), []);
  const starsNear = useMemo(() => generateStarShadows(16, 47), []);
  const particles = useMemo(() => generateParticles(16, 91), []);

  return (
    <>
      {/* Subtle CRT Scanlines */}
      <div className="scanlines-overlay fixed inset-0 z-30 opacity-45" aria-hidden="true" />

      {/* Glowing Parallax Starfields, Clouds, Gems, Sparkles & Particles */}
      <div className="rg-backdrop" aria-hidden="true">
        <div className="rg-stars rg-stars-far" style={{ boxShadow: starsFar }} />
        <div className="rg-stars rg-stars-mid" style={{ boxShadow: starsMid }} />
        <div className="rg-stars rg-stars-near" style={{ boxShadow: starsNear }} />

        {/* Pixel Clouds */}
        {['rg-cloud-a', 'rg-cloud-b', 'rg-cloud-c'].map((cls) => (
          <svg key={cls} className={`rg-cloud ${cls}`} viewBox="0 0 14 5" shapeRendering="crispEdges">
            <rect x="4" y="0" width="4" height="1" fill="#242146" />
            <rect x="2" y="1" width="8" height="1" fill="#242146" />
            <rect x="11" y="1" width="2" height="1" fill="#242146" />
            <rect x="1" y="2" width="13" height="1" fill="#242146" />
            <rect x="0" y="3" width="14" height="1" fill="#242146" />
            <rect x="1" y="4" width="12" height="1" fill="#242146" />
          </svg>
        ))}

        {/* Optional Pixel Planets (Level 03) */}
        {showPlanets && (
          <>
            <svg className="animate-float-planet-1 absolute top-28 left-[4%] w-12 h-12 opacity-60" viewBox="0 0 16 16" fill="none">
              <rect x="5" y="3" width="6" height="10" fill="#8B70FF" />
              <rect x="3" y="5" width="10" height="6" fill="#8B70FF" />
              <rect x="4" y="4" width="8" height="8" fill="#32009A" />
              <rect x="5" y="5" width="3" height="2" fill="#F05ACB" />
              <rect x="1" y="8" width="14" height="1" fill="#43F5A0" />
            </svg>
            <svg className="animate-float-planet-2 absolute top-[42%] right-[3%] w-10 h-10 opacity-55" viewBox="0 0 16 16" fill="none">
              <rect x="5" y="4" width="6" height="8" fill="#F05ACB" />
              <rect x="4" y="5" width="8" height="6" fill="#F05ACB" />
              <rect x="6" y="6" width="2" height="2" fill="#EDE5F3" />
              <rect x="9" y="9" width="2" height="2" fill="#8B70FF" />
            </svg>
          </>
        )}

        {/* Floating Pixel Gems */}
        <svg className="rg-float rg-gem-a" viewBox="0 0 5 5" shapeRendering="crispEdges">
          <rect x="2" y="0" width="1" height="1" fill="#43F5A0" />
          <rect x="1" y="1" width="1" height="1" fill="#43F5A0" />
          <rect x="2" y="1" width="1" height="1" fill="#EDE5F3" />
          <rect x="3" y="1" width="1" height="1" fill="#43F5A0" />
          <rect x="0" y="2" width="1" height="1" fill="#43F5A0" />
          <rect x="1" y="2" width="1" height="1" fill="#EDE5F3" />
          <rect x="2" y="2" width="3" height="1" fill="#43F5A0" />
          <rect x="1" y="3" width="3" height="1" fill="#43F5A0" />
          <rect x="2" y="4" width="1" height="1" fill="#43F5A0" />
        </svg>
        <svg className="rg-float rg-gem-b" viewBox="0 0 5 5" shapeRendering="crispEdges">
          <rect x="2" y="0" width="1" height="1" fill="#F05ACB" />
          <rect x="1" y="1" width="1" height="1" fill="#F05ACB" />
          <rect x="2" y="1" width="1" height="1" fill="#EDE5F3" />
          <rect x="3" y="1" width="1" height="1" fill="#F05ACB" />
          <rect x="0" y="2" width="1" height="1" fill="#F05ACB" />
          <rect x="1" y="2" width="1" height="1" fill="#EDE5F3" />
          <rect x="2" y="2" width="3" height="1" fill="#F05ACB" />
          <rect x="1" y="3" width="3" height="1" fill="#F05ACB" />
          <rect x="2" y="4" width="1" height="1" fill="#F05ACB" />
        </svg>

        {/* Pixel Sparkles */}
        {['rg-sparkle-a', 'rg-sparkle-b', 'rg-sparkle-c'].map((cls) => (
          <svg key={cls} className={`rg-sparkle ${cls}`} viewBox="0 0 5 5" shapeRendering="crispEdges">
            <rect x="2" y="0" width="1" height="2" fill="#8B70FF" />
            <rect x="0" y="2" width="2" height="1" fill="#8B70FF" />
            <rect x="2" y="2" width="1" height="1" fill="#EDE5F3" />
            <rect x="3" y="2" width="2" height="1" fill="#8B70FF" />
            <rect x="2" y="3" width="1" height="2" fill="#8B70FF" />
          </svg>
        ))}

        {/* Rising Glowing Particles */}
        <div>
          {particles.map((p) => (
            <span
              key={p.id}
              className="rg-particle"
              style={{
                left: p.left,
                '--rg-c': p.color,
                '--rg-d': p.duration,
                '--rg-delay': p.delay,
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom Synthwave Horizon Grid */}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 h-44 retro-grid-bg z-0 border-t border-neon-pink/30"
        aria-hidden="true"
      />
    </>
  );
}
