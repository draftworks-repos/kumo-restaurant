import { SITE_CONFIG } from '../data/config';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const TERMS = [
  {
    title: 'Reservations & Confirmation',
    body: 'Submitting a reservation request prepares a chat message for our host team. A table or counter seat is confirmed only once our team replies directly to confirm your date and seating time.',
  },
  {
    title: 'Menu Availability & Pricing',
    body: 'All menu prices are shown in Indian Rupees (₹). Because seafood and seasonal produce depend on daily coastal sourcing, select sashimi, nigiri, and chef’s picks may vary by evening.',
  },
  {
    title: 'Allergies & Dietary Notes',
    body: 'Please share seafood, shellfish, gluten, sesame, or soy allergies before ordering. While we take great care in preparation, our kitchen handles fish, crustaceans, soy, and sesame daily.',
  },
  {
    title: 'Sample Ratings Notice',
    body: 'Star ratings displayed alongside dishes and signatures on this website are marked as sample placeholders until verified guest reviews are added.',
  },
  {
    title: 'Private Events & Group Dining',
    body: 'Sakura suite gatherings and counter buyouts require advance scheduling and a tailored menu agreement with our events desk.',
  },
];

export function TermsPage() {
  return (
    <>
      <PageHero
        kicker="Terms of Service"
        title="Dining & Website Terms"
        subtitle="Helpful guidelines covering reservations, seasonal menus, sample ratings, and private gatherings."
        assetKey="exp_classic_2"
        assetAlt="Sparkling wine and plated sushi"
      />

      <section className="bg-[#f7f8f4] py-16 md:py-24">
        <div className="mx-auto max-w-[820px] px-6 md:px-12">
          <div className="space-y-8">
            {TERMS.map((sec, idx) => (
              <Reveal key={sec.title} delayMs={idx * 40}>
                <article className="rounded-2xl bg-white p-7 shadow-kumo-soft sm:p-8">
                  <h2 className="font-display text-2xl font-semibold text-[#1d2b53]">
                    {idx + 1}. {sec.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#202430]/85 md:text-base">
                    {sec.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-xs text-[#4b5263]">
            Questions about these terms? Contact {SITE_CONFIG.email}. Last updated: December {SITE_CONFIG.year}.
          </p>
        </div>
      </section>
    </>
  );
}
