"use client";
import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles, Zap, Radio, Cpu, Waves, Calendar, Users } from "lucide-react";
import { Card3D, Highlight } from "@/components/ui/card-3d";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Electronics3D } from "@/components/3d/Electronics3DClient";

export function Hero3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollY } = useScroll();
  
  const y1 = useTransform(scrollY, [0, 300], [0, 200]);
  const y2 = useTransform(scrollY, [0, 300], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        const colors = [
          "rgba(56, 189, 248, 0.6)",   // cyan
          "rgba(59, 130, 246, 0.6)",   // blue
          "rgba(147, 51, 234, 0.6)",   // purple
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas!.width) this.x = 0;
        if (this.x < 0) this.x = canvas!.width;
        if (this.y > canvas!.height) this.y = 0;
        if (this.y < 0) this.y = canvas!.height;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        // Glow effect
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
      }
    }

    const particles: Particle[] = [];
    for (let i = 0; i < 150; i++) {
      particles.push(new Particle());
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      // Draw connections
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.2 * (1 - distance / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(animate);
    }

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* 3D Electronics Background */}
      <Electronics3D />
      
      {/* Animated Canvas Background - more transparent */}
      <canvas ref={canvasRef} className="absolute inset-0 z-1 opacity-20" />

      {/* Gradient Overlay - subtle */}
      <div className="absolute inset-0 z-2 bg-gradient-to-b from-black/10 via-transparent to-black/70" />

      {/* Circuit Board Pattern - very subtle */}
      <div
        className="absolute inset-0 z-3 opacity-3"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%2338bdf8' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
        }}
      />

      <motion.div style={{ y: y1, opacity }} className="relative z-10 flex min-h-screen items-center justify-center px-4 pt-20">
        <div className="mx-auto max-w-7xl text-center">
          {/* Floating Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 inline-flex"
          >
            {/* Removed badge */}
          </motion.div>

          {/* Main Heading with 3D Effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h1 className="relative mb-6">
              <motion.span
                className="block text-7xl font-black md:text-8xl lg:text-9xl"
                style={{
                  background: "linear-gradient(to right, #38bdf8, #3b82f6, #9333ea)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  textShadow: "0 0 80px rgba(56, 189, 248, 0.5)",
                }}
              >
                IETE-ISF
              </motion.span>
              {/* 3D Shadow Layers */}
              <span
                className="pointer-events-none absolute inset-0 block text-7xl font-black text-cyan-500/20 md:text-8xl lg:text-9xl"
                style={{ transform: "translate(3px, 3px)" }}
                aria-hidden="true"
              >
                IETE-ISF
              </span>
              <span
                className="pointer-events-none absolute inset-0 block text-7xl font-black text-blue-500/10 md:text-8xl lg:text-9xl"
                style={{ transform: "translate(6px, 6px)" }}
                aria-hidden="true"
              >
                IETE-ISF
              </span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-4 text-2xl font-bold text-white/90 md:text-3xl"
          >
            DJSCE Students&apos; Forum
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mx-auto mb-12 max-w-3xl text-lg text-cyan-100/70 md:text-xl"
          >
            Transforming engineering graduates into{" "}
            <Highlight className="font-bold text-cyan-300">
              skilled Electronics and Telecommunication Engineers
            </Highlight>{" "}
            through professional training and innovation
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Card3D>
              <a
                href="#about"
                className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-10 py-4 font-bold text-white shadow-2xl shadow-cyan-500/50 transition-all hover:shadow-cyan-500/80"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <Zap className="h-5 w-5" />
                  <span>Explore More</span>
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-700"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </a>
            </Card3D>

            <Card3D>
              <a
                href="/spark"
                className="group relative overflow-hidden rounded-xl border-2 border-cyan-500/50 bg-black/50 px-10 py-4 font-bold text-white backdrop-blur-sm transition-all hover:border-cyan-500 hover:bg-cyan-500/10"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <Trophy className="h-5 w-5 text-cyan-400" />
                  <span>DJ Spark</span>
                </span>
              </a>
            </Card3D>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-24 grid grid-cols-1 gap-6 sm:grid-cols-3"
          >
            {[
              { icon: Calendar, label: "Years of Excellence", value: "10+" },
              { icon: Waves, label: "Events Organized", value: "50+" },
              { icon: Users, label: "Students Impacted", value: "1000+" },
            ].map((stat, idx) => (
              <SpotlightCard
                key={idx}
                className="group cursor-default rounded-2xl border border-cyan-500/20 bg-black/40 p-8 backdrop-blur-xl transition-all hover:border-cyan-500/50"
              >
                <div className="flex flex-col items-center space-y-4">
                  <div className="rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 p-4 shadow-lg shadow-cyan-500/50 transition-all group-hover:scale-110 group-hover:shadow-cyan-500/80">
                    <stat.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-cyan-100/60">{stat.label}</div>
                </div>
              </SpotlightCard>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        style={{ y: y2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex h-14 w-8 items-start justify-center rounded-full border-2 border-cyan-500/50 p-2"
        >
          <motion.div
            animate={{ y: [0, 16, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-3 w-1 rounded-full bg-gradient-to-b from-cyan-400 to-blue-600"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

// Trophy icon component
const Trophy = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);
