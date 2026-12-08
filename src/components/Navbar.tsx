"use client";

import { useState } from "react";
import { MapPin, Menu, MessageCircle, ShoppingBag, Sparkles, X } from "lucide-react";
import { STORE_INFO, buildWhatsAppUrl } from "@/data/store";

interface NavbarProps {
  shortlistCount: number;
  onOpenShortlist: () => void;
}

const NAV_LINKS = [
  { label: "Collections", href: "#collections" },
  { label: "Bridal Rentals", href: "#rentals" },
  { label: "Why Us", href: "#why-us" },
  { label: "Visit Store", href: "#visit-store" },
];

export function Navbar({ shortlistCount, onOpenShortlist }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const generalWhatsApp = buildWhatsAppUrl(
    `Namaste ${STORE_INFO.name}! I visited your website and would like to inquire about imitation / bridal jewellery.`
  );

  return (
    <header className="sticky top-0 z-40 border-b border-espresso/10 bg-ivory/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-sand text-gold transition-colors group-hover:bg-espresso group-hover:text-ivory">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <p className="font-serif text-xl font-semibold tracking-tight text-espresso sm:text-2xl">
              {STORE_INFO.name}
            </p>
            <p className="flex items-center gap-1 text-[11px] font-medium tracking-wider text-taupe uppercase">
              <MapPin className="h-3 w-3 text-garnet" />
              {STORE_INFO.area}, {STORE_INFO.city}
            </p>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-espresso/80 transition-colors hover:text-garnet"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenShortlist}
            className="relative inline-flex items-center gap-2 rounded-full border border-espresso/15 bg-white/80 px-3.5 py-2 text-xs font-semibold text-espresso shadow-xs transition hover:border-gold hover:bg-sand sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4 text-garnet" />
            <span className="hidden sm:inline">Try-On List</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-espresso px-1.5 text-[11px] font-bold text-ivory">
              {shortlistCount}
            </span>
          </button>

          <a
            href={generalWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-emerald-deep px-4 py-2 text-xs font-semibold text-ivory shadow-xs transition hover:bg-emerald-deep/90 sm:inline-flex sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-espresso/15 bg-white/70 text-espresso md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-espresso/10 bg-ivory px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-espresso hover:bg-sand"
              >
                {link.label}
              </a>
            ))}
            <a
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-deep px-4 py-2.5 text-sm font-semibold text-ivory"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
