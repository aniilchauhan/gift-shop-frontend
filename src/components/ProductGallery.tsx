"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: string[];
}

export default function ProductGallery({ images }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Thumbnails */}
      <div className="order-2 md:order-1 flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto no-scrollbar pb-2 md:pb-0">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            className={cn(
              "relative w-20 h-24 flex-shrink-0 rounded-2xl overflow-hidden border-2 transition-all duration-300",
              selected === i ? "border-primary shadow-lg scale-105" : "border-transparent opacity-60 hover:opacity-100"
            )}
          >
            <Image 
              src={img} 
              alt={`Thumbnail ${i}`}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="order-1 md:order-2 flex-1 relative aspect-[4/5] bg-accent/20 rounded-[2.5rem] overflow-hidden group">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          >
            <Image 
              src={images[selected]} 
              alt="Product Image"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={(e) => {
              e.preventDefault();
              setSelected((prev) => (prev - 1 + images.length) % images.length);
            }}
            className="w-12 h-12 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md flex items-center justify-center shadow-lg hover:bg-primary hover:text-white transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={(e) => {
              e.preventDefault();
              setSelected((prev) => (prev + 1) % images.length);
            }}
            className="w-12 h-12 rounded-full bg-white/80 dark:bg-black/80 backdrop-blur-md flex items-center justify-center shadow-lg hover:bg-primary hover:text-white transition-all"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Maximize Button */}
        <button className="absolute bottom-6 right-6 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all">
          <Maximize2 className="w-5 h-5" />
        </button>

        {/* Progress Bar */}
        <div className="absolute bottom-6 left-6 flex gap-2">
          {images.map((_, i) => (
            <div 
              key={i} 
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                selected === i ? "w-8 bg-white" : "w-4 bg-white/30"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
