import { useEffect, useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { mockApi } from '../data';
import type { PerformanceSeriesPoint } from '../data/mockApi';

const TIMEFRAMES = [{ label: '1M', days: 21 }, { label: '3M', days: 63 }, { label: '6M', days: 126 }, { label: '1Y', days: 252 }];

export function W02LineChart() {
  const [data, setData] = useState<PerformanceSeriesPoint[]>([]);
  const [tf, setTf] = useState(252);

  useEffect(() => { mockApi.getPerformanceHistory().then(setData); }, []);

  const filtered = useMemo(() => data.slice(-tf), [data, tf]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex gap-1 px-1 pb-2">
        {TIMEFRAMES.map(t => (
          <button key={t.label} onClick={() => setTf(t.days)}
            className={`px-2 py-0.5 text-[10px] font-semibold rounded-md transition-colors ${tf === t.days ? 'bg-[var(--color-brand-blue)] text-white' : 'bg-[var(--widget-header)] text-[var(--text-muted)] hover:text-[var(--text-base)]'}`}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={filtered} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-base)" />
            <XAxis dataKey="date" tick={{ fontSize: 9, fill: 'var(--text-muted)' }} tickFormatter={d => d.slice(5)} />
            <YAxis tick={{ fontSize: 9, fill: 'var(--text-muted)' }} domain={['auto', 'auto']} />
            <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border-base)', borderRadius: '8px', fontSize: '11px' }} />
            <Line type="monotone" dataKey="nav" stroke="#3B82F6" strokeWidth={2} dot={false} name="Portfolio NAV" />
            <Line type="monotone" dataKey="benchmarkNav" stroke="#94A3B8" strokeWidth={1.5} dot={false} strokeDasharray="4 4" name="Benchmark" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
