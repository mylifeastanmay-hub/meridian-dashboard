import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import { initialHoldings } from '../data';

export function W09AttributionChart() {
  const attrData = useMemo(() => {
    const map = new Map<string, number>();
    const totalValue = initialHoldings.reduce((s, h) => s + h.marketValue, 0);
    initialHoldings.forEach(h => {
      const contribution = (h.dailyPnL / totalValue) * 100;
      map.set(h.sector, (map.get(h.sector) || 0) + contribution);
    });
    return Array.from(map.entries())
      .map(([sector, contribution]) => ({ sector, contribution: parseFloat(contribution.toFixed(3)) }))
      .sort((a, b) => b.contribution - a.contribution);
  }, []);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={attrData} layout="vertical" margin={{ top: 5, right: 10, bottom: 5, left: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border-base)" horizontal={false} />
        <XAxis type="number" tick={{ fontSize: 9, fill: 'var(--text-muted)' }} tickFormatter={v => `${v}%`} />
        <YAxis type="category" dataKey="sector" width={55} tick={{ fontSize: 8, fill: 'var(--text-muted)' }} />
        <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border-base)', borderRadius: '8px', fontSize: '11px' }} formatter={(v: any) => `${v}%`} />
        <Bar dataKey="contribution" radius={[0, 4, 4, 0]}>
          {attrData.map((entry, i) => <Cell key={i} fill={entry.contribution >= 0 ? '#10B981' : '#EF4444'} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
