import Link from 'next/link';
import { CtaBand, JsonLd, PageHero, SubNav } from '@/components/ui';
import { TILES } from '@/lib/hero-tiles';
import { breadcrumbLd, pageMeta } from '@/lib/seo';
import { ABOUT_NAV as aboutNav } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Bitrix24 Silver Partner Certificate — Ausumn Team Online Service Private Limited',
  ogTitle: 'Certified Bitrix24 Silver Partner (Ausumn Team Online Service Private Limited).',
  description: 'Ausumn Labs is a part of Ausumn Team Online Service Private Limited, a certified Bitrix24 Silver Partner in Bengaluru helping businesses plan, deploy, customize, integrate and train teams on Bitrix24.',
  path: '/about/partner',
  keywords: ['Bitrix24 Silver Partner', 'Ausumn Team Online Service Private Limited', 'certified Bitrix24 partner India', 'Bitrix24 partner Bengaluru']
});

export default function Partner() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['About', '/about'], ['Partner credentials', '/about/partner']])} />
      <PageHero eyebrow="Partner credentials" title="Why you can trust our Bitrix24 work." tiles={TILES.about} />
      <SubNav label="Company" items={aboutNav} current="/about/partner" />
      <section className="sec">
        <div className="wrap g2" style={{ alignItems: 'center' }}>
          <div className="stack" style={{ gap: 18 }}>
            <span className="pill ember">Bitrix24 Silver Partner · Valid until March 6, 2027</span>
            <h2 className="d2">A certified partner, close to your team.</h2>
            <p className="lead">Ausumn Labs is a part of <b>Ausumn Team Online Service Private Limited</b>, certified as a Bitrix24 Silver Partner. We help businesses plan, deploy, configure, customize, integrate and train employees from Bengaluru — serving India and Dubai.</p>
            <ul className="check">
              <li>Help with Bitrix24 licences, upgrades and annual renewals with GST invoicing</li>
              <li>Help choosing between Essentials, Vibe+ (GenAI) and On-Premise</li>
              <li>Live sandbox demos before you commit to a plan</li>
              <li>Local implementation, training and ongoing support</li>
              <li>One accountable team for setup, apps and integrations</li>
            </ul>
            <div className="row btns"><Link className="btn primary" href="/contact">Talk to our team</Link></div>
          </div>
          <div className="card" style={{ padding: 16, alignItems: 'center' }}>
            <img
              src="/brand/bitrix24-silver-partner-certificate.png"
              width={595}
              height={842}
              alt="Official Bitrix24 Silver Partner Certificate issued to Ausumn Team Online Service Private Limited"
              style={{ width: '100%', maxWidth: 420, height: 'auto', borderRadius: 12, border: '1px solid var(--line)' }}
            />
            <p className="small" style={{ marginTop: 10, textAlign: 'center' }}>
              Official Bitrix24 Silver Partner Certificate issued to Ausumn Team Online Service Private Limited (valid until March 6, 2027).
            </p>
          </div>
        </div>
      </section>
      <section className="sec white line">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow" style={{ margin: 0 }}>What we add as a partner</p>
            <h2 className="d2">More than a licence. A working system.</h2>
            <p className="lead">Buying Bitrix24 takes minutes. As a Silver Partner, we handle the setup, integrations and adoption that make it pay off.</p>
          </div>
          <div className="g3">
            <div className="card">
              <h3 className="h4">Licences, Vibe+ and renewals</h3>
              <p className="body">Right-sized annual plans across Cloud, Vibe+ (GenAI), Vibe Credits and On-Premise, with Indian GST invoicing and timely renewal reminders.</p>
            </div>
            <div className="card">
              <h3 className="h4">Implementation and workflows</h3>
              <p className="body">Discovery, custom CRM pipelines, smart processes, user roles and automation rules built around how your team actually sells and delivers.</p>
            </div>
            <div className="card">
              <h3 className="h4">Integrations and REST API</h3>
              <p className="body">Connect WhatsApp, telephony/IVR, property portals, Tally or ERP, payment gateways and your website or mobile app into one CRM.</p>
            </div>
            <div className="card">
              <h3 className="h4">Data migration</h3>
              <p className="body">Clean audit, field mapping, duplicate checks and test imports from Excel, Zoho, HubSpot or Salesforce before final go-live.</p>
            </div>
            <div className="card">
              <h3 className="h4">On-Premise setup and support</h3>
              <p className="body">Server sizing, installation, security hardening, updates and ongoing maintenance for businesses running Bitrix24 on their own infrastructure.</p>
            </div>
            <div className="card">
              <h3 className="h4">Training and adoption</h3>
              <p className="body">Role-based live training for sales, managers and admins, recorded walkthroughs and ongoing helpdesk support after launch.</p>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
