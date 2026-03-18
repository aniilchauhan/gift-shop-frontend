"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Award, 
  Plus, 
  ArrowLeft,
  Search,
  Gift,
  Zap,
  Star,
  ChevronRight,
  ShieldCheck,
  Smartphone,
  Info,
  Trophy,
  History,
  TrendingUp,
  Ticket,
  Lock,
  Sparkles,
  Users
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoyaltyPage() {
  const [points, setPoints] = useState(850);
  const nextTierPoints = 1500;
  const progress = (points / nextTierPoints) * 100;

  const coupons = [
    { title: "20% OFF Site-wide", cost: 500, type: "DISCOUNT" },
    { title: "Free Express Shipping", cost: 250, type: "SERVICE" },
    { title: "Exclusive Luxe Gift Box", cost: 1200, type: "PRODUCT" },
    { title: "AI Assistant Unlocked (1 Month)", cost: 400, type: "ACCESS" }
  ];

  return (
    <div className="min-h-screen bg-background transition-colors duration-500 pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-10 flex flex-col">
        
        {/* Superior Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-16">
            <div className="flex items-center gap-8">
                <Link href="/profile" className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-xl group">
                    <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                </Link>
                <div>
                    <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-2">
                        <Award className="w-4 h-4" />
                        Elite Recognition
                    </div>
                    <h1 className="text-4xl md:text-6xl font-playfair font-black tracking-tighter italic leading-none">
                        Loyalty & <span className="not-italic text-primary">Rewards.</span>
                    </h1>
                </div>
            </div>
            <div className="flex items-center gap-4 bg-accent/20 px-8 py-4 rounded-[2rem] border border-border/10 backdrop-blur-xl">
                <div className="flex flex-col text-right">
                    <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40">Loyalty Status</span>
                    <span className="text-xs font-black text-primary italic">GiftSpark Silver</span>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shadow-inner">
                    <Star className="w-6 h-6 fill-primary" />
                </div>
            </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
            {/* Left Column: Progress & Tier Status */}
            <div className="lg:col-span-12">
                <div className="relative bg-black text-white p-12 md:p-20 rounded-[4rem] shadow-2xl overflow-hidden group mb-12">
                    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/20 blur-[150px] rounded-full -mr-64 -mt-64 group-hover:scale-125 transition-transform duration-1000" />
                    
                    <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
                        <div className="space-y-10">
                            <div className="space-y-4">
                               <div className="flex items-center gap-4">
                                  <Trophy className="w-8 h-8 text-primary animate-float" />
                                  <span className="text-sm font-black uppercase tracking-[0.4em] opacity-30">Silver Tier Status</span>
                               </div>
                               <h2 className="text-4xl md:text-6xl font-playfair font-black tracking-tight leading-tight">Rising to Gold <span className="text-primary italic">Elite.</span></h2>
                            </div>
                            
                            <div className="space-y-6">
                                <div className="flex justify-between items-end mb-2">
                                    <p className="text-sm font-bold opacity-40 uppercase tracking-widest italic">Experience progress</p>
                                    <p className="text-2xl font-playfair font-black text-primary">{points} <span className="text-xs font-black opacity-30 italic">/ {nextTierPoints}</span></p>
                                </div>
                                <div className="w-full bg-white/10 h-4 rounded-full overflow-hidden p-1 shadow-inner">
                                    <div 
                                        className="h-full bg-gradient-to-r from-primary to-primary-foreground rounded-full transition-all duration-1000 ease-out shadow-[0_0_20px_2px_rgba(var(--primary-rgb),0.5)]"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>
                                <p className="text-xs font-bold opacity-30 max-w-sm italic tracking-wide">Spend ₹650 more to unlock Gold tier benefits and earn 2x reward points per purchase.</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            {[
                                { label: "Points Earned", value: "850", icon: TrendingUp },
                                { label: "Rewards Claimed", value: "12", icon: Gift },
                                { label: "Store Visits", value: "48", icon: Smartphone },
                                { label: "Community Status", value: "Top 5%", icon: Users },
                            ].map((stat, i) => (
                                <div key={stat.label} className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5 backdrop-blur-md hover:bg-white/10 transition-all group">
                                    <stat.icon className="w-8 h-8 text-primary mb-6 transition-transform group-hover:scale-110" />
                                    <p className="text-[10px] font-black uppercase tracking-widest opacity-30 mb-1">{stat.label}</p>
                                    <h4 className="text-2xl font-playfair font-black">{stat.value}</h4>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-playfair font-black uppercase tracking-widest opacity-80 italic">Marketplace.</h2>
                        <div className="h-[2px] w-20 bg-primary/20" />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {coupons.map((coupon, i) => (
                       <div key={coupon.title} className="group bg-card rounded-[3rem] p-10 border border-border/10 hover:border-primary/40 transition-all duration-500 flex flex-col items-center text-center relative overflow-hidden shadow-xl">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                            
                            <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 mb-8 shadow-inner">
                                <Ticket className="w-8 h-8" />
                            </div>

                            <div className="flex-1 space-y-2 mb-10">
                                <p className="text-[10px] font-black uppercase tracking-widest opacity-30 italic">{coupon.type}</p>
                                <h3 className="text-xl font-playfair font-black leading-tight group-hover:text-primary transition-colors">{coupon.title}</h3>
                            </div>

                            <button className={cn(
                                "w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-black text-[10px] uppercase tracking-widest transition-all shadow-lg",
                                points >= coupon.cost 
                                    ? "bg-primary text-white hover:scale-105 active:scale-95" 
                                    : "bg-accent/40 text-foreground/20 cursor-not-allowed"
                            )}>
                                {points >= coupon.cost ? (
                                    <>Redeem: {coupon.cost} Pts</>
                                ) : (
                                    <><Lock className="w-3.5 h-3.5" /> Insufficient Pts</>
                                )}
                            </button>
                       </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
