import { site } from '@/lib/site';
import { MapPin, Phone, Clock } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold">{site.name}</p>
          <p className="mt-2 text-sm opacity-80">{site.tagline}</p>
          <p className="mt-4 text-sm opacity-80">
            Rated {site.rating.value} on Google from {site.rating.count} reviews.
          </p>
        </div>
        <div className="space-y-3 text-sm">
          <p className="flex gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            {site.address}, {site.city}, {site.region} {site.postalCode}
          </p>
          <p className="flex gap-3">
            <Phone className="mt-0.5 h-4 w-4 shrink-0" />
            <a href={`tel:${site.phone}`} className="underline-offset-4 hover:underline">
              {site.phoneDisplay}
            </a>
          </p>
          <p className="flex gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0" />
            Mon–Sat 10 AM – 10 PM · Sun 9 AM – 11 PM
          </p>
        </div>
        <div className="text-sm">
          <p className="font-medium">Popular events</p>
          <ul className="mt-3 space-y-2 opacity-80">
            <li>Weddings & receptions</li>
            <li>Engagements & sangeet</li>
            <li>Birthdays & anniversaries</li>
            <li>Corporate meetings & seminars</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs opacity-70">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
