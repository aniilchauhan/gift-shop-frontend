"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Bell, 
  ArrowLeft,
  X,
  Package,
  Gift,
  Zap,
  Star,
  Trash2,
  CheckCheck,
  Info,
  ChevronRight,
  Announce,
  Clock,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Notification {
  id: string;
  type: 'order' | 'promo' | 'system' | 'reward';
  title: string;
  desc: string;
  time: string;
  read: boolean;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: 'order',
      title: "Order Shipped! 🚚",
      desc: "Your Luxury Jewelry Set is on its way and should arrive by tomorrow evening.",
      time: "2 mins ago",
      read: false
    },
    {
      id: "2",
      type: 'reward',
      title: "New Achievement Unlocked! 🏆",
      desc: "You've earned 150 bonus points for your 5th purchase this month.",
      time: "1 hour ago",
      read: false
    },
    {
      id: "3",
      type: 'promo',
      title: "Exclusive 40% OFF Voucher 💎",
      desc: "Use code LUXE40 to get 40% off on all items in the Luxe store this weekend.",
      time: "5 hours ago",
      read: true
    },
    {
      id: "4",
      type: 'system',
      title: "System Update Complete ✨",
      desc: "The AI Gift Assistant is now faster and smarter. Check out the new suggestions!",
      time: "1 day ago",
      read: true
    }
  ]);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-500 pt-20 pb-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        
        {/* Superior Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-16">
            <div className="flex items-center gap-8">
                <Link href="/profile" className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-xl group">
                    <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                </Link>
                <div>
                    <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-2">
                        <Bell className="w-4 h-4" />
                        Auditory & Visual Alerts
                    </div>
                    <h1 className="text-4xl md:text-6xl font-playfair font-black tracking-tighter italic leading-none">
                        Notifications.
                    </h1>
                </div>
            </div>
            <button 
                onClick={markAllRead}
                className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-primary hover:scale-105 transition-all group"
            >
                <CheckCheck className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Mark all as read
            </button>
        </div>

        {/* Categories Tab (Visual only) */}
        <div className="flex items-center gap-6 mb-12 overflow-x-auto pb-4 no-scrollbar">
            {['All', 'Orders', 'Rewards', 'Promos', 'Systems'].map((cat, i) => (
                <button 
                    key={cat} 
                    className={cn(
                        "px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all shadow-sm border border-border/10",
                        i === 0 ? "bg-primary text-white" : "bg-card text-foreground/40 hover:bg-accent/40 hover:text-foreground"
                    )}
                >
                    {cat}
                </button>
            ))}
        </div>

        {/* Notifications Feed */}
        <div className="space-y-6">
            {notifications.map((notif) => (
                <div 
                    key={notif.id} 
                    className={cn(
                        "group relative bg-card rounded-[2.5rem] p-8 md:p-10 border border-border/10 hover:border-primary/20 transition-all duration-500 shadow-xl",
                        !notif.read ? "bg-primary/[0.03] border-primary/20" : ""
                    )}
                >
                    <div className="flex items-start gap-8">
                        {/* Icon */}
                        <div className={cn(
                            "w-16 h-16 rounded-[1.8rem] flex items-center justify-center flex-shrink-0 shadow-2xl transition-all duration-700 group-hover:scale-110",
                            notif.type === 'order' ? "bg-blue-500/10 text-blue-500" :
                            notif.type === 'reward' ? "bg-yellow-500/10 text-yellow-500" :
                            notif.type === 'promo' ? "bg-pink-500/10 text-pink-500" : "bg-primary/10 text-primary"
                        )}>
                            {notif.type === 'order' ? <Package className="w-8 h-8" /> :
                             notif.type === 'reward' ? <Star className="w-8 h-8 fill-yellow-500" /> :
                             notif.type === 'promo' ? <Gift className="w-8 h-8" /> : <Sparkles className="w-8 h-8" />}
                        </div>

                        {/* Content */}
                        <div className="flex-1 space-y-2">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <h3 className="text-xl font-bold font-playfair group-hover:text-primary transition-colors pr-6">{notif.title}</h3>
                                <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-foreground/20 italic">
                                    <Clock className="w-3.5 h-3.5" />
                                    {notif.time}
                                </div>
                            </div>
                            <p className="text-sm text-foreground/50 font-medium leading-relaxed max-w-xl italic">
                                {notif.desc}
                            </p>

                            {/* Actions overlaying */}
                            <div className="flex items-center gap-4 pt-6 opacity-40 group-hover:opacity-100 transition-opacity">
                                <button className="text-[9px] font-black uppercase tracking-widest hover:text-primary flex items-center gap-2">
                                    <ChevronRight className="w-3.5 h-3.5" />
                                    View Details
                                </button>
                                <button 
                                    onClick={() => deleteNotification(notif.id)}
                                    className="text-[9px] font-black uppercase tracking-widest hover:text-red-500 flex items-center gap-2"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    Dismiss
                                </button>
                            </div>
                        </div>

                        {!notif.read && (
                            <div className="absolute top-10 right-10 w-3 h-3 bg-primary rounded-full shadow-[0_0_15px_4px_rgba(var(--primary-rgb),0.3)] animate-pulse" />
                        )}
                    </div>
                </div>
            ))}

            {notifications.length === 0 && (
                <div className="text-center py-40 bg-accent/20 rounded-[4rem] border-2 border-dashed border-border/20">
                    <div className="w-24 h-24 bg-accent/40 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                        <Bell className="w-10 h-10 text-foreground/10" />
                    </div>
                    <h3 className="text-2xl font-playfair font-black opacity-20">Silence is Gold.</h3>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-10 mt-2">Zero unread notifications</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
