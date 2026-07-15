import { useEffect, useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts';
import { mockApi } from '../data';
import type { PerformanceSeriesPoint } from '../data/mockApi';

export function W11DrawdownChart() {
  const [data, setData] = useState<PerformanceSeriesPoint[]>([]);
  useEffect(() => { mockApi.getPerformanceHistory().then(setData); }, []);

  const drawdownData = useMemo(() => {
    let peak = 0;
    return data.map(d => {
      if (d.nav > peak) peak = d.nav;
      const dd = ((d.nav - peak) / peak) * 100;
      return { date: d.date, drawdown: parseFloat(dd.toFixed(2)) };
    });
  }, [data]);

  const maxDD = useMemo(() => Math.min(...drawdownData.map(d => d.drawdown), 0), [drawdownData]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={drawdownData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
        <defs>
          <linearGradient id="ddGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EF4444" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#EF4444" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-base)" />
        <XAxis dataKey="date" tick={{ fontSize: 9, fill: 'var(--text-muted)' }} tickFormatter={d => d.slice(5)} />
        <YAxis tick={{ fontSize: 9, fill: 'var(--text-muted)' }} domain={[maxDD - 1, 0]} tickFormatter={v => `${v}%`} />
        <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border-base)', borderRadius: '8px', fontSize: '11px' }} formatter={(v: any) => `${v}%`} />
        <ReferenceLine y={maxDD} stroke="#EF4444" strokeDasharray="4 4" label={{ value: `Max: ${maxDD}%`, fontSize: 9, fill: '#EF4444', position: 'left' }} />
        <Area type="monotone" dataKey="drawdown" stroke="#EF4444" fill="url(#ddGrad)" strokeWidth={1.5} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
