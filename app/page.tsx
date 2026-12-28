import Hero from "@/components/Hero";
import ProductSection from "@/components/ProductSection";
import WhyInfer from "@/components/WhyInfer";
import Team from "@/components/Team";
import { products } from "@/lib/content";
export default function Home() {
  return (<><Hero />{products.map((p) => <ProductSection key={p.slug} product={p} />)}<WhyInfer /><Team /></>);
}
