import { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { initialHoldings } from '../data';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316', '#6366F1', '#84CC16'];

export function W01PieChart() {
  const sectorData = useMemo(() => {
    const map = new Map<string, number>();
    initialHoldings.forEach(h => map.set(h.sector, (map.get(h.sector) || 0) + h.marketValue));
    const total = Array.from(map.values()).reduce((a, b) => a + b, 0);
    return Array.from(map.entries()).map(([name, value]) => ({ name, value, percent: ((value / total) * 100).toFixed(1) }));
  }, []);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={sectorData} cx="50%" cy="50%" innerRadius="40%" outerRadius="75%" paddingAngle={2} dataKey="value" label={({ name, percent }) => `${name} ${percent}%`} labelLine={false} style={{ fontSize: '9px' }}>
          {sectorData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Pie>
        <Tooltip formatter={(v: any) => `₹${(v / 100000).toFixed(1)}L`} contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border-base)', borderRadius: '8px', fontSize: '11px' }} />
        <Legend wrapperStyle={{ fontSize: '10px' }} />
      </PieChart>
    </ResponsiveContainer>
  );
}
