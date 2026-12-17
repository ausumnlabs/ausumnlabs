import Link from 'next/link';
import { CtaBand, JsonLd } from '@/components/ui';
import { Hero } from '@/components/Hero';
import { TILES } from '@/lib/hero-tiles';
import { SOLUTIONS } from '@/lib/content';
import { breadcrumbLd, pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Bitrix24 Solutions by Business Size, Role & Need',
  ogTitle: 'Bitrix24 tailored to your team size, role and goals.',
  description: 'Explore Bitrix24 CRM solutions by business size (Solo, Small Business, Enterprise), role (Marketing, HR, Project Management, Customer Service) and need (Productivity, Communication, Leadership, Mobility).',
  path: '/solutions',
  keywords: ['Bitrix24 solutions', 'Bitrix24 small business', 'Bitrix24 enterprise', 'Bitrix24 HR', 'Bitrix24 marketing', 'Bitrix24 customer service']
});

const GROUPS: Array<['Business size' | 'Role' | 'Need', string, string]> = [
  ['Business size', 'By business size', 'From solo founders to 10,000-user enterprises.'],
  ['Role', 'By role & department', 'Dedicated setups for every team in your company.'],
  ['Need', 'By business need', 'Fix productivity, communication, visibility and field mobility.']
];

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Solutions', '/solutions']])} />
      <Hero
        eyebrow="Bitrix24 Solutions"
        title="One workspace, shaped to your size, role and goal."
        lead="Explore how Ausumn Labs configures Bitrix24 CRM and GenAI across startups, SMBs, enterprises and every department."
        tiles={TILES.bitrix24}
        size="sm"
        actions={<><Link className="btn primary" href="/contact">Book a free demo</Link><Link className="btn ghost" href="/industries">Browse by industry</Link></>}
      />
      {GROUPS.map(([group, title, lead], idx) => (
        <section key={group} className={idx % 2 === 1 ? 'sec white line' : 'sec'}>
          <div className="wrap">
            <div className="head">
              <p className="eyebrow" style={{ margin: 0 }}>{group}</p>
              <h2 className="d2">{title}</h2>
              <p className="lead">{lead}</p>
            </div>
            <div className="g3">
              {SOLUTIONS.filter((s) => s.group === group).map((s) => (
                <Link key={s.slug} className="card" href={`/solutions/${s.slug}`}>
                  <span className="pill ember">{s.label}</span>
                  <h3 className="d3">{s.title}</h3>
                  <p className="body">{s.lead}</p>
                  <span className="linkbtn" style={{ marginTop: 'auto' }}>Explore solution →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  );
}
