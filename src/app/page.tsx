"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  ArrowRight, 
  Zap, 
  Clock, 
  ShieldCheck, 
  Gift as GiftIcon,
  Crown,
  Star
} from "lucide-react";
import HomeHero from "@/components/HomeHero";
import CategoryList from "@/components/CategoryList";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types";
import apiClient from "@/api/client";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

// Fallback products 
const MOCK_PRODUCTS: Product[] = [
  {
    _id: 'cb1',
    name: 'Sumptuous Indulgence Hamper',
    price: 2499,
    originalPrice: 2999,
    imageUrl: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80',
    badge: 'Bestseller',
    rating: 4.9,
    ratingCount: 240,
    description: 'A luxurious gift hamper filled with gourmet treats, chocolates, and premium dry fruits.',
    category: 'Combos',
    stock: 50,
  },
  {
    _id: 'p1',
    name: 'Personalized Rejuvenation Kit',
    price: 1899,
    originalPrice: 2200,
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80',
    badge: 'Trending',
    rating: 4.7,
    ratingCount: 185,
    description: 'A personalized wellness and rejuvenation collection featuring high-quality self-care essentials.',
    category: 'For Her',
    stock: 30,
  },
  {
    _id: 'c1',
    name: 'Heart Pinata Pineapple Cake',
    price: 999,
    originalPrice: 1299,
    imageUrl: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=800&q=80',
    badge: 'New',
    rating: 4.8,
    ratingCount: 310,
    description: 'A trendy heart-shaped pinata cake filled with delicious gems and soft pineapple sponge.',
    category: 'Cakes',
    stock: 20,
  },
  {
    _id: 'f1',
    name: 'Opulent Orchid Dream',
    price: 1599,
    imageUrl: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=800&q=80',
    badge: 'Elegant',
    rating: 4.9,
    ratingCount: 120,
    description: 'A stunning bouquet of exotic purple orchids, hand-tied with a silk ribbon.',
    category: 'Flowers',
    stock: 15,
  }
];

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await apiClient.get("/products?store=GenZ");
        if (res.data?.data && res.data.data.length > 0) {
          setProducts(res.data.data.slice(0, 4));
        }
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-12 pb-32">
      <HomeHero />
      
      <CategoryList />

      {/* Trust Badges */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 py-20 border-y border-border/10 mb-32">
        {[
          { icon: Zap, title: "Snap Express", subtitle: "Same day across 400+ cities" },
          { icon: Clock, title: "Midnight Magic", subtitle: "Surprise them at the stroke of 12" },
          { icon: ShieldCheck, title: "Vault Security", subtitle: "Military grade payment safety" },
          { icon: GiftIcon, title: "Personal touch", subtitle: "Free handcrafted gift notes" },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center text-center gap-4 group">
            <div className="w-16 h-16 bg-accent/20 rounded-3xl flex items-center justify-center text-primary group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 shadow-xl border border-white/20">
              <item.icon className="w-6 h-6" />
            </div>
            <div className="space-y-1">
                <h4 className="font-black text-[10px] uppercase tracking-[0.2em] text-foreground">{item.title}</h4>
                <p className="text-xs text-foreground/40 font-medium">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Gift Finder Section */}
      <section className="bg-card text-foreground rounded-[2.5rem] md:rounded-[3.5rem] p-6 md:p-10 lg:p-12 relative overflow-hidden mb-32 shadow-2xl min-h-[50vh] md:min-h-[65vh] flex items-center border border-border/10 transition-colors duration-500">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/30 blur-[150px] rounded-full -mr-24 -mt-24" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/10 blur-[100px] rounded-full -ml-24 -mb-24" />
        
        <div className="relative z-10 grid lg:grid-cols-2 gap-12 xl:gap-20 items-center w-full">
          <div>
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-accent/20 backdrop-blur-3xl text-primary border border-border/20 rounded-xl text-[9px] font-black uppercase tracking-[0.4em] mb-8">
              <Sparkles className="w-4 h-4" />
              Smart Gift Finder
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-[6vw] font-playfair font-black mb-6 leading-[0.85] tracking-tighter italic transition-colors duration-500">
              Find the <br />
              <span className="not-italic text-primary">Unique Gift.</span>
            </h2>
            <p className="text-foreground/40 text-lg mb-10 max-w-sm leading-relaxed font-medium italic transition-colors duration-500">
              Our AI Assistant helps you find the exact gifts they&apos;ll cherish forever.
            </p>
            <Link 
              href="/ai-assistant"
              className="inline-flex items-center gap-4 bg-primary text-white hover:bg-foreground hover:text-background font-black px-12 py-6 rounded-[2rem] transition-all duration-500 hover:scale-105 active:scale-95 group text-[10px] uppercase tracking-widest shadow-2xl shadow-primary/40"
            >
              Start AI Assistant
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 gap-6 p-4">
            {[1, 2, 3, 4].map((i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9, rotate: i % 2 === 0 ? 2 : -2 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "aspect-[4/5] rounded-[2.5rem] overflow-hidden relative group cursor-pointer shadow-2xl border border-border/10 transition-all duration-500",
                  i % 2 === 0 ? "mt-12" : ""
                )}
              >
                <Image 
                  src={`https://images.unsplash.com/photo-${[
                    '1513201099705-a9746e1e201f', 
                    '1512436991641-6745cdb1723f', 
                    '1513201099705-a9746e1e201f',
                    '1523293182086-7651a899d37f'
                  ][i-1]}?w=800&q=90`}
                  alt="Premium gift curation"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-1000 brightness-[0.95] dark:brightness-[0.7] group-hover:brightness-100"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="mb-32">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.3em] mb-4">
                <Star className="w-4 h-4" />
                Featured Gifts
            </div>
            <h2 className="text-4xl md:text-6xl font-playfair font-black text-foreground italic transition-colors">
                Trending <span className="not-italic text-primary">Now.</span>
            </h2>
          </div>
          <Link 
            href="/shop" 
            className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-foreground hover:text-primary transition-all pb-2 border-b-2 border-border hover:border-primary"
          >
            Explore Full Shop
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* The Women's Edit - New Mega Section */}
      <section className="mb-32 overflow-hidden">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.3em] mb-4">
                <Crown className="w-4 h-4" />
                Editor&apos;s Pick
            </div>
            <h2 className="text-4xl md:text-6xl font-playfair font-black text-foreground italic transition-colors">
                The Women&apos;s <span className="not-italic text-primary">Edit.</span>
            </h2>
            <p className="mt-6 text-foreground/40 font-medium leading-relaxed">
                Discover over 2,500+ handpicked gifts. From luxury jewelry to premium fragrances, 
                find the perfect gift for her.
            </p>
          </div>
          <Link 
            href="/shop?store=Luxe" 
            className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-foreground hover:text-primary transition-all pb-2 border-b-2 border-border hover:border-primary"
          >
            Enter The Vault
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { name: "Jewelry", count: "850+ items", img: "1515562141207-7a88fb7ce338", cat: "For Her - Jewelry", store: "Luxe" },
            { name: "Perfumes", count: "420+ items", img: "1541643600914-78b084683601", cat: "For Her - Perfumes", store: "Luxe" },
            { name: "Ethnic Wear", count: "600+ items", img: "1617627143750-d86bc21e42bb", cat: "For Her - Ethnic Wear", store: "Luxe" },
            { name: "Watches", count: "340+ items", img: "1546868871-7041f2a55e12", cat: "For Her - Watches", store: "Luxe" },
          ].map((item, i) => (
            <Link 
              key={i} 
              href={`/shop?store=${item.store}&category=${item.cat}`}
              className="group relative aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl transition-all duration-700 hover:-translate-y-4"
            >
              <div className="relative w-full h-full">
                <Image 
                  src={`https://images.unsplash.com/photo-${item.img}?w=800&q=90`}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-1000 brightness-[0.85] group-hover:brightness-100"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-10 flex flex-col justify-end">
                  <h4 className="text-white font-playfair text-3xl font-black italic mb-2 tracking-tight">{item.name}.</h4>
                  <p className="text-white/60 font-black text-[10px] uppercase tracking-widest">{item.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Luxury Tiers / Brand Sections */}
      <section className="grid md:grid-cols-2 gap-10">

        <div className="group bg-accent/40 dark:bg-card/40 rounded-[4rem] p-12 md:p-16 relative overflow-hidden transition-all duration-700 hover:shadow-2xl border border-border/10">
          <div className="relative z-10 space-y-8">
            <Crown className="w-12 h-12 text-primary animate-float" />
            <h3 className="text-4xl md:text-5xl font-playfair font-black text-foreground leading-[1.1] tracking-tighter">
              Midnight <br /> <span className="text-primary italic">Connoisseur.</span>
            </h3>
            <p className="text-foreground/40 max-w-xs font-medium leading-relaxed transition-colors">
              Elevate the stroke of midnight with our exclusive selection of artisanal cakes and moonlit blooms.
            </p>
            <button 
              type="button"
              className="bg-primary text-white font-black px-12 py-5 rounded-[2rem] shadow-2xl shadow-primary/30 hover:bg-foreground transition-all duration-500 active:scale-95 text-[10px] uppercase tracking-widest"
              suppressHydrationWarning
            >
              Book the Surprise
            </button>
          </div>
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/10 rounded-full blur-[80px] group-hover:bg-primary/20 transition-all duration-700"
          />
        </div>

        <div className="group bg-foreground text-background dark:bg-[#282c3f] dark:text-white rounded-[4rem] p-12 md:p-16 relative overflow-hidden transition-all duration-700 hover:shadow-2xl border border-border/10">
          <div className="relative z-10 space-y-8">
            <GiftIcon className="w-12 h-12 text-primary dark:text-white animate-float [animation-delay:1s]" />
            <h3 className="text-4xl md:text-5xl font-playfair font-black leading-[1.1] tracking-tighter">
              Corporate <br /> <span className="italic opacity-60">Elite Gifting.</span>
            </h3>
            <p className="text-background/60 dark:text-white/40 max-w-xs font-medium leading-relaxed transition-colors">
              Bespoke artisanal hampers designed for the modern visionary and high-performance teams.
            </p>
            <button 
              type="button"
              className="bg-primary dark:bg-white text-white dark:text-black font-black px-12 py-5 rounded-[2rem] shadow-2xl hover:bg-background hover:text-foreground dark:hover:bg-primary dark:hover:text-white transition-all duration-500 active:scale-95 text-[10px] uppercase tracking-widest"
              suppressHydrationWarning
            >
              Request Portfolio
            </button>
          </div>
          <motion.div 
            whileHover={{ scale: 1.1, rotate: -5 }}
            className="absolute -right-20 -bottom-20 w-80 h-80 bg-background/5 dark:bg-white/5 rounded-full blur-[80px] group-hover:bg-background/10 dark:group-hover:bg-white/10 transition-all duration-700"
          />
        </div>
      </section>
    </div>
  );
}
