import { featuredLayouts } from "./properties";

// The contact endpoint uses the original Unit A/B interest identifiers.
function option(floor: string, occupancy: "single" | "pair", interest: string) {
  const layout = featuredLayouts.find(item => item.floor === floor)!;
  const price = layout.rates[occupancy];
  const label = `${floor} · ${occupancy === "pair" ? "Pair" : "Single"}`;
  const units = layout.units.map(unit => unit.number).join(" or ");
  return { floor, occupancy, interest, price, label, units };
}

export const roomOptions = {
  lowerSingle: option("Semi-Basement", "single", "Unit B single occupancy"),
  upperSingle: option("Upper Floor", "single", "Unit A private room"),
  lowerPair: option("Semi-Basement", "pair", "Unit B pair room - 2 friends"),
  upperPair: option("Upper Floor", "pair", "Unit A pair room - 2 friends"),
};

export const rooms = Object.values(roomOptions);
