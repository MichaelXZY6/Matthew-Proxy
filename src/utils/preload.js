/**
 * Route‑component map used by the preloader.
 * Each key corresponds to a react‑router route path; each value
 * is a function that returns the dynamic import() of the page component.
 *
 * Add entries here as pages are created.
 */
const routeMap = {
  '/': () => import('/src/pages/Home.jsx'),
  '/search': () => import('/src/pages/Search.jsx'),
  '/apps': () => import('/src/pages/Apps.jsx'),
  '/games': () => import('/src/pages/Games.jsx'),
  '/player': () => import('/src/pages/Player.jsx'),
  '/settings': () => import('/src/pages/Settings.jsx'),
};

/**
 * preload(route)
 *
 * Trigger the lazy import for a route so the chunk is already in
 * the browser cache when the user navigates.
 *
 * @param {string} route — the path to preload (e.g. '/settings')
 */
export function preload(route) {
  const loader = routeMap[route];
  if (loader) {
    loader().catch(() => {
      // Silently ignore — the page will be fetched on demand anyway.
    });
  }
}

export default preload;
