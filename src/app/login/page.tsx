"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Github, 
  Chrome,
  Gift,
  Zap,
  Sparkles
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      await login(email.trim().toLowerCase(), password);
      router.push("/");
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  const handleTestLogin = async (role: "user" | "admin") => {
    let testEmail = "testuser@example.com";
    let testPassword = "password123";
    
    if (role === "admin") {
      testEmail = "admin@example.com";
      testPassword = "Admin@12345";
    }

    setEmail(testEmail);
    setPassword(testPassword);
    try {
      setLoading(true);
      setError("");
      await login(testEmail, testPassword);
      router.push("/");
    } catch (err: any) {
      setError(err.response?.data?.message || `Test ${role} login failed`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden bg-background transition-colors duration-500">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -mr-64 -mt-64 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full -ml-48 -mb-48" />
      
      <motion.div 
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-[480px] glass rounded-[3rem] shadow-2xl overflow-hidden border border-white/20 dark:border-white/5 relative z-10"
      >
        <div className="p-10 md:p-16">
          <div className="text-center mb-12">
            <Link href="/" className="inline-flex w-16 h-16 bg-primary rounded-[1.5rem] items-center justify-center text-white shadow-2xl mb-8 group hover:rotate-12 transition-transform">
                <Gift className="w-8 h-8" />
            </Link>
            <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-4">
                <Sparkles className="w-4 h-4" />
                Welcome Back
            </div>
            <h1 className="text-4xl md:text-5xl font-playfair font-black text-foreground mb-4 leading-tight italic">
                The Gifting <span className="not-italic text-primary">Portal.</span>
            </h1>
            <p className="text-foreground/40 font-medium text-sm">Elevate your thoughtful gestures with our premium curations.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-foreground/40 ml-5">Identity (Email)</label>
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/20 group-focus-within:text-primary transition-colors" />
                <input 
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-accent/20 dark:bg-black/40 border-2 border-transparent focus:border-primary/20 focus:bg-white dark:focus:bg-black rounded-[2rem] py-5 pl-16 pr-6 outline-none transition-all font-bold text-sm placeholder:text-foreground/20 shadow-inner"
                  placeholder="yourname@premium.com"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-foreground/40 ml-5">Vault Access (Password)</label>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/20 group-focus-within:text-primary transition-colors" />
                <input 
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-accent/20 dark:bg-black/40 border-2 border-transparent focus:border-primary/20 focus:bg-white dark:focus:bg-black rounded-[2rem] py-5 pl-16 pr-16 outline-none transition-all font-bold text-sm placeholder:text-foreground/20 shadow-inner"
                  placeholder="••••••••"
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

            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-black uppercase tracking-widest text-center py-4 rounded-[1.5rem] italic"
              >
                {error}
              </motion.div>
            )}

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-foreground text-white font-black py-6 rounded-[2rem] shadow-2xl shadow-primary/30 flex items-center justify-center gap-3 group transition-all duration-500 active:scale-95 disabled:opacity-70 text-[10px] uppercase tracking-[0.2em]"
            >
              {loading ? "Decrypting Access..." : "Initialize Session"}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-12 flex items-center justify-between gap-6 px-4">
            <div className="h-[1px] bg-border/10 flex-1"></div>
            <span className="text-[9px] font-black text-foreground/20 uppercase tracking-[0.3em]">Third-Party Auth</span>
            <div className="h-[1px] bg-border/10 flex-1"></div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-5">
            <button className="flex items-center justify-center gap-3 bg-accent/20 dark:bg-black/40 hover:bg-primary/5 dark:hover:bg-white/5 py-4 rounded-[1.5rem] transition-all border border-transparent hover:border-primary/10 group">
              <Chrome className="w-4 h-4 text-foreground/40 group-hover:text-primary transition-colors" /> 
              <span className="text-[10px] font-black uppercase tracking-widest">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 bg-accent/20 dark:bg-black/40 hover:bg-primary/5 dark:hover:bg-white/5 py-4 rounded-[1.5rem] transition-all border border-transparent hover:border-primary/10 group">
              <Github className="w-4 h-4 text-foreground/40 group-hover:text-primary transition-colors" /> 
              <span className="text-[10px] font-black uppercase tracking-widest">Github</span>
            </button>
          </div>

          <div className="mt-16 text-center space-y-6">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/30">
              New to the circle?{" "}
              <Link href="/register" className="text-primary hover:underline underline-offset-8 italic">
                Request Invitation
              </Link>
            </p>
            <div className="flex items-center justify-center gap-8">
                <button 
                onClick={() => handleTestLogin("user")}
                className="flex items-center gap-2 text-[9px] font-black text-foreground/20 hover:text-primary transition-colors uppercase tracking-[0.3em]"
                >
                <Zap className="w-3 h-3" />
                Test User
                </button>
                <button 
                onClick={() => handleTestLogin("admin")}
                className="flex items-center gap-2 text-[9px] font-black text-foreground/20 hover:text-secondary transition-colors uppercase tracking-[0.3em]"
                >
                <Lock className="w-3 h-3" />
                Admin
                </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>

  );
}
