import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface GridItem {
  i: string; // widget instance ID
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  minH?: number;
  maxW?: number;
  maxH?: number;
}

export interface DashboardState {
  columns: number;
  rowHeight: number;
  gap: number;
  compactType: 'vertical' | 'horizontal' | null;
  preventCollision: boolean;
  layouts: Record<string, GridItem[]>; // Keyed by breakpoint (lg, md, sm)
  activeLayout: GridItem[];
  
  // Actions
  setColumns: (cols: number) => void;
  setRowHeight: (height: number) => void;
  setGap: (gap: number) => void;
  setCompactType: (type: 'vertical' | 'horizontal' | null) => void;
  setPreventCollision: (prevent: boolean) => void;
  setLayouts: (layouts: Record<string, GridItem[]>) => void;
  setActiveLayout: (layout: GridItem[]) => void;
  updateWidgetPosition: (id: string, x: number, y: number, w: number, h: number) => void;
  addWidgetToGrid: (id: string, w: number, h: number, minW: number, minH: number) => void;
  removeWidgetFromGrid: (id: string) => void;
  resetGrid: () => void;
}

const DEFAULT_GRID_CONFIG = {
  columns: 12,
  rowHeight: 60,
  gap: 8,
  compactType: 'vertical' as const,
  preventCollision: false,
};

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set, get) => ({
      ...DEFAULT_GRID_CONFIG,
      layouts: { lg: [], md: [], sm: [] },
      activeLayout: [],

      setColumns: (columns) => set({ columns }),
      setRowHeight: (rowHeight) => set({ rowHeight }),
      setGap: (gap) => set({ gap }),
      setCompactType: (compactType) => set({ compactType }),
      setPreventCollision: (preventCollision) => set({ preventCollision }),
      setLayouts: (layouts) => set({ layouts }),
      setActiveLayout: (activeLayout) => set({ activeLayout }),

      updateWidgetPosition: (id, x, y, w, h) => {
        const activeLayout = get().activeLayout.map((item) =>
          item.i === id ? { ...item, x, y, w, h } : item
        );
        set({ activeLayout });
      },

      addWidgetToGrid: (id, w, h, minW, minH) => {
        const layout = [...get().activeLayout];
        
        // Simple algorithm to find the next available position at the bottom of the grid
        let maxY = 0;
        layout.forEach((item) => {
          if (item.y + item.h > maxY) {
            maxY = item.y + item.h;
          }
        });

        // Insert at x=0, y=maxY
        const newItem: GridItem = {
          i: id,
          x: 0,
          y: maxY,
          w,
          h,
          minW,
          minH,
        };

        set({ activeLayout: [...layout, newItem] });
      },

      removeWidgetFromGrid: (id) => {
        set({
          activeLayout: get().activeLayout.filter((item) => item.i !== id),
        });
      },

      resetGrid: () => {
        set({
          ...DEFAULT_GRID_CONFIG,
          activeLayout: [],
        });
      },
    }),
    {
      name: 'meridian_dashboard_grid',
      partialize: (state) => ({
        columns: state.columns,
        rowHeight: state.rowHeight,
        gap: state.gap,
        compactType: state.compactType,
        preventCollision: state.preventCollision,
        activeLayout: state.activeLayout,
      }),
    }
  )
);
