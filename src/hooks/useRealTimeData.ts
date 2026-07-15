import { useEffect, useState } from 'react';
import { wsSimulator } from '../data/wsSimulator';

export function useRealTimeData<T>(channel: string, initialData: T): T {
  const [data, setData] = useState<T>(() => {
    if (channel === 'portfolio-summary') {
      return wsSimulator.getSummary() as unknown as T;
    }
    if (channel === 'portfolio-prices') {
      return wsSimulator.getHoldings() as unknown as T;
    }
    if (channel === 'alerts') {
      return wsSimulator.getAlerts() as unknown as T;
    }
    if (channel === 'news') {
      return wsSimulator.getNews() as unknown as T;
    }
    return initialData;
  });

  useEffect(() => {
    wsSimulator.connect();
    const unsubscribe = wsSimulator.subscribe(channel, (message) => {
      if (channel === 'portfolio-prices') {
        // message is an array of updated holdings. We merge them into the holdings list.
        setData((prev: any) => {
          if (!Array.isArray(prev)) return prev;
          const updated = [...prev];
          message.forEach((m: any) => {
            const index = updated.findIndex((h: any) => h.holdingId === m.holdingId);
            if (index !== -1) {
              updated[index] = { ...updated[index], ...m };
            }
          });
          return updated as unknown as T;
        });
      } else if (channel === 'alerts' || channel === 'news') {
        // append/prepend item
        setData((prev: any) => {
          if (!Array.isArray(prev)) return prev;
          return [message, ...prev] as unknown as T;
        });
      } else {
        setData(message);
      }
    });

    return () => {
      unsubscribe();
    };
  }, [channel]);

  return data;
}

export default useRealTimeData;
