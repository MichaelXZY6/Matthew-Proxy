import clsx from 'clsx';
import { useOptions } from '/src/utils/optionsContext';
import SearchContainer from '/src/components/SearchContainer';
import QuickLinks from '/src/components/QuickLinks';
import Aurora from '/src/components/Aurora';
import Logo from '/src/components/Logo';
import theme from '/src/styles/theming.module.css';

const Home = () => {
  const { options } = useOptions();

  return (
    <div
      className={clsx(
        'flex flex-1 flex-col items-center justify-center gap-6 px-4 relative',
        theme[`theme-${options.theme || 'default'}`],
      )}
      style={{ backgroundColor: '#0a0f17' }}
    >
      <Aurora />
      <Logo />
      <SearchContainer />
      <QuickLinks />
    </div>
  );
};

export default Home;
