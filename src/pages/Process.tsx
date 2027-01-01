import { Cta, Faq, Models, PageHead, Section, Timeline } from "../components/Blocks";

export default function Process() {
  return (
    <>
      <PageHead title="How we work">Four stages, each with something you can keep.</PageHead>
      <Section title="From audit to launch" intro="A typical build. Your quote sets the exact dates."><Timeline full /></Section>
      <Section tone="vellum" title="Three ways to engage"><Models /></Section>
      <Section title="Common questions"><Faq /></Section>
      <Cta />
    </>
  );
}
