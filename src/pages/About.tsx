import { Link } from "react-router-dom";
import { Cta, Defs, PageHead, Section } from "../components/Blocks";
import { reliability, security } from "../content";

export default function About() {
  return (
    <>
      <PageHead title="Security and about">We work inside your systems, so you should know exactly how we handle your data, your access and your code.</PageHead>
      <Section title="Data and access"><Defs items={security} /></Section>
      <Section tone="vellum" title="Keeping it running"><Defs items={reliability} /></Section>
      <Section title="About TecoNico">
        <div className="prose">
          <p>TecoNico is an engineering company in Jaipur, India. We work remotely with teams in India and abroad.</p>
          <p>We started with hardware. TecoHome, our smart switch system, controls lights, fans and appliances by phone, by voice and on a schedule. Products in people's homes have to work every day, and we build AI systems to the same standard.</p>
          <p>We prefer fixed rules where rules are enough, and use AI where the input is messy. We say so when a workflow doesn't need AI.</p>
          <p>Already a TecoHome customer? <Link to="/contact">Contact us</Link> on the same number and email as before.</p>
        </div>
      </Section>
      <Cta />
    </>
  );
}
