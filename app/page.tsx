import { site, rooms, amenities, gallery, inr, whatsappUrl } from '@/lib/site';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { StickyActions } from '@/components/StickyActions';
import { Gallery } from '@/components/Gallery';
import { LocationSection } from '@/components/LocationSection';
import { EnquiryForm } from '@/components/EnquiryForm';
import { TransitGuide } from '@/components/TransitGuide';
import { Star, Users, CalendarCheck, Check, Sparkles } from 'lucide-react';

export default function VenuePage() {
  const waMsg = `Hello ${site.shortName}! I'd like to book a hall. My preferred dates are: ____ and ____.`;

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <SiteHeader variant="venue" />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(31,20,12,.78), rgba(31,20,12,.62)), url('${gallery[0]}')`,
            }}
            aria-hidden
          />
          <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-20 text-center md:py-32">
            <p className="animate-fade inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm text-white backdrop-blur">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {site.rating.value} on Google · {site.rating.count} reviews
            </p>
            <h1 className="animate-rise mt-6 max-w-3xl font-display text-4xl font-semibold leading-tight text-white md:text-6xl">
              {site.name}
            </h1>
            <p className="animate-rise mt-4 max-w-xl text-base text-white/90 md:text-lg" style={{ animationDelay: '80ms' }}>
              {site.tagline} Four elegant halls and lawns in {site.city} for every celebration.
            </p>
            <a
              href="#enquiry"
              className="animate-rise mt-8 inline-flex items-center gap-2 rounded-full bg-[#1f9e52] px-8 py-4 text-sm font-medium text-white shadow-lg transition hover:opacity-90 hover:shadow-xl"
              style={{ animationDelay: '160ms' }}
            >
              <CalendarCheck className="h-5 w-5" />
              Check availability
            </a>
          </div>
        </section>

        {/* Rooms / Halls */}
        <section id="halls" className="mx-auto w-full max-w-6xl px-4 py-12 md:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-semibold text-primary md:text-4xl">Our halls & lawns</h2>
              <p className="mt-2 text-sm text-muted-foreground">Pick a space that fits your guest list and budget.</p>
            </div>
            <a
              href={whatsappUrl(waMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1f9e52] px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              <CalendarCheck className="h-4 w-4" /> Book on WhatsApp
            </a>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {rooms.map((room) => (
              <article
                key={room.slug}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:shadow-md"
              >
                <div className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={room.photo}
                    alt={room.name}
                    width={940}
                    height={650}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/2] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-primary">{room.name}</h3>
                    <p className="shrink-0 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
                      from {inr(room.from)}
                    </p>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{room.blurb}</p>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium">
                    <Users className="h-4 w-4 text-primary" /> Up to {room.capacity} guests
                  </p>
                  <div className="mt-4 flex gap-2">
                    <a
                      href={whatsappUrl(`Hello ${site.shortName}! I'm interested in the ${room.name} (${inr(room.from)} onwards). I'd like to book it for ____ (date).`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#1f9e52] px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
                    >
                      Book on WhatsApp
                    </a>
                    <a
                      href="#enquiry"
                      className="inline-flex items-center justify-center rounded-lg border border-primary/30 px-4 py-2.5 text-sm font-medium text-primary transition hover:bg-secondary"
                    >
                      Enquire
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Amenities */}
        <section className="bg-secondary/60 py-12 md:py-16">
          <div className="mx-auto w-full max-w-6xl px-4">
            <h2 className="font-display text-3xl font-semibold text-primary md:text-4xl">
              Everything taken care of
            </h2>
            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {amenities.map((a) => (
                <li
                  key={a}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 text-sm font-medium shadow-sm"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-4 w-4 text-primary" />
                  </span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="mx-auto w-full max-w-6xl px-4 py-12 md:py-16">
          <h2 className="font-display text-3xl font-semibold text-primary md:text-4xl">Gallery</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tap any photo to view it full screen.
          </p>
          <div className="mt-8">
            <Gallery images={gallery} />
          </div>
        </section>

        {/* Location */}
        <LocationSection />
        <TransitGuide />

        {/* Enquiry */}
        <section id="enquiry" className="bg-secondary/60 py-12 md:py-16">
          <div className="mx-auto w-full max-w-3xl px-4">
            <h2 className="font-display text-3xl font-semibold text-primary md:text-4xl">
              Plan your event with us
            </h2>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 text-primary" />
              Share a few details and we&apos;ll call you back with dates and pricing.
            </p>
            <div className="mt-8">
              <EnquiryForm source="venue" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <StickyActions message={waMsg} />
    </div>
  );
}
