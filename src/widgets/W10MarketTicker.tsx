import { initialHoldings } from '../data';
import { TrendingUp, TrendingDown } from 'lucide-react';

const fmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

export function W10MarketTicker() {
  const tickers = initialHoldings.slice(0, 12);
  const doubledTickers = [...tickers, ...tickers]; // duplicate for seamless loop

  return (
    <div className="overflow-hidden h-full flex items-center">
      <div className="flex gap-5 animate-marquee whitespace-nowrap">
        {doubledTickers.map((h, i) => (
          <div key={`${h.ticker}-${i}`} className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] font-bold text-[var(--text-bright)]">{h.ticker}</span>
            <span className="text-[10px] text-[var(--text-base)]">{fmt.format(h.currentPrice)}</span>
            <span className={`flex items-center gap-0.5 text-[10px] font-semibold ${h.dailyPnLPercent >= 0 ? 'text-[var(--color-accent-green)]' : 'text-[var(--color-alert-red)]'}`}>
              {h.dailyPnLPercent >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {h.dailyPnLPercent >= 0 ? '+' : ''}{h.dailyPnLPercent}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
