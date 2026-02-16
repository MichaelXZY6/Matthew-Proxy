import { useLocation, Navigate } from 'react-router-dom';
import { useOptions } from '/src/utils/optionsContext';
import Loader from '/src/components/player/Loader';
import Breadcrumb from '/src/components/player/Breadcrumb';
import clsx from 'clsx';
import theme from '/src/styles/theming.module.css';

const Player = () => {
  const location = useLocation();
  const { options } = useOptions();
  const app = location.state?.app;

  if (!app) return <Navigate to="/games" replace />;

  return (
    <div
      className={clsx(
        'flex flex-col flex-1 gap-2 p-2 overflow-hidden',
        theme[`theme-${options.theme || 'default'}`],
      )}
    >
      <Breadcrumb theme={options.theme} name={app.appName} />
      <Loader theme={options.theme} app={app} />
    </div>
  );
};

export default Player;
