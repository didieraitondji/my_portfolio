import { siteConfig } from "@/config/site";

const statToneClass = {
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
} as const;

const timelineDotClass = {
  primary: "border-primary",
  secondary: "border-secondary/50",
  tertiary: "border-tertiary/50",
} as const;

const timelineLabelClass = {
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
} as const;

type Tone = keyof typeof statToneClass;

export function AboutSection() {
  const { about } = siteConfig;

  return (
    <section
      id="about"
      className="relative bg-surface-container-lowest px-8 py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="mb-12 flex items-center gap-4 font-headline text-4xl font-bold">
            <span className="font-label text-sm tracking-widest text-secondary">
              {about.sectionIndex}
            </span>
            {about.title}
          </h2>
          <div className="space-y-6 text-lg leading-relaxed text-on-surface-variant">
            <p>
              {about.paragraph1.before}
              <span className="font-semibold text-primary">
                {about.paragraph1.emphasis}
              </span>
              {about.paragraph1.after}
            </p>
            <p>{about.paragraph2}</p>
          </div>
          <div className="mt-16 grid grid-cols-3 gap-4 sm:gap-8">
            {about.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl bg-surface-container-high p-4 text-center sm:p-6"
              >
                <div
                  className={`mb-1 font-headline text-2xl font-extrabold sm:text-3xl ${statToneClass[stat.tone as Tone]}`}
                >
                  {stat.value}
                </div>
                <div className="font-label text-[10px] uppercase tracking-widest sm:text-xs">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative space-y-12 before:absolute before:bottom-0 before:left-3 before:top-4 before:w-px before:bg-outline-variant/30">
            {about.timeline.map((item) => (
              <div key={item.title} className="group relative pl-12">
                <div
                  className={`absolute left-0 top-1 z-10 h-6 w-6 rounded-full border-2 bg-surface-container-high transition-transform group-hover:scale-125 ${timelineDotClass[item.tone as Tone]}`}
                />
                <div
                  className={`mb-2 font-label text-xs ${timelineLabelClass[item.tone as Tone]}`}
                >
                  {item.period}
                </div>
                <h3 className="font-headline font-bold text-on-surface">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
