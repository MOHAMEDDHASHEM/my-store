"use client";

import { useRef, useState } from "react";
import { T } from "./Lang";

type Props = {
  name: string;
  price: number;
  image?: string;
  images?: string[];
  details?: string;
  name_en?: string;
  details_en?: string;
  color: string;
};

export default function ProductCard({ name, price, image, images, details, name_en, details_en, color }: Props) {
  // لو مفيش إنجليزي يظهر العربي
  const title = <T ar={name} en={name_en || name} />;
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const swipe = useRef(0);

  // الصور بالترتيب وإنت بتلف حوالين القطعة
  const photos = images?.length ? images : image ? [image] : [];

  function reset() {
    setZoom(1);
    setPos({ x: 0, y: 0 });
  }

  function go(step: number) {
    if (photos.length < 2) return;
    setIndex((i) => (i + step + photos.length) % photos.length);
    reset();
  }

  function changeZoom(next: number) {
    const value = Math.min(4, Math.max(1, next));
    setZoom(value);
    if (value === 1) setPos({ x: 0, y: 0 });
  }

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const before = pointers.current.get(e.pointerId);
    if (!before) return;
    const now = { x: e.clientX, y: e.clientY };
    const other = [...pointers.current.entries()].find(([id]) => id !== e.pointerId)?.[1];
    pointers.current.set(e.pointerId, now);

    if (other) {
      // تكبير بصباعين
      const oldGap = Math.hypot(before.x - other.x, before.y - other.y);
      const newGap = Math.hypot(now.x - other.x, now.y - other.y);
      if (oldGap > 0) changeZoom(zoom * (newGap / oldGap));
    } else if (zoom > 1) {
      // الصورة مكبرة: السحب بيحركها
      const maxX = (e.currentTarget.clientWidth * (zoom - 1)) / 2;
      const maxY = (e.currentTarget.clientHeight * (zoom - 1)) / 2;
      setPos((p) => ({
        x: Math.min(maxX, Math.max(-maxX, p.x + now.x - before.x)),
        y: Math.min(maxY, Math.max(-maxY, p.y + now.y - before.y)),
      }));
    } else {
      // الصورة عادية: السحب بيلف القطعة
      swipe.current += now.x - before.x;
      if (Math.abs(swipe.current) > 60) {
        go(Math.sign(swipe.current));
        swipe.current = 0;
      }
    }
  }

  function release(e: React.PointerEvent) {
    pointers.current.delete(e.pointerId);
    swipe.current = 0;
  }

  const button = "min-w-12 cursor-pointer rounded-xl border border-zinc-300 bg-white px-4 py-2 text-xl font-bold";

  return (
    <>
      <button onClick={() => { setIndex(0); reset(); setOpen(true); }} className="group cursor-pointer text-start">
        <div className={`aspect-[3/4] overflow-hidden rounded-2xl bg-gradient-to-br ${color}`}>
          {photos[0] && (
            <img src={photos[0]} alt={name} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
          )}
        </div>
        <h2 className="mt-4 text-lg font-bold">{title}</h2>
        <p className="text-zinc-400">{price} <T ar="جنيه" en="EGP" /></p>
      </button>

      {open && (
        <div onClick={(e) => e.target === e.currentTarget && setOpen(false)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
        <div className="flex h-[90vh] w-full max-w-2xl flex-col gap-2 rounded-3xl bg-zinc-50 p-3 text-zinc-900 shadow-2xl">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-black">{title}</h2>
              <p className="text-sm">
                {price} <T ar="جنيه" en="EGP" />
                {details ? <> • <T ar={details} en={details_en || details} /></> : null}
              </p>
            </div>
            <button onClick={() => setOpen(false)} className={button}><T ar="إغلاق ✕" en="Close ✕" /></button>
          </div>

          <div
            onPointerDown={(e) => {
              pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={onMove}
            onPointerUp={release}
            onPointerCancel={release}
            onDoubleClick={() => changeZoom(zoom > 1 ? 1 : 2.5)}
            onWheel={(e) => changeZoom(zoom + (e.deltaY < 0 ? 0.25 : -0.25))}
            className={`relative min-h-0 flex-1 touch-none select-none overflow-hidden rounded-2xl bg-white ${zoom > 1 ? "cursor-move" : "cursor-grab"}`}
          >
            {photos.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={name}
                draggable={false}
                style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${zoom})` }}
                className={`absolute inset-0 h-full w-full object-contain ${i === index ? "" : "opacity-0"}`}
              />
            ))}
          </div>

          {photos.length > 1 && (
            <div dir="ltr" className="flex items-center justify-center gap-4">
              <button onClick={() => go(-1)} aria-label="Previous photo" className={button}>‹</button>
              <span className="font-bold">{index + 1} / {photos.length}</span>
              <button onClick={() => go(1)} aria-label="Next photo" className={button}>›</button>
            </div>
          )}

          <div dir="ltr" className="flex justify-center gap-2">
            <button onClick={() => changeZoom(zoom - 0.5)} aria-label="Zoom out" className={button}>−</button>
            <button onClick={reset} className={button}>{Math.round(zoom * 100)}%</button>
            <button onClick={() => changeZoom(zoom + 0.5)} aria-label="Zoom in" className={button}>+</button>
          </div>
          <p className="text-center text-xs text-zinc-500"><T ar="دوس مرتين للزوم • اسحب للف القطعة، ولو مكبرة اسحب تشوف التفاصيل" en="Double-click to zoom • Drag to rotate, or to move around when zoomed" /></p>
        </div>
        </div>
      )}
    </>
  );
}
