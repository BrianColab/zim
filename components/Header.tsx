"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import ContactTrigger from "./ContactTrigger";
import CostCalculatorButton, { CalculatorDialog } from "./CostCalculatorButton";
import { roomOptions } from "@/data/roomOptions";
import ZimLogo from "./ZimLogo";

const navLinks = [
  { label: "Rooms", href: "/#suites" },
  { label: "Near Algonquin", href: "/algonquin-student-rentals-ottawa" },
  { label: "Baseline Station", href: "/student-rentals-nepean-baseline-station" },
  { label: "For Parents", href: "/parents-student-housing-ottawa" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    menuToggle.current?.focus({ preventScroll: true });
    setOpen(false);
  }

  useEffect(() => {
    const updateHeaderState = () => {
      setScrolled(window.scrollY > 20 || Boolean(window.location.hash));
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    window.addEventListener("hashchange", updateHeaderState);
    return () => {
      window.removeEventListener("scroll", updateHeaderState);
      window.removeEventListener("hashchange", updateHeaderState);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#07111b]/86 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_40px_rgba(0,0,0,0.18)]"
            : "bg-transparent"
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[8px] focus:bg-[#c8f535] focus:px-4 focus:py-2 focus:text-[13px] focus:font-extrabold focus:text-[#07111b]"
        >
          Skip to main content
        </a>
        <div
          inert={scrolled}
          className={`overflow-hidden transition-all duration-300 ${scrolled ? "max-h-0" : "max-h-12"}`}
        >
          <ContactTrigger
            payload={{ roomType: "Book a tour" }}
            className="flex w-full items-center justify-center gap-2 bg-[#c8f535] py-2 text-center"
          >
            <span className="text-[12px] font-extrabold tracking-tight text-[#07111b]">
              Looking for a student room?
            </span>
            <span className="text-[12px] font-extrabold text-[#07111b] underline underline-offset-2">
              Book a showing →
            </span>
          </ContactTrigger>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            <Link
              href="/"
              className="group"
              aria-label="ZIM.ca home"
            >
              <ZimLogo />
            </Link>

            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-3 min-[820px]:gap-5 lg:gap-7">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-white/95 hover:text-white text-[13px] font-semibold transition-colors duration-150"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <CostCalculatorButton onOpen={() => setCalculatorOpen(true)} className="hidden md:inline-flex md:p-2 lg:px-3.5 items-center gap-2 rounded-[10px] border border-white/12 bg-white/[0.08] text-[12px] font-extrabold text-white/95 transition hover:border-[#c8f535]/45 hover:text-white" />
              <ContactTrigger
                payload={{
                  roomType: roomOptions.lowerSingle.interest,
                }}
                className="hidden items-center gap-2 rounded-[10px] border border-[#c8f535]/35 bg-[#c8f535]/12 px-3.5 py-2 text-[12px] font-extrabold text-[#c8f535] transition hover:bg-[#c8f535]/18 lg:inline-flex"
              >
                Rooms from $850
              </ContactTrigger>
              <ContactTrigger
                className="hidden md:inline-flex items-center px-[18px] py-[9px] bg-[#c8f535] text-[#07111b] text-[13px] font-extrabold rounded-[10px] hover:bg-[#d6fa57] transition-colors"
              >
                Book a Showing
              </ContactTrigger>
              <button
                onClick={() => setOpen(!open)}
                className="md:hidden p-2 text-white/60 hover:text-white transition-colors"
                ref={menuToggle}
                aria-label="Toggle menu"
                aria-expanded={open}
              >
                {open ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Mobile drawer */}
          {open && (
            <div className="md:hidden bg-[#07111b]/95 backdrop-blur-xl py-4 border-t border-white/[0.08] flex flex-col gap-1">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-2.5 text-white/95 hover:text-white text-sm font-medium transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <CostCalculatorButton
                onOpen={() => { closeMenu(); setCalculatorOpen(true); }}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-[10px] border border-white/[0.1] py-2.5 text-sm font-extrabold text-white/95 transition hover:text-white"
              />
              <ContactTrigger
                onOpen={closeMenu}
                className="mt-3 py-2.5 bg-[#c8f535] text-[#07111b] text-sm font-extrabold rounded-[10px] text-center"
              >
                Book a Showing
              </ContactTrigger>
              <ContactTrigger
                onOpen={closeMenu}
                payload={{
                  roomType: roomOptions.lowerSingle.interest,
                }}
                className="py-2.5 text-center text-sm font-extrabold text-[#c8f535]"
              >
                Rooms from $850/month
              </ContactTrigger>
            </div>
          )}
        </div>
      </header>
      <CalculatorDialog open={calculatorOpen} onClose={() => setCalculatorOpen(false)} />
    </>
  );
}
