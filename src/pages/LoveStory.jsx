import React from 'react';
import { motion } from 'framer-motion';
import { BookHeart, Edit3, Heart } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { resolveAssetUrl } from '../data/defaultContent';
import { PageTransitionNav } from '../components/PageTransitionNav';

export default function LoveStory() {
  const { content, openAdmin } = useSite();
  const milestones = content.story || [];

  return (
    <section className="page-section">
      <motion.header
        className="page-header"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="page-eyebrow">
          <BookHeart size={14} aria-hidden="true" />
          <span>Our Timeline</span>
        </span>

        <h1 className="page-title">{content.storyHeading}</h1>

        <p className="page-subtitle">
          Every chapter brought us closer, and my favorite pages are still waiting ahead of us.
        </p>

        <div style={{ marginTop: 16 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => openAdmin('story')}
          >
            <Edit3 size={15} aria-hidden="true" />
            <span>Add or Edit Milestones</span>
          </button>
        </div>
      </motion.header>

      <div className="timeline">
        <motion.div
          className="timeline__line"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />

        {milestones.map((item, idx) => {
          const sideClass = idx % 2 === 0 ? 'is-left' : 'is-right';

          return (
            <motion.article
              key={item.id}
              className={`timeline__item ${sideClass}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: 0.06 }}
            >
              <div className="timeline__dot" aria-hidden="true">
                <Heart size={15} fill="#FFFFFF" color="#FFFFFF" />
              </div>

              <div className="glass-card timeline__card">
                {item.date && (
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '4px 12px',
                      borderRadius: 999,
                      background: 'rgba(248, 221, 229, 0.72)',
                      color: 'var(--plum)',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      marginBottom: 10,
                    }}
                  >
                    {item.date}
                  </span>
                )}

                <h2
                  style={{
                    margin: '0 0 8px',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.28rem',
                    color: 'var(--plum)',
                  }}
                >
                  {item.title}
                </h2>

                <p style={{ margin: 0, color: 'var(--plum-soft)', fontSize: '0.95rem' }}>
                  {item.description}
                </p>

                {item.image && (
                  <div
                    style={{
                      marginTop: 14,
                      borderRadius: 14,
                      overflow: 'hidden',
                      border: '1px solid rgba(197, 139, 131, 0.28)',
                    }}
                  >
                    <img
                      src={resolveAssetUrl(item.image)}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: '100%',
                        maxHeight: 230,
                        objectFit: 'cover',
                      }}
                    />
                  </div>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      <PageTransitionNav />
    </section>
  );
}
