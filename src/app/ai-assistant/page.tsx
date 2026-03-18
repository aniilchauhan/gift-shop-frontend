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
      text: "Hi! I am your AI Gift Assistant. Tell me who you are shopping for, and I will help you find the perfect gift.",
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
        text: res.data.reply || "Based on your description, here are my top recommendations for you.",
        isUser: false,
        products: res.data.recommendedProducts || [],
      };
      setMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
       setTimeout(() => {
        const aiResponse: Message = {
            id: (Date.now() + 1).toString(),
            text: "Great choice! Based on what you told me, here are some gifts they will love:",
            isUser: false,
            products: [
                {
                    _id: 'p1',
                    name: 'Sumptuous Indulgence Hamper',
                    price: 2499,
                    imageUrl: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80',
                    badge: 'AI Pick',
                    category: 'Luxe',
                    stock: 50,
                    description: 'A perfect blend of taste and style.'
                },
                {
                    _id: 'p2',
                    name: 'Everlasting Rose Box',
                    price: 1899,
                    imageUrl: 'https://images.unsplash.com/photo-1549462184-b09ad0a4460c?w=800&q=80',
                    badge: 'Premium',
                    category: 'Essentials',
                    stock: 30,
                    description: 'A beautiful and lasting gift.'
                }
            ],
          };
          setMessages((prev) => [...prev, aiResponse]);
          setLoading(false);
       }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-500 relative overflow-hidden flex flex-col pt-20 pb-12">
      {/* Decorative Cinematic Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full -mr-64 -mt-64 animate-pulse pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full -ml-32 -mb-32 pointer-events-none" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] pointer-events-none" />

      <div className="max-w-[1600px] mx-auto w-full px-4 md:px-10 flex-1 flex flex-col">
        {/* Assistant Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-4">
            <div className="flex items-center gap-6">
                <Link href="/" className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-lg group">
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                </Link>
                <div>
                    <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.3em] mb-2">
                        <Terminal className="w-3.5 h-3.5" />
                        AI Assistant Online
                    </div>
                    <h1 className="text-4xl md:text-5xl font-playfair font-black tracking-tighter italic leading-none">
                        Gift <span className="not-italic text-primary">AI.</span>
                    </h1>
                </div>
            </div>
            <div className="flex items-center gap-6 bg-accent/20 px-6 py-3 rounded-2xl border border-border/10">
                <div className="flex flex-col text-right">
                    <span className="text-[9px] font-black uppercase tracking-widest text-foreground/40">Powered By</span>
                    <span className="text-xs font-black text-primary italic">Expert Advice</span>
                </div>
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <BrainCircuit className="w-5 h-5" />
                </div>
            </div>
        </div>

        {/* Chat Interface */}
        <div className="flex-1 bg-card rounded-[3rem] border border-border/10 shadow-2xl overflow-hidden relative flex flex-col">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary via-primary/50 to-primary opacity-20" />
            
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
                                "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg",
                                msg.isUser 
                                    ? "bg-primary text-white" 
                                    : "bg-accent text-primary border border-primary/20"
                            )}>
                                {msg.isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                            </div>

                            <div className={cn(
                                "max-w-[85%] md:max-w-[70%] space-y-4",
                                msg.isUser ? "text-right items-end" : ""
                            )}>
                                <div className={cn(
                                    "p-6 rounded-[2rem] text-sm md:text-base font-medium leading-relaxed shadow-sm relative",
                                    msg.isUser 
                                        ? "bg-primary text-white rounded-tr-none" 
                                        : "bg-accent/30 text-foreground/80 rounded-tl-none border border-border/10"
                                )}>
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
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
                            <Bot className="w-5 h-5 animate-pulse" />
                        </div>
                        <div className="bg-accent/20 p-6 rounded-[2rem] rounded-tl-none border border-border/10 flex items-center gap-4">
                            <div className="flex gap-1.5">
                                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                            </div>
                            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-foreground/40 italic">Finding gifts...</span>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Input Overlay */}
            <div className="absolute bottom-0 inset-x-0 p-6 md:p-10 bg-gradient-to-t from-card via-card/95 to-transparent">
                <div className="max-w-4xl mx-auto space-y-6">
                    {/* Quick Suggestions */}
                    <div className="flex flex-wrap justify-center gap-2 mb-2">
                        {[
                            "Birthday gift for Mom",
                            "Anniversary set for wife",
                            "Luxury makeup for GenZ",
                            "Premium watch for bestie",
                            "Organic skincare hamper"
                        ].map((suggestion) => (
                            <button
                                key={suggestion}
                                onClick={() => {
                                    setInput(suggestion);
                                }}
                                className="px-5 py-2.5 bg-accent/40 hover:bg-primary/20 hover:text-primary border border-border/10 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all"
                            >
                                {suggestion}
                            </button>
                        ))}
                    </div>

                    <div className="relative group flex items-center gap-3 bg-background p-2.5 rounded-[2.5rem] border border-border/10 focus-within:border-primary/40 transition-all duration-500 shadow-2xl">
                        <input 
                            type="text" 
                            placeholder="A birthday gift for my sister who loves coffee..."
                            className="flex-1 bg-transparent border-none focus:outline-none py-5 pl-10 text-foreground font-bold placeholder:text-foreground/20 text-sm"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        />
                        <button 
                            onClick={handleSend}
                            disabled={!input.trim() || loading}
                            className="w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center shadow-lg active:scale-95 transition-all disabled:opacity-20"
                        >
                            <Send className="w-6 h-6" />
                        </button>
                    </div>
                </div>
                <div className="flex justify-center gap-8 mt-6">
                    <p className="text-[8px] font-black uppercase tracking-[0.3em] text-foreground/20 flex items-center gap-2">
                        <Zap className="w-3 h-3 text-primary" />
                        PERSONALIZED LIFESTYLE SUGGESTIONS
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
