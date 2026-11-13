import { site } from "@/content/site";
import { Section } from "./section";

export function TechnologyStack() {
  return (
    <Section id={site.stack.id} index={site.stack.index} title={site.stack.title}>
      <p className="note">{site.stack.note}</p>
      <div className="stack-groups">
        {site.stack.groups.map((group) => (
          <article key={group.name} className="stack-group">
            <h3>{group.name}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item.name}>
                  <span>{item.name}</span>
                  <span className={item.label.startsWith("In use") ? "pill active" : "pill"}>
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
