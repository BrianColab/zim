import Image from "next/image";
import ContactTrigger from "./ContactTrigger";

export default function LandlordCTA() {
  return (
    <section id="book-a-showing" className="scroll-mt-[72px] bg-[#07111b] py-10 text-white lg:py-14">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-6 md:grid-cols-2 lg:gap-12 lg:px-8">
        <div>
          <h2 className="max-w-[18ch] text-balance font-heading text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.12] tracking-[-0.04em]">Interested in a room?</h2>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <ContactTrigger payload={{ roomType: "Book a tour" }} className="min-h-12 rounded-lg bg-[#c8f535] px-5 text-sm font-extrabold text-[#07111b] hover:bg-[#d6fa57]">Book a Showing →</ContactTrigger>
            <ContactTrigger payload={{ roomType: "General question" }} className="min-h-12 text-sm font-bold underline underline-offset-4 hover:text-[#c8f535]">Ask a Question</ContactTrigger>
          </div>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
          <Image src="/images/8-1660 Baseline Ottawa Ontario _0012.jpg" alt="Kitchen island beside the shared living area" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
