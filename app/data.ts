// اسم البراند
export const BRAND = "KASSPAR";

type Product = {
  name: string;
  price: number;
  image?: string;
  images?: string[];
  details?: string; // مثال: "/products/hoodie1.jpg"
};

type Category = {
  slug: string; // اسم الصفحة في اللينك (انجليزي من غير مسافات)
  title: string;
  color: string;
  image?: string; // صورة القسم في الصفحة الرئيسية
  products: Product[];
};

// ضيف منتجاتك وصورك من هنا
export const categories: Category[] = [
  {
    slug: "hoodies",
    title: "الهوديز",
    color: "from-orange-600 to-red-950",
    image: "/categories/hoodie.jpg", // <--- تم إضافة صورة الهودي
    products: [
      { name: "هودي أوفر سايز", price: 850 },
      { name: "هودي زيب", price: 900 },
    ],
  },
  {
    slug: "pants",
    title: "البناطيل",
    color: "from-emerald-700 to-emerald-950",
    image: "/categories/pants.jpg", // <--- تم إضافة صورة البنطلون
    products: [
      { name: "بنطلون كارجو", price: 750, image: "/products/zeko.jpg" },      
      { name: "بنطلون جينز واسع", price: 700 },
    ],
  },
  {
    slug: "jackets",
    title: "الجواكيت",
    color: "from-indigo-700 to-slate-950",
    image: "/categories/jacket.jpg", // <--- تم إضافة صورة الجاكيت
    products: [
      { name: "جاكيت بومبر", price: 1200 },
      { name: "جاكيت جينز", price: 1100 },
    ],
  },
  {
    slug: "tshirts",
    title: "التيشيرتات",
    color: "from-zinc-600 to-zinc-950",
    image: "/categories/tshirt.jpg", // <--- تم إضافة صورة التيشيرت
    products: [
      { name: "تيشيرت جرافيك", price: 400 },
      { name: "تيشيرت سادة", price: 300 },
    ],
  },
];
