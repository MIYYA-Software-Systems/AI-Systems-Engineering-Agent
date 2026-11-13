"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { Section } from "./section";

const nodes = site.architecture.layers.flatMap((layer) =>
  layer.nodes.map((node) => ({ ...node, layer: layer.label, layerId: layer.id })),
);

export function ArchitectureDiagram() {
  const [currentId, setCurrentId] = useState(nodes[0].id);
  const current = nodes.find((node) => node.id === currentId) ?? nodes[0];

  function onKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    itemIndex: number,
  ) {
    const last = nodes.length - 1;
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
    setCurrentId(nodes[next].id);
    document.getElementById(`arch-tab-${nodes[next].id}`)?.focus();
  }

  return (
    <Section
      id={site.architecture.id}
      index={site.architecture.index}
      title={site.architecture.title}
      band
    >
      <p className="note">{site.architecture.statement}</p>
      <div className="arch-flow" role="tablist" aria-label="System parts">
        {site.architecture.layers.map((layer) => (
          <div key={layer.id} className="arch-layer">
            <p className="arch-layer-label" id={`layer-${layer.id}`}>
              {layer.label}
            </p>
            <div className="arch-nodes">
              {layer.nodes.map((node) => {
                const itemIndex = nodes.findIndex((item) => item.id === node.id);
                const selected = node.id === currentId;
                return (
                  <button
                    key={node.id}
                    id={`arch-tab-${node.id}`}
                    className={selected ? "arch-node selected" : "arch-node"}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="arch-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setCurrentId(node.id)}
                    onKeyDown={(event) => onKeyDown(event, itemIndex)}
                  >
                    {node.label}
                  </button>
                );
              })}
            </div>
            <svg className="arch-join" viewBox="0 0 800 28" aria-hidden="true">
              <line
                x1="24"
                y1="4"
                x2="24"
                y2="24"
                className={current.layerId === layer.id ? "active" : undefined}
              />
              <line
                x1="24"
                y1="14"
                x2="760"
                y2="14"
                className={current.layerId === layer.id ? "active" : undefined}
              />
            </svg>
          </div>
        ))}
      </div>
      <div id="arch-panel" role="tabpanel" aria-labelledby={`arch-tab-${current.id}`} className="arch-panel">
        <h3>{current.label}</h3>
        <p>{current.detail}</p>
      </div>
    </Section>
  );
}
