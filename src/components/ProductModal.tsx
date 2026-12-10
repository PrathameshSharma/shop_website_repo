"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, MessageCircle, ShieldAlert, Sparkles, X } from "lucide-react";
import { getItemImages, type JewelleryItem } from "@/data/catalog";
import { STORE_INFO, buildWhatsAppUrl } from "@/data/store";
import { JewelleryArt } from "@/components/JewelleryArt";
import type { PurchaseIntent } from "@/types/shortlist";

interface ProductModalProps {
  item: JewelleryItem | null;
  onClose: () => void;
  onAddToShortlist: (item: JewelleryItem, intent: PurchaseIntent) => void;
}

export function ProductModal({ item, onClose, onAddToShortlist }: ProductModalProps) {
  if (!item) return null;

  const waRentMsg = buildWhatsAppUrl(
    `Namaste ${STORE_INFO.name}! I'm interested in RENTING "${item.name}" (${item.code}, ₹${item.rentPrice}/${item.rentDuration}). Please share available dates.`
  );
  const waBuyMsg = buildWhatsAppUrl(
    `Namaste ${STORE_INFO.name}! I'd like to inquire about BUYING "${item.name}" (${item.code}, ₹${item.buyPrice}). Is it in stock at Kapada Line?`
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/55 p-4 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-gold/30 bg-ivory shadow-2xl"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-espresso shadow-sm transition hover:bg-espresso hover:text-ivory"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="grid md:grid-cols-2">
            <div className="p-4 sm:p-5">
              <JewelleryArt
                key={item.id}
                variant={item.artwork}
                images={getItemImages(item)}
                alt={item.name}
                showGalleryControls
                showThumbnails
                className="aspect-square w-full rounded-2xl"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-sand px-2.5 py-1 text-[11px] font-semibold text-espresso">
                    {item.code}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      item.rentable
                        ? "bg-emerald-deep text-ivory"
                        : "bg-espresso/10 text-espresso"
                    }`}
                  >
                    {item.rentable ? "Available on Rent & Buy" : "Buy Only (Not for Rent)"}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-3xl font-semibold text-espresso">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-gold uppercase tracking-wider">
                  {item.finish}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-taupe">{item.description}</p>

                <div className="mt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-espresso">
                    Set Includes
                  </p>
                  <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {item.includes.map((piece) => (
                      <li key={piece} className="flex items-center gap-1.5 text-xs text-espresso/85">
                        <Check className="h-3.5 w-3.5 shrink-0 text-gold" />
                        <span>{piece}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing Box */}
                <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-espresso/10 bg-white/80 p-3.5">
                  <div>
                    <p className="text-[11px] font-medium text-taupe uppercase">Buy Price</p>
                    <p className="font-serif text-2xl font-bold text-espresso">
                      ₹{item.buyPrice.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium text-taupe uppercase">Rental Rate</p>
                    {item.rentable ? (
                      <>
                        <p className="font-serif text-2xl font-bold text-emerald-deep">
                          ₹{item.rentPrice?.toLocaleString("en-IN")}
                          <span className="font-sans text-xs font-normal text-taupe">
                            {" "}
                            / {item.rentDuration}
                          </span>
                        </p>
                        {item.depositNote && (
                          <p className="text-[11px] text-taupe">{item.depositNote}</p>
                        )}
                      </>
                    ) : (
                      <p className="mt-1 flex items-center gap-1 text-xs font-medium text-taupe">
                        <ShieldAlert className="h-3.5 w-3.5 text-garnet" />
                        Purchase only
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      onAddToShortlist(item, "buy");
                      onClose();
                    }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-espresso px-4 py-2.5 text-xs font-semibold text-ivory transition hover:bg-garnet"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Shortlist to Buy
                  </button>

                  {item.rentable && (
                    <button
                      type="button"
                      onClick={() => {
                        onAddToShortlist(item, "rent");
                        onClose();
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-deep px-4 py-2.5 text-xs font-semibold text-ivory transition hover:bg-emerald-deep/90"
                    >
                      Shortlist for Rent
                    </button>
                  )}
                </div>

                <a
                  href={item.rentable ? waRentMsg : waBuyMsg}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-espresso/20 bg-white px-4 py-2.5 text-xs font-semibold text-espresso transition hover:bg-sand"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-deep" />
                  {item.rentable
                    ? "Check Rental Dates on WhatsApp"
                    : "Ask Stock Availability on WhatsApp"}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
