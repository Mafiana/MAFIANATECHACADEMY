"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function FloatingShape({ position, color, scale = 1, speed = 1 }) {
  const mesh = useRef();

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = state.clock.elapsedTime * 0.15 * speed;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.2 * speed;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={mesh} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.35}
          speed={2}
          roughness={0.2}
          metalness={0.1}
          transparent
          opacity={0.75}
        />
      </mesh>
    </Float>
  );
}

export default function Hero3D() {
  // Soft, premium colors that match your yellow/gold brand
  const shapes = useMemo(
    () => [
      { position: [-3.2, 1.4, -2], color: "#F2B705", scale: 1.1, speed: 0.8 },
      { position: [3.5, -0.8, -1.5], color: "#102019", scale: 0.85, speed: 1.1 },
      { position: [0.8, 2.2, -3], color: "#F2B705", scale: 0.6, speed: 1.3 },
      { position: [-1.8, -1.8, -2.5], color: "#1a3a2f", scale: 0.7, speed: 0.9 },
    ],
    []
  );

  return (
    <div className="hero3d">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]} // limit pixel ratio for performance
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <pointLight position={[-5, -3, 2]} intensity={0.4} color="#F2B705" />

        {shapes.map((s, i) => (
          <FloatingShape key={i} {...s} />
        ))}
      </Canvas>
    </div>
  );
}