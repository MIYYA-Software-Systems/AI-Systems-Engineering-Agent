import { AiInnovation } from "@/components/ai-innovation";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { BuildProcess } from "@/components/build-process";
import { ContactForm } from "@/components/contact-form";
import { Hero } from "@/components/hero";
import { Philosophy } from "@/components/philosophy";
import { Projects } from "@/components/projects";
import { Section } from "@/components/section";
import { TechnologyStack } from "@/components/technology-stack";
import { site } from "@/content/site";

function personJsonLd() {
  const data: Record<string, string> = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.jobTitle,
    description: site.description,
  };
  const siteUrl = process.env.SITE_URL?.trim();
  if (siteUrl) {
    data.url = siteUrl;
    data.image = new URL(site.portrait.src, siteUrl).toString();
  }
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function Page() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd() }} />
      <Hero />
      <Section id={site.about.id} index={site.about.index} title={site.about.title}>
        <p className="lede">{site.about.copy}</p>
      </Section>
      <BuildProcess />
      <AiInnovation />
      <ArchitectureDiagram />
      <TechnologyStack />
      <Projects />
      <Philosophy />
      <ContactForm />
    </main>
  );
}
