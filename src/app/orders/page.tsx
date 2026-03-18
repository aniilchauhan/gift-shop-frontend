"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Package, 
  MapPin, 
  ChevronRight, 
  Clock, 
  CheckCircle2, 
  Truck, 
  Search,
  ArrowLeft,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_ORDERS = [
  {
    _id: "ORD-8942",
    createdAt: "2026-03-15T14:30:00Z",
    total: 2499,
    status: "delivered",
    products: [
      { 
        product: { 
            name: "Sumptuous Indulgence Hamper", 
            imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&q=80" 
        }, 
        quantity: 1 
      }
    ],
    address: "Anil Chauhan, 123 Sky Tower, Cyber City, Gurgaon 122002"
  },
  {
    _id: "ORD-7210",
    createdAt: "2026-03-16T10:15:00Z",
    total: 999,
    status: "shipped",
    products: [
      { 
        product: { 
            name: "Heart Pinata Cake", 
            imageUrl: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=400&q=80" 
        }, 
        quantity: 1 
      }
    ],
    address: "Anil Chauhan, 123 Sky Tower, Cyber City, Gurgaon 122002"
  }
];

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredOrders = activeTab === "all" 
    ? MOCK_ORDERS 
    : MOCK_ORDERS.filter(o => o.status === activeTab);

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-10 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div>
            <h1 className="text-4xl md:text-5xl font-playfair font-black tracking-tight mb-2 text-foreground">My Orders</h1>
            <p className="text-foreground/40 font-medium">Track and manage your gift deliveries</p>
        </div>
        
        <div className="flex bg-accent/20 p-1.5 rounded-2xl border border-border/40">
            {["all", "shipped", "delivered"].map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                        "px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                        activeTab === tab ? "bg-background transition-colors duration-500 text-primary shadow-lg" : "text-foreground/40 hover:text-foreground/60"
                    )}
                >
                    {tab}
                </button>
            ))}
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="min-h-[50vh] flex flex-col items-center justify-center p-8 bg-accent/10 rounded-[3rem] border border-dashed border-border/40">
            <Package className="w-16 h-16 text-foreground/10 mb-6" />
            <h3 className="text-xl font-bold mb-2">No orders found</h3>
            <p className="text-foreground/40 mb-8">Try changing the filter or explore our latest gifts.</p>
            <Link href="/shop" className="text-primary font-bold hover:underline">Continue Gifting →</Link>
        </div>
      ) : (
        <div className="space-y-6">
            <AnimatePresence mode="popLayout">
                {filteredOrders.map((order) => (
                    <motion.div
                        key={order._id}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-white dark:bg-[#1a1a1a] rounded-[2.5rem] p-8 border border-border/40 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden relative"
                    >
                        {/* Status Bar */}
                        <div className={cn(
                            "absolute top-0 left-0 w-2 h-full",
                            order.status === 'delivered' ? "bg-green-500" : "bg-blue-500"
                        )} />

                        <div className="flex flex-col lg:flex-row gap-8">
                            {/* Order Header */}
                            <div className="flex-1 lg:border-r border-border/40 lg:pr-8">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-3">
                                        <div className={cn(
                                            "w-10 h-10 rounded-full flex items-center justify-center",
                                            order.status === 'delivered' ? "bg-green-500/10 text-green-600" : "bg-blue-500/10 text-blue-600"
                                        )}>
                                            {order.status === 'delivered' ? <CheckCircle2 className="w-5 h-5" /> : <Truck className="w-5 h-5" />}
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40">Order Status</p>
                                            <p className={cn(
                                                "font-black uppercase tracking-widest text-xs",
                                                order.status === 'delivered' ? "text-green-600" : "text-blue-600"
                                            )}>{order.status}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40">Date</p>
                                        <p className="font-bold text-sm">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                    </div>
                                </div>

                                <div className="space-y-6 mb-8">
                                    {order.products.map((item, i) => (
                                        <div key={i} className="flex gap-4">
                                            <div className="relative w-16 h-20 rounded-xl overflow-hidden bg-accent/20 flex-shrink-0">
                                                <Image src={item.product.imageUrl} alt={item.product.name} fill className="object-cover" />
                                            </div>
                                            <div className="min-w-0">
                                                <h4 className="font-bold text-sm line-clamp-1">{item.product.name}</h4>
                                                <p className="text-[10px] text-foreground/40 font-black uppercase tracking-widest">Qty: {item.quantity}</p>
                                                <p className="font-bold text-primary mt-1">₹{order.total}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Order Details */}
                            <div className="flex-1 space-y-8">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40 mb-4 flex items-center gap-2">
                                        <MapPin className="w-3 h-3" />
                                        Delivery Address
                                    </p>
                                    <p className="text-sm font-medium leading-relaxed text-foreground/60">{order.address}</p>
                                </div>

                                <div className="flex flex-wrap gap-4">
                                    <button className="flex-1 bg-accent/20 hover:bg-accent/40 text-foreground font-black py-4 rounded-2xl text-[10px] uppercase tracking-widest transition-all">
                                        View Details
                                    </button>
                                    <button className="flex-1 bg-foreground text-background hover:bg-primary hover:text-white font-black py-4 rounded-2xl text-[10px] uppercase tracking-widest transition-all shadow-xl active:scale-95">
                                        Track Order
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
      )}
    </div>
  );
}
