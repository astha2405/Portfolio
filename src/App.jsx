import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { PortfolioProvider } from './context/PortfolioContext';
import RetroCursor from './components/RetroCursor';
import WelcomeHome from './pages/WelcomeHome';
import Level01PlayerProfile from './pages/Level01PlayerProfile';
import Level02TechnicalSkills from './pages/Level02TechnicalSkills';
import Level03MissionSelect from './pages/Level03MissionSelect';
import Level04Achievements from './pages/Level04Achievements';
import Level05Connect from './pages/Level05Connect';

const PAGE_TITLES = {
  '/': 'ASTHA.exe — Engineering Portfolio',
  '/level-01': 'LEVEL 01 — PLAYER PROFILE | Astha Sachan',
  '/level-02': 'LEVEL 02 — TECHNICAL SKILLS | Astha Sachan',
  '/level-03': 'LEVEL 03 — MISSION SELECT | Astha Sachan',
  '/level-04': 'LEVEL 04 — ACHIEVEMENTS UNLOCKED | Astha Sachan',
  '/level-05': "LEVEL 05 — FINAL LEVEL / LET'S CONNECT | Astha Sachan",
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = PAGE_TITLES[pathname] || 'ASTHA.exe — Engineering Portfolio';
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <PortfolioProvider>
      <RouteEffects />
      <RetroCursor />
      <Routes>
        <Route path="/" element={<WelcomeHome />} />
        <Route path="/level-01" element={<Level01PlayerProfile />} />
        <Route path="/level-02" element={<Level02TechnicalSkills />} />
        <Route path="/level-03" element={<Level03MissionSelect />} />
        <Route path="/level-04" element={<Level04Achievements />} />
        <Route path="/level-05" element={<Level05Connect />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </PortfolioProvider>
  );
}
