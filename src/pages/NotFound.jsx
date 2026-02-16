import { Link } from 'react-router-dom';
import clsx from 'clsx';
import { useOptions } from '/src/utils/optionsContext';
import theme from '/src/styles/theming.module.css';

const NotFound = () => {
  const { options } = useOptions();

  return (
    <div
      className={clsx(
        'flex flex-1 flex-col items-center justify-center gap-4 px-4',
        theme[`theme-${options.theme || 'default'}`],
      )}
    >
      <h1 className="text-6xl font-bold text-white/80">404</h1>
      <p className="text-gray-400 text-lg">Page not found</p>
      <Link
        to="/"
        className="mt-4 px-6 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
      >
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
