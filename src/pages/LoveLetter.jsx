import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Edit3, Heart, Mail, MailOpen, Sparkles } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { PageTransitionNav } from '../components/PageTransitionNav';

export default function LoveLetter() {
  const { content, openAdmin } = useSite();
  const prefersReducedMotion = useReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const [instantMode, setInstantMode] = useState(false);

  const fullText = content.letter.body || '';

  useEffect(() => {
    if (!isOpen) {
      setTypedCount(0);
      return undefined;
    }

    if (prefersReducedMotion || instantMode) {
      setTypedCount(fullText.length);
      return undefined;
    }

    if (typedCount >= fullText.length) return undefined;

    const timer = setTimeout(() => {
      setTypedCount((c) => Math.min(fullText.length, c + 2));
    }, 24);

    return () => clearTimeout(timer);
  }, [fullText.length, instantMode, isOpen, prefersReducedMotion, typedCount]);

  const visibleText = fullText.slice(0, typedCount);
  const isFinishedTyping = typedCount >= fullText.length;

  return (
    <section className="page-section">
      <motion.header
        className="page-header"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="page-eyebrow">
          <Mail size={14} aria-hidden="true" />
          <span>Heartfelt Words</span>
        </span>

        <h1 className="page-title">{content.letter.heading}</h1>

        <p className="page-subtitle">
          Every word written gently for you—tap the envelope to break the seal.
        </p>

        <div style={{ marginTop: 14 }}>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => openAdmin('letter')}
          >
            <Edit3 size={15} aria-hidden="true" />
            <span>Edit Letter</span>
          </button>
        </div>
      </motion.header>

      <div className="envelope-stage">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed-envelope"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -16 }}
              transition={{ duration: 0.45 }}
              style={{
                width: 'min(480px, 100%)',
                padding: '38px 26px',
                borderRadius: 28,
                background: 'linear-gradient(155deg, #FFF8F0 0%, #F8DDE5 65%, #EFA9BC 100%)',
                border: '1px solid rgba(197, 139, 131, 0.45)',
                boxShadow: '0 24px 60px rgba(73, 51, 68, 0.18)',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Decorative Envelope Flap */}
              <svg
                viewBox="0 0 400 130"
                style={{ width: '100%', maxWidth: 360, margin: '0 auto 14px' }}
                aria-hidden="true"
              >
                <rect
                  x="12"
                  y="10"
                  width="376"
                  height="110"
                  rx="16"
                  fill="#FFF8F0"
                  stroke="#C58B83"
                  strokeWidth="2.5"
                />
                <path
                  d="M14 14 L200 84 L386 14"
                  fill="rgba(248, 221, 229, 0.55)"
                  stroke="#C58B83"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <circle cx="200" cy="78" r="22" fill="#C58B83" />
                <path
                  d="M200 88 C200 88 187 79 187 70 C187 65 191 61 196 61 C198 61 200 63 200 65 C200 63 202 61 204 61 C209 61 213 65 213 70 C213 79 200 88 200 88 Z"
                  fill="#FFF8F0"
                />
              </svg>

              <p
                className="font-script"
                style={{
                  margin: '0 0 18px',
                  fontSize: '2.1rem',
                  color: 'var(--plum)',
                }}
              >
                For {content.general.girlfriendName || 'My Love'}
              </p>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setIsOpen(true)}
                style={{ padding: '14px 32px' }}
              >
                <MailOpen size={18} aria-hidden="true" />
                <span>{content.letter.buttonText || 'Open My Letter'}</span>
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="opened-letter"
              className="letter-paper"
              initial={{ opacity: 0, y: 42, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Love letter"
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                  flexWrap: 'wrap',
                  marginBottom: 22,
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: 'var(--rose-gold)',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                  }}
                >
                  <Heart size={15} fill="#EFA9BC" color="#C58B83" aria-hidden="true" />
                  <span>Sealed With Love</span>
                </span>

                {!isFinishedTyping && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setInstantMode(true)}
                  >
                    <Sparkles size={14} aria-hidden="true" />
                    <span>Show Full Letter</span>
                  </button>
                )}
              </div>

              <p className="letter-paper__body">
                {visibleText}
                {!isFinishedTyping && (
                  <span
                    aria-hidden="true"
                    style={{
                      display: 'inline-block',
                      width: 2,
                      height: '1.1em',
                      background: 'var(--rose-gold)',
                      marginLeft: 3,
                      verticalAlign: 'text-bottom',
                    }}
                  />
                )}
              </p>

              {isFinishedTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  style={{
                    marginTop: 28,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 12,
                  }}
                >
                  <span
                    className="font-script"
                    style={{ fontSize: '2.15rem', color: 'var(--plum)' }}
                  >
                    {content.letter.signature}
                  </span>

                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      setIsOpen(false);
                      setInstantMode(false);
                    }}
                  >
                    Close Envelope
                  </button>
                </motion.div>
              )}
            </motion.article>
          )}
        </AnimatePresence>
      </div>

      <PageTransitionNav />
    </section>
  );
}
