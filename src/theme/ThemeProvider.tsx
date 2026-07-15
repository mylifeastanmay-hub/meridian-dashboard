import React, { useEffect } from 'react';
import { useThemeStore } from '../store/themeStore';
import { Sun, Moon, Eye } from 'lucide-react';
import type { ThemeMode } from '../store/themeStore';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { currentTheme, setTheme } = useThemeStore();

  useEffect(() => {
    // Apply current theme on initial render
    setTheme(currentTheme);
  }, [currentTheme, setTheme]);

  const cycleTheme = () => {
    const modes: ThemeMode[] = ['light', 'dark', 'high-contrast'];
    const nextIndex = (modes.indexOf(currentTheme as ThemeMode) + 1) % modes.length;
    setTheme(modes[nextIndex]);
  };

  return (
    <>
      {children}
      <button
        onClick={cycleTheme}
        className="fixed bottom-4 right-4 z-50 p-3 rounded-full shadow-lg border bg-[var(--bg-surface)] border-[var(--border-base)] text-[var(--text-bright)] cursor-pointer hover:scale-105 transition-transform"
        title="Toggle Color Theme"
      >
        {currentTheme === 'light' && <Sun className="w-5 h-5 text-[var(--color-warning-amber)]" />}
        {currentTheme === 'dark' && <Moon className="w-5 h-5 text-blue-400" />}
        {currentTheme === 'high-contrast' && <Eye className="w-5 h-5 text-[var(--color-accent-green)]" />}
      </button>
    </>
  );
}

export default ThemeProvider;
