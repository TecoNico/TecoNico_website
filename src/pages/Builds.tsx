import { Cta, Flow, PageHead } from "../components/Blocks";
import { builds } from "../content";

export default function Builds() {
  return (
    <>
      <PageHead title="Example builds">Three reference designs that show how we would solve a common bottleneck. They are not client results. We set the targets with you during the diagnostic, from your own baseline.</PageHead>
      {builds.map((b, i) => (
        <section key={b.id} id={b.id} className={i % 2 ? "section" : "section vellum"}>
          <div className="wrap build">
            <div><h2>{b.title}</h2><p className="muted">{b.who}</p></div>
            <div>
              <h3>The problem</h3><p>{b.problem}</p>
              <h3>How it runs</h3><Flow build={b} />
              <p className="key"><span className="human">Red</span> marks the step where a person decides.</p>
              <h3>What we'd measure, before and after</h3><ul>{b.measure.map((m) => <li key={m}>{m}</li>)}</ul>
              <h3>What you own</h3><p>{b.own}</p>
            </div>
          </div>
        </section>
      ))}
      <Cta />
    </>
  );
}
