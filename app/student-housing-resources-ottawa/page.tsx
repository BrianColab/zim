import type { Metadata } from "next";
import Link from "next/link";
import HousingGuide, { GuideItem, guideLink } from "@/components/HousingGuide";
import HomeSection from "@/components/HomeSection";

const canonicalUrl = "https://www.zim.ca/student-housing-resources-ottawa";
const pageTitle =
  "Ottawa Student Rentals Guide | Rooms Near Algonquin & Baseline | ZIM.ca";
const pageDescription =
  "Find furnished student rooms for rent in Ottawa near Algonquin College, Baseline Station and Nepean. Compare housing costs, September rentals, parent guides and international student housing resources.";

const resourceCards = [
  {
    title: "Student Rentals Near Algonquin College",
    href: "/algonquin-student-rentals-ottawa",
  },
  {
    title: "Student Rooms Near Baseline Station",
    href: "/student-rentals-nepean-baseline-station",
  },
  {
    title: "Student Housing Information for Parents",
    href: "/parents-student-housing-ottawa",
  },
  {
    title: "International Student Housing in Ottawa",
    href: "/international-student-housing-ottawa",
  },
  {
    title: "Algonquin College Off-Campus Housing Guide",
    href: "/algonquin-college-off-campus-housing-guide",
  },
  {
    title: "Ottawa Student Housing Cost Guide",
    href: "/ottawa-student-housing-cost-guide",
  },
  {
    title: "September Student Rentals in Ottawa",
    href: "/september-student-rentals-ottawa",
  },
  {
    title: "Furnished Student Room vs Apartment",
    href: "/furnished-student-room-vs-apartment-ottawa",
  },
];

export const metadata: Metadata = {
  title: {
    absolute: pageTitle,
  },
  description: pageDescription,
  keywords: [
    "Ottawa student housing resources",
    "Ottawa student rentals",
    "Algonquin College off-campus housing",
    "student rentals near Algonquin College",
    "furnished student rooms Ottawa",
    "student rooms near Baseline Station",
    "Nepean student rentals",
    "international student housing Ottawa",
    "September student rentals Ottawa",
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: canonicalUrl,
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

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: "Ottawa Student Housing Resources",
      description: pageDescription,
      isPartOf: {
        "@id": "https://www.zim.ca/#website",
      },
      about: [
        "Ottawa student rentals",
        "Algonquin College off-campus housing",
        "furnished student rooms Ottawa",
        "Nepean student rentals",
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.zim.ca/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Ottawa Student Housing Resources",
          item: canonicalUrl,
        },
      ],
    },
  ],
};

export default function StudentHousingResourcesOttawaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <HousingGuide
        label="Ottawa, Ontario"
        title="Student housing resources"
        intro="Explore the neighbourhood, compare rental costs or plan your first day at ZIM.ca."
      >
        <HomeSection tone="cream" eyebrow="Guides for students and parents" title="Find a guide">
          <div className="grid gap-8 md:grid-cols-2 lg:gap-x-16">
            {["Location and student life", "Budgets and housing options"].map((title, index) => (
              <GuideItem title={title} key={title}>
                <ul className="divide-y divide-[#07111b]/15">
                  {resourceCards.slice(index * 4, index * 4 + 4).map(card => (
                    <li key={card.href}>
                      <Link className="flex items-center justify-between gap-4 py-3 font-semibold hover:underline" href={card.href}>
                        {card.title}<span aria-hidden="true" className="text-[#60710f]">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </GuideItem>
            ))}
          </div>
        </HomeSection>
        <HomeSection tone="white" eyebrow="Next steps" title="Getting ready to move">
          <p className="leading-relaxed lg:text-[17px]">
            Read the <Link className={guideLink} href="/resources">resident guides</Link> for packing and shared living tips, or browse the <Link className={guideLink} href="/blog">student housing articles</Link>.
          </p>
        </HomeSection>
      </HousingGuide>
    </>
  );
}
