# Paresh General Store — Imitation & Bridal Jewellery Storefront

Modern storefront web application for **Paresh General Store** (**Kapada Line, Wardha, Maharashtra**), showcasing imitation jewellery collections for purchase alongside select bridal & festive sets available on rent.

## Tech Stack
- **Next.js (App Router)** + **React 19** + **TypeScript**
- **Tailwind CSS v4** (custom warm ivory, antique gold, and garnet boutique palette)
- **Framer Motion** (smooth drawer, modal, and filter animations)
- **Lucide React** (crisp UI icons)

## Quick Customization
1. **Phone, WhatsApp, Hours & Address:** Edit `src/data/store.ts` (`phoneDisplay`, `phoneHref`, `whatsappNumber`, `hours`).
2. **Products, Prices & Rental Eligibility:** Edit `src/data/catalog.ts`. Set `rentable: true` with `rentPrice` & `rentDuration` for pieces offered on rent, or `rentable: false` for buy-only items.
3. **Real Product Photos (Single or Multiple per Set):** Drop your photos into `public/images/` and set `image: "/images/your-photo.jpg"` or `images: ["/images/set-1.jpg", "/images/set-2.jpg"]` on any item in `src/data/catalog.ts` for a swipeable/scrollable gallery.

## Running Locally
```powershell
npm.cmd run dev
```
Then open `http://localhost:3000`.

## Production Build
```powershell
npm.cmd run build
npm.cmd run start
```
