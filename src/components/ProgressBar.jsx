import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getRouteMeta } from '../data/routes';

export function ProgressBar() {
  const { pathname } = useLocation();
  const { current, total, percent } = getRouteMeta(pathname);

  return (
    <>
      <div className="progress-strip" aria-hidden="true">
        <div className="progress-strip__track">
          <motion.div
            className="progress-strip__fill"
            initial={false}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
      <div className="progress-pill" aria-label={`Page ${current.step} of ${total}: ${current.label}`}>
        Chapter {current.step} of {total} · {current.label}
      </div>
    </>
  );
}
