"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  ShieldCheck, 
  Truck,
  Sparkles,
  Zap,
  ShoppingBasket
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

export default function CartPage() {
  const { items, total, increment, decrement, removeFromCart, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex flex-col items-center justify-center px-6 pt-24">
        <div className="relative mb-12">
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150 animate-pulse" />
            <div className="w-40 h-40 bg-accent/20 dark:bg-white/5 border border-white/10 rounded-[3rem] flex items-center justify-center relative z-10">
              <ShoppingBasket className="w-16 h-16 text-primary" />
            </div>
        </div>
        <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-4">
            <Sparkles className="w-4 h-4" />
            Collection Empty
        </div>
        <h1 className="text-4xl md:text-6xl font-playfair font-black mb-6 italic tracking-tighter">Your Bag is <span className="text-foreground/20">Awaiting...</span></h1>
        <p className="text-foreground/40 mb-12 text-center max-w-sm font-semibold leading-relaxed">
          The finest treasures are yet to be claimed. Begin your curation journey now.
        </p>
        <Link 
          href="/shop"
          className="bg-primary text-white font-black px-12 py-6 rounded-[2rem] shadow-2xl shadow-primary/40 transition-all hover:bg-foreground hover:text-background active:scale-95 text-[10px] uppercase tracking-[0.3em]"
        >
          Curate Now
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-black min-h-screen pt-32 pb-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20 border-b border-border/10 pb-16">
          <div>
            <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-4">
                <ShoppingBag className="w-4 h-4" />
                The Gifting Bag
            </div>
            <h1 className="text-6xl md:text-8xl font-playfair font-black tracking-tighter italic leading-none">
                Your <span className="not-italic text-primary">Curation.</span>
            </h1>
          </div>
          <button 
            onClick={clear}
            className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/20 hover:text-red-500 transition-all flex items-center gap-2 border-b border-transparent hover:border-red-500 pb-2"
          >
            Purge All Items
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-24 lg:items-start">
          {/* Left: Cart Items */}
          <div className="lg:col-span-2 space-y-10">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.div
                  key={item.product._id}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, x: -20 }}
                  className="group relative glass rounded-[3rem] p-10 border border-white/20 dark:border-white/5 hover:border-primary/20 transition-all duration-700 shadow-xl"
                >
                  <div className="flex flex-col sm:flex-row gap-10">
                    {/* Image */}
                    <div className="relative w-full sm:w-56 aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-accent/20 group-hover:rotate-1 transition-transform duration-700">
                      <Image 
                        src={item.product.imageUrl} 
                        alt={item.product.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-1000"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 flex flex-col justify-between py-2">
                      <div>
                        <div className="flex items-start justify-between mb-6">
                          <div className="max-w-[80%]">
                            <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] block mb-2 italic">
                              {item.product.category}
                            </span>
                            <h3 className="text-3xl font-playfair font-black italic tracking-tight line-clamp-2">{item.product.name}</h3>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.product._id)}
                            className="w-14 h-14 rounded-full bg-red-500/5 text-red-500/20 hover:text-red-500 hover:bg-red-500/10 transition-all flex items-center justify-center border border-transparent hover:border-red-500/20"
                          >
                            <Trash2 className="w-6 h-6" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-auto gap-8">
                        <div className="flex items-center gap-8 bg-accent/20 dark:bg-black/40 rounded-[2rem] p-2 border border-white/10 w-fit">
                          <button 
                            onClick={() => decrement(item.product._id)}
                            className="w-10 h-10 rounded-full bg-white dark:bg-white/5 shadow-lg flex items-center justify-center font-black text-lg hover:bg-primary hover:text-white transition-all"
                          >
                            -
                          </button>
                          <span className="w-6 text-center font-black text-lg italic">{item.quantity}</span>
                          <button 
                            onClick={() => increment(item.product._id)}
                            className="w-10 h-10 rounded-full bg-white dark:bg-white/5 shadow-lg flex items-center justify-center font-black text-lg hover:bg-primary hover:text-white transition-all"
                          >
                            +
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-black italic">₹{item.product.price * item.quantity}</p>
                          <p className="text-[10px] text-foreground/20 font-black uppercase tracking-widest mt-1">₹{item.product.price} Per Unit</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Right: Summary */}
          <div className="lg:sticky lg:top-32 space-y-10">
            <div className="bg-card dark:bg-[#0f0f0f] text-foreground dark:text-white rounded-[4rem] p-12 border border-border/10 dark:border-white/5 shadow-2xl relative overflow-hidden transition-colors duration-500">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[80px] -mr-16 -mt-16 pointer-events-none" />
              <h2 className="text-4xl font-playfair font-black mb-12 italic border-b border-border/10 dark:border-white/10 pb-10 transition-colors duration-500">Manifest</h2>
              
              <div className="space-y-6 mb-12">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30 dark:text-white/30 transition-colors duration-500">Atmosphere Cost</span>
                  <span className="text-sm font-bold italic tracking-tight">₹{total}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30 dark:text-white/30 transition-colors duration-500">Priority Passage</span>
                  <span className="text-xs font-black text-primary uppercase tracking-[0.2em] italic">Complimentary</span>
                </div>
              </div>

              <div className="flex justify-between items-end mb-16">
                <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30 dark:text-white/30 mb-2 transition-colors duration-500">Total Essence</span>
                    <span className="text-5xl font-black italic tracking-tighter transition-colors duration-500">₹{total}</span>
                </div>
              </div>

              <Link 
                href="/checkout"
                className="w-full bg-primary hover:bg-foreground hover:text-background text-white font-black py-8 rounded-[2.5rem] flex items-center justify-center gap-4 shadow-2xl shadow-primary/30 transition-all duration-700 text-[10px] uppercase tracking-[0.3em] group"
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>

            {/* Promo Code */}
            <div className="p-10 glass rounded-[3rem] border border-white/20 dark:border-white/5">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <Tag className="w-5 h-5" />
                </div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em]">Unlock Privilege</h4>
              </div>
              <div className="flex gap-4">
                <input 
                  type="text" 
                  placeholder="CODE_ELITE"
                  className="flex-1 bg-accent/20 dark:bg-black/40 border border-transparent focus:border-primary/30 rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest placeholder:text-foreground/20 focus:outline-none transition-all"
                />
                <button className="bg-foreground text-background font-black px-8 py-4 rounded-2xl hover:bg-primary hover:text-white transition-all text-[10px] uppercase tracking-widest">
                  Reveal
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-4">
              <div className="flex flex-col items-center text-center gap-4 group">
                <div className="w-16 h-16 bg-accent/20 dark:bg-white/5 rounded-[1.5rem] flex items-center justify-center text-foreground/10 group-hover:text-primary transition-all duration-700">
                    <ShieldCheck className="w-8 h-8" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-foreground/40 leading-relaxed italic">Vault Encrypted <br /> Transactions</span>
              </div>
              <div className="flex flex-col items-center text-center gap-4 group">
                <div className="w-16 h-16 bg-accent/20 dark:bg-white/5 rounded-[1.5rem] flex items-center justify-center text-foreground/10 group-hover:text-primary transition-all duration-700">
                    <Truck className="w-8 h-8" />
                </div>
                <span className="text-[9px] font-black uppercase tracking-[0.3em] text-foreground/40 leading-relaxed italic">Priority Astral <br /> Dispatch</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
