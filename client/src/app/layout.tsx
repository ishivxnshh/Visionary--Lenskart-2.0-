import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Visionary | Precision in Every Frame",
    template: "%s | Visionary Eyewear",
  },
  description:
    "Experience the pinnacle of eyewear engineering. Where high-tech performance meets the heritage of premium craftsmanship. Shop luxury eyewear, sunglasses, and blue-light glasses.",
  keywords: ["luxury eyewear", "premium glasses", "sunglasses", "blue light glasses", "virtual try-on"],
  openGraph: {
    title: "Visionary | Precision in Every Frame",
    description: "Premium luxury eyewear combining tech performance with artisan craftsmanship.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body className="antialiased bg-[#faf9f5] text-[#0f172a]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
