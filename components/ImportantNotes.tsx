import HomeSection from "./HomeSection";

const benefits = [
  ["Furnished bedrooms", "A bed, mattress, desk and office chair in each bedroom."],
  ["Utilities and internet", "Heating, electricity, water, central air conditioning and gigabit internet."],
  ["Shared spaces", "A kitchen with appliances, dining and living areas, plus an in-unit washer and dryer."],
];

export default function ImportantNotes() {
  return (
    <HomeSection id="amenities" tone="white" eyebrow="Monthly rent" title="What’s Included">
      <div id="student-rentals-from-850" className="grid scroll-mt-24 gap-5 md:grid-cols-3 lg:gap-10">
        {benefits.map(([title, copy]) => (
          <div key={title} className="border-t border-[#07111b]/15 pt-4">
            <h3 className="mb-2 font-heading text-xl font-bold">{title}</h3>
            <p className="leading-relaxed text-[#07111b]/80">{copy}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-4 rounded-xl bg-[#f5f1e8] p-5 md:grid-cols-[1fr_2fr]">
        <p><strong>Optional parking</strong><br />$80/month extra</p>
        <p className="leading-relaxed">Students of all backgrounds, gender identities and orientations are welcome. Residents share chores, keep common areas clean and respect quiet hours.</p>
      </div>
    </HomeSection>
  );
}
