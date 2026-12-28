import type { Metadata } from "next";
import "@fontsource/figtree/700.css";
import "@fontsource/figtree/800.css";
import "@fontsource/figtree/900.css";
import "@fontsource/lato/400.css";
import "@fontsource/lato/700.css";
import Navbar from "@/components/Navbar";
import GridBackground from "@/components/GridBackground";
import Footer from "@/components/Footer";
import "./globals.css";
export const metadata: Metadata = { title: "Infer. | B2B developer tools and custom software", description: "Infer builds B2B developer tools and custom software for businesses of all sizes." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white font-sans text-black antialiased">
        <GridBackground /><Navbar /><main>{children}</main><Footer />
      </body>
    </html>
  );
}
