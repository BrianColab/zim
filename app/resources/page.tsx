import type { Metadata } from "next";
import Link from "next/link";
import HousingGuide, { GuideItem, guideLink } from "@/components/HousingGuide";
import HomeSection from "@/components/HomeSection";

export const metadata: Metadata = {
  title: "ZIM.ca Resident Guides — Move-In and Shared Living",
  description:
    "Move-in checklist, shared living guide, neighbourhood overview, and house rules for students renting at ZIM.ca in Nepean, Ottawa near Algonquin College.",
  alternates: {
    canonical: "/resources",
  },
  openGraph: {
    title: "Student Housing Resources in Ottawa | ZIM.ca",
    description:
      "Move-in checklist, shared living guide, neighbourhood overview, and house rules for ZIM.ca student rentals near Algonquin College in Nepean, Ottawa.",
    url: "https://www.zim.ca/resources",
    images: [
      {
        url: "/images/og-zim-student-rentals.jpg",
        width: 1200,
        height: 630,
        alt: "Students entering the ZIM.ca rental at 1658-1660 Baseline Road in Ottawa",
      },
    ],
  },
};

const guides = [
  {
    id: "move-in",
    title: "Move-In Guide",
    items: [
      "Bring bedding, towels, personal toiletries, and everyday kitchen items.",
      "Rooms include a bed, mattress, desk, and office chair.",
      "Hydro, water, heat, central A/C, gigabit internet, and laundry are included.",
      "Optional parking costs $80 per month, subject to availability.",
    ],
  },
  {
    id: "shared-living",
    title: "Shared Living Guide",
    items: [
      "Keep kitchens, bathrooms, laundry areas, and common spaces clean.",
      "Observe quiet hours and be mindful of study schedules.",
      "Share garbage disposal and common-area cleaning. Professional cleaning is not provided in shared spaces.",
      "No pets are accepted due to allergies.",
    ],
  },
  {
    id: "neighbourhood",
    title: "Neighbourhood Guide",
    items: [
      "Check nearby OC Transpo stops for your trip to campus.",
      "College Square, Baseline retail, and Merivale shopping are short trips away.",
      "Algonquin College is close for classes, campus services, and study space.",
      "Carleton University is reachable by transit or drive.",
    ],
  },
  {
    id: "faq",
    title: "FAQ & Rules",
    items: [
      "Single rooms are rented to one student only.",
      "Pair rooms are only for two friends applying together.",
      "ZIM.ca does not place a second student into a room already booked as single.",
      "Individual bedroom locks are not supplied as standard.",
      "Use the tenant maintenance reporting system for repairs.",
    ],
  },
];

export default function ResourcesPage() {
  return (
    <HousingGuide
      label="For residents"
      title="Moving in and living at ZIM.ca"
      intro="A quick guide to your first day and shared living at 1658 and 1660 Baseline Road in Nepean."
    >
      <HomeSection tone="cream" eyebrow="1658 & 1660 Baseline Road" title="Resident guides">
        <nav aria-label="Resident guides" className="mb-7 flex flex-wrap gap-x-6 gap-y-3">
          {guides.map(guide => (
            <a key={guide.id} href={"#" + guide.id} className={guideLink}>{guide.title}</a>
          ))}
        </nav>
        <div className="grid gap-8 md:grid-cols-2 lg:gap-x-16">
          {guides.map(guide => (
            <GuideItem key={guide.id} id={guide.id} title={guide.title}>
              <ul className="list-disc space-y-2 pl-5 marker:text-[#60710f]">
                {guide.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </GuideItem>
          ))}
        </div>
        <p className="mt-8"><Link className={guideLink} href="/student-housing-resources-ottawa">All student housing resources →</Link></p>
      </HomeSection>
    </HousingGuide>
  );
}
