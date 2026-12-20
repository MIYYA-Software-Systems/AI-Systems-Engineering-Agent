import { site } from "@/content/site";
import { Section } from "./section";

export function Philosophy() {
  return (
    <Section id={site.philosophy.id} index={site.philosophy.index} title={site.philosophy.title}>
      <ol className="principles">
        {site.philosophy.principles.map((principle, index) => (
          <li key={principle.title}>
            <span className="tab-index">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{principle.title}</h3>
              <p>{principle.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
