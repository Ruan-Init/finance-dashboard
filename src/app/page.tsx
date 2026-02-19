"use client";

import Header from "@/components/layout/Header";
import QuickActions from "@/components/layout/QuickActions";
import StatsCard from "@/components/cards/StatsCard";
import AssetCard from "@/components/cards/AssetCard";
import PortfolioChart from "@/components/charts/PortfolioChart";
import TransactionList from "@/components/cards/TransactionList";
import { PortfolioData, assets as initialAssets, Asset } from "@/lib/data";
import { Wallet, TrendingUp, DollarSign, PieChart } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useState, useEffect } from "react";

export default function DashboardPage() {
  const { t } = useApp();

  // state for assets, starts with static mock data
  const [assets, setAssets] = useState<Asset[]>(initialAssets);
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(() =>
    calculatePortfolio(initialAssets),
  );

  // fetch new prices every 5 seconds
  useEffect(() => {
    let canceled = false;

    async function fetchPrices() {
      try {
        const res = await fetch("/api/prices");
        if (!res.ok) return;
        const data = await res.json();
        if (!canceled && data?.assets) {
          setAssets(data.assets);
        }
      } catch (e) {
        console.warn("failed to fetch prices", e);
      }
    }

    // initial load and interval
    fetchPrices();
    const id = setInterval(fetchPrices, 5000);
    return () => {
      canceled = true;
      clearInterval(id);
    };
  }, []);

  // whenever assets change, recalc portfolio summary
  useEffect(() => {
    setPortfolioData(calculatePortfolio(assets));
  }, [assets]);

  return (
    <div className="min-h-screen relative">
      {/* Main container */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <Header />
        <QuickActions />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          <StatsCard
            title={t("totalPortfolio")}
            value={portfolioData.totalValue}
            change={portfolioData.dailyChangePercent}
            icon={Wallet}
            gradient="from-neon-pink to-neon-purple"
            delay={0}
          />
          <StatsCard
            title={t("dailyChange")}
            value={portfolioData.dailyChange}
            change={portfolioData.dailyChangePercent}
            icon={TrendingUp}
            gradient="from-neon-purple to-neon-blue"
            delay={0.1}
          />
          <StatsCard
            title={t("totalProfit")}
            value={portfolioData.totalProfit}
            change={portfolioData.profitPercent}
            changeLabel={t("allTime")}
            icon={DollarSign}
            gradient="from-neon-blue to-neon-cyan"
            delay={0.2}
          />
          <StatsCard
            title={t("totalInvested")}
            value={portfolioData.totalInvested}
            icon={PieChart}
            gradient="from-neon-cyan to-neon-yellow"
            delay={0.3}
          />
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Chart - 2 columns */}
          <div className="lg:col-span-2">
            <PortfolioChart />
          </div>

          {/* Transactions - 1 column */}
          <div>
            <TransactionList />
          </div>
        </div>

        {/* Assets Grid */}
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-primary mb-2">
              {t("yourAssets")}
            </h2>
            <p className="text-sm sm:text-base text-gray-400">
              {t("currentHoldings")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {assets.map((asset, index) => (
              <AssetCard key={asset.id} {...asset} index={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// helper to recompute portfolio summary from latest asset list
function calculatePortfolio(list: Asset[]): PortfolioData {
  const totalValue = list.reduce((sum, a) => sum + a.value, 0);
  const dailyChange = list.reduce(
    (sum, a) => sum + a.value * (a.change24h / 100),
    0,
  );
  const dailyChangePercent =
    totalValue && totalValue - dailyChange
      ? (dailyChange / (totalValue - dailyChange)) * 100
      : 0;
  const totalInvested = 120000; // keep static for demo
  const totalProfit = totalValue - totalInvested;
  const profitPercent = totalInvested ? (totalProfit / totalInvested) * 100 : 0;

  return {
    totalValue,
    dailyChange,
    dailyChangePercent,
    totalInvested,
    totalProfit,
    profitPercent,
  };
}
