# ASTHA.exe — Retro Arcade Engineering Portfolio

An interactive, retro arcade-themed developer portfolio built with **React**, **Vite**, and **Tailwind CSS**. Navigate through 5 gamified levels to explore my profile, technical skills, projects, achievements, and contact links.

---

## Levels & Screens

* **Welcome (`/`):** Synthwave horizon hero with animated pixel avatar, starfield backdrop, and quick resume access.
* **Level 01 — Player Profile (`/level-01`):** Developer bio, education, quest interests, and current engineering mission.
* **Level 02 — Technical Skills (`/level-02`):** Interactive skill tree with category filters (*Languages*, *AI / ML*, *Web & Tools*) and mastery bars.
* **Level 03 — Mission Select (`/level-03`):** Featured projects (*CCTV Crime Prediction System*, *Time Complexity Analyzer*) with detailed mission brief modals and upcoming quests.
* **Level 04 — Achievements Unlocked (`/level-04`):** Earned badges (LeetCode, AWS Academy, HackerRank), certifications with preview modals, hackathons, and academic timeline.
* **Level 05 — Let's Connect (`/level-05`):** Contact terminal, social portals (LinkedIn, GitHub, Email), and direct resume download.

---

## Features

* **Client-Side Level Transitions:** 10-segment retro loading overlay between routes powered by React Router.
* **Custom Arcade UI:** CRT scanlines, parallax starfield, floating pixel gems, synthwave horizon grid, and interactive pixel cursor reticle.
* **Centralized Data:** All personal info, skills, projects, and certificates are managed in a single file (`src/data/portfolioData.js`).
* **Responsive & Accessible:** Adapts cleanly across desktop and mobile screens and respects `prefers-reduced-motion`.

---

## Tech Stack

* **Frontend:** React 18, React Router v6
* **Build Tool:** Vite
* **Styling:** Tailwind CSS, Custom CSS Animations
* **Fonts & Icons:** Press Start 2P, Space Grotesk, JetBrains Mono, Material Symbols Outlined

---

## Project Structure

```text
astha-portfolio-vite-react/
├── public/
│   ├── Astha_Sachan_Resume.docx
│   └── certificates/          # Local certificate images
├── src/
│   ├── components/            # HudHeader, RetroBackdrop, RetroCursor, LevelTransitionOverlay, NavToast
│   ├── context/               # PortfolioContext (routing transitions, toasts, resume download)
│   ├── data/                  # portfolioData.js (editable portfolio content)
│   ├── pages/                 # WelcomeHome & Level 01–05 screens
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---
## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/astha2405/Portfolio.git
   cd Portfolio

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (default: `http://localhost:5173`).

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## Customization

* **Update content:** Edit `src/data/portfolioData.js` to change contact details, skills, project descriptions, or certificates.
* **Resume & images:** Place your resume and images inside the `public/` folder and reference them with root paths (e.g., `/Astha_Sachan_Resume.docx` or `/certificates/aws-ml.png`).

---

## Contact

* **Name:** Astha Sachan
* **GitHub:** [github.com/astha2405](https://github.com/astha2405)
* **LinkedIn:** [linkedin.com/in/astha-sachan-8aa957362](https://linkedin.com/in/astha-sachan-8aa957362)
