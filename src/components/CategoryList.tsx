"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const categories = [
  { id: "1", name: "For Her", count: "2,500+ Curated", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=90" },
  { id: "2", name: "For Him", count: "85+ Selects", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=90" },
  { id: "3", name: "Cakes", count: "40+ Flavors", image: "https://images.unsplash.com/photo-1563302111-eab4b145e6c9?w=600&q=90" },
  { id: "4", name: "Flowers", count: "60+ Blooms", image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&q=90" },
  { id: "5", name: "Luxe", count: "1,000+ Boutique", image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600&q=90" },
  { id: "6", name: "GenZ", count: "500+ Trending", image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&q=90" },
];


export default function CategoryList() {
  return (
    <section className="py-24">
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.3em] mb-4">
              <Sparkles className="w-4 h-4" />
              Categorized Luxury
          </div>
          <h2 className="text-4xl md:text-6xl font-playfair font-black text-foreground leading-tight italic">
            Curated <span className="not-italic text-primary">Collections.</span>
          </h2>
          <p className="text-foreground/40 mt-6 text-lg font-medium leading-relaxed">
            Every category is a doorway to a new world of thoughtful gestures and premium experiences.
          </p>
        </div>
        <Link 
          href="/shop" 
          className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-foreground hover:text-primary transition-all pb-2 border-b-2 border-border hover:border-primary"
        >
          Discover All Stores
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-8">
        {categories.map((category, i) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
          >
            <Link href={`/shop?category=${category.name}`} className="group block text-left">
              <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-6 shadow-2xl group-hover:shadow-primary/30 transition-all duration-700 border border-border/10">
                <Image 
                  src={category.image} 
                  alt={category.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 16vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent group-hover:from-primary/90 transition-colors duration-500" />
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <p className="text-[9px] font-black uppercase tracking-widest text-white/60 mb-1">{category.count}</p>
                    <h3 className="font-playfair text-2xl font-black text-white italic group-hover:scale-105 transition-transform origin-left">{category.name}</h3>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
