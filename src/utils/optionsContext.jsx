import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { themeConfig, searchConfig, prConfig, meta, designConfig, appsPerPageConfig, navScaleConfig } from '/src/utils/config.js';

const STORAGE_KEY = 'options';

/**
 * Build the initial / default options object.
 * Each value comes from the first entry in its config array.
 */
function defaults() {
  const theme = themeConfig[0].value;
  const search = searchConfig[0].value;
  const proxy = prConfig[0].value;
  const cloak = meta[0].value;
  const design = designConfig[0].value;
  const appsPerPage = appsPerPageConfig[1].value; // "20" default
  const navScale = navScaleConfig[1].value; // "Default"

  return {
    // Theme CSS variable overrides
    ...theme,
    // Search engine
    ...search,
    // Proxy engine
    ...proxy,
    // Tab cloak
    ...cloak,
    // Background design
    ...design,
    // Pagination
    ...appsPerPage,
    // Nav scale
    ...navScale,
    // User preferences
    wispUrl: '',
    panicKey: '',
    panicUrl: 'https://www.google.com',
    openInNewTab: false,
    cloakEnabled: false,
  };
}

function loadOptions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const stored = JSON.parse(raw);
      // Force default engine if user hasn't explicitly changed it
      if (!stored._engineSet) {
        delete stored.engine;
        delete stored.engineName;
        delete stored.engineIcon;
      }
      return { ...defaults(), ...stored };
    }
  } catch {
    // corrupted — fall through
  }
  return defaults();
}

function saveOptions(opts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(opts));
  } catch {
    // quota exceeded — silently ignore
  }
}

const OptionsContext = createContext(null);

export function OptionsProvider({ children }) {
  const [options, setOptions] = useState(loadOptions);

  const updateOption = useCallback((partial) => {
    setOptions((prev) => {
      const next = { ...prev, ...partial };
      saveOptions(next);
      return next;
    });
  }, []);

  const value = useMemo(() => ({ options, updateOption }), [options, updateOption]);

  return (
    <OptionsContext.Provider value={value}>
      {children}
    </OptionsContext.Provider>
  );
}

/**
 * Convenience hook — returns { options, updateOption }.
 */
export function useOptions() {
  const ctx = useContext(OptionsContext);
  if (!ctx) {
    throw new Error('useOptions() must be used inside <OptionsProvider>');
  }
  return ctx;
}

export default OptionsContext;
