import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cairo } from "next/font/google";
import { BRAND, categories } from "../../data";
import ProductCard from "../../ProductCard";

const cairo = Cairo({ subsets: ["arabic", "latin"] });

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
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
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  return (
    <div dir="rtl" className={`${cairo.className} min-h-screen bg-black text-white`}>
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <Link href="/" className="text-2xl font-black tracking-widest">{BRAND}</Link>
        <Link href="/#products" className="text-sm font-semibold hover:text-orange-400">
          كل الأقسام
        </Link>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="rise mb-10 text-5xl font-black">{category.title}</h1>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {category.products.map((product) => (
            <ProductCard key={product.name} {...product} color={category.color} />
          ))}
        </div>
      </main>
    </div>
  );
}
