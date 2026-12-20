/**
 * Pricing page content, copied word for word from ampliflow.in/pricing.
 * Only the presentation is redesigned; do not reword anything here.
 */
import type { ComponentType, SVGProps } from 'react'
import {
  Bot,
  Calendar,
  Chart,
  Code,
  FileText,
  Flow,
  Grid,
  Inbox,
  Layers,
  LinkIcon,
  Lock,
  Message,
  Refresh,
  Send,
  Shield,
  Sparkle,
  Star,
  Users,
  UserPlus,
} from '../../components/Icons'

type IconType = ComponentType<SVGProps<SVGSVGElement>>

export const HERO = {
  title: ['Plans built around', 'your outreach goals'],
  body: [
    "Start with a 7-day free trial on any plan. You won't be charged today; cancel anytime before it ends. Every plan runs in the cloud, month to month, with the same safety engine.",
    'The first 100 paid users keep the founding price for as long as they stay subscribed.',
  ],
  chips: [
    { icon: Calendar, label: '7-day free trial on every plan' },
    { icon: Refresh, label: 'Month to month, cancel anytime' },
    { icon: Lock, label: 'Founding price locked while subscribed' },
  ],
}

export type PlanId = 'standard' | 'pro' | 'agency'

export type Plan = {
  id: PlanId
  name: string
  badge?: string
  was?: string
  price: string
  founding: boolean
  desc: string
  cta: string
  compareCta: string
  listTitle: string
  features: { icon: IconType; text: string; highlight?: boolean }[]
  footer: [string, string]
}

export const PLANS: Plan[] = [
  {
    id: 'standard',
    name: 'Standard',
    badge: 'Founding price',
    was: '$39',
    price: '$19',
    founding: true,
    desc: 'For getting outreach going, with the full safety engine and 61 templates.',
    cta: 'Start 7-day trial',
    compareCta: 'Start 7-day trial',
    listTitle: 'Key Features:',
    features: [
      { icon: Flow, text: '5 active campaigns' },
      { icon: Users, text: 'Up to 2,500 leads' },
      { icon: Chart, text: 'Per-step campaign analytics' },
      { icon: Star, text: '30-day analytics history' },
      { icon: Layers, text: 'Visual builder and 61 templates' },
      { icon: Sparkle, text: 'Unified inbox with AI summaries' },
      { icon: Shield, text: 'Full safety engine, in the cloud 24/7' },
      { icon: Message, text: 'Slack alerts and email support' },
    ],
    footer: ['Includes the', 'full safety engine'],
  },
  {
    id: 'pro',
    name: 'Pro',
    badge: 'Most popular',
    was: '$59',
    price: '$39',
    founding: true,
    desc: 'For serious solo outreach, with AI drafting and the API.',
    cta: 'Start 7-day trial',
    compareCta: 'Start 7-day trial',
    listTitle: 'Everything in Standard, plus:',
    features: [
      { icon: Flow, text: 'Unlimited active campaigns' },
      { icon: Users, text: 'Up to 10,000 leads' },
      { icon: Send, text: 'AI campaign drafting', highlight: true },
      { icon: FileText, text: 'CSV export and lead tags' },
      { icon: Code, text: 'Webhooks and API keys', highlight: true },
      { icon: Grid, text: '90-day analytics history' },
      { icon: UserPlus, text: 'Managers who can run your account' },
      { icon: Bot, text: 'AI assistants through MCP', highlight: true },
    ],
    footer: ['Adds', 'AI drafting and the API'],
  },
  {
    id: 'agency',
    name: 'Agency',
    price: '$99',
    founding: false,
    desc: 'For agencies and growing teams. Two seats included, then add as many teammates as you need.',
    cta: 'Start 7-day trial',
    compareCta: 'Book a demo',
    listTitle: 'Everything in Pro, plus:',
    features: [
      { icon: Users, text: 'Up to 50,000 leads' },
      { icon: UserPlus, text: 'Unlimited teammates' },
      { icon: Users, text: 'Two seats included, add more any time' },
      { icon: LinkIcon, text: 'A LinkedIn account for every teammate' },
      { icon: Refresh, text: "Switch into teammates' accounts" },
      { icon: Chart, text: '1-year analytics history' },
      { icon: Message, text: 'Highest daily limits: 80 messages a day' },
      { icon: Shield, text: 'Dedupe across every account' },
    ],
    footer: ['Adds', 'unlimited teammates'],
  },
]

export const SAFETY = {
  lead: 'Every plan runs the',
  strong: 'same safety engine',
  rest: ': working hours in your timezone, random gaps between actions, at most 25 invites a day and a pause the moment someone replies.',
  label: 'Safety engine',
  sub: 'The same on every plan',
  // The four parts of the sentence above, reused as labels in the illustration.
  parts: ['working hours in your timezone', 'random gaps between actions', 'at most 25 invites a day', 'a pause the moment someone replies'],
}

/** A comparison cell: the plan's own wording, or `null`-style "not included" rows marked with `off`. */
export type Cell = { text: string; off?: boolean }
export type CompareSection = { name: string; icon: IconType; rows: [Cell, Cell, Cell][] }

const all = (text: string): [Cell, Cell, Cell] => [{ text }, { text }, { text }]
const cells = (a: string | Cell, b: string | Cell, c: string | Cell): [Cell, Cell, Cell] =>
  [a, b, c].map((v) => (typeof v === 'string' ? { text: v } : v)) as [Cell, Cell, Cell]
const off = (text: string): Cell => ({ text, off: true })

export const COMPARE: CompareSection[] = [
  {
    name: 'Outreach',
    icon: Send,
    rows: [
      all('25 connection requests/day'),
      cells('5 active campaigns', 'Unlimited active campaigns', 'Unlimited active campaigns'),
      cells('2,500 leads', '10,000 leads', '50,000 leads'),
      all('Multi-step sequences'),
      all('Personalization variables'),
      all('Unified inbox'),
      all('24/7 cloud automation'),
      all('Acceptance rate tracking'),
      all('Reply rate tracking'),
      all('AI conversation summaries'),
      all('Message sequence templates'),
      all('Auto follow-up scheduling'),
      all('A/B alternative messages'),
    ],
  },
  {
    name: 'Campaigns',
    icon: Flow,
    rows: [
      all('Multi-step sequence builder'),
      all('25 connections/day'),
      cells('25 messages/day', '50 messages/day', '80 messages/day'),
      all('Human-like sending limits'),
      all('Conditional branches'),
      all('Personalization variables'),
      all('Message sequence templates'),
      cells('50 profile views/day', '80 profile views/day', '100 profile views/day'),
      cells('15 likes & endorsements/day', '30 likes & endorsements/day', '40 likes & endorsements/day'),
      cells(off('AI campaign drafting'), 'AI campaign drafting', 'AI campaign drafting'),
      cells(off('Lead tags'), 'Lead tags', 'Lead tags'),
      cells(off('Export leads to CSV'), 'Export leads to CSV', 'Export leads to CSV'),
      all('InMail, like and endorse steps'),
      all('Stops the moment a lead replies'),
      all('Pause all sending in one click'),
      cells(off('Dedupe across team accounts'), off('Dedupe across team accounts'), 'Dedupe across team accounts'),
    ],
  },
  {
    name: 'Analytics',
    icon: Chart,
    rows: [
      all('Per-step campaign analytics'),
      cells('2,500 leads tracked', '10,000 leads tracked', '50,000 leads tracked'),
      cells('30-day analytics history', '90-day analytics history', '1-year analytics history'),
      all('Funnel from invite to reply'),
      all('Pending invites and unread replies'),
      all('Top campaigns on your dashboard'),
    ],
  },
  {
    name: 'Safety',
    icon: Shield,
    rows: [
      cells('1 LinkedIn account', '1 LinkedIn account', '2 LinkedIn accounts, add more'),
      all('Working hours and random gaps'),
      all('Safety score for your settings'),
    ],
  },
  {
    name: 'Integrations',
    icon: LinkIcon,
    rows: [
      all('Slack alerts for new replies'),
      cells(off('Webhooks for Zapier, Make and n8n'), 'Webhooks for Zapier, Make and n8n', 'Webhooks for Zapier, Make and n8n'),
      cells(off('API keys to add leads'), 'API keys to add leads', 'API keys to add leads'),
      cells(off('AI assistants through MCP'), 'AI assistants through MCP', 'AI assistants through MCP'),
    ],
  },
  {
    name: 'Workspace',
    icon: Users,
    rows: [
      cells(off('Managers'), '2 managers', '2 managers per account'),
      cells(off('A private account for each teammate'), off('A private account for each teammate'), 'A private account for each teammate'),
      cells(off('Unlimited teammates'), off('Unlimited teammates'), 'Unlimited teammates'),
      cells(off("Switch into teammates' accounts"), off("Switch into teammates' accounts"), "Switch into teammates' accounts"),
    ],
  },
  {
    name: 'Support',
    icon: Inbox,
    rows: [all('Email support'), all('Free setup call for new accounts')],
  },
]

export const AGENCY = {
  lead: 'Agency starts with',
  strong: 'two seats',
  rest: ' and grows with you: add as many teammates as you need, each with a private account and their own LinkedIn, limits and inbox.',
  label: 'Agency plan',
  price: '$99 a month',
  link: 'See the agency use case',
}

/**
 * FAQ. The first answer is verbatim from the page. The others are close paraphrases of the live
 * answers (the fetch tool could not quote them in full) — paste the exact wording before shipping.
 */
export const FAQ: { q: string; a: string }[] = [
  {
    q: 'Will Ampliflow get my LinkedIn account restricted?',
    a: 'No tool can promise zero risk, and we will not pretend otherwise. Ampliflow is built to behave like a careful person: it runs in the cloud, sends only inside your working hours, leaves random gaps between actions, sends at most 25 connection requests a day, stops for anyone who replies and never opens a second conversation with someone you already messaged. The same safety engine runs on every plan, and the safety score in Settings tells you whether your settings are Safe to run, Moderate risk or High risk.',
  },
  {
    q: 'Which Ampliflow plan is right for me?',
    a: 'Standard ($19/month at founding price) gives you 5 active campaigns and up to 2,500 leads. Pro ($39/month at founding price) adds unlimited campaigns, up to 10,000 leads, AI drafting, MCP, CSV export, lead tags, webhooks, API keys and managers. Agency ($99/month) covers up to 50,000 leads with two seats included; extra seats are $39/month each. Every plan starts with a 7-day free trial.',
  },
  {
    q: 'Do you offer a free trial?',
    a: "Yes, a 7-day free trial on any plan. You won't be charged today; cancel anytime before it ends. After the trial, your plan runs month to month.",
  },
  {
    q: 'What is founding pricing?',
    a: 'The first 100 paid users lock in $19/month on Standard or $39/month on Pro for as long as they stay subscribed. Once the founding spots are filled, those plans move to $39 and $59. Agency is $99 and is not discounted. The offer is open for a limited time, and no plan has a contract.',
  },
  {
    q: 'How does billing work?',
    a: 'All plans are billed month to month. Dodo Payments is the merchant of record and handles tax and invoices. Accounts in India can pay in rupees through Razorpay. On Agency, two seats are included and each extra teammate is $39/month.',
  },
  {
    q: 'Can I cancel at any time?',
    a: 'Yes, from Settings, Billing. You keep full access until the end of the current billing period with no further charge. Your campaigns and leads stay in your account, and you can resubscribe at any time. No contracts, no lock-in.',
  },
  {
    q: 'What happens when I reach my plan limits?',
    a: 'Nothing is deleted. Daily action limits reset at midnight in your timezone. Ampliflow will not launch a campaign past your active-campaign limit or import leads past your lead limit. To make room, pause a campaign, remove old leads or move to a larger plan.',
  },
  {
    q: 'Is pricing per LinkedIn account?',
    a: 'Each Ampliflow account connects one LinkedIn account, and every plan includes one. To run outreach from several LinkedIn accounts, use Agency: two seats are included and you can add more at $39/month each. Each account keeps its own daily limits, working hours and inbox.',
  },
  {
    q: 'I have more questions. How do I get in touch?',
    a: 'Email hi@ampliflow.in. You can also book a demo from the contact page, and new accounts can book a free setup call from inside the app.',
  },
]
