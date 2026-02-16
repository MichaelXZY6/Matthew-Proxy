import { Outlet } from 'react-router-dom';
import clsx from 'clsx';
import { useOptions } from '/src/utils/optionsContext';
import theme from '/src/styles/theming.module.css';

const Nav = () => {
  const { options } = useOptions();

  return (
    <div
      className={clsx(
        'flex flex-col h-full w-full',
        theme[`theme-${options.theme || 'default'}`],
      )}
      style={{ backgroundColor: 'var(--surface-bg, #0e1a28)' }}
    >
      <Outlet />
    </div>
  );
};

export default Nav;
