import Link from 'next/link';
import { Backdrop } from '@/components/Hero';
import { INDUSTRY_ICONS } from '@/lib/hero-tiles';
import { notFound } from 'next/navigation';
import { Check, CtaBand, JsonLd, PageHero, Screen, Steps, SubNav } from '@/components/ui';
import { Bubbles, ScrollStory, WhoWeHelp } from '@/components/IndustryMotion';
import { Icon } from '@/components/Icon';
import { INDUSTRIES } from '@/lib/content';
import { INDUSTRY_STORIES } from '@/lib/industry-stories';
import { breadcrumbLd, pageMeta, serviceLd } from '@/lib/seo';
import type { CSSProperties } from 'react';

const INDUSTRY_SHOTS: Record<string, { src: string; w: number; h: number; alt: string; caption: string }> = {
  healthcare: { src: '/screens/broker-overview.webp', w: 1600, h: 1522, alt: 'Bitrix24 CRM pipeline and daily schedule overview', caption: 'Live Bitrix24 CRM pipelines, daily activity and follow-up tracking.' },
  manufacturing: { src: '/screens/builder-inventory.webp', w: 1600, h: 1669, alt: 'Bitrix24 KPIs and status grid dashboard', caption: 'Live order KPIs, status grid and pipeline metrics in Bitrix24.' },
  construction: { src: '/screens/builder-automation.webp', w: 1600, h: 839, alt: 'Bitrix24 workflow automation rules', caption: 'Automated tasks, approvals and milestone alerts in Bitrix24.' },
  education: { src: '/screens/broker-automation.webp', w: 1600, h: 839, alt: 'Bitrix24 admissions pipeline automation', caption: 'Automated enquiry routing, reminders and counsellor tasks.' },
  retail: { src: '/screens/broker-overview.webp', w: 1600, h: 1522, alt: 'Bitrix24 retail orders and pipeline dashboard', caption: 'Orders, customer history and store performance in one view.' },
  'professional-services': { src: '/screens/builder-automation.webp', w: 1600, h: 839, alt: 'Bitrix24 service firm automation rules', caption: 'Automated onboarding checklists, billing reminders and SLAs.' },
  legal: { src: '/screens/builder-automation.webp', w: 1600, h: 839, alt: 'Bitrix24 legal deadline and workflow automation', caption: 'Automated matter intake, deadline alerts and approval rules.' },
  'it-agencies': { src: '/screens/broker-overview.webp', w: 1600, h: 1522, alt: 'Bitrix24 agency pipelines and project overview', caption: 'Sales pipelines, sprint delivery and SLA metrics in one workspace.' },
  'call-center': { src: '/screens/broker-overview.webp', w: 1600, h: 1522, alt: 'Bitrix24 contact center queues and call metrics', caption: 'Unified call, WhatsApp and ticket queues in Bitrix24.' },
  'transportation-storage': { src: '/screens/builder-inventory.webp', w: 1600, h: 1669, alt: 'Bitrix24 logistics KPIs and slot grid', caption: 'Shipment KPIs, storage capacity and dispatch status in one view.' },
  restaurant: { src: '/screens/broker-automation.webp', w: 1600, h: 839, alt: 'Bitrix24 restaurant booking and WhatsApp automation', caption: 'Automated table confirmations, catering tasks and review requests.' },
  travel: { src: '/screens/broker-matching.webp', w: 1600, h: 1462, alt: 'Bitrix24 travel itinerary matching and WhatsApp sharing', caption: 'Match packages to traveller preferences and share on WhatsApp.' },
  'remote-work': { src: '/screens/builder-automation.webp', w: 1600, h: 839, alt: 'Bitrix24 remote team tasks and approval automation', caption: 'Automated check-ins, approvals and CoPilot meeting follow-ups.' }
};

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

const desc = (i: (typeof INDUSTRIES)[number]) => `Bitrix24 CRM for ${i.label.toLowerCase()} in India. ${i.text} Set up by Ausumn Labs, Bitrix24 Silver Partner in Bengaluru.`;

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const i = INDUSTRIES.find((x) => x.slug === slug);
  if (!i) return {};
  return pageMeta({ title: `Bitrix24 AI CRM for ${i.label}`, ogTitle: i.title, description: desc(i), path: `/industries/${i.slug}`, keywords: [`CRM for ${i.label.toLowerCase()}`, `${i.label.toLowerCase()} CRM India`, `${i.label.toLowerCase()} CRM Dubai`, `Bitrix24 ${i.label.toLowerCase()}`, 'Bitrix24 AI CRM'] });
}

export default async function IndustryPage({ params }: P) {
  const { slug } = await params;
  const i = INDUSTRIES.find((x) => x.slug === slug);
  if (!i) notFound();
  const path = `/industries/${i.slug}`;
  const st = INDUSTRY_STORIES[i.slug];
  const shot = INDUSTRY_SHOTS[i.slug];
  const contactHref = `/contact?interest=${i.slug}`;
  const ld = [breadcrumbLd([['Industries', '/industries'], [i.label, path]]), serviceLd({ name: `CRM for ${i.label}`, serviceType: 'CRM implementation', description: desc(i), path })];

  if (st) {
    const vars = { '--hc': st.accent, '--hc-soft': st.soft, '--hc-ink': st.ink, ...(st.accent2 ? { '--hc2': st.accent2 } : {}) } as CSSProperties;
    return (
      <div className="ind" style={vars}>
        <JsonLd data={ld} />
        <section className="ind-hero">
          <Bubbles />
          <Backdrop tiles={st.segments.map((g, n) => ({ icon: (INDUSTRY_ICONS[i.slug] || [])[n] || 'grid', label: g.who.charAt(0).toUpperCase() + g.who.slice(1), tone: 'hc' as const }))} />
          <div className="wrap">
            <span className="ind-pill">{st.hero.eyebrow}</span>
            <h1 className="ind-h1">{st.hero.title[0]}<span className="grad">{st.hero.title[1]}</span>{st.hero.title[2]}</h1>
            <p className="lead">{st.hero.lead}</p>
            <div className="row btns" style={{ justifyContent: 'center' }}>
              <Link className="btn dark-btn" href={contactHref}>{st.cta} →</Link>
              <Link className="btn soft-btn" href="#journey">How it works</Link>
            </div>
            <span className="scroll-cue" aria-hidden="true">SCROLL</span>
          </div>
        </section>
        <SubNav label="Industries" items={INDUSTRIES.map((x) => ({ href: `/industries/${x.slug}`, label: x.label }))} current={path} />
        <WhoWeHelp segments={st.segments} label={i.label} lead={st.whoLead} contactHref={contactHref} />
        <ScrollStory steps={st.steps} title={st.storyTitle} lead={st.storyLead} eyebrow={st.storyEyebrow} cta={st.cta} contactHref={contactHref} />
        <section className="sec white">
          <div className="wrap g2">
            <div className="stack" style={{ gap: 18 }}>
              <p className="mono-eyebrow">What we set up</p>
              <h2 className="d2">A CRM that speaks <span className="serif hc">{i.short}.</span></h2>
              <p className="lead">Stages, fields, automation and reports around how your {i.short} team works, on your own Bitrix24.</p>
              <p className="fit-note"><span className="hc" style={{ display: 'inline-flex', marginTop: 2 }}><Icon name="lock" size={18} /></span>{st.fit}</p>
            </div>
            <div className="card">
              <h3 className="h4">Typical setup</h3>
              <Check items={i.setup} />
              <h3 className="h4" style={{ marginTop: 12 }}>AI and CoPilot in {i.label.toLowerCase()}</h3>
              <Check items={i.ai} />
              <Link className="btn dark-btn" style={{ marginTop: 8, alignSelf: 'flex-start' }} href={contactHref}>{st.cta} →</Link>
            </div>
          </div>
        </section>
        {shot && (
          <section className="sec line">
            <div className="wrap">
              <div className="shot-row">
                <div className="shot-text">
                  <p className="eyebrow" style={{ margin: 0 }}>Inside Bitrix24</p>
                  <h2 className="d2">See how {i.label.toLowerCase()} teams <span className="serif hc">run daily work.</span></h2>
                  <p className="lead">Configured on your own Bitrix24 account with pipelines, WhatsApp &amp; telephony, CoPilot AI and live dashboards.</p>
                  <div><Link className="btn dark-btn" href={contactHref}>{st.cta} →</Link></div>
                </div>
                <Screen {...shot} />
              </div>
            </div>
          </section>
        )}
        <CtaBand />
      </div>
    );
  }

  return (
    <>
      <JsonLd data={ld} />
      <PageHero eyebrow={`Bitrix24 for ${i.label.toLowerCase()}`} title={i.title} lead={i.text} width="17ch" />
      <SubNav label="Industries" items={INDUSTRIES.map((x) => ({ href: `/industries/${x.slug}`, label: x.label }))} current={path} />
      <section className="sec">
        <div className="wrap g2">
          <div className="stack" style={{ gap: 18 }}>
            <h2 className="d2">A CRM that speaks {i.short === 'service firm' ? 'your firm’s' : i.short} language.</h2>
            <p className="lead">We set up stages, fields, automation and reports around how {i.label.toLowerCase()} businesses actually work.</p>
            <div className="row btns">
              <Link className="btn primary" href="/contact">Book a {i.short} demo</Link>
              <Link className="btn ghost" href="/bitrix24">See the platform</Link>
            </div>
          </div>
          <div className="card">
            <h3 className="h4">What we typically set up</h3>
            <Check items={i.setup} />
            <h3 className="h4" style={{ marginTop: 12 }}>AI and CoPilot in {i.label.toLowerCase()}</h3>
            <Check items={i.ai} />
          </div>
        </div>
      </section>
      <section className="sec white line">
        <div className="wrap">
          <div className="head"><p className="eyebrow" style={{ margin: 0 }}>Sample pipeline</p><h2 className="d2">How deals could move.</h2></div>
          <Steps items={i.flow.map((t) => ({ t }))} />
        </div>
      </section>
      <section className="sec line">
        <div className="wrap row between">
          <div className="stack" style={{ flex: '1 1 480px' }}>
            <h2 className="d3">In real estate? We built something specific for you.</h2>
          </div>
          <Link className="btn ghost" href="/real-estate">See the real estate solution</Link>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
