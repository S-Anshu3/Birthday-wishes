import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowRight, Cake, RotateCcw, Sparkles } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { PageTransitionNav } from '../components/PageTransitionNav';

const CANDLE_X = [108, 134, 160, 186, 212];

export default function Birthday() {
  const { content } = useSite();
  const prefersReducedMotion = useReducedMotion();
  const [wished, setWished] = useState(false);

  const handleMakeWish = () => {
    setWished(true);
    if (!prefersReducedMotion) {
      confetti({
        particleCount: 95,
        spread: 90,
        origin: { y: 0.58 },
        colors: ['#F8DDE5', '#EFA9BC', '#C58B83', '#DCD2F5', '#FFF8F0', '#FFD166'],
      });
      setTimeout(() => {
        confetti({
          particleCount: 55,
          angle: 60,
          spread: 60,
          origin: { x: 0.1, y: 0.7 },
          colors: ['#F8DDE5', '#EFA9BC', '#DCD2F5'],
        });
        confetti({
          particleCount: 55,
          angle: 120,
          spread: 60,
          origin: { x: 0.9, y: 0.7 },
          colors: ['#F8DDE5', '#C58B83', '#FFF8F0'],
        });
      }, 240);
    }
  };

  return (
    <section className="page-section" style={{ position: 'relative' }}>
      {/* Floating Balloons Decor */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '70px 0 auto 0',
            display: 'flex',
            justifyContent: 'space-between',
            pointerEvents: 'none',
            opacity: 0.78,
            padding: '0 4%',
          }}
        >
          <svg width="64" height="120" viewBox="0 0 64 120" className="balloon-float">
            <ellipse cx="32" cy="36" rx="24" ry="30" fill="#EFA9BC" />
            <ellipse cx="24" cy="24" rx="6" ry="10" fill="#FFFFFF" opacity="0.45" />
            <path d="M32 66 Q28 90 34 116" stroke="#C58B83" strokeWidth="2" fill="none" />
          </svg>
          <svg
            width="64"
            height="120"
            viewBox="0 0 64 120"
            className="balloon-float"
            style={{ animationDelay: '1.4s' }}
          >
            <ellipse cx="32" cy="36" rx="24" ry="30" fill="#DCD2F5" />
            <ellipse cx="24" cy="24" rx="6" ry="10" fill="#FFFFFF" opacity="0.5" />
            <path d="M32 66 Q38 90 30 116" stroke="#C58B83" strokeWidth="2" fill="none" />
          </svg>
        </div>
      )}

      <motion.header
        className="page-header"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      >
        <span className="page-eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          <span>Birthday Celebration</span>
        </span>

        <h1
          className="page-title"
          style={{
            textShadow: '0 4px 28px rgba(239, 169, 188, 0.6)',
          }}
        >
          {content.general.birthdayHeading}
        </h1>

        <p className="page-subtitle">{content.general.birthdayMessage}</p>
      </motion.header>

      {/* Interactive Birthday Cake Card */}
      <motion.div
        className="glass-card"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{
          maxWidth: 680,
          width: '100%',
          margin: '0 auto',
          padding: 'clamp(24px, 5vw, 44px)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
        }}
      >
        {/* Multi-Tier Cake SVG with Candles */}
        <div style={{ width: 'min(320px, 100%)' }}>
          <svg
            viewBox="0 0 320 260"
            role="img"
            aria-label={
              wished
                ? 'Birthday cake with blown out candles and gentle smoke'
                : 'Birthday cake with five glowing candles'
            }
          >
            {/* Cake Plate */}
            <ellipse cx="160" cy="236" rx="132" ry="16" fill="#C58B83" opacity="0.32" />
            <ellipse cx="160" cy="230" rx="124" ry="14" fill="#FFF8F0" stroke="#C58B83" strokeWidth="2" />

            {/* Bottom Tier */}
            <rect x="64" y="156" width="192" height="72" rx="18" fill="#F8DDE5" stroke="#EFA9BC" strokeWidth="2" />
            <path
              d="M64 176 Q88 194 112 176 T160 176 T208 176 T256 176 L256 158 Q256 156 240 156 L80 156 Q64 156 64 158 Z"
              fill="#FFF8F0"
            />
            <circle cx="96" cy="204" r="5" fill="#C58B83" opacity="0.7" />
            <circle cx="160" cy="204" r="5" fill="#C58B83" opacity="0.7" />
            <circle cx="224" cy="204" r="5" fill="#C58B83" opacity="0.7" />

            {/* Top Tier */}
            <rect x="92" y="102" width="136" height="58" rx="15" fill="#EFA9BC" stroke="#C58B83" strokeWidth="2" />
            <path
              d="M92 120 Q114 136 136 120 T180 120 T228 120 L228 104 Q228 102 214 102 L106 102 Q92 102 92 104 Z"
              fill="#FFF8F0"
            />

            {/* Candles & Flames */}
            {CANDLE_X.map((cx, i) => (
              <g key={cx}>
                <rect
                  x={cx - 4}
                  y="68"
                  width="8"
                  height="36"
                  rx="4"
                  fill={i % 2 === 0 ? '#FFF8F0' : '#DCD2F5'}
                  stroke="#C58B83"
                  strokeWidth="1.4"
                />
                <line x1={cx} y1="68" x2={cx} y2="62" stroke="#493344" strokeWidth="1.8" />

                {!wished ? (
                  <g className="candle-flame" style={{ animationDelay: `${i * 0.14}s` }}>
                    <ellipse cx={cx} cy="54" rx="8" ry="12" fill="#FFD166" opacity="0.35" />
                    <path
                      d={`M${cx} 42 C${cx + 6} 50 ${cx + 5} 61 ${cx} 61 C${cx - 5} 61 ${cx - 6} 50 ${cx} 42 Z`}
                      fill="#FF9F1C"
                    />
                    <path
                      d={`M${cx} 48 C${cx + 3} 53 ${cx + 2.5} 59 ${cx} 59 C${cx - 2.5} 59 ${cx - 3} 53 ${cx} 48 Z`}
                      fill="#FFF8F0"
                    />
                  </g>
                ) : (
                  <g className="candle-smoke">
                    <path
                      d={`M${cx} 60 Q${cx - 5} 48 ${cx + 3} 38 Q${cx + 7} 30 ${cx} 22`}
                      fill="none"
                      stroke="#DCD2F5"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </g>
                )}
              </g>
            ))}
          </svg>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleMakeWish}
            style={{ padding: '14px 30px', fontSize: '1rem' }}
          >
            <Cake size={18} aria-hidden="true" />
            <span>{wished ? 'Celebrate Again ✨' : content.general.wishButtonText}</span>
          </button>

          {wished && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setWished(false)}
            >
              <RotateCcw size={16} aria-hidden="true" />
              <span>Relight Candles</span>
            </button>
          )}
        </div>

        {/* Special Birthday Wish Reveal */}
        <AnimatePresence>
          {wished && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.45 }}
              style={{
                width: '100%',
                padding: '22px 24px',
                borderRadius: 20,
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(248, 221, 229, 0.72))',
                border: '1px solid rgba(197, 139, 131, 0.35)',
                boxShadow: '0 14px 30px rgba(73, 51, 68, 0.09)',
              }}
            >
              <h2
                style={{
                  margin: '0 0 8px',
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.35rem',
                  color: 'var(--plum)',
                }}
              >
                {content.general.specialWishTitle}
              </h2>
              <p style={{ margin: '0 0 18px', color: 'var(--plum-soft)' }}>
                {content.general.specialWishText}
              </p>

              <Link to="/memories" className="btn btn-primary">
                <span>Explore Our Memories</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <PageTransitionNav nextLabelOverride="Next: Our Beautiful Memories" />
    </section>
  );
}
