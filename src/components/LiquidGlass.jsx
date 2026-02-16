import { useRef, useState, useCallback, useEffect, useId, useMemo, memo, createElement } from 'react';
import clsx from 'clsx';
import { ShaderDisplacementGenerator, fragmentShaders } from './liquid-glass/shader-utils';
import { displacementMap } from './liquid-glass/utils';

/* ------------------------------------------------------------------ */
/*  Feature detection                                                  */
/* ------------------------------------------------------------------ */
const supportsBackdrop =
  typeof CSS !== 'undefined' && CSS.supports?.('backdrop-filter', 'blur(1px)');
const isFirefox =
  typeof navigator !== 'undefined' && navigator.userAgent.toLowerCase().includes('firefox');

/* ------------------------------------------------------------------ */
/*  Shader displacement map generator (cached per size)                */
/* ------------------------------------------------------------------ */
const shaderMapCache = new Map();
function getShaderMap(w, h) {
  if (w < 1 || h < 1) return '';
  const key = `${w}x${h}`;
  if (shaderMapCache.has(key)) return shaderMapCache.get(key);
  const gen = new ShaderDisplacementGenerator({
    width: w,
    height: h,
    fragment: fragmentShaders.liquidGlass,
  });
  const url = gen.updateShader();
  gen.destroy();
  shaderMapCache.set(key, url);
  return url;
}

/* ------------------------------------------------------------------ */
/*  GlassFilter — SVG filter with feImage displacement + aberration    */
/* ------------------------------------------------------------------ */
const GlassFilter = ({ id, displacementScale, aberrationIntensity, width, height, mapUrl }) => {
  // Don't render filter if dimensions are invalid
  if (!width || !height || !mapUrl) return null;

  return (
    <svg
      style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none', overflow: 'hidden' }}
      aria-hidden="true"
    >
      <defs>
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
          {/* Load displacement map as feImage */}
          <feImage
            x="0" y="0" width="100%" height="100%"
            result="DISPLACEMENT_MAP"
            href={mapUrl}
            preserveAspectRatio="xMidYMid slice"
          />

          {/* Edge mask from displacement map */}
          <feColorMatrix
            in="DISPLACEMENT_MAP"
            type="matrix"
            values="0.3 0.3 0.3 0 0  0.3 0.3 0.3 0 0  0.3 0.3 0.3 0 0  0 0 0 1 0"
            result="EDGE_INTENSITY"
          />
          <feComponentTransfer in="EDGE_INTENSITY" result="EDGE_MASK">
            <feFuncA type="discrete" tableValues={`0 ${aberrationIntensity * 0.05} 1`} />
          </feComponentTransfer>

          {/* Undisplaced original for center */}
          <feOffset in="SourceGraphic" dx="0" dy="0" result="CENTER_ORIGINAL" />

          {/* Red channel displacement */}
          <feDisplacementMap
            in="SourceGraphic" in2="DISPLACEMENT_MAP"
            scale={displacementScale}
            xChannelSelector="R" yChannelSelector="G"
            result="RED_DISPLACED"
          />
          <feColorMatrix
            in="RED_DISPLACED" type="matrix"
            values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
            result="RED_CHANNEL"
          />

          {/* Green channel displacement */}
          <feDisplacementMap
            in="SourceGraphic" in2="DISPLACEMENT_MAP"
            scale={displacementScale - aberrationIntensity * 0.05}
            xChannelSelector="R" yChannelSelector="G"
            result="GREEN_DISPLACED"
          />
          <feColorMatrix
            in="GREEN_DISPLACED" type="matrix"
            values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
            result="GREEN_CHANNEL"
          />

          {/* Blue channel displacement */}
          <feDisplacementMap
            in="SourceGraphic" in2="DISPLACEMENT_MAP"
            scale={displacementScale - aberrationIntensity * 0.1}
            xChannelSelector="R" yChannelSelector="G"
            result="BLUE_DISPLACED"
          />
          <feColorMatrix
            in="BLUE_DISPLACED" type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
            result="BLUE_CHANNEL"
          />

          {/* Combine RGB with screen blend */}
          <feBlend in="GREEN_CHANNEL" in2="BLUE_CHANNEL" mode="screen" result="GB_COMBINED" />
          <feBlend in="RED_CHANNEL" in2="GB_COMBINED" mode="screen" result="RGB_COMBINED" />

          {/* Soften aberration */}
          <feGaussianBlur in="RGB_COMBINED" stdDeviation={Math.max(0.1, 0.5 - aberrationIntensity * 0.1)} result="ABERRATED_BLURRED" />

          {/* Apply edge mask — aberration only at edges */}
          <feComposite in="ABERRATED_BLURRED" in2="EDGE_MASK" operator="in" result="EDGE_ABERRATION" />

          {/* Inverted mask for clean center */}
          <feComponentTransfer in="EDGE_MASK" result="INVERTED_MASK">
            <feFuncA type="table" tableValues="1 0" />
          </feComponentTransfer>
          <feComposite in="CENTER_ORIGINAL" in2="INVERTED_MASK" operator="in" result="CENTER_CLEAN" />

          {/* Final composite: edge aberration over clean center */}
          <feComposite in="EDGE_ABERRATION" in2="CENTER_CLEAN" operator="over" />
        </filter>
      </defs>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/*  LiquidGlass — main component                                      */
/* ------------------------------------------------------------------ */
const LiquidGlass = memo(function LiquidGlass({
  /* SVG filter intensity */
  d: displacementScale = 70,
  /* backdrop-filter */
  blur: blurAmount = 0.0625,
  sat: saturation = 140,
  /* chromatic aberration */
  aberr: aberrationIntensity = 2,
  /* spring physics */
  elastic: elasticity = 0.15,
  /* styling */
  corner: cornerRadius = 999,
  padding,
  className,
  style: externalStyle,
  onClick,
  onContextMenu,
  /* polymorphic tag */
  as = 'div',
  /* perf */
  noFilter = false,
  /* displacement map mode */
  mode = 'standard',
  /* passthrough */
  children,
  id,
  ...rest
}) {
  const glassRef = useRef(null);
  const filterId = useId();

  /* ---- state ---- */
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [glassSize, setGlassSize] = useState({ width: 0, height: 0 });
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  /* ---- size tracking ---- */
  useEffect(() => {
    const el = glassRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (w > 0 && h > 0) {
        setGlassSize((prev) => (prev.width === w && prev.height === h ? prev : { width: w, height: h }));
      }
    };

    // Use ResizeObserver for accurate initial + resize tracking
    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(update);
      ro.observe(el);
    } else {
      update();
      window.addEventListener('resize', update);
    }

    return () => {
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', update);
    };
  }, []);

  /* ---- displacement map URL ---- */
  const mapUrl = useMemo(() => {
    if (noFilter || isFirefox) return '';
    if (glassSize.width < 1 || glassSize.height < 1) return '';
    if (mode === 'shader') return getShaderMap(glassSize.width, glassSize.height);
    return displacementMap;
  }, [noFilter, mode, glassSize.width, glassSize.height]);

  /* ---- whether to use SVG filter ---- */
  const useFilter = !noFilter && !isFirefox && glassSize.width > 0 && glassSize.height > 0;

  /* ---- Clamp displacement scale based on element size ---- */
  const clampedDisplacement = useMemo(() => {
    const minDim = Math.min(glassSize.width, glassSize.height);
    // Don't let displacement exceed ~15% of the smallest dimension
    const maxD = Math.max(2, minDim * 0.15);
    return Math.min(displacementScale, maxD);
  }, [displacementScale, glassSize]);

  /* ---- mouse handlers ---- */
  const handleMouseMove = useCallback((e) => {
    const el = glassRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setMouseOffset({
      x: ((e.clientX - cx) / rect.width) * 100,
      y: ((e.clientY - cy) / rect.height) * 100,
    });
  }, []);

  const handleMouseEnter = useCallback(() => setHovered(true), []);
  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    setPressed(false);
    setMouseOffset({ x: 0, y: 0 });
  }, []);
  const handleMouseDown = useCallback(() => setPressed(true), []);
  const handleMouseUp = useCallback(() => setPressed(false), []);

  /* ---- subtle press scale for clickable elements ---- */
  const pressScale = pressed && onClick ? 'scale(0.97)' : 'scale(1)';

  /* ---- backdrop style ---- */
  const backdropStyle = useMemo(() => ({
    position: 'absolute',
    inset: 0,
    borderRadius: `${cornerRadius}px`,
    ...(useFilter ? { filter: `url(#${CSS.escape(filterId)})` } : {}),
    ...(supportsBackdrop
      ? {
          backdropFilter: `blur(${(4 + blurAmount * 32)}px) saturate(${saturation}%)`,
          WebkitBackdropFilter: `blur(${(4 + blurAmount * 32)}px) saturate(${saturation}%)`,
        }
      : {}),
    pointerEvents: 'none',
  }), [useFilter, filterId, blurAmount, saturation, cornerRadius]);

  /* ---- container style ---- */
  const containerStyle = useMemo(() => ({
    position: 'relative',
    borderRadius: `${cornerRadius}px`,
    padding: padding || undefined,
    overflow: 'hidden',
    background: hovered
      ? 'var(--glass-hover-bg, rgba(255,255,255,0.06))'
      : 'var(--glass-bg, rgba(255,255,255,0.03))',
    transform: pressScale,
    transition: 'transform 0.15s ease-out, background 0.15s ease-out',
    willChange: pressed ? 'transform' : 'auto',
    ...externalStyle,
  }), [cornerRadius, padding, hovered, pressed, externalStyle, pressScale]);

  /* ---- border gradient style ---- */
  const borderStyle = useMemo(() => ({
    position: 'absolute',
    inset: 0,
    borderRadius: `${cornerRadius}px`,
    pointerEvents: 'none',
    mixBlendMode: 'screen',
    opacity: 0.2,
    padding: '1.5px',
    WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
    WebkitMaskComposite: 'xor',
    maskComposite: 'exclude',
    boxShadow: '0 0 0 0.5px rgba(255,255,255,0.5) inset, 0 1px 3px rgba(255,255,255,0.25) inset, 0 1px 4px rgba(0,0,0,0.35)',
    background: `linear-gradient(
      ${135 + mouseOffset.x * 1.2}deg,
      rgba(255,255,255,0.0) 0%,
      rgba(255,255,255,${0.12 + Math.abs(mouseOffset.x) * 0.008}) ${Math.max(10, 33 + mouseOffset.y * 0.3)}%,
      rgba(255,255,255,${0.4 + Math.abs(mouseOffset.x) * 0.012}) ${Math.min(90, 66 + mouseOffset.y * 0.4)}%,
      rgba(255,255,255,0.0) 100%
    )`,
  }), [cornerRadius, mouseOffset]);

  /* ---- hover glow ---- */
  const hoverGlowStyle = useMemo(() => {
    if (!onClick) return null;
    return {
      position: 'absolute',
      inset: 0,
      borderRadius: `${cornerRadius}px`,
      pointerEvents: 'none',
      transition: 'opacity 0.15s ease-out',
      opacity: pressed ? 0.5 : hovered ? 0.4 : 0,
      backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%)',
      mixBlendMode: 'overlay',
    };
  }, [onClick, cornerRadius, hovered, pressed]);

  return createElement(
    as,
    {
      ref: glassRef,
      id,
      className: clsx('liquid-glass', className),
      style: containerStyle,
      onMouseMove: handleMouseMove,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      onMouseDown: handleMouseDown,
      onMouseUp: handleMouseUp,
      onClick,
      onContextMenu,
      ...rest,
    },
    <>
      {/* SVG filter */}
      {useFilter && (
        <GlassFilter
          id={filterId}
          displacementScale={pressed ? clampedDisplacement * 0.5 : clampedDisplacement}
          aberrationIntensity={aberrationIntensity}
          width={glassSize.width}
          height={glassSize.height}
          mapUrl={mapUrl}
        />
      )}

      {/* Backdrop warp layer */}
      <span style={backdropStyle} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>

      {/* Dynamic border gradient */}
      <span style={borderStyle} />

      {/* Hover glow */}
      {hoverGlowStyle && <span style={hoverGlowStyle} />}
    </>,
  );
});

export default LiquidGlass;
