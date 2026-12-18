import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { TILES } from '@/lib/hero-tiles';
import { notFound } from 'next/navigation';
import { Check, CtaBand, JsonLd, Screen } from '@/components/ui';
import { AiDemo } from '@/components/interactive';
import { AI_CAPS } from '@/lib/content';
import { breadcrumbLd, pageMeta, serviceLd } from '@/lib/seo';
import { AiControl, AiNav } from '../shared';

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return AI_CAPS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const c = AI_CAPS.find((x) => x.slug === slug);
  if (!c) return {};
  return pageMeta({ title: c.seoTitle, ogTitle: c.title, description: c.seoDesc, path: `/ai/${c.slug}`, keywords: [`Bitrix24 ${c.label}`, 'Bitrix24 AI', 'Bitrix24 partner'] });
}

export default async function AiCap({ params }: P) {
  const { slug } = await params;
  const c = AI_CAPS.find((x) => x.slug === slug);
  if (!c) notFound();
  const path = `/ai/${c.slug}`;
  return (
    <>
      <JsonLd data={[breadcrumbLd([['AI', '/ai'], [c.label, path]]), serviceLd({ name: c.seoTitle, serviceType: 'AI implementation', description: c.seoDesc, path })]} />
      <Hero eyebrow={`Bitrix24 ${c.label}`} title={c.title} lead={c.text} tiles={TILES.ai} size="sm"
        actions={<Link className="btn primary" href="/contact?interest=ai">See it in a live demo</Link>} />
      <AiNav current={path} />
      <section className="sec">
        <div className="wrap g2">
          <div className="stack" style={{ gap: 18 }}>
            <span className="pill">{c.avail}</span>
            <h2 className="d2">What {c.label} does for your team.</h2>
            <Check items={c.points} />
          </div>
          <div className="ai-panel dark">
            <AiDemo items={c.asks.map((a) => ({ ask: a.a, out: a.o }))} label="Try an example" />
          </div>
        </div>
      </section>
      {c.slug === 'unity' && (
        <section className="sec white line">
          <div className="wrap">
            <div className="shot-row">
              <div className="shot-text">
                <p className="eyebrow" style={{ margin: 0 }}>Bitrix24 Unity</p>
                <h2 className="d2">Five pillars, one <span className="serif" style={{ color: 'var(--ember-ink)' }}>Cowork Agent.</span></h2>
                <p className="lead">Cowork, Vibecode, AI CRM, Calls and Teamwork come together in one workspace — powered by BitrixGPT 6.</p>
                <Check items={['Finding data and updating deals automatically', 'Building internal apps from plain prompts with Vibecode', 'Keeping humans in control before any change is applied']} />
              </div>
              <Screen src="/screens/bitrix24-unity.jpg" w={1280} h={800} alt="Bitrix24 Unity: Cowork, Vibecode, AI CRM, Calls and Teamwork powered by Cowork Agent" caption="Meet Bitrix24 Unity: Cowork Agent uniting Cowork, Vibecode, AI CRM, Calls and Teamwork." />
            </div>
            <div className="shot-row flip">
              <div className="shot-text">
                <p className="eyebrow" style={{ margin: 0 }}>Cowork in action</p>
                <h2 className="d2">Brief Cowork, review the plan, <span className="serif" style={{ color: 'var(--ember-ink)' }}>give your OK.</span></h2>
                <p className="lead">Ask Cowork to prepare tomorrow’s meeting brief, build a vacation request app, or flag stalled deals — it prepares everything and waits for your approval.</p>
                <div><Link className="btn primary" href="/contact?interest=ai">See Unity &amp; Cowork live</Link></div>
              </div>
              <Screen src="/screens/bitrix24-cowork.jpg" w={1280} h={800} alt="Bitrix24 Cowork Agent powered by BitrixGPT 6 showing Cowork, Vibecode and AI CRM cards" caption="Cowork Agent (BitrixGPT 6): prepares meeting briefs, builds Vibecode apps and drafts AI CRM follow-ups." />
            </div>
          </div>
        </section>
      )}
      <AiControl />
      <CtaBand />
    </>
  );
}
