import { useState } from 'react';

type Theme = 'dark' | 'light';
const storageKey = 'portfolio-theme';
let transitionTimer: number | undefined;

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.dataset.themeSwitching = 'true';
    window.clearTimeout(transitionTimer);
    transitionTimer = window.setTimeout(() => delete root.dataset.themeSwitching, 240);
  }
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#F7FAF8' : '#020805');
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // The toggle still works for the current page when storage is unavailable.
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(currentTheme);
  const light = theme === 'light';
  const action = light ? 'Switch to dark mode' : 'Switch to light mode';

  return (
    <button className="theme-toggle" type="button" aria-label="Light mode" aria-pressed={light} title={action}
      onClick={() => {
        const next = light ? 'dark' : 'light';
        applyTheme(next);
        setTheme(next);
      }}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {light ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42" /></>
          : <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />}
      </svg>
    </button>
  );
}
