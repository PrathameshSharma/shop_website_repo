import { MapPin, Sparkles } from "lucide-react";
import { STORE_INFO } from "@/data/store";

export function Footer() {
  return (
    <footer className="border-t border-espresso/10 bg-espresso text-ivory/80">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2 text-ivory">
            <Sparkles className="h-4 w-4 text-gold-light" />
            <span className="font-serif text-2xl font-semibold">{STORE_INFO.name}</span>
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-ivory/70">
            <MapPin className="h-3.5 w-3.5 text-gold-light" />
            {STORE_INFO.fullAddress}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs">
          <a href="#collections" className="hover:text-gold-light">
            Collections
          </a>
          <a href="#rentals" className="hover:text-gold-light">
            Bridal Rentals
          </a>
          <a href="#why-us" className="hover:text-gold-light">
            Why Us
          </a>
          <a href="#visit-store" className="hover:text-gold-light">
            Directions
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-[11px] text-ivory/55">
        © {new Date().getFullYear()} {STORE_INFO.name}, {STORE_INFO.area}, {STORE_INFO.city}. Imitation &amp; Bridal Jewellery Storefront.
      </div>
    </footer>
  );
}
