// All page content for the Ausumn Labs website.
// Edit copy here; pages read from these lists.

export type TD = { t: string; d: string };
const f = (t: string, d: string): TD => ({ t, d });

/* ---------------- Home ---------------- */

export const PLATFORM_GROUPS = [
  { id: 'crm', href: '/bitrix24/crm', label: 'CRM and sales', title: 'Follow every lead from first contact to payment', text: 'Keep leads, deals, estimates and payments in one pipeline, with every call and chat on the record.', points: ['Leads, deals and custom pipelines', 'Estimates, invoices and online payments', 'Sales automation and reminders', 'Mobile CRM for field teams', 'Sales reports and BI dashboards'] },
  { id: 'tasks', href: '/bitrix24/tasks', label: 'Tasks and projects', title: 'Keep delivery visible', text: 'Turn sales commitments into tracked work, with owners and deadlines your managers can see.', points: ['Kanban, Gantt and Scrum views', 'Checklists and sub-tasks', 'Time tracking and workload', 'Task reports and KPIs', 'Task automation'] },
  { id: 'collab', href: '/bitrix24/collaboration', label: 'Collaboration', title: 'Give the team one place to talk and work', text: 'Bring messages, calls, files and calendars together, connected to the customer record.', points: ['Team chat and activity feed', 'Video meetings and recording', 'Shared calendars', 'Online documents and file storage', 'Workgroups with outside users'] },
  { id: 'sites', href: '/bitrix24/sites', label: 'Sites and stores', title: 'Capture leads straight into CRM', text: 'Publish pages and forms that send every enquiry to the right person in your CRM.', points: ['Website and landing page builder', 'Web forms and site widget', 'Online store and payments', 'Social selling', 'Online marketing tools'] },
  { id: 'hr', href: '/bitrix24/hr-automation', label: 'HR and automation', title: 'Run daily operations from one workspace', text: 'Handle people, requests and approvals in the same system as your sales and projects.', points: ['Employee profiles and company structure', 'Requests and approvals', 'Expense reports and work reports', 'Knowledge base', 'Workflow automation and RPA'] },
  { id: 'contact', href: '/bitrix24/contact-center', label: 'Contact center', title: 'Answer every channel from one inbox', text: "Connect WhatsApp, calls, live chat and email so nothing depends on one person's phone.", points: ['WhatsApp and Instagram', 'Telephony and call records', 'Website live chat', 'CRM forms', 'Email'] }
];

// Examples shown in the home page strip. We can connect any tool that offers an API or webhook.
export const INTEGRATIONS = ['Bitrix24', 'WhatsApp Business', 'Property Finder', 'Bayut', 'Dubizzle', '99acres', 'MagicBricks', 'Housing.com', 'NoBroker', 'Facebook Lead Ads', 'Instagram', 'Google Ads', 'IVR and telephony', 'Email', 'Tally', 'Razorpay', 'Google Workspace', 'Microsoft 365', 'Your website'];

export const HOME_PROBLEMS: Array<{ icon: 'inbox' | 'clock' | 'file' | 'grid'; t: string; d: string; fix: string }> = [
  { icon: 'inbox', t: 'Enquiries in five places', d: 'Calls, WhatsApp, portals, email and your website each hold a different part of the story.', fix: 'One inbox, every lead with its source' },
  { icon: 'clock', t: "Follow-ups in someone's head", d: 'When a call-back is missed, nobody notices until the buyer has moved on.', fix: 'Automatic reminders and manager alerts' },
  { icon: 'file', t: 'Reports built by hand', d: 'Managers wait for spreadsheets instead of seeing the pipeline as it stands.', fix: 'Live dashboards, no spreadsheets' },
  { icon: 'grid', t: 'Too many separate tools', d: 'Sales, tasks, chat and HR sit in apps that do not share any data.', fix: 'One workspace for the whole team' }
];

export const HOME_SERVICES: Array<{ icon: 'chart' | 'chat' | 'monitor' | 'phone' | 'spark' | 'pulse'; t: string; d: string; href: string }> = [
  { icon: 'chart', t: 'Bitrix24 implementation', d: 'Pipelines, automation, migration and training through to go-live.', href: '/services/bitrix24-implementation' },
  { icon: 'chat', t: 'WhatsApp and telephony', d: 'Every call and chat recorded on the customer record.', href: '/services/whatsapp-telephony' },
  { icon: 'monitor', t: 'Websites and web apps', d: 'Fast sites whose forms feed your CRM from day one.', href: '/services/web-development' },
  { icon: 'phone', t: 'Mobile apps', d: 'Android and iOS apps for customers and field teams.', href: '/services/mobile-app-development' },
  { icon: 'spark', t: 'AI and automation', d: 'Assistants, chatbots and AI workflows on your own data.', href: '/services/ai-solutions' },
  { icon: 'pulse', t: 'Dashboards and reports', d: 'Live numbers for managers, without manual reporting.', href: '/services/data-analytics' }
];

export const HOME_DEMOS = [
  { ask: 'Summarize this lead for me', tool: 'CoPilot in CRM', out: 'Buyer wants a 2 BHK resale flat in Whitefield. Budget and loan status were discussed on the call.\nNext step: share two options and confirm a Saturday site visit.' },
  { ask: 'If a lead gets no reply in 2 hours, alert the manager', tool: 'Automation Studio', out: 'Workflow drafted:\n1. New lead is assigned to an agent\n2. Wait 2 hours for an activity\n3. If none, notify the sales manager\nReview it, adjust it, then turn it on.' },
  { ask: 'Build me a daily list of site visits for each agent', tool: 'Vibecode', out: 'App plan:\nRead site visit activities from CRM, group them by agent and date, and show one simple daily view inside Bitrix24.\nReady for your review.' }
];

export const HOME_FAQS = [
  { q: 'Should we choose Cloud or On-Premise?', a: 'Cloud is the fastest way to start. On-Premise suits businesses that need their own server, source code access or stricter data control. We help you decide based on your team and your rules.' },
  { q: 'Can you move our data from spreadsheets or another CRM?', a: 'Yes. We map your contacts, deals and history into Bitrix24, then check the result with your team before go-live.' },
  { q: 'Is Bitrix24 AI available on every plan?', a: 'AI features vary by plan. Vibe+ plans add Vibecode, unlimited AI, MCP and unlimited REST API. We will show you what each plan includes.' },
  { q: 'Can you connect Bitrix24 to the software we already use?', a: 'Yes, if the software offers an API or webhooks. That covers most property portals, telephony and IVR providers, WhatsApp providers, accounting tools, payment gateways and your own website or app.' },
  { q: 'Do you build websites and mobile apps too?', a: 'Yes. Besides Bitrix24, we build custom websites, web apps and mobile apps, and connect them to your CRM so every enquiry lands in one place.' },
  { q: 'Do you support us after go-live?', a: 'Yes. We train your team and offer ongoing support, so the system keeps improving as your business changes.' }
];

/* ---------------- Bitrix24 ---------------- */

export type B24Cat = {
  slug: string; label: string; title: string; pitch: string; features: TD[]; flowTitle: string; flow: TD[]; ai: string;
  seoTitle: string; seoDesc: string; keywords: string[];
};

export const BITRIX24: B24Cat[] = [
  { slug: 'crm', label: 'CRM and sales', title: 'Every lead, deal and payment in one pipeline.', pitch: 'Capture enquiries from every channel, follow a clear sales process and see your numbers without building reports by hand.',
    features: [f('Leads and deals', 'Track each opportunity through stages built around your process.'), f('Contact center', 'Log calls, WhatsApp, chat and email against the customer.'), f('Estimates and invoices', 'Create documents from the deal and send them to the client.'), f('Payments and e-signature', 'Collect payments and get documents signed online.'), f('Marketing', 'Run email campaigns, social ads and landing pages.'), f('Analytics', 'Review funnels, performance, Sales Intelligence and BI Builder dashboards.')],
    flowTitle: 'What happens to a new enquiry', flow: [f('Captured', 'A form, call or chat creates a lead.'), f('Assigned', 'Rules send it to the right person.'), f('Followed up', 'Tasks and reminders keep it moving.'), f('Closed', 'Quote, payment and handover stay on the deal.')],
    ai: 'CoPilot transcribes calls, summarizes them and fills in deal fields for your team.',
    seoTitle: 'Bitrix24 CRM Implementation in Bengaluru', seoDesc: 'Bitrix24 CRM setup by a Silver Partner in Bengaluru: lead capture, sales pipelines, WhatsApp and calls, invoices, payments, automation and reports configured around how you sell.', keywords: ['Bitrix24 CRM', 'Bitrix24 CRM implementation', 'Bitrix24 CRM Bengaluru', 'CRM software India', 'sales pipeline CRM'] },
  { slug: 'tasks', label: 'Tasks and projects', title: 'Know who is doing what, and by when.', pitch: 'Plan work your way, track it in one place and spot delays before a client does.',
    features: [f('Kanban, Gantt and Scrum', 'Pick the view that suits each team.'), f('Checklists and sub-tasks', 'Break big jobs into clear steps.'), f('Time tracking', 'See how long work actually takes.'), f('Workload and KPIs', 'Balance work and measure task efficiency.'), f('Project collaboration', 'Keep chat, files and comments with the work.'), f('Task automation', 'Create and move tasks automatically.')],
    flowTitle: 'From a sold deal to delivered work', flow: [f('Deal won', 'A project or task set starts.'), f('Planned', 'Owners and deadlines are set.'), f('Tracked', 'Managers see progress and delays.'), f('Reported', 'Time and results are on record.')],
    ai: 'CoPilot drafts task descriptions, checklists and summaries, and turns a voice message into a task.',
    seoTitle: 'Bitrix24 Tasks and Project Management Setup', seoDesc: 'Set up Bitrix24 tasks and projects with Kanban, Gantt, Scrum, time tracking and KPIs. Configured and trained by Ausumn Labs, Bitrix24 Silver Partner.', keywords: ['Bitrix24 tasks', 'Bitrix24 project management', 'Kanban Gantt software India'] },
  { slug: 'collaboration', label: 'Collaboration', title: 'Stop switching apps to talk to your team.', pitch: 'Chat, meetings, calendars and documents live in the same workspace as your customers and projects.',
    features: [f('Chat and feed', 'Team messages and company updates in one place.'), f('Online meetings', 'Video calls with screen sharing and recording.'), f('Shared calendars', 'Company and personal calendars with open time slots.'), f('Documents and drive', 'Store, share and edit files online.'), f('Workgroups', 'Invite outside users with clear permissions.'), f('Mobile app', 'Messages, calls and notifications on the go.')],
    flowTitle: 'From a conversation to a result', flow: [f('Discuss', 'Talk in a chat or a call.'), f('Decide', 'Keep the decision and the context.'), f('Assign', 'Turn it into a task.'), f('Share', 'Files and notes stay with the team.')],
    ai: 'CoPilot Follow-Up gives a transcript, summary and suggested action items after a video call.',
    seoTitle: 'Bitrix24 Collaboration: Chat, Video, Drive', seoDesc: 'Bitrix24 chat, video meetings, calendars and documents in one workspace connected to your CRM and projects. Setup and training by Ausumn Labs.', keywords: ['Bitrix24 collaboration', 'Bitrix24 chat', 'team collaboration software India'] },
  { slug: 'sites', label: 'Sites and stores', title: 'Pages that send leads straight to sales.', pitch: 'Build websites, landing pages and stores connected directly to your CRM.',
    features: [f('Website builder', 'Templates, hosting and visual editing.'), f('Landing pages', 'Pages for campaigns with capture forms.'), f('Web forms', 'Order, registration and feedback forms.'), f('Website widget', 'Chat with visitors and take call-back requests.'), f('Online store', 'Inventory, orders, delivery and payments.'), f('Social selling', 'Sell through Facebook, Instagram, WhatsApp or Telegram.')],
    flowTitle: 'From a click to a sales task', flow: [f('Visit', 'A buyer lands on your page.'), f('Enquire', 'They use a form or chat.'), f('Enter CRM', 'A lead is created automatically.'), f('Convert', 'Sales picks it up.')],
    ai: 'CoPilot writes copy, creates images and can generate a site from a prompt.',
    seoTitle: 'Bitrix24 Sites, Landing Pages and Online Store', seoDesc: 'Bitrix24 websites, landing pages, web forms and online stores that send every enquiry straight into your CRM. Built and connected by Ausumn Labs.', keywords: ['Bitrix24 sites', 'Bitrix24 landing page', 'Bitrix24 web form'] },
  { slug: 'hr-automation', label: 'HR and automation', title: 'Run people and processes without paper.', pitch: 'Handle employee records, requests, approvals and internal updates in one place.',
    features: [f('Employee management', 'Profiles, company structure and permissions.'), f('Requests and approvals', 'Leave, purchase and expense requests with clear approvers.'), f('Work management', 'KPIs, work reports and supervisor view.'), f('Knowledge base', 'Keep policies and how-tos easy to find.'), f('Internal communication', 'Announcements, chats and polls.'), f('Workflow automation', 'Automate repeated steps with RPA and rules.')],
    flowTitle: 'A request, start to finish', flow: [f('Request', 'An employee submits a form.'), f('Route', 'It reaches the right approver.'), f('Approve', 'Decisions are recorded.'), f('Record', 'The result stays on file.')],
    ai: 'CoPilot helps draft updates and summaries, and Automation Studio builds workflows from a plain description.',
    seoTitle: 'Bitrix24 HR and Workflow Automation', seoDesc: 'Automate approvals, leave and expense requests, and employee records with Bitrix24 HR and workflow automation. Setup by Ausumn Labs, Bengaluru.', keywords: ['Bitrix24 HR', 'Bitrix24 workflow automation', 'Bitrix24 RPA', 'business process automation India'] },
  { slug: 'contact-center', label: 'Contact center', title: 'One inbox for every customer conversation.', pitch: 'Bring phone, WhatsApp, Instagram, live chat, email and forms together, and attach every conversation to the CRM.',
    features: [f('WhatsApp', 'Connect WhatsApp conversations to your CRM.'), f('Telephony', 'Call from Bitrix24 and keep call records.'), f('Live chat', 'Talk to visitors on your website.'), f('Email', 'Keep customer emails with the record.'), f('Instagram', 'Answer social enquiries from one place.'), f('CRM forms', 'Collect details and route them instantly.')],
    flowTitle: 'From a message to a tracked lead', flow: [f('Message', 'A customer contacts you.'), f('Route', 'It reaches an available agent.'), f('Reply', 'The full history is visible.'), f('Record', 'The chat stays on the CRM record.')],
    ai: 'AI agents in Open Channels and AI speech analytics can support your service team.',
    seoTitle: 'Bitrix24 Contact Center: WhatsApp and Calls in CRM', seoDesc: 'Connect WhatsApp, telephony, live chat, Instagram and email to Bitrix24 so every conversation lands on the CRM record. Setup by Ausumn Labs.', keywords: ['Bitrix24 WhatsApp integration', 'Bitrix24 contact center', 'Bitrix24 telephony India'] },
  { slug: 'bi-builder', label: 'BI Builder', title: 'Live dashboards from your CRM, without spreadsheets.', pitch: 'Powered by Apache Superset inside Bitrix24, BI Builder turns your leads, deals, calls and tasks into real-time executive dashboards.',
    features: [f('Pre-built CRM dashboards', 'Track lead sources, conversion rates, revenue and sales velocity out of the box.'), f('Custom SQL & datasets', 'Combine CRM deals, smart processes, tasks and telephony data in one chart.'), f('Powered by Apache Superset', 'Enterprise-grade visualization without paying for a separate BI tool.'), f('Scheduled & role-based views', 'Give directors, branch managers and team leads the exact numbers they need.'), f('Real estate & agency KPIs', 'Monitor unsold inventory, site visits, channel partner payouts and agent SLAs.'), f('External BI connectors', 'Also connect Power BI, Looker Studio or Tableau via Bitrix24 BI connectors.')],
    flowTitle: 'From raw CRM activity to live decisions', flow: [f('Collect', 'Calls, deals and tasks log automatically.'), f('Model', 'Join CRM and custom module datasets.'), f('Visualize', 'Build interactive charts and filters.'), f('Act', 'Spot stalled deals and top sources daily.')],
    ai: 'Combine BI Builder dashboards with CoPilot call scoring and Vibe+ unlimited REST API for deeper reporting.',
    seoTitle: 'Bitrix24 BI Builder: Live CRM Dashboards & Analytics', seoDesc: 'Bitrix24 BI Builder powered by Apache Superset: real-time CRM, sales, site visit and team performance dashboards set up by Ausumn Labs for India and Dubai businesses.', keywords: ['Bitrix24 BI Builder', 'Bitrix24 analytics', 'Bitrix24 dashboards', 'Apache Superset Bitrix24', 'CRM reporting India'] },
  { slug: 'integrations', label: 'Integrations', title: 'Connect the tools you already rely on.', pitch: 'Use Bitrix24 Market apps, REST API and custom work to link your telephony, messaging, accounting and business systems.',
    features: [f('WhatsApp API', 'Connect your chosen WhatsApp provider.'), f('Telephony', 'Link your calling provider or PBX.'), f('Google and Microsoft', 'Work with mail, calendars and files.'), f('Accounting and ERP', 'Sync customers, orders and invoices with systems such as Tally or SAP.'), f('Websites and portals', 'Send enquiries into CRM from your sites.'), f('Custom apps', 'Build what the Market does not offer.')],
    flowTitle: 'How we connect a system', flow: [f('Map', 'Decide what data moves and when.'), f('Build', 'Use a Market app or REST API.'), f('Test', 'Check real records end to end.'), f('Monitor', 'Keep the link healthy after launch.')],
    ai: 'With Vibecode and MCP, your systems and outside AI tools can work with Bitrix24 data under set permissions.',
    seoTitle: 'Bitrix24 Integration Services: API, ERP, Telephony', seoDesc: 'Bitrix24 REST API integrations with WhatsApp, telephony, Google, Microsoft, Tally, ERP and your website. Built, tested and monitored by Ausumn Labs.', keywords: ['Bitrix24 integration', 'Bitrix24 REST API', 'Bitrix24 Tally integration', 'Bitrix24 developer India'] }
];

/* ---------------- AI ---------------- */

export type AICap = {
  slug: string; label: string; avail: string; title: string; text: string; points: string[];
  asks: Array<{ a: string; o: string }>; seoTitle: string; seoDesc: string;
};

export const AI_CAPS: AICap[] = [
  { slug: 'unity', label: 'Unity & Cowork', avail: 'New · BitrixGPT 6', title: 'Where all your tools come together, powered by AI.', text: 'Meet Bitrix24 Unity and Cowork Agent: brief Cowork like a colleague. It finds the data, prepares files, builds apps with Vibecode and moves deals along — and waits for your OK before changing anything.',
    points: [
      'Cowork Agent across Cowork, Vibecode, AI CRM, Calls and Teamwork',
      'Powered by BitrixGPT 6 with human-in-the-loop approval before changes',
      'Prepares meeting briefs from deal history, open tasks and talking points',
      'Builds internal apps (leave forms, approvals, calendars) via Vibecode',
      'Spots stalled deals and drafts follow-ups waiting for your OK'
    ],
    asks: [
      { a: "Prepare me for tomorrow's meeting", o: 'Cowork Agent:\nBrief ready: deal history, open tasks, 3 talking points.\nWaiting for your OK to share with the team.' },
      { a: 'Which deals need attention?', o: 'Cowork Agent (AI CRM):\n3 deals stalled. Follow-ups drafted, waiting for your OK.' },
      { a: 'Build me a vacation request app', o: 'Cowork Agent (Vibecode):\nApp ready: request form, approvals and a team calendar.' }
    ],
    seoTitle: 'Bitrix24 Unity & Cowork Agent (BitrixGPT 6)', seoDesc: 'Bitrix24 Unity brings Cowork Agent, Vibecode, AI CRM, Calls and Teamwork together on BitrixGPT 6. Implemented by Ausumn Labs for India and Dubai.' },
  { slug: 'copilot', label: 'CoPilot', avail: 'Cloud and On-Premise', title: 'An assistant in every part of your workspace.', text: 'CoPilot works inside chat, CRM, tasks, feed, video calls, sites and email.',
    points: ['Transcribes and summarizes client calls', 'Fills in lead and deal fields', 'Drafts tasks, checklists and messages', 'Turns voice messages into tasks', 'Gives follow-up notes after video calls'],
    asks: [{ a: "Summarize today's client call", o: 'Client asked for a revised quote and delivery by month-end.\nAction: send the updated quote and book a review call.' }, { a: 'Draft a reply to this WhatsApp enquiry', o: 'Thanks for reaching out. I can share two options that fit your budget today. Is a call at 5 pm convenient?' }],
    seoTitle: 'Bitrix24 CoPilot AI Assistant Setup', seoDesc: 'Bitrix24 CoPilot transcribes calls, fills CRM fields and drafts messages and tasks. Ausumn Labs sets it up safely and trains your team.' },
  { slug: 'automation-studio', label: 'Automation Studio', avail: 'In Bitrix24', title: 'Describe a process. Review the workflow.', text: 'Tell CoPilot what should happen, and it creates a no-code workflow you can review and adjust before it goes live.',
    points: ['Build workflows through chat', 'Review every step before launch', 'Automate approvals and reminders', 'Reduce repeated manual work'],
    asks: [{ a: 'Remind sales if a quote gets no reply in 3 days', o: 'Workflow draft:\n1. Quote is sent\n2. Wait 3 days\n3. If there is no reply, create a follow-up task\n4. Notify the deal owner' }, { a: 'Send purchase requests over a limit to the owner', o: 'Workflow draft:\n1. Employee submits a request\n2. Check the amount\n3. Above the limit, ask the owner to approve\n4. Otherwise, send it to the manager' }],
    seoTitle: 'Bitrix24 Automation Studio: AI Workflows', seoDesc: 'Describe a process in plain words and Bitrix24 Automation Studio builds the workflow. Ausumn Labs reviews, tests and launches it with you.' },
  { slug: 'vibecode', label: 'Vibecode apps', avail: 'Included with Vibe+', title: 'Your internal tool, described in plain words.', text: "Vibecode is Bitrix24's AI app builder. It helps create business apps, reports and automations connected to your workspace. Developers can also work through tools such as Claude Code and Codex.",
    points: ['Sales assistants and lead scoring boards', 'HR bots and onboarding trackers', 'Custom reports and dashboards', 'Secure hosting with central access control'],
    asks: [{ a: 'Build a daily CRM digest for each salesperson', o: 'App plan:\nRead open deals, group those closing this week, going stale or waiting on a reply, and show one morning view.' }, { a: 'Build a leave board for my team', o: 'App plan:\nShow a two-week timeline of who is out, with a request form and a note to the manager.' }],
    seoTitle: 'Bitrix24 Vibecode AI App Builder', seoDesc: 'Vibecode lets you build Bitrix24 apps by describing them. Ausumn Labs helps pick the right problem, protect your data and keep apps reliable.' },
  { slug: 'agents', label: 'Bots and AI agents', avail: 'Check by plan', title: 'Digital helpers for repeated work.', text: 'Build bots and agents that answer questions, route requests, send reminders and work with CRM data inside Bitrix24.',
    points: ['Answer staff questions from your policies', 'Route incoming requests', 'Remind teams about meetings and tasks', 'Work where your team already chats'],
    asks: [{ a: 'What is our leave policy for new joiners?', o: 'Sample bot answer, based only on your uploaded handbook, with the section it came from.' }, { a: 'Route this support request', o: 'Category: billing. Priority: high. Sent to the accounts team, with a note for review.' }],
    seoTitle: 'Bitrix24 AI Agents and Chatbots', seoDesc: 'AI agents and bots in Bitrix24 that answer questions, route requests and work with CRM data. Designed and set up by Ausumn Labs.' },
  { slug: 'mcp', label: 'MCP server', avail: 'Part of Vibe+', title: 'Connect outside AI tools to your workspace.', text: 'MCP gives tools like ChatGPT and Claude a structured, secure way to read data and take allowed actions in Bitrix24.',
    points: ['Create tasks and change their status', 'Find deals and view pipeline stages', 'Analyze won and lost amounts', 'Permission-based access'],
    asks: [{ a: 'Find open deals over a set value', o: 'The AI tool searches your CRM and lists matching deals, limited to what your permissions allow.' }, { a: 'Create a task from this conversation', o: 'Task created with an assignee and deadline, after you confirm the details.' }],
    seoTitle: 'Bitrix24 MCP Server Setup', seoDesc: 'Connect ChatGPT, Claude and other AI tools to Bitrix24 through the MCP server, with permission-based access. Setup by Ausumn Labs.' },
  { slug: 'vibe-plus', label: 'Vibe+ unlimited AI', avail: 'Cloud plans', title: 'For teams that use AI every day.', text: 'Vibe+ adds Vibecode, unlimited AI and an MCP server to Bitrix24 plans, with higher limits across the platform.',
    points: ['No monthly AI usage limits on Standard Vibe+ and above', 'Unlimited REST API', 'Unlimited Bitrix24 Market access', 'Up to 4 TB storage, 350,000 emails a month and 30 admins'],
    asks: [{ a: 'Do I need Vibe+?', o: 'Consider it if you hit AI limits, want custom apps, or need heavy integrations. Everyday users may be fine on a standard plan.' }, { a: 'Which Vibe+ plan fits us?', o: 'Use the plan finder or ask us. It depends on your team size and the features you need.' }],
    seoTitle: 'Bitrix24 Vibe+ Plans Explained', seoDesc: 'What Bitrix24 Vibe+ adds: Vibecode, unlimited AI, MCP and unlimited REST API. Find out if your team needs it, with help from Ausumn Labs.' }
];

/* ---------------- Real estate ---------------- */

export const RE_JOURNEY: Array<[string, string]> = [
  ['List the property', 'A property posted on your website appears in Bitrix24 with its details.'],
  ['Capture the enquiry', 'Website, calls and chats create a lead with its source.'],
  ['Assign and qualify', 'The right person gets the lead and records the requirement.'],
  ['Visit and negotiate', 'Reminders keep the site visit and follow-ups on track.'],
  ['Book and hand over', 'Documents and tasks stay with the deal through to closure.']
];

export type Shot = { src: string; w: number; h: number; title: string; alt: string; caption: string };

export type REModule = {
  slug: string; label: string; name: string; status: string; first: boolean; who: string;
  title: string; text: string;
  problems: Array<[string, string]>;
  features: TD[];
  pipelines: Array<{ name: string; stages: string[] }>;
  steps: TD[];
  screens: Shot[];
  faqs: Array<{ q: string; a: string }>;
  seoTitle: string; seoDesc: string; keywords: string[];
};

const shot = (name: string, w: number, h: number, title: string, alt: string, caption: string): Shot => ({ src: `/screens/${name}.webp`, w, h, title, alt, caption });

// Content from the Broker CRM and Builder CRM feature sheets (Ausumn Labs, 2026).
export const RE_MODULES: REModule[] = [
  { slug: 'brokers', label: 'Brokers', name: 'Broker CRM', status: 'Live · rentals and resale', first: true, who: 'Brokers handling rentals and resale',
    title: 'Every enquiry, flat, site visit and token in one place.', text: 'Ready-made pipelines, automation and documents that run a broker’s day, so no lead goes cold and no flat gets double-booked. Built from real broker work in Bengaluru.',
    problems: [
      ['Website and portal enquiries sit unanswered for hours', 'Every enquiry becomes a deal with an agent and a 15-minute call task. The manager is alerted if nobody calls.'],
      ['Agents search WhatsApp and Excel for matching flats', 'One click shows matching flats, scored for budget, BHK, locality and type.'],
      ['Site visits are forgotten, or customers do not turn up', 'Reminders 24 hours and 2 hours before, plus a ready WhatsApp message for the customer.'],
      ['The same flat is promised to two clients', 'Property status updates itself: Available, Hold, Under Negotiation, Booked, Sold or Rented.'],
      ['Token receipts and EOIs are typed by hand', 'EOI and Token Receipt are generated at booking, with your letterhead.'],
      ['Nobody knows which flats are free in which area', 'An inventory board by city, zone and area, with photo, price and status on every flat.']
    ],
    features: [
      f('Inventory by area', 'City, then zone, then area. Pick East Bengaluru and see Varthur, Whitefield, Sarjapur Road and Bellandur as columns, with available count and typical rent and sale price.'),
      f('Property details in one tap', 'Photos, price, deposit, size, floor, furnishing, facing, map and owner, without opening the CRM card.'),
      f('Owner check in one tap', 'Call the owner or send a ready WhatsApp asking if the flat is still available. Listings not updated for 45 days are flagged.'),
      f('Smart property matching', 'Every requirement ranks your available flats with a score out of 100 and the reason for each match.'),
      f('Interested clients for a flat', 'Open any flat to see which existing clients want one like it, ranked by fit, with a WhatsApp button for each.'),
      f('Share flats on WhatsApp', 'Pick flats from the match list and send them to the client in one tap, with prices, sizes and links.'),
      f('Site visit management', 'Visits linked to customer, flat and deal, with confirmation, reminders, a feedback task and a reschedule task for no-shows.'),
      f('WhatsApp without a subscription', 'Confirmation, reminder and reschedule messages are written for the agent. One tap opens WhatsApp with the message ready.'),
      f('Website enquiry routing', 'Website enquiries become deals with the right agent, the enquired flat and Buy or Rent filled in.'),
      f('Documents', 'Expression of Interest and Token Amount Receipt generated at booking, as PDF.'),
      f('Lease renewal reminders', 'About 10.5 months after a rental closes, the agent is reminded to call tenant and landlord. Repeat brokerage instead of a lost client.'),
      f('Business overview', 'Flats available, clients searching, visits this week, feedback due, both pipelines and brokerage earned.')
    ],
    pipelines: [
      { name: 'Buyer / Tenant', stages: ['New Inquiry', 'Requirement Identified', 'Properties Shared', 'Interested', 'Site Visit Scheduled', 'Site Visit Completed', 'Offer / Negotiation', 'Booking / Token', 'Documentation', 'Payment', 'Won'] },
      { name: 'Seller / Landlord', stages: ['New Property Listed', 'Inspection & Valuation', 'Mandate', 'Agreement Signed', 'Active Marketing', 'Offer Received', 'Negotiation', 'Registration / Handover', 'Won'] }
    ],
    steps: [
      f('Enquiry arrives', 'Deal created, agent assigned, flat linked, Rent set. Call task due in 15 minutes.'),
      f('No call in 15 minutes', 'The manager gets an alert.'),
      f('Requirement identified', 'Budget, BHK and locality saved once. Task: share matching flats.'),
      f('Flats shared', 'Best 3 to 5 matches sent on WhatsApp. Follow-up task if the client is silent for 2 days.'),
      f('Interested', 'The flat goes on Hold so nobody else promises it.'),
      f('Site visit', 'Visit record, WhatsApp confirmation, reminders 24 h and 2 h before, feedback task after.'),
      f('Negotiation and token', 'Flat marked Under Negotiation, then Booked. EOI and Token Receipt generated.'),
      f('Won', 'Flat marked Rented or Sold, requirement closed as Fulfilled.')
    ],
    screens: [
      shot('broker-inventory', 1600, 1204, 'Inventory by area', 'Broker CRM inventory board showing East Bengaluru areas as columns with flats, prices and BHK', 'Inventory by area. City, then zone, then one column per area, with photo, price and BHK on every flat.'),
      shot('broker-property', 1600, 1204, 'Every detail in one tap', 'Property panel with photo gallery, price, status, WhatsApp share and owner contact', 'Tap a flat: gallery, price, status, WhatsApp share and a one-tap owner availability check.'),
      shot('broker-matching', 1600, 1462, 'Smart property matching', 'Matching flats ranked out of 100 for a client requirement, with reasons and a WhatsApp send bar', 'Matching flats for a requirement, scored out of 100 with reasons. Pick flats and send them on WhatsApp.'),
      shot('broker-interested-clients', 1600, 889, 'Who to call first', 'Clients for this flat, ranked by fit, each with a WhatsApp button', 'Interested clients for a flat: who to call first when a new listing comes in.'),
      shot('broker-overview', 1600, 1522, 'Your business every morning', 'Broker business overview with inventory status, upcoming site visits and both pipelines', 'Business overview: inventory, visits this week and both pipelines on one screen.'),
      shot('broker-automation', 1600, 839, 'Automation that runs your day', 'Bitrix24 automation rules on the Buyer / Tenant pipeline', 'Automation rules behind the Buyer / Tenant pipeline: tasks, SLA alert, records and status changes.')
    ],
    faqs: [
      { q: 'Do we need to pay for WhatsApp?', a: 'No. The CRM prepares the message and the agent sends it from their own WhatsApp in one tap. Fully automatic sending is possible later with a paid WhatsApp connector.' },
      { q: 'Can it bring leads from my website and portals?', a: 'Website enquiries come in automatically. Portals such as 99acres, MagicBricks and Housing.com can be connected through their lead emails or integrations during setup.' },
      { q: 'Will my agents use it on the phone?', a: 'Yes. Tasks, reminders, calls and WhatsApp links all work in the Bitrix24 mobile app.' },
      { q: 'Can it handle both sale and rent?', a: 'Yes. The deal type (Buy, Rent, Sell or Lease Out) decides whether a flat ends as Sold or Rented.' },
      { q: 'Is my data safe?', a: 'Your data stays in your own Bitrix24 account, with user roles and permissions.' }
    ],
    seoTitle: 'Broker CRM on Bitrix24 for Real Estate Brokers in India and Dubai', seoDesc: 'Real estate broker CRM on Bitrix24 for India and Dubai (UAE): inventory by area, Property Finder, Bayut, Dubizzle and 99acres leads, AI property matching, WhatsApp sharing, site visits, EOI and token receipts.',
    keywords: ['real estate broker CRM', 'real estate CRM Dubai', 'Property Finder Bitrix24', 'Bayut Bitrix24 CRM', 'CRM for property brokers India', 'Bitrix24 real estate broker', 'property matching CRM'] },

  { slug: 'builders', label: 'Builders', name: 'Builder CRM', status: 'Live · projects and units', first: true, who: 'Builders and developers selling project by project',
    title: 'Projects, towers, units, bookings and channel partners in one place.', text: 'Live unit inventory, a sales pipeline from enquiry to handover, automatic unit status, cost sheets, booking documents and channel partner commissions, on your own Bitrix24.',
    problems: [
      ['Inventory lives in an Excel sheet that is never up to date', 'A colour-coded tower × floor grid shows every unit’s live status, from Available to Handed Over.'],
      ['The same unit is promised to two buyers', 'At Unit Selected the unit is blocked for 48 hours. Token, booking and agreement update it automatically.'],
      ['Cost sheets are worked out on a calculator', 'One-tap cost sheet per unit with base rate, floor rise, PLC, parking, GST and stamp duty, shared on WhatsApp.'],
      ['Site visits and follow-ups slip', 'The CRM creates the site visit record, a 24-hour reminder and a feedback task.'],
      ['Channel partner payouts are argued over', 'A commission record with the partner’s %, GST and total payable is created at agreement and tracked to Paid.'],
      ['Management cannot see sales value or unsold stock', 'A dashboard shows units available, booked value, unsold inventory value, pipeline and commissions.']
    ],
    features: [
      f('Projects', 'RERA number, location, towers, total units, launch and possession dates, base rate, amenities, approved banks and default partner commission.'),
      f('Units', 'Every flat, villa, plot or shop with tower, floor, configuration, carpet, built-up and super built-up area, facing, car parks and price components.'),
      f('Inventory grid', 'Tower-by-floor view of the whole project, coloured by status, with price on every unit and an Available only filter for sales calls.'),
      f('Cost sheet', 'Price breakdown for any unit with a discount box. Save the final price to the unit, or share it on WhatsApp in one tap.'),
      f('Automatic unit status', 'Unit Selected blocks the unit for 48 hours. Token, Booking, Agreement, Registration and Handover move it along; lost or cancelled deals release it.'),
      f('Site visits', 'Visit record with project, unit and time, a reminder the day before and a feedback task after.'),
      f('Stage rules', 'Visit date, unit, token, booking amount and date, agreement value and payment plan are compulsory at the right stages.'),
      f('Booking documents', 'Booking Form and Booking Amount Receipt generated at booking, numbered BD-1, BD-2 and on.'),
      f('Channel partners', 'Empanelment pipeline from Applied to Empanelled, with RERA, PAN, GSTIN, localities and commission %.'),
      f('Commissions', 'Created at agreement for partner-sourced deals with sale value, %, GST and total payable. Eligible at registration, then Invoice, Approved, Paid.'),
      f('Payment plans and loans', 'Construction-linked, down payment, subvention or flexi plans, home-loan status, amount received, registration and handover dates.'),
      f('Builder dashboard', 'Per-project KPIs, inventory grid, pipeline by stage and commission totals by status.')
    ],
    pipelines: [
      { name: 'Builder Sales', stages: ['New Lead', 'Requirement', 'Project Suggested', 'Site Visit', 'Follow-up', 'Unit Selected', 'Negotiation', 'Token', 'Booking', 'Agreement', 'Payment Plan', 'Registration', 'Handover'] },
      { name: 'Channel Partner', stages: ['Applied', 'KYC / RERA', 'Agreement', 'Empanelled'] }
    ],
    steps: [
      f('Enquiry', 'Deal in Builder Sales, call task in 15 minutes, manager alerted if nobody calls.'),
      f('Project suggested', 'Agent shares the project and 2 to 3 units with their cost sheets.'),
      f('Site visit', 'Visit record, reminder a day before, feedback task after.'),
      f('Unit selected', 'Unit blocked for 48 hours. Task to collect the token.'),
      f('Token and booking', 'Unit moves to Token Received, then Booked. Booking Form and Receipt generated.'),
      f('Agreement', 'Unit marked Agreement Signed. Partner commission created with GST.'),
      f('Payment plan and registration', 'Payment schedule and demand letter task. Unit Registered, commission Eligible.'),
      f('Handover', 'Unit Handed Over, date recorded. Cancelled bookings release the unit.')
    ],
    screens: [
      shot('builder-inventory', 1600, 1669, 'The whole project on one screen', 'Builder CRM dashboard with project KPIs and a tower by floor inventory grid coloured by unit status', 'Project KPIs and the tower × floor inventory grid. Every unit shows its status colour and price.'),
      shot('builder-cost-sheet', 1600, 1121, 'Cost sheet in ten seconds', 'Cost sheet for a 3 BHK unit with base price, floor rise, PLC, parking, GST and stamp duty', 'Cost sheet on every unit: all-inclusive price in seconds, with discount, save and share on WhatsApp.'),
      shot('builder-automation', 1600, 839, 'Automation on every stage', 'Bitrix24 automation rules on the Builder Sales pipeline', 'Automation on the Builder Sales pipeline: call task, SLA alert, site visit, unit blocked for 48 hours.')
    ],
    faqs: [
      { q: 'Can we import our price list and units?', a: 'Yes. We import your inventory sheet (tower, floor, unit, areas, rates) during setup.' },
      { q: 'Can price differ by floor or view?', a: 'Yes. Floor rise and PLC are set per unit, and the cost sheet adds them automatically.' },
      { q: 'Do channel partners get access?', a: 'By default partners are records with commission tracking. They can be given restricted access later.' },
      { q: 'Can it send demand letters?', a: 'The Payment Plan stage creates the demand letter task today. Automated demand letters can be added per payment schedule.' },
      { q: 'Is it separate from the broker CRM?', a: 'Yes. Builder CRM has its own menu, pipelines, fields and documents.' }
    ],
    seoTitle: 'Builder CRM on Bitrix24 for Real Estate Developers in India and UAE', seoDesc: 'Builder and developer CRM on Bitrix24 for India and Dubai: tower × floor unit inventory, cost sheets in INR or AED, unit blocking, booking documents and channel partner commissions.',
    keywords: ['builder CRM India', 'real estate developer CRM Dubai', 'CRM for builders UAE', 'Bitrix24 builder CRM', 'channel partner commission CRM', 'unit inventory CRM'] },

  { slug: 'agencies', label: 'Agencies', name: 'Agency CRM', status: 'For multi-agent teams', first: false, who: 'Agencies with teams of agents and branches',
    title: 'One view of every agent, lead and listing.', text: 'For agencies running several agents or branches. Builds on the Broker CRM with team pipelines, lead routing and manager reports, set up around how your agency works.',
    problems: [
      ['Leads go to whoever picks up the phone', 'Leads are shared by rule across agents, by area, project or turn.'],
      ['Each agent keeps their own list of flats', 'One shared inventory the whole team works from.'],
      ['Client conversations sit on personal phones', 'Calls and WhatsApp stay on the client record.'],
      ['Managers chase agents for updates', 'Team pipelines and reports show activity and results by agent.']
    ],
    features: [
      f('Team pipelines', 'See each agent’s pipeline and activity.'),
      f('Lead routing', 'Share leads by rule across the team.'),
      f('Shared inventory', 'Give agents one list to work from.'),
      f('Calls and WhatsApp', 'Keep client conversations on the record.'),
      f('Permissions', 'Control who can see which data.'),
      f('Manager reports', 'Review sources, activity and results by agent and branch.')
    ],
    pipelines: [],
    steps: [],
    screens: [],
    faqs: [
      { q: 'How is it different from the Broker CRM?', a: 'It includes the broker tools, plus routing, team pipelines, permissions and reports for managers.' },
      { q: 'Can each branch see only its own data?', a: 'Yes. Roles and permissions control who sees which leads, listings and reports.' }
    ],
    seoTitle: 'Real Estate Agency CRM on Bitrix24', seoDesc: 'Bitrix24 CRM for real estate agencies: team pipelines, lead routing, shared inventory, call and WhatsApp records and manager reports by agent and branch.',
    keywords: ['real estate agency CRM', 'CRM for property agencies India', 'Bitrix24 real estate agency'] }
];

/* ---------------- Industries ---------------- */

export type Industry = { slug: string; label: string; short: string; title: string; text: string; setup: string[]; ai: string[]; flow: string[] };

export const INDUSTRIES: Industry[] = [
  { slug: 'manufacturing', label: 'Manufacturing', short: 'manufacturing', title: 'From dealer enquiry to dispatch.', text: 'Keep plant, supplier and dealer conversations on one record, so sales and operations see the same order.', setup: ['Dealer and distributor pipeline', 'Quotes and product catalog', 'Order follow-ups', 'Service requests', 'Team tasks across departments'], ai: ['CoPilot summarizes dealer RFQ calls and fills order specs', 'AI agents route urgent warranty and AMC tickets', 'Automation Studio alerts managers when quotes stall'], flow: ['Enquiry', 'Quotation', 'Negotiation', 'Order', 'Dispatch'] },
  { slug: 'construction', label: 'Construction', short: 'construction', title: 'Keep sites, teams and approvals in step.', text: 'Track client work, contractors and internal approvals without chasing updates on phone calls.', setup: ['Project tracking by site', 'Contractor and vendor records', 'Approval workflows', 'Documents and drawings storage', 'Field updates through mobile'], ai: ['CoPilot turns site voice notes into contractor tasks', 'AI summarizes client review calls and change requests', 'Vibecode snag-list and daily site progress boards'], flow: ['Lead', 'Estimate', 'Contract', 'Execution', 'Handover'] },
  { slug: 'healthcare', label: 'Healthcare', short: 'healthcare', title: 'Follow up with every patient enquiry.', text: 'Bring calls, WhatsApp and website enquiries together so patients get a timely reply.', setup: ['Enquiry and appointment pipeline', 'Booking and reminders', 'Call and chat records', 'Team roles and access limits', 'Follow-up tasks'], ai: ['CoPilot transcribes front-desk calls and captures symptoms', 'AI agents answer clinic timing and package FAQs on WhatsApp', 'Automated 24-hour appointment and recall reminders'], flow: ['Enquiry', 'Appointment', 'Visit', 'Follow-up'] },
  { slug: 'education', label: 'Education', short: 'education', title: 'Turn enquiries into admissions.', text: 'Give counsellors one view of each student, from first enquiry through to fee follow-up.', setup: ['Admissions pipeline', 'Counsellor assignment', 'WhatsApp and call follow-ups', 'Campaign source tracking', 'Fee reminders'], ai: ['CoPilot summarizes parent counselling calls and course fit', 'AI bots qualify student enquiries and book demo classes', 'Automated missing-document and fee-instalment nudges'], flow: ['Enquiry', 'Counselling', 'Application', 'Admission'] },
  { slug: 'retail', label: 'Retail', short: 'retail', title: 'Know your customers across every store.', text: 'Connect online and store orders, customer history and repeat sales in one system.', setup: ['Online store and CRM', 'Inventory and catalog', 'Customer history', 'Marketing campaigns', 'Multi-branch reporting'], ai: ['AI WhatsApp assistants share catalogues and recover carts', 'CoPilot drafts festive offers and repeat-buyer campaigns', 'Smart routing of store walk-ins and warranty claims'], flow: ['Visit', 'Order', 'Delivery', 'Repeat sale'] },
  { slug: 'professional-services', label: 'Service firms', short: 'service firm', title: 'Win clients and deliver on time.', text: 'Run sales, projects and billing in one place, without losing the client context between teams.', setup: ['Client pipeline', 'Project and task templates', 'Time tracking', 'Invoices and estimates', 'Client communication history'], ai: ['CoPilot drafts proposals and meeting action items', 'AI bots chase pending KYC and compliance documents', 'Vibecode dashboards for team utilisation and SLA health'], flow: ['Lead', 'Proposal', 'Project', 'Invoice', 'Renewal'] },
  { slug: 'legal', label: 'Legal & law firms', short: 'legal', title: 'Every matter, client and deadline on record.', text: 'Keep client intake, case documents, court or filing deadlines, time tracking and retainer billing in one secure workspace.', setup: ['Client intake and conflict checks', 'Matter and case pipelines', 'Court and compliance deadline reminders', 'Document storage with role permissions', 'Time tracking and retainer invoicing'], ai: ['CoPilot summarizes client consultation calls and case notes', 'AI bots collect missing KYC and agreement documents', 'Automated hearing and filing reminder alerts'], flow: ['Enquiry', 'Consultation', 'Matter open', 'Filings & work', 'Billing'] },
  { slug: 'it-agencies', label: 'IT & agencies', short: 'agency', title: 'From pitch to sprint delivery and retainers.', text: 'Unite sales pipelines, Scrum or Kanban delivery, client portals, support SLAs and recurring retainers without juggling five apps.', setup: ['Deal and proposal pipeline', 'Scrum, Kanban and Gantt project delivery', 'Client workgroups and approvals', 'Support desk with SLA timers', 'Recurring retainer and AMC billing'], ai: ['CoPilot turns client kickoff calls into project tasks and checklists', 'AI agents triage support tickets and route urgent issues', 'Vibecode utilisation and sprint health boards'], flow: ['Lead', 'Proposal', 'Kickoff', 'Delivery', 'Renewal'] },
  { slug: 'call-center', label: 'Call center', short: 'call center', title: 'Every call, WhatsApp and ticket in one queue.', text: 'Route inbound calls, IVR, WhatsApp, live chat and email to the right agent with live queues, recordings and SLA alerts.', setup: ['Omnichannel Contact Center', 'IVR and cloud telephony routing', 'Call recording and CRM logging', 'Missed-call callback tasks', 'Agent SLA and queue dashboards'], ai: ['CoPilot transcribes and scores every customer call', 'AI agents answer routine FAQs before routing to staff', 'Automated manager alerts on queue spikes or missed SLAs'], flow: ['Inbound', 'Route', 'Resolve', 'Log', 'Review'] },
  { slug: 'transportation-storage', label: 'Transportation & storage', short: 'logistics', title: 'Track shipments, warehouses and dispatch.', text: 'Manage freight enquiries, rate quotes, fleet dispatch, warehouse capacity and proof-of-delivery follow-ups in one CRM.', setup: ['Freight and warehousing pipeline', 'Rate quotes and contracts', 'Dispatch and POD tracking', 'Warehouse slot scheduling', 'Invoice and payment reminders'], ai: ['CoPilot summarizes shipper RFQs and route specs', 'AI alerts customers on dispatch and ETA milestones', 'Automated payment follow-ups after POD upload'], flow: ['RFQ', 'Quote', 'Pickup', 'Transit', 'POD & Bill'] },
  { slug: 'restaurant', label: 'Restaurant', short: 'restaurant', title: 'Reservations, catering and repeat guests.', text: 'Capture table bookings, party and corporate catering enquiries, WhatsApp orders and guest feedback on one customer record.', setup: ['Catering and event pipeline', 'Table and party reservations', 'WhatsApp menu and order links', 'Central kitchen task boards', 'Guest feedback and loyalty campaigns'], ai: ['AI WhatsApp assistant shares menus and books tables', 'CoPilot drafts festive and corporate catering offers', 'Automated post-visit review and repeat-visit nudges'], flow: ['Enquiry', 'Booking', 'Event / Order', 'Feedback', 'Repeat'] },
  { slug: 'travel', label: 'Travel CRM', short: 'travel', title: 'Turn trip enquiries into booked itineraries.', text: 'Keep holiday leads, custom itineraries, visa checklists, hotel/flight confirmations and payment reminders in one pipeline.', setup: ['Holiday and corporate travel pipeline', 'Itinerary quotes and revisions', 'Visa and document checklists', 'Supplier and hotel follow-ups', 'Payment instalment reminders'], ai: ['CoPilot drafts custom day-by-day trip summaries', 'AI bots collect passport and visa documents on WhatsApp', 'Automated pre-departure reminders and post-trip reviews'], flow: ['Enquiry', 'Itinerary', 'Booking', 'Docs & Visa', 'Travel'] },
  { slug: 'remote-work', label: 'Remote work', short: 'remote team', title: 'One workspace for distributed teams.', text: 'Run daily check-ins, Kanban/Scrum tasks, HD video calls, shared documents and approvals without scattered chat apps.', setup: ['Daily work-time check-in and reports', 'Kanban, Gantt and Scrum boards', 'Team chat, video calls and recordings', 'Bitrix24 Drive with access control', 'Leave, expense and asset approvals'], ai: ['CoPilot Follow-Up summarizes video meetings into action items', 'AI turns voice messages into assigned tasks', 'Vibecode remote attendance and daily standup digests'], flow: ['Check-in', 'Plan', 'Collaborate', 'Deliver', 'Report'] }
];

export type Solution = {
  slug: string;
  group: 'Business size' | 'Role' | 'Need';
  label: string;
  title: string;
  lead: string;
  items: string[];
  ai: string[];
  planNote: string;
  seoTitle: string;
  seoDesc: string;
  keywords: string[];
};

export const SOLUTIONS: Solution[] = [
  {
    slug: 'solo-entrepreneurs', group: 'Business size', label: 'Solo & startups',
    title: 'Look like an established company from day one.',
    lead: 'Capture leads from your website and WhatsApp, track deals, send invoices and manage tasks without paying per user.',
    items: ['CRM pipelines and contact records', 'Website and landing page builder with forms', 'Invoices, estimates and payment links', 'Tasks, calendars and mobile CRM app'],
    ai: ['CoPilot drafts follow-up emails and task checklists', 'Free or Basic annual plan (₹22,920/year) for up to 5 users'],
    planNote: 'Start on Free (1–2 users) or Basic (₹22,920/year for 5 users).',
    seoTitle: 'Bitrix24 for Solo Entrepreneurs & Startups in India & Dubai',
    seoDesc: 'Bitrix24 CRM for solo founders and startups: leads, website builder, invoices, tasks and CoPilot AI on Free or Basic annual plans.',
    keywords: ['Bitrix24 for startups', 'CRM for solo entrepreneurs India', 'free CRM startup']
  },
  {
    slug: 'small-business', group: 'Business size', label: 'Small business',
    title: 'Replace five disconnected tools with one workspace.',
    lead: 'Unite sales pipelines, WhatsApp & calls, team chat, calendars, e-signature and project delivery for 6 to 50 staff.',
    items: ['Unlimited leads, deals, invoices and estimates', 'WhatsApp, telephony and website live chat in one inbox', 'Team chat, video meetings and shared Drive', 'E-signature and WhatsApp marketing'],
    ai: ['CoPilot summarizes calls and fills deal fields automatically', 'Automation Studio builds follow-up rules from plain prompts'],
    planNote: 'Recommended: Standard (₹57,480/year for up to 50 users).',
    seoTitle: 'Bitrix24 for Small Businesses in India & UAE',
    seoDesc: 'All-in-one Bitrix24 CRM, tasks, chat, WhatsApp and AI for small businesses up to 50 users at flat annual pricing.',
    keywords: ['Bitrix24 small business CRM', 'best CRM for small business India', 'Bitrix24 Standard annual price']
  },
  {
    slug: 'enterprise', group: 'Business size', label: 'Enterprise',
    title: 'Scale across branches, departments and 250–10,000+ users.',
    lead: 'Multi-branch permissions, Active Directory, RPA automation, BI Builder dashboards, Vibe+ GenAI or self-hosted On-Premise.',
    items: ['Unlimited branches and multi-department permissions', 'Active Directory, login history and custom branding', 'RPA workflows, BI Builder and REST API integrations', 'Cloud Enterprise (up to 10,000 users) or On-Premise with source code'],
    ai: ['Priority AI processing with Vibe+ GenAI and MCP server', 'Vibecode internal apps and custom AI agents'],
    planNote: 'Recommended: Enterprise (from ₹2,30,280/year) or On-Premise (from ₹2,99,990/year).',
    seoTitle: 'Bitrix24 Enterprise & On-Premise for Large Teams (India & Dubai)',
    seoDesc: 'Bitrix24 Enterprise and self-hosted On-Premise for 250 to 10,000+ users: multi-branch CRM, Active Directory, BI Builder, Vibe+ AI and source code access.',
    keywords: ['Bitrix24 Enterprise India', 'Bitrix24 On-Premise Dubai', 'enterprise CRM 1000 users']
  },
  {
    slug: 'marketing', group: 'Role', label: 'Marketing teams',
    title: 'Turn every campaign click into a tracked CRM lead.',
    lead: 'Connect Meta Lead Ads, Google Ads, landing pages, web forms and WhatsApp campaigns with full source ROI.',
    items: ['Meta, Instagram and Google Ads lead sync', 'No-code landing pages and CRM web forms', 'Email and WhatsApp broadcast campaigns', 'Source-to-revenue ROI in BI Builder'],
    ai: ['CoPilot writes landing page copy, emails and campaign ideas', 'AI segments repeat buyers and stalled leads automatically'],
    planNote: 'Marketing tools start on Standard and expand with Sales Intelligence on Professional.',
    seoTitle: 'Bitrix24 for Marketing Teams: Campaigns, Forms & ROI',
    seoDesc: 'Bitrix24 marketing automation: Meta and Google Ads lead capture, landing pages, WhatsApp/email campaigns and Sales Intelligence ROI.',
    keywords: ['Bitrix24 marketing automation', 'CRM for marketing teams India', 'Facebook Lead Ads Bitrix24']
  },
  {
    slug: 'hr', group: 'Role', label: 'HR & operations',
    title: 'Run people, requests and approvals without paper.',
    lead: 'Company structure, employee profiles, daily work-time check-ins, leave/expense approvals and internal knowledge base.',
    items: ['Visual company structure and role permissions', 'Leave, purchase and expense approval workflows (RPA)', 'Work-time check-ins, work reports and KPIs', 'Internal company wiki and announcements'],
    ai: ['AI HR policy bots answer staff questions from your handbook', 'CoPilot drafts internal updates and onboarding checklists'],
    planNote: 'HR management and RPA tools are included in Professional and Enterprise plans.',
    seoTitle: 'Bitrix24 HR & Workflow Automation for Indian & UAE Teams',
    seoDesc: 'Bitrix24 HR management: employee directory, attendance check-in, leave and expense approvals, RPA workflows and AI policy bots.',
    keywords: ['Bitrix24 HR management', 'Bitrix24 RPA approvals', 'HRMS CRM India']
  },
  {
    slug: 'project-management', group: 'Role', label: 'Project managers',
    title: 'Deliver every project on time and within hours.',
    lead: 'Plan work in Kanban, Gantt or Scrum, balance team workload, track time and link projects straight to won CRM deals.',
    items: ['Kanban boards, Gantt charts and Scrum sprints', 'Subtasks, dependencies and recurring templates', 'Time tracking, workload limits and KPI reports', 'External client workgroups with clear permissions'],
    ai: ['CoPilot creates task descriptions and checklists from calls', 'Voice messages turn into assigned tasks automatically'],
    planNote: 'Tasks, Kanban and Gantt are available across all plans, with unlimited projects on Standard+.',
    seoTitle: 'Bitrix24 Project Management: Kanban, Gantt & Scrum',
    seoDesc: 'Bitrix24 project management setup by Ausumn Labs: Kanban, Gantt, Scrum, time tracking, client workgroups and CoPilot AI.',
    keywords: ['Bitrix24 project management', 'Kanban Gantt Scrum CRM', 'Bitrix24 tasks setup']
  },
  {
    slug: 'customer-service', group: 'Role', label: 'Customer service',
    title: 'Answer WhatsApp, calls, chat and email from one desk.',
    lead: 'Every customer message lands in one Contact Center queue with recordings, SLA timers and full CRM history.',
    items: ['WhatsApp, Instagram, live chat, email and telephony inbox', 'Automatic queue routing and missed-call callback tasks', 'Service ticket pipelines and SLA escalation alerts', 'CSAT feedback requests after resolution'],
    ai: ['AI agents handle routine FAQs before escalating to staff', 'CoPilot transcribes calls and scores support quality'],
    planNote: 'Contact Center is included from Basic; call tracking and advanced automation start on Professional.',
    seoTitle: 'Bitrix24 Customer Service & Omnichannel Contact Center',
    seoDesc: 'Bitrix24 Contact Center setup: WhatsApp, telephony, live chat, email, SLA tickets and AI support agents in one workspace.',
    keywords: ['Bitrix24 customer service', 'Bitrix24 contact center India', 'WhatsApp support CRM']
  },
  {
    slug: 'productivity', group: 'Need', label: 'Productivity',
    title: 'Less manual chasing, more closed work.',
    lead: 'Replace manual spreadsheet updates, forgotten follow-ups and status meetings with automated rules and checklists.',
    items: ['15-minute lead callback tasks and manager escalations', 'Automated stage triggers and document generation', 'Unified calendar slots and meeting reminders', 'Live dashboards without manual Excel exports'],
    ai: ['Automation Studio turns plain descriptions into live workflows', 'CoPilot summarizes long feeds, chats and calls in seconds'],
    planNote: 'Sales and workflow automation scale on Professional, Enterprise and Vibe+.',
    seoTitle: 'Business Productivity with Bitrix24 Automation & AI',
    seoDesc: 'Eliminate manual follow-ups and spreadsheets with Bitrix24 automation rules, Automation Studio and CoPilot AI.',
    keywords: ['Bitrix24 productivity', 'sales automation CRM India', 'Bitrix24 Automation Studio']
  },
  {
    slug: 'communication', group: 'Need', label: 'Communication',
    title: 'Keep team chat, video calls and files next to the work.',
    lead: 'Stop losing decisions across personal WhatsApp groups — keep chats, HD meetings, Drive files and tasks connected.',
    items: ['Team chat channels, threads and company feed', 'HD video meetings with screen sharing and recording', 'Online document co-editing and Bitrix24 Drive', 'External workgroups for clients and vendors'],
    ai: ['CoPilot Follow-Up delivers meeting transcripts and action items', 'AI drafts clear replies and announcements inside chat'],
    planNote: 'Chat, video calls and Drive are included in every Bitrix24 plan.',
    seoTitle: 'Bitrix24 Team Communication: Chat, Video & Drive',
    seoDesc: 'Unify team chat, HD video meetings, shared calendars and Bitrix24 Drive with CoPilot meeting follow-ups.',
    keywords: ['Bitrix24 team chat', 'Bitrix24 video calls', 'internal communication software India']
  },
  {
    slug: 'leadership', group: 'Need', label: 'Management & leadership',
    title: 'See pipeline, team activity and revenue live.',
    lead: 'Give founders and directors real-time visibility across branches, agents and projects without waiting for weekly reports.',
    items: ['BI Builder executive dashboards (Apache Superset)', 'Conversion, response-time and source ROI tracking', 'Supervisor view of overdue tasks and stalled deals', 'Role-based access across branches and teams'],
    ai: ['CoPilot call scoring and sentiment summaries', 'Vibecode custom morning digest apps for leadership'],
    planNote: 'BI Builder and advanced supervisor analytics are built into Bitrix24.',
    seoTitle: 'Bitrix24 for Management & Leadership: Live BI Dashboards',
    seoDesc: 'Give directors and managers live visibility into sales pipelines, team KPIs and revenue with Bitrix24 BI Builder.',
    keywords: ['Bitrix24 BI dashboards', 'CRM for business owners India', 'sales analytics Bitrix24']
  },
  {
    slug: 'mobile-workforce', group: 'Need', label: 'Mobility & field teams',
    title: 'Run CRM, calls and site visits from any phone.',
    lead: 'Built for field sales, real estate site visits, technicians and remote staff on iOS and Android.',
    items: ['Bitrix24 Mobile CRM for leads, deals, calls and WhatsApp', 'Site visit check-ins, photo uploads and instant notes', 'Mobile approvals for quotes, leave and expenses', 'Ausumn FieldTrack add-on for live GPS attendance'],
    ai: ['Turn voice notes from site visits into structured CRM tasks', 'One-tap WhatsApp confirmations and location shares'],
    planNote: 'iOS and Android apps are included with every Bitrix24 plan.',
    seoTitle: 'Bitrix24 Mobile CRM & Field Workforce App (India & Dubai)',
    seoDesc: 'Manage leads, site visits, calls, WhatsApp and GPS attendance from mobile with Bitrix24 Mobile CRM and Ausumn FieldTrack.',
    keywords: ['Bitrix24 mobile CRM', 'field sales CRM app India', 'Ausumn FieldTrack']
  }
];

export const SOLUTION_SIZES = [
  { tag: '1–5 users', title: 'Solo & Startups', text: 'Capture website and WhatsApp leads, track deals, send invoices and manage tasks from day one.', plan: 'Free or Basic (₹22,920/year)', href: '/plans' },
  { tag: '6–50 users', title: 'Small & Growing Teams', text: 'Unite sales, team chat, calendars, e-signature and WhatsApp marketing in one flat-rate workspace.', plan: 'Standard (₹57,480/year)', href: '/plans' },
  { tag: '51–100 users', title: 'Mid-Market Businesses', text: 'Scale with sales automation, call tracking, RPA workflows, HR tools and BI Builder dashboards.', plan: 'Professional (₹1,15,080/year)', href: '/plans' },
  { tag: '250–10,000+ users', title: 'Enterprise & Multi-Branch', text: 'Run unlimited branches, Active Directory, custom branding, Vibe+ GenAI or self-hosted On-Premise.', plan: 'Enterprise or On-Premise', href: '/plans/on-premise' }
];

export const SOLUTION_ROLES = [
  { role: 'Sales teams', title: 'Close faster with zero missed follow-ups', text: 'Pipelines, WhatsApp & call logs, 15-minute SLA alerts and CoPilot call summaries.', href: '/bitrix24/crm' },
  { role: 'Marketing teams', title: 'Capture and convert every campaign lead', text: 'Landing pages, CRM web forms, Meta/Google ad tracking and WhatsApp/email campaigns.', href: '/bitrix24/sites' },
  { role: 'Project managers', title: 'Keep delivery on schedule and on budget', text: 'Kanban, Gantt, Scrum, workload balancing, time tracking and automated task templates.', href: '/bitrix24/tasks' },
  { role: 'HR & operations', title: 'Paperless approvals and people records', text: 'Company structure, leave and expense approvals, RPA workflows and knowledge base.', href: '/bitrix24/hr-automation' },
  { role: 'Customer support', title: 'One inbox for every customer channel', text: 'WhatsApp, live chat, telephony, Instagram and email routed to available agents with SLAs.', href: '/bitrix24/contact-center' },
  { role: 'Founders & leadership', title: 'Live company numbers without spreadsheets', text: 'BI Builder dashboards powered by Apache Superset across sales, delivery and team KPIs.', href: '/bitrix24/bi-builder' }
];

/* ---------------- Services ---------------- */

export type Service = {
  slug: string; group: 'bitrix24' | 'build';
  label: string; tag: string; eyebrow: string; title: string; text: string; cta: string;
  items: string[]; flowTitle: string; flow: TD[];
  about?: string[]; tech?: string[]; faqs?: Array<{ q: string; a: string }>;
  seoTitle: string; seoDesc: string; keywords: string[]; serviceType: string;
};

export const SERVICES: Service[] = [
  { slug: 'bitrix24-implementation', group: 'bitrix24', label: 'Bitrix24 implementation', tag: 'Most requested', eyebrow: 'Bitrix24 implementation partner', title: 'A Bitrix24 setup that matches how you work.', text: 'We start with your process, then configure Bitrix24 around it and take your team through to go-live.', cta: 'Plan my implementation',
    items: ['Process discovery and plan choice', 'Pipelines, fields and user roles', 'Automation and reminders', 'Dashboards and reports', 'Go-live support'],
    flowTitle: 'From first call to go-live', flow: [f('Discover', 'Map your process and gaps.'), f('Configure', 'Build the agreed setup.'), f('Test', 'Run real scenarios with your team.'), f('Launch', 'Go live with support at hand.')],
    about: ['Buying Bitrix24 takes minutes. Getting a whole team to use it every day is the real work. As a Bitrix24 Silver Partner in Bengaluru, Ausumn Labs plans, configures and launches Bitrix24 CRM, tasks, contact center and automation around the way your business already sells and delivers.', 'We work with businesses across India, running discovery, setup and training in person in Bengaluru or online.'],
    faqs: [{ q: 'How long does a Bitrix24 implementation take?', a: 'It depends on your pipelines, integrations and data. We share a timeline after discovery.' }, { q: 'Do you help us choose the right Bitrix24 plan?', a: 'Yes. Plan choice is part of discovery. We compare Cloud, Vibe+ and On-Premise against your team size and needs.' }, { q: 'Can you implement Bitrix24 outside Bengaluru?', a: 'Yes. We can run discovery, setup and training online for teams anywhere in India.' }],
    seoTitle: 'Bitrix24 Implementation Partner in Bengaluru, India', seoDesc: 'Bitrix24 Silver Partner for CRM implementation in Bengaluru and across India: discovery, pipelines, automation, integrations, data migration, training and go-live support.', keywords: ['Bitrix24 partner India', 'Bitrix24 partner Bengaluru', 'Bitrix24 implementation', 'Bitrix24 consultant', 'Bitrix24 Silver Partner'], serviceType: 'Bitrix24 CRM implementation' },
  { slug: 'crm-migration', group: 'bitrix24', label: 'CRM migration', tag: 'Move safely', eyebrow: 'Data migration', title: 'Bring your history with you.', text: 'Move contacts, companies, deals and tasks from spreadsheets or another CRM, such as Zoho, HubSpot or Salesforce, into a clean Bitrix24 structure.', cta: 'Discuss my migration',
    items: ['Data audit and clean-up', 'Field mapping', 'Duplicate handling', 'Test import', 'Final check with your team'],
    flowTitle: 'How we move your data', flow: [f('Audit', 'See what you have.'), f('Map', 'Match it to new fields.'), f('Test', 'Import a sample first.'), f('Move', 'Complete the final import.')],
    seoTitle: 'Migrate to Bitrix24 from Excel, Zoho, HubSpot or Salesforce', seoDesc: 'Move contacts, deals and history to Bitrix24 from spreadsheets, Zoho CRM, HubSpot or Salesforce with an audit, field mapping and test import first.', keywords: ['Bitrix24 migration', 'Zoho to Bitrix24', 'HubSpot to Bitrix24', 'CRM data migration India'], serviceType: 'CRM data migration' },
  { slug: 'bitrix24-customization', group: 'bitrix24', label: 'Bitrix24 customization', tag: 'Built for you', eyebrow: 'Bitrix24 development', title: 'When standard setup is not enough.', text: 'We build custom fields, smart processes, workflows, REST API apps and AI-built tools for your needs.', cta: 'Tell us what you need',
    items: ['Smart processes and custom records', 'Business process automation', 'REST API apps', 'Vibecode tools', 'Website and portal connections'],
    flowTitle: 'From need to working tool', flow: [f('Scope', 'Agree what it must do.'), f('Build', 'Create it in small steps.'), f('Review', 'Test with real users.'), f('Support', 'Maintain and improve it.')],
    seoTitle: 'Bitrix24 Customization and App Development', seoDesc: 'Custom Bitrix24 development: smart processes, business process automation, REST API apps, Vibecode tools and portal integrations by Ausumn Labs.', keywords: ['Bitrix24 customization', 'Bitrix24 developer', 'Bitrix24 REST API development', 'Bitrix24 smart process'], serviceType: 'Bitrix24 customization' },
  { slug: 'whatsapp-telephony', group: 'bitrix24', label: 'WhatsApp and telephony', tag: 'Connected channels', eyebrow: 'Integrations', title: 'Every call and chat on the CRM record.', text: 'Connect WhatsApp and your phone system to Bitrix24, so conversations do not stay on personal phones.', cta: 'Connect my channels',
    items: ['WhatsApp connection', 'Telephony or PBX connection', 'Call records in CRM', 'Routing rules', 'Team templates and reminders'],
    flowTitle: 'How we connect your channels', flow: [f('Choose', 'Pick the right provider.'), f('Connect', 'Link it to Bitrix24.'), f('Route', 'Set who gets what.'), f('Train', 'Show the team how to use it.')],
    seoTitle: 'Bitrix24 WhatsApp and Telephony Integration', seoDesc: 'Connect WhatsApp Business and your telephony or PBX to Bitrix24 CRM so every call and chat is recorded, routed and followed up.', keywords: ['Bitrix24 WhatsApp integration', 'Bitrix24 telephony integration', 'WhatsApp CRM India'], serviceType: 'CRM telephony and WhatsApp integration' },
  { slug: 'web-development', group: 'build', label: 'Custom web development', tag: 'Web development', eyebrow: 'Custom web development, Bengaluru', title: 'Websites and web apps that bring in business.', text: 'We design and build fast business websites, e-commerce stores, customer portals and web applications, and connect every form to your CRM.', cta: 'Discuss my website',
    items: ['Business websites and landing pages', 'Custom web applications and portals', 'E-commerce on Shopify, WooCommerce or custom builds', 'CRM, payment and API integrations', 'Technical SEO and speed', 'Domain, hosting, SSL and email setup'],
    flowTitle: 'How we build your site', flow: [f('Plan', 'Goals, pages and content.'), f('Design', 'Layouts you review before build.'), f('Build', 'Code, connect and test.'), f('Launch', 'Go live, measure and improve.')],
    about: ['A website should do more than look good. It should load fast, rank in search and send every enquiry to the right person. Ausumn Labs builds websites and web applications for businesses in Bengaluru and across India, from company sites and landing pages to portals, dashboards and online stores.', 'Because we are also a Bitrix24 partner, we connect your site to your CRM from day one, so leads, orders and chats never sit in an inbox.'],
    tech: ['Next.js', 'React', 'TypeScript', 'Node.js', 'ASP.NET Core', 'Python and FastAPI', 'WordPress', 'Shopify', 'WooCommerce', 'PostgreSQL', 'MySQL', 'MongoDB', 'Razorpay', 'Stripe'],
    faqs: [{ q: 'Do you build custom websites or only WordPress?', a: 'Both. We build on WordPress, Shopify and WooCommerce when they fit, and custom sites and web apps with Next.js, React, Node.js or .NET when you need more control.' }, { q: 'Can my website send leads straight into Bitrix24?', a: 'Yes. We connect your forms and chat to Bitrix24, so each enquiry becomes a lead with its source.' }, { q: 'Do you handle hosting and maintenance?', a: 'Yes. We can set up domain, hosting, SSL and email, and look after updates after launch.' }],
    seoTitle: 'Custom Web Development Company in Bengaluru', seoDesc: 'Custom website and web app development in Bengaluru: business websites, e-commerce, portals and web applications built with Next.js, React, Node.js and WordPress, connected to your CRM.', keywords: ['custom web development Bengaluru', 'web development company Bangalore', 'website development India', 'Next.js development', 'e-commerce website development'], serviceType: 'Web development' },
  { slug: 'mobile-app-development', group: 'build', label: 'Mobile app development', tag: 'Mobile apps', eyebrow: 'Mobile app development, Bengaluru', title: 'Mobile apps for your customers and your field teams.', text: 'We build Android and iOS apps for customers, sales teams and staff on the move, connected to your CRM and business systems.', cta: 'Discuss my app',
    items: ['Android and iOS apps', 'Cross-platform apps with React Native', 'Field team apps with location and attendance', 'CRM, payment and API integrations', 'Play Store and App Store publishing', 'Maintenance and updates'],
    flowTitle: 'How we build your app', flow: [f('Scope', 'Users, screens and must-haves.'), f('Prototype', 'Clickable screens to review.'), f('Build', 'Develop and test on real devices.'), f('Release', 'Publish, monitor and improve.')],
    about: ['Ausumn Labs builds mobile apps that solve a clear business problem: a customer app that takes bookings, a sales app that works offline, or a field app that records visits and attendance. We build our own Bitrix24 app, Ausumn FieldTrack, so we know how to connect mobile apps to CRM data properly.'],
    tech: ['React Native', 'TypeScript', 'Node.js', 'Firebase', 'Supabase', 'REST and GraphQL APIs', 'Bitrix24 REST API'],
    faqs: [{ q: 'Do you build for both Android and iOS?', a: 'Yes. We usually build one cross-platform app with React Native, which runs on both Android and iOS.' }, { q: 'Can the app connect to our CRM?', a: 'Yes. We connect apps to Bitrix24 and other systems through their APIs, so data stays in one place.' }],
    seoTitle: 'Mobile App Development Company in Bengaluru', seoDesc: 'Android and iOS app development in Bengaluru: customer apps, sales and field team apps, built with React Native and connected to your CRM and business systems.', keywords: ['mobile app development Bengaluru', 'app development company Bangalore', 'React Native development India', 'Android app development', 'iOS app development'], serviceType: 'Mobile application development' },
  { slug: 'ai-solutions', group: 'build', label: 'AI solutions', tag: 'AI and automation', eyebrow: 'AI development and automation', title: 'Practical AI for real business work.', text: 'We build AI assistants, chatbots, document processing and forecasting tools on top of your own data, with clear rules on what the AI can see and do.', cta: 'Discuss an AI project',
    items: ['AI assistants and chatbots, including WhatsApp', 'Document and invoice processing', 'Knowledge bots on your own documents (RAG)', 'Forecasting and predictive models', 'Workflow automation with Make, Zapier or custom code', 'Bitrix24 CoPilot, Vibecode and MCP setup'],
    flowTitle: 'How we deliver AI', flow: [f('Find', 'Pick one costly, repeated task.'), f('Prove', 'Test on your real data.'), f('Build', 'Add controls and reviews.'), f('Run', 'Measure, monitor and improve.')],
    about: ['Most AI projects fail because they start with the technology instead of the problem. We start with one repeated, costly task, prove that AI can do it reliably on your data, then build it into the tools your team already uses.'],
    tech: ['OpenAI API', 'Claude API', 'LangChain', 'Vector databases (Pinecone, Chroma)', 'Python', 'TensorFlow', 'Make', 'Zapier', 'Bitrix24 CoPilot and MCP'],
    faqs: [{ q: 'Is our data safe with AI tools?', a: 'We design each solution so the AI only reaches the data it needs, and a person reviews important actions. We also review your data rules during setup.' }, { q: 'Can AI work inside Bitrix24?', a: 'Yes. Bitrix24 includes CoPilot, Automation Studio and Vibecode, and MCP lets outside AI tools work with your Bitrix24 data under set permissions.' }],
    seoTitle: 'AI Solutions and Automation Company in Bengaluru', seoDesc: 'AI development in Bengaluru: AI assistants, WhatsApp chatbots, document processing, RAG knowledge bots and workflow automation built on your data with OpenAI and Claude.', keywords: ['AI solutions Bengaluru', 'AI development company India', 'AI chatbot development', 'business automation India', 'RAG development'], serviceType: 'Artificial intelligence solutions' },
  { slug: 'data-analytics', group: 'build', label: 'Data analytics and BI', tag: 'Data and BI', eyebrow: 'Data analytics and business intelligence', title: 'See your numbers without building reports by hand.', text: 'We bring data from your CRM, accounts and other systems into live dashboards and automated reports your managers can trust.', cta: 'Discuss my reporting',
    items: ['Live management dashboards', 'Automated daily and weekly reports', 'Data pipelines from CRM, ERP and spreadsheets', 'Data warehouse setup', 'Alerts when numbers move unexpectedly', 'Bitrix24 BI Builder setup'],
    flowTitle: 'How we build your reporting', flow: [f('Ask', 'Agree the questions that matter.'), f('Connect', 'Pull data from each source.'), f('Model', 'Clean and join it once.'), f('Share', 'Dashboards and scheduled reports.')],
    tech: ['Power BI', 'Tableau', 'Metabase', 'Bitrix24 BI Builder', 'Python', 'PostgreSQL', 'BigQuery'],
    seoTitle: 'Data Analytics and Power BI Dashboards, Bengaluru', seoDesc: 'Business intelligence services in Bengaluru: Power BI, Tableau and Metabase dashboards, automated reports and data pipelines from your CRM and ERP.', keywords: ['data analytics services Bengaluru', 'Power BI consultant India', 'business intelligence dashboards', 'Bitrix24 BI Builder'], serviceType: 'Data analytics and business intelligence' },
  { slug: 'cloud-devops', group: 'build', label: 'Cloud and DevOps', tag: 'Cloud and DevOps', eyebrow: 'Cloud, hosting and DevOps', title: 'Reliable hosting and releases you do not worry about.', text: 'We set up and run cloud hosting, deployments and security for your websites, apps and On-Premise Bitrix24.', cta: 'Discuss my infrastructure',
    items: ['AWS and Microsoft Azure setup', 'Docker and Kubernetes deployments', 'CI/CD with GitHub Actions or GitLab CI', 'SSL, Cloudflare and security hardening', 'Backups and monitoring', 'On-Premise Bitrix24 server setup'],
    flowTitle: 'How we run your infrastructure', flow: [f('Review', 'Check what runs where today.'), f('Design', 'Plan cost, security and uptime.'), f('Migrate', 'Move with no surprises.'), f('Operate', 'Monitor, patch and back up.')],
    tech: ['AWS', 'Microsoft Azure', 'Docker', 'Kubernetes', 'GitHub Actions', 'GitLab CI', 'Nginx', 'Ubuntu Linux', 'Cloudflare', "Let's Encrypt"],
    seoTitle: 'Cloud and DevOps Services in Bengaluru', seoDesc: 'Cloud hosting and DevOps in Bengaluru: AWS and Azure setup, Docker, Kubernetes, CI/CD pipelines, security, backups and On-Premise Bitrix24 servers.', keywords: ['cloud services Bengaluru', 'DevOps services India', 'AWS consultant Bengaluru', 'Bitrix24 on-premise installation'], serviceType: 'Cloud computing and DevOps' },
  { slug: 'it-consulting', group: 'build', label: 'IT consulting', tag: 'Complete IT solutions', eyebrow: 'IT consulting and digital transformation', title: 'One technology partner for the whole business.', text: 'We help you decide what to build, buy and connect, then deliver it: CRM, websites, apps, automation, data and cloud from one accountable team.', cta: 'Talk to a consultant',
    items: ['Technology and digital transformation roadmap', 'Software selection: CRM, ERP and business tools', 'Systems integration with Tally, SAP, Google Workspace and Microsoft 365', 'Process automation', 'Vendor and project management', 'Annual support and maintenance'],
    flowTitle: 'How we work with you', flow: [f('Assess', 'Review tools, data and pain points.'), f('Prioritize', 'Agree what to fix first.'), f('Deliver', 'Build and connect in phases.'), f('Support', 'Keep it running and improving.')],
    about: ['Growing businesses often end up with a website from one vendor, a CRM from another and spreadsheets holding everything together. Ausumn Labs gives you one team that understands the whole picture, from Bitrix24 and integrations to web, mobile, data and cloud.'],
    seoTitle: 'IT Consulting and Complete IT Solutions, Bengaluru', seoDesc: 'IT consulting and digital transformation for growing businesses in Bengaluru and India: technology roadmap, CRM and ERP selection, integrations, automation and ongoing IT support.', keywords: ['IT consulting Bengaluru', 'IT solutions company Bangalore', 'digital transformation services India', 'IT services for small business India'], serviceType: 'IT consulting' },
  { slug: 'training-support', group: 'bitrix24', label: 'Training and support', tag: 'After go-live', eyebrow: 'Bitrix24 training and support', title: 'Adoption is where the value comes from.', text: 'We train each role, then stay on to answer questions, tune workflows and add what you need next.', cta: 'Ask about support',
    items: ['Role-based live training', 'Recorded walkthroughs', 'Admin handover', 'Ongoing helpdesk', 'Regular improvements'],
    flowTitle: 'How we keep it working', flow: [f('Train', 'Teach each team its daily work.'), f('Review', 'See how the system is used.'), f('Improve', 'Fix what slows people down.'), f('Extend', 'Add new tools when ready.')],
    seoTitle: 'Bitrix24 Training and Support in India', seoDesc: 'Bitrix24 training for every role, admin handover and ongoing support from Ausumn Labs, Bitrix24 Silver Partner in Bengaluru.', keywords: ['Bitrix24 training', 'Bitrix24 support India', 'Bitrix24 helpdesk'], serviceType: 'Bitrix24 training and support' },
  { slug: 'fieldtrack', group: 'bitrix24', label: 'Ausumn FieldTrack', tag: 'Our Bitrix24 app, in development', eyebrow: 'Ausumn FieldTrack', title: 'Live location and attendance for field teams.', text: 'FieldTrack is our own Bitrix24 app for any business with staff on the move. Admins install it, and employees work from the Bitrix24 app.', cta: 'Join the early list',
    items: ['Live location on a manager map', 'GPS attendance', 'Full-day tracking through an Android companion app', 'One-tap link from Bitrix24', 'Built for any industry with field staff'],
    flowTitle: 'How it will work', flow: [f('Install', 'An admin adds the app to Bitrix24.'), f('Link', 'Staff pair the app with one tap.'), f('Track', 'Managers see the team live.'), f('Report', 'Attendance stays on record.')],
    seoTitle: 'Ausumn FieldTrack: Field Staff Tracking for Bitrix24', seoDesc: 'Ausumn FieldTrack is a Bitrix24 app for live location, GPS attendance and full-day tracking of field staff. Join the early list.', keywords: ['Bitrix24 field tracking', 'field staff tracking app India', 'GPS attendance app'], serviceType: 'Field workforce tracking software' }
];

/* ---------------- Resources ---------------- */

export type Guide = { slug: string; tag: string; title: string; sum: string; body: string[]; date: string };

export const GUIDES: Guide[] = [
  { slug: 'what-is-bitrix24-vibe-plus', tag: 'AI', date: '2026-09-15', title: 'What is Bitrix24 Vibe+?', sum: 'A plain guide to the new plan family and who needs it.', body: ['Vibe+ is a family of Bitrix24 Cloud plans for businesses that want more from AI, automation and customization.', 'It adds three main things on top of the existing plans: Vibecode for building apps, unlimited AI on the higher tiers, and an MCP server for connecting outside AI tools.', 'Limits also rise across the platform, with up to 4 TB of storage, up to 350,000 emails a month, up to 30 admins, and unlimited REST API and Market access.', 'If your team mainly uses Bitrix24 for daily work, a standard plan may be enough. If you hit AI limits or want custom apps, Vibe+ is worth a look.'] },
  { slug: 'vibecode-explained', tag: 'AI', date: '2026-07-10', title: 'Vibecode explained for business owners', sum: 'How to build an internal app by describing it.', body: ['Vibecode is an AI app builder for Bitrix24. You describe what you need, AI writes the code, and Vibecode hosts it and connects it to your workspace.', 'Teams use it for things like sales digests, lead scoring boards, HR policy bots and onboarding trackers.', 'You do not need coding skills to begin. Developers can also use tools such as Claude Code and Codex.', 'A partner still helps with what matters most: choosing the right problem, protecting data and keeping apps reliable.'] },
  { slug: 'bitrix24-cloud-vs-on-premise', tag: 'Deployment', date: '2026-06-20', title: 'Cloud or On-Premise: how to decide', sum: 'The four questions that usually settle it.', body: ['Start with Cloud if you want to go live quickly and do not need your own infrastructure.', 'Choose On-Premise if your policies require your own server, or you need source code access and deep customization.', 'On-Premise starts from 50 users on the Business edition. Annual renewal is 50% of the edition price, and you will need people to run the server.', 'Check AI needs early. Vibe+ is sold as Cloud plans, so confirm any AI feature you depend on before choosing On-Premise.'] },
  { slug: 'bitrix24-whatsapp-integration-india', tag: 'Integrations', date: '2026-11-20', title: 'Bitrix24 WhatsApp and telephony in India', sum: 'How to keep every call and WhatsApp chat on the CRM record.', body: ['Most Indian sales teams talk to buyers on WhatsApp and mobile calls. When those conversations stay on personal phones, managers lose visibility and leads go cold when someone is away.', 'In Bitrix24, you can connect WhatsApp Business API providers and cloud telephony or IVR systems directly into the Contact Center.', 'Every incoming message or call automatically creates or updates a lead, assigns an owner, and logs recordings and chat history on the deal timeline.', 'For teams that are not ready for paid WhatsApp APIs yet, our Broker and Builder CRM modules also support one-tap pre-filled WhatsApp sharing directly from the agent’s phone.'] },
  { slug: 'broker-crm-vs-spreadsheets-real-estate', tag: 'Real estate', date: '2026-11-28', title: 'Real estate CRM vs. spreadsheets', sum: 'Why growing property teams outgrow Excel and WhatsApp groups.', body: ['Spreadsheets work when one person handles five listings. Once a team has multiple agents, portal enquiries from 99acres or MagicBricks, and dozens of active site visits, Excel breaks down.', 'Without automatic reminders, enquiries wait hours for a callback and buyers move on. Without live inventory statuses, two agents can promise the same flat or unit.', 'A real estate setup on Bitrix24 keeps inventory by area or tower, scores matching properties for each buyer, sends site visit reminders, and generates EOI or booking documents in seconds.', 'You keep the flexibility your team needs while managers see live pipeline and inventory numbers without chasing updates.'] },
  { slug: 'migrate-zoho-hubspot-to-bitrix24', tag: 'Migration', date: '2026-12-05', title: 'Moving to Bitrix24 from Zoho, HubSpot or Excel', sum: 'A clean, step-by-step migration without losing deal history.', body: ['Switching CRMs fails when teams dump messy spreadsheets straight into the new system. Duplicates, missing phone numbers and old stages make agents stop trusting the CRM.', 'A clean migration starts with a data audit: removing dead duplicates, standardizing phone formats, and mapping old columns to Bitrix24 fields and smart processes.', 'Next, we run a test import with a small batch of records and verify links between contacts, companies, deals and notes with your team.', 'Once verified, we complete the final cutover over a weekend or low-traffic window so your team starts Monday morning with clean history.'] },
  { slug: 'bitrix24-real-estate-crm-dubai-uae', tag: 'Dubai & UAE', date: '2026-12-16', title: 'Bitrix24 Real Estate CRM for Dubai & UAE teams', sum: 'Property Finder, Bayut, Dubizzle, off-plan units, AED cost sheets and CoPilot AI in one CRM.', body: ['Dubai and UAE real estate agencies and developers deal with fast-moving off-plan launches, secondary market rentals/resale, and international buyers across time zones.', 'Our Broker, Builder and Agency CRM modules on Bitrix24 connect leads from Property Finder, Bayut, Dubizzle, Meta ads and WhatsApp into one pipeline with 15-minute SLA alerts.', 'CoPilot AI transcribes buyer calls, fills budget, community and bedroom preferences automatically, and drafts multilingual WhatsApp follow-ups so agents never miss an investor.', 'For developers and master agencies, Builder CRM tracks tower-by-floor unit availability in AED or INR, generates instant payment-plan cost sheets, and automates channel partner commissions and RERA/DLD checklists.'] }
];

export type Comparison = {
  slug: string;
  name: string;
  title: string;
  sum: string;
  lead: string;
  rows: Array<[string, string, string]>;
  whenBitrix: string[];
  faqs: Array<{ q: string; a: string }>;
  seoTitle: string;
  seoDesc: string;
  keywords: string[];
};

export type CityLocation = {
  slug: string;
  city: string;
  region: string;
  title: string;
  lead: string;
  focus: string[];
  seoTitle: string;
  seoDesc: string;
  keywords: string[];
};

export const LOCATIONS: CityLocation[] = [
  {
    slug: 'bengaluru', city: 'Bengaluru', region: 'Karnataka',
    title: 'Bitrix24 Silver Partner in Bengaluru.',
    lead: 'In-person discovery, CRM setup, Broker & Builder real estate modules, custom web/mobile apps and team training from our Bengaluru office in Varthur.',
    focus: ['In-person workshops and team training in Bengaluru', 'Real estate Broker & Builder CRM for East & North Bengaluru', 'IT, SaaS, healthcare, manufacturing and startup setups', 'WhatsApp, cloud telephony, Tally & ERP integrations'],
    seoTitle: 'Bitrix24 Partner in Bengaluru | CRM, AI & Real Estate Setup',
    seoDesc: 'Certified Bitrix24 Silver Partner in Bengaluru (Varthur). In-person CRM implementation, Vibe+ GenAI, Broker & Builder real estate modules, web/mobile apps and training.',
    keywords: ['Bitrix24 partner Bengaluru', 'Bitrix24 Bangalore', 'CRM implementation Bengaluru', 'real estate CRM Bengaluru']
  },
  {
    slug: 'mumbai', city: 'Mumbai', region: 'Maharashtra',
    title: 'Bitrix24 Partner & CRM Implementation for Mumbai.',
    lead: 'Remote and on-demand Bitrix24 CRM, Vibe+ AI, Builder & Broker real estate workflows, and Tally/ERP integrations for Mumbai & MMR businesses.',
    focus: ['Builder & channel partner CRM for MMR developers', 'High-volume call center & WhatsApp Contact Center setups', 'Financial, legal, agency and manufacturing pipelines', 'Annual INR licensing with GST invoicing'],
    seoTitle: 'Bitrix24 Partner in Mumbai | CRM, Real Estate & AI Setup',
    seoDesc: 'Bitrix24 Silver Partner serving Mumbai & MMR: CRM implementation, Builder & Broker real estate modules, WhatsApp & telephony integration and Vibe+ AI.',
    keywords: ['Bitrix24 partner Mumbai', 'Bitrix24 CRM Mumbai', 'real estate CRM Mumbai', 'CRM consultant Mumbai']
  },
  {
    slug: 'delhi-ncr', city: 'Delhi NCR', region: 'Delhi, Gurugram & Noida',
    title: 'Bitrix24 Partner for Delhi, Gurugram & Noida.',
    lead: 'End-to-end Bitrix24 CRM, CoPilot AI, multi-branch Enterprise deployments and real estate inventory systems for Delhi NCR teams.',
    focus: ['Multi-branch Enterprise & On-Premise deployments', 'Real estate Broker & Builder CRM for Gurugram & Noida', 'Manufacturing, B2B distribution and education admissions', 'Migration from Zoho, HubSpot, Salesforce or Excel'],
    seoTitle: 'Bitrix24 Partner in Delhi NCR, Gurugram & Noida',
    seoDesc: 'Bitrix24 implementation partner for Delhi, Gurugram & Noida: CRM setup, Enterprise & On-Premise, real estate CRM, WhatsApp integration and team training.',
    keywords: ['Bitrix24 partner Delhi', 'Bitrix24 Gurugram', 'Bitrix24 Noida', 'real estate CRM Gurugram']
  },
  {
    slug: 'hyderabad', city: 'Hyderabad', region: 'Telangana',
    title: 'Bitrix24 Partner & IT Solutions for Hyderabad.',
    lead: 'Bitrix24 CRM, Scrum & project delivery for IT firms, healthcare clinics, pharma/manufacturing and real estate teams in Hyderabad.',
    focus: ['IT & agency Scrum, Kanban, SLA desk and retainer setups', 'Real estate Broker & Builder CRM for West Hyderabad', 'Healthcare clinic and diagnostic enquiry workflows', 'Custom REST API, Vibecode apps and BI Builder dashboards'],
    seoTitle: 'Bitrix24 Partner in Hyderabad | CRM, IT & Real Estate',
    seoDesc: 'Bitrix24 Silver Partner serving Hyderabad: CRM setup for IT services, healthcare, manufacturing and real estate, plus Vibe+ AI and BI Builder.',
    keywords: ['Bitrix24 partner Hyderabad', 'Bitrix24 CRM Hyderabad', 'real estate CRM Hyderabad']
  },
  {
    slug: 'pune', city: 'Pune', region: 'Maharashtra',
    title: 'Bitrix24 CRM & Automation Partner for Pune.',
    lead: 'Configure Bitrix24 around manufacturing RFQs, IT delivery, education admissions and real estate sales in Pune.',
    focus: ['Manufacturing RFQ, dealer and dispatch pipelines', 'IT services & SaaS sales and support desks', 'Real estate project inventory and channel partner payouts', 'WhatsApp, IVR telephony and Tally integrations'],
    seoTitle: 'Bitrix24 Partner in Pune | Manufacturing, IT & Real Estate CRM',
    seoDesc: 'Bitrix24 Silver Partner serving Pune: CRM implementation for manufacturing, IT firms, education and real estate, with WhatsApp and ERP integrations.',
    keywords: ['Bitrix24 partner Pune', 'Bitrix24 CRM Pune', 'manufacturing CRM Pune']
  },
  {
    slug: 'chennai', city: 'Chennai', region: 'Tamil Nadu',
    title: 'Bitrix24 Implementation & Support for Chennai.',
    lead: 'Bitrix24 CRM, On-Premise deployments, factory & dealer pipelines, and WhatsApp automation for Chennai businesses.',
    focus: ['Manufacturing, logistics and export-import CRM workflows', 'Healthcare, retail and multi-store customer tracking', 'On-Premise server setup and DevOps support', 'Role-based live online training for Tamil Nadu teams'],
    seoTitle: 'Bitrix24 Partner in Chennai | CRM & On-Premise Setup',
    seoDesc: 'Bitrix24 Silver Partner serving Chennai: CRM implementation, On-Premise setup, manufacturing & logistics workflows, and team training.',
    keywords: ['Bitrix24 partner Chennai', 'Bitrix24 CRM Chennai', 'Bitrix24 Tamil Nadu']
  }
];

export const COMPARISONS: Comparison[] = [
  {
    slug: 'bitrix24-vs-zoho',
    name: 'Bitrix24 vs Zoho CRM',
    title: 'Bitrix24 vs Zoho CRM: Which fits growing teams in India & Dubai?',
    sum: 'Flat-rate annual company pricing and built-in collaboration vs. per-user CRM add-ons.',
    lead: 'Both are popular in India and the UAE, but they price and bundle tools very differently once your team grows beyond 10–15 people.',
    rows: [
      ['Pricing model', 'Flat annual price per company (up to plan user limit)', 'Per-user, per-month licensing'],
      ['Tasks, chat & video', 'Built into the same workspace', 'Separate apps (Zoho Projects, Cliq, Meeting)'],
      ['GenAI & app builder', 'Vibe+ includes CoPilot, Vibecode & MCP', 'Zia AI varies by enterprise tier'],
      ['On-Premise option', 'Available (Business & Enterprise editions)', 'Cloud only'],
      ['Real estate modules', 'Ausumn Broker, Builder & Agency CRM ready', 'Requires custom build or third-party add-ons']
    ],
    whenBitrix: [
      'You have 10+ staff and want predictable annual pricing instead of paying per seat',
      'You want CRM, tasks, chat, calendars and WhatsApp/calls in one app',
      'You are a real estate broker, builder or agency in India or Dubai needing ready inventory and site-visit workflows'
    ],
    faqs: [
      { q: 'Can you migrate our data from Zoho CRM to Bitrix24?', a: 'Yes. We audit, map, clean duplicates and run a test import of contacts, deals, notes and tasks before switching over.' },
      { q: 'Is Bitrix24 cheaper than Zoho for 50 users?', a: 'For 50 users, Bitrix24 Standard is ₹57,480/year flat for the whole company, whereas per-user CRMs multiply by 50 seats every month.' }
    ],
    seoTitle: 'Bitrix24 vs Zoho CRM in India & Dubai (2026 Comparison)',
    seoDesc: 'Compare Bitrix24 vs Zoho CRM: flat-rate annual pricing vs per-user fees, built-in tasks and chat, GenAI CoPilot, On-Premise and real estate CRM.',
    keywords: ['Bitrix24 vs Zoho', 'Bitrix24 vs Zoho CRM India', 'Zoho CRM alternative India', 'Bitrix24 migration from Zoho']
  },
  {
    slug: 'bitrix24-vs-hubspot',
    name: 'Bitrix24 vs HubSpot',
    title: 'Bitrix24 vs HubSpot: Predictable annual pricing without seat multipliers.',
    sum: 'All-in-one CRM, automation and project delivery vs. modular per-seat hubs.',
    lead: 'HubSpot starts free, but paid Sales, Marketing and Service hubs scale per seat and add onboarding fees as your team grows.',
    rows: [
      ['Pricing model', 'Flat annual company price in INR', 'USD per-seat pricing across separate Hubs'],
      ['Project delivery', 'Kanban, Gantt, Scrum & time tracking included', 'Requires third-party project tools'],
      ['WhatsApp & telephony', 'Native Contact Center + local Indian/UAE providers', 'Marketplace add-ons'],
      ['Self-hosting', 'Cloud or On-Premise with source code', 'Cloud only'],
      ['AI & no-code apps', 'CoPilot, Automation Studio & Vibecode', 'Breeze AI tied to higher Hub tiers']
    ],
    whenBitrix: [
      'You want to avoid USD per-seat price jumps as you add sales reps and managers',
      'You need post-sales project tracking and approvals in the same system as CRM',
      'You want local implementation and GST invoicing in India or UAE support'
    ],
    faqs: [
      { q: 'Can we move deals and contacts from HubSpot to Bitrix24?', a: 'Yes. We export your HubSpot contacts, companies, deals and pipeline history, map custom properties and migrate cleanly.' },
      { q: 'Does Bitrix24 include marketing and web forms?', a: 'Yes. CRM web forms, landing pages, email campaigns and WhatsApp/social channels are built in.' }
    ],
    seoTitle: 'Bitrix24 vs HubSpot: Pricing & Features Compared',
    seoDesc: 'Compare Bitrix24 vs HubSpot for growing businesses in India and Dubai: flat annual pricing, built-in projects, WhatsApp, CoPilot AI and CRM migration.',
    keywords: ['Bitrix24 vs HubSpot', 'HubSpot alternative India', 'Bitrix24 pricing vs HubSpot']
  },
  {
    slug: 'bitrix24-vs-salesforce',
    name: 'Bitrix24 vs Salesforce',
    title: 'Bitrix24 vs Salesforce: Enterprise CRM without enterprise overhead.',
    sum: 'Fast deployment, built-in collaboration and lower total cost of ownership.',
    lead: 'Salesforce is built for large global enterprises with dedicated admins. Bitrix24 gives growing mid-market and real estate teams similar power in weeks.',
    rows: [
      ['Pricing model', 'Flat annual company tiers (up to 10,000 users)', 'High per-user, per-month licensing + add-ons'],
      ['Time to go-live', 'Weeks with Ausumn Labs implementation', 'Often months with specialized consultants'],
      ['Internal comms & tasks', 'Chat, video, drive, Kanban & Gantt built in', 'Requires Slack/separate tools'],
      ['BI & reporting', 'BI Builder (Apache Superset) included', 'Tableau / CRM Analytics priced separately'],
      ['On-Premise', 'Available with source code access', 'Cloud only']
    ],
    whenBitrix: [
      'You want enterprise pipelines, approvals and BI dashboards without per-seat Salesforce costs',
      'You need quick adoption across sales, site teams and management',
      'You want one Silver Partner team for setup, integrations, web/mobile apps and support'
    ],
    faqs: [
      { q: 'Can Bitrix24 handle multi-branch and 250+ user teams?', a: 'Yes. Bitrix24 Enterprise scales from 250 up to 10,000 users, and On-Premise supports custom clustering and Active Directory.' },
      { q: 'Does Bitrix24 have custom objects and automation?', a: 'Yes. Smart Processes, Automation Studio, RPA and REST API / Vibecode let us model any business object.' }
    ],
    seoTitle: 'Bitrix24 vs Salesforce: Cost, Speed & Features Compared',
    seoDesc: 'Compare Bitrix24 vs Salesforce for India and Dubai businesses: flat annual pricing, faster go-live, BI Builder, Smart Processes and On-Premise.',
    keywords: ['Bitrix24 vs Salesforce', 'Salesforce alternative India', 'Salesforce alternative Dubai real estate']
  }
];

export const UPDATES = [
  { date: 'Dec 2026', title: 'Bitrix24 Unity & Cowork Agent (BitrixGPT 6)', text: 'Cowork, Vibecode, AI CRM, Calls and Teamwork united under Cowork Agent — brief it in plain language, review the plan and approve before anything changes.' },
  { date: '14 Dec – 10 Mar', title: 'Vibe+ Launch Offer: up to 40% off', text: 'Bitrix24 Cloud Vibe+ annual plans are available with up to 40% off launch pricing, unlocking CoPilot AI, Vibecode app builder and MCP.' },
  { date: 'Aug 2026', title: 'Vibe+ plans announced', text: 'Bitrix24 introduced plans with Vibecode, unlimited AI, MCP and higher limits.' },
  { date: 'June 2026', title: 'Vibecode, AI projects and Check-in 2.0', text: 'Bitrix24 described no-code app building, AI in projects, Open Sync and AI agents.' },
  { date: 'Spring 2026', title: 'Bitrix24 Vibe release', text: 'CoPilot became more context-aware, and Automation Studio brought no-code workflow creation.' }
];

export const FAQS = [
  { q: 'How much does Bitrix24 cost?', a: "Plans are flat-rate per organization rather than per user, within each plan's user limit. See the Plans page, or ask us for an India quote." },
  { q: 'How long does implementation take?', a: 'It depends on your pipelines, integrations and data. We share a timeline after discovery.' },
  { q: 'Can you migrate from spreadsheets or another CRM?', a: 'Yes. We audit, map and test your data before the final move.' },
  { q: 'Do you work outside Bengaluru?', a: 'Yes. We are based in Bengaluru and can run discovery, setup and training online for teams anywhere in India.' },
  { q: 'Can Bitrix24 connect to WhatsApp and our phone system?', a: 'Yes. WhatsApp and telephony integrations are available, and we help you choose the right connection.' },
  { q: 'Is our data used to train AI?', a: 'Bitrix24 states that CoPilot content is not used for training. We can review your data rules during setup.' },
  { q: 'Can we run Bitrix24 on our own server?', a: 'Yes, with the On-Premise editions. It suits teams with stricter security or customization needs.' },
  { q: 'Do you also build websites and mobile apps?', a: 'Yes. We build custom websites, web apps and Android and iOS apps, and connect them to Bitrix24 or your other systems.' },
  { q: 'What support do you offer after go-live?', a: 'We offer training and ongoing support. Tell us what your team needs, and we will suggest the right level.' }
];

/* ---------------- Plans ---------------- */

// Bitrix24 India annual list prices in INR per organization per year.
// Source: bitrix24.in/prices (checked 16 Nov 2026). Taxes such as GST may apply.
export const PRICES_CHECKED = '16 November 2026';

export const PLAN_ROWS = [
  { key: 'basic', name: 'Basic', fit: 'Small teams getting started', size: '5 users, 24 GB', year: 22920, points: ['Sales pipelines and recurring deals', 'Online payments', 'WhatsApp and telephony integration'] },
  { key: 'standard', name: 'Standard', fit: 'Mid-sized businesses', size: '50 users, 100 GB', year: 57480, points: ['Unlimited leads, invoices, estimates', 'E-signature and WhatsApp marketing', 'Unlimited projects and boards'], vibeExtra: ['Unlimited AI'] },
  { key: 'professional', name: 'Professional', fit: 'Companies scaling on automation', size: '100 users, 1 TB', year: 115080, points: ['Sales automation and call tracking', 'Email marketing and booking', 'RPA, HR and analytics tools'], vibeExtra: ['Unlimited AI'], best: true },
  { key: 'enterprise', name: 'Enterprise', fit: 'Large and multi-branch teams', size: '250 users, 3 TB', year: 230280, points: ['Unlimited branches', 'Active Directory, login history', 'Custom branding, priority support'], vibeExtra: ['Priority AI processing'], tiers: true }
];

// Enterprise user tiers: [users, storage, yearly price] in INR per year.
export const ENTERPRISE_TIERS: Array<[number, string, number]> = [
  [250, '3 TB', 230280], [500, '5 TB', 345480], [1000, '6 TB', 575880], [2000, '8 TB', 1151880],
  [3000, '10 TB', 1727880], [4000, '12 TB', 2303880], [5000, '15 TB', 2879880], [6000, '18 TB', 3455880],
  [7000, '21 TB', 4031880], [8000, '24 TB', 4607880], [9000, '27 TB', 5183880], [10000, '30 TB', 5759880]
];

// On-Premise list prices in INR per year (bitrix24.in, checked 16 Nov 2026).
export type PlanDetail = {
  slug: 'basic' | 'standard' | 'professional' | 'enterprise';
  name: string;
  users: string;
  storage: string;
  yearInr: number;
  tagline: string;
  who: string;
  highlights: string[];
  vibeAdds: string[];
  faqs: Array<{ q: string; a: string }>;
  seoTitle: string;
  seoDesc: string;
  keywords: string[];
};

export const PLAN_DETAILS: PlanDetail[] = [
  {
    slug: 'basic',
    name: 'Bitrix24 Basic Plan',
    users: 'Up to 5 users',
    storage: '24 GB cloud storage',
    yearInr: 22920,
    tagline: 'Start your sales pipeline, WhatsApp & telephony for up to 5 users at one flat annual price.',
    who: 'Small teams, boutique agencies, startups and solo-plus-assistant setups moving off Excel.',
    highlights: [
      'Up to 5 users included in one flat ₹22,920/year price (no per-seat fee)',
      'Sales pipelines, leads, deals, contacts and recurring deals',
      'Online payments and WhatsApp / telephony Contact Center integration',
      'Tasks, Kanban, Gantt, team chat, HD video calls and Drive'
    ],
    vibeAdds: [
      'Basic Vibe+ adds Vibecode AI app builder and unlimited REST API / Market access',
      'Launch offer: up to 40% off Cloud Vibe+ annual plans (Dec 14 – Mar 10)'
    ],
    faqs: [
      { q: 'What is the Bitrix24 Basic plan price in India?', a: 'Bitrix24 Basic is ₹22,920 per year (flat rate for up to 5 users, GST extra), billed annually.' },
      { q: 'Does Bitrix24 Basic include WhatsApp and telephony?', a: 'Yes. Basic includes Contact Center integrations for WhatsApp, telephony, live chat and CRM web forms.' },
      { q: 'Can we upgrade from Basic to Standard later?', a: 'Yes. You can upgrade anytime to Standard (50 users) or Professional (100 users) without losing your CRM data.' }
    ],
    seoTitle: 'Bitrix24 Basic Plan Price in India (₹22,920/yr for 5 Users)',
    seoDesc: 'Bitrix24 Basic plan in India: ₹22,920/year flat for 5 users, 24 GB storage, CRM pipelines, WhatsApp & telephony integration. Buy with GST invoice & setup from Ausumn Labs.',
    keywords: ['Bitrix24 Basic plan', 'Bitrix24 Basic price India', 'Bitrix24 5 users plan', 'Bitrix24 Basic Vibe+']
  },
  {
    slug: 'standard',
    name: 'Bitrix24 Standard Plan',
    users: 'Up to 50 users',
    storage: '100 GB cloud storage',
    yearInr: 57480,
    tagline: 'Unlimited leads, invoices, e-signature and WhatsApp marketing for up to 50 users.',
    who: 'Growing SMBs, real estate brokerages, clinics, institutes and multi-team offices (6–50 staff).',
    highlights: [
      'Up to 50 users included at ₹57,480/year flat (just ~₹1,150 per user for the entire year)',
      'Unlimited leads, deals, estimates and invoices',
      'E-signature and WhatsApp / email marketing campaigns',
      'Unlimited projects, Kanban/Gantt/Scrum boards and shared calendars'
    ],
    vibeAdds: [
      'Standard Vibe+ unlocks Unlimited AI (CoPilot across CRM, calls, tasks & chat)',
      'Includes Vibecode app builder, MCP server and unlimited REST API / Market access'
    ],
    faqs: [
      { q: 'What is the Bitrix24 Standard plan price in India?', a: 'Bitrix24 Standard is ₹57,480 per year (flat rate for up to 50 users, GST extra), billed annually.' },
      { q: 'Does Standard include unlimited leads and invoices?', a: 'Yes. Unlike Basic, Standard removes limits on leads, estimates, invoices, projects and adds e-signature and WhatsApp marketing.' },
      { q: 'What does Standard Vibe+ add?', a: 'Standard Vibe+ adds unlimited CoPilot AI usage, Vibecode AI app builder, MCP server and unlimited REST API access.' }
    ],
    seoTitle: 'Bitrix24 Standard Plan Price in India (₹57,480/yr for 50 Users)',
    seoDesc: 'Bitrix24 Standard plan in India: ₹57,480/year flat for up to 50 users, 100 GB storage, unlimited leads, invoices, e-signature & WhatsApp marketing. Setup by Ausumn Labs.',
    keywords: ['Bitrix24 Standard plan', 'Bitrix24 Standard price India', 'Bitrix24 50 users plan', 'Bitrix24 Standard Vibe+']
  },
  {
    slug: 'professional',
    name: 'Bitrix24 Professional Plan',
    users: 'Up to 100 users',
    storage: '1 TB cloud storage',
    yearInr: 115080,
    tagline: 'Full sales automation, call tracking, RPA, HR tools and BI analytics for up to 100 users.',
    who: 'High-volume sales teams, real estate builders & agencies, call centers, manufacturers and 50–100 user companies.',
    highlights: [
      'Up to 100 users and 1 TB storage at ₹1,15,080/year flat for the whole company',
      'Sales automation rules, 15-minute SLA alerts and call tracking',
      'Email marketing, online booking, Smart Processes and custom pipelines',
      'RPA workflow approvals, HR management tools and BI Builder analytics'
    ],
    vibeAdds: [
      'Professional Vibe+ unlocks Unlimited AI, AI automation agents, Vibecode & MCP server',
      'Launch offer: up to 40% off Cloud Vibe+ annual plans (Dec 14 – Mar 10)'
    ],
    faqs: [
      { q: 'What is the Bitrix24 Professional plan price in India?', a: 'Bitrix24 Professional is ₹1,15,080 per year (flat rate for up to 100 users, 1 TB storage, GST extra).' },
      { q: 'Why do most growing sales and real estate teams choose Professional?', a: 'Sales automation rules, call tracking, RPA approvals, HR tools and Sales Intelligence start on the Professional plan.' },
      { q: 'Do you help configure automation and migrate data on Professional?', a: 'Yes. As a Bitrix24 Silver Partner, Ausumn Labs sets up your pipelines, 15-minute SLA alerts, WhatsApp/telephony, BI dashboards and data migration.' }
    ],
    seoTitle: 'Bitrix24 Professional Plan Price in India (₹1,15,080/yr for 100 Users)',
    seoDesc: 'Bitrix24 Professional plan in India: ₹1,15,080/year flat for 100 users, 1 TB storage, sales automation, call tracking, RPA, HR & BI analytics. Buy with GST invoice & setup.',
    keywords: ['Bitrix24 Professional plan', 'Bitrix24 Professional price India', 'Bitrix24 100 users plan', 'Bitrix24 Professional Vibe+']
  },
  {
    slug: 'enterprise',
    name: 'Bitrix24 Enterprise Plan',
    users: '250 to 10,000 users',
    storage: '3 TB to 30 TB storage',
    yearInr: 230280,
    tagline: 'Unlimited branches, Active Directory, custom branding and priority AI for large organizations.',
    who: 'Large enterprises, multi-branch groups, national builders, hospital chains and 250+ user organizations.',
    highlights: [
      'Starts at ₹2,30,280/year for 250 users (3 TB) and scales up to 10,000 users (30 TB)',
      'Unlimited branches with separate pipelines, permissions and reporting',
      'Active Directory / SSO, login history and custom portal branding',
      'Priority support, high-performance clustering and full RPA + BI Builder'
    ],
    vibeAdds: [
      'Enterprise Vibe+ adds priority AI processing, Vibecode, MCP server and unlimited REST API',
      'Also available as self-hosted On-Premise for full data residency'
    ],
    faqs: [
      { q: 'What is the Bitrix24 Enterprise plan price in India?', a: 'Bitrix24 Enterprise starts at ₹2,30,280 per year for 250 users (3 TB) and scales up to 10,000 users.' },
      { q: 'Should we choose Enterprise Cloud or On-Premise?', a: 'Choose Enterprise Cloud for fast rollout without server maintenance; choose On-Premise if you require your own server, source code access or strict data residency.' }
    ],
    seoTitle: 'Bitrix24 Enterprise Plan Price in India (250 to 10,000 Users)',
    seoDesc: 'Bitrix24 Enterprise plan in India: from ₹2,30,280/year for 250+ users, unlimited branches, Active Directory, custom branding & priority AI.',
    keywords: ['Bitrix24 Enterprise plan', 'Bitrix24 Enterprise price India', 'Bitrix24 250 users plan']
  }
];

export const ONPREM_INR = { business: 299990, enterprise: 2099990 };

export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

const Y = '✓', N = '—';
export const MATRIX: string[][] = [
  ['Included users', '1–2', '5', '50', '100', '250+'], ['Storage', '5 GB', '24 GB', '100 GB', '1 TB', '3 TB+'],
  ['Tasks, Kanban, Gantt', Y, Y, Y, Y, Y], ['Chat and video calls', Y, Y, Y, Y, Y],
  ['Sales pipelines', N, Y, Y, Y, Y], ['Online payments', N, Y, Y, Y, Y], ['WhatsApp integration', N, Y, Y, Y, Y], ['Telephony integration', N, Y, Y, Y, Y],
  ['Unlimited leads', N, N, Y, Y, Y], ['Invoices and estimates', N, N, Y, Y, Y], ['E-signature', N, N, Y, Y, Y], ['WhatsApp marketing', N, N, Y, Y, Y],
  ['Sales automation', N, N, N, Y, Y], ['Call tracking', N, N, N, Y, Y], ['Email marketing', N, N, N, Y, Y], ['RPA', N, N, N, Y, Y], ['HR management tools', N, N, N, Y, Y],
  ['Unlimited branches', N, N, N, N, Y], ['Active Directory', N, N, N, N, Y], ['Custom branding', N, N, N, N, Y]
];

