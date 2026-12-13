import { useMemo } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { AVATAR_SPRITE, AVATAR_PALETTE } from '../data/portfolioData';
import { generateStarShadows, generateParticles } from '../components/RetroBackdrop';

const WELCOME_LETTERS = ['W', 'E', 'L', 'C', 'O', 'M', 'E'];

export default function WelcomeHome() {
  const { startLevelTransition, handleResumeDownload } = usePortfolio();

  const starsFar = useMemo(() => generateStarShadows(70, 11), []);
  const starsMid = useMemo(() => generateStarShadows(36, 23), []);
  const starsNear = useMemo(() => generateStarShadows(16, 47), []);
  const particles = useMemo(() => generateParticles(16, 91), []);

  const avatarRects = useMemo(() => {
    const rects = [];
    AVATAR_SPRITE.forEach((row, y) => {
      Array.from(row).forEach((ch, x) => {
        const fill = AVATAR_PALETTE[ch];
        if (fill) {
          rects.push({ key: `${x}-${y}`, x, y, fill });
        }
      });
    });
    return rects;
  }, []);

  return (
    <main>
      <section id="top" className="rg-hero" aria-labelledby="hero-title">
        {/* Retro Backdrop */}
        <div className="rg-backdrop" aria-hidden="true">
          <div className="rg-stars rg-stars-far" style={{ boxShadow: starsFar }} />
          <div className="rg-stars rg-stars-mid" style={{ boxShadow: starsMid }} />
          <div className="rg-stars rg-stars-near" style={{ boxShadow: starsNear }} />

          {/* Retro Striped Sun */}
          <div className="rg-sun" />

          {/* Two-Layer Wireframe Mountains */}
          <svg className="rg-mountains" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
            <g className="rg-ridge rg-ridge-back">
              <polygon points="0,220 0,150 120,90 220,140 340,60 470,150 560,110 680,170 800,70 930,150 1040,100 1200,160 1200,220" />
              <polyline points="120,90 100,220" />
              <polyline points="120,90 165,220" />
              <polyline points="340,60 295,220" />
              <polyline points="340,60 395,220" />
              <polyline points="560,110 545,220" />
              <polyline points="800,70 755,220" />
              <polyline points="800,70 860,220" />
              <polyline points="1040,100 1010,220" />
              <polyline points="1040,100 1085,220" />
            </g>
            <g className="rg-ridge rg-ridge-front">
              <polygon points="0,220 0,190 90,150 200,200 330,130 430,190 520,160 640,205 760,140 880,200 1000,150 1110,195 1200,170 1200,220" />
              <polyline points="90,150 70,220" />
              <polyline points="90,150 130,220" />
              <polyline points="330,130 300,220" />
              <polyline points="330,130 370,220" />
              <polyline points="520,160 510,220" />
              <polyline points="760,140 730,220" />
              <polyline points="760,140 800,220" />
              <polyline points="1000,150 975,220" />
              <polyline points="1000,150 1040,220" />
            </g>
          </svg>

          {/* Perspective Grid Floor */}
          <div className="rg-ground">
            <div className="rg-grid" />
          </div>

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

          {/* Rising Particles */}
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

          {/* Bottom-Left Developer Avatar + </> Bubble */}
          <div className="rg-avatar">
            <span className="rg-bubble">&lt;/&gt;</span>
            <svg className="rg-avatar-sprite" viewBox="0 0 14 18" shapeRendering="crispEdges" aria-hidden="true">
              {avatarRects.map((r) => (
                <rect key={r.key} x={r.x} y={r.y} width="1.02" height="1.02" fill={r.fill} />
              ))}
            </svg>
          </div>

          <div className="rg-scanlines" />
        </div>

        {/* Top Gaming HUD */}
        <header className="rg-hud">
          <div className="rg-hud-left">
            <span className="rg-lives" role="img" aria-label="3 lives">
              {[0, 1, 2].map((i) => (
                <svg key={i} className="rg-heart" viewBox="0 0 7 6" shapeRendering="crispEdges" aria-hidden="true">
                  <rect x="1" y="0" width="2" height="1" fill="#F05ACB" />
                  <rect x="4" y="0" width="2" height="1" fill="#F05ACB" />
                  <rect x="0" y="1" width="7" height="2" fill="#F05ACB" />
                  <rect x="1" y="3" width="5" height="1" fill="#F05ACB" />
                  <rect x="2" y="4" width="3" height="1" fill="#F05ACB" />
                  <rect x="3" y="5" width="1" height="1" fill="#F05ACB" />
                </svg>
              ))}
            </span>
            <span>PLAYER 01</span>
          </div>

          <p className="rg-hud-mode">ENGINEERING MODE</p>

          <div className="rg-hud-right">
            <span className="rg-battery" role="img" aria-label="Battery full">
              <span className="rg-battery-body">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="rg-battery-nub" />
            </span>
          </div>
        </header>

        {/* Hero Centerpiece */}
        <div className="rg-center">
          <p className="rg-welcome" aria-label="WELCOME">
            {WELCOME_LETTERS.map((letter, idx) => (
              <span
                key={idx}
                className="rg-welcome-letter"
                aria-hidden="true"
                style={{ '--rg-i': idx }}
              >
                {letter}
              </span>
            ))}
          </p>

          <h1 id="hero-title" className="rg-title text-balance">
            I&apos;M ASTHA{' '}
            <span className="whitespace-nowrap">
              SACHAN
              <span className="rg-cursor" aria-hidden="true" />
            </span>
          </h1>

          <p className="rg-subtitle">
            <span className="rg-role-typed" style={{ '--rg-chars': 26 }}>
              ASPIRING SOFTWARE ENGINEER
            </span>
          </p>

          <p className="rg-tagline">Think. Code. Build. Evolve.</p>

          <div className="rg-actions">
            <button
              id="btn-start-exploring"
              type="button"
              onClick={() => startLevelTransition('LEVEL 01', 'PLAYER PROFILE', '/level-01')}
              className="rg-btn rg-btn-primary rg-btn-blink"
            >
              <span className="rg-btn-icon" aria-hidden="true">
                <span className="material-symbols-outlined text-[18px]">play_arrow</span>
              </span>
              <span>START EXPLORING</span>
            </button>

            <button
              id="btn-view-resume"
              type="button"
              onClick={handleResumeDownload}
              className="rg-btn rg-btn-ghost"
            >
              <span className="rg-btn-icon" aria-hidden="true">
                <span className="material-symbols-outlined text-[18px]">description</span>
              </span>
              <span>VIEW RESUME</span>
            </button>
          </div>
        </div>

        {/* SYSTEM READY Indicator */}
        <p className="rg-ready">
          <span className="rg-ready-dot" aria-hidden="true" />
          SYSTEM READY
        </p>
      </section>
    </main>
  );
}
