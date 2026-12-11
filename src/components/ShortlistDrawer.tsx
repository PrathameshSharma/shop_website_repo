"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, ShoppingBag, Trash2, X } from "lucide-react";
import { getItemImages } from "@/data/catalog";
import { STORE_INFO, buildWhatsAppUrl } from "@/data/store";
import type { PurchaseIntent, ShortlistEntry } from "@/types/shortlist";
import { JewelleryArt } from "@/components/JewelleryArt";

interface ShortlistDrawerProps {
  open: boolean;
  entries: ShortlistEntry[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onToggleIntent: (id: string, intent: PurchaseIntent) => void;
  onClear: () => void;
}

export function ShortlistDrawer({
  open,
  entries,
  onClose,
  onRemove,
  onToggleIntent,
  onClear,
}: ShortlistDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [visitDate, setVisitDate] = useState("");

  const estimatedTotal = entries.reduce((sum, entry) => {
    const price =
      entry.intent === "rent" && entry.item.rentable
        ? entry.item.rentPrice ?? entry.item.buyPrice
        : entry.item.buyPrice;
    return sum + price;
  }, 0);

  const handleSendWhatsApp = () => {
    const lines = entries.map((entry, idx) => {
      const modeLabel =
        entry.intent === "rent" && entry.item.rentable
          ? `RENT (₹${entry.item.rentPrice}/${entry.item.rentDuration})`
          : `BUY (₹${entry.item.buyPrice})`;
      return `${idx + 1}. ${entry.item.name} [${entry.item.code}] — ${modeLabel}`;
    });

    const msg = [
      `Namaste ${STORE_INFO.name}`,
      customerName ? `Name: ${customerName}` : null,
      visitDate ? `Planned Visit / Event Date: ${visitDate}` : null,
      "",
      "Here is my shortlisted jewellery list to check availability & try in-store:",
      ...lines,
      "",
      `Estimated Total: ₹${estimatedTotal.toLocaleString("en-IN")}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end bg-espresso/45 backdrop-blur-xs">
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-espresso/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-garnet" />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-espresso">
                    Your In-Store Try-On List
                  </h3>
                  <p className="text-xs text-taupe">
                    Shortlist designs to buy or rent before visiting our Shop in Wardha. Send your list on WhatsApp to check availability.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-espresso/15 text-espresso hover:bg-sand"
                aria-label="Close shortlist"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {entries.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sand text-gold">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-serif text-xl font-semibold text-espresso">
                    Your try-on list is empty
                  </p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-taupe">
                    Tap &ldquo;+ Shortlist&rdquo; on any bridal set, choker, jhumka, or oxidised piece to prepare your list for WhatsApp inquiry.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {entries.map(({ item, intent }) => (
                    <div
                      key={item.id}
                      className="flex gap-3 rounded-2xl border border-espresso/10 bg-white/85 p-3"
                    >
                      <JewelleryArt
                        variant={item.artwork}
                        images={getItemImages(item)}
                        alt={item.name}
                        className="h-20 w-20 shrink-0 rounded-xl"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] font-bold tracking-wider text-gold uppercase">
                              BC: {item.code}
                            </p>
                            <p className="font-serif text-base leading-snug font-semibold text-espresso">
                              {item.name}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            className="text-taupe transition hover:text-garnet"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between gap-2">
                          {item.rentable ? (
                            <div className="inline-flex rounded-full bg-sand p-0.5 text-[11px] font-semibold">
                              <button
                                type="button"
                                onClick={() => onToggleIntent(item.id, "rent")}
                                className={`rounded-full px-2.5 py-0.5 transition ${
                                  intent === "rent"
                                    ? "bg-emerald-deep text-ivory"
                                    : "text-taupe"
                                }`}
                              >
                                Rent
                              </button>
                              <button
                                type="button"
                                onClick={() => onToggleIntent(item.id, "buy")}
                                className={`rounded-full px-2.5 py-0.5 transition ${
                                  intent === "buy" ? "bg-espresso text-ivory" : "text-taupe"
                                }`}
                              >
                                Buy
                              </button>
                            </div>
                          ) : (
                            <span className="rounded-full bg-espresso/10 px-2.5 py-0.5 text-[11px] font-semibold text-espresso">
                              Buy Only
                            </span>
                          )}

                          <p className="font-serif text-lg font-bold text-espresso">
                            ₹
                            {(intent === "rent" && item.rentable
                              ? item.rentPrice ?? item.buyPrice
                              : item.buyPrice
                            ).toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {entries.length > 0 && (
              <div className="border-t border-espresso/10 bg-white/90 px-5 py-4">
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    placeholder="Your Name (Mandatory)"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="rounded-xl border border-espresso/15 bg-ivory px-3 py-2 text-xs text-espresso placeholder:text-taupe/70 focus:border-gold focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Visit / Event Date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="rounded-xl border border-espresso/15 bg-ivory px-3 py-2 text-xs text-espresso placeholder:text-taupe/70 focus:border-gold focus:outline-none"
                  />
                </div>

                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-taupe">Estimated Subtotal</span>
                  <span className="font-serif text-2xl font-bold text-espresso">
                    ₹{estimatedTotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={onClear}
                    className="rounded-full border border-espresso/15 px-4 py-2.5 text-xs font-semibold text-taupe hover:bg-sand hover:text-espresso"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-deep px-4 py-2.5 text-xs font-semibold text-ivory shadow-sm transition hover:bg-emerald-deep/90"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Shortlist on WhatsApp
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
