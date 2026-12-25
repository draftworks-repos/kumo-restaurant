import { useState, type FormEvent } from 'react';
import { Calendar, Clock, Users, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { buildChatUrl } from '../../utils/chat';
import { validateQuickReservation } from '../../utils/validation';
import { AssetImage } from '../AssetImage';
import { Reveal } from '../Reveal';

const TIME_SLOTS = [
  '12:30 PM',
  '1:30 PM',
  '2:30 PM',
  '6:30 PM',
  '7:30 PM',
  '8:30 PM',
  '9:30 PM',
];

export function QuickReserveBanner() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('7:30 PM');
  const [guests, setGuests] = useState('2 Guests');
  const [errors, setErrors] = useState<{ date?: string; time?: string; guests?: string }>({});
  const [chatUrl, setChatUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateQuickReservation(date, time, guests);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setChatUrl(null);
      return;
    }

    const message = [
      'Hello Kumo, I would like to reserve a table:',
      `Date: ${date}`,
      `Time: ${time}`,
      `Guests: ${guests}`,
      'Please confirm availability.',
    ].join('\n');

    const url = buildChatUrl(message);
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
    <section className="relative bg-[#f7f8f4] pb-20 pt-6 md:pb-24 lg:pb-28">
      <div className="mx-auto max-w-[1320px] px-6 md:px-12">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-3xl shadow-kumo">
            <AssetImage
              assetKey="cta_table"
              alt="Intimate evening dining table ready for service at Kumo"
              rounded="rounded-3xl"
              className="aspect-[16/10] w-full sm:aspect-[16/7] md:aspect-[16/6.2]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#1d2b53]/65 via-[#1d2b53]/18 to-transparent"
            />
            <div className="absolute left-6 top-6 max-w-md sm:left-10 sm:top-10">
              <p className="text-xs font-semibold tracking-[0.06em] text-[#f7deda]">
                Reserve Your Evening
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.9rem)] font-semibold leading-tight text-[#f7f8f4] text-balance">
                A quiet seat awaits at the counter
              </h2>
            </div>
          </div>

          {/* Floating quick reservation card */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative z-10 -mt-12 mx-3 rounded-2xl bg-white p-5 shadow-kumo-lift sm:mx-8 sm:p-7 lg:-mt-16 lg:mx-12"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:items-end">
              <div>
                <label
                  htmlFor="quick-date"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#1d2b53]"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#d9432b]" aria-hidden="true" />
                  <span>Date</span>
                </label>
                <input
                  id="quick-date"
                  type="date"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                  }}
                  className={`w-full rounded-xl border bg-[#f7f8f4] px-3.5 py-2.5 text-sm text-[#202430] ${
                    errors.date ? 'border-[#d9432b]' : 'border-[#1d2b53]/18'
                  }`}
                />
                {errors.date && (
                  <p className="mt-1 text-xs font-medium text-[#d9432b]">{errors.date}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="quick-time"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#1d2b53]"
                >
                  <Clock className="h-3.5 w-3.5 text-[#d9432b]" aria-hidden="true" />
                  <span>Time</span>
                </label>
                <select
                  id="quick-time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full rounded-xl border border-[#1d2b53]/18 bg-[#f7f8f4] px-3.5 py-2.5 text-sm text-[#202430]"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="quick-guests"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#1d2b53]"
                >
                  <Users className="h-3.5 w-3.5 text-[#d9432b]" aria-hidden="true" />
                  <span>Guests</span>
                </label>
                <select
                  id="quick-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full rounded-xl border border-[#1d2b53]/18 bg-[#f7f8f4] px-3.5 py-2.5 text-sm text-[#202430]"
                >
                  {['1 Guest', '2 Guests', '3 Guests', '4 Guests', '6 Guests', '8+ Guests'].map(
                    (opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#d9432b] px-6 py-3 text-sm font-semibold text-[#f7f8f4] shadow-kumo-soft transition-all hover:bg-[#b93520] hover:-translate-y-0.5"
                >
                  <span>Check Table</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {chatUrl && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#e6ecd9]/85 px-4 py-3 text-sm text-[#1d2b53]"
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
    </section>
  );
}
