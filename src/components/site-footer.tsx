import { siteAuthor, siteConfig } from "@/config/site";

export function SiteFooter() {
  const { footer } = siteConfig;
  const currentYear = new Date().getFullYear();
  const yearRange =
    footer.copyrightStartYear < currentYear
      ? `${footer.copyrightStartYear}–${currentYear}`
      : `${currentYear}`;

  return (
    <footer className="mt-20 grid w-full grid-cols-1 items-center justify-between gap-8 bg-surface-container-lowest px-8 py-12 md:grid-cols-3">
      <div className="font-label text-2xl font-bold text-primary md:justify-self-start">
        {siteAuthor}
      </div>
      <p className="text-center font-body text-sm text-on-surface-variant">
        © {yearRange} {siteAuthor}. {footer.tagline}
      </p>
      <nav
        aria-label="Liens du pied de page"
        className="flex flex-wrap justify-center gap-6 font-body text-sm md:justify-end"
      >
        {footer.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface-variant transition-colors hover:text-primary"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
