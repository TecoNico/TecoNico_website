import { Cta, Defs, PageHead, Section } from "../components/Blocks";
import { advisory, technical } from "../content";

const systems = [
  { title: "Customer channels", text: "WhatsApp, web chat, email and Zendesk." },
  { title: "Team tools", text: "Slack, Microsoft Teams and Google Workspace." },
  { title: "Business systems", text: "CRMs, ERPs and databases, through their APIs or webhooks." },
  { title: "Models and hosting", text: "We recommend models and frameworks for your case, and run them in your cloud or under your enterprise API agreement." },
];

export default function Capabilities() {
  return (
    <>
      <PageHead title="Capabilities">We build AI systems that do a defined job, connect to the tools you already use and ask a person when they aren't sure.</PageHead>
      <Section title="Engineering"><Defs items={technical} /></Section>
      <Section tone="vellum" title="Advisory"><Defs items={advisory} /></Section>
      <Section title="What we connect to" intro="Using something else? If it has an API, tell us and we'll check."><Defs items={systems} /></Section>
      <Cta />
    </>
  );
}
