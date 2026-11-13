import { site } from "@/content/site";
import { Section } from "./section";

export function AiInnovation() {
  return (
    <Section id={site.innovation.id} index={site.innovation.index} title={site.innovation.title}>
      <p className="lede">{site.innovation.copy}</p>
      <div className="agent-sketch" aria-hidden="true">
        <svg viewBox="0 0 760 120">
          <g className="system-links" fill="none" stroke="#00C8FF" strokeWidth="1.4">
            <path d="M90 60 H230" />
            <path d="M310 60 H450" />
            <path d="M530 60 H670" />
            <path d="M160 36 C280 8 480 8 600 36" />
          </g>
          {site.innovation.agents.map((agent, index) => {
            const x = 90 + index * 190;
            return (
              <g key={agent}>
                <circle cx={x} cy="60" r="22" fill="#0D1422" stroke="#2563EB" strokeWidth="1.5" />
                <text x={x} y="104" textAnchor="middle" fill="#94A3B8" fontSize="13" fontFamily="IBM Plex Mono, ui-monospace, monospace">
                  {agent}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="caption">{site.innovation.caption}</p>
      <ul className="topic-list">
        {site.innovation.topics.map((topic) => (
          <li key={topic.name}>
            <span>{topic.name}</span>
            <Label value={topic.label} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Label({ value }: { value: string }) {
  const active = value === "In practice" || value === "In practice, limited" || value === "In use" || value === "In use on this website";
  return <span className={active ? "pill active" : "pill"}>{value}</span>;
}
