"use client";

import { useEffect, useState } from "react";

export default function ReadingMask() {
  const [mouseY, setMouseY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouseY(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div 
      className="fixed inset-0 z-[100] pointer-events-none transition-opacity duration-300"
      style={{
        background: `radial-gradient(100vw 150px at 50% ${mouseY}px, transparent 0%, transparent 40px, rgba(0, 0, 0, 0.7) 100px)`
      }}
    />
  );
}
