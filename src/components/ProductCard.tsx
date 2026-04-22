"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture, Float, OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

function ProductModel({ textureUrl }: { textureUrl: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useTexture(textureUrl);
  texture.colorSpace = THREE.SRGBColorSpace;
  
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle rotation when not hovered
      if (!hovered) {
        meshRef.current.rotation.y += 0.005;
      }
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.1 : 1}
      >
        <planeGeometry args={[3, 3]} />
        <meshStandardMaterial 
          map={texture} 
          transparent 
          alphaTest={0.1}
          side={THREE.DoubleSide}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  category: string;
  image: string;
  theme: "red" | "blue" | "dark";
}

export default function ProductCard({ name, price, category, image, theme }: ProductCardProps) {
  const themeColors = {
    red: "from-spidey-red/20 to-transparent border-spidey-red/30 hover:border-spidey-red shadow-[0_0_30px_rgba(226,54,54,0)] hover:shadow-[0_0_30px_rgba(226,54,54,0.3)]",
    blue: "from-spidey-blue/20 to-transparent border-spidey-blue/30 hover:border-spidey-blue shadow-[0_0_30px_rgba(13,110,253,0)] hover:shadow-[0_0_30px_rgba(13,110,253,0.3)]",
    dark: "from-white/10 to-transparent border-white/20 hover:border-white/50 shadow-[0_0_30px_rgba(255,255,255,0)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]",
  };

  const textColors = {
    red: "text-spidey-red",
    blue: "text-spidey-blue",
    dark: "text-white",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`glass-panel rounded-2xl overflow-hidden border bg-gradient-to-b transition-all duration-500 group flex flex-col h-[500px] ${themeColors[theme]}`}
    >
      <div className="h-[300px] w-full relative cursor-grab active:cursor-grabbing">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          <ProductModel textureUrl={image} />
          
          <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
          <Environment preset="city" />
          <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2 + 0.2} minPolarAngle={Math.PI / 2 - 0.2} />
        </Canvas>
        
        {/* Holographic overlay effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-30 mix-blend-overlay pointer-events-none" />
      </div>
      
      <div className="p-6 flex flex-col flex-grow justify-between relative z-10 bg-black/40 backdrop-blur-md">
        <div>
          <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${textColors[theme]}`}>{category}</p>
          <h3 className="text-xl font-bold text-white mb-2">{name}</h3>
        </div>
        
        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-light text-white">${price}</span>
          <button className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 border ${
            theme === 'red' ? 'bg-spidey-red/20 border-spidey-red/50 hover:bg-spidey-red text-white' : 
            theme === 'blue' ? 'bg-spidey-blue/20 border-spidey-blue/50 hover:bg-spidey-blue text-white' : 
            'bg-white/10 border-white/30 hover:bg-white text-black'
          }`}>
            Inspect
          </button>
        </div>
      </div>
    </motion.div>
  );
}
