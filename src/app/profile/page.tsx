"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  User, 
  Package, 
  MapPin, 
  Heart, 
  Wallet, 
  Settings, 
  LogOut, 
  ChevronRight, 
  Star,
  Award,
  Bell,
  Calendar,
  Gift, 
  Truck,
  ShieldCheck, 
  CheckCircle2,
  Lock,
  MessageSquare,
  Zap
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="w-24 h-24 bg-accent/30 rounded-full flex items-center justify-center mb-8">
          <User className="w-10 h-10 text-foreground/20" />
        </div>
        <h1 className="text-3xl font-playfair font-bold mb-4">Welcome, Guest</h1>
        <p className="text-foreground/50 mb-10 text-center max-w-sm">
          Sign in to view your orders, wishlist and personalized recommendations.
        </p>
        <Link 
          href="/login"
          className="bg-primary text-white font-bold px-10 py-5 rounded-2xl shadow-xl shadow-primary/20 transition-all hover:scale-105"
        >
          Sign In
        </Link>
      </div>
    );
  }

  const menuItems = [
    { icon: Package, label: "My Orders", href: "/orders", badge: "2 Active" },
    { icon: Heart, label: "Wishlist", href: "/wishlist" },
    { icon: MapPin, label: "Saved Addresses", href: "/addresses" },
    { icon: Wallet, label: "TrueGift Wallet", href: "/wallet", badge: "₹450" },
    { icon: Calendar, label: "Important Dates", href: "/reminders" },
    { icon: Gift, label: "Corporate Gifting", href: "/corporate" },
    { icon: Award, label: "Loyalty & Rewards", href: "/loyalty" },
    { icon: Bell, label: "Notifications", href: "/notifications" },
    { icon: Settings, label: "Account Settings", href: "/settings" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-10 pb-20">
      {/* Header Card */}
      <div className="relative bg-black text-white rounded-[3rem] p-8 md:p-12 overflow-hidden mb-12 shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="w-32 h-32 rounded-full border-4 border-primary/30 p-1">
                <div className="w-full h-full bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-4xl font-black">
                    {user.name.charAt(0)}
                </div>
            </div>
            <div className="flex-1 text-center md:text-left">
                <h1 className="text-4xl font-playfair font-black mb-2">{user.name}</h1>
                <p className="text-white/50 mb-6 font-medium tracking-wide">{user.email}</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                    <span className="bg-white/10 border border-white/10 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        {user.tier || 'Silver'} MEMBER
                    </span>
                    <span className="bg-primary/20 border border-primary/20 text-primary px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                        <Award className="w-3 h-3" />
                        {user.loyaltyPoints || 0} POINTS
                    </span>
                </div>
            </div>
            <button 
                onClick={logout}
                className="bg-white/10 hover:bg-red-500 hover:text-white transition-all p-4 rounded-3xl group"
            >
                <LogOut className="w-6 h-6" />
            </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Left Column: Profile Navigation */}
        <div className="md:col-span-2 space-y-4">
            <h2 className="text-sm font-black uppercase tracking-[0.3em] text-foreground/30 px-6 mb-6">Account Management</h2>
            <div className="grid gap-3">
                {menuItems.map((item, i) => (
                    <Link 
                        key={i} 
                        href={item.href}
                        className="group flex items-center justify-between p-6 bg-card rounded-[2rem] border border-border/40 hover:border-primary/40 hover:shadow-xl transition-all duration-300"
                    >
                        <div className="flex items-center gap-6">
                            <div className="w-12 h-12 bg-accent/30 rounded-2xl flex items-center justify-center text-foreground/40 group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                                <item.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold group-hover:text-primary transition-colors">{item.label}</h3>
                                {item.badge && <span className="text-[10px] font-black text-primary uppercase tracking-widest">{item.badge}</span>}
                            </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-foreground/10 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </Link>
                ))}
            </div>
        </div>

        {/* Right Column: Perks & Tier */}
        <div className="space-y-8">
            <div className="bg-primary/5 border border-primary/10 rounded-[2.5rem] p-8">
                <h3 className="text-xl font-playfair font-bold mb-6">Membership Perks</h3>
                <div className="space-y-6">
                    {[
                        { title: "Gifting Rewards", desc: "Earn 10 points for every ₹100 spent", icon: Gift },
                        { title: "Priority Delivery", desc: "Your orders arrive faster", icon: Truck },
                        { title: "Secure Checkout", desc: "Your safety is our priority", icon: ShieldCheck },
                    ].map((perk, i) => (
                        <div key={i} className="flex gap-4">
                            <div className="w-10 h-10 bg-background transition-colors duration-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                                <perk.icon className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold">{perk.title}</h4>
                                <p className="text-xs text-foreground/50 leading-relaxed">{perk.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-[#1e293b] text-white rounded-[2.5rem] p-8 relative overflow-hidden group">
                <div className="relative z-10">
                    <h3 className="text-xl font-playfair font-bold mb-2">Upgrade to Gold</h3>
                    <p className="text-white/50 text-xs mb-6">Spend ₹5,000 more to unlock free shipping on all orders.</p>
                    <div className="w-full bg-white/10 h-2 rounded-full mb-6 overflow-hidden">
                        <div className="bg-primary h-full w-2/3 rounded-full" />
                    </div>
                    <button className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors">Learn More →</button>
                </div>
                <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
            </div>
        </div>
      </div>
    </div>
  );
}
