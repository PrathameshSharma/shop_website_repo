export type JewelleryCategory =
  | "Bridal Sets"
  | "Necklaces & Chokers"
  | "Earrings & Jhumkas"
  | "Bangles & Kada"
  | "Oxidised & Boho"
  | "Anti-Tarnish Daily";

export type ArtworkVariant =
  | "bridal-kundan"
  | "maharashtrian-thushi"
  | "ad-choker"
  | "meenakari-jhumka"
  | "oxidised-boho"
  | "antitarnish-daily"
  | "pearl-bangles"
  | "temple-haram";

export interface JewelleryItem {
  id: string;
  code: string;
  name: string;
  category: JewelleryCategory;
  finish: string;
  occasion: string;
  description: string;
  includes: string[];
  buyPrice: number;
  rentable: boolean;
  rentPrice?: number;
  rentDuration?: string;
  depositNote?: string;
  badge?: string;
  featured?: boolean;
  artwork: ArtworkVariant;
  /** Optional single shop photo under /public/images/ (e.g. "/images/bridal-1.jpg") */
  image?: string;
    /** Optional multiple photos for a set (e.g. ["/images/set-1.jpg", "/images/set-2.jpg"]) */
  images?: string[];
}

export function getItemImages(item: Pick<JewelleryItem, "image" | "images">): string[] {
    return Array.from(new Set([...(item.images ?? []), ...(item.image ? [item.image] : [])].filter(Boolean)));
}

export const CATEGORIES: JewelleryCategory[] = [
  "Bridal Sets",
  "Necklaces & Chokers",
  "Earrings & Jhumkas",
  "Bangles & Kada",
  "Oxidised & Boho",
  "Anti-Tarnish Daily",
];

export const CATALOG_ITEMS: JewelleryItem[] = [
  {
    id: "royal-rajwadi-bridal",
    code: "444803",
    name: "Rajwadi Kundan Set",
    category: "Bridal Sets",
    finish: "Kundan",
    occasion: "Wedding & Pheras",
    description:
      "Bridal White Kundan set with choker, nathni, earrings, and maang tikka for a royal wedding look.",
    includes: [
      "Bridal Choker",
      "Nath / Nose Ring",
      "Earrings / Jhumkas",
      "Maang Tikka / Matha Patti",
    ],
    buyPrice: 4900,
    rentable: true,
    rentPrice: 1300,
    rentDuration: "3 days",
    depositNote: "₹3,600 refundable deposit",
    badge: "Most Booked for Rent",
    featured: true,
    artwork: "bridal-kundan",
    images: [
      "/images/bridal-set1.jpg",
      "/images/bridal-kundan-earrings.jpg",
      "/images/bridal-kundan-mathapatti.jpg",
      "/images/bridal-kundan-nath.jpg",
    ],
  },
  {
    id: "maharashtrian-shahi-set",
    code: "444804",
    name: "Shahi Peshwai Thushi & Kolhapuri Saaj Set",
    category: "Bridal Sets",
    finish: "Traditional Geru Gold Polish · Moti Pearls",
    occasion: "Maharashtrian Wedding & Haldi",
    description:
      "Classic Wardha bridal favourite featuring woven golden beads, traditional Kolhapuri Saaj motifs, and a delicate pearl-trimmed bridal nath.",
    includes: [
      "Peshwai Thushi",
      "Kolhapuri Saaj",
      "Bugadi & Jhumka Pair",
      "Bridal Moti Nath",
      "Mundavalya Option",
    ],
    buyPrice: 3200,
    rentable: true,
    rentPrice: 850,
    rentDuration: "3 days",
    depositNote: "₹1,500 refundable deposit",
    badge: "Rent & Buy",
    featured: true,
    artwork: "maharashtrian-thushi",
  },
  {
    id: "zircon-ad-reception",
    code: "PGS-NC01",
    name: "Starlight American Diamond (AD) Choker",
    category: "Necklaces & Chokers",
    finish: "Rhodium Rose-Gold · AAA Cubic Zirconia",
    occasion: "Reception, Cocktail & Sangeet",
    description:
      "High-sparkle flexible collar choker studded with baguette and round AD stones that catch evening lights effortlessly without heavy neck strain.",
    includes: ["AD Collar Choker", "Drop Earrings", "Adjustable Chain"],
    buyPrice: 2450,
    rentable: true,
    rentPrice: 650,
    rentDuration: "3 days",
    depositNote: "₹1,200 refundable deposit",
    badge: "Rent & Buy",
    featured: true,
    artwork: "ad-choker",
  },
  {
    id: "temple-lakshmi-haram",
    code: "PGS-NC02",
    name: "Kemp Temple Matte Gold Haram",
    category: "Necklaces & Chokers",
    finish: "Antique Temple Matte · Kemp Stones",
    occasion: "Pooja, Traditional & Saree Wear",
    description:
      "Rich South-Indian inspired temple long necklace paired with bell-shaped jhumkas, ideal for silk sarees and festive family functions.",
    includes: ["Long Temple Haram", "Temple Jhumkas"],
    buyPrice: 2100,
    rentable: true,
    rentPrice: 550,
    rentDuration: "3 days",
    depositNote: "₹1,000 refundable deposit",
    badge: "Rent & Buy",
    artwork: "temple-haram",
  },
  {
    id: "pastel-meenakari-choker",
    code: "PGS-NC03",
    name: "Mint & Ivory Meenakari Kundan Choker",
    category: "Necklaces & Chokers",
    finish: "Soft Gold Polish · Hand-Painted Meena",
    occasion: "Mehendi, Day Wedding & Festive",
    description:
      "Fresh pastel enamel choker with delicate ghungroo pearl fringe—easy to match with pastel lehengas, organza sarees, and salwar suits.",
    includes: ["Meenakari Choker", "Stud-Drop Earrings", "Maang Tikka"],
    buyPrice: 1350,
    rentable: false,
    badge: "Buy Only · Fresh Stock",
    artwork: "bridal-kundan",
  },
  {
    id: "jadau-chandbali-jhumka",
    code: "PGS-ER01",
    name: "Noorani Pearl & Meena Chandbali Jhumkas",
    category: "Earrings & Jhumkas",
    finish: "Antique Gold · Lightweight Alloy",
    occasion: "Festive, Sangeet & Gifting",
    description:
      "Statement crescent chandbalis cascading into micro-pearl jhumkas with comfortable padded ear-support backs.",
    includes: ["Earring Pair", "Optional Ear-Chain (Sahara)"],
    buyPrice: 480,
    rentable: false,
    badge: "Buy Only",
    artwork: "meenakari-jhumka",
  },
  {
    id: "guttapusalu-jhumka",
    code: "PGS-ER02",
    name: "Guttapusalu Cluster Pearl Jhumkas",
    category: "Earrings & Jhumkas",
    finish: "Matte Heritage Gold · Cluster Pearls",
    occasion: "Weddings & Traditional Functions",
    description:
      "Dense cluster pearl droplets framed in antique gold filigree—pairs effortlessly with silk sarees when you want earrings to carry the whole look.",
    includes: ["Statement Jhumka Pair"],
    buyPrice: 590,
    rentable: false,
    badge: "Buy Only",
    artwork: "meenakari-jhumka",
  },
  {
    id: "afghani-oxidised-choker",
    code: "PGS-OX01",
    name: "Banjaran Mirror & Oxidised Silver Choker",
    category: "Oxidised & Boho",
    finish: "German Silver Oxidised · Mirror Work",
    occasion: "Navratri, College, Kurta & Indo-Western",
    description:
      "Bold artisan oxidised collar with tiny ghungroos and inset mirrors that elevates cotton kurtis, denim jackets, and festive chaniya cholis.",
    includes: ["Oxidised Choker", "Matching Jhumkas"],
    buyPrice: 650,
    rentable: false,
    badge: "Buy Only · Trending",
    artwork: "oxidised-boho",
  },
  {
    id: "ghungroo-oxidised-kada",
    code: "PGS-OX02",
    name: "Jaipuri Oxidised Cuff & Ring Combo",
    category: "Oxidised & Boho",
    finish: "Antique Silver Tone · Adjustable Fit",
    occasion: "Daily Ethnic & Casual Festive",
    description:
      "Openable free-size filigree cuff paired with an oversized statement cocktail ring for effortless boho styling.",
    includes: ["Adjustable Cuff Kada", "Cocktail Ring"],
    buyPrice: 360,
    rentable: false,
    badge: "Buy Only",
    artwork: "oxidised-boho",
  },
  {
    id: "pacheli-kundan-bangles",
    code: "PGS-BG01",
    name: "Bridal Kundan & Moti Pacheli Kada Set",
    category: "Bangles & Kada",
    finish: "22K Gold-Look · Screw-Lock Clasps",
    occasion: "Bridal Chooda Pairing & Weddings",
    description:
      "Set of 4 royal kadas crafted to frame glass bangles or bridal choodas, available in sizes 2.4, 2.6, and 2.8 at our Kapada Line store.",
    includes: ["2 Heavy Bridal Kadas", "2 Slim Kundan Bangles"],
    buyPrice: 1450,
    rentable: true,
    rentPrice: 350,
    rentDuration: "3 days",
    depositNote: "₹700 refundable deposit",
    badge: "Rent & Buy",
    artwork: "pearl-bangles",
  },
  {
    id: "ad-slim-bracelet-set",
    code: "PGS-BG02",
    name: "Minimalist AD Tennis Bracelet & Bangles",
    category: "Bangles & Kada",
    finish: "Rose-Gold Plating · Smooth Comfort Edges",
    occasion: "Party, Engagement & Office Ethnic",
    description:
      "Sleek cubic-zirconia bracelet and twin slim bangles that stack cleanly with watches or festive wear.",
    includes: ["AD Tennis Bracelet", "2 Slim Stone Bangles"],
    buyPrice: 790,
    rentable: false,
    badge: "Buy Only",
    artwork: "pearl-bangles",
  },
  {
    id: "antitarnish-everyday-set",
    code: "PGS-AT01",
    name: "18K Anti-Tarnish Snake Chain & Huggie Hoops",
    category: "Anti-Tarnish Daily",
    finish: "316L Stainless Steel · 18K PVD Waterproof Gold",
    occasion: "Daily Office, Travel & Everyday Wear",
    description:
      "Sweat-resistant, hypoallergenic daily wear essentials designed not to blacken easily in Wardha summers.",
    includes: ["Herringbone Snake Chain", "Solitaire Pendant", "Chunky Huggie Hoops"],
    buyPrice: 890,
    rentable: false,
    badge: "Buy Only · Anti-Tarnish",
    featured: true,
    artwork: "antitarnish-daily",
  },
];
