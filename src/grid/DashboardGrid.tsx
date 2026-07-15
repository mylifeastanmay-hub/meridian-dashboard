import GridLayout from 'react-grid-layout';
import { useDashboardStore } from '../store/dashboardStore';
import { useWidgetStore } from '../store/widgetStore';
import { Card } from '../components/Card';
import { widgetRegistry } from '../registry/WidgetRegistry';

import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

// @ts-ignore
const ResponsiveGridLayout = GridLayout.WidthProvider(GridLayout);

export function DashboardGrid() {
  const { activeLayout, columns, rowHeight, gap, compactType, preventCollision, setActiveLayout } = useDashboardStore();
  const { instances, removeWidgetInstance, updateWidgetConfig } = useWidgetStore();
  const removeWidgetFromGrid = useDashboardStore(state => state.removeWidgetFromGrid);

  const handleLayoutChange = (newLayout: any[]) => {
    const updated = newLayout.map(item => ({
      i: item.i,
      x: item.x,
      y: item.y,
      w: item.w,
      h: item.h,
      minW: item.minW,
      minH: item.minH,
    }));
    setActiveLayout(updated);
  };

  const handleRemove = (instanceId: string) => {
    removeWidgetInstance(instanceId);
    removeWidgetFromGrid(instanceId);
  };

  return (
    <ResponsiveGridLayout
      layout={activeLayout}
      cols={columns}
      rowHeight={rowHeight}
      margin={[gap, gap]}
      compactType={compactType}
      preventCollision={preventCollision}
      draggableHandle=".widget-drag-handle"
      onLayoutChange={handleLayoutChange}
      className="min-h-[80vh] pb-24"
    >
      {activeLayout.map((item) => {
        const instance = instances.find(inst => inst.id === item.i);
        if (!instance) return <div key={item.i} />;

        const def = widgetRegistry.getWidget(instance.widgetTypeId);
        if (!def) return <div key={item.i} />;

        const WidgetComponent = def.component;

        return (
          <div key={item.i} className="flex flex-col h-full">
            <Card>
              <Card.Header title={instance.title || def.name} onClose={() => handleRemove(item.i)} />
              <Card.Body className="p-2 overflow-auto flex-1">
                <WidgetComponent
                  instanceId={item.i}
                  config={instance.config}
                  data={null}
                  isLoading={false}
                  isStale={false}
                  error={null}
                  onConfigChange={(newConfig) => updateWidgetConfig(item.i, newConfig)}
                />
              </Card.Body>
            </Card>
          </div>
        );
      })}
    </ResponsiveGridLayout>
  );
}
export default DashboardGrid;
