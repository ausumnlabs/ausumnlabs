// Industry modules built and tested in our Bitrix24 portal. Dashboards mirror the stages and
// demo data there (fictional names and figures only, never real customer records).
export type Dash = {
  hello: string; sub: string; tag: string;
  kpis: Array<[string, string]>; // [value, label]; the first is highlighted
  grid: {
    title: string;
    legend: Array<[string, string]>; // [status, colour]; cells use the index; legend[0] drives the "X of Y" note
    groups: Array<{ name: string; cols: string[]; rows: Array<[string, string]> }>; // [row label, one status digit per column]
  };
  pipe: { title: string; rows: Array<[string, number]> };
  side: { title: string; stats: Array<[string, string]> };
};
export type IndustryModule = {
  key: string; label: string; name: string; text: string; href: string;
  parts: string[]; dash?: Dash; shot?: { src: string; w: number; h: number; alt: string };
};

// Dark enough for white cell text.
const G = '#3D9B5C', Y = '#C98F1E', O = '#D9813E', R = '#C2482A', B = '#3B67C9', S = '#8A96A3';

export const INDUSTRY_MODULES: IndustryModule[] = [
  { key: 're', label: 'Real estate', name: 'Broker, Builder and Agency CRM', href: '/real-estate',
    text: 'Our own real estate modules: property inventory, buyer matching, site visits, unit cost sheets and channel partner commissions.',
    parts: ['Broker CRM', 'Builder CRM', 'Agency CRM', 'Unit inventory'],
    shot: { src: '/screens/broker-overview.webp', w: 1600, h: 1522, alt: 'Broker CRM overview dashboard in Bitrix24' } },
  { key: 'hc', label: 'Healthcare', name: 'Clinic CRM', href: '/industries/healthcare',
    text: 'Patients, appointments, treatment plans and lab orders linked on one record, with WhatsApp reminders and insurance pre-auth tracking.',
    parts: ['Patients', 'Appointments', 'Treatment plans', 'Lab orders'],
    dash: {
      hello: 'Good morning — clinic at a glance', sub: '8 patients · 7 appointments today · 2 follow-ups due', tag: 'Ausumn Clinic (Demo)',
      kpis: [['14', 'Appointments today'], ['3', 'Checked in'], ['2', 'Follow-ups due'], ['₹2.66 L', 'Treatment plans open'], ['₹8,250', 'Collected today']],
      grid: { title: "Today's schedule — OPD",
        legend: [['Open', S], ['Booked', Y], ['Confirmed', B], ['Checked in', O], ['Consulted', G], ['No-show', R]],
        groups: [
          { name: 'Morning OPD', cols: ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30'],
            rows: [['Ortho', '443210'], ['Cardio', '430121'], ['Gynae', '442100'], ['Paeds', '543020']] },
          { name: 'Evening OPD', cols: ['4:00', '4:30', '5:00', '5:30', '6:00', '6:30'],
            rows: [['Ortho', '211000'], ['Cardio', '120100'], ['Gynae', '201010'], ['Paeds', '310200']] }] },
      pipe: { title: 'Patient enquiries', rows: [['New Enquiry', 1], ['Callback Done', 2], ['Appointment Booked', 1], ['Visited', 1], ['Treatment Advised', 1]] },
      side: { title: 'Lab and billing', stats: [['₹9,950', 'Lab orders'], ['1', 'Report ready'], ['1', 'Pre-auth pending']] } } },
  { key: 'mf', label: 'Manufacturing', name: 'Factory CRM', href: '/industries/manufacturing',
    text: 'From dealer quotation to production order, quality check, dispatch and after-sales service tickets.',
    parts: ['Quotations', 'Production orders', 'Dispatches', 'Service tickets'],
    dash: {
      hello: 'Good morning — factory at a glance', sub: '5 work orders · 2 lines running · 1 QC hold', tag: 'Ausumn Works (Demo)',
      kpis: [['5', 'Open work orders'], ['82%', 'Line utilisation'], ['1', 'In quality check'], ['₹48.6 L', 'Quotes in pipeline'], ['3', 'Dispatches this week']],
      grid: { title: 'Shop floor — machines',
        legend: [['Running', G], ['Setup', B], ['QC hold', Y], ['Idle', S], ['Breakdown', R]],
        groups: [
          { name: 'Line A — Fabrication', cols: ['CNC 1', 'CNC 2', 'Laser', 'Bend', 'Weld'],
            rows: [['Shift A', '00102'], ['Shift B', '01030'], ['Shift C', '33303']] },
          { name: 'Line B — Assembly', cols: ['Press', 'Busbar', 'Paint', 'Assy 1', 'Assy 2'],
            rows: [['Shift A', '00204'], ['Shift B', '10020'], ['Shift C', '33333']] }] },
      pipe: { title: 'Production orders', rows: [['Planned', 1], ['Material Issued', 1], ['In Production', 1], ['Quality Check', 1], ['Ready to Dispatch', 1]] },
      side: { title: 'Dispatch and service', stats: [['3', 'Dispatches due'], ['2', 'Open service tickets'], ['98.2%', 'First-pass yield']] } } },
  { key: 'it', label: 'IT services', name: 'IT Services CRM', href: '/industries/professional-services',
    text: 'Projects from kickoff to go-live, support tickets with SLAs, and AMC contracts that remind you before renewal.',
    parts: ['Projects', 'Support tickets', 'AMC contracts', 'Services sales'],
    dash: {
      hello: 'Good morning — delivery at a glance', sub: '5 projects · 4 open tickets · 1 AMC due', tag: 'Ausumn Tech (Demo)',
      kpis: [['5', 'Active projects'], ['₹39.5 L', 'Project value'], ['4', 'Open tickets'], ['1', 'P1 critical'], ['₹5.16 L', 'AMC value']],
      grid: { title: 'Team capacity — this week',
        legend: [['Billable', G], ['Planned', B], ['Support', O], ['Free', S], ['Leave', R]],
        groups: [
          { name: 'Delivery team', cols: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
            rows: [['Asha', '00001'], ['Vikas', '00011'], ['Neel', '01100'], ['Rhea', '00330']] },
          { name: 'Support desk', cols: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
            rows: [['Kiran', '22222'], ['Tara', '22234'], ['Om', '22422']] }] },
      pipe: { title: 'Services sales', rows: [['New Lead', 1], ['Discovery Call', 1], ['Proposal Sent', 2], ['Negotiation', 1], ['Contract Review', 1]] },
      side: { title: 'SLA health', stats: [['92%', 'Tickets in SLA'], ['1', 'AMC renewal due'], ['3.4 h', 'Avg first response']] } } },
  { key: 'ed', label: 'Education', name: 'Institute CRM', href: '/industries/education',
    text: 'Admissions from enquiry to enrolment, student records and fee collection with automatic reminders.',
    parts: ['Admissions', 'Students', 'Fee collections', 'Corporate training'],
    dash: {
      hello: 'Good morning — admissions at a glance', sub: '6 applications · 1 enrolled · 1 fee pending', tag: 'Ausumn Institute (Demo)',
      kpis: [['42', 'Enquiries this month'], ['6', 'In admissions'], ['1', 'Fee pending'], ['₹19.1 L', 'Admissions pipeline'], ['86%', 'Seats filled']],
      grid: { title: 'Seat availability — 2026 batches',
        legend: [['Open', G], ['Filling', Y], ['Almost full', O], ['Full', R]],
        groups: [
          { name: 'Degree programmes', cols: ['Sec A', 'Sec B', 'Sec C', 'Sec D'],
            rows: [['MBA', '3321'], ['B.Tech', '3210'], ['BBA', '2100'], ['Data Sci', '3200']] },
          { name: 'School', cols: ['Sec A', 'Sec B', 'Sec C', 'Sec D'],
            rows: [['Class 9', '3332'], ['Class 10', '3321'], ['Class 11', '2210'], ['Class 12', '1000']] }] },
      pipe: { title: 'Admissions', rows: [['Enquiry', 1], ['Counselling', 2], ['Campus Visit', 1], ['Fee Pending', 1], ['Enrolled', 1]] },
      side: { title: 'Fee collections', stats: [['₹12.4 L', 'Collected this term'], ['₹3.6 L', 'Due this week'], ['7', 'Reminders sent today']] } } },
  { key: 'rt', label: 'Retail', name: 'Retail CRM', href: '/industries/retail',
    text: 'Orders from placement to delivery, returns and service requests, plus a pipeline for bulk and corporate orders.',
    parts: ['Orders', 'Returns', 'Service requests', 'Bulk orders'],
    dash: {
      hello: 'Good morning — store at a glance', sub: '5 orders in progress · 1 out for delivery · 2 returns', tag: 'Ausumn Store (Demo)',
      kpis: [['5', 'Open orders'], ['₹60,547', 'Open order value'], ['1', 'Out for delivery'], ['2', 'Returns'], ['4.6', 'Average rating']],
      grid: { title: 'Stock by store',
        legend: [['In stock', G], ['Low', Y], ['Reorder', O], ['Out of stock', R]],
        groups: [
          { name: 'Bengaluru stores', cols: ['Phones', 'Laptops', 'TVs', 'Audio', 'Wearables'],
            rows: [['Indiranagar', '00102'], ['Koramangala', '01030'], ['Whitefield', '20013']] },
          { name: 'Warehouses', cols: ['Phones', 'Laptops', 'TVs', 'Audio', 'Wearables'],
            rows: [['Hosur WH', '00000'], ['Online', '01200']] }] },
      pipe: { title: 'Orders', rows: [['Placed', 1], ['Packed', 1], ['Shipped', 2], ['Out for Delivery', 1], ['Delivered', 1]] },
      side: { title: 'Bulk and corporate orders', stats: [['₹6.8 L', 'Bulk pipeline'], ['3', 'Service requests'], ['1.2 days', 'Avg delivery']] } } },
  { key: 'cn', label: 'Construction', name: 'Contractor CRM', href: '/industries/construction',
    text: 'Tenders, site projects by stage and RA bills, so the office and the site see the same progress.',
    parts: ['Tenders', 'Site projects', 'RA bills', 'Client enquiries'],
    dash: {
      hello: 'Good morning — sites at a glance', sub: '4 sites · 1 RA bill pending · 2 tenders open', tag: 'Ausumn Infra (Demo)',
      kpis: [['4', 'Active sites'], ['₹11.55 Cr', 'Contract value'], ['2', 'Tenders open'], ['₹1.8 Cr', 'RA bills pending'], ['63%', 'Avg progress']],
      grid: { title: 'Site progress — Greenline FMCG office G+4',
        legend: [['Done', G], ['In progress', Y], ['Inspection', B], ['Not started', S]],
        groups: [
          { name: 'Block A', cols: ['Columns', 'Slab', 'Blockwork', 'MEP'],
            rows: [['4F', '1333'], ['3F', '0213'], ['2F', '0021'], ['1F', '0001'], ['GF', '0000']] },
          { name: 'Block B', cols: ['Columns', 'Slab', 'Blockwork', 'MEP'],
            rows: [['4F', '3333'], ['3F', '1333'], ['2F', '0233'], ['1F', '0011'], ['GF', '0000']] }] },
      pipe: { title: 'Site projects', rows: [['Mobilisation', 1], ['Foundation', 1], ['Structure', 1], ['Finishing', 1]] },
      side: { title: 'Billing', stats: [['₹2.4 Cr', 'RA bills certified'], ['₹1.8 Cr', 'Pending approval'], ['₹45 L', 'Retention held']] } } }
];

export const EXTRA_DASHBOARDS: Record<string, Dash> = {
  'professional-services': {
    hello: 'Good morning — firm at a glance', sub: '12 active clients · 4 proposals out · 2 filings due', tag: 'Ausumn Advisory (Demo)',
    kpis: [['12', 'Active retainers'], ['₹18.4 L', 'Monthly billing'], ['4', 'Proposals sent'], ['94%', 'On-time filings'], ['3', 'Renewals due']],
    grid: {
      title: 'Team utilisation — this week',
      legend: [['Billable', G], ['Review', B], ['Client call', O], ['Free', S], ['Leave', R]],
      groups: [
        { name: 'Advisory & Audit', cols: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], rows: [['R. Iyer', '00102'], ['Meera', '00010'], ['Arjun', '01003']] },
        { name: 'Tax & Compliance', cols: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], rows: [['Priya', '00001'], ['Karan', '02000'], ['Neha', '00400']] }
      ]
    },
    pipe: { title: 'Client proposals', rows: [['Enquiry', 2], ['Discovery', 2], ['Proposal Sent', 3], ['E-Sign', 1], ['Onboarded', 2]] },
    side: { title: 'Billing & hours', stats: [['142 h', 'Billable this week'], ['₹4.2 L', 'Invoices due'], ['100%', 'KYC verified']] }
  },
  legal: {
    hello: 'Good morning — chambers at a glance', sub: '18 active matters · 3 hearings this week · 2 filings due', tag: 'Ausumn Legal (Demo)',
    kpis: [['18', 'Active matters'], ['3', 'Hearings this week'], ['2', 'Filings due'], ['₹14.5 L', 'Retainers active'], ['0', 'Missed deadlines']],
    grid: {
      title: 'Hearing & filing calendar',
      legend: [['Filed', G], ['Hearing', B], ['Drafting', Y], ['Open', S], ['Urgent', R]],
      groups: [
        { name: 'Commercial & Corporate', cols: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], rows: [['MAT-401', '22133'], ['MAT-409', '03433'], ['MAT-412', '20333']] },
        { name: 'IP & RERA', cols: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], rows: [['IP-118', '30323'], ['RER-22', '22033']] }
      ]
    },
    pipe: { title: 'Matter stages', rows: [['Intake & KYC', 2], ['Consultation', 3], ['Drafting', 4], ['Filed', 5], ['Closed', 4]] },
    side: { title: 'Time & retainers', stats: [['68.5 h', 'Logged this week'], ['₹3.1 L', 'Retainers billed'], ['100%', 'Conflict checked']] }
  },
  'call-center': {
    hello: 'Good morning — queue at a glance', sub: '38 calls today · 14s avg wait · 96% SLA met', tag: 'Ausumn Support (Demo)',
    kpis: [['38', 'Calls & chats today'], ['14 s', 'Avg wait time'], ['96%', 'SLA met'], ['4.8 / 5', 'CSAT score'], ['2', 'Callbacks due']],
    grid: {
      title: 'Agent status — live shift',
      legend: [['On call', G], ['WhatsApp', B], ['Available', O], ['Break', S], ['Missed SLA', R]],
      groups: [
        { name: 'Inbound Desk', cols: ['9:00', '10:00', '11:00', '12:00', '1:00'], rows: [['Rohan', '00102'], ['Sana', '10010'], ['Vikram', '02001']] },
        { name: 'Escalations', cols: ['9:00', '10:00', '11:00', '12:00', '1:00'], rows: [['Ananya', '11020'], ['Kabir', '01100']] }
      ]
    },
    pipe: { title: 'Support tickets', rows: [['New', 3], ['Assigned', 4], ['In Progress', 5], ['Awaiting Reply', 2], ['Resolved', 14]] },
    side: { title: 'CoPilot QA', stats: [['100%', 'Calls transcribed'], ['9.1 / 10', 'Avg script score'], ['0', 'Unlogged calls']] }
  },
  'transportation-storage': {
    hello: 'Good morning — fleet & bays at a glance', sub: '14 active shipments · 88% bay occupancy · 3 PODs pending', tag: 'Ausumn Logistics (Demo)',
    kpis: [['14', 'Active shipments'], ['88%', 'Warehouse used'], ['3', 'PODs pending'], ['₹24.8 L', 'Freight pipeline'], ['97%', 'On-time dispatch']],
    grid: {
      title: 'Warehouse bays — cold & dry',
      legend: [['Occupied', G], ['Loading', B], ['Reserved', Y], ['Free', S], ['Maintenance', R]],
      groups: [
        { name: 'Cold Storage', cols: ['Bay 1', 'Bay 2', 'Bay 3', 'Bay 4'], rows: [['Zone A', '0012'], ['Zone B', '0003']] },
        { name: 'Dry Dock', cols: ['Bay 1', 'Bay 2', 'Bay 3', 'Bay 4'], rows: [['Zone C', '0100'], ['Zone D', '0033']] }
      ]
    },
    pipe: { title: 'Shipments', rows: [['RFQ', 3], ['Quoted', 4], ['Dispatched', 5], ['In Transit', 4], ['POD & Billed', 8]] },
    side: { title: 'Dispatch & billing', stats: [['6', 'Trucks in transit'], ['3', 'Invoices to raise'], ['1.8 h', 'Avg quote time']] }
  },
  restaurant: {
    hello: 'Good morning — outlets at a glance', sub: '22 table bookings tonight · 3 catering orders · 4.8★ avg', tag: 'Ausumn Dining (Demo)',
    kpis: [['22', 'Bookings tonight'], ['3', 'Catering orders'], ['₹1.45 L', 'Event pipeline'], ['4.8 ★', 'Guest rating'], ['18', 'VIP guests']],
    grid: {
      title: 'Dining floor — tonight',
      legend: [['Available', G], ['Reserved', B], ['VIP', O], ['Seated', Y], ['Waitlist', R]],
      groups: [
        { name: 'Main Dining', cols: ['7:00', '8:00', '9:00', '10:00'], rows: [['2-Top', '1130'], ['4-Top', '1230'], ['6-Top', '0110']] },
        { name: 'Private & Patio', cols: ['7:00', '8:00', '9:00', '10:00'], rows: [['Patio', '1330'], ['PDR', '2220']] }
      ]
    },
    pipe: { title: 'Catering & events', rows: [['Enquiry', 2], ['Menu Sent', 3], ['Tasting', 1], ['Advance Paid', 2], ['Confirmed', 3]] },
    side: { title: 'Guest retention', stats: [['64%', 'Repeat guests'], ['12', 'Reviews this week'], ['100%', 'WhatsApp confirmed']] }
  },
  travel: {
    hello: 'Good morning — trips at a glance', sub: '19 open trip enquiries · 7 visas in process · 5 departures', tag: 'Ausumn Holidays (Demo)',
    kpis: [['19', 'Trip enquiries'], ['7', 'Visas in process'], ['5', 'Departures this week'], ['₹32.4 L', 'Bookings this month'], ['92%', 'Quote in 2 h']],
    grid: {
      title: 'Visa & document status',
      legend: [['Approved', G], ['Submitted', B], ['Docs due', Y], ['Pending', S], ['Urgent', R]],
      groups: [
        { name: 'Dubai & GCC', cols: ['Passport', 'Photo', 'Hotel', 'Flight'], rows: [['TR-881', '0000'], ['TR-884', '0011'], ['TR-890', '0223']] },
        { name: 'Europe & APAC', cols: ['Passport', 'Photo', 'Hotel', 'Flight'], rows: [['TR-875', '0001'], ['TR-892', '2333']] }
      ]
    },
    pipe: { title: 'Itineraries', rows: [['Enquiry', 4], ['Itinerary Sent', 6], ['Revision', 3], ['Booked', 4], ['Docs Ready', 5]] },
    side: { title: 'Payments & suppliers', stats: [['₹8.6 L', 'Balance due'], ['5', 'Vouchers sent'], ['100%', 'Reminders active']] }
  },
  'remote-work': {
    hello: 'Good morning — team at a glance', sub: '24 checked in · 2 on leave · 14 tasks completed today', tag: 'Ausumn Remote (Demo)',
    kpis: [['24 / 26', 'Checked in'], ['14', 'Tasks done today'], ['5', 'Video syncs'], ['0', 'Overdue approvals'], ['86%', 'Sprint velocity']],
    grid: {
      title: 'Team availability — today',
      legend: [['Online', G], ['In meeting', B], ['Focus mode', O], ['Offline', S], ['On leave', R]],
      groups: [
        { name: 'Engineering & Ops', cols: ['10:00', '12:00', '2:00', '4:00'], rows: [['Asha', '0100'], ['Vikas', '0020'], ['Neel', '1002']] },
        { name: 'Sales & Growth', cols: ['10:00', '12:00', '2:00', '4:00'], rows: [['Priya', '0110'], ['Rohan', '4444']] }
      ]
    },
    pipe: { title: 'Sprint tasks', rows: [['Backlog', 6], ['In Progress', 8], ['In Review', 4], ['Approved', 3], ['Shipped', 14]] },
    side: { title: 'CoPilot & Drive', stats: [['5', 'Meeting summaries'], ['24', 'Daily reports'], ['100%', 'Drive synced']] }
  }
};
