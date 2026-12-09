import { useEffect, useRef, useState } from "react";

interface Flake {
  x: number;
  y: number;
  size: number;
  speed: number;
  swayPhase: number;
  swayAmp: number;
  rotation: number;
  spin: number;
  opacity: number;
}

const SPRITE = "/images/snowflake.svg";

/**
 * Light snowfall across the whole site, drawn with the club's snowflake sprite.
 * - starts only after the page has loaded (doesn't affect first paint / LCP);
 * - no snow for visitors who prefer reduced motion;
 * - pauses while the tab is hidden; fewer flakes on small screens;
 * - never blocks clicks (pointer-events: none).
 */
export default function SnowEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => setEnabled(true);
    if (document.readyState === "complete") {
      const id = window.setTimeout(start, 800);
      return () => window.clearTimeout(id);
    }
    const onLoad = () => window.setTimeout(start, 800);
    window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const sprite = new Image();
    sprite.src = SPRITE;
    let flakes: Flake[] = [];
    let raf = 0;
    let last = performance.now();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const makeFlake = (anywhere: boolean): Flake => {
      const size = 8 + Math.random() * 14; // 8–22 px
      return {
        x: Math.random() * window.innerWidth,
        y: anywhere ? Math.random() * window.innerHeight : -size - Math.random() * 40,
        size,
        speed: 18 + size * 1.6 + Math.random() * 12, // px per second; bigger flakes fall a little faster
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 10 + Math.random() * 18,
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.6,
        opacity: 0.5 + Math.random() * 0.4,
      };
    };

    const resize = () => {
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = window.innerWidth < 640 ? 22 : window.innerWidth < 1024 ? 40 : 60;
      if (flakes.length < target) flakes.push(...Array.from({ length: target - flakes.length }, () => makeFlake(true)));
      else flakes = flakes.slice(0, target);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.speed * dt;
        f.swayPhase += dt * 0.8;
        f.rotation += f.spin * dt;
        if (f.y > h + f.size) Object.assign(f, makeFlake(false));
        const x = f.x + Math.sin(f.swayPhase) * f.swayAmp;
        ctx.save();
        ctx.globalAlpha = f.opacity;
        ctx.translate(x, f.y);
        ctx.rotate(f.rotation);
        ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
        ctx.restore();
      }
      raf = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else startLoop();
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    sprite.onload = startLoop;
    if (sprite.complete) startLoop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 z-[60] pointer-events-none" />;
}
