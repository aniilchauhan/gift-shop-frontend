"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Search, 
  ShoppingCart, 
  Heart, 
  User, 
  Menu, 
  X, 
  Sparkles,
  Gift,
  Zap,
  Terminal,
  Fingerprint,
  Sun,
  Moon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useTheme } from "@/context/ThemeContext";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user } = useAuth();
  const { items } = useCart();
  const { wishlist } = useWishlist();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Shop", href: "/shop" },
    { name: "Trending", href: "/shop?store=GenZ" },
    { name: "Luxury", href: "/shop?store=Luxe" },
    { name: "AI Assistant", href: "/ai-assistant", icon: <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" /> },
  ];

  return (
    <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-6 md:px-12",
        isScrolled ? "py-2" : "py-4"
      )}>


      <div className={cn(
          "max-w-[1400px] mx-auto rounded-[2.5rem] transition-all duration-700 flex items-center justify-between px-8 md:px-12 py-4 relative group",
          isScrolled 
            ? "bg-background/95 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.12)] border border-border/60 backdrop-blur-3xl" 
            : "bg-background/60 border border-border/40 backdrop-blur-md"
      )}>
        {/* Superior Logo */}
        <Link href="/" className="flex items-center gap-4 group/logo relative">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/40 group-hover/logo:rotate-[20deg] group-hover/logo:scale-110 transition-all duration-700">
            <Gift className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl md:text-3xl font-playfair font-black text-foreground tracking-tighter uppercase italic leading-none transition-colors duration-500">
            Gift<span className="text-secondary opacity-60 dark:opacity-100 not-italic group-hover/logo:text-primary transition-colors">Oracle.</span>
          </span>
          {isScrolled && (
            <motion.div 
                layoutId="status-indicator" 
                className="absolute -top-1 -right-4 w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_10px_2px_rgba(var(--primary-rgb),0.5)]" 
            />
          )}
        </Link>

        {/* Cinematic Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-14">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="group relative text-[10px] font-black uppercase tracking-[0.4em] text-foreground/80 dark:text-foreground/40 hover:text-primary transition-all flex items-center gap-3 py-2"
            >
              {link.icon}
              <span className="relative z-10">{link.name}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[3px] bg-primary group-hover:w-full transition-all duration-700 ease-out rounded-full shadow-[0_0_12px_rgba(var(--primary-rgb),0.5)]"></span>
              {link.name === "AI Assistant" && (
                <div className="absolute -top-3 -right-6 px-1.5 py-0.5 bg-primary/20 rounded-full border border-primary/30">
                    <span className="text-[7px] font-black text-primary">NEW</span>
                </div>
              )}
            </Link>
          ))}
        </div>

        {/* Exclusive Action Cluster */}
        <div className="flex items-center gap-6">
          <div className="hidden xl:flex items-center bg-accent/60 dark:bg-white/5 rounded-2xl px-6 py-3 group focus-within:ring-1 focus-within:ring-primary/40 focus-within:bg-accent dark:focus-within:bg-white/10 transition-all duration-700 border border-border/40 dark:border-white/10 focus-within:border-primary/20">
            <Search className="w-4 h-4 text-foreground/60 group-focus-within:text-primary transition-colors duration-500" />
            <input 
              type="text" 
              placeholder="Search Gifts..." 
              className="bg-transparent border-none focus:outline-none text-[10px] font-black uppercase tracking-widest px-4 w-48 placeholder:text-foreground/60 text-foreground transition-all duration-500"
            />
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <Link href="/wishlist" className="p-4 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all relative group/icon">
              <Heart className="w-5 h-5 text-foreground/60 dark:text-foreground/40 group-hover/icon:text-primary transition-all duration-500 group-hover/icon:scale-110" />
              {wishlist.length > 0 && (
                <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-primary rounded-full border-2 border-background animate-pulse"></span>
              )}
            </Link>
            
            <Link href="/cart" className="p-4 rounded-2xl bg-primary/10 hover:bg-primary/20 transition-all relative group/cart border border-primary/10 hover:border-primary/30">
              <ShoppingCart className="w-5 h-5 text-primary group-hover/cart:scale-110 transition-transform duration-500" />
              {items.length > 0 && (
                <div className="absolute -top-2 -right-2 min-w-[24px] h-[24px] bg-primary text-[10px] font-black text-white rounded-full flex items-center justify-center border-2 border-background px-2 shadow-2xl transition-all duration-500">
                  {items.length}
                </div>
              )}
            </Link>

            <Link href={user ? "/profile" : "/login"} className="p-4 rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-all group/user border border-transparent hover:border-border/10">
              <Fingerprint className="w-5 h-5 text-foreground/60 dark:text-foreground/40 group-hover/user:text-primary transition-all duration-500" />
            </Link>

            <button 
              type="button"
              onClick={toggleTheme}
              suppressHydrationWarning
              className="p-4 rounded-2xl bg-accent/60 dark:bg-white/5 hover:bg-accent dark:hover:bg-white/10 transition-all group/theme border border-border/40 dark:border-white/5"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5 text-yellow-500 transition-transform group-hover/theme:rotate-90 duration-500" />
              ) : (
                <Moon className="w-5 h-5 text-primary transition-transform group-hover/theme:-rotate-12 duration-500" />
              )}
            </button>

            <button 
              type="button"
              className="lg:hidden p-4 rounded-2xl bg-accent/60 dark:bg-white/5 border border-border/40"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              suppressHydrationWarning
            >
              {isMobileMenuOpen ? <X className="w-5 h-5 text-foreground" /> : <Menu className="w-5 h-5 text-foreground" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Cinematic Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 20 }}
            className="lg:hidden mt-6 glass-dark overflow-hidden rounded-[3rem] shadow-[0_64px_128px_-32px_rgba(0,0,0,0.8)] border border-white/10 p-10 backdrop-blur-3xl"
          >
            <div className="flex flex-col gap-10">
              <div className="flex items-center bg-white/5 rounded-3xl px-8 py-6 border border-white/5">
                <Search className="w-6 h-6 text-white/20" />
                <input 
                  type="text" 
                  placeholder="Search and find..." 
                  className="bg-transparent border-none focus:outline-none text-xs font-black uppercase tracking-widest px-6 flex-1 text-white"
                />
              </div>

              <div className="space-y-4">
                {navLinks.map((link) => (
                    <Link 
                    key={link.name} 
                    href={link.href}
                    className="group flex items-center justify-between py-6 border-b border-white/5 last:border-0"
                    onClick={() => setIsMobileMenuOpen(false)}
                    >
                    <div className="flex flex-col">
                        <span className="text-[8px] font-black uppercase tracking-[0.4em] text-primary/40 mb-1">Quick Access</span>
                        <span className="text-3xl font-playfair font-black italic text-white tracking-tighter group-active:text-primary transition-colors">{link.name}</span>
                    </div>
                    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                        <Zap className="w-6 h-6 text-primary" />
                    </div>
                    </Link>
                ))}
              </div>
              
              <div className="pt-10 grid grid-cols-2 gap-6">
                  <Link 
                    href="/login" 
                    className="bg-white/5 text-white/40 text-center py-6 rounded-[2rem] font-black text-[10px] uppercase tracking-[0.3em] border border-white/5 hover:bg-white hover:text-black transition-all duration-500"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link 
                    href="/register" 
                    className="bg-primary text-white text-center py-6 rounded-[2rem] font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl shadow-primary/40 active:scale-95 transition-all"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Register
                  </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
