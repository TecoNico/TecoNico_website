import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { PageHead } from "../components/Blocks";
import { EMAIL, PHONE, WHATSAPP } from "../site";

export default function Contact() {
  const [sent, setSent] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const text = [
      "Hello TecoNico, I'd like to book a diagnostic.\n",
      `Name: ${get("name")}`,
      get("company") && `Company: ${get("company")}`,
      `Team size: ${get("size")}`,
      `Bottleneck: ${get("bottleneck")}`,
      get("systems") && `Systems: ${get("systems")}`,
      `Timeline: ${get("timeline")}`,
    ].filter(Boolean).join("\n");
    const byEmail = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === "email";
    if (byEmail) {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Diagnostic call")}&body=${encodeURIComponent(text)}`;
      setSent("Your email app should now be open with the message filled in. Press send there to reach us.");
    } else {
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setSent("WhatsApp should now be open with the message filled in. Press send there to reach us.");
    }
  };

  return (
    <>
      <PageHead title="Book a diagnostic">Tell us about one bottleneck. We reply within one business day to set up a 30-minute call.</PageHead>
      <div className="wrap contact">
        <form onSubmit={submit}>
          <div className="pair">
            <label>Your name<input name="name" required autoComplete="name" /></label>
            <label>Company (optional)<input name="company" autoComplete="organization" /></label>
          </div>
          <label>What takes too long, or goes wrong too often?<textarea name="bottleneck" rows={4} required /></label>
          <label>Which systems are involved? (optional)<input name="systems" placeholder="For example: Gmail, Zoho, Tally" /></label>
          <div className="pair">
            <label>Team size<select name="size"><option>1 to 10</option><option>11 to 50</option><option>51 to 200</option><option>More than 200</option></select></label>
            <label>When do you want to start?<select name="timeline"><option>This month</option><option>In 1 to 3 months</option><option>Later</option><option>Just exploring</option></select></label>
          </div>
          <div className="actions">
            <button className="button" value="whatsapp">Send on WhatsApp</button>
            <button className="button plain" value="email">Send by email</button>
          </div>
          <p className="sent" role="status">{sent}</p>
          <p className="fine">This opens WhatsApp or your email app with your answers filled in. Nothing is stored on this website. <Link to="/privacy">Privacy policy</Link></p>
        </form>
        <aside>
          <h2>Or reach us directly</h2>
          <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          <p><a href={`tel:${PHONE.replace(/ /g, "")}`}>{PHONE}</a></p>
          <p className="muted">Jaipur, India (IST). We arrange calls to suit your time zone.</p>
          <h2>What happens next</h2>
          <ol><li>We reply and agree a time.</li><li>We map one workflow together on the call.</li><li>You hear whether AI is worth building, and what a diagnostic sprint would cover.</li></ol>
          <p className="muted">Need an NDA first? Say so in your message.</p>
        </aside>
      </div>
    </>
  );
}
