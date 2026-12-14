import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Edit3, Heart, Home, Sparkles } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { resolveAssetUrl } from '../data/defaultContent';
import { PageTransitionNav } from '../components/PageTransitionNav';

export default function FinalSurprise() {
  const { content, openAdmin } = useSite();
  const prefersReducedMotion = useReducedMotion();
  const [hugged, setHugged] = useState(false);
  const [showHeartBurst, setShowHeartBurst] = useState(false);

  const handleHug = () => {
    setShowHeartBurst(true);
    setHugged(true);

    if (!prefersReducedMotion) {
      confetti({
        particleCount: 110,
        spread: 105,
        origin: { y: 0.55 },
        colors: ['#F8DDE5', '#EFA9BC', '#DCD2F5', '#FFF8F0', '#C58B83'],
      });
    }

    setTimeout(() => {
      setShowHeartBurst(false);
    }, 1500);
  };

  return (
    <section
      className="page-section page-section--full"
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(155deg, #352132 0%, #5b3252 46%, #9b5575 78%, #cfa0b4 100%)',
        color: '#FFF8F0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Fullscreen Heart Burst Overlay */}
      <AnimatePresence>
        {showHeartBurst && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 85,
              display: 'grid',
              placeItems: 'center',
              pointerEvents: 'none',
              background: 'radial-gradient(circle, rgba(239,169,188,0.45), rgba(53,33,50,0.68))',
            }}
          >
            <motion.div
              initial={{ scale: 0.35, opacity: 0.9 }}
              animate={{ scale: [0.4, 1.35, 3.2], opacity: [0.95, 1, 0] }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Heart size={180} fill="#F8DDE5" color="#FFF8F0" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        style={{
          width: '100%',
          maxWidth: 820,
          margin: '0 auto',
          position: 'relative',
          zIndex: 2,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 24,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ marginTop: 12 }}
        >
          <span
            className="page-eyebrow"
            style={{
              background: 'rgba(255, 255, 255, 0.14)',
              borderColor: 'rgba(248, 221, 229, 0.42)',
              color: '#F8DDE5',
            }}
          >
            <Sparkles size={14} aria-hidden="true" />
            <span>The Final Chapter</span>
          </span>
        </motion.div>

        {/* Special Framed Photograph */}
        <motion.figure
          initial={{ opacity: 0, scale: 0.93 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          style={{
            margin: 0,
            padding: 12,
            borderRadius: 24,
            background: 'rgba(255, 248, 240, 0.16)',
            border: '1px solid rgba(248, 221, 229, 0.45)',
            boxShadow: '0 24px 65px rgba(20, 8, 18, 0.45), 0 0 44px rgba(239, 169, 188, 0.32)',
            maxWidth: 'min(360px, 88vw)',
          }}
        >
          <img
            src={resolveAssetUrl(content.finalSurprise.photo)}
            alt={content.finalSurprise.photoCaption || 'Our special memory together'}
            style={{
              width: '100%',
              aspectRatio: '1 / 1',
              objectFit: 'cover',
              objectPosition: 'center 22%',
              borderRadius: 16,
            }}
          />
          {content.finalSurprise.photoCaption && (
            <figcaption
              className="font-script"
              style={{
                marginTop: 10,
                fontSize: '1.65rem',
                color: '#F8DDE5',
              }}
            >
              {content.finalSurprise.photoCaption}
            </figcaption>
          )}
        </motion.figure>

        {/* Emotional Wish Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          style={{ maxWidth: 660 }}
        >
          <h1
            className="font-script"
            style={{
              margin: '0 0 10px',
              fontSize: 'clamp(2.4rem, 7vw, 4rem)',
              color: '#F8DDE5',
              lineHeight: 1.12,
            }}
          >
            {content.finalSurprise.wishLead}
          </h1>

          <p
            style={{
              margin: '0 0 14px',
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.22rem, 3vw, 1.7rem)',
              lineHeight: 1.45,
              color: '#FFFFFF',
            }}
          >
            {content.finalSurprise.wishMain}
          </p>

          <p
            style={{
              margin: 0,
              fontSize: 'clamp(0.98rem, 2vw, 1.08rem)',
              color: '#F8DDE5',
              opacity: 0.92,
            }}
          >
            {content.finalSurprise.wishClosing}
          </p>
        </motion.div>

        {!hugged ? (
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <motion.button
              type="button"
              className="btn btn-primary"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleHug}
              style={{
                padding: '15px 34px',
                fontSize: '1.05rem',
                background: 'linear-gradient(135deg, #F8DDE5 0%, #EFA9BC 55%, #C58B83 100%)',
                color: '#352132',
                boxShadow: '0 14px 36px rgba(239, 169, 188, 0.45)',
              }}
            >
              <Heart size={19} fill="#352132" aria-hidden="true" />
              <span>{content.finalSurprise.buttonText}</span>
            </motion.button>

            <button
              type="button"
              className="btn btn-ghost"
              style={{
                color: '#F8DDE5',
                borderColor: 'rgba(248, 221, 229, 0.4)',
              }}
              onClick={() => openAdmin('final')}
            >
              <Edit3 size={16} aria-hidden="true" />
              <span>Customize Final Page</span>
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55 }}
            style={{
              width: '100%',
              maxWidth: 620,
              padding: '28px 24px',
              borderRadius: 24,
              background: 'rgba(255, 248, 240, 0.14)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(248, 221, 229, 0.42)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
              <Heart size={34} fill="#EFA9BC" color="#FFF8F0" aria-hidden="true" />
            </div>

            <h2
              className="font-script"
              style={{
                margin: '0 0 10px',
                fontSize: '2.3rem',
                color: '#FFFFFF',
              }}
            >
              Happy Birthday, {content.general.girlfriendName || 'My Love'} ❤️
            </h2>

            <p style={{ margin: '0 0 20px', color: '#F8DDE5', fontSize: '1.02rem' }}>
              {content.finalSurprise.finalMessage}
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleHug}
              >
                <Heart size={15} />
                <span>Send Another Hug</span>
              </button>

              <Link to="/" className="btn btn-primary btn-sm">
                <Home size={15} />
                <span>Replay From Beginning</span>
              </Link>
            </div>
          </motion.div>
        )}

        <div style={{ width: '100%', maxWidth: 'var(--max-width)' }}>
          <PageTransitionNav hideNext />
        </div>
      </div>
    </section>
  );
}
