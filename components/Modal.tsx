"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  className: string;
  children: ReactNode;
};

export default function Modal({ open, onClose, labelledBy, className, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const dialog = ref.current!;
    const opener = document.activeElement;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector("form")?.scrollTo(0, 0);

    return () => {
      dialog.close();
      root.style.overflow = previous;
      if (opener instanceof HTMLElement && opener.isConnected && opener.getClientRects().length) {
        opener.focus({ preventScroll: true });
      } else {
        const fallback = Array.from(document.querySelectorAll<HTMLElement>(
          'header button[aria-expanded], header button[aria-label="Open student cost calculator"], header a[aria-label="ZIM.ca home"]'
        )).find(element => element.getClientRects().length);
        fallback?.focus({ preventScroll: true });
      }
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      aria-modal="true"
      className={className}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
          "button, input, select, textarea, a[href], [tabindex]"
        )).filter(el => el.tabIndex >= 0 && !el.matches(":disabled") && el.getClientRects().length);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (document.activeElement === (event.shiftKey ? first : last) ||
            document.activeElement === event.currentTarget) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
        }
      }}
    >
      {children}
    </dialog>
  );
}
