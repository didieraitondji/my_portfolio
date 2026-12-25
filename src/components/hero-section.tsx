import { siteConfig } from "@/config/site";
import Image from "next/image";

export function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section
      id="accueil"
      className="relative flex min-h-screen items-center overflow-hidden px-8 pb-16 pt-24 md:pt-28"
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-secondary/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="mb-4 font-label text-sm uppercase tracking-widest text-secondary">
            {hero.kicker}
          </p>
          <h1 className="mb-6 font-headline text-6xl font-extrabold leading-none tracking-tighter md:text-8xl">
            {hero.titleLine1}
            <br />
            <span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
              {hero.titleLine2}
            </span>
          </h1>
          <div className="mb-10 h-8">
            <p className="flex items-center gap-2 font-label text-xl text-on-surface-variant md:text-2xl">
              <span className="text-secondary">&gt;</span>
              <span>{hero.roles}</span>
              <span
                className="h-6 w-1 animate-pulse bg-secondary"
                aria-hidden
              />
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projets"
              className="rounded-xl bg-linear-to-r from-primary to-secondary-container px-8 py-4 font-headline font-bold text-on-primary-container shadow-[0_0_20px_rgba(43,74,203,0.22)] transition-transform hover:scale-105 active:scale-95 dark:shadow-[0_0_20px_rgba(173,198,255,0.3)]"
            >
              Voir projets
            </a>
            <a
              href="#contact"
              className="rounded-xl border border-outline-variant/30 px-8 py-4 font-headline font-bold text-on-surface transition-colors hover:bg-surface-container-high"
            >
              Me contacter
            </a>
            <a
              href={hero.cvHref}
              className="group flex items-center gap-2 px-6 py-4 font-label uppercase tracking-tight text-secondary"
            >
              CV.pdf
              <span
                className="material-symbols-outlined text-sm transition-transform group-hover:translate-y-1"
                aria-hidden
              >
                download
              </span>
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="group relative">
            <div className="absolute -inset-4 bg-linear-to-br from-primary via-transparent to-secondary opacity-30 blur-2xl transition-opacity group-hover:opacity-50" />
            <div className="relative z-10 h-72 w-64 bg-surface-container-high p-1 hexagon-clip md:h-96 md:w-80">
              <div className="relative h-full w-full hexagon-clip">
                <Image
                  src={hero.portrait.src}
                  alt={hero.portrait.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 256px, 320px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 hexagon-clip border-2 border-primary/20" />
          </div>
        </div>
      </div>
    </section>
  );
}
