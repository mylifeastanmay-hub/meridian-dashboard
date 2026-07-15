import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WidgetInstance {
  id: string; // unique instance ID (UUID v4)
  widgetTypeId: string; // references WidgetDefinition.id
  title: string;
  config: Record<string, any>; // custom configuration overrides
}

export interface WidgetState {
  instances: WidgetInstance[];
  
  // Actions
  addWidgetInstance: (widgetTypeId: string, title: string, defaultConfig: Record<string, any>) => string;
  removeWidgetInstance: (id: string) => void;
  updateWidgetConfig: (id: string, config: Record<string, any>) => void;
  updateWidgetTitle: (id: string, title: string) => void;
  setInstances: (instances: WidgetInstance[]) => void;
  clearInstances: () => void;
}

export const useWidgetStore = create<WidgetState>()(
  persist(
    (set, get) => ({
      instances: [],

      addWidgetInstance: (widgetTypeId, title, defaultConfig) => {
        const id = `${widgetTypeId}-${Math.random().toString(36).substr(2, 9)}`;
        const newInstance: WidgetInstance = {
          id,
          widgetTypeId,
          title,
          config: { ...defaultConfig },
        };
        set({ instances: [...get().instances, newInstance] });
        return id;
      },

      removeWidgetInstance: (id) => {
        set({
          instances: get().instances.filter((inst) => inst.id !== id),
        });
      },

      updateWidgetConfig: (id, config) => {
        set({
          instances: get().instances.map((inst) =>
            inst.id === id ? { ...inst, config: { ...inst.config, ...config } } : inst
          ),
        });
      },

      updateWidgetTitle: (id, title) => {
        set({
          instances: get().instances.map((inst) =>
            inst.id === id ? { ...inst, title } : inst
          ),
        });
      },

      setInstances: (instances) => set({ instances }),
      clearInstances: () => set({ instances: [] }),
    }),
    {
      name: 'meridian_dashboard_widgets',
    }
  )
);
