"use client";

import { useEffect, useRef } from "react";

export default function GlassMotion() {
  const layer = useRef<HTMLDivElement>(null);
  const dots = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const glass = layer.current!;
    const glow = glass.firstElementChild as HTMLElement;
    const motion = matchMedia(
      "(any-pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    const canvas = dots.current!;
    const ctx = canvas.getContext("2d")!;
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      strength = 0,
      target = 0;

    function draw() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.fillStyle = "rgba(45, 50, 125, .24)";
      ctx.beginPath();
      for (let j = 12; j < innerHeight; j += 24) {
        for (let i = 12; i < innerWidth; i += 24) {
          const dx = i - x,
            dy = j - y;
          const weight =
            strength * Math.max(0, 1 - (dx * dx + dy * dy) / 40000) ** 3;
          const px = i + dx * weight * 0.44,
            py = j + dy * weight * 0.44;
          const r = 1.05 + weight * 0.65;
          ctx.moveTo(px + r, py);
          ctx.arc(px, py, r, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    }

    function resize() {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.ceil(innerWidth * ratio);
      canvas.height = Math.ceil(innerHeight * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    }

    function animate() {
      frame = 0;
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      strength += (target - strength) * 0.18;
      draw();
      if (
        Math.abs(target - strength) > 0.005 ||
        Math.hypot(tx - x, ty - y) > 0.2
      )
        frame = requestAnimationFrame(animate);
    }

    function reset() {
      cancelAnimationFrame(frame);
      target = 0;
      if (!motion.matches) strength = 0;
      animate();
      glow.style.opacity = "0";
      glass.style.transform = "";
    }

    function move(event: PointerEvent) {
      if (!motion.matches || event.pointerType !== "mouse") return;
      tx = event.clientX;
      ty = event.clientY;
      if (strength < 0.01) {
        x = tx;
        y = ty;
      }
      target = 1;
      if (!frame) frame = requestAnimationFrame(animate);
      const dx = (tx / innerWidth - 0.5) * 10;
      const dy = (ty / innerHeight - 0.5) * 10;
      glass.style.transform = `translate3d(${dx}vw, ${dy}vh, 0)`;
      glow.style.transform = `translate3d(${tx - (dx * innerWidth) / 100}px, ${ty - (dy * innerHeight) / 100}px, 0) translate(-50%, -50%)`;
      glow.style.opacity = "1";
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    motion.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("resize", resize);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);

  return (
    <>
      <div ref={layer} className="glass-motion" aria-hidden="true">
        <div />
      </div>
      <canvas
        ref={dots}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full print:hidden"
      />
    </>
  );
}
