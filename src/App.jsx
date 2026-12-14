import React, { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { SiteProvider, useSite } from './context/SiteContext';
import { Navbar } from './components/Navbar';
import { ProgressBar } from './components/ProgressBar';
import { FloatingHearts } from './components/FloatingHearts';
import { MusicPlayer } from './components/MusicPlayer';
import { BackToTop } from './components/BackToTop';
import { AdminPanel } from './components/AdminPanel';

import Welcome from './pages/Welcome';
import Birthday from './pages/Birthday';
import Memories from './pages/Memories';
import Reasons from './pages/Reasons';
import LoveStory from './pages/LoveStory';
import LoveLetter from './pages/LoveLetter';
import FinalSurprise from './pages/FinalSurprise';

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function ToastBanner() {
  const { toast } = useSite();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          role="status"
          aria-live="polite"
          className={`toast-banner ${toast.tone === 'error' ? 'is-error' : ''}`}
          initial={{ opacity: 0, y: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.96 }}
        >
          {toast.message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  const isFinalPage = location.pathname === '/surprise';
  const isCelebration = location.pathname === '/birthday' || location.pathname === '/surprise';

  return (
    <>
      <FloatingHearts dark={isFinalPage} intensity={isCelebration ? 'celebrate' : 'gentle'} />
      <Navbar />
      <ProgressBar />

      <main id="main-content" className="app-main" tabIndex={-1}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
          >
            <Routes location={location}>
              <Route path="/" element={<Welcome />} />
              <Route path="/birthday" element={<Birthday />} />
              <Route path="/memories" element={<Memories />} />
              <Route path="/reasons" element={<Reasons />} />
              <Route path="/story" element={<LoveStory />} />
              <Route path="/letter" element={<LoveLetter />} />
              <Route path="/surprise" element={<FinalSurprise />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <MusicPlayer />
      <BackToTop />
      <AdminPanel />
      <ToastBanner />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteProvider>
        <HashRouter>
          <ScrollToTopOnRouteChange />
          <div className="app-shell">
            <a href="#main-content" className="skip-link visually-hidden">
              Skip to main content
            </a>
            <AnimatedRoutes />
          </div>
        </HashRouter>
      </SiteProvider>
    </MotionConfig>
  );
}
