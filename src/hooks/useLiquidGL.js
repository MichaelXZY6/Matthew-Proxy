import { useEffect, useRef } from 'react';

/**
 * React hook to apply liquidGL glass effect to an element.
 * Follows the same pattern as the liquidGL demos.
 *
 * IMPORTANT: The parent positioned ancestor of the target element determines
 * the canvas z-index via effectiveZ(). Ensure the parent z-index is higher
 * than Aurora (z-1) so the glass effect is visible. Child content should use
 * z-index:3 + pointer-events:auto to render above the canvas.
 *
 * @param {object} options - liquidGL options (refraction, bevelDepth, frost, etc.)
 * @returns {React.RefObject} ref to attach to the target element
 */
export default function useLiquidGL(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window.liquidGL !== 'function') return;

    // Give the element a unique class for liquidGL targeting
    const id = 'lgl-' + Math.random().toString(36).slice(2, 9);
    el.classList.add(id);

    // Wait for DOM paint + html2canvas to be ready
    const timer = setTimeout(() => {
      try {
        window.liquidGL({
          target: '.' + id,
          snapshot: 'body',
          resolution: 2.0,
          refraction: 0.06,
          bevelDepth: 0.052,
          bevelWidth: 0.211,
          frost: 0.6,
          shadow: true,
          specular: true,
          reveal: 'fade',
          tilt: false,
          tiltFactor: 5,
          magnify: 1,
          ...options,
        });
      } catch (e) {
        console.warn('liquidGL init failed:', e);
      }
    }, 800);

    return () => {
      clearTimeout(timer);
      el.classList.remove(id);
    };
  }, []);

  return ref;
}
