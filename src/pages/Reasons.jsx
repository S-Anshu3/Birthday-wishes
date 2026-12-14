import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Edit3, Heart, RotateCcw, Sparkles } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { PageTransitionNav } from '../components/PageTransitionNav';

export default function Reasons() {
  const { content, openAdmin } = useSite();
  const [flippedIds, setFlippedIds] = useState({});

  const reasons = content.reasons || [];

  const toggleCard = (id) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const revealAll = () => {
    const next = {};
    for (const r of reasons) next[r.id] = true;
    setFlippedIds(next);
  };

  const resetAll = () => {
    setFlippedIds({});
  };

  return (
    <section className="page-section">
      <motion.header
        className="page-header"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="page-eyebrow">
          <Heart size={14} fill="#EFA9BC" color="#C58B83" aria-hidden="true" />
          <span>From My Heart</span>
        </span>

        <h1 className="page-title">{content.reasonsHeading}</h1>

        <p className="page-subtitle">
          Tap or click any card to flip it over and read the little message hidden inside.
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 10,
            flexWrap: 'wrap',
            marginTop: 18,
          }}
        >
          <button type="button" className="btn btn-secondary btn-sm" onClick={revealAll}>
            <Sparkles size={15} aria-hidden="true" />
            <span>Reveal All</span>
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={resetAll}>
            <RotateCcw size={15} aria-hidden="true" />
            <span>Flip Back</span>
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => openAdmin('reasons')}
          >
            <Edit3 size={15} aria-hidden="true" />
            <span>Edit Reasons</span>
          </button>
        </div>
      </motion.header>

      <div className="reasons-grid">
        {reasons.map((reason, index) => {
          const isFlipped = Boolean(flippedIds[reason.id]);

          return (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.36, delay: Math.min(index * 0.04, 0.25) }}
            >
              <button
                type="button"
                className={`flip-card ${isFlipped ? 'is-flipped' : ''}`}
                onClick={() => toggleCard(reason.id)}
                aria-pressed={isFlipped}
                aria-label={`Reason ${index + 1}: ${reason.title}. ${
                  isFlipped ? reason.message : 'Activate to reveal romantic message.'
                }`}
              >
                <div className="flip-card__inner">
                  {/* Front */}
                  <div className="flip-card__face flip-card__front">
                    <span
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.9)',
                        display: 'grid',
                        placeItems: 'center',
                        marginBottom: 12,
                        boxShadow: '0 6px 18px rgba(197, 139, 131, 0.25)',
                      }}
                    >
                      <Heart size={22} fill="#EFA9BC" color="#C58B83" aria-hidden="true" />
                    </span>

                    <div
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--rose-gold)',
                        marginBottom: 6,
                      }}
                    >
                      Reason #{index + 1}
                    </div>

                    <h2
                      style={{
                        margin: 0,
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.22rem',
                        color: 'var(--plum)',
                      }}
                    >
                      {reason.title}
                    </h2>

                    <span
                      style={{
                        marginTop: 12,
                        fontSize: '0.78rem',
                        color: 'var(--plum-soft)',
                      }}
                    >
                      Tap to reveal ❤️
                    </span>
                  </div>

                  {/* Back */}
                  <div className="flip-card__face flip-card__back">
                    <Heart
                      size={20}
                      fill="#F8DDE5"
                      color="#F8DDE5"
                      style={{ marginBottom: 10 }}
                      aria-hidden="true"
                    />
                    <p
                      style={{
                        margin: 0,
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.05rem',
                        lineHeight: 1.65,
                      }}
                    >
                      {reason.message}
                    </p>
                    <span
                      style={{
                        marginTop: 12,
                        fontSize: '0.76rem',
                        opacity: 0.78,
                      }}
                    >
                      Tap to flip back
                    </span>
                  </div>
                </div>
              </button>
            </motion.div>
          );
        })}
      </div>

      <PageTransitionNav />
    </section>
  );
}
