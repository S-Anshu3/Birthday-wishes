import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Settings, X } from 'lucide-react';
import { SITE_ROUTES } from '../data/routes';
import { useSite } from '../context/SiteContext';

export function Navbar() {
  const { content, openAdmin } = useSite();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  // Close mobile drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  // Close on Escape
  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className="site-navbar">
        <div className="site-navbar__inner">
          <NavLink to="/" className="site-brand" aria-label={content.general.siteTitle}>
            <Heart size={20} fill="#EFA9BC" color="#C58B83" aria-hidden="true" />
            <span>For {content.general.girlfriendName || 'You'}</span>
          </NavLink>

          <nav aria-label="Main navigation">
            <ul className="site-nav-links">
              {SITE_ROUTES.map((route) => (
                <li key={route.path}>
                  <NavLink
                    to={route.path}
                    end={route.path === '/'}
                    className={({ isActive }) =>
                      `site-nav-link ${isActive ? 'is-active' : ''}`
                    }
                  >
                    {route.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={() => openAdmin('general')}
              aria-label="Open customization and admin settings"
              title="Customize Website (Admin)"
            >
              <Settings size={18} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-toggle"
              onClick={() => setDrawerOpen((o) => !o)}
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
            >
              {drawerOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(47, 31, 44, 0.42)',
                backdropFilter: 'blur(4px)',
                zIndex: 48,
              }}
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              style={{
                position: 'fixed',
                top: 'var(--nav-height)',
                right: 0,
                bottom: 0,
                width: 'min(300px, 84vw)',
                background: 'rgba(255, 248, 240, 0.97)',
                backdropFilter: 'blur(20px)',
                borderLeft: '1px solid rgba(197, 139, 131, 0.3)',
                padding: '20px 18px 32px',
                zIndex: 49,
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                overflowY: 'auto',
              }}
            >
              <div
                style={{
                  fontSize: '0.76rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--rose-gold)',
                  padding: '0 10px 8px',
                }}
              >
                Chapters of Our World
              </div>

              {SITE_ROUTES.map((route) => (
                <NavLink
                  key={route.path}
                  to={route.path}
                  end={route.path === '/'}
                  style={({ isActive }) => ({
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    borderRadius: '14px',
                    fontWeight: isActive ? 600 : 500,
                    background: isActive
                      ? 'linear-gradient(135deg, rgba(239, 169, 188, 0.4), rgba(220, 210, 245, 0.5))'
                      : 'rgba(255, 255, 255, 0.55)',
                    color: 'var(--plum)',
                  })}
                >
                  <span>
                    {route.step}. {route.label}
                  </span>
                  <Heart size={14} color="#C58B83" aria-hidden="true" />
                </NavLink>
              ))}

              <button
                type="button"
                className="btn btn-secondary"
                style={{ marginTop: '14px' }}
                onClick={() => {
                  setDrawerOpen(false);
                  openAdmin('general');
                }}
              >
                <Settings size={16} aria-hidden="true" />
                <span>Customize Website</span>
              </button>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
