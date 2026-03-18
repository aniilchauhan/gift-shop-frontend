"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Gift,
  Sparkles
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const { register: authRegister } = useAuth();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      await authRegister(data.name, data.email, data.password);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 relative overflow-hidden bg-background transition-colors duration-500">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-1/2 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full -mr-32 -mt-32 pointer-events-none" />
      
      {/* Left: Branding & Visuals (Cinematic) */}
      <div className="hidden lg:flex flex-col justify-between bg-[#0f0f0f] p-20 relative overflow-hidden text-white border-r border-white/5">
        <div className="absolute inset-0 z-0">
            <Image 
                src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1200&q=90" 
                alt="Premium Gifting"
                fill
                className="object-cover opacity-20 brightness-50"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-black via-black/80 to-primary/20" />
        </div>
        
        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-3 group mb-24">
             <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-2xl group-hover:rotate-12 transition-transform">
                <Gift className="w-6 h-6" />
             </div>
             <span className="font-playfair text-2xl font-black tracking-tighter">TrueGift</span>
          </Link>

          <div className="space-y-12 max-w-lg">
            <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-6">
                    <Sparkles className="w-4 h-4" />
                    Exclusive Invitation
                </div>
                <h2 className="text-6xl md:text-7xl font-playfair font-black leading-[0.9] tracking-tighter italic">
                    Unlock the <br />
                    <span className="not-italic text-primary">Luxury Circle.</span>
                </h2>
                <p className="mt-8 text-white/40 text-lg font-medium leading-relaxed">
                    Join a community where every gift is a masterpiece and every moment is immortalized.
                </p>
            </motion.div>

            <div className="space-y-8">
                {[
                    { icon: Gift, title: "Artisanal Curations", desc: "Access limited edition hampers and bespoke gems." },
                    { icon: Zap, title: "Priority Fulfillment", desc: "First-in-line delivery for all your celebrations." },
                    { icon: ShieldCheck, title: "Concierge Security", desc: "Premium protection for your identity and value." },
                ].map((item, i) => (
                    <motion.div 
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                        key={i} 
                        className="flex gap-6 group cursor-default"
                    >
                        <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-[1.25rem] flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 group-hover:border-primary/20 transition-all duration-500">
                            <item.icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                        </div>
                        <div className="space-y-1">
                            <h4 className="font-black text-sm tracking-tight">{item.title}</h4>
                            <p className="text-xs text-white/30 font-medium leading-snug">{item.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-10 text-[9px] font-black uppercase tracking-[0.3em] text-white/20">
            <span>© 2026 TB</span>
            <span className="w-1.5 h-1.5 bg-primary rounded-full" />
            <span>Legacy of Gifting</span>
        </div>
      </div>

      {/* Right: Register Form (Glass Portal) */}
      <div className="flex flex-col justify-center px-10 md:px-20 lg:px-32 py-20 relative z-10">
        <div className="max-w-[440px] w-full mx-auto">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
            >
                <div className="mb-14">
                    <h1 className="text-5xl font-playfair font-black text-foreground mb-4 italic tracking-tighter">Initialize <span className="not-italic text-primary">Membership.</span></h1>
                    <p className="text-foreground/40 font-semibold text-sm">Become a part of the world&apos;s most thoughtful gifting network.</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                    <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-foreground/30 ml-6">Your Legacy (Full Name)</label>
                        <div className="relative group">
                            <User className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/20 group-focus-within:text-primary transition-colors" />
                            <input 
                                {...register("name", { required: true })}
                                type="text"
                                placeholder="Anil Chauhan"
                                className="w-full bg-accent/20 dark:bg-white/5 border-2 border-transparent focus:border-primary/20 focus:bg-white dark:focus:bg-black rounded-[2rem] py-5 pl-16 pr-6 outline-none transition-all font-bold text-sm shadow-inner"
                            />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-foreground/30 ml-6">Digital Anchor (Email)</label>
                        <div className="relative group">
                            <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/20 group-focus-within:text-primary transition-colors" />
                            <input 
                                {...register("email", { required: true })}
                                type="email"
                                placeholder="anil@boutique.com"
                                className="w-full bg-accent/20 dark:bg-white/5 border-2 border-transparent focus:border-primary/20 focus:bg-white dark:focus:bg-black rounded-[2rem] py-5 pl-16 pr-6 outline-none transition-all font-bold text-sm shadow-inner"
                            />
                        </div>
                    </div>

                    <div className="space-y-3 relative">
                        <label className="text-[10px] font-black uppercase tracking-widest text-foreground/30 ml-6">Vault Key (Password)</label>
                        <div className="relative group">
                            <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/20 group-focus-within:text-primary transition-colors" />
                            <input 
                                {...register("password", { required: true })}
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                className="w-full bg-accent/20 dark:bg-white/5 border-2 border-transparent focus:border-primary/20 focus:bg-white dark:focus:bg-black rounded-[2rem] py-5 pl-16 pr-16 outline-none transition-all font-bold text-sm shadow-inner"
                            />
                            <button 
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-6 top-1/2 -translate-y-1/2 text-foreground/20 hover:text-primary transition-colors"
                            >
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    <button 
                        disabled={loading}
                        className="w-full bg-primary hover:bg-foreground text-white font-black py-6 rounded-[2.5rem] shadow-2xl shadow-primary/30 flex items-center justify-center gap-4 group active:scale-[0.98] transition-all duration-500 text-[10px] uppercase tracking-widest"
                    >
                        {loading ? "Authenticating Digital Signature..." : "Begin Your Legacy"}
                        {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                    </button>
                    
                    <div className="mt-16 text-center">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/30">
                            Already a member of the circle?{" "}
                            <Link href="/login" className="text-primary hover:underline underline-offset-8 italic ml-1">
                                Enter the Portal
                            </Link>
                        </p>
                    </div>
                </form>
            </motion.div>
        </div>
      </div>
    </div>
  );
}
