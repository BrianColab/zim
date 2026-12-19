import Link from "next/link";
import WalkRouteButton from "./WalkRouteButton";
import HomeSection from "./HomeSection";
import { zimAddress } from "@/data/shoppingHubs";

const campuses = [
  { name: "Algonquin College", modes: ["Transit", "Cycling"] },
  { name: "Carleton University", modes: ["Transit", "Driving"] },
  { name: "University of Ottawa", modes: ["Transit"] },
  { name: "College Square", modes: ["Walking", "Driving"] },
];

export default function CommuteSnapshot() {
  return (
    <HomeSection id="location-advantage" tone="navy" eyebrow="Nepean, Ottawa" title="Campus & Neighbourhood">
      <div className="grid items-start gap-7 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="max-w-xl leading-relaxed text-white/90 lg:text-[17px]">
            From 1658–1660 Baseline Road, you’re near{" "}
            <Link className="underline underline-offset-4" href="/algonquin-student-rentals-ottawa">Algonquin College</Link>,{" "}
            <Link className="underline underline-offset-4" href="/student-rentals-nepean-baseline-station">Baseline Station</Link> and the shops at College Square.
            Check the route to your campus for the time your classes start.
          </p>
          <WalkRouteButton className="mt-5 inline-flex items-center gap-3 rounded-lg border border-white/25 px-4 py-3 text-left hover:border-[#c8f535]" />
          <p className="mt-3 text-sm text-white/75">Directions start at 1660 Baseline Road.</p>
        </div>
        <div className="divide-y divide-white/20 border-y border-white/20">
          {campuses.map(({ name, modes }) => (
            <div key={name} className="flex flex-wrap items-center justify-between gap-x-4 py-2">
              <h3 className="font-heading text-lg font-bold">{name}</h3>
              <div className="flex gap-4">
                {modes.map(mode => (
                  <a key={mode} target="_blank" rel="noopener noreferrer"
                    aria-label={`${mode} directions to ${name} in Google Maps`}
                    href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(zimAddress)}&destination=${encodeURIComponent(name + ", Ottawa, ON")}&travelmode=${mode === "Cycling" ? "bicycling" : mode.toLowerCase()}`}
                    className="inline-flex min-h-11 items-center text-sm font-bold text-[#c8f535] hover:underline">
                    {mode} ↗
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </HomeSection>
  );
}
