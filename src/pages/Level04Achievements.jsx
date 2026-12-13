import { useState } from 'react';
import HudHeader from '../components/HudHeader';
import RetroBackdrop from '../components/RetroBackdrop';
import { usePortfolio } from '../context/PortfolioContext';
import {
  AWS_BADGE_IMAGE,
  BADGE_INFO,
  CERTIFICATIONS_DATA,
  HACKATHONS_DATA,
} from '../data/portfolioData';

export default function Level04Achievements() {
  const { startLevelTransition } = usePortfolio();
  const [activeBadge, setActiveBadge] = useState(null);
  const [certPreview, setCertPreview] = useState(null);

  const publishedCerts = CERTIFICATIONS_DATA.filter((c) => c.isPublished);
  const publishedHackathons = HACKATHONS_DATA.filter((h) => h.isPublished);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-void-bg rg-page-canvas flex flex-col">
      <RetroBackdrop />

      <HudHeader
        levelLabel="LEVEL 04"
        sectionLabel="ACHIEVEMENT ARCHIVE"
        statusText="ACHIEVEMENT DATABASE: ONLINE"
      />

      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-gutter-md md:px-gutter-lg pt-section pb-24 flex flex-col gap-section">
        {/* Heading + Trophy */}
        <section className="text-center flex flex-col items-center gap-gutter-md animate-panel-enter">
          <p className="rg-eyebrow font-title text-title-sm text-pixel-green neon-green-glow tracking-widest uppercase">
            LEVEL 04: ACHIEVEMENT UNLOCKED
          </p>

          <div className="flex items-center justify-center gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-soft-white pixel-extrude-hero text-balance">
              MY{' '}
              <span className="whitespace-nowrap">
                ACHIEVEMENTS
                <span className="rg-cursor" aria-hidden="true" />
              </span>
            </h1>
            <svg className="w-12 h-12 md:w-14 md:h-14 animate-float-trophy shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="4" y="2" width="8" height="2" fill="#F05ACB" />
              <rect x="2" y="3" width="2" height="3" fill="#8B70FF" />
              <rect x="12" y="3" width="2" height="3" fill="#8B70FF" />
              <rect x="4" y="4" width="8" height="4" fill="#F05ACB" />
              <rect x="5" y="5" width="2" height="2" fill="#EDE5F3" />
              <rect x="5" y="8" width="6" height="2" fill="#43F5A0" />
              <rect x="7" y="10" width="2" height="2" fill="#8B70FF" />
              <rect x="5" y="12" width="6" height="2" fill="#8B70FF" />
              <rect x="4" y="14" width="8" height="1" fill="#43F5A0" />
            </svg>
          </div>

          <p className="font-body text-body-lg text-soft-white/90 max-w-prose text-pretty">
            Every milestone tells a story. Every achievement unlocks a new possibility.
          </p>

          <nav aria-label="Achievement categories" className="flex flex-wrap items-center justify-center gap-gutter-sm pt-gutter-xs">
            <a href="#cat-certifications" className="px-gutter-sm py-gutter-xs bg-surface-panel border border-electric-purple hover:border-neon-pink rounded-sm font-label text-label-mono text-soft-white">
              [ CERTIFICATIONS ]
            </a>
            <a href="#cat-hackathons" className="px-gutter-sm py-gutter-xs bg-surface-panel border border-electric-purple hover:border-neon-pink rounded-sm font-label text-label-mono text-soft-white">
              [ HACKATHONS ]
            </a>
            <a href="#cat-academic" className="px-gutter-sm py-gutter-xs bg-surface-panel border border-electric-purple hover:border-pixel-green rounded-sm font-label text-label-mono text-pixel-green">
              [ ACADEMIC ]
            </a>
            <a href="#badges-unlocked" className="px-gutter-sm py-gutter-xs bg-surface-panel border border-neon-pink rounded-sm font-label text-label-mono text-neon-pink">
              [ BADGES ]
            </a>
            <a href="#journey-timeline" className="px-gutter-sm py-gutter-xs bg-surface-panel border border-electric-purple hover:border-pixel-green rounded-sm font-label text-label-mono text-purple-muted">
              [ TIMELINE ]
            </a>
          </nav>
        </section>

        {/* Badges Unlocked */}
        <section id="badges-unlocked" aria-labelledby="badges-heading" className="flex flex-col gap-gutter-lg animate-panel-enter delay-100">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-3 h-3 bg-neon-pink inline-block animate-blink-led" aria-hidden="true" />
              <h2 id="badges-heading" className="font-headline text-headline-lg text-soft-white pixel-extrude-white">
                BADGES UNLOCKED
              </h2>
            </div>
            <span className="font-label text-label-mono text-pixel-green">EARNED &amp; PORTFOLIO MEDALS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            <button
              type="button"
              onClick={() => setActiveBadge(BADGE_INFO['leetcode-50'])}
              className="h-full bg-surface-panel border-2 border-pixel-green hover:border-neon-pink rounded-sm p-gutter-lg achievement-card-glow flex items-center gap-gutter-md text-left cursor-pointer"
            >
              <div className="w-14 h-14 shrink-0 bg-surface-inset border-2 border-pixel-green rounded-sm flex items-center justify-center">
                <svg className="w-10 h-10" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="3" y="2" width="10" height="12" fill="#181832" />
                  <rect x="4" y="1" width="8" height="2" fill="#43F5A0" />
                  <rect x="2" y="3" width="2" height="8" fill="#43F5A0" />
                  <rect x="12" y="3" width="2" height="8" fill="#43F5A0" />
                  <rect x="4" y="11" width="8" height="2" fill="#43F5A0" />
                  <rect x="6" y="13" width="4" height="2" fill="#F05ACB" />
                  <rect x="5" y="5" width="2" height="4" fill="#EDE5F3" />
                  <rect x="9" y="5" width="2" height="4" fill="#F05ACB" />
                </svg>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-mono text-pixel-green">EARNED BADGE · LEETCODE</span>
                <span className="font-title text-title-sm text-soft-white">50 DAYS LEETCODE BADGE</span>
                <span className="font-body text-body-md text-text-muted">
                  50+ days of consistent algorithmic problem solving.
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveBadge(BADGE_INFO['aws-ml-graduate'])}
              className="h-full bg-surface-panel border-2 border-neon-pink hover:border-pixel-green rounded-sm p-gutter-lg achievement-card-glow flex items-center gap-gutter-md text-left cursor-pointer"
            >
              <img
                src={AWS_BADGE_IMAGE}
                alt="AWS Academy Graduate Machine Learning Foundations Badge"
                className="w-14 h-14 shrink-0 object-contain bg-soft-white p-1 border-2 border-neon-pink rounded-sm"
              />
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-mono text-neon-pink">EARNED BADGE · AWS ACADEMY</span>
                <span className="font-title text-title-sm text-soft-white">AWS MACHINE LEARNING GRADUATE</span>
                <span className="font-body text-body-md text-text-muted">
                  Machine Learning Foundations · 20 Hours (Credly Verified).
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveBadge(BADGE_INFO['hackerrank-ps-5star'])}
              className="h-full bg-surface-panel border-2 border-electric-purple hover:border-pixel-green rounded-sm p-gutter-lg achievement-card-glow flex items-center gap-gutter-md text-left cursor-pointer"
            >
              <div className="w-14 h-14 shrink-0 bg-surface-inset border-2 border-electric-purple rounded-sm flex items-center justify-center">
                <svg className="w-10 h-10" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <polygon points="8,1 14,4.5 14,11.5 8,15 2,11.5 2,4.5" fill="#FACC15" stroke="#EDE5F3" strokeWidth="1" />
                  <rect x="6" y="4" width="4" height="3" fill="#111124" />
                  <rect x="5" y="7" width="6" height="3" fill="#32009A" />
                  <rect x="4" y="11" width="8" height="1.5" fill="#111124" />
                </svg>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-mono text-purple-muted">EARNED BADGE · HACKERRANK</span>
                <span className="font-title text-title-sm text-soft-white">PROBLEM SOLVING (5★ GOLD)</span>
                <span className="font-body text-body-md text-text-muted">
                  5-Star Gold badge in Problem Solving on HackerRank.
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* Academic Milestones */}
        <section id="cat-academic" aria-labelledby="academic-heading" className="flex flex-col gap-gutter-lg animate-panel-enter delay-200">
          <div className="bg-surface-panel border-2 border-pixel-green rounded-sm retro-window-glow overflow-hidden">
            <div className="bg-surface-elevated border-b-2 border-pixel-green px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-2.5 h-2.5 bg-pixel-green inline-block animate-blink-led" aria-hidden="true" />
                <h2 id="academic-heading" className="font-title text-title-sm text-soft-white">
                  CATEGORY 03 — ACADEMIC MILESTONES
                </h2>
              </div>
              <span className="font-label text-label-mono text-pixel-green">STATUS: IN PROGRESS</span>
            </div>

            <div className="p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              <article className="h-full bg-surface-inset border-2 border-pixel-green/70 rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md achievement-card-glow">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-mono text-pixel-green">ENGINEERING EDUCATION</span>
                    <span className="px-gutter-xs py-0.5 bg-pixel-green text-on-pixel-green font-label text-label-mono">
                      IN PROGRESS
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md text-soft-white">
                    B.TECH — COMPUTER SCIENCE ENGINEERING
                  </h3>
                  <p className="font-body text-body-md text-text-muted text-pretty">
                    Pursuing undergraduate studies in Computer Science Engineering with a focus on software development, Python programming, and Artificial Intelligence.
                  </p>
                </div>
                <div className="pt-gutter-sm border-t border-border-subtle flex items-center justify-between">
                  <span className="font-label text-label-mono text-purple-muted">EXPECTED GRADUATION</span>
                  <span className="font-label text-label-mono text-pixel-green tabular-nums">2028</span>
                </div>
              </article>

              <article className="h-full bg-surface-inset border-2 border-electric-purple/70 rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md achievement-card-glow">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-mono text-neon-pink">TECHNICAL LEARNING</span>
                    <span className="px-gutter-xs py-0.5 bg-surface-panel border border-electric-purple font-label text-label-mono text-purple-muted">
                      ACTIVE
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md text-soft-white">
                    CORE CS &amp; AI/ML PROJECT FOUNDATIONS
                  </h3>
                  <p className="font-body text-body-md text-text-muted text-pretty">
                    Building practical engineering experience across Python, C/C++, data structures, developer tooling, and applied AI/ML projects.
                  </p>
                </div>
                <div className="pt-gutter-sm border-t border-border-subtle flex items-center justify-between">
                  <span className="font-label text-label-mono text-purple-muted">PORTFOLIO TRACK</span>
                  <span className="font-label text-label-mono text-neon-pink">CONTINUOUS</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section id="cat-certifications" aria-labelledby="certs-heading" className="flex flex-col gap-gutter-lg animate-panel-enter delay-200">
          <div className="bg-surface-panel border-2 border-electric-purple rounded-sm retro-window-glow overflow-hidden">
            <div className="bg-surface-elevated border-b-2 border-electric-purple px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-2.5 h-2.5 bg-neon-pink inline-block animate-blink-led" aria-hidden="true" />
                <h2 id="certs-heading" className="font-title text-title-sm text-soft-white">
                  CATEGORY 01 — CERTIFICATIONS
                </h2>
              </div>
              <span className="font-label text-label-mono text-purple-muted">
                {publishedCerts.length} LOGGED
              </span>
            </div>

            <div className="p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              {publishedCerts.map((cert) => (
                <article
                  key={cert.title}
                  className="h-full bg-surface-inset border-2 border-electric-purple rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md achievement-card-glow"
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                      <span className="font-label text-label-mono text-pixel-green">{cert.organization}</span>
                      <span className="font-label text-label-mono text-purple-muted tabular-nums">{cert.date}</span>
                    </div>
                    <h3 className="font-headline text-headline-md text-soft-white">{cert.title}</h3>
                    {cert.details && (
                      <p className="font-body text-body-md text-text-muted text-pretty">{cert.details}</p>
                    )}
                  </div>
                  <div className="pt-gutter-sm border-t border-border-subtle flex flex-wrap items-center gap-gutter-sm">
                    {cert.imageUrl && (
                      <button
                        type="button"
                        onClick={() => setCertPreview({ title: cert.title, imageUrl: cert.imageUrl })}
                        className="px-gutter-md py-gutter-xs bg-neon-pink text-on-neon-pink border border-soft-white rounded-sm font-label text-label-mono cursor-pointer"
                      >
                        PREVIEW
                      </button>
                    )}
                    {cert.verificationUrl ? (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-gutter-md py-gutter-xs bg-surface-panel text-soft-white border border-electric-purple hover:border-pixel-green rounded-sm font-label text-label-mono"
                      >
                        VERIFY ↗
                      </a>
                    ) : (
                      <span className="font-label text-label-mono text-purple-muted"></span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Hackathons & Competitions */}
        <section id="cat-hackathons" aria-labelledby="hackathons-heading" className="flex flex-col gap-gutter-lg animate-panel-enter delay-300">
          <div className="bg-surface-panel border-2 border-neon-pink rounded-sm retro-window-pink overflow-hidden">
            <div className="bg-surface-elevated border-b-2 border-neon-pink px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-2.5 h-2.5 bg-neon-pink inline-block animate-blink-led" aria-hidden="true" />
                <h2 id="hackathons-heading" className="font-title text-title-sm text-soft-white">
                  CATEGORY 02 — HACKATHONS &amp; COMPETITIONS
                </h2>
              </div>
              <span className="font-label text-label-mono text-neon-pink">
                {publishedHackathons.length} LOGGED
              </span>
            </div>

            <div className="p-gutter-lg md:p-gutter-xl grid grid-cols-1 gap-gutter-lg items-stretch">
              {publishedHackathons.map((hack) => (
                <article
                  key={hack.eventName}
                  className="h-full bg-surface-inset border-2 border-neon-pink rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-md achievement-card-glow"
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                      <span className="font-label text-label-mono text-neon-pink">{hack.organization}</span>
                      <span className="font-label text-label-mono text-pixel-green tabular-nums">{hack.year}</span>
                    </div>
                    <h3 className="font-headline text-headline-md text-soft-white">{hack.eventName}</h3>
                    <span className="font-label text-label-mono text-purple-muted">{hack.status}</span>
                    <p className="font-body text-body-md text-text-muted text-pretty">{hack.description}</p>
                  </div>
                  <div className="pt-gutter-sm border-t border-border-subtle flex flex-wrap items-center gap-gutter-sm">
                    {hack.imageUrl && (
                      <button
                        type="button"
                        onClick={() => setCertPreview({ title: hack.eventName, imageUrl: hack.imageUrl })}
                        className="px-gutter-md py-gutter-xs bg-neon-pink text-on-neon-pink border border-soft-white rounded-sm font-label text-label-mono cursor-pointer"
                      >
                        PREVIEW CERTIFICATE
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Achievement Timeline */}
        <section id="journey-timeline" aria-labelledby="timeline-heading" className="flex flex-col gap-gutter-lg animate-panel-enter delay-300">
          <div className="bg-surface-panel border-2 border-pixel-green rounded-sm retro-window-glow overflow-hidden">
            <div className="bg-surface-elevated border-b-2 border-pixel-green px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-2.5 h-2.5 bg-pixel-green inline-block animate-blink-led" aria-hidden="true" />
                <h2 id="timeline-heading" className="font-title text-title-sm text-soft-white">
                  MY JOURNEY SO FAR
                </h2>
              </div>
              <span className="font-label text-label-mono text-pixel-green">CHRONOLOGICAL LOG</span>
            </div>

            <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md border-l-2 border-electric-purple ml-gutter-lg my-gutter-md">
              <div className="relative pl-gutter-lg">
                <span className="absolute -left-[9px] top-1.5 w-4 h-4 bg-pixel-green border-2 border-void-bg" aria-hidden="true" />
                <div className="bg-surface-inset border border-border-subtle p-gutter-md rounded-sm flex flex-col gap-gutter-xs">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-mono text-pixel-green tabular-nums">
                      EXPECTED 2028 (IN PROGRESS)
                    </span>
                    <span className="font-label text-label-mono text-purple-muted">B.Tech CSE</span>
                  </div>
                  <h3 className="font-headline text-headline-md text-soft-white">
                    COMPUTER SCIENCE ENGINEERING DEGREE
                  </h3>
                  <p className="font-body text-body-md text-text-muted">
                    Building core foundations in programming, algorithms, and Artificial Intelligence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Navigation */}
        <nav aria-label="Level navigation" className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md pb-gutter-lg">
          <button
            type="button"
            onClick={() => startLevelTransition('LEVEL 03', 'MISSION SELECT', '/level-03')}
            className="rg-btn-shine inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-surface-panel text-soft-white border-2 border-electric-purple rounded-sm font-label text-label-mono pixel-shadow-purple cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pixel-green"
          >
            <span>[ ← PREVIOUS LEVEL ]</span>
          </button>

          <button
            type="button"
            onClick={() => startLevelTransition('WELCOME', 'ENGINEERING MODE', '/')}
            className="rg-btn-shine inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-surface-panel text-soft-white border-2 border-electric-purple rounded-sm font-label text-label-mono pixel-shadow-purple cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pixel-green"
          >
            <span>[ HOME ]</span>
          </button>

          <button
            type="button"
            onClick={() => startLevelTransition('LEVEL 05', "LET'S CONNECT", '/level-05')}
            className="rg-btn-shine inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-neon-pink text-on-neon-pink border-2 border-soft-white rounded-sm font-label text-label-mono pixel-shadow-pink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pixel-green"
          >
            <span>[ NEXT LEVEL → ]</span>
          </button>
        </nav>
      </main>

      {/* Badge Info Modal */}
      {activeBadge && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="badge-modal-title"
          className="fixed inset-0 z-50 bg-void-bg/85 p-gutter-md md:p-gutter-xl flex items-center justify-center overflow-y-auto"
        >
          <div className="w-full max-w-lg bg-surface-panel border-2 border-neon-pink rounded-sm retro-window-pink overflow-hidden my-auto animate-modal-pop">
            <div className="bg-surface-elevated border-b-2 border-neon-pink px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-3 h-3 bg-pixel-green inline-block" aria-hidden="true" />
                <h2 id="badge-modal-title" className="font-title text-title-sm text-soft-white">
                  BADGE_INFO.EXE
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveBadge(null)}
                aria-label="Close badge details"
                className="w-7 h-7 flex items-center justify-center bg-neon-pink border border-soft-white text-on-neon-pink font-label text-label-mono cursor-pointer"
              >
                ×
              </button>
            </div>
            <div className="p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-label text-label-mono text-pixel-green">PORTFOLIO IDENTITY BADGE</span>
              <h3 className="font-headline text-headline-md text-neon-pink">{activeBadge.name}</h3>
              <p className="font-body text-body-md text-soft-white">{activeBadge.desc}</p>
              <div className="flex justify-end pt-gutter-sm border-t border-border-subtle">
                <button
                  type="button"
                  onClick={() => setActiveBadge(null)}
                  className="px-gutter-md py-gutter-sm bg-neon-pink text-on-neon-pink border-2 border-soft-white rounded-sm font-label text-label-mono cursor-pointer"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Certificate Preview Modal */}
      {certPreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 bg-void-bg/85 p-gutter-md md:p-gutter-xl flex items-center justify-center overflow-y-auto"
        >
          <div className="w-full max-w-2xl bg-surface-panel border-2 border-electric-purple rounded-sm retro-window-glow overflow-hidden my-auto animate-modal-pop">
            <div className="bg-surface-elevated border-b-2 border-electric-purple px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md">
              <span id="cert-modal-title" className="font-title text-title-sm text-soft-white">
                {certPreview.title || 'CERTIFICATE_VIEWER.EXE'}
              </span>
              <button
                type="button"
                onClick={() => setCertPreview(null)}
                aria-label="Close certificate preview"
                className="w-7 h-7 flex items-center justify-center bg-neon-pink border border-soft-white text-on-neon-pink font-label text-label-mono cursor-pointer"
              >
                ×
              </button>
            </div>
            <div className="p-gutter-lg flex flex-col gap-gutter-md">
              <img
                src={certPreview.imageUrl}
                alt={`${certPreview.title} preview`}
                className="w-full h-auto border border-border-subtle rounded-sm"
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setCertPreview(null)}
                  className="px-gutter-md py-gutter-sm bg-neon-pink text-on-neon-pink border-2 border-soft-white rounded-sm font-label text-label-mono cursor-pointer"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
