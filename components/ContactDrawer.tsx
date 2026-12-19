"use client";

import { useEffect, useRef, useState } from "react";
import Modal from "./Modal";
import { rooms } from "@/data/roomOptions";

type ContactPayload = {
  roomType?: string;
  moveIn?: string;
  lease?: string;
  preference?: string;
};

const interestOptions = [
  "Book a tour",
  "Availability",
  ...rooms.map(room => room.interest),
  "General question",
];

function todayIso() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

const timeoutMs = 15000;

export default function ContactDrawer() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(interestOptions[0]);
  const [moveIn, setMoveIn] = useState("");
  const [minMoveIn, setMinMoveIn] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "uncertain">("idle");
  const [context, setContext] = useState<ContactPayload>({});
  const inFlight = useRef(false);
  const success = useRef<HTMLDivElement>(null);
  const feedback = useRef<HTMLParagraphElement>(null);
  const selectedRoom = rooms.find(room => room.interest === interest);
  const failed = status === "error" || status === "uncertain";

  useEffect(() => {
    if (open && failed) feedback.current?.focus();
    if (open && status === "sent") success.current?.focus();
  }, [open, failed, status]);

  useEffect(() => {
    const openDrawer = (event: Event) => {
      const payload = (event as CustomEvent<ContactPayload>).detail;

      const today = todayIso();
      setMinMoveIn(today);
      if (!inFlight.current && !failed) {
        setContext(payload ?? {});
        setMoveIn(payload?.moveIn && payload.moveIn >= today ? payload.moveIn : "");
        setInterest(payload?.roomType && payload.roomType !== "Any room" ? payload.roomType : interestOptions[0]);
        setStatus("idle");
      }
      setOpen(true);
    };

    window.addEventListener("zim:open-contact", openDrawer);
    return () => window.removeEventListener("zim:open-contact", openDrawer);
  }, [failed]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || status === "sent") return;
    inFlight.current = true;
    setStatus("sending");

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), timeoutMs);
    // Keep the API's interest identifiers and send details outside the editable draft.
    const notes = [
      context.preference,
      context.lease,
      selectedRoom && `${selectedRoom.label} (${selectedRoom.units}), ${selectedRoom.price}/month`,
    ].filter(Boolean);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          name, email, phone, interest, moveIn, company,
          message: [message.trim(), ...notes].join("\n\n"),
        }),
      });
      if (!response.ok) {
        setStatus(response.status === 504 || response.status === 408 ? "uncertain" : "error");
        return;
      }
      const result = await response.json();
      if (result?.ok !== true) {
        setStatus("uncertain");
        return;
      }
      setStatus("sent");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setMoveIn("");
      setInterest(interestOptions[0]);
      setContext({});
    } catch {
      // A dropped response does not tell us whether the server accepted the request.
      setStatus("uncertain");
    } finally {
      window.clearTimeout(timer);
      inFlight.current = false;
    }
  }

  return (
    <Modal open={open} onClose={() => setOpen(false)} labelledBy="contact-title" className="contact-panel">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-black/[0.08] px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#60710f]">
              Contact ZIM.ca
            </p>
            <h2 id="contact-title" className="mt-1 font-heading text-[1.35rem] font-extrabold leading-tight text-zinc-950 sm:text-[1.65rem]">
              Book a showing or ask a question
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/[0.08] text-zinc-500 transition hover:border-black/[0.18] hover:text-zinc-950"
            aria-label="Close contact form"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <form
          className="flex-1 overflow-y-auto px-5 py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-6"
          onSubmit={handleSubmit}
        >
          {status === "sent" ? (
            <div ref={success} tabIndex={-1} role="status" className="rounded-[10px] border border-[#c8f535]/35 bg-[#c8f535]/18 p-5">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#c8f535] text-[#07111b]">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.4}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l5.25 5.25L19.5 6.75"
                  />
                </svg>
              </div>
              <h3 className="font-heading text-[1.75rem] font-extrabold leading-tight text-zinc-950">
                Thank you for your inquiry.
              </h3>
              <p className="mt-3 text-[13.5px] font-semibold leading-relaxed text-zinc-700">
                Your inquiry was submitted.
              </p>
              <div className="mt-5 grid gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                  }}
                  className="rounded-[10px] border border-black/[0.1] px-5 py-3 text-[13px] font-extrabold text-zinc-700 transition hover:border-black/[0.2] hover:text-zinc-950"
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <>
              <fieldset disabled={status === "sending"} className="grid min-w-0 gap-4">
                <label className="hidden">
                  Company
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>

                <label className="grid min-w-0 gap-2">
                  <span className="text-[12px] font-bold text-zinc-700">
                    Name
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="h-12 w-full min-w-0 rounded-[8px] border border-black/[0.1] bg-white px-4 text-base lg:text-[14px] font-medium text-zinc-950 outline-none transition focus:border-[#8ca80d]"
                    placeholder="Your name"
                  />
                </label>

                <label className="grid min-w-0 gap-2">
                  <span className="text-[12px] font-bold text-zinc-700">
                    Email
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-12 w-full min-w-0 rounded-[8px] border border-black/[0.1] bg-white px-4 text-base lg:text-[14px] font-medium text-zinc-950 outline-none transition focus:border-[#8ca80d]"
                    placeholder="Email address"
                  />
                </label>

                <label className="grid min-w-0 gap-2">
                  <span className="text-[12px] font-bold text-zinc-700">
                    Phone
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-12 w-full min-w-0 rounded-[8px] border border-black/[0.1] bg-white px-4 text-base lg:text-[14px] font-medium text-zinc-950 outline-none transition focus:border-[#8ca80d]"
                    placeholder="Optional"
                  />
                </label>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <label className="grid min-w-0 gap-2">
                    <span className="text-[12px] font-bold text-zinc-700">
                      Interest
                    </span>
                    <select
                      value={interest}
                      onChange={(e) => {
                        setInterest(e.target.value);
                        setContext({});
                      }}
                      className="h-12 w-full min-w-0 rounded-[8px] border border-black/[0.1] bg-white px-4 text-base lg:text-[14px] font-medium text-zinc-950 outline-none transition focus:border-[#8ca80d]"
                    >
                      {interestOptions.map((option) => (
                        <option key={option} value={option}>{option === "Book a tour" ? "Book a Showing" : rooms.find(room => room.interest === option)?.label ?? option}</option>
                      ))}
                    </select>
                  </label>

                  <label className="grid min-w-0 gap-2">
                    <span className="text-[12px] font-bold text-zinc-700">
                      Move-in date (optional)
                    </span>
                    <input
                      type="date"
                      value={moveIn}
                      onChange={(e) => setMoveIn(e.target.value)}
                      min={minMoveIn}
                      className="h-12 w-full min-w-0 rounded-[8px] border border-black/[0.1] bg-white px-4 text-base lg:text-[14px] font-medium text-zinc-950 outline-none transition focus:border-[#8ca80d]"
                    />
                  </label>
                </div>

                {selectedRoom && (
                  <p className="text-sm font-semibold text-[#07111b]">
                    {selectedRoom.label} · {selectedRoom.price}/month<br />
                    {selectedRoom.units}{selectedRoom.occupancy === "pair" && " · Two friends applying together"}
                  </p>
                )}
                {context.preference && <p className="text-sm font-semibold">{context.preference}</p>}

                <label className="grid min-w-0 gap-2">
                  <span className="text-[12px] font-bold text-zinc-700">
                    Message
                  </span>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="min-h-32 w-full min-w-0 resize-none rounded-[8px] border border-black/[0.1] bg-white px-4 py-3 text-base lg:text-[14px] font-medium leading-relaxed text-zinc-950 outline-none transition focus:border-[#8ca80d]"
                    placeholder="Tell us what you are looking for."
                  />
                </label>
              </fieldset>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-6 w-full rounded-[10px] bg-[#c8f535] px-5 py-4 text-[13.5px] font-extrabold text-[#07111b] transition hover:bg-[#d6fa57] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : failed ? "Try again" : "Send Message"}
              </button>

              {failed && (
                <p ref={feedback} role="alert" tabIndex={-1} className="mt-4 rounded-[8px] bg-red-50 px-4 py-3 text-sm font-semibold leading-relaxed text-red-700">
                  {status === "uncertain"
                    ? "We couldn’t confirm delivery. Your message may have been received. Retrying could send a duplicate."
                    : "We couldn’t send your message. Check your details and try again."}
                  {" "}Your answers are still here.
                </p>
              )}
            </>
          )}

          <p className="mt-4 text-[12px] leading-relaxed text-zinc-500">
            Our properties are managed by Modern Host. Please include the property address and a brief introduction with your inquiry.
          </p>
        </form>
      </div>
    </Modal>
  );
}
