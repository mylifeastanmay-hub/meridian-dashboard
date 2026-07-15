import { useEffect, useState } from 'react';
import { mockApi } from '../data';

export function W07VaRGauge() {
  const [risk, setRisk] = useState({ var99Percent: 0, var99: 0, volatility: 0, maxDrawdown: 0 });
  useEffect(() => { mockApi.getRiskMetrics().then(setRisk); }, []);

  const pct = Math.min(risk.var99Percent, 10); // cap at 10% for gauge
  const angle = -135 + (pct / 10) * 270; // -135 to +135 degrees

  return (
    <div className="flex flex-col items-center justify-center h-full gap-2">
      <svg viewBox="0 0 200 140" className="w-full max-w-[200px]">
        {/* Background arc */}
        <path d="M 20 130 A 80 80 0 0 1 180 130" fill="none" stroke="var(--border-base)" strokeWidth="14" strokeLinecap="round" />
        {/* Green zone */}
        <path d="M 20 130 A 80 80 0 0 1 65 30" fill="none" stroke="#10B981" strokeWidth="14" strokeLinecap="round" />
        {/* Amber zone */}
        <path d="M 65 30 A 80 80 0 0 1 135 30" fill="none" stroke="#F59E0B" strokeWidth="14" strokeLinecap="round" />
        {/* Red zone */}
        <path d="M 135 30 A 80 80 0 0 1 180 130" fill="none" stroke="#EF4444" strokeWidth="14" strokeLinecap="round" />
        {/* Needle */}
        <line x1="100" y1="130" x2={100 + 60 * Math.cos((angle * Math.PI) / 180)} y2={130 + 60 * Math.sin((angle * Math.PI) / 180)} stroke="var(--text-bright)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="100" cy="130" r="5" fill="var(--text-bright)" />
        {/* Center text */}
        <text x="100" y="105" textAnchor="middle" className="text-lg font-bold" fill="var(--text-bright)" fontSize="18">{risk.var99Percent}%</text>
        <text x="100" y="120" textAnchor="middle" fill="var(--text-muted)" fontSize="9">VaR 99%</text>
      </svg>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-center">
        <div>
          <p className="text-[8px] text-[var(--text-muted)]">VaR Amount</p>
          <p className="text-[11px] font-bold text-[var(--text-bright)]">₹{(risk.var99 / 100000).toFixed(1)}L</p>
        </div>
        <div>
          <p className="text-[8px] text-[var(--text-muted)]">Volatility</p>
          <p className="text-[11px] font-bold text-[var(--text-bright)]">{risk.volatility}%</p>
        </div>
      </div>
    </div>
  );
}
