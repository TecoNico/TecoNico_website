import { useEffect, useRef, useState } from "react";

type Row = { field: string; invoice: string; po: string; bad?: boolean };
type Doc = { id: string; po: string; why: string; held?: string; rows: Row[] };
type Run = { pos: number; outcome?: "approved" | "returned" | "matched" };

const steps = ["Invoice arrives", "Read the fields", "Check against the PO", "A person decides", "Write to the ERP"];
const HUMAN = 3;
const END = steps.length;

const docs: Doc[] = [
  { id: "INV-2042", po: "PO-1184", why: "The invoice bills 12 units. The purchase order says 10.", held: "INV-2042 doesn't match PO-1184. Waiting for a person.",
    rows: [{ field: "Quantity", invoice: "12", po: "10", bad: true }, { field: "Rate", invoice: "₹3,400", po: "₹3,400" }, { field: "Total", invoice: "₹40,800", po: "₹34,000", bad: true }] },
  { id: "INV-2043", po: "PO-1191", why: "The scan is smudged. Confidence in the total is 0.71, below your limit of 0.85.", held: "INV-2043 has a field below 0.85. Waiting for a person.",
    rows: [{ field: "Quantity", invoice: "6", po: "6" }, { field: "Rate", invoice: "₹2,150", po: "₹2,150" }, { field: "Total", invoice: "₹12,9?0", po: "₹12,900", bad: true }] },
  { id: "INV-2041", po: "PO-1180", why: "Every field matches, so your rule let it through.",
    rows: [{ field: "Quantity", invoice: "40", po: "40" }, { field: "Rate", invoice: "₹1,205", po: "₹1,205" }, { field: "Total", invoice: "₹48,200", po: "₹48,200" }] },
];

const startRuns: Record<string, Run> = { "INV-2042": { pos: 0 }, "INV-2043": { pos: 0 }, "INV-2041": { pos: END, outcome: "matched" } };
const startLog = ["INV-2041 matched PO-1180. Written to ERP."];

export default function Demo() {
  const [current, setCurrent] = useState(0);
  const [runs, setRuns] = useState(startRuns);
  const [log, setLog] = useState(startLog);
  const moveOn = useRef(false);
  const doc = docs[current];
  const run = runs[doc.id];
  const waiting = run.pos === HUMAN && !!doc.held && !run.outcome;
  const finished = run.pos === END || run.outcome === "returned";

  // The selected invoice moves one step at a time, and stops where a person is needed.
  useEffect(() => {
    if (waiting || finished) return;
    const timer = setTimeout(() => {
      const pos = run.pos + 1;
      const outcome = run.pos === HUMAN && !doc.held ? "matched" : run.outcome;
      setRuns((r) => ({ ...r, [doc.id]: { pos, outcome } }));
      if (pos === HUMAN && doc.held) setLog((l) => [...l, doc.held!]);
      if (pos === END) setLog((l) => [...l, outcome === "approved" ? `You approved ${doc.id}. Written to ERP.` : `${doc.id} matched ${doc.po}. Written to ERP.`]);
    }, 700);
    return () => clearTimeout(timer);
  }, [doc, run, waiting, finished]);

  // After a decision, bring up the next invoice that hasn't run yet.
  useEffect(() => {
    if (!finished || !moveOn.current) return;
    const next = docs.findIndex((d) => runs[d.id].pos === 0);
    const timer = setTimeout(() => { moveOn.current = false; if (next >= 0) setCurrent(next); }, 1300);
    return () => clearTimeout(timer);
  }, [finished, runs]);

  const decide = (outcome: "approved" | "returned") => {
    moveOn.current = true;
    setRuns({ ...runs, [doc.id]: { pos: HUMAN, outcome } });
    if (outcome === "returned") setLog([...log, `You sent ${doc.id} back to the supplier.`]);
  };
  const reset = () => { setRuns(startRuns); setLog(startLog); setCurrent(0); };

  const stepState = (i: number) => {
    if (i === HUMAN) {
      if (waiting) return "waiting";
      if (run.outcome === "returned") return "returned";
      if (run.outcome === "matched") return "skipped";
    }
    if (i < run.pos) return "done";
    return i === run.pos ? "active" : "idle";
  };
  const humanNote = { waiting: "Waiting for you", returned: "Sent back", skipped: "Not needed", done: "Approved", active: "", idle: "" };
  const queueStatus = (d: Doc) => {
    const r = runs[d.id];
    if (r.outcome === "returned") return "Sent back";
    if (r.pos === END) return "Written to ERP";
    if (r.pos === HUMAN && d.held && !r.outcome) return "Needs you";
    return r.pos === 0 && d !== doc ? "In the queue" : "Being checked";
  };
  const message = run.pos === 0 ? "Invoice received." : run.pos === 1 ? "Reading the fields…" : run.pos === 2 ? `Checking against ${doc.po}…` : doc.why;
  const allDone = docs.every((d) => runs[d.id].pos === END || runs[d.id].outcome === "returned");

  return (
    <section className="sheet" aria-label="Invoice matching demo">
      <div className="sheet-head">
        <h2>Try it: you are the approval step</h2>
        <p>Sample data. Invoices are read and checked automatically. The ones that don't add up wait for you.</p>
      </div>

      <ol className="graph" aria-label={`Steps for ${doc.id}`}>
        {steps.map((label, i) => {
          const state = stepState(i);
          const filled = i < run.pos && !(i === HUMAN && run.outcome === "returned");
          return (
            <li key={label} className={filled ? "filled" : ""}>
              <span className={`node ${state}`}>{label}{i === HUMAN && humanNote[state] && <small>{humanNote[state]}</small>}</span>
              {i < steps.length - 1 && <i className="edge" />}
            </li>
          );
        })}
      </ol>

      <div className="desk">
        <ul className="queue" aria-label="Invoices">
          {docs.map((d, i) => (
            <li key={d.id}>
              <button aria-pressed={i === current} onClick={() => setCurrent(i)}><b>{d.id}</b><span>{queueStatus(d)}</span></button>
            </li>
          ))}
        </ul>
        <div className="slip">
          <table>
            <thead><tr><th scope="col">Field</th><th scope="col">Invoice</th><th scope="col">{doc.po}</th></tr></thead>
            <tbody>
              {doc.rows.map((r) => (
                <tr key={r.field} className={r.bad && run.pos >= HUMAN ? "bad" : ""}><th scope="row">{r.field}</th><td>{r.invoice}</td><td>{r.po}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="why">{message}</p>
          <div className="actions">
            {waiting && <><button className="button decide" onClick={() => decide("approved")}>Approve</button><button className="button plain" onClick={() => decide("returned")}>Send back</button></>}
            {run.outcome === "returned" && <p className="done">Sent back to the supplier.</p>}
            {run.pos === END && <p className="done">Written to ERP.</p>}
          </div>
        </div>
        <div className="log">
          <h3>Audit log</h3>
          <ol aria-live="polite">{log.map((l, i) => <li key={i}>{l}</li>)}</ol>
          {allDone && <button className="text-button" onClick={reset}>Start again</button>}
        </div>
      </div>
    </section>
  );
}
