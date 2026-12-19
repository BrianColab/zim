"use client";

import { useState } from "react";
import { roomOptions } from "@/data/roomOptions";
import ContactTrigger from "./ContactTrigger";

const examples = { Rent: "850", Utilities: "80", Internet: "45", Laundry: "15" };
const expenses = Object.keys(examples) as (keyof typeof examples)[];
const money = new Intl.NumberFormat("en-CA", {
  style: "currency", currency: "CAD", minimumFractionDigits: 0, maximumFractionDigits: 2,
});

const withCents = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" });

function dollars(cents: number) {
  return (cents % 100 ? withCents : money).format(cents / 100);
}

export default function IncludedValueCalculator({ onContactOpen }: { onContactOpen: () => void }) {
  const [pair, setPair] = useState(false);
  const [upper, setUpper] = useState(false);
  const [amounts, setAmounts] = useState(examples);
  const options = pair
    ? [roomOptions.lowerPair, roomOptions.upperPair]
    : [roomOptions.lowerSingle, roomOptions.upperSingle];
  const room = options[upper ? 1 : 0];

  // Compare whole rooms in cents so matching decimal amounts cancel exactly.
  const rent = Number(room.price.slice(1)) * 100;
  const incomplete = expenses.some(key => amounts[key] === "");
  const other = expenses.reduce((sum, key) => sum + Math.round(Number(amounts[key]) * 100), 0);
  const difference = other - rent;
  const monthly = dollars(Math.abs(difference));
  const annual = dollars(Math.abs(difference) * 12);

  return (
    <>
      <div role="group" aria-label="Occupancy" className="mt-3 grid grid-cols-2 rounded-lg bg-[#07111b]/[0.06] p-1">
        {["Single", "Pair"].map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={pair === Boolean(index)}
            onClick={() => setPair(Boolean(index))}
            className="min-h-9 rounded-md text-sm font-bold aria-pressed:bg-[#07111b] aria-pressed:text-[#c8f535]"
          >
            {label}
          </button>
        ))}
      </div>

      <div role="group" aria-label="Room and monthly rent" className="mt-2 grid grid-cols-2 gap-2">
        {options.map((option, index) => (
          <button
            type="button"
            key={option.floor}
            aria-pressed={room === option}
            onClick={() => setUpper(Boolean(index))}
            className="rounded-lg border border-[#07111b]/20 py-1.5 text-[13px] leading-5 hover:border-[#07111b]/60 aria-pressed:border-[#799619] aria-pressed:bg-[#c8f535]/20 sm:text-sm"
          >
            <span className="block font-bold">{option.floor}</span>
            {dollars(Number(option.price.slice(1)) * 100)}/month
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-xs leading-4 text-[#07111b]/75">
        {pair ? "Whole-room prices for two friends applying together." : "Prices are for one person in a single room."}
      </p>

      <table aria-label="Monthly rent comparison in Canadian dollars" className="mt-2 w-full table-fixed text-right text-[13px] tabular-nums sm:text-sm">
        <thead className="text-xs text-[#07111b]/75 sm:text-[13px]">
          <tr className="border-b border-[#07111b]/15">
            <th scope="col" className="w-[35%] py-1.5 text-left">Monthly expenses</th>
            <th scope="col" className="w-[36%] text-center">Other rental</th>
            <th scope="col">ZIM.ca</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map(key => (
            <tr key={key}>
              <th scope="row" className="text-left font-medium">{key}</th>
              <td className="py-0.5">
                <label className="mx-auto flex min-h-9 max-w-28 items-center rounded-md border border-[#07111b]/20 px-2 focus-within:outline-2 focus-within:outline-[#60710f]">
                  <span aria-hidden="true" className="text-[#07111b]/65">$</span>
                  <input
                    aria-label={`Other rental monthly ${key.toLowerCase()} in dollars`}
                    inputMode="decimal"
                    autoComplete="off"
                    value={amounts[key]}
                    onFocus={event => event.target.select()}
                    onChange={event => {
                      const value = event.target.value.replace(",", ".");
                      if (/^\d{0,8}(?:\.\d{0,2})?$/.test(value)) {
                        setAmounts({ ...amounts, [key]: value === "." ? "0." : value });
                      }
                    }}
                    onBlur={() => {
                      if (amounts[key]) setAmounts({ ...amounts, [key]: String(Number(amounts[key])) });
                    }}
                    className="h-9 w-full min-w-0 text-right text-base outline-none sm:h-8"
                  />
                </label>
              </td>
              <td className="font-semibold">
                {key === "Rent" ? dollars(rent) : (
                  <span className="inline-flex items-center gap-1">
                    <span aria-hidden="true" className="text-[#60710f]">✓</span>Included
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot className="border-t border-[#07111b]/20 font-extrabold">
          <tr>
            <th scope="row" className="py-2 text-left">Monthly total</th>
            <td className="text-center [overflow-wrap:anywhere]">{incomplete ? "—" : dollars(other)}</td>
            <td>{dollars(rent)}</td>
          </tr>
        </tfoot>
      </table>
      <p className="text-xs leading-4 text-[#07111b]/75">Furniture is also included at ZIM.ca.</p>

      <div className="mt-3 rounded-lg bg-[#07111b] px-3 py-3 text-center text-white">
        <div role="status" aria-atomic="true">
          <p className="font-heading text-lg font-extrabold leading-tight tracking-tight sm:text-xl">
            {incomplete ? "Enter an amount or 0 for each expense." : difference > 0 ? (
              <>You could save <span className="text-[#c8f535]">{monthly}/month</span></>
            ) : difference < 0 ? (
              <>The other rental costs {monthly} less per month.</>
            ) : "Both options have the same monthly cost."}
          </p>
          {!incomplete && difference !== 0 && <p className="mt-1 text-sm leading-4">That’s {annual}{difference < 0 ? " less" : ""} per year.</p>}
        </div>
        <p className="mt-1 text-xs leading-4 text-white/80">Based on your entries. Starting amounts are examples.</p>
      </div>

      <ContactTrigger
        payload={{ roomType: room.interest }}
        onOpen={onContactOpen}
        className="mt-3 min-h-11 w-full rounded-lg bg-[#c8f535] text-sm font-extrabold hover:bg-[#d6fa57]"
      >
        Check Availability →
      </ContactTrigger>
    </>
  );
}
