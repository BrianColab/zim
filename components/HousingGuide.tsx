import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import ContactDrawer from "./ContactDrawer";
import ContactTrigger from "./ContactTrigger";
import HomeSection from "./HomeSection";

export const guideLink = "font-bold underline decoration-[#849b22] decoration-2 underline-offset-4 hover:text-[#60710f]";

export function GuideItem({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <article id={id} className="scroll-mt-24 border-t border-[#07111b]/20 pt-4">
      <h3 className="mb-2 font-heading text-[clamp(1.3rem,3vw,1.5rem)] font-bold leading-tight tracking-tight">{title}</h3>
      <div className="space-y-3 leading-relaxed text-[#07111b]/85 lg:text-[17px]">{children}</div>
    </article>
  );
}

type GuideProps = {
  label: string;
  title: string;
  intro: string;
  children: ReactNode;
  faqs?: { question: string; answer: string }[];
  roomsId?: string;
};

export default function HousingGuide({ label, title, intro, children, faqs, roomsId }: GuideProps) {
  const source = `Sent from the “${title}” page (${label})`;
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="text-[#07111b] [&_h2]:text-[clamp(1.875rem,4.6vw,2.75rem)]">
        <section className="relative isolate bg-[#07111b] text-white">
          <Image src="/images/main.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover object-center" />
          <div className="absolute inset-0 -z-10 bg-[#07111b]/75 md:bg-transparent md:bg-[linear-gradient(90deg,#07111bf7,rgba(7,17,27,.82)_48%,rgba(7,17,27,.22)),linear-gradient(#07111ba6,transparent_45%)]" />
          <div className="mx-auto max-w-7xl px-4 pb-10 pt-36 sm:px-6 lg:px-8 lg:pb-16 lg:pt-44">
            <p className="section-kicker text-[#c8f535]">{label}</p>
            <h1 className="mt-4 max-w-[21ch] text-balance font-heading text-[clamp(2.25rem,6.2vw,3.625rem)] font-extrabold leading-[1.07] tracking-[-0.04em]">{title}</h1>
            <p className="mt-4 max-w-xl text-pretty leading-relaxed text-white/95 lg:text-[17px]">{intro}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-extrabold">
              <ContactTrigger payload={{ roomType: "Book a tour", lease: source }} className="rounded-lg bg-[#c8f535] px-4 py-3.5 text-[#07111b] hover:bg-[#d6fa57]">Book a Showing →</ContactTrigger>
              <ContactTrigger payload={{ roomType: "General question", lease: source }} className="rounded-lg border border-white/50 bg-[#07111b]/40 px-4 py-3.5 hover:border-[#c8f535]">Ask a Question</ContactTrigger>
            </div>
          </div>
        </section>
        {children}
        {roomsId && (
          <div id={roomsId} className="scroll-mt-[72px] bg-[#07111b] text-white">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-7 sm:px-6 lg:px-8">
              <p className="font-heading text-xl font-bold lg:text-2xl">Furnished rooms from $850/month</p>
              <Link className="font-bold text-[#c8f535] hover:underline" href="/#suites">Compare rooms and prices →</Link>
            </div>
          </div>
        )}
        {faqs && (
          <HomeSection id="faq" tone="white" eyebrow={label} title="Frequently asked questions">
            <div className="divide-y divide-[#07111b]/15 border-y border-[#07111b]/15">
              {faqs.map(({ question, answer }) => (
                <details key={question} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-heading text-lg font-bold hover:underline [&::-webkit-details-marker]:hidden">
                    {question}<span aria-hidden="true" className="text-2xl text-[#60710f] group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-3xl pb-5 leading-relaxed lg:text-[17px]">{answer}</p>
                </details>
              ))}
            </div>
          </HomeSection>
        )}
      </main>
      <Footer />
      <ContactDrawer />
    </>
  );
}
