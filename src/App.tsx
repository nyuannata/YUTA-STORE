/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { storeData } from "./data";
import {
  MonitorPlay,
  Scissors,
  Palette,
  Sparkles,
  Brain,
  Film,
  Youtube,
  BookUser,
  Wand2,
  ChevronRight,
  CreditCard,
  Crown
} from "lucide-react";

// Helper to map string icon names to Lucide components
const IconMap: Record<string, React.ElementType> = {
  MonitorPlay,
  Scissors,
  Palette,
  Sparkles,
  Brain,
  Film,
  Youtube,
  BookUser,
};

// Custom Hexagon Tech Logo for YUTA
function TechLogo() {
  return (
    <div className="relative flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 mb-4 group">
      {/* Outer Glow */}
      <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-2xl group-hover:bg-cyan-400/40 transition-all duration-700"></div>
      
      {/* Outer Ring */}
      <svg className="absolute w-full h-full text-cyan-400 animate-[spin_10s_linear_infinite] opacity-60" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="1" strokeDasharray="10 5" />
        <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="2" strokeDasharray="30 10" />
      </svg>
      
      {/* Inner Ring */}
      <svg className="absolute w-[80%] h-[80%] text-cyan-300 animate-[spin_15s_linear_infinite_reverse]" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      {/* Hexagon & Y inside */}
      <div className="relative w-[55%] h-[55%] flex items-center justify-center text-cyan-100 filter drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]">
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          {/* Hexagon Base */}
          <polygon points="50,5 93,27.5 93,72.5 50,95 7,72.5 7,27.5" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" fill="rgba(0,255,255,0.05)" />
          {/* Inner details */}
          <polygon points="50,13 85,33 85,67 50,87 15,67 15,33" stroke="rgba(0,255,255,0.7)" strokeWidth="1" strokeLinejoin="round" />
          
          {/* The "Y" shape with circuit lines */}
          <path d="M25 30 L50 60 L75 30" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M50 60 L50 85" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
          
          {/* Node dots */}
          <circle cx="25" cy="30" r="4" fill="currentColor" />
          <circle cx="75" cy="30" r="4" fill="currentColor" />
          <circle cx="50" cy="85" r="4" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: typeof storeData.products[0] }) {
  const Icon = IconMap[product.icon] || Sparkles;

  return (
    <div className="cyber-card rounded-xl p-5 relative overflow-hidden group hover:ring-1 ring-cyan-400/70 transition-all duration-300 transform hover:-translate-y-1">
      {/* Decorative Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-400/20 transition-colors" />

      {/* Header */}
      <div className="flex items-center gap-3 mb-5 border-b border-cyan-500/20 pb-4 relative z-10">
        <div className="flex items-center justify-center w-12 h-12 bg-[#05111c] border border-cyan-500/30 p-2 rounded-lg shadow-[0_0_15px_rgba(0,255,255,0.15)] relative">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-transparent rounded-lg"></div>
          {'logoUrl' in product && product.logoUrl ? (
            <img src={product.logoUrl as string} alt={product.name} className="w-full h-full object-contain relative z-10" />
          ) : (
            <Icon className="w-6 h-6 text-cyan-400 relative z-10" />
          )}
        </div>
        <h3 className="text-xl font-display font-bold tracking-widest text-cyan-50 uppercase drop-shadow-[0_0_5px_rgba(0,255,255,0.5)]">
          {product.name}
        </h3>
      </div>

      {/* Pricing Categories */}
      <div className="space-y-4 relative z-10">
        {product.categories.map((cat, idx) => (
          <div key={idx} className="bg-[#030910]/80 rounded-lg p-3 border border-cyan-900/50 relative">
            {/* Tech corner accent */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-500/50 rounded-tl-sm"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-500/50 rounded-br-sm"></div>
            
            {cat.name !== "Plus" && cat.name !== "VIP" && cat.name !== "Premium" && (
                <div className="text-xs font-bold font-display uppercase tracking-widest text-cyan-300 mb-2.5 opacity-90 inline-block bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/50">
                  {cat.name}
                </div>
            )}
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5">
              {cat.items.map((item, itemIdx) => (
                <div key={itemIdx} className="flex items-center justify-between text-sm py-1 border-b border-cyan-900/30 last:border-0">
                  <span className="text-cyan-100/70 font-body">{item.duration}</span>
                  <span className="font-bold text-cyan-50 font-display text-sm tracking-wider">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      {/* Action Button */}
       <div className="mt-5 pt-2 relative z-10">
        <button className="w-full py-2.5 rounded-lg bg-cyan-950/40 hover:bg-cyan-900/60 text-cyan-300 font-bold font-display uppercase tracking-widest text-sm flex items-center justify-center gap-2 transition-all duration-300 border border-cyan-500/30 hover:shadow-[0_0_15px_rgba(0,255,255,0.2)] hover:border-cyan-400">
          Order Now
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen relative font-body leading-relaxed selection:bg-cyan-500/30 text-cyan-50">
      {/* Background Magic/Theme Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[#02050a] flex items-center justify-center overflow-hidden">
        {/* Deep background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-950/30 via-[#02050a] to-[#02050a]" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(0, 255, 255, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 1) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        {/* Circuit-like glowing lines (simplified) */}
        <div className="absolute top-1/4 -left-1/4 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent transform -rotate-45" />
        <div className="absolute bottom-1/4 -right-1/4 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent transform -rotate-45" />
      </div>

      <main className="relative z-10 container mx-auto px-4 py-12 max-w-6xl">
        {/* Header Section */}
        <header className="flex flex-col items-center text-center mb-16 space-y-2">
          <TechLogo />
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-[0.1em] text-white drop-shadow-[0_0_10px_rgba(0,255,255,0.4)]">
            {storeData.name}
          </h1>
          <h2 className="text-lg md:text-xl font-display uppercase tracking-widest text-cyan-400 drop-shadow-[0_0_5px_rgba(0,255,255,0.6)]">
               {storeData.subtitle}
             </h2>
        </header>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {storeData.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Footer / Payment Methods */}
        <footer className="mt-24 pt-8 border-t border-cyan-900/50 flex flex-col items-center gap-6 relative">
          <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
          
          <div className="cyber-card py-4 px-8 rounded-lg flex flex-col md:flex-row items-center gap-4 md:gap-6">
            <div className="flex items-center gap-2 text-cyan-300 font-bold font-display tracking-widest uppercase text-sm">
              <CreditCard className="w-5 h-5" />
              <span>Payment Accepted</span>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {storeData.paymentMethods.map((method) => (
                <span key={method} className="bg-[#030910] px-4 py-1.5 rounded text-sm font-semibold text-cyan-50 font-display tracking-wider cursor-default border border-cyan-800/50 shadow-[0_0_10px_rgba(0,255,255,0.05)]">
                  {method}
                </span>
              ))}
            </div>
          </div>
          
          <p className="text-cyan-600/60 text-sm font-display tracking-widest uppercase">
            © {new Date().getFullYear()} {storeData.name}. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
}
