"use client";
import React, { useState, useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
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
function Resistor({ position, isNear }: { position: [number, number, number]; isNear?: boolean }) {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={position} scale={2}>
        {/* Left lead wire */}
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
          <meshStandardMaterial 
            color={isNear ? "#FFFFFF" : "#E5E5E5"} 
            emissive={isNear ? "#FFFFFF" : "#000000"}
            emissiveIntensity={isNear ? 1 : 0}
            metalness={0.9} 
            roughness={0.1} 
          />
        </mesh>
        {/* Right lead wire */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
          <meshStandardMaterial 
            color={isNear ? "#FFFFFF" : "#E5E5E5"} 
            emissive={isNear ? "#FFFFFF" : "#000000"}
            emissiveIntensity={isNear ? 1 : 0}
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
          <meshStandardMaterial color="#FBBF24" emissive="#FBBF24" emissiveIntensity={isNear ? 2 : 1.2} />
        </mesh>
        {/* Cyan band */}
        <mesh position={[0, -0.15, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.05, 16]} />
          <meshStandardMaterial color="#06B6D4" emissive="#06B6D4" emissiveIntensity={isNear ? 2 : 1.2} />
        </mesh>
      </group>
    </Float>
  );
}

// Simple LED - realistic with dome and two legs
function LED({ position, color = "#FBBF24", isActive }: { position: [number, number, number]; color?: string; isActive?: boolean }) {
  const intensity = isActive ? 15 : 3;
  const lightIntensity = isActive ? 25 : 4;
  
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
            emissiveIntensity={intensity} 
            transparent={true}
            opacity={isActive ? 0.95 : 0.7}
            roughness={0.1}
          />
        </mesh>
        {/* LED body (base) */}
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.12, 0.08, 0.1, 16]} />
          <meshStandardMaterial 
            color={color} 
            emissive={color} 
            emissiveIntensity={isActive ? 12 : 2}
            transparent={true}
            opacity={isActive ? 0.9 : 0.6}
          />
        </mesh>
        {/* Bright glow */}
        <pointLight position={[0, 0, 0]} intensity={lightIntensity} color={color} distance={isActive ? 20 : 6} />
        {isActive && <pointLight position={[0, 0, 0]} intensity={15} color={color} distance={30} />}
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

// Simple IC Chip - transistor/IC style with 3 pins
function ICChip({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.4}>
      <group position={position} scale={2}>
        {/* Left pin */}
        <mesh position={[-0.15, -0.25, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.05} />
        </mesh>
        {/* Middle pin */}
        <mesh position={[0, -0.25, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.05} />
        </mesh>
        {/* Right pin */}
        <mesh position={[0.15, -0.25, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.05} />
        </mesh>
        {/* IC body (black plastic) */}
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[0.45, 0.3, 0.35]} />
          <meshStandardMaterial color="#0A0A0A" metalness={0.2} roughness={0.8} />
        </mesh>
        {/* Top surface with slight bevel */}
        <mesh position={[0, 0.16, 0]}>
          <boxGeometry args={[0.42, 0.02, 0.32]} />
          <meshStandardMaterial color="#1A1A1A" metalness={0.3} roughness={0.7} />
        </mesh>
        {/* Cyan identification label */}
        <mesh position={[0, 0.171, 0]}>
          <boxGeometry args={[0.35, 0.001, 0.15]} />
          <meshStandardMaterial color="#06B6D4" emissive="#06B6D4" emissiveIntensity={1.5} />
        </mesh>
        {/* Small white dot (pin 1 indicator) */}
        <mesh position={[-0.15, 0.171, 0.12]}>
          <cylinderGeometry args={[0.02, 0.02, 0.001, 8]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.5} />
        </mesh>
      </group>
    </Float>
  );
}

// Interactive Circuit Connector
function CircuitConnector({ onConnectionChange }: { onConnectionChange: (connection: { resistorId: string; ledId: string } | null) => void }) {
  const { camera, size } = useThree();
  const [mousePos, setMousePos] = useState<THREE.Vector2>(new THREE.Vector2(0, 0));

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      // Convert screen coordinates to normalized device coordinates
      const x = (event.clientX / size.width) * 2 - 1;
      const y = -(event.clientY / size.height) * 2 + 1;
      setMousePos(new THREE.Vector2(x, y));
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [size]);

  useFrame(() => {
    // Convert mouse position to 3D world coordinates
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(mousePos, camera);
    
    // Find point on plane at z = -5 (average z of components)
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 5);
    const intersectionPoint = new THREE.Vector3();
    raycaster.ray.intersectPlane(plane, intersectionPoint);

    if (!intersectionPoint) return;

    // Check proximity to resistors and LEDs - ONLY when cursor is near them
    let nearestResistor: any = null;
    let nearestLED: any = null;
    let minResistorDist = 8; // Detection radius - increased for easier connection
    let minLEDDist = 8;

    resistorData.forEach((r) => {
      const dist = Math.sqrt(
        Math.pow(intersectionPoint.x - r.position[0], 2) +
        Math.pow(intersectionPoint.y - r.position[1], 2)
      );
      if (dist < minResistorDist) {
        minResistorDist = dist;
        nearestResistor = r;
      }
    });

    ledData.forEach((l) => {
      const dist = Math.sqrt(
        Math.pow(intersectionPoint.x - l.position[0], 2) +
        Math.pow(intersectionPoint.y - l.position[1], 2)
      );
      if (dist < minLEDDist) {
        minLEDDist = dist;
        nearestLED = l;
      }
    });

    // Create connection ONLY if BOTH resistor AND LED are near cursor
    if (nearestResistor && nearestLED) {
      onConnectionChange({ resistorId: nearestResistor.id, ledId: nearestLED.id });
    } else {
      onConnectionChange(null);
    }
  });

  return null;
}

// Position Tracker - Converts 3D positions to 2D screen coordinates
function PositionTracker({ 
  activeConnection, 
  onPositionUpdate 
}: { 
  activeConnection: { resistorId: string; ledId: string };
  onPositionUpdate: (positions: { resistor: { x: number; y: number } | null; led: { x: number; y: number } | null }) => void;
}) {
  const { camera, size } = useThree();

  useFrame(() => {
    const resistor = resistorData.find((r) => r.id === activeConnection.resistorId);
    const led = ledData.find((l) => l.id === activeConnection.ledId);

    if (!resistor || !led) return;

    // Get positions with approximate Float wobble
    const time = Date.now() / 1000;
    const resistorPos = new THREE.Vector3(
      resistor.position[0],
      resistor.position[1] + Math.sin(time * 2) * 0.5, // Float wobble
      resistor.position[2]
    );
    const ledPos = new THREE.Vector3(
      led.position[0],
      led.position[1] + Math.cos(time * 3) * 0.7, // Float wobble
      led.position[2]
    );

    // Project to screen coordinates
    const resistorScreen = resistorPos.clone().project(camera);
    const ledScreen = ledPos.clone().project(camera);

    // Convert from normalized device coordinates (-1 to 1) to screen pixels
    const resistor2D = {
      x: (resistorScreen.x * 0.5 + 0.5) * size.width,
      y: (-(resistorScreen.y * 0.5) + 0.5) * size.height,
    };

    const led2D = {
      x: (ledScreen.x * 0.5 + 0.5) * size.width,
      y: (-(ledScreen.y * 0.5) + 0.5) * size.height,
    };

    onPositionUpdate({
      resistor: resistor2D,
      led: led2D,
    });
  });

  return null;
}

// Main 3D Background Component
export function Electronics3D() {
  const [activeConnection, setActiveConnection] = useState<{ resistorId: string; ledId: string } | null>(null);
  const [componentPositions, setComponentPositions] = useState<{ resistor: { x: number; y: number } | null; led: { x: number; y: number } | null }>({ resistor: null, led: null });

  // Get active LED position and color for background effect
  const activeLEDData = activeConnection 
    ? ledData.find((l) => l.id === activeConnection.ledId)
    : null;

  const activeLEDScreenPos = activeLEDData && componentPositions.led
    ? {
        x: componentPositions.led.x,
        y: componentPositions.led.y,
        color: activeLEDData.color,
      }
    : null;

  return (
    <>
      {/* 2D overlay for connection lines */}
      <ConnectionLineOverlay 
        activeConnection={activeConnection} 
        componentPositions={componentPositions}
      />
      
      <div className="pointer-events-none fixed inset-0 bg-black" style={{ zIndex: 0 }}>
        {/* Background ripple effect - behind everything */}
        <BackgroundRippleEffect activeLED={activeLEDScreenPos} />
        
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

          {/* Interactive connector */}
          <CircuitConnector onConnectionChange={setActiveConnection} />

          {/* Position tracker for active components */}
          {activeConnection && (
            <PositionTracker 
              activeConnection={activeConnection} 
              onPositionUpdate={setComponentPositions}
            />
          )}

          {/* Resistors */}
          {resistorData.map((r) => (
            <Resistor 
              key={r.id} 
              position={r.position} 
              isNear={activeConnection?.resistorId === r.id}
            />
          ))}

          {/* LEDs */}
          {ledData.map((l) => (
            <LED 
              key={l.id} 
              position={l.position} 
              color={l.color}
              isActive={activeConnection?.ledId === l.id}
            />
          ))}

          {/* Capacitors - 6 total, wide coverage */}
          <Capacitor position={[-18, -5, -5]} />
          <Capacitor position={[-10, 4, -6]} />
          <Capacitor position={[-2, -9, -4]} />
          <Capacitor position={[2, 2, -5]} />
          <Capacitor position={[10, -11, -3]} />
          <Capacitor position={[18, 5, -6]} />

          {/* IC Chips - 6 total, corners and edges */}
          {/* <ICChip position={[-21, -7, -6]} />
          <ICChip position={[-13, 1, -4]} />
          <ICChip position={[-5, -12, -5]} />
          <ICChip position={[5, 7, -3]} />
          <ICChip position={[13, -4, -6]} />
          <ICChip position={[21, 0, -4]} /> */}
        </Canvas>
      </div>
    </>
  );
}

// 2D Canvas Overlay for drawing connection lines
function ConnectionLineOverlay({ 
  activeConnection,
  componentPositions
}: { 
  activeConnection: { resistorId: string; ledId: string } | null;
  componentPositions: { resistor: { x: number; y: number } | null; led: { x: number; y: number } | null };
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (!activeConnection || !componentPositions.resistor || !componentPositions.led) {
        requestAnimationFrame(animate);
        return;
      }

      // Find the LED data for color
      const led = ledData.find((l) => l.id === activeConnection.ledId);
      if (!led) {
        requestAnimationFrame(animate);
        return;
      }

      // Use actual projected screen positions
      const resistorX = componentPositions.resistor.x;
      const resistorY = componentPositions.resistor.y;
      const ledX = componentPositions.led.x;
      const ledY = componentPositions.led.y;

      // Draw line from cursor to resistor
      ctx.strokeStyle = led.color;
      ctx.lineWidth = 3;
      ctx.shadowBlur = 15;
      ctx.shadowColor = led.color;
      ctx.globalAlpha = 0.85;
      ctx.lineCap = 'round';

      ctx.beginPath();
      ctx.moveTo(mousePos.x, mousePos.y);
      ctx.lineTo(resistorX, resistorY);
      ctx.stroke();

      // Draw line from cursor to LED
      ctx.shadowBlur = 20;
      ctx.lineWidth = 4;
      ctx.globalAlpha = 0.95;

      ctx.beginPath();
      ctx.moveTo(mousePos.x, mousePos.y);
      ctx.lineTo(ledX, ledY);
      ctx.stroke();

      // Draw cursor glow
      ctx.shadowBlur = 40;
      ctx.fillStyle = led.color;
      ctx.globalAlpha = 0.8;
      ctx.beginPath();
      ctx.arc(mousePos.x, mousePos.y, 8, 0, Math.PI * 2);
      ctx.fill();

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [activeConnection, mousePos, componentPositions]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0"
      style={{ zIndex: 1 }}
    />
  );
}
