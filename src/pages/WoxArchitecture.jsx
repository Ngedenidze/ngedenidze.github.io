import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Masthead from '../components/Masthead.jsx'
import StudioFooter from '../components/StudioFooter.jsx'
import StudioShell from '../components/StudioShell.jsx'
import RailNav from '../components/RailNav.jsx'
import { Showcase } from '../components/Devices.jsx'

const TITLE = 'Wox: Production POS & AI Architecture'
const SITE_TITLE = 'Nika Gedenidze — Software Engineer'

const FOOTPRINT = [
  ['8', 'venues'],
  ['200+', 'orders a day'],
  ['12,000+', 'closed orders since July'],
]

const LATENCY = [
  { name: 'PIN login, median', before: 1681, after: 204 },
  { name: 'Kitchen send, p90', before: 1166, after: 617 },
  { name: 'Kitchen send, median', before: 540, after: 325 },
]

const FIRST_TEXT = [
  { name: 'Overall', before: 4.4, after: 2.5 },
  { name: 'Web', before: 7.5, after: 2.9 },
  { name: 'Phone', before: 4.0, after: 2.6 },
  { name: 'Till', before: 3.1, after: 2.0 },
  { name: 'Till bookings', before: 3.0, after: 2.3 },
]

const BOUNDARIES = [
  ['No autonomous writes', 'A change is prepared as a preview. Nothing is saved until a person presses Confirm.'],
  ['Permission checked twice', 'The server checks the person’s role when the tool prepares the change, and again at Confirm.'],
  ['Tenant and venue isolation', 'The server sets the business and the allowed venues from the signed-in user. The model cannot choose another business.'],
  ['Deterministic log checks', 'Fixed code reads the raw till log. The model gets the findings, or a short filtered timeline, never the raw log.'],
  ['One-time claim on Confirm', 'A confirmed change is claimed before it runs, so a double press or a retry cannot apply it twice.'],
  ['Separate nightly grading', 'A scheduled job grades answers from the previous day. The assistant does not grade itself while answering.'],
]

const ms = (v) => `${v.toLocaleString('en-US')} ms`
const sec = (v) => `${v.toFixed(1)} s`

function Bars({ rows, format }) {
  const max = Math.max(...rows.map((r) => r.before))
  return (
    <div className="stage-card tile arch-bars">
      {rows.map((r) => (
        <div className="arch-row" key={r.name}>
          <b>{r.name}</b>
          {[['Before', r.before], ['After', r.after]].map(([label, value]) => (
            <div className={`arch-bar${label === 'After' ? ' is-after' : ''}`} key={label}>
              <span>{label}</span>
              <div><i style={{ width: `${(value / max) * 100}%` }} /></div>
              <em>{format(value)}</em>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

const FLOW = [
  ['Question', 'Web, phone, or till'],
  ['Limits', 'Role, plan, and AI budget'],
  ['Model and tools', 'One shared loop. Server code runs every tool.'],
]

function Flow() {
  return (
    <div className="stage-card tile arch-flow">
      <ol>
        {FLOW.map(([t, d]) => (
          <li key={t}><b>{t}</b><span>{d}</span></li>
        ))}
      </ol>
      <div className="arch-ends">
        <div>
          <p>When it is a question</p>
          <ol>
            <li><b>Answer</b><span>From live sales and stock</span></li>
            <li><b>Nightly grading</b><span>A separate job</span></li>
          </ol>
        </div>
        <div>
          <p>When it is a change</p>
          <ol>
            <li><b>Preview</b><span>Nothing saved</span></li>
            <li><b>Person confirms</b><span>Or cancels</span></li>
            <li><b>Runs once</b><span>After a second permission check</span></li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default function WoxArchitecture() {
  useEffect(() => {
    document.title = `${TITLE} — Nika Gedenidze`
    return () => {
      document.title = SITE_TITLE
    }
  }, [])

  return (
    <StudioShell
      rail={
        <RailNav
          sections={[
            { id: 'overview', label: 'overview' },
            { id: 'pos', label: 'pos latency' },
            { id: 'ai', label: 'ai orchestration' },
            { id: 'boundaries', label: 'boundaries' },
            { id: 'benchmark', label: 'benchmark' },
          ]}
        />
      }
      footer={
        <>
          <nav className="case-next">
            <Link to="/work/wox">
              <span>product /</span> <b>wox case study →</b>
            </Link>
          </nav>
          <StudioFooter />
        </>
      }
    >
      <Masthead />

      <main>
        <section id="overview">
          <p className="studio-label"><b>architecture</b> &nbsp;<span>— wox</span></p>
          <h1 className="case-title">{TITLE}</h1>
          <p className="case-meta">
            TypeScript · React · React Native · Electron · PostgreSQL · C# / .NET
          </p>
          <p className="case-lede">
            Wox is the software restaurants in Tbilisi use to take orders, run
            the kitchen, and track stock. The repositories are private. This
            page covers how the till and the AI assistant are built, and what
            was measured.
          </p>
          <hr className="case-divider" />
        </section>

        <section className="case-step" id="pos">
          <h2 className="guide-h">Production scale and POS latency audit</h2>
          <Showcase>
            <dl className="stage-card tile arch-facts">
              {FOOTPRINT.map(([n, l]) => (
                <div key={l}><dt>{l}</dt><dd>{n}</dd></div>
              ))}
            </dl>
          </Showcase>
          <p className="case-copy arch-gap">
            <b>The till is offline-first.</b> It is an Electron app with a local
            SQLite database. Staff keep taking orders when the internet drops,
            and the till syncs with the server when it returns.
          </p>
          <p className="case-copy">
            <b>A recent performance audit cut two waits:</b> signing in with a
            PIN and sending an order to the kitchen.
          </p>
          <Showcase><Bars rows={LATENCY} format={ms} /></Showcase>
        </section>

        <section className="case-step" id="ai">
          <h2 className="guide-h">Wox AI orchestration and guardrails</h2>
          <p className="case-copy">
            <b>Web, phone, and till share one engine.</b> The fixed instructions
            open every request unchanged, so the provider can reuse its prompt
            cache. Details that change per question come after them. The same
            plan limits and AI budget apply on all three.
          </p>
          <Showcase><Flow /></Showcase>
        </section>

        <section className="case-step" id="boundaries">
          <h2 className="guide-h">Six hard boundaries</h2>
          <p className="case-copy">
            These are enforced in server code, not requested in a prompt.
          </p>
          <Showcase>
            <div className="guide-grid cols-2">
              {BOUNDARIES.map(([t, d]) => (
                <div className="stage-card tile principle" key={t}><b>{t}</b><p>{d}</p></div>
              ))}
            </div>
          </Showcase>
        </section>

        <section className="case-step" id="benchmark">
          <h2 className="guide-h">Time to first token, before and after</h2>
          <p className="case-copy">
            Median time from the question to the first text of the answer, tool
            calls included. The same 196 test questions, measured December 2,
            2026.
          </p>
          <Showcase><Bars rows={FIRST_TEXT} format={sec} /></Showcase>
        </section>
      </main>
    </StudioShell>
  )
}
