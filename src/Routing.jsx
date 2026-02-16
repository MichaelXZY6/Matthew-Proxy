import { Routes, Route } from 'react-router-dom';
import Nav from '/src/layouts/Nav';
import lazyWrapper from '/src/lazyWrapper';

// Lazy-loaded pages
const Home = lazyWrapper(() => import('/src/pages/Home'));
const Search = lazyWrapper(() => import('/src/pages/Search'));
const Apps = lazyWrapper(() => import('/src/pages/Apps'));
const Games = lazyWrapper(() => import('/src/pages/Games'));
const Player = lazyWrapper(() => import('/src/pages/Player'));
const Settings = lazyWrapper(() => import('/src/pages/Settings'));
const NotFound = lazyWrapper(() => import('/src/pages/NotFound'));

const Routing = () => (
  <Routes>
    <Route element={<Nav />}>
      <Route path="/" element={<Home />} />
      <Route path="/apps" element={<Apps />} />
      <Route path="/games" element={<Games />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="*" element={<NotFound />} />
    </Route>
    {/* Full-screen routes (no nav) */}
    <Route path="/search" element={<Search />} />
    <Route path="/player" element={<Player />} />
  </Routes>
);

export default Routing;
