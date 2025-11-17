"use client";
import dynamic from "next/dynamic";

// Load 3D background only on client side
export const Electronics3D = dynamic(
  () => import("./Electronics3D").then((mod) => ({ default: mod.Electronics3D })),
  { ssr: false }
);
