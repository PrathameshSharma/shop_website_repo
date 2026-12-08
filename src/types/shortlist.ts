import type { JewelleryItem } from "@/data/catalog";

export type PurchaseIntent = "buy" | "rent";

export interface ShortlistEntry {
  item: JewelleryItem;
  intent: PurchaseIntent;
}
