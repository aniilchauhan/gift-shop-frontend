"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, 
  Share2, 
  Star, 
  ShieldCheck, 
  Truck, 
  ArrowLeft,
  ShoppingBag,
  Zap,
  Gift,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Info,
  ArrowRight,
  Terminal,
  Fingerprint
} from "lucide-react";
import ProductGallery from "@/components/ProductGallery";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types";
import apiClient from "@/api/client";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

// Mock products for fallback
const MOCK_PRODUCTS: Product[] = [
  {
    _id: 'cb1',
    name: 'Sumptuous Indulgence Hamper',
    price: 2499,
    originalPrice: 2999,
    imageUrl: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80',
      'https://images.unsplash.com/photo-1481931098730-318b6f776db0?w=800&q=80',
      'https://images.unsplash.com/photo-1549462184-b09ad0a4460c?w=800&q=80'
    ],
    badge: 'Bestseller',
    rating: 4.9,
    ratingCount: 240,
    description: 'A luxurious gift hamper filled with gourmet treats, chocolates, and premium dry fruits. Perfect for birthdays, anniversaries, or just to show someone you care. This beautifully curated set includes hand-selected items from around the world.',
    category: 'Combos',
    stock: 50,
  }
];

export default function ProductDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await apiClient.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Failed to fetch product", err);
        const mock = MOCK_PRODUCTS.find(p => p._id === id) || MOCK_PRODUCTS[0];
        setProduct(mock);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="w-12 h-12 border-t-2 border-primary rounded-full"
      />
    </div>
  );

  if (!product) return <div>Product not found</div>;

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const images = product.images || [product.imageUrl];
  const inWishlist = isWishlisted(product._id);

  return (
    <div className="bg-white dark:bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] mb-12 overflow-x-auto no-scrollbar whitespace-nowrap">
            <button onClick={() => router.push("/")} className="text-foreground/30 hover:text-primary transition-colors">Home</button>
            <ChevronRight className="w-3 h-3 text-foreground/10" />
            <button onClick={() => router.push("/shop")} className="text-foreground/30 hover:text-primary transition-colors">Shop</button>
            <ChevronRight className="w-3 h-3 text-foreground/10" />
            <span className="text-primary">{product.category}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 mb-32">
          {/* Left: Gallery */}
          <div className="lg:sticky lg:top-32 self-start">
            <ProductGallery images={images} />
          </div>

          {/* Right: Info */}
          <div className="flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.3em]">
                <Sparkles className="w-4 h-4" />
                {product.category}
              </div>
              <div className="flex items-center gap-3">
                <button className="w-12 h-12 rounded-full bg-accent/20 dark:bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-500">
                  <Share2 className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => toggleWishlist(product)}
                  className={cn(
                    "w-12 h-12 rounded-full transition-all duration-500 flex items-center justify-center shadow-xl",
                    inWishlist ? "bg-primary text-white" : "bg-accent/20 dark:bg-white/5 text-foreground/60 hover:text-primary"
                  )}
                >
                  <Heart className={cn("w-5 h-5 transition-transform active:scale-150", inWishlist && "fill-current")} />
                </button>
              </div>
            </div>

            <h1 className="text-5xl md:text-6xl font-playfair font-black text-foreground mb-6 leading-[1.1] tracking-tighter italic">
              {product.name}
            </h1>

            <div className="flex items-center gap-6 mb-12">
              <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest leading-none">
                <Star className="w-3.5 h-3.5 fill-current" />
                {product.rating || '4.8'}
              </div>
              <span className="text-xs text-foreground/30 font-bold uppercase tracking-widest">{product.ratingCount || '120'} verified reviews</span>
              <div className="h-6 w-[1px] bg-border/20 hidden sm:block" />
              <div className="flex items-center gap-2 text-green-500 text-[10px] font-black uppercase tracking-widest">
                <CheckCircle2 className="w-4 h-4" />
                In Stock & Finalized
              </div>
            </div>

            {/* Pricing Section */}
            <div className="glass rounded-[3rem] p-10 md:p-12 border border-white/20 dark:border-white/5 mb-12 shadow-2xl">
              <div className="flex items-end gap-5 mb-4">
                <span className="text-6xl font-black text-foreground italic tracking-tight">₹{product.price}</span>
                {product.originalPrice && (
                  <span className="text-2xl text-foreground/20 line-through font-bold italic mb-2">₹{product.originalPrice}</span>
                )}
                {discount > 0 && (
                  <span className="bg-primary text-white text-[10px] font-black px-4 py-2 rounded-2xl mb-4 uppercase tracking-widest">
                    {discount}% OFF
                  </span>
                )}
              </div>
              <p className="text-[10px] text-foreground/30 font-black uppercase tracking-[0.2em] mb-12 italic">Inclusive of all taxes & priority shipping</p>

              {/* Quantity */}
              <div className="space-y-4 mb-12">
                <label className="text-[10px] font-black uppercase tracking-widest text-foreground/40 ml-4">Curate Quantity</label>
                <div className="flex items-center gap-6 bg-accent/20 dark:bg-black/40 rounded-[2rem] w-fit p-2 border border-white/10 shadow-inner">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 rounded-full bg-white dark:bg-white/5 shadow-xl hover:bg-primary hover:text-white transition-all flex items-center justify-center font-black text-xl"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-black text-xl italic">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 rounded-full bg-white dark:bg-white/5 shadow-xl hover:bg-primary hover:text-white transition-all flex items-center justify-center font-black text-xl"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="grid sm:grid-cols-2 gap-5">
                <button 
                    onClick={() => addToCart(product, quantity)}
                    className="bg-primary hover:bg-foreground text-white font-black py-7 rounded-[2.5rem] shadow-2xl shadow-primary/30 flex items-center justify-center gap-3 transition-all duration-500 active:scale-95 text-[10px] uppercase tracking-widest"
                >
                  <ShoppingBag className="w-5 h-5 shadow-2xl" />
                  Add to Bag
                </button>
                <button className="bg-foreground text-background font-black py-7 rounded-[2.5rem] shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-all duration-500 hover:bg-primary hover:text-white text-[10px] uppercase tracking-widest">
                  <Zap className="w-5 h-5" />
                  Instant Checkout
                </button>
              </div>
            </div>

            {/* Elite Protocol */}
            <div className="space-y-10 mb-20 lg:mb-32">
              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.4em] text-primary/40">
                <Terminal className="w-5 h-5 text-primary" />
                Elite Manifest Protocol
              </div>
              <div className="grid gap-6">
                {[
                  { icon: Zap, text: "ORACLE20: Instant 20% flat reduction on this artifact", color: "text-primary" },
                  { icon: ShieldCheck, text: "Nexus Guard: Priority fulfillment and insurance included", color: "text-blue-500" },
                  { icon: Fingerprint, text: "Neural Sync: Legacy points awarded upon acquisition", color: "text-green-500" }
                ].map((offer, i) => (
                  <div key={i} className="flex items-center gap-6 p-8 bg-accent/20 dark:bg-white/5 rounded-[2.5rem] border border-border/10 dark:border-white/5 group transition-all duration-700 hover:border-primary/30 hover:bg-accent dark:hover:bg-white/10">
                    <div className={cn("w-12 h-12 rounded-2xl bg-accent/30 dark:bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl", offer.color)}>
                      <offer.icon className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-bold leading-relaxed tracking-tight text-foreground/60 italic transition-colors duration-500">{offer.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Neural Features */}
            <div className="grid grid-cols-2 gap-8 mb-24 lg:mb-32">
              {[
                { icon: Truck, title: "Transit", value: "Global Node Delivery" },
                { icon: ShieldCheck, title: "Security", value: "Identity Masked" },
              ].map((feature, i) => (
                <div key={i} className="p-8 border border-border/10 dark:border-white/5 rounded-[3rem] flex flex-col gap-6 group hover:border-primary/20 transition-all duration-700 shadow-2xl hover:bg-accent/40 dark:hover:bg-white/5">
                  <div className="w-16 h-16 bg-accent/20 dark:bg-white/5 rounded-[1.5rem] flex items-center justify-center text-primary group-hover:rotate-12 transition-transform shadow-2xl">
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h5 className="font-black text-[12px] uppercase tracking-[0.4em] text-foreground mb-1 transition-colors duration-500">{feature.title}</h5>
                    <p className="text-[10px] text-foreground/20 font-black uppercase tracking-widest italic transition-colors duration-500">{feature.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Narrative / Context */}
            <div className="space-y-12">
              <div className="flex flex-col gap-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">Manifest Details</span>
                  <h4 className="text-5xl font-playfair font-black text-foreground italic tracking-tighter leading-none transition-colors duration-500">
                    The <span className="not-italic opacity-20 transition-opacity">Narrative.</span>
                  </h4>
              </div>
              <p className="text-foreground/40 leading-[2] text-xl font-medium italic max-w-2xl transition-colors duration-500">
                {product.description}
              </p>
              
              <div className="p-12 bg-accent/30 dark:glass-dark rounded-[4rem] border border-blue-500/10 dark:border-blue-500/10 relative overflow-hidden group transition-colors duration-500">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[100px] rounded-full -mr-32 -mt-32 animate-pulse" />
                <div className="relative z-10">
                    <div className="flex items-center gap-6 mb-8 text-blue-500/40">
                        <Terminal className="w-8 h-8" />
                        <span className="font-black uppercase tracking-[0.5em] text-[10px]">Artisanal Protocol</span>
                    </div>
                    <p className="text-blue-900/40 dark:text-blue-200/50 text-xl font-black italic leading-[1.8] tracking-tight transition-colors duration-500">
                        "Unboxing is an initiation. Pair this relic with a calligraphic manifest and our signature midnight transit for final fulfillment."
                    </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cinematic Recommendations */}
        <section className="mt-48 pt-48 border-t border-white/5">
          <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-4 text-primary font-black text-[10px] uppercase tracking-[0.5em] mb-6">
                  <Zap className="w-5 h-5" />
                  Eternal Grid
              </div>
              <h2 className="text-6xl md:text-8xl font-playfair font-black text-foreground italic tracking-tighter leading-none">
                  Resonant <span className="not-italic opacity-20 text-primary">Artifacts.</span>
              </h2>
            </div>
            <button 
                onClick={() => router.push("/shop")}
                className="group flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.4em] text-foreground/40 hover:text-primary transition-all pb-4 border-b border-white/10 hover:border-primary"
            >
                View Collective
                <ArrowRight className="w-5 h-5 group-hover:translate-x-3 transition-transform duration-500" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {MOCK_PRODUCTS.slice(0, 4).map((p: Product) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
