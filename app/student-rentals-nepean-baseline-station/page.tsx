import type { Metadata } from "next";
import Link from "next/link";
import HousingGuide, { GuideItem, guideLink } from "@/components/HousingGuide";
import HomeSection from "@/components/HomeSection";
import { baselineStationFaqs } from "@/data/baselineStationFaqs";

export const metadata: Metadata = {
  title: {
    absolute:
      "Student Rentals Near Baseline Station, Nepean | ZIM.ca",
  },
  description:
    "Furnished all-inclusive student rooms in Nepean near Baseline Station. Close to OC Transpo, Algonquin College, and College Square. From $850/month.",
  keywords: [
    "student rentals near Baseline Station",
    "Nepean student rentals",
    "furnished student rooms in Nepean",
    "student rentals near College Square",
    "Ottawa student rentals",
    "student rooms near Algonquin College",
  ],
  alternates: {
    canonical: "https://www.zim.ca/student-rentals-nepean-baseline-station",
  },
  openGraph: {
    title:
      "Student Rentals Near Baseline Station, Nepean | ZIM.ca",
    description:
      "Furnished all-inclusive student rooms in Nepean near Baseline Station, College Square and Algonquin College. Rooms from $850/month with included essentials.",
    url: "https://www.zim.ca/student-rentals-nepean-baseline-station",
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
  "@id": "https://www.zim.ca/student-rentals-nepean-baseline-station#business",
  name: "ZIM.ca",
  sameAs: "https://www.zim.ca",
  url: "https://www.zim.ca/student-rentals-nepean-baseline-station",
  image: "https://www.zim.ca/images/og-zim-student-rentals.jpg",
  description:
    "Furnished all-inclusive student rooms near Baseline Station in Nepean, Ottawa.",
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
    { "@type": "Place", name: "Baseline Station" },
  ],
  makesOffer: {
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: "Student rentals near Baseline Station",
      serviceType: "Furnished student rooms / off-campus student rentals",
      areaServed: ["Ottawa", "Nepean"],
    },
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.zim.ca/student-rentals-nepean-baseline-station#faq",
  mainEntity: baselineStationFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function BaselineStationStudentRentalsPage() {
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
        title="Student rooms near Baseline Station"
        intro="Plan the trip from Baseline Road to class, work or the shops at College Square. Check the return journey too, especially if you have evening classes."
        roomsId="rooms"
        faqs={baselineStationFaqs}
      >
        <HomeSection tone="cream" eyebrow="OC Transpo & local routes" title="Getting around from Baseline Road">
          <div className="grid gap-7 md:grid-cols-2 lg:gap-x-16 lg:gap-y-9">
            <GuideItem title="Taking transit">
              <p>Use your class start time to compare OC Transpo departures and transfers. Check the stop and direction for your return trip before you leave campus.</p>
            </GuideItem>
            <GuideItem title="Getting to Algonquin">
              <p>For classes at <Link className={guideLink} href="/algonquin-student-rentals-ottawa">Algonquin College</Link>, compare transit with the walk from your residence. The <Link className={guideLink} href="/#location-advantage">campus map</Link> also includes cycling directions.</p>
            </GuideItem>
            <GuideItem title="Other Ottawa campuses">
              <p>For Carleton University, compare public transit with driving. For the University of Ottawa, check connections for the day you travel.</p>
            </GuideItem>
            <GuideItem title="Groceries and errands">
              <p>College Square is nearby for groceries and meals. For larger shopping trips, check the route to Merivale Road from your own address.</p>
            </GuideItem>
          </div>
          <p className="mt-7"><Link className={guideLink} href="/#location-advantage">See routes from 1660 Baseline Road →</Link></p>
        </HomeSection>
      </HousingGuide>
    </>
  );
}
