"use client";

import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import IPhoneModel from "./iPhoneModel";
import Particles from "./Particles";
import { useIsVisible } from "@/hooks/useIsVisible";

interface SceneProps {
  className?: string;
  scale?: number;
  rotationSpeed?: number;
  showParticles?: boolean;
  /** Lighter GPU load — used when a second canvas is on the page */
  lite?: boolean;
}

function SceneContent({
  scale = 1.2,
  rotationSpeed = 0.3,
  showParticles = true,
  lite = false,
}: Omit<SceneProps, "className">) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 3.5]} fov={45} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#ffffff" />
      <directionalLight position={[-3, 2, -2]} intensity={0.35} color="#60a5fa" />
      <pointLight position={[0, -1, 2]} intensity={0.4} color="#8b5cf6" />

      {showParticles && !lite && <Particles count={40} />}
      <IPhoneModel scale={scale} rotationSpeed={rotationSpeed} lite={lite} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial
          color="#030304"
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={0.4}
        />
      </mesh>
    </>
  );
}

export default function Scene({
  className = "",
  scale = 1.2,
  rotationSpeed = 0.3,
  showParticles = true,
  lite = false,
}: SceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisible = useIsVisible(containerRef);

  return (
    <div ref={containerRef} className={`absolute inset-0 ${className}`}>
      {isVisible && (
        <Canvas
          frameloop="always"
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            stencil: false,
          }}
          style={{ background: "transparent" }}
        >
          <Suspense fallback={null}>
            <SceneContent
              scale={scale}
              rotationSpeed={rotationSpeed}
              showParticles={showParticles}
              lite={lite}
            />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}
