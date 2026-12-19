"use client";

import { useState } from "react";
import ContactTrigger from "./ContactTrigger";

export default function RoomBooking({ floor, units }: { floor: string; units: string[] }) {
  const [unit, setUnit] = useState("");
  const preference = unit ? `Unit ${unit}` : `No preference (${units.join(" or ")})`;

  return (
    <>
      <label className="flex min-h-12 items-center justify-between gap-2 border-t border-[#07111b]/10 text-sm font-semibold">
        <span>Preferred unit<span className="sr-only"> for {floor} rooms</span></span>
        <select
          value={unit}
          onChange={(event) => setUnit(event.target.value)}
          className="min-h-11 cursor-pointer bg-white text-base lg:text-sm font-medium text-[#07111b] focus-visible:outline-2"
        >
          <option value="">No preference</option>
          {units.map((number) => (
            <option key={number} value={number}>Unit {number}</option>
          ))}
        </select>
      </label>
      <ContactTrigger
        payload={{ roomType: "Book a tour", preference: `${floor} rooms, ${preference}` }}
        className="mt-2 min-h-12 w-full rounded-lg bg-[#c8f535] px-4 py-3 text-sm font-extrabold text-[#07111b] hover:bg-[#d6fa57] focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Book a Showing <span aria-hidden="true">→</span>
        <span className="sr-only"> for {unit ? `Unit ${unit}` : `${floor} rooms`}</span>
      </ContactTrigger>
    </>
  );
}
