import './globals.css';
import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import { site } from '@/lib/site';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Banquet Halls in ${site.city}`,
    template: `%s | ${site.name}`,
  },
  description: `${site.name} — ${site.tagline} Elegant banquet halls and open lawns in ${site.city} for weddings, receptions and corporate events, from ₹12,000.`,
  // Set NEXT_PUBLIC_PREVIEW_NOINDEX=true on preview deployments that use the real
  // business name, so search engines never index a preview copy of the site.
  ...(process.env.NEXT_PUBLIC_PREVIEW_NOINDEX === 'true'
    ? { robots: { index: false, follow: false } }
    : {}),
};

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'EventVenue',
  name: site.name,
  description: site.tagline,
  telephone: site.phoneDisplay,
  email: site.email,
  url: 'https://harsiddhbanquet.in',
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address,
    addressLocality: site.city,
    addressRegion: site.region,
    postalCode: site.postalCode,
    addressCountry: site.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: 23.0339, longitude: 72.5603 },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:00',
      closes: '22:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday'],
      opens: '09:00',
      closes: '23:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: site.rating.value,
    reviewCount: site.rating.count,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="font-body">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
        />
      </body>
    </html>
  );
}
