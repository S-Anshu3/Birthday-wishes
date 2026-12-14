export const SITE_ROUTES = [
  { path: '/', label: 'Welcome', shortLabel: 'Welcome', step: 1 },
  { path: '/birthday', label: 'Birthday', shortLabel: 'Wish', step: 2 },
  { path: '/memories', label: 'Memories', shortLabel: 'Memories', step: 3 },
  { path: '/reasons', label: '10 Reasons', shortLabel: 'Reasons', step: 4 },
  { path: '/story', label: 'Our Story', shortLabel: 'Story', step: 5 },
  { path: '/letter', label: 'Love Letter', shortLabel: 'Letter', step: 6 },
  { path: '/surprise', label: 'Final Surprise', shortLabel: 'Surprise', step: 7 },
];

export function getRouteMeta(pathname) {
  const index = SITE_ROUTES.findIndex((r) => r.path === pathname);
  const safeIndex = index >= 0 ? index : 0;
  return {
    current: SITE_ROUTES[safeIndex],
    prev: safeIndex > 0 ? SITE_ROUTES[safeIndex - 1] : null,
    next: safeIndex < SITE_ROUTES.length - 1 ? SITE_ROUTES[safeIndex + 1] : null,
    total: SITE_ROUTES.length,
    percent: Math.round(((safeIndex + 1) / SITE_ROUTES.length) * 100),
  };
}
