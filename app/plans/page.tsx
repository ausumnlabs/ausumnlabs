import Link from 'next/link';
import { CtaBand, JsonLd } from '@/components/ui';
import { CostCalculator, PlanCards } from '@/components/Plans';
import { PRICES_CHECKED } from '@/lib/content';
import { breadcrumbLd, pageMeta } from '@/lib/seo';
import { PlansHero, PlansNav } from './shared';

export const metadata = pageMeta({
  title: 'Bitrix24 Price in India (₹): Cloud and Vibe+ Plans',
  ogTitle: 'Bitrix24 plans in rupees, for your whole team.',
  description: 'Bitrix24 yearly prices in India in rupees: Basic ₹22,920, Standard ₹57,480, Professional ₹1,15,080 and Enterprise from ₹2,30,280 per year. Compare plans and get a quote from Ausumn Labs.',
  path: '/plans',
  keywords: ['Bitrix24 pricing India', 'Bitrix24 price', 'Bitrix24 plans', 'Bitrix24 Vibe+ price', 'Bitrix24 INR price']
});

export default function PlansPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Plans', '/plans']])} />
      <PlansHero />
      <PlansNav current="/plans" />
      <section className="sec">
        <div className="wrap">
          <PlanCards />
          <p className="small" style={{ marginTop: 20 }}>
            Bitrix24 India annual list prices in rupees, shown per organization per year (not per user), as published on bitrix24.in on {PRICES_CHECKED}. GST and other taxes may apply.
            Prices are set by Bitrix24 and can change. For partner offers and a written quote, <Link href="/contact?interest=plans">ask us</Link>.
          </p>
          <div className="g2" style={{ marginTop: 28 }}>
            <div className="card">
              <span className="pill ember">GenAI add-on</span>
              <h3 className="h4" style={{ fontSize: 20 }}>Vibe Credits for heavy GenAI workloads</h3>
              <p className="body">Everyday CoPilot prompts and built-in AI tools are included in Vibe+ annual plans. For high-volume AI agents, custom Vibecode micro-apps, or external model (BYOK) runs, you can add consumption-based Vibe Credits.</p>
              <Link className="linkbtn" style={{ marginTop: 'auto' }} href="/contact?interest=ai">Ask about GenAI and Vibe Credits →</Link>
            </div>
            <div className="card">
              <span className="pill">Bitrix24 Silver Partner</span>
              <h3 className="h4" style={{ fontSize: 20 }}>Buy and renew through Ausumn Labs</h3>
              <ul className="check">
                <li>Guidance across Essentials, Vibe+ (GenAI) and On-Premise</li>
                <li>Indian rupee invoicing with GST and annual renewal reminders</li>
                <li>Live demo portal before you buy, plus setup and team training</li>
              </ul>
              <Link className="linkbtn" style={{ marginTop: 'auto' }} href="/about/partner">See partner benefits →</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="sec white line">
        <div className="wrap">
          <CostCalculator />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
