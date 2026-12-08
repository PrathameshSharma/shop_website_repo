export const STORE_INFO = {
  name: "Paresh General Store",
  tagline: "Imitation & Bridal Jewellery Boutique",
  subTagline: "Curated fashion jewellery to buy, plus designer bridal & festive sets on rent.",
  area: "Kapada Line",
  city: "Wardha",
  state: "Maharashtra",
  postalCode: "442001",
  fullAddress: "Paresh General Store, Kapada Line, Wardha, Maharashtra 442001",
  landmark: "Heart of Kapada Line Market, Wardha",
  hours: [
    { days: "Monday – Saturday", time: "10:30 AM – 9:00 PM" },
    { days: "Sunday", time: "11:00 AM – 8:00 PM" },
  ],
  // Update these with your active store phone number (include 91 country code for WhatsApp without +)
  phoneDisplay: "+918888133300",
  phoneHref: "+917020725530",
  whatsappNumber: "918080038227",
  instagramHandle: "https://www.instagram.com/paresh_general_wardha?jplx=aGx3aTI5ZTQxM2Yw",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Kapada+Line+Wardha+Maharashtra+442001",
  rentalPolicy: {
    standardDuration: "24 hours(Pickup same day, return next day)",
    depositNote: "Refundable security deposit + valid ID required at pickup",
    sanitizationNote: "Every rental piece is professionally cleaned & inspected before handover",
    outfitMatchingNote: "Bring your saree or lehenga to Kapada Line for exact stone & pearl matching",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encoded}`;
}
