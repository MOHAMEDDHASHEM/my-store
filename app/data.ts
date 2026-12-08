// اسم البراند
export const BRAND = "KASSPAR";

// تعريف شكل المنتج
export type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  image?: string;
  images?: string[];
  details?: string;
};

// تعريف شكل القسم
export type Category = {
  slug: string;
  title: string;
  color: string;
  image?: string;
  products: Product[];
};

// ملحوظة: البيانات الثابتة (categories) اتشالت من هنا عشان بقت جاية من Supabase