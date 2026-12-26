'use client';

import Link from 'next/link';
import { useState } from 'react';
import { trackEvent } from '@/lib/analytics';

type Currency = 'INR' | 'AED';

const LEADS = [50, 150, 300, 600];
const DELAYS: Array<{ label: string; lossPct: number }> = [
  { label: 'Under 15 min', lossPct: 0.04 },
  { label: '1–4 hours', lossPct: 0.14 },
  { label: 'Next day / often missed', lossPct: 0.28 }
];
const DEAL_VALUES: Record<Currency, number[]> = {
  INR: [50000, 150000, 300000],
  AED: [10000, 25000, 60000]
};

const fmt = (n: number, cur: Currency) =>
  cur === 'INR' ? `₹${n.toLocaleString('en-IN')}` : `AED ${n.toLocaleString('en-US')}`;

export function RoiCalculator() {
  const [cur, setCur] = useState<Currency>('INR');
  const [leads, setLeads] = useState(150);
  const [delayIdx, setDelayIdx] = useState(1);
  const [dealIdx, setDealIdx] = useState(1);

  const dealVal = DEAL_VALUES[cur][dealIdx] ?? DEAL_VALUES[cur][1];
  const lossPct = DELAYS[delayIdx]?.lossPct ?? 0.14;
  // Conservative 5% close rate on recovered enquiries
  const recoveredLeads = Math.max(1, Math.round(leads * lossPct));
  const monthlyRecoveredDeals = Math.max(1, Math.round(recoveredLeads * 0.08 * 10) / 10);
  const annualRecovered = Math.round(monthlyRecoveredDeals * 12 * dealVal);
  const note = `ROI estimate (${cur}): ${leads} leads/mo, delay "${DELAYS[delayIdx].label}", avg deal ${fmt(dealVal, cur)}.`;

  return (
    <div className="g2">
      <div className="stack" style={{ gap: 22 }}>
        <fieldset className="fieldset">
          <legend className="h4">Currency / Market</legend>
          <div className="opts">
            {(['INR', 'AED'] as Currency[]).map((c) => (
              <button
                key={c}
                type="button"
                className={cur === c ? 'opt on' : 'opt'}
                aria-pressed={cur === c}
                onClick={() => setCur(c)}
              >
                {c === 'INR' ? 'India (₹ INR)' : 'Dubai / UAE (AED)'}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="fieldset">
          <legend className="h4">Monthly enquiries (calls, WhatsApp, portals, ads)</legend>
          <div className="opts">
            {LEADS.map((n) => (
              <button key={n} type="button" className={leads === n ? 'opt on' : 'opt'} aria-pressed={leads === n} onClick={() => setLeads(n)}>
                {n}+ / month
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="fieldset">
          <legend className="h4">Typical first response time today</legend>
          <div className="opts">
            {DELAYS.map((d, i) => (
              <button key={d.label} type="button" className={delayIdx === i ? 'opt on' : 'opt'} aria-pressed={delayIdx === i} onClick={() => setDelayIdx(i)}>
                {d.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="fieldset">
          <legend className="h4">Average commission or deal value</legend>
          <div className="opts">
            {DEAL_VALUES[cur].map((v, i) => (
              <button key={v} type="button" className={dealIdx === i ? 'opt on' : 'opt'} aria-pressed={dealIdx === i} onClick={() => setDealIdx(i)}>
                {fmt(v, cur)}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="result dark" aria-live="polite">
        <span className="eyebrow" style={{ margin: 0 }}>Estimated recovery with Bitrix24</span>
        <h2 className="d2" style={{ color: 'var(--amber)' }}>{fmt(annualRecovered, cur)}<span className="small" style={{ color: 'var(--ink-soft)', fontWeight: 400 }}> /year</span></h2>
        <p className="body">
          With 15-minute callback SLAs, WhatsApp reminders and CoPilot follow-ups, you recover roughly <b>{recoveredLeads} enquiries/month</b> ({monthlyRecoveredDeals} extra closed deals/month).
        </p>
        <div className="row btns">
          <Link
            className="btn primary"
            href={`/contact?type=audit&interest=bitrix24&topic=${encodeURIComponent(note)}`}
            onClick={() => trackEvent('roi_calculator_cta', { currency: cur, leads, annual_recovered: annualRecovered })}
          >
            Get a free CRM audit →
          </Link>
        </div>
        <p className="small">Illustrative estimate based on typical lead-response drop-off; actual results depend on your close rate.</p>
      </div>
    </div>
  );
}
