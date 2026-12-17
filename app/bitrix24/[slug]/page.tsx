import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand, JsonLd, Steps } from '@/components/ui';
import { Dashboard } from '@/components/IndustryMotion';
import { BITRIX24 } from '@/lib/content';
import { EXTRA_DASHBOARDS, INDUSTRY_MODULES, type Dash } from '@/lib/module-boards';
import { breadcrumbLd, pageMeta, serviceLd } from '@/lib/seo';
import { B24Hero, B24Nav, WhyPartner } from '../shared';

function getPreviewDash(slug: string): Dash | undefined {
  if (slug === 'crm') return EXTRA_DASHBOARDS['professional-services'];
  if (slug === 'contact-center') return EXTRA_DASHBOARDS['call-center'];
  if (slug === 'bi-builder' || slug === 'tasks') return INDUSTRY_MODULES.find((m) => m.key === 'it')?.dash;
  if (slug === 'hr-automation') return EXTRA_DASHBOARDS['remote-work'];
  return undefined;
}

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return BITRIX24.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const c = BITRIX24.find((x) => x.slug === slug);
  if (!c) return {};
  return pageMeta({ title: c.seoTitle, ogTitle: c.title, description: c.seoDesc, path: `/bitrix24/${c.slug}`, keywords: c.keywords });
}

export default async function B24Category({ params }: P) {
  const { slug } = await params;
  const c = BITRIX24.find((x) => x.slug === slug);
  if (!c) notFound();
  const path = `/bitrix24/${c.slug}`;
  const preview = getPreviewDash(c.slug);
  return (
    <>
      <JsonLd data={[breadcrumbLd([['Bitrix24', '/bitrix24'], [c.label, path]]), serviceLd({ name: c.seoTitle, serviceType: `Bitrix24 ${c.label}`, description: c.seoDesc, path })]} />
      <B24Hero eyebrow={`Bitrix24 ${c.label}`} title={c.title} lead={c.pitch} />
      <B24Nav current={path} />
      <section className="sec">
        <div className="wrap fade">
          <div className="head">
            <p className="eyebrow" style={{ margin: 0 }}>What is included</p>
            <h2 className="d2">{c.label} features we set up for you.</h2>
          </div>
          <div className="g3">
            {c.features.map((x) => <div className="card" key={x.t}><h3 className="h4">{x.t}</h3><p className="body">{x.d}</p></div>)}
          </div>
        </div>
      </section>
      <section className="sec white line">
        <div className="wrap">
          <div className="head"><p className="eyebrow" style={{ margin: 0 }}>In daily work</p><h2 className="d2">{c.flowTitle}</h2></div>
          <Steps items={c.flow} />
          {preview && (
            <div style={{ marginTop: 32 }}>
              <div className="shot-frame mod-frame">
                <div className="shot-bar" aria-hidden="true"><i /><i /><i /><span>ausumnlabs.bitrix24.in · {c.label}</span></div>
                <Dashboard m={{ name: `Bitrix24 ${c.label}` }} d={preview} />
              </div>
            </div>
          )}
        </div>
      </section>
      <section className="sec dark">
        <div className="wrap g2" style={{ alignItems: 'center' }}>
          <div className="stack">
            <p className="eyebrow" style={{ margin: 0 }}>AI inside {c.label}</p>
            <h2 className="d3">{c.ai}</h2>
          </div>
          <div className="row btns">
            <Link className="btn primary" href="/contact">See it in a demo</Link>
            <Link className="btn ghost" href="/ai">Explore AI</Link>
          </div>
        </div>
      </section>
      <WhyPartner />
      <CtaBand />
    </>
  );
}
