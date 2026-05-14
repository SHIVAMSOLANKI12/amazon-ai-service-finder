"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, ArrowRight, Zap, Shield, Globe, Cpu, BarChart3, Rocket } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen relative bg-grid overflow-hidden">
      <Navbar />
      
      {/* Premium Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-primary/20 rounded-full bg-blob animate-blob" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-secondary/20 rounded-full bg-blob animate-blob animation-delay-2000" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-brand-accent/10 rounded-full bg-blob animate-blob animation-delay-4000" />
      </div>

      {/* Hero Section */}
      <section className="pt-48 pb-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full glass border-white/10 text-brand-primary text-sm font-semibold mb-10 shadow-lg shadow-brand-primary/5"
          >
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span className="tracking-wide">AI-Powered Ecosystem Discovery Engine</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-6xl md:text-9xl font-black tracking-tight mb-10 leading-[0.85] text-white"
          >
            THE FUTURE OF <br />
            <span className="bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent bg-clip-text text-transparent filter drop-shadow-[0_0_30px_rgba(0,242,255,0.3)]">
              AMAZON TECH
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-xl md:text-2xl max-w-3xl mx-auto mb-16 leading-relaxed font-light"
          >
            Our adaptive neural engine analyzes your workflow to architect the perfect Amazon service stack for your business or lifestyle.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8"
          >
            <Link href="/quiz">
              <button className="group relative bg-white text-black px-12 py-6 rounded-2xl font-black text-xl uppercase tracking-tighter transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(255,255,255,0.15)] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <span className="relative z-10 flex items-center gap-3">
                  Initiate Analysis <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </span>
              </button>
            </Link>
            
            <button className="px-12 py-6 rounded-2xl font-bold text-white hover:bg-white/5 transition-all glass-card border-white/5 group">
              Explore Ecosystem <BarChart3 className="inline ml-2 w-5 h-5 opacity-50 group-hover:opacity-100 transition-opacity" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Feature Section with Premium Cards */}
      <section className="py-32 px-6 max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              icon: Cpu,
              title: "Neural Branching",
              desc: "Dynamic quiz logic that evolves with every click, ensuring zero irrelevant questions.",
              color: "brand-primary"
            },
            {
              icon: Rocket,
              title: "AI Optimization",
              desc: "Leveraging state-of-the-art LLMs to process your profile against 200+ Amazon services.",
              color: "brand-secondary"
            },
            {
              icon: Shield,
              title: "Enterprise Ready",
              desc: "From startup scaling to industrial-grade infrastructure recommendations.",
              color: "brand-accent"
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[2.5rem] border-white/5 hover:border-white/10 transition-all duration-500 group relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-${feature.color}/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700`} />
              
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/10 group-hover:scale-110 transition-transform">
                <feature.icon className={`w-8 h-8 text-${feature.color}`} />
              </div>
              <h3 className="text-2xl font-black mb-4 tracking-tight">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-lg">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
