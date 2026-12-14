import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getRouteMeta } from '../data/routes';

export function PageTransitionNav({ nextLabelOverride, hideNext = false }) {
  const { pathname } = useLocation();
  const { prev, next } = getRouteMeta(pathname);

  if (!prev && (!next || hideNext)) return null;

  return (
    <nav className="page-nav-footer" aria-label="Chapter navigation">
      {prev ? (
        <Link to={prev.path} className="btn btn-secondary">
          <ArrowLeft size={17} aria-hidden="true" />
          <span>Previous: {prev.label}</span>
        </Link>
      ) : (
        <span />
      )}

      {next && !hideNext && (
        <Link to={next.path} className="btn btn-primary">
          <span>{nextLabelOverride || `Next: ${next.label}`}</span>
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
