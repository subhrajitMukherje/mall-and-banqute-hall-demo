import { site } from '@/lib/site';
import { MapPin, Phone, Clock, MessageCircle, Star, Navigation } from 'lucide-react';

export function LocationSection() {
  return (
    <section id="location" className="mx-auto w-full max-w-6xl px-4 py-12 md:py-16">
      <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary">
        Visit us
      </h2>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <iframe
            title={`Map to ${site.name}`}
            src={site.mapsEmbed}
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
              <p className="font-medium">{site.name}</p>
              <p className="text-sm text-muted-foreground">
                {site.address}, {site.city}, {site.region} {site.postalCode}
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div className="text-sm">
              {site.hours.map((h) => (
                <p key={h.days} className="flex flex-wrap gap-x-3">
                  <span className="font-medium">{h.days}:</span>
                  <span className="text-muted-foreground">{h.time}</span>
                </p>
              ))}
            </div>
          </div>
          <div className="flex gap-4">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <a href={`tel:${site.phone}`} className="text-sm font-medium underline-offset-4 hover:underline">
              {site.phoneDisplay}
            </a>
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
              <Navigation className="h-4 w-4" /> Get directions
            </a>
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hello! I have a question about ' + site.name + '.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary/30 px-5 py-3 text-sm font-medium text-primary transition hover:bg-secondary"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
