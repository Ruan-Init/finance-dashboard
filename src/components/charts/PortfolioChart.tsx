"use client";

import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { portfolioHistory } from "@/lib/data";
import { format } from "date-fns";
import { formatCurrency } from "@/lib/utils";
import { useApp } from "@/context/AppContext";
import { ptBR, enUS } from "date-fns/locale";

const CustomTooltip = ({ active, payload }: any) => {
  const { locale } = useApp();
  const dateLoc = locale === "pt" ? ptBR : enUS;
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="glass-card p-3 border border-white/10">
      <p className="text-xs text-gray-400 mb-1">
        {format(
          new Date(payload[0].payload.date),
          locale === "pt" ? "dd/MM/yyyy" : "MMM dd, yyyy",
          { locale: dateLoc },
        )}
      </p>
      <p className="text-sm font-bold gradient-text">
        {formatCurrency(
          payload[0].value,
          false,
          locale === "pt" ? "pt-BR" : "en-US",
        )}
      </p>
    </div>
  );
};

export default function PortfolioChart() {
  const { t, locale } = useApp();
  const dateLoc = locale === "pt" ? ptBR : enUS;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="glass-card p-6 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 via-transparent to-neon-blue/5" />

      <div className="relative z-10">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-primary mb-1">
            {t("portfolioValue")}
          </h3>
          <p className="text-sm text-gray-400">{t("last30Days")}</p>
        </div>

        <div className="h-60 md:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={portfolioHistory}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="portfolioGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#FF006E" stopOpacity={0.4} />
                  <stop offset="50%" stopColor="#8338EC" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#3A86FF" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FF006E" />
                  <stop offset="50%" stopColor="#8338EC" />
                  <stop offset="100%" stopColor="#3A86FF" />
                </linearGradient>
              </defs>

              <XAxis
                dataKey="date"
                tickFormatter={(date) =>
                  format(new Date(date), locale === "pt" ? "dd/MM" : "MMM dd", {
                    locale: dateLoc,
                  })
                }
                stroke="#4a5568"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />

              <YAxis
                tickFormatter={(value) => {
                  const currency = formatCurrency(
                    value,
                    false,
                    locale === "pt" ? "pt-BR" : "en-US",
                  );
                  // simple thousands shorthand
                  return currency;
                }}
                stroke="#4a5568"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                width={60}
              />

              <Tooltip
                content={<CustomTooltip />}
                cursor={{ stroke: "#8338EC", strokeWidth: 1 }}
              />

              <Area
                type="monotone"
                dataKey="value"
                stroke="url(#lineGradient)"
                strokeWidth={3}
                fill="url(#portfolioGradient)"
                animationDuration={2000}
                animationEasing="ease-in-out"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Chart legend */}
        <div className="mt-4 flex items-center justify-center gap-6 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-neon-pink to-neon-purple" />
            <span className="text-gray-400">{t("valueGrowth")}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-neon-cyan" />
            <span className="text-gray-400">
              {t("current")}:{" "}
              {formatCurrency(
                portfolioHistory[portfolioHistory.length - 1].value,
                false,
                locale === "pt" ? "pt-BR" : "en-US",
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Corner gradient accent */}
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 rounded-full blur-3xl" />
    </motion.div>
  );
}
