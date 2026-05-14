"use client";

import { motion } from "framer-motion";

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export default function ProgressIndicator({ currentStep, totalSteps }: ProgressIndicatorProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto mb-16 relative z-10">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
          Analysis Progress
        </span>
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary">
          {Math.round(progress)}%
        </span>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden backdrop-blur-sm border border-white/5">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-full bg-gradient-to-r from-brand-secondary via-brand-primary to-brand-accent relative"
        >
          <div className="absolute inset-0 bg-[length:20px_20px] bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full blur-sm opacity-50" />
        </motion.div>
      </div>
    </div>
  );
}
