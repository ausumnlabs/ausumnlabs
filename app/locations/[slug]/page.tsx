import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, CtaBand, JsonLd, SubNav } from '@/components/ui';
import { Hero } from '@/components/Hero';
import { TILES } from '@/lib/hero-tiles';
import { LOCATIONS } from '@/lib/content';
import { breadcrumbLd, pageMeta, serviceLd } from '@/lib/seo';

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const l = LOCATIONS.find((x) => x.slug === slug);
  if (!l) return {};
  return pageMeta({
    title: l.seoTitle,
    ogTitle: l.title,
    description: l.seoDesc,
    path: `/locations/${l.slug}`,
    keywords: l.keywords
  });
}

export default async function LocationDetail({ params }: P) {
  const { slug } = await params;
  const l = LOCATIONS.find((x) => x.slug === slug);
  if (!l) notFound();
  const path = `/locations/${l.slug}`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([['Locations', '/locations'], [l.city, path]]),
          serviceLd({ name: l.seoTitle, serviceType: `Bitrix24 Partner in ${l.city}`, description: l.seoDesc, path })
        ]}
      />
      <Hero
        eyebrow={`Bitrix24 Silver Partner · ${l.city}`}
        title={l.title}
        lead={l.lead}
        tiles={TILES.about}
        size="sm"
        actions={<><Link className="btn primary" href="/contact">Book a free demo</Link><Link className="btn ghost" href="/plans">See annual plans</Link></>}
      />
      <SubNav
        label="Locations"
        items={LOCATIONS.map((x) => ({ href: `/locations/${x.slug}`, label: x.city })).concat([{ href: '/dubai', label: 'Dubai & UAE' }])}
        current={path}
      />
      <section className="sec">
        <div className="wrap g2">
          <div className="stack" style={{ gap: 18 }}>
            <span className="pill ember">{l.city}, {l.region}</span>
            <h2 className="d2">What we deliver for {l.city} teams.</h2>
            <p className="body">From annual Bitrix24 licensing with Indian GST invoicing to CRM migration, WhatsApp &amp; telephony, CoPilot AI and custom Real Estate CRM modules, we handle your setup end to end.</p>
            <div className="row btns">
              <Link className="btn primary" href="/services/bitrix24-implementation">See implementation process</Link>
              <Link className="btn ghost" href="/real-estate">See Real Estate CRM</Link>
            </div>
          </div>
          <div className="card">
            <h3 className="h4">Key focus in {l.city}</h3>
            <Check items={l.focus} />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
