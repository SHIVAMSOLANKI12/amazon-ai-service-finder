"use client";

import { motion } from "framer-motion";
import { 
  Cloud, 
  Store, 
  Package, 
  Book, 
  Headphones, 
  Zap, 
  Mic, 
  Briefcase,
  ExternalLink,
  Cpu,
  Sparkles,
  BarChart3,
  Rocket,
  ShieldCheck,
  ZapIcon,
  Lightbulb,
  ArrowUpRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, any> = {
  Cloud, Store, Package, Book, Headphones, Zap, Mic, Briefcase
};

interface Recommendation {
  name: string;
  icon: string;
  explanation: string;
}

interface ResultsDashboardProps {
  data: {
    profileType: string;
    summary: string;
    matchPercentage: number;
    insights: string[];
    recommendedServices: Recommendation[];
    reasoning: string[];
  };
  profileScores: Record<string, number>;
  onReset: () => void;
}

export default function ResultsDashboard({ data, profileScores, onReset }: ResultsDashboardProps) {
  // Normalize scores for the chart
  const scoresArray = profileScores ? Object.entries(profileScores) : [];
  const maxScore = Math.max(...(profileScores ? Object.values(profileScores) : []), 1);
  
  const categories = scoresArray.map(([name, score]) => ({
    name: name.replace("_", " "),
    percentage: (score / maxScore) * 100
  }));

  return (
    <div className="max-w-7xl mx-auto pt-48 pb-32 px-6 relative z-10">
      {/* Back Button */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onReset}
        className="mb-10 flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-xs font-black uppercase tracking-widest group"
      >
        <span className="group-hover:-translate-x-1 transition-transform">&larr;</span> New Analysis
      </motion.button>

      {/* Top Section: Profile Hero */}
      <div className="grid lg:grid-cols-12 gap-10 mb-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-8 glass-card p-12 rounded-[4rem] flex flex-col md:flex-row gap-12 items-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-brand-primary/10 to-transparent pointer-events-none" />
          
          {/* Match Score Ring */}
          <div className="relative shrink-0">
            <svg className="w-48 h-48 transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-white/5"
              />
              <motion.circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={553}
                initial={{ strokeDashoffset: 553 }}
                animate={{ strokeDashoffset: 553 - (553 * data.matchPercentage) / 100 }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="text-brand-primary"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-black text-white">{data.matchPercentage}%</span>
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Match Score</span>
            </div>
          </div>

          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-black uppercase tracking-widest">
              <Sparkles className="w-3 h-3" /> AI Synthesis Verified
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-[1.1]">
              {data.profileType}
            </h1>
            <p className="text-lg text-zinc-400 font-light leading-relaxed max-w-xl">
              {data.summary}
            </p>
          </div>
        </motion.div>

        {/* Neural Distribution Chart */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-4 glass-card p-10 rounded-[3.5rem] border-white/5"
        >
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500">Neural Distribution</h3>
            <BarChart3 className="w-4 h-4 text-brand-primary" />
          </div>
          
          <div className="space-y-6">
            {categories.map((cat, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                  <span>{cat.name}</span>
                  <span>{Math.round(cat.percentage)}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.percentage}%` }}
                    transition={{ delay: 0.5 + idx * 0.1, duration: 1 }}
                    className="h-full bg-brand-primary shadow-[0_0_10px_rgba(0,242,255,0.3)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-12 gap-10">
        {/* Left Column: Recommendations */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-2xl font-black text-white tracking-tight">Ecosystem Architecture</h2>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {data?.recommendedServices?.map((service, idx) => {
              const Icon = iconMap[service.icon] || Cloud;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + idx * 0.15 }}
                  className="glass-card p-10 rounded-[3rem] group hover:border-brand-primary/30 transition-all duration-500 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-6 h-6 text-brand-primary" />
                  </div>
                  
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:bg-brand-primary group-hover:text-black transition-all duration-500">
                    <Icon className="w-8 h-8" />
                  </div>
                  
                  <h4 className="text-2xl font-black text-white mb-4 tracking-tight group-hover:text-brand-primary transition-colors">
                    {service.name}
                  </h4>
                  <p className="text-zinc-400 text-sm font-light leading-relaxed mb-8">
                    {service.explanation}
                  </p>
                  
                  <div className="pt-6 border-t border-white/5">
                    <button className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary hover:text-white transition-colors">
                      Configure Integration &rarr;
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Reasoning & Insights */}
        <div className="lg:col-span-4 space-y-10">
          {/* Insights Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="p-10 rounded-[3rem] bg-gradient-to-br from-brand-secondary/20 to-brand-accent/20 border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:scale-125 transition-transform duration-1000">
              <Lightbulb className="w-48 h-48" />
            </div>
            <h3 className="text-white text-xs font-black uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
              <ZapIcon className="w-4 h-4 text-brand-accent" /> Strategic Insights
            </h3>
            <div className="space-y-6 relative z-10">
              {data?.insights?.map((insight, i) => (
                <div key={i} className="space-y-2">
                  <p className="text-white font-bold text-lg leading-tight">{insight}</p>
                  <div className="h-0.5 w-8 bg-brand-accent rounded-full" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Logic Reasoning */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="glass-card p-10 rounded-[3rem] border-white/5"
          >
            <h3 className="text-zinc-500 text-xs font-black uppercase tracking-[0.2em] mb-8">Architectural Reasoning</h3>
            <div className="space-y-6">
              {data?.reasoning?.map((reason, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 font-mono text-[10px] text-brand-primary">
                    {i + 1}
                  </div>
                  <p className="text-sm text-zinc-400 font-light leading-relaxed">{reason}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* CTA Footer Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-20 glass-card p-16 rounded-[4rem] text-center relative overflow-hidden border-white/10 shadow-2xl shadow-brand-primary/5"
      >
        <div className="absolute top-[-50%] left-[-20%] w-[100%] h-[200%] bg-brand-primary/10 rounded-full blur-[120px] animate-pulse" />
        
        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-white leading-tight">Ready to synchronize?</h2>
          <p className="text-xl text-zinc-400 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
            Download your comprehensive implementation roadmap and architectural blueprints to begin your integration today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="bg-white text-black px-16 py-7 rounded-3xl font-black text-xl uppercase tracking-tighter hover:scale-105 transition-all shadow-[0_25px_60px_rgba(255,255,255,0.2)] active:scale-95">
              Download Architecture Pack
            </button>
            <button className="px-16 py-7 rounded-3xl font-black text-xl uppercase tracking-tighter text-white glass-card hover:bg-white/5 transition-all">
              Talk to Specialist
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
