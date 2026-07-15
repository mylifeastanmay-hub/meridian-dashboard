import type { WidgetDefinition, WidgetCategory } from '../types';

class WidgetRegistry {
  private registry = new Map<string, WidgetDefinition>();

  public registerWidget<TConfig = any, TData = any>(
    definition: WidgetDefinition<TConfig, TData>
  ): void {
    if (this.registry.has(definition.id)) {
      console.warn(`Widget with ID "${definition.id}" is already registered. Overwriting definition.`);
    }
    this.registry.set(definition.id, definition);
  }

  public unregisterWidget(id: string): boolean {
    return this.registry.delete(id);
  }

  public getWidget(id: string): WidgetDefinition | undefined {
    return this.registry.get(id);
  }

  public getAllWidgets(): WidgetDefinition[] {
    return Array.from(this.registry.values());
  }

  public getWidgetsByCategory(category: WidgetCategory): WidgetDefinition[] {
    return this.getAllWidgets().filter((widget) => widget.category === category);
  }

  public clear(): void {
    this.registry.clear();
  }
}

export const widgetRegistry = new WidgetRegistry();
export default widgetRegistry;
