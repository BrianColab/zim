import Image from "next/image";
import WalkRouteButton from "./WalkRouteButton";

// Keep the underline and checklist on the same responsive indent.
const collegeScale =
  "text-[clamp(1.625rem,7vw,2rem)] sm:text-[clamp(2rem,4.6vw,2.5rem)] lg:text-[clamp(2.5rem,3.6vw,3.25rem)]";

const actionClass =
  "inline-flex min-h-[78px] max-w-full items-center gap-3 rounded-[10px] border px-4 py-3 text-left transition";

export default function Hero() {
  return (
    <section className="relative flex min-h-[clamp(36rem,94svh,48rem)] flex-col overflow-hidden bg-[#07111b] lg:min-h-[clamp(38rem,84svh,52rem)]">
      <div className="absolute inset-0">
        <Image
          src="/images/main.jpg"
          alt="Students entering the ZIM.ca student rental at 1658-1660 Baseline Road in Ottawa"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-[62%_42%]"
        />
        <div className="absolute inset-0 bg-[#07111b]/18" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06101a]/88 via-[#07111b]/55 lg:via-[#07111b]/38 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#06101a]/44 via-transparent to-[#06101a]/72" />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pb-12 pt-[106px] sm:px-6 sm:pb-16 lg:px-8">
        {/* Split spare space equally above and below the copy, keeping the actions in place. */}
        <div className="flex max-w-2xl flex-1 flex-col after:grow-2">
          <div className="grow" />
          <h1 className="mt-3.5 font-heading text-[clamp(2.25rem,9.8vw,2.75rem)] font-extrabold text-white sm:text-[clamp(2.875rem,6.4vw,3.5rem)] lg:text-[clamp(3.5rem,5.3vw,4.75rem)]">
            <span className="mb-2 block translate-y-[calc(0.5rem+0.15em)] pl-[2em] leading-none">
              <span className="block text-[clamp(1.125rem,0.34em,1.5rem)] font-semibold leading-tight tracking-[-0.02em] text-white/90">
                Ottawa, Ontario
              </span>
            </span>{" "}
            <span className="block leading-[1.1] tracking-[-0.04em]">
              Student Rentals
            </span>{" "}
            <span className={`${collegeScale} mt-[calc(0.5rem-0.45em)] block font-bold leading-[1.25] tracking-[-0.03em]`}>
              <span className="font-sans text-[0.6em] font-medium tracking-normal">near</span>{" "}
              <span className="inline-block border-b-[3px] border-[#c8f535] lg:border-b-4">
                Algonquin College
              </span>
            </span>
          </h1>
          <ul className={`${collegeScale} mt-4 space-y-1 pl-[1.45em]`}>
            {["Fully furnished.", "All-inclusive.", "Close to campus."].map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-2.5 text-[1.0625rem] font-semibold leading-[1.35] text-white sm:text-xl"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="size-[1em] shrink-0 text-[#c8f535]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m1.5 10 5 5 12-11" />
                </svg>
                {benefit}
              </li>
            ))}
          </ul>
          <div className="mb-13 grow" />
          <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-stretch">
            <a
              href="#suites"
              className={`${actionClass} border-[#c8f535]/70 bg-[#c8f535] text-[#07111b] hover:bg-[#d6fa57]`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#07111b] text-[24px] font-black text-[#c8f535]">
                $
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] font-extrabold uppercase leading-4 tracking-[0.16em]">
                  All-inclusive rooms
                </span>
                <span className="mt-0.5 block font-heading text-2xl font-extrabold leading-7 tracking-[-0.025em]">
                  From $850/mo
                </span>
              </span>
            </a>

            <WalkRouteButton
              className={`${actionClass} border-white/25 bg-[#07111b]/60 text-white backdrop-blur-md hover:border-[#c8f535]/60 hover:bg-[#07111b]/80`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
