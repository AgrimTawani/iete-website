"use client";
import React, { useEffect, useState } from "react";

export function CursorGlow() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [inNavbar, setInNavbar] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);

      // Check if cursor is inside the navbar
      const nav = document.querySelector("nav");
      if (nav) {
        const rect = nav.getBoundingClientRect();
        setInNavbar(
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom
        );
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [visible]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 transition-opacity duration-300"
      style={{ opacity: visible && !inNavbar ? 1 : 0 }}
    >
      {/* Outer ambient glow */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: position.x,
          top: position.y,
          width: 800,
          height: 800,
          background:
            "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(59,130,246,0.12) 30%, transparent 65%)",
        }}
      />
      {/* Mid glow */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: position.x,
          top: position.y,
          width: 350,
          height: 350,
          background:
            "radial-gradient(circle, rgba(56,189,248,0.3) 0%, rgba(59,130,246,0.14) 45%, transparent 70%)",
        }}
      />
      {/* Core glow */}
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: position.x,
          top: position.y,
          width: 150,
          height: 150,
          background:
            "radial-gradient(circle, rgba(56,189,248,0.5) 0%, rgba(59,130,246,0.2) 50%, transparent 70%)",
        }}
      />
    </div>
  );
}
