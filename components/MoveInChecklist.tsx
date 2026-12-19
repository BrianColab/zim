import HomeSection from "./HomeSection";

const includedItems = [
  "Bed and mattress",
  "Desk and office chair",
  "Gigabit internet",
  "Hydro, water, heat, and A/C",
  "In-unit laundry",
  "Kitchen appliances",
  "Shared dining space",
  "Household basics",
];

const bringItems = [
  "Bedding and pillow",
  "Towels and toiletries",
  "Clothes and hangers",
  "Laptop and school supplies",
  "Personal dishes or containers",
  "Government ID for paperwork",
];

export default function MoveInChecklist() {
  return (
    <HomeSection tone="cream" eyebrow="Move-in checklist" title="Moving In">
      <div className="grid gap-5 md:grid-cols-2">
        {[{ title: "We Provide", items: includedItems }, { title: "You Bring", items: bringItems }].map(({ title, items }) => (
          <div key={title} className="rounded-xl border border-[#07111b]/10 bg-white p-5 lg:p-7">
            <h3 className="mb-4 font-heading text-2xl font-bold tracking-tight">{title}</h3>
            <ul className="grid gap-2 lg:grid-cols-2">
              {items.map(item => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="font-bold text-[#60710f]">✓</span>{item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </HomeSection>
  );
}
