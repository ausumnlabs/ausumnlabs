import Link from 'next/link';
import { Check, CtaBand, Faq, JsonLd } from '@/components/ui';
import { breadcrumbLd, faqLd, pageMeta, serviceLd } from '@/lib/seo';
import { B24Hero, B24Nav, WhyPartner } from '../shared';

const description =
  'Bitrix24 security and compliance for India and Dubai businesses: SOC 2 Type II, ISO 27001, GDPR, 2FA, role-based CRM permissions, audit logs and On-Premise self-hosting.';

export const metadata = pageMeta({
  title: 'Bitrix24 Security, Compliance & On-Premise Data Control',
  ogTitle: 'Enterprise-grade security and data control.',
  description,
  path: '/bitrix24/security',
  keywords: ['Bitrix24 security', 'Bitrix24 SOC 2 ISO 27001', 'Bitrix24 GDPR', 'Bitrix24 permissions', 'Bitrix24 On-Premise security India Dubai']
});

const SECURITY_FAQS = [
  {
    q: 'Is Bitrix24 SOC 2 and ISO 27001 compliant?',
    a: 'Bitrix24 Cloud operates on infrastructure certified for SOC 2 Type II and ISO/IEC 27001, with TLS encryption in transit, AES-256 encryption at rest and GDPR compliance.'
  },
  {
    q: 'Does Bitrix24 use our CRM data to train AI models?',
    a: 'Bitrix24 states that CoPilot AI inputs and customer data are not used to train public AI models. We also configure role-based AI access during implementation.'
  },
  {
    q: 'What if our company requires strict local data residency in India or UAE?',
    a: 'You can deploy Bitrix24 On-Premise on your own server or private cloud in India or the UAE, giving you full database, network and source-code control.'
  }
];

export default function SecurityPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([['Bitrix24', '/bitrix24'], ['Security', '/bitrix24/security']]),
          serviceLd({ name: 'Bitrix24 Security & On-Premise Setup', serviceType: 'CRM Security & Compliance', description, path: '/bitrix24/security' }),
          faqLd(SECURITY_FAQS)
        ]}
      />
      <B24Hero
        eyebrow="Bitrix24 Security & Compliance"
        title="Keep customer data locked to the right people."
        lead="Two-factor authentication, granular CRM permissions, audit logs, SOC 2 / ISO 27001 cloud infrastructure and self-hosted On-Premise options."
      />
      <B24Nav current="/bitrix24/security" />
      <section className="sec">
        <div className="wrap g2">
          <div className="card">
            <span className="pill">Access &amp; governance</span>
            <h2 className="h4" style={{ fontSize: 22 }}>Built-in platform controls</h2>
            <Check
              items={[
                'Two-factor authentication (2FA) enforced across users',
                'Role-based access for leads, deals, branches and files',
                'Export restrictions so agents cannot download your database',
                'Login history, IP restrictions and Active Directory / SSO (Enterprise)'
              ]}
            />
          </div>
          <div className="card">
            <span className="pill ember">Infrastructure &amp; residency</span>
            <h2 className="h4" style={{ fontSize: 22 }}>Cloud compliance or your own server</h2>
            <Check
              items={[
                'SOC 2 Type II, ISO/IEC 27001 and GDPR-aligned Cloud',
                'TLS encryption in transit and daily automated backups',
                'On-Premise edition for India/UAE local server residency',
                'Configured and hardened by Ausumn Labs DevOps team'
              ]}
            />
            <div style={{ marginTop: 'auto', paddingTop: 12 }}>
              <Link className="linkbtn" href="/plans/on-premise">Compare Cloud vs On-Premise →</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="sec white line">
        <div className="wrap" style={{ maxWidth: 920 }}>
          <div className="head"><h2 className="d2">Security questions buyers ask</h2></div>
          <Faq items={SECURITY_FAQS} />
        </div>
      </section>
      <WhyPartner />
      <CtaBand />
    </>
  );
}
