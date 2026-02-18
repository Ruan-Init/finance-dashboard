"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { useApp } from "@/context/AppContext";

interface AssetCardProps {
  name: string;
  symbol: string;
  amount: number;
  value: number;
  change24h: number;
  color: string;
  allocation: number;
  index: number;
}

export default function AssetCard({
  name,
  symbol,
  amount,
  value,
  change24h,
  color,
  allocation,
  index,
}: AssetCardProps) {
  const isPositive = change24h >= 0;
  const { locale, t } = useApp();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-5 hover:scale-[1.02] transition-all duration-300 group cursor-pointer relative overflow-hidden"
    >
      {/* Hover glow effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-2xl"
        style={{
          background: `radial-gradient(circle at center, ${color}, transparent)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-primary text-sm"
                style={{
                  background: `linear-gradient(135deg, ${color}, ${color}CC)`,
                }}
              >
                {symbol.slice(0, 2)}
              </div>
              <div>
                <h4 className="font-bold text-primary text-base md:text-lg">
                  {name}
                </h4>
                <p className="text-xs text-gray-400">{symbol}</p>
              </div>
            </div>
          </div>

          <div
            className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
              isPositive
                ? "bg-neon-cyan/10 text-neon-cyan"
                : "bg-neon-pink/10 text-neon-pink"
            }`}
          >
            {isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            {formatPercent(Math.abs(change24h), false)}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-baseline">
            <span className="text-xs text-gray-400">{t("amount")}</span>
            <span className="text-sm md:text-base font-semibold text-primary">
              {amount.toFixed(4)}
            </span>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="text-xs text-gray-400">{t("value")}</span>
            <span className="text-lg font-bold gradient-text">
              {formatCurrency(
                value,
                false,
                locale === "pt" ? "pt-BR" : "en-US",
              )}
            </span>
          </div>

          {/* Allocation bar */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs text-gray-400">{t("allocation")}</span>
              <span className="text-xs font-semibold" style={{ color }}>
                {allocation.toFixed(1)}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${allocation}%` }}
                transition={{
                  duration: 1,
                  delay: index * 0.1 + 0.3,
                  ease: "easeOut",
                }}
                className="h-full rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${color}, ${color}AA)`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
