"use client";

import { ThemeToggle } from "@/components/theme-toggle";
import { siteAuthor } from "@/config/site";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "#accueil", label: "Accueil" },
  { href: "#about", label: "À propos" },
  { href: "#skills", label: "Compétences" },
  { href: "#projets", label: "Projets" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [activeHash, setActiveHash] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sync = () => setActiveHash(window.location.hash || "#accueil");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/70 backdrop-blur-xl shadow-[0_0_40px_rgba(43,74,203,0.07)] dark:shadow-[0_0_40px_rgba(173,198,255,0.06)]">
      <nav aria-label="Navigation principale">
        <div className="border-b border-outline-variant/10">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-8 py-4">
            <a
              href="#accueil"
              className="min-w-0 shrink text-base font-black tracking-tight text-on-surface md:text-xl"
              onClick={() => setMobileOpen(false)}
            >
              {siteAuthor}
            </a>

            <div className="hidden items-center gap-8 font-headline text-xs font-semibold uppercase tracking-tight md:flex">
              {NAV_ITEMS.map(({ href, label }) => {
                const isActive = activeHash === href || (href === "#accueil" && activeHash === "");
                return (
                  <a
                    key={href}
                    href={href}
                    className={
                      isActive
                        ? "border-b-2 border-secondary pb-1 text-secondary"
                        : "text-on-surface-variant transition-colors hover:text-on-surface"
                    }
                  >
                    {label}
                  </a>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <ThemeToggle />
              <button
                type="button"
                aria-expanded={mobileOpen ? "true" : "false"}
                aria-controls="site-mobile-nav"
                className="text-primary md:hidden"
                onClick={() => setMobileOpen((o) => !o)}
              >
                <span className="material-symbols-outlined" aria-hidden>
                  {mobileOpen ? "close" : "menu"}
                </span>
                <span className="sr-only">
                  {mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
                </span>
              </button>
            </div>
          </div>

          <div
            id="site-mobile-nav"
            className={`md:hidden ${mobileOpen ? "block" : "hidden"}`}
          >
            <div className="border-t border-outline-variant/10 bg-background/95 px-8 py-4 backdrop-blur-xl">
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map(({ href, label }) => {
                  const isActive =
                    activeHash === href || (href === "#accueil" && activeHash === "");
                  return (
                    <li key={href}>
                      <a
                        href={href}
                        className={
                          isActive
                            ? "block py-3 font-headline text-sm font-semibold uppercase tracking-tight text-secondary"
                            : "block py-3 font-headline text-sm font-semibold uppercase tracking-tight text-on-surface-variant transition-colors hover:text-on-surface"
                        }
                        onClick={() => setMobileOpen(false)}
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

