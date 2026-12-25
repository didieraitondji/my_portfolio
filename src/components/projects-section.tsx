"use client";

import { siteConfig } from "@/config/site";
import Image from "next/image";
import { useMemo, useState } from "react";

type FilterId = (typeof siteConfig.projects.filters)[number]["id"];
type ProjectCategory = Exclude<FilterId, "all">;
type TagTone = "primary" | "secondary" | "tertiary" | "neutral";
type LinkHover = "primary" | "white" | "secondary";

const tagClass: Record<TagTone, string> = {
  primary: "bg-primary/20 text-primary",
  secondary: "bg-secondary/20 text-secondary",
  tertiary: "bg-tertiary/20 text-tertiary",
  neutral: "bg-on-surface-variant/20 text-on-surface-variant",
};

const linkHoverClass: Record<LinkHover, string> = {
  primary: "hover:bg-primary hover:text-on-primary",
  white: "hover:bg-white hover:text-black",
  secondary: "hover:bg-secondary",
};

const linkAriaLabel: Record<string, string> = {
  open_in_new: "Ouvrir le projet",
  code: "Voir le code source",
  description: "Voir le document",
};

export function ProjectsSection() {
  const { projects } = siteConfig;
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  const visible = useMemo(() => {
    if (activeFilter === "all") return projects.items;
    const cat = activeFilter as ProjectCategory;
    return projects.items.filter((p) =>
      (p.categories as readonly ProjectCategory[]).includes(cat),
    );
  }, [activeFilter, projects.items]);

  return (
    <section
      id="projets"
      className="bg-surface-container-low px-8 py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="mb-6 font-headline text-4xl font-bold">
            {projects.title}
          </h2>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
            {projects.filters.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  className={
                    isActive
                      ? "rounded-full bg-secondary px-6 py-2 font-label text-xs uppercase tracking-widest text-on-secondary"
                      : "rounded-full px-6 py-2 font-label text-xs uppercase tracking-widest text-on-surface-variant transition-colors hover:text-on-surface"
                  }
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <article
              key={project.title}
              className="group relative aspect-4/5 overflow-hidden rounded-xl bg-surface-container-highest lg:aspect-auto lg:h-[500px]"
            >
              <Image
                src={project.imageSrc}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover opacity-60 transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-surface-container-lowest via-surface-container-lowest/40 to-transparent p-8">
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={`${project.title}-${tag.label}`}
                      className={`rounded px-2 py-1 font-label text-[10px] ${tagClass[tag.tone as TagTone]}`}
                    >
                      {tag.label}
                    </span>
                  ))}
                </div>
                <h3 className="mb-2 font-headline text-2xl font-bold">
                  {project.title}
                </h3>
                <p className="mb-6 text-sm text-on-surface-variant">
                  {project.description}
                </p>
                <div className="flex gap-4">
                  {project.links.map((link) => (
                    <a
                      key={`${project.title}-${link.icon}-${link.href}`}
                      href={link.href}
                      aria-label={
                        linkAriaLabel[link.icon] ??
                        `Action ${link.icon}`
                      }
                      className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all ${linkHoverClass[link.hover as LinkHover]}`}
                      {...(link.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      <span
                        className="material-symbols-outlined text-sm"
                        aria-hidden
                      >
                        {link.icon}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
