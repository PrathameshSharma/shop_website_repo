"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, MapPin, ShieldCheck, Sparkles, Tag } from "lucide-react";
import { CATALOG_ITEMS } from "@/data/catalog";
import { STORE_INFO } from "@/data/store";
import { JewelleryArt } from "@/components/JewelleryArt";
import type { PurchaseIntent } from "@/types/shortlist";

interface HeroSectionProps {
  onAddFeatured: (intent: PurchaseIntent) => void;
}

export function HeroSection({ onAddFeatured }: HeroSectionProps) {
  const spotlight = CATALOG_ITEMS[0];
  const [previewMode, setPreviewMode] = useState<PurchaseIntent>("rent");

  return (
    <section className="relative overflow-hidden border-b border-espresso/10 bg-ivory">
      <div className="editorial-grid-bg pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
        {/* Left Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-sand/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-espresso">
            <MapPin className="h-3.5 w-3.5 text-garnet" />
            <span>{STORE_INFO.area}, {STORE_INFO.city} · Walk-in & Rental Studio</span>
          </div>

          <h1 className="font-serif text-4xl leading-[1.08] font-semibold tracking-tight text-espresso sm:text-5xl lg:text-6xl">
            Designer Imitation &amp;{" "}
            <span className="italic text-garnet">Bridal Jewellery</span>{" "}
            for Every Celebration.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-taupe sm:text-lg">
            Explore curated Kundan, American Diamond, Maharashtrian Thushi, Oxidised, and
            anti-tarnish everyday jewellery at <strong className="font-semibold text-espresso">{STORE_INFO.name}</strong>.{" "}
            Buy fresh seasonal styles or <strong className="font-semibold text-espresso">rent select bridal &amp; festive sets</strong>{" "}
            matched directly to your wedding outfit.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#collections"
              className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3.5 text-sm font-semibold text-ivory shadow-md transition hover:bg-garnet"
            >
              <span>Explore Collections</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#rentals"
              className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-white/80 px-6 py-3.5 text-sm font-semibold text-espresso transition hover:border-gold hover:bg-sand"
            >
              <CalendarCheck className="h-4 w-4 text-garnet" />
              <span>Book Bridal Rental</span>
            </a>
          </div>

          {/* Trust Pillars */}
          <div className="mt-10 grid grid-cols-1 gap-3 border-t border-espresso/10 pt-6 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-espresso">Rent &amp; Buy Options</p>
                <p className="text-xs text-taupe">Select bridal &amp; heavy sets available on 3-day rent</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Tag className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-espresso">Outfit Colour Match</p>
                <p className="text-xs text-taupe">Bring your saree or lehenga in-store to pair</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-espresso">Skin-Friendly Finish</p>
                <p className="text-xs text-taupe">Anti-tarnish daily wear &amp; sanitized rentals</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Spotlight Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="rounded-3xl border border-gold/30 bg-white/90 p-4 shadow-[0_24px_60px_-20px_rgba(31,24,21,0.18)] backdrop-blur-sm sm:p-5">
            <div className="relative overflow-hidden rounded-2xl">
              <JewelleryArt
                variant={spotlight.artwork}
                image={spotlight.image}
                alt={spotlight.name}
                className="aspect-[4/3] w-full"
              />
              <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-espresso/85 px-3 py-1 text-[11px] font-semibold text-ivory backdrop-blur-sm">
                <Sparkles className="h-3 w-3 text-gold-light" />
                Bridal Spotlight · {spotlight.code}
              </div>
              <div className="absolute right-3 bottom-3 rounded-full bg-emerald-deep px-3 py-1 text-[11px] font-semibold text-ivory shadow-sm">
                Rent &amp; Buy Available
              </div>
            </div>

            <div className="mt-4 px-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-gold uppercase">
                    {spotlight.category}
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-espresso">
                    {spotlight.name}
                  </h2>
                </div>
              </div>

              {/* Rent vs Buy Toggle inside Spotlight */}
              <div className="mt-4 rounded-2xl bg-sand/70 p-2">
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPreviewMode("rent")}
                    className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                      previewMode === "rent"
                        ? "bg-espresso text-ivory shadow-xs"
                        : "text-taupe hover:text-espresso"
                    }`}
                  >
                    Rent for 3 Days
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewMode("buy")}
                    className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                      previewMode === "buy"
                        ? "bg-espresso text-ivory shadow-xs"
                        : "text-taupe hover:text-espresso"
                    }`}
                  >
                    Buy Full Set
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between px-2 pb-1">
                  <div>
                    <p className="text-xs text-taupe">
                      {previewMode === "rent"
                        ? `Rental (${spotlight.rentDuration})`
                        : "Outright Purchase"}
                    </p>
                    <p className="font-serif text-2xl font-bold text-espresso">
                      ₹
                      {previewMode === "rent"
                        ? spotlight.rentPrice?.toLocaleString("en-IN")
                        : spotlight.buyPrice.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddFeatured(previewMode)}
                    className="rounded-full bg-garnet px-4 py-2 text-xs font-semibold text-ivory transition hover:bg-espresso"
                  >
                    + Shortlist to {previewMode === "rent" ? "Rent" : "Buy"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
