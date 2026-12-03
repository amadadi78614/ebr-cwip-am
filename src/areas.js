// Presentation order for the combined EBR: F&A (Claude Naidu), then AM & PA (Hannes Joubert),
// then Transformation (Mohamed Nomani) and Analytics (Dani Viljoen) for both areas.
import AM from './data.js'
import FIN from './finance.js'
import OVERVIEW from './overview.js'

const MOVED = ['rpa', 'ai', 'analytics']

// Domain sites keep their own story; transformation and analytics move to their own area.
const strip = c => ({
  ...c,
  tabs: c.tabs.filter(t => !MOVED.includes(t.id)).map(t => ({
    ...t,
    blocks: t.blocks.map(b => b.type === 'agenda' ? { ...b, items: b.items.filter(x => !MOVED.includes(x.tab)) } : b),
  })),
})

const tab = (c, id) => c.tabs.find(t => t.id === id)
const blk = (t, type) => t.blocks.find(b => b.type === type)

// One Transformation page and one Analytics page covering both areas.
const SHORT = {
  'Combined TB reports': 'Consolidation benefit', 'All monthly payments': 'Batch files · month-end TAT',
  'FAS PayPro files': '~8 hours saved', 'Debit order look-up': '~8 hours saved', 'Daily BTM files': '~4 hours a month',
  'Age analysis extracts': 'SAP extract, centralised', 'Rebate split per BU': 'Openserve to Telkom split', 'NEDLMP report extraction': 'Bulk view of uploads',
}
const compact = b => ({ ...b, items: b.items.map(({ metric, team, ...x }) => ({ ...x, line: SHORT[x.name] || x.line })) })
const finRpa = tab(FIN, 'rpa'), amRpa = tab(AM, 'rpa'), finAna = tab(FIN, 'analytics'), amAna = tab(AM, 'analytics')

const TRANSFORMATION = {
  id: 'transformation', label: 'Automation', owner: { name: 'Mohamed Nomani', role: 'Capgemini Transformation' }, title: 'Automation to AI across Finance and Fixed Assets',
  blocks: [
    { ...compact(blk(finRpa, 'cards')), span: 7, rows: 3, cols: 2, list: true, title: 'Finance & Accounting · 8 interventions · ~20 hours a month targeted' },
    { ...blk(amRpa, 'cards'), span: 5, rows: 3, cols: 1, list: true, title: 'Fixed Assets · electronic verification 34% to 59%' },
    {
      type: 'waves', span: 12, rows: 2, title: 'Automation to AI · done, under way, next',
      items: [
        { when: 'Done · live at Telkom', name: 'Delivered', tone: 'done', items: ['F&A: Combined TB reports · Touchless AP UAT completed', 'AM: electronic asset verification on 4 technologies', 'AM: AUC life-cycle analytics'] },
        { when: 'Under way', name: 'Being delivered now', tone: 'doing', items: ['F&A: payment batch files, PayPro, debit order look-up', 'AM: NCAS electronic verification (5 networks)', 'AM: capex extraction to production'] },
        { when: 'H2 · next', name: 'What we will prove next', tone: 'next', items: ['F&A: balance sheet recon automation after SingleView and FAM', 'F&A: AI on reconciliation exceptions, one account', 'AM: capitalisation forecast on AUC history'] },
      ],
    },
  ],
}

const AI_LEARNED = {
  id: 'learned', label: 'What we learned', owner: { name: 'Mohamed Nomani · Dani Viljoen', role: 'Capgemini Transformation and Analytics' }, title: 'What we learned: enterprise value comes from shared AI, not individual helpers',
  blocks: [
    { type: 'image', span: 8, title: 'Two ways AI shows up at work', src: '/ai-two-ways.png', alt: 'Individual AI assistant compared with a shared AI agent in an AI harness' },
    {
      type: 'cards', span: 4, cols: 1, list: true, title: 'What we learned since June',
      items: [
        { icon: 'KeyRound', name: 'Enterprise AI needs the right tools', line: 'Telkom AI licences not yet broadly provisioned', status: 'confirm', statusText: 'Ask',
          detail: { text: 'Delivery teams cannot reach advanced capabilities, which limits experimentation and workflow integration at scale.', rows: [['Ask', 'Microsoft enterprise AI access for Shared Services']] } },
        { icon: 'Workflow', name: 'Value comes from the workflow', line: 'Personal productivity does not scale on its own', status: 'live', statusText: 'Learned',
          detail: { text: 'About 80% report better individual productivity, but only 7% scale AI across the enterprise (McKinsey, Deloitte). Value comes from embedding intelligence in real, governed workflows.' } },
        { icon: 'Scale', name: 'Invest per use case', line: 'Defined case, measurable value, then infrastructure', status: 'planned', statusText: 'Proposed',
          detail: { text: 'Tie investment to defined business use cases and evidence of value. Where a case needs more than the standard AI framework, evaluate contained AI infrastructure.' } },
      ],
    },
  ],
}

const AI_POC = {
  id: 'poc', label: 'Enablement', owner: { name: 'Mohamed Nomani · Dani Viljoen', role: 'Capgemini Transformation and Analytics' }, title: 'The capability has been demonstrated. The next challenge is enterprise enablement.',
  blocks: [
    {
      type: 'arch', span: 8, rows: 7, title: 'From business problem to embedded intelligence, on Microsoft enterprise AI · click an outcome',
      sources: [
        { icon: 'Database', name: 'Enterprise data', sub: 'Data, knowledge' },
        { icon: 'Workflow', name: 'Processes', sub: 'Existing workflows' },
        { icon: 'ShieldCheck', name: 'Business rules', sub: 'Controls' },
      ],
      core: { kicker: 'Microsoft enterprise AI', name: 'Enterprise AI capability', icon: 'BrainCircuit', sub: 'Built by Capgemini on Microsoft · governed · integrated', status: 'progress', statusText: 'With Microsoft' },
      outputs: [
        { icon: 'Sparkles', name: 'Intelligent outputs', metric: 'Context-specific', detail: { text: 'Results grounded in enterprise information and business rules, not generic answers.' } },
        { icon: 'Repeat', name: 'Workflow enablement', metric: 'Repeatable tasks', detail: { text: 'AI embedded in existing workflows to carry out specific, repeatable business tasks.' } },
        { icon: 'UserCheck', name: 'Decision support', metric: 'Human oversight', detail: { text: 'People stay in control: AI prepares and recommends, people review and act.' } },
      ],
    },
    {
      type: 'cards', span: 4, rows: 7, cols: 1, list: true, title: 'Where we are',
      items: [
        { icon: 'CheckCircle2', name: 'What we have demonstrated', line: 'Enterprise information and business logic on repeatable tasks', status: 'live', statusText: 'Done',
          detail: { text: 'Practical AI development has shown the potential to apply enterprise information and business logic to specific, repeatable business tasks, moving beyond conventional personal AI productivity.' } },
        { icon: 'Lightbulb', name: 'What we have learned', line: 'Adoption is paced by people, data and governance', status: 'complete', statusText: 'Learned',
          detail: { text: 'AI capability is advancing rapidly, but meaningful enterprise adoption is paced by stakeholder involvement, information dependencies, governance and workflow integration.' } },
        { icon: 'KeyRound', name: 'The hurdle we are clearing', line: 'Licences, approved environments, infrastructure', status: 'confirm', statusText: 'Hurdle',
          detail: { text: 'Securing appropriate enterprise AI licensing, approved environments and fit-for-purpose infrastructure to move demonstrated capabilities towards operational deployment.', rows: [['Under way', 'Licence motivations · working directly with Microsoft · other routes to the right architecture']] } },
        { icon: 'Building2', name: 'Working directly with Microsoft', line: 'Enterprise AI access and an approved environment', status: 'progress', statusText: 'In progress',
          detail: { text: 'One of several angles we are pursuing to put the right architecture in place for the practical AI projects across Shared Services, alongside licence motivations.', rows: [['With Microsoft', 'Enterprise AI tools and licences · an approved environment to prove capability safely'], ['Other routes', 'Hybrid or enterprise-contained where a use case needs it']] } },
      ],
    },
    {
      type: 'tiles', span: 12, rows: 2, cols: 4, title: 'The value potential demonstrated',
      items: [
        { label: 'Less time on manual, repeatable work', value: 'Reduced manual effort', tone: 'grey' },
        { label: 'The same rules applied every time', value: 'Consistent execution', tone: 'grey' },
        { label: 'Intelligence inside the existing workflow', value: 'Workflow intelligence', tone: 'grey' },
        { label: 'A shared capability, not one person\'s helper', value: 'Scalable team productivity', tone: 'grey' },
      ],
    },
  ],
}

const AI_PATH = {
  id: 'path', label: 'Path to value', owner: { name: 'Mohamed Nomani · Dani Viljoen', role: 'Capgemini Transformation and Analytics' }, title: 'The path towards unlocking value within Shared Services',
  blocks: [
    { type: 'image', span: 8, title: 'How we propose to progress · executive sponsorship requested', src: '/ai-path.png', alt: 'Path from business problem to measured outcome, with the two sponsorship asks' },
    {
      type: 'cards', span: 4, cols: 1, list: true, title: 'Next AI propositions · click for detail',
      items: [
        { icon: 'GitCompareArrows', name: 'AI on recon exceptions', line: 'F&A · AI explains the breaks', status: 'planned', statusText: 'H2 proof',
          detail: { text: 'Rules-based matching first, then AI on the exceptions: likely cause, suggested journal, human approval before posting.', rows: [['Starts with', 'One account, after SingleView and FAM balances are live']] } },
        { icon: 'Receipt', name: 'Touchless AP', line: 'F&A · invoices without keying', status: 'test', statusText: 'UAT done',
          detail: { text: 'AI reads the invoice, validates it against PO and vendor master, and routes only exceptions to a person.' } },
        { icon: 'TrendingUp', name: 'Capitalisation forecast', line: 'AM · gap seen months earlier', status: 'planned', statusText: 'Next 90 days',
          detail: { text: 'Uses multi-year AUC life-cycle data to forecast capitalisation by BU and region, measured against actuals.' } },
        { icon: 'AlertTriangle', name: 'FNLD and hold risk signals', line: 'AM · projects likely to slip', status: 'planned', statusText: 'Next',
          detail: { text: 'Scores open projects on age, spend pattern, FNLD and hold status, and sends the riskiest to the BU owner.' } },
        { icon: 'FileText', name: 'MBR commentary drafts', line: 'AM and F&A · people sign off', status: 'planned', statusText: '1–3 years',
          detail: { text: 'Drafts the monthly variance commentary from the capital and finance data; the accountant edits and approves.' } },
      ],
    },
  ],
}

const ANALYTICS = {
  id: 'analytics', label: '6 months in review', owner: finAna.owner, title: '6 months in review: building a data-driven finance engine',
  blocks: [
    {
      type: 'cards', span: 4, cols: 1, list: true, title: 'Completed · click for detail',
      items: [
        { icon: 'CalendarClock', name: 'System forecasting', line: 'Earlier visibility of committed cash', status: 'live', statusText: 'Completed',
          detail: { text: 'Daily-refreshed view of logged-unpaid, paid and total committed cash, compared with the model forecast to expose projected vs in-system differences.' } },
        { icon: 'BrainCircuit', name: 'Prediction model enhancements', line: 'More reliable forecast inputs', status: 'live', statusText: 'Completed',
          detail: { text: 'Updated machine-learning logic to improve forecasting performance; the enhanced logic is now being validated.' } },
        { icon: 'Layers', name: 'AUC analytics model', line: 'Less reporting effort, better insight', status: 'live', statusText: 'Completed',
          detail: { text: 'Reports on capital work in progress: open capital projects, accumulated costs and ageing. Supports timely capitalisation, accurate reporting and visibility of long-outstanding CWIP balances.' } },
      ],
    },
    {
      type: 'cards', span: 4, cols: 1, list: true, title: 'In progress · click for detail',
      items: [
        { icon: 'Smartphone', name: 'Enterprise / Consumer receipts', line: 'Accurate allocation, better accountability', status: 'progress',
          detail: { text: 'Improves mobile-receipt allocation by customer segment, reducing misallocations and reconciliation effort.' } },
        { icon: 'ListChecks', name: 'Accounts receivable (open vs cleared)', line: 'Stronger collections and working capital decisions', status: 'progress',
          detail: { text: 'Separates cleared and open AR items to improve outstanding-balance visibility, collections focus and forecast accuracy.' } },
        { icon: 'Store', name: 'Consumer dealer reporting automation', line: 'Efficiency now, AI potential later', status: 'progress',
          detail: { text: 'Reduces the time to produce dealer commission reports, and improves the timing and accuracy of monthly commission provisions.' } },
        { icon: 'Network', name: 'Sales hierarchy tool', line: 'Accurate allocation of dealer sales', status: 'progress',
          detail: { text: 'Improves the creation and modification of user hierarchy allocation data.' } },
      ],
    },
    {
      type: 'cards', span: 4, cols: 1, list: true, title: 'Maintained · protecting the analytical backbone',
      items: [
        { icon: 'Plane', name: 'Travel analytics', line: 'Spend and activity trends', status: 'complete', statusText: 'Maintained' },
        { icon: 'Timer', name: 'TBI analytics', line: 'Status and deadline prioritisation', status: 'complete', statusText: 'Maintained' },
        { icon: 'GitCompareArrows', name: 'AR reconciliations', line: 'Ageing and unreconciled item control', status: 'complete', statusText: 'Maintained' },
        { icon: 'BarChart3', name: 'OMS dashboard', line: 'Volumes, statuses, turnaround times', status: 'complete', statusText: 'Maintained' },
        { icon: 'Mail', name: 'TOMS mailbox', line: 'Response time and resolution', status: 'complete', statusText: 'Maintained' },
        { icon: 'Gauge', name: 'F&A / HR SLA', line: 'Performance vs service targets', status: 'complete', statusText: 'Maintained' },
      ],
    },
  ],
}

const MATURITY = {
  id: 'maturity', label: 'Data maturity', owner: finAna.owner, title: 'What we are focusing on next: the next frontier of data analytics',
  blocks: [
    {
      type: 'maturity', span: 12, title: 'Progressing the data maturity curve within Telkom, as a trusted implementation partner', split: 3, bands: ['Data', 'Data + Artificial Intelligence'],
      items: [
        { name: 'Descriptive', q: 'What happened?', pct: 100, text: 'Data provides hindsight', tools: ['Reports', 'Dashboards'] },
        { name: 'Diagnostic', q: 'Why did it happen?', pct: 100, text: 'Analysis provides insight', tools: ['Reports', 'Dashboards'] },
        { name: 'Predictive', q: 'What will happen?', pct: 100, text: 'Models provide foresight', tools: ['Reports', 'Dashboards', 'AI / ML'] },
        { name: 'Prescriptive', q: 'What should we do about it?', pct: 20, text: 'Intelligence framework provides rapid insight, recommendations and decisions', tools: ['Reports', 'Dashboards', 'AI / ML', 'Scenario tools', 'Agentic framework'] },
        { name: 'Cognitive', q: 'Controlled execution', pct: 5, text: 'Intelligence framework provides controlled execution autonomy through agentic layers', tools: ['Agentic framework'] },
      ],
    },
  ],
}

const area = (key, domain, page) => ({ key, domain, period: 'H1 FY27', accent: '#0070AD', accent2: '#009FE3', source: 'Capgemini ' + domain + ' · H1 FY27', tabs: [page] })

export const DOMAINS = [OVERVIEW, { ...strip(FIN), domain: 'Finance & Accounting' }, { ...strip(AM), domain: 'Fixed Assets & Project Accounting' }, area('transformation', 'Transformation', TRANSFORMATION), { ...area('analytics', 'Analytics', ANALYTICS), tabs: [ANALYTICS, MATURITY] }, { ...area('ai', 'AI', AI_LEARNED), tabs: [AI_LEARNED, AI_POC, AI_PATH] }]
