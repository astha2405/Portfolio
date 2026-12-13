import HudHeader from '../components/HudHeader';
import RetroBackdrop from '../components/RetroBackdrop';
import { usePortfolio } from '../context/PortfolioContext';
import { PROFILE_IMAGE_URL } from '../data/portfolioData';

export default function Level01PlayerProfile() {
  const { startLevelTransition } = usePortfolio();

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-void-bg rg-page-canvas flex flex-col">
      <RetroBackdrop />

      <HudHeader
        levelLabel="LEVEL 01"
        sectionLabel="PLAYER PROFILE"
        xp={{ filled: 6, value: '750/1000', ariaLabel: 'XP Progress 75 percent' }}
      />

      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-gutter-md md:px-gutter-lg pt-section pb-24 flex flex-col gap-section">
        {/* Introduction */}
        <section className="text-center flex flex-col items-center gap-gutter-md animate-panel-enter">
          <p className="rg-eyebrow font-title text-title-sm text-pixel-green neon-green-glow tracking-widest uppercase">
            LEVEL 01: PLAYER PROFILE
          </p>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-soft-white pixel-extrude-hero text-balance">
            MEET THE{' '}
            <span className="whitespace-nowrap">
              DEVELOPER
              <span className="rg-cursor" aria-hidden="true" />
            </span>
          </h1>

          <p className="font-body text-body-lg text-soft-white/90 max-w-prose text-pretty">
            Every great journey begins with curiosity.
          </p>
        </section>

        {/* Player Information Panel */}
        <section aria-labelledby="player-info-heading" className="animate-panel-enter delay-100">
          <div className="bg-surface-panel border-2 border-electric-purple rounded-sm retro-window-glow overflow-hidden">
            <div className="bg-surface-elevated border-b-2 border-electric-purple px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-3 h-3 bg-pixel-green inline-block animate-blink-led" aria-hidden="true" />
                <span id="player-info-heading" className="font-label text-label-mono text-soft-white">
                  C:\PORTFOLIO\PLAYER_01_PROFILE.EXE
                </span>
              </div>
              <div className="flex items-center gap-gutter-xs" aria-hidden="true">
                <span className="w-5 h-5 flex items-center justify-center bg-surface-inset border border-electric-purple text-purple-muted font-label text-label-mono">
                  _
                </span>
                <span className="w-5 h-5 flex items-center justify-center bg-surface-inset border border-electric-purple text-purple-muted font-label text-label-mono">
                  □
                </span>
                <span className="w-5 h-5 flex items-center justify-center bg-neon-pink border border-soft-white text-on-neon-pink font-label text-label-mono">
                  ×
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl p-gutter-lg md:p-gutter-xl items-start">
              {/* Left: Avatar + Stats */}
              <div className="lg:col-span-5 flex flex-col gap-gutter-lg bg-surface-inset border-2 border-border-subtle p-gutter-lg rounded-sm">
                <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-gutter-md">
                  <div className="relative w-44 aspect-[3/4] shrink-0 border-2 border-neon-pink p-1 bg-void-bg retro-window-pink">
                    <img
                      src={PROFILE_IMAGE_URL}
                      alt="Portrait of Astha Sachan styled in the dark neon-purple and pink arcade theme"
                      className="w-full h-full object-cover object-top"
                    />
                    <span className="absolute -bottom-2 -right-2 px-gutter-sm py-gutter-xs bg-pixel-green text-on-pixel-green font-label text-label-mono border border-void-bg">
                      LVL 01
                    </span>
                  </div>

                  <span
                    role="status"
                    className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs bg-surface-panel border border-pixel-green rounded-sm font-label text-label-mono text-pixel-green"
                  >
                    <span className="w-2 h-2 bg-pixel-green inline-block animate-blink-led" aria-hidden="true" />
                    <span>STATUS: READY TO BUILD</span>
                  </span>
                </div>

                <dl className="grid grid-cols-1 gap-gutter-sm border-t border-border-subtle pt-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <dt className="font-label text-label-mono text-purple-muted uppercase">Name</dt>
                    <dd className="font-headline text-headline-md text-soft-white">ASTHA SACHAN</dd>
                  </div>
                  <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-border-subtle/60">
                    <dt className="font-label text-label-mono text-purple-muted uppercase">Role</dt>
                    <dd className="font-label text-label-mono text-neon-pink">ASPIRING SOFTWARE ENGINEER</dd>
                  </div>
                  <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-border-subtle/60">
                    <dt className="font-label text-label-mono text-purple-muted uppercase">Education</dt>
                    <dd className="font-body text-body-md text-soft-white">B.Tech | Computer Science Engineering</dd>
                  </div>
                  <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-border-subtle/60">
                    <dt className="font-label text-label-mono text-purple-muted uppercase">Expected Graduation</dt>
                    <dd className="font-label text-label-mono text-pixel-green tabular-nums">2028</dd>
                  </div>
                </dl>
              </div>

              {/* Right: Narrative Bio */}
              <div className="lg:col-span-7 flex flex-col gap-gutter-lg justify-between h-full">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="font-label text-label-mono text-pixel-green">&gt;_</span>
                    <h2 className="font-headline text-headline-lg text-soft-white pixel-extrude-white">
                      HI, I&apos;M ASTHA!
                    </h2>
                  </div>

                  <div className="flex flex-col gap-gutter-md bg-surface-inset/80 border border-electric-purple/40 p-gutter-lg rounded-sm">
                    <p className="font-body text-body-lg text-soft-white max-w-prose text-pretty">
                      I&apos;m a Computer Science Engineering student passionate about software development, Python programming and Artificial Intelligence.
                    </p>
                    <p className="font-body text-body-lg text-soft-white/90 max-w-prose text-pretty">
                      I enjoy exploring new technologies, solving programming challenges and transforming ideas into practical solutions.
                    </p>
                    <p className="font-body text-body-lg text-soft-white/90 max-w-prose text-pretty">
                      I&apos;m continuously learning, experimenting and building projects to strengthen my technical skills and become a better engineer.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-border-subtle">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="font-label text-label-mono text-purple-muted">CLASS:</span>
                    <span className="font-label text-label-mono text-pixel-green">CSE BUILDER // AI EXPLORER</span>
                  </div>

                  <div className="flex items-center gap-gutter-sm animate-float-sprite" aria-hidden="true">
                    <svg className="w-12 h-12" viewBox="0 0 16 16" fill="none">
                      <rect x="8" y="0" width="8" height="5" fill="#43F5A0" />
                      <rect x="9" y="2" width="1" height="1" fill="#090914" />
                      <rect x="12" y="1" width="1" height="3" fill="#090914" />
                      <rect x="14" y="2" width="1" height="1" fill="#090914" />
                      <rect x="3" y="3" width="6" height="2" fill="#8B70FF" />
                      <rect x="2" y="5" width="2" height="4" fill="#8B70FF" />
                      <rect x="8" y="5" width="2" height="4" fill="#8B70FF" />
                      <rect x="4" y="5" width="4" height="3" fill="#FFD1B3" />
                      <rect x="5" y="6" width="1" height="1" fill="#090914" />
                      <rect x="7" y="6" width="1" height="1" fill="#090914" />
                      <rect x="3" y="8" width="6" height="4" fill="#F05ACB" />
                      <rect x="4" y="10" width="4" height="2" fill="#43F5A0" />
                      <rect x="3" y="12" width="2" height="3" fill="#181832" />
                      <rect x="7" y="12" width="2" height="3" fill="#181832" />
                      <rect x="3" y="14" width="2" height="1" fill="#43F5A0" />
                      <rect x="7" y="14" width="2" height="1" fill="#43F5A0" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quest Interests */}
        <section aria-labelledby="quest-interests-heading" className="flex flex-col gap-gutter-lg animate-panel-enter delay-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-3 h-3 bg-neon-pink inline-block animate-blink-led" aria-hidden="true" />
              <h2 id="quest-interests-heading" className="font-headline text-headline-lg text-soft-white pixel-extrude-white">
                MY QUEST INTERESTS
              </h2>
            </div>
            <span className="font-label text-label-mono text-pixel-green">4 ACTIVE SKILL TREES</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="h-full bg-surface-panel border-2 border-electric-purple hover:border-neon-pink rounded-sm p-gutter-lg quest-card-glow flex flex-col gap-gutter-md">
              <header className="flex items-start justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <div className="w-11 h-11 shrink-0 bg-surface-elevated border-2 border-neon-pink flex items-center justify-center" aria-hidden="true">
                    <svg className="w-6 h-6 text-neon-pink" viewBox="0 0 16 16" fill="currentColor">
                      <rect x="1" y="2" width="14" height="12" fill="none" stroke="currentColor" strokeWidth="2" />
                      <rect x="3" y="5" width="2" height="2" />
                      <rect x="5" y="7" width="2" height="2" />
                      <rect x="3" y="9" width="2" height="2" />
                      <rect x="8" y="10" width="5" height="2" />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-mono text-neon-pink">01 — QUEST</span>
                    <h3 className="font-title text-title-sm text-soft-white">SOFTWARE DEVELOPMENT</h3>
                  </div>
                </div>
              </header>
              <p className="font-body text-body-md text-text-muted text-pretty">
                Creating useful applications and exploring software engineering.
              </p>
            </article>

            <article className="h-full bg-surface-panel border-2 border-electric-purple hover:border-pixel-green rounded-sm p-gutter-lg quest-card-glow flex flex-col gap-gutter-md">
              <header className="flex items-start justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <div className="w-11 h-11 shrink-0 bg-surface-elevated border-2 border-pixel-green flex items-center justify-center" aria-hidden="true">
                    <svg className="w-6 h-6 text-pixel-green" viewBox="0 0 16 16" fill="currentColor">
                      <rect x="4" y="2" width="6" height="3" />
                      <rect x="2" y="5" width="4" height="3" />
                      <rect x="6" y="7" width="4" height="2" />
                      <rect x="10" y="8" width="4" height="3" />
                      <rect x="6" y="11" width="6" height="3" />
                      <rect x="5" y="3" width="1" height="1" fill="#090914" />
                      <rect x="10" y="12" width="1" height="1" fill="#090914" />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-mono text-pixel-green">02 — QUEST</span>
                    <h3 className="font-title text-title-sm text-soft-white">PYTHON PROGRAMMING</h3>
                  </div>
                </div>
              </header>
              <p className="font-body text-body-md text-text-muted text-pretty">
                Writing code and developing practical solutions using Python.
              </p>
            </article>

            <article className="h-full bg-surface-panel border-2 border-electric-purple hover:border-neon-pink rounded-sm p-gutter-lg quest-card-glow flex flex-col gap-gutter-md">
              <header className="flex items-start justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <div className="w-11 h-11 shrink-0 bg-surface-elevated border-2 border-electric-purple flex items-center justify-center" aria-hidden="true">
                    <svg className="w-6 h-6 text-electric-purple" viewBox="0 0 16 16" fill="currentColor">
                      <rect x="4" y="4" width="8" height="8" />
                      <rect x="6" y="6" width="4" height="4" fill="#090914" />
                      <rect x="5" y="1" width="2" height="2" />
                      <rect x="9" y="1" width="2" height="2" />
                      <rect x="5" y="13" width="2" height="2" />
                      <rect x="9" y="13" width="2" height="2" />
                      <rect x="1" y="5" width="2" height="2" />
                      <rect x="1" y="9" width="2" height="2" />
                      <rect x="13" y="5" width="2" height="2" />
                      <rect x="13" y="9" width="2" height="2" />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-mono text-purple-muted">03 — QUEST</span>
                    <h3 className="font-title text-title-sm text-soft-white">ARTIFICIAL INTELLIGENCE</h3>
                  </div>
                </div>
              </header>
              <p className="font-body text-body-md text-text-muted text-pretty">
                Exploring machine learning and intelligent applications.
              </p>
            </article>

            <article className="h-full bg-surface-panel border-2 border-electric-purple hover:border-pixel-green rounded-sm p-gutter-lg quest-card-glow flex flex-col gap-gutter-md">
              <header className="flex items-start justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <div className="w-11 h-11 shrink-0 bg-surface-elevated border-2 border-neon-pink flex items-center justify-center" aria-hidden="true">
                    <svg className="w-6 h-6 text-neon-pink" viewBox="0 0 16 16" fill="currentColor">
                      <rect x="5" y="2" width="6" height="2" />
                      <rect x="3" y="4" width="10" height="2" />
                      <rect x="2" y="6" width="12" height="2" />
                      <rect x="4" y="8" width="8" height="2" />
                      <rect x="6" y="10" width="4" height="2" />
                      <rect x="7" y="12" width="2" height="2" />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-mono text-neon-pink">04 — QUEST</span>
                    <h3 className="font-title text-title-sm text-soft-white">PROBLEM SOLVING</h3>
                  </div>
                </div>
              </header>
              <p className="font-body text-body-md text-text-muted text-pretty">
                Developing logical thinking and improving algorithmic skills.
              </p>
            </article>
          </div>
        </section>

        {/* Current Mission Panel */}
        <section aria-labelledby="current-mission-heading" className="animate-panel-enter delay-300">
          <div className="bg-surface-panel border-2 border-neon-pink rounded-sm retro-window-pink overflow-hidden">
            <div className="bg-surface-elevated border-b-2 border-neon-pink px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span role="status" aria-label="Mission active" className="inline-block w-2.5 h-2.5 bg-pixel-green animate-blink-led" />
                <h2 id="current-mission-heading" className="font-title text-title-sm text-soft-white">
                  CURRENT MISSION
                </h2>
              </div>
              <span className="font-label text-label-mono text-pixel-green neon-green-glow">
                STATUS: MISSION IN PROGRESS
              </span>
            </div>

            <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-mono text-neon-pink uppercase">MISSION</span>
                <p className="font-headline text-headline-md text-soft-white">BECOME A BETTER ENGINEER</p>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-mono text-purple-muted uppercase">OBJECTIVES</span>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  {[
                    'Build practical projects.',
                    'Improve programming and problem-solving skills.',
                    'Explore AI/ML technologies.',
                    'Learn and experiment with new tools.',
                  ].map((objective) => (
                    <li
                      key={objective}
                      className="flex items-start gap-gutter-sm bg-surface-inset border border-border-subtle p-gutter-md rounded-sm"
                    >
                      <span className="font-label text-label-mono text-pixel-green shrink-0" aria-hidden="true">
                        [▶]
                      </span>
                      <span className="font-body text-body-md text-soft-white">{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Level Navigation */}
        <nav aria-label="Level navigation" className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md pb-gutter-lg">
          <button
            type="button"
            onClick={() => startLevelTransition('WELCOME', 'ENGINEERING MODE', '/')}
            className="rg-btn-shine inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-surface-panel text-soft-white border-2 border-electric-purple rounded-sm font-label text-label-mono pixel-shadow-purple cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pixel-green"
          >
            <span>[ BACK TO HOME ]</span>
          </button>

          <button
            type="button"
            onClick={() => startLevelTransition('LEVEL 02', 'TECHNICAL SKILLS', '/level-02')}
            className="rg-btn-shine inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-neon-pink text-on-neon-pink border-2 border-soft-white rounded-sm font-label text-label-mono pixel-shadow-pink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pixel-green"
          >
            <span>[ NEXT LEVEL → ]</span>
          </button>
        </nav>
      </main>
    </div>
  );
}
