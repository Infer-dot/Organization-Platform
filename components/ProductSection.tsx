import ProductCard from "./ProductCard";
import type { Product } from "@/lib/content";
export default function ProductSection({ product, page = false }: { product: Product; page?: boolean }) {
  return (
    <section className="wrap py-24">
      <ProductCard product={product} page={page} />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {product.capabilities.map((c) => (
          <article key={c.title} className="card"><h3 className="font-display text-xl font-bold">{c.title}</h3><p className="mt-2 text-body">{c.text}</p></article>
        ))}
      </div>
      <div className="mt-5 rounded-xl border-2 border-dashed border-neutral-300 p-7 text-body">API docs and quickstart links are coming soon.</div>
    </section>
  );
}
