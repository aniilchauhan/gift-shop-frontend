import React from "react";
import Link from "next/link";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin,
  Gift,
  ChevronRight,
  Send,
  ShieldCheck,
  Zap,
  Globe
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Shop: [
      { name: "All Products", href: "/shop" },
      { name: "Best Sellers", href: "/shop/best-sellers" },
      { name: "New Arrivals", href: "/shop/new-arrivals" },
      { name: "Gift Cards", href: "/shop/gift-cards" },
    ],
    Support: [
      { name: "Help Center", href: "/help" },
      { name: "Track Order", href: "/track-order" },
      { name: "Shipping Info", href: "/shipping" },
      { name: "Returns", href: "/returns" },
    ],
    About: [
      { name: "Our Story", href: "/about" },
      { name: "Careers", href: "/careers" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
    ]
  };

  return (
    <footer className="bg-background text-foreground border-t border-border/10 pt-32 pb-20 relative overflow-hidden transition-colors duration-500">
      {/* Cinematic Background Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-secondary/5 blur-[120px] rounded-full translate-y-1/2 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-8 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-20 lg:gap-12 mb-32">
          {/* Brand Vision */}
          <div className="lg:col-span-2 space-y-10">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/30 group-hover:rotate-[15deg] transition-all duration-700">
                <Gift className="text-white w-7 h-7" />
              </div>
              <span className="text-3xl font-playfair font-black tracking-tighter uppercase italic transition-colors duration-500">
                Gift<span className="text-primary not-italic">Oracle.</span>
              </span>
            </Link>
            <p className="text-foreground/70 dark:text-foreground/40 max-w-sm leading-relaxed text-sm font-medium italic transition-colors duration-500">
                Your premier destination for handpicked luxury gifts that make every moment special and unforgettable.
            </p>
            <div className="flex flex-col gap-6">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Follow Us</span>
                <div className="flex items-center gap-5">
                    {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                        <button 
                          key={i} 
                          type="button"
                          className="w-12 h-12 rounded-2xl bg-accent dark:bg-white/5 flex items-center justify-center text-foreground/60 dark:text-foreground/30 hover:bg-primary hover:text-white transition-all duration-700 border border-border/30 dark:border-white/10 hover:border-primary/50 group"
                          suppressHydrationWarning
                        >
                        <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                        </button>
                    ))}
                </div>
            </div>
          </div>

          {/* Dynamic Link Clusters */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="space-y-10">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground/40 dark:text-foreground/20 pl-4 border-l border-primary/30 transition-colors duration-500">{title}</h4>
              <ul className="space-y-6">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href} 
                      className="text-foreground/60 dark:text-foreground/40 hover:text-primary flex items-center group transition-all duration-500 font-medium text-sm italic"
                    >
                      <span className="w-2 h-2 bg-primary rounded-full mr-4 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 shadow-[0_0_8px_rgba(var(--primary-rgb),0.8)]" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Protocol Subscription */}
          <div className="lg:col-span-1 space-y-10">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground/40 dark:text-foreground/20 pl-4 border-l border-primary/30 transition-colors duration-500">Newsletter</h4>
            <div className="space-y-6">
                <p className="text-xs text-foreground/60 dark:text-foreground/30 leading-relaxed font-bold italic transition-colors duration-500">Subscribe for exclusive gift ideas and updates.</p>
                <div className="relative group">
                    <input 
                        type="email" 
                        placeholder="Your Email..." 
                        className="w-full bg-accent dark:bg-white/5 border border-border/30 dark:border-white/10 rounded-2xl px-6 py-4 text-xs font-black uppercase tracking-widest focus:outline-none focus:border-primary/50 transition-all placeholder:text-foreground/30 text-foreground"
                        suppressHydrationWarning
                    />
                    <button 
                      type="button"
                      className="absolute right-2 top-2 w-10 h-10 bg-primary rounded-xl flex items-center justify-center hover:scale-110 active:scale-90 transition-all shadow-lg shadow-primary/20"
                      suppressHydrationWarning
                    >
                        <Send className="w-4 h-4 text-white" />
                    </button>
                </div>
            </div>
          </div>
        </div>

        {/* Global Footer Substrate */}
        <div className="pt-16 border-t border-border/10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex items-center gap-4 text-[9px] font-black uppercase tracking-[0.4em] text-foreground/20">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>&copy; {currentYear} GiftOracle</span>
            </div>
            <div className="flex items-center gap-8 text-[9px] font-black uppercase tracking-[0.4em] text-foreground/10">
              <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-primary transition-colors">Terms of Use</Link>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 px-6 py-3 bg-accent/20 dark:bg-white/5 rounded-2xl border border-border/10 text-foreground/40 text-[9px] font-black uppercase tracking-widest group hover:border-primary/30 transition-all">
              <Globe className="w-3.5 h-3.5 group-hover:text-primary transition-colors" />
              <span>International / EN</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-3 bg-accent/20 dark:bg-white/5 rounded-2xl border border-border/10 text-foreground/40 text-[9px] font-black uppercase tracking-widest group hover:border-primary/30 transition-all">
              <Zap className="w-3.5 h-3.5 group-hover:text-primary transition-colors" />
              <span>System.Live</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
