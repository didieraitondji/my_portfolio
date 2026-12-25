import { siteConfig } from "@/config/site";

type MeterTone = "primary" | "secondary" | "tertiary";

const cardHoverBorder: Record<MeterTone, string> = {
  primary: "hover:border-primary/20",
  secondary: "hover:border-secondary/20",
  tertiary: "hover:border-tertiary/20",
};

const iconBox: Record<MeterTone, string> = {
  primary: "bg-primary/10 text-primary",
  secondary: "bg-secondary/10 text-secondary",
  tertiary: "bg-tertiary/10 text-tertiary",
};

const barFill: Record<MeterTone, string> = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  tertiary: "bg-tertiary",
};

export function SkillsSection() {
  const { skills } = siteConfig;

  return (
    <section id="skills" className="px-8 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-end justify-between gap-4 md:flex-row">
          <h2 className="font-headline text-4xl font-bold">
            <span className="mb-2 block font-label text-sm tracking-widest text-secondary">
              {skills.sectionIndex}
            </span>
            {skills.title}
          </h2>
          <p className="max-w-sm text-right text-on-surface-variant md:text-right">
            {skills.blurb}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {skills.groups.map((group) =>
            group.kind === "chips" ? (
              <div
                key={group.title}
                className="group rounded-xl border border-transparent bg-surface-container p-8 transition-all hover:border-white/10"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-on-surface-variant/10 text-on-surface">
                  <span className="material-symbols-outlined" aria-hidden>
                    {group.icon}
                  </span>
                </div>
                <h3 className="mb-6 font-headline text-xl font-bold">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-surface-container-high px-3 py-1 font-label text-xs text-on-surface-variant"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div
                key={group.title}
                className={`group rounded-xl border border-transparent bg-surface-container p-8 transition-all ${cardHoverBorder[group.tone]}`}
              >
                <div
                  className={`mb-6 flex h-12 w-12 items-center justify-center rounded-lg ${iconBox[group.tone]}`}
                >
                  <span className="material-symbols-outlined" aria-hidden>
                    {group.icon}
                  </span>
                </div>
                <h3 className="mb-6 font-headline text-xl font-bold">
                  {group.title}
                </h3>
                <div className="space-y-4">
                  {group.items.map((item) => (
                    <div key={item.name} className="space-y-1">
                      <div className="flex justify-between font-label text-xs">
                        <span>{item.name}</span>
                        <span>{item.percent}%</span>
                      </div>
                      <div className="h-1 overflow-hidden rounded-full bg-surface-container-high">
                        <div
                          className={`h-full ${barFill[group.tone]}`}
                          style={{ width: `${item.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
