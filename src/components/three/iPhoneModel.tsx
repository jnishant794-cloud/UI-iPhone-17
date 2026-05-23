"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import type * as THREE from "three";

interface iPhoneModelProps {
  rotationSpeed?: number;
  scale?: number;
  lite?: boolean;
}

export default function IPhoneModel({
  rotationSpeed = 0.3,
  scale = 1,
  lite = false,
}: iPhoneModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y =
      Math.sin(t * rotationSpeed * 0.5) * 0.4 + t * rotationSpeed * 0.15;
    groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.08;
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.05;
  });

  const bodyWidth = 0.72;
  const bodyHeight = 1.48;
  const bodyDepth = 0.085;
  const smoothness = lite ? 4 : 6;
  const lensSegments = lite ? 16 : 24;

  return (
    <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.3}>
      <group ref={groupRef} scale={scale}>
        <RoundedBox
          args={[bodyWidth, bodyHeight, bodyDepth]}
          radius={0.06}
          smoothness={smoothness}
        >
          <meshStandardMaterial
            color="#2a2a2e"
            metalness={0.9}
            roughness={0.2}
          />
        </RoundedBox>

        {/* Screen — standard material instead of heavy transmission shader */}
        <mesh position={[0, 0.02, bodyDepth / 2 + 0.001]}>
          <planeGeometry args={[bodyWidth - 0.04, bodyHeight - 0.12]} />
          <meshPhysicalMaterial
            color="#0a0a12"
            metalness={0.2}
            roughness={0.05}
            transparent
            opacity={0.95}
            reflectivity={0.8}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        <mesh position={[0, bodyHeight * 0.38, bodyDepth / 2 + 0.003]}>
          <capsuleGeometry args={[0.045, 0.12, 4, 12]} />
          <meshStandardMaterial color="#000000" metalness={0.8} roughness={0.2} />
        </mesh>

        <group position={[-bodyWidth * 0.22, bodyHeight * 0.32, -bodyDepth / 2 - 0.02]}>
          <RoundedBox args={[0.32, 0.38, 0.04]} radius={0.04} smoothness={4}>
            <meshStandardMaterial color="#1c1c1e" metalness={0.9} roughness={0.2} />
          </RoundedBox>
          {[
            [-0.08, 0.08],
            [0.08, 0.08],
            [0, -0.08],
          ].map(([x, y], i) => (
            <mesh key={i} position={[x, y, 0.025]}>
              <cylinderGeometry args={[0.055, 0.055, 0.02, lensSegments]} />
              <meshStandardMaterial
                color="#0d0d0f"
                metalness={1}
                roughness={0.05}
                emissive="#1a1a2e"
                emissiveIntensity={0.15}
              />
            </mesh>
          ))}
        </group>

        <mesh position={[bodyWidth / 2 + 0.008, bodyHeight * 0.15, 0]}>
          <boxGeometry args={[0.012, 0.08, 0.02]} />
          <meshStandardMaterial color="#3a3a3e" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[-bodyWidth / 2 - 0.008, bodyHeight * 0.2, 0]}>
          <boxGeometry args={[0.012, 0.05, 0.02]} />
          <meshStandardMaterial color="#3a3a3e" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[-bodyWidth / 2 - 0.008, bodyHeight * 0.05, 0]}>
          <boxGeometry args={[0.012, 0.1, 0.02]} />
          <meshStandardMaterial color="#3a3a3e" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  );
}
