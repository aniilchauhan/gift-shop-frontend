"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  ArrowRight, 
  Package, 
  Calendar, 
  MapPin, 
  CreditCard,
  Sparkles,
  Zap,
  Terminal,
  Fingerprint
} from "lucide-react";
import confetti from "canvas-confetti";

export default function OrderSuccessPage() {
  useEffect(() => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // since particles fall down, start a bit higher than random
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(var(--primary-rgb),0.1),transparent_70%)] pointer-events-none" />
      <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-secondary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-3xl w-full relative z-10 text-center">
        {/* Animated Icon Cluster */}
        <motion.div 
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 15, stiffness: 100 }}
            className="mb-12 relative inline-block text-primary"
        >
            <div className="w-32 h-32 bg-primary/20 rounded-[3rem] flex items-center justify-center shadow-2xl shadow-primary/40 relative">
                <CheckCircle2 className="w-16 h-16" />
                <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-2 border-dashed border-primary/30 rounded-[3rem]"
                />
            </div>
            <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-10 h-10 bg-secondary rounded-2xl flex items-center justify-center text-black shadow-xl"
            >
                <Sparkles className="w-5 h-5" />
            </motion.div>
        </motion.div>

        {/* Cinematic Headlines */}
        <div className="space-y-6 mb-16">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/10 text-[10px] font-black uppercase tracking-[0.4em] text-primary">
                <Zap className="w-3 h-3" />
                Execution Successful
            </div>
            <h1 className="text-6xl md:text-8xl font-playfair font-black italic tracking-tighter leading-none">
                Artifacts <span className="not-italic text-primary">Secured.</span>
            </h1>
            <p className="text-white/40 text-lg font-medium italic max-w-xl mx-auto leading-relaxed">
                The manifest has been locked into the neural grid. Your curated artifacts are preparing for transit through the physical layer.
            </p>
        </div>

        {/* Detailed Grid State */}
        <div className="grid md:grid-cols-2 gap-6 mb-16 px-4">
            <div className="p-8 glass-dark rounded-[2.5rem] border border-white/5 text-left group hover:border-primary/30 transition-all duration-700">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white/40 group-hover:bg-primary/20 group-hover:text-primary transition-all">
                        <Package className="w-5 h-5" />
                    </div>
                    <div>
                        <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/20">Protocol Hash</span>
                        <h4 className="font-bold text-sm">#ORD-77AC-XP21</h4>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white/40 group-hover:bg-primary/20 group-hover:text-primary transition-all">
                        <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                        <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/20">Arrival window</span>
                        <h4 className="font-bold text-sm">March 24 - 26, 2026</h4>
                    </div>
                </div>
            </div>

            <div className="p-8 glass-dark rounded-[2.5rem] border border-white/5 text-left group hover:border-primary/30 transition-all duration-700">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white/40 group-hover:bg-primary/20 group-hover:text-primary transition-all">
                        <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                        <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/20">Manifest Destination</span>
                        <h4 className="font-bold text-sm truncate max-w-[150px]">Infinite Loop, Suite 404...</h4>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-white/40 group-hover:bg-primary/20 group-hover:text-primary transition-all">
                        <Terminal className="w-5 h-5" />
                    </div>
                    <div>
                        <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/20">Network Status</span>
                        <h4 className="font-bold text-sm text-green-500 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                            Confirmed
                        </h4>
                    </div>
                </div>
            </div>
        </div>

        {/* Global Controls */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Link 
                href="/shop"
                className="w-full md:w-auto px-12 py-6 bg-white text-black font-black text-[10px] uppercase tracking-[0.4em] rounded-[2rem] hover:bg-primary hover:text-white transition-all shadow-2xl active:scale-95 text-center"
            >
                Seek More Treasures
            </Link>
            <Link 
                href="/profile"
                className="w-full md:w-auto px-12 py-6 bg-white/5 text-white/40 border border-white/10 font-black text-[10px] uppercase tracking-[0.4em] rounded-[2rem] hover:bg-white/10 hover:text-white transition-all active:scale-95 text-center flex items-center justify-center gap-4 group"
            >
                View Archive
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
        </div>

        {/* Security Substrate */}
        <div className="mt-20 flex items-center justify-center gap-8 opacity-20">
            <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.3em]">
                <Fingerprint className="w-3 h-3" />
                Identity Secured
            </div>
            <div className="w-px h-4 bg-white/30" />
            <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.3em]">
                <CreditCard className="w-3 h-3" />
                Zero-Data Retention
            </div>
        </div>
      </div>
    </div>
  );
}
