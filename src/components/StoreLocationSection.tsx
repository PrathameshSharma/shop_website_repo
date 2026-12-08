import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { STORE_INFO, buildWhatsAppUrl } from "@/data/store";

export function StoreLocationSection() {
  const waDirections = buildWhatsAppUrl(
    `Namaste ${STORE_INFO.name}! Please share your exact shop location pin in Kapada Line, Wardha.`
  );

  return (
    <section
      id="visit-store"
      className="border-t border-espresso/10 bg-sand/55 px-4 py-16 sm:px-6 lg:px-8 lg:py-22"
    >
      <div className="mx-auto grid max-w-7xl items-stretch gap-8 lg:grid-cols-12">
        {/* Store Details Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-espresso/10 bg-white/90 p-7 shadow-sm sm:p-9 lg:col-span-5">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
              Visit Our Showroom
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              {STORE_INFO.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-garnet">
              {STORE_INFO.area}, {STORE_INFO.city}
            </p>

            <div className="mt-6 space-y-5 border-t border-espresso/10 pt-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-garnet" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-espresso">
                    Store Address
                  </p>
                  <p className="mt-0.5 text-sm text-taupe">{STORE_INFO.fullAddress}</p>
                  <p className="mt-0.5 text-xs text-gold">{STORE_INFO.landmark}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-garnet" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-espresso">
                    Opening Hours
                  </p>
                  <div className="mt-1 space-y-1 text-sm text-taupe">
                    {STORE_INFO.hours.map((row) => (
                      <p key={row.days}>
                        <span className="font-medium text-espresso">{row.days}:</span> {row.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-garnet" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-espresso">
                    Call or WhatsApp
                  </p>
                  <a
                    href={STORE_INFO.phoneHref}
                    className="mt-0.5 inline-block text-sm font-semibold text-espresso underline decoration-gold/50 underline-offset-4 hover:text-garnet"
                  >
                    {STORE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-espresso px-5 py-3 text-xs font-semibold text-ivory transition hover:bg-garnet sm:text-sm"
            >
              <Navigation className="h-4 w-4" />
              Open Google Maps
            </a>
            <a
              href={waDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-deep px-5 py-3 text-xs font-semibold text-ivory transition hover:bg-emerald-deep/90 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              Ask Live Location
            </a>
          </div>
        </div>

        {/* Map Embed */}
        <div className="relative min-h-[360px] overflow-hidden rounded-3xl border border-espresso/15 bg-sand shadow-sm lg:col-span-7">
          <iframe
            title="Kapada Line, Wardha Map"
            src="https://www.openstreetmap.org/export/embed.html?bbox=78.578%2C20.728%2C78.622%2C20.758&layer=mapnik&marker=20.7453%2C78.6022"
            className="h-full min-h-[360px] w-full border-0"
            loading="lazy"
          />
          <div className="pointer-events-none absolute bottom-4 left-4 rounded-2xl border border-espresso/15 bg-ivory/95 px-4 py-2.5 shadow-md backdrop-blur-xs">
            <p className="font-serif text-base font-semibold text-espresso">
              {STORE_INFO.name}
            </p>
            <p className="text-xs text-taupe">
              {STORE_INFO.area}, {STORE_INFO.city} · Walk-in Jewellery &amp; Bridal Rental
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
