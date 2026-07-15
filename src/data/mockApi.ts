import { wsSimulator } from './wsSimulator';
import { generateHistory, calculateVaR } from './mockDataGenerator';

export interface PerformanceSeriesPoint {
  date: string;
  nav: number;
  benchmarkNav: number;
}

export interface CorrelationCell {
  assetA: string;
  assetB: string;
  coefficient: number;
}

// Generate static historical performance series (252 days)
let cachedPerformanceHistory: PerformanceSeriesPoint[] = [];

function getPerformanceHistory(): PerformanceSeriesPoint[] {
  if (cachedPerformanceHistory.length > 0) return cachedPerformanceHistory;

  const startValue = 100.00;
  const benchmarkStart = 100.00;
  const navHistory = generateHistory('Portfolio NAV', startValue, 252);
  const benchHistory = generateHistory('Nifty 50', benchmarkStart, 252);
  
  const history: PerformanceSeriesPoint[] = [];
  const now = Date.now();
  
  for (let i = 0; i < 252; i++) {
    const dateStr = new Date(now - (252 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    history.push({
      date: dateStr,
      nav: parseFloat(navHistory[i].toFixed(2)),
      benchmarkNav: parseFloat(benchHistory[i].toFixed(2))
    });
  }
  
  cachedPerformanceHistory = history;
  return history;
}

// Get correlation matrix coefficients between major Nifty 50 assets
export function getCorrelationMatrix(lookbackDays: number = 30): CorrelationCell[] {
  const tickers = ['RELIANCE', 'TCS', 'HDFCBANK', 'INFY', 'ICICIBANK', 'SBIN', 'LT', 'ITC', 'HINDUNILVR', 'BHARTIARTL'];
  const cells: CorrelationCell[] = [];
  
  // Seed random correlation table (diagonal is 1.0)
  for (let i = 0; i < tickers.length; i++) {
    for (let j = 0; j < tickers.length; j++) {
      if (i === j) {
        cells.push({ assetA: tickers[i], assetB: tickers[j], coefficient: 1.0 });
      } else if (i < j) {
        // Generate pseudo-deterministic coefficient based on names + lookback
        const seed = (tickers[i].charCodeAt(0) + tickers[j].charCodeAt(1) + lookbackDays) % 100;
        const coef = parseFloat((0.2 + (seed / 100) * 0.6).toFixed(2)); // Range 0.2 to 0.8
        cells.push({ assetA: tickers[i], assetB: tickers[j], coefficient: coef });
      } else {
        // Symmetric
        const match = cells.find(c => c.assetA === tickers[j] && c.assetB === tickers[i]);
        cells.push({ assetA: tickers[i], assetB: tickers[j], coefficient: match ? match.coefficient : 0.5 });
      }
    }
  }
  
  return cells;
}

// Simulated latency helper
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  getSummary: async (latencyMode: 'low' | 'normal' | 'high' = 'normal') => {
    const ms = latencyMode === 'low' ? 50 : latencyMode === 'high' ? 500 : 200;
    await delay(ms);
    return wsSimulator.getSummary();
  },

  getHoldings: async (latencyMode: 'low' | 'normal' | 'high' = 'normal') => {
    const ms = latencyMode === 'low' ? 50 : latencyMode === 'high' ? 500 : 200;
    await delay(ms);
    return wsSimulator.getHoldings();
  },

  getNews: async (latencyMode: 'low' | 'normal' | 'high' = 'normal') => {
    const ms = latencyMode === 'low' ? 50 : latencyMode === 'high' ? 500 : 200;
    await delay(ms);
    return wsSimulator.getNews();
  },

  getAlerts: async (latencyMode: 'low' | 'normal' | 'high' = 'normal') => {
    const ms = latencyMode === 'low' ? 50 : latencyMode === 'high' ? 500 : 200;
    await delay(ms);
    return wsSimulator.getAlerts();
  },

  getPerformanceHistory: async (latencyMode: 'low' | 'normal' | 'high' = 'normal') => {
    const ms = latencyMode === 'low' ? 50 : latencyMode === 'high' ? 500 : 200;
    await delay(ms);
    return getPerformanceHistory();
  },

  getRiskMetrics: async (latencyMode: 'low' | 'normal' | 'high' = 'normal') => {
    const ms = latencyMode === 'low' ? 50 : latencyMode === 'high' ? 500 : 200;
    await delay(ms);
    const navHistory = getPerformanceHistory().map(p => p.nav);
    
    // Historical VaR 95% and 99%
    const var95Percent = calculateVaR(navHistory, 0.95);
    const var99Percent = calculateVaR(navHistory, 0.99);
    
    const totalAum = wsSimulator.getSummary().aum;
    
    return {
      var95: Math.round(totalAum * var95Percent),
      var99: Math.round(totalAum * var99Percent),
      var95Percent: parseFloat((var95Percent * 100).toFixed(2)),
      var99Percent: parseFloat((var99Percent * 100).toFixed(2)),
      sharpeRatio: wsSimulator.getSummary().sharpeRatio,
      beta: 1.12,
      volatility: 15.4, // annualised standard deviation %
      maxDrawdown: -22.4 // peak-to-trough drop %
    };
  },

  getCorrelation: async (lookback: number = 30, latencyMode: 'low' | 'normal' | 'high' = 'normal') => {
    const ms = latencyMode === 'low' ? 50 : latencyMode === 'high' ? 500 : 200;
    await delay(ms);
    return getCorrelationMatrix(lookback);
  }
};
