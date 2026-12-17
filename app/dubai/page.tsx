import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { TILES } from '@/lib/hero-tiles';
import { Check, CtaBand, Faq, JsonLd, Screen } from '@/components/ui';
import { RE_MODULES } from '@/lib/content';
import { breadcrumbLd, faqLd, pageMeta, serviceLd } from '@/lib/seo';

const description =
  'Bitrix24 Silver Partner for Dubai and UAE businesses and real estate teams: Property Finder, Bayut and Dubizzle lead capture, WhatsApp Business, AED cost sheets, CoPilot AI, off-plan & secondary pipelines, and DLD/RERA checklists.';

export const metadata = pageMeta({
  title: 'Bitrix24 Partner & Real Estate CRM in Dubai, UAE',
  ogTitle: 'Bitrix24 CRM & Real Estate Modules for Dubai & UAE.',
  description,
  path: '/dubai',
  keywords: [
    'Bitrix24 partner Dubai',
    'Bitrix24 partner UAE',
    'real estate CRM Dubai',
    'real estate CRM UAE',
    'Property Finder Bitrix24',
    'Bayut Bitrix24 CRM',
    'Dubizzle Bitrix24 CRM',
    'off-plan real estate CRM Dubai',
    'Bitrix24 Vibe+ Dubai'
  ]
});

const DUBAI_FAQS = [
  {
    q: 'Can Bitrix24 capture leads from Property Finder, Bayut and Dubizzle?',
    a: 'Yes. We connect Property Finder, Bayut, Dubizzle, Meta Lead Ads, Google Ads and your website directly into Bitrix24 CRM with automatic agent routing and 15-minute SLA alerts.'
  },
  {
    q: 'Does your Builder & Broker CRM support AED and off-plan payment plans?',
    a: 'Yes. Unit inventory, tower-by-floor availability, cost sheets, payment schedules and booking documents support AED pricing alongside INR.'
  },
  {
    q: 'Can you route leads by agent language or community?',
    a: 'Yes. Routing rules can assign enquiries by community (e.g., Dubai Marina, Downtown, JVC), project, off-plan vs. secondary, or agent language.'
  },
  {
    q: 'Do you support both Cloud (Vibe+ GenAI) and On-Premise for UAE teams?',
    a: 'Yes. We implement Bitrix24 Cloud (including Vibe+ with CoPilot AI and Vibecode) as well as self-hosted On-Premise deployments for stricter UAE data residency requirements.'
  }
];

const broker = RE_MODULES.find((m) => m.slug === 'brokers')!;
const builder = RE_MODULES.find((m) => m.slug === 'builders')!;

export default function DubaiPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([['Dubai & UAE', '/dubai']]),
          serviceLd({
            name: 'Bitrix24 Partner & Real Estate CRM in Dubai, UAE',
            serviceType: 'Bitrix24 CRM implementation',
            description,
            path: '/dubai'
          }),
          faqLd(DUBAI_FAQS)
        ]}
      />
      <Hero
        eyebrow="Bitrix24 Partner · Dubai & UAE"
        title={['Bitrix24 CRM built for ', 'Dubai & UAE teams.']}
        lead="Capture Property Finder, Bayut, Dubizzle and WhatsApp enquiries in one pipeline. Built-in CoPilot AI call summaries, AED cost sheets, off-plan unit inventory and channel partner payouts."
        tiles={TILES.realEstate}
        actions={
          <>
            <Link className="btn primary" href="/contact?interest=real-estate&topic=Dubai+UAE">
              Book a Dubai CRM demo
            </Link>
            <Link className="btn ghost" href="/real-estate">
              See Real Estate modules
            </Link>
          </>
        }
        visual={<Screen {...broker.screens[0]} caption={undefined} eager />}
      />

      <section className="sec">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow" style={{ margin: 0 }}>Built for UAE workflows</p>
            <h2 className="d2">From portal enquiry to <span className="serif" style={{ color: 'var(--ember-ink)' }}>DLD &amp; handover.</span></h2>
            <p className="lead">Designed for Dubai brokerages, off-plan developers and multi-branch UAE businesses.</p>
          </div>
          <div className="g3">
            <div className="card">
              <span className="pill ember">Portals &amp; WhatsApp</span>
              <h3 className="h4">Property Finder, Bayut &amp; Dubizzle</h3>
              <p className="body">Every portal lead lands in Bitrix24 with source attribution, community, budget and instant round-robin or language-based routing.</p>
            </div>
            <div className="card">
              <span className="pill">Off-plan &amp; secondary</span>
              <h3 className="h4">AED inventory &amp; cost sheets</h3>
              <p className="body">Track tower-by-floor units, 48-hour holds, AED payment plans, MoU/EOI documents, e-signatures and broker commissions.</p>
            </div>
            <div className="card">
              <span className="pill">Vibe+ GenAI</span>
              <h3 className="h4">CoPilot AI for international buyers</h3>
              <p className="body">Transcribe investor calls, auto-fill CRM preferences, and draft multilingual WhatsApp follow-ups across time zones.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec white line">
        <div className="wrap">
          <div className="shot-row">
            <div className="shot-text">
              <p className="eyebrow" style={{ margin: 0 }}>Developer &amp; Master Agency CRM</p>
              <h2 className="d2">Live unit grid &amp; <span className="serif" style={{ color: 'var(--ember-ink)' }}>partner commissions.</span></h2>
              <p className="lead">See available, reserved, booked and sold units in real time, and automate broker commission tracking from reservation to payout.</p>
              <Check
                items={[
                  '48-hour unit blocking so two agents never promise the same unit',
                  'Instant AED cost sheets shared on WhatsApp in one tap',
                  'RERA / DLD document checklists and e-signature workflows',
                  'Remote implementation & support aligned to GST +4 / UAE hours'
                ]}
              />
              <div>
                <Link className="btn primary" href="/contact?interest=real-estate&topic=Dubai+UAE">
                  Request a UAE walkthrough
                </Link>
              </div>
            </div>
            <Screen {...builder.screens[0]} caption={undefined} />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap" style={{ maxWidth: 920 }}>
          <div className="head"><h2 className="d2">Questions Dubai &amp; UAE teams ask</h2></div>
          <Faq items={DUBAI_FAQS} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
