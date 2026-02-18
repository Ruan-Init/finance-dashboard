"use client";

import { motion } from "framer-motion";
import { Wallet, Bell, Settings, User } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggle from "@/components/LanguageToggle";
import { useApp } from "@/context/AppContext";

export default function Header() {
  const { t } = useApp();
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative z-20 mb-8"
    >
      <div className="flex items-center justify-between flex-wrap">
        {/* Logo / Title */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-neon-pink via-neon-purple to-neon-blue flex items-center justify-center glow-purple">
            <Wallet className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
          </div>
          {/* hide text on very small screens to save space */}
          <div className="hidden sm:block">
            <h1 className="text-lg sm:text-2xl font-bold gradient-text">
              WealthFlow
            </h1>
            <p className="text-[10px] sm:text-xs text-gray-400">
              {t("investmentDashboard")}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* theme & language toggles */}
          <ThemeToggle />
          <LanguageToggle />

          <button className="p-2.5 rounded-xl glass-card hover:scale-105 transition-transform">
            <Bell className="w-5 h-5 text-gray-400" />
          </button>
          <button className="p-2.5 rounded-xl glass-card hover:scale-105 transition-transform">
            <Settings className="w-5 h-5 text-gray-400" />
          </button>
          <button className="p-2.5 rounded-xl bg-gradient-to-br from-neon-pink to-neon-purple hover:scale-105 transition-transform glow-purple">
            <User className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
