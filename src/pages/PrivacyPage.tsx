import { SITE_CONFIG } from '../data/config';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const SECTIONS = [
  {
    title: 'Information You Share',
    body: 'When you request a table, order a dish, or write to us, you share details such as your name, phone number, email address, dining date, guest count, and any allergy or occasion notes strictly so our host desk can confirm your booking.',
  },
  {
    title: 'How Requests Are Sent',
    body: 'This website does not store your form submissions in a background database. Submitting a booking or contact form prepares a pre-filled message in a separate direct chat window so you can review and send it yourself.',
  },
  {
    title: 'Use of Details',
    body: 'We use your contact details only to coordinate reservations, prepare dietary accommodations, follow up on private event enquiries, or answer questions you initiate.',
  },
  {
    title: 'Third-Party Links & Media',
    body: 'Links to external directions or chat windows follow their own privacy notices. Photographs and fonts are loaded from standard external delivery services solely to render the dining experience smoothly.',
  },
  {
    title: 'Questions & Requests',
    body: `If you would like to update or remove contact details previously shared with our host team, write to ${SITE_CONFIG.email} or call ${SITE_CONFIG.phone}.`,
  },
];

export function PrivacyPage() {
  return (
    <>
      <PageHero
        kicker="Privacy Policy"
        title="Respecting Your Privacy"
        subtitle="A clear, plain-language summary of how Kumo handles reservation and enquiry details."
        assetKey="story_table"
        assetAlt="Calm table setting at Kumo"
      />

      <section className="bg-[#f7f8f4] py-16 md:py-24">
        <div className="mx-auto max-w-[820px] px-6 md:px-12">
          <div className="space-y-8">
            {SECTIONS.map((sec, idx) => (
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
            Last updated: December {SITE_CONFIG.year}.
          </p>
        </div>
      </section>
    </>
  );
}
