import { Suspense } from "react";
import Link from "next/link";
import { Alexandria, Anton } from "next/font/google";
import { BRAND } from "../../data";
import { LangToggle, T } from "../../Lang";
import ProductCard from "../../ProductCard";
import { getProductsByCategory } from "../../lib/getData";

const body = Alexandria({ subsets: ["arabic", "latin"] });
const display = Anton({ subsets: ["latin"], weight: "400" });

// ثابتين أسماء الأقسام عشان Next.js يعرف يعمل صفحات مسبقاً
export function generateStaticParams() {
  const categoriesSlugs = ["hoodies", "pants", "jackets", "tshirts"];
  return categoriesSlugs.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export default function CategoryPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0b0b0b]" />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: Props) {
  const { slug } = await params;

  // جلب المنتجات من الداتابيز بناءً على الـ slug
  const products = await getProductsByCategory(slug);

  const categoryTitles: Record<string, string> = {
    hoodies: "HOODIES",
    pants: "PANTS",
    jackets: "JACKETS",
    tshirts: "T-SHIRTS",
  };

  const title = categoryTitles[slug] || slug.toUpperCase();

  return (
    <div className={`${body.className} min-h-screen bg-[#0b0b0b] text-[#f4f1ea]`}>
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0b0b0b]/70 px-5 py-4 backdrop-blur-md md:px-10">
        <Link href="/" className={`${display.className} text-3xl tracking-widest`}>
          {BRAND}
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/#products" className="text-sm font-bold transition hover:text-[#ff4d1c]">
            <T ar="كل الأقسام" en="All Categories" />
          </Link>
          <LangToggle />
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12">
        <h1 className={`${display.className} rise mb-10 border-b border-white/15 pb-4 text-6xl tracking-wider md:text-8xl`}>
          {title}
        </h1>

        {!products.length ? (
          <div className="flex flex-col items-center py-20 text-center">
            <h2 className="mb-4 text-3xl font-black"><T ar="لا توجد منتجات" en="No products yet" /></h2>
            <p className="mb-8 text-zinc-400"><T ar="لم نجد أي منتجات في هذا القسم حالياً." en="Nothing in this category right now." /></p>
            <Link href="/" className="bg-[#f4f1ea] px-8 py-3 font-bold text-black transition hover:bg-[#ff4d1c]">
              <T ar="العودة للرئيسية" en="Back to Home" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} color="from-zinc-800 to-zinc-900" />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
