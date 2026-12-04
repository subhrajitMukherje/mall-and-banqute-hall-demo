import { site } from '@/lib/site';
import { Phone } from 'lucide-react';

export function SiteHeader({ variant }: { variant: 'venue' | 'mall' }) {
  const links =
    variant === 'venue'
      ? [
          { href: '#halls', label: 'Halls' },
          { href: '#gallery', label: 'Gallery' },
          { href: '#location', label: 'Location' },
          { href: '#enquiry', label: 'Enquire' },
          { href: '/harsiddh-mall', label: 'Harsiddh Mall' },
        ]
      : [
          { href: '#stores', label: 'Stores' },
          { href: '#offers', label: 'Offers' },
          { href: '#location', label: 'Location' },
          { href: '#enquiry', label: 'Enquire' },
          { href: '/', label: 'Banquet & Events' },
        ];

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href={variant === 'venue' ? '/' : '/harsiddh-mall'} className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary font-display text-lg font-semibold text-primary-foreground">
            H
          </span>
          <span className="font-display text-lg font-semibold leading-tight text-primary md:text-xl">
            {variant === 'venue' ? site.name : 'Harsiddh Mall'}
          </span>
        </a>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/80 transition hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={`tel:${site.phone}`}
          className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-4 py-2 text-sm font-medium text-primary transition hover:bg-secondary"
        >
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">{site.phoneDisplay}</span>
          <span className="sm:hidden">Call</span>
        </a>
      </div>
    </header>
  );
}
