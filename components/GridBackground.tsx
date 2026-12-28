"use client";
import { useEffect, useRef, useState } from "react";
const S = 72; // grid cell size, matches .grid-bg
export default function GridBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => { document.documentElement.toggleAttribute("data-paused", paused); }, [paused]);
  useEffect(() => {
    const c = ref.current, ctx = c?.getContext("2d");
    if (!c || !ctx || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const pulses = Array.from({ length: window.innerWidth < 768 ? 5 : 14 }, (_, i) => ({
      across: i % 2 === 0, line: Math.floor(Math.random() * 20), pos: Math.random() * 1600, speed: 0.6 + Math.random(),
    }));
    let frame = 0;
    const tick = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const p of pulses) {
        const max = p.across ? c.width : c.height;
        p.pos = (p.pos + p.speed) % (max + 160);
        const at = (p.line * S) % (p.across ? c.height : c.width);
        const [x1, y1, x2, y2] = p.across ? [p.pos - 120, at, p.pos, at] : [at, p.pos - 120, at, p.pos];
        const g = ctx.createLinearGradient(x1, y1, x2, y2);
        g.addColorStop(0, "rgba(0,188,218,0)"); g.addColorStop(1, "rgba(0,188,218,.8)");
        ctx.strokeStyle = g; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.fillStyle = "#00bcda"; ctx.fillRect(x2 - 2, y2 - 2, 4, 4);
      }
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); };
  }, [paused]);
  return (
    <>
      <div aria-hidden className="grid-bg pointer-events-none fixed inset-0 -z-10" />
      <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />
      <button onClick={() => setPaused(!paused)} className="fixed bottom-4 right-4 z-40 rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-bold text-deep shadow">
        {paused ? "Play motion" : "Pause motion"}
      </button>
    </>
  );
}
