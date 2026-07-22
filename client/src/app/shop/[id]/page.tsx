import { PRODUCTS } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import ImageGallery from "@/components/product/ImageGallery";
import ProductInfo from "@/components/product/ProductInfo";
import ProductCard from "@/components/ui/ProductCard";
import Link from "next/link";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);
  return {
    title: product ? `${product.name} — ${product.series}` : "Product Not Found",
    description: product?.description,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.id !== id).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#091421]">
      <main className="pt-32 pb-24 px-5 md:px-20 max-w-[1440px] mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-12 flex items-center gap-2 text-[14px] font-semibold text-[#bec9c2]/60">
          <Link href="/" className="hover:text-[#8bd6b6] transition-colors">Home</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <Link href="/shop" className="hover:text-[#8bd6b6] transition-colors">Eyewear</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-[#d9e3f6]">{product.name}</span>
        </nav>

        {/* Main grid: Gallery | Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <ImageGallery images={product.images} productName={product.name} />
          <ProductInfo product={product} />
        </div>

        {/* Related Products */}
        <section className="mt-32 space-y-12">
          <div className="flex items-end justify-between">
            <div className="space-y-2">
              <h2 className="text-[32px] font-semibold text-[#d9e3f6]">Complete the Look</h2>
              <p className="text-[16px] text-[#bec9c2]">
                Recommended pairings for your {product.name} frames.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </main>

      {/* Sticky bottom CTA */}
      <div className="fixed bottom-0 left-0 w-full glass-nav border-t border-white/5 py-4 px-5 md:px-20 z-40">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          <div className="hidden md:flex items-center gap-4">
            <div className="h-12 w-12 rounded-lg glass-card overflow-hidden">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-[14px] font-semibold text-[#d9e3f6]">{product.name}</p>
              <p className="text-[16px] text-[#8bd6b6] font-bold">${product.price}</p>
            </div>
          </div>
          <div className="flex flex-1 md:flex-none gap-3 md:w-1/3">
            <Link
              href="/wishlist"
              className="flex-1 py-3.5 border border-[#89938d] rounded-xl text-[14px] font-semibold text-center hover:bg-white/5 transition-all"
            >
              Wishlist
            </Link>
            <Link
              href="/cart"
              className="flex-[2] py-3.5 bg-[#8bd6b6] text-[#003828] rounded-xl text-[14px] font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-[#8bd6b6]/20"
            >
              <span className="material-symbols-outlined text-[18px]">shopping_bag</span>
              ADD TO CART
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
