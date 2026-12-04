import type { Metadata } from 'next';
import { site, stores, offers, whatsappUrl } from '@/lib/site';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { StickyActions } from '@/components/StickyActions';
import { LocationSection } from '@/components/LocationSection';
import { EnquiryForm } from '@/components/EnquiryForm';
import { TransitGuide } from '@/components/TransitGuide';
import { Star, MapPin, Store, Tag, Clock, Megaphone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Harsiddh Mall | Shopping, Dining & Cinemas in Ahmedabad',
  description:
    'Harsiddh Mall — shop fashion, electronics and homeware across three floors, catch a movie and grab a bite. Open daily 10 AM – 10 PM in Navrangpura, Ahmedabad. Free valet parking and 500 m from Navrangpura metro station.',
};

const mallEmbed =
  'https://www.google.com/maps?q=Navrangpura,+Ahmedabad,+Gujarat&output=embed';

const mallWaMsg =
  'Hello! I have a question about Harsiddh Mall (leasing / store enquiry): ____';

export default function MallPage() {
  const floors = Array.from(new Set(stores.map((s) => s.floor)));

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <SiteHeader variant="mall" />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgba(31,20,12,.78), rgba(31,20,12,.62)), url('https://images.pexels.com/photos/13425897/pexels-photo-13425897.jpeg?auto=compress&cs=tinysrgb&h=650&w=940')",
            }}
            aria-hidden
          />
          <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-20 text-center md:py-28">
            <p className="animate-fade inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm text-white backdrop-blur">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {site.rating.value} on Google · {site.rating.count} reviews
            </p>
            <h1 className="animate-rise mt-6 font-display text-4xl font-semibold leading-tight text-white md:text-6xl">
              Harsiddh Mall
            </h1>
            <p className="animate-rise mt-4 max-w-xl text-base text-white/90 md:text-lg" style={{ animationDelay: '80ms' }}>
              Shop, dine and unwind — {stores.length}+ stores, a nine-counter food court and
              multiplex under one roof in {site.city}.
            </p>
            <a
              href="#offers"
              className="animate-rise mt-8 inline-flex items-center gap-2 rounded-full bg-[#1f9e52] px-8 py-4 text-sm font-medium text-white shadow-lg transition hover:opacity-90 hover:shadow-xl"
              style={{ animationDelay: '160ms' }}
            >
              <Megaphone className="h-5 w-5" />
              See today&apos;s offers
            </a>
          </div>
        </section>

        {/* Offers strip */}
        <section id="offers" className="mx-auto w-full max-w-6xl px-4 py-12 md:py-16">
          <h2 className="flex items-center gap-3 font-display text-3xl font-semibold text-primary md:text-4xl">
            <Tag className="h-7 w-7 text-primary" /> Offers this month
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {offers.map((o) => (
              <article
                key={o.title}
                className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:shadow-md"
              >
                <span className="inline-flex w-fit items-center rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground">
                  {o.badge}
                </span>
                <h3 className="mt-1 font-display text-lg font-semibold text-primary">{o.title}</h3>
                <p className="text-sm text-muted-foreground">{o.detail}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Store directory */}
        <section id="stores" className="bg-secondary/60 py-12 md:py-16">
          <div className="mx-auto w-full max-w-6xl px-4">
            <h2 className="flex items-center gap-3 font-display text-3xl font-semibold text-primary md:text-4xl">
              <Store className="h-7 w-7 text-primary" /> Store directory
            </h2>
            <div className="mt-8 space-y-8">
              {floors.map((floor) => (
                <div key={floor}>
                  <h3 className="font-display text-xl font-semibold text-primary">{floor}</h3>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {stores
                      .filter((s) => s.floor === floor)
                      .map((s) => (
                        <li
                          key={s.name}
                          className="rounded-xl border border-border bg-card p-4 shadow-sm"
                        >
                          <p className="font-medium">{s.name}</p>
                          <p className="mt-0.5 text-sm text-muted-foreground">{s.category}</p>
                          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Clock className="h-3.5 w-3.5" /> {s.hours}
                          </p>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Location (mall-specific map + directions) */}
        <section id="location" className="mx-auto w-full max-w-6xl px-4 py-12 md:py-16">
          <h2 className="font-display text-3xl font-semibold text-primary md:text-4xl">Getting here</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
              <iframe
                title="Map to Harsiddh Mall"
                src={mallEmbed}
                width="600"
                height="340"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 md:h-[340px]"
                allowFullScreen
              />
            </div>
            <div className="flex flex-col gap-5">
              <div className="flex gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-medium">Harsiddh Mall</p>
                  <p className="text-sm text-muted-foreground">
                    {site.address}, {site.city}, {site.region} {site.postalCode}
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm">
                  <span className="font-medium">Open daily:</span>{' '}
                  <span className="text-muted-foreground">10:00 AM – 10:00 PM</span>{' '}
                  <span className="block text-xs text-muted-foreground">
                    Food court & cinema open later.
                  </span>
                </p>
              </div>
              <div className="flex gap-4">
                <Star className="mt-0.5 h-5 w-5 shrink-0 fill-amber-500 text-amber-500" />
                <p className="text-sm">
                  <span className="font-semibold">{site.rating.value}</span>{' '}
                  <span className="text-muted-foreground">
                    ({site.rating.count} Google reviews)
                  </span>
                </p>
              </div>
              <div className="mt-auto flex flex-col gap-3 sm:flex-row">
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${site.mapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                >
                  Get directions
                </a>
                <a
                  href={`tel:${site.phone}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary/30 px-5 py-3 text-sm font-medium text-primary transition hover:bg-secondary"
                >
                  Call the help desk
                </a>
              </div>
            </div>
          </div>
        </section>

        <TransitGuide />

        {/* Enquiry (leasing / events at the mall) */}
        <section id="enquiry" className="bg-secondary/60 py-12 md:py-16">
          <div className="mx-auto w-full max-w-3xl px-4">
            <h2 className="font-display text-3xl font-semibold text-primary md:text-4xl">
              Store leasing & event enquiries
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Want a stall in the atrium, a brand activation or a new store here? Write to us.
            </p>
            <div className="mt-8">
              <EnquiryForm source="mall" />
            </div>
            <a
              href={whatsappUrl(mallWaMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1f9e52] px-6 py-3.5 text-sm font-medium text-white transition hover:opacity-90"
            >
              Message the mall team on WhatsApp
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
      <StickyActions message={mallWaMsg} />
    </div>
  );
}
