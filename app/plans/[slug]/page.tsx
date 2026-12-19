import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, CtaBand, Faq, JsonLd } from '@/components/ui';
import { PLAN_DETAILS, inr } from '@/lib/content';
import { breadcrumbLd, faqLd, pageMeta, serviceLd } from '@/lib/seo';
import { PlansHero, PlansNav } from '../shared';

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PLAN_DETAILS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const p = PLAN_DETAILS.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({
    title: p.seoTitle,
    ogTitle: `${p.name} — ${inr(p.yearInr)}/year`,
    description: p.seoDesc,
    path: `/plans/${p.slug}`,
    keywords: p.keywords
  });
}

export default async function PlanDetailPage({ params }: P) {
  const { slug } = await params;
  const p = PLAN_DETAILS.find((x) => x.slug === slug);
  if (!p) notFound();
  const path = `/plans/${p.slug}`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([['Plans', '/plans'], [p.name, path]]),
          serviceLd({ name: p.seoTitle, serviceType: `${p.name} Licensing & Setup`, description: p.seoDesc, path }),
          faqLd(p.faqs)
        ]}
      />
      <PlansHero
        eyebrow={`${p.users} · ${p.storage}`}
        title={`${p.name} — ${inr(p.yearInr)}/year.`}
        lead={p.tagline}
      />
      <PlansNav current="/plans" />
      <section className="sec">
        <div className="wrap g2">
          <div className="card">
            <span className="pill ember">Annual plan · Flat company price</span>
            <h2 className="h4" style={{ fontSize: 22 }}>What is included in {p.name}</h2>
            <p className="body">{p.who}</p>
            <Check items={p.highlights} />
            <div className="row btns" style={{ marginTop: 'auto', paddingTop: 12 }}>
              <Link className="btn primary" href={`/contact?interest=plans&plan=${encodeURIComponent(p.name.replace('Bitrix24 ', '').replace(' Plan', ''))}`}>
                Get {p.name.replace('Bitrix24 ', '')} quote with GST
              </Link>
              <Link className="btn ghost" href="/plans/compare">Compare all plans</Link>
            </div>
          </div>
          <div className="card">
            <span className="pill">Vibe+ (GenAI) &amp; Partner setup</span>
            <h2 className="h4" style={{ fontSize: 22 }}>Upgrade with GenAI or Silver Partner onboarding</h2>
            <Check items={p.vibeAdds} />
            <Check
              items={[
                'Official Indian rupee GST invoicing & annual renewal reminders',
                'Guided setup, pipelines, WhatsApp & telephony integration',
                'Data migration from Excel, Zoho, HubSpot or Salesforce'
              ]}
            />
            <div style={{ marginTop: 'auto', paddingTop: 12 }}>
              <Link className="linkbtn" href="/roi-calculator">Calculate your ROI with Bitrix24 →</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="sec white line">
        <div className="wrap" style={{ maxWidth: 920 }}>
          <div className="head"><h2 className="d2">Frequently asked questions about {p.name}</h2></div>
          <Faq items={p.faqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
