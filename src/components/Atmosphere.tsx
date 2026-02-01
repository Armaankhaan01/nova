"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

type OrbConfig = {
  color: string;
  radius: number;
  cx: number;
  cy: number;
  ampX: number;
  ampY: number;
  speedX: number;
  speedY: number;
  phaseX: number;
  phaseY: number;
};

const ORBS: ReadonlyArray<OrbConfig> = [
  {
    color: "rgba(196, 185, 154, 0.07)",
    radius: 520,
    cx: 0.25,
    cy: 0.3,
    ampX: 120,
    ampY: 90,
    speedX: 0.00028,
    speedY: 0.00022,
    phaseX: 0,
    phaseY: 1.2,
  },
  {
    color: "rgba(140, 160, 180, 0.055)",
    radius: 440,
    cx: 0.72,
    cy: 0.68,
    ampX: 100,
    ampY: 130,
    speedX: 0.00022,
    speedY: 0.00025,
    phaseX: 2.5,
    phaseY: 0.7,
  },
  {
    color: "rgba(255, 255, 255, 0.018)",
    radius: 360,
    cx: 0.5,
    cy: 0.5,
    ampX: 45,
    ampY: 55,
    speedX: 0.00015,
    speedY: 0.00012,
    phaseX: 4.0,
    phaseY: 3.1,
  },
] as const;

export default function Atmosphere() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;

    function resize() {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const startTime: number = performance.now();

    function draw() {
      const t: number = performance.now() - startTime; // ms elapsed

      if (!ctx) return;

      ctx.clearRect(0, 0, w, h);

      ORBS.forEach((orb: OrbConfig) => {
        const x = orb.cx * w + Math.sin(t * orb.speedX + orb.phaseX) * orb.ampX;
        const y = orb.cy * h + Math.cos(t * orb.speedY + orb.phaseY) * orb.ampY;

        const grad = ctx.createRadialGradient(x, y, 0, x, y, orb.radius);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(0.6, orb.color);
        grad.addColorStop(1, "rgba(0,0,0,0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    }

    gsap.fromTo(
      canvas,
      { opacity: 0 },
      { opacity: 1, duration: 3, ease: "power2.out" },
    );

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      gsap.killTweensOf(canvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden={true}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0, pointerEvents: "none" }}
    />
  );
}
