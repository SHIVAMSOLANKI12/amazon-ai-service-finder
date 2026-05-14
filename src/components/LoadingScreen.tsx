"use client";

import { motion } from "framer-motion";
import { Sparkles, Brain, Cpu, Database, Zap } from "lucide-react";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [text, setText] = useState("Initializing neural link...");
  const texts = [
    "Initializing neural link...",
    "Scanning Amazon ecosystem...",
    "Synthesizing user data...",
    "Optimizing architecture...",
    "Finalizing dashboard..."
  ];

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % texts.length;
      setText(texts[i]);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] relative z-10 px-6 text-center">
      <div className="relative mb-20">
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
          className="w-48 h-48 rounded-full border border-brand-primary/20 flex items-center justify-center relative"
        >
          <div className="absolute inset-0 bg-brand-primary/5 rounded-full blur-2xl animate-pulse" />
          <Brain className="w-16 h-16 text-brand-primary" />
          
          {/* Orbiting particles */}
          {[0, 120, 240].map((angle, idx) => (
            <motion.div
              key={idx}
              className="absolute w-3 h-3 bg-brand-secondary rounded-full"
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
                delay: idx * 0.5
              }}
              style={{
                top: "50%",
                left: "50%",
                marginTop: "-6px",
                marginLeft: "-6px",
                transformOrigin: "80px 80px"
              }}
            />
          ))}
        </motion.div>
        
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[-20px] border border-dashed border-zinc-700/50 rounded-full"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight">
          {text}
        </h3>
        <p className="text-zinc-500 font-mono text-[10px] uppercase tracking-[0.4em]">
          Quantum Compute Sequence in Progress
        </p>
      </motion.div>

      <div className="flex gap-6 mt-12">
        {[Cpu, Database, Zap, Sparkles].map((Icon, idx) => (
          <motion.div
            key={idx}
            animate={{ 
              y: [0, -8, 0], 
              opacity: [0.2, 1, 0.2],
              scale: [0.9, 1.1, 0.9]
            }}
            transition={{ 
              delay: idx * 0.3, 
              repeat: Infinity, 
              duration: 2,
              ease: "easeInOut"
            }}
            className="w-14 h-14 glass-card rounded-2xl flex items-center justify-center border-white/5"
          >
            <Icon className="w-6 h-6 text-brand-primary" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
