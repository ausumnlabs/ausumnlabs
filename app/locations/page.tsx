import Link from 'next/link';
import { CtaBand, JsonLd } from '@/components/ui';
import { Hero } from '@/components/Hero';
import { TILES } from '@/lib/hero-tiles';
import { LOCATIONS } from '@/lib/content';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Bitrix24 Partner Locations: India & Dubai (UAE)',
  ogTitle: 'Serving Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune, Chennai & Dubai.',
  description: 'Ausumn Labs implements Bitrix24 CRM, Vibe+ AI and Real Estate modules across Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pune, Chennai and Dubai (UAE).',
  path: '/locations',
  keywords: ['Bitrix24 partner India', 'Bitrix24 partner Bengaluru', 'Bitrix24 partner Mumbai', 'Bitrix24 partner Delhi', 'Bitrix24 partner Dubai']
});

export default function LocationsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Locations', '/locations']])} />
      <Hero
        eyebrow="Where we serve"
        title="Local in Bengaluru. Delivering across India & Dubai."
        lead="In-person implementation in Bengaluru and live remote discovery, setup, integrations and training across India and UAE."
        tiles={TILES.about}
        size="sm"
        actions={<><Link className="btn primary" href="/contact">Book a free demo</Link><Link className="btn ghost" href="/dubai">Dubai &amp; UAE page</Link></>}
      />
      <section className="sec">
        <div className="wrap">
          <div className="g3">
            {LOCATIONS.map((l) => (
              <Link key={l.slug} className="card" href={`/locations/${l.slug}`}>
                <span className="pill">{l.region}</span>
                <h2 className="d3">{l.city}</h2>
                <p className="body">{l.lead}</p>
                <span className="linkbtn" style={{ marginTop: 'auto' }}>Explore {l.city} →</span>
              </Link>
            ))}
            <Link className="card" href="/dubai">
              <span className="pill ember">United Arab Emirates</span>
              <h2 className="d3">Dubai &amp; UAE</h2>
              <p className="body">Property Finder, Bayut, Dubizzle, AED cost sheets, off-plan units and CoPilot AI for UAE teams.</p>
              <span className="linkbtn" style={{ marginTop: 'auto' }}>Explore Dubai &amp; UAE →</span>
            </Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
