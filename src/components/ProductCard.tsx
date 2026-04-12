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
  const [imgSrc, setImgSrc] = React.useState(product.imageUrl || "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=1000&auto=format&fit=crop");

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
      className="group relative bg-card rounded-[1.5rem] overflow-hidden border border-border/40 hover:border-primary/30 transition-all duration-700 shadow-2xl hover:-translate-y-2"
    >
      {/* Visual Substrate */}
      <div className="relative aspect-square overflow-hidden bg-accent/20">
        <Link href={`/product/${product._id}`} className="block w-full h-full">
            <div className="relative w-full h-full">
                <Image 
                    src={imgSrc} 
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    onError={() => setImgSrc("https://images.unsplash.com/photo-1549462184-b09ad0a4460c?q=80&w=1000&auto=format&fit=crop")}
                    className="object-cover group-hover:scale-125 transition-transform duration-[1500ms] ease-out brightness-[0.98] group-hover:brightness-100 dark:brightness-[0.8] dark:group-hover:brightness-100 transition-all"
                    suppressHydrationWarning
                />
            </div>
        </Link>
        
        {/* Cinematic Badges */}
        <div className="absolute top-4 left-0 flex flex-col gap-2 z-10">
          {product.badge && (
            <div className="bg-primary text-white text-[8px] font-black tracking-[0.2em] px-3 py-1.5 rounded-r-xl shadow-2xl uppercase italic">
              {product.badge}
            </div>
          )}
          {discount > 0 && (
            <div className="bg-white/80 dark:bg-black/60 backdrop-blur-xl text-foreground dark:text-white text-[8px] font-black tracking-[0.2em] px-3 py-1.5 rounded-r-xl shadow-2xl uppercase border border-border/20 dark:border-white/10">
              -{discount}%
            </div>
          )}
        </div>

        {/* Neural Toggle (Wishlist) */}
        <button 
            type="button"
            onClick={() => toggleWishlist(product)}
            className={cn(
                "absolute top-4 right-4 w-10 h-10 rounded-xl backdrop-blur-3xl flex items-center justify-center transition-all duration-700 shadow-2xl z-20 group/heart",
                inWishlist 
                    ? "bg-primary text-white" 
                    : "bg-white/60 dark:bg-black/40 text-foreground/60 dark:text-white/40 border border-border/20 dark:border-white/10 hover:bg-foreground hover:text-background"
            )}
            suppressHydrationWarning
        >
          <Heart className={cn("w-4 h-4 transition-all duration-500 group-hover/heart:scale-125", inWishlist && "fill-current")} />
        </button>

        {/* Global Action Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-20 group-hover:translate-y-0 transition-transform duration-700 opacity-0 group-hover:opacity-100 flex gap-2 z-30">
            <button 
                type="button"
                onClick={() => addToCart(product)}
                className="flex-1 bg-foreground text-background hover:bg-primary hover:text-white font-black py-3 rounded-xl shadow-2xl transition-all active:scale-95 text-[8px] uppercase tracking-[0.2em] flex items-center justify-center gap-2 group/cart"
                suppressHydrationWarning
            >
                <Zap className="w-3 h-3 group-hover/cart:animate-pulse" />
                Add
            </button>
            <Link 
                href={`/product/${product._id}`}
                className="w-10 bg-white/60 dark:bg-black/40 hover:bg-foreground hover:text-background text-foreground dark:text-white backdrop-blur-3xl rounded-xl flex items-center justify-center transition-all active:scale-95 border border-border/20 dark:border-white/10"
            >
                <Eye className="w-4 h-4" />
            </Link>
        </div>
        
        {/* Gradient Substrate */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      </div>

      {/* Metadata Layer */}
      <div className="p-4 bg-card transition-colors duration-500">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 bg-primary rounded-full animate-pulse" />
            <span className="text-[8px] font-black text-foreground/40 dark:text-foreground/30 uppercase tracking-[0.2em] transition-colors duration-500">{product.category}</span>
          </div>
          {product.rating && (
            <div className="flex items-center gap-1 text-[9px] font-black text-primary px-1">
              <Star className="w-3 h-3 fill-current" />
              {product.rating}
            </div>
          )}
        </div>
        
        <Link href={`/product/${product._id}`}>
            <h3 className="font-playfair text-lg md:text-xl font-black italic text-foreground mb-1 line-clamp-1 group-hover:text-primary transition-colors duration-700 tracking-tighter">
            {product.name}
            </h3>
        </Link>
        
        <p className="text-[10px] text-foreground/60 line-clamp-1 mb-3 font-medium italic transition-colors duration-500">
          {product.description}
        </p>

        <div className="flex items-end justify-between border-t border-border/10 dark:border-white/5 pt-4 transition-colors duration-500">
            <div className="flex flex-col">
                <span className="text-[8px] font-black uppercase tracking-[0.2em] text-foreground/30 mb-1 transition-colors duration-500">Price</span>
                <div className="flex items-center gap-2">
                    <span className="text-xl font-black text-foreground italic tracking-tighter group-hover:scale-105 origin-left transition-all duration-700">₹{product.price}</span>
                    {product.originalPrice && (
                        <span className="text-[10px] text-foreground/30 line-through font-bold transition-colors duration-500">₹{product.originalPrice}</span>
                    )}
                </div>
            </div>
            
            <Link 
                href={`/product/${product._id}`}
                className="w-10 h-10 rounded-xl bg-accent dark:bg-white/5 hover:bg-primary/20 flex items-center justify-center transition-all group/arrow"
            >
                <ArrowUpRight className="w-4 h-4 text-foreground/30 dark:text-foreground/20 group-hover/arrow:text-primary transition-all group-hover/arrow:translate-x-0.5 group-hover/arrow:-translate-y-0.5" />
            </Link>
        </div>
      </div>
    </motion.div>
  );
}
