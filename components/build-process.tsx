"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { Section } from "./section";

export function BuildProcess() {
  const stages = site.process.stages;
  const [index, setIndex] = useState(0);
  const current = stages[index];

  function onKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    itemIndex: number,
  ) {
    const last = stages.length - 1;
    let next = itemIndex;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = itemIndex === last ? 0 : itemIndex + 1;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = itemIndex === 0 ? last : itemIndex - 1;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = last;
    } else {
      return;
    }
    event.preventDefault();
    setIndex(next);
    document.getElementById(`stage-tab-${stages[next].id}`)?.focus();
  }

  return (
    <Section id={site.process.id} index={site.process.index} title={site.process.title} band>
      <p className="note">{site.process.note}</p>
      <div className="process-tabs" role="tablist" aria-label="Build stages" aria-orientation="horizontal">
        {stages.map((stage, itemIndex) => {
          const selected = itemIndex === index;
          return (
            <button
              key={stage.id}
              id={`stage-tab-${stage.id}`}
              className={selected ? "process-tab selected" : "process-tab"}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="stage-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setIndex(itemIndex)}
              onKeyDown={(event) => onKeyDown(event, itemIndex)}
            >
              <span className="tab-index">{String(itemIndex + 1).padStart(2, "0")}</span>
              {stage.label}
            </button>
          );
        })}
      </div>
      <svg className="process-link" viewBox="0 0 800 36" aria-hidden="true">
        <line x1="20" y1="18" x2="780" y2="18" />
      </svg>
      <div
        id="stage-panel"
        role="tabpanel"
        aria-labelledby={`stage-tab-${current.id}`}
        className="process-panel"
      >
        <h3>{current.label}</h3>
        <p>{current.detail}</p>
      </div>
    </Section>
  );
}
