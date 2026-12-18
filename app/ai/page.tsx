import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { TILES } from '@/lib/hero-tiles';
import { CtaBand, JsonLd, Screen } from '@/components/ui';
import { AI_CAPS } from '@/lib/content';
import { breadcrumbLd, pageMeta, serviceLd } from '@/lib/seo';
import { AiControl, AiNav } from './shared';

const description = 'Bitrix24 AI for real business work: CoPilot, Automation Studio, Vibecode apps, AI agents, MCP and Vibe+. Ausumn Labs helps you choose, set up and adopt AI safely.';

export const metadata = pageMeta({
  title: 'Bitrix24 AI: CoPilot, Vibecode, Automation Studio',
  ogTitle: 'Describe the work. Let AI help run it.',
  description,
  path: '/ai',
  keywords: ['Bitrix24 AI', 'Bitrix24 CoPilot', 'Bitrix24 Vibecode', 'AI CRM India', 'AI business automation']
});

export default function AiPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([['AI', '/ai']]), serviceLd({ name: 'Bitrix24 AI setup', serviceType: 'AI implementation', description, path: '/ai' })]} />
      <Hero eyebrow="AI for real business work" title={['Describe the work. ', 'Let AI help run it.']} lead="Bitrix24 now brings AI into sales, projects, chat, automation and custom apps. We help you choose what is useful, set it up safely and get your team using it." tiles={TILES.ai}
        actions={<><Link className="btn primary" href="/contact?interest=ai">See AI in a live demo</Link><Link className="btn ghost" href="/ai/vibe-plus">What is Vibe+?</Link></>} />
      <AiNav current="/ai" />
      <section className="sec">
        <div className="wrap">
          <div className="shot-row">
            <div className="shot-text">
              <span className="pill ember">New · Bitrix24 Unity &amp; BitrixGPT 6</span>
              <h2 className="d2">Uniting people and AI with <span className="serif" style={{ color: 'var(--ember-ink)' }}>Cowork Agent.</span></h2>
              <p className="lead">Cowork, Vibecode, AI CRM, Calls and Teamwork work together — brief Cowork like a colleague, review its plan, and approve before it changes anything.</p>
              <div><Link className="btn primary" href="/ai/unity">Explore Bitrix24 Unity →</Link></div>
            </div>
            <Screen src="/screens/bitrix24-unity.jpg" w={1280} h={800} alt="Bitrix24 Unity overview with Cowork Agent" caption="Bitrix24 Unity: Cowork, Vibecode, AI CRM, Calls and Teamwork powered by Cowork Agent." eager />
          </div>
        </div>
      </section>
      <section className="sec white">
        <div className="wrap">
          <div className="head"><p className="eyebrow" style={{ margin: 0 }}>Three levels</p><h2 className="d2">Start simple. Go as far as your business needs.</h2></div>
          <div className="g3">
            <Link className="card" href="/ai/copilot"><span className="num">Level 1</span><h3 className="d3">Everyday AI</h3><p className="body">Write, summarize, transcribe and fill in records inside the tools you already use.</p><span className="linkbtn">CoPilot →</span></Link>
            <Link className="card" href="/ai/automation-studio"><span className="num">Level 2</span><h3 className="d3">AI automation</h3><p className="body">Describe a repeated process in chat, then review the workflow AI creates.</p><span className="linkbtn">Automation Studio →</span></Link>
            <Link className="card" href="/ai/vibecode"><span className="num">Level 3</span><h3 className="d3">AI-built apps</h3><p className="body">Describe the internal tool you need and connect it to your Bitrix24 data.</p><span className="linkbtn">Vibecode →</span></Link>
          </div>
        </div>
      </section>
      <section className="sec line">
        <div className="wrap">
          <div className="head"><p className="eyebrow" style={{ margin: 0 }}>Every capability</p><h2 className="d2">What AI can do in your Bitrix24.</h2></div>
          <div className="g3">
            {AI_CAPS.map((c) => (
              <Link key={c.slug} className="card" href={`/ai/${c.slug}`}>
                <span className="pill">{c.avail}</span>
                <h3 className="d3">{c.label}</h3>
                <p className="body">{c.title}</p>
                <span className="linkbtn">Open →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <AiControl />
      <CtaBand />
    </>
  );
}
