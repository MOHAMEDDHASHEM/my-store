import { Cairo } from "next/font/google";
import Showroom from "./Showroom";
import Link from "next/link";
import { BRAND } from "./data"; // شيلنا categories من هنا

const cairo = Cairo({ subsets: ["arabic", "latin"] });

export default function Home() {
  // عرفنا الأقسام هنا عشان الصفحة الرئيسية متبقاش معتمدة على data.ts
  const staticCategories = [
    { slug: "hoodies", title: "hoodies", color: "from-orange-600 to-red-950", image: "/categories/hoodie.jpg" },
    { slug: "pants", title: "pants", color: "from-emerald-700 to-emerald-950", image: "/categories/pants.jpg" },
    { slug: "jackets", title: "jackets", color: "from-indigo-700 to-slate-950", image: "/categories/jacket.jpg" },
    { slug: "tshirts", title: "tshirts", color: "from-zinc-600 to-zinc-950", image: "/categories/tshirt.jpg" },
  ];

  return (
    <div dir="rtl" className={`${cairo.className} min-h-screen bg-black text-white`}>
      {/* الشريط المتحرك */}
      <div dir="ltr" className="overflow-hidden bg-orange-400 py-2 text-sm font-black text-black">
        <div className="marquee">
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i} className="whitespace-nowrap px-8">الكوليكشن الجديد نزل 🔥</span>
          ))}
        </div>
      </div>

      {/* القائمة */}
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-black/80 px-6 py-4 backdrop-blur">
        <a href="#" className="text-2xl font-black tracking-widest">{BRAND}</a>
        <nav className="flex gap-6 text-sm font-semibold">
          <a href="#products" className="hover:text-orange-400">الأقسام</a>
          <a href="#contact" className="hover:text-orange-400">تواصل معنا</a>
        </nav>
      </header>

      {/* الواجهة الرئيسية */}
      <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
        <div className="grid-bg absolute inset-0" />
        <div className="blob top-10 right-1/4 h-80 w-80 bg-orange-600" />
        <div className="blob bottom-0 right-1/2 h-96 w-96 bg-rose-700" />
        <div className="blob top-1/3 right-10 h-64 w-64 bg-violet-700" />

        <div className="rise relative">
          <p className="mb-4 text-sm font-bold tracking-[0.5em] text-orange-300">NEW DROP</p>
          <h1 dir="ltr" className="shine text-8xl font-black leading-none md:text-[13rem]">{BRAND}</h1>
          <p className="mt-6 text-3xl font-black md:text-5xl">البس على مزاجك</p>
          <a
            href="#products"
            className="mt-10 inline-block rounded-full bg-orange-400 px-10 py-4 text-lg font-black text-black shadow-[0_0_40px_#fb923c] transition hover:scale-110"
          >
            اتسوق دلوقتي
          </a>
        </div>
      </section>

      {/* قسم الـ 3D */}
      <Showroom />

      {/* الأقسام */}
      <section id="products" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="mb-10 text-4xl font-black">الأقسام</h2>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {staticCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className={`group relative flex aspect-[3/4] items-end overflow-hidden rounded-2xl bg-gradient-to-br ${category.color} transition hover:-translate-y-2`}
            >
              {category.image && (
                <img src={category.image} alt={category.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              )}
              <span className="relative w-full bg-black/60 p-4 text-center text-2xl font-black">
                {category.title}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* التواصل */}
      <footer id="contact" className="border-t border-white/10 px-6 py-12 text-center">
        <p className="text-2xl font-black tracking-widest">{BRAND}</p>
        <p className="mt-3 text-zinc-500">تابعنا على Instagram و Facebook</p>
      </footer>
    </div>
  );
}