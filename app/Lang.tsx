"use client";

// بيكتب الكلمة باللغتين، والتنسيق بيظهر المختارة بس
export function T({ ar, en }: { ar: React.ReactNode; en: React.ReactNode }) {
  return (
    <>
      <span className="t-ar">{ar}</span>
      <span className="t-en">{en}</span>
    </>
  );
}

// زرار تغيير اللغة
export function LangToggle() {
  function toggle() {
    const html = document.documentElement;
    const next = html.lang === "ar" ? "en" : "ar";
    html.lang = next;
    html.dir = next === "ar" ? "rtl" : "ltr";
    try {
      localStorage.setItem("lang", next);
    } catch {}
  }

  return (
    <button onClick={toggle} className="cursor-pointer border border-white/25 px-3 py-1 text-sm font-bold transition hover:border-[#ff4d1c] hover:text-[#ff4d1c]">
      <T ar="EN" en="عربي" />
    </button>
  );
}
