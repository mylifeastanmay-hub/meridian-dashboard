import { useMemo } from 'react';
import { Treemap, ResponsiveContainer, Tooltip } from 'recharts';
import { initialHoldings } from '../data';

const CLASS_COLORS: Record<string, string> = {
  Equity: '#3B82F6', Debt: '#10B981', Commodity: '#F59E0B', REIT: '#8B5CF6', Cash: '#94A3B8',
};

interface TreeNode {
  name: string;
  size?: number;
  fill?: string;
  children?: TreeNode[];
  [key: string]: any;
}

export function W12ExposureTreemap() {
  const treeData = useMemo(() => {
    const classMap = new Map<string, Map<string, number>>();
    initialHoldings.forEach(h => {
      if (!classMap.has(h.assetClass)) classMap.set(h.assetClass, new Map());
      const sectorMap = classMap.get(h.assetClass)!;
      sectorMap.set(h.ticker, (sectorMap.get(h.ticker) || 0) + h.marketValue);
    });
    const children: TreeNode[] = [];
    classMap.forEach((sectors, cls) => {
      const color = CLASS_COLORS[cls] || '#6366F1';
      const sectorChildren: TreeNode[] = [];
      sectors.forEach((val, ticker) => { sectorChildren.push({ name: ticker, size: val, fill: color }); });
      children.push({ name: cls, children: sectorChildren });
    });
    return children;
  }, []);

  const CustomContent = (props: any) => {
    const { x, y, width, height, name, fill } = props;
    if (width < 30 || height < 20) return null;
    return (
      <g>
        <rect x={x} y={y} width={width} height={height} rx={4} fill={fill || '#6366F1'} fillOpacity={0.85} stroke="var(--bg-surface)" strokeWidth={2} />
        <text x={x + width / 2} y={y + height / 2} textAnchor="middle" dominantBaseline="central" fill="#fff" fontSize={width > 60 ? 10 : 8} fontWeight="bold">{name}</text>
      </g>
    );
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <Treemap data={treeData} dataKey="size" aspectRatio={4 / 3} stroke="var(--bg-surface)" content={<CustomContent />}>
        <Tooltip contentStyle={{ background: 'var(--bg-surface)', border: '1px solid var(--border-base)', borderRadius: '8px', fontSize: '11px' }} formatter={(v: any) => `₹${(v / 100000).toFixed(1)}L`} />
      </Treemap>
    </ResponsiveContainer>
  );
}
