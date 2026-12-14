import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Lock, Music, Sparkles, Unlock } from 'lucide-react';
import { useSite } from '../context/SiteContext';

export default function Welcome() {
  const { content, isUnlocked, unlockSite, music } = useSite();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [wantMusic, setWantMusic] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  const handleUnlock = (e) => {
    e.preventDefault();
    const ok = unlockSite(passwordInput);
    if (!ok) {
      setPasswordError('That secret word does not match yet — try the hint below ❤️');
    } else {
      setPasswordError('');
    }
  };

  const handleOpenSurprise = async () => {
    if (isOpening) return;
    setIsOpening(true);

    if (wantMusic && !music.isPlaying) {
      await music.playMusic();
    }

    if (!prefersReducedMotion) {
      confetti({
        particleCount: 55,
        spread: 75,
        origin: { y: 0.55 },
        colors: ['#F8DDE5', '#EFA9BC', '#C58B83', '#DCD2F5', '#FFF8F0'],
      });
    }

    setTimeout(() => {
      navigate('/birthday');
    }, prefersReducedMotion ? 120 : 880);
  };

  const locked = content.general.passwordEnabled && !isUnlocked;

  return (
    <section
      className="page-section page-section--full"
      style={{
        minHeight: '100vh',
        justifyContent: 'center',
        alignItems: 'center',
        background:
          'linear-gradient(145deg, rgba(248, 221, 229, 0.82) 0%, rgba(220, 210, 245, 0.78) 52%, rgba(255, 248, 240, 0.88) 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient Radial Aura */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 'min(620px, 90vw)',
          height: 'min(620px, 90vw)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.85) 0%, rgba(239, 169, 188, 0.32) 48%, transparent 72%)',
          pointerEvents: 'none',
        }}
      />

      {/* Fullscreen Heart Expansion Transition Overlay */}
      <AnimatePresence>
        {isOpening && (
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.2, opacity: 0.9 }}
            animate={{ scale: 18, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              margin: 'auto',
              width: 110,
              height: 110,
              display: 'grid',
              placeItems: 'center',
              zIndex: 90,
              pointerEvents: 'none',
            }}
          >
            <Heart size={96} fill="#EFA9BC" color="#EFA9BC" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="glass-card"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          zIndex: 2,
          width: 'min(640px, 100%)',
          padding: 'clamp(28px, 6vw, 54px)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
        }}
      >
        {/* Glowing Animated Heart */}
        <motion.div
          className="glow-heart-orb"
          animate={prefersReducedMotion ? undefined : { scale: [1, 1.08, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 96,
            height: 96,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #FFFFFF 0%, #F8DDE5 55%, #EFA9BC 100%)',
            display: 'grid',
            placeItems: 'center',
            border: '2px solid rgba(255, 255, 255, 0.9)',
            marginBottom: 4,
          }}
        >
          <Heart size={44} fill="#EFA9BC" color="#C58B83" strokeWidth={1.8} aria-hidden="true" />
        </motion.div>

        {content.general.girlfriendName && (
          <span className="page-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            <span>Made especially for {content.general.girlfriendName}</span>
          </span>
        )}

        <h1
          className="font-script"
          style={{
            margin: 0,
            fontSize: 'clamp(2.8rem, 8vw, 4.6rem)',
            lineHeight: 1.08,
            color: 'var(--plum)',
          }}
        >
          {content.general.welcomeHeading}
        </h1>

        <p
          style={{
            margin: 0,
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.06rem, 2.3vw, 1.32rem)',
            color: 'var(--plum-soft)',
            maxWidth: 460,
          }}
        >
          {content.general.welcomeSubheading}
        </p>

        {locked ? (
          <form
            onSubmit={handleUnlock}
            style={{ width: '100%', maxWidth: 360, marginTop: 8, textAlign: 'left' }}
          >
            <div className="field-group">
              <label
                htmlFor="welcome-passcode"
                className="field-label"
                style={{ display: 'flex', alignItems: 'center', gap: 6 }}
              >
                <Lock size={14} /> Enter Secret Passcode
              </label>
              <input
                id="welcome-passcode"
                type="password"
                className="field-input"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Type our secret word..."
                autoComplete="off"
              />
            </div>

            {content.general.passwordHint && (
              <p style={{ margin: '0 0 10px', fontSize: '0.8rem', color: 'var(--plum-soft)' }}>
                {content.general.passwordHint}
              </p>
            )}

            {passwordError && (
              <p role="alert" style={{ margin: '0 0 10px', fontSize: '0.84rem', color: '#9f2035' }}>
                {passwordError}
              </p>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <Unlock size={17} />
              <span>Unlock My Surprise</span>
            </button>
          </form>
        ) : (
          <>
            {/* Visitor-chosen Music Opt-In (never autoplays before explicit choice) */}
            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                padding: '9px 16px',
                borderRadius: 999,
                background: 'rgba(255, 255, 255, 0.72)',
                border: '1px solid rgba(197, 139, 131, 0.28)',
                fontSize: '0.85rem',
                color: 'var(--plum)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={wantMusic}
                onChange={(e) => setWantMusic(e.target.checked)}
                style={{ width: 16, height: 16, accentColor: '#C58B83' }}
              />
              <Music size={15} color="#C58B83" aria-hidden="true" />
              <span>Play gentle music when opening</span>
            </label>

            <motion.button
              type="button"
              className="btn btn-primary"
              onClick={handleOpenSurprise}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '15px 34px',
                fontSize: '1.05rem',
                marginTop: 6,
                boxShadow: '0 14px 34px rgba(197, 139, 131, 0.45)',
              }}
            >
              <span>{content.general.welcomeButton}</span>
            </motion.button>
          </>
        )}
      </motion.div>
    </section>
  );
}
