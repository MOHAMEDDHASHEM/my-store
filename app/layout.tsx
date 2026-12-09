import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KASSPAR",
  description: "KASSPAR streetwear",
};

// بيرجع اللغة اللي الزبون اختارها قبل ما الصفحة تظهر
const restoreLang = `try{if(localStorage.getItem("lang")==="en"){var h=document.documentElement;h.lang="en";h.dir="ltr"}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className="h-full antialiased" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreLang }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
