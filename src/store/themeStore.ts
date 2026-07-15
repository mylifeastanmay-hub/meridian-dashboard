import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemeMode = 'light' | 'dark' | 'high-contrast';

export interface ThemeTokens {
  '--bg-base': string;
  '--bg-surface': string;
  '--border-base': string;
  '--text-base': string;
  '--text-muted': string;
  '--text-bright': string;
  '--widget-header': string;
  '--color-brand-blue': string;
  '--color-brand-blue-hover': string;
  '--color-accent-green': string;
  '--color-alert-red': string;
  '--color-warning-amber': string;
}

export interface CustomTheme {
  id: string;
  name: string;
  tokens: ThemeTokens;
}

export interface ThemeState {
  currentTheme: ThemeMode | string; // 'light' | 'dark' | 'high-contrast' or custom theme ID
  customThemes: CustomTheme[];
  
  // Actions
  setTheme: (theme: ThemeMode | string) => void;
  addCustomTheme: (theme: CustomTheme) => void;
  removeCustomTheme: (id: string) => void;
  updateCustomTheme: (id: string, name: string, tokens: Partial<ThemeTokens>) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      currentTheme: 'dark', // default to dark theme for institutional trading desks
      customThemes: [],

      setTheme: (currentTheme) => {
        set({ currentTheme });
        
        // Apply theme data-theme attribute and load custom variables if needed
        const root = document.documentElement;
        if (['light', 'dark', 'high-contrast'].includes(currentTheme)) {
          root.setAttribute('data-theme', currentTheme);
          // Clear any inline styles set by custom themes
          const tokens = ['--bg-base', '--bg-surface', '--border-base', '--text-base', '--text-muted', '--text-bright', '--widget-header', '--color-brand-blue', '--color-brand-blue-hover', '--color-accent-green', '--color-alert-red', '--color-warning-amber'];
          tokens.forEach(token => root.style.removeProperty(token));
        } else {
          // Custom theme
          const custom = get().customThemes.find(t => t.id === currentTheme);
          if (custom) {
            root.setAttribute('data-theme', 'custom');
            Object.entries(custom.tokens).forEach(([token, value]) => {
              root.style.setProperty(token, value);
            });
          }
        }
      },

      addCustomTheme: (theme) => set({ customThemes: [...get().customThemes, theme] }),
      
      removeCustomTheme: (id) => {
        set({
          customThemes: get().customThemes.filter((t) => t.id !== id),
        });
        if (get().currentTheme === id) {
          get().setTheme('dark');
        }
      },

      updateCustomTheme: (id, name, tokens) => {
        set({
          customThemes: get().customThemes.map((t) =>
            t.id === id ? { ...t, name, tokens: { ...t.tokens, ...tokens } } : t
          ),
        });
        if (get().currentTheme === id) {
          get().setTheme(id);
        }
      },
    }),
    {
      name: 'meridian_dashboard_theme',
    }
  )
);
