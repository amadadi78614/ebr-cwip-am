// Executive overview: entry page for the combined Telkom Shared Services EBR.
const OVERVIEW = {
  key: 'overview',
  domain: 'Overview',
  period: 'H1 FY27',
  accent: '#0070AD',
  accent2: '#009FE3',
  source: 'Telkom Shared Services · H1 FY27 EBR',
  tabs: [
    {
      id: 'agenda', label: 'Overview', title: 'Finance and Accounting and Fixed Assets · H1 FY27 Executive Business Review',
      blocks: [
        {
          type: 'hero', items: [
            { value: '58%', label: 'FAM incident backlog closed', sub: 'F&A H1 highlight', tone: 'good' },
            { value: 'UAT done', label: 'Touchless AP invoice processing', sub: 'Ready for the next step' },
            { value: '97%', label: 'Current asset verification', sub: 'Electronic coverage 34% to 59%', tone: 'good' },
            { value: '52.9%', label: 'Group capital conversion', sub: '24 Nov 2026 · target 60.3%', tone: 'warn' },
          ],
        },
        {
          type: 'agenda', span: 12, rows: 5, items: [
            { label: 'Finance & Accounting', icon: 'Wallet', tab: 'finance/agenda', line: 'Since last EBR, H1 highlights, H2 focus areas, way forward' },
            { label: 'Fixed Assets & Project Accounting', icon: 'Landmark', tab: 'cwip/agenda', line: 'Capital performance, portfolio, business units, asset verification' },
            { label: 'Transformation', icon: 'Sparkles', tab: 'transformation/transformation', line: 'Automation for Finance and Fixed Assets, done, under way, next' },
            { label: 'Analytics', icon: 'BarChart3', tab: 'analytics/analytics', line: 'Models and dashboards for Finance and Fixed Assets' },
            { label: 'AI', icon: 'BrainCircuit', tab: 'ai/learned', line: 'What we learned, our AI capability and the path to value' },
          ],
        },
      ],
    },
  ],
}
export default OVERVIEW
