import { initialHoldings, simulateGBM, initialSummary, initialAlerts, initialNews } from './mockDataGenerator';
import type { HoldingRaw, PortfolioSummary, AlertItem, NewsItem } from './mockDataGenerator';

type MessageCallback = (data: any) => void;

class WsSimulator {
  private holdings: HoldingRaw[] = [...initialHoldings];
  private summary: PortfolioSummary = { ...initialSummary };
  private alerts: AlertItem[] = [...initialAlerts];
  private news: NewsItem[] = [...initialNews];
  
  private listeners: Map<string, Set<MessageCallback>> = new Map();
  private intervalId: any = null;
  private isConnected: boolean = false;

  constructor() {
    this.startSimulation();
  }

  // Start the Geometric Brownian Motion loop updating holding prices
  private startSimulation() {
    if (this.intervalId) return;

    this.intervalId = setInterval(() => {
      // 1. Randomly pick 1-3 holdings to update prices
      const count = Math.floor(Math.random() * 3) + 1;
      const updatedHoldings: any[] = [];
      let totalValueChange = 0;

      for (let i = 0; i < count; i++) {
        const index = Math.floor(Math.random() * this.holdings.length);
        const holding = this.holdings[index];
        const oldPrice = holding.currentPrice;
        const newPrice = parseFloat(simulateGBM(oldPrice, 0.05, 0.18, 1 / 252).toFixed(2));
        
        const priceChange = newPrice - oldPrice;
        const marketValueChange = priceChange * holding.quantity;
        totalValueChange += marketValueChange;

        holding.currentPrice = newPrice;
        holding.marketValue = Math.round(holding.quantity * newPrice);
        holding.dailyPnL = Math.round(holding.dailyPnL + marketValueChange);
        holding.dailyPnLPercent = parseFloat(((holding.dailyPnL / (holding.quantity * holding.averageCost)) * 100).toFixed(2));

        updatedHoldings.push({
          holdingId: holding.holdingId,
          ticker: holding.ticker,
          currentPrice: holding.currentPrice,
          marketValue: holding.marketValue,
          dailyPnL: holding.dailyPnL,
          dailyPnLPercent: holding.dailyPnLPercent,
          timestamp: new Date().toISOString()
        });
      }

      // 2. Update overall Portfolio Summary metrics
      this.summary.aum = Math.round(this.holdings.reduce((sum, h) => sum + h.marketValue, 0));
      this.summary.dailyPnL = Math.round(this.summary.dailyPnL + totalValueChange);
      const totalCost = this.holdings.reduce((sum, h) => sum + (h.quantity * h.averageCost), 0);
      this.summary.dailyPnLPercent = parseFloat(((this.summary.dailyPnL / totalCost) * 100).toFixed(2));
      this.summary.lastUpdated = new Date().toISOString();

      // 3. Trigger updates on channels
      this.broadcast('portfolio-prices', updatedHoldings);
      this.broadcast('portfolio-summary', this.summary);

      // 4. Randomly trigger news and price alerts
      if (Math.random() > 0.90) {
        this.generateRandomAlertOrNews();
      }
    }, 2000); // price tick stream every 2 seconds
  }

  private generateRandomAlertOrNews() {
    const randomAsset = this.holdings[Math.floor(Math.random() * this.holdings.length)];
    
    // Add alert
    if (Math.random() > 0.5) {
      const isCritical = Math.random() > 0.7;
      const newAlert: AlertItem = {
        alertId: `a-${Math.random().toString(36).substr(2, 9)}`,
        type: Math.random() > 0.5 ? 'price_breach' : 'rebalance_signal',
        severity: isCritical ? 'critical' : 'warning',
        message: `${randomAsset.ticker} triggered threshold rules at ₹${randomAsset.currentPrice}`,
        triggeredAt: new Date().toISOString(),
        relatedWidget: 'W06',
        relatedEntity: randomAsset.ticker,
        acknowledged: false
      };
      
      this.alerts.unshift(newAlert);
      this.broadcast('alerts', newAlert);
    } else {
      // Add news
      const sentiments: ('positive' | 'negative' | 'neutral')[] = ['positive', 'negative', 'neutral'];
      const sent = sentiments[Math.floor(Math.random() * sentiments.length)];
      const newNews: NewsItem = {
        articleId: `n-${Math.random().toString(36).substr(2, 9)}`,
        headline: `${randomAsset.name} price swings capture volume index interest`,
        summary: `Analysts highlight ${randomAsset.ticker} trading volume breakouts following standard technical pivot breakouts.`,
        source: 'Moneycontrol',
        publishedAt: new Date().toISOString(),
        sentiment: sent,
        sentimentScore: sent === 'positive' ? 0.8 : sent === 'negative' ? -0.8 : 0.0,
        relevantTickers: [randomAsset.ticker],
        category: 'Market Trends'
      };

      this.news.unshift(newNews);
      this.broadcast('news', newNews);
    }
  }

  // Pub/Sub connection managers
  public connect() {
    this.isConnected = true;
  }

  public disconnect() {
    this.isConnected = false;
  }

  public getConnected(): boolean {
    return this.isConnected;
  }

  public subscribe(channel: string, callback: MessageCallback): () => void {
    if (!this.listeners.has(channel)) {
      this.listeners.set(channel, new Set());
    }
    this.listeners.get(channel)!.add(callback);

    // return unsubscribe hook
    return () => {
      const channelSet = this.listeners.get(channel);
      if (channelSet) {
        channelSet.delete(callback);
      }
    };
  }

  private broadcast(channel: string, data: any) {
    const channelSet = this.listeners.get(channel);
    if (channelSet) {
      channelSet.forEach(cb => {
        try {
          cb(data);
        } catch (e) {
          console.error(`WS Broadcast error on channel "${channel}":`, e);
        }
      });
    }
  }

  // REST mock responses
  public getHoldings(): HoldingRaw[] {
    return this.holdings;
  }

  public getSummary(): PortfolioSummary {
    return this.summary;
  }

  public getAlerts(): AlertItem[] {
    return this.alerts;
  }

  public getNews(): NewsItem[] {
    return this.news;
  }
}

export const wsSimulator = new WsSimulator();
export default wsSimulator;
