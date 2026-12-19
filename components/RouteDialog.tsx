"use client";

import { useEffect, useId, useRef } from "react";
import { zimAddress } from "@/data/shoppingHubs";

export default function RouteDialog({ title, destination, onClose }: {
  title: string;
  destination: string;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useId();
  const origin = encodeURIComponent(zimAddress);
  const target = encodeURIComponent(destination);

  useEffect(() => {
    const panel = dialog.current!;
    const opener = document.activeElement;
    const { scrollX, scrollY } = window;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    panel.showModal();
    return () => {
      panel.close();
      root.style.overflow = overflow;
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
      window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
    };
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby={heading}
      onCancel={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      className="fixed inset-0 m-auto max-h-[92dvh] w-[min(40rem,92vw)] max-w-none overscroll-contain rounded-xl bg-[#f5f1e8] text-[#07111b] backdrop:bg-[#07111b]/75">
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2 id={heading} className="font-heading text-xl font-extrabold sm:text-2xl">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close map" className="size-11 shrink-0 rounded-full border border-[#07111b]/25 text-2xl">×</button>
        </div>
        <p className="mb-4 mt-1 text-sm">Walking directions from {zimAddress}</p>
        <iframe title={`Walking route to ${destination}`}
          src={`https://www.google.com/maps?output=embed&saddr=${origin}&daddr=${target}&dirflg=w`}
          className="h-[min(45dvh,22rem)] w-full rounded-lg border-0" />
        <a target="_blank" rel="noopener noreferrer"
          href={`https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${target}&travelmode=walking`}
          className="mt-4 block rounded-lg bg-[#c8f535] px-3 py-3 text-center text-sm font-extrabold">
          Open walking directions in Google Maps ↗
        </a>
      </div>
    </dialog>
  );
}
