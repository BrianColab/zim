import type { Metadata } from "next";
import Link from "next/link";
import HousingGuide, { GuideItem, guideLink } from "@/components/HousingGuide";
import HomeSection from "@/components/HomeSection";
import { internationalStudentFaqs } from "@/data/internationalStudentFaqs";

export const metadata: Metadata = {
  title: {
    absolute:
      "International Student Housing Ottawa | ZIM.ca",
  },
  description:
    "Furnished all-inclusive student rooms in Ottawa for international students. Near Algonquin College with 12-month leases. From $850/month.",
  keywords: [
    "international student housing Ottawa",
    "furnished student rooms Ottawa",
    "Ottawa student rentals",
    "student housing near Algonquin College",
    "all-inclusive student rooms Ottawa",
    "move-in ready student rooms Ottawa",
  ],
  alternates: {
    canonical: "https://www.zim.ca/international-student-housing-ottawa",
  },
  openGraph: {
    title:
      "International Student Housing Ottawa | ZIM.ca",
    description:
      "Furnished all-inclusive student rooms in Nepean near Algonquin College, Baseline Station and College Square.",
    url: "https://www.zim.ca/international-student-housing-ottawa",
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
  "@id": "https://www.zim.ca/international-student-housing-ottawa#business",
  name: "ZIM.ca",
  sameAs: "https://www.zim.ca",
  url: "https://www.zim.ca/international-student-housing-ottawa",
  image: "https://www.zim.ca/images/og-zim-student-rentals.jpg",
  description:
    "Furnished all-inclusive student rooms in Nepean, Ottawa near Algonquin College, Baseline Station, and College Square.",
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
      name: "International student housing Ottawa",
      serviceType: "Furnished student rooms / off-campus student rentals",
      areaServed: ["Ottawa", "Nepean"],
    },
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.zim.ca/international-student-housing-ottawa#faq",
  mainEntity: internationalStudentFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function InternationalStudentHousingOttawaPage() {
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
        label="International students"
        title="Moving to Ottawa for school?"
        intro="Modern Host manages our furnished rooms near Algonquin College. If you’re arranging housing from abroad, use Ask a Question to check move-in dates before you travel."
        roomsId="student-rooms"
        faqs={internationalStudentFaqs}
      >
        <HomeSection tone="cream" eyebrow="Before you arrive" title="Planning your move to Ottawa">
          <div className="grid gap-7 md:grid-cols-2 lg:gap-x-16 lg:gap-y-9">
            <GuideItem title="Lease and payments">
              <p>We offer only 12-month leases. Budget for first and last month’s rent. Credit checks are part of the application, and you don’t need proof of student enrolment.</p>
            </GuideItem>
            <GuideItem title="What’s in your room">
              <p>Your bed, mattress, desk and office chair are ready for you. Rent includes heat, electricity, water, central air conditioning, gigabit internet and in-unit laundry.</p>
            </GuideItem>
            <GuideItem title="What to pack">
              <p>Bring bedding, a pillow, towels, toiletries and everyday kitchen items. Use the <Link className={guideLink} href="/resources#move-in">move-in guide</Link> to plan your first day.</p>
            </GuideItem>
            <GuideItem title="Getting to class">
              <p>Find the <Link className={guideLink} href="/algonquin-student-rentals-ottawa">walking route to Algonquin College</Link> and check <Link className={guideLink} href="/student-rentals-nepean-baseline-station">transit near Baseline Station</Link> before you arrive. The residences are at 1658 and 1660 Baseline Road in Nepean.</p>
            </GuideItem>
          </div>
        </HomeSection>
      </HousingGuide>
    </>
  );
}
