import clsx from 'clsx';
import { useOptions } from '/src/utils/optionsContext';
import { memo, useMemo } from 'react';

const Logo = memo(({ options, action, width, height }) => {
  const { options: op } = useOptions();

  const imgStyle = useMemo(() => {
    const dimensions = {
      width: width || 48,
      height: height || 48,
    };
    return { ...dimensions, borderRadius: '50%', objectFit: 'cover' };
  }, [width, height]);

  const className = useMemo(
    () =>
      clsx(
        options,
        action && 'cursor-pointer duration-300 ease-out hover:scale-[1.05]',
        'select-none flex flex-col items-center gap-2',
      ),
    [options, action],
  );

  return (
    <div className={className} id="btn-logo" onClick={action}>
      <img
        src="/logo.png"
        draggable="false"
        alt="logo"
        style={imgStyle}
      />
      <span
        style={{
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: '0.5px',
          color: '#fff',
          textShadow: '0 2px 8px rgba(0,0,0,0.3)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        Matthew Proxy
      </span>
    </div>
  );
});

Logo.displayName = 'Logo';
export default Logo;
