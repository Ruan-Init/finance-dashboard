"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import {
  formatCurrency,
  formatPercent,
  getChangeColor,
  getChangeIcon,
} from "@/lib/utils";
import { useApp } from "@/context/AppContext";

interface StatsCardProps {
  title: string;
  value: number;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  gradient: string;
  delay?: number;
  isCurrency?: boolean;
}

export default function StatsCard({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
  gradient,
  delay = 0,
  isCurrency = true,
}: StatsCardProps) {
  const { locale, t } = useApp();
  const changeColor = change !== undefined ? getChangeColor(change) : "";
  const changeIcon = change !== undefined ? getChangeIcon(change) : "";
  const label = changeLabel ?? t("hours24");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-card p-6 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300"
    >
      {/* Background gradient glow */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">
            {title}
          </span>
          <div
            className={`p-2.5 rounded-xl bg-gradient-to-br ${gradient} opacity-80`}
          >
            <Icon className="w-5 h-5 text-white" />
          </div>
        </div>

        <div className="mb-2">
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: delay + 0.2 }}
            className="text-2xl md:text-3xl font-bold gradient-text count-up"
          >
            {isCurrency
              ? formatCurrency(
                  value,
                  false,
                  locale === "pt" ? "pt-BR" : "en-US",
                )
              : value.toFixed(2)}
          </motion.h3>
        </div>

        {change !== undefined && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: delay + 0.3 }}
            className="flex items-center gap-2"
          >
            <span
              className={`text-sm font-semibold ${changeColor} flex items-center gap-1`}
            >
              <span className="text-base">{changeIcon}</span>
              {formatPercent(Math.abs(change))}
            </span>
            <span className="text-xs text-gray-500">{label}</span>
          </motion.div>
        )}
      </div>

      {/* Corner accent */}
      <div
        className={`absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br ${gradient} opacity-10 rounded-full blur-3xl`}
      />
    </motion.div>
  );
}
