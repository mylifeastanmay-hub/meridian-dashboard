import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GridItem } from './dashboardStore';
import type { WidgetInstance } from './widgetStore';

export interface SavedLayout {
  id: string; // UUID v4
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  gridConfig: {
    columns: number;
    rowHeight: number;
    gap: number;
  };
  widgets: WidgetInstance[];
  layoutItems: GridItem[];
  theme: string;
}

export interface LayoutState {
  savedLayouts: SavedLayout[];
  activeLayoutId: string | null;
  history: SavedLayout[][]; // Undo history per layout
  
  // Actions
  saveLayout: (name: string, description: string, gridConfig: SavedLayout['gridConfig'], widgets: WidgetInstance[], layoutItems: GridItem[], theme: string) => string;
  loadLayout: (id: string) => SavedLayout | null;
  deleteLayout: (id: string) => void;
  importLayout: (jsonString: string) => boolean;
  exportLayout: (id: string) => string | null;
  
  // History Actions
  pushToHistory: (layout: SavedLayout) => void;
  undo: () => SavedLayout | null;
}

export const useLayoutStore = create<LayoutState>()(
  persist(
    (set, get) => ({
      savedLayouts: [],
      activeLayoutId: null,
      history: [],

      saveLayout: (name, description, gridConfig, widgets, layoutItems, theme) => {
        const id = get().activeLayoutId || `layout-${Math.random().toString(36).substr(2, 9)}`;
        const timestamp = new Date().toISOString();
        
        const existing = get().savedLayouts.find((l) => l.id === id);
        const newLayout: SavedLayout = {
          id,
          name,
          description,
          createdAt: existing ? existing.createdAt : timestamp,
          updatedAt: timestamp,
          gridConfig,
          widgets,
          layoutItems,
          theme,
        };

        const updatedSavedLayouts = existing
          ? get().savedLayouts.map((l) => (l.id === id ? newLayout : l))
          : [...get().savedLayouts, newLayout];

        set({
          savedLayouts: updatedSavedLayouts,
          activeLayoutId: id,
        });

        return id;
      },

      loadLayout: (id) => {
        const layout = get().savedLayouts.find((l) => l.id === id);
        if (layout) {
          set({ activeLayoutId: id });
          return layout;
        }
        return null;
      },

      deleteLayout: (id) => {
        set({
          savedLayouts: get().savedLayouts.filter((l) => l.id !== id),
          activeLayoutId: get().activeLayoutId === id ? null : get().activeLayoutId,
        });
      },

      importLayout: (jsonString) => {
        try {
          const parsed = JSON.parse(jsonString);
          if (
            parsed.id &&
            parsed.name &&
            Array.isArray(parsed.widgets) &&
            Array.isArray(parsed.layoutItems)
          ) {
            set({
              savedLayouts: [...get().savedLayouts.filter((l) => l.id !== parsed.id), parsed as SavedLayout],
            });
            return true;
          }
        } catch (e) {
          console.error('Failed to parse imported layout JSON', e);
        }
        return false;
      },

      exportLayout: (id) => {
        const layout = get().savedLayouts.find((l) => l.id === id);
        if (layout) {
          return JSON.stringify(layout, null, 2);
        }
        return null;
      },

      pushToHistory: (layout) => {
        // Enforce maximum of 10 versions in history
        const layoutHistory = [...get().history];
        layoutHistory.push([layout]);
        if (layoutHistory.length > 10) {
          layoutHistory.shift();
        }
        set({ history: layoutHistory });
      },

      undo: () => {
        const layoutHistory = [...get().history];
        if (layoutHistory.length > 0) {
          const previous = layoutHistory.pop()!;
          set({ history: layoutHistory });
          return previous[0];
        }
        return null;
      },
    }),
    {
      name: 'meridian_dashboard_saved_layouts',
      partialize: (state) => ({
        savedLayouts: state.savedLayouts,
        activeLayoutId: state.activeLayoutId,
      }),
    }
  )
);
