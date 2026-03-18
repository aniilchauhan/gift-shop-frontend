"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, 
  Trash2, 
  ShoppingBag, 
  ArrowRight,
  Sparkles,
  Zap,
  Terminal,
  Fingerprint,
  Share2,
  ShieldCheck
} from "lucide-react";
import Image from "next/image";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-background transition-colors duration-500 flex flex-col items-center justify-center px-6">
        <div className="w-40 h-40 bg-accent/20 rounded-[3rem] flex items-center justify-center mb-12 relative group">
          <Heart className="w-16 h-16 text-foreground/10 group-hover:text-primary transition-all duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 border-2 border-dashed border-foreground/5 rounded-[3rem] animate-spin-slow" />
        </div>
        <h1 className="text-5xl md:text-7xl font-playfair font-black italic tracking-tighter mb-6 text-center leading-none">
            Wishlist <span className="not-italic opacity-20 text-primary">Empty.</span>
        </h1>
        <p className="text-foreground/40 mb-12 text-center max-w-sm font-medium italic">
          Your wishlist is empty. Explore our collection and add your favorite items here.
        </p>
        <Link 
          href="/shop"
          className="bg-primary hover:bg-foreground hover:text-background text-white font-black px-16 py-8 rounded-[2.5rem] shadow-2xl shadow-primary/40 transition-all active:scale-95 text-[10px] uppercase tracking-[0.4em]"
        >
          Explore Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-background transition-colors duration-500 min-h-screen pt-40 pb-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-24 border-b border-border/10 pb-16">
          <div>
            <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-4">
                <Terminal className="w-4 h-4" />
                My Wishlist
            </div>
            <h1 className="text-6xl md:text-8xl font-playfair font-black tracking-tighter italic leading-none">
                Saved <span className="not-italic text-primary">Items.</span>
            </h1>
          </div>
          <div className="flex items-center gap-8">
            <div className="text-right hidden md:block">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30">Total Items</span>
                <p className="font-playfair font-black italic text-2xl tracking-tight leading-none text-primary">{wishlist.length} Saved Paginated Items</p>
            </div>
            <button 
                onClick={clearWishlist}
                className="bg-accent/10 hover:bg-red-500 hover:text-white border border-white/5 p-6 rounded-3xl transition-all group"
                title="Clear All"
            >
                <Trash2 className="w-6 h-6 text-foreground/40 group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
          <AnimatePresence initial={false} mode="popLayout">
            {wishlist.map((product, idx) => (
              <motion.div
                key={product._id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, filter: "blur(20px)" }}
                transition={{ duration: 0.7, delay: idx * 0.05, ease: [0.23, 1, 0.32, 1] }}
                className="group relative"
              >
                {/* Cinematic Card Substrate */}
                <div className="bg-white dark:bg-white/5 rounded-[1.5rem] overflow-hidden border border-white/10 shadow-2xl transition-all duration-700 group-hover:-translate-y-2 group-hover:shadow-primary/20">
                    {/* Visual Layer */}
                    <div className="relative aspect-square overflow-hidden bg-accent/20">
                        <Image 
                        src={product.imageUrl} 
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-125 transition-transform duration-1000 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        
                        <button 
                        onClick={() => removeFromWishlist(product._id)}
                        className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-black/60 backdrop-blur-xl flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-2xl border border-white/10 hover:scale-110 active:scale-90"
                        >
                        <Trash2 className="w-5 h-5" />
                        </button>

                        <div className="absolute bottom-4 left-4 right-4 translate-y-20 group-hover:translate-y-0 transition-transform duration-700 opacity-0 group-hover:opacity-100">
                            <button 
                                onClick={() => addToCart(product)}
                                className="w-full bg-primary text-white font-black py-3 rounded-xl shadow-2xl transition-all active:scale-95 text-[8px] uppercase tracking-[0.2em] flex items-center justify-center gap-2"
                            >
                                <ShoppingBag className="w-3 h-3" />
                                Add to Cart
                            </button>
                        </div>
                    </div>

                    {/* Metadata Layer */}
                    <div className="p-4 border-t border-white/5">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-[8px] font-black text-primary uppercase tracking-[0.2em]">
                                Category: {product.category.substring(0, 5)}
                            </span>
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                <span className="text-[9px] font-black text-foreground/40 uppercase tracking-widest leading-none">In Stock</span>
                            </div>
                        </div>
                        <h3 className="font-playfair text-lg font-black italic tracking-tighter text-foreground mb-3 line-clamp-1 group-hover:text-primary transition-colors">
                        {product.name}
                        </h3>
                        
                        <div className="flex items-end justify-between">
                            <div className="flex flex-col">
                                <span className="text-[8px] font-black uppercase tracking-[0.2em] text-foreground/20 leading-none mb-1">Price</span>
                                <span className="text-xl font-black italic text-foreground tracking-tighter leading-none transition-all group-hover:scale-105 origin-left">₹{product.price}</span>
                            </div>
                            <Link 
                                href={`/product/${product._id}`}
                                className="w-10 h-10 rounded-xl bg-accent/20 hover:bg-primary/20 flex items-center justify-center transition-all group/link"
                            >
                                <ArrowRight className="w-4 h-4 text-foreground/40 group-hover/link:text-primary transition-all group-hover/link:translate-x-0.5" />
                            </Link>
                        </div>
                    </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Global Manifest Action */}
        <section className="mt-40 p-20 bg-card dark:glass-dark rounded-[4rem] border border-border/10 dark:border-white/10 relative overflow-hidden group shadow-2xl transition-colors duration-500">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full -mr-64 -mt-64 group-hover:bg-primary/20 transition-all duration-1000" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-16">
                <div className="max-w-xl">
                    <div className="inline-flex items-center gap-4 bg-accent/20 dark:bg-white/5 px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.4em] mb-10 border border-border/10 dark:border-white/10 text-primary">
                        <Share2 className="w-4 h-4" />
                        Share Wishlist
                    </div>
                    <h2 className="text-6xl md:text-7xl font-playfair font-black italic tracking-tighter mb-8 leading-none text-foreground transition-colors duration-500">Share <span className="not-italic text-primary">List.</span></h2>
                    <p className="text-foreground/40 dark:text-white/40 text-lg font-medium italic mb-0 leading-relaxed transition-colors duration-500">Share your saved items with friends and family to make gifting easier.</p>
                </div>
                <div className="flex flex-col gap-6">
                    <button className="bg-foreground text-background hover:bg-primary hover:text-white font-black px-16 py-8 rounded-[2.5rem] transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-6 text-[10px] uppercase tracking-[0.4em] group">
                        Get Link
                        <Zap className="w-5 h-5 group-hover:animate-pulse" />
                    </button>
                    <div className="flex items-center justify-center gap-6 text-foreground/20">
                        <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.3em]">
                            <ShieldCheck className="w-3 h-3" />
                            Secure
                        </div>
                        <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.3em]">
                            <Fingerprint className="w-3 h-3" />
                            Private
                        </div>
                    </div>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
}
