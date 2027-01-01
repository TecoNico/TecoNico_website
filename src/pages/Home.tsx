import { Link } from "react-router-dom";
import Demo from "../components/Demo";
import { Cta, Defs, Faq, Flow, Models, Section, Timeline } from "../components/Blocks";
import { advisory, builds, problems, security, technical } from "../content";

export default function Home() {
  return (
    <>
      <div className="wrap hero">
        <h1>Ship production AI workflows you actually own.</h1>
        <div className="hero-side">
          <p className="lead">We design, build and harden AI agents and automation pipelines inside your own cloud and tools. Manual bottlenecks become measured, governed systems in weeks, not quarters.</p>
          <div className="actions">
            <Link to="/contact" className="button">Book a diagnostic sprint</Link>
            <Link to="/case-studies" className="button plain">See example builds</Link>
          </div>
        </div>
      </div>
      <div className="wrap"><Demo /></div>
      <ul className="wrap proof">
        <li>You own 100% of the IP and repositories</li><li>Fixed scope, paid by milestone</li><li>A person approves what matters</li><li>Delivered from India, worldwide</li>
      </ul>

      <Section title="Why most AI pilots stall before production" intro="Teams don't lack AI ideas. They lack reliability, integration and ownership.">
        <Defs items={problems} />
      </Section>

      <Section tone="vellum" title="From audit to launch, and you own each step" intro={<>What you hold at the end of every stage. <Link to="/process">See the full process</Link></>}>
        <Timeline />
      </Section>

      <Section title="What we build, and what we advise on" intro={<Link to="/capabilities">See all capabilities</Link>}>
        <div className="two-lists">
          <div><h3>Engineering</h3><ul>{technical.map((t) => <li key={t.title}>{t.title}</li>)}</ul></div>
          <div><h3>Advisory</h3><ul>{advisory.map((t) => <li key={t.title}>{t.title}</li>)}</ul></div>
        </div>
      </Section>

      <Section tone="vellum" title="Three systems, drawn step by step" intro={<>Reference designs, not client results. <span className="human">Red marks the step where a person decides.</span></>}>
        <div className="build-list">
          {builds.map((b) => (
            <article key={b.id}>
              <div><h3><Link to={`/case-studies#${b.id}`}>{b.title}</Link></h3><p className="muted">{b.who}</p></div>
              <Flow build={b} />
            </article>
          ))}
        </div>
      </Section>

      <Section title="Clear scope. Fixed builds. No lock-in." intro="Start with a focused diagnostic, ship in your own accounts, and keep us on only while it pays off.">
        <Models />
      </Section>

      <Section tone="vellum" title="How we treat your data" intro={<Link to="/about">Read more about security</Link>}>
        <Defs items={security} />
      </Section>

      <Section title="Common questions"><Faq /></Section>
      <Cta />
    </>
  );
}
