"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { transactions } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { format } from "date-fns";
import { ptBR, enUS } from "date-fns/locale";
import { useApp } from "@/context/AppContext";

export default function TransactionList() {
  const { t, locale } = useApp();
  const dateLocale = locale === "pt" ? ptBR : enUS;
  const dateFormat = locale === "pt" ? "dd/MM/yyyy" : "MMM dd, yyyy";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="glass-card p-6"
    >
      <div className="mb-6">
        <h3 className="text-xl font-bold text-primary mb-1">
          {t("recentTransactions")}
        </h3>
        <p className="text-sm text-gray-400">{t("latestActivity")}</p>
      </div>

      <div className="space-y-3 overflow-x-auto">
        {transactions.map((tx, index) => {
          const isBuy = tx.type === "buy";
          return (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
              className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] dark:bg-black/[0.02] hover:bg-white/[0.05] dark:hover:bg-black/[0.05] transition-all cursor-pointer group border border-white/[0.03]"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isBuy ? "bg-neon-cyan/10" : "bg-neon-pink/10"
                  }`}
                >
                  {isBuy ? (
                    <ArrowDownLeft className="w-5 h-5 text-neon-cyan" />
                  ) : (
                    <ArrowUpRight className="w-5 h-5 text-neon-pink" />
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-semibold uppercase ${isBuy ? "text-neon-cyan" : "text-neon-pink"}`}
                    >
                      {t(isBuy ? "buy" : "sell")}
                    </span>
                    <span className="text-sm font-bold text-primary">
                      {tx.asset}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {formatCurrency(
                      tx.amount,
                      false,
                      locale === "pt" ? "pt-BR" : "en-US",
                    )}{" "}
                    @{" "}
                    {formatCurrency(
                      tx.price,
                      false,
                      locale === "pt" ? "pt-BR" : "en-US",
                    )}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-sm font-bold text-primary">
                  {formatCurrency(
                    tx.total,
                    false,
                    locale === "pt" ? "pt-BR" : "en-US",
                  )}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {format(new Date(tx.date), dateFormat, {
                    locale: dateLocale,
                  })}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <button className="w-full mt-4 py-3 rounded-xl glass-card text-sm font-semibold text-secondary hover:text-primary hover:bg-white/[0.05] dark:hover:bg-black/[0.05] transition-all">
        {t("viewAllTransactions")}
      </button>
    </motion.div>
  );
}
