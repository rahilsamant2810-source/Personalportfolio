"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Target } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroProps {
  name: string;
  title: string;
  tagline: string;
  location: string;
  education: string;
}

export function Hero({ name, title, tagline, location, education }: HeroProps) {
  const scrollDown = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-3xl animate-pulse-glow" />
      
      <div className="absolute top-0 left-0 right-0 h-[300px] bg-gradient-to-b from-primary/10 to-transparent" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative z-10 section-container text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 border-primary/20"
        >
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-primary">Aerospace Engineering Portfolio</span>
        </motion.div>

        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          <span className="text-gradient">{name}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mb-6"
        >
          <span className="text-gradient-primary text-2xl sm:text-3xl lg:text-4xl font-medium">
            {title}
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-xl sm:text-2xl text-slate-300 max-w-3xl mx-auto mb-10 font-light leading-relaxed"
        >
          "{tagline}"
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <div className="flex items-center gap-3 px-4 py-2 glass-card rounded-full border-primary/20">
            <Target className="h-4 w-4 text-primary" />
            <span className="text-sm text-slate-300">{location}</span>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 glass-card rounded-full border-primary/20">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-slate-300">{education}</span>
          </div>
        </motion.div>

        <motion.button
          onClick={scrollDown}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="btn-primary group"
          aria-label="Scroll to about section"
        >
          Explore My Journey
          <ArrowDown className="ml-2 h-5 w-5 transition-transform group-hover:translate-y-1" />
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 flex items-center justify-center gap-8 text-slate-500 text-sm"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>Real-time Data</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span>Live Systems</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span>Mission Ready</span>
          </div>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={scrollDown}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 p-3 rounded-full glass-card border-primary/20 hover:border-primary/50 transition-colors animate-float"
        aria-label="Scroll down"
      >
        <ArrowDown className="h-6 w-6 text-primary" />
      </motion.button>

      <div className="absolute bottom-8 left-8 right-8 flex justify-between text-xs text-slate-500">
        <span>SYSTEM: ONLINE</span>
        <span>ALT: 0 FT</span>
        <span>SPD: 0 KT</span>
      </div>
    </section>
  );
}