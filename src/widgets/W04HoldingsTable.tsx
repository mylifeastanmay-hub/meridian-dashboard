import { useState, useMemo } from 'react';
import { initialHoldings } from '../data';
import { ArrowUpDown, Download } from 'lucide-react';

type SortKey = 'ticker' | 'marketValue' | 'dailyPnL' | 'dailyPnLPercent' | 'currentPrice';

const fmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

export function W04HoldingsTable() {
  const [sortKey, setSortKey] = useState<SortKey>('marketValue');
  const [sortAsc, setSortAsc] = useState(false);

  const sorted = useMemo(() => {
    return [...initialHoldings].sort((a, b) => {
      const va = a[sortKey];
      const vb = b[sortKey];
      if (typeof va === 'string' && typeof vb === 'string') {
        return sortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
      }
      if (typeof va === 'number' && typeof vb === 'number') {
        return sortAsc ? va - vb : vb - va;
      }
      return 0;
    });
  }, [sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => { if (sortKey === key) setSortAsc(!sortAsc); else { setSortKey(key); setSortAsc(false); } };

  const exportCSV = () => {
    const header = 'Ticker,Name,Sector,Qty,AvgCost,Price,Value,P&L,P&L%\n';
    const rows = initialHoldings.map(h => `${h.ticker},${h.name},${h.sector},${h.quantity},${h.averageCost},${h.currentPrice},${h.marketValue},${h.dailyPnL},${h.dailyPnLPercent}`).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'holdings.csv'; a.click();
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex justify-end pb-1">
        <button onClick={exportCSV} className="flex items-center gap-1 px-2 py-0.5 text-[10px] rounded bg-[var(--widget-header)] text-[var(--text-muted)] hover:text-[var(--text-base)]">
          <Download className="w-3 h-3" /> CSV
        </button>
      </div>
      <div className="flex-1 overflow-auto">
        <table className="w-full text-[10px]">
          <thead>
            <tr className="text-left text-[var(--text-muted)] border-b border-[var(--border-base)]">
              <th className="p-1 cursor-pointer" onClick={() => toggleSort('ticker')}>Ticker <ArrowUpDown className="w-2.5 h-2.5 inline" /></th>
              <th className="p-1">Sector</th>
              <th className="p-1 text-right cursor-pointer" onClick={() => toggleSort('currentPrice')}>Price</th>
              <th className="p-1 text-right cursor-pointer" onClick={() => toggleSort('marketValue')}>Value</th>
              <th className="p-1 text-right cursor-pointer" onClick={() => toggleSort('dailyPnL')}>P&L</th>
              <th className="p-1 text-right cursor-pointer" onClick={() => toggleSort('dailyPnLPercent')}>P&L%</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(h => (
              <tr key={h.holdingId} className="border-b border-[var(--border-base)]/30 hover:bg-[var(--widget-header)] transition-colors">
                <td className="p-1 font-semibold text-[var(--text-bright)]">{h.ticker}</td>
                <td className="p-1 text-[var(--text-muted)]">{h.sector}</td>
                <td className="p-1 text-right text-[var(--text-base)]">{fmt.format(h.currentPrice)}</td>
                <td className="p-1 text-right text-[var(--text-base)]">{fmt.format(h.marketValue)}</td>
                <td className={`p-1 text-right font-medium ${h.dailyPnL >= 0 ? 'text-[var(--color-accent-green)]' : 'text-[var(--color-alert-red)]'}`}>{h.dailyPnL >= 0 ? '+' : ''}{fmt.format(h.dailyPnL)}</td>
                <td className={`p-1 text-right font-medium ${h.dailyPnLPercent >= 0 ? 'text-[var(--color-accent-green)]' : 'text-[var(--color-alert-red)]'}`}>{h.dailyPnLPercent >= 0 ? '+' : ''}{h.dailyPnLPercent}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
