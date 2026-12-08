"use client";

import { useState, type FormEvent } from "react";
import { Calendar, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { STORE_INFO, buildWhatsAppUrl } from "@/data/store";

const RENTAL_STEPS = [
  {
    step: "01",
    title: "Choose Your Bridal or Festive Style",
    text: "Pick from select Kundan, Polki, Maharashtrian Thushi, Temple, or AD Reception sets marked 'Rent & Buy'.",
  },
  {
    step: "02",
    title: "Try & Match Your Outfit in Kapada Line",
    text: "Bring your wedding saree or lehenga to our Wardha store for free colour matching and clasp sizing.",
  },
  {
    step: "03",
    title: "Reserve Dates with Refundable Deposit",
    text: "Book your wedding or function dates in advance. Pickup 1 day prior, sanitized and packed securely.",
  },
];

export function RentalSection() {
  const [name, setName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [occasion, setOccasion] = useState("Bridal Wedding Set");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      `Namaste ${STORE_INFO.name}! I want to check BRIDAL / JEWELLERY RENTAL availability.`,
      name ? `Name: ${name}` : null,
      eventDate ? `Function Date: ${eventDate}` : null,
      `Looking for: ${occasion}`,
      notes ? `Outfit / Colour Notes: ${notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="rentals" className="border-y border-espresso/10 bg-espresso text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-22">
        {/* Left Info */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-light/30 bg-white/5 px-3.5 py-1 text-xs font-semibold tracking-wider text-gold-light uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Bridal &amp; Occasion Jewellery Rentals
          </div>

          <h2 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ivory sm:text-4xl lg:text-5xl">
            Wear Grand Bridal Sets{" "}
            <span className="italic text-gold-light">Without Buying Every Piece.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/75 sm:text-base">
            Not every piece is meant to sit in a locker after one wedding. At{" "}
            <strong className="text-ivory">{STORE_INFO.name}</strong>, selected bridal Kundan sets,
            Peshwai Thushi ensembles, AD chokers, and temple harams are available on rent—while daily wear, oxidised, and single earrings remain buy-only.
          </p>

          <div className="mt-8 space-y-5">
            {RENTAL_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-gold-light/40"
              >
                <span className="font-serif text-3xl font-bold text-gold-light">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-ivory">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ivory/75 sm:text-sm">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 grid gap-2.5 text-xs text-ivory/80 sm:grid-cols-2">
            <p className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-light" />
              {STORE_INFO.rentalPolicy.standardDuration}
            </p>
            <p className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-light" />
              {STORE_INFO.rentalPolicy.depositNote}
            </p>
          </div>
        </div>

        {/* Right Rental Inquiry Form */}
        <div className="lg:col-span-5">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-gold-light/25 bg-ivory p-6 text-espresso shadow-2xl sm:p-8"
          >
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-garnet uppercase">
              <Calendar className="h-4 w-4" />
              Book Bridal Trial / Rental Dates
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-espresso sm:text-3xl">
              Check Availability on WhatsApp
            </h3>
            <p className="mt-1 text-xs text-taupe">
              Reserve your wedding or sangeet set early—peak wedding dates in Wardha book out fast.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-espresso">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Sneha Deshmukh"
                  className="w-full rounded-xl border border-espresso/15 bg-white px-3.5 py-2.5 text-sm text-espresso placeholder:text-taupe/60 focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-espresso">
                  Wedding / Function Date
                </label>
                <input
                  type="date"
                  required
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full rounded-xl border border-espresso/15 bg-white px-3.5 py-2.5 text-sm text-espresso focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-espresso">
                  Jewellery Type Needed on Rent
                </label>
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full rounded-xl border border-espresso/15 bg-white px-3.5 py-2.5 text-sm text-espresso focus:border-gold focus:outline-none"
                >
                  <option>Bridal Wedding Set (Kundan / Polki)</option>
                  <option>Maharashtrian Bridal (Thushi / Saaj / Nath)</option>
                  <option>Reception / Sangeet AD Diamond Set</option>
                  <option>Temple / Silk Saree Haram Set</option>
                  <option>Bridal Bangles &amp; Kalire Pairing</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-espresso">
                  Outfit Colour or Note (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Maroon Paithani / Pastel Pink Lehenga"
                  className="w-full rounded-xl border border-espresso/15 bg-white px-3.5 py-2 text-sm text-espresso placeholder:text-taupe/60 focus:border-gold focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-deep px-5 py-3.5 text-sm font-semibold text-ivory shadow-md transition hover:bg-garnet"
              >
                <MessageCircle className="h-4 w-4" />
                Send Rental Inquiry via WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
