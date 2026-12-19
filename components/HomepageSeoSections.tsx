import { homepageFaqs } from "@/data/homepageFaqs";
import HomeSection from "./HomeSection";

export default function HomepageSeoSections() {
  return (
    <HomeSection id="faq" tone="white" eyebrow="For students and parents" title="Frequently Asked Questions">
      <div className="divide-y divide-[#07111b]/15 border-y border-[#07111b]/15">
        {homepageFaqs.map(({ question, answer }) => (
          <details key={question} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-heading text-lg font-bold hover:underline lg:text-xl [&::-webkit-details-marker]:hidden">
              {question}
              <span aria-hidden="true" className="text-2xl font-medium text-[#60710f]"><span className="group-open:hidden">+</span><span className="hidden group-open:inline">−</span></span>
            </summary>
            <p className="max-w-3xl pb-5 leading-relaxed text-[#07111b]/80">{answer}</p>
          </details>
        ))}
      </div>
    </HomeSection>
  );
}
