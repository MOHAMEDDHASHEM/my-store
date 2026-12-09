import { Alexandria, Anton } from "next/font/google";
import Link from "next/link";
import { BRAND } from "./data";
import { LangToggle, T } from "./Lang";

const body = Alexandria({ subsets: ["arabic", "latin"] });
const display = Anton({ subsets: ["latin"], weight: "400" });

const staticCategories = [
  { slug: "hoodies", title: "HOODIES", image: "/categories/hoodie-cut.png" },
  { slug: "pants", title: "PANTS", image: "/categories/pants-cut.png" },
  { slug: "jackets", title: "JACKETS", image: "/categories/jacket-cut.png" },
  { slug: "tshirts", title: "T-SHIRTS", image: "/categories/tshirt-cut.png" },
];

export default function Home() {
  return (
    <div className={`${body.className} min-h-screen bg-[#0b0b0b] text-[#f4f1ea]`}>
      {/* الشريط المتحرك */}
      <div dir="ltr" className="overflow-hidden bg-[#ff4d1c] py-2 text-black">
        <div className="marquee">
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i} className={`${display.className} whitespace-nowrap px-8 tracking-[0.2em]`}>
              {BRAND} ✦ NEW DROP
            </span>
          ))}
        </div>
      </div>

      {/* القائمة */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0b0b0b]/70 px-5 py-4 backdrop-blur-md md:px-10">
        <a href="#" className={`${display.className} text-3xl tracking-widest`}>{BRAND}</a>
        <nav className="flex items-center gap-4 text-sm font-bold md:gap-6">
          <a href="#products" className="hover:text-[#ff4d1c]"><T ar="الأقسام" en="Categories" /></a>
          <a href="#contact" className="hover:text-[#ff4d1c]"><T ar="تواصل معنا" en="Contact" /></a>
          <LangToggle />
        </nav>
      </header>

      {/* الواجهة الرئيسية */}
      <section className="relative flex min-h-[88vh] flex-col items-center justify-center overflow-hidden px-5 py-10 text-center">
        <p dir="ltr" aria-hidden className={`${display.className} outline-text absolute top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[26vw] leading-none`}>
          {BRAND}
        </p>
        <div className="absolute h-[70vmin] w-[70vmin] rounded-full bg-[#ff4d1c] opacity-30 blur-[100px]" />

        <img
          src="/categories/hoodie-cut.png"
          alt="Hoodie from the new drop"
          className="hover-float relative h-[52vh] w-auto max-w-full object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.8)]"
        />

        <div className="rise relative mt-6">
          <h1 className="text-4xl font-black leading-snug md:text-6xl">
            <T
              ar={<>البس على <span className="text-[#ff4d1c]">مزاجك</span></>}
              en={<>Wear Your <span className="text-[#ff4d1c]">Mood</span></>}
            />
          </h1>
          <a
            href="#products"
            className="mt-6 inline-block bg-[#f4f1ea] px-12 py-4 text-lg font-black text-black transition hover:bg-[#ff4d1c]"
          >
            <T ar="اتسوق دلوقتي" en="Shop Now" />
          </a>
        </div>
      </section>

      {/* الأقسام */}
      <section id="products" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
        <div className="mb-12 flex items-end justify-between border-b border-white/15 pb-4">
          <h2 className="text-4xl font-black md:text-6xl"><T ar="الأقسام" en="Categories" /></h2>
          <span dir="ltr" className={`${display.className} text-xl tracking-widest text-[#ff4d1c]`}>SHOP BY CATEGORY</span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {staticCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="reveal group relative block h-[460px] overflow-hidden border border-white/10 bg-gradient-to-b from-[#232323] to-[#101010] transition-colors hover:border-[#ff4d1c]"
            >
              <span dir="ltr" className={`${display.className} outline-text absolute inset-x-0 top-6 text-center text-7xl md:text-8xl`}>
                {category.title}
              </span>
              <img
                src={category.image}
                alt={category.title}
                className="absolute inset-x-0 top-12 mx-auto h-[330px] w-full object-contain px-6 drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] transition duration-500 group-hover:-translate-y-3 group-hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 bg-black/60 px-6 py-4 text-center backdrop-blur">
                <span className="text-2xl font-black">{category.title}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* التواصل */}
      <footer id="contact" className="border-t border-white/10 px-5 py-16 text-center">
        <p dir="ltr" className={`${display.className} text-6xl tracking-widest md:text-8xl`}>{BRAND}</p>
        <p className="mt-4 text-zinc-500"><T ar="تابعنا على Instagram و Facebook" en="Follow us on Instagram & Facebook" /></p>
      </footer>
    </div>
  );
}
