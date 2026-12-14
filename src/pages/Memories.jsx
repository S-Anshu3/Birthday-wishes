import React from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { PhotoGallery } from '../components/PhotoGallery';
import { PageTransitionNav } from '../components/PageTransitionNav';

export default function Memories() {
  return (
    <section className="page-section">
      <motion.header
        className="page-header"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="page-eyebrow">
          <Camera size={14} aria-hidden="true" />
          <span>Polaroid Keepsakes</span>
        </span>
        <h1 className="page-title">Our Beautiful Memories</h1>
        <p className="page-subtitle">
          Every smile, quiet evening, and adventure we share deserves a special place in this little
          world.
        </p>
      </motion.header>

      <PhotoGallery />

      <PageTransitionNav />
    </section>
  );
}
