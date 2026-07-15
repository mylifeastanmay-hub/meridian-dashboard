type EventCallback<T = any> = (data: T) => void;

export interface EventMap {
  SYMBOL_SELECTED: { symbol: string };
  DATE_RANGE_CHANGED: { startDate: string; endDate: string };
  ALERT_CLICKED: { widgetId: string; symbol?: string; type?: string };
}

class TypedEventBus {
  private listeners: { [K in keyof EventMap]?: EventCallback<EventMap[K]>[] } = {};

  public on<K extends keyof EventMap>(event: K, callback: EventCallback<EventMap[K]>): () => void {
    if (!this.listeners[event]) {
      this.listeners[event] = [] as any;
    }
    this.listeners[event]!.push(callback as any);

    // Return unbind function
    return () => this.off(event, callback);
  }

  public off<K extends keyof EventMap>(event: K, callback: EventCallback<EventMap[K]>): void {
    if (!this.listeners[event]) return;
    this.listeners[event] = this.listeners[event]!.filter((cb) => cb !== (callback as any)) as any;
  }

  public emit<K extends keyof EventMap>(event: K, data: EventMap[K]): void {
    if (!this.listeners[event]) return;
    this.listeners[event]!.forEach((callback) => {
      try {
        callback(data);
      } catch (err) {
        console.error(`Error in event listener for "${event}":`, err);
      }
    });
  }
}

export const eventBus = new TypedEventBus();
export default eventBus;
