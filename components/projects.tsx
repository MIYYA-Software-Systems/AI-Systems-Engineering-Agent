import { site } from "@/content/site";
import { Section } from "./section";

export function Projects() {
  return (
    <Section id={site.projects.id} index={site.projects.index} title={site.projects.title} band>
      <div className="project-grid">
        {site.projects.items.map((project) => (
          <article key={project.id} className="project-card">
            <ProjectMark id={project.id} />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul className="tag-list">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <p className="status">{project.status}</p>
            {project.href ? (
              <a className="text-link" href={project.href}>
                View Project
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  );
}

function ProjectMark({ id }: { id: string }) {
  if (id === "diesel") {
    return (
      <svg className="project-mark" viewBox="0 0 320 140" aria-hidden="true">
        <g fill="none" stroke="#00C8FF" strokeWidth="1">
          {Array.from({ length: 4 }, (_, row) =>
            Array.from({ length: 8 }, (_, col) => (
              <rect key={`${row}-${col}`} x={16 + col * 36} y={16 + row * 28} width="28" height="18" rx="3" />
            )),
          )}
        </g>
        <text x="22" y="30" fill="#F5F7FA" fontSize="11" fontFamily="IBM Plex Mono, ui-monospace, monospace">
          A-01
        </text>
        <text x="166" y="86" fill="#00C8FF" fontSize="11" fontFamily="IBM Plex Mono, ui-monospace, monospace">
          C-14
        </text>
      </svg>
    );
  }
  if (id === "web-experiments") {
    return (
      <svg className="project-mark" viewBox="0 0 320 140" aria-hidden="true">
        <rect x="28" y="18" width="264" height="104" rx="10" fill="#0D1422" stroke="#2563EB" />
        <path d="M28 42 H292" stroke="#94A3B8" strokeOpacity="0.4" />
        <circle cx="46" cy="30" r="4" fill="#00C8FF" />
        <rect x="48" y="64" width="150" height="10" rx="5" fill="#111827" stroke="#94A3B8" />
        <rect x="48" y="86" width="210" height="16" rx="6" fill="#2563EB" />
      </svg>
    );
  }
  return (
    <svg className="project-mark" viewBox="0 0 320 140" aria-hidden="true">
      <g fill="none" stroke="#00C8FF" strokeWidth="1.4">
        <path d="M70 70 H140" />
        <path d="M180 70 H250" />
        <path d="M160 48 V92" />
      </g>
      <circle cx="70" cy="70" r="18" fill="#0D1422" stroke="#2563EB" />
      <circle cx="160" cy="70" r="22" fill="#0D1422" stroke="#00C8FF" />
      <circle cx="250" cy="70" r="18" fill="#0D1422" stroke="#2563EB" />
    </svg>
  );
}
