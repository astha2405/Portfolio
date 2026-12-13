import HudHeader from '../components/HudHeader';
import RetroBackdrop from '../components/RetroBackdrop';
import { usePortfolio } from '../context/PortfolioContext';
import { CONTACT_CONFIG } from '../data/portfolioData';

export default function Level05Connect() {
  const { startLevelTransition, showNavToast, handleResumeDownload } = usePortfolio();

  const mailHref = CONTACT_CONFIG.email
  ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_CONFIG.email)}`
  : '#contact-terminal';
  const linkedinText = CONTACT_CONFIG.linkedinUrl.replace(/^https?:\/\//, '');
  const githubText = CONTACT_CONFIG.githubUrl.replace(/^https?:\/\//, '');

  const handleContactClick = (event, type) => {
    if (type === 'email' && !CONTACT_CONFIG.email) {
      event.preventDefault();
      showNavToast('Email slot ready — add your email in portfolioData.js.');
    } else if (type === 'linkedin' && !CONTACT_CONFIG.linkedinUrl) {
      event.preventDefault();
      showNavToast('LinkedIn slot ready — add your LinkedIn URL in portfolioData.js.');
    } else if (type === 'github' && !CONTACT_CONFIG.githubUrl) {
      event.preventDefault();
      showNavToast('GitHub slot ready — add your GitHub URL in portfolioData.js.');
    }
  };

  return (
    <div id="top" className="relative min-h-screen w-full overflow-x-hidden bg-void-bg rg-page-canvas flex flex-col">
      <RetroBackdrop />

      <HudHeader
        levelLabel="LEVEL 05"
        sectionLabel="FINAL DESTINATION"
        statusText="ALL MISSIONS COMPLETED"
      />

      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-gutter-md md:px-gutter-lg pt-section pb-24 flex flex-col gap-section">
        {/* Victory Screen */}
        <section aria-labelledby="victory-heading" className="text-center flex flex-col items-center gap-gutter-md animate-victory-pop">
          <div className="bg-surface-panel border-2 border-pixel-green rounded-sm retro-window-glow p-gutter-lg md:p-gutter-xl w-full flex flex-col items-center gap-gutter-md">
            <p className="rg-eyebrow font-title text-title-sm text-pixel-green neon-green-glow tracking-widest uppercase text-balance">
              CONGRATULATIONS, PLAYER 01!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-gutter-md">
              <svg className="w-14 h-14 md:w-16 md:h-16 animate-float-trophy shrink-0" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="4" y="2" width="8" height="2" fill="#F05ACB" />
                <rect x="2" y="3" width="2" height="3" fill="#8B70FF" />
                <rect x="12" y="3" width="2" height="3" fill="#8B70FF" />
                <rect x="4" y="4" width="8" height="4" fill="#F05ACB" />
                <rect x="5" y="5" width="2" height="2" fill="#EDE5F3" />
                <rect x="5" y="8" width="6" height="2" fill="#43F5A0" />
                <rect x="7" y="10" width="2" height="2" fill="#8B70FF" />
                <rect x="5" y="12" width="6" height="2" fill="#8B70FF" />
                <rect x="4" y="14" width="8" height="1" fill="#43F5A0" />
                <rect x="1" y="1" width="1" height="1" fill="#43F5A0" />
                <rect x="14" y="1" width="1" height="1" fill="#43F5A0" />
              </svg>

              <h1
                id="victory-heading"
                className="font-display text-display-lg-mobile md:text-display-lg text-soft-white pixel-extrude-hero text-balance"
              >
                LEVEL{' '}
                <span className="whitespace-nowrap">
                  COMPLETE!
                  <span className="rg-cursor" aria-hidden="true" />
                </span>
              </h1>
            </div>

            <h2 className="font-headline text-headline-lg text-neon-pink text-balance">
              LET&apos;S BUILD SOMETHING AMAZING TOGETHER.
            </h2>

            <p className="font-body text-body-lg text-soft-white/90 max-w-prose text-pretty">
              Thanks for exploring my digital world. Every connection opens a new opportunity, and I&apos;m always excited to learn, collaborate and build something meaningful.
            </p>
          </div>

          {/* Compact Portfolio Level Menu */}
          <nav aria-label="Portfolio levels" className="flex flex-wrap items-center justify-center gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={() => startLevelTransition('WELCOME', 'ENGINEERING MODE', '/')}
              className="px-gutter-sm py-gutter-xs bg-surface-panel border border-electric-purple hover:border-neon-pink rounded-sm font-label text-label-mono text-soft-white cursor-pointer"
            >
              [ WELCOME ]
            </button>
            <button
              type="button"
              onClick={() => startLevelTransition('LEVEL 01', 'PLAYER PROFILE', '/level-01')}
              className="px-gutter-sm py-gutter-xs bg-surface-panel border border-electric-purple hover:border-neon-pink rounded-sm font-label text-label-mono text-soft-white cursor-pointer"
            >
              [ LVL 01: PROFILE ]
            </button>
            <button
              type="button"
              onClick={() => startLevelTransition('LEVEL 02', 'TECHNICAL SKILLS', '/level-02')}
              className="px-gutter-sm py-gutter-xs bg-surface-panel border border-electric-purple hover:border-neon-pink rounded-sm font-label text-label-mono text-soft-white cursor-pointer"
            >
              [ LVL 02: SKILLS ]
            </button>
            <button
              type="button"
              onClick={() => startLevelTransition('LEVEL 03', 'MISSION SELECT', '/level-03')}
              className="px-gutter-sm py-gutter-xs bg-surface-panel border border-electric-purple hover:border-neon-pink rounded-sm font-label text-label-mono text-soft-white cursor-pointer"
            >
              [ LVL 03: MISSIONS ]
            </button>
            <button
              type="button"
              onClick={() => startLevelTransition('LEVEL 04', 'ACHIEVEMENTS UNLOCKED', '/level-04')}
              className="px-gutter-sm py-gutter-xs bg-surface-panel border border-electric-purple hover:border-neon-pink rounded-sm font-label text-label-mono text-soft-white cursor-pointer"
            >
              [ LVL 04: ARCHIVE ]
            </button>
            <a
              href="#contact-terminal"
              className="px-gutter-sm py-gutter-xs bg-surface-panel border border-pixel-green rounded-sm font-label text-label-mono text-pixel-green"
            >
              [ LVL 05: CONNECT ]
            </a>
          </nav>
        </section>

        {/* Contact Information Panel */}
        <section id="contact-terminal" aria-labelledby="contact-window-title" className="animate-victory-pop delay-100">
          <div className="bg-surface-panel border-2 border-electric-purple rounded-sm retro-window-glow overflow-hidden">
            <div className="bg-surface-elevated border-b-2 border-electric-purple px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-2.5 h-2.5 bg-pixel-green inline-block animate-blink-led" aria-hidden="true" />
                <h2 id="contact-window-title" className="font-title text-title-sm text-soft-white">
                  C:\ASTHA\CONTACT
                </h2>
              </div>
              <div className="flex items-center gap-gutter-xs" aria-hidden="true">
                <span className="w-5 h-5 flex items-center justify-center bg-surface-panel border border-electric-purple font-label text-label-mono text-soft-white">
                  _
                </span>
                <span className="w-5 h-5 flex items-center justify-center bg-surface-panel border border-electric-purple font-label text-label-mono text-soft-white">
                  □
                </span>
                <span className="w-5 h-5 flex items-center justify-center bg-neon-pink border border-soft-white font-label text-label-mono text-on-neon-pink">
                  ×
                </span>
              </div>
            </div>

            <div className="p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <div className="bg-surface-inset border border-border-subtle rounded-sm p-gutter-md flex items-center gap-gutter-md">
                <span className="material-symbols-outlined text-pixel-green text-[22px]" aria-hidden="true">
                  person
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-mono text-purple-muted">NAME:</span>
                  <span className="font-title text-title-sm text-soft-white">{CONTACT_CONFIG.name}</span>
                </div>
              </div>

              <div className="bg-surface-inset border border-border-subtle rounded-sm p-gutter-md flex items-center gap-gutter-md">
                <span className="material-symbols-outlined text-neon-pink text-[22px]" aria-hidden="true">
                  terminal
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-mono text-purple-muted">ROLE:</span>
                  <span className="font-title text-title-sm text-soft-white">{CONTACT_CONFIG.role}</span>
                </div>
              </div>

              <div className="bg-surface-inset border border-border-subtle rounded-sm p-gutter-md flex items-center gap-gutter-md">
                <span className="material-symbols-outlined text-electric-purple text-[22px]" aria-hidden="true">
                  public
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-mono text-purple-muted">LOCATION:</span>
                  <span className="font-title text-title-sm text-soft-white">{CONTACT_CONFIG.location}</span>
                </div>
              </div>

            <a
                  href={mailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handleContactClick(e, 'email')}
                className="bg-surface-inset border border-border-subtle hover:border-pixel-green rounded-sm p-gutter-md flex items-center gap-gutter-md transition-colors duration-button-snap"
              >
                <span className="material-symbols-outlined text-pixel-green text-[22px]" aria-hidden="true">
                  mail
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-mono text-purple-muted">EMAIL:</span>
                  <span className="font-label text-label-mono text-pixel-green break-all">
                    {CONTACT_CONFIG.email}
                  </span>
                </div>
              </a>

              <div className="bg-surface-inset border border-border-subtle rounded-sm p-gutter-md flex items-center gap-gutter-md">
                <span className="material-symbols-outlined text-pixel-green text-[22px]" aria-hidden="true">
                  school
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-mono text-purple-muted">EDUCATION:</span>
                  <span className="font-label text-label-mono text-soft-white">{CONTACT_CONFIG.education}</span>
                </div>
              </div>

              <a
                href={CONTACT_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleContactClick(e, 'linkedin')}
                className="bg-surface-inset border border-border-subtle hover:border-neon-pink rounded-sm p-gutter-md flex items-center gap-gutter-md transition-colors duration-button-snap"
              >
                <span className="material-symbols-outlined text-neon-pink text-[22px]" aria-hidden="true">
                  share
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-mono text-purple-muted">LINKEDIN:</span>
                  <span className="font-label text-label-mono text-neon-pink break-all">{linkedinText}</span>
                </div>
              </a>

              <a
                href={CONTACT_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleContactClick(e, 'github')}
                className="bg-surface-inset border border-border-subtle hover:border-electric-purple rounded-sm p-gutter-md flex items-center gap-gutter-md transition-colors duration-button-snap"
              >
                <span className="material-symbols-outlined text-electric-purple text-[22px]" aria-hidden="true">
                  code
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-mono text-purple-muted">GITHUB:</span>
                  <span className="font-label text-label-mono text-soft-white break-all">{githubText}</span>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* Choose Your Connection */}
        <section id="choose-connection" aria-labelledby="connection-heading" className="flex flex-col gap-gutter-lg animate-victory-pop delay-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-3 h-3 bg-neon-pink inline-block animate-blink-led" aria-hidden="true" />
              <h2 id="connection-heading" className="font-headline text-headline-lg text-soft-white pixel-extrude-white">
                CHOOSE YOUR CONNECTION
              </h2>
            </div>
            <span className="font-label text-label-mono text-pixel-green">SELECT A PORTAL</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
            <a
              href={CONTACT_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => handleContactClick(e, 'linkedin')}
              className="h-full bg-surface-panel border-2 border-electric-purple hover:border-neon-pink rounded-sm p-gutter-lg retro-card-hover flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="material-symbols-outlined text-neon-pink text-[28px]" aria-hidden="true">
                    work
                  </span>
                  <span className="font-label text-label-mono text-purple-muted">01</span>
                </div>
                <h3 className="font-headline text-headline-md text-soft-white">LINKEDIN</h3>
                <p className="font-body text-body-md text-text-muted text-pretty">Connect professionally.</p>
              </div>
              <span className="font-label text-label-mono text-neon-pink">OPEN LINKEDIN →</span>
            </a>

            <a
              href={CONTACT_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => handleContactClick(e, 'github')}
              className="h-full bg-surface-panel border-2 border-electric-purple hover:border-pixel-green rounded-sm p-gutter-lg retro-card-hover flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="material-symbols-outlined text-pixel-green text-[28px]" aria-hidden="true">
                    terminal
                  </span>
                  <span className="font-label text-label-mono text-purple-muted">02</span>
                </div>
                <h3 className="font-headline text-headline-md text-soft-white">GITHUB</h3>
                <p className="font-body text-body-md text-text-muted text-pretty">
                  Explore my coding projects and repositories.
                </p>
              </div>
              <span className="font-label text-label-mono text-pixel-green">VIEW REPOS →</span>
            </a>

            <a
              href={mailHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => handleContactClick(e, 'email')}
              className="h-full bg-surface-panel border-2 border-electric-purple hover:border-neon-pink rounded-sm p-gutter-lg retro-card-hover flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="material-symbols-outlined text-neon-pink text-[28px]" aria-hidden="true">
                    mail
                  </span>
                  <span className="font-label text-label-mono text-purple-muted">03</span>
                </div>
                <h3 className="font-headline text-headline-md text-soft-white">EMAIL</h3>
                <p className="font-body text-body-md text-text-muted text-pretty">
                  Let&apos;s discuss opportunities and collaborations.
                </p>
              </div>
              <span className="font-label text-label-mono text-neon-pink">SEND EMAIL →</span>
            </a>
          </div>
        </section>

        {/* Resume Download Panel */}
        <section id="resume-panel" aria-labelledby="resume-heading" className="animate-victory-pop delay-300">
          <div className="bg-surface-panel border-2 border-neon-pink rounded-sm retro-window-pink overflow-hidden">
            <div className="bg-surface-elevated border-b-2 border-neon-pink px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-2.5 h-2.5 bg-neon-pink inline-block animate-blink-led" aria-hidden="true" />
                <h2 id="resume-heading" className="font-title text-title-sm text-soft-white">
                  PLAYER PROFILE: RESUME
                </h2>
              </div>
              <span className="font-label text-label-mono text-pixel-green">DOCX READY</span>
            </div>

            <div className="p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs max-w-prose">
                <p className="font-body text-body-lg text-soft-white text-pretty">
                  Want to know more about my skills, education and engineering projects?
                </p>
              </div>

              <button
                type="button"
                onClick={handleResumeDownload}
                className="shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-neon-pink text-on-neon-pink border-2 border-soft-white rounded-sm font-label text-label-mono pixel-shadow-pink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pixel-green"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  download
                </span>
                <span>DOWNLOAD RESUME</span>
              </button>
            </div>
          </div>
        </section>

        {/* Final Message & Waving Pixel Character */}
        <section aria-label="Final victory message" className="animate-victory-pop delay-300">
          <div className="bg-surface-panel border-2 border-electric-purple rounded-sm retro-window-glow p-gutter-lg md:p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
            <svg className="w-16 h-16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <rect x="5" y="1" width="6" height="2" fill="#8B70FF" />
              <rect x="4" y="3" width="8" height="4" fill="#EDE5F3" />
              <rect x="6" y="4" width="1" height="1" fill="#090914" />
              <rect x="9" y="4" width="1" height="1" fill="#090914" />
              <rect x="5" y="7" width="6" height="5" fill="#F05ACB" />
              <rect x="3" y="8" width="2" height="3" fill="#43F5A0" />
              <g className="animate-wave-arm">
                <rect x="11" y="4" width="2" height="4" fill="#43F5A0" />
                <rect x="12" y="3" width="2" height="2" fill="#EDE5F3" />
              </g>
              <rect x="5" y="12" width="2" height="3" fill="#8B70FF" />
              <rect x="9" y="12" width="2" height="3" fill="#8B70FF" />
            </svg>

            <div className="flex flex-col gap-gutter-xs">
              <p className="font-headline text-headline-md text-pixel-green neon-green-glow">
                &quot;THE JOURNEY DOESN&apos;T END HERE...&quot;
              </p>
              <p className="font-headline text-headline-lg text-soft-white pixel-extrude-white">
                &quot;IT&apos;S JUST THE BEGINNING.&quot;
                <span className="inline-block w-3 h-5 bg-neon-pink ml-2 align-middle animate-blink-led" aria-hidden="true" />
              </p>
            </div>

            <div className="pt-gutter-md border-t border-border-subtle w-full max-w-lg flex flex-col gap-gutter-xs">
              <p className="font-title text-title-sm text-neon-pink">THANKS FOR PLAYING!</p>
              <p className="font-body text-body-md text-text-muted">
                Made with{' '}
                <span className="text-neon-pink" aria-label="love">
                  ♥
                </span>{' '}
                and lots of code by <span className="text-soft-white font-semibold">ASTHA SACHAN</span>.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom Navigation */}
        <nav aria-label="Final level navigation" className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md pb-gutter-lg">
          <button
            type="button"
            onClick={() => startLevelTransition('LEVEL 04', 'ACHIEVEMENTS UNLOCKED', '/level-04')}
            className="rg-btn-shine inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-surface-panel text-soft-white border-2 border-electric-purple rounded-sm font-label text-label-mono pixel-shadow-purple cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pixel-green"
          >
            <span>[ ← PREVIOUS LEVEL ]</span>
          </button>

          <a
            href="#top"
            className="rg-btn-shine inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-surface-panel text-pixel-green border-2 border-pixel-green rounded-sm font-label text-label-mono pixel-shadow-purple cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pixel-green"
          >
            <span>[ ↑ BACK TO TOP ]</span>
          </a>

          <button
            type="button"
            onClick={() => startLevelTransition('WELCOME', 'ENGINEERING MODE', '/')}
            className="rg-btn-shine inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-neon-pink text-on-neon-pink border-2 border-soft-white rounded-sm font-label text-label-mono pixel-shadow-pink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pixel-green"
          >
            <span>[ RESTART GAME ]</span>
          </button>
        </nav>
      </main>
    </div>
  );
}
