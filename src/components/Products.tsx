"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ProductCard from "./ProductCard";

const products = [
  {
    id: "suit-1",
    name: "Miles Morales Edition",
    price: "89.99",
    category: "Apparel",
    image: "/images/tshirt.png",
    theme: "red" as const,
  },
  {
    id: "tech-1",
    name: "Stark Tech Headphones",
    price: "299.99",
    category: "Audio",
    image: "/images/headphones.png",
    theme: "blue" as const,
  },
  {
    id: "tech-2",
    name: "Web-Resonance Speaker",
    price: "149.99",
    category: "Audio",
    image: "/images/speaker.png",
    theme: "dark" as const,
  },
];

export default function Products() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="gear" className="relative min-h-screen py-32 px-6 md:px-12 bg-black overflow-hidden" ref={containerRef}>
      {/* Background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-spidey-red/5 via-black to-black pointer-events-none" />
      
      {/* Animated grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div 
          style={{ y, opacity }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-6 neon-text-red">
            Multiverse Gear
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl">
            Equip yourself with the latest tech and apparel across dimensions. 
            Drag to inspect products in 3D space.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
