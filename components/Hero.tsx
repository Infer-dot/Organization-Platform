"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
const HeroSphere = dynamic(() => import("./HeroSphere"), { ssr: false });
export default function Hero() {
  const [wide, setWide] = useState(false);
  useEffect(() => setWide(window.matchMedia("(min-width: 768px)").matches), []);
  return (
    <section className="wrap grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
      <div>
        <h1 className="font-display text-5xl font-black leading-[0.95] md:text-7xl">Developer tools.<br /><span className="text-deep">Built to order.</span></h1>
        <p className="mt-6 max-w-sm text-lg text-body">B2B tools and custom software from Infer.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/products/pulsewave-engine-api/" className="btn-primary">Explore PulseWave</Link>
          <Link href="/#why" className="btn-outline">Why Infer</Link>
        </div>
      </div>
      <div className="relative mx-auto aspect-square w-full max-w-[520px]">
        <div aria-hidden className="absolute inset-0">{wide && <HeroSphere />}</div>
        <div aria-hidden className="absolute inset-0 flex items-center justify-center">
          <img src="/logo.png" alt="" className="w-[40%] drop-shadow-[0_0_10px_white]" />
        </div>
      </div>
    </section>
  );
}
