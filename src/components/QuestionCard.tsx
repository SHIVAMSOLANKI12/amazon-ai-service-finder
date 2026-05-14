"use client";

import { motion } from "framer-motion";
import { Question, Option } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

interface QuestionCardProps {
  question: Question;
  onSelect: (option: Option) => void;
  currentStep: number;
  totalSteps: number;
}

export default function QuestionCard({ question, onSelect, currentStep, totalSteps }: QuestionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full max-w-2xl mx-auto relative z-10"
    >
      <div className="mb-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="h-px w-8 bg-brand-primary/50" />
          <span className="text-brand-primary font-mono text-xs tracking-[0.3em] uppercase font-bold">
            Protocol Phase {currentStep}
          </span>
        </motion.div>
        
        <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight leading-tight text-white">
          {question.question}
        </h2>
        
        {question.description && (
          <p className="text-zinc-400 text-lg md:text-xl font-light leading-relaxed">
            {question.description}
          </p>
        )}
      </div>

      <div className="grid gap-5">
        {question.options.map((option, index) => (
          <motion.button
            key={option.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            onClick={() => onSelect(option)}
            className={cn(
              "glass-card p-6 md:p-8 rounded-[2rem] text-left group flex items-center justify-between",
              "hover:border-brand-primary/30 transition-all duration-500 relative overflow-hidden",
              "hover:shadow-[0_20px_40px_rgba(0,242,255,0.05)]"
            )}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10 flex items-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-mono text-xs text-zinc-500 group-hover:text-brand-primary group-hover:border-brand-primary/50 transition-all">
                0{index + 1}
              </div>
              <span className="text-xl font-bold text-zinc-200 group-hover:text-white transition-colors">
                {option.label}
              </span>
            </div>

            <div className="relative z-10 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-primary group-hover:bg-brand-primary transition-all duration-500">
              <CheckCircle2 className="w-5 h-5 text-transparent group-hover:text-black scale-0 group-hover:scale-100 transition-all duration-500" />
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
