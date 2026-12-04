'use client';

import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Loader2, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { site } from '@/lib/site';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''
);

const eventTypes = [
  'Wedding',
  'Reception',
  'Engagement',
  'Birthday / Anniversary',
  'Corporate event',
  'Other',
];

type Status = 'idle' | 'sending' | 'done' | 'error';

export function EnquiryForm({ source }: { source: 'venue' | 'mall' }) {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: 'Wedding',
    eventDate: '',
    guests: '',
    message: '',
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      setStatus('error');
      setErrorMsg('Please fill in your name and phone number.');
      return;
    }
    setStatus('sending');
    setErrorMsg('');
    const { error } = await supabase.from('enquiries').insert({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || null,
      event_type: form.eventType,
      event_date: form.eventDate || null,
      guests: form.guests ? Number(form.guests) : null,
      message: form.message.trim() || null,
      source,
    });
    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong while sending. Please call or WhatsApp us instead.');
      return;
    }
    setStatus('done');
  }

  const inputCls =
    'w-full rounded-lg border border-input bg-card px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30';

  if (status === 'done') {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#1f9e52]" />
        <h3 className="mt-4 font-display text-2xl font-semibold text-primary">Thank you, {form.name.split(' ')[0]}!</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Your enquiry is with our team. We usually call back within a few hours. For anything
          urgent, message us on WhatsApp.
        </p>
        <a
          href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Hello! I just sent an enquiry about an event at ' + site.name + '.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#1f9e52] px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
        >
          Continue on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Name *</span>
          <input className={inputCls} value={form.name} onChange={set('name')} placeholder="Your full name" required />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Phone *</span>
          <input className={inputCls} value={form.phone} onChange={set('phone')} type="tel" placeholder="+91 ..." required />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Email (optional)</span>
          <input className={inputCls} value={form.email} onChange={set('email')} type="email" placeholder="you@example.com" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Event type</span>
          <select className={inputCls} value={form.eventType} onChange={set('eventType')}>
            {eventTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Event date (optional)</span>
          <input className={inputCls} value={form.eventDate} onChange={set('eventDate')} type="date" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Approx. guests</span>
          <input className={inputCls} value={form.guests} onChange={set('guests')} type="number" min={1} placeholder="e.g. 250" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium">Tell us about your event</span>
          <textarea
            className={`${inputCls} min-h-[96px] resize-y`}
            value={form.message}
            onChange={set('message')}
            placeholder="Which hall, catering style, decor ideas..."
          />
        </label>
      </div>
      {status === 'error' && (
        <p className="mt-4 flex items-start gap-2 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {errorMsg}
        </p>
      )}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-60 sm:w-auto"
      >
        {status === 'sending' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Send enquiry
          </>
        )}
      </button>
    </form>
  );
}
