"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  uniform float uTime;
  
  void main() {
    vUv = uv;
    vec3 pos = position;
    
    // Subtle wave effect
    pos.z += sin(pos.x * 2.0 + uTime) * 0.05;
    pos.z += cos(pos.y * 2.0 + uTime * 0.8) * 0.05;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform vec2 uMouse;
  
  void main() {
    vec2 uv = vUv;
    
    // Mouse interaction distortion
    float dist = distance(uv, uMouse);
    float force = smoothstep(0.3, 0.0, dist);
    
    uv.x += force * 0.05 * sin(uTime * 2.0);
    uv.y += force * 0.05 * cos(uTime * 2.0);
    
    // Chromatic aberration at edges
    float r = texture2D(uTexture, uv + vec2(0.005, 0.0) * force).r;
    float g = texture2D(uTexture, uv).g;
    float b = texture2D(uTexture, uv - vec2(0.005, 0.0) * force).b;
    
    vec4 tex = vec4(r, g, b, 1.0);
    
    // Add subtle scanline effect
    float scanline = sin(uv.y * 800.0) * 0.04;
    tex.rgb -= scanline;
    
    gl_FragColor = tex;
  }
`;

function Scene() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const texture = useTexture("/images/hero_bg.png");
  
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uTexture: { value: texture },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    [texture]
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      
      // Map mouse to 0-1 range
      const mouseX = (state.pointer.x + 1) / 2;
      const mouseY = (state.pointer.y + 1) / 2;
      
      // Smooth mouse interpolation
      materialRef.current.uniforms.uMouse.value.lerp(
        new THREE.Vector2(mouseX, mouseY),
        0.1
      );
    }
  });

  // Calculate viewport size to fill screen
  const { viewport } = state => state;
  // This is inside useFrame typically, but we can just use scale to fill
  
  return (
    <mesh ref={meshRef} scale={[16, 9, 1]}>
      <planeGeometry args={[1, 1, 64, 64]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 w-full h-full z-0 pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        style={{ width: "100%", height: "100%" }}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
