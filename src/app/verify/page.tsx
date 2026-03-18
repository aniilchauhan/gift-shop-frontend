"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  ArrowRight,
  Mail,
  RefreshCcw,
  Sparkles
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

export default function VerificationPage() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(timer - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value[0];
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = async () => {
    setLoading(true);
    // Simulate verification
    setTimeout(() => {
        setLoading(false);
        window.location.href = "/";
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden bg-white dark:bg-[#0a0a0a]">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[150px] rounded-full opacity-50" />
      <div className="absolute bottom-[-100px] left-[-100px] w-96 h-96 bg-secondary/10 blur-[100px] rounded-full opacity-50" />
      
      <div className="max-w-md w-full relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-12 inline-flex items-center justify-center w-24 h-24 bg-primary/10 rounded-[2.5rem] border border-primary/20"
          >
            <Mail className="w-10 h-10 text-primary" />
          </motion.div>

          <h1 className="text-4xl md:text-5xl font-playfair font-black text-foreground mb-4 tracking-tight">Verify Email</h1>
          <p className="text-foreground/50 font-medium mb-12 leading-relaxed">
            We've sent a 6-digit verification code to <br />
            <span className="text-foreground font-bold">{user?.email || "anil@example.com"}</span>
          </p>

          <div className="flex justify-between gap-3 mb-10">
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className="w-full aspect-square text-2xl font-black text-center bg-accent/20 border border-border/40 rounded-2xl focus:outline-none focus:border-primary focus:bg-white dark:focus:bg-black transition-all shadow-sm"
              />
            ))}
          </div>

          <button 
            disabled={loading || otp.join("").length < 6}
            onClick={handleVerify}
            className="w-full bg-black dark:bg-primary text-white font-black py-5 rounded-[1.5rem] shadow-2xl flex items-center justify-center gap-3 active:scale-[0.98] transition-all hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed mb-10"
          >
            {loading ? "Verifying..." : "Verify & Continue"}
            {!loading && <ArrowRight className="w-5 h-5" />}
          </button>

          <div className="py-6 border-t border-border/40">
            <p className="text-sm font-medium text-foreground/40 flex items-center justify-center gap-3">
                {timer > 0 ? (
                    <>Didn't receive the code? Resend in <span className="text-foreground font-bold">{timer}s</span></>
                ) : (
                    <button onClick={() => setTimer(30)} className="text-primary font-black flex items-center gap-2 hover:underline">
                        <RefreshCcw className="w-4 h-4" />
                        Resend Code Now
                    </button>
                )}
            </p>
          </div>

          <div className="mt-16 flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-foreground/20">
            <ShieldCheck className="w-4 h-4" />
            <span>Secure Gifting Guaranteed</span>
            <Sparkles className="w-4 h-4" />
          </div>
      </div>
    </div>
  );
}
