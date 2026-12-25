import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import { SITE_CONFIG } from '../data/config';
import { buildReservationUrl, type ReservationDetails } from '../utils/chat';
import { validateReservationForm, type FieldErrors } from '../utils/validation';
import { PageHero } from '../components/PageHero';
import { AssetImage } from '../components/AssetImage';
import { Reveal } from '../components/Reveal';

const TIME_SLOTS = [
  '12:30 PM',
  '1:15 PM',
  '2:00 PM',
  '6:30 PM',
  '7:15 PM',
  '8:00 PM',
  '8:45 PM',
  '9:30 PM',
];

export function ReservePage() {
  const [form, setForm] = useState<ReservationDetails>({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '7:15 PM',
    guests: '2 Guests',
    experience: 'Regular Dining',
    seating: 'Hinoki Counter',
    notes: '',
  });
  const [errors, setErrors] = useState<FieldErrors<ReservationDetails>>({});
  const [chatUrl, setChatUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateReservationForm(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setChatUrl(null);
      return;
    }

    const url = buildReservationUrl(form);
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
        kicker="Reserve"
        title="Book Your Table or Counter Seat"
        subtitle="Twelve seats along the hinoki counter, a quiet main porcelain room, and the enclosed Sakura suite for private tastings."
        assetKey="room_counter"
        assetAlt="Twelve-seat hinoki sushi counter at Kumo"
      />

      <section className="bg-[#f7f8f4] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Booking form */}
            <Reveal className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-3xl bg-white p-7 shadow-kumo sm:p-10"
              >
                <h2 className="font-display text-3xl font-semibold text-[#1d2b53]">
                  Reservation Request
                </h2>
                <p className="mt-2 text-sm text-[#4b5263]">
                  Requests are confirmed directly by our host desk once your chat message is sent.
                </p>

                <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="res-name" className="mb-1.5 block text-xs font-semibold text-[#1d2b53]">
                      Full name *
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, name: e.target.value }));
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      className={`w-full rounded-xl border bg-[#f7f8f4] px-4 py-3 text-sm text-[#202430] ${
                        errors.name ? 'border-[#d9432b]' : 'border-[#1d2b53]/18'
                      }`}
                      placeholder="Nisha Kulkarni"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-[#d9432b]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="res-phone" className="mb-1.5 block text-xs font-semibold text-[#1d2b53]">
                      Phone number *
                    </label>
                    <input
                      id="res-phone"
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

                  <div className="sm:col-span-2">
                    <label htmlFor="res-email" className="mb-1.5 block text-xs font-semibold text-[#1d2b53]">
                      Email address *
                    </label>
                    <input
                      id="res-email"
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
                    <label htmlFor="res-date" className="mb-1.5 block text-xs font-semibold text-[#1d2b53]">
                      Date *
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      value={form.date}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, date: e.target.value }));
                        if (errors.date) setErrors((p) => ({ ...p, date: undefined }));
                      }}
                      className={`w-full rounded-xl border bg-[#f7f8f4] px-4 py-3 text-sm text-[#202430] ${
                        errors.date ? 'border-[#d9432b]' : 'border-[#1d2b53]/18'
                      }`}
                    />
                    {errors.date && (
                      <p className="mt-1 text-xs font-medium text-[#d9432b]">{errors.date}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="res-time" className="mb-1.5 block text-xs font-semibold text-[#1d2b53]">
                      Seating time *
                    </label>
                    <select
                      id="res-time"
                      value={form.time}
                      onChange={(e) => setForm((p) => ({ ...p, time: e.target.value }))}
                      className="w-full rounded-xl border border-[#1d2b53]/18 bg-[#f7f8f4] px-4 py-3 text-sm text-[#202430]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="res-guests" className="mb-1.5 block text-xs font-semibold text-[#1d2b53]">
                      Guests *
                    </label>
                    <select
                      id="res-guests"
                      value={form.guests}
                      onChange={(e) => setForm((p) => ({ ...p, guests: e.target.value }))}
                      className="w-full rounded-xl border border-[#1d2b53]/18 bg-[#f7f8f4] px-4 py-3 text-sm text-[#202430]"
                    >
                      {['1 Guest', '2 Guests', '3 Guests', '4 Guests', '6 Guests', '8 Guests', '10+ Guests'].map(
                        (opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        )
                      )}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="res-experience" className="mb-1.5 block text-xs font-semibold text-[#1d2b53]">
                      Dining experience
                    </label>
                    <select
                      id="res-experience"
                      value={form.experience}
                      onChange={(e) => setForm((p) => ({ ...p, experience: e.target.value }))}
                      className="w-full rounded-xl border border-[#1d2b53]/18 bg-[#f7f8f4] px-4 py-3 text-sm text-[#202430]"
                    >
                      <option value="Regular Dining">Regular Dining</option>
                      <option value="Classic Experience (₹4,500)">Classic Experience (₹4,500)</option>
                      <option value="Imperial Experience (₹14,000)">Imperial Experience (₹14,000)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="res-seating" className="mb-1.5 block text-xs font-semibold text-[#1d2b53]">
                      Seating preference
                    </label>
                    <select
                      id="res-seating"
                      value={form.seating}
                      onChange={(e) => setForm((p) => ({ ...p, seating: e.target.value }))}
                      className="w-full rounded-xl border border-[#1d2b53]/18 bg-[#f7f8f4] px-4 py-3 text-sm text-[#202430]"
                    >
                      <option value="Hinoki Counter">Hinoki Counter</option>
                      <option value="Main Porcelain Room">Main Porcelain Room</option>
                      <option value="Sakura Private Room">Sakura Private Room</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="res-notes" className="mb-1.5 block text-xs font-semibold text-[#1d2b53]">
                      Allergies or occasion notes
                    </label>
                    <textarea
                      id="res-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                      className="w-full rounded-xl border border-[#1d2b53]/18 bg-[#f7f8f4] px-4 py-3 text-sm text-[#202430]"
                      placeholder="Shellfish allergies, vegetarian guest, birthday plate..."
                    />
                  </div>
                </div>

                <div className="mt-7">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#d9432b] px-7 py-3.5 text-sm font-semibold text-[#f7f8f4] shadow-kumo-soft transition-colors hover:bg-[#b93520] sm:w-auto"
                  >
                    <span>Confirm Reservation</span>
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

            {/* Helpful dining notes */}
            <Reveal delayMs={100} className="space-y-6 lg:col-span-5">
              <AssetImage
                assetKey="cta_table"
                alt="Evening table prepared for guests"
                className="aspect-[4/3] w-full shadow-kumo"
              />
              <div className="rounded-3xl bg-[#f7deda]/70 p-7 shadow-kumo-soft">
                <div className="flex items-center gap-2 text-[#1d2b53]">
                  <Info className="h-5 w-5 text-[#d9432b]" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold">Booking Notes</h3>
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#202430]/85">
                  <li>Tables are held for 15 minutes past your reserved seating time.</li>
                  <li>For Imperial Counter omakase, please inform us of dietary allergies at least 24 hours ahead.</li>
                  <li>Groups of 8 or more enjoy custom shared menus in our Sakura suite.</li>
                  <li>
                    Need same-day seating? Call us directly at{' '}
                    <a href={`tel:${SITE_CONFIG.phone}`} className="font-semibold tabular-nums text-[#1d2b53] underline">
                      {SITE_CONFIG.phone}
                    </a>
                    .
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
