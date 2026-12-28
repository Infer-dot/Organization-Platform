"use client";
import { MotionConfig, motion } from "framer-motion";
import Link from "next/link";
import PulseEngine from "./PulseEngine";
import type { Product } from "@/lib/content";
export default function ProductCard({ product, page }: { product: Product; page: boolean }) {
  const Title = page ? "h1" : "h2";
  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -6 }}
        className="grid overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-lg md:grid-cols-2">
        <div className="p-8 md:p-10">
          <Title className="h2">{product.name}</Title>
          <p className="mt-4 text-lg text-body">{product.tagline}</p>
          <ul aria-label="Stack" className="mt-6 flex flex-wrap gap-2">
            {product.stack.map((s) => <li key={s} className="rounded bg-soft px-3 py-2 text-sm font-bold text-deep">{s}</li>)}
          </ul>
          {!page && <Link className="btn-primary mt-8" href={`/products/${product.slug}/`}>View product page</Link>}
        </div>
        <div className="flex min-w-0 items-center bg-navy p-4 md:p-6">
          <PulseEngine />
        </div>
      </motion.div>
    </MotionConfig>
  );
}
