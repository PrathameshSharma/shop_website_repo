"use client";

import { useState } from "react";
import { CATALOG_ITEMS, type JewelleryItem } from "@/data/catalog";
import type { PurchaseIntent, ShortlistEntry } from "@/types/shortlist";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CatalogSection } from "@/components/CatalogSection";
import { RentalSection } from "@/components/RentalSection";
import { WhyUsSection } from "@/components/WhyUsSection";
import { StoreLocationSection } from "@/components/StoreLocationSection";
import { ProductModal } from "@/components/ProductModal";
import { ShortlistDrawer } from "@/components/ShortlistDrawer";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const [selectedItem, setSelectedItem] = useState<JewelleryItem | null>(null);
  const [shortlist, setShortlist] = useState<ShortlistEntry[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleAddToShortlist = (item: JewelleryItem, intent: PurchaseIntent) => {
    const safeIntent: PurchaseIntent = item.rentable ? intent : "buy";
    setShortlist((prev) => {
      const exists = prev.find((entry) => entry.item.id === item.id);
      if (exists) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, intent: safeIntent } : entry
        );
      }
      return [...prev, { item, intent: safeIntent }];
    });
    setDrawerOpen(true);
  };

  const handleRemove = (id: string) => {
    setShortlist((prev) => prev.filter((entry) => entry.item.id !== id));
  };

  const handleToggleIntent = (id: string, intent: PurchaseIntent) => {
    setShortlist((prev) =>
      prev.map((entry) =>
        entry.item.id === id && entry.item.rentable ? { ...entry, intent } : entry
      )
    );
  };

  return (
    <div className="min-h-screen bg-ivory text-espresso">
      <Navbar
        shortlistCount={shortlist.length}
        onOpenShortlist={() => setDrawerOpen(true)}
      />

      <main>
        <HeroSection
          onAddFeatured={(intent) => handleAddToShortlist(CATALOG_ITEMS[0], intent)}
        />

        <CatalogSection
          shortlist={shortlist}
          onSelectItem={setSelectedItem}
          onAddToShortlist={handleAddToShortlist}
        />

        <RentalSection />

        <WhyUsSection />

        <StoreLocationSection />
      </main>

      <Footer />

      <ProductModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToShortlist={handleAddToShortlist}
      />

      <ShortlistDrawer
        open={drawerOpen}
        entries={shortlist}
        onClose={() => setDrawerOpen(false)}
        onRemove={handleRemove}
        onToggleIntent={handleToggleIntent}
        onClear={() => setShortlist([])}
      />
    </div>
  );
}
