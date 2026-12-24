"use client";

import { useEffect, useState } from "react";

type Flake = {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  color: string;
  round: boolean;
};

// Sylwestrowe konfetti – kolorowe kawałki spadające z góry
const COLORS = ["#f2c230", "#ffe27a", "#7c3aed", "#b05ad6", "#3d82f0", "#2fbf5b", "#ee4b5c", "#ffffff"];

export default function Snow({ count = 48 }: { count?: number }) {
  const [flakes, setFlakes] = useState<Flake[]>([]);

  useEffect(() => {
    setFlakes(
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 5 + Math.round(Math.random() * 3) * 2,
        duration: 8 + Math.random() * 11,
        delay: -Math.random() * 20,
        drift: (Math.random() - 0.5) * 120,
        opacity: 0.55 + Math.random() * 0.45,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        round: Math.random() < 0.3,
      }))
    );
  }, [count]);

  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snow__flake"
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.round ? f.size : f.size + 2,
              opacity: f.opacity,
              background: f.color,
              borderRadius: f.round ? "50%" : 0,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
