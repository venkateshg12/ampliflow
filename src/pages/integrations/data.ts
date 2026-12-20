// Copy taken verbatim from ampliflow.in/integrations. Only the layout is new.

export const HERO = {
  title: ['Integrations that fit', 'your stack'],
  body: 'A Slack alert for every new reply, on any plan. On Pro and Agency, webhooks for Zapier, Make and n8n, an API to add leads, and Claude or ChatGPT through MCP.',
  cta: 'View integrations',
}

export const FEATURED = {
  title: 'Featured integrations',
  sub: 'Two to start with: Slack alerts on every plan, and your AI assistant on Pro and Agency.',
  cards: [
    {
      id: 'slack',
      tag: 'Alerts',
      pair: 'Slack',
      name: 'Slack',
      desc: 'A message in your Slack channel for every new reply and accepted connection. On every plan.',
    },
    {
      id: 'ai',
      tag: 'AI',
      pair: 'AI assistants',
      name: 'AI assistants',
      desc: 'Check campaigns, triage replies and draft answers from Claude, ChatGPT or any MCP app. On Pro and Agency.',
    },
  ],
}

export const CATEGORIES = ['Alerts', 'AI', 'Automation', 'Export', 'Developer'] as const
export type Category = (typeof CATEGORIES)[number]

export type LogoId = 'slack' | 'claude' | 'chat' | 'code' | 'cursor' | 'zapier' | 'make' | 'n8n' | 'csv' | 'webhooks' | 'ampliflow' | 'bot'

export type Integration = {
  name: string
  desc: string
  category: Category
  logos: LogoId[]
  /** Part of the description to set as code. */
  code?: string
}

export const ALL_TITLE = 'All integrations'

export const INTEGRATIONS: Integration[] = [
  {
    name: 'Slack',
    desc: 'A message in your Slack channel for every new reply and accepted connection. On every plan.',
    category: 'Alerts',
    logos: ['slack'],
  },
  {
    name: 'Claude and ChatGPT',
    desc: 'Ask who replied, draft answers and check campaigns in plain language. ChatGPT works on Business, Enterprise and Edu.',
    category: 'AI',
    logos: ['claude', 'chat'],
  },
  {
    name: 'Claude Code, Codex and Cursor',
    desc: 'All 24 Ampliflow tools where you work, from VS Code to any other MCP app. On Pro, Agency and the free trial.',
    category: 'AI',
    logos: ['code', 'cursor'],
  },
  {
    name: 'Zapier',
    desc: 'Catch Ampliflow webhooks in a Zap and pass new replies and accepted connections to the apps you use.',
    category: 'Automation',
    logos: ['zapier'],
  },
  {
    name: 'Make',
    desc: 'Start a Make scenario from an Ampliflow webhook whenever a lead replies or accepts your invite.',
    category: 'Automation',
    logos: ['make'],
  },
  {
    name: 'n8n',
    desc: 'Trigger an n8n workflow from Ampliflow webhooks when a lead replies or accepts your invite.',
    category: 'Automation',
    logos: ['n8n'],
  },
  {
    name: 'CSV export',
    desc: 'Download your leads from the Leads page as a CSV file, ready for a spreadsheet or any other tool. On Pro and Agency.',
    category: 'Export',
    logos: ['csv'],
  },
  {
    name: 'Webhooks',
    desc: 'Signed events for Reply received and Connection accepted, sent to any HTTPS address you choose. On Pro and Agency.',
    category: 'Developer',
    logos: ['webhooks'],
  },
  {
    name: 'Ampliflow API',
    desc: 'Add leads to any campaign from another tool or your own code with POST /api/v1/leads. On Pro and Agency.',
    category: 'Developer',
    logos: ['ampliflow'],
    code: 'POST /api/v1/leads',
  },
]
