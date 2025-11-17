"use client";
import React, { useRef, useEffect } from "react";

interface Box {
  x: number;
  y: number;
  size: number;
  baseColor: string;
  currentColor: string;
  pulsePhase: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

interface BackgroundRippleEffectProps {
  activeLED?: {
    x: number;
    y: number;
    color: string;
  } | null;
}

export function BackgroundRippleEffect({ activeLED }: BackgroundRippleEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boxesRef = useRef<Box[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);
  const animationFrameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initializeBoxes();
    };

    const initializeBoxes = () => {
      const newBoxes: Box[] = [];
      const boxSize = 60;
      const cols = Math.ceil(canvas.width / boxSize);
      const rows = Math.ceil(canvas.height / boxSize);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          newBoxes.push({
            x: i * boxSize,
            y: j * boxSize,
            size: boxSize,
            baseColor: "#0A0A0A",
            currentColor: "#0A0A0A",
            pulsePhase: Math.random() * Math.PI * 2,
          });
        }
      }
      boxesRef.current = newBoxes;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Mouse interaction
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      boxesRef.current = boxesRef.current.map((box) => {
        const distance = Math.sqrt(
          Math.pow(box.x + box.size / 2 - x, 2) +
            Math.pow(box.y + box.size / 2 - y, 2)
        );
        const maxDistance = 150;

        if (distance < maxDistance) {
          const intensity = 1 - distance / maxDistance;
          const cyan = Math.floor(182 * intensity);
          const yellow = Math.floor(191 * intensity);
          return {
            ...box,
            currentColor: `rgb(${yellow}, ${cyan + 90}, ${cyan + 122})`,
          };
        }
        return { ...box, currentColor: box.baseColor };
      });
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      ripplesRef.current.push({
        x,
        y,
        radius: 0,
        maxRadius: 300,
        alpha: 1,
        color: "#06B6D4",
      });
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("click", handleClick);

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw boxes with base color
      boxesRef.current.forEach((box) => {
        const pulse = Math.sin(box.pulsePhase + Date.now() / 1000) * 0.1 + 0.9;
        ctx.fillStyle = box.baseColor;
        ctx.globalAlpha = pulse;
        ctx.fillRect(box.x, box.y, box.size - 1, box.size - 1);

        // Draw white grid border
        ctx.strokeStyle = "#FFFFFF";
        ctx.globalAlpha = 0.15;
        ctx.lineWidth = 1;
        ctx.strokeRect(box.x, box.y, box.size - 1, box.size - 1);
      });

      // Draw smooth circular glow around active LED
      if (activeLED) {
        const glowRadius = 300; // Large radius for cloud effect
        const gradient = ctx.createRadialGradient(
          activeLED.x, activeLED.y, 0,
          activeLED.x, activeLED.y, glowRadius
        );
        
        // Create smooth gradient from center to edge - brighter
        gradient.addColorStop(0, activeLED.color + 'AA'); // 67% opacity at center
        gradient.addColorStop(0.3, activeLED.color + '77'); // 47% opacity
        gradient.addColorStop(0.5, activeLED.color + '44'); // 27% opacity
        gradient.addColorStop(0.7, activeLED.color + '22'); // 13% opacity
        gradient.addColorStop(1, activeLED.color + '00'); // Transparent at edge
        
        ctx.fillStyle = gradient;
        ctx.globalAlpha = 1;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // Draw ripples
      ctx.globalAlpha = 1;
      ripplesRef.current = ripplesRef.current
        .map((ripple) => {
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
          ctx.strokeStyle = ripple.color;
          ctx.lineWidth = 3;
          ctx.globalAlpha = ripple.alpha;
          ctx.stroke();

          return {
            ...ripple,
            radius: ripple.radius + 5,
            alpha: ripple.alpha - 0.02,
          };
        })
        .filter((ripple) => ripple.alpha > 0);

      ctx.globalAlpha = 1;
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("click", handleClick);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [activeLED]); // Re-run when activeLED changes

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      style={{ zIndex: -2 }}
    />
  );
}
