"use client";

import { useEffect, useRef, useState } from "react";
import ContactTrigger from "./ContactTrigger";
import { roomOptions } from "@/data/roomOptions";

const quickOptions = [
  roomOptions.lowerSingle,
  roomOptions.upperSingle,
  roomOptions.lowerPair,
];

export default function AvailabilityBar() {
  const sectionRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const section = sectionRef.current!;
    const bar = barRef.current!;
    const finalBooking = document.getElementById("book-a-showing")!;
    // Only yield the bottom strip when a control would sit underneath it.
    const controls = Array.from(document.querySelectorAll<HTMLElement>(
      "main :is(button, summary, select, a)"
    )).filter(control => !bar.contains(control));
    function update() {
      const height = bar.offsetHeight;
      const bottom = window.innerHeight;
      const pastBar = section.getBoundingClientRect().bottom <= 0;
      setShowStickyBar(Boolean(height && window.scrollY > 620 && pastBar &&
        finalBooking.getBoundingClientRect().top > bottom &&
        !controls.some(control => {
          const rect = control.getBoundingClientRect();
          return rect.top < bottom && rect.bottom > bottom - height && rect.height > 0;
        })));
    }
    const resize = new ResizeObserver(update);
    resize.observe(bar);
    resize.observe(document.body);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <section ref={sectionRef} className="bg-[#07111b] py-5">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="section-kicker text-[#c8f535]">
              Rooms available
            </p>
            <h2 className="section-heading-tight headline-on-dark mt-3 max-w-[18ch] text-white">
              <span className="headline-main">
                Ready to check a <span className="headline-accent-lime">room?</span>
              </span>
              <span className="headline-sub">Book a showing.</span>
            </h2>
            <p className="mt-2 max-w-xl text-[12.5px] font-semibold leading-relaxed text-white/52">
              Pair rooms are only for two friends applying together. We do not
              add a second student to a room already booked as single.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap lg:flex-nowrap">
            {quickOptions.map((option) => (
              <ContactTrigger
                key={option.interest}
                payload={{ roomType: option.interest }}
                className="rounded-[8px] border border-white/12 bg-white/[0.07] px-4 py-3 text-left transition hover:bg-white/[0.12] sm:min-w-[124px]"
              >
                <span className="block text-[13px] font-extrabold text-white">
                  {option.occupancy === "pair" ? "Pair room" : option.floor}
                </span>
                <span className="mt-0.5 block text-[12px] font-bold text-white/48">
                  {option.occupancy === "pair" ? "from " : ""}{option.price}/mo
                </span>
              </ContactTrigger>
            ))}
            <ContactTrigger
              payload={{ roomType: "Availability" }}
              className="rounded-[8px] bg-[#c8f535] px-5 py-3 text-[13px] font-extrabold text-[#07111b] transition hover:bg-[#d6fa57]"
            >
              Ask availability
            </ContactTrigger>
          </div>
        </div>
      </section>

      <div
        ref={barRef}
        inert={!showStickyBar}
        aria-hidden={!showStickyBar}
        className={`booking-shortcut fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#07111b]/94 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-18px_50px_rgba(0,0,0,0.22)] backdrop-blur-xl lg:hidden ${
          showStickyBar ? "visible" : "invisible"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-extrabold text-white">
              Rooms available at ZIM.ca
            </p>
            <p className="truncate text-[11.5px] font-semibold text-white/48">
              From {roomOptions.lowerSingle.price}/month
            </p>
          </div>
          <ContactTrigger
            payload={{ roomType: "Book a tour" }}
            className="shrink-0 rounded-[8px] bg-[#c8f535] px-4 py-2.5 text-[12.5px] font-extrabold text-[#07111b]"
          >
            Book a Showing
          </ContactTrigger>
        </div>
      </div>
    </>
  );
}
