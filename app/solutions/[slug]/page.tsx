import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, CtaBand, JsonLd, SubNav } from '@/components/ui';
import { Hero } from '@/components/Hero';
import { TILES } from '@/lib/hero-tiles';
import { SOLUTIONS } from '@/lib/content';
import { breadcrumbLd, pageMeta, serviceLd } from '@/lib/seo';

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const s = SOLUTIONS.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({
    title: s.seoTitle,
    ogTitle: s.title,
    description: s.seoDesc,
    path: `/solutions/${s.slug}`,
    keywords: s.keywords
  });
}

export default async function SolutionDetail({ params }: P) {
  const { slug } = await params;
  const s = SOLUTIONS.find((x) => x.slug === slug);
  if (!s) notFound();
  const path = `/solutions/${s.slug}`;
  const siblings = SOLUTIONS.filter((x) => x.group === s.group);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([['Solutions', '/solutions'], [s.label, path]]),
          serviceLd({ name: s.seoTitle, serviceType: `Bitrix24 for ${s.label}`, description: s.seoDesc, path })
        ]}
      />
      <Hero
        eyebrow={`Bitrix24 · ${s.group}`}
        title={s.title}
        lead={s.lead}
        tiles={TILES.bitrix24}
        size="sm"
        actions={<><Link className="btn primary" href="/contact">Book a free demo</Link><Link className="btn ghost" href="/plans">See annual plans</Link></>}
      />
      <SubNav
        label={s.group}
        items={siblings.map((x) => ({ href: `/solutions/${x.slug}`, label: x.label }))}
        current={path}
      />
      <section className="sec">
        <div className="wrap g2">
          <div className="card">
            <span className="pill">What we set up</span>
            <h2 className="h4" style={{ fontSize: 22 }}>Core workflows for {s.label.toLowerCase()}</h2>
            <Check items={s.items} />
          </div>
          <div className="card">
            <span className="pill ember">GenAI &amp; CoPilot</span>
            <h2 className="h4" style={{ fontSize: 22 }}>AI inside your daily work</h2>
            <Check items={s.ai} />
            <p className="small" style={{ marginTop: 'auto', paddingTop: 8 }}>{s.planNote}</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
