import Image from "next/image";
import { site } from "@/content/site";
import { SystemGraphic } from "./system-graphic";

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <SystemGraphic />
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">{site.hero.eyebrow}</p>
          <h1 id="hero-title">{site.hero.headline}</h1>
          <p className="lede">{site.hero.copy}</p>
        </div>
        <figure className="hero-portrait">
          <Image
            src={site.portrait.src}
            alt={site.portrait.alt}
            width={site.portrait.width}
            height={site.portrait.height}
            priority
            sizes="(max-width: 1023px) 100vw, 46vw"
          />
        </figure>
        <div className="hero-actions">
          <a className="button button-primary" href={site.hero.primary.href}>
            {site.hero.primary.label}
          </a>
          <a className="button button-secondary" href={site.hero.secondary.href}>
            {site.hero.secondary.label}
          </a>
        </div>
      </div>
    </section>
  );
}
