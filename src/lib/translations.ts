export type Locale = "en" | "pt";

type TranslationKeys =
  | "investmentDashboard"
  | "recentTransactions"
  | "latestActivity"
  | "viewAllTransactions"
  | "buy"
  | "sell"
  | "swap"
  | "analyze"
  | "totalPortfolio"
  | "dailyChange"
  | "totalProfit"
  | "allTime"
  | "totalInvested"
  | "yourAssets"
  | "currentHoldings"
  | "amount"
  | "value"
  | "allocation"
  | "hours24"
  | "portfolioValue"
  | "last30Days"
  | "valueGrowth"
  | "current";

export const translations: Record<Locale, Record<TranslationKeys, string>> = {
  en: {
    investmentDashboard: "Investment Dashboard",
    recentTransactions: "Recent Transactions",
    latestActivity: "Latest activity in your portfolio",
    viewAllTransactions: "View All Transactions",
    buy: "Buy",
    sell: "Sell",
    swap: "Swap",
    analyze: "Analyze",
    totalPortfolio: "Total Portfolio",
    dailyChange: "Daily Change",
    totalProfit: "Total Profit",
    allTime: "All time",
    totalInvested: "Total Invested",
    yourAssets: "Your Assets",
    currentHoldings: "Current holdings and performance",
    amount: "Amount",
    value: "Value",
    allocation: "Allocation",
    hours24: "24h",
    portfolioValue: "Portfolio Value",
    last30Days: "Last 30 days performance",
    valueGrowth: "Value Growth",
    current: "Current",
  },
  pt: {
    investmentDashboard: "Painel de Investimentos",
    recentTransactions: "Transações Recentes",
    latestActivity: "Última atividade em sua carteira",
    viewAllTransactions: "Ver Todas as Transações",
    buy: "Comprar",
    sell: "Vender",
    swap: "Trocar",
    analyze: "Analisar",
    totalPortfolio: "Portfólio Total",
    dailyChange: "Variação Diária",
    totalProfit: "Lucro Total",
    allTime: "Todo o período",
    totalInvested: "Total Investido",
    yourAssets: "Seus Ativos",
    currentHoldings: "Posições atuais e desempenho",
    amount: "Quantidade",
    value: "Valor",
    allocation: "Alocação",
    hours24: "24h",
    portfolioValue: "Valor do Portfólio",
    last30Days: "Performance nos últimos 30 dias",
    valueGrowth: "Crescimento de Valor",
    current: "Atual",
  },
};
