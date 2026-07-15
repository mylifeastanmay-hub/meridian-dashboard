import { useEffect, useState } from 'react';
import { mockApi } from '../data';

function getCorrelationColor(v: number): string {
  if (v >= 0.8) return '#EF4444';
  if (v >= 0.5) return '#F59E0B';
  if (v >= 0.2) return '#FDE68A';
  if (v >= -0.2) return '#F1F5F9';
  return '#3B82F6';
}

const TICKERS = ['RELIANCE', 'TCS', 'HDFCBANK', 'INFY', 'ICICIBANK', 'SBIN', 'LT', 'ITC', 'HINDUNILVR', 'BHARTIARTL'];

export function W08CorrelationMatrix() {
  const [data, setData] = useState<{ labels: string[]; matrix: number[][] }>({ labels: TICKERS, matrix: [] });
  const [hover, setHover] = useState<{ r: number; c: number } | null>(null);

  useEffect(() => {
    mockApi.getCorrelation(30).then((cells) => {
      // Reconstruct matrix from cells list
      const n = TICKERS.length;
      const matrix: number[][] = Array.from({ length: n }, () => Array(n).fill(0));
      cells.forEach((cell) => {
        const ri = TICKERS.indexOf(cell.assetA);
        const ci = TICKERS.indexOf(cell.assetB);
        if (ri !== -1 && ci !== -1) {
          matrix[ri][ci] = cell.coefficient;
        }
      });
      setData({ labels: TICKERS, matrix });
    });
  }, []);

  return (
    <div className="flex items-center justify-center h-full overflow-auto p-1">
      <table className="border-collapse">
        <thead>
          <tr>
            <th className="p-0.5 text-[7px]"></th>
            {data.labels.map(l => (
              <th key={l} className="p-0.5 text-[7px] text-[var(--text-muted)] font-medium" style={{ writingMode: 'vertical-lr' }}>{l}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.matrix.map((row, ri) => (
            <tr key={ri}>
              <td className="p-0.5 text-[7px] text-[var(--text-muted)] font-medium text-right pr-1">{data.labels[ri]}</td>
              {row.map((val, ci) => (
                <td key={ci} className="relative" onMouseEnter={() => setHover({ r: ri, c: ci })} onMouseLeave={() => setHover(null)}
                  style={{ background: getCorrelationColor(val), width: '20px', height: '20px', borderRadius: '3px', margin: '1px' }}>
                  {hover?.r === ri && hover?.c === ci && (
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-[var(--text-bright)] text-[var(--bg-base)] text-[8px] font-bold rounded whitespace-nowrap z-10">
                      {val.toFixed(2)}
                    </div>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
