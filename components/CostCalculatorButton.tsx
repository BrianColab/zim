"use client";

import { useId } from "react";
import IncludedValueCalculator from "./IncludedValueCalculator";
import Modal from "./Modal";

export default function CostCalculatorButton({ className, onOpen }: {
  className: string;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={(event) => {
        event.currentTarget.focus({ preventScroll: true });
        onOpen();
      }}
      aria-haspopup="dialog"
      className={className}
      aria-label="Open student cost calculator"
    >
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        aria-hidden="true"
      >
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 7h8M8 11h2M12 11h2M16 11h.01M8 15h2M12 15h2M16 15h.01" />
      </svg>
      <span className="md:sr-only lg:not-sr-only">Calculator</span>
    </button>
  );
}

export function CalculatorDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const titleId = useId();
  return (
    <Modal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-1.5rem)] w-[min(580px,calc(100vw-1.5rem))] max-w-none overflow-y-auto overscroll-contain rounded-2xl bg-white p-4 text-[#07111b] shadow-lg backdrop:bg-[#07111b]/65 sm:px-7 sm:py-5"
    >
      <div className="flex items-start justify-between gap-2">
        <h2 id={titleId} className="text-balance font-heading text-[26px] font-extrabold leading-tight tracking-[-0.04em] sm:text-[28px]">
          Compare your monthly rent
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="-mr-1 -mt-1 flex size-10 shrink-0 items-center justify-center rounded-full bg-[#07111b]/5 hover:bg-[#07111b]/10"
          aria-label="Close student cost calculator"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
      <p className="mt-1 text-sm leading-5 text-[#07111b]/75">
        See what all-inclusive living could mean for your budget.
      </p>
      <IncludedValueCalculator onContactOpen={onClose} />
    </Modal>
  );
}
