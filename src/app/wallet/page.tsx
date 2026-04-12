"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Wallet, 
  Plus, 
  ArrowLeft,
  Search,
  History,
  TrendingUp,
  TrendingDown,
  Gift,
  CreditCard,
  Zap,
  Star,
  ChevronRight,
  ShieldCheck,
  Smartphone,
  Info,
  CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  label: string;
  date: string;
  amount: number;
  status: 'completed' | 'pending';
}

export default function WalletPage() {
  const [balance, setBalance] = useState(450);
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: "1",
      type: 'debit',
      label: "Order #TR-1294: Everlasting Rose Box",
      date: "24 Feb, 2026",
      amount: 1899,
      status: 'completed'
    },
    {
      id: "2",
      type: 'credit',
      label: "Gift Card Redemmed: #G-5521",
      date: "20 Feb, 2026",
      amount: 2000,
      status: 'completed'
    },
    {
      id: "3",
      type: 'credit',
      label: "Reward: Birthday Points Conversion",
      date: "15 Feb, 2026",
      amount: 349,
      status: 'completed'
    }
  ]);

  return (
    <div className="min-h-screen bg-background transition-colors duration-500 pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        
        {/* Superior Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-16">
            <div className="flex items-center gap-8">
                <Link href="/profile" className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-xl group">
                    <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                </Link>
                <div>
                    <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-2">
                        <Wallet className="w-4 h-4" />
                        Treasury Management
                    </div>
                    <h1 className="text-4xl md:text-6xl font-playfair font-black tracking-tighter italic leading-none">
                        Digital <span className="not-italic text-primary">Wallet.</span>
                    </h1>
                </div>
            </div>
            <div className="flex items-center gap-4 bg-accent/20 px-8 py-4 rounded-[2rem] border border-border/10 backdrop-blur-xl">
                <div className="flex flex-col text-right">
                    <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40">Verified Security</span>
                    <span className="text-xs font-black text-primary italic">GiftSpark Encryption</span>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shadow-inner">
                    <ShieldCheck className="w-6 h-6" />
                </div>
            </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
            {/* Left Column: Balance & Top-up */}
            <div className="lg:col-span-4 space-y-12">
                {/* Balance Card */}
                <div className="relative bg-black text-white p-12 rounded-[3.5rem] shadow-2xl overflow-hidden group">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-primary/30 blur-[100px] rounded-full group-hover:scale-125 transition-transform duration-1000" />
                    <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary/10 blur-[80px] rounded-full" />
                    
                    <div className="relative z-10 flex flex-col justify-between h-full space-y-12">
                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-black uppercase tracking-[0.4em] opacity-30">Current Balance</h3>
                            <Zap className="w-6 h-6 text-primary fill-primary animate-pulse" />
                        </div>
                        <div>
                            <span className="text-sm font-black opacity-30 mb-2 block uppercase tracking-widest italic">Indian Rupee (INR)</span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-6xl font-playfair font-black">₹{balance}</span>
                                <span className="text-sm font-black text-primary italic">CR</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 text-xs font-black opacity-40 italic tracking-widest">
                            <History className="w-4 h-4" />
                            SECURED TRANSFERS ONLY
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid gap-4">
                    <button className="flex items-center justify-between p-6 bg-primary text-white rounded-3xl shadow-xl shadow-primary/20 hover:scale-105 transition-all group">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                                <Plus className="w-6 h-6 group-hover:rotate-90 transition-all" />
                            </div>
                            <span className="font-bold text-lg uppercase tracking-wider">Add Credits</span>
                        </div>
                        <ChevronRight className="w-5 h-5 opacity-40 group-hover:translate-x-1 transition-all" />
                    </button>
                    <button className="flex items-center justify-between p-6 bg-accent/40 rounded-3xl hover:bg-primary/10 transition-all group border border-border/10">
                        <div className="flex items-center gap-4 text-foreground">
                            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                <Gift className="w-6 h-6" />
                            </div>
                            <span className="font-bold text-lg uppercase tracking-wider">Redeem Gift Card</span>
                        </div>
                        <ChevronRight className="w-5 h-5 opacity-30 group-hover:translate-x-1 transition-all" />
                    </button>
                </div>
            </div>

            {/* Right Column: Transaction Registry */}
            <div className="lg:col-span-8 flex flex-col">
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-playfair font-black uppercase tracking-widest opacity-80 italic">Registry.</h2>
                        <div className="h-[2px] w-20 bg-primary/20" />
                    </div>
                </div>

                <div className="bg-card rounded-[3rem] border border-border/10 shadow-xl overflow-hidden flex-1 flex flex-col min-h-[500px]">
                    <div className="p-8 md:p-12 space-y-10 flex-1 overlow-y-auto no-scrollbar">
                        {transactions.map((tx) => (
                            <div key={tx.id} className="flex items-center justify-between group">
                                <div className="flex items-center gap-6">
                                    <div className={cn(
                                        "w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 duration-500",
                                        tx.type === 'credit' ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                                    )}>
                                        {tx.type === 'credit' ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="font-bold text-lg group-hover:text-primary transition-colors">{tx.label}</h4>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-foreground/30 italic">{tx.date} • {tx.status}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={cn(
                                        "text-2xl font-playfair font-black",
                                        tx.type === 'credit' ? "text-green-500" : "text-foreground"
                                    )}>
                                        {tx.type === 'credit' ? "+" : "-"}₹{tx.amount}
                                    </span>
                                    <div className="flex items-center justify-end gap-1.5 mt-1">
                                        <CheckCircle2 className="w-3 h-3 text-green-500/50" />
                                        <span className="text-[9px] font-black opacity-20 uppercase tracking-widest">Valid Trace</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom Info Row */}
                    <div className="bg-accent/20 p-8 border-t border-border/10 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-background rounded-xl flex items-center justify-center">
                                <Info className="w-4 h-4 text-primary" />
                            </div>
                            <p className="text-[10px] font-bold text-foreground/40 max-w-sm italic">These credits are non-transferable and can only be used within the GiftSpark ecosystem.</p>
                        </div>
                        <Link href="/loyalty" className="text-[10px] font-black text-primary uppercase tracking-[0.3em] hover:scale-105 transition-all">View Loyalty Rewards →</Link>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
