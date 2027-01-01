import { Link } from "react-router-dom";
import { PageHead } from "../components/Blocks";
import { EMAIL } from "../site";

export function Privacy() {
  return (
    <>
      <PageHead title="Privacy policy">What this website collects, and what happens to the details you send us. Last updated 2 January 2027.</PageHead>
      <div className="wrap prose legal">
        <h2>This website</h2>
        <p>We don't use cookies, analytics or advertising trackers here. Our server keeps standard access logs (IP address, page, time and browser) for security and to fix faults.</p>
        <h2>The contact form</h2>
        <p>The form doesn't send anything to this website. It opens WhatsApp or your email app with your answers filled in, and you choose whether to send them. WhatsApp and your email provider handle that message under their own policies.</p>
        <h2>When you write to us</h2>
        <p>We use your details to reply and to plan possible work with you. We don't sell them or use them to train AI models.</p>
        <h2>Client projects</h2>
        <p>Data you share during a project is covered by the NDA and agreement we sign with you, not by this page.</p>
        <h2>Your choices</h2>
        <p>To see, correct or delete what we hold about you, write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
      </div>
    </>
  );
}

export function Terms() {
  return (
    <>
      <PageHead title="Terms of engagement">The terms our projects start from. Your signed agreement has the full detail and applies if the two differ. Last updated 2 January 2027.</PageHead>
      <div className="wrap prose legal">
        <h2>Ownership</h2>
        <p>Code, prompts, evaluation suites and data pipelines we build for you are yours, and live in your repositories and cloud accounts. We sign an IP assignment before discovery starts.</p>
        <h2>Diagnostic sprint</h2>
        <p>A fixed fee, agreed in advance. If you start a build with us within 60 days, we credit the full fee to it.</p>
        <h2>Fixed-price builds</h2>
        <p>You pay by milestone, after you accept the demo for that milestone. Scope and assumptions are in writing. Changes to them are quoted and agreed before we start on them. Fixes are covered for 30 days after launch.</p>
        <h2>Retainers</h2>
        <p>Billed monthly. You can end a retainer with 30 days' notice.</p>
        <h2>Third-party costs</h2>
        <p>Model, hosting, WhatsApp and other API fees are billed by those providers to your own accounts.</p>
        <h2>Confidentiality</h2>
        <p>We sign an NDA before you share discovery data, and name you as a client only with your permission.</p>
        <h2>Questions</h2>
        <p>Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
      </div>
    </>
  );
}

export function NotFound() {
  return <div className="wrap page-head"><h1>Page not found</h1><p className="lead">This page doesn't exist, or it has moved.</p><Link to="/" className="button">Go to the home page</Link></div>;
}
