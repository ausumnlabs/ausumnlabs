// Rich, animated industry pages: rotating "who we help" block and a scroll story.
// Add an entry keyed by industry slug to switch that page to the animated layout.

export type Segment = { who: string; shows: string[]; explore: string[]; href?: string };
export type StoryCard = { title: string; who: string; meta: string; chips: string[]; status: string; rows: Array<[string, string]> };
export type StoryStep = { key: string; label: string; title: string; text: string; tags: string[]; card: StoryCard };
export type IndustryStory = {
  accent: string; soft: string; ink: string; accent2?: string;
  hero: { eyebrow: string; title: [string, string, string]; lead: string; note: string };
  segments: Segment[];
  whoLead: string;
  storyEyebrow: string; storyTitle: [string, string]; storyLead: string; cta: string;
  steps: StoryStep[];
  fit: string;
};

export const INDUSTRY_STORIES: Record<string, IndustryStory> = {
  healthcare: {
    accent: '#16A37B', soft: '#E2F5EE', ink: '#0B6B50',
    hero: {
      eyebrow: 'Bitrix24 CRM for healthcare · Hospitals · Clinics · Labs',
      title: ['The CRM that ', 'follows up', ' with every patient.'],
      lead: 'Calls, WhatsApp and website enquiries in one place. Appointments that get confirmed, follow-ups that get done, and patients who come back.',
      note: 'Works alongside your HMS or EMR through its API.'
    },
    segments: [
      { who: 'hospitals', shows: ['Missed enquiries', 'Long call queues'], explore: ['Enquiry desk', 'Call centre', 'Health packages'] },
      { who: 'multi-specialty clinics', shows: ['No-shows', 'Double bookings'], explore: ['Appointments', 'Doctor calendars', 'Reminders'] },
      { who: 'diagnostic labs', shows: ['Home-collection mix-ups', 'Report delays'], explore: ['Home collection', 'Report alerts', 'Corporate tie-ups'] },
      { who: 'dental clinics', shows: ['Unfinished treatment plans', 'Recall gaps'], explore: ['Treatment plans', 'Recall reminders', 'Payments'] },
      { who: 'fertility centres', shows: ['Long patient journeys', 'Counsellor follow-ups'], explore: ['Patient journey', 'Counselling', 'Consent forms'] },
      { who: 'wellness clinics', shows: ['Programme drop-offs', 'Missed renewals'], explore: ['Programmes', 'Renewals', 'WhatsApp nurture'] }
    ],
    whoLead: 'Different problems, one method: capture every enquiry, follow up on time, and keep patients coming back. Scroll down to follow one patient.',
    storyEyebrow: 'The patient journey',
    cta: 'Book a healthcare demo',
    storyTitle: ['Now, let’s follow ', 'one patient.'],
    storyLead: 'From the first call to the next visit, here is what the CRM does at every step.',
    steps: [
      { key: 'enquiry', label: 'Enquiry', title: 'Every patient enquiry, answered.', text: 'Calls, WhatsApp, website forms and ad leads land in one inbox with their source. The front desk gets a call task, and a manager is alerted if nobody responds.', tags: ['Call and WhatsApp inbox', 'Ad and website leads', 'Response alerts'],
        card: { title: 'New enquiry', who: 'Ananya R. · Knee pain', meta: 'Google Ads · 3 min ago', chips: ['Orthopaedics', 'First visit'], status: 'Call within 15 min', rows: [['Source', 'Google Ads'], ['Assigned', 'Front desk · Priya'], ['Preferred', 'Weekday morning']] } },
      { key: 'appointment', label: 'Appointment', title: 'Appointments that actually happen.', text: 'Book against doctor calendars, send WhatsApp confirmations and reminders, and rebook no-shows automatically.', tags: ['Doctor calendars', 'WhatsApp reminders', 'No-show rebooking'],
        card: { title: 'Appointment', who: 'Dr. Mehta · Orthopaedics', meta: 'Tue 11:30 · Room 4', chips: ['Confirmed', 'Reminder 24 h'], status: 'Reminder sent on WhatsApp', rows: [['Patient', 'Ananya R.'], ['Type', 'First consultation'], ['If no-show', 'Rebook task created']] } },
      { key: 'visit', label: 'Visit', title: 'Every visit on one record.', text: 'Check-in, documents and consent forms stay on the patient record, next to every call and message. Roles control who sees what.', tags: ['Patient record', 'Documents and consent', 'Roles and access'],
        card: { title: 'Patient record', who: 'Ananya R. · 34', meta: 'Visit 1 · Checked in 11:24', chips: ['Consent signed', 'X-ray uploaded'], status: 'Doctor notes added', rows: [['Calls', '2 logged'], ['WhatsApp', '5 messages'], ['Access', 'Ortho team only']] } },
      { key: 'billing', label: 'Billing', title: 'Packages, invoices and payments.', text: 'Quote treatment packages, send invoices and payment links, and see what is still pending, without a separate spreadsheet.', tags: ['Packages and estimates', 'Payment links', 'Pending dues'],
        card: { title: 'Treatment package', who: 'Physiotherapy · 10 sessions', meta: 'Estimate sent · Accepted', chips: ['Payment link', 'Part paid'], status: 'Balance reminder in 3 days', rows: [['Package', '10 sessions'], ['Paid', 'Session 1 to 4'], ['Next', 'Session 5 · Fri 10:00']] } },
      { key: 'followup', label: 'Follow-up', title: 'Follow-ups nobody forgets.', text: 'Review visits, test reminders and post-procedure check-ins are created as tasks from the visit, with a WhatsApp message ready to send.', tags: ['Review reminders', 'Post-procedure check-ins', 'Feedback'],
        card: { title: 'Follow-up', who: 'Review with Dr. Mehta', meta: 'Due in 14 days', chips: ['Task created', 'WhatsApp ready'], status: 'Feedback requested', rows: [['Check-in', 'Day 3 call · Done'], ['Review', 'Booked'], ['Feedback', '5 of 5']] } },
      { key: 'retention', label: 'Retention', title: 'Patients who come back.', text: 'Health check renewals, programme milestones, campaigns and review requests keep patients engaged long after the first visit.', tags: ['Health check renewals', 'Campaigns', 'Review requests'],
        card: { title: 'Patient lifetime', who: 'Ananya R.', meta: 'Patient since this year', chips: ['Annual check due', 'Google review'], status: 'Renewal reminder scheduled', rows: [['Visits', '6'], ['Packages', '1 completed'], ['Next', 'Annual health check']] } }
    ],
    fit: 'Bitrix24 manages enquiries, appointments, communication and follow-ups. It does not replace your HMS, EMR or lab system; we connect them through their API where available.'
  },

  manufacturing: {
    accent: '#2563EB', soft: '#E6EEFD', ink: '#1D4ED8', accent2: '#0891B2',
    hero: {
      eyebrow: 'Bitrix24 CRM for manufacturing · OEMs · Dealers · Distributors',
      title: ['From dealer enquiry ', 'to dispatch', ', on one record.'],
      lead: 'Enquiries, quotes, orders and service requests in one place, so sales, plant and accounts see the same order.',
      note: 'Works alongside your ERP through its API.'
    },
    segments: [
      { who: 'OEM manufacturers', shows: ['RFQs lost in email', 'Slow quotations'], explore: ['RFQ tracking', 'Quotations', 'Product catalog'] },
      { who: 'dealer networks', shows: ['Orders on WhatsApp', 'No view of dealer sales'], explore: ['Dealer pipeline', 'Orders', 'Targets'] },
      { who: 'equipment makers', shows: ['Long sales cycles', 'Missed service visits'], explore: ['Opportunity pipeline', 'Service tickets', 'AMC renewals'] },
      { who: 'component suppliers', shows: ['Repeat orders missed', 'Price revisions'], explore: ['Reorder reminders', 'Price lists', 'Payment follow-ups'] },
      { who: 'FMCG producers', shows: ['Distributor follow-ups', 'Scheme tracking'], explore: ['Distributor CRM', 'Schemes', 'Field sales app'] },
      { who: 'contract manufacturers', shows: ['Sample approvals', 'Batch timelines'], explore: ['Sample tracking', 'Production tasks', 'Approvals'] }
    ],
    whoLead: 'Different products, one method: capture every enquiry, quote fast, and keep orders and service on track. Scroll down to follow one order.',
    storyEyebrow: 'The order journey', storyTitle: ['Now, let’s follow ', 'one order.'], storyLead: 'From the first RFQ to the repeat order, here is what the CRM does at every step.', cta: 'Book a manufacturing demo',
    steps: [
      { key: 'enquiry', label: 'Enquiry', title: 'Every RFQ captured and assigned.', text: 'Enquiries from email, website, IndiaMART, calls and dealers become deals with their source, product and quantity, assigned to the right sales engineer.', tags: ['Email and web RFQs', 'Auto-assignment', 'Response alerts'],
        card: { title: 'New RFQ', who: 'Sharma Engineering · Pune', meta: 'Website · 12 min ago', chips: ['Hydraulic pumps', '250 units'], status: 'Quote due in 24 h', rows: [['Source', 'Website form'], ['Assigned', 'Rohit · West zone'], ['Segment', 'OEM']] } },
      { key: 'quote', label: 'Quotation', title: 'Quotes in minutes, not days.', text: 'Build quotations from your product catalog and price lists, apply discounts with approval, and send a branded PDF from the deal.', tags: ['Product catalog', 'Price lists', 'Discount approval'],
        card: { title: 'Quotation', who: 'Q-1042 · Hydraulic pumps', meta: 'Sent · Opened twice', chips: ['8% discount', 'Approved'], status: 'Follow-up in 2 days', rows: [['Items', '3 products'], ['Validity', '15 days'], ['Approved by', 'Sales head']] } },
      { key: 'negotiation', label: 'Negotiation', title: 'Nothing stalls in negotiation.', text: 'Revisions, calls and emails stay on the deal. If a quote goes quiet, the CRM creates a follow-up and alerts the manager.', tags: ['Revision history', 'Call records', 'Stalled deal alerts'],
        card: { title: 'Negotiation', who: 'Revision 2 · Delivery terms', meta: 'Call logged · 18 min', chips: ['Price agreed', 'Terms pending'], status: 'PO expected this week', rows: [['Revisions', '2'], ['Last contact', 'Today'], ['Probability', 'High']] } },
      { key: 'order', label: 'Order', title: 'Purchase order to production.', text: 'Record the PO, create the order and hand it to production and accounts with tasks, so everyone works from the same details.', tags: ['PO and order', 'Production tasks', 'Advance payment'],
        card: { title: 'Order', who: 'SO-2207 · 250 pumps', meta: 'PO received · Advance paid', chips: ['In production', 'ERP synced'], status: 'Dispatch planned for 28th', rows: [['Plant', 'Unit 2'], ['Advance', '30% received'], ['Tasks', '4 open']] } },
      { key: 'dispatch', label: 'Dispatch', title: 'Dispatch and payment, tracked.', text: 'Dispatch details, invoices and payment follow-ups stay on the order. Customers get updates without chasing your team.', tags: ['Dispatch updates', 'Invoices', 'Payment reminders'],
        card: { title: 'Dispatch', who: 'Lorry MH-12 · 2 consignments', meta: 'Dispatched · ETA 2 days', chips: ['Invoice sent', 'Balance due'], status: 'Payment reminder scheduled', rows: [['Invoice', 'INV-5531'], ['Balance', '70% due in 30 days'], ['Customer update', 'Sent on WhatsApp']] } },
      { key: 'service', label: 'Service', title: 'Service, AMCs and the next order.', text: 'Service tickets, AMC renewals and reorder reminders keep customers coming back to you instead of a competitor.', tags: ['Service tickets', 'AMC renewals', 'Reorder reminders'],
        card: { title: 'Account', who: 'Sharma Engineering', meta: 'Customer since 2024', chips: ['AMC active', 'Reorder due'], status: 'Reorder reminder in 10 days', rows: [['Orders', '6'], ['Open tickets', '1'], ['AMC', 'Renews in March']] } }
    ],
    fit: 'Bitrix24 manages enquiries, quotes, orders, service and follow-ups. It does not replace your ERP or MRP such as Tally or SAP; we connect them through their API where available.'
  },

  construction: {
    accent: '#D97706', soft: '#FDF0DC', ink: '#92400E', accent2: '#DC2626',
    hero: {
      eyebrow: 'Bitrix24 CRM for construction · Contractors · Interiors · Infra',
      title: ['Keep every site and ', 'every approval', ' in step.'],
      lead: 'Leads, estimates, contracts, site work, bills and handover in one system, without chasing updates on phone calls.',
      note: 'Works alongside your accounting and project tools through their API.'
    },
    segments: [
      { who: 'building contractors', shows: ['Estimates on Excel', 'Delayed site updates'], explore: ['Estimates', 'Site tasks', 'RA bills'] },
      { who: 'interior design firms', shows: ['Design changes lost', 'Client approvals stuck'], explore: ['Design approvals', 'Site visits', 'Payment milestones'] },
      { who: 'infrastructure contractors', shows: ['Tender follow-ups', 'Subcontractor chaos'], explore: ['Tender pipeline', 'Subcontractors', 'Documents'] },
      { who: 'MEP and fit-out firms', shows: ['Material delays', 'Snag lists on paper'], explore: ['Material requests', 'Snag lists', 'Handover'] },
      { who: 'steel and prefab makers', shows: ['Drawing revisions', 'Dispatch to site'], explore: ['Drawing approvals', 'Production tasks', 'Dispatch'] },
      { who: 'architects', shows: ['Scope creep', 'Unbilled hours'], explore: ['Project stages', 'Time tracking', 'Invoices'] }
    ],
    whoLead: 'Different projects, one method: win the job, run every site on one board, and get paid on time. Scroll down to follow one project.',
    storyEyebrow: 'The project journey', storyTitle: ['Now, let’s follow ', 'one project.'], storyLead: 'From the first enquiry to handover, here is what the CRM does at every step.', cta: 'Book a construction demo',
    steps: [
      { key: 'lead', label: 'Lead', title: 'Every enquiry and tender tracked.', text: 'Calls, website enquiries, referrals and tenders become deals with their value, location and deadline, assigned to the right person.', tags: ['Enquiries and tenders', 'Deadlines', 'Source tracking'],
        card: { title: 'New lead', who: 'Villa interiors · Whitefield', meta: 'Referral · Today', chips: ['3,200 sq ft', 'Turnkey'], status: 'Site survey to book', rows: [['Source', 'Architect referral'], ['Assigned', 'Kiran · Projects'], ['Budget', 'Shared']] } },
      { key: 'estimate', label: 'Estimate', title: 'Site survey to estimate, faster.', text: 'Book the site survey, attach photos and measurements, and build the estimate from your rate items. Revisions stay on record.', tags: ['Site survey', 'Rate items', 'Estimate revisions'],
        card: { title: 'Estimate', who: 'EST-318 · Villa interiors', meta: 'Revision 2 · Sent', chips: ['Survey done', '42 photos'], status: 'Client review call Thu', rows: [['Line items', '64'], ['Revisions', '2'], ['Valid till', '30 days']] } },
      { key: 'contract', label: 'Contract', title: 'Contract signed, milestones set.', text: 'Generate the agreement, sign it online, and set payment milestones that create tasks and reminders automatically.', tags: ['E-signature', 'Payment milestones', 'Scope documents'],
        card: { title: 'Contract', who: 'Villa interiors · Signed', meta: 'E-signed · Advance received', chips: ['5 milestones', 'Scope locked'], status: 'Project created', rows: [['Advance', '20% received'], ['Next milestone', 'Civil complete'], ['Start', 'Monday']] } },
      { key: 'execution', label: 'Execution', title: 'Every site on one board.', text: 'Site tasks, Gantt timelines, daily photos from the mobile app and material requests keep managers and clients in the loop.', tags: ['Gantt and tasks', 'Site photos', 'Material requests'],
        card: { title: 'Site board', who: 'Villa interiors · Week 4', meta: '68% complete', chips: ['On schedule', '3 photos today'], status: 'Material request approved', rows: [['Open tasks', '12'], ['Delayed', '1'], ['Site lead', 'Manoj']] } },
      { key: 'billing', label: 'Billing', title: 'Bills raised, approvals tracked.', text: 'Running bills follow your milestones, go through approval and get payment reminders until they are cleared.', tags: ['Running bills', 'Approvals', 'Payment reminders'],
        card: { title: 'Running bill', who: 'RA bill 3 · Carpentry', meta: 'Submitted · Approved', chips: ['Approved', 'Due in 7 days'], status: 'Payment reminder scheduled', rows: [['Billed so far', '60%'], ['Received', '45%'], ['Pending', '1 bill']] } },
      { key: 'handover', label: 'Handover', title: 'Handover, snags and referrals.', text: 'Snag lists, completion documents and warranty follow-ups close the project cleanly, and happy clients get a referral request.', tags: ['Snag lists', 'Handover documents', 'Referral requests'],
        card: { title: 'Handover', who: 'Villa interiors · Complete', meta: 'Handed over · Warranty active', chips: ['Snags closed', 'Review received'], status: 'Referral request sent', rows: [['Snags', '14 of 14 closed'], ['Warranty', '12 months'], ['Final bill', 'Paid']] } }
    ],
    fit: 'Bitrix24 manages leads, estimates, contracts, site tasks and client communication. For detailed costing or accounts we connect your existing tools through their API where available.'
  },

  education: {
    accent: '#7C3AED', soft: '#EFE7FD', ink: '#5B21B6', accent2: '#2563EB',
    hero: {
      eyebrow: 'Bitrix24 CRM for education · Schools · Colleges · Coaching',
      title: ['Turn every enquiry into ', 'an admission', '.'],
      lead: 'Enquiries from ads, calls and WhatsApp in one place. Counsellors who follow up on time, and fees that get collected.',
      note: 'Works alongside your ERP or LMS through its API.'
    },
    segments: [
      { who: 'schools', shows: ['Admission season rush', 'Parents not called back'], explore: ['Admissions pipeline', 'Campus visits', 'Fee reminders'] },
      { who: 'colleges and universities', shows: ['Leads from many portals', 'Counsellor overload'], explore: ['Lead routing', 'Counselling', 'Applications'] },
      { who: 'coaching institutes', shows: ['Demo class no-shows', 'Batch drop-offs'], explore: ['Demo classes', 'Batches', 'Renewals'] },
      { who: 'online course creators', shows: ['Ad leads going cold', 'Cart abandonment'], explore: ['Lead nurture', 'WhatsApp follow-ups', 'Payment links'] },
      { who: 'study-abroad consultants', shows: ['Long document journeys', 'Missed deadlines'], explore: ['Document checklists', 'Deadlines', 'Visa stages'] },
      { who: 'training centres', shows: ['Corporate enquiries lost', 'Certificate follow-ups'], explore: ['Corporate pipeline', 'Batches', 'Certificates'] }
    ],
    whoLead: 'Different institutions, one method: answer every enquiry, counsel on time, and keep students enrolled. Scroll down to follow one student.',
    storyEyebrow: 'The student journey', storyTitle: ['Now, let’s follow ', 'one student.'], storyLead: 'From the first enquiry to enrolment and beyond, here is what the CRM does at every step.', cta: 'Book an education demo',
    steps: [
      { key: 'enquiry', label: 'Enquiry', title: 'Every enquiry, called back fast.', text: 'Ads, website forms, portals, calls and WhatsApp land in one inbox with their source and course. The right counsellor gets a call task.', tags: ['Ad and portal leads', 'Counsellor routing', 'Response alerts'],
        card: { title: 'New enquiry', who: 'Aarav K. · B.Com', meta: 'Instagram ad · 6 min ago', chips: ['Commerce', '2026 intake'], status: 'Call within 15 min', rows: [['Source', 'Instagram ad'], ['Counsellor', 'Sneha'], ['Parent', 'Mobile added']] } },
      { key: 'counselling', label: 'Counselling', title: 'Counselling that stays on record.', text: 'Notes, calls and WhatsApp messages stay on the student record, so any counsellor can pick up where the last one left off.', tags: ['Call records', 'Counselling notes', 'WhatsApp templates'],
        card: { title: 'Counselling', who: 'Aarav K. · Call 2', meta: 'Interested · Parent joined', chips: ['Hostel needed', 'Scholarship query'], status: 'Campus visit to book', rows: [['Calls', '2'], ['Messages', '6'], ['Interest', 'High']] } },
      { key: 'visit', label: 'Visit', title: 'Campus visits and demo classes.', text: 'Book visits and demo classes against slots, send reminders, and rebook no-shows automatically.', tags: ['Visit slots', 'Reminders', 'No-show rebooking'],
        card: { title: 'Campus visit', who: 'Sat 11:00 · Main campus', meta: 'Confirmed · Reminder sent', chips: ['With parents', 'Tour + counselling'], status: 'Reminder 24 h before', rows: [['Guide', 'Admissions team'], ['Slot', '11:00 to 12:00'], ['If no-show', 'Rebook task']] } },
      { key: 'application', label: 'Application', title: 'Applications with every document.', text: 'Track forms and documents with checklists and deadlines, and nudge students for what is still missing.', tags: ['Document checklist', 'Deadlines', 'Missing item nudges'],
        card: { title: 'Application', who: 'APP-2219 · B.Com', meta: 'Submitted · 1 document pending', chips: ['Marksheet ok', 'ID pending'], status: 'Reminder sent for ID proof', rows: [['Documents', '4 of 5'], ['Deadline', '30 May'], ['Status', 'Under review']] } },
      { key: 'fees', label: 'Admission', title: 'Admission confirmed, fees collected.', text: 'Offer letters, payment links and instalment reminders take the student from offer to confirmed seat.', tags: ['Offer letters', 'Payment links', 'Instalment reminders'],
        card: { title: 'Admission', who: 'Aarav K. · Seat confirmed', meta: 'Offer accepted', chips: ['Fee part paid', 'Hostel booked'], status: 'Next instalment reminder set', rows: [['Paid', 'Term 1'], ['Next due', '15 July'], ['Scholarship', '10% applied']] } },
      { key: 'lifecycle', label: 'Lifecycle', title: 'Students who stay, and refer.', text: 'Onboarding, attendance alerts from your systems, renewals and alumni referrals keep the relationship going after admission.', tags: ['Onboarding', 'Renewals', 'Alumni referrals'],
        card: { title: 'Student record', who: 'Aarav K.', meta: 'Enrolled · Year 1', chips: ['Onboarded', 'Referred 2 friends'], status: 'Referral leads assigned', rows: [['Fees', 'Up to date'], ['Referrals', '2'], ['Next', 'Year 2 renewal']] } }
    ],
    fit: 'Bitrix24 manages enquiries, counselling, admissions and fee follow-ups. It does not replace your school ERP or LMS; we connect them through their API where available.'
  },

  retail: {
    accent: '#E11D48', soft: '#FDE6EB', ink: '#9F1239', accent2: '#F59E0B',
    hero: {
      eyebrow: 'Bitrix24 CRM for retail · Stores · D2C · Showrooms',
      title: ['Know every customer ', 'across every store', '.'],
      lead: 'Walk-ins, online orders, WhatsApp and calls in one place, with every purchase, delivery and service request on the customer record.',
      note: 'Works alongside your POS and online store through their API.'
    },
    segments: [
      { who: 'multi-store retailers', shows: ['No single customer view', 'Store-by-store reports'], explore: ['Customer records', 'Branch reports', 'Campaigns'] },
      { who: 'D2C brands', shows: ['WhatsApp orders missed', 'Abandoned carts'], explore: ['WhatsApp sales', 'Cart recovery', 'Repeat orders'] },
      { who: 'furniture showrooms', shows: ['Quotes not followed up', 'Delivery delays'], explore: ['Quotations', 'Delivery tracking', 'After-sales'] },
      { who: 'jewellery stores', shows: ['Walk-ins not captured', 'Occasions missed'], explore: ['Walk-in capture', 'Occasion reminders', 'Schemes'] },
      { who: 'appliance stores', shows: ['Installation follow-ups', 'Warranty claims'], explore: ['Installations', 'Service tickets', 'Extended warranty'] },
      { who: 'franchise networks', shows: ['Lead sharing with franchisees', 'No central view'], explore: ['Lead routing', 'Franchise reports', 'Permissions'] }
    ],
    whoLead: 'Different stores, one method: capture every customer, close the sale, and bring them back. Scroll down to follow one customer.',
    storyEyebrow: 'The customer journey', storyTitle: ['Now, let’s follow ', 'one customer.'], storyLead: 'From the first visit to the next purchase, here is what the CRM does at every step.', cta: 'Book a retail demo',
    steps: [
      { key: 'visit', label: 'Visit', title: 'Every walk-in and click captured.', text: 'Store walk-ins, website visitors, Instagram and WhatsApp enquiries become customer records with their interest and store.', tags: ['Walk-in capture', 'Online enquiries', 'Store assignment'],
        card: { title: 'New enquiry', who: 'Meera S. · 3-seater sofa', meta: 'Indiranagar store · Walk-in', chips: ['Fabric', 'Budget shared'], status: 'Send catalogue on WhatsApp', rows: [['Store', 'Indiranagar'], ['Assigned', 'Ravi'], ['Interest', 'Living room set']] } },
      { key: 'quote', label: 'Quote', title: 'Quotes and catalogues in one tap.', text: 'Share catalogues and quotes from the product list on WhatsApp, with follow-up tasks if the customer goes quiet.', tags: ['Product catalog', 'WhatsApp sharing', 'Follow-up tasks'],
        card: { title: 'Quote', who: 'QT-884 · Sofa + coffee table', meta: 'Sent on WhatsApp · Viewed', chips: ['Festive offer', 'EMI option'], status: 'Follow-up tomorrow 11:00', rows: [['Items', '2'], ['Offer', 'Festive 10%'], ['Valid', '7 days']] } },
      { key: 'order', label: 'Order', title: 'Orders and payments, in sync.', text: 'Record the order and payment, take advances by payment link, and keep stock and delivery teams informed.', tags: ['Orders', 'Payment links', 'Stock check'],
        card: { title: 'Order', who: 'SO-3391 · Meera S.', meta: 'Advance paid · In stock', chips: ['Paid 50%', 'Delivery booked'], status: 'Delivery slot confirmed', rows: [['Payment', 'UPI link'], ['Balance', 'On delivery'], ['Warehouse', 'Hosur Road']] } },
      { key: 'delivery', label: 'Delivery', title: 'Delivery and installation, tracked.', text: 'Delivery slots, installation tasks and customer updates are created from the order, so nothing is missed.', tags: ['Delivery slots', 'Installation tasks', 'Customer updates'],
        card: { title: 'Delivery', who: 'Sat 10:00 to 13:00', meta: 'Out for delivery', chips: ['Installation', 'Photos on arrival'], status: 'Customer updated on WhatsApp', rows: [['Team', 'Delivery 2'], ['Installation', 'Same day'], ['Sign-off', 'Pending']] } },
      { key: 'service', label: 'Service', title: 'After-sales without the chase.', text: 'Service requests and warranty claims become tickets with owners and deadlines, visible to the store and the customer team.', tags: ['Service tickets', 'Warranty', 'Feedback'],
        card: { title: 'Service ticket', who: 'TKT-410 · Cushion repair', meta: 'Under warranty', chips: ['Technician assigned', 'Due in 48 h'], status: 'Visit booked for Tue', rows: [['Warranty', 'Valid'], ['Technician', 'Arun'], ['Priority', 'Normal']] } },
      { key: 'repeat', label: 'Repeat', title: 'Customers who buy again.', text: 'Birthdays, anniversaries, new collections and loyalty offers go to the right customers on WhatsApp and email.', tags: ['Occasion reminders', 'Campaigns', 'Loyalty offers'],
        card: { title: 'Customer', who: 'Meera S.', meta: 'Customer since 2025', chips: ['2 purchases', 'Anniversary in May'], status: 'Offer scheduled on WhatsApp', rows: [['Lifetime spend', 'Recorded'], ['Store', 'Indiranagar'], ['Next', 'Dining set launch']] } }
    ],
    fit: 'Bitrix24 manages customers, enquiries, orders, delivery and service. It does not replace your POS or online store; we connect them through their API where available.'
  },

  'professional-services': {
    accent: '#4F46E5', soft: '#E8E7FC', ink: '#3730A3', accent2: '#0EA5E9',
    hero: {
      eyebrow: 'Bitrix24 CRM for service firms · CA · Legal · Agencies · IT',
      title: ['Win clients and ', 'deliver on time', '.'],
      lead: 'Leads, proposals, engagements, projects and billing in one place, without losing client context between teams.',
      note: 'Works alongside your accounting software through its API.'
    },
    segments: [
      { who: 'CA and accounting firms', shows: ['Compliance deadlines', 'Document chasing'], explore: ['Recurring tasks', 'Document requests', 'Invoices'] },
      { who: 'law firms', shows: ['Matter updates lost', 'Unbilled hours'], explore: ['Matters', 'Time tracking', 'Client portal'] },
      { who: 'marketing agencies', shows: ['Scope creep', 'Approvals stuck'], explore: ['Proposals', 'Approvals', 'Retainers'] },
      { who: 'IT services companies', shows: ['Long sales cycles', 'Support tickets'], explore: ['Deal pipeline', 'Projects', 'Helpdesk'] },
      { who: 'consulting firms', shows: ['Proposal follow-ups', 'Utilisation'], explore: ['Proposals', 'Workload', 'Reports'] },
      { who: 'staffing firms', shows: ['Client and candidate chaos', 'Invoice delays'], explore: ['Client pipeline', 'Requirements', 'Billing'] }
    ],
    whoLead: 'Different services, one method: win the work, deliver it on time, and bill every hour. Scroll down to follow one client.',
    storyEyebrow: 'The client journey', storyTitle: ['Now, let’s follow ', 'one client.'], storyLead: 'From the first enquiry to renewal, here is what the CRM does at every step.', cta: 'Book a demo for your firm',
    steps: [
      { key: 'lead', label: 'Lead', title: 'Every enquiry qualified quickly.', text: 'Website, referral, LinkedIn and email enquiries become deals with their service and value, assigned to the right partner.', tags: ['Lead capture', 'Qualification', 'Partner assignment'],
        card: { title: 'New lead', who: 'Nova Foods · Tax advisory', meta: 'Referral · Today', chips: ['GST + audit', 'Annual'], status: 'Discovery call tomorrow', rows: [['Source', 'Client referral'], ['Partner', 'R. Iyer'], ['Size', 'Mid-market']] } },
      { key: 'proposal', label: 'Proposal', title: 'Proposals that go out on time.', text: 'Build proposals from service templates, send them for e-signature, and get a follow-up task if they go quiet.', tags: ['Service templates', 'E-signature', 'Follow-ups'],
        card: { title: 'Proposal', who: 'PR-207 · Tax and audit', meta: 'Sent · Opened', chips: ['Annual retainer', 'E-sign'], status: 'Follow-up in 3 days', rows: [['Services', '3'], ['Billing', 'Monthly'], ['Valid', '21 days']] } },
      { key: 'engagement', label: 'Engagement', title: 'Engagement starts cleanly.', text: 'Once signed, the CRM creates the client project, onboarding checklist and document requests automatically.', tags: ['Project from deal', 'Onboarding checklist', 'Document requests'],
        card: { title: 'Engagement', who: 'Nova Foods · Signed', meta: 'Onboarding · Week 1', chips: ['KYC done', '3 docs pending'], status: 'Document reminder sent', rows: [['Checklist', '7 of 10'], ['Team', '3 people'], ['Kick-off', 'Done']] } },
      { key: 'delivery', label: 'Delivery', title: 'Deadlines nobody misses.', text: 'Recurring tasks, deadlines, time tracking and workload views keep every engagement on schedule.', tags: ['Recurring tasks', 'Time tracking', 'Workload'],
        card: { title: 'Project', who: 'Nova Foods · Q2 filings', meta: '2 deadlines this month', chips: ['On track', '18 h logged'], status: 'GST return due Friday', rows: [['Open tasks', '6'], ['Overdue', '0'], ['Utilisation', '78%']] } },
      { key: 'billing', label: 'Billing', title: 'Every hour billed.', text: 'Invoices from retainers or tracked time, payment links and reminders until they are paid.', tags: ['Retainer invoices', 'Time-based billing', 'Payment reminders'],
        card: { title: 'Invoice', who: 'INV-1180 · June retainer', meta: 'Sent · Due in 15 days', chips: ['Retainer', 'Payment link'], status: 'Reminder scheduled', rows: [['Amount', 'Retainer + extras'], ['Hours', '18 logged'], ['Status', 'Awaiting payment']] } },
      { key: 'renewal', label: 'Renewal', title: 'Renewals and the next service.', text: 'Renewal reminders, satisfaction checks and cross-sell opportunities turn one engagement into a long relationship.', tags: ['Renewal reminders', 'Feedback', 'Cross-sell'],
        card: { title: 'Client', who: 'Nova Foods', meta: 'Client since 2025', chips: ['Renewal in 60 days', 'NPS 9'], status: 'Payroll services proposed', rows: [['Services', '2 active'], ['Renewal', 'March'], ['Opportunity', 'Payroll']] } }
    ],
    fit: 'Bitrix24 manages clients, proposals, projects, time and billing follow-ups. It does not replace your accounting software; we connect it through its API where available.'
  },

  legal: {
    accent: '#0F766E', soft: '#E0F5F2', ink: '#115E59', accent2: '#2563EB',
    hero: {
      eyebrow: 'Bitrix24 CRM for legal · Law firms · Advocates · Corporate legal',
      title: ['Every matter, ', 'client and deadline', ' on record.'],
      lead: 'Client intake, conflict checks, matter documents, court or filing deadlines and retainer billing in one secure workspace.',
      note: 'Supports Cloud or self-hosted On-Premise for strict data control.'
    },
    segments: [
      { who: 'law firms', shows: ['Scattered matter files', 'Missed follow-ups'], explore: ['Matter CRM', 'Document drive', 'Permissions'] },
      { who: 'corporate legal teams', shows: ['Contract bottlenecks', 'Approval delays'], explore: ['Contract approvals', 'SLA tracking', 'Legal intake'] },
      { who: 'IP & trademark practices', shows: ['Renewal dates missed', 'Client chasing'], explore: ['Renewal reminders', 'Filing stages', 'Client portal'] },
      { who: 'real estate & RERA counsel', shows: ['Title check delays', 'Agreement revisions'], explore: ['Due diligence', 'E-signature', 'Document checklists'] },
      { who: 'compliance & advisory firms', shows: ['Recurring deadlines', 'Unbilled hours'], explore: ['Recurring tasks', 'Time tracking', 'Retainers'] }
    ],
    whoLead: 'Different practices, one method: intake every client cleanly, never miss a filing date, and bill every hour. Scroll down to follow one matter.',
    storyEyebrow: 'The matter journey', storyTitle: ['Now, let’s follow ', 'one matter.'], storyLead: 'From the first consultation to closing and billing, here is what Bitrix24 does at every step.', cta: 'Book a legal CRM demo',
    steps: [
      { key: 'intake', label: 'Intake', title: 'Every enquiry logged and checked.', text: 'Website, referral, WhatsApp and phone enquiries become intake records with conflict-check fields and partner assignment.', tags: ['Client intake', 'Conflict checks', 'Partner routing'],
        card: { title: 'New intake', who: 'Apex Logistics · Contract dispute', meta: 'Referral · 10 min ago', chips: ['Commercial', 'High priority'], status: 'Consultation to schedule', rows: [['Source', 'Partner referral'], ['Assigned', 'Adv. Nair'], ['Conflict check', 'Cleared']] } },
      { key: 'consult', label: 'Consult', title: 'Consultations summarized by CoPilot.', text: 'Calls and video consultations are transcribed by CoPilot AI, with key facts and next steps saved to the matter record.', tags: ['CoPilot AI', 'Call summaries', 'Action items'],
        card: { title: 'Consultation', who: 'Call with Apex Logistics · 22 min', meta: 'Transcribed by CoPilot', chips: ['Retainer agreed', 'Docs needed'], status: 'Engagement letter ready', rows: [['Summary', 'Saved to deal'], ['Next step', 'Send engagement'], ['Access', 'Partner + Associate']] } },
      { key: 'matter', label: 'Matter', title: 'Documents and permissions locked.', text: 'Case files, evidence and drafts sit in Bitrix24 Drive with role-based permissions so only the assigned legal team sees them.', tags: ['Role permissions', 'Bitrix24 Drive', 'Version history'],
        card: { title: 'Matter file', who: 'MAT-409 · Apex Commercial', meta: 'Active · 14 documents', chips: ['NDA signed', 'KYC complete'], status: 'Draft notice under review', rows: [['Folder', 'Drive · Restricted'], ['Lead', 'Adv. Nair'], ['Associate', 'Meera K.']] } },
      { key: 'deadlines', label: 'Deadlines', title: 'Hearings and filings never slip.', text: 'Every court date, statutory filing and response deadline creates automated tasks and manager alerts days in advance.', tags: ['Deadline alerts', 'Shared calendars', 'Recurring tasks'],
        card: { title: 'Upcoming filing', who: 'Reply due · NCLT Bench', meta: 'Due in 5 days', chips: ['Calendar synced', 'Checklist 4/5'], status: 'Partner review scheduled', rows: [['Filing date', '22 Dec'], ['Reminder', '72 h & 24 h'], ['Owner', 'Meera K.']] } },
      { key: 'billing', label: 'Billing', title: 'Tracked hours and retainers billed.', text: 'Log billable hours directly on tasks, generate retainer or milestone invoices and send payment links.', tags: ['Time tracking', 'Retainer invoices', 'Payment links'],
        card: { title: 'Invoice', who: 'INV-882 · December retainer', meta: 'Sent · Due in 10 days', chips: ['14.5 h logged', 'E-invoice'], status: 'Payment reminder set', rows: [['Retainer', 'Active'], ['Hours', '14.5 h'], ['Status', 'Sent to client']] } },
      { key: 'close', label: 'Renewal', title: 'Clean closure and ongoing counsel.', text: 'Archive completed matters cleanly, track annual IP/compliance renewals and keep corporate clients on retainer.', tags: ['Matter archive', 'Annual renewals', 'Client retention'],
        card: { title: 'Client account', who: 'Apex Logistics', meta: 'Retainer client', chips: ['3 matters closed', 'Annual audit'], status: 'Renewal check in 60 days', rows: [['Matters', '3'], ['Satisfaction', 'High'], ['Next', 'Annual contract review']] } }
    ],
    fit: 'Bitrix24 manages client intake, matters, deadlines, documents and billing. For stricter data residency, we can deploy On-Premise on your own server.'
  },

  'it-agencies': {
    accent: '#0284C7', soft: '#E0F2FE', ink: '#0369A1', accent2: '#6366F1',
    hero: {
      eyebrow: 'Bitrix24 CRM for IT & agencies · Software · Marketing · Digital',
      title: ['From pitch to ', 'sprint delivery', ' and retainers.'],
      lead: 'Sales pipelines, Scrum and Kanban boards, client workgroups, SLA helpdesks and retainer billing in one connected workspace.',
      note: 'Connects to GitHub, GitLab, Slack, Jira or accounting tools via REST API & MCP.'
    },
    segments: [
      { who: 'software & IT companies', shows: ['Scope creep', 'Support SLAs missed'], explore: ['Scrum & sprints', 'Support desk', 'AMC renewals'] },
      { who: 'digital marketing agencies', shows: ['Client approvals stuck', 'Campaign chaos'], explore: ['Client portals', 'Campaign tasks', 'Retainers'] },
      { who: 'web & app studios', shows: ['Estimates vs actual hours', 'Handover gaps'], explore: ['Time tracking', 'Milestone billing', 'Bug tracking'] },
      { who: 'managed service providers', shows: ['Tickets in email', 'Renewal surprises'], explore: ['Omnichannel tickets', 'SLA timers', 'Contract alerts'] },
      { who: 'performance & SEO teams', shows: ['Monthly reporting by hand', 'Lead attribution'], explore: ['BI Builder', 'Ad integrations', 'Client dashboards'] }
    ],
    whoLead: 'Different teams, one method: win the project, deliver sprints transparently, and keep retainers renewing. Scroll down to follow one client.',
    storyEyebrow: 'The agency journey', storyTitle: ['Now, let’s follow ', 'one client.'], storyLead: 'From the first discovery call to sprint delivery and retainer renewal, here is what Bitrix24 does.', cta: 'Book an agency demo',
    steps: [
      { key: 'pitch', label: 'Lead', title: 'Every inbound lead qualified fast.', text: 'Website, LinkedIn, WhatsApp and referral leads land in CRM with source attribution and instant owner assignment.', tags: ['Lead capture', 'Source ROI', 'Auto-assignment'],
        card: { title: 'New lead', who: 'Zest Foods · E-commerce + SEO', meta: 'Website · 5 min ago', chips: ['Web build', 'Monthly SEO'], status: 'Discovery call booked', rows: [['Source', 'Google Search'], ['Owner', 'Arjun · Solutions'], ['Budget', 'Qualified']] } },
      { key: 'scope', label: 'Proposal', title: 'Proposals & kickoff notes by CoPilot.', text: 'CoPilot transcribes discovery calls, summarizes requirements and helps draft scoped proposals with e-signature.', tags: ['CoPilot AI', 'Proposals', 'E-signature'],
        card: { title: 'Proposal', who: 'PR-512 · Storefront + Retainer', meta: 'E-signed · Advance paid', chips: ['Scope locked', 'Kickoff ready'], status: 'Project created automatically', rows: [['Build', '6 weeks'], ['Retainer', '12 months'], ['Advance', '40% paid']] } },
      { key: 'sprint', label: 'Sprints', title: 'Scrum, Kanban and Gantt in one place.', text: 'Winning the deal automatically launches the project with sprint boards, task checklists and team workload views.', tags: ['Scrum & Kanban', 'Gantt charts', 'Workload'],
        card: { title: 'Sprint 2', who: 'Zest Foods · Checkout & CRM sync', meta: '12 of 15 story points done', chips: ['On schedule', 'QA active'], status: 'Client review Friday', rows: [['Team', '4 devs + 1 PM'], ['Hours', '64 h logged'], ['Blockers', '0']] } },
      { key: 'portal', label: 'Client view', title: 'Clients approve work without email chains.', text: 'Invite clients into external workgroups with clear permissions so deliverables, feedback and sign-offs stay in one thread.', tags: ['External workgroups', 'Approvals', 'Bitrix24 Drive'],
        card: { title: 'Client approval', who: 'Homepage & PDP design', meta: 'Approved by client', chips: ['Workgroup', 'Files versioned'], status: 'Moving to staging', rows: [['Comments', '3 resolved'], ['Sign-off', 'Recorded'], ['Next', 'UAT link']] } },
      { key: 'support', label: 'Support', title: 'Post-launch tickets with SLA timers.', text: 'Support emails, WhatsApp messages and portal forms become tracked tickets with priority SLAs and AI routing.', tags: ['Support desk', 'SLA timers', 'AI routing'],
        card: { title: 'Support ticket', who: 'TKT-904 · Payment webhook check', meta: 'P1 · SLA 2 h', chips: ['Assigned to DevOps', 'Within SLA'], status: 'Resolved in 38 min', rows: [['Channel', 'WhatsApp + Email'], ['SLA', '96% met'], ['Owner', 'Karan']] } },
      { key: 'retainer', label: 'Retainer', title: 'Utilisation, BI dashboards & renewals.', text: 'BI Builder shows project margin, logged hours and upcoming retainer or AMC renewals before contracts expire.', tags: ['BI Builder', 'Time vs budget', 'Renewal alerts'],
        card: { title: 'Account health', who: 'Zest Foods', meta: 'Retainer month 6', chips: ['Margin 42%', 'NPS 9/10'], status: 'Upsell: Mobile app proposed', rows: [['Hours used', '38 / 40 h'], ['SLA', '98%'], ['Renewal', 'In 6 months']] } }
    ],
    fit: 'Bitrix24 runs your CRM, sprints, client portals, support SLAs and billing. We can also connect GitHub, Jira or accounting tools via REST API and MCP.'
  },

  'call-center': {
    accent: '#0891B2', soft: '#E0F7FA', ink: '#0E7490', accent2: '#2563EB',
    hero: {
      eyebrow: 'Bitrix24 Contact Center · Voice · WhatsApp · Chat · Email',
      title: ['Every call, ', 'WhatsApp and ticket', ' in one queue.'],
      lead: 'Route inbound calls, IVR, WhatsApp, live chat and email to available agents with recordings, SLAs and CoPilot AI call scoring.',
      note: 'Works with cloud telephony, SIP trunks and WhatsApp Business API.'
    },
    segments: [
      { who: 'inbound support desks', shows: ['Long hold times', 'Repeated customer questions'], explore: ['IVR routing', 'Ticket SLAs', 'AI FAQ bot'] },
      { who: 'outbound sales teams', shows: ['Missed callbacks', 'No call recordings'], explore: ['Click-to-call', 'Call logging', 'CoPilot summaries'] },
      { who: 'BPO & shared services', shows: ['No agent KPIs', 'Channel silos'], explore: ['Queue dashboards', 'Agent workload', 'BI Builder'] },
      { who: 'helplines & service centers', shows: ['Dropped calls lost', 'Slow escalations'], explore: ['Missed-call tasks', 'Manager alerts', 'WhatsApp follow-ups'] }
    ],
    whoLead: 'Different queues, one method: answer faster, log every conversation on the CRM record, and never drop a callback. Scroll down to follow one call.',
    storyEyebrow: 'The call journey', storyTitle: ['Now, let’s follow ', 'one call.'], storyLead: 'From the first ring to resolution and QA, here is what Bitrix24 does.', cta: 'Book a contact center demo',
    steps: [
      { key: 'inbound', label: 'Inbound', title: 'Calls, WhatsApp and chat in one inbox.', text: 'IVR, cloud telephony, WhatsApp and website chat land in one unified queue with customer history already open.', tags: ['IVR & telephony', 'WhatsApp inbox', 'Screen pop'],
        card: { title: 'Incoming call', who: 'Priya K. · Order #4412', meta: 'IVR Sales queue · 00:08', chips: ['Returning client', 'VIP'], status: 'Routed to available agent', rows: [['Channel', 'Cloud telephony'], ['Queue', 'Support Tier 1'], ['Wait time', '8 sec']] } },
      { key: 'route', label: 'Route', title: 'Missed calls create instant callbacks.', text: 'If all agents are busy, missed calls automatically create a high-priority callback task and send an automated WhatsApp acknowledgement.', tags: ['Auto-routing', 'Missed-call tasks', 'WhatsApp auto-reply'],
        card: { title: 'Queue routing', who: 'Agent: Rohan S.', meta: 'Connected · Recording on', chips: ['SLA 2 min', 'CRM matched'], status: 'Call in progress', rows: [['Agent', 'Rohan S.'], ['Open deals', '1'], ['SLA target', '95%']] } },
      { key: 'copilot', label: 'CoPilot', title: 'Call transcribed and summarized by AI.', text: 'CoPilot transcribes the call, fills CRM fields and scores script adherence so supervisors don’t have to listen to every recording.', tags: ['CoPilot AI', 'Speech analytics', 'Auto-fill CRM'],
        card: { title: 'CoPilot summary', who: 'Call · 4 min 12 sec', meta: 'Transcribed automatically', chips: ['Sentiment: Positive', 'Resolved'], status: 'Next step saved to deal', rows: [['Topic', 'Delivery reschedule'], ['Action', 'Slot moved to Sat'], ['Score', '9/10']] } },
      { key: 'followup', label: 'Follow-up', title: 'Follow-up on WhatsApp in one tap.', text: 'Send confirmation messages, payment links or feedback surveys on WhatsApp directly from the CRM timeline.', tags: ['WhatsApp templates', 'CSAT survey', 'One timeline'],
        card: { title: 'Customer update', who: 'CSAT 5/5 received', meta: 'WhatsApp · 1 min later', chips: ['Confirmed', 'Closed'], status: 'Ticket marked Resolved', rows: [['CSAT', '5 of 5'], ['Time to close', '6 min'], ['Channel', 'WhatsApp']] } }
    ],
    fit: 'Bitrix24 Contact Center connects your existing SIP/cloud telephony and WhatsApp provider directly to CRM.'
  },

  'transportation-storage': {
    accent: '#B45309', soft: '#FEF3C7', ink: '#92400E', accent2: '#0F766E',
    hero: {
      eyebrow: 'Bitrix24 CRM for logistics · Freight · Warehousing · Fleet',
      title: ['Track every ', 'shipment, slot and POD', ' in one CRM.'],
      lead: 'Freight RFQs, rate quotes, fleet dispatch, warehouse storage contracts and proof-of-delivery billing in one place.',
      note: 'Connects with GPS, ERP and accounting tools via REST API.'
    },
    segments: [
      { who: 'freight & 3PL providers', shows: ['RFQs lost in email', 'Delayed rate quotes'], explore: ['RFQ pipeline', 'Rate cards', 'Dispatch alerts'] },
      { who: 'warehousing & cold storage', shows: ['Space tracking on Excel', 'Renewal gaps'], explore: ['Bay & pallet tracking', 'Storage contracts', 'Monthly billing'] },
      { who: 'fleet & transport operators', shows: ['POD chasing', 'Unbilled trips'], explore: ['Trip tasks', 'POD uploads', 'Invoice triggers'] }
    ],
    whoLead: 'Different loads, one method: quote fast, track dispatch cleanly, and bill the moment POD arrives. Scroll down to follow one shipment.',
    storyEyebrow: 'The shipment journey', storyTitle: ['Now, let’s follow ', 'one shipment.'], storyLead: 'From RFQ to proof of delivery and payment, here is what Bitrix24 does.', cta: 'Book a logistics CRM demo',
    steps: [
      { key: 'rfq', label: 'RFQ', title: 'Every lane enquiry captured.', text: 'Email, website and WhatsApp RFQs become deals with origin, destination, weight and vehicle type.', tags: ['RFQ capture', 'Route fields', 'Auto-assignment'],
        card: { title: 'New RFQ', who: 'BLR → DXB · 12 pallets', meta: 'Email · 15 min ago', chips: ['Cold chain', 'Urgent'], status: 'Quote due in 2 h', rows: [['Origin', 'Bengaluru'], ['Dest', 'Dubai'], ['Owner', 'Vikram']] } },
      { key: 'quote', label: 'Quote', title: 'Rate quotes sent in minutes.', text: 'Generate standardized rate quotes from your lane catalog and track client approvals.', tags: ['Rate cards', 'PDF quotes', 'Follow-up tasks'],
        card: { title: 'Quotation', who: 'QT-710 · 12 pallets', meta: 'Approved by client', chips: ['Rate locked', 'Insurance added'], status: 'Dispatch scheduled', rows: [['Vehicle', 'Reefer 20 ft'], ['Transit', '4 days'], ['Valid', '7 days']] } },
      { key: 'dispatch', label: 'Dispatch', title: 'Dispatch and milestones visible.', text: 'Assign driver/carrier tasks, log checkpoints from mobile and send automated WhatsApp ETA updates.', tags: ['Mobile updates', 'Milestone alerts', 'WhatsApp ETA'],
        card: { title: 'In transit', who: 'LR-8821 · En route', meta: 'Checkpoint 2 cleared', chips: ['On time', 'ETA tomorrow'], status: 'Client notified on WhatsApp', rows: [['Driver', 'Suresh'], ['Status', 'In transit'], ['ETA', '18:00']] } },
      { key: 'pod', label: 'POD & Bill', title: 'POD uploaded, invoice triggered.', text: 'Once proof of delivery is uploaded from the mobile app, accounts gets an instant invoicing task.', tags: ['POD upload', 'Accounts handoff', 'Payment reminders'],
        card: { title: 'Delivered', who: 'POD signed · INV-9041', meta: 'Invoice sent', chips: ['POD attached', 'Due in 15 days'], status: 'Payment reminder set', rows: [['POD', 'Verified'], ['Invoice', 'Sent'], ['Balance', 'Pending']] } }
    ],
    fit: 'Bitrix24 manages shipper enquiries, quotes, dispatch tasks and billing follow-ups alongside your TMS or Tally/ERP.'
  },

  restaurant: {
    accent: '#DC2626', soft: '#FEE2E2', ink: '#991B1B', accent2: '#D97706',
    hero: {
      eyebrow: 'Bitrix24 CRM for restaurants · Dining · Catering · Cloud kitchens',
      title: ['Reservations, ', 'catering and repeat guests', ' in one place.'],
      lead: 'Capture table bookings, corporate catering enquiries, WhatsApp orders and guest feedback on one unified guest profile.',
      note: 'Works alongside your POS and delivery aggregators via API.'
    },
    segments: [
      { who: 'multi-outlet restaurants', shows: ['No unified guest list', 'Missed VIP bookings'], explore: ['Guest CRM', 'Outlet routing', 'VIP alerts'] },
      { who: 'catering & banquet teams', shows: ['Event enquiries lost', 'Slow menu quotes'], explore: ['Catering pipeline', 'Menu quotes', 'Advance links'] },
      { who: 'cloud kitchens & bakeries', shows: ['WhatsApp orders missed', 'No repeat nurture'], explore: ['WhatsApp orders', 'Festive campaigns', 'Loyalty offers'] }
    ],
    whoLead: 'Different outlets, one method: answer every booking fast, close catering deals, and bring guests back. Scroll down to follow one enquiry.',
    storyEyebrow: 'The guest journey', storyTitle: ['Now, let’s follow ', 'one booking.'], storyLead: 'From an enquiry on Instagram or WhatsApp to a repeat guest, here is what Bitrix24 does.', cta: 'Book a restaurant CRM demo',
    steps: [
      { key: 'enquiry', label: 'Enquiry', title: 'Instagram, WhatsApp & web bookings.', text: 'Every table or catering enquiry lands in one inbox with guest count, date and outlet.', tags: ['WhatsApp & IG', 'Outlet routing', 'Instant reply'],
        card: { title: 'Catering enquiry', who: 'Corporate lunch · 80 pax', meta: 'Instagram · 4 min ago', chips: ['Indiranagar', 'Veg + Non-veg'], status: 'Send menu on WhatsApp', rows: [['Guests', '80'], ['Date', '24 Dec'], ['Owner', 'Events desk']] } },
      { key: 'quote', label: 'Quote', title: 'Menu quotes & advance payment links.', text: 'Share customizable menu packages and collect booking advances online in one tap.', tags: ['Menu packages', 'Payment links', 'Tasting reminders'],
        card: { title: 'Booking confirmed', who: 'EV-304 · 80 pax', meta: '50% advance paid', chips: ['Menu locked', 'Kitchen notified'], status: 'Prep tasks created', rows: [['Advance', 'Paid via UPI'], ['Kitchen', 'Assigned'], ['Event', '24 Dec 12:30']] } },
      { key: 'repeat', label: 'Repeat', title: 'Feedback and occasion campaigns.', text: 'Collect Google reviews automatically after events and send birthday/anniversary offers on WhatsApp.', tags: ['Review requests', 'Occasion reminders', 'WhatsApp campaigns'],
        card: { title: 'Guest profile', who: 'Neha M. · 4 visits', meta: '5-star review received', chips: ['VIP guest', 'Anniversary in Feb'], status: 'Festive offer scheduled', rows: [['Visits', '4'], ['Events', '1'], ['Rating', '5/5']] } }
    ],
    fit: 'Bitrix24 manages bookings, catering sales, kitchen checklists and guest retention alongside your restaurant POS.'
  },

  travel: {
    accent: '#0D9488', soft: '#CCFBF1', ink: '#115E59', accent2: '#2563EB',
    hero: {
      eyebrow: 'Bitrix24 Travel CRM · Tour operators · DMCs · Visa agencies',
      title: ['Turn trip enquiries into ', 'booked itineraries', '.'],
      lead: 'Holiday leads, custom itinerary quotes, visa & passport checklists, supplier follow-ups and instalment reminders in one CRM.',
      note: 'Great for outbound, inbound and Dubai/India DMC teams.'
    },
    segments: [
      { who: 'holiday & tour operators', shows: ['Leads go cold', 'Itineraries in Word'], explore: ['Trip pipeline', 'Itinerary quotes', 'WhatsApp sharing'] },
      { who: 'Dubai & international DMCs', shows: ['Supplier delays', 'Currency & margin tracking'], explore: ['Supplier tasks', 'Costing', 'B2B agent CRM'] },
      { who: 'visa & corporate travel desks', shows: ['Missing documents', 'Missed renewals'], explore: ['Doc checklists', 'Visa alerts', 'Corporate SLAs'] }
    ],
    whoLead: 'Different trips, one method: reply first with a clear itinerary, track every document, and keep travellers coming back. Scroll down to follow one trip.',
    storyEyebrow: 'The traveller journey', storyTitle: ['Now, let’s follow ', 'one trip.'], storyLead: 'From the first holiday enquiry to boarding and repeat trips, here is what Bitrix24 does.', cta: 'Book a travel CRM demo',
    steps: [
      { key: 'lead', label: 'Enquiry', title: 'Ad, website & WhatsApp trip leads.', text: 'Leads arrive with destination, travel dates and pax count, routed to the right destination specialist.', tags: ['Ad & web leads', 'Destination routing', '15-min SLA'],
        card: { title: 'New trip lead', who: 'Kapoor Family · 5 nights Dubai', meta: 'Meta Ad · 3 min ago', chips: ['4 pax', 'Jan travel'], status: 'Call within 15 min', rows: [['Destination', 'Dubai'], ['Budget', 'Mid-luxury'], ['Agent', 'Sana']] } },
      { key: 'quote', label: 'Itinerary', title: 'Itineraries & CoPilot summaries.', text: 'CoPilot summarizes preferences from the call and helps send tailored day-by-day quotes on WhatsApp.', tags: ['CoPilot AI', 'WhatsApp quotes', 'Follow-up tasks'],
        card: { title: 'Itinerary sent', who: 'ITN-209 · Dubai Explorer', meta: 'Opened on WhatsApp', chips: ['Flights + Hotel', 'Desert safari'], status: 'Follow-up tomorrow', rows: [['Version', 'Rev 2'], ['Deposit', 'Link ready'], ['Valid', '5 days']] } },
      { key: 'docs', label: 'Docs & Visa', title: 'Passport, visa & payment checklists.', text: 'Automated WhatsApp nudges collect passports, photos and balance instalments before supplier cutoffs.', tags: ['Visa checklists', 'Instalment alerts', 'Voucher drive'],
        card: { title: 'Pre-departure', who: 'Booking #TR-884', meta: 'Visas approved · Paid 100%', chips: ['Vouchers sent', 'Transfers booked'], status: 'Bon voyage message set', rows: [['Visas', '4/4 approved'], ['Payments', 'Cleared'], ['Departure', '12 Jan']] } }
    ],
    fit: 'Bitrix24 manages trip leads, quotes, visa/document checklists and supplier tasks across your travel consultants.'
  },

  'remote-work': {
    accent: '#4338CA', soft: '#E0E7FF', ink: '#3730A3', accent2: '#0EA5E9',
    hero: {
      eyebrow: 'Bitrix24 for remote & hybrid teams · Chat · Video · Tasks · Drive',
      title: ['One workspace for ', 'distributed teams', '.'],
      lead: 'Daily check-ins, Kanban and Scrum tasks, HD video meetings with CoPilot notes, shared Drive and paperless approvals.',
      note: 'Accessible on web, desktop and iOS/Android mobile apps.'
    },
    segments: [
      { who: 'remote-first startups', shows: ['Too many chat & doc tools', 'No visibility'], explore: ['Team chat', 'Kanban & Scrum', 'Bitrix24 Drive'] },
      { who: 'hybrid & multi-city offices', shows: ['Attendance & leave chaos', 'Meeting overload'], explore: ['Daily check-in', 'Leave approvals', 'CoPilot Follow-Up'] },
      { who: 'distributed field & ops teams', shows: ['Updates lost on WhatsApp', 'Slow approvals'], explore: ['Mobile app', 'Expense workflows', 'Knowledge base'] }
    ],
    whoLead: 'Different locations, one workspace: check in, collaborate in context, and ship on time. Scroll down to see a remote workday.',
    storyEyebrow: 'A remote workday', storyTitle: ['Now, let’s follow ', 'one workday.'], storyLead: 'From morning check-in to end-of-day summary, here is how distributed teams stay aligned.', cta: 'Book a workspace demo',
    steps: [
      { key: 'checkin', label: 'Check-in', title: 'One-click start of day & status.', text: 'Team members clock in from desktop or mobile, share daily plans and see who is online or on leave.', tags: ['Work-time tracking', 'Leave calendar', 'Mobile app'],
        card: { title: 'Morning check-in', who: 'Product & Sales · 24 online', meta: '09:30 IST', chips: ['2 on leave', 'All synced'], status: 'Daily standup posted', rows: [['Checked in', '24 / 26'], ['On leave', '2'], ['Workspace', 'Bitrix24']] } },
      { key: 'meet', label: 'Meet & AI', title: 'HD video calls with CoPilot notes.', text: 'Run video standups and client calls inside Bitrix24 — CoPilot automatically transcribes and lists action items.', tags: ['HD video calls', 'CoPilot Follow-Up', 'Action items'],
        card: { title: 'Weekly sync', who: 'Q1 Launch · 28 min call', meta: 'CoPilot summary ready', chips: ['5 tasks created', 'Recording saved'], status: 'Shared in project feed', rows: [['Transcript', 'Saved'], ['Tasks', '5 assigned'], ['Next sync', 'Thu 10:00']] } },
      { key: 'deliver', label: 'Deliver', title: 'Tasks, docs and approvals in one place.', text: 'Co-edit documents in Drive, track sprints on Kanban/Gantt and approve expenses without switching apps.', tags: ['Kanban & Gantt', 'Online docs', 'RPA approvals'],
        card: { title: 'End of day', who: '14 tasks completed today', meta: 'Work report submitted', chips: ['Drive synced', 'Approvals clear'], status: 'Manager digest ready', rows: [['Completed', '14'], ['Approvals', '0 pending'], ['Utilisation', '84%']] } }
    ],
    fit: 'Bitrix24 replaces separate chat, video, drive, task and HR approval apps with one unified workspace.'
  }
};

/* ---------------- Home page ---------------- */

export const HOME_SEGMENTS: Segment[] = [
  { who: 'real estate brokers', shows: ['Leads from portals', 'Flats promised twice'], explore: ['Broker CRM'], href: '/real-estate/brokers' },
  { who: 'builders and developers', shows: ['Inventory in Excel', 'Partner payout disputes'], explore: ['Builder CRM'], href: '/real-estate/builders' },
  { who: 'hospitals and clinics', shows: ['Missed enquiries', 'No-shows'], explore: ['Healthcare CRM'], href: '/industries/healthcare' },
  { who: 'manufacturers', shows: ['RFQs lost in email', 'Slow quotations'], explore: ['Manufacturing CRM'], href: '/industries/manufacturing' },
  { who: 'schools and colleges', shows: ['Admission rush', 'Parents not called back'], explore: ['Education CRM'], href: '/industries/education' },
  { who: 'retail stores', shows: ['No single customer view', 'After-sales chasing'], explore: ['Retail CRM'], href: '/industries/retail' },
  { who: 'service firms', shows: ['Proposals go quiet', 'Unbilled hours'], explore: ['Service firm CRM'], href: '/industries/professional-services' }
];

export const HOME_STORY: StoryStep[] = [
  { key: 'capture', label: 'Capture', title: 'Every enquiry lands in one inbox.', text: 'Calls, WhatsApp, portals, ads, email and your website all create a lead in Bitrix24 with its source. Nothing sits on a personal phone.', tags: ['Contact center', 'WhatsApp and telephony', 'Web forms'],
    card: { title: 'New lead', who: 'Rahul M. · 2 BHK resale', meta: '99acres · 2 min ago', chips: ['Whitefield', 'Budget shared'], status: 'Assigned automatically', rows: [['Source', '99acres'], ['Channel', 'Lead email'], ['Tool', 'Bitrix24 CRM']] } },
  { key: 'assign', label: 'Assign', title: 'The right person, in seconds.', text: 'Rules route each lead by area, product or turn. A call task is created, and the manager is alerted if nobody responds in time.', tags: ['Automation rules', 'Call task', 'SLA alerts'],
    card: { title: 'Routing', who: 'East zone · Priya', meta: 'Rule: area = Whitefield', chips: ['Call in 15 min', 'Manager watching'], status: 'Call task created', rows: [['Rule', 'By area'], ['Agent', 'Priya'], ['Escalation', 'After 15 min']] } },
  { key: 'follow', label: 'Follow up', title: 'Calls summarised. Follow-ups set.', text: 'CoPilot transcribes the call and fills in the fields. The next follow-up is a task with a WhatsApp message ready to send.', tags: ['CoPilot AI', 'Tasks and reminders', 'WhatsApp templates'],
    card: { title: 'CoPilot summary', who: 'Call with Rahul · 6 min', meta: 'Transcribed by AI', chips: ['Loan pre-approved', 'Wants Sat visit'], status: 'Visit invite ready on WhatsApp', rows: [['Budget', 'Filled by AI'], ['Next step', 'Site visit Sat'], ['Sentiment', 'Positive']] } },
  { key: 'meet', label: 'Meet', title: 'Visits and meetings that happen.', text: 'Book on shared calendars, send confirmations and reminders, and get a feedback task after every meeting or site visit.', tags: ['Calendars', 'Reminders', 'Feedback tasks'],
    card: { title: 'Site visit', who: 'Sat 11:00 · Prestige Lakeside', meta: 'Confirmed · Reminder sent', chips: ['24 h reminder', '2 h reminder'], status: 'Feedback task after visit', rows: [['Agent', 'Priya'], ['Client', 'Rahul M.'], ['Status', 'Confirmed']] } },
  { key: 'close', label: 'Close', title: 'Quote, sign and get paid.', text: 'Send quotes and documents from the deal, sign online and collect payment by link. Status updates itself as the deal moves.', tags: ['Quotes and documents', 'E-signature', 'Payment links'],
    card: { title: 'Booking', who: 'Token received · ₹1,00,000', meta: 'Receipt generated', chips: ['E-signed', 'Paid by UPI'], status: 'Property marked Booked', rows: [['Document', 'Token receipt'], ['Payment', 'UPI link'], ['Deal', 'Won']] } },
  { key: 'report', label: 'Report', title: 'Managers see it all, live.', text: 'Dashboards show sources, conversion, team activity and revenue as they happen. No spreadsheets at month end.', tags: ['BI dashboards', 'Team reports', 'Source ROI'],
    card: { title: 'This month', who: 'Sales dashboard', meta: 'Updated live', chips: ['All sources', 'All agents'], status: 'Shared with directors every morning', rows: [['Leads', 'By source'], ['Conversion', 'By agent'], ['Revenue', 'By project']] } }
];
