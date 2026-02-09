"use client";
import React from "react";
import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";

// Component data with positions and IDs
const resistorData = [
  { id: "r1", position: [-20, 5, -5] as [number, number, number] },
  { id: "r2", position: [-12, -8, -4] as [number, number, number] },
  { id: "r3", position: [-4, 3, -6] as [number, number, number] },
  { id: "r4", position: [4, -10, -3] as [number, number, number] },
  { id: "r5", position: [12, 6, -5] as [number, number, number] },
  { id: "r6", position: [20, -2, -4] as [number, number, number] },
  { id: "r7", position: [-16, -12, -5] as [number, number, number] },
  { id: "r8", position: [16, -6, -6] as [number, number, number] },
];

const ledData = [
  { id: "l1", position: [-22, 2, -4] as [number, number, number], color: "#FBBF24" },
  { id: "l2", position: [-14, -11, -5] as [number, number, number], color: "#06B6D4" },
  { id: "l3", position: [-6, 6, -3] as [number, number, number], color: "#10B981" },
  { id: "l4", position: [6, -6, -6] as [number, number, number], color: "#F59E0B" },
  { id: "l5", position: [14, 4, -4] as [number, number, number], color: "#EC4899" },
  { id: "l6", position: [22, -9, -5] as [number, number, number], color: "#06B6D4" },
  { id: "l7", position: [-10, -4, -4] as [number, number, number], color: "#A855F7" },
  { id: "l8", position: [10, -12, -5] as [number, number, number], color: "#EF4444" },
];

// Simple Resistor
function Resistor({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={position} scale={2}>
        {/* Left lead wire */}
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
          <meshStandardMaterial 
            color="#E5E5E5"
            metalness={0.9} 
            roughness={0.1} 
          />
        </mesh>
        {/* Right lead wire */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
          <meshStandardMaterial 
            color="#E5E5E5"
            metalness={0.9} 
            roughness={0.1} 
          />
        </mesh>
        {/* Body */}
        <mesh>
          <cylinderGeometry args={[0.1, 0.1, 0.6, 16]} />
          <meshStandardMaterial color="#D4A574" metalness={0.3} roughness={0.5} />
        </mesh>
        {/* Yellow band */}
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.05, 16]} />
          <meshStandardMaterial color="#FBBF24" emissive="#FBBF24" emissiveIntensity={1.2} />
        </mesh>
        {/* Cyan band */}
        <mesh position={[0, -0.15, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.05, 16]} />
          <meshStandardMaterial color="#06B6D4" emissive="#06B6D4" emissiveIntensity={1.2} />
        </mesh>
      </group>
    </Float>
  );
}

// Simple LED - realistic with dome and two legs
function LED({ position, color = "#FBBF24" }: { position: [number, number, number]; color?: string }) {
  return (
    <Float speed={3} rotationIntensity={0.3} floatIntensity={0.7}>
      <group position={position} scale={2}>
        {/* Left leg (cathode) */}
        <mesh position={[0.08, -0.3, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.6, 8]} />
          <meshStandardMaterial color="#C0C0C0" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Right leg (anode) */}
        <mesh position={[-0.08, -0.3, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.6, 8]} />
          <meshStandardMaterial color="#C0C0C0" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* LED dome (translucent top) */}
        <mesh position={[0, 0.05, 0]}>
          <sphereGeometry args={[0.12, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial 
            color={color} 
            emissive={color} 
            emissiveIntensity={3} 
            transparent={true}
            opacity={0.7}
            roughness={0.1}
          />
        </mesh>
        {/* LED body (base) */}
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.12, 0.08, 0.1, 16]} />
          <meshStandardMaterial 
            color={color} 
            emissive={color} 
            emissiveIntensity={2}
            transparent={true}
            opacity={0.6}
          />
        </mesh>
        {/* Bright glow */}
        <pointLight position={[0, 0, 0]} intensity={4} color={color} distance={6} />
      </group>
    </Float>
  );
}

// Simple Capacitor - electrolytic style with two legs
function Capacitor({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={2.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <group position={position} scale={2}>
        {/* Left leg */}
        <mesh position={[0.1, -0.4, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
          <meshStandardMaterial color="#C0C0C0" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Right leg */}
        <mesh position={[-0.1, -0.4, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.3, 8]} />
          <meshStandardMaterial color="#C0C0C0" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Capacitor body (cylinder) */}
        <mesh rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.5, 16]} />
          <meshStandardMaterial 
            color="#1A1A1A" 
            emissive="#06B6D4" 
            emissiveIntensity={0.5} 
            metalness={0.6} 
            roughness={0.4} 
          />
        </mesh>
        {/* Top plastic cap */}
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.16, 0.15, 0.02, 16]} />
          <meshStandardMaterial color="#2A2A2A" roughness={0.8} />
        </mesh>
        {/* White label stripe */}
        <mesh position={[0, 0.05, 0.151]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.25, 0.15, 0.001]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.3} />
        </mesh>
        {/* Negative marking (-) */}
        <mesh position={[0, 0.05, 0.152]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.08, 0.01, 0.001]} />
          <meshStandardMaterial color="#000000" />
        </mesh>
      </group>
    </Float>
  );
}

// Main 3D Background Component
export function Electronics3D() {
  return (
    <div className="pointer-events-none absolute inset-0 bg-black" style={{ zIndex: 0 }}>
      {/* Background ripple grid effect */}
      <BackgroundRippleEffect />
      
      <Canvas
        camera={{ position: [0, -3, 15], fov: 75 }}
        style={{ background: "transparent" }}
      >
        {/* Brighter Lighting */}
        <ambientLight intensity={1.2} />
        <directionalLight position={[10, 10, 10]} intensity={1.5} color="#06B6D4" />
        <directionalLight position={[-10, -10, 5]} intensity={1.2} color="#FBBF24" />
        <pointLight position={[-10, -5, 5]} intensity={1} color="#FBBF24" />
        <pointLight position={[10, 5, 5]} intensity={1} color="#06B6D4" />

        {/* Resistors */}
        {resistorData.map((r) => (
          <Resistor 
            key={r.id} 
            position={r.position} 
          />
        ))}

        {/* LEDs */}
        {ledData.map((l) => (
          <LED 
            key={l.id} 
            position={l.position} 
            color={l.color}
          />
        ))}

        {/* Capacitors */}
        <Capacitor position={[-18, -5, -5]} />
        <Capacitor position={[-10, 4, -6]} />
        <Capacitor position={[-2, -9, -4]} />
        <Capacitor position={[2, 2, -5]} />
        <Capacitor position={[10, -11, -3]} />
        <Capacitor position={[18, 5, -6]} />
      </Canvas>
    </div>
  );
}
