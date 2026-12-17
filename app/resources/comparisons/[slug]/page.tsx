import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, CtaBand, Faq, JsonLd } from '@/components/ui';
import { Hero } from '@/components/Hero';
import { TILES } from '@/lib/hero-tiles';
import { COMPARISONS } from '@/lib/content';
import { breadcrumbLd, faqLd, pageMeta } from '@/lib/seo';
import { ResNav } from '../../shared';

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return COMPARISONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const c = COMPARISONS.find((x) => x.slug === slug);
  if (!c) return {};
  return pageMeta({
    title: c.seoTitle,
    ogTitle: c.title,
    description: c.seoDesc,
    path: `/resources/comparisons/${c.slug}`,
    keywords: c.keywords
  });
}

export default async function ComparisonDetail({ params }: P) {
  const { slug } = await params;
  const c = COMPARISONS.find((x) => x.slug === slug);
  if (!c) notFound();
  const path = `/resources/comparisons/${c.slug}`;
  const competitor = c.name.replace('Bitrix24 vs ', '');

  return (
    <>
      <JsonLd data={[breadcrumbLd([['Resources', '/resources'], ['Comparisons', '/resources/comparisons'], [c.name, path]]), faqLd(c.faqs)]} />
      <Hero
        eyebrow="CRM comparison"
        title={c.title}
        lead={c.lead}
        tiles={TILES.resources}
        size="sm"
        actions={<><Link className="btn primary" href="/contact?interest=migration">Discuss migration</Link><Link className="btn ghost" href="/plans">See annual Bitrix24 plans</Link></>}
      />
      <ResNav current="/resources/comparisons" />
      <section className="sec">
        <div className="wrap">
          <div className="head"><h2 className="d2">Side by side</h2></div>
          <div className="tbox">
            <table>
              <thead>
                <tr>
                  <th scope="col">Area</th>
                  <th scope="col">Bitrix24</th>
                  <th scope="col">{competitor}</th>
                </tr>
              </thead>
              <tbody>
                {c.rows.map(([area, b24, other]) => (
                  <tr key={area}>
                    <th scope="row">{area}</th>
                    <td>{b24}</td>
                    <td>{other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="sec white line">
        <div className="wrap g2">
          <div className="stack" style={{ gap: 18 }}>
            <h2 className="d2">When Bitrix24 is the better fit</h2>
            <p className="body">Switching CRMs is easiest when you map your real sales process first. We handle data migration, training and integrations end to end.</p>
            <div className="row btns"><Link className="btn primary" href="/services/crm-migration">See CRM migration service</Link></div>
          </div>
          <div className="card">
            <h3 className="h4">Why teams choose Bitrix24</h3>
            <Check items={c.whenBitrix} />
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap" style={{ maxWidth: 920 }}>
          <div className="head"><h2 className="d2">Common questions</h2></div>
          <Faq items={c.faqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
