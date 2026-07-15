import { initialHoldings } from '../data';

function getColor(pnl: number): string {
  if (pnl > 1) return '#059669';
  if (pnl > 0) return '#10B981';
  if (pnl > -0.5) return '#EF4444';
  return '#DC2626';
}

export function W03HeatMap() {
  const equities = initialHoldings.filter(h => h.assetClass === 'Equity');
  return (
    <div className="grid grid-cols-3 gap-1.5 h-full content-start p-1">
      {equities.map(h => (
        <div key={h.holdingId} className="rounded-lg p-2 flex flex-col items-center justify-center text-center transition-transform hover:scale-105" style={{ backgroundColor: getColor(h.dailyPnLPercent), minHeight: '56px' }}>
          <span className="text-[10px] font-bold text-white/90">{h.ticker}</span>
          <span className="text-xs font-bold text-white">{h.dailyPnLPercent > 0 ? '+' : ''}{h.dailyPnLPercent}%</span>
        </div>
      ))}
    </div>
  );
}
