import { siteConfig } from "@/config/site";
import Image from "next/image";

export function LatexExpertiseSection() {
  const { latexExpertise: lx } = siteConfig;

  return (
    <section
      aria-labelledby="latex-expertise-heading"
      className="bg-surface-container-lowest px-8 py-32"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 lg:flex-row">
        <div className="flex-1">
          <h2
            id="latex-expertise-heading"
            className="mb-8 font-headline text-4xl font-bold"
          >
            {lx.title}
          </h2>
          <p className="mb-12 text-lg text-on-surface-variant">{lx.intro}</p>
          <div className="grid grid-cols-2 gap-4">
            {lx.features.map((label) => (
              <div key={label} className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary" aria-hidden>
                  check_circle
                </span>
                <span className="font-label text-sm uppercase">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full flex-1">
          <div className="relative rounded-xl bg-surface-container-high p-4 shadow-2xl">
            <div className="absolute -right-4 -top-4 rotate-12 rounded-lg bg-primary px-4 py-2 font-label text-xs text-on-primary-container">
              {lx.badge}
            </div>
            <Image
              src={lx.imageSrc}
              alt={lx.imageAlt}
              width={1200}
              height={800}
              className="w-full rounded-lg shadow-inner"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
