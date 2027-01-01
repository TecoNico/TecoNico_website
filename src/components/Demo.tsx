import { useState } from "react";

type Row = { field: string; invoice: string; po: string; bad?: boolean };
type Doc = { id: string; po: string; why: string; rows: Row[]; waits: boolean };

const docs: Doc[] = [
  { id: "INV-2042", po: "PO-1184", waits: true, why: "The invoice bills 12 units. The purchase order says 10.",
    rows: [{ field: "Quantity", invoice: "12", po: "10", bad: true }, { field: "Rate", invoice: "₹3,400", po: "₹3,400" }, { field: "Total", invoice: "₹40,800", po: "₹34,000", bad: true }] },
  { id: "INV-2043", po: "PO-1191", waits: true, why: "The scan is smudged. Confidence in the total is 0.71, below your limit of 0.85.",
    rows: [{ field: "Quantity", invoice: "6", po: "6" }, { field: "Rate", invoice: "₹2,150", po: "₹2,150" }, { field: "Total", invoice: "₹12,9?0", po: "₹12,900", bad: true }] },
  { id: "INV-2041", po: "PO-1180", waits: false, why: "Every field matches, so your rule let it through.",
    rows: [{ field: "Quantity", invoice: "40", po: "40" }, { field: "Rate", invoice: "₹1,205", po: "₹1,205" }, { field: "Total", invoice: "₹48,200", po: "₹48,200" }] },
];

type Decision = "approved" | "returned";
const startLog = ["INV-2041 matched PO-1180. Written to ERP.", "INV-2042 doesn't match PO-1184. Waiting for a person.", "INV-2043 has a field below 0.85. Waiting for a person."];

export default function Demo() {
  const [current, setCurrent] = useState(0);
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});
  const [log, setLog] = useState(startLog);
  const doc = docs[current];
  const decided = decisions[doc.id];
  const open = doc.waits && !decided;
  const left = docs.filter((d) => d.waits && !decisions[d.id]).length;

  const status = (d: Doc) => {
    if (!d.waits || decisions[d.id] === "approved") return "Written to ERP";
    return decisions[d.id] === "returned" ? "Sent back" : "Needs you";
  };
  const decide = (decision: Decision) => {
    setDecisions({ ...decisions, [doc.id]: decision });
    setLog([...log, decision === "approved" ? `You approved ${doc.id}. Written to ERP.` : `You sent ${doc.id} back to the supplier.`]);
  };
  const reset = () => { setDecisions({}); setLog(startLog); setCurrent(0); };

  return (
    <section className="demo" aria-label="Invoice matching demo">
      <div className="demo-head">
        <h2>Try it: you are the approval step</h2>
        <p>Sample data. Invoices are read and checked automatically. The ones that don't add up wait for you.</p>
      </div>
      <div className="demo-body">
        <ul className="queue" aria-label="Invoices">
          {docs.map((d, i) => (
            <li key={d.id}>
              <button aria-pressed={i === current} onClick={() => setCurrent(i)}>
                <b>{d.id}</b>
                <span className={status(d) === "Needs you" ? "human" : ""}>{status(d)}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="review">
          <table>
            <thead><tr><th scope="col">Field</th><th scope="col">Invoice</th><th scope="col">{doc.po}</th></tr></thead>
            <tbody>
              {doc.rows.map((r) => (
                <tr key={r.field} className={r.bad ? "bad" : ""}><th scope="row">{r.field}</th><td>{r.invoice}</td><td>{r.po}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="why">{doc.why}</p>
          <div className="actions">
            {open ? (
              <>
                <button className="button decide" onClick={() => decide("approved")}>Approve</button>
                <button className="button plain" onClick={() => decide("returned")}>Send back</button>
              </>
            ) : <p className="done">{status(doc)}.</p>}
          </div>
        </div>
        <div className="log">
          <h3>Audit log</h3>
          <ol aria-live="polite">{log.map((l, i) => <li key={i} className={l.startsWith("You") ? "human" : ""}>{l}</li>)}</ol>
          {left === 0 && <button className="text-button" onClick={reset}>Start again</button>}
        </div>
      </div>
    </section>
  );
}
