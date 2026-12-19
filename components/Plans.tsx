'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ENTERPRISE_TIERS, PLAN_ROWS, inr } from '@/lib/content';

type Card = { key: string; name: string; fit: string; size: string; price: string; per: string; save?: string; points: string[]; best: boolean; tiers?: boolean };

export function PlanCards() {
  const [vibe, setVibe] = useState(false);
  const [tier, setTier] = useState(0);
  const t = (on: boolean) => (on ? 'tab on' : 'tab');
  const ent = ENTERPRISE_TIERS[tier];

  const cards: Card[] = PLAN_ROWS.map((r) => {
    const y = r.tiers ? ent[2] : r.year;
    const size = r.tiers ? `${ent[0].toLocaleString('en-IN')} users, ${ent[1]}` : r.size;
    const points = (vibe ? ['Vibecode app builder', 'Unlimited Market apps and REST API'].concat(r.vibeExtra || []) : []).concat(r.points);
    return {
      key: r.key,
      name: vibe ? `${r.name} Vibe+` : r.name,
      fit: r.fit,
      size,
      price: vibe ? 'On request' : inr(y),
      per: vibe ? '' : '/year',
      save: vibe ? undefined : 'Annual plan · billed yearly',
      points,
      best: !!r.best,
      tiers: r.tiers
    };
  });
  const all: Card[] = vibe ? cards : [{ key: 'free', name: 'Free', fit: 'Explore before you upgrade', size: '1–2 users, 5 GB', price: '₹0', per: '', points: ['Basic CRM', 'Tasks, Kanban and Gantt', 'Chat and video calls'], best: false }, ...cards];

  return (
    <>
      <div className="row between" style={{ marginBottom: 24, gap: 16 }}>
        <div className="seg" role="group" aria-label="Plan family">
          <button type="button" className={t(!vibe)} aria-pressed={!vibe} onClick={() => setVibe(false)}>Essentials</button>
          <button type="button" className={t(vibe)} aria-pressed={vibe} onClick={() => setVibe(true)}>Vibe+ (GenAI)</button>
        </div>
        {!vibe && <span className="pill">Annual billing · price per company, not per user</span>}
      </div>
      {vibe && (
        <p className="notice">
          <b>Vibe+ Launch Offer (Dec 14 – Mar 10): up to 40% off Cloud Vibe+ annual plans.</b> Vibe+ is Bitrix24’s GenAI plan family (CoPilot, Vibecode app builder, AI agents and MCP). Heavy AI agent or external model (BYOK) workloads can also add <b>Vibe Credits</b>. Ask us for your annual quote.
        </p>
      )}
      <div className="plans-g">
        {all.map((p) => (
          <div key={p.key} className={p.best ? 'plan best' : 'plan'}>
            {p.best && <span className="plan-flag">Most popular</span>}
            <h2 className="h4" style={{ fontSize: 20 }}>{p.name}</h2>
            <p className="small">{p.fit}</p>
            <div className="price-row"><span className="price">{p.price}</span>{p.per && <span className="small">{p.per}</span>}</div>
            <span className="small">{p.save || (p.key === 'free' ? 'Free forever' : 'Ask us for an India quote')}</span>
            {p.tiers && !vibe ? (
              <div className="field">
                <label htmlFor="ent-tier" className="small" style={{ fontWeight: 600 }}>Users</label>
                <select id="ent-tier" value={tier} onChange={(e) => setTier(Number(e.target.value))}>
                  {ENTERPRISE_TIERS.map((x, i) => <option key={x[0]} value={i}>{x[0].toLocaleString('en-IN')} users, {x[1]}</option>)}
                </select>
              </div>
            ) : (
              <p className="small" style={{ fontWeight: 600, color: 'var(--text)' }}>{p.size}</p>
            )}
            <ul className="check">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="stack" style={{ gap: 8, marginTop: 'auto' }}>
              <Link className={p.best ? 'btn primary small' : 'btn ghost small'} href={`/contact?interest=plans&plan=${encodeURIComponent(p.name)}`}>Get a quote</Link>
              {p.key !== 'free' && !vibe && <Link className="linkbtn" style={{ justifyContent: 'center', fontSize: 13 }} href={`/plans/${p.key}`}>Full {p.name} details →</Link>}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export function PlanFinder() {
  const [s, set] = useState({ team: 1, auto: 0, ai: 0, host: 0 });
  type K = keyof typeof s;
  const quiz: Array<[K, string, string[]]> = [
    ['team', 'How many people will use it?', ['Up to 5', 'Up to 50', 'Up to 100', '250 or more']],
    ['auto', 'Do you need sales automation, call tracking or RPA?', ['Not yet', 'Yes']],
    ['ai', 'Do you want custom apps or heavy AI use?', ['No', 'Yes']],
    ['host', 'Must it run on your own server?', ['No, Cloud is fine', 'Yes']]
  ];
  let tier = ['Basic', 'Standard', 'Professional', 'Enterprise'][s.team];
  if (s.auto === 1 && (tier === 'Basic' || tier === 'Standard')) tier = 'Professional';
  const row = PLAN_ROWS.find((r) => r.name === tier);
  let result: { plan: string; why: string; price?: string };
  if (s.host === 1) result = { plan: s.team === 3 ? 'On-Premise Enterprise' : 'On-Premise Business', why: 'You need your own server, so On-Premise is the right family. We will size the edition to your users and check which AI features you need.' };
  else if (s.ai === 1) result = { plan: `${tier} Vibe+`, why: `You want custom apps or heavy AI use, so Vibe+ adds Vibecode and higher limits to the ${tier} plan.` };
  else result = { plan: tier, why: s.auto === 1 ? 'Sales automation, call tracking and RPA start at Professional.' : 'This covers your team size and needs today. You can move up as you grow.', price: row ? `${inr(row.year)}/year` : undefined };

  return (
    <div className="g2">
      <div className="stack" style={{ gap: 22 }}>
        <h2 className="d2">Find your starting plan.</h2>
        {quiz.map(([key, q, opts]) => (
          <fieldset className="fieldset" key={key}>
            <legend className="h4">{q}</legend>
            <div className="opts">
              {opts.map((l, i) => (
                <button key={l} type="button" className={s[key] === i ? 'opt on' : 'opt'} aria-pressed={s[key] === i} onClick={() => set({ ...s, [key]: i })}>{l}</button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="result dark" aria-live="polite">
        <span className="eyebrow" style={{ margin: 0 }}>Suggested start</span>
        <h3 className="d2">{result.plan}</h3>
        {result.price && <p className="d3" style={{ color: 'var(--amber)' }}>{result.price}</p>}
        <p className="body">{result.why}</p>
        <div className="row btns"><Link className="btn primary" href={`/contact?interest=plans&plan=${encodeURIComponent(result.plan)}`}>Confirm this with us</Link></div>
        <p className="small">A starting point only. We confirm the fit in a short call.</p>
      </div>
    </div>
  );
}

const TEAM_SIZES = [5, 15, 25, 50, 100, 250];
const SEAT_RATES = [1000, 1500, 2500];

export function CostCalculator() {
  const [users, setUsers] = useState(25);
  const [seatRate, setSeatRate] = useState(1500);

  const plan =
    users <= 5 ? PLAN_ROWS[0] : users <= 50 ? PLAN_ROWS[1] : users <= 100 ? PLAN_ROWS[2] : PLAN_ROWS[3];
  const bitrixAnnual = plan.year;
  const perUserAnnual = users * seatRate * 12;
  const savings = perUserAnnual - bitrixAnnual;

  return (
    <div className="g2">
      <div className="stack" style={{ gap: 22 }}>
        <div className="stack" style={{ gap: 8 }}>
          <p className="eyebrow" style={{ margin: 0 }}>Flat-rate vs. per-user CRM</p>
          <h2 className="d2">See how much annual flat pricing saves.</h2>
          <p className="body">Most CRMs charge per user every month. Bitrix24 charges one annual price for your whole company.</p>
        </div>
        <fieldset className="fieldset">
          <legend className="h4">Team size (users)</legend>
          <div className="opts">
            {TEAM_SIZES.map((n) => (
              <button key={n} type="button" className={users === n ? 'opt on' : 'opt'} aria-pressed={users === n} onClick={() => setUsers(n)}>
                {n} users
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="fieldset">
          <legend className="h4">Typical per-user CRM price (per user / month)</legend>
          <div className="opts">
            {SEAT_RATES.map((r) => (
              <button key={r} type="button" className={seatRate === r ? 'opt on' : 'opt'} aria-pressed={seatRate === r} onClick={() => setSeatRate(r)}>
                {inr(r)}/user
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="result dark" aria-live="polite">
        <span className="eyebrow" style={{ margin: 0 }}>Bitrix24 {plan.name} (Annual)</span>
        <h3 className="d2">{inr(bitrixAnnual)}<span className="small" style={{ fontWeight: 400 }}> /year</span></h3>
        <p className="body">
          A {users}-user team on a {inr(seatRate)}/user/month CRM pays <b>{inr(perUserAnnual)}/year</b>.
          {savings > 0 ? <> You save roughly <b style={{ color: 'var(--amber)' }}>{inr(savings)}/year</b> with Bitrix24.</> : null}
        </p>
        <div className="row btns">
          <Link className="btn primary" href={`/contact?interest=plans&plan=${encodeURIComponent(plan.name)}`}>Get a written quote</Link>
        </div>
        <p className="small">Illustrative comparison based on Bitrix24 India annual list prices; GST extra.</p>
      </div>
    </div>
  );
}
