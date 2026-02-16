/**
 * Matthew Proxy — configuration arrays
 * Mirrors the DogeUB v5 config shape so every <Dropdown> and
 * settings component can consume the same { option, value } pattern.
 */

// ─── Tab‑Cloaking Meta ─────────────────────────────────────────────
export const meta = [
  {
    option: 'Matthew Proxy',
    value: {
      tabName: 'Matthew Proxy',
      tabIcon: '/icon.svg',
    },
  },
  {
    option: 'Google',
    value: {
      tabName: 'Google',
      tabIcon: 'https://www.google.com/favicon.ico',
    },
  },
  {
    option: 'Wikipedia',
    value: {
      tabName: 'Wikipedia',
      tabIcon: 'https://en.wikipedia.org/static/favicon/wikipedia.ico',
    },
  },
  {
    option: 'Google Drive',
    value: {
      tabName: 'Google Drive',
      tabIcon: 'https://ssl.gstatic.com/images/branding/product/2x/drive_2020q4_48dp.png',
    },
  },
  {
    option: 'Canvas',
    value: {
      tabName: 'Dashboard',
      tabIcon: 'https://du11hjcvx0uqb.cloudfront.net/dist/images/favicon-e10d657a73.ico',
    },
  },
  {
    option: 'Schoology',
    value: {
      tabName: 'Home | Schoology',
      tabIcon: 'https://asset-cdn.schoology.com/sites/all/themes/flavor/favicon.ico',
    },
  },
  {
    option: 'Clever',
    value: {
      tabName: 'Clever | Portal',
      tabIcon: 'https://assets.clever.com/resource/icons/favicon-32.png',
    },
  },
];

// ─── Theme Configurations ──────────────────────────────────────────
export const themeConfig = [
  {
    option: 'Midnight',
    value: {
      theme: 'theme-midnight',
      themeName: 'Midnight',
      type: 'dark',
      tabBarColor: '#0f0f14',
      tabColor: '#18181f',
      tabOutline: '#2a2a35',
      barColor: '#12121a',
      omninputColor: '#1e1e28',
      menuColor: '#14141c',
      siteTextColor: '#e2e2e8',
      glowWrapperColor: 'rgba(90, 80, 220, 0.12)',
      navItemActive: '#5a50dc',
      switchEnabledColor: '#5a50dc',
      switchColor: '#3a3a48',
      settingsContainerColor: '#14141c',
      settingsDropdownColor: '#1e1e28',
      quickModalBgColor: 'rgba(10, 10, 16, 0.85)',
    },
  },
  {
    option: 'Mocha',
    value: {
      theme: 'theme-mocha',
      themeName: 'Mocha',
      type: 'dark',
      tabBarColor: '#1e1b2e',
      tabColor: '#28243a',
      tabOutline: '#3b3655',
      barColor: '#211e30',
      omninputColor: '#2d2944',
      menuColor: '#241f36',
      siteTextColor: '#d9d5ec',
      glowWrapperColor: 'rgba(180, 140, 255, 0.10)',
      navItemActive: '#b48cff',
      switchEnabledColor: '#b48cff',
      switchColor: '#3b3655',
      settingsContainerColor: '#241f36',
      settingsDropdownColor: '#2d2944',
      quickModalBgColor: 'rgba(20, 18, 32, 0.85)',
    },
  },
  {
    option: 'Forest',
    value: {
      theme: 'theme-forest',
      themeName: 'Forest',
      type: 'dark',
      tabBarColor: '#0f1a14',
      tabColor: '#15231b',
      tabOutline: '#243d2e',
      barColor: '#111d16',
      omninputColor: '#1a2b21',
      menuColor: '#121e17',
      siteTextColor: '#cce5d5',
      glowWrapperColor: 'rgba(70, 200, 120, 0.10)',
      navItemActive: '#46c878',
      switchEnabledColor: '#46c878',
      switchColor: '#2a4033',
      settingsContainerColor: '#121e17',
      settingsDropdownColor: '#1a2b21',
      quickModalBgColor: 'rgba(8, 14, 10, 0.85)',
    },
  },
  {
    option: 'Dark',
    value: {
      theme: 'theme-dark',
      themeName: 'Dark',
      type: 'dark',
      tabBarColor: '#111111',
      tabColor: '#1a1a1a',
      tabOutline: '#2e2e2e',
      barColor: '#141414',
      omninputColor: '#222222',
      menuColor: '#161616',
      siteTextColor: '#e0e0e0',
      glowWrapperColor: 'rgba(255, 255, 255, 0.04)',
      navItemActive: '#ffffff',
      switchEnabledColor: '#ffffff',
      switchColor: '#3a3a3a',
      settingsContainerColor: '#161616',
      settingsDropdownColor: '#222222',
      quickModalBgColor: 'rgba(8, 8, 8, 0.85)',
    },
  },
  {
    option: 'Stellar',
    value: {
      theme: 'theme-stellar',
      themeName: 'Stellar',
      type: 'dark',
      tabBarColor: '#0d1525',
      tabColor: '#132035',
      tabOutline: '#1f3455',
      barColor: '#0f1828',
      omninputColor: '#182640',
      menuColor: '#101b2b',
      siteTextColor: '#cddcf0',
      glowWrapperColor: 'rgba(80, 160, 255, 0.10)',
      navItemActive: '#50a0ff',
      switchEnabledColor: '#50a0ff',
      switchColor: '#1f3455',
      settingsContainerColor: '#101b2b',
      settingsDropdownColor: '#182640',
      quickModalBgColor: 'rgba(6, 12, 22, 0.85)',
    },
  },
  {
    option: 'Light',
    value: {
      theme: 'theme-light',
      themeName: 'Light',
      type: 'light',
      tabBarColor: '#f2f2f5',
      tabColor: '#ffffff',
      tabOutline: '#d8d8e0',
      barColor: '#eaeaef',
      omninputColor: '#ffffff',
      menuColor: '#f5f5f8',
      siteTextColor: '#1a1a2e',
      glowWrapperColor: 'rgba(90, 80, 220, 0.06)',
      navItemActive: '#5a50dc',
      switchEnabledColor: '#5a50dc',
      switchColor: '#c8c8d0',
      settingsContainerColor: '#f5f5f8',
      settingsDropdownColor: '#ffffff',
      quickModalBgColor: 'rgba(230, 230, 240, 0.90)',
    },
  },
  {
    option: 'Paper',
    value: {
      theme: 'theme-paper',
      themeName: 'Paper',
      type: 'light',
      tabBarColor: '#f8f4ec',
      tabColor: '#fffdf7',
      tabOutline: '#e0d8c8',
      barColor: '#f0ecdf',
      omninputColor: '#fffdf7',
      menuColor: '#f5f0e5',
      siteTextColor: '#2a2520',
      glowWrapperColor: 'rgba(160, 120, 60, 0.06)',
      navItemActive: '#a0783c',
      switchEnabledColor: '#a0783c',
      switchColor: '#d0c8b8',
      settingsContainerColor: '#f5f0e5',
      settingsDropdownColor: '#fffdf7',
      quickModalBgColor: 'rgba(240, 235, 220, 0.90)',
    },
  },
];

// ─── Search Engine Configurations ──────────────────────────────────
export const searchConfig = [
  {
    option: 'Bing',
    value: {
      engine: 'https://www.bing.com/search?q=',
      engineName: 'Bing',
      engineIcon: 'https://www.bing.com/sa/simg/favicon-trans-bg-blue-mg.ico',
    },
  },
  {
    option: 'Google',
    value: {
      engine: 'https://www.google.com/search?q=',
      engineName: 'Google',
      engineIcon: 'https://www.google.com/favicon.ico',
    },
  },
  {
    option: 'DuckDuckGo',
    value: {
      engine: 'https://duckduckgo.com/?q=',
      engineName: 'DuckDuckGo',
      engineIcon: 'https://duckduckgo.com/favicon.ico',
    },
  },
  {
    option: 'Yahoo',
    value: {
      engine: 'https://search.yahoo.com/search?p=',
      engineName: 'Yahoo',
      engineIcon: 'https://search.yahoo.com/favicon.ico',
    },
  },
  {
    option: 'Brave',
    value: {
      engine: 'https://search.brave.com/search?q=',
      engineName: 'Brave',
      engineIcon: 'https://brave.com/static-assets/images/brave-favicon.png',
    },
  },
];

// ─── Proxy Engine Configurations ───────────────────────────────────
export const prConfig = [
  {
    option: 'Auto',
    value: { prType: 'auto' },
  },
  {
    option: 'Ultraviolet',
    value: { prType: 'uv' },
  },
  {
    option: 'Scramjet',
    value: { prType: 'scr' },
  },
];

// ─── Background Design Options ─────────────────────────────────────
export const designConfig = [
  {
    option: 'None',
    value: { design: 'none' },
  },
  {
    option: 'Dots',
    value: { design: 'dots' },
  },
  {
    option: 'Grid',
    value: { design: 'grid' },
  },
  {
    option: 'Cross',
    value: { design: 'cross' },
  },
  {
    option: 'Waves',
    value: { design: 'waves' },
  },
];

// ─── Apps Per Page (pagination) ────────────────────────────────────
export const appsPerPageConfig = [
  {
    option: '12',
    value: { itemsPerPage: 12 },
  },
  {
    option: '20',
    value: { itemsPerPage: 20 },
  },
  {
    option: '48',
    value: { itemsPerPage: 48 },
  },
  {
    option: '96',
    value: { itemsPerPage: 96 },
  },
  {
    option: 'All',
    value: { itemsPerPage: 0 },
  },
];

// ─── Nav Scale Options ─────────────────────────────────────────────
export const navScaleConfig = [
  {
    option: 'Compact',
    value: { navScale: 'compact' },
  },
  {
    option: 'Default',
    value: { navScale: 'default' },
  },
  {
    option: 'Large',
    value: { navScale: 'large' },
  },
];
