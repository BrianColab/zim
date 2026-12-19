import type { Metadata } from "next";
import Link from "next/link";
import HousingGuide, { GuideItem, guideLink } from "@/components/HousingGuide";
import HomeSection from "@/components/HomeSection";
import { algonquinRentalFaqs } from "@/data/algonquinRentalFaqs";

export const metadata: Metadata = {
  title: {
    absolute:
      "Student Rentals Near Algonquin College | ZIM.ca",
  },
  description:
    "Furnished all-inclusive rooms near Algonquin College, Nepean. From $850/month — utilities, internet, laundry, and furniture included.",
  keywords: [
    "student rentals near Algonquin College",
    "Algonquin College off-campus housing",
    "furnished student rooms near Algonquin College",
    "Ottawa student rentals near Algonquin",
    "Nepean student rentals",
    "student rooms near Baseline Station",
  ],
  alternates: {
    canonical: "https://www.zim.ca/algonquin-student-rentals-ottawa",
  },
  openGraph: {
    title:
      "Student Rentals Near Algonquin College | ZIM.ca",
    description:
      "Furnished all-inclusive rooms near Algonquin College, Nepean. From $850/month — utilities, internet, laundry, and furniture included.",
    url: "https://www.zim.ca/algonquin-student-rentals-ottawa",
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
  "@id": "https://www.zim.ca/algonquin-student-rentals-ottawa#business",
  name: "ZIM.ca",
  sameAs: "https://www.zim.ca",
  url: "https://www.zim.ca/algonquin-student-rentals-ottawa",
  image: "https://www.zim.ca/images/og-zim-student-rentals.jpg",
  description:
    "Furnished all-inclusive student rooms near Algonquin College in Nepean, Ottawa.",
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
      name: "Student rentals near Algonquin College",
      serviceType: "Furnished student rooms / off-campus student rentals",
      areaServed: ["Ottawa", "Nepean"],
    },
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.zim.ca/algonquin-student-rentals-ottawa#faq",
  mainEntity: algonquinRentalFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function AlgonquinStudentRentalsPage() {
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
        label="Nepean, Ottawa"
        title="Student rooms near Algonquin College"
        intro="From 1658 and 1660 Baseline Road, you can walk to Algonquin College and pick up groceries at College Square on the way home."
        roomsId="available-rooms"
        faqs={algonquinRentalFaqs}
      >
        <HomeSection id="location" tone="cream" eyebrow="Campus & neighbourhood" title="Plan your trip to class">
          <div className="grid gap-7 md:grid-cols-2 lg:gap-x-16 lg:gap-y-9">
            <GuideItem title="Walking to campus">
              <p>Open the <Link className={guideLink} href="/#location-advantage">campus walking map</Link> and check the route to the building where your first class meets. Try the walk when you come for a showing.</p>
            </GuideItem>
            <GuideItem title="Cycling or taking the bus">
              <p>Compare cycling and transit for the same arrival time. If your trip includes a transfer, check <Link className={guideLink} href="/student-rentals-nepean-baseline-station">Baseline Station connections</Link> before you leave.</p>
            </GuideItem>
            <GuideItem title="Shopping near school">
              <p>College Square has groceries, restaurants and everyday essentials. Check the walking directions separately from the driving route when planning errands.</p>
            </GuideItem>
            <GuideItem title="Comparing locations">
              <p>The <Link className={guideLink} href="/algonquin-college-off-campus-housing-guide">off-campus housing guide</Link> covers what to look for when visiting a room, from study space to included costs.</p>
            </GuideItem>
          </div>
          <p className="mt-7"><Link className={guideLink} href="/#location-advantage">See routes from 1660 Baseline Road →</Link></p>
        </HomeSection>
      </HousingGuide>
    </>
  );
}
