import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cairo } from "next/font/google";
import { BRAND } from "../../data";
import ProductCard from "../../ProductCard";
import { getProductsByCategory } from "../../lib/getData";

const cairo = Cairo({ subsets: ["arabic", "latin"] });

// ثابتين أسماء الأقسام عشان Next.js يعرف يعمل صفحات مسبقاً
export function generateStaticParams() {
  const categoriesSlugs = ["hoodies", "pants", "jackets", "tshirts"];
  return categoriesSlugs.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export default function CategoryPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: Props) {
  const { slug } = await params;
  
  // جلب المنتجات من الداتابيز بناءً على الـ slug
  const products = await getProductsByCategory(slug);

  // لو مفيش منتجات في القسم ده (أو القسم مش موجود)
  if (!products.length) {
    return (
      <div dir="rtl" className={`${cairo.className} min-h-screen bg-black text-white flex flex-col items-center justify-center`}>
        <h1 className="text-4xl font-black mb-4">لا توجد منتجات</h1>
        <p className="text-zinc-400 mb-8">لم نجد أي منتجات في هذا القسم حالياً.</p>
        <Link href="/" className="bg-orange-500 text-black px-6 py-2 rounded-full font-bold">العودة للرئيسية</Link>
      </div>
    );
  }

  // عناوين الأقسام
  const categoryTitles: Record<string, string> = {
    hoodies: "hoodies",
    pants: "pants",
    jackets: "jackets",
    tshirts: "tshirts",
  };

  const title = categoryTitles[slug] || slug;

  return (
    <div dir="rtl" className={`${cairo.className} min-h-screen bg-black text-white`}>
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <Link href="/" className="text-2xl font-black tracking-widest">{BRAND}</Link>
        <Link href="/#products" className="text-sm font-semibold hover:text-orange-400">
          كل الأقسام
        </Link>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="rise mb-10 text-5xl font-black">{title}</h1>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} color="from-zinc-800 to-zinc-900" />
          ))}
        </div>
      </main>
    </div>
  );
}