/**
 * Matthew Proxy — startup
 * Runs once at application boot (imported by main.jsx).
 * - Applies tab cloak (title / favicon) from persisted options
 * - Registers the panic-key listener
 * - Wires beforeunload gate when enabled
 */

import NProgress from 'nprogress';
import { ckOff, panic } from '/src/utils/utils.js';

NProgress.configure({ showSpinner: false, speed: 300 });

// Apply saved cloak on load
ckOff();

// Attach panic key listener
panic();

// Before-unload confirmation (if user enabled it)
const raw = localStorage.getItem('options');
if (raw) {
  try {
    const opts = JSON.parse(raw);
    if (opts.beforeUnload) {
      window.addEventListener('beforeunload', (e) => {
        e.preventDefault();
        e.returnValue = '';
      });
    }
  } catch {
    // ignore
  }
}
