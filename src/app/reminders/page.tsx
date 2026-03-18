"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Calendar, 
  Plus, 
  ArrowLeft,
  Search,
  Gift,
  Zap,
  Star,
  ChevronRight,
  Bell,
  Trash2,
  Clock,
  Sparkles,
  Cake,
  Heart
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Reminder {
  id: string;
  type: 'birthday' | 'anniversary' | 'special';
  name: string;
  date: string;
  daysLeft: number;
}

export default function RemindersPage() {
  const [reminders, setReminders] = useState<Reminder[]>([
    {
      id: "1",
      type: 'birthday',
      name: "Mom's Birthday",
      date: "25 March, 2026",
      daysLeft: 7
    },
    {
      id: "2",
      type: 'anniversary',
      name: "Wedding Anniversary",
      date: "12 April, 2026",
      daysLeft: 25
    },
    {
      id: "3",
      type: 'special',
      name: "Bestie's Graduation",
      date: "05 May, 2026",
      daysLeft: 48
    }
  ]);

  return (
    <div className="min-h-screen bg-background transition-colors duration-500 pt-20 pb-20">
      <div className="max-w-6xl mx-auto px-4 md:px-10">
        
        {/* Superior Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-16">
            <div className="flex items-center gap-8">
                <Link href="/profile" className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-xl group">
                    <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                </Link>
                <div>
                    <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-2">
                        <Calendar className="w-4 h-4" />
                        Temporal Awareness
                    </div>
                    <h1 className="text-4xl md:text-6xl font-playfair font-black tracking-tighter italic leading-none">
                        Gift <span className="not-italic text-primary">Calendar.</span>
                    </h1>
                </div>
            </div>
            <button className="flex items-center gap-3 bg-primary text-white font-bold py-5 px-10 rounded-[2.5rem] shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all group">
                <Plus className="w-6 h-6 group-hover:rotate-90 transition-all font-black" />
                Add New Event
            </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
            {/* Left Column: Upcoming Timeline */}
            <div className="lg:col-span-8 flex flex-col">
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-playfair font-black uppercase tracking-widest opacity-80 italic">Timeline.</h2>
                        <div className="h-[2px] w-20 bg-primary/20" />
                    </div>
                </div>

                <div className="space-y-6">
                    {reminders.map((reminder) => (
                        <div key={reminder.id} className="group relative bg-card rounded-[3rem] p-10 border border-border/10 hover:border-primary/30 transition-all duration-500 overflow-hidden shadow-xl">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-1000" />
                            
                            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                                <div className="flex items-center gap-8 flex-1">
                                    <div className={cn(
                                        "w-20 h-20 rounded-[2rem] flex items-center justify-center shadow-2xl transition-all duration-700",
                                        reminder.type === 'birthday' ? "bg-pink-500/10 text-pink-500" :
                                        reminder.type === 'anniversary' ? "bg-red-500/10 text-red-500" : "bg-primary/10 text-primary"
                                    )}>
                                        {reminder.type === 'birthday' ? <Cake className="w-10 h-10" /> :
                                         reminder.type === 'anniversary' ? <Heart className="w-10 h-10" /> : <Star className="w-10 h-10" />}
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-3">
                                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground/20 italic">{reminder.type} Manifestation</span>
                                            {reminder.daysLeft <= 7 && (
                                                <span className="bg-red-500 text-white text-[8px] font-black px-2 py-0.5 rounded-full animate-pulse">URGENT</span>
                                            )}
                                        </div>
                                        <h3 className="text-2xl md:text-3xl font-playfair font-black tracking-tight group-hover:text-primary transition-colors">{reminder.name}</h3>
                                        <div className="flex items-center gap-4 text-xs font-bold text-foreground/40">
                                            <Clock className="w-4 h-4 text-primary" />
                                            {reminder.date}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6">
                                    <div className="text-center md:text-right hidden sm:block">
                                        <span className="text-3xl font-playfair font-black text-primary">{reminder.daysLeft}</span>
                                        <p className="text-[9px] font-black uppercase tracking-widest opacity-20 italic">Units Left</p>
                                    </div>
                                    <div className="h-10 w-[1px] bg-border/20 hidden md:block" />
                                    <div className="flex items-center gap-3">
                                        <Link href="/ai-assistant" className="w-14 h-14 bg-primary/10 hover:bg-primary hover:text-white transition-all rounded-2xl flex items-center justify-center group/btn shadow-inner">
                                            <Sparkles className="w-6 h-6 group-hover/btn:rotate-12 transition-transform" />
                                        </Link>
                                        <button className="w-14 h-14 bg-accent/40 hover:bg-red-500 hover:text-white transition-all rounded-2xl flex items-center justify-center shadow-inner">
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Column: AI Suggestions & Sync */}
            <div className="lg:col-span-4 space-y-12">
                <div className="bg-[#1e293b] text-white p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
                    <div className="relative z-10 space-y-8">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                                <Bell className="w-5 h-5 text-primary animate-ring" />
                            </div>
                            <h3 className="text-sm font-black uppercase tracking-[0.4em]">Smart Alerts</h3>
                        </div>
                        <h2 className="text-3xl font-playfair font-black leading-tight">Never miss a heartbeat.</h2>
                        <p className="text-sm text-white/40 leading-relaxed font-medium">Sync with your Google or iCloud calendar and let GiftSpark predict the perfect moments.</p>
                        <button className="w-full bg-white text-black font-black py-4 rounded-2xl flex items-center justify-center gap-4 hover:bg-primary hover:text-white transition-all uppercase tracking-widest text-[10px]">
                            Connect Personal Cloud
                        </button>
                    </div>
                    <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary/20 rounded-full blur-[80px]" />
                </div>

                <div className="bg-primary/5 border border-primary/10 rounded-[3.5rem] p-12 space-y-10 group hover:border-primary/40 transition-all">
                    <div className="flex items-center gap-4">
                        <Zap className="w-8 h-8 text-primary animate-float" />
                        <div>
                            <h3 className="text-xl font-playfair font-black">AI Gift Pick.</h3>
                            <p className="text-[10px] font-black uppercase tracking-widest opacity-30 italic">Next Prediction: Mom's B'day</p>
                        </div>
                    </div>
                    <p className="text-sm text-foreground/50 leading-relaxed font-medium italic">"Based on her love for luxury skincare and the upcoming spring season, I suggest the 'Golden Glow' wellness hamper."</p>
                    <Link href="/shop" className="inline-flex items-center gap-4 text-[10px] font-black text-primary uppercase tracking-[0.3em] group-hover:translate-x-2 transition-transform">
                        Explore Suggestions →
                    </Link>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
