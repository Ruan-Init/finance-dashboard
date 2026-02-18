"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownLeft, RefreshCw, PieChart } from "lucide-react";

import { useApp } from "@/context/AppContext";
import { translations } from "@/lib/translations";

const actions = (t: (key: keyof (typeof translations)["en"]) => string) => [
  {
    icon: ArrowDownLeft,
    label: t("buy"),
    gradient: "from-neon-cyan to-neon-blue",
    delay: 0,
  },
  {
    icon: ArrowUpRight,
    label: t("sell"),
    gradient: "from-neon-pink to-neon-orange",
    delay: 0.1,
  },
  {
    icon: RefreshCw,
    label: t("swap"),
    gradient: "from-neon-purple to-neon-pink",
    delay: 0.2,
  },
  {
    icon: PieChart,
    label: t("analyze"),
    gradient: "from-neon-blue to-neon-purple",
    delay: 0.3,
  },
];

export default function QuickActions() {
  const { t } = useApp();
  const list = actions(t);
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-8">
      {list.map(({ icon: Icon, label, gradient, delay }) => (
        <motion.button
          key={label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`glass-card p-4 flex flex-col items-center gap-2 hover:shadow-lg transition-all group relative overflow-hidden`}
        >
          <div
            className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity`}
          />

          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center relative z-10`}
          >
            <Icon className="w-6 h-6 text-white" />
          </div>

          <span className="text-sm font-semibold text-secondary group-hover:text-primary transition-colors relative z-10">
            {label}
          </span>
        </motion.button>
      ))}
    </div>
  );
}
