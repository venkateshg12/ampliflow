/** ampliflow.in/docs/integrations: the copy is Ampliflow's, the layout is new. */
import { Children, type ReactNode } from 'react'
import { Calendar, Check, Eye, LinkIcon, Message, Refresh, Rocket, Send, Sparkle, UserPlus, Users } from '../../components/Icons'
import Logo from '../integrations/Logo'
import type { LogoId } from '../integrations/data'
import CodeBlock from './CodeBlock'
import SlackScene from './SlackScene'
import { TocBar, TocRail, type TocItem } from './Toc'

const TOC: TocItem[] = [
  { id: 'what-is-available', label: 'What is available', level: 2 },
  { id: 'slack-alerts', label: 'Slack alerts', level: 2 },
  { id: 'webhooks', label: 'Webhooks', level: 2 },
  { id: 'events-and-payload', label: 'Events and payload', level: 3 },
  { id: 'verify-signatures', label: 'Verify signatures', level: 3 },
  { id: 'zapier-make-and-n8n', label: 'Zapier, Make and n8n', level: 2 },
  { id: 'add-leads-with-the-api', label: 'Add leads with the API', level: 2 },
  { id: 'export-leads-to-csv', label: 'Export leads to CSV', level: 2 },
  { id: 'need-another-tool', label: 'Need another tool?', level: 2 },
  { id: 'common-questions', label: 'Common questions', level: 2 },
]

const PAYLOAD = `{
  "event": "reply_received",
  "occurred_at": "2026-12-07T10:15:00.000Z",
  "data": {
    "from": "Jordan Lee",
    "preview": "Thanks for reaching out. Happy to talk next week.",
    "conversation_id": "3f2b9c1e-6d4a-4b8e-9a51-2c7d8e0f1a23"
  }
}`

const VERIFY = `import crypto from 'node:crypto';

function isFromAmpliflow(rawBody, signatureHeader, secret) {
  const expected = 'sha256=' + crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  const a = Buffer.from(expected);
  const b = Buffer.from(signatureHeader || '');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}`

const REQUEST = `POST https://app.ampliflow.in/api/v1/leads
Authorization: Bearer amf_live_your_key
Content-Type: application/json

{
  "campaign_id": "your campaign ID",
  "profile_url": "https://www.linkedin.com/in/example",
  "full_name": "Jordan Lee",
  "email": "jordan@example.com"
}`

/* ---------- prose pieces ---------- */

const C = ({ children }: { children: ReactNode }) => (
  <code className="rounded-md bg-ink/[0.045] px-1.5 py-0.5 font-mono text-[0.84em] text-ink ring-1 ring-ink/[0.2]">
    {children}
  </code>
)
const B = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-ink">{children}</strong>

function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <>
      <hr aria-hidden="true" className="mt-16 border-ink/[0.2]" />
      <h2
        id={id}
        className="group relative before:absolute before:-left-3 before:top-1/2 before:h-0 before:w-[3px] before:-translate-y-1/2 before:rounded-full before:bg-blue before:transition-[height] before:duration-500 before:ease-out-expo data-[arrived]:before:h-[85%] sm:before:-left-5 mt-12 scroll-mt-40 lg:scroll-mt-28 text-[1.75rem] font-bold tracking-[-0.03em] text-ink sm:text-[2rem]"
      >
        <a href={`#${id}`} className="relative">
          {children}
          <span aria-hidden="true" className="ml-2 text-blue/0 transition-colors group-hover:text-blue/60">
            #
          </span>
        </a>
      </h2>
    </>
  )
}

function H3({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h3
      id={id}
      className="group relative before:absolute before:-left-3 before:top-1/2 before:h-0 before:w-[3px] before:-translate-y-1/2 before:rounded-full before:bg-blue before:transition-[height] before:duration-500 before:ease-out-expo data-[arrived]:before:h-[85%] sm:before:-left-5 mt-10 scroll-mt-40 lg:scroll-mt-28 text-[1.3rem] font-bold tracking-[-0.02em] text-ink"
    >
      <a href={`#${id}`}>
        {children}
        <span aria-hidden="true" className="ml-2 text-blue/0 transition-colors group-hover:text-blue/60">
          #
        </span>
      </a>
    </h3>
  )
}

const P = ({ children }: { children: ReactNode }) => <p className="mt-5 text-[16.5px] leading-[1.75] text-ink/70">{children}</p>

const Step = ({ children }: { children: ReactNode }) => <>{children}</>

function Steps({ children }: { children: ReactNode }) {
  const steps = Children.toArray(children)
  return (
    <ol className="mt-6 space-y-0">
      {steps.map((step, i) => (
        <li key={i} className="relative flex gap-4 pb-6 last:pb-0">
          {i < steps.length - 1 && <span aria-hidden="true" className="absolute left-[13px] top-8 bottom-1 w-px bg-ink/[0.2]" />}
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white font-display text-[13px] font-bold text-blue ring-1 ring-blue/20">
            {i + 1}
          </span>
          <p className="pt-0.5 text-[16.5px] leading-[1.7] text-ink/70">{step}</p>
        </li>
      ))}
    </ol>
  )
}

type Row = { a: ReactNode; b: ReactNode; c: ReactNode }

function Table({ head, rows, cols }: { head: string[]; rows: Row[]; cols: string }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl ring-1 ring-ink/[0.2]">
      <table className="w-full min-w-[36rem] border-collapse text-left text-[14.5px]">
        <colgroup>
          {cols.split(' ').map((w, i) => (
            <col key={i} style={{ width: w }} />
          ))}
        </colgroup>
        <thead>
          <tr className="bg-ink/[0.025]">
            {head.map((h) => (
              <th key={h} className="px-4 py-3 text-[12.5px] font-semibold uppercase tracking-wider text-ink/45">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-ink/[0.2] align-top transition-colors hover:bg-ink/[0.015]">
              {[row.a, row.b, row.c].map((cell, j) => (
                <td key={j} className="px-4 py-3.5 leading-relaxed text-ink/70">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Plan({ every }: { every?: boolean }) {
  return every ? (
    <span className="whitespace-nowrap rounded-full bg-blue px-2.5 py-1 text-[12px] font-semibold text-white">Every plan</span>
  ) : (
    <span className="whitespace-nowrap rounded-full bg-ink/[0.05] px-2.5 py-1 text-[12px] font-semibold text-ink/70">
      Pro and Agency
    </span>
  )
}

function Named({ logo, children }: { logo: LogoId; children: ReactNode }) {
  return (
    <span className="flex items-center gap-2.5 font-medium text-ink">
      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white ring-1 ring-ink/[0.2]">
        <Logo id={logo} className="size-3.5" />
      </span>
      {children}
    </span>
  )
}

/* ---------- side card ---------- */

function TrialCard() {
  const steps = [
    { icon: Eye, label: 'Visit' },
    { icon: UserPlus, label: 'Invite' },
    { icon: Message, label: 'Message' },
  ]
  return (
    <a
      href="#"
      className="group mt-10 block rounded-3xl bg-white p-2 ring-1 ring-ink/[0.2] transition-shadow duration-300 hover:shadow-[0_20px_25px_-5px_rgb(23_23_23/0.1),0_8px_10px_-6px_rgb(23_23_23/0.1)]"
    >
      <div aria-hidden="true" className="relative overflow-hidden rounded-[1.1rem] bg-tint p-3">
        <div className="bg-dots absolute inset-0 opacity-70" />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white py-1 pl-1 pr-2.5 text-[10.5px] font-medium text-ink/80 ring-1 ring-ink/[0.2]">
            <span className="grid size-5 place-items-center rounded-full ring-1 ring-ink/[0.2]">
              <Logo id="claude" className="size-3" />
            </span>
            <span className="grid size-5 place-items-center rounded-full ring-1 ring-ink/[0.2]">
              <Logo id="chat" className="size-3" />
            </span>
            Works in Claude and ChatGPT
          </span>

          <div className="mt-2.5 flex gap-2">
            <ul className="w-[42%] space-y-1.5">
              {steps.map(({ icon: Icon, label }, i) => (
                <li
                  key={label}
                  className="flex items-center gap-1.5 rounded-lg bg-white px-2 py-1.5 text-[10.5px] text-ink/70 ring-1 ring-ink/[0.2]"
                >
                  <Icon className="size-3 text-ink/45" />
                  {label}
                  <span className="animate-pop ml-auto" style={{ animationDelay: `${400 + i * 350}ms` }}>
                    <Check className="size-3 text-ui-green" />
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex-1 rounded-xl bg-white p-2 shadow-[0_10px_24px_-14px_rgb(23_23_23/0.4)] ring-1 ring-ink/[0.2]">
              <div className="flex items-center gap-1.5">
                <span className="grid size-6 place-items-center rounded-full bg-tint text-[9px] font-semibold text-blue">PS</span>
                <span>
                  <span className="block text-[10.5px] font-semibold leading-tight">Priya Shah</span>
                  <span className="flex items-center gap-1 text-[9px] text-ui-green">
                    <span className="size-1.5 rounded-full bg-ui-green" />
                    Replied just now
                  </span>
                </span>
              </div>
              <p className="mt-1.5 rounded-lg px-2 py-1.5 text-[10px] leading-snug text-ink/75 ring-1 ring-ink/[0.2]">
                Yes, Tuesday works. Send me an invite.
              </p>
              <div className="mt-1.5 flex items-center justify-between rounded-lg bg-tint px-2 py-1 text-[10px] font-medium text-blue">
                <span className="flex items-center gap-1">
                  <Sparkle className="size-3" />
                  Reply drafted
                </span>
                <span className="grid size-4.5 place-items-center rounded-md bg-ink text-white">
                  <Send className="size-2.5" />
                </span>
              </div>
            </div>
          </div>
          <span className="animate-float -mt-3 ml-1 inline-flex items-center gap-1.5 rounded-lg bg-ink px-2 py-1 text-[10.5px] font-semibold text-white shadow-lg">
            <Calendar className="size-3 text-ui-green" />
            Meeting booked
          </span>
        </div>
      </div>
      <div className="px-3 pb-3 pt-4">
        <p className="text-[17px] font-bold tracking-tight">Start free trial</p>
        <p className="mt-1 text-[13.5px] leading-relaxed text-ink/55">Every plan starts with a 7-day free trial.</p>
      </div>
    </a>
  )
}

/* ---------- keep reading ---------- */

const MORE = [
  {
    icon: Sparkle,
    title: 'Use Ampliflow from your AI assistant',
    desc: 'Connect Claude, ChatGPT, Codex, Cursor or any MCP app to check campaigns and triage replies.',
  },
  {
    icon: Users,
    title: 'Team, managers and billing',
    desc: 'Managers, Agency plan seats, the free trial, plan changes, invoices and your data.',
  },
  {
    icon: Refresh,
    title: 'Switching from another LinkedIn tool',
    desc: 'Move from Dripify, Expandi, Waalaxy, HeyReach, Skylead or Meet Alfred, safely and in order.',
  },
  {
    icon: Rocket,
    title: 'Getting started with Ampliflow',
    desc: 'Sign up, answer two quick picks, connect LinkedIn, then create and launch your first campaign.',
  },
  {
    icon: LinkIcon,
    title: 'Connect your LinkedIn account',
    desc: 'Connect in one click with the Ampliflow extension, or sign in securely. Then check your working hours.',
  },
]

/* ---------- page ---------- */

export default function IntegrationsDoc() {
  return (
    <div className="relative">
      {/* Frame: two long rules either side of the content, from the header to the end of the article */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden px-6 xl:block">
        <div className="mx-auto h-full max-w-[calc(72rem+5rem)] border-x border-ink/[0.2]" />
      </div>

      {/* Header */}
      <header className="relative overflow-hidden border-b border-ink/[0.2] px-4 pb-14 pt-36 sm:px-6 sm:pb-16 sm:pt-40">
        <div
          aria-hidden="true"
          className="bg-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent)]"
        />
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_25rem]">
          <div>
            <div className="animate-fade-up flex items-center gap-3 text-[14px]">
              <a
                href="#"
                className="rounded-lg bg-white px-3 py-1 font-medium text-ink/70 ring-1 ring-ink/[0.2] transition-colors hover:text-ink"
              >
                Docs
              </a>
              <span className="text-ink/45">Guide · 5 min read</span>
            </div>
            <h1
              className="animate-fade-up mt-6 max-w-3xl font-display text-[2.6rem] font-bold leading-[1.05] tracking-[-0.04em] sm:text-6xl"
              style={{ animationDelay: '80ms' }}
            >
              Integrations, webhooks and API
            </h1>
            <p className="animate-fade-up mt-5 max-w-2xl text-lg leading-relaxed text-ink/60" style={{ animationDelay: '160ms' }}>
              Connect Ampliflow to Slack, send signed webhooks to Zapier, Make or n8n, add leads with the API and export leads to
              CSV. What each plan includes.
            </p>
          </div>
          <div className="animate-fade-in -my-10 hidden lg:block" style={{ animationDelay: '240ms' }}>
            <SlackScene />
          </div>
        </div>
      </header>
      <div aria-hidden="true" className="pointer-events-none relative hidden h-0 px-6 xl:block">
        <div className="relative mx-auto max-w-[calc(72rem+5rem)]">
          <Cross className="left-0 top-0" />
          <Cross className="left-full top-0" />
        </div>
      </div>

      <div className="border-b border-ink/[0.2] px-4 pb-20 sm:px-6 lg:pb-0">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_19rem] xl:gap-14">
          <div className="pt-8 lg:pt-14">
            <TocBar items={TOC} />

            <article id="article" className="max-w-[46rem] pt-6 lg:pt-0">
              <p className="text-[17.5px] leading-[1.75] text-ink/75">
                Integrations get your outreach results to where your team already works: a Slack channel, an automation tool such
                as Zapier, Make or n8n, or your own system. Set them up in <B>Settings</B>, <B>Integrations</B>.
              </p>

              <H2 id="what-is-available">What is available</H2>
              <Table
                head={['Integration', 'What it does', 'Plans']}
                cols="28% 50% 22%"
                rows={[
                  {
                    a: <Named logo="slack">Slack</Named>,
                    b: 'Posts in a channel when someone replies or accepts your invite',
                    c: <Plan every />,
                  },
                  {
                    a: <Named logo="webhooks">Webhooks</Named>,
                    b: 'Sends signed events to any HTTPS address: Zapier, Make, n8n or your own backend',
                    c: <Plan />,
                  },
                  {
                    a: <Named logo="ampliflow">API</Named>,
                    b: 'Adds leads to a campaign from another tool or your own code',
                    c: <Plan />,
                  },
                  {
                    a: <Named logo="csv">CSV export</Named>,
                    b: 'Downloads your leads from the Leads page',
                    c: <Plan />,
                  },
                  {
                    a: <Named logo="bot">AI assistants</Named>,
                    b: 'Use Ampliflow from Claude, ChatGPT, Cursor and other MCP apps',
                    c: <Plan />,
                  },
                ]}
              />
              <P>
                There is no direct CRM integration yet, for example with HubSpot or Salesforce. To send replies and accepted
                invites to a CRM, use webhooks with Zapier, Make or n8n.
              </P>

              <H2 id="slack-alerts">Slack alerts</H2>
              <Steps>
                <Step>
                  In Slack, create an Incoming Webhook for the channel you want and copy its URL. It starts with{' '}
                  <C>https://hooks.slack.com/</C>.
                </Step>
                <Step>In Ampliflow, open Settings, Integrations and paste the URL into the Slack field.</Step>
                <Step>
                  Press <B>Send test event</B>. A test message appears in the channel.
                </Step>
              </Steps>
              <P>From then on, Ampliflow posts when a lead replies, with their name, and when someone accepts your invite.</P>

              <H2 id="webhooks">Webhooks</H2>
              <P>
                Under <B>Custom webhooks</B>, add the HTTPS address that should receive events, choose the events, and press{' '}
                <B>Add webhook</B>. The address must be public. Use <B>Copy signing secret</B> to get the secret for checking
                signatures, and <B>Send test event</B> to send a sample to Slack and every webhook.
              </P>

              <H3 id="events-and-payload">Events and payload</H3>
              <Table
                head={['Event', 'Sent when', 'Fields in data']}
                cols="30% 28% 42%"
                rows={[
                  {
                    a: <C>reply_received</C>,
                    b: 'A lead replies on LinkedIn',
                    c: (
                      <>
                        <C>from</C>, <C>preview</C> (the first 280 characters), <C>conversation_id</C>
                      </>
                    ),
                  },
                  {
                    a: <C>connection_accepted</C>,
                    b: 'Someone accepts your invite',
                    c: (
                      <>
                        <C>name</C>, <C>profile</C> (their LinkedIn URL), <C>lead_id</C>
                      </>
                    ),
                  },
                  {
                    a: <C>test</C>,
                    b: 'You press Send test event',
                    c: <C>message</C>,
                  },
                ]}
              />
              {/* Partly hidden in the reference: "Leave both unticked to receive every event." and the closing "Each delivery is a JSON POST:" are verbatim. */}
              <P>
                Tick Reply received, Connection accepted or both. Leave both unticked to receive every event. Each delivery is a
                JSON <C>POST</C>:
              </P>
              <CodeBlock lang="JSON" code={PAYLOAD} />
              <P>
                Your endpoint should answer within 5 seconds. Deliveries are not retried, so keep the endpoint fast and available.
              </P>

              <H3 id="verify-signatures">Verify signatures</H3>
              <P>Every delivery carries two headers:</P>
              <dl className="mt-5 divide-y divide-ink/[0.2] rounded-2xl ring-1 ring-ink/[0.2]">
                <div className="grid gap-1 px-4 py-3.5 sm:grid-cols-[14rem_1fr] sm:gap-4">
                  <dt>
                    <C>x-ampliflow-event</C>
                  </dt>
                  <dd className="text-[15.5px] leading-relaxed text-ink/70">the event name.</dd>
                </div>
                <div className="grid gap-1 px-4 py-3.5 sm:grid-cols-[14rem_1fr] sm:gap-4">
                  <dt>
                    <C>x-ampliflow-signature</C>
                  </dt>
                  <dd className="text-[15.5px] leading-relaxed text-ink/70">
                    <C>sha256=</C> followed by the hex HMAC SHA-256 of the raw request body, signed with your secret.
                  </dd>
                </div>
              </dl>
              <P>Compute the same HMAC over the body exactly as received, before parsing it, and compare. In Node.js:</P>
              <CodeBlock lang="Node.js" code={VERIFY} />

              <H2 id="zapier-make-and-n8n">Zapier, Make and n8n</H2>
              <ul className="mt-6 space-y-3">
                {[
                  {
                    logo: 'zapier' as const,
                    name: 'Zapier:',
                    text: 'start a Zap with the Webhooks by Zapier trigger, Catch Hook, and paste its address into Ampliflow as a webhook.',
                  },
                  {
                    logo: 'make' as const,
                    name: 'Make:',
                    text: 'start a scenario with a Custom webhook module and paste its address into Ampliflow.',
                  },
                  {
                    logo: 'n8n' as const,
                    name: 'n8n:',
                    text: 'add a Webhook node set to POST and paste its production URL into Ampliflow.',
                  },
                ].map((t) => (
                  <li key={t.name} className="flex gap-4 rounded-2xl p-4 ring-1 ring-ink/[0.2]">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white ring-1 ring-ink/[0.2]">
                      <Logo id={t.logo} className="size-5" />
                    </span>
                    <p className="text-[16px] leading-[1.65] text-ink/70">
                      <B>{t.name}</B> {t.text}
                    </p>
                  </li>
                ))}
              </ul>
              <P>
                Then press Send test event so the tool learns the shape of the payload, and map the fields to the next step, such
                as a CRM record, a spreadsheet row or a task. To go the other way and add leads from those tools, use the API
                below.
              </P>

              <H2 id="add-leads-with-the-api">Add leads with the API</H2>
              <Steps>
                <Step>
                  In Settings, Integrations, create an API key. It starts with <C>amf_live_</C> and is shown once, so store it
                  safely. You can revoke it at any time.
                </Step>
                <Step>Find the campaign ID. It is in the campaign's address in your browser.</Step>
                <Step>
                  Send a <C>POST</C> request to the leads endpoint shown in Settings:
                </Step>
              </Steps>
              <CodeBlock lang="HTTP" code={REQUEST} />
              <Table
                head={['Field', 'Required', 'Notes']}
                cols="32% 20% 48%"
                rows={[
                  {
                    a: <C>campaign_id</C>,
                    b: <Req yes />,
                    c: 'The ID of one of your campaigns',
                  },
                  {
                    a: <C>profile_url</C>,
                    b: <Req yes />,
                    c: 'A LinkedIn profile URL',
                  },
                  {
                    a: <C>full_name</C>,
                    b: <Req />,
                    c: 'Up to 200 characters',
                  },
                  { a: <C>email</C>, b: <Req />, c: 'A valid email address' },
                ]}
              />
              <ul className="mt-6 space-y-2.5">
                {[
                  {
                    code: '200',
                    ok: true,
                    text: (
                      <>
                        returns <C>{'{"ok": true, "enrolled": 1}'}</C>, where <C>enrolled</C> is the number of leads added.
                      </>
                    ),
                  },
                  {
                    code: '400',
                    text: <>means the body is not valid, for example a missing field or a URL that is not a LinkedIn profile.</>,
                  },
                  {
                    code: '401',
                    text: <>means the API key is missing or not valid.</>,
                  },
                  {
                    code: '404',
                    text: <>means the campaign was not found in your account.</>,
                  },
                ].map((s) => (
                  <li key={s.code} className="flex items-start gap-3 text-[16px] leading-[1.65] text-ink/70">
                    <span
                      className={`mt-0.5 shrink-0 rounded-md px-2 py-0.5 font-mono text-[12.5px] font-semibold ${
                        s.ok ? 'bg-blue text-white' : 'bg-ink/[0.06] text-ink'
                      }`}
                    >
                      {s.code}
                    </span>
                    <span>{s.text}</span>
                  </li>
                ))}
              </ul>
              <P>
                You can also send the key in an <C>X-Api-Key</C> header. The API accepts up to 60 requests a minute.
              </P>

              <H2 id="export-leads-to-csv">Export leads to CSV</H2>
              <P>
                On Pro and Agency, <B>Export CSV</B> on the Leads page downloads your leads with their name, title, company,
                campaign, status, score, email, LinkedIn URL and last action. To export everything in your account, use{' '}
                <B>Export data</B> in Settings, Danger zone. It downloads one JSON file with your campaigns, leads and
                conversations.
              </P>

              <H2 id="need-another-tool">Need another tool?</H2>
              <P>
                Tell us which tool you want at{' '}
                <a
                  href="mailto:hi@ampliflow.in"
                  className="font-medium text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue"
                >
                  hi@ampliflow.in
                </a>
                . In the meantime, webhooks with Zapier, Make or n8n reach most apps. The{' '}
                <a
                  href="/integrations"
                  className="font-medium text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue"
                >
                  integrations page
                </a>{' '}
                has an overview, and{' '}
                <a
                  href="/pricing"
                  className="font-medium text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue"
                >
                  pricing
                </a>{' '}
                compares the plans.
              </P>

              <H2 id="common-questions">Common questions</H2>
              <div className="mt-6 space-y-3">
                {[
                  {
                    q: 'Does Ampliflow integrate with HubSpot or Salesforce?',
                    a: 'Not directly yet. Send replies and accepted invites to your CRM with a webhook and Zapier, Make or n8n, or export your leads to CSV on Pro and Agency.',
                  },
                  {
                    q: 'Are failed webhook deliveries retried?',
                    a: 'No. Each event is sent once, and your endpoint has 5 seconds to answer. Keep the endpoint fast and available, or put an automation tool such as Zapier in front of it.',
                  },
                  {
                    q: 'Which plans include webhooks and the API?',
                    a: 'Pro and Agency. Slack alerts are included on every plan.',
                  },
                ].map((f) => (
                  <div key={f.q} className="rounded-2xl bg-white p-5 ring-1 ring-ink/[0.2] sm:p-6">
                    <h3 className="text-[17px] font-semibold text-ink">{f.q}</h3>
                    <p className="mt-2 text-[15.5px] leading-[1.7] text-ink/65">{f.a}</p>
                  </div>
                ))}
              </div>
            </article>

            {/* Keep reading */}
            <section className="mt-20 max-w-[46rem] pb-20 border-t border-ink/[0.2] pt-12">
              <h2 className="text-2xl font-bold tracking-[-0.03em]">Keep reading</h2>
              <ul className="mt-6 divide-y divide-ink/[0.2] overflow-hidden rounded-2xl ring-1 ring-ink/[0.2]">
                {MORE.map(({ icon: Icon, title, desc }) => (
                  <li key={title}>
                    <a href="#" className="group flex gap-4 p-4 transition-colors hover:bg-ink/[0.025]">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-blue ring-1 ring-ink/[0.2] transition-colors group-hover:bg-blue group-hover:text-white">
                        <Icon className="size-[18px]" />
                      </span>
                      <span>
                        <span className="block text-[16px] font-medium text-ink">{title}</span>
                        <span className="mt-0.5 block text-[14.5px] leading-relaxed text-ink/55">{desc}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="hidden border-l border-ink/[0.2] pl-8 pt-14 lg:block xl:pl-10">
            <div className="sticky top-28">
              <TocRail items={TOC} />
              <TrialCard />
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

/** A small plus where a frame rule meets the header rule. */
function Cross({ className }: { className: string }) {
  return (
    <span className={`absolute size-[11px] -translate-x-1/2 -translate-y-1/2 ${className}`}>
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-ink/40" />
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-ink/40" />
    </span>
  )
}

function Req({ yes = false }: { yes?: boolean }) {
  return yes ? (
    <span className="inline-flex items-center gap-1.5 font-medium text-ink">
      <span className="size-1.5 rounded-full bg-blue" />
      Yes
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 text-ink/45">
      <span className="size-1.5 rounded-full bg-ink/20" />
      No
    </span>
  )
}
