"use client";

import Image from "next/image";
import { useState } from "react";
import { shoppingHubs, type ShoppingHub } from "@/data/shoppingHubs";
import HomeSection from "./HomeSection";
import RouteDialog from "./RouteDialog";

// Some source files include wide transparent margins.
const logos: [string, string, number?][] = [
  ["Walmart", "walmart.svg"], ["FreshCo", "freshco.svg"],
  ["Metro", "metro.svg"], ["Rexall", "rexall.png"],
  ["Shoppers Drug Mart", "shoppers-drug-mart.svg", 1.2], ["Dollarama", "dollarama.svg", 1.2],
  ["BMO", "bmo.svg"], ["TD Bank", "td.svg"],
];

export default function ShoppingHubs() {
  const [selected, setSelected] = useState<ShoppingHub | null>(null);
  return (
    <HomeSection id="location" tone="cream" eyebrow="Shopping and services" title="Nearby Essentials">
      <div className="grid gap-x-7 md:grid-cols-2 lg:grid-cols-3">
        {shoppingHubs.map(hub => (
          <div key={hub.id} className="flex items-center justify-between gap-3 border-t border-[#07111b]/15 py-4">
            <div>
              <h3 className="font-heading text-lg font-bold leading-tight">{hub.name}</h3>
              <p className="mt-1 text-sm text-[#07111b]/75">{hub.address}</p>
            </div>
            <button type="button" aria-haspopup="dialog" onClick={() => setSelected(hub)}
              className="min-h-11 shrink-0 rounded-lg bg-[#07111b] px-3 text-sm font-bold text-white hover:text-[#c8f535]">
              View map<span className="sr-only"> for {hub.name}</span>
            </button>
          </div>
        ))}
      </div>
      <ul className="mt-5 grid grid-cols-4 gap-3 rounded-xl bg-white p-4 lg:grid-cols-8">
        {logos.map(([label, file, scale]) => (
          <li key={file} className="flex h-10 min-w-0 items-center justify-center overflow-hidden">
            <Image unoptimized src={`/logos/${file}`} alt={label} style={scale ? { scale, height: "auto" } : undefined} width={106} height={44} className="h-10 w-full max-w-24 object-contain" />
          </li>
        ))}
      </ul>
      {selected && <RouteDialog title={selected.name} destination={selected.mapLabel} onClose={() => setSelected(null)} />}
    </HomeSection>
  );
}
