import { useEffect, useState } from 'react';
import { useWidgetStore } from './store/widgetStore';
import { useDashboardStore } from './store/dashboardStore';
import { widgetRegistry } from './registry/WidgetRegistry';
import { useRealTimeData } from './hooks/useRealTimeData';
import { DashboardGrid } from './grid/DashboardGrid';
import { ThemeProvider } from './theme/ThemeProvider';
import { Plus, LayoutGrid, ShieldAlert, Newspaper, Table, TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';
import type { WidgetCategory } from './types';

// Import widgets
import {
  W01PieChart, W02LineChart, W03HeatMap, W04HoldingsTable,
  W05NewsFeed, W06AlertPanel, W07VaRGauge, W08CorrelationMatrix,
  W09AttributionChart, W10MarketTicker, W11DrawdownChart, W12ExposureTreemap
} from './widgets';

// Icons for category lookup
const CATEGORY_ICONS: Record<WidgetCategory, any> = {
  CHART: LayoutGrid,
  TABLE: Table,
  FEED: Newspaper,
  GAUGE: ShieldAlert,
  ANALYSIS: LayoutGrid
};

// Simple helper to register widgets on load
function registerAllWidgets() {
  const definitions = [
    { id: 'W01', name: 'Portfolio Allocation', description: 'Pie chart of sector distribution', category: 'CHART' as const, defaultSize: { w: 6, h: 4 }, minSize: { w: 3, h: 3 }, component: W01PieChart },
    { id: 'W02', name: 'Performance History', description: 'Line chart comparing portfolio to benchmark', category: 'CHART' as const, defaultSize: { w: 6, h: 4 }, minSize: { w: 4, h: 3 }, component: W02LineChart },
    { id: 'W03', name: 'Daily Heat Map', description: 'Heat map grid of equity daily changes', category: 'CHART' as const, defaultSize: { w: 4, h: 3 }, minSize: { w: 3, h: 2 }, component: W03HeatMap },
    { id: 'W04', name: 'Holdings Details', description: 'Sortable table of active holdings', category: 'TABLE' as const, defaultSize: { w: 8, h: 4 }, minSize: { w: 6, h: 3 }, component: W04HoldingsTable },
    { id: 'W05', name: 'Financial News Feed', description: 'Scrollable news items with sentiment indicators', category: 'FEED' as const, defaultSize: { w: 6, h: 4 }, minSize: { w: 3, h: 3 }, component: W05NewsFeed },
    { id: 'W06', name: 'Active Alert Panel', description: 'Real-time threshold breaches & warnings', category: 'GAUGE' as const, defaultSize: { w: 6, h: 4 }, minSize: { w: 3, h: 3 }, component: W06AlertPanel },
    { id: 'W07', name: 'Value-at-Risk (VaR)', description: 'SVG speedometer of 99% daily portfolio risk', category: 'GAUGE' as const, defaultSize: { w: 4, h: 4 }, minSize: { w: 3, h: 3 }, component: W07VaRGauge },
    { id: 'W08', name: 'Correlation Matrix', description: 'Asset-to-asset correlation coefficients grid', category: 'ANALYSIS' as const, defaultSize: { w: 4, h: 4 }, minSize: { w: 3, h: 3 }, component: W08CorrelationMatrix },
    { id: 'W09', name: 'Return Attribution', description: 'Sector level performance attribution bars', category: 'CHART' as const, defaultSize: { w: 6, h: 4 }, minSize: { w: 3, h: 3 }, component: W09AttributionChart },
    { id: 'W10', name: 'Market Ticker', description: 'Horizontal marquee showing top asset price updates', category: 'FEED' as const, defaultSize: { w: 12, h: 1 }, minSize: { w: 12, h: 1 }, component: W10MarketTicker },
    { id: 'W11', name: 'Drawdown Profile', description: 'Area chart plotting drawdown path from peak NAV', category: 'CHART' as const, defaultSize: { w: 6, h: 4 }, minSize: { w: 4, h: 3 }, component: W11DrawdownChart },
    { id: 'W12', name: 'Exposure Treemap', description: 'Treemap grouping asset class exposure size', category: 'CHART' as const, defaultSize: { w: 6, h: 4 }, minSize: { w: 4, h: 4 }, component: W12ExposureTreemap },
  ];

  definitions.forEach(def => {
    widgetRegistry.registerWidget({
      ...def,
      component: def.component as any,
      icon: CATEGORY_ICONS[def.category],
      dataSource: { type: 'static', endpoint: '' },
      configSchema: {},
      defaultConfig: {}
    });
  });
}

// Initial default dashboard layout
const DEFAULT_WIDGETS = [
  { id: 'W10', x: 0, y: 0, w: 12, h: 1, title: 'Market Ticker' },
  { id: 'W02', x: 0, y: 1, w: 6, h: 4, title: 'Performance History' },
  { id: 'W01', x: 6, y: 1, w: 6, h: 4, title: 'Sector Allocation' },
  { id: 'W04', x: 0, y: 5, w: 8, h: 4, title: 'Holdings Details' },
  { id: 'W07', x: 8, y: 5, w: 4, h: 4, title: 'Value-at-Risk (VaR)' },
  { id: 'W05', x: 0, y: 9, w: 6, h: 4, title: 'Financial News Feed' },
  { id: 'W06', x: 6, y: 9, w: 6, h: 4, title: 'Active Alert Panel' },
];

export function App() {
  const { instances, addWidgetInstance, clearInstances } = useWidgetStore();
  const { addWidgetToGrid, resetGrid, setActiveLayout } = useDashboardStore();
  const [showAddMenu, setShowAddMenu] = useState(false);

  // Subscribe to real-time portfolio summary data
  const summary = useRealTimeData('portfolio-summary', {
    aum: 0,
    dailyPnL: 0,
    dailyPnLPercent: 0,
    lastUpdated: ''
  });

  useEffect(() => {
    // 1. Register all widgets
    registerAllWidgets();

    // 2. Initialize default layout if dashboard is empty
    if (instances.length === 0) {
      clearInstances();
      resetGrid();

      const newLayout: any[] = [];
      DEFAULT_WIDGETS.forEach((dw) => {
        // Add to instance store
        const instanceId = addWidgetInstance(dw.id, dw.title, {});
        // Add layout positioning
        newLayout.push({
          i: instanceId,
          x: dw.x,
          y: dw.y,
          w: dw.w,
          h: dw.h,
          minW: dw.id === 'W10' ? 12 : 3,
          minH: dw.id === 'W10' ? 1 : 3,
        });
      });
      setActiveLayout(newLayout);
    }
  }, []);

  const handleAddWidget = (widgetId: string) => {
    const def = widgetRegistry.getWidget(widgetId);
    if (!def) return;
    const instanceId = addWidgetInstance(widgetId, def.name, {});
    addWidgetToGrid(instanceId, def.defaultSize.w, def.defaultSize.h, def.minSize.w, def.minSize.h);
    setShowAddMenu(false);
  };

  const handleResetLayout = () => {
    clearInstances();
    resetGrid();
    const newLayout: any[] = [];
    DEFAULT_WIDGETS.forEach((dw) => {
      const instanceId = addWidgetInstance(dw.id, dw.title, {});
      newLayout.push({
        i: instanceId,
        x: dw.x,
        y: dw.y,
        w: dw.w,
        h: dw.h,
        minW: dw.id === 'W10' ? 12 : 3,
        minH: dw.id === 'W10' ? 1 : 3,
      });
    });
    setActiveLayout(newLayout);
  };

  const currencyFmt = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] transition-colors duration-200">
        {/* Header Bar */}
        <header className="border-b border-[var(--border-base)] bg-[var(--bg-surface)] px-6 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[var(--color-brand-blue)] flex items-center justify-center font-bold text-white shadow-md shadow-blue-500/10">
              M
            </div>
            <div>
              <h1 className="font-extrabold text-lg text-[var(--text-bright)] tracking-tight">Meridian Capital</h1>
              <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-semibold">Institutional Trading Terminal</p>
            </div>
          </div>

          {/* Metric Badges */}
          <div className="flex items-center gap-6">
            <div>
              <span className="block text-[9px] text-[var(--text-muted)] font-medium uppercase">Portfolio Value (AUM)</span>
              <span className="text-lg font-black text-[var(--text-bright)] tracking-tight">
                {currencyFmt.format(summary.aum)}
              </span>
            </div>
            <div className="border-l border-[var(--border-base)] pl-6">
              <span className="block text-[9px] text-[var(--text-muted)] font-medium uppercase">Daily P&L</span>
              <span className={`text-base font-extrabold flex items-center gap-1 leading-none mt-0.5 ${summary.dailyPnL >= 0 ? 'text-[var(--color-accent-green)]' : 'text-[var(--color-alert-red)]'}`}>
                {summary.dailyPnL >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {summary.dailyPnL >= 0 ? '+' : ''}{currencyFmt.format(summary.dailyPnL)} ({summary.dailyPnLPercent}%)
              </span>
            </div>
            <div className="border-l border-[var(--border-base)] pl-6 hidden md:block">
              <span className="block text-[9px] text-[var(--text-muted)] font-medium uppercase">Feed Status</span>
              <span className="text-[10px] text-[var(--text-muted)] flex items-center gap-1.5 font-medium mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent-green)] animate-pulse" />
                Live ticks (2s)
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAddMenu(!showAddMenu)}
              className="relative flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--color-brand-blue)] text-white text-xs font-bold shadow-md shadow-blue-500/10 cursor-pointer hover:bg-[var(--color-brand-blue-hover)] transition-all"
            >
              <Plus className="w-3.5 h-3.5" /> Add Widget
            </button>

            {/* Dropdown Menu */}
            {showAddMenu && (
              <div className="absolute right-6 top-16 w-64 rounded-xl border border-[var(--border-base)] bg-[var(--bg-surface)] p-2 shadow-xl z-50 max-h-[70vh] overflow-auto">
                <div className="px-2 py-1.5 border-b border-[var(--border-base)] mb-1">
                  <h3 className="text-xs font-bold text-[var(--text-bright)]">Available Widgets</h3>
                </div>
                {widgetRegistry.getAllWidgets().map((widget) => {
                  const Icon = widget.icon;
                  return (
                    <button
                      key={widget.id}
                      onClick={() => handleAddWidget(widget.id)}
                      className="w-full text-left flex items-start gap-2.5 p-2 rounded-lg hover:bg-[var(--widget-header)] text-[var(--text-base)] cursor-pointer group"
                    >
                      <Icon className="w-4 h-4 mt-0.5 text-[var(--text-muted)] group-hover:text-[var(--color-brand-blue)] shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-[var(--text-bright)]">{widget.name}</p>
                        <p className="text-[10px] text-[var(--text-muted)] line-clamp-1">{widget.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            <button
              onClick={handleResetLayout}
              title="Reset to default layout"
              className="p-2 rounded-lg border border-[var(--border-base)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-bright)] cursor-pointer transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </header>

        {/* Dashboard Grid Container */}
        <main className="max-w-[1600px] mx-auto p-4 md:p-6">
          <DashboardGrid />
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
