const STORAGE_KEY = 'options';

/**
 * Read the persisted options object (or return null).
 */
function readOptions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// ─── Tab Cloaking ──────────────────────────────────────────────────

/**
 * ckOff — apply tab cloak from saved options.
 * Sets document.title and the favicon link element.
 */
export function ckOff() {
  const opts = readOptions();
  if (!opts || !opts.cloakEnabled) return;

  const { tabName, tabIcon } = opts;
  if (tabName) document.title = tabName;

  if (tabIcon) {
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = tabIcon;
  }
}

// ─── Panic Key ─────────────────────────────────────────────────────

/**
 * panic — registers a keydown listener that navigates away
 * when the configured panic key is pressed.
 */
export function panic() {
  const opts = readOptions();
  if (!opts || !opts.panicKey) return;

  const handler = (e) => {
    if (e.key === opts.panicKey) {
      e.preventDefault();
      window.location.href = opts.panicUrl || 'https://www.google.com';
    }
  };

  window.addEventListener('keydown', handler);

  // Return a cleanup function for use in useEffect etc.
  return () => window.removeEventListener('keydown', handler);
}

// ─── Reset Instance ────────────────────────────────────────────────

/**
 * resetInstance — wipes localStorage, unregisters all service workers,
 * then hard‑reloads the page.
 */
export async function resetInstance() {
  // Clear stored state
  localStorage.clear();

  // Unregister every service worker
  if (navigator.serviceWorker) {
    const registrations = await navigator.serviceWorker.getRegistrations();
    await Promise.all(registrations.map((r) => r.unregister()));
  }

  // Hard reload
  location.reload();
}
