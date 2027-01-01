export const problems = [
  { title: "Demos that break on real work", text: "A chatbot or script works in a sandbox, then fails on messy PDFs, API rate limits and exceptions that take several steps to sort out." },
  { title: "Tools you rent and can't open", text: "On a closed platform you never own the prompts, the logic or the evaluation data, and the bill grows with your usage." },
  { title: "Slow hiring, stretched teams", text: "Hiring an AI engineer takes months. Meanwhile your ops and engineering people stay buried in triage and reconciliation." },
];

// from/to are grid lines on a scale of weeks 1 to 8, plus one column for "after launch".
export const stages = [
  { name: "Discover and audit", when: "Weeks 1 to 2", from: 1, to: 3,
    work: ["Map the workflows with the most friction, the state of your data and the systems involved.", "Deliver a roadmap ranked by return, a target architecture and a fixed-price quote."],
    own: "The blueprint is yours, even if you build elsewhere." },
  { name: "Architect and build", when: "Weeks 2 to 6", from: 2, to: 7,
    work: ["Build the agents, knowledge search and integrations inside your repository and cloud.", "Add validation rules, confidence thresholds and approval steps."],
    own: "You see a demo every week and pay by milestone once you accept it." },
  { name: "Evaluate and harden", when: "Weeks 6 to 8", from: 6, to: 9,
    work: ["Run automated evaluations and policy checks, and set up error alerts and audit logs.", "Train your team with short runbooks and escalation paths. Fixes are covered for 30 days after launch."],
    own: "Your team can inspect, pause or override any action." },
  { name: "Operate and scale", when: "After launch, optional", from: 9, to: 10,
    work: ["Monitor the system, tune prompts and models, handle exceptions and report the return each month.", "Add new workflows on a monthly retainer."],
    own: "Cancel with 30 days' notice. All the IP stays with you." },
];

export const technical = [
  { title: "AI agents", text: "Support triage, sales qualification on WhatsApp and web chat, and internal copilots for ops teams. Anything that writes to your systems can wait for approval." },
  { title: "Private knowledge search", text: "Secure search over help centres, internal documents, SOPs and databases. Answers cite their source and respect who is allowed to see what." },
  { title: "Document pipelines", text: "Read PDFs and scans into structured fields, check them against fixed rules, match invoices to purchase orders and queue the exceptions for review." },
  { title: "Workflow and API integration", text: "Connect CRMs, ERPs, Slack, Teams, Zendesk, email, Google Workspace and webhooks so work moves without copying and pasting." },
  { title: "Evaluation and guardrails", text: "Confidence thresholds, accuracy and policy tests, cost and speed tracking, audit logs and one-click takeover by a person." },
];

export const advisory = [
  { title: "Opportunity and ROI mapping", text: "Rank workflows by hours saved, errors avoided and how soon the work pays for itself." },
  { title: "Architecture and build-or-buy reviews", text: "Vendor-neutral advice on models, frameworks and hosting inside your own cloud." },
  { title: "Data readiness and governance", text: "Permissions, handling of personal data, agreements that rule out model training, and a policy for what needs human approval." },
  { title: "Team enablement and handover", text: "Practical documentation, a way to manage prompts, and live handover sessions for ops and engineering." },
];

export type Step = { label: string; human?: boolean };
export const builds: { id: string; title: string; who: string; problem: string; flow: Step[]; measure: string[]; own: string }[] = [
  { id: "support", title: "Support triage agent", who: "For B2B SaaS support teams",
    problem: "Repetitive tickets arrive by email and chat, first replies are slow, and engineers get pulled in to sort them.",
    flow: [{ label: "Ticket arrives" }, { label: "Sort by intent" }, { label: "Search help centre and docs" }, { label: "Draft a reply" }, { label: "Agent reviews low-confidence replies", human: true }, { label: "Send, or escalate to Zendesk or Slack" }],
    measure: ["Median time to resolve", "Share of simple tickets closed without an agent", "Replies that pass the policy check"],
    own: "You keep the prompts, the knowledge sync scripts and the evaluation suite." },
  { id: "invoices", title: "Invoice and PO matching", who: "For finance and operations teams",
    problem: "Analysts copy line items from PDF invoices into the ERP by hand, and mismatches come back as rework.",
    flow: [{ label: "Invoice lands in email or Drive" }, { label: "Read the fields" }, { label: "Check against the PO" }, { label: "Finance reviews exceptions", human: true }, { label: "Write to the ERP" }],
    measure: ["Hours of manual entry each week", "Fields read correctly", "Processing time per document"],
    own: "It runs in your cloud with limited ERP access, and logs every field read and every human override." },
  { id: "leads", title: "Lead qualification agent", who: "For D2C and small businesses",
    problem: "Leads who write on WhatsApp or web chat after hours wait until morning, and many are gone by then.",
    flow: [{ label: "Message arrives" }, { label: "Ask about need, budget and timeline" }, { label: "Check open calendar slots" }, { label: "Update the CRM" }, { label: "Rep takes over in one click", human: true }],
    measure: ["Median time to first reply", "Qualified calls booked", "Cost per qualified lead"],
    own: "Conversation logs and CRM field mapping stay in your workspace." },
];

export const models = [
  { name: "Diagnostic sprint", term: "1 to 2 weeks, fixed fee", line: "Validate before you invest.",
    includes: ["60-minute discovery call", "Workflow and data audit", "Roadmap ranked by return", "Architecture and risk review", "Fixed-price build quote"],
    terms: ["The full fee is credited to your build if you start within 60 days", "The blueprint is yours either way", "Takes about 3 hours of your team's time"] },
  { name: "Fixed-price build", term: "2 to 8 weeks, paid by milestone", line: "Production AI, shipped in your own stack.",
    includes: ["Starter: one workflow", "Growth: two to four linked workflows or agents", "Custom: integration across several systems", "Approval steps, evaluations, alerts and docs", "30 days of fixes after launch"],
    terms: ["You pay when you accept a demo", "Assumptions and change requests are in writing", "API and token costs are billed to your own accounts"] },
  { name: "Growth and ops retainer", term: "Monthly, 30 days' notice", line: "Your on-call AI reliability and expansion team.",
    includes: ["Care: monitoring, fixes, model and prompt tuning", "Scale: everything in Care, plus new workflows each month", "Scale adds Slack or WhatsApp support and a monthly ROI report"],
    terms: ["No long-term contract", "Code and IP stay yours", "The agreement states what counts as a fix and what counts as new work"] },
];

export const faqs = [
  { q: "Who owns the code and automations?", a: "You do, from day one, in your own Git repository and cloud accounts." },
  { q: "Are model and API fees included?", a: "No. Model, hosting, WhatsApp and other API fees are billed directly to your accounts at cost. We add no markup." },
  { q: "Can we skip the diagnostic sprint?", a: "Yes, if your architecture and data access are already documented. We then go straight to a fixed-price proposal." },
  { q: "How much of our team's time do you need?", a: "About 3 hours during the diagnostic sprint, then a 30-minute demo each week during the build." },
];

export const security = [
  { title: "Your data doesn't train models", text: "We use enterprise API agreements or models hosted in your own cloud, and nothing else." },
  { title: "Access is kept to the minimum", text: "API keys and roles cover only the actions the system needs." },
  { title: "Every action is logged", text: "Inputs, confidence scores, model versions and human overrides go into an audit trail." },
  { title: "Paperwork comes first", text: "We sign an NDA and an IP assignment before you share any discovery data." },
];

export const reliability = [
  { title: "Tested before launch", text: "An automated evaluation suite runs before anything goes live." },
  { title: "Alerts in real time", text: "Errors reach your team on Slack, by email or through a webhook." },
  { title: "Response times in writing", text: "Retainer agreements set separate response times for critical outages and routine tuning." },
];
