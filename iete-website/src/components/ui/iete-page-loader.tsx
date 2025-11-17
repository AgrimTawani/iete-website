"use client";
import React, { useState, useEffect } from "react";
import { MultiStepLoader } from "@/components/ui/multi-step-loader";

const loadingStates = [
  { text: "Soldering PCBs" },
  { text: "Converting analog to digital signals" },
  { text: "Tuning RF frequencies" },
  { text: "Initializing circuit components" },
  { text: "Welcome to DJSCE IETE" },
];

export function IETEPageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Auto-hide loader after all states complete
    const timer = setTimeout(() => {
      setLoading(false);
    }, loadingStates.length * 2000 + 1000); // duration * states + extra delay

    return () => clearTimeout(timer);
  }, []);

  return (
    <MultiStepLoader 
      loadingStates={loadingStates} 
      loading={loading} 
      duration={1500}
      loop={false}
    />
  );
}
