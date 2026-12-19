export interface Property {
  id: number;
  image: string;
  imageAlt: string;
  imageDouble?: string;
  address: string;
  priceLabel: string;
  occupancy: string;
  baths: string;
  availability: string;
  title: string;
  description: string;
  details: string[];
}

const included = [
  {
    labels: ["Fully furnished"],
    detail: "Bed, mattress, desk, and office chair included",
  },
  {
    labels: ["Utilities included", "Gigabit internet", "Laundry included", "Central A/C"],
    detail: "Hydro, water, heat, central A/C, gigabit internet, and laundry included",
  },
];

const singlePolicy = "ZIM.ca does not place a second student into a room booked as single";

const upperRates = { single: "$900", pair: "$1200" };
const lowerRates = { single: "$850", pair: "$1000" };
const upperSetup = "Pair rooms can be set up with single beds or bunk beds";

export const featuredLayouts = [
  {
    units: [
      { id: 3, number: "1658A", availability: "Rooms available" },
      { id: 1, number: "1660A", availability: "Rooms available" },
    ],
    floor: "Upper Floor",
    included,
    singlePolicy,
    image: "/images/11-1660 Baseline Ottawa Ontario _0017.jpg",
    imageDouble: "/images/UnitA Double.jpg",
    imageAlt: "Furnished student bedroom on the upper floor",
    rates: upperRates,
    pairSetup: upperSetup,
    occupancy: "Single room or two-friend pair",
    baths: "6 bedrooms / 2.5 bathrooms",
    description:
      "All-inclusive furnished room with internet, located on the upper floor.",
    details: [
      "Single rooms are rented to one student only",
      "Pair room option is only for 2 friends applying together",
      singlePolicy,
      upperSetup,
      ...included.map((item) => item.detail),
    ],
  },
  {
    units: [
      { id: 4, number: "1658B", availability: "Rooms available" },
      { id: 2, number: "1660B", availability: "Rooms available" },
    ],
    floor: "Semi-Basement",
    included,
    singlePolicy,
    image: "/images/UnitB Single.jpg",
    imageDouble: "/images/Unit B Double.jpg",
    imageAlt: "Furnished student room in the semi-basement",
    rates: lowerRates,
    occupancy: "Single room or two-friend pair",
    baths: "5 bedrooms / 2 bathrooms",
    description:
      "All-inclusive furnished room in the semi-basement with single or two-friend pair options.",
    details: [
      `Single occupancy: ${lowerRates.single} per month`,
      `Pair room: ${lowerRates.pair} per month for 2 friends applying together`,
      singlePolicy,
      ...included.map((item) => item.detail),
    ],
  },
];

// Keep individual listings in their original order for pages using PropertyCard.
export const properties: Property[] = featuredLayouts.flatMap((layout) =>
  layout.units.map(({ id, number, availability }) => {
    const street = `${number.slice(0, -1)} Baseline Road`;
    const bedroom = layout.floor === "Upper Floor" ? "bedroom" : "room";
    return {
      id,
      title: `Unit ${number}`,
      availability,
      address: `${number} - ${street}`,
      image: layout.image,
      imageDouble: layout.imageDouble,
      imageAlt: `Furnished student ${bedroom} in unit ${number} at ${street} in Ottawa`,
      description: `${layout.description.slice(0, -1)} at ${street}.`,
      priceLabel: `${layout.rates.single} single / ${layout.rates.pair} pair`,
      occupancy: layout.occupancy,
      baths: layout.baths,
      details: layout.details,
    };
  }),
).sort((a, b) => a.id - b.id);
