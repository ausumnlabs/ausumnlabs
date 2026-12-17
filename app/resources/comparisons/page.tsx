import Link from 'next/link';
import { CtaBand, JsonLd } from '@/components/ui';
import { COMPARISONS } from '@/lib/content';
import { breadcrumbLd, pageMeta } from '@/lib/seo';
import { ResHero, ResNav } from '../shared';

export const metadata = pageMeta({
  title: 'Bitrix24 Comparisons: Zoho, HubSpot, Salesforce, Cloud vs On-Premise',
  ogTitle: 'Choose the right CRM and Bitrix24 setup.',
  description: 'Compare Bitrix24 vs Zoho CRM, HubSpot and Salesforce, plus Cloud vs On-Premise and Essentials vs Vibe+, to choose the right CRM for your business.',
  path: '/resources/comparisons',
  keywords: ['Bitrix24 vs Zoho', 'Bitrix24 vs HubSpot', 'Bitrix24 vs Salesforce', 'Bitrix24 cloud vs on-premise', 'Bitrix24 Vibe+ vs Essentials']
});

export default function Comparisons() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Resources', '/resources'], ['Comparisons', '/resources/comparisons']])} />
      <ResHero />
      <ResNav current="/resources/comparisons" />
      <section className="sec">
        <div className="wrap">
          <div className="head"><h2 className="d2">Bitrix24 vs. other CRMs</h2><p className="lead">See how flat-rate annual Bitrix24 compares with per-user CRMs.</p></div>
          <div className="g3">
            {COMPARISONS.map((c) => (
              <Link key={c.slug} className="card" href={`/resources/comparisons/${c.slug}`}>
                <span className="pill ember">CRM comparison</span>
                <h3 className="d3">{c.name}</h3>
                <p className="body">{c.sum}</p>
                <span className="linkbtn" style={{ marginTop: 'auto' }}>Read comparison →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="sec white line">
        <div className="wrap">
          <div className="head"><h2 className="d2">Choose the right Bitrix24 setup</h2></div>
          <div className="g3">
            <Link className="card" href="/plans/on-premise"><h3 className="d3">Cloud vs On-Premise</h3><p className="body">Where it runs, who controls it and which one suits you.</p><span className="linkbtn">Compare →</span></Link>
            <Link className="card" href="/plans"><h3 className="d3">Essentials vs Vibe+</h3><p className="body">When to pay for Vibecode, unlimited AI and unlimited API.</p><span className="linkbtn">Compare →</span></Link>
            <Link className="card" href="/plans/compare"><h3 className="d3">Plan by plan</h3><p className="body">See which features start on each Bitrix24 plan.</p><span className="linkbtn">Compare →</span></Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
