"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Settings, 
  ArrowLeft,
  User,
  Mail,
  Lock,
  Bell,
  Sun,
  Moon,
  Trash2,
  ShieldCheck,
  Smartphone,
  Info,
  ChevronRight,
  LogOut,
  Save,
  CheckCircle2,
  XCircle,
  Zap
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  
  const [formData, setFormData] = useState({
    name: user?.name || "Anil Chauhan",
    email: user?.email || "anil@example.com",
    phone: "+91 9876543210"
  });

  const [notifications, setNotifications] = useState({
    orderUpdates: true,
    promotionalOffers: true,
    newsletters: false,
    smsAlerts: true
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
        setIsSaving(false);
        setSaveStatus('success');
        setTimeout(() => setSaveStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-500 pt-20 pb-20">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        
        {/* Superior Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-16">
            <div className="flex items-center gap-8">
                <Link href="/profile" className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-xl group">
                    <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                </Link>
                <div>
                    <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-2">
                        <Settings className="w-4 h-4" />
                        System Configurations
                    </div>
                    <h1 className="text-4xl md:text-5xl font-playfair font-black tracking-tighter italic leading-none">
                        Identity <span className="not-italic text-primary">& Config.</span>
                    </h1>
                </div>
            </div>
            <button 
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-4 bg-primary text-white font-black py-5 px-10 rounded-[2.5rem] shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all group disabled:opacity-50"
            >
                {isSaving ? <Smartphone className="w-5 h-5 animate-pulse" /> : <Save className="w-5 h-5 group-hover:rotate-12 transition-transform" />}
                <span className="text-[10px] uppercase tracking-[0.3em]">Commit Changes</span>
            </button>
        </div>

        {/* Save Status Alert */}
        {saveStatus === 'success' && (
            <div className="mb-10 bg-green-500/10 border border-green-500/20 p-6 rounded-3xl flex items-center gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
                <CheckCircle2 className="w-6 h-6 text-green-500" />
                <p className="text-sm font-bold text-green-500 tracking-wide uppercase text-[10px]">Registry updated successfully across core systems.</p>
            </div>
        )}

        <div className="grid lg:grid-cols-12 gap-12">
            {/* Left Column: Form Details */}
            <div className="lg:col-span-12 space-y-12">
                
                {/* Section: Personal Intel */}
                <div className="bg-card rounded-[3.5rem] p-12 border border-border/10 shadow-2xl space-y-10 group">
                    <div className="flex items-center gap-4 mb-2">
                        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                            <User className="w-5 h-5" />
                        </div>
                        <h2 className="text-2xl font-playfair font-black uppercase tracking-widest opacity-80 italic">Personal Intel.</h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-10">
                        <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30 px-2 block italic">Core Identifier</label>
                            <div className="relative group">
                                <User className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20 group-focus-within:text-primary transition-all" />
                                <input 
                                    className="w-full bg-accent/30 border border-border/10 focus:border-primary/40 focus:outline-none rounded-2xl py-4 pl-14 pr-6 font-bold text-sm shadow-sm"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30 px-2 block italic">Communication Relay</label>
                            <div className="relative group">
                                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20 group-focus-within:text-primary transition-all" />
                                <input 
                                    className="w-full bg-accent/30 border border-border/10 focus:border-primary/40 focus:outline-none rounded-2xl py-4 pl-14 pr-6 font-bold text-sm shadow-sm"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section: System Modifiers */}
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Theme & Prefs */}
                    <div className="bg-card rounded-[3.5rem] p-12 border border-border/10 shadow-xl space-y-10">
                        <div className="flex items-center gap-4">
                            <Zap className="w-8 h-8 text-primary animate-float" />
                            <h2 className="text-xl font-playfair font-black uppercase tracking-widest opacity-80 italic">Appearance.</h2>
                        </div>
                        
                        <div className="space-y-6">
                            <div 
                                onClick={toggleTheme}
                                className="flex items-center justify-between p-6 bg-accent/30 rounded-3xl border border-border/10 cursor-pointer group hover:border-primary/40 transition-all"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                        {theme === 'dark' ? <Moon className="w-6 h-6" /> : <Sun className="w-6 h-6 shadow-[0_0_20px_2px_rgba(255,200,0,0.5)]" />}
                                    </div>
                                    <span className="font-bold uppercase tracking-widest text-xs">{theme} Protocol Active</span>
                                </div>
                                <div className={cn(
                                    "w-14 h-8 rounded-full p-1 transition-all duration-500 flex",
                                    theme === 'dark' ? "bg-primary justify-end" : "bg-accent/40 justify-start"
                                )}>
                                    <div className="w-6 h-6 bg-white rounded-full shadow-lg" />
                                </div>
                            </div>

                            <button className="w-full flex items-center justify-between p-6 bg-accent/30 rounded-3xl border border-border/10 group hover:border-primary/40 transition-all">
                                <div className="flex items-center gap-4 text-foreground">
                                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:rotate-12 transition-all">
                                        <Lock className="w-6 h-6" />
                                    </div>
                                    <span className="font-bold text-xs uppercase tracking-widest">Master Key reset</span>
                                </div>
                                <ChevronRight className="w-5 h-5 opacity-20" />
                            </button>
                        </div>
                    </div>

                    {/* Notification Relay */}
                    <div className="bg-card rounded-[3.5rem] p-12 border border-border/10 shadow-xl space-y-10">
                        <div className="flex items-center gap-4">
                            <Bell className="w-8 h-8 text-primary group-hover:animate-ring transition-all" />
                            <h2 className="text-xl font-playfair font-black uppercase tracking-widest opacity-80 italic">Broadcasting.</h2>
                        </div>

                        <div className="space-y-6">
                            {[
                                { key: 'orderUpdates', label: 'Order Intel Sync' },
                                { key: 'promotionalOffers', label: 'Elite Alpha Scrapes' },
                                { key: 'smsAlerts', label: 'Priority SMS Tunnels' }
                            ].map((opt) => (
                                <div 
                                    key={opt.key}
                                    onClick={() => setNotifications({ ...notifications, [opt.key]: !notifications[opt.key as keyof typeof notifications] })}
                                    className="flex items-center justify-between cursor-pointer group"
                                >
                                    <span className={cn(
                                        "text-[10px] font-black uppercase tracking-widest transition-all",
                                        notifications[opt.key as keyof typeof notifications] ? "text-primary italic" : "text-foreground/30 opacity-60"
                                    )}>{opt.label}</span>
                                    <div className={cn(
                                        "w-10 h-6 rounded-full p-1 transition-all",
                                        notifications[opt.key as keyof typeof notifications] ? "bg-primary/40" : "bg-accent"
                                    )}>
                                        <div className={cn(
                                            "w-4 h-4 rounded-full transition-all",
                                            notifications[opt.key as keyof typeof notifications] ? "bg-primary ml-4" : "bg-foreground/20 ml-0"
                                        )} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Destructive Actions */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-10 p-12 bg-red-500/[0.03] border border-red-500/10 rounded-[3.5rem] mt-20">
                    <div className="flex-1 space-y-2">
                        <h3 className="text-xl font-playfair font-black text-red-500 uppercase tracking-widest italic leading-none">Termination Protocol.</h3>
                        <p className="text-[10px] font-bold text-foreground/30 max-w-sm uppercase tracking-widest leading-relaxed">Permanent deletion of your digital identity, transaction logs, and reward assets. Action is IRREVERSIBLE.</p>
                    </div>
                    <button className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white transition-all py-6 px-12 rounded-[2.5rem] font-black text-[10px] uppercase tracking-widest border border-red-500/20 shadow-xl group">
                        Terminate Account
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
