"use client";

import { Info, AlertTriangle, CheckCircle, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";

type CalloutType = "info" | "warning" | "success" | "tip";

interface CalloutProps {
  children: React.ReactNode;
  type?: CalloutType;
  title?: string;
}

const styles = {
  info: "border-blue-500/20 bg-blue-500/5 text-blue-700 dark:text-blue-300",
  warning: "border-amber-500/20 bg-amber-500/5 text-amber-700 dark:text-amber-300",
  success: "border-lime-500/20 bg-lime-500/5 text-lime-700 dark:text-lime-300",
  tip: "border-purple-500/20 bg-purple-500/5 text-purple-700 dark:text-purple-300",
};

const icons = {
  info: Info,
  warning: AlertTriangle,
  success: CheckCircle,
  tip: Lightbulb,
};

export default function Callout({ children, type = "info", title }: CalloutProps) {
  const Icon = icons[type];

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={`my-6 flex gap-4 p-4 rounded-2xl border ${styles[type]}`}
    >
      <Icon className="w-5 h-5 mt-0.5 shrink-0" />
      <div className="text-sm leading-relaxed">
        {title && <div className="font-bold mb-1 uppercase tracking-tight">{title}</div>}
        <div className="opacity-90">{children}</div>
      </div>
    </motion.div>
  );
}