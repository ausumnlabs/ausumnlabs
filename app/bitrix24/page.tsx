import Link from 'next/link';
import { CtaBand, JsonLd } from '@/components/ui';
import { Icon, type IconName } from '@/components/Icon';
import { Dashboard } from '@/components/IndustryMotion';
import { PipelineDemo, PlatformExplorer } from '@/components/interactive';
import { BITRIX24 } from '@/lib/content';
import { EXTRA_DASHBOARDS, INDUSTRY_MODULES } from '@/lib/module-boards';
import { breadcrumbLd, pageMeta, serviceLd } from '@/lib/seo';
import { B24Hero, B24Nav, WhyPartner } from './shared';

const description = 'Ausumn Labs is a Bitrix24 Silver Partner serving India and Dubai. We implement Bitrix24 CRM, CoPilot AI, BI Builder, tasks, contact center, sites, HR and automation, and train your team.';

export const metadata = pageMeta({
  title: 'Bitrix24 Tools & Partner in India and Dubai',
  ogTitle: 'One workspace for your entire business.',
  description,
  path: '/bitrix24',
  keywords: ['Bitrix24 tools', 'Bitrix24 partner India', 'Bitrix24 partner Bengaluru', 'Bitrix24 partner Dubai', 'Bitrix24 Silver Partner', 'Bitrix24 CRM', 'Bitrix24 BI Builder']
});

const TOOL_ICON: Record<string, IconName> = {
  crm: 'chart',
  tasks: 'grid',
  collaboration: 'chat',
  sites: 'monitor',
  'hr-automation': 'users',
  'contact-center': 'call',
  'bi-builder': 'pulse',
  integrations: 'code'
};

export default function Bitrix24Page() {
  const biDash = INDUSTRY_MODULES.find((m) => m.key === 'it')?.dash || EXTRA_DASHBOARDS['professional-services'];
  return (
    <>
      <JsonLd data={[breadcrumbLd([['Bitrix24', '/bitrix24']]), serviceLd({ name: 'Bitrix24 implementation and support', serviceType: 'Bitrix24 partner services', description, path: '/bitrix24' })]} />
      <B24Hero />
      <B24Nav current="/bitrix24" />
      <section className="sec">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow" style={{ margin: 0 }}>All Bitrix24 tools</p>
            <h2 className="d2">Choose where to start.</h2>
            <p className="lead">Most clients begin with CRM, then add Tasks, Contact Center, BI Builder and CoPilot AI as each team is ready.</p>
          </div>
          <div className="g3">
            {BITRIX24.map((c) => (
              <Link key={c.slug} className="card" href={`/bitrix24/${c.slug}`}>
                <span className="ic g"><Icon name={TOOL_ICON[c.slug] || 'grid'} /></span>
                <h3 className="d3">{c.label}</h3>
                <p className="body">{c.pitch}</p>
                <span className="linkbtn" style={{ marginTop: 'auto' }}>Explore {c.label} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="sec white line">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow" style={{ margin: 0 }}>Explore by suite</p>
            <h2 className="d2">See how the workspace <span className="serif" style={{ color: 'var(--ember-ink)' }}>connects together.</span></h2>
          </div>
          <PlatformExplorer />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="shot-row">
            <div className="shot-text">
              <p className="eyebrow" style={{ margin: 0 }}>Inside Bitrix24</p>
              <h2 className="d2">Pipelines, dashboards and <span className="serif" style={{ color: 'var(--ember-ink)' }}>live visibility.</span></h2>
              <p className="lead">Every call, WhatsApp chat, site visit and deal stage feeds straight into your Bitrix24 CRM and BI Builder dashboards.</p>
              <ul className="check">
                <li>Custom pipelines with automated stage rules and SLA alerts</li>
                <li>Live BI dashboards for management without manual spreadsheets</li>
                <li>CoPilot AI call summaries and field auto-fill on every deal</li>
              </ul>
              <div><Link className="btn primary" href="/contact">See it live in a demo</Link></div>
            </div>
            <div className="shot-frame mod-frame">
              <div className="shot-bar" aria-hidden="true"><i /><i /><i /><span>ausumnlabs.bitrix24.in · BI &amp; Operations</span></div>
              <Dashboard m={{ name: 'Bitrix24 CRM & BI' }} d={biDash} />
            </div>
          </div>
          <div className="shot-row flip">
            <div className="shot-text">
              <p className="eyebrow" style={{ margin: 0 }}>Automation &amp; AI</p>
              <h2 className="d2">Rules that follow up <span className="serif" style={{ color: 'var(--ember-ink)' }}>for your team.</span></h2>
              <p className="lead">Assign leads in seconds, trigger 15-minute callback tasks, send WhatsApp reminders and alert managers automatically.</p>
              <ul className="check">
                <li>No-code automation rules and Automation Studio workflows</li>
                <li>Manager escalation when a new lead is not called on time</li>
                <li>Connected to your website, portals, WhatsApp and telephony</li>
              </ul>
              <div><Link className="btn primary" href="/ai">Explore Bitrix24 AI</Link></div>
            </div>
            <PipelineDemo />
          </div>
        </div>
      </section>
      <WhyPartner />
      <CtaBand />
    </>
  );
}
