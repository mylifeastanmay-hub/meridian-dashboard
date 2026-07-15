// Indian Market Nifty 50 constituents mock data generator
export interface HoldingRaw {
  holdingId: string;
  ticker: string;
  name: string;
  sector: string;
  assetClass: 'Equity' | 'Fixed Income' | 'Derivatives' | 'Alternative';
  quantity: number;
  averageCost: number;
  currentPrice: number;
  marketValue: number;
  dailyPnL: number;
  dailyPnLPercent: number;
  weight: number;
  currency: 'INR';
}

export interface NewsItem {
  articleId: string;
  headline: string;
  summary: string;
  source: 'Reuters' | 'Bloomberg' | 'Economic Times' | 'Moneycontrol';
  publishedAt: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  sentimentScore: number; // -1 to 1
  relevantTickers: string[];
  category: string;
}

export interface AlertItem {
  alertId: string;
  type: 'price_breach' | 'risk_limit' | 'news_event' | 'rebalance_signal';
  severity: 'info' | 'warning' | 'critical';
  message: string;
  triggeredAt: string;
  relatedWidget: string;
  relatedEntity: string;
  acknowledged: boolean;
}

export interface PortfolioSummary {
  portfolioId: string;
  name: string;
  aum: number;
  dailyPnL: number;
  dailyPnLPercent: number;
  mtdReturn: number;
  ytdReturn: number;
  sharpeRatio: number;
  benchmark: string;
  lastUpdated: string;
}

// Initial Nifty 50 holdings dataset
export const initialHoldings: HoldingRaw[] = [
  { holdingId: 'h1', ticker: 'RELIANCE', name: 'Reliance Industries Ltd.', sector: 'Energy', assetClass: 'Equity', quantity: 2000, averageCost: 2450.00, currentPrice: 2510.50, marketValue: 5021000, dailyPnL: 34000, dailyPnLPercent: 0.68, weight: 0.111, currency: 'INR' },
  { holdingId: 'h2', ticker: 'TCS', name: 'Tata Consultancy Services Ltd.', sector: 'Technology', assetClass: 'Equity', quantity: 1500, averageCost: 3200.00, currentPrice: 3410.00, marketValue: 5115000, dailyPnL: -45000, dailyPnLPercent: -0.87, weight: 0.113, currency: 'INR' },
  { holdingId: 'h3', ticker: 'HDFCBANK', name: 'HDFC Bank Ltd.', sector: 'Financials', assetClass: 'Equity', quantity: 4000, averageCost: 1500.00, currentPrice: 1580.20, marketValue: 6320800, dailyPnL: 80800, dailyPnLPercent: 1.29, weight: 0.140, currency: 'INR' },
  { holdingId: 'h4', ticker: 'INFY', name: 'Infosys Ltd.', sector: 'Technology', assetClass: 'Equity', quantity: 3000, averageCost: 1400.00, currentPrice: 1460.00, marketValue: 4380000, dailyPnL: 12000, dailyPnLPercent: 0.27, weight: 0.097, currency: 'INR' },
  { holdingId: 'h5', ticker: 'ICICIBANK', name: 'ICICI Bank Ltd.', sector: 'Financials', assetClass: 'Equity', quantity: 3500, averageCost: 850.00, currentPrice: 935.40, marketValue: 3273900, dailyPnL: 24500, dailyPnLPercent: 0.75, weight: 0.072, currency: 'INR' },
  { holdingId: 'h6', ticker: 'SBIN', name: 'State Bank of India', sector: 'Financials', assetClass: 'Equity', quantity: 5000, averageCost: 550.00, currentPrice: 585.10, marketValue: 2925500, dailyPnL: -15000, dailyPnLPercent: -0.51, weight: 0.065, currency: 'INR' },
  { holdingId: 'h7', ticker: 'LT', name: 'Larsen & Toubro Ltd.', sector: 'Industrials', assetClass: 'Equity', quantity: 1000, averageCost: 2100.00, currentPrice: 2240.00, marketValue: 2240000, dailyPnL: 54000, dailyPnLPercent: 2.47, weight: 0.050, currency: 'INR' },
  { holdingId: 'h8', ticker: 'ITC', name: 'ITC Ltd.', sector: 'Consumer Goods', assetClass: 'Equity', quantity: 8000, averageCost: 380.00, currentPrice: 425.00, marketValue: 3400000, dailyPnL: 16000, dailyPnLPercent: 0.47, weight: 0.075, currency: 'INR' },
  { holdingId: 'h9', ticker: 'HINDUNILVR', name: 'Hindustan Unilever Ltd.', sector: 'Consumer Goods', assetClass: 'Equity', quantity: 1200, averageCost: 2300.00, currentPrice: 2480.00, marketValue: 2976000, dailyPnL: -18000, dailyPnLPercent: -0.60, weight: 0.066, currency: 'INR' },
  { holdingId: 'h10', ticker: 'BHARTIARTL', name: 'Bharti Airtel Ltd.', sector: 'Telecommunications', assetClass: 'Equity', quantity: 3000, averageCost: 720.00, currentPrice: 790.00, marketValue: 2370000, dailyPnL: 30000, dailyPnLPercent: 1.28, weight: 0.052, currency: 'INR' },
  // Fixed Income instruments
  { holdingId: 'h11', ticker: 'G-SEC 7.26%', name: 'Government Bond 7.26% 2033', sector: 'Sovereign', assetClass: 'Fixed Income', quantity: 10000, averageCost: 99.50, currentPrice: 100.20, marketValue: 1002000, dailyPnL: 2000, dailyPnLPercent: 0.20, weight: 0.022, currency: 'INR' },
  { holdingId: 'h12', ticker: 'HDFC CORP 8%', name: 'HDFC Corporate Bond 8.05% 2028', sector: 'Financials', assetClass: 'Fixed Income', quantity: 5000, averageCost: 100.00, currentPrice: 101.10, marketValue: 505500, dailyPnL: 500, dailyPnLPercent: 0.10, weight: 0.011, currency: 'INR' },
  // Derivatives
  { holdingId: 'h13', ticker: 'NIFTY FUT JUL', name: 'Nifty 50 Index Future July 2026', sector: 'Index', assetClass: 'Derivatives', quantity: 10, averageCost: 18500.00, currentPrice: 18650.00, marketValue: 932500, dailyPnL: 12500, dailyPnLPercent: 1.35, weight: 0.021, currency: 'INR' },
  { holdingId: 'h14', ticker: 'NIFTY 18500 CALL', name: 'Nifty 18500 Call Option July 2026', sector: 'Index', assetClass: 'Derivatives', quantity: 50, averageCost: 120.00, currentPrice: 155.00, marketValue: 387500, dailyPnL: 17500, dailyPnLPercent: 4.50, weight: 0.009, currency: 'INR' },
  // Alternatives
  { holdingId: 'h15', ticker: 'GOLD BEES', name: 'Nippon India Gold ETF Bees', sector: 'Commodities', assetClass: 'Alternative', quantity: 20000, averageCost: 45.00, currentPrice: 48.20, marketValue: 964000, dailyPnL: -4800, dailyPnLPercent: -0.50, weight: 0.021, currency: 'INR' }
];

export const initialSummary: PortfolioSummary = {
  portfolioId: 'p-meridian-01',
  name: 'Meridian Capital Core Fund',
  aum: 45211200, // Total AUM represented by holdings in INR
  dailyPnL: 213500,
  dailyPnLPercent: 0.47,
  mtdReturn: 2.85,
  ytdReturn: 14.20,
  sharpeRatio: 1.85,
  benchmark: 'Nifty 50 Index',
  lastUpdated: new Date().toISOString()
};

export const initialNews: NewsItem[] = [
  { articleId: 'n1', headline: 'RBI keeps interest rates unchanged in policy review', summary: 'The Reserve Bank of India kept repo rates steady at 6.5%, citing sticky inflation pressures. The decision was in line with analyst projections.', source: 'Reuters', publishedAt: new Date(Date.now() - 1000000).toISOString(), sentiment: 'neutral', sentimentScore: 0.0, relevantTickers: ['SBIN', 'HDFCBANK', 'ICICIBANK'], category: 'Macroeconomics' },
  { articleId: 'n2', headline: 'Reliance plans retail unit integration expansion', summary: 'Reliance Industries announced a massive capital outlay for retail division consolidation. Investors responded positively to stock forecasts.', source: 'Bloomberg', publishedAt: new Date(Date.now() - 2000000).toISOString(), sentiment: 'positive', sentimentScore: 0.75, relevantTickers: ['RELIANCE'], category: 'Corporate Strategy' },
  { articleId: 'n3', headline: 'TCS Q1 net profit drops missing estimates slightly', summary: 'Tata Consultancy Services posted revenues below Wall Street expectations due to slowing cloud project spends in Europe.', source: 'Economic Times', publishedAt: new Date(Date.now() - 4000000).toISOString(), sentiment: 'negative', sentimentScore: -0.60, relevantTickers: ['TCS', 'INFY'], category: 'Earnings' },
  { articleId: 'n4', headline: 'Infosys bags mega deal worth $1.5 Billion', summary: 'Infosys announced a long-term partnership with a major European automotive manufacturer for cloud transition frameworks.', source: 'Moneycontrol', publishedAt: new Date(Date.now() - 8000000).toISOString(), sentiment: 'positive', sentimentScore: 0.85, relevantTickers: ['INFY'], category: 'Deals' }
];

export const initialAlerts: AlertItem[] = [
  { alertId: 'a1', type: 'price_breach', severity: 'warning', message: 'TCS dropped below critical support level at ₹3,250', triggeredAt: new Date(Date.now() - 120000).toISOString(), relatedWidget: 'W04', relatedEntity: 'TCS', acknowledged: false },
  { alertId: 'a2', type: 'risk_limit', severity: 'critical', message: 'Parametric VaR 99% (₹4.2M) exceeded limits of ₹4.0M', triggeredAt: new Date(Date.now() - 300000).toISOString(), relatedWidget: 'W07', relatedEntity: 'Portfolio', acknowledged: false },
  { alertId: 'a3', type: 'rebalance_signal', severity: 'info', message: 'Technology sector weight exceeds allocation target by 2.3%', triggeredAt: new Date(Date.now() - 600000).toISOString(), relatedWidget: 'W01', relatedEntity: 'Technology', acknowledged: false }
];

// Helper to simulate Geometric Brownian Motion for a stock price
// dS_t = mu * S_t * dt + sigma * S_t * dW_t
export function simulateGBM(currentPrice: number, drift: number = 0.05, volatility: number = 0.2, dt: number = 0.01): number {
  const dW = Math.sqrt(dt) * (Math.random() + Math.random() + Math.random() - 1.5) * 0.816; // Normal distribution approximation
  const dS = drift * currentPrice * dt + volatility * currentPrice * dW;
  return Math.max(0.1, currentPrice + dS);
}

// Generate 252-day historical data for a given asset (for NAV and historical VaR calculations)
export function generateHistory(_symbol: string, initialPrice: number, days: number = 252): number[] {
  const history: number[] = [initialPrice];
  let price = initialPrice;
  for (let i = 1; i < days; i++) {
    // Generate backwards or forwards with minor drift
    price = simulateGBM(price, 0.02, 0.15, 1 / 252);
    history.push(price);
  }
  return history.reverse(); // returns old to new
}

// Helper to calculate Historical Value at Risk (VaR) 95% and 99%
export function calculateVaR(history: number[], confidence: number = 0.99): number {
  // 1. Calculate daily returns
  const returns: number[] = [];
  for (let i = 1; i < history.length; i++) {
    returns.push((history[i] - history[i - 1]) / history[i - 1]);
  }
  
  // 2. Sort returns ascending (worst to best)
  returns.sort((a, b) => a - b);
  
  // 3. Find index corresponding to confidence level
  const index = Math.floor((1 - confidence) * returns.length);
  const worstReturn = returns[index] || 0;
  
  // 4. Return loss as positive percentage
  return -worstReturn;
}
