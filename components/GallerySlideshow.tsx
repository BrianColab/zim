"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import HomeSection from "./HomeSection";

const slides = [
  ["1-main.jpg", "Front entrance", "Two front doors above a shared staircase on Baseline Road"],
  ["3-1660 Baseline Ottawa Ontario _0004.jpg", "Side entrance", "Wooden entrance steps and a paved walkway beside the building"],
  ["6-1660 Baseline Ottawa Ontario _0009.jpg", "Bathroom", "Vanity beside a bathtub with a tiled shower wall"],
  ["7-1660 Baseline Ottawa Ontario _0011.jpg", "Shared kitchen", "Kitchen with dark cabinets, a refrigerator and stools at the island"],
  ["8-1660 Baseline Ottawa Ontario _0012.jpg", "Kitchen and living area", "Kitchen island facing the windows in an open living space"],
  ["9-1660 Baseline Ottawa Ontario _0014.jpg", "Furnished bedroom", "Bed and desk beside tall windows"],
  ["10-1660 Baseline Ottawa Ontario _0015.jpg", "Bathroom layout", "Bathtub, window and vanity with a mirrored cabinet"],
  ["11-1660 Baseline Ottawa Ontario _0017.jpg", "Bedroom and study space", "Desk and office chair across from a bed near two windows"],
  ["15-1660 Baseline Ottawa Ontario _0006.jpg", "Outdoor space", "Open lawn bordered by trees"],
  ["UnitA Double.jpg", "Two-bed room", "Two beds with bedside tables and a desk by a window"],
  ["UnitB Single.jpg", "Single bedroom", "Single bed beside a mirrored closet with a desk opposite"],
  ["Unit B Double.jpg", "Shared bedroom", "Two beds with a desk and chair between them"],
];

export default function GallerySlideshow() {
  const [active, setActive] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const [file, caption, alt] = slides[active];

  function show(index: number, focusThumb = false) {
    const next = (index + slides.length) % slides.length;
    setActive(next);
    const row = strip.current;
    const thumb = row?.children[next] as HTMLElement | undefined;
    if (row && thumb) {
      if (focusThumb) thumb.focus({ preventScroll: true });
      row.scrollLeft = thumb.offsetLeft - (row.clientWidth - thumb.offsetWidth) / 2;
    }
  }

  return (
    <HomeSection id="gallery" tone="navy" eyebrow="Photo gallery" title="Explore the Property">
      <p className="mb-6 text-white/85 lg:text-[17px]">Take a closer look at the bedrooms, kitchens, bathrooms and shared living spaces.</p>
      <div role="group" aria-label="Property photos" onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          show(active + (event.key === "ArrowRight" ? 1 : -1), strip.current?.contains(event.target as Node));
        }
      }}>
        <div className="grid items-center gap-4 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-black sm:aspect-[3/2]">
            <Image src={`/images/${file}`} alt={alt} fill sizes="(min-width: 1024px) 72vw, 100vw" className="object-contain" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-2 lg:block">
              <p aria-live="polite" aria-atomic="true" className="font-heading text-lg font-bold leading-tight lg:text-2xl">
                <span className="mb-1 block font-sans text-xs font-bold tracking-widest text-[#c8f535] lg:mb-3">{active + 1} / {slides.length}</span>
                {caption}
              </p>
              <div className="flex shrink-0 gap-2 lg:mt-6">
                {[-1, 1].map(step => (
                  <button key={step} type="button" onClick={() => show(active + step)}
                    aria-label={step < 0 ? "Show previous gallery photo" : "Show next gallery photo"}
                    className="grid size-11 place-items-center rounded-full border border-white/40 text-xl hover:border-[#c8f535] hover:text-[#c8f535]">
                    {step < 0 ? "←" : "→"}
                  </button>
                ))}
              </div>
            </div>
            <div ref={strip} className="relative mt-4 flex gap-2 overflow-x-auto py-2 lg:grid lg:grid-cols-3">
              {slides.map(([src, name], i) => (
                <button key={src} type="button" onClick={() => show(i)} aria-pressed={active === i}
                  aria-label={`Show gallery photo ${i + 1}, ${name}`}
                  className="relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-lg border-2 border-transparent focus-visible:outline-offset-[-4px] aria-pressed:border-[#c8f535] lg:w-full">
                  <Image src={`/images/${src}`} alt="" fill sizes="100px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </HomeSection>
  );
}
