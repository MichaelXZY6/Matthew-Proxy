import { Suspense, lazy } from 'react';
import NProgress from 'nprogress';
import { useEffect, useState } from 'react';

/**
 * A small wrapper that shows NProgress while a lazy component loads.
 */
function LazyFallback() {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    NProgress.start();
    setStarted(true);
    return () => {
      NProgress.done();
    };
  }, []);

  return null;
}

/**
 * Wraps React.lazy() with a Suspense boundary + NProgress bar.
 * Usage:
 *   const Home = lazyWrapper(() => import('./pages/Home'));
 */
export default function lazyWrapper(importFn) {
  const LazyComponent = lazy(importFn);

  function WrappedComponent(props) {
    return (
      <Suspense fallback={<LazyFallback />}>
        <LazyComponent {...props} />
      </Suspense>
    );
  }

  WrappedComponent.displayName = `Lazy(${LazyComponent.displayName || 'Component'})`;
  return WrappedComponent;
}
