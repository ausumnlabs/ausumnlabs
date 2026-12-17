import Link from 'next/link';
import { Check, CtaBand, JsonLd } from '@/components/ui';
import { breadcrumbLd, pageMeta, serviceLd } from '@/lib/seo';
import { B24Hero, B24Nav, WhyPartner } from '../shared';

const description =
  'Bitrix24 Desktop (Mac/Windows), Mobile (iOS/Android), 850+ Marketplace apps, REST API and custom Ausumn Labs apps like FieldTrack and Real Estate CRM.';

export const metadata = pageMeta({
  title: 'Bitrix24 Apps: Desktop, Mobile & 850+ Marketplace Integrations',
  ogTitle: 'Desktop, mobile and 850+ Marketplace apps.',
  description,
  path: '/bitrix24/apps',
  keywords: ['Bitrix24 apps', 'Bitrix24 mobile app', 'Bitrix24 desktop app', 'Bitrix24 Marketplace', 'Bitrix24 REST API developer India']
});

export default function AppsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([['Bitrix24', '/bitrix24'], ['Apps & Market', '/bitrix24/apps']]),
          serviceLd({ name: 'Bitrix24 Apps & Custom Development', serviceType: 'CRM App Development', description, path: '/bitrix24/apps' })
        ]}
      />
      <B24Hero
        eyebrow="Bitrix24 Apps & Marketplace"
        title="Work on web, Mac, Windows, iOS and Android."
        lead="Connect 850+ Bitrix24 Market apps, build internal tools with Vibecode or REST API, and run field teams from mobile."
      />
      <B24Nav current="/bitrix24/apps" />
      <section className="sec">
        <div className="wrap g3">
          <div className="card">
            <span className="pill">Desktop &amp; Web</span>
            <h2 className="h4" style={{ fontSize: 20 }}>Mac &amp; Windows Desktop App</h2>
            <p className="body">Fast native desktop app for team chat, HD video calls, Drive file sync and instant CRM notifications without keeping 10 browser tabs open.</p>
          </div>
          <div className="card">
            <span className="pill">iOS &amp; Android</span>
            <h2 className="h4" style={{ fontSize: 20 }}>Mobile CRM &amp; Field App</h2>
            <p className="body">Update deals after site visits, log calls, send WhatsApp messages, approve requests and track tasks from anywhere.</p>
          </div>
          <div className="card">
            <span className="pill ember">850+ Integrations</span>
            <h2 className="h4" style={{ fontSize: 20 }}>Bitrix24 Market &amp; REST API</h2>
            <p className="body">Install ready Market connectors for WhatsApp, telephony, Tally and portals — or let Ausumn Labs build custom REST API &amp; Vibecode apps.</p>
          </div>
        </div>
      </section>
      <section className="sec white line">
        <div className="wrap g2">
          <div className="stack" style={{ gap: 18 }}>
            <span className="pill ember">Built by Ausumn Labs</span>
            <h2 className="d2">Our own apps &amp; custom modules on Bitrix24.</h2>
            <p className="body">When standard Market apps are not enough, we build custom Bitrix24 apps, smart processes and mobile companions tailored to your workflow.</p>
            <div className="row btns">
              <Link className="btn primary" href="/services/fieldtrack">Explore Ausumn FieldTrack</Link>
              <Link className="btn ghost" href="/real-estate">See Real Estate CRM</Link>
            </div>
          </div>
          <div className="card">
            <h3 className="h4">What we build &amp; connect</h3>
            <Check
              items={[
                'Broker, Builder & Agency CRM modules on Bitrix24',
                'Ausumn FieldTrack for live GPS attendance & field staff',
                'Unlimited REST API & Market access on Vibe+ plans',
                'MCP server connections for ChatGPT, Claude and external AI'
              ]}
            />
          </div>
        </div>
      </section>
      <WhyPartner />
      <CtaBand />
    </>
  );
}
