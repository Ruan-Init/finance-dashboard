// Mock data para o dashboard financeiro

// shared types used by several components
export interface Asset {
  id: number;
  name: string;
  symbol: string;
  amount: number;
  value: number;
  change24h: number;
  color: string;
  allocation: number;
}

export interface PortfolioData {
  totalValue: number;
  dailyChange: number;
  dailyChangePercent: number;
  totalInvested: number;
  totalProfit: number;
  profitPercent: number;
}

export const portfolioData: PortfolioData = {
  totalValue: 147890.5,
  dailyChange: 2847.3,
  dailyChangePercent: 1.96,
  totalInvested: 120000.0,
  totalProfit: 27890.5,
  profitPercent: 23.24,
};

export const assets: Asset[] = [
  {
    id: 1,
    name: "Bitcoin",
    symbol: "BTC",
    amount: 2.5,
    value: 68500.0,
    change24h: 3.2,
    color: "#FF006E",
    allocation: 46.3,
  },
  {
    id: 2,
    name: "Ethereum",
    symbol: "ETH",
    amount: 15,
    value: 28950.0,
    change24h: 1.8,
    color: "#8338EC",
    allocation: 19.6,
  },
  {
    id: 3,
    name: "S&P 500 ETF",
    symbol: "SPY",
    amount: 80,
    value: 32440.5,
    change24h: 0.5,
    color: "#3A86FF",
    allocation: 21.9,
  },
  {
    id: 4,
    name: "Apple",
    symbol: "AAPL",
    amount: 100,
    value: 18000.0,
    change24h: -0.3,
    color: "#06FFA5",
    allocation: 12.2,
  },
];

// Dados históricos para o gráfico (últimos 30 dias)
export const portfolioHistory = [
  { date: "2025-01-19", value: 138500 },
  { date: "2025-01-20", value: 139200 },
  { date: "2025-01-21", value: 137800 },
  { date: "2025-01-22", value: 138900 },
  { date: "2025-01-23", value: 140100 },
  { date: "2025-01-24", value: 141500 },
  { date: "2025-01-25", value: 140800 },
  { date: "2025-01-26", value: 142300 },
  { date: "2025-01-27", value: 141700 },
  { date: "2025-01-28", value: 143200 },
  { date: "2025-01-29", value: 142900 },
  { date: "2025-01-30", value: 144500 },
  { date: "2025-01-31", value: 143800 },
  { date: "2025-02-01", value: 145100 },
  { date: "2025-02-02", value: 144600 },
  { date: "2025-02-03", value: 146200 },
  { date: "2025-02-04", value: 145900 },
  { date: "2025-02-05", value: 147300 },
  { date: "2025-02-06", value: 146800 },
  { date: "2025-02-07", value: 148500 },
  { date: "2025-02-08", value: 147900 },
  { date: "2025-02-09", value: 149200 },
  { date: "2025-02-10", value: 148700 },
  { date: "2025-02-11", value: 150100 },
  { date: "2025-02-12", value: 149500 },
  { date: "2025-02-13", value: 151300 },
  { date: "2025-02-14", value: 150800 },
  { date: "2025-02-15", value: 152400 },
  { date: "2025-02-16", value: 151900 },
  { date: "2025-02-17", value: 147890.5 },
];

export const transactions = [
  {
    id: 1,
    type: "buy",
    asset: "BTC",
    amount: 0.5,
    price: 67200,
    date: "2025-02-17",
    total: 33600,
  },
  {
    id: 2,
    type: "sell",
    asset: "ETH",
    amount: 2,
    price: 1930,
    date: "2025-02-16",
    total: 3860,
  },
  {
    id: 3,
    type: "buy",
    asset: "AAPL",
    amount: 20,
    price: 178,
    date: "2025-02-15",
    total: 3560,
  },
  {
    id: 4,
    type: "buy",
    asset: "SPY",
    amount: 15,
    price: 408,
    date: "2025-02-14",
    total: 6120,
  },
  {
    id: 5,
    type: "sell",
    asset: "BTC",
    amount: 0.3,
    price: 68900,
    date: "2025-02-13",
    total: 20670,
  },
];

export const monthlyStats = [
  { month: "Jan", deposits: 15000, withdrawals: 5000, profit: 3200 },
  { month: "Fev", deposits: 8000, withdrawals: 2000, profit: 4100 },
  { month: "Mar", deposits: 12000, withdrawals: 3500, profit: 2800 },
  { month: "Abr", deposits: 10000, withdrawals: 4000, profit: 5200 },
  { month: "Mai", deposits: 18000, withdrawals: 6000, profit: 3900 },
  { month: "Jun", deposits: 7000, withdrawals: 2500, profit: 4600 },
];
