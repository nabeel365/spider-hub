"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import HeroScene from "@/components/HeroScene";
import Products from "@/components/Products";
import { ChevronDown } from "lucide-react";

export default function Home() {
  useEffect(() => {
    // Reveal animation for text
    gsap.fromTo(".hero-text", 
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, stagger: 0.2, ease: "power4.out", delay: 0.5 }
    );
  }, []);

  return (
    <main className="flex min-h-screen flex-col bg-black text-white selection:bg-spidey-red">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* 3D Background Scene */}
        <HeroScene />
        
        {/* Content Overlay */}
        <div className="relative z-10 text-center px-6 pointer-events-none flex flex-col items-center justify-center h-full pt-20">
          <div className="overflow-hidden mb-4">
            <h1 className="hero-text text-7xl md:text-9xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-gray-500 drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
              Enter The
            </h1>
          </div>
          <div className="overflow-hidden mb-8">
            <h1 className="hero-text text-7xl md:text-9xl font-black uppercase tracking-tighter neon-text-red">
              Multiverse
            </h1>
          </div>
          
          <div className="overflow-hidden mt-8 pointer-events-auto">
            <motion.button 
              className="hero-text px-8 py-4 bg-transparent border-2 border-white/50 hover:border-spidey-red text-white hover:text-spidey-red font-bold uppercase tracking-[0.2em] transition-all duration-300 glass-panel rounded-full relative overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Explore Gear</span>
              <div className="absolute inset-0 bg-spidey-red/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </motion.button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center text-white/50"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <span className="text-xs uppercase tracking-widest mb-2">Scroll</span>
          <ChevronDown className="w-6 h-6" />
        </motion.div>
        
        {/* Vignette Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] pointer-events-none z-0" />
      </section>

      {/* Interactive Products Section */}
      <Products />
      
      {/* Footer / Outro */}
      <section className="py-20 border-t border-white/10 relative overflow-hidden bg-black">
        <div className="absolute inset-0 bg-[url('/images/hero_bg.png')] bg-cover bg-center opacity-10 grayscale mix-blend-luminosity" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-widest mb-8 text-white/80">
            Ready to <span className="neon-text-blue">Swing</span>?
          </h2>
          <p className="text-gray-500 mb-8 max-w-xl mx-auto">
            This immersive experience is just a demo. Built with Next.js, React Three Fiber, GSAP, and Tailwind CSS.
          </p>
          <p className="text-sm text-gray-600 uppercase tracking-widest">
            © 2026 WebVerse Demo. Not affiliated with Marvel.
          </p>
        </div>
      </section>
    </main>
  );
}
