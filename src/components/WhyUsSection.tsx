import { Gift, Palette, ShieldCheck, Sparkles } from "lucide-react";

const PILLARS = [
  {
    icon: Palette,
    title: "Exact Outfit Colour Matching",
    description:
      "Bring your bridal saree, Paithani, or lehenga to our Kapada Line counter—we match pearl, meena, and stone shades in person.",
  },
  {
    icon: ShieldCheck,
    title: "Skin-Safe & Anti-Tarnish Lines",
    description:
      "Lightweight alloys with cushioned backings for heavy sets, plus waterproof 18K PVD anti-tarnish pieces for daily office wear.",
  },
  {
    icon: Sparkles,
    title: "Customisable Dori & Sizing",
    description:
      "Free thread dori length fitting, screw-clasp checks, and bangle sizing (2.2 to 2.10) right before you walk out.",
  },
  {
    icon: Gift,
    title: "Haldi, Mehendi & Return Gifts",
    description:
      "Need bulk bangles, floral/haldi jewellery, or festive potli gift sets for family guests? Ask in-store for wedding combo pricing.",
  },
];

export function WhyUsSection() {
  return (
    <section id="why-us" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
          Why Wardha Shoppers Trust Us
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
          The Confidence of Buying &amp; Renting{" "}
          <span className="italic text-garnet">In Person</span>
        </h2>
        <p className="mt-3 text-sm text-taupe sm:text-base">
          Online photos never tell the full story of shine, weight, and finish. Touch, try, and compare under real boutique lighting.
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="rounded-3xl border border-espresso/10 bg-white/85 p-6 shadow-xs transition hover:-translate-y-1 hover:border-gold/50"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sand text-garnet">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-espresso">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-taupe sm:text-sm">
                {pillar.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
