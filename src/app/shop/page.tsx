"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Filter, 
  ChevronDown, 
  Search, 
  LayoutGrid, 
  SlidersHorizontal,
  Sparkles,
  X,
  ArrowRight,
  ChevronRight,
  Star,
  Award,
  Zap,
  Terminal,
  Fingerprint
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types";
import apiClient from "@/api/client";
import { cn } from "@/lib/utils";

const ALL_CATEGORIES = {
    Essentials: ['All', 'For Her - Clothing', 'For Her - Footwear', 'Flowers', 'Cakes', 'Plants', 'Home Decor'],
    Luxe: ['All', 'For Her - Jewelry', 'For Her - Watches', 'For Her - Perfumes', 'For Her - Ethnic Wear', 'Chocolates', 'Combos'],
    GenZ: ['All', 'For Her - Bags', 'For Her - Makeup', 'Personalized', 'Greeting Cards'],
};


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
    category: 'Combos',
    stock: 50,
    description: 'A luxurious gift hamper filled with gourmet treats and premium dry fruits.',
  },
  {
    _id: 'p1',
    name: 'Personalized Rejuvenation Kit',
    price: 1899,
    originalPrice: 2200,
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80',
    badge: 'Trending',
    rating: 4.8,
    category: 'For Her',
    stock: 30,
    description: 'A carefully curated spa and rejuvenation kit for a relaxing experience.',
  },
  {
    _id: 'c1',
    name: 'Heart Pinata Pineapple Cake',
    price: 999,
    originalPrice: 1299,
    imageUrl: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=800&q=80',
    badge: 'New',
    rating: 4.7,
    category: 'Cakes',
    stock: 20,
    description: 'A delicious pineapple cake with a fun chocolate shell to break.',
  }
];

function ShopContent() {
  const searchParams = useSearchParams();
  const initialStore = (searchParams.get("store") as "Essentials" | "Luxe" | "GenZ") || "Essentials";
  const initialCategory = searchParams.get("category") || "All";

  const [activeStore, setActiveStore] = useState<"Essentials" | "Luxe" | "GenZ">(initialStore);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("latest");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await apiClient.get(`/products?store=${activeStore}`);
        let data = res.data.data || res.data;
        if (data && data.length > 0) {
          setProducts(data);
        } else {
          setProducts(MOCK_PRODUCTS);
        }
      } catch (err) {
          setProducts(MOCK_PRODUCTS);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [activeStore]);

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        const matchesCategory = activeCategory === "All" || p.category === activeCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortOrder === "price-low") return a.price - b.price;
        if (sortOrder === "price-high") return b.price - a.price;
        return 0;
      });
  }, [products, activeCategory, searchQuery, sortOrder]);

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 pb-32">
        <div className="flex flex-col lg:flex-row gap-20">
          
          {/* Sidebar Filter (Premium Design) */}
          <div className="hidden lg:block w-72 space-y-16 lg:sticky lg:top-32 self-start">
            <div>
              <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.3em] mb-8">
                  <Award className="w-4 h-4" />
                  Our Stores
              </div>
              <div className="space-y-4">
                {Object.keys(ALL_CATEGORIES).map((store) => (
                  <button
                    key={store}
                    onClick={() => {
                        setActiveStore(store as any);
                        setActiveCategory("All");
                    }}
                    className={cn(
                      "w-full text-left px-8 py-5 rounded-[2rem] transition-all font-black text-[10px] uppercase tracking-[0.2em] relative overflow-hidden group",
                      activeStore === store 
                        ? "bg-primary text-white shadow-2xl shadow-primary/40 italic" 
                        : "hover:bg-accent/20 text-foreground/40"
                    )}
                  >
                    <span className="relative z-10">{store} Store</span>
                    {activeStore === store && (
                        <motion.div 
                            layoutId="store-active"
                            className="absolute inset-0 bg-gradient-to-r from-primary to-primary-light opacity-50"
                        />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 text-foreground/20 font-black text-[10px] uppercase tracking-[0.3em] mb-8">
                  <Filter className="w-4 h-4" />
                  Browse Categories
              </div>
              <div className="space-y-2">
                {ALL_CATEGORIES[activeStore].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "w-full text-left px-8 py-4 rounded-2xl transition-all text-xs font-bold tracking-tight flex items-center justify-between group",
                      activeCategory === cat 
                        ? "text-primary bg-primary/5" 
                        : "text-foreground/40 hover:text-foreground hover:translate-x-1"
                    )}
                  >
                    {cat}
                    {activeCategory === cat && <ChevronRight className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-10 bg-card rounded-[3rem] border border-border/10 relative overflow-hidden group shadow-2xl transition-colors duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[60px] rounded-full -mr-16 -mt-16 group-hover:bg-primary/40 transition-all duration-700" />
                <Terminal className="w-10 h-10 text-primary mb-8 animate-float shadow-[0_0_15px_rgba(var(--primary-rgb),0.5)]" />
                <h4 className="font-playfair text-3xl font-black italic text-foreground mb-6 leading-tight transition-colors duration-500">AI <br /> Assistant.</h4>
                <p className="text-[10px] text-foreground/30 font-black uppercase tracking-[0.4em] mb-10 leading-relaxed transition-colors duration-500">Let our AI help you find the perfect gift choice.</p>
                <button className="text-[10px] font-black uppercase text-primary tracking-[0.5em] flex items-center gap-4 hover:gap-8 transition-all group/btn">
                    Get Started <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
                </button>
            </div>
          </div>

          {/* Main Boutique Grid */}
          <div className="flex-1">
            {/* Cinematic Header */}
            <div className="flex flex-col gap-6 mb-12 animate-in fade-in slide-in-from-bottom-5 duration-1000">
               <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-8 text-center xl:text-left">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.3em]">
                        <Fingerprint className="w-4 h-4" />
                        Premium Collections
                    </div>
                    <h1 className="text-4xl md:text-6xl font-playfair font-black tracking-tighter italic leading-none text-foreground transition-colors duration-500">
                        {activeStore} <span className="not-italic text-primary">Store.</span>
                    </h1>
                    <p className="text-foreground/40 font-medium text-sm max-w-lg mx-auto xl:mx-0 leading-relaxed transition-colors duration-500">Discover over {filteredProducts.length} luxury gifts handpicked for your special moments.</p>
                  </div>

                  <div className="flex items-center gap-4 self-center xl:self-end w-full max-w-md">
                      <div className="relative group flex-1">
                          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20 group-focus-within:text-primary transition-all duration-500" />
                          <input 
                              type="text" 
                              placeholder="Search gifts..."
                               className="w-full bg-accent border border-border/10 focus:border-primary/30 focus:outline-none rounded-2xl py-4 pl-14 pr-6 font-bold text-xs shadow-xl transition-all placeholder:text-foreground/20 text-foreground"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                          />
                      </div>
                      <button 
                          onClick={() => setIsSidebarOpen(true)}
                          className="lg:hidden w-12 h-12 rounded-xl bg-accent flex items-center justify-center shadow-lg hover:bg-primary hover:text-white transition-all border border-border/10"
                      >
                          <SlidersHorizontal className="w-5 h-5" />
                      </button>
                  </div>
               </div>

               <div className="flex flex-col md:flex-row items-center justify-between border-y border-border/10 py-6 gap-6">
                   <div className="flex items-center gap-4">
                      <span className="text-[9px] font-black uppercase tracking-[0.2em] text-foreground/20 transition-colors duration-500">Sort By</span>
                      <div className="relative group">
                        <select 
                            className="bg-accent px-6 py-3 rounded-xl font-bold text-[10px] uppercase tracking-wider focus:outline-none cursor-pointer appearance-none pr-10 italic text-primary transition-all border border-border/5"
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                        >
                            <option value="latest">New Arrivals</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none text-primary group-hover:translate-y-0.5 transition-transform" />
                      </div>
                   </div>
                   
                   <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-foreground/30 italic transition-colors duration-500">
                        <span className="text-foreground">{filteredProducts.length}</span> Items Found
                      </div>
                      <div className="hidden sm:block w-[1px] h-8 bg-border/20" />
                      <div className="hidden sm:flex items-center gap-2 p-3 bg-primary/10 rounded-xl border border-primary/20 transition-colors duration-500">
                          <LayoutGrid className="w-5 h-5 text-primary" />
                      </div>
                   </div>
               </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout" initial={false}>
                  {filteredProducts.map((p, idx) => (
                      <ProductCard key={p._id} product={p} />
                  ))}
              </AnimatePresence>
            </div>

            {filteredProducts.length === 0 && !loading && (
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="min-h-[500px] flex flex-col items-center justify-center text-center p-20 bg-accent/10 rounded-[4rem] border border-dashed border-border/20"
                >
                    <div className="w-24 h-24 bg-accent/30 rounded-full flex items-center justify-center mb-8 animate-pulse">
                      <Search className="w-10 h-10 text-foreground/20" />
                    </div>
                    <h3 className="text-3xl font-playfair font-black mb-4 italic">No matches in the vault</h3>
                    <p className="text-foreground/40 max-w-sm mb-12 font-medium leading-relaxed">The specific combination of filters yielded no treasures. Try expanding your search horizons.</p>
                    <button 
                        onClick={() => { setActiveCategory("All"); setSearchQuery(""); }} 
                        className="bg-primary text-white font-black px-12 py-5 rounded-[2rem] shadow-2xl shadow-primary/30 hover:scale-105 transition-all text-[10px] uppercase tracking-widest"
                    >
                        Reset All Filters
                    </button>
                </motion.div>
            )}

            {loading && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {[1,2,3,4,5,6].map(i => (
                      <div key={i} className="aspect-square bg-accent/20 rounded-2xl animate-pulse" />
                  ))}
                </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sidebar (Premium Drawer) */}
      <AnimatePresence>
        {isSidebarOpen && (
            <>
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsSidebarOpen(false)}
                    className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] lg:hidden" 
                />
                <motion.div
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className="fixed inset-y-0 right-0 w-full max-w-sm bg-background z-[101] lg:hidden p-10 shadow-2xl"
                >
                    <div className="flex items-center justify-between mb-16">
                        <h2 className="text-4xl font-playfair font-black italic">Refine <span className="not-italic text-primary">Vault.</span></h2>
                        <button onClick={() => setIsSidebarOpen(false)} className="w-12 h-12 rounded-full bg-accent/30 flex items-center justify-center">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="space-y-16 h-[calc(100%-120px)] overflow-y-auto no-scrollbar pb-10">
                        <div>
                        <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground/30 mb-8">Store Tiers</h3>
                        <div className="grid grid-cols-1 gap-3">
                            {Object.keys(ALL_CATEGORIES).map((store) => (
                                <button
                                    key={store}
                                    onClick={() => {
                                        setActiveStore(store as any);
                                        setActiveCategory("All");
                                    }}
                                    className={cn(
                                        "text-left px-8 py-5 rounded-[2rem] transition-all font-black text-[10px] uppercase tracking-[0.2em]",
                                        activeStore === store ? "bg-primary text-white shadow-xl" : "bg-accent/20 dark:bg-white/5 text-foreground/40"
                                    )}
                                >
                                    {store} Store
                                </button>
                            ))}
                        </div>
                        </div>

                        <div>
                            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground/30 mb-8">Signature Categories</h3>
                            <div className="flex flex-wrap gap-3">
                            {ALL_CATEGORIES[activeStore].map((cat) => (
                                <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "px-6 py-3 rounded-2xl transition-all text-[10px] font-black uppercase tracking-widest border-2",
                                    activeCategory === cat 
                                        ? "border-primary bg-primary/5 text-primary shadow-lg shadow-primary/10" 
                                        : "border-border/10 text-foreground/40"
                                )}
                                >
                                {cat}
                                </button>
                            ))}
                            </div>
                        </div>

                        <button 
                            onClick={() => setIsSidebarOpen(false)}
                            className="w-full bg-primary text-white font-black py-6 rounded-[2.5rem] shadow-2xl shadow-primary/40 active:scale-95 transition-all text-[10px] uppercase tracking-[0.3em] mt-auto"
                        >
                            Reveal {filteredProducts.length} Treasures
                        </button>
                    </div>
                </motion.div>
            </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ShopPage() {
  return (
    <React.Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>}>
      <ShopContent />
    </React.Suspense>
  );
}
