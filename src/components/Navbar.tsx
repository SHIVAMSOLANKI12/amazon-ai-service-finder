"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Sparkles, LayoutPanelLeft } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-8 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass rounded-[2rem] px-8 py-4 pointer-events-auto border-white/5 shadow-2xl shadow-black/50">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 bg-white text-black rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-500 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            <LayoutPanelLeft className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tighter text-white leading-none">
              FINDER<span className="text-brand-primary">.AI</span>
            </span>
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mt-1">
              Neural Core v2
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {["Ecosystem", "Solutions", "Architecture", "Pricing"].map((item) => (
            <Link 
              key={item}
              href="#" 
              className="text-sm font-bold text-zinc-400 hover:text-white transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-primary group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 bg-brand-primary text-black px-6 py-3 rounded-2xl text-sm font-black uppercase tracking-tighter transition-all hover:shadow-[0_0_30px_rgba(0,242,255,0.4)]"
        >
          <Sparkles className="w-4 h-4" />
          Portal
        </motion.button>
      </div>
    </nav>
  );
}
