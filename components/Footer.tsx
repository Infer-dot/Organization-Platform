import Link from "next/link";
import { socials } from "@/lib/content";
import SocialLinks from "./SocialLinks";
export default function Footer() {
  return (
    <footer className="bg-navy py-14 text-white">
      <div className="wrap flex flex-col gap-8">
        <img src="/logo.png" alt="Infer" className="h-8 w-auto self-start brightness-0 invert" />
        <nav aria-label="Footer" className="flex gap-6">
          <Link href="/products/pulsewave-engine-api/">Product</Link><Link href="/#why">Why Infer</Link><Link href="/#developers">Developers</Link>
        </nav>
        <SocialLinks links={socials} />
        <p className="text-sm text-neutral-300">© 2026 Infer</p>
      </div>
    </footer>
  );
}
