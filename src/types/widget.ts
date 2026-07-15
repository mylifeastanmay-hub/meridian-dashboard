import type { ComponentType, LazyExoticComponent } from 'react';

export type WidgetCategory = 'CHART' | 'TABLE' | 'FEED' | 'GAUGE' | 'ANALYSIS';

export interface DataSourceConfig {
  type: 'websocket' | 'polling' | 'static';
  endpoint: string;
  refreshInterval?: number; // for polling, in ms
  staleTimeout?: number; // in ms
}

export interface WidgetComponentProps<TConfig = any, TData = any> {
  instanceId: string;
  config: TConfig;
  data: TData;
  isLoading: boolean;
  isStale: boolean;
  error: Error | null;
  onConfigChange: (newConfig: Partial<TConfig>) => void;
}

export interface WidgetDefinition<TConfig = any, TData = any> {
  id: string;
  name: string;
  description: string;
  category: WidgetCategory;
  defaultSize: { w: number; h: number };
  minSize: { w: number; h: number };
  maxSize?: { w: number; h: number };
  configSchema: any; // JSONSchema7 format
  defaultConfig: TConfig;
  component: LazyExoticComponent<ComponentType<WidgetComponentProps<TConfig, TData>>>;
  icon: ComponentType<{ className?: string }>;
  dataSource: DataSourceConfig;
}
