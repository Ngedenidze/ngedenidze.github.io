import {
  Showcase, Win,
  Line, Pill, MockBtn, Table, TableRow,
} from '../components/Devices.jsx'
import { Mockup } from '../components/brandkit.jsx'

/**
 * Every work entry — drives both the landing list and the /work/:slug pages.
 * `steps[].panel` returns the light-blue Showcase stage for that step.
 */
export const works = [
  {
    slug: 'wox',
    number: '01',
    name: 'WOX',
    href: 'https://wox.ge',
    role: 'Chief Architect · Product Vision · Brand Design',
    period: '2025 — Present',
    tech: '.NET 8 · React 19 · React Native · Electron · PostgreSQL · SignalR · OpenAI',
    title: 'Restaurant operating system',
    tag: 'pos · web · mobile · ai',
    description:
      'Defined the product vision, system architecture, and brand direction for an AI-powered restaurant operating system spanning POS, inventory, purchasing, supplier workflows, analytics, and an operational AI assistant.',
    lede:
      'As chief architect, I defined the product vision, system architecture, and brand direction for WOX — an AI-powered restaurant operating system spanning POS, inventory, purchasing, supplier workflows, and operational intelligence.',
    homePanel: (
      <Showcase tall>
        <img
          className="home-shot home-shot-bare"
          src="/brands/wox/og.jpg"
          alt="WOX: POS system and management software for restaurants, bars and cafés in Georgia"
        />
      </Showcase>
    ),
    steps: [
      {
        copy: (
          <>
            <b>I led with the POS as the system's heart.</b> The terminal had to
            survive thumb-speed during peak service, so I designed the tenant
            model and the core ordering flow from there outward — every other
            surface had to share its source of truth, not duplicate it.
          </>
        ),
        panel: (
          <Showcase tall>
            <div className="mock-deck">
              <Mockup
                device="browser"
                img="/brands/wox/pos.png"
                label="POS terminal"
                alt="WOX point of sale interface"
              />
            </div>
          </Showcase>
        ),
      },
      {
        copy: (
          <>
            <b>Next I scoped the operator's mobile.</b> I cut what wasn't load-bearing —
            cost of goods, low stock, the last order, the team chat — so owners
            could read the floor without opening a laptop. Deciding what
            <i> not</i> to put on the home screen was the harder problem.
          </>
        ),
        panel: (
          <Showcase tall>
            <div className="mock-deck">
              <img
                className="case-shot case-shot-phone"
                src="/brands/wox/wox-mobile.png"
                alt="WOX operator mobile application"
              />
            </div>
          </Showcase>
        ),
      },
      {
        copy: (
          <>
            <b>Then I designed the floor view.</b> The tablet table-management
            surface is built for hosts and servers, not back-office — live
            status per table, order in progress, who's where. It reads the same
            tenant data the POS writes, so service, inventory, and purchasing
            never drift.
          </>
        ),
        panel: (
          <Showcase tall>
            <div className="mock-deck">
              <img
                className="case-shot case-shot-tablet"
                src="/brands/wox/wox-ipad.png"
                alt="WOX tablet table management view"
              />
            </div>
          </Showcase>
        ),
      },
      {
        copy: (
          <>
            <b>Finally I layered the AI on real operational data.</b> Not a
            chatbot grafted on — a reasoning layer with read access to POS,
            inventory, and purchasing, so its answers are something a manager
            can act on mid-service. I owned the prompt design, the data
            grounding, and the fall-back rules.
          </>
        ),
        panel: (
          <Showcase tall>
            <div className="mock-deck">
              <Mockup
                device="browser"
                img="/brands/wox/wox-ai.webp"
                label="WOX intelligence"
                alt="WOX AI and operational intelligence section"
                screenBg="#0A0A0A"
              />
            </div>
          </Showcase>
        ),
      },
    ],
  },

  {
    slug: 'tether',
    number: '02',
    name: 'Tether',
    href: 'https://trytether.ge',
    role: 'Architecture & Engineering',
    period: 'August 2026 — Present',
    tech: '.NET 8 · PostgreSQL · pgvector · Next.js · TypeScript · MCP · Node, Python & .NET SDKs',
    title: 'Governed execution layer for AI',
    tag: 'api · mcp · sdk · ai',
    description:
      'Designed and built the layer that sits between AI and a business’s software — signed tool calls, writes that wait for a person, spend checked before the model runs, and answers returned as typed blocks.',
    lede:
      'Tether lets an AI agent do real work in a business’s own software without giving it free rein. It reads through an endpoint the business controls, stops every change until a person confirms it, and reports what each turn cost.',
    homePanel: (
      <Showcase tall>
        <img
          className="home-shot home-shot-bare"
          src="/brands/tether/og.jpg"
          alt="Tether — AI can act. You stay in control."
        />
      </Showcase>
    ),
    steps: [
      {
        copy: (
          <>
            <b>I started with the question that changes the integration: do you
            already have an AI?</b> If you do, Tether goes in front of your
            agent's tools and you keep your model and your key. If you don't,
            Tether brings the model and the agent. Both paths share the same
            tenants, actions, and approvals, so moving from one to the other
            isn't a rebuild.
          </>
        ),
        panel: (
          <Showcase>
            <Win>
              <Table>
                <TableRow head><span>Path</span><span>Bring your AI</span><span>Use Tether AI</span></TableRow>
                <TableRow><span>Model</span><span>yours</span><span>Tether's</span></TableRow>
                <TableRow><span>Tools</span><span>yours</span><span>yours</span></TableRow>
                <TableRow><span>Approvals</span><span>Tether</span><span>Tether</span></TableRow>
              </Table>
            </Win>
          </Showcase>
        ),
      },
      {
        copy: (
          <>
            <b>Then I made every write wait for a person.</b> Whether a tool can
            change something is declared when it's registered, never guessed from
            its name. During a turn, a write only becomes a pending action. The
            business's endpoint is called after someone confirms, and a
            compare-and-set claim means it runs once even if they press twice.
          </>
        ),
        panel: (
          <Showcase>
            <Win>
              <Table>
                <TableRow head><span>Pending action</span><span>Refund order</span></TableRow>
                <TableRow><span>Amount</span><span>₾48.00</span></TableRow>
                <TableRow><span>Status</span><Pill bg="#fbeacb" color="#7a5210">waiting</Pill></TableRow>
              </Table>
              <MockBtn style={{ background: '#171717', color: '#fff', marginTop: 14 }}>Confirm refund</MockBtn>
            </Win>
          </Showcase>
        ),
      },
      {
        copy: (
          <>
            <b>I kept the data on the customer's side of the line.</b> Tether
            never holds a database password. It sends one signed HTTPS request
            to an endpoint the business owns, and the business runs its own
            permission checks before answering. Which tenant a call belongs to
            comes from the API key, not from anything the model writes.
          </>
        ),
        panel: (
          <Showcase>
            <Win>
              <Table>
                <TableRow head><span>Signed request</span><span>Checked by</span></TableRow>
                <TableRow><span>Signature and time window</span><span>SDK</span></TableRow>
                <TableRow><span>Permission</span><span>your code</span></TableRow>
                <TableRow><span>Repeat of the same call</span><span>SDK</span></TableRow>
              </Table>
            </Win>
          </Showcase>
        ),
      },
      {
        copy: (
          <>
            <b>Finally I put the bill in front of the model, not behind it.</b>
            {' '}Quota and budget are checked before a model call, and every turn
            adds a row to an append-only ledger. Answers come back as typed
            blocks checked against a schema: a malformed one is repaired once,
            then falls back to plain text, so the product showing it never has
            to parse prose.
          </>
        ),
        panel: (
          <Showcase>
            <Win>
              <Table>
                <TableRow head><span>Turn</span><span>Result</span></TableRow>
                <TableRow><span>Quota and budget</span><Pill bg="#dff1e8" color="#125f47">passed</Pill></TableRow>
                <TableRow><span>Answer blocks</span><Pill bg="#dff1e8" color="#125f47">valid</Pill></TableRow>
                <TableRow><span>Cost</span><span>recorded</span></TableRow>
              </Table>
            </Win>
          </Showcase>
        ),
      },
    ],
  },

  {
    slug: 'sellit',
    number: '03',
    name: 'Sellit',
    href: 'https://sellit.ge',
    role: 'Co-founder · Product Engineering & Design',
    period: 'June 2026 — Present',
    tech: 'Next.js · React 19 · TypeScript · .NET 8 · PostgreSQL · MCP',
    title: 'AI-native ecommerce website builder',
    tag: 'web · mobile · commerce · ai',
    description:
      'An AI-native website and online store builder for Georgia. A seller can build the shop by chat, let an AI seller answer buyers on Instagram and Messenger, and run it all from ChatGPT or Claude. I work on the templates, the dashboard, and the store features.',
    lede:
      'Sellit gives a Georgian shop its own website, payments, delivery, and an AI that does real work: it helps build the site, answers buyers, and prepares products for review. I co-founded it and work with a small team across the storefront templates, the seller dashboard, and the commerce features behind them.',
    homePanel: (
      <Showcase tall>
        <img
          className="home-shot home-shot-bare"
          src="/brands/sellit/og.png"
          alt="Sellit — your site, your online store, with three storefront designs on phones"
        />
      </Showcase>
    ),
    steps: [
      {
        copy: (
          <>
            <b>A builder is only as good as its first page.</b> I redesigned a
            set of the storefront templates, including Atelier, Noir, Ritual,
            and Circuit, added new ones like Press and Vector, and gave each its
            own scoped theme. A jewelry shop and a sneaker shop can now start
            from the same engine without looking related.
          </>
        ),
        panel: (
          <Showcase tall>
            <img
              className="case-shot"
              src="/brands/sellit/phones.png"
              alt="Three Sellit storefront designs on phones: flowers, clothing, and Georgian food"
            />
          </Showcase>
        ),
      },
      {
        copy: (
          <>
            <b>Then the AI needed good parts to build with.</b> I made editorial
            covers, split sections, and an image corridor that the AI builder
            can place and fill. It works on a draft made of real sections, so
            whatever it builds, the seller can still open and edit by hand.
          </>
        ),
        panel: (
          <Showcase>
            <Win>
              <Table>
                <TableRow head><span>Seller asks</span><span>Status</span></TableRow>
                <TableRow><span>Add this cardigan for ₾189</span><Pill bg="#fbeacb" color="#7a5210">draft</Pill></TableRow>
                <TableRow><span>Make the cover calmer</span><Pill bg="#fbeacb" color="#7a5210">draft</Pill></TableRow>
                <TableRow><span>Seller reviews and publishes</span><Pill bg="#dff1e8" color="#125f47">live</Pill></TableRow>
              </Table>
            </Win>
          </Showcase>
        ),
      },
      {
        copy: (
          <>
            <b>Not every shop sells boxes, so I taught it to sell more.</b> I
            built bookings with staff and weekly hours, events with ticket
            types, downloads that expire, pre-orders, and gift cards with codes
            and balances, then routed all of them through the same checkout,
            payments, and orders where a sale is involved.
          </>
        ),
        panel: (
          <Showcase>
            <Win>
              <Table>
                <TableRow head><span>What it sells</span><span>What the buyer gets</span></TableRow>
                <TableRow><span>Service</span><span>a free time slot</span></TableRow>
                <TableRow><span>Event</span><span>a ticket</span></TableRow>
                <TableRow><span>Digital product</span><span>an expiring download</span></TableRow>
                <TableRow><span>Gift card</span><span>a code with a balance</span></TableRow>
              </Table>
            </Win>
          </Showcase>
        ),
      },
      {
        copy: (
          <>
            <b>AI is the way in, not a button on the side.</b> An AI seller
            answers buyers on Instagram and Messenger from the shop's own
            products and stock. Sellit also runs an MCP server, so an owner can
            manage the shop from ChatGPT or Claude. New products and design
            changes wait for the seller's review before they go live.
          </>
        ),
        panel: (
          <Showcase>
            <Win>
              <Table>
                <TableRow head><span>Where</span><span>What the AI does</span></TableRow>
                <TableRow><span>Instagram, Messenger</span><span>answers and takes orders</span></TableRow>
                <TableRow><span>ChatGPT, Claude</span><span>runs the shop by chat</span></TableRow>
                <TableRow><span>Going live</span><span>the seller decides</span></TableRow>
              </Table>
            </Win>
          </Showcase>
        ),
      },
    ],
  },

  {
    slug: 'synapse',
    number: '04',
    name: 'Synapse Studio',
    href: 'https://synapse.ge',
    role: 'Co-founder & Founding Engineer',
    period: 'January 2025 — November 2025',
    tech: 'Full-Stack Development · Product Engineering',
    title: 'Product studio',
    tag: 'strategy · architecture · engineering',
    description:
      'Co-founded a product studio and served as Founding Engineer across multiple startup projects. Led technical architecture and implementation for early-stage ventures.',
    lede:
      'Co-founded a product studio and served as founding engineer across multiple startup projects — leading technical architecture and implementation for early-stage ventures.',
    homePanel: (
      <Showcase tall>
        <div className="stage-card ds-board">
          <div className="ds-grid">
            <div>
              <div className="ds-stage" style={{ background: '#FAF9F5' }}>
                <img
                  src="/brands/synapse/logo.svg"
                  alt="Synapse wordmark"
                  style={{ maxHeight: 24, maxWidth: '78%' }}
                />
              </div>
              <p className="ds-cap"><b>Wordmark</b>azonix display</p>
            </div>
            <div>
              <div className="ds-stage" style={{ background: '#FAF9F5' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: 34,
                    padding: '0 18px',
                    borderRadius: 999,
                    background: '#2F4BFF',
                    color: '#fff',
                    fontSize: '0.74rem',
                    fontWeight: 500,
                  }}
                >
                  Start a project
                </span>
              </div>
              <p className="ds-cap"><b>Button</b>pill · fixed brand blue</p>
            </div>
            <div>
              <div className="ds-stage" style={{ background: '#F4F4F1' }}>
                <span
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    width: '78%',
                    padding: '14px 14px 12px',
                    background: '#fff',
                    borderRadius: 14,
                    border: '1px solid rgba(140, 130, 110, 0.18)',
                    boxShadow: '0 6px 18px rgba(23, 23, 23, 0.06)',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <i style={{ width: 22, height: 2, borderRadius: 2, background: '#2F4BFF', display: 'block' }} />
                    <i style={{ width: '34%', height: 7, borderRadius: 4, background: '#171717', opacity: 0.85, display: 'block' }} />
                  </span>
                  <i style={{ width: '88%', height: 6, borderRadius: 4, background: '#E4E2DB', display: 'block' }} />
                  <i style={{ width: '62%', height: 6, borderRadius: 4, background: '#E4E2DB', display: 'block' }} />
                </span>
              </div>
              <p className="ds-cap"><b>Card</b>paper surface · hairline · soft elevation</p>
            </div>
            <div>
              <div className="ds-stage" style={{ background: '#FAF9F5', padding: 12 }}>
                <span style={{ display: 'flex', gap: 6, width: '100%', justifyContent: 'center' }}>
                  {['#2F4BFF', '#171717', '#FAF9F5', '#7C8CFF'].map((c) => (
                    <i
                      key={c}
                      style={{
                        width: 30,
                        height: 44,
                        borderRadius: 6,
                        background: c,
                        display: 'block',
                        boxShadow: 'inset 0 0 0 1px rgba(20, 30, 50, 0.08)',
                      }}
                    />
                  ))}
                </span>
              </div>
              <p className="ds-cap"><b>Color</b>paper · ink · brand blue</p>
            </div>
            <div>
              <div className="ds-stage" style={{ background: '#FAF9F5' }}>
                <span style={{ textAlign: 'center', lineHeight: 1 }}>
                  <span style={{ fontSize: '1.7rem', color: '#171717', letterSpacing: '-0.02em' }}>Aa</span>
                  <small style={{ display: 'block', fontSize: '0.6rem', color: '#5F5F5F', marginTop: 6 }}>
                    DM Sans
                  </small>
                </span>
              </div>
              <p className="ds-cap"><b>Typography</b>one family · weight does the work</p>
            </div>
            <div>
              <div className="ds-stage" style={{ background: '#0B0B0D' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: 30,
                    padding: '0 16px',
                    borderRadius: 999,
                    background: '#17171B',
                    color: '#7C8CFF',
                    fontSize: '0.68rem',
                    fontWeight: 500,
                    boxShadow: 'inset 0 0 0 1px rgba(124, 140, 255, 0.35)',
                  }}
                >
                  Dark mode
                </span>
              </div>
              <p className="ds-cap"><b>Theme</b>dark twin · periwinkle accent</p>
            </div>
          </div>
        </div>
      </Showcase>
    ),
    steps: [
      {
        copy: (
          <>
            <b>I codified the studio's foundation.</b> Auth, data, and API
            layers as a repeatable starter — each new client product picked it
            up and shipped in weeks, not months, without accumulating the kind
            of debt that kills small teams. The architecture is what made the
            studio sellable.
          </>
        ),
        panel: (
          <Showcase tall>
            <Win>
              <div className="mock-row" style={{ gap: 14 }}>
                {['client', 'api', 'services', 'data'].map((t, i, a) => (
                  <span key={t} style={{ display: 'contents' }}>
                    <Pill bg="#eef1f5" color="var(--ink-soft)">{t}</Pill>
                    {i < a.length - 1 && <span style={{ color: 'var(--ink-faint)' }}>→</span>}
                  </span>
                ))}
              </div>
              <Table style={{ marginTop: 22 }}>
                {[0, 1, 2].map((i) => (
                  <TableRow key={i}><Line s /><Line l={i !== 1} m={i === 1} /><Line m={i === 0} l={i === 1} s={i === 2} /><Line s /></TableRow>
                ))}
              </Table>
            </Win>
          </Showcase>
        ),
      },
    ],
  },

  {
    slug: 'redhawk',
    number: '05',
    name: 'Redhawk Research LLC',
    href: 'https://redhawkresearch.com',
    role: 'Software Engineer Intern',
    period: 'May 2024 — September 2024',
    tech: 'Prisma · Apollo Server · GraphQL · Node.js',
    title: 'Admin portal',
    tag: 'graphql · prisma · apollo',
    description:
      'Designed and built a full-stack admin portal using Prisma, Apollo Server, and GraphQL — user registration, permission inspection, and activity tracking — cutting database response time 30% and lifting performance 50%.',
    lede:
      'Designed and built a full-stack admin portal — user registration, permission inspection, and activity tracking — cutting database response time by 30% and lifting system performance by 50%.',
    homePanel: (
      <Showcase tall>
        <img
          className="home-shot home-shot-bare"
          style={{ maxWidth: 720 }}
          src="/brands/redhawk/product-preview.png"
          alt="Redhawk admin portal interface"
        />
      </Showcase>
    ),
    steps: [
      {
        copy: (
          <>
            <b>I designed and built the portal end-to-end.</b> Registration,
            roles, and activity in one surface, on a Prisma + Apollo GraphQL
            data layer I tuned for response time. Database calls dropped 30%
            and the portal felt 50% faster end-to-end — the team kept using
            the same query patterns after I left.
          </>
        ),
        panel: (
          <Showcase>
            <div className="mock-deck">
              <Mockup
                device="browser"
                img="/brands/redhawk/product-preview.png"
                label="Admin portal"
                alt="Redhawk admin portal — asset table with status and pending actions"
              />
            </div>
          </Showcase>
        ),
      },
    ],
  },

  {
    slug: 'aerodefense',
    number: '06',
    name: 'AeroDefense',
    href: 'https://aerodefense.tech',
    role: 'Web Development Intern',
    period: 'June 2024 — August 2024',
    tech: 'WordPress · JavaScript · HTML · CSS · SEO',
    title: 'Marketing site & components',
    tag: 'web · wordpress · seo',
    description:
      "Engineered and maintained 15+ pages on the company's main site with custom plugins and accessible, responsive components — lifting engagement 40% and conversion 25%, with SEO baked in.",
    lede:
      "Engineered and maintained 15+ pages on the company's main site — custom plugins and components for responsive, accessible design that lifted engagement 40% and conversion 25%.",
    homePanel: (
      <Showcase tall>
        <img
          className="home-shot home-shot-bare"
          style={{ maxWidth: 640 }}
          src="/brands/aerodefense/mockup.png"
          alt="AeroDefense website on a desktop display"
        />
      </Showcase>
    ),
    steps: [
      {
        copy: (
          <>
            <b>I built the component system the rest of the site was made of.</b>
            Fifteen-plus pages on one reusable, accessible component set —
            with SEO structural from the markup up, not bolted on after.
            Engagement lifted 40% and conversion 25% over the previous build.
          </>
        ),
        panel: (
          <Showcase>
            <div className="mock-deck">
              <Mockup
                device="browser"
                img="/brands/aerodefense/product-mockup.png"
                label="AeroDefense site"
                alt="AeroDefense AirWarden Essentials and Spectrum product pages"
              />
            </div>
          </Showcase>
        ),
      },
    ],
  },

]

export const getWork = (slug) => works.find((w) => w.slug === slug)
export const nextWork = (slug) => {
  const i = works.findIndex((w) => w.slug === slug)
  return works[(i + 1) % works.length]
}
