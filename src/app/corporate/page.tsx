"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Gift, 
  ArrowLeft,
  Building2,
  Users,
  Trophy,
  Zap,
  Star,
  ShieldCheck,
  CheckCircle2,
  Send,
  Sparkles,
  Briefcase,
  ChevronRight,
  Globe,
  Clock,
  Layers,
  Palette
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function CorporateGiftingPage() {
  const [inquirySent, setInquirySent] = useState(false);

  return (
    <div className="min-h-screen bg-background transition-colors duration-500 pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-10 flex flex-col">
        
        {/* Superior Header */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 mb-20 bg-primary/5 p-12 md:p-20 rounded-[4rem] border border-primary/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full -mr-32 -mt-32" />
            
            <div className="relative z-10 flex-1 space-y-10">
                <div className="flex items-center gap-6">
                    <Link href="/profile" className="w-14 h-14 bg-white/10 dark:bg-black/10 rounded-2xl flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-xl group/back">
                        <ArrowLeft className="w-6 h-6 group-hover/back:-translate-x-1 transition-transform" />
                    </Link>
                    <div>
                        <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-2">
                            <Building2 className="w-4 h-4" />
                            Enterprise Solutions
                        </div>
                        <h1 className="text-5xl md:text-7xl font-playfair font-black tracking-tighter italic leading-none transition-colors duration-500">
                             Corporate <span className="not-italic text-primary">Gifting.</span>
                        </h1>
                    </div>
                </div>
                <p className="text-lg md:text-xl text-foreground/50 font-medium italic max-w-2xl leading-relaxed transition-colors duration-500">
                    Elevate your business relationships with our bespoke concierge gifting service. From employee recognition to elite client appreciation, we handle every detail of your corporate treasury.
                </p>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-4">
                {[
                    { label: "Business Clients", value: "2.5K+", icon: Users },
                    { label: "Global Reach", value: "18+ Countries", icon: Globe },
                ].map((stat) => (
                    <div key={stat.label} className="bg-card/40 backdrop-blur-md p-8 rounded-[2.5rem] border border-border/10">
                        <stat.icon className="w-8 h-8 text-primary mb-6" />
                        <h4 className="text-3xl font-playfair font-black">{stat.value}</h4>
                        <p className="text-[10px] font-black uppercase tracking-widest text-foreground/20 italic">{stat.label}</p>
                    </div>
                ))}
            </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-20">
            {/* Left Column: Solutions & Features */}
            <div className="lg:col-span-12 space-y-20">
                <div className="grid md:grid-cols-3 gap-10">
                   {[
                        { title: "Employee Kits", desc: "Curated welcome and performance kits designed for the modern workspace.", icon: Layers },
                        { title: "Bespoke Branding", desc: "Seamless logo integration and premium customized packaging for every item.", icon: Palette },
                        { title: "Smart Scheduling", desc: "Automated birthday and event alerts synced with your corporate directory.", icon: Clock },
                   ].map((feature, i) => (
                       <div key={i} className="group bg-card p-10 rounded-[3rem] border border-border/10 hover:shadow-2xl transition-all duration-500 overflow-hidden relative">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 blur-2xl group-hover:scale-150 transition-transform" />
                            <div className="w-16 h-16 bg-accent/30 rounded-2xl flex items-center justify-center text-primary mb-8 shadow-inner group-hover:bg-primary group-hover:text-white transition-all duration-700">
                                <feature.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-playfair font-black mb-4 group-hover:text-primary transition-colors">{feature.title}</h3>
                            <p className="text-sm text-foreground/40 leading-relaxed font-medium transition-colors duration-500 italic">{feature.desc}</p>
                       </div>
                   ))}
                </div>

                {/* Inquiry Form Section */}
                <div className="relative group bg-black text-white p-12 md:p-20 rounded-[4rem] shadow-2xl overflow-hidden mb-12">
                     <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full -mr-32 -mt-32" />
                     
                     <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-10">
                            <h2 className="text-4xl md:text-5xl font-playfair font-black tracking-tight leading-tight">Ready to start your <span className="text-primary italic">Manifest.</span></h2>
                            <p className="text-white/40 leading-relaxed italic pr-12">Our concierge team will reach out within 24 hours to design your exclusive corporate gifting strategy.</p>
                            
                            <div className="space-y-6">
                                {[
                                    "Volume-based dynamic pricing",
                                    "Global white-glove delivery",
                                    "Dedicated account concierge",
                                    "Bespoke packaging protocols"
                                ].map((item) => (
                                    <div key={item} className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-white/60 italic">
                                        <CheckCircle2 className="w-4 h-4 text-primary" />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white/[0.03] p-10 md:p-12 rounded-[3.5rem] border border-white/5 space-y-8 backdrop-blur-2xl">
                             <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-white/20 px-2 block italic">Corporate Name</label>
                                    <input className="w-full bg-white/5 border border-white/5 focus:border-primary/40 focus:outline-none rounded-2xl py-4 px-6 text-sm font-bold" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-white/20 px-2 block italic">Expected Volume</label>
                                    <select className="w-full bg-white/5 border border-white/5 focus:border-primary/40 focus:outline-none rounded-2xl py-4 px-6 text-sm font-bold">
                                        <option>10-50 units</option>
                                        <option>50-200 units</option>
                                        <option>200+ units</option>
                                    </select>
                                </div>
                             </div>
                             <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-white/20 px-2 block italic">Official Relay (Email)</label>
                                <input className="w-full bg-white/5 border border-white/5 focus:border-primary/40 focus:outline-none rounded-2xl py-4 px-6 text-sm font-bold" />
                             </div>
                             <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-white/20 px-2 block italic">Mission Objective</label>
                                <textarea className="w-full bg-white/5 border border-white/5 focus:border-primary/40 focus:outline-none rounded-[2rem] py-4 px-6 text-sm font-bold min-h-[120px]" />
                             </div>
                             <button className="w-full bg-primary text-white font-black py-5 rounded-[2.5rem] flex items-center justify-center gap-4 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20 text-[10px] uppercase tracking-[0.3em]">
                                 <Send className="w-5 h-5" />
                                 Initialize Blueprint
                             </button>
                        </div>
                     </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
