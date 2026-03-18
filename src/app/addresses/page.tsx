"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  MapPin, 
  Plus, 
  Home, 
  Briefcase, 
  Map, 
  Trash2, 
  Edit3, 
  CheckCircle2,
  ArrowLeft,
  Search
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Address {
  id: string;
  type: string;
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  isDefault: boolean;
}

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: "1",
      type: "Home",
      name: "Anil Chauhan",
      line1: "123, Luxury Heights",
      line2: "Near City Park",
      city: "San Francisco",
      state: "CA",
      zip: "94103",
      isDefault: true
    },
    {
      id: "2",
      type: "Work",
      name: "Anil Chauhan",
      line1: "Tech Plaza, 4th Floor",
      line2: "District 9",
      city: "Palo Alto",
      state: "CA",
      zip: "94301",
      isDefault: false
    }
  ]);

  return (
    <div className="min-h-screen bg-background transition-colors duration-500 pt-20 pb-20">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div className="flex items-center gap-6">
                <Link href="/profile" className="w-12 h-12 bg-accent/20 rounded-2xl flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-lg group">
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                </Link>
                <div>
                    <div className="inline-flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-[0.3em] mb-2">
                        <Map className="w-3.5 h-3.5" />
                        Location Management
                    </div>
                    <h1 className="text-4xl md:text-5xl font-playfair font-black tracking-tighter italic leading-none">
                        Saved <span className="not-italic text-primary">Addresses.</span>
                    </h1>
                </div>
            </div>
            <button className="flex items-center gap-3 bg-primary text-white font-bold py-4 px-8 rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-all group">
                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                Add New Address
            </button>
        </div>

        {/* Search & Filter (Visual Only) */}
        <div className="relative group mb-10">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20 group-focus-within:text-primary transition-all duration-500" />
            <input 
                type="text" 
                placeholder="Search your records..."
                className="w-full bg-accent/30 border border-border/10 focus:border-primary/30 focus:outline-none rounded-2xl py-5 pl-14 pr-6 font-bold text-sm transition-all placeholder:text-foreground/20 text-foreground shadow-sm"
            />
        </div>

        {/* Address Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
            {addresses.map((address) => (
                <div 
                    key={address.id}
                    className={cn(
                        "relative group p-8 bg-card rounded-[2.5rem] border transition-all duration-300",
                        address.isDefault ? "border-primary/40 shadow-2xl" : "border-border/40 hover:border-primary/20"
                    )}
                >
                    {address.isDefault && (
                        <div className="absolute top-6 right-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Default
                        </div>
                    )}

                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                            {address.type === 'Home' ? <Home className="w-6 h-6" /> : <Briefcase className="w-6 h-6" />}
                        </div>
                        <div>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/30">{address.type} Address</span>
                            <h3 className="text-xl font-bold font-playfair">{address.name}</h3>
                        </div>
                    </div>

                    <div className="space-y-2 text-foreground/60 font-medium mb-10 pr-10 leading-relaxed">
                        <p>{address.line1}</p>
                        {address.line2 && <p>{address.line2}</p>}
                        <p>{address.city}, {address.state} {address.zip}</p>
                        <p className="text-foreground/20 text-[10px] uppercase font-black tracking-widest mt-4 flex items-center gap-2">
                             United States
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="flex-1 bg-accent/40 hover:bg-primary hover:text-white transition-all py-3.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm border border-border/10">
                            <Edit3 className="w-3.5 h-3.5" />
                            Edit Record
                        </button>
                        <button className="w-14 h-14 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white transition-all rounded-2xl flex items-center justify-center shadow-sm border border-red-500/10">
                            <Trash2 className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            ))}

            {/* Empty Stat/Call to action */}
            <div className="border-2 border-dashed border-border/40 rounded-[2.5rem] flex flex-col items-center justify-center p-12 text-center group hover:border-primary/20 transition-all cursor-pointer bg-accent/5">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <MapPin className="w-8 h-8 text-foreground/20 group-hover:text-primary transition-colors" />
                </div>
                <h4 className="font-bold text-lg mb-2">Another Destination?</h4>
                <p className="text-sm text-foreground/40 max-w-[200px] font-medium italic">Add a secret haven for more seamless gift deliveries.</p>
            </div>
        </div>
      </div>
    </div>
  );
}
