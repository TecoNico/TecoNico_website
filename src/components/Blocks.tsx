import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { builds, faqs, models, stages } from "../content";

export function PageHead({ title, children }: { title: string; children: ReactNode }) {
  return <div className="wrap page-head"><h1>{title}</h1><p className="lead">{children}</p></div>;
}

export function Section({ title, intro, tone, id, children }: { title: string; intro?: ReactNode; tone?: "grey"; id?: string; children: ReactNode }) {
  return (
    <section id={id} className={tone ? `section ${tone}` : "section"}>
      <div className="wrap">
        <div className="section-head"><h2>{title}</h2>{intro && <p>{intro}</p>}</div>
        {children}
      </div>
    </section>
  );
}

export function Defs({ items }: { items: { title: string; text: string }[] }) {
  return <dl className="defs">{items.map((i) => <div key={i.title}><dt>{i.title}</dt><dd>{i.text}</dd></div>)}</dl>;
}

export function Timeline({ full }: { full?: boolean }) {
  return (
    <div className="timeline">
      <div className="scale" aria-hidden="true">
        <span />
        <div className="weeks">{[1, 2, 3, 4, 5, 6, 7, 8].map((w) => <span key={w}>{w === 1 ? "Week 1" : w}</span>)}<span>After</span></div>
      </div>
      <ol>
        {stages.map((s) => (
          <li key={s.name}>
            <div><h3>{s.name}</h3><p className="muted">{s.when}</p></div>
            <div>
              <div className="weeks bar-row" aria-hidden="true"><i className={s.from === 9 ? "bar open" : "bar"} style={{ gridColumn: `${s.from} / ${s.to}` }} /></div>
              {full && s.work.map((w) => <p key={w}>{w}</p>)}
              <p className={full ? "own" : ""}>{s.own}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Flow({ build }: { build: (typeof builds)[number] }) {
  return (
    <ol className="flow" aria-label={`Steps in ${build.title}`}>
      {build.flow.map((s) => <li key={s.label} className={s.human ? "human" : ""}>{s.label}</li>)}
    </ol>
  );
}

export function Models() {
  return (
    <div className="models">
      {models.map((m) => (
        <article key={m.name}>
          <h3>{m.name}</h3>
          <p className="muted">{m.term}</p>
          <p className="model-line">{m.line}</p>
          <h4>What you get</h4>
          <ul>{m.includes.map((i) => <li key={i}>{i}</li>)}</ul>
          <h4>Terms</h4>
          <ul>{m.terms.map((i) => <li key={i}>{i}</li>)}</ul>
        </article>
      ))}
    </div>
  );
}

export function Faq() {
  return <div className="faq">{faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>;
}

export function Cta() {
  return (
    <section className="cta">
      <div className="wrap">
        <h2>Ready to turn one bottleneck into a production AI system?</h2>
        <div>
          <p>Book a 30-minute working call. We map one workflow, flag the risks and tell you honestly whether AI is worth building right now.</p>
          <Link to="/contact" className="button light">Book your diagnostic call</Link>
          <p className="fine">No hard pitch. NDA on request. We reply within one business day.</p>
        </div>
      </div>
    </section>
  );
}
