import { notFound } from "next/navigation";
import ProductSection from "@/components/ProductSection";
import { products } from "@/lib/content";
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  return <ProductSection product={product} page />;
}
