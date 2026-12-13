import { useState } from 'react';
import HudHeader from '../components/HudHeader';
import RetroBackdrop from '../components/RetroBackdrop';
import { usePortfolio } from '../context/PortfolioContext';
import { SKILLS_DATA } from '../data/portfolioData';

const FILTERS = [
  { id: 'all', label: 'ALL (8)' },
  { id: 'languages', label: 'LANGUAGES' },
  { id: 'ai', label: 'AI / ML' },
  { id: 'web', label: 'WEB & TOOLS' },
];

export default function Level02TechnicalSkills() {
  const { startLevelTransition } = usePortfolio();
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleSkills =
    activeFilter === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === activeFilter);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-void-bg rg-page-canvas flex flex-col">
      <RetroBackdrop />

      <HudHeader
        levelLabel="LEVEL 02"
        sectionLabel="TECHNICAL SKILLS"
        xp={{ filled: 7, value: '880/1000', ariaLabel: 'XP Progress 88 percent' }}
      />

      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-gutter-md md:px-gutter-lg pt-section pb-24 flex flex-col gap-section">
        {/* Introduction */}
        <section className="text-center flex flex-col items-center gap-gutter-md animate-panel-enter">
          <p className="rg-eyebrow font-title text-title-sm text-pixel-green neon-green-glow tracking-widest uppercase">
            LEVEL 02: TECHNICAL SKILLS
          </p>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-soft-white pixel-extrude-hero text-balance">
            TECH{' '}
            <span className="whitespace-nowrap">
              ARSENAL
              <span className="rg-cursor" aria-hidden="true" />
            </span>
          </h1>

          <p className="font-body text-body-lg text-soft-white/90 max-w-prose text-pretty">
            Equipped languages, frameworks, and tools for building practical software.
          </p>
        </section>

        {/* Skill Tree Window */}
        <section aria-labelledby="skill-tree-heading" className="animate-panel-enter delay-100">
          <div className="bg-surface-panel border-2 border-electric-purple rounded-sm retro-window-glow overflow-hidden">
            <div className="bg-surface-elevated border-b-2 border-electric-purple px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-3 h-3 bg-pixel-green inline-block animate-blink-led" aria-hidden="true" />
                <span id="skill-tree-heading" className="font-label text-label-mono text-soft-white">
                  C:\PORTFOLIO\SKILL_TREE.EXE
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

            <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-xl">
              {/* Category Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-border-subtle pb-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-sm" role="tablist" aria-label="Skill categories">
                  {FILTERS.map((f) => {
                    const active = activeFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setActiveFilter(f.id)}
                        className={
                          active
                            ? 'px-gutter-md py-gutter-sm bg-neon-pink text-on-neon-pink border-2 border-soft-white rounded-sm font-label text-label-mono cursor-pointer'
                            : 'px-gutter-md py-gutter-sm bg-surface-inset text-soft-white border-2 border-electric-purple rounded-sm font-label text-label-mono hover:border-neon-pink cursor-pointer'
                        }
                      >
                        <span>{f.label}</span>
                      </button>
                    );
                  })}
                </div>
                <span className="font-label text-label-mono text-pixel-green">
                  SHOWING {visibleSkills.length} EQUIPPED SKILLS
                </span>
              </div>

              {/* Skill Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
                {visibleSkills.map((skill) => (
                  <article
                    key={skill.id}
                    className={`h-full bg-surface-inset border-2 ${skill.borderColor} rounded-sm p-gutter-lg skill-card-glow flex flex-col justify-between gap-gutter-md`}
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <header className="flex items-center justify-between gap-gutter-sm">
                        <div className="flex items-center gap-gutter-sm">
                          <span
                            className={`material-symbols-outlined ${skill.accentText} text-[22px]`}
                            aria-hidden="true"
                          >
                            {skill.icon}
                          </span>
                          <h2 className="font-title text-title-sm text-soft-white">{skill.name}</h2>
                        </div>
                        <span
                          className={`px-gutter-sm py-gutter-xs bg-surface-panel border ${skill.badgeBorder} font-label text-label-mono ${
                            skill.badgeText || skill.accentText
                          } tabular-nums`}
                        >
                          {skill.percent}
                        </span>
                      </header>
                      <p className="font-body text-body-md text-text-muted text-pretty">{skill.description}</p>
                    </div>

                    <div className="flex items-center gap-1 pt-gutter-xs" aria-label={`Mastery ${skill.level} of 10`}>
                      {Array.from({ length: 10 }).map((_, idx) => (
                        <span
                          key={idx}
                          className={
                            idx < skill.level
                              ? `h-2.5 flex-1 ${skill.accentBg}`
                              : 'h-2.5 flex-1 bg-surface-elevated border border-border-subtle'
                          }
                        />
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Currently Training */}
        <section aria-labelledby="training-heading" className="animate-panel-enter delay-200">
          <div className="bg-surface-panel border-2 border-neon-pink rounded-sm retro-window-pink overflow-hidden">
            <div className="bg-surface-elevated border-b-2 border-neon-pink px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span role="status" aria-label="Training active" className="inline-block w-2.5 h-2.5 bg-pixel-green animate-blink-led" />
                <h2 id="training-heading" className="font-title text-title-sm text-soft-white">
                  CURRENTLY TRAINING
                </h2>
              </div>
              <span className="font-label text-label-mono text-pixel-green neon-green-glow">
                STATUS: SKILL TREE EXPANDING
              </span>
            </div>

            <div className="p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              <div className="bg-surface-inset border border-border-subtle p-gutter-md rounded-sm flex flex-col gap-gutter-xs">
                <span className="font-label text-label-mono text-neon-pink">01 // DSA</span>
                <p className="font-body text-body-md text-soft-white">
                  Trees, graphs, and dynamic programming challenges.
                </p>
              </div>
              <div className="bg-surface-inset border border-border-subtle p-gutter-md rounded-sm flex flex-col gap-gutter-xs">
                <span className="font-label text-label-mono text-pixel-green">02 // DEEP LEARNING</span>
                <p className="font-body text-body-md text-soft-white">
                  Neural network foundations and model evaluation.
                </p>
              </div>
              <div className="bg-surface-inset border border-border-subtle p-gutter-md rounded-sm flex flex-col gap-gutter-xs">
                <span className="font-label text-label-mono text-purple-muted">03 // FULL-STACK</span>
                <p className="font-body text-body-md text-soft-white">
                  REST APIs with Python FastAPI and modern React.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Level Navigation */}
        <nav aria-label="Level navigation" className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md pb-gutter-lg">
          <button
            type="button"
            onClick={() => startLevelTransition('LEVEL 01', 'PLAYER PROFILE', '/level-01')}
            className="rg-btn-shine inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-surface-panel text-soft-white border-2 border-electric-purple rounded-sm font-label text-label-mono pixel-shadow-purple cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pixel-green"
          >
            <span>[ ← BACK TO PROFILE ]</span>
          </button>

          <button
            type="button"
            onClick={() => startLevelTransition('LEVEL 03', 'MISSION SELECT', '/level-03')}
            className="rg-btn-shine inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-neon-pink text-on-neon-pink border-2 border-soft-white rounded-sm font-label text-label-mono pixel-shadow-pink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pixel-green"
          >
            <span>[ NEXT LEVEL → ]</span>
          </button>
        </nav>
      </main>
    </div>
  );
}
