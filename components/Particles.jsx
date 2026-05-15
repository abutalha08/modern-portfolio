"use client";

import { useEffect, useState } from "react";

export function Particles() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Only run on client
    const tinyCount = 12;
    const mediumCount = 8;
    const largeCount = 3;

    const baseColors = [
      "bg-primary/20", // Default purple
      "bg-primary/10", // Fainter purple
    ];

    const accentColors = [
      "bg-violet-500/20", 
      "bg-blue-500/20", 
      "bg-cyan-400/20", 
    ];

    const generateParticles = (count, sizeRange, durationRange, blurClass, baseOpacity) => {
      return Array.from({ length: count }).map(() => {
        // 15% chance to be an accent color
        const isAccent = Math.random() < 0.15;
        const colorClass = isAccent 
          ? accentColors[Math.floor(Math.random() * accentColors.length)]
          : baseColors[Math.floor(Math.random() * baseColors.length)];

        return {
          id: Math.random().toString(36).substr(2, 9),
          x: Math.random() * 100, // vw
          size: Math.random() * sizeRange[1] + sizeRange[0], // px
          duration: Math.random() * durationRange[1] + durationRange[0], // s
          delay: Math.random() * 20, // s
          drift: (Math.random() * 60 - 30) + "px", // -30px to 30px horizontal drift
          colorClass,
          blurClass,
          baseOpacity,
        };
      });
    };

    const tiny = generateParticles(tinyCount, [2, 4], [20, 30], "blur-none", 0.3);
    const medium = generateParticles(mediumCount, [5, 10], [25, 40], "blur-[1px]", 0.2);
    const large = generateParticles(largeCount, [25, 60], [40, 60], "blur-[20px]", 0.1);

    setParticles([...tiny, ...medium, ...large]);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 hidden dark:block overflow-hidden">
      {/* Dynamic Floating Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className={`absolute rounded-full ${p.colorClass} ${p.blurClass} will-change-transform shadow-[0_0_8px_currentColor]`}
          style={{
            left: `${p.x}vw`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animation: `floatUp ${p.duration}s ease-in-out infinite`,
            animationDelay: `-${p.delay}s`,
            "--bubble-opacity": p.baseOpacity,
            "--drift-x": p.drift,
          }}
        />
      ))}
      
      {/* Premium Cinematic Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background/80 pointer-events-none z-[-1]" />
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary/5 blur-[120px] pointer-events-none z-[-1]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none z-[-1]" />
    </div>
  );
}
