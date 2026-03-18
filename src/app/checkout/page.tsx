"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  CreditCard, 
  Gift, 
  Truck, 
  ShieldCheck, 
  CheckCircle2,
  Lock,
  MessageSquare,
  Zap,
  Sparkles,
  ArrowRight,
  Terminal,
  Fingerprint
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

const STEPS = ["Shipping", "Gifting", "Payment"];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, clear } = useCart();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [address, setAddress] = useState({
    name: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    phone: ""
  });
  const [isGift, setIsGift] = useState(false);
  const [giftOptions, setGiftOptions] = useState({
    wrap: false,
    message: "",
    recipient: ""
  });
  const [paymentMethod, setPaymentMethod] = useState("card");

  const nextStep = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      clear();
      router.push("/order-success");
    }, 2000);
  };

  if (items.length === 0) {
    return (
        <div className="min-h-screen bg-background transition-colors duration-500 flex flex-col items-center justify-center p-8">
            <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mb-8">
                <Gift className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-4xl font-playfair font-black mb-6 italic">No items to checkout</h2>
            <button 
                onClick={() => router.push("/shop")} 
                className="bg-primary text-white font-black px-12 py-5 rounded-[2rem] shadow-2xl text-[10px] uppercase tracking-[0.3em] active:scale-95 transition-all"
            >
                Back to Shop
            </button>
        </div>
    );
  }

  const fees = {
    shipping: 49,
    giftWrap: giftOptions.wrap ? 50 : 0,
    tax: Math.round(total * 0.05)
  };
  const grandTotal = total + fees.shipping + fees.giftWrap + fees.tax;

  return (
    <div className="bg-background transition-colors duration-500 min-h-screen pt-32 pb-40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20 border-b border-border/10 pb-16">
          <div>
            <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.4em] mb-4">
                <ShieldCheck className="w-4 h-4" />
                Secure Protocol Active
            </div>
            <h1 className="text-6xl md:text-8xl font-playfair font-black tracking-tighter italic leading-none">
                Final <span className="not-italic text-primary">Execution.</span>
            </h1>
          </div>
          <div className="flex items-center gap-6 bg-accent/10 dark:bg-white/5 px-8 py-4 rounded-[2rem] border border-white/5 backdrop-blur-xl">
                <div className="flex flex-col text-right">
                    <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40">Encryption</span>
                    <span className="text-xs font-black text-primary italic">AES-256 BIT</span>
                </div>
                <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary">
                    <Lock className="w-6 h-6 animate-pulse" />
                </div>
            </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-24 items-start">
          {/* Left: Steps Flow */}
          <div className="lg:col-span-2">
            {/* Progress Header */}
            <div className="flex items-center justify-between mb-16 bg-[#0f0f0f] p-4 rounded-[3rem] border border-white/10 shadow-2xl">
              {STEPS.map((s, i) => (
                <div key={i} className="flex items-center gap-6 group px-4">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm transition-all duration-700 relative overflow-hidden",
                    step === i ? "bg-primary text-white scale-110 shadow-2xl shadow-primary/40" : 
                    step > i ? "bg-green-500 text-white" : "bg-white/5 text-white/20 border border-white/10"
                  )}>
                    {step > i ? <CheckCircle2 className="w-6 h-6" /> : i + 1}
                  </div>
                  <div className="hidden md:flex flex-col">
                    <span className={cn(
                        "text-[9px] font-black uppercase tracking-[0.2em]",
                        step >= i ? "text-primary/60" : "text-white/10"
                    )}>Step 0{i+1}</span>
                    <span className={cn(
                        "font-playfair font-black italic tracking-tight text-lg",
                        step === i ? "text-white" : "text-white/20"
                    )}>{s}</span>
                  </div>
                  {i < STEPS.length - 1 && <div className="hidden lg:block w-16 h-px bg-white/5 mx-4" />}
                </div>
              ))}
            </div>

            {/* Step Content */}
            <div className="min-h-[500px]">
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div
                    key="shipping"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-12"
                  >
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-primary/10 rounded-[1.5rem] flex items-center justify-center text-primary">
                            <MapPin className="w-8 h-8" />
                        </div>
                        <h2 className="text-4xl font-playfair font-black italic tracking-tight">Shipping <span className="not-italic opacity-20">Coordinates.</span></h2>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-8 p-12 glass rounded-[3rem] border border-white/20 dark:border-white/5 shadow-2xl">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30 pl-4">Legal Name</label>
                        <input 
                            placeholder="Johnathan Doe" 
                            className="checkout-input"
                            value={address.name}
                            onChange={(e) => setAddress({...address, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30 pl-4">Comm Link</label>
                        <input 
                            placeholder="+91 00000 00000" 
                            className="checkout-input"
                            value={address.phone}
                            onChange={(e) => setAddress({...address, phone: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30 pl-4">Physical Destination</label>
                        <input 
                            placeholder="Suite 404, Infinite Loop" 
                            className="checkout-input"
                            value={address.street}
                            onChange={(e) => setAddress({...address, street: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30 pl-4">Locality</label>
                        <input 
                            placeholder="Metropolis" 
                            className="checkout-input"
                            value={address.city}
                            onChange={(e) => setAddress({...address, city: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30 pl-4">Postal Hash</label>
                        <input 
                            placeholder="400001" 
                            className="checkout-input"
                            value={address.zipCode}
                            onChange={(e) => setAddress({...address, zipCode: e.target.value})}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div
                    key="gifting"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-12"
                  >
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-primary/10 rounded-[1.5rem] flex items-center justify-center text-primary">
                            <Gift className="w-8 h-8" />
                        </div>
                        <h2 className="text-4xl font-playfair font-black italic tracking-tight">Emotional <span className="not-italic opacity-20">Layer.</span></h2>
                    </div>
                    
                    <div 
                      onClick={() => setIsGift(!isGift)}
                      className={cn(
                          "p-12 rounded-[3.5rem] border-2 cursor-pointer transition-all flex items-center gap-10 group relative overflow-hidden",
                          isGift ? "border-primary bg-primary/5 shadow-2xl" : "border-white/10 bg-accent/10 hover:border-primary/20"
                      )}
                    >
                      {isGift && <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[60px] -mr-16 -mt-16" />}
                      <div className={cn(
                          "w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-700",
                          isGift ? "border-primary bg-primary scale-125 shadow-lg shadow-primary/30" : "border-white/20"
                      )}>
                          {isGift && <CheckCircle2 className="w-6 h-6 text-white" />}
                      </div>
                      <div className="flex-1">
                          <h3 className="text-2xl font-black italic mb-2 tracking-tight group-hover:text-primary transition-colors">Manifest as a Gift</h3>
                          <p className="text-foreground/40 text-sm font-semibold max-w-md">The recipient will receive the treasure without financial documentation. Specialized casing applied.</p>
                      </div>
                    </div>

                    <AnimatePresence>
                      {isGift && (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            className="space-y-10 pt-4"
                        >
                            <div className="flex items-center gap-8 p-10 glass rounded-[3rem] border border-primary/20 bg-primary/5">
                                <div className="relative">
                                    <input 
                                        type="checkbox" 
                                        checked={giftOptions.wrap}
                                        onChange={(e) => setGiftOptions({...giftOptions, wrap: e.target.checked})}
                                        className="w-8 h-8 rounded-xl accent-primary cursor-pointer"
                                    />
                                </div>
                                <div className="flex-1">
                                    <span className="text-xl font-black italic flex items-center gap-3">
                                        Artisanal Casing <span className="text-[10px] not-italic text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-widest">+₹50</span>
                                    </span>
                                    <p className="text-[10px] text-foreground/30 uppercase font-black tracking-widest mt-1">Sustainably sourced premium paper and silk ribbons</p>
                                </div>
                                <div className="hidden md:block">
                                    <Sparkles className="w-8 h-8 text-primary animate-float" />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground/30 pl-6 flex items-center gap-3">
                                    <Terminal className="w-4 h-4" />
                                    ENCRYPTED MESSAGE
                                </label>
                                <textarea 
                                    placeholder="Input your intent for the recipient..."
                                    className="checkout-input min-h-[180px] resize-none p-10 rounded-[3rem]"
                                    value={giftOptions.message}
                                    onChange={(e) => setGiftOptions({...giftOptions, message: e.target.value})}
                                />
                            </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="payment"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-12"
                  >
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-primary/10 rounded-[1.5rem] flex items-center justify-center text-primary">
                            <CreditCard className="w-8 h-8" />
                        </div>
                        <h2 className="text-4xl font-playfair font-black italic tracking-tight">Financing <span className="not-italic opacity-20">Protocol.</span></h2>
                    </div>

                    <div className="grid gap-6">
                      {[
                          { id: "card", title: "Master Protocol (Card)", icon: Lock, desc: "Bank-Grade Encryption" },
                          { id: "upi", title: "Instant Flash (UPI)", icon: Zap, desc: "Neural Confirmation" },
                          { id: "cod", title: "Physical Exchange (COD)", icon: Fingerprint, desc: "Hand-to-Hand Settlement" }
                      ].map((m) => (
                          <div 
                              key={m.id}
                              onClick={() => setPaymentMethod(m.id)}
                              className={cn(
                                  "flex items-center gap-10 p-10 rounded-[3rem] border-2 cursor-pointer transition-all group relative overflow-hidden",
                                  paymentMethod === m.id ? "border-primary bg-primary/5 shadow-2xl scale-[1.02]" : "border-white/10 bg-accent/10 hover:border-primary/20"
                              )}
                          >
                              <div className={cn(
                                  "w-16 h-16 rounded-[1.5rem] flex items-center justify-center transition-all duration-700",
                                  paymentMethod === m.id ? "bg-primary text-white shadow-xl shadow-primary/30" : "bg-white/5 text-white/20"
                              )}>
                                  <m.icon className="w-8 h-8" />
                              </div>
                              <div className="flex-1">
                                  <h4 className="text-2xl font-black italic tracking-tight group-hover:text-primary transition-colors">{m.title}</h4>
                                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30 mt-1">{m.desc}</p>
                              </div>
                              <div className={cn(
                                  "w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-700",
                                  paymentMethod === m.id ? "border-primary bg-primary" : "border-white/10"
                              )}>
                                  {paymentMethod === m.id && <CheckCircle2 className="w-5 h-5 text-white" />}
                              </div>
                          </div>
                      ))}
                    </div>

                    <div className="p-10 glass rounded-[3rem] border border-primary/10 bg-primary/5 flex items-start gap-8">
                      <ShieldCheck className="w-10 h-10 text-primary flex-shrink-0" />
                      <div>
                        <p className="text-foreground/60 text-sm font-semibold leading-relaxed">
                            Your biological and financial data is processed using a unique 256-bit hash. No legacy data is retained on decentralized servers.
                        </p>
                        <p className="text-[9px] font-black uppercase tracking-[0.4em] text-primary mt-4">Safe Harbor Verified</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between mt-20 pt-16 border-t border-border/10">
              <button 
                  onClick={prevStep}
                  disabled={step === 0}
                  className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30 hover:text-primary disabled:opacity-0 transition-all group"
              >
                  <ChevronLeft className="w-5 h-5 group-hover:-translate-x-2 transition-transform" />
                  Rewind Protocol
              </button>
              <button 
                  onClick={step === STEPS.length - 1 ? handlePlaceOrder : nextStep}
                  disabled={loading}
                  className="bg-primary hover:bg-white hover:text-black text-white font-black px-16 py-8 rounded-[2.5rem] flex items-center gap-6 shadow-2xl shadow-primary/40 active:scale-95 transition-all text-[11px] uppercase tracking-[0.4em] group"
              >
                  {loading ? "Initializing..." : step === STEPS.length - 1 ? "Execute Order" : "Commit Progress"}
                  {!loading && <ArrowRight className="w-5 h-5 group-hover:translate-x-3 transition-transform" />}
              </button>
            </div>
          </div>

          {/* Right: Cart Summary Sidebar */}
          <div className="lg:sticky lg:top-32">
            <div className="bg-[#0f0f0f] text-white rounded-[4rem] border border-white/10 overflow-hidden shadow-2xl relative">
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 blur-[100px] -mr-20 -mt-20 pointer-events-none" />
              
              <div className="p-12 border-b border-white/10">
                  <div className="inline-flex items-center gap-3 text-primary font-black text-[9px] uppercase tracking-[0.4em] mb-8">
                    <Terminal className="w-3.5 h-3.5" />
                    Archive Details
                  </div>
                  <div className="space-y-10 max-h-[400px] overflow-y-auto no-scrollbar">
                      {items.map((item) => (
                          <div key={item.product._id} className="flex gap-6 group">
                              <div className="relative w-20 h-24 rounded-2xl overflow-hidden bg-white/5 flex-shrink-0 border border-white/5">
                                  <Image src={item.product.imageUrl} alt={item.product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                              </div>
                              <div className="flex-1 min-w-0">
                                  <h4 className="text-lg font-playfair font-black italic tracking-tight line-clamp-1 mb-1">{item.product.name}</h4>
                                  <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.3em]">Module Qty: {item.quantity}</span>
                                  <div className="mt-4 text-primary font-black italic">₹{item.product.price * item.quantity}</div>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>

              <div className="p-12 space-y-6">
                  <div className="flex justify-between items-center">
                      <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20">Initial Value</span>
                      <span className="font-bold text-sm tracking-tight">₹{total}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20">Transit Passage</span>
                      <span className="text-primary font-black italic">₹{fees.shipping}</span>
                  </div>
                  {fees.giftWrap > 0 && (
                      <div className="flex justify-between items-center text-sm font-medium">
                          <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20">Artifact Casing</span>
                          <span className="text-white font-black italic">₹{fees.giftWrap}</span>
                      </div>
                  )}
                  <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20">Fiscal Surcharge</span>
                      <span className="text-white/40 font-black italic">₹{fees.tax}</span>
                  </div>
                  <div className="h-px bg-white/10 my-8" />
                  <div className="flex justify-between items-end">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/20 mb-2">Grand Essence</span>
                        <span className="text-5xl font-black italic tracking-tighter text-white">₹{grandTotal}</span>
                      </div>
                  </div>
              </div>

              <div className="p-10 bg-white/5 flex items-center gap-6">
                  <Fingerprint className="w-10 h-10 text-white/10" />
                  <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20 leading-relaxed">
                    Identity verified via ultra-secure <br /> protocol sync.
                  </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .checkout-input {
          width: 100%;
          background: rgba(0,0,0,0.03);
          border: 1px solid rgba(0,0,0,0.1);
          padding: 1.5rem 2rem;
          border-radius: 2rem;
          font-weight: 700;
          font-size: 0.9rem;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .dark .checkout-input {
           border: 1px solid rgba(255,255,255,0.05);
           background: rgba(255,255,255,0.02);
           color: white;
        }
        .checkout-input:focus {
          outline: none;
          border-color: rgba(var(--primary-rgb), 0.5);
          background: white;
          box-shadow: 0 20px 40px -20px rgba(var(--primary-rgb), 0.2);
          transform: translateY(-2px);
        }
        .dark .checkout-input:focus {
          background: rgba(255,255,255,0.05);
        }
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
