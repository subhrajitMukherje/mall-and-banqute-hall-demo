import { site } from '@/lib/site';
import { MessageCircle, Phone } from 'lucide-react';

export function StickyActions({ message }: { message: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-border bg-card/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <a
        href={`tel:${site.phone}`}
        className="flex items-center justify-center gap-2 rounded-lg border border-primary/30 bg-card py-3 text-sm font-medium text-primary active:scale-[0.98] transition-transform"
        aria-label={`Call ${site.shortName}`}
      >
        <Phone className="h-4 w-4" /> Call
      </a>
      <a
        href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 rounded-lg bg-[#1f9e52] py-3 text-sm font-medium text-white active:scale-[0.98] transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-4 w-4" /> WhatsApp
      </a>
    </div>
  );
}
