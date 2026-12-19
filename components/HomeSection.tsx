import type { ReactNode } from "react";

const tones = {
  navy: "bg-[#07111b] text-white",
  cream: "bg-[#f5f1e8] text-[#07111b]",
  white: "bg-white text-[#07111b]",
};

export default function HomeSection({ id, tone, eyebrow, title, children }: {
  id?: string;
  tone: keyof typeof tones;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`${tones[tone]} scroll-mt-[72px] py-10 lg:py-14`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className={`mb-2 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.15em] before:h-0.5 before:w-6 before:bg-current ${tone === "navy" ? "text-[#c8f535]" : "text-[#60710f]"}`}>
          {eyebrow}
        </p>
        <h2 className="mb-5 text-balance font-heading text-[clamp(2rem,5.5vw,3rem)] font-extrabold leading-[1.12] tracking-[-0.04em]">{title}</h2>
        {children}
      </div>
    </section>
  );
}
