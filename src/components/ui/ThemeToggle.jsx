'use client';

import { Moon, Sun } from 'lucide-react';
import { useEffect, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { motionAllowed } from '../motion/motionAllowed';

const STORAGE_KEY = 'theme';
const LIGHT_QUERY = '(prefers-color-scheme: light)';

const readStoredTheme = () => {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
};

const persistTheme = (theme) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage write failures (private mode/restricted environments).
  }
};

// <html data-theme> is the single source of truth; the head script sets it before paint.
const getTheme = () => document.documentElement.getAttribute('data-theme');
const getServerTheme = () => 'dark';
const setTheme = (theme) => document.documentElement.setAttribute('data-theme', theme);

const subscribe = (callback) => {
  const mutations = new MutationObserver(callback);
  mutations.observe(document.documentElement, { attributeFilter: ['data-theme'] });
  return () => mutations.disconnect();
};

export default function ThemeToggle() {
  const isLight = useSyncExternalStore(subscribe, getTheme, getServerTheme) === 'light';

  useEffect(() => {
    const media = window.matchMedia(LIGHT_QUERY);
    const followSystem = () => {
      if (!readStoredTheme()) setTheme(media.matches ? 'light' : 'dark');
    };
    media.addEventListener('change', followSystem);
    return () => media.removeEventListener('change', followSystem);
  }, []);

  const toggleTheme = (event) => {
    const next = isLight ? 'dark' : 'light';
    persistTheme(next);

    if (!document.startViewTransition || !motionAllowed()) {
      setTheme(next);
      return;
    }

    // The new theme opens as a circle growing out of this button.
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => flushSync(() => setTheme(next)));
    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 650,
            easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {
        // Transition skipped (e.g. tab hidden); the theme itself is already applied.
      });
  };

  const label = `Switch to ${isLight ? 'dark' : 'light'} mode`;
  const Icon = isLight ? Moon : Sun;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="group fixed left-4 bottom-4 z-140 inline-flex h-11 w-11 items-center justify-center rounded-full border border-(--color-border) bg-(--color-surface)/90 text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] backdrop-blur-md transition-[transform,border-color] duration-300 hover:border-(--color-coral) active:scale-90"
    >
      <Icon
        className="h-5 w-5 transition-transform duration-500 ease-(--ease-default) group-hover:rotate-45"
        aria-hidden="true"
      />
    </button>
  );
}
