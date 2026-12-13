import { useState } from 'react';
import HudHeader from '../components/HudHeader';
import RetroBackdrop from '../components/RetroBackdrop';
import { usePortfolio } from '../context/PortfolioContext';
import { PROJECT_DATA } from '../data/portfolioData';

export default function Level03MissionSelect() {
  const { startLevelTransition, showNavToast } = usePortfolio();
  const [activeProject, setActiveProject] = useState(null);

  const handleRepoClick = (projectId) => {
    const project = PROJECT_DATA[projectId];
    if (project?.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
    } else {
      showNavToast('GitHub Repository URL placeholder — add your link in portfolioData.js.');
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-void-bg rg-page-canvas flex flex-col">
      <RetroBackdrop showPlanets />

      <HudHeader
        levelLabel="LEVEL 03"
        sectionLabel="MISSION SELECT"
        statusText="MISSION DATABASE: LOADED"
      />

      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-gutter-md md:px-gutter-lg pt-section pb-24 flex flex-col gap-section">
        {/* Heading + Spaceship */}
        <section className="text-center flex flex-col items-center gap-gutter-md animate-panel-enter">
          <p className="rg-eyebrow font-title text-title-sm text-pixel-green neon-green-glow tracking-widest uppercase">
            LEVEL 03: MISSION SELECT
          </p>

          <div className="flex items-center justify-center gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-soft-white pixel-extrude-hero text-balance">
              MY{' '}
              <span className="whitespace-nowrap">
                PROJECTS
                <span className="rg-cursor" aria-hidden="true" />
              </span>
            </h1>
            <svg className="w-11 h-11 md:w-14 md:h-14 animate-float-ship shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="7" y="1" width="2" height="2" fill="#EDE5F3" />
              <rect x="6" y="3" width="4" height="3" fill="#EDE5F3" />
              <rect x="5" y="6" width="6" height="4" fill="#8B70FF" />
              <rect x="7" y="5" width="2" height="3" fill="#43F5A0" />
              <rect x="3" y="8" width="2" height="3" fill="#F05ACB" />
              <rect x="11" y="8" width="2" height="3" fill="#F05ACB" />
              <rect x="5" y="10" width="2" height="2" fill="#EDE5F3" />
              <rect x="9" y="10" width="2" height="2" fill="#EDE5F3" />
              <rect x="6" y="12" width="1" height="2" fill="#F05ACB" />
              <rect x="9" y="12" width="1" height="2" fill="#F05ACB" />
              <rect x="7" y="13" width="2" height="2" fill="#43F5A0" />
            </svg>
          </div>

          <p className="font-body text-body-lg text-soft-white/90 max-w-prose text-pretty">
            Turning ideas into code, one mission at a time.
          </p>
        </section>

        {/* Featured Project Missions */}
        <section aria-labelledby="featured-missions-heading" className="flex flex-col gap-gutter-lg animate-panel-enter delay-100">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-3 h-3 bg-neon-pink inline-block animate-blink-led" aria-hidden="true" />
              <h2 id="featured-missions-heading" className="font-headline text-headline-lg text-soft-white pixel-extrude-white">
                FEATURED MISSIONS
              </h2>
            </div>
            <span className="font-label text-label-mono text-pixel-green">SELECT A MISSION BRIEF</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
            {/* MISSION 01 */}
            <article className="h-full bg-surface-panel border-2 border-neon-pink rounded-sm mission-card-glow flex flex-col justify-between overflow-hidden">
              <div>
                <div className="bg-surface-elevated border-b-2 border-neon-pink px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-mono text-neon-pink">MISSION 01</span>
                  <span className="font-label text-label-mono text-pixel-green">CV // AI</span>
                </div>

                <div className="p-gutter-lg pb-0">
                  <div className="w-full h-44 bg-surface-inset border-2 border-electric-purple/70 rounded-sm p-gutter-md flex flex-col justify-between relative overflow-hidden">
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-pixel-green/15 to-transparent animate-radar-sweep"
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between relative z-10">
                      <span className="font-label text-label-mono text-pixel-green">CAM-01 // ANALYTICS PREVIEW</span>
                      <span className="px-gutter-xs py-0.5 bg-neon-pink text-on-neon-pink font-label text-label-mono">
                        LIVE
                      </span>
                    </div>
                    <div className="flex items-center justify-center gap-gutter-lg my-auto relative z-10">
                      <svg className="w-28 h-20" viewBox="0 0 64 44" fill="none" aria-hidden="true">
                        <rect x="2" y="2" width="60" height="40" stroke="#8B70FF" strokeWidth="2" fill="#090914" />
                        <line x1="2" y1="15" x2="62" y2="15" stroke="#302F3C" strokeWidth="1" />
                        <line x1="2" y1="29" x2="62" y2="29" stroke="#302F3C" strokeWidth="1" />
                        <line x1="22" y1="2" x2="22" y2="42" stroke="#302F3C" strokeWidth="1" />
                        <line x1="42" y1="2" x2="42" y2="42" stroke="#302F3C" strokeWidth="1" />
                        <rect
                          className="animate-target-lock"
                          x="20"
                          y="10"
                          width="22"
                          height="24"
                          stroke="#43F5A0"
                          strokeWidth="2"
                          strokeDasharray="3 2"
                        />
                        <rect x="28" y="15" width="6" height="6" fill="#F05ACB" />
                        <rect x="26" y="22" width="10" height="10" fill="#8B70FF" />
                      </svg>
                      <div className="hidden sm:flex flex-col gap-1">
                        <span className="font-label text-label-mono text-purple-muted">[FRAME_SCAN]</span>
                        <span className="font-label text-label-mono text-pixel-green">[ROI_TRACKING]</span>
                        <span className="font-label text-label-mono text-neon-pink">[ALERT_READY]</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-mono text-purple-muted">
                      Artificial Intelligence / Computer Vision
                    </span>
                    <h3 className="font-headline text-headline-md text-soft-white">
                      CCTV CRIME PREDICTION SYSTEM
                    </h3>
                  </div>
                  <p className="font-body text-body-md text-soft-white/90 text-pretty">
                    An AI-powered project focused on analysing CCTV footage to identify potentially suspicious activities and support intelligent surveillance.
                  </p>
                  <div className="flex flex-wrap gap-gutter-xs">
                    <span className="px-gutter-sm py-gutter-xs bg-surface-inset border border-electric-purple font-label text-label-mono text-pixel-green">
                      Python
                    </span>
                    <span className="px-gutter-sm py-gutter-xs bg-surface-inset border border-electric-purple font-label text-label-mono text-neon-pink">
                      AI/ML
                    </span>
                    <span className="px-gutter-sm py-gutter-xs bg-surface-inset border border-electric-purple font-label text-label-mono text-purple-muted">
                      Computer Vision
                    </span>
                  </div>
                </div>
              </div>

              <footer className="px-gutter-lg pb-gutter-lg pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={() => setActiveProject(PROJECT_DATA['mission-1'])}
                  className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm bg-neon-pink text-on-neon-pink border-2 border-soft-white rounded-sm font-label text-label-mono pixel-shadow-pink cursor-pointer"
                >
                  <span>VIEW DETAILS</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRepoClick('mission-1')}
                  className="flex-1 min-w-[170px] inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm bg-surface-panel text-soft-white border-2 border-electric-purple rounded-sm font-label text-label-mono pixel-shadow-purple cursor-pointer"
                >
                  <span>GITHUB REPOSITORY</span>
                </button>
              </footer>
            </article>

            {/* MISSION 02 */}
            <article className="h-full bg-surface-panel border-2 border-electric-purple rounded-sm mission-card-glow flex flex-col justify-between overflow-hidden">
              <div>
                <div className="bg-surface-elevated border-b-2 border-electric-purple px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
                  <span className="font-label text-label-mono text-pixel-green">MISSION 02</span>
                  <span className="font-label text-label-mono text-purple-muted">DEV TOOLS</span>
                </div>

                <div className="p-gutter-lg pb-0">
                  <div className="w-full h-44 bg-surface-inset border-2 border-electric-purple/70 rounded-sm p-gutter-md flex flex-col justify-between relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-mono text-neon-pink">EXT // COMPLEXITY_GRAPH</span>
                      <span className="px-gutter-xs py-0.5 bg-pixel-green text-on-pixel-green font-label text-label-mono">
                        O(N)
                      </span>
                    </div>
                    <div className="flex items-center justify-center gap-gutter-lg my-auto">
                      <svg className="w-28 h-20" viewBox="0 0 64 44" fill="none" aria-hidden="true">
                        <rect x="2" y="2" width="60" height="40" stroke="#8B70FF" strokeWidth="2" fill="#090914" />
                        <line x1="10" y1="36" x2="56" y2="36" stroke="#EDE5F3" strokeWidth="1.5" />
                        <line x1="10" y1="8" x2="10" y2="36" stroke="#EDE5F3" strokeWidth="1.5" />
                        <line
                          className="animate-scan-x"
                          x1="12"
                          y1="8"
                          x2="12"
                          y2="35"
                          stroke="#43F5A0"
                          strokeWidth="1"
                          strokeOpacity="0.6"
                        />
                        <path className="animate-draw-curve" d="M10 35 Q28 32 42 10" stroke="#F05ACB" strokeWidth="2" fill="none" />
                        <path className="animate-draw-curve" d="M10 35 L54 18" stroke="#43F5A0" strokeWidth="2" fill="none" />
                        <line x1="10" y1="30" x2="54" y2="30" stroke="#8B70FF" strokeWidth="2" />
                      </svg>
                      <div className="hidden sm:flex flex-col gap-1">
                        <span className="font-label text-label-mono text-neon-pink">O(n²) // HIGH</span>
                        <span className="font-label text-label-mono text-pixel-green">O(n)  // LINEAR</span>
                        <span className="font-label text-label-mono text-purple-muted">O(1)  // CONST</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-mono text-purple-muted">
                      Developer Tools / Software Development
                    </span>
                    <h3 className="font-headline text-headline-md text-soft-white">TIME COMPLEXITY ANALYZER</h3>
                  </div>
                  <p className="font-body text-body-md text-soft-white/90 text-pretty">
                    A VS Code extension project focused on analysing code time complexity and helping developers understand algorithmic efficiency.
                  </p>
                  <div className="flex flex-wrap gap-gutter-xs">
                    <span className="px-gutter-sm py-gutter-xs bg-surface-inset border border-electric-purple font-label text-label-mono text-pixel-green">
                      VS Code Extension
                    </span>
                    <span className="px-gutter-sm py-gutter-xs bg-surface-inset border border-electric-purple font-label text-label-mono text-neon-pink">
                      Programming
                    </span>
                    <span className="px-gutter-sm py-gutter-xs bg-surface-inset border border-electric-purple font-label text-label-mono text-purple-muted">
                      Algorithm Analysis
                    </span>
                  </div>
                </div>
              </div>

              <footer className="px-gutter-lg pb-gutter-lg pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
                <button
                  type="button"
                  onClick={() => setActiveProject(PROJECT_DATA['mission-2'])}
                  className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm bg-neon-pink text-on-neon-pink border-2 border-soft-white rounded-sm font-label text-label-mono pixel-shadow-pink cursor-pointer"
                >
                  <span>VIEW DETAILS</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRepoClick('mission-2')}
                  className="flex-1 min-w-[170px] inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm bg-surface-panel text-soft-white border-2 border-electric-purple rounded-sm font-label text-label-mono pixel-shadow-purple cursor-pointer"
                >
                  <span>GITHUB REPOSITORY</span>
                </button>
              </footer>
            </article>
          </div>
        </section>

        {/* Mission Log */}
        <section aria-labelledby="mission-log-heading" className="flex flex-col gap-gutter-lg animate-panel-enter delay-200">
          <div className="bg-surface-panel border-2 border-electric-purple rounded-sm retro-window-glow overflow-hidden">
            <div className="bg-surface-elevated border-b-2 border-electric-purple px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-2.5 h-2.5 bg-pixel-green inline-block animate-blink-led" aria-hidden="true" />
                <h2 id="mission-log-heading" className="font-title text-title-sm text-soft-white">
                  MISSION LOG
                </h2>
              </div>
              <span className="font-label text-label-mono text-purple-muted">2 LOGGED ENTRIES</span>
            </div>

            <div className="p-gutter-lg flex flex-col gap-gutter-md">
              <div className="bg-surface-inset border border-border-subtle p-gutter-md rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-center">
                <div className="lg:col-span-4 flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-mono text-neon-pink">ENTRY 01</span>
                  <p className="font-title text-title-sm text-soft-white">CCTV CRIME PREDICTION SYSTEM</p>
                </div>
                <div className="lg:col-span-4">
                  <p className="font-body text-body-md text-text-muted">
                    AI-powered CCTV footage analysis for suspicious activity detection.
                  </p>
                </div>
                <div className="lg:col-span-2">
                  <span className="font-label text-label-mono text-purple-muted">Python · AI/ML · CV</span>
                </div>
                <div className="lg:col-span-2 lg:text-right">
                  <span className="inline-flex items-center px-gutter-sm py-gutter-xs bg-surface-panel border border-pixel-green font-label text-label-mono text-pixel-green">
                    [ ONGOING ]
                  </span>
                </div>
              </div>

              <div className="bg-surface-inset border border-border-subtle p-gutter-md rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-center">
                <div className="lg:col-span-4 flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-mono text-pixel-green">ENTRY 02</span>
                  <p className="font-title text-title-sm text-soft-white">TIME COMPLEXITY ANALYZER</p>
                </div>
                <div className="lg:col-span-4">
                  <p className="font-body text-body-md text-text-muted">
                    VS Code extension for analysing code time complexity and efficiency.
                  </p>
                </div>
                <div className="lg:col-span-2">
                  <span className="font-label text-label-mono text-purple-muted">VS Code · Algorithms</span>
                </div>
                <div className="lg:col-span-2 lg:text-right">
                  <span className="inline-flex items-center px-gutter-sm py-gutter-xs bg-surface-panel border border-pixel-green font-label text-label-mono text-pixel-green">
                    [ ONGOING ]
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Missions */}
        <section aria-labelledby="upcoming-missions-heading" className="animate-panel-enter delay-300">
          <div className="bg-surface-panel border-2 border-neon-pink rounded-sm retro-window-pink overflow-hidden">
            <div className="bg-surface-elevated border-b-2 border-neon-pink px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-2.5 h-2.5 bg-neon-pink inline-block animate-blink-led" aria-hidden="true" />
                <h2 id="upcoming-missions-heading" className="font-title text-title-sm text-soft-white">
                  UPCOMING MISSIONS
                </h2>
              </div>
              <span className="font-label text-label-mono text-neon-pink">STATUS: UPCOMING</span>
            </div>

            <div className="p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <span className="font-label text-label-mono text-purple-muted">NEXT QUEST // PLANNED ML PROJECT</span>
                <h3 className="font-headline text-headline-md text-soft-white">CUSTOMER CHURN PREDICTION SYSTEM</h3>
                <p className="font-body text-body-md text-text-muted text-pretty">
                  A planned machine learning project exploring customer behaviour and churn prediction.
                </p>
              </div>
              <div className="shrink-0">
                <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-surface-inset border-2 border-neon-pink font-label text-label-mono text-neon-pink">
                  STATUS: UPCOMING
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Level Navigation */}
        <nav aria-label="Level navigation" className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md pb-gutter-lg">
          <button
            type="button"
            onClick={() => startLevelTransition('LEVEL 02', 'TECHNICAL SKILLS', '/level-02')}
            className="rg-btn-shine inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-surface-panel text-soft-white border-2 border-electric-purple rounded-sm font-label text-label-mono pixel-shadow-purple cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pixel-green"
          >
            <span>[ ← BACK TO SKILLS ]</span>
          </button>

          <button
            type="button"
            onClick={() => startLevelTransition('LEVEL 04', 'ACHIEVEMENTS UNLOCKED', '/level-04')}
            className="rg-btn-shine inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-neon-pink text-on-neon-pink border-2 border-soft-white rounded-sm font-label text-label-mono pixel-shadow-pink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pixel-green"
          >
            <span>[ NEXT LEVEL → ]</span>
          </button>
        </nav>
      </main>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-50 bg-void-bg/85 p-gutter-md md:p-gutter-xl flex items-center justify-center overflow-y-auto"
        >
          <div className="w-full max-w-3xl bg-surface-panel border-2 border-neon-pink rounded-sm retro-window-pink overflow-hidden my-auto animate-modal-pop">
            <div className="bg-surface-elevated border-b-2 border-neon-pink px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-3 h-3 bg-pixel-green inline-block" aria-hidden="true" />
                <h2 id="modal-title" className="font-title text-title-sm text-soft-white">
                  MISSION_BRIEF.EXE
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="w-7 h-7 flex items-center justify-center bg-neon-pink border border-soft-white text-on-neon-pink font-label text-label-mono cursor-pointer"
              >
                ×
              </button>
            </div>

            <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg max-h-[75vh] overflow-y-auto">
              <div className="flex flex-col gap-gutter-xs border-b border-border-subtle pb-gutter-md">
                <span className="font-label text-label-mono text-pixel-green">{activeProject.category}</span>
                <h3 className="font-headline text-headline-md text-neon-pink">{activeProject.name}</h3>
              </div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
  <div className="bg-surface-inset border border-border-subtle p-gutter-md rounded-sm flex flex-col gap-gutter-xs">
    <span className="font-label text-label-mono text-purple-muted">PROJECT OVERVIEW</span>
    <p className="font-body text-body-md text-soft-white">{activeProject.overview}</p>
  </div>

  <div className="bg-surface-inset border border-border-subtle p-gutter-md rounded-sm flex flex-col gap-gutter-xs">
    <span className="font-label text-label-mono text-purple-muted">PROBLEM STATEMENT</span>
    <p className="font-body text-body-md text-soft-white">{activeProject.problem}</p>
  </div>

  <div className="bg-surface-inset border border-border-subtle p-gutter-md rounded-sm flex flex-col gap-gutter-xs">
    <span className="font-label text-label-mono text-purple-muted">PROJECT OBJECTIVE</span>
    <p className="font-body text-body-md text-soft-white">{activeProject.objective}</p>
  </div>

  <div className="bg-surface-inset border border-border-subtle p-gutter-md rounded-sm flex flex-col gap-gutter-xs">
    <span className="font-label text-label-mono text-purple-muted">TECHNOLOGIES USED</span>
    <p className="font-label text-label-mono text-pixel-green">{activeProject.tech}</p>
  </div>

  <div className="bg-surface-inset border border-border-subtle p-gutter-md rounded-sm flex flex-col gap-gutter-xs">
    <span className="font-label text-label-mono text-purple-muted">IMPLEMENTATION / METHODOLOGY</span>
    <p className="font-body text-body-md text-soft-white">{activeProject.implementation}</p>
  </div>

  <div className="bg-surface-inset border border-border-subtle p-gutter-md rounded-sm flex flex-col gap-gutter-xs">
    <span className="font-label text-label-mono text-purple-muted">SCREENSHOTS OR DEMO</span>
    <p className="font-body text-body-md text-soft-white">{activeProject.demo}</p>
  </div>

  <div className="bg-surface-inset border border-border-subtle p-gutter-md rounded-sm flex flex-col gap-gutter-xs">
    <span className="font-label text-label-mono text-purple-muted">RESULTS AND LEARNINGS</span>
    <p className="font-body text-body-md text-soft-white">{activeProject.results}</p>
  </div>

  <div className="bg-surface-inset border border-border-subtle p-gutter-md rounded-sm flex flex-col gap-gutter-xs">
    <span className="font-label text-label-mono text-purple-muted">GITHUB REPOSITORY</span>
    {activeProject.githubUrl ? (
      <a
        href={activeProject.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="font-label text-label-mono text-neon-pink hover:underline break-all"
      >
        {activeProject.githubUrl}
      </a>
    ) : (
      <p className="font-label text-label-mono text-text-muted">Repository link coming soon.</p>
    )}
  </div>
</div>

              <div className="flex justify-end pt-gutter-sm border-t border-border-subtle">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="px-gutter-lg py-gutter-sm bg-neon-pink text-on-neon-pink border-2 border-soft-white rounded-sm font-label text-label-mono cursor-pointer"
                >
                  CLOSE WINDOW
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
