"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Eye, Plus, Search, Sparkles } from "lucide-react";
import {
  CATALOG_ITEMS,
  CATEGORIES,
  type JewelleryCategory,
  type JewelleryItem,
} from "@/data/catalog";
import { JewelleryArt } from "@/components/JewelleryArt";
import type { PurchaseIntent, ShortlistEntry } from "@/types/shortlist";

interface CatalogSectionProps {
  shortlist: ShortlistEntry[];
  onSelectItem: (item: JewelleryItem) => void;
  onAddToShortlist: (item: JewelleryItem, intent: PurchaseIntent) => void;
}

type AvailabilityFilter = "all" | "rentable" | "buy-only";

export function CatalogSection({
  shortlist,
  onSelectItem,
  onAddToShortlist,
}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | JewelleryCategory>("All");
  const [availability, setAvailability] = useState<AvailabilityFilter>("all");
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) return false;
      if (availability === "rentable" && !item.rentable) return false;
      if (availability === "buy-only" && item.rentable) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.finish.toLowerCase().includes(q) ||
        item.occasion.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, availability, query]);

  const shortlistedIds = useMemo(
    () => new Set(shortlist.map((entry) => entry.item.id)),
    [shortlist]
  );

  return (
    <section id="collections" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
            Curated Storefront Showcase
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl lg:text-5xl">
            Collections to Buy &amp;{" "}
            <span className="italic text-garnet">Rent in Wardha</span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-taupe sm:text-base">
            Filter by category or rental availability. Selected bridal and festive sets can be rented for 3 days; everyday, oxidised, and anti-tarnish designs are buy-only.
          </p>
        </div>

        {/* Availability Filter */}
        <div className="inline-flex self-start rounded-full border border-espresso/15 bg-white/80 p-1 shadow-xs">
          {(
            [
              { id: "all", label: "All Designs" },
              { id: "rentable", label: "Available on Rent" },
              { id: "buy-only", label: "Buy Only" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setAvailability(tab.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:px-4 ${
                availability === tab.id
                  ? tab.id === "rentable"
                    ? "bg-emerald-deep text-ivory"
                    : "bg-espresso text-ivory"
                  : "text-taupe hover:text-espresso"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Pills & Search */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
              selectedCategory === "All"
                ? "border-espresso bg-espresso text-ivory"
                : "border-espresso/15 bg-white/75 text-espresso hover:border-gold hover:bg-sand"
            }`}
          >
            All ({CATALOG_ITEMS.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? "border-espresso bg-espresso text-ivory"
                  : "border-espresso/15 bg-white/75 text-espresso hover:border-gold hover:bg-sand"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-taupe" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Kundan, AD, Thushi, Jhumka..."
            className="w-full rounded-full border border-espresso/15 bg-white/90 py-2 pr-4 pl-10 text-xs text-espresso placeholder:text-taupe/75 focus:border-gold focus:outline-none sm:text-sm"
          />
        </div>
      </div>

      {/* Product Grid */}
      {filteredItems.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-espresso/20 bg-sand/40 px-6 py-14 text-center">
          <Sparkles className="mx-auto h-7 w-7 text-gold" />
          <p className="mt-3 font-serif text-2xl font-semibold text-espresso">
            No matching designs in this filter
          </p>
          <p className="mt-1 text-sm text-taupe">
            Try switching to &ldquo;All Designs&rdquo; or clearing your search query.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setAvailability("all");
              setQuery("");
            }}
            className="mt-4 rounded-full bg-espresso px-5 py-2 text-xs font-semibold text-ivory"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isAdded = shortlistedIds.has(item.id);
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-espresso/10 bg-white/90 shadow-xs transition hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_20px_45px_-20px_rgba(31,24,21,0.2)]"
                >
                  {/* Visual */}
                  <div className="relative p-3 pb-0">
                    <button
                      type="button"
                      onClick={() => onSelectItem(item)}
                      className="block w-full text-left"
                    >
                      <JewelleryArt
                        variant={item.artwork}
                        image={item.image}
                        alt={item.name}
                        className="aspect-[4/3] w-full rounded-2xl"
                      />
                    </button>

                    {/* Badges */}
                    <div className="pointer-events-none absolute top-5 left-5 right-5 flex items-start justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-xs ${
                          item.rentable
                            ? "bg-emerald-deep text-ivory"
                            : "bg-ivory/95 text-espresso"
                        }`}
                      >
                        {item.rentable ? "Rent & Buy" : "Buy Only"}
                      </span>
                      <span className="rounded-full bg-espresso/75 px-2.5 py-1 text-[10px] font-medium text-ivory backdrop-blur-xs">
                        {item.code}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-gold uppercase">
                        {item.category}
                      </p>
                      <h3
                        onClick={() => onSelectItem(item)}
                        className="mt-1 cursor-pointer font-serif text-2xl leading-snug font-semibold text-espresso transition-colors group-hover:text-garnet"
                      >
                        {item.name}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-taupe">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-espresso/10 pt-4">
                      {/* Price Strip */}
                      <div className="flex items-end justify-between gap-2">
                        <div>
                          <p className="text-[11px] text-taupe">Buy Price</p>
                          <p className="font-serif text-2xl font-bold text-espresso">
                            ₹{item.buyPrice.toLocaleString("en-IN")}
                          </p>
                        </div>

                        {item.rentable ? (
                          <div className="text-right">
                            <p className="text-[11px] font-medium text-emerald-deep">
                              Rent ({item.rentDuration})
                            </p>
                            <p className="font-serif text-xl font-bold text-emerald-deep">
                              ₹{item.rentPrice?.toLocaleString("en-IN")}
                            </p>
                          </div>
                        ) : (
                          <span className="rounded-full bg-sand px-2.5 py-1 text-[11px] font-medium text-taupe">
                            Purchase only
                          </span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="mt-4 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectItem(item)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-espresso/15 bg-ivory px-3.5 py-2 text-xs font-semibold text-espresso transition hover:bg-sand"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Details
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onAddToShortlist(item, item.rentable ? "rent" : "buy")
                          }
                          className={`flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                            isAdded
                              ? "bg-gold text-ivory"
                              : "bg-espresso text-ivory hover:bg-garnet"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              In Try-On List
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" />
                              {item.rentable ? "Shortlist (Rent/Buy)" : "Shortlist"}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
