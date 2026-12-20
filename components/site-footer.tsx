import { site } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="brand">{site.name}</p>
          <p className="muted">{site.positioning}</p>
        </div>
        <nav aria-label="Footer">
          {site.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <p className="social">
          {site.footer.social.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </p>
        <p className="muted copyright">
          © {year} {site.name}
        </p>
      </div>
    </footer>
  );
}
