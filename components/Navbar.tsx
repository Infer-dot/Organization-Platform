"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { products } from "@/lib/content";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const close = () => { setOpen(false); setMenu(false); };
  return (
    <MotionConfig reducedMotion="user">
      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white" onKeyDown={(e) => e.key === "Escape" && close()}>
        <nav aria-label="Main" className="wrap flex min-h-[72px] flex-wrap items-center justify-between">
          <Link href="/" onClick={close}><img src="/logo.png" alt="Infer home" className="h-8 w-auto" /></Link>
          <button className="p-2 font-bold md:hidden" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
          <ul className={`${menu ? "flex" : "hidden"} w-full flex-col gap-4 pb-4 md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:pb-0`}>
            <li className="relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
              <button aria-expanded={open} onClick={() => setOpen(!open)}>Product ▾</button>
              <AnimatePresence>
                {open && (
                  <motion.ul initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                    className="rounded-lg bg-white p-2 md:absolute md:top-10 md:w-64 md:shadow-lg">
                    {products.map((p) => (
                      <li key={p.slug}><Link className="block rounded p-3 hover:bg-soft" href={`/products/${p.slug}/`} onClick={close}>{p.name}</Link></li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </li>
            <li><Link href="/#why" onClick={close}>Why Infer</Link></li>
            <li><Link href="/#developers" onClick={close}>Developers</Link></li>
            <li><Link href="/#developers" onClick={close} className="btn-primary !py-2">Contact us</Link></li>
          </ul>
        </nav>
      </header>
    </MotionConfig>
  );
}
