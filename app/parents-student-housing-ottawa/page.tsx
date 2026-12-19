import type { Metadata } from "next";
import Link from "next/link";
import HousingGuide, { GuideItem, guideLink } from "@/components/HousingGuide";
import HomeSection from "@/components/HomeSection";
import { parentHousingFaqs } from "@/data/parentHousingFaqs";

export const metadata: Metadata = {
  title: {
    absolute:
      "Ottawa Student Housing for Parents | Near Algonquin College | ZIM.ca",
  },
  description:
    "Furnished all-inclusive student rooms in Nepean near Algonquin College. Helping parents compare off-campus housing options in Ottawa. From $850/month with utilities and internet included.",
  keywords: [
    "student housing for parents Ottawa",
    "Ottawa student rentals for parents",
    "student rooms near Algonquin College",
    "furnished student rooms Ottawa",
    "Algonquin College off-campus housing",
    "student housing near Baseline Station",
  ],
  alternates: {
    canonical: "https://www.zim.ca/parents-student-housing-ottawa",
  },
  openGraph: {
    title:
      "Ottawa Student Housing for Parents | Near Algonquin College | ZIM.ca",
    description:
      "Information for parents helping students compare furnished off-campus housing near Algonquin College, Baseline Station and College Square.",
    url: "https://www.zim.ca/parents-student-housing-ottawa",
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

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.zim.ca/parents-student-housing-ottawa#business",
  name: "ZIM.ca",
  sameAs: "https://www.zim.ca",
  url: "https://www.zim.ca/parents-student-housing-ottawa",
  image: "https://www.zim.ca/images/og-zim-student-rentals.jpg",
  description:
    "Furnished all-inclusive student rooms in Nepean, Ottawa for students near Algonquin College, Baseline Station, and College Square.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1658-1660 Baseline Road",
    addressLocality: "Ottawa",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  areaServed: [
    { "@type": "City", name: "Ottawa" },
    { "@type": "Place", name: "Nepean" },
    { "@type": "CollegeOrUniversity", name: "Algonquin College" },
  ],
  makesOffer: {
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: "Student housing for parents Ottawa",
      serviceType: "Furnished student rooms / off-campus student rentals",
      areaServed: ["Ottawa", "Nepean"],
    },
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.zim.ca/parents-student-housing-ottawa#faq",
  mainEntity: parentHousingFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function ParentsStudentHousingOttawaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HousingGuide
        label="For parents"
        title="A comfortable place to live and study."
        intro="At 1658 and 1660 Baseline Road in Ottawa, students have a furnished bedroom near Algonquin College and share a kitchen and living space with other residents."
        roomsId="student-rooms"
        faqs={parentHousingFaqs}
      >
        <HomeSection tone="cream" eyebrow="Planning together" title="What to expect at ZIM.ca">
          <div className="grid gap-7 md:grid-cols-2 lg:gap-x-16 lg:gap-y-9">
            <GuideItem title="A predictable monthly cost">
              <p>Rent covers heat, electricity, water, central air conditioning, gigabit internet and in-unit laundry. We offer only 12-month leases and require first and last month’s rent.</p>
            </GuideItem>
            <GuideItem title="A place to study">
              <p>Each bedroom has a bed, mattress, desk and office chair. Bring bedding and a pillow. A single room stays single, so your student won’t be assigned a roommate.</p>
            </GuideItem>
            <GuideItem title="Sharing with a friend">
              <p>Two friends can apply together for a pair room. The monthly price is for the whole room, $1,000 on the Semi-Basement level or $1,200 on the Upper Floor.</p>
            </GuideItem>
            <GuideItem title="Visiting with your student">
              <p>Use Book a Showing to suggest a date. While you’re here, try the <Link className={guideLink} href="/algonquin-student-rentals-ottawa">walk to campus</Link> or check connections at <Link className={guideLink} href="/student-rentals-nepean-baseline-station">Baseline Station</Link>.</p>
            </GuideItem>
          </div>
        </HomeSection>
      </HousingGuide>
    </>
  );
}
