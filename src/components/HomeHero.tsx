"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const banners = [
  { 
    id: 1, 
    title: "5000+ New \nArrivals.", 
    subtitle: "Explore our biggest update yet with premium luxury sets for every occasion.", 
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=2000", 
    badge: "MEGA COLLECTION" 
  },
  { 
    id: 2, 
    title: "The Women \nEdit 2026.", 
    subtitle: "Handpicked jewelry, makeup and skincare sets designed to dazzle.", 
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2000", 
    badge: "EXCLUSIVE" 
  },
  { 
    id: 3, 
    title: "Luxury Sets \nUpto 40% Off.", 
    subtitle: "Bestselling hampers and premium gift boxes at unbeatable prices.", 
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=2000", 
    badge: "LIMITED OFFER" 
  },
];

export default function HomeHero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[70vh] md:h-[82vh] min-h-[600px] max-h-[900px] overflow-hidden bg-background rounded-[3rem] md:rounded-[4rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-white/5 transition-colors duration-500">

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, filter: "blur(20px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(20px)" }}
          transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
          className="absolute inset-0"
        >
          <motion.div 
            initial={{ scale: 1.2, rotate: 1 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 10, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image 
              src={banners[current].image} 
              alt={banners[current].title}
              fill
              sizes="100vw"
              className="object-cover brightness-[0.6]"
              priority
            />
          </motion.div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent opacity-80" />
          
          <div className="absolute inset-0 flex flex-col justify-end p-10 md:p-16 lg:p-24 pt-16 md:pt-20 max-w-6xl">
            <div className="space-y-10">

              <motion.div
                initial={{ x: -40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5, type: "spring", damping: 20 }}
                className="inline-flex items-center gap-4 bg-white/5 backdrop-blur-3xl text-primary border border-white/10 px-6 py-3 rounded-2xl"
              >
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_10px_rgba(var(--primary-rgb),0.8)]" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em]">
                    {banners[current].badge}
                </span>
              </motion.div>

              <motion.h1
                initial={{ y: 60, opacity: 0, skewY: 5 }}
                animate={{ y: 0, opacity: 1, skewY: 0 }}
                transition={{ delay: 0.7, duration: 1, ease: [0.23, 1, 0.32, 1] }}
                className="text-5xl md:text-7xl lg:text-[8vw] font-playfair font-black text-white leading-[0.85] tracking-tighter italic"
              >
                {banners[current].title.split('\n').map((line, i) => (
                    <span key={i} className="block last:text-primary last:not-italic">{line}</span>
                ))}
              </motion.h1>

              <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-xl md:text-2xl text-white/40 max-w-2xl font-medium leading-relaxed italic"
              >
                {banners[current].subtitle}
              </motion.p>
              
              <motion.div 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="flex flex-wrap gap-8 pt-6"
              >
                <button 
                  type="button"
                  className="bg-primary hover:bg-white hover:text-black text-white font-black px-14 py-7 rounded-[1.5rem] shadow-2xl shadow-primary/40 flex items-center gap-4 group transition-all duration-700 active:scale-95 text-[10px] uppercase tracking-[0.4em]"
                  suppressHydrationWarning
                >
                  Shop Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-500" />
                </button>
                <button 
                  type="button"
                  className="bg-white/5 hover:bg-white text-white hover:text-black backdrop-blur-3xl border border-white/10 font-black px-14 py-7 rounded-[1.5rem] transition-all duration-700 active:scale-95 text-[10px] uppercase tracking-[0.4em]"
                  suppressHydrationWarning
                >
                  View More
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Cinematic Overlays */}
      <div className="absolute top-0 right-0 p-12 hidden md:block opacity-20">
          <div className="text-right">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white">Live Support</span>
              <div className="flex items-center gap-2 justify-end mt-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-green-500">Online</span>
              </div>
          </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-16 right-16 hidden md:flex items-center gap-10 z-10">
        <div className="flex gap-4">
            {banners.map((_, i) => (
            <button
                key={i}
                onClick={() => setCurrent(i)}
                className={cn(
                "h-1.5 transition-all duration-1000 rounded-full",
                current === i ? "w-20 bg-primary" : "w-10 bg-white/20 hover:bg-white/40"
                )}
            />
            ))}
        </div>
        
        <div className="flex gap-4 p-2 bg-white/5 backdrop-blur-3xl rounded-[2.5rem] border border-white/10">
            <button 
                type="button"
                onClick={() => setCurrent((prev) => (prev - 1 + banners.length) % banners.length)}
                className="w-16 h-16 rounded-[2rem] bg-white/5 hover:bg-primary hover:text-white transition-all duration-500 flex items-center justify-center text-white/40 group"
                suppressHydrationWarning
            >
                <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>
            <button 
                type="button"
                onClick={() => setCurrent((prev) => (prev + 1) % banners.length)}
                className="w-16 h-16 rounded-[2rem] bg-white/5 hover:bg-primary hover:text-white transition-all duration-500 flex items-center justify-center text-white/40 group"
                suppressHydrationWarning
            >
                <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>
        </div>
      </div>

      <style jsx>{`
        h1 {
            text-shadow: 0 20px 80px rgba(0,0,0,0.8);
        }
      `}</style>
    </div>
  );
}
