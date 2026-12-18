import { CtaBand, JsonLd } from '@/components/ui';
import { Hero } from '@/components/Hero';
import { TILES } from '@/lib/hero-tiles';
import { RoiCalculator } from '@/components/RoiCalculator';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Bitrix24 CRM ROI & Lead Recovery Calculator (India & Dubai)',
  ogTitle: 'How many leads are slipping through slow follow-ups?',
  description: 'Calculate how much annual revenue or commission your India or Dubai team can recover with Bitrix24 15-minute SLA alerts, WhatsApp automation and CoPilot AI.',
  path: '/roi-calculator',
  keywords: ['CRM ROI calculator', 'Bitrix24 ROI calculator', 'real estate lead leakage calculator', 'Bitrix24 partner India Dubai']
});

export default function RoiPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['ROI Calculator', '/roi-calculator']])} />
      <Hero
        eyebrow="Interactive ROI & Lead Calculator"
        title={['See what missed ', 'follow-ups cost you.']}
        lead="Pick your market (India or Dubai), monthly enquiry volume and response speed to estimate the revenue you can recover with Bitrix24."
        tiles={TILES.plans}
        size="sm"
      />
      <section className="sec">
        <div className="wrap">
          <RoiCalculator />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
