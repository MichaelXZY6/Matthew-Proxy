import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import { useOptions } from '/src/utils/optionsContext';
import theme from '/src/styles/theming.module.css';
import apps from '/src/styles/apps.module.css';
import data from '/src/data/apps.json';
import LiquidGlass from '/src/components/LiquidGlass';

const AppsLayout = ({ type = 'apps' }) => {
  const { options } = useOptions();
  const navigate = useNavigate();
  const itemsPerPage = options.itemsPerPage ?? 20;
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const items = useMemo(() => {
    const raw = data[type];
    if (!raw) return [];
    // games is { Category: [...] }, apps is [...]
    const list = Array.isArray(raw)
      ? raw
      : Object.values(raw).flat();
    return list.filter((app) => !app.disabled);
  }, [type]);

  const filtered = useMemo(() => {
    if (!search.trim()) return items;
    const q = search.toLowerCase();
    return items.filter(
      (app) =>
        app.appName.toLowerCase().includes(q) || app.desc.toLowerCase().includes(q),
    );
  }, [items, search]);

  const totalPages =
    itemsPerPage === 0 ? 1 : Math.ceil(filtered.length / itemsPerPage);
  const visible =
    itemsPerPage === 0
      ? filtered
      : filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const handleClick = (app) => {
    if (type === 'games') {
      navigate('/player', { state: { app } });
    } else {
      navigate('/search', { state: { url: app.url } });
    }
  };

  const scroll = clsx(
    'scrollbar scrollbar-track-transparent scrollbar-thin',
    options?.type === 'dark' || !options?.type
      ? 'scrollbar-thumb-gray-600'
      : 'scrollbar-thumb-gray-500',
  );

  return (
    <div
      className={clsx(
        'flex-1 flex flex-col overflow-y-auto',
        theme[`theme-${options.theme || 'default'}`],
        scroll,
      )}
    >
      <div className="px-4 pt-4 pb-2">
        <LiquidGlass d={45} blur={0.06} corner={100} className="w-full max-w-md">
          <input
            type="text"
            placeholder={`Search ${type}...`}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full h-10 px-4 bg-transparent outline-none text-sm"
          />
        </LiquidGlass>
      </div>

      <div className={apps.grid}>
        {visible.map((app, i) => (
          <LiquidGlass
            key={`${app.appName}-${i}`}
            d={65}
            blur={0.06}
            sat={140}
            aberr={2}
            corner={16}
            className="flex flex-col items-center p-4 cursor-pointer text-inherit no-underline"
            onClick={() => handleClick(app)}
          >
            <img
              src={app.icon}
              alt={app.appName}
              className={apps.cardImage}
              onError={(e) => {
                e.target.style.display = 'none';
              }}
              loading="lazy"
            />
            <span className={apps.cardTitle}>{app.appName}</span>
          </LiquidGlass>
        ))}
      </div>

      {totalPages > 1 && (
        <div className={apps.paginator}>
          <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
            Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              className={page === i + 1 ? 'active' : ''}
              onClick={() => setPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button disabled={page >= totalPages} onClick={() => setPage(page + 1)}>
            Next
          </button>
        </div>
      )}

      {visible.length === 0 && (
        <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
          No {type} found.
        </div>
      )}
    </div>
  );
};

export default AppsLayout;
