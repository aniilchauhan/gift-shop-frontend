"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star, Eye, Zap, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/types";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const inWishlist = isWishlisted(product._id);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      className="group relative bg-white dark:bg-[#080808] rounded-[3.5rem] overflow-hidden border border-border/40 dark:border-white/5 hover:border-primary/30 transition-all duration-700 shadow-2xl hover:-translate-y-4"
    >
      {/* Visual Substrate */}
      <div className="relative aspect-[4/5] overflow-hidden bg-accent/20">
        <Link href={`/product/${product._id}`}>
            <Image 
                src={product.imageUrl} 
                alt={product.name}
                fill
                className="object-cover group-hover:scale-125 transition-transform duration-[1500ms] ease-out brightness-[0.98] group-hover:brightness-100 dark:brightness-[0.8] dark:group-hover:brightness-100 transition-all"
            />
        </Link>
        
        {/* Cinematic Badges */}
        <div className="absolute top-8 left-0 flex flex-col gap-3 z-10">
          {product.badge && (
            <div className="bg-primary text-white text-[9px] font-black tracking-[0.3em] px-6 py-3 rounded-r-2xl shadow-2xl uppercase italic">
              {product.badge}
            </div>
          )}
          {discount > 0 && (
            <div className="bg-white/80 dark:bg-black/60 backdrop-blur-xl text-foreground dark:text-white text-[9px] font-black tracking-[0.3em] px-6 py-3 rounded-r-2xl shadow-2xl uppercase border border-border/20 dark:border-white/10">
              -{discount}% SECURED
            </div>
          )}
        </div>

        {/* Neural Toggle (Wishlist) */}
        <button 
            onClick={() => toggleWishlist(product)}
            className={cn(
                "absolute top-8 right-8 w-14 h-14 rounded-2xl backdrop-blur-3xl flex items-center justify-center transition-all duration-700 shadow-2xl z-20 group/heart",
                inWishlist 
                    ? "bg-primary text-white" 
                    : "bg-white/60 dark:bg-black/40 text-foreground/60 dark:text-white/40 border border-border/20 dark:border-white/10 hover:bg-foreground hover:text-background"
            )}
        >
          <Heart className={cn("w-6 h-6 transition-all duration-500 group-hover/heart:scale-125", inWishlist && "fill-current")} />
        </button>

        {/* Global Action Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-8 translate-y-20 group-hover:translate-y-0 transition-transform duration-700 opacity-0 group-hover:opacity-100 flex gap-4 z-30">
            <button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-foreground text-background hover:bg-primary hover:text-white font-black py-5 rounded-[1.5rem] shadow-2xl transition-all active:scale-95 text-[9px] uppercase tracking-[0.4em] flex items-center justify-center gap-3 group/cart"
            >
                <Zap className="w-3.5 h-3.5 group-hover/cart:animate-pulse" />
                Capture
            </button>
            <Link 
                href={`/product/${product._id}`}
                className="w-16 bg-white/60 dark:bg-black/40 hover:bg-foreground hover:text-background text-foreground dark:text-white backdrop-blur-3xl rounded-[1.5rem] flex items-center justify-center transition-all active:scale-95 border border-border/20 dark:border-white/10"
            >
                <Eye className="w-5 h-5" />
            </Link>
        </div>
        
        {/* Gradient Substrate */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      </div>

      {/* Metadata Layer */}
      <div className="p-10 bg-white dark:bg-transparent transition-colors duration-500">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-foreground/40 dark:text-foreground/30 uppercase tracking-[0.4em] transition-colors duration-500">{product.category}</span>
          </div>
          {product.rating && (
            <div className="flex items-center gap-2 text-[10px] font-black text-primary px-1">
              <Star className="w-3.5 h-3.5 fill-current" />
              {product.rating}
            </div>
          )}
        </div>
        
        <Link href={`/product/${product._id}`}>
            <h3 className="font-playfair text-2xl md:text-3xl font-black italic text-foreground mb-4 line-clamp-1 group-hover:text-primary transition-colors duration-700 tracking-tighter">
            {product.name}
            </h3>
        </Link>
        
        <p className="text-sm text-foreground/60 dark:text-foreground/40 line-clamp-2 mb-8 font-medium italic leading-relaxed transition-colors duration-500">
          {product.description}
        </p>

        <div className="flex items-end justify-between border-t border-border/10 dark:border-white/5 pt-8 transition-colors duration-500">
            <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30 dark:text-foreground/20 mb-2 transition-colors duration-500">Manifest Value</span>
                <div className="flex items-center gap-4">
                    <span className="text-3xl font-black text-foreground italic tracking-tighter group-hover:scale-110 origin-left transition-all duration-700">₹{product.price}</span>
                    {product.originalPrice && (
                        <span className="text-sm text-foreground/30 dark:text-foreground/20 line-through font-bold transition-colors duration-500">₹{product.originalPrice}</span>
                    )}
                </div>
            </div>
            
            <Link 
                href={`/product/${product._id}`}
                className="w-14 h-14 rounded-2xl bg-accent dark:bg-white/5 hover:bg-primary/20 flex items-center justify-center transition-all group/arrow"
            >
                <ArrowUpRight className="w-6 h-6 text-foreground/30 dark:text-foreground/20 group-hover/arrow:text-primary transition-all group-hover/arrow:translate-x-1 group-hover/arrow:-translate-y-1" />
            </Link>
        </div>
      </div>
    </motion.div>
  );
}
