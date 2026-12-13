# ASTHA.exe — Retro Arcade Engineering Portfolio (Vite + React)

Separated from Stitch HTML exports into a modular **Vite + React + React Router + Tailwind CSS** project.

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal (default: `http://localhost:5173`).

## Adding Your Resume File

Place your resume file (`Astha_Sachan_Resume.docx`) inside the `public/` folder so the **VIEW RESUME** and **DOWNLOAD RESUME** buttons download it automatically. You can update the filename or contact links anytime in `src/data/portfolioData.js`.

## Project Structure

- `src/pages/` — All 6 portfolio screens (`WelcomeHome`, `Level01PlayerProfile`, `Level02TechnicalSkills`, `Level03MissionSelect`, `Level04Achievements`, `Level05Connect`)
- `src/components/` — Reusable UI (`HudHeader`, `RetroBackdrop`, `RetroCursor`, `LevelTransitionOverlay`, `NavToast`)
- `src/context/PortfolioContext.jsx` — Shared level-transition loader, toast notifications, and resume download handler
- `src/data/portfolioData.js` — Centralized editable data for contacts, skills, projects, certifications, hackathons, and badges
- `src/index.css` — Unified retro arcade theme, CRT scanlines, animations, and Tailwind directives
