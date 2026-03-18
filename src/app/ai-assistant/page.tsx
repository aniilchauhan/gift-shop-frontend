"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, 
  Sparkles, 
  User, 
  Bot, 
  Gift, 
  ChevronRight,
  Info,
  X,
  MessageSquare,
  Zap,
  BrainCircuit,
  Terminal,
  ArrowLeft
} from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types";
import apiClient from "@/api/client";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  products?: Product[];
}

export default function AIAssistantPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Initialize Gift Assistant System... Status: Active. Welcome to the Luxury Circle. Tell me who you're shopping for, and I will mathematically determine the perfect gesture.",
      isUser: false,
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      isUser: true,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await apiClient.post("assistant/chat", { message: input });
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: res.data.reply || "Based on your description, I have decoded the perfect curation for this moment.",
        isUser: false,
        products: res.data.recommendedProducts || [],
      };
      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
       setTimeout(() => {
        const aiResponse: Message = {
            id: (Date.now() + 1).toString(),
            text: "Occasion Decoded. I've pinpointed these high-vibrational gifts that align with your intent. Observe the selection below:",
            isUser: false,
            products: [
                {
                    _id: 'p1',
                    name: 'Sumptuous Indulgence Hamper',
                    price: 2499,
                    imageUrl: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80',
                    badge: 'AI Curated',
                    category: 'Luxe',
                    stock: 50,
                    description: 'A mathematical balance of flavor and aesthetics.'
                },
                {
                    _id: 'p2',
                    name: 'Everlasting Rose Box',
                    price: 1899,
                    imageUrl: 'https://images.unsplash.com/photo-1549462184-b09ad0a4460c?w=800&q=80',
                    badge: 'Premium Pick',
                    category: 'Essentials',
                    stock: 30,
                    description: 'An immortal symbol of luxury and intent.'
                }
            ],
          };
          setMessages((prev) => [...prev, aiResponse]);
          setLoading(false);
       }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black relative overflow-hidden flex flex-col pt-24 pb-12">
      {/* Decorative Cinematic Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full -mr-64 -mt-64 animate-pulse pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full -ml-32 -mb-32 pointer-events-none" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full px-6 flex-1 flex flex-col">
        {/* Superior Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div className="flex items-center gap-6">
                <Link href="/" className="w-14 h-14 bg-accent/20 dark:bg-white/5 border border-white/10 rounded-[1.5rem] flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-500 shadow-xl group">
                    <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                </Link>
                <div>
                    <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-2">
                        <Terminal className="w-3.5 h-3.5" />
                        System Status: Operational
                    </div>
                    <h1 className="text-4xl md:text-5xl font-playfair font-black tracking-tighter italic leading-none">
                        Gift <span className="not-italic text-primary">Oracle.</span>
                    </h1>
                </div>
            </div>
            <div className="flex items-center gap-8 bg-accent/10 dark:bg-white/5 px-8 py-4 rounded-[2rem] border border-white/5 backdrop-blur-xl">
                <div className="flex flex-col text-right">
                    <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40">Powered By</span>
                    <span className="text-xs font-black text-primary italic">Neural Gifting V4</span>
                </div>
                <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary shadow-inner">
                    <BrainCircuit className="w-6 h-6 animate-float" />
                </div>
            </div>
        </div>

        {/* Cinematic Chat Interface */}
        <div className="flex-1 bg-[#0f0f0f] rounded-[4rem] border border-white/10 shadow-2xl overflow-hidden relative flex flex-col">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-primary via-white to-primary opacity-20" />
            
            {/* Scrollable Chat Area */}
            <div 
                ref={scrollRef} 
                className="flex-1 overflow-y-auto p-8 md:p-12 space-y-12 no-scrollbar pb-40"
            >
                <AnimatePresence initial={false}>
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, scale: 0.98, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            className={cn(
                                "flex items-start gap-6",
                                msg.isUser ? "flex-row-reverse" : ""
                            )}
                        >
                            <div className={cn(
                                "w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-2xl transition-all duration-500",
                                msg.isUser 
                                    ? "bg-white text-black" 
                                    : "bg-primary border border-white/20 text-white"
                            )}>
                                {msg.isUser ? <User className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
                            </div>

                            <div className={cn(
                                "max-w-[85%] md:max-w-[70%] space-y-8",
                                msg.isUser ? "text-right items-end" : ""
                            )}>
                                <div className={cn(
                                    "p-8 rounded-[2.5rem] text-sm md:text-base font-semibold leading-relaxed shadow-2xl relative",
                                    msg.isUser 
                                        ? "bg-white text-black rounded-tr-none" 
                                        : "bg-white/5 text-white/80 rounded-tl-none border border-white/10 backdrop-blur-2xl"
                                )}>
                                    <div className="absolute top-0 left-0 w-2 h-2 bg-primary rounded-full -ml-1 -mt-1 opacity-20" />
                                    {msg.text}
                                </div>
                                
                                {msg.products && msg.products.length > 0 && (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 text-left">
                                        {msg.products.map((p) => (
                                            <ProductCard key={p._id} product={p} />
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
                
                {loading && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-start gap-6"
                    >
                        <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center text-primary shadow-inner">
                            <Bot className="w-6 h-6 animate-pulse" />
                        </div>
                        <div className="bg-white/5 p-8 rounded-[2.5rem] rounded-tl-none border border-white/5 backdrop-blur-md flex items-center gap-6">
                            <div className="flex gap-2">
                                <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                                <span className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                                <span className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic">Mathematical Analysis in Progress...</span>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Input Overlay */}
            <div className="absolute bottom-0 inset-x-0 p-8 md:p-12 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/90 to-transparent">
                <div className="max-w-4xl mx-auto relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-white/10 to-primary/30 blur-2xl rounded-[3rem] opacity-0 group-focus-within:opacity-100 transition-opacity duration-1000" />
                    <div className="relative flex items-center gap-4 bg-white/5 backdrop-blur-3xl p-3 rounded-[3rem] border border-white/10 focus-within:border-primary/40 focus-within:bg-white/10 transition-all duration-700 shadow-2xl shadow-black">
                        <div className="hidden md:flex items-center gap-4 pl-8 text-white/20">
                            <Terminal className="w-5 h-5" />
                        </div>
                        <input 
                            type="text" 
                            placeholder="Input Desires (e.g. A legacy gift for my mentor who values stoicism)"
                            className="flex-1 bg-transparent border-none focus:outline-none py-5 text-white font-bold placeholder:text-white/20 text-sm tracking-wide"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        />
                        <button 
                            onClick={handleSend}
                            disabled={!input.trim() || loading}
                            className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center shadow-2xl shadow-primary/40 active:scale-90 transition-all duration-500 disabled:opacity-20 disabled:grayscale hover:rotate-12"
                        >
                            <Send className="w-6 h-6" />
                        </button>
                    </div>
                </div>
                <div className="flex justify-center gap-10 mt-8">
                    <p className="text-[9px] font-black uppercase tracking-[0.4em] text-white/20 flex items-center gap-2">
                        <Zap className="w-3.5 h-3.5 text-primary" />
                        QUANTUM SUGGESTION ENGINE
                    </p>
                    <p className="text-[9px] font-black uppercase tracking-[0.4em] text-white/20 flex items-center gap-2">
                        <Gift className="w-3.5 h-3.5 text-white/40" />
                        PRIORITY VAULT ACCESS
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
