import { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CONTACT_CONFIG } from '../data/portfolioData';
import LevelTransitionOverlay from '../components/LevelTransitionOverlay';
import NavToast from '../components/NavToast';

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState('');
  const [transition, setTransition] = useState({ open: false, eyebrow: '', title: '' });
  const [filledSegments, setFilledSegments] = useState(0);

  const toastTimerRef = useRef(null);
  const transitionTimersRef = useRef([]);

  const clearTransitionTimers = useCallback(() => {
    transitionTimersRef.current.forEach((id) => clearTimeout(id));
    transitionTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearTransitionTimers();
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, [clearTransitionTimers]);

  const showNavToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2400);
  }, []);

  const cancelLevelTransition = useCallback(() => {
    clearTransitionTimers();
    setTransition((prev) => ({ ...prev, open: false }));
    setFilledSegments(0);
  }, [clearTransitionTimers]);

  const startLevelTransition = useCallback(
    (levelEyebrow, levelTitle, targetRoute) => {
      clearTransitionTimers();
      setTransition({ open: true, eyebrow: levelEyebrow, title: levelTitle });
      setFilledSegments(0);

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        setFilledSegments(10);
        transitionTimersRef.current.push(
          setTimeout(() => {
            setTransition((prev) => ({ ...prev, open: false }));
            if (targetRoute) navigate(targetRoute);
          }, 250)
        );
        return;
      }

      for (let idx = 0; idx < 10; idx += 1) {
        transitionTimersRef.current.push(
          setTimeout(() => {
            setFilledSegments(idx + 1);
          }, (idx + 1) * 90)
        );
      }

      transitionTimersRef.current.push(
        setTimeout(() => {
          setTransition((prev) => ({ ...prev, open: false }));
          if (targetRoute) navigate(targetRoute);
        }, 1050)
      );
    },
    [clearTransitionTimers, navigate]
  );

  const handleResumeDownload = useCallback(
    (event) => {
      if (!CONTACT_CONFIG.resumeFileUrl) {
        if (event) event.preventDefault();
        showNavToast('Resume slot ready — supply your file in portfolioData.js.');
        return;
      }
      const link = document.createElement('a');
      link.href = CONTACT_CONFIG.resumeFileUrl;
      link.download = CONTACT_CONFIG.resumeFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showNavToast(`Downloading ${CONTACT_CONFIG.resumeFileName}...`);
    },
    [showNavToast]
  );

  return (
    <PortfolioContext.Provider
      value={{ startLevelTransition, cancelLevelTransition, showNavToast, handleResumeDownload }}
    >
      {children}
      <NavToast message={toastMessage} />
      <LevelTransitionOverlay
        transition={transition}
        filledSegments={filledSegments}
        onCancel={cancelLevelTransition}
      />
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used within a PortfolioProvider');
  return ctx;
}
