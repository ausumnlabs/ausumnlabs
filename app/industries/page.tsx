import Link from 'next/link';
import { Backdrop } from '@/components/Hero';
import { TILES } from '@/lib/hero-tiles';
import type { CSSProperties } from 'react';
import { CtaBand, JsonLd } from '@/components/ui';
import { Bubbles } from '@/components/IndustryMotion';
import { INDUSTRIES, SOLUTION_ROLES, SOLUTION_SIZES } from '@/lib/content';
import { INDUSTRY_STORIES } from '@/lib/industry-stories';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Bitrix24 CRM by Industry',
  ogTitle: 'The same platform, shaped to your trade.',
  description: 'Bitrix24 CRM set up for healthcare, manufacturing, construction, education, retail, service firms and real estate in India, with pipelines, fields and reports in your own words.',
  path: '/industries',
  keywords: ['CRM for healthcare India', 'CRM for manufacturing India', 'CRM for education', 'CRM for retail', 'Bitrix24 industry solutions']
});

export default function Industries() {
  return (
    <div className="ind">
      <JsonLd data={breadcrumbLd([['Industries', '/industries']])} />
      <section className="ind-hero">
        <Bubbles />
        <Backdrop tiles={TILES.home} />
        <div className="wrap">
          <span className="ind-pill">Industries · Bitrix24 CRM set up for your trade</span>
          <h1 className="ind-h1">The same platform, <span className="grad">shaped to your trade.</span></h1>
          <p className="lead">Your pipeline, fields and reports should use your words. Pick your industry and follow one customer through the CRM.</p>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="ind-grid">
            <Link className="ind-card" href="/real-estate" style={{ '--hc': '#F89924', '--hc-soft': '#FEEBD3', '--hc-ink': '#A65700' } as CSSProperties}>
              <span className="ind-no">00</span>
              <span className="pill ember">Our own modules</span>
              <h2 className="d3">Real estate</h2>
              <p className="body">Broker, Builder and Agency CRM, built by us on Bitrix24.</p>
              <span className="ind-go">Explore →</span>
            </Link>
            {INDUSTRIES.map((i, n) => {
              const st = INDUSTRY_STORIES[i.slug];
              const vars = st ? ({ '--hc': st.accent, '--hc-soft': st.soft, '--hc-ink': st.ink } as CSSProperties) : undefined;
              return (
                <Link key={i.slug} className="ind-card" href={`/industries/${i.slug}`} style={vars}>
                  <span className="ind-no">{String(n + 1).padStart(2, '0')}</span>
                  <h2 className="d3">{i.label}</h2>
                  <p className="body">{i.title}</p>
                  {st && <div className="row" style={{ gap: 6 }}>{st.segments.slice(0, 3).map((s) => <span className="htag" key={s.who}>{s.who}</span>)}</div>}
                  <span className="ind-go">Follow the journey →</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="sec white line">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow" style={{ margin: 0 }}>By business size</p>
            <h2 className="d2">Sized for where you are today.</h2>
            <p className="lead">Start with 5 users or run 10,000+ across branches — flat annual company pricing scales with you.</p>
          </div>
          <div className="g4">
            {SOLUTION_SIZES.map((s) => (
              <Link key={s.title} className="card" href={s.href}>
                <span className="pill">{s.tag}</span>
                <h3 className="h4" style={{ fontSize: 20 }}>{s.title}</h3>
                <p className="body">{s.text}</p>
                <span className="linkbtn" style={{ marginTop: 'auto' }}>{s.plan} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="sec line">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow" style={{ margin: 0 }}>By role &amp; department</p>
            <h2 className="d2">Built for every team in your company.</h2>
            <p className="lead">Sales, marketing, project delivery, HR, support and leadership all work from one connected record.</p>
          </div>
          <div className="g3">
            {SOLUTION_ROLES.map((r) => (
              <Link key={r.role} className="card" href={r.href}>
                <span className="pill ember">{r.role}</span>
                <h3 className="d3">{r.title}</h3>
                <p className="body">{r.text}</p>
                <span className="linkbtn" style={{ marginTop: 'auto' }}>Explore tool →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
