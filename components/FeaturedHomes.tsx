import { featuredLayouts } from "@/data/properties";
import RoomBooking from "./RoomBooking";
import ScrollReveal from "./ScrollReveal";
import SplitRoomImage from "./SplitRoomImage";

type FeaturedRoom = (typeof featuredLayouts)[number];

function RoomCard({ room }: { room: FeaturedRoom }) {
  const units = room.units.map((unit) => unit.number);
  const sharedStatus = room.units.every((unit) => unit.availability === room.units[0].availability);

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#07111b]/10 bg-white shadow-sm">
      <SplitRoomImage
        featured
        singleSrc={room.image}
        doubleSrc={room.imageDouble}
        alt={room.imageAlt}
        availability={sharedStatus ? room.units[0].availability : undefined}
      />
      <div className="flex flex-1 flex-col p-5 md:p-4 lg:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="font-heading text-xl font-extrabold tracking-tight lg:text-2xl">
              {room.floor}{" "}<span className="block lg:inline">Rooms</span>
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#07111b]/75">{units.join(" & ")}</p>
          </div>
          <div className="text-right">
            <p className="font-heading text-[clamp(2rem,3vw,2.25rem)] font-extrabold leading-none tracking-tight">
              {room.rates.single}
              <span className="font-sans text-sm font-medium tracking-normal text-[#07111b]/70"> /month</span>
            </p>
            <p className="mt-1 text-[13px] font-medium">Single occupancy</p>
          </div>
        </div>
        {!sharedStatus && room.units.map((unit) => (
          <p key={unit.id} className="mt-1 text-sm">{unit.number} &middot; {unit.availability}</p>
        ))}
        <p className="mt-3 text-sm font-semibold">{room.baths.replace(" / ", " · ")}</p>
        <div className="my-3 border-y border-[#07111b]/10 py-2 lg:my-4 lg:py-3 text-[13px] leading-relaxed text-[#07111b]/75">
          <p>
            <strong className="text-sm text-[#07111b]">Pair room {room.rates.pair}/month</strong>
            {" "}for two friends applying together only.
          </p>
          <p className="mt-1">{room.singlePolicy}.</p>
        </div>
        <ul className="mb-3 grid grid-cols-2 gap-x-2 gap-y-1.5 text-[13px] font-medium lg:text-sm">
          {room.included.flatMap((item) => item.labels).map((label) => (
            <li key={label} className="flex items-center gap-1.5">
              <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-4 w-4 shrink-0 text-[#60710f]">
                <path d="m2 8 4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {label}
            </li>
          ))}
        </ul>
        <details className="group mt-auto border-t border-[#07111b]/10">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-sm font-bold hover:underline focus-visible:outline-2 [&::-webkit-details-marker]:hidden">
            View room details
            <svg aria-hidden="true" className="size-4 group-open:rotate-180" viewBox="0 0 16 16" fill="none">
              <path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="1.75" />
            </svg>
          </summary>
          <div className="space-y-2 pb-3 text-sm leading-relaxed text-[#07111b]/80">
            <p>{room.description}</p>
            {room.included.map(({ detail }) => <p key={detail}>{detail}.</p>)}
            {room.pairSetup && <p>{room.pairSetup}.</p>}
          </div>
        </details>
        <RoomBooking floor={room.floor} units={units} />
      </div>
    </article>
  );
}

export default function FeaturedHomes() {
  return (
    <section id="suites" className="scroll-mt-[72px] bg-[#f5f1e8] py-8 text-[#07111b] md:pt-6 lg:py-10">
      <ScrollReveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="section-kicker mb-2 text-[#60710f]">Ottawa student rentals</p>
        <h2 className="font-heading text-[clamp(2rem,5.5vw,3rem)] font-extrabold leading-tight tracking-[-0.04em]">
          Furnished Rooms
        </h2>
        <p className="mb-4 mt-1 font-heading lg:mb-6 text-[clamp(1.125rem,2.8vw,1.5rem)] font-semibold tracking-tight text-[#07111b]/75">
          1658–1660 Baseline Road
        </p>
        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {featuredLayouts.map((room) => <RoomCard key={room.floor} room={room} />)}
        </div>
      </ScrollReveal>
    </section>
  );
}
