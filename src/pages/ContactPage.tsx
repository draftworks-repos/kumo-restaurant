import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import { buildContactUrl, type ContactDetails } from '../utils/chat';
import { validateContactForm, type FieldErrors } from '../utils/validation';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const TOPICS = [
  'General Question',
  'Table Reservation Help',
  'Private Dining & Events',
  'Dietary Requirements',
  'Feedback',
];

export function ContactPage() {
  const [form, setForm] = useState<ContactDetails>({
    name: '',
    email: '',
    phone: '',
    topic: TOPICS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FieldErrors<ContactDetails>>({});
  const [chatUrl, setChatUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateContactForm(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setChatUrl(null);
      return;
    }

    const url = buildContactUrl(form);
    setChatUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  return (
    <>
      <PageHero
        kicker="Contact"
        title="Write, Call, or Drop By the Courtyard"
        subtitle="Our hosts answer calls and chat messages from 11:00 AM daily for reservations, allergies, and private suite bookings."
        assetKey="room_dining"
        assetAlt="Main porcelain dining room at Kumo"
      />

      <section className="bg-[#f7f8f4] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Contact details */}
            <Reveal className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl bg-[#1d2b53] p-8 text-[#f7f8f4] shadow-kumo pattern-seigaiha-indigo sm:p-10">
                <h2 className="font-display text-3xl font-semibold text-[#f7deda]">
                  Visit Kumo
                </h2>
                <div className="mt-7 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#f7deda]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#f7f8f4]">{SITE_CONFIG.address}</p>
                      <p className="text-[#f7f8f4]/80">{SITE_CONFIG.cityLine}</p>
                      <a
                        href={SITE_CONFIG.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 font-semibold text-[#f7deda] underline underline-offset-4 hover:text-white"
                      >
                        <span>Directions</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#f7deda]" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#f7f8f4]/70">Telephone</p>
                      <a
                        href={`tel:${SITE_CONFIG.phone}`}
                        className="font-semibold tabular-nums text-[#f7f8f4] hover:text-[#f7deda]"
                      >
                        {SITE_CONFIG.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#f7deda]" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-[#f7f8f4]/70">Email</p>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="break-all font-semibold text-[#f7f8f4] hover:text-[#f7deda]"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-[#f7f8f4]/15 pt-5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#f7deda]" aria-hidden="true" />
                    <ul className="space-y-1.5">
                      {SITE_CONFIG.hours.map((slot) => (
                        <li key={slot.label}>
                          <span className="font-semibold text-[#f7deda]">{slot.label}:</span>{' '}
                          <span className="tabular-nums text-[#f7f8f4]/85">{slot.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Validated contact form */}
            <Reveal delayMs={80} className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl bg-white p-7 shadow-kumo sm:p-10"
              >
                <h2 className="font-display text-3xl font-semibold text-[#1d2b53]">
                  Send a Message
                </h2>
                <p className="mt-2 text-sm text-[#4b5263]">
                  Fill in the details below and we will prepare your message in a direct chat window.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-[#1d2b53]">
                      Full name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, name: e.target.value }));
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      className={`w-full rounded-xl border bg-[#f7f8f4] px-4 py-3 text-sm text-[#202430] ${
                        errors.name ? 'border-[#d9432b]' : 'border-[#1d2b53]/18'
                      }`}
                      placeholder="Aarav Mehta"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-[#d9432b]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-[#1d2b53]">
                      Email address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, email: e.target.value }));
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      className={`w-full rounded-xl border bg-[#f7f8f4] px-4 py-3 text-sm text-[#202430] ${
                        errors.email ? 'border-[#d9432b]' : 'border-[#1d2b53]/18'
                      }`}
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-[#d9432b]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-semibold text-[#1d2b53]">
                      Phone (optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, phone: e.target.value }));
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      className={`w-full rounded-xl border bg-[#f7f8f4] px-4 py-3 text-sm text-[#202430] ${
                        errors.phone ? 'border-[#d9432b]' : 'border-[#1d2b53]/18'
                      }`}
                      placeholder="+91 98765 43210"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-[#d9432b]">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="mb-1.5 block text-xs font-semibold text-[#1d2b53]">
                      Topic *
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
                      className="w-full rounded-xl border border-[#1d2b53]/18 bg-[#f7f8f4] px-4 py-3 text-sm text-[#202430]"
                    >
                      {TOPICS.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-[#1d2b53]">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, message: e.target.value }));
                      if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                    }}
                    className={`w-full rounded-xl border bg-[#f7f8f4] px-4 py-3 text-sm text-[#202430] ${
                      errors.message ? 'border-[#d9432b]' : 'border-[#1d2b53]/18'
                    }`}
                    placeholder="Tell us about your dining date, allergies, or event plans..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-[#d9432b]">{errors.message}</p>
                  )}
                </div>

                <div className="mt-7">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#d9432b] px-7 py-3.5 text-sm font-semibold text-[#f7f8f4] shadow-kumo-soft transition-colors hover:bg-[#b93520] sm:w-auto"
                  >
                    <span>Send Message</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {chatUrl && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#e6ecd9]/90 px-4 py-3.5 text-sm text-[#1d2b53]"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#455828]" aria-hidden="true" />
                      <span>Press send in the chat that opens to confirm.</span>
                    </div>
                    <a
                      href={chatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#d9432b] underline underline-offset-4 hover:text-[#b93520]"
                    >
                      Open chat
                    </a>
                  </div>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
